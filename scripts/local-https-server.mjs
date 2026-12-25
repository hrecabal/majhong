import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';

// ============================================================================
// Generador X.509 v3 ASN.1 DER puro en Node.js (CA Raíz + Certificado Servidor)
// Cumple requisitos de Chrome Android (SAN IP + validez < 398 días + AKI/SKI)
// ============================================================================

function encodeLength(len) {
  if (len < 128) return Buffer.from([len]);
  const bytes = [];
  let n = len;
  while (n > 0) {
    bytes.unshift(n & 0xff);
    n >>= 8;
  }
  return Buffer.from([0x80 | bytes.length, ...bytes]);
}

function asn1(tag, content) {
  const buf = Buffer.isBuffer(content) ? content : Buffer.concat(content);
  return Buffer.concat([Buffer.from([tag]), encodeLength(buf.length), buf]);
}

const seq = (items) => asn1(0x30, items);
const set = (items) => asn1(0x31, items);
const octets = (buf) => asn1(0x04, buf);
const boolTrue = () => Buffer.from([0x01, 0x01, 0xff]);
const asn1Null = () => Buffer.from([0x05, 0x00]);
const utf8Str = (str) => asn1(0x0c, Buffer.from(str, 'utf8'));
const utcTime = (date) => {
  const s =
    String(date.getUTCFullYear() % 100).padStart(2, '0') +
    String(date.getUTCMonth() + 1).padStart(2, '0') +
    String(date.getUTCDate()).padStart(2, '0') +
    String(date.getUTCHours()).padStart(2, '0') +
    String(date.getUTCMinutes()).padStart(2, '0') +
    String(date.getUTCSeconds()).padStart(2, '0') +
    'Z';
  return asn1(0x17, Buffer.from(s, 'ascii'));
};

function asn1Int(buf) {
  let b = Buffer.isBuffer(buf) ? buf : Buffer.from([buf]);
  while (b.length > 1 && b[0] === 0x00 && (b[1] & 0x80) === 0) {
    b = b.subarray(1);
  }
  if (b[0] & 0x80) {
    b = Buffer.concat([Buffer.from([0x00]), b]);
  }
  return asn1(0x02, b);
}

function asn1BitString(payload, unusedBits = 0) {
  return asn1(0x03, Buffer.concat([Buffer.from([unusedBits]), payload]));
}

function oid(oidStr) {
  const parts = oidStr.split('.').map(Number);
  const out = [40 * parts[0] + parts[1]];
  for (let i = 2; i < parts.length; i++) {
    let v = parts[i];
    if (v === 0) {
      out.push(0);
      continue;
    }
    const stack = [];
    while (v > 0) {
      stack.unshift(v & 0x7f);
      v = Math.floor(v / 128);
    }
    for (let j = 0; j < stack.length - 1; j++) stack[j] |= 0x80;
    out.push(...stack);
  }
  return asn1(0x06, Buffer.from(out));
}

function buildName(cn, org) {
  return seq([
    set([seq([oid('2.5.4.10'), utf8Str(org)])]),
    set([seq([oid('2.5.4.3'), utf8Str(cn)])])
  ]);
}

function buildExtension(extOid, critical, extValueDer) {
  const parts = [oid(extOid)];
  if (critical) parts.push(boolTrue());
  parts.push(octets(extValueDer));
  return seq(parts);
}

function toPem(label, der) {
  const b64 = der.toString('base64').match(/.{1,64}/g).join('\n');
  return `-----BEGIN ${label}-----\n${b64}\n-----END ${label}-----\n`;
}

function signTbs(tbsDer, issuerPrivateKey) {
  const algId = seq([oid('1.2.840.113549.1.1.11'), asn1Null()]); // sha256WithRSAEncryption
  const sig = crypto.sign('sha256', tbsDer, issuerPrivateKey);
  return seq([tbsDer, algId, asn1BitString(sig, 0)]);
}

