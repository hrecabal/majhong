import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { getLanIpv4Addresses } from './local-https-server.mjs';

const PORT = 4173;

function isPortListening(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(800);
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('timeout', () => {
      socket.destroy();
      resolve(false);
    });
    socket.once('error', () => {
      socket.destroy();
      resolve(false);
    });
    socket.connect(port, '127.0.0.1');
  });
}

async function main() {
  let viteProc = null;
  const alreadyRunning = await isPortListening(PORT);
  const lanIps = getLanIpv4Addresses();

  if (alreadyRunning) {
    console.log(`\n✓ Servidor detectado en el puerto ${PORT}`);
  } else {
    console.log(`\n▶ Iniciando servidor en TODAS las interfaces de red (0.0.0.0:${PORT})...`);
    const viteBin = path.resolve('node_modules', 'vite', 'bin', 'vite.js');
    viteProc = spawn(
      process.execPath,
      [viteBin, 'preview', '--port', String(PORT), '--host', '0.0.0.0'],
      { stdio: 'inherit' }
    );
    await new Promise((r) => setTimeout(r, 1400));
  }

  for (const ip of lanIps) {
    console.log(`📡 Red Wi-Fi Local: http://${ip}:${PORT}/`);
  }

  console.log('\n======================================================================');
  console.log('🔐 Abriendo túnel HTTPS externo (evita bloqueos de Firewall / Router)');
  console.log('======================================================================\n');

  const nullFile = process.platform === 'win32' ? 'NUL' : '/dev/null';
  const sshArgs = [
    '-T',
    '-o',
    'StrictHostKeyChecking=no',
    '-o',
    `UserKnownHostsFile=${nullFile}`,
    '-o',
    'ServerAliveInterval=30',
    '-o',
    'ExitOnForwardFailure=yes',
    '-R',
    `80:127.0.0.1:${PORT}`,
    'nokey@localhost.run'
  ];

  const sshProc = spawn('ssh', sshArgs, { stdio: ['ignore', 'pipe', 'pipe'] });

  let announced = false;
  const handleChunk = (data) => {
    const text = data.toString();
    process.stdout.write(text);
    const match = text.match(/https:\/\/[a-zA-Z0-9.-]+\.lhr\.life/);
    if (match && !announced) {
      announced = true;
      console.log('\n======================================================================');
      console.log('📲 ABRE ESTE ENLACE EN CHROME EN TU TABLET ANDROID (NO REQUIERE RED LOCAL):\n');
      console.log(`   👉  ${match[0]}  👈\n`);
      console.log('1. Toca «📲 Instalar Aplicación» dentro del juego.');
      console.log('2. Cuando aparezca el icono "Mahjong" en tu tablet, pulsa Ctrl+C aquí.');
      console.log('3. ¡Listo! Ya funciona en la tablet 100% SIN INTERNET.');
      console.log('======================================================================\n');
    }
  };

  sshProc.stdout.on('data', handleChunk);
  sshProc.stderr.on('data', handleChunk);

  sshProc.on('exit', (code) => {
    if (!announced) {
      console.log(
        `\n⚠ El túnel SSH externo no pudo conectar (código ${code}). Usa en su lugar el servidor HTTPS Wi-Fi local:\n   npm.cmd run preview:lan`
      );
    }
  });

  const cleanup = () => {
    sshProc.kill();
    if (viteProc) viteProc.kill();
    process.exit(0);
  };

  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);
}

main();