export function generateLocalCerts(ipList) {
  const now = new Date(Date.now() - 3600 * 1000);
  const caUntil = new Date(Date.now() + 3650 * 24 * 3600 * 1000); // 10 años CA
  const leafUntil = new Date(Date.now() + 365 * 24 * 3600 * 1000); // 365 días (< 398 días exigidos por Chrome)

  // 1. Clave y Certificado CA Raíz
  const caKeys = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const caSpki = caKeys.publicKey.export({ type: 'spki', format: 'der' });
  const caSkiHash = crypto.createHash('sha1').update(caSpki).digest();
  const caName = buildName('Mahjong Imperial Local Root CA', 'Mahjong Imperial Offline');

  const caSerial = crypto.randomBytes(16);
  caSerial[0] &= 0x7f;

  // keyUsage: digitalSignature(0), keyCertSign(5), cRLSign(6) -> byte 0b10000110 = 0x86, unusedBits = 1
  const caExts = seq([
    buildExtension('2.5.29.19', true, seq([boolTrue()])), // basicConstraints CA:TRUE
    buildExtension('2.5.29.15', true, asn1BitString(Buffer.from([0x86]), 1)), // keyUsage
    buildExtension('2.5.29.14', false, octets(caSkiHash)) // subjectKeyIdentifier
  ]);

  const algId = seq([oid('1.2.840.113549.1.1.11'), asn1Null()]);
  const caTbs = seq([
    asn1(0xa0, asn1Int(2)), // v3
    asn1Int(caSerial),
    algId,
    caName,
    seq([utcTime(now), utcTime(caUntil)]),
    caName,
    caSpki,
    asn1(0xa3, caExts)
  ]);

  const caCertDer = signTbs(caTbs, caKeys.privateKey);
  const caCertPem = toPem('CERTIFICATE', caCertDer);

  // 2. Clave y Certificado TLS del Servidor Local firmado por la CA
  const srvKeys = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const srvSpki = srvKeys.publicKey.export({ type: 'spki', format: 'der' });
  const srvSkiHash = crypto.createHash('sha1').update(srvSpki).digest();
  const primaryIp = ipList[0] || '127.0.0.1';
  const srvName = buildName(primaryIp, 'Mahjong Imperial Server');

  const srvSerial = crypto.randomBytes(16);
  srvSerial[0] &= 0x7f;

  // Subject Alternative Names: DNS:localhost + IP:127.0.0.1 + todas las IPs LAN
  const uniqueIps = Array.from(new Set(['127.0.0.1', ...ipList]));
  const sanEntries = [
    asn1(0x82, Buffer.from('localhost', 'ascii')), // [2] dNSName
    ...uniqueIps.map((ip) => {
      const octs = ip.split('.').map((n) => Number(n) & 0xff);
      return asn1(0x87, Buffer.from(octs)); // [7] iPAddress
    })
  ];

  // keyUsage: digitalSignature(0), keyEncipherment(2) -> 0b10100000 = 0xa0, unusedBits = 5
  const srvExts = seq([
    buildExtension('2.5.29.19', true, seq([])), // basicConstraints CA:FALSE
    buildExtension('2.5.29.15', true, asn1BitString(Buffer.from([0xa0]), 5)),
    buildExtension('2.5.29.37', false, seq([oid('1.3.6.1.5.5.7.3.1')])), // serverAuth
    buildExtension('2.5.29.14', false, octets(srvSkiHash)),
    buildExtension('2.5.29.35', false, seq([asn1(0x80, caSkiHash)])), // authorityKeyIdentifier
    buildExtension('2.5.29.17', false, seq(sanEntries)) // subjectAltName
  ]);

  const srvTbs = seq([
    asn1(0xa0, asn1Int(2)),
    asn1Int(srvSerial),
    algId,
    caName, // issuer = CA
    seq([utcTime(now), utcTime(leafUntil)]),
    srvName,
    srvSpki,
    asn1(0xa3, srvExts)
  ]);

  const srvCertDer = signTbs(srvTbs, caKeys.privateKey);
  const srvCertPem = toPem('CERTIFICATE', srvCertDer);
  const srvKeyPem = srvKeys.privateKey.export({ type: 'pkcs8', format: 'pem' });
  const caKeyPem = caKeys.privateKey.export({ type: 'pkcs8', format: 'pem' });

  return { caCertDer, caCertPem, caKeyPem, srvCertPem, srvKeyPem };
}

export function loadOrCreateLocalCerts(ipList) {
  const certsDir = path.resolve('.certs');
  fs.mkdirSync(certsDir, { recursive: true });
  const caDerPath = path.join(certsDir, 'mahjong-ca.crt');
  const caPemPath = path.join(certsDir, 'mahjong-ca.pem');
  const caKeyPath = path.join(certsDir, 'mahjong-ca-key.pem');
  const ipsMetaPath = path.join(certsDir, 'ips.json');
  const srvPemPath = path.join(certsDir, 'server-cert.pem');
  const srvKeyPath = path.join(certsDir, 'server-key.pem');

  const ipKey = JSON.stringify([...ipList].sort());
  if (
    fs.existsSync(caDerPath) &&
    fs.existsSync(caPemPath) &&
    fs.existsSync(caKeyPath) &&
    fs.existsSync(srvPemPath) &&
    fs.existsSync(srvKeyPath) &&
    fs.existsSync(ipsMetaPath) &&
    fs.readFileSync(ipsMetaPath, 'utf8') === ipKey
  ) {
    return {
      caCertDer: fs.readFileSync(caDerPath),
      caCertPem: fs.readFileSync(caPemPath, 'utf8'),
      srvCertPem: fs.readFileSync(srvPemPath, 'utf8'),
      srvKeyPem: fs.readFileSync(srvKeyPath, 'utf8')
    };
  }

  const generated = generateLocalCerts(ipList);
  fs.writeFileSync(caDerPath, generated.caCertDer);
  fs.writeFileSync(caPemPath, generated.caCertPem, 'utf8');
  fs.writeFileSync(caKeyPath, generated.caKeyPem, 'utf8');
  fs.writeFileSync(srvPemPath, generated.srvCertPem, 'utf8');
  fs.writeFileSync(srvKeyPath, generated.srvKeyPem, 'utf8');
  fs.writeFileSync(ipsMetaPath, ipKey, 'utf8');
  return generated;
}

export function getLanIpv4Addresses() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const list of Object.values(nets)) {
    if (!list) continue;
    for (const info of list) {
      if (info.family === 'IPv4' && !info.internal) {
        ips.push(info.address);
      }
    }
  }
  return ips;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.crt': 'application/x-x509-ca-cert'
};

export function startLocalServers({ httpPort = 4173, httpsPort = 4443 } = {}) {
  const distDir = path.resolve('dist');
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    console.error('❌ No existe la carpeta dist/. Ejecuta primero: npm.cmd run build');
    process.exit(1);
  }

  const lanIps = getLanIpv4Addresses();
  const mainIp = lanIps[0] || '127.0.0.1';
  const certs = loadOrCreateLocalCerts(lanIps);

  function serveStatic(req, res, isHttps) {
    const parsed = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    // Descarga directa en 1 toque del certificado CA para Android
    if (parsed.pathname === '/mahjong-ca.crt') {
      res.writeHead(200, {
        'Content-Type': 'application/x-x509-ca-cert',
        'Content-Disposition': 'attachment; filename="mahjong-ca.crt"',
        'Content-Length': certs.caCertDer.length
      });
      res.end(certs.caCertDer);
      return;
    }

    // Asistente paso a paso para instalar el certificado en la tablet Android si entra por HTTP
    if (parsed.pathname === '/instalar') {
      const httpsUrl = `https://${mainIp}:${httpsPort}/`;
      const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Instalar Mahjong PWA en Android</title>
  <style>
    body{font-family:system-ui,sans-serif;background:#0b291e;color:#f8fafc;margin:0;padding:1.4rem;line-height:1.5}
    .card{max-width:600px;margin:0 auto;background:#113c2c;border:1.5px solid #eab308;border-radius:16px;padding:1.3rem}
    h1{margin-top:0;font-size:1.35rem;color:#eab308}
    .btn{display:inline-block;background:#eab308;color:#1c1917;font-weight:750;text-decoration:none;padding:0.75rem 1.1rem;border-radius:11px;margin:0.4rem 0}
    ol{padding-left:1.2rem}
    li{margin-bottom:0.7rem}
    code{background:rgba(0,0,0,0.3);padding:0.15rem 0.4rem;border-radius:5px}
  </style>
</head>
<body>
  <div class="card">
    <h1>📲 Asistente de Instalación Local en Android</h1>
    <p>Para que Android permita instalar la PWA por Wi-Fi local sin internet externo, sigue estos 3 pasos rápidos una sola vez:</p>
    <ol>
      <li>
        <strong>Descarga el certificado local:</strong><br/>
        <a class="btn" href="/mahjong-ca.crt">1️⃣ Descargar mahjong-ca.crt</a>
      </li>
      <li>
        <strong>Actívalo en tu tablet Android:</strong><br/>
        Abre <em>Ajustes → Seguridad y privacidad → Más ajustes de seguridad → Cifrado y credenciales → Instalar un certificado → Certificado de CA</em> (pulsa «Instalar de todos modos» y elige <code>mahjong-ca.crt</code> de Descargas).
      </li>
      <li>
        <strong>Abre la versión HTTPS segura e instala el juego:</strong><br/>
        <a class="btn" href="${httpsUrl}">2️⃣ Abrir Mahjong HTTPS e Instalar</a>
      </li>
    </ol>
  </div>
</body>
</html>`;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }

    let relPath = decodeURIComponent(parsed.pathname);
    if (relPath === '/' || relPath === '') relPath = '/index.html';
    const safePath = path.normalize(path.join(distDir, relPath));
    if (!safePath.startsWith(distDir)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    let targetFile = safePath;
    if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
      targetFile = path.join(distDir, 'index.html');
    }

    const ext = path.extname(targetFile).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const data = fs.readFileSync(targetFile);
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
      ...(isHttps ? { 'Strict-Transport-Security': 'max-age=300' } : {})
    });
    res.end(data);
  }

  const httpServer = http.createServer((req, res) => serveStatic(req, res, false));
  const httpsServer = https.createServer(
    { key: certs.srvKeyPem, cert: certs.srvCertPem },
    (req, res) => serveStatic(req, res, true)
  );

  httpServer.listen(httpPort, '0.0.0.0');
  httpsServer.listen(httpsPort, '0.0.0.0', () => {
    console.log('\n=========================================================================');
    console.log('🀄 SERVIDOR LOCAL MAHJONG IMPERIAL (HTTP + HTTPS EN RED WI-FI)');
    console.log('=========================================================================');
    console.log(`📡 En este PC:             https://localhost:${httpsPort}/`);
    for (const ip of lanIps) {
      console.log(`📲 Asistente Tablet Wi-Fi: http://${ip}:${httpPort}/instalar`);
      console.log(`🔐 Juego HTTPS Tablet:     https://${ip}:${httpsPort}/`);
    }
    console.log('\n💡 ¿La tablet no carga la dirección IP del PC?');
    console.log('   Es el Firewall de Windows bloqueando los puertos 4173/4443 en perfil Público.');
    console.log('   Ejecuta este comando en PowerShell (como Administrador) para permitirlo:');
    console.log(
      `   New-NetFirewallRule -DisplayName "Mahjong LAN" -Direction Inbound -Protocol TCP -LocalPort ${httpPort},${httpsPort} -Action Allow`
    );
    console.log('=========================================================================\n');
  });

  return { httpServer, httpsServer, certs, lanIps };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve('scripts/local-https-server.mjs')) {
  startLocalServers();
}
