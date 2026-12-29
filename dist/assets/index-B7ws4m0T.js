var Ze=Object.defineProperty;var et=(t,e,i)=>e in t?Ze(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var L=(t,e,i)=>et(t,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function i(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=i(n);fetch(n.href,r)}})();/*! Capacitor: https://capacitorjs.com/ - MIT License */const tt=t=>{const e=new Map;e.set("web",{name:"web"});const i=t.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:e},s=(r,o)=>{i.platforms.set(r,o)},n=r=>{i.platforms.has(r)&&(i.currentPlatform=i.platforms.get(r))};return i.addPlatform=s,i.setPlatform=n,i},it=t=>t.CapacitorPlatforms=tt(t),Ne=it(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});Ne.addPlatform;Ne.setPlatform;var ae;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(ae||(ae={}));class we extends Error{constructor(e,i,s){super(e),this.message=e,this.code=i,this.data=s}}const st=t=>{var e,i;return t?.androidBridge?"android":!((i=(e=t?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||i===void 0)&&i.bridge?"ios":"web"},nt=t=>{var e,i,s,n,r;const o=t.CapacitorCustomPlatform||null,a=t.Capacitor||{},l=a.Plugins=a.Plugins||{},c=t.CapacitorPlatforms,u=()=>o!==null?o.name:st(t),p=((e=c?.currentPlatform)===null||e===void 0?void 0:e.getPlatform)||u,m=()=>p()!=="web",F=((i=c?.currentPlatform)===null||i===void 0?void 0:i.isNativePlatform)||m,w=g=>{const x=I.get(g);return!!(x?.platforms.has(p())||A(g))},E=((s=c?.currentPlatform)===null||s===void 0?void 0:s.isPluginAvailable)||w,S=g=>{var x;return(x=a.PluginHeaders)===null||x===void 0?void 0:x.find(R=>R.name===g)},A=((n=c?.currentPlatform)===null||n===void 0?void 0:n.getPluginHeader)||S,N=g=>t.console.error(g),V=(g,x,R)=>Promise.reject(`${R} does not have an implementation of "${x}".`),I=new Map,Q=(g,x={})=>{const R=I.get(g);if(R)return console.warn(`Capacitor plugin "${g}" already registered. Cannot register plugins twice.`),R.proxy;const k=p(),d=A(g);let M;const q=async()=>(!M&&k in x?M=typeof x[k]=="function"?M=await x[k]():M=x[k]:o!==null&&!M&&"web"in x&&(M=typeof x.web=="function"?M=await x.web():M=x.web),M),B=(_,z)=>{var W,Y;if(d){const J=d?.methods.find(H=>z===H.name);if(J)return J.rtype==="promise"?H=>a.nativePromise(g,z.toString(),H):(H,ue)=>a.nativeCallback(g,z.toString(),H,ue);if(_)return(W=_[z])===null||W===void 0?void 0:W.bind(_)}else{if(_)return(Y=_[z])===null||Y===void 0?void 0:Y.bind(_);throw new we(`"${g}" plugin is not implemented on ${k}`,ae.Unimplemented)}},se=_=>{let z;const W=(...Y)=>{const J=q().then(H=>{const ue=B(H,_);if(ue){const fe=ue(...Y);return z=fe?.remove,fe}else throw new we(`"${g}.${_}()" is not implemented on ${k}`,ae.Unimplemented)});return _==="addListener"&&(J.remove=async()=>z()),J};return W.toString=()=>`${_.toString()}() { [capacitor code] }`,Object.defineProperty(W,"name",{value:_,writable:!1,configurable:!1}),W},Le=se("addListener"),Fe=se("removeListener"),Xe=(_,z)=>{const W=Le({eventName:_},z),Y=async()=>{const H=await W;Fe({eventName:_,callbackId:H},z)},J=new Promise(H=>W.then(()=>H({remove:Y})));return J.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Y()},J},xe=new Proxy({},{get(_,z){switch(z){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return d?Xe:Le;case"removeListener":return Fe;default:return se(z)}}});return l[g]=xe,I.set(g,{name:g,proxy:xe,platforms:new Set([...Object.keys(x),...d?[k]:[]])}),xe},f=((r=c?.currentPlatform)===null||r===void 0?void 0:r.registerPlugin)||Q;return a.convertFileSrc||(a.convertFileSrc=g=>g),a.getPlatform=p,a.handleError=N,a.isNativePlatform=F,a.isPluginAvailable=E,a.pluginMethodNoop=V,a.registerPlugin=f,a.Exception=we,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},rt=t=>t.Capacitor=nt(t),ee=rt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),qe=ee.registerPlugin;ee.Plugins;class De{constructor(e){this.listeners={},this.retainedEventArguments={},this.windowListeners={},e&&(console.warn(`Capacitor WebPlugin "${e.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=e)}addListener(e,i){let s=!1;this.listeners[e]||(this.listeners[e]=[],s=!0),this.listeners[e].push(i);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),s&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,i);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,i,s){const n=this.listeners[e];if(!n){if(s){let r=this.retainedEventArguments[e];r||(r=[]),r.push(i),this.retainedEventArguments[e]=r}return}n.forEach(r=>r(i))}hasListeners(e){return!!this.listeners[e].length}registerWindowListener(e,i){this.windowListeners[i]={registered:!1,windowEventName:e,pluginEventName:i,handler:s=>{this.notifyListeners(i,s)}}}unimplemented(e="not implemented"){return new ee.Exception(e,ae.Unimplemented)}unavailable(e="not available"){return new ee.Exception(e,ae.Unavailable)}async removeListener(e,i){const s=this.listeners[e];if(!s)return;const n=s.indexOf(i);this.listeners[e].splice(n,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const i=this.retainedEventArguments[e];i&&(delete this.retainedEventArguments[e],i.forEach(s=>{this.notifyListeners(e,s)}))}}const Ie=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Re=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class at extends De{async getCookies(){const e=document.cookie,i={};return e.split(";").forEach(s=>{if(s.length<=0)return;let[n,r]=s.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");n=Re(n).trim(),r=Re(r).trim(),i[n]=r}),i}async setCookie(e){try{const i=Ie(e.key),s=Ie(e.value),n=`; expires=${(e.expires||"").replace("expires=","")}`,r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${i}=${s||""}${n}; path=${r}; ${o};`}catch(i){return Promise.reject(i)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(i){return Promise.reject(i)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const i of e)document.cookie=i.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}qe("CapacitorCookies",{web:()=>new at});const ot=async t=>new Promise((e,i)=>{const s=new FileReader;s.onload=()=>{const n=s.result;e(n.indexOf(",")>=0?n.split(",")[1]:n)},s.onerror=n=>i(n),s.readAsDataURL(t)}),lt=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(n=>n.toLocaleLowerCase()).reduce((n,r,o)=>(n[r]=t[e[o]],n),{})},ct=(t,e=!0)=>t?Object.entries(t).reduce((s,n)=>{const[r,o]=n;let a,l;return Array.isArray(o)?(l="",o.forEach(c=>{a=e?encodeURIComponent(c):c,l+=`${r}=${a}&`}),l.slice(0,-1)):(a=e?encodeURIComponent(o):o,l=`${r}=${a}`),`${s}&${l}`},"").substr(1):null,dt=(t,e={})=>{const i=Object.assign({method:t.method||"GET",headers:t.headers},e),n=lt(t.headers)["content-type"]||"";if(typeof t.data=="string")i.body=t.data;else if(n.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(t.data||{}))r.set(o,a);i.body=r.toString()}else if(n.includes("multipart/form-data")||t.data instanceof FormData){const r=new FormData;if(t.data instanceof FormData)t.data.forEach((a,l)=>{r.append(l,a)});else for(const a of Object.keys(t.data))r.append(a,t.data[a]);i.body=r;const o=new Headers(i.headers);o.delete("content-type"),i.headers=o}else(n.includes("application/json")||typeof t.data=="object")&&(i.body=JSON.stringify(t.data));return i};class ut extends De{async request(e){const i=dt(e,e.webFetchExtra),s=ct(e.params,e.shouldEncodeUrlParams),n=s?`${e.url}?${s}`:e.url,r=await fetch(n,i),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await r.blob(),l=await ot(c);break;case"json":l=await r.json();break;case"document":case"text":default:l=await r.text()}const u={};return r.headers.forEach((p,m)=>{u[m]=p}),{data:l,headers:u,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}qe("CapacitorHttp",{web:()=>new ut});class ft{constructor(){L(this,"deferredPrompt",null);L(this,"installed",!1);L(this,"offlineReady",!1);L(this,"swError",null);L(this,"manifestLoaded",!1);L(this,"listeners",new Set);if(typeof window>"u")return;this.installed=this.detectStandalone(),window.addEventListener("beforeinstallprompt",i=>{i.preventDefault(),this.deferredPrompt=i,this.notify()}),window.addEventListener("appinstalled",()=>{this.deferredPrompt=null,this.installed=!0,this.notify()}),window.matchMedia?.("(display-mode: standalone)")?.addEventListener?.("change",i=>{i.matches&&(this.installed=!0,this.deferredPrompt=null,this.notify())}),window.addEventListener("online",()=>this.notify()),window.addEventListener("offline",()=>this.notify())}detectStandalone(){if(typeof window>"u")return!1;if(ee.isNativePlatform())return!0;const e=window.matchMedia?.("(display-mode: standalone)").matches||window.matchMedia?.("(display-mode: fullscreen)").matches,i=!!window.navigator.standalone;return!!(e||i)}isInstalled(){return this.installed||this.detectStandalone()}canTriggerNativePrompt(){return!this.isInstalled()&&this.deferredPrompt!==null}isOfflineReady(){return this.offlineReady||ee.isNativePlatform()}isCurrentlyOffline(){return typeof navigator>"u"?!1:navigator.onLine===!1}isSecureContextAvailable(){return typeof window>"u"?!0:!!window.isSecureContext}getDiagnostics(){const e=this.swError??"",i=/ssl|certificate|cert|security/i.test(e);return{url:typeof window<"u"?window.location.origin:"",isSecureContext:this.isSecureContextAvailable(),swSupported:typeof navigator<"u"&&"serviceWorker"in navigator,swActive:this.offlineReady,swError:this.swError,isSslCertError:i,manifestLoaded:this.manifestLoaded,hasInstallPrompt:this.deferredPrompt!==null,isInstalled:this.isInstalled()}}async triggerInstallPrompt(){if(!this.deferredPrompt)return"unavailable";const e=this.deferredPrompt;this.deferredPrompt=null;try{await e.prompt();const i=await e.userChoice;return i.outcome==="accepted"&&(this.installed=!0),this.notify(),i.outcome}catch{return this.notify(),"unavailable"}}registerServiceWorker(){if(typeof window>"u"||ee.isNativePlatform())return;if(fetch("./manifest.json").then(i=>{i.ok&&(this.manifestLoaded=!0,this.notify())}).catch(()=>{}),!("serviceWorker"in navigator)){this.swError="Service Worker bloqueado por falta de HTTPS válido.",this.notify();return}const e=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).then(i=>{this.swError=null,i.active&&(this.offlineReady=!0,this.notify()),i.addEventListener("updatefound",()=>{const s=i.installing;s&&s.addEventListener("statechange",()=>{(s.state==="activated"||s.state==="installed")&&(this.offlineReady=!0,this.notify())})})}).catch(i=>{this.swError=i instanceof Error?i.message:String(i),this.notify()}),navigator.serviceWorker.ready.then(()=>{this.swError=null,this.offlineReady=!0,this.notify()}).catch(()=>{})};document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0})}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(const e of this.listeners)e()}}const re=new ft;class ht{constructor(){L(this,"ctx",null);L(this,"enabled",!0)}setEnabled(e){this.enabled=e}isEnabled(){return this.enabled}ensureContext(){if(!this.enabled||typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}playSelect(){const e=this.ensureContext();if(!e)return;const i=e.currentTime,s=e.createOscillator(),n=e.createGain();s.type="triangle",s.frequency.setValueAtTime(780,i),s.frequency.exponentialRampToValueAtTime(340,i+.055),n.gain.setValueAtTime(.18,i),n.gain.exponentialRampToValueAtTime(.001,i+.06),s.connect(n),n.connect(e.destination),s.start(i),s.stop(i+.065)}playTileClack(){const e=this.ensureContext();if(!e)return;const i=e.currentTime;[0,.032].forEach((s,n)=>{const r=e.createOscillator(),o=e.createGain();r.type="sine";const a=n===0?960:1240;r.frequency.setValueAtTime(a,i+s),r.frequency.exponentialRampToValueAtTime(280,i+s+.065),o.gain.setValueAtTime(n===0?.22:.16,i+s),o.gain.exponentialRampToValueAtTime(.001,i+s+.07),r.connect(o),o.connect(e.destination),r.start(i+s),r.stop(i+s+.075)})}playMatch(){const e=this.ensureContext();if(!e)return;this.playTileClack();const i=e.currentTime;[523.25,659.25].forEach((s,n)=>{const r=e.createOscillator(),o=e.createGain();r.type="sine";const a=i+.03+n*.045;r.frequency.setValueAtTime(s,a),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.22),r.connect(o),o.connect(e.destination),r.start(a),r.stop(a+.24)})}playBlocked(){const e=this.ensureContext();if(!e)return;const i=e.currentTime,s=e.createOscillator(),n=e.createGain();s.type="sine",s.frequency.setValueAtTime(190,i),s.frequency.exponentialRampToValueAtTime(125,i+.09),n.gain.setValueAtTime(.15,i),n.gain.exponentialRampToValueAtTime(.001,i+.1),s.connect(n),n.connect(e.destination),s.start(i),s.stop(i+.11)}playCall(){const e=this.ensureContext();if(!e)return;const i=e.currentTime;[440,587.33,880].forEach((s,n)=>{const r=e.createOscillator(),o=e.createGain();r.type="triangle";const a=i+n*.055;r.frequency.setValueAtTime(s,a),o.gain.setValueAtTime(.14,a),o.gain.exponentialRampToValueAtTime(.001,a+.25),r.connect(o),o.connect(e.destination),r.start(a),r.stop(a+.26)})}playVictory(){const e=this.ensureContext();if(!e)return;const i=e.currentTime;[523.25,587.33,659.25,783.99,1046.5].forEach((n,r)=>{const o=e.createOscillator(),a=e.createGain();o.type="sine";const l=i+r*.09;o.frequency.setValueAtTime(n,l),a.gain.setValueAtTime(.18,l),a.gain.exponentialRampToValueAtTime(.001,l+.55),o.connect(a),a.connect(e.destination),o.start(l),o.stop(l+.58)})}playTriumph(){const e=this.ensureContext();if(!e)return;this.playTileClack();const i=e.currentTime,s=(n,r,o,a)=>{const l=i+r,c=e.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(2800,l),c.frequency.exponentialRampToValueAtTime(1450,l+o);const u=e.createGain();u.gain.setValueAtTime(.001,l),u.gain.linearRampToValueAtTime(1,l+.018),u.gain.setValueAtTime(.86,l+Math.min(.09,o*.35)),u.gain.exponentialRampToValueAtTime(.001,l+o),c.connect(u),u.connect(e.destination);for(const p of n){const m=e.createOscillator(),F=e.createGain();m.type="sawtooth",m.frequency.setValueAtTime(p,l),m.detune.setValueAtTime(3,l),F.gain.setValueAtTime(a*.55,l),m.connect(F),F.connect(c),m.start(l),m.stop(l+o+.03);const w=e.createOscillator(),E=e.createGain();w.type="triangle",w.frequency.setValueAtTime(p,l),w.detune.setValueAtTime(-3,l),E.gain.setValueAtTime(a*.75,l),w.connect(E),E.connect(c),w.start(l),w.stop(l+o+.03)}};s([196,392],.07,.13,.1),s([261.63,523.25],.21,.13,.105),s([329.63,659.25],.35,.13,.11),s([392,523.25,783.99],.49,.23,.1),s([329.63,659.25],.74,.13,.1),s([261.63,392,523.25,659.25,783.99,1046.5],.89,1.3,.075),[1046.5,1318.51,1567.98,2093].forEach((n,r)=>{const o=e.createOscillator(),a=e.createGain();o.type="sine";const l=i+.92+r*.07;o.frequency.setValueAtTime(n,l),a.gain.setValueAtTime(.07,l),a.gain.exponentialRampToValueAtTime(.001,l+.7),o.connect(a),a.connect(e.destination),o.start(l),o.stop(l+.73)})}playFireworkBurst(){const e=this.ensureContext();if(!e)return;const i=e.currentTime,s=.26,n=Math.max(1,Math.floor(e.sampleRate*s)),r=e.createBuffer(1,n,e.sampleRate),o=r.getChannelData(0);for(let u=0;u<n;u++)o[u]=(Math.random()*2-1)*Math.exp(-u/(n*.32));const a=e.createBufferSource();a.buffer=r;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(920+Math.random()*380,i),l.frequency.exponentialRampToValueAtTime(280,i+s),l.Q.setValueAtTime(.85,i);const c=e.createGain();c.gain.setValueAtTime(.001,i),c.gain.linearRampToValueAtTime(.14,i+.008),c.gain.exponentialRampToValueAtTime(.001,i+s),a.connect(l),l.connect(c),c.connect(e.destination),a.start(i),a.stop(i+s+.02)}}const P=new ht;function h(t,e,i,s,n){const r=[];for(let o=0;o<s;o++)for(let a=0;a<e;a++)r.push({gx:t+a*2,gy:i+o*2,gz:n});return r}function pt(){const t=[];return[12,8,10,12,12,10,8,12].forEach((i,s)=>{const n=2+(12-i);for(let r=0;r<i;r++)t.push({gx:n+r*2,gy:s*2,gz:0})}),t.push({gx:0,gy:7,gz:0}),t.push({gx:26,gy:7,gz:0}),t.push({gx:28,gy:7,gz:0}),t.push(...h(8,6,2,6,1)),t.push(...h(10,4,4,4,2)),t.push(...h(12,2,6,2,3)),t.push({gx:13,gy:7,gz:4}),t}function gt(){const t=[];return t.push(...h(2,10,0,6,0)),t.push(...h(0,1,2,4,0)),t.push(...h(22,1,2,4,0)),t.push(...h(4,8,1,5,1)),t.push(...h(6,6,2,4,2)),t.push(...h(8,4,4,2,3)),t.push(...h(9,3,5,1,4)),t.push({gx:11,gy:5,gz:5}),t}function mt(){const t=[];t.push(...h(2,10,2,6,0));for(const e of[4,6,16,18])t.push({gx:e,gy:0,gz:0}),t.push({gx:e,gy:14,gz:0});for(const e of[4,6,8,10])t.push({gx:0,gy:e,gz:0}),t.push({gx:22,gy:e,gz:0});return t.push(...h(2,3,2,2,1)),t.push(...h(16,3,2,2,1)),t.push(...h(2,3,10,2,1)),t.push(...h(16,3,10,2,1)),t.push(...h(8,4,4,4,1)),t.push(...h(3,2,2,2,2)),t.push(...h(17,2,2,2,2)),t.push(...h(3,2,10,2,2)),t.push(...h(17,2,10,2,2)),t.push(...h(10,2,6,2,2)),t.push({gx:4,gy:3,gz:3}),t.push({gx:18,gy:3,gz:3}),t.push({gx:4,gy:11,gz:3}),t.push({gx:18,gy:11,gz:3}),t.push(...h(10,2,6,2,3)),t}function yt(){const t=[];return t.push(...h(2,4,0,7,0)),t.push(...h(18,4,0,7,0)),t.push(...h(10,4,2,5,0)),t.push({gx:0,gy:4,gz:0},{gx:0,gy:8,gz:0}),t.push({gx:26,gy:4,gz:0},{gx:26,gy:8,gz:0}),t.push(...h(3,3,2,5,1)),t.push(...h(19,3,2,5,1)),t.push(...h(10,4,4,3,1)),t.push(...h(4,2,4,3,2)),t.push(...h(20,2,4,3,2)),t.push(...h(11,3,5,2,2)),t.push({gx:5,gy:6,gz:3}),t.push({gx:21,gy:6,gz:3}),t.push({gx:12,gy:6,gz:3}),t.push({gx:14,gy:6,gz:3}),t}function bt(){const t=[];return t.push(...h(2,3,3,4,0)),t.push({gx:0,gy:4,gz:0},{gx:0,gy:8,gz:0}),t.push(...h(8,4,0,4,0)),t.push(...h(12,4,2,6,0)),t.push(...h(16,4,6,4,0)),t.length=0,t.push({gx:0,gy:4,gz:0},{gx:0,gy:8,gz:0}),t.push(...h(2,3,2,5,0)),t.push(...h(8,2,0,6,0)),t.push(...h(12,3,0,7,0)),t.push(...h(18,2,2,6,0)),t.push(...h(22,3,2,5,0)),t.push({gx:28,gy:4,gz:0},{gx:28,gy:6,gz:0},{gx:28,gy:8,gz:0}),t.push(...h(3,2,4,3,1)),t.push(...h(8,2,2,4,1)),t.push(...h(12,3,3,4,1)),t.push(...h(18,2,4,4,1)),t.push(...h(23,2,4,3,1)),t.push(...h(4,1,5,2,2)),t.push(...h(10,5,4,2,2)),t.push(...h(20,2,5,2,2)),t.push(...h(24,1,5,2,2)),t.push({gx:4,gy:6,gz:3}),t.push({gx:11,gy:5,gz:3}),t.push({gx:13,gy:5,gz:3}),t.push({gx:15,gy:5,gz:3}),t.push({gx:21,gy:6,gz:3}),t.push({gx:13,gy:5,gz:4}),t}const Se=[{id:"turtle",name:"Tortuga Clásica",difficulty:"Clásico",description:"La formación tradicional de Shanghai de 5 alturas equilibrada.",slots:pt()},{id:"pyramid",name:"Gran Pirámide",difficulty:"Media",description:"Zigurat imperial escalonado de 6 niveles hasta la cúspide.",slots:gt()},{id:"fortress",name:"Fortaleza Imperial",difficulty:"Media",description:"Cuatro torres vigías en las esquinas rodeando el bastión central.",slots:mt()},{id:"bridge",name:"Puente de Jade",difficulty:"Alta",description:"Dos pagodas gemelas conectadas por un arco elevado sobre el agua.",slots:yt()},{id:"dragon",name:"Dragón Imperial",difficulty:"Experto",description:"Silueta sinuosa de espinazo alto con la perla imperial en la cima.",slots:bt()}];function ye(t){return Se.find(e=>e.id===t)??Se[0]}const vt=[{level:1,name:"Nivel 1",tileCount:20,requiredPoints:0,pointsPerPair:15,clearBonus:50},{level:2,name:"Nivel 2",tileCount:32,requiredPoints:540,pointsPerPair:15,clearBonus:80},{level:3,name:"Nivel 3",tileCount:44,requiredPoints:1440,pointsPerPair:16,clearBonus:110},{level:4,name:"Nivel 4",tileCount:58,requiredPoints:2700,pointsPerPair:16,clearBonus:140},{level:5,name:"Nivel 5",tileCount:72,requiredPoints:4350,pointsPerPair:17,clearBonus:170},{level:6,name:"Nivel 6",tileCount:86,requiredPoints:6600,pointsPerPair:17,clearBonus:200},{level:7,name:"Nivel 7",tileCount:100,requiredPoints:9300,pointsPerPair:18,clearBonus:240},{level:8,name:"Nivel 8",tileCount:116,requiredPoints:12600,pointsPerPair:19,clearBonus:280},{level:9,name:"Nivel 9",tileCount:130,requiredPoints:16500,pointsPerPair:20,clearBonus:350},{level:10,name:"Nivel 10",tileCount:144,requiredPoints:21e3,pointsPerPair:22,clearBonus:500}];function xt(t,e){return t.gz===0?!0:e.some(i=>i.gz===t.gz-1&&Math.abs(i.gx-t.gx)<2&&Math.abs(i.gy-t.gy)<2)}function wt(t){const e=ye("turtle").slots;if(t>=e.length)return[...e];const i=[...e].sort((r,o)=>{const a=r.gz*3.1+Math.hypot((r.gx-13)*.45,(r.gy-7)*.62),l=o.gz*3.1+Math.hypot((o.gx-13)*.45,(o.gy-7)*.62);return Math.abs(a-l)>1e-6?a-l:r.gz!==o.gz?r.gz-o.gz:r.gy!==o.gy?r.gy-o.gy:r.gx-o.gx}),s=[],n=new Set;for(;s.length<t;){let r=!1;for(const o of i)if(!n.has(o)&&xt(o,s)){s.push(o),n.add(o),r=!0;break}if(!r)break}return s}const ge=vt.map(t=>({...t,slots:wt(t.tileCount)}));function te(t){return ge.find(e=>e.level===t)??ge[0]}function Ve(t){let e=1;for(const i of ge)t>=i.requiredPoints&&(e=i.level);return e}const $t=[{id:"jade",name:"Jade",description:"Tapete clásico verde esmeralda",accent:"#eab308"},{id:"wood",name:"Cerezo",description:"Mesa cálida de caoba oriental",accent:"#f59e0b"},{id:"night",name:"Noche",description:"Azul pizarra profundo",accent:"#38bdf8"},{id:"linen",name:"Seda",description:"Tono pergamino de alto contraste",accent:"#0f766e"}],O={SETTINGS:"majhong_offline_settings_v1",STATS:"majhong_offline_stats_v1",SOLITAIRE_SAVE:"majhong_offline_solitaire_save_v2",CAREER_STORE:"majhong_offline_career_v1"},St={theme:"jade",soundEnabled:!0,highlightFreeTiles:!0,showCornerIndices:!0},kt={solitaireByLayout:{}},Pt={activeKey:null,profiles:{}};function be(t){return t.trim().toLowerCase()}function Pe(t,e){try{const i=localStorage.getItem(t);return i?{...e,...JSON.parse(i)}:e}catch{return e}}function Z(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function Ct(){return Pe(O.SETTINGS,St)}function he(t){Z(O.SETTINGS,t)}function Ce(){return{solitaireByLayout:Pe(O.STATS,kt).solitaireByLayout??{}}}function Et(t){const e=Ce(),i=e.solitaireByLayout[t]??{gamesWon:0,gamesPlayed:0,bestTimeSec:null,bestMoves:null};e.solitaireByLayout[t]={...i,gamesPlayed:i.gamesPlayed+1},Z(O.STATS,e)}function Tt(t,e,i){const s=Ce(),n=s.solitaireByLayout[t]??{gamesWon:0,gamesPlayed:1,bestTimeSec:null,bestMoves:null},r={gamesPlayed:Math.max(1,n.gamesPlayed),gamesWon:n.gamesWon+1,bestTimeSec:n.bestTimeSec===null?e:Math.min(n.bestTimeSec,e),bestMoves:n.bestMoves===null?i:Math.min(n.bestMoves,i)};return s.solitaireByLayout[t]=r,Z(O.STATS,s),r}function K(){const t=Pe(O.CAREER_STORE,Pt),e=t.profiles??{};for(const i of Object.values(e)){const s=Ve(i.points??0);i.unlockedLevel=s,!i.currentLevel||i.currentLevel<1?i.currentLevel=1:i.currentLevel>s&&(i.currentLevel=s),i.extraModesUnlocked=i.currentLevel>=10,i.updatedAt=i.updatedAt??0}return{activeKey:t.activeKey??null,profiles:e}}function $e(){const t=K();return Object.values(t.profiles).sort((e,i)=>(i.updatedAt??0)-(e.updatedAt??0))}function Mt(){const t=K();return t.activeKey?t.profiles[t.activeKey]??null:null}function He(t){const e=t.trim().slice(0,20);if(!e)return null;const i=be(e),s=K(),n={nickname:e,points:0,currentLevel:1,unlockedLevel:1,extraModesUnlocked:!1,updatedAt:Date.now(),levels:{}};s.profiles[i]=n,s.activeKey=i,Z(O.CAREER_STORE,s);try{localStorage.removeItem(`${O.SOLITAIRE_SAVE}_${i}`)}catch{}return n}function _e(t){const e=t.trim().slice(0,20);if(!e)return null;const i=be(e),s=K(),n=s.profiles[i];return n?(n.nickname=e,n.updatedAt=Date.now(),s.activeKey=i,Z(O.CAREER_STORE,s),n):He(e)}function le(t){if(t.currentLevel>=10)return!1;const e=te(t.currentLevel+1).requiredPoints;return t.points>=e}function Oe(t){const e=K(),i=t?be(t):e.activeKey;if(!i||!e.profiles[i])return null;e.activeKey=i;const s=e.profiles[i];if(!le(s))return null;s.currentLevel+=1,s.unlockedLevel=Math.max(s.unlockedLevel,s.currentLevel),s.currentLevel>=10&&(s.extraModesUnlocked=!0),s.updatedAt=Date.now(),Z(O.CAREER_STORE,e);try{localStorage.removeItem(`${O.SOLITAIRE_SAVE}_${i}`)}catch{}return s}function At(t,e,i){const s=K();if(!s.activeKey||!s.profiles[s.activeKey])return null;const n=s.profiles[s.activeKey];n.points=Math.max(0,n.points+Math.round(e)),n.unlockedLevel=Ve(n.points),n.updatedAt=Date.now();const r=n.levels[t]??{wins:0,bestTimeSec:null,bestScore:0};return n.levels[t]={wins:r.wins+1,bestTimeSec:r.bestTimeSec===null?i:Math.min(r.bestTimeSec,i),bestScore:Math.max(r.bestScore,e)},Z(O.CAREER_STORE,s),{profile:n,readyForNextLevel:le(n)}}function Be(t){const e=K();if(!e.activeKey||!e.profiles[e.activeKey])return null;const i=e.profiles[e.activeKey];return i.points=Math.max(0,i.points+Math.round(t)),i.updatedAt=Date.now(),Z(O.CAREER_STORE,e),i}function U(t){try{const e=K(),i=e.activeKey?`_${e.activeKey}`:"",s=`${O.SOLITAIRE_SAVE}${i}`;t===null?localStorage.removeItem(s):localStorage.setItem(s,JSON.stringify(t))}catch{}}function ze(t){try{const e=K(),i=t?be(t):e.activeKey,s=i?`_${i}`:"",n=localStorage.getItem(`${O.SOLITAIRE_SAVE}${s}`);return n?JSON.parse(n):null}catch{return null}}const Lt=["Este","Sur","Oeste","Norte"],Ft=["E","S","O","N"],It=["Dragón Rojo","Dragón Verde","Dragón Blanco"],Rt=["DR","DV","DB"],_t=["#c0292b","#157a4c","#245299"],Ot=["Flor de Ciruelo","Orquídea","Crisantemo","Bambú Noble"],Bt=["Primavera","Verano","Otoño","Invierno"],G={},Ee=[];function ie(t){G[t.faceId]=t,Ee.push(t.faceId)}for(let t=1;t<=9;t++)ie({faceId:`dots-${t}`,suit:"dots",value:t,solitaireMatchKey:`dots-${t}`,nameEs:`${t} de Círculos`,cornerLabel:`${t}`,cornerColor:"#1f4e8c"});for(let t=1;t<=9;t++)ie({faceId:`bamboo-${t}`,suit:"bamboo",value:t,solitaireMatchKey:`bamboo-${t}`,nameEs:`${t} de Bambú`,cornerLabel:`${t}`,cornerColor:"#167044"});for(let t=1;t<=9;t++)ie({faceId:`characters-${t}`,suit:"characters",value:t,solitaireMatchKey:`characters-${t}`,nameEs:`${t} de Caracteres`,cornerLabel:`${t}`,cornerColor:"#b32424"});for(let t=1;t<=4;t++)ie({faceId:`winds-${t}`,suit:"winds",value:t,solitaireMatchKey:`winds-${t}`,nameEs:`Viento ${Lt[t-1]}`,cornerLabel:Ft[t-1],cornerColor:"#1d2939"});for(let t=1;t<=3;t++)ie({faceId:`dragons-${t}`,suit:"dragons",value:t,solitaireMatchKey:`dragons-${t}`,nameEs:It[t-1],cornerLabel:Rt[t-1],cornerColor:_t[t-1]});for(let t=1;t<=4;t++)ie({faceId:`flowers-${t}`,suit:"flowers",value:t,solitaireMatchKey:"flowers-any",nameEs:Ot[t-1],cornerLabel:`F${t}`,cornerColor:"#a62660"});for(let t=1;t<=4;t++)ie({faceId:`seasons-${t}`,suit:"seasons",value:t,solitaireMatchKey:"seasons-any",nameEs:Bt[t-1],cornerLabel:`E${t}`,cornerColor:"#9c5711"});function zt(){const t=[];let e=1;for(const i of Ee){const s=G[i],n=s.suit==="flowers"||s.suit==="seasons"?1:4;for(let r=0;r<n;r++)t.push({uid:e++,def:s})}return t}function We(t,e){return t.solitaireMatchKey===e.solitaireMatchKey}function me(t){for(let e=t.length-1;e>0;e--){const i=Math.floor(Math.random()*(e+1)),s=t[e];t[e]=t[i],t[i]=s}return t}function Ue(t,e){let i=!1,s=!1;for(let n=0;n<e.length;n++){const r=e[n];if(r!==t){if(r.gz>t.gz&&Math.abs(r.gx-t.gx)<2&&Math.abs(r.gy-t.gy)<2)return!1;r.gz===t.gz&&Math.abs(r.gy-t.gy)<2&&(r.gx===t.gx-2?i=!0:r.gx===t.gx+2&&(s=!0))}}return!i||!s}function Ge(t){if(t.length%2!==0)return null;for(let i=0;i<80;i++){const s=t.map((o,a)=>a),n=[];let r=!1;for(;s.length>0;){const o=s.map(S=>t[S]),a=[];for(let S=0;S<o.length;S++)Ue(o[S],o)&&a.push(S);if(a.length<2){r=!0;break}const l=a.map(S=>{const A=o[S],N=A.gz*3.2+Math.abs(A.gx-13)*.18+Math.random()*4;return{localIdx:S,weight:N}});l.sort((S,A)=>A.weight-S.weight);const c=l[0].localIdx,u=l.slice(1,Math.min(l.length,6)),p=u[Math.floor(Math.random()*u.length)].localIdx,m=s[c],F=s[p];n.push([m,F]);const w=Math.max(c,p),E=Math.min(c,p);s.splice(w,1),s.splice(E,1)}if(!r)return n}return null}function Ke(t){const e=new Map;for(const s of t){const n=s.def.solitaireMatchKey,r=e.get(n)??[];r.push(s),e.set(n,r)}const i=[];for(const s of e.values()){me(s);for(let n=0;n+1<s.length;n+=2)i.push([s[n],s[n+1]])}return me(i)}function Qe(t,e){return e!==null?te(e).slots:ye(t).slots}function pe(t,e=null){const i=e!==null?"turtle":ye(t).id,s=Qe(i,e),n=zt(),r=Ke(n),o=Math.floor(s.length/2),a=r.slice(0,o),l=Ge(s),c=new Array(s.length);if(l&&l.length===a.length)for(let p=0;p<l.length;p++){const[m,F]=l[p],[w,E]=a[p];c[m]=w,c[F]=E}else{const p=me(a.flat());for(let m=0;m<s.length;m++)c[m]=p[m]}const u=s.map((p,m)=>({uid:c[m].uid,faceId:c[m].def.faceId,gx:p.gx,gy:p.gy,gz:p.gz,removed:!1}));return{layoutId:i,careerLevel:e,tiles:u,selectedUid:null,hintPair:null,undoStack:[],moves:0,sessionScore:0,shufflesUsed:0,hintsUsed:0,elapsedSec:0,status:"playing"}}function Te(t){return t.careerLevel!==null?te(t.careerLevel).pointsPerPair:22}function Ye(t){const e=Te(t),i=t.careerLevel??10;return e*(i===1?2:i)}function ke(t){const i=Math.floor(ce(t)/2)*Te(t);return Math.round(i/2)}function jt(t){const e=t.careerLevel!==null?te(t.careerLevel).clearBonus:500,i=t.hintsUsed===0&&t.shufflesUsed===0?40:0;return t.sessionScore+e+i}function Me(t){const e=t.tiles.filter(s=>!s.removed),i=new Set;for(const s of e)Ue(s,e)&&i.add(s.uid);return i}function de(t){const e=Me(t),i=t.tiles.filter(n=>!n.removed&&e.has(n.uid)),s=[];for(let n=0;n<i.length;n++){const r=G[i[n].faceId];for(let o=n+1;o<i.length;o++){const a=G[i[o].faceId];if(We(r,a)){const l=i[n].gz+i[o].gz;s.push({pair:[i[n].uid,i[o].uid],score:l})}}}return s.sort((n,r)=>r.score-n.score),s.map(n=>n.pair)}function ce(t){return t.tiles.reduce((e,i)=>e+(i.removed?0:1),0)}function Ae(t){if(ce(t)===0){t.status="won";return}const i=de(t);t.status=i.length===0?"stuck":"playing"}function Nt(t,e){if(t.status==="won")return"blocked";const i=t.tiles.find(a=>a.uid===e&&!a.removed);if(!i||!Me(t).has(e))return"blocked";if(t.hintPair=null,t.selectedUid===null)return t.selectedUid=e,"selected";if(t.selectedUid===e)return t.selectedUid=null,"deselected";const n=t.tiles.find(a=>a.uid===t.selectedUid&&!a.removed);if(!n)return t.selectedUid=e,"selected";const r=G[n.faceId],o=G[i.faceId];if(We(r,o)){n.removed=!0,i.removed=!0;const a=Te(t);return t.sessionScore+=a,t.undoStack.push({uidA:n.uid,uidB:i.uid,pointsDelta:a}),t.selectedUid=null,t.moves+=1,Ae(t),"matched"}return t.selectedUid=e,"switched"}function qt(t){const e=t.undoStack.pop();if(!e)return!1;const i=t.tiles.find(n=>n.uid===e.uidA),s=t.tiles.find(n=>n.uid===e.uidB);return i&&(i.removed=!1),s&&(s.removed=!1),t.sessionScore-=e.pointsDelta??0,t.selectedUid=null,t.hintPair=null,Ae(t),!0}function Dt(t){const e=de(t);if(e.length===0)return t.hintPair=null,null;const i=Ye(t);return t.hintsUsed+=1,t.sessionScore-=i,t.hintPair=e[0],t.selectedUid=e[0][0],e[0]}function Vt(t){const e=t.tiles.filter(l=>!l.removed);if(e.length<2)return!1;const s=t.status==="stuck"||de(t).length===0?ke(t):0,n=e.map(l=>({gx:l.gx,gy:l.gy,gz:l.gz})),r=e.map(l=>({uid:l.uid,def:G[l.faceId]})),o=Ke(r),a=Ge(n);if(a&&a.length===o.length)for(let l=0;l<a.length;l++){const[c,u]=a[l],[p,m]=o[l];e[c].uid=p.uid,e[c].faceId=p.def.faceId,e[u].uid=m.uid,e[u].faceId=m.def.faceId}else{me(r);for(let l=0;l<e.length;l++)e[l].uid=r[l].uid,e[l].faceId=r[l].def.faceId}return t.selectedUid=null,t.hintPair=null,t.shufflesUsed+=1,s>0&&(t.sessionScore-=s),Ae(t),!0}function Ht(t){return t.tiles.filter(e=>!e.removed).sort((e,i)=>e.gz!==i.gz?e.gz-i.gz:e.gy!==i.gy?e.gy-i.gy:e.gx-i.gx)}const v="#1d4d8f",b="#157a4c",T="#c42828",D="#c68a1c",ve="#1a2332";function $(t,e,i,s,n=!1){const r=+(i*.58).toFixed(2),o=+(i*.24).toFixed(2);let a="";const l=n?8:6;for(let c=0;c<l;c++){const u=c*Math.PI*2/l,p=+(t+Math.cos(u)*(i*.58)).toFixed(2),m=+(e+Math.sin(u)*(i*.58)).toFixed(2);a+=`<circle cx="${p}" cy="${m}" r="${+(i*.13).toFixed(2)}" fill="#fffaf0" opacity="0.92"/>`}return n?`
      <g>
        <circle cx="${t}" cy="${e}" r="${i}" fill="${b}" stroke="${ve}" stroke-width="1.8"/>
        <circle cx="${t}" cy="${e}" r="${+(i*.82).toFixed(2)}" fill="#fff9ee" stroke="${D}" stroke-width="1.5"/>
        <circle cx="${t}" cy="${e}" r="${+(i*.68).toFixed(2)}" fill="${T}"/>
        ${a}
        <circle cx="${t}" cy="${e}" r="${+(i*.36).toFixed(2)}" fill="#fff9ee" stroke="${v}" stroke-width="1.6"/>
        <circle cx="${t}" cy="${e}" r="${+(i*.2).toFixed(2)}" fill="${D}"/>
      </g>
    `:`
    <g>
      <circle cx="${t}" cy="${e}" r="${i}" fill="${s}" stroke="#ffffff" stroke-width="1"/>
      <circle cx="${t}" cy="${e}" r="${+(i*.86).toFixed(2)}" fill="none" stroke="#fffaf0" stroke-width="1.3" opacity="0.75"/>
      ${a}
      <circle cx="${t}" cy="${e}" r="${r}" fill="none" stroke="#fffaf0" stroke-width="1.1"/>
      <circle cx="${t}" cy="${e}" r="${o}" fill="#fffaf0"/>
    </g>
  `}function Wt(t){switch(t){case 1:return $(50,72,31,T,!0);case 2:return $(50,46,18,b)+$(50,96,18,v);case 3:return $(28,42,14.5,v)+$(50,71,14.5,T)+$(72,100,14.5,b);case 4:return $(32,47,15,v)+$(68,47,15,b)+$(32,95,15,b)+$(68,95,15,v);case 5:return $(30,44,13.5,v)+$(70,44,13.5,b)+$(50,71,13.5,T)+$(30,98,13.5,b)+$(70,98,13.5,v);case 6:return $(33,43,12.5,b)+$(67,43,12.5,b)+$(33,76,12.5,T)+$(67,76,12.5,T)+$(33,103,12.5,T)+$(67,103,12.5,T);case 7:return $(26,37,10.5,b)+$(50,46,10.5,b)+$(74,55,10.5,b)+$(34,80,11.5,T)+$(66,80,11.5,T)+$(34,105,11.5,T)+$(66,105,11.5,T);case 8:return[38,61,84,107].map(e=>$(34,e,10.3,v)+$(66,e,10.3,v)).join("");case 9:{const e=[26,50,74];return[{y:42,c:v},{y:72,c:T},{y:102,c:b}].map(s=>e.map(n=>$(n,s.y,10.5,s.c)).join("")).join("")}default:return""}}function C(t,e,i,s,n=0){const r=i/2,o=Math.max(6.2,i*.24),a=o/2;return`
    <g${n!==0?` transform="rotate(${n} ${t} ${e})"`:""}>
      <rect x="${+(t-a).toFixed(2)}" y="${+(e-r).toFixed(2)}" width="${+o.toFixed(2)}" height="${+i.toFixed(2)}" rx="${+(a*.85).toFixed(2)}" fill="${s}"/>
      <ellipse cx="${t}" cy="${+(e-r+1.6).toFixed(2)}" rx="${+(a*1.12).toFixed(2)}" ry="2.1" fill="${s}"/>
      <ellipse cx="${t}" cy="${+(e+r-1.6).toFixed(2)}" rx="${+(a*1.12).toFixed(2)}" ry="2.1" fill="${s}"/>
      <line x1="${+(t-a*.35).toFixed(2)}" y1="${+(e-r+3).toFixed(2)}" x2="${+(t-a*.35).toFixed(2)}" y2="${+(e+r-3).toFixed(2)}" stroke="#ffffff" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <rect x="${+(t-a*1.12).toFixed(2)}" y="${+(e-1.6).toFixed(2)}" width="${+(o*1.12).toFixed(2)}" height="3.2" rx="1.4" fill="#fffaf0"/>
      <rect x="${+(t-a*1.12).toFixed(2)}" y="${+(e-.7).toFixed(2)}" width="${+(o*1.12).toFixed(2)}" height="1.4" rx="0.7" fill="${s}"/>
    </g>
  `}function Ut(){return`
    <g>
      <!-- Rama dorada -->
      <path d="M20 98 Q50 90 82 100" fill="none" stroke="${D}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="25" cy="95" r="3" fill="${T}"/>
      <circle cx="77" cy="96" r="2.6" fill="${b}"/>
      <!-- Cola de plumas -->
      <path d="M44 82 L22 108 Q30 114 42 104 L50 86 Z" fill="${b}"/>
      <path d="M48 83 L32 112 Q42 116 51 102 L55 86 Z" fill="${v}"/>
      <!-- Cuerpo del ave -->
      <ellipse cx="53" cy="72" rx="16" ry="20" transform="rotate(-14 53 72)" fill="${b}"/>
      <!-- Pecho carmesí y dorado -->
      <path d="M45 62 Q63 64 64 81 Q52 88 43 76 Z" fill="${T}"/>
      <path d="M47 67 Q59 69 59 79 Q51 83 46 75 Z" fill="${D}" opacity="0.85"/>
      <!-- Ala detallada -->
      <path d="M39 64 Q54 58 61 77 Q46 82 38 71 Z" fill="${v}"/>
      <path d="M42 68 L56 73" stroke="#fffaf0" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Cabeza y cresta -->
      <circle cx="56" cy="47" r="10.5" fill="${b}"/>
      <path d="M51 37 Q46 28 39 32 Q45 36 48 41" fill="none" stroke="${T}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M55 37 Q53 26 46 28" fill="none" stroke="${D}" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Pico y ojo -->
      <polygon points="65,45 76,48 65,52" fill="${D}"/>
      <circle cx="58" cy="46" r="2.6" fill="#fffaf0"/>
      <circle cx="58.7" cy="46" r="1.4" fill="${ve}"/>
      <!-- Patas -->
      <line x1="49" y1="89" x2="47" y2="96" stroke="${D}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="58" y1="89" x2="59" y2="96" stroke="${D}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  `}function Gt(t){switch(t){case 1:return Ut();case 2:return C(50,49,32,v)+C(50,93,32,b);case 3:return C(50,48,30,v)+C(34,93,30,b)+C(66,93,30,b);case 4:return C(34,49,31,v)+C(66,49,31,b)+C(34,93,31,b)+C(66,93,31,v);case 5:return C(28,49,29,b)+C(72,49,29,v)+C(50,71,29,T)+C(28,93,29,v)+C(72,93,29,b);case 6:return[30,50,70].map(e=>C(e,49,29,b)).join("")+[30,50,70].map(e=>C(e,93,29,v)).join("");case 7:return C(50,39,23,T)+[30,50,70].map(e=>C(e,69,23,b)).join("")+[30,50,70].map(e=>C(e,99,23,v)).join("");case 8:return C(26,49,28,b)+C(42,50,26,b,22)+C(58,50,26,b,-22)+C(74,49,28,b)+C(26,94,28,v)+C(42,93,26,v,-22)+C(58,93,26,v,22)+C(74,94,28,v);case 9:{const e=[{x:28,c:b},{x:50,c:T},{x:72,c:v}];return[42,71,100].map(s=>e.map(n=>C(n.x,s,23,n.c)).join("")).join("")}default:return""}}const Kt=["一","二","三","四","五","六","七","八","九"];function Qt(t){const e=Kt[t-1]??"";return`
    <g>
      <text x="50" y="57" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="34" font-weight="800" fill="${ve}">${e}</text>
      <line x1="28" y1="74" x2="72" y2="74" stroke="${D}" stroke-width="1.2" opacity="0.6"/>
      <text x="50" y="98" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="34" font-weight="800" fill="${T}">萬</text>
    </g>
  `}const Yt=["東","南","西","北"],Jt=["ESTE","SUR","OESTE","NORTE"];function Xt(t){const e=Yt[t-1]??"東",i=Jt[t-1]??"ESTE";return`
    <g>
      <circle cx="50" cy="68" r="31" fill="none" stroke="${D}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.65"/>
      <text x="50" y="67" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="44" font-weight="800" fill="${ve}">${e}</text>
      <text x="50" y="111" text-anchor="middle"
        font-family="system-ui, -apple-system, sans-serif"
        font-size="9.5" font-weight="700" letter-spacing="1.2" fill="#526075">${i}</text>
    </g>
  `}function Zt(t){return t===1?`
      <g>
        <circle cx="50" cy="70" r="30" fill="#fdf2f2" stroke="${T}" stroke-width="1.5" opacity="0.9"/>
        <text x="50" y="70" text-anchor="middle" dominant-baseline="central"
          font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
          font-size="46" font-weight="800" fill="${T}">中</text>
        <text x="50" y="113" text-anchor="middle" font-family="system-ui, sans-serif"
          font-size="8.5" font-weight="700" letter-spacing="1" fill="${T}">ROJO</text>
      </g>
    `:t===2?`
      <g>
        <circle cx="50" cy="70" r="30" fill="#effaf4" stroke="${b}" stroke-width="1.5" opacity="0.9"/>
        <text x="50" y="70" text-anchor="middle" dominant-baseline="central"
          font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
          font-size="44" font-weight="800" fill="${b}">發</text>
        <text x="50" y="113" text-anchor="middle" font-family="system-ui, sans-serif"
          font-size="8.5" font-weight="700" letter-spacing="1" fill="${b}">VERDE</text>
      </g>
    `:`
    <g>
      <rect x="22" y="34" width="56" height="72" rx="7" fill="none" stroke="${v}" stroke-width="3.2"/>
      <rect x="28" y="40" width="44" height="60" rx="4" fill="none" stroke="${v}" stroke-width="1.5" stroke-dasharray="6 3"/>
      <circle cx="28" cy="40" r="2.5" fill="${v}"/>
      <circle cx="72" cy="40" r="2.5" fill="${v}"/>
      <circle cx="28" cy="100" r="2.5" fill="${v}"/>
      <circle cx="72" cy="100" r="2.5" fill="${v}"/>
      <path d="M42 70 L50 62 L58 70 L50 78 Z" fill="none" stroke="${v}" stroke-width="1.8" opacity="0.55"/>
    </g>
  `}function ei(t){const e=["梅","蘭","菊","竹"][t-1]??"梅",s=["#d43f6a","#7c3aed","#d97706","#15803d"][t-1]??"#d43f6a";let n="";const r=t===3?10:5;for(let o=0;o<r;o++){const a=o*360/r;n+=`<ellipse cx="50" cy="64" rx="${t===3?5:8.5}" ry="17" transform="rotate(${a} 50 76)" fill="${s}" opacity="0.88"/>`}return`
    <g>
      <!-- Sello imperial -->
      <rect x="66" y="16" width="18" height="18" rx="3" fill="${T}"/>
      <text x="75" y="25.5" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', Georgia, serif" font-size="12" font-weight="700" fill="#fffaf0">${e}</text>
      <!-- Tallo y hojas -->
      <path d="M50 78 Q48 98 38 112" fill="none" stroke="${b}" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="58" cy="96" rx="9" ry="4.5" transform="rotate(-24 58 96)" fill="${b}"/>
      <ellipse cx="40" cy="94" rx="8" ry="4" transform="rotate(25 40 94)" fill="${b}"/>
      <!-- Flor -->
      ${n}
      <circle cx="50" cy="76" r="6.5" fill="${D}" stroke="#fffaf0" stroke-width="1.4"/>
    </g>
  `}function ti(t){const e=["春","夏","秋","冬"][t-1]??"春",i=["PRIMAVERA","VERANO","OTOÑO","INVIERNO"][t-1]??"";let s="";return t===1?s=`
      <circle cx="50" cy="72" r="18" fill="#f59e0b" opacity="0.22"/>
      <circle cx="50" cy="72" r="11" fill="#ef4444"/>
      <path d="M34 94 Q50 82 66 94" fill="none" stroke="${b}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="88" r="4" fill="#ec4899"/>
      <circle cx="62" cy="88" r="4" fill="#ec4899"/>
    `:t===2?s=`
      <path d="M26 94 Q38 88 50 94 T74 94" fill="none" stroke="${v}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M50 54 Q60 68 50 86 Q40 68 50 54 Z" fill="#e11d48"/>
      <path d="M50 86 Q68 74 66 58 Q54 66 50 86 Z" fill="#f43f5e" opacity="0.88"/>
      <path d="M50 86 Q32 74 34 58 Q46 66 50 86 Z" fill="#f43f5e" opacity="0.88"/>
    `:t===3?s=`
      <polygon points="50,48 57,62 72,60 62,73 70,85 54,83 50,98 46,83 30,85 38,73 28,60 43,62"
        fill="#d97706" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="50" y1="60" x2="50" y2="102" stroke="${T}" stroke-width="2" stroke-linecap="round"/>
    `:s=`
      <g stroke="${v}" stroke-width="2.6" stroke-linecap="round">
        <line x1="50" y1="50" x2="50" y2="96"/>
        <line x1="30" y1="61" x2="70" y2="85"/>
        <line x1="70" y1="61" x2="30" y2="85"/>
      </g>
      <circle cx="50" cy="73" r="6" fill="#eff6ff" stroke="${v}" stroke-width="2"/>
    `,`
    <g>
      <rect x="66" y="16" width="18" height="18" rx="3" fill="${D}"/>
      <text x="75" y="25.5" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', Georgia, serif" font-size="12" font-weight="700" fill="#fffaf0">${e}</text>
      ${s}
      <text x="50" y="115" text-anchor="middle" font-family="system-ui, sans-serif"
        font-size="7.5" font-weight="700" letter-spacing="0.9" fill="#6b5235">${i}</text>
    </g>
  `}function Je(t,e=!0){let i="";switch(t.suit){case"dots":i=Wt(t.value);break;case"bamboo":i=Gt(t.value);break;case"characters":i=Qt(t.value);break;case"winds":i=Xt(t.value);break;case"dragons":i=Zt(t.value);break;case"flowers":i=ei(t.value);break;case"seasons":i=ti(t.value);break}return`${e?`<text x="14" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="${t.cornerColor}">${t.cornerLabel}</text>`:""}${i}`}function ii(t=!0){return`
    <defs>
      <!-- Cara frontal de marfil cálido -->
      <linearGradient id="tile-ivory-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fffdf8"/>
        <stop offset="65%" stop-color="#f8f1e1"/>
        <stop offset="100%" stop-color="#ebe0c8"/>
      </linearGradient>
      <!-- Cara frontal seleccionada (dorado cálido) -->
      <linearGradient id="tile-selected-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fffbeb"/>
        <stop offset="100%" stop-color="#fde68a"/>
      </linearGradient>
      <!-- Cara frontal pista (esmeralda brillante) -->
      <linearGradient id="tile-hint-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ecfdf5"/>
        <stop offset="100%" stop-color="#a7f3d0"/>
      </linearGradient>
      <!-- Dorso y base 3D de jade/bambú -->
      <linearGradient id="tile-back-jade" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1e7b56"/>
        <stop offset="100%" stop-color="#0f4c35"/>
      </linearGradient>
      <!-- Bisel lateral 3D -->
      <linearGradient id="tile-side-ivory" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#dfd2b7"/>
        <stop offset="100%" stop-color="#bfb092"/>
      </linearGradient>
      <filter id="tile-drop-shadow" x="-15%" y="-15%" width="140%" height="145%">
        <feDropShadow dx="3" dy="5" stdDeviation="3.2" flood-color="#000000" flood-opacity="0.38"/>
      </filter>
      ${Ee.map(i=>{const s=G[i];return`<g id="face-${i}">${Je(s,t)}</g>`}).join("")}
    </defs>
  `}function si(t){const{uid:e,faceId:i,x:s,y:n,z:r,isFree:o,isSelected:a,isHinted:l,dimBlocked:c}=t,u=r*11,p=a?-6:0,m=+(s-u).toFixed(1),F=+(n-u+p).toFixed(1),w=11,E=100,S=136,A=13;let N="url(#tile-ivory-grad)",V="#cbbba0",I=1.6;a?(N="url(#tile-selected-grad)",V="#d97706",I=3.4):l&&(N="url(#tile-hint-grad)",V="#059669",I=3.4);const Q=c&&!o?`<rect x="0" y="0" width="${E}" height="${S}" rx="${A}" fill="#0f172a" opacity="0.24" pointer-events="none"/>`:"";return`
    <g class="${[o?"sol-tile sol-tile--free":"sol-tile sol-tile--locked",a?"sol-tile--selected":"",l?"sol-tile--hinted":""].filter(Boolean).join(" ")}" data-uid="${e}" data-free="${o?"1":"0"}" transform="translate(${m}, ${F})">
      <!-- Sombra proyectada -->
      <rect x="${w+2}" y="${w+4}" width="${E}" height="${S}" rx="${A}" fill="#000000" opacity="0.28"/>
      <!-- Capa base inferior de jade (dorso de la ficha) -->
      <rect x="${w}" y="${w}" width="${E}" height="${S}" rx="${A}" fill="url(#tile-back-jade)" stroke="#093323" stroke-width="1.2"/>
      <!-- Capa intermedia de marfil (cuerpo 3D) -->
      <rect x="${+(w*.5).toFixed(1)}" y="${+(w*.5).toFixed(1)}" width="${E}" height="${S}" rx="${A}" fill="url(#tile-side-ivory)" stroke="#b5a485" stroke-width="1"/>
      <!-- Cara frontal superior -->
      <rect x="0" y="0" width="${E}" height="${S}" rx="${A}" fill="${N}" stroke="${V}" stroke-width="${I}"/>
      <!-- Brillo bisel interior -->
      <rect x="2.5" y="2.5" width="${E-5}" height="${S-5}" rx="${A-2}" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.65"/>
      <!-- Arte vectorial de la ficha -->
      <use href="#face-${i}"/>
      ${Q}
    </g>
  `}function je(t){const{faceId:e,concealed:i=!1,selected:s=!1,highlighted:n=!1,showCornerIndex:r=!0,className:o="",dataAttrs:a={}}=t,l=Object.entries(a).map(([F,w])=>`data-${F}="${w}"`).join(" ");if(i||!e)return`
      <svg class="mj-standalone-tile mj-standalone-tile--back ${o}" ${l} viewBox="0 0 108 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ficha oculta">
        <rect x="6" y="8" width="100" height="136" rx="13" fill="#07281c" opacity="0.38"/>
        <rect x="3" y="4" width="100" height="136" rx="13" fill="#dfd2b7"/>
        <rect x="1" y="1" width="100" height="136" rx="13" fill="#176949" stroke="#0c3f2b" stroke-width="2"/>
        <rect x="9" y="9" width="84" height="120" rx="8" fill="none" stroke="#eab308" stroke-width="1.3" opacity="0.55"/>
        <rect x="15" y="15" width="72" height="108" rx="5" fill="none" stroke="#eab308" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.4"/>
        <circle cx="51" cy="69" r="14" fill="none" stroke="#eab308" stroke-width="1.4" opacity="0.55"/>
        <path d="M43 69 L51 61 L59 69 L51 77 Z" fill="#eab308" opacity="0.45"/>
      </svg>
    `;const c=G[e],u=s?"#fef3c7":n?"#d1fae5":"#fbf6ea",p=s?"#d97706":n?"#059669":"#c8b89a",m=s||n?3.2:1.8;return`
    <svg class="mj-standalone-tile ${s?"is-selected":""} ${n?"is-highlighted":""} ${o}" ${l} viewBox="0 0 108 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c?.nameEs??e}">
      <rect x="6" y="8" width="100" height="136" rx="13" fill="#092c1f" opacity="0.32"/>
      <rect x="4" y="5" width="100" height="136" rx="13" fill="#166546"/>
      <rect x="2" y="2.5" width="100" height="136" rx="13" fill="#d7c9ad"/>
      <g transform="translate(0.5, 0.5)">
        <rect x="0" y="0" width="100" height="136" rx="13" fill="${u}" stroke="${p}" stroke-width="${m}"/>
        <rect x="3" y="3" width="94" height="130" rx="10" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>
        ${c?Je(c,r):""}
      </g>
    </svg>
  `}const ni={play:'<polygon points="6,4 19,12 6,20" fill="currentColor" stroke="none"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.4 9.2a2.7 2.7 0 1 1 3.7 2.5c-.8.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/>',trophy:'<path d="M7 4h10v4a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M8 20h8"/>',palette:'<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="12" cy="7.8" r="1.2" fill="currentColor"/><circle cx="15.5" cy="10.5" r="1.2" fill="currentColor"/><path d="M12 21a3 3 0 0 0 3-3c0-1.4-1-2.2-1-3 0-1.1.9-2 2-2h3.5"/>',book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',"volume-on":'<polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/>',"volume-off":'<polygon points="11,5 6,9 2,9 2,15 6,15 11,19" fill="currentColor" stroke="none"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',fullscreen:'<path d="M8 3H3v5"/><path d="M16 3h5v5"/><path d="M3 16v5h5"/><path d="M21 16v5h-5"/>',back:'<path d="M15 18l-6-6 6-6"/><line x1="9" y1="12" x2="20" y2="12"/>',hint:'<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.4 1.3 2.4h5c.1-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3z"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',shuffle:'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',restart:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/>',install:'<path d="M12 3v12"/><polyline points="7 10 12 15 17 10"/><path d="M5 19h14"/>',tiles:'<rect x="5" y="3" width="12" height="16" rx="2.5"/><path d="M9 21h9a2 2 0 0 0 2-2V7"/>',pairs:'<rect x="3" y="5" width="8" height="12" rx="2"/><rect x="13" y="7" width="8" height="12" rx="2"/>',clock:'<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',star:'<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" fill="currentColor" stroke="none"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',check:'<polyline points="20 6 9 17 4 12"/>',next:'<path d="M9 6l6 6-6 6"/><line x1="4" y1="12" x2="15" y2="12"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'};function y(t,e=18){return`<svg class="ui-icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ni[t]}</svg>`}const ne=[["#facc15","#fef08a"],["#fb7185","#fda4af"],["#38bdf8","#bae6fd"],["#34d399","#a7f3d0"],["#fb923c","#fde047"],["#c084fc","#f5d0fe"]];function ri(t){const e=t.durationMs;if(typeof document>"u"||typeof window>"u"){const f=setTimeout(()=>t.onComplete(),e);return()=>clearTimeout(f)}const i=t.container??document.body,s=document.createElement("canvas");s.className="victory-fireworks-canvas",s.setAttribute("aria-hidden","true"),i.appendChild(s);const n=s.getContext("2d");let r=!1,o=null;const a=[],l=()=>{o!==null&&(window.cancelAnimationFrame(o),o=null);for(const f of a)window.clearTimeout(f);a.length=0,window.removeEventListener("resize",p),s.remove()};let c=Math.max(320,window.innerWidth||800),u=Math.max(240,window.innerHeight||600);const p=()=>{if(c=Math.max(320,window.innerWidth||800),u=Math.max(240,window.innerHeight||600),!n)return;const f=Math.min(2,window.devicePixelRatio||1);s.width=Math.floor(c*f),s.height=Math.floor(u*f),n.setTransform(f,0,0,f,0,0)};p(),window.addEventListener("resize",p);const m=window.setTimeout(()=>{r||(r=!0,l(),t.onComplete())},e);if(a.push(m),!n)return()=>{r||(r=!0,l())};const F=[],w=[],E=[],S=performance.now(),A=(f,g,x,R)=>{t.onBurst?.(),E.push({x:f,y:g,radius:4,maxRadius:75+Math.random()*35,alpha:.75,color:R});const k=56;for(let M=0;M<k;M++){const q=Math.PI*2*M/k+(Math.random()-.5)*.14,B=2.6+Math.random()*4.8;w.push({x:f,y:g,prevX:f,prevY:g,vx:Math.cos(q)*B,vy:Math.sin(q)*B,color:M%3===0?R:x,alpha:1,decay:.013+Math.random()*.011,radius:2+Math.random()*1.7,twinkle:M%4===0})}const d=22;for(let M=0;M<d;M++){const q=Math.PI*2*M/d+Math.random()*.2,B=1.1+Math.random()*2.1;w.push({x:f,y:g,prevX:f,prevY:g,vx:Math.cos(q)*B,vy:Math.sin(q)*B,color:"#ffffff",alpha:.95,decay:.02+Math.random()*.012,radius:1.5+Math.random()*1.1,twinkle:!0})}},N=(f,g,x)=>{const[R,k]=ne[x%ne.length],d=c*(.25+(f-.25)*.85),M=c*f,q=u*g,B=u+10,se=22;F.push({x:d,y:B,prevX:d,prevY:B,vx:(M-d)/se,vy:(q-B)/se,targetY:q,primaryColor:R,secondaryColor:k})};A(c*.5,u*.36,ne[0][0],ne[0][1]);const V=[{delay:170,x:.28,y:.34,palette:1,direct:!0},{delay:330,x:.72,y:.32,palette:2,direct:!0},{delay:380,x:.42,y:.26,palette:3},{delay:650,x:.64,y:.38,palette:4},{delay:920,x:.24,y:.42,palette:5},{delay:1180,x:.78,y:.29,palette:0},{delay:1420,x:.5,y:.28,palette:1}];for(const f of V){if(f.delay>=e-350)continue;const g=window.setTimeout(()=>{if(!r)if(f.direct){const[x,R]=ne[f.palette%ne.length];A(c*f.x,u*f.y,x,R)}else N(f.x,f.y,f.palette)},f.delay);a.push(g)}let I=S;const Q=f=>{if(r)return;const g=Math.min(2.2,Math.max(.5,(f-I)/16.67));I=f;const x=f-S,R=x>e-360?Math.max(0,(e-x)/360):1;n.clearRect(0,0,c,u),n.save(),n.globalCompositeOperation="lighter";for(let k=F.length-1;k>=0;k--){const d=F[k];d.prevX=d.x,d.prevY=d.y,d.x+=d.vx*g,d.y+=d.vy*g,n.strokeStyle=d.secondaryColor,n.globalAlpha=.85*R,n.lineWidth=2.6,n.lineCap="round",n.beginPath(),n.moveTo(d.prevX,d.prevY),n.lineTo(d.x,d.y),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.arc(d.x,d.y,2.8,0,Math.PI*2),n.fill(),d.y<=d.targetY&&(F.splice(k,1),A(d.x,d.y,d.primaryColor,d.secondaryColor))}for(let k=E.length-1;k>=0;k--){const d=E[k];if(d.radius+=(d.maxRadius-d.radius)*.18*g,d.alpha-=.042*g,d.alpha<=.01){E.splice(k,1);continue}n.strokeStyle=d.color,n.globalAlpha=d.alpha*R,n.lineWidth=2,n.beginPath(),n.arc(d.x,d.y,d.radius,0,Math.PI*2),n.stroke()}for(let k=w.length-1;k>=0;k--){const d=w[k];d.prevX=d.x,d.prevY=d.y;const M=Math.pow(.972,g);if(d.vx*=M,d.vy=d.vy*M+.078*g,d.x+=d.vx*g,d.y+=d.vy*g,d.alpha-=d.decay*g,d.alpha<=.015){w.splice(k,1);continue}const q=d.twinkle?.65+.35*Math.sin(f*.04+k):1,B=Math.max(0,d.alpha*q*R);n.strokeStyle=d.color,n.globalAlpha=B*.78,n.lineWidth=d.radius*1.15,n.lineCap="round",n.beginPath(),n.moveTo(d.prevX,d.prevY),n.lineTo(d.x,d.y),n.stroke(),n.fillStyle=d.color,n.globalAlpha=B,n.beginPath(),n.arc(d.x,d.y,d.radius,0,Math.PI*2),n.fill()}n.restore(),o=window.requestAnimationFrame(Q)};return o=window.requestAnimationFrame(Q),()=>{r||(r=!0,l())}}const ai={jade:"#0b291e",wood:"#2a150d",night:"#0b1120",linen:"#dcd3c1"},oi={jade:"#195941",wood:"#5c2f1e",night:"#1e293b",linen:"#dfd5c0"};function oe(t){const e=Math.floor(t/60),i=t%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function X(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function j(t){return`<button type="button" class="help-btn" data-help-tip="${X(t)}" aria-label="Ayuda">${y("help",15)}</button>`}class li{constructor(e){L(this,"root");L(this,"screen","start");L(this,"activeModal","none");L(this,"settings");L(this,"career",null);L(this,"solitaireState",null);L(this,"solitaireNewRecord",!1);L(this,"lastWinEarnedPoints",0);L(this,"solitaireTimerId",null);L(this,"hintFxTimerId",null);L(this,"activeHelpBtn",null);L(this,"isCelebratingWin",!1);L(this,"cancelFireworks",null);L(this,"autoFullscreenEnabled",!0);this.root=e,this.settings=Ct(),P.setEnabled(this.settings.soundEnabled),this.applyTheme(this.settings.theme),this.career=Mt(),re.subscribe(()=>{(this.screen==="start"||this.activeModal==="install")&&this.render()}),this.bindEvents(),this.render()}applyTheme(e){document.documentElement.setAttribute("data-theme",e);const i=document.querySelector('meta[name="theme-color"]');i&&i.setAttribute("content",ai[e]??"#0b291e")}closeHelpPopover(){const e=this.root.querySelector(".help-popover");e&&e.remove(),this.activeHelpBtn&&(this.activeHelpBtn.classList.remove("is-open"),this.activeHelpBtn=null)}toggleHelpPopover(e){const i=e.dataset.helpTip;if(!i)return;if(this.activeHelpBtn===e){this.closeHelpPopover();return}this.closeHelpPopover(),this.activeHelpBtn=e,e.classList.add("is-open");const s=document.createElement("div");s.className="help-popover",s.setAttribute("role","tooltip"),s.textContent=i,this.root.appendChild(s);const n=e.getBoundingClientRect(),r=s.getBoundingClientRect();let o=n.bottom+8;o+r.height>window.innerHeight-12&&(o=Math.max(12,n.top-r.height-8));let a=n.left+n.width/2-r.width/2;a=Math.max(12,Math.min(a,window.innerWidth-r.width-12)),s.style.top=`${Math.round(o)}px`,s.style.left=`${Math.round(a)}px`}startSolitaireClock(){this.stopSolitaireClock(),this.solitaireTimerId=window.setInterval(()=>{if(this.screen==="solitaire"&&this.solitaireState&&this.solitaireState.status==="playing"&&this.activeModal==="none"){this.solitaireState.elapsedSec+=1;const e=document.getElementById("sol-timer-val");e&&(e.textContent=oe(this.solitaireState.elapsedSec)),this.solitaireState.elapsedSec%5===0&&U(this.solitaireState)}},1e3)}stopSolitaireClock(){this.solitaireTimerId!==null&&(clearInterval(this.solitaireTimerId),this.solitaireTimerId=null)}stopWinCelebration(){this.cancelFireworks&&(this.cancelFireworks(),this.cancelFireworks=null),this.isCelebratingWin=!1}getFullscreenElement(){if(typeof document>"u")return null;const e=document;return e.fullscreenElement??e.webkitFullscreenElement??null}tryEnterFullscreen(){if(!this.autoFullscreenEnabled||typeof document>"u"||this.getFullscreenElement())return;const e=document.documentElement;if(e){if(typeof e.requestFullscreen=="function")try{const i=e.requestFullscreen({navigationUI:"hide"});i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}else if(typeof e.webkitRequestFullscreen=="function")try{const i=e.webkitRequestFullscreen();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}}toggleFullscreenManual(){if(typeof document>"u")return;const e=document;if(!this.getFullscreenElement())this.autoFullscreenEnabled=!0,this.tryEnterFullscreen();else if(this.autoFullscreenEnabled=!1,typeof e.exitFullscreen=="function")e.exitFullscreen().catch(()=>{});else if(typeof e.webkitExitFullscreen=="function")try{const i=e.webkitExitFullscreen();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}showHintPenaltyAnimation(e){if(e<=0||typeof document>"u"||!document.body)return;const i=document.querySelector(".hint-penalty-fx");i&&i.remove(),this.hintFxTimerId!==null&&(clearTimeout(this.hintFxTimerId),this.hintFxTimerId=null);const s=document.createElement("div");s.className="hint-penalty-fx",s.setAttribute("aria-live","polite"),s.textContent=`-${e}`,document.body.appendChild(s),this.hintFxTimerId=window.setTimeout(()=>{s.remove(),this.hintFxTimerId=null},2e3)}bindEvents(){this.root.addEventListener("submit",e=>{const i=e.target?.closest("#fresh-career-form");if(i){e.preventDefault();const s=i.querySelector("#nickname-input");s&&this.startFromScratchAndPlay(s.value)}}),this.root.addEventListener("click",e=>{const i=e.target;if(!i)return;this.screen==="solitaire"&&!i.closest('[data-action="toggle-fullscreen"]')&&!i.closest('[data-action="install-pwa"]')&&this.tryEnterFullscreen();const s=i.closest("[data-help-tip]");if(s){e.stopPropagation(),P.playSelect(),this.toggleHelpPopover(s);return}i.closest(".help-popover")||this.closeHelpPopover();const n=i.closest(".sol-tile");if(n&&this.screen==="solitaire"&&this.solitaireState){const a=Number(n.dataset.uid);Number.isNaN(a)||this.onTapSolitaireTile(a);return}const r=i.closest("[data-action]");if(!r)return;const o=r.dataset.action;o&&this.handleAction(o,r)})}startFromScratchAndPlay(e){const i=He(e);if(!i){P.playBlocked();return}this.autoFullscreenEnabled=!0,this.tryEnterFullscreen(),this.stopWinCelebration(),this.career=i,this.solitaireState=pe("turtle",1),this.solitaireNewRecord=!1,this.lastWinEarnedPoints=0,U(this.solitaireState),this.activeModal="none",this.screen="solitaire",P.playCall(),this.startSolitaireClock(),this.render()}resumeSessionDirectly(e){const i=_e(e);if(!i){P.playBlocked();return}this.autoFullscreenEnabled=!0,this.tryEnterFullscreen(),this.stopWinCelebration(),this.career=i;const s=ze();s&&s.status!=="won"&&ce(s)>0?this.solitaireState=s:(this.solitaireState=pe("turtle",i.currentLevel),U(this.solitaireState)),this.solitaireNewRecord=!1,this.lastWinEarnedPoints=0,this.activeModal="none",this.screen="solitaire",P.playCall(),this.startSolitaireClock(),this.render()}startCurrentCareerLevel(){this.career&&(this.tryEnterFullscreen(),this.stopWinCelebration(),this.solitaireState=pe("turtle",this.career.currentLevel),this.solitaireNewRecord=!1,this.lastWinEarnedPoints=0,U(this.solitaireState),this.screen="solitaire",P.playSelect(),this.startSolitaireClock(),this.render())}startExtraLayoutForProfile(e,i){if(e){const s=_e(e);s&&(this.career=s)}if(!this.career||!this.career.extraModesUnlocked&&i!=="turtle"){P.playBlocked();return}this.tryEnterFullscreen(),this.stopWinCelebration(),this.solitaireState=pe(i,null),this.solitaireNewRecord=!1,this.lastWinEarnedPoints=0,Et(i),U(this.solitaireState),this.screen="solitaire",P.playSelect(),this.startSolitaireClock(),this.render()}onTapSolitaireTile(e){if(!this.solitaireState)return;switch(Nt(this.solitaireState,e)){case"selected":case"switched":case"deselected":P.playSelect();break;case"blocked":P.playBlocked();return;case"matched":if(this.solitaireState.status==="won"){this.stopSolitaireClock(),this.stopWinCelebration();const s=jt(this.solitaireState);if(this.lastWinEarnedPoints=s,this.solitaireState.careerLevel!==null){const n=this.solitaireState.careerLevel,r=this.career?.levels[n]?.bestTimeSec??null;this.solitaireNewRecord=r===null||this.solitaireState.elapsedSec<r;const o=At(n,s,this.solitaireState.elapsedSec);o&&(this.career=o.profile)}else{const n=Ce().solitaireByLayout[this.solitaireState.layoutId]?.bestTimeSec??null;Tt(this.solitaireState.layoutId,this.solitaireState.elapsedSec,this.solitaireState.moves),this.solitaireNewRecord=n===null||this.solitaireState.elapsedSec<n;const r=Be(s);r&&(this.career=r)}U(null),this.isCelebratingWin=!0,P.playTriumph(),this.render(),this.cancelFireworks=ri({durationMs:2600,onBurst:()=>P.playFireworkBurst(),onComplete:()=>{this.cancelFireworks=null,this.isCelebratingWin=!1,this.screen==="solitaire"&&this.solitaireState?.status==="won"&&this.render()}});return}else P.playMatch(),U(this.solitaireState);break}this.render()}handleAction(e,i){switch(e){case"go-start":this.stopWinCelebration(),this.stopSolitaireClock(),this.screen="start",this.render();break;case"win-play":if(this.stopWinCelebration(),this.solitaireState)if(this.solitaireState.careerLevel!==null){if(this.career&&le(this.career)){const s=Oe();s&&(this.career=s)}this.startCurrentCareerLevel()}else this.startExtraLayoutForProfile(void 0,this.solitaireState.layoutId);break;case"resume-session":{const s=i.dataset.nick;s&&this.resumeSessionDirectly(s);break}case"advance-and-play-next":{const s=i.dataset.nick,n=Oe(s);n?(this.career=n,this.startCurrentCareerLevel()):P.playBlocked();break}case"start-extra-layout":{const s=i.dataset.layout,n=i.dataset.nick;s&&this.startExtraLayoutForProfile(n,s);break}case"restart-current":if(this.stopWinCelebration(),this.solitaireState){if(this.solitaireState.status!=="won"&&this.solitaireState.sessionScore<0){const s=Be(this.solitaireState.sessionScore);s&&(this.career=s)}this.solitaireState.careerLevel!==null?this.startCurrentCareerLevel():this.startExtraLayoutForProfile(void 0,this.solitaireState.layoutId)}break;case"sol-hint":if(this.solitaireState&&this.solitaireState.status==="playing")if(Dt(this.solitaireState)){const n=Ye(this.solitaireState);U(this.solitaireState),P.playCall(),this.render(),this.showHintPenaltyAnimation(n)}else P.playBlocked();break;case"sol-undo":this.solitaireState&&this.solitaireState.status!=="won"&&qt(this.solitaireState)&&(P.playSelect(),U(this.solitaireState),this.render());break;case"sol-shuffle":if(this.solitaireState&&this.solitaireState.status!=="won"){const n=this.solitaireState.status==="stuck"||de(this.solitaireState).length===0?ke(this.solitaireState):0;Vt(this.solitaireState)&&(P.playCall(),U(this.solitaireState),this.render(),n>0&&this.showHintPenaltyAnimation(n))}break;case"toggle-sound":this.settings.soundEnabled=!this.settings.soundEnabled,P.setEnabled(this.settings.soundEnabled),he(this.settings),this.settings.soundEnabled&&P.playSelect(),this.render();break;case"toggle-free-highlight":this.settings.highlightFreeTiles=!this.settings.highlightFreeTiles,he(this.settings),P.playSelect(),this.render();break;case"toggle-corners":this.settings.showCornerIndices=!this.settings.showCornerIndices,he(this.settings),P.playSelect(),this.render();break;case"set-theme":{const s=i.dataset.theme;s&&(this.settings.theme=s,this.applyTheme(s),he(this.settings),P.playSelect(),this.render());break}case"toggle-fullscreen":this.toggleFullscreenManual();break;case"install-pwa":P.playSelect(),re.canTriggerNativePrompt()?re.triggerInstallPrompt().then(s=>{s==="accepted"&&(this.activeModal="none",P.playVictory()),this.render()}):(this.activeModal="install",this.render());break;case"open-modal":{const s=i.dataset.modal;s&&(this.activeModal=s,P.playSelect(),this.render());break}case"close-modal":this.activeModal="none",P.playSelect(),this.render();break}}render(){this.activeHelpBtn=null;const e=this.screen==="start"?this.renderStartScreen():this.renderSolitaireScreen(),i=this.renderActiveModal();this.root.innerHTML=`${e}${i}`,this.screen==="start"&&this.activeModal==="none"&&$e().length===0&&this.root.querySelector("#nickname-input")?.focus()}renderStartScreen(){const e=$e(),i=Se.filter(l=>l.id!=="turtle"),n=re.getDiagnostics().isInstalled,r=je({faceId:"dragons-1",showCornerIndex:!1,className:"brand__crest"}),o=e.length>0?`
          <section class="single-career-card">
            <div class="mode-card__header">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <h2 class="mode-card__title" style="font-size:1.25rem;">Partidas anteriores</h2>
                ${j("Resumen de tu carrera. Pulsa Reanudar para entrar directo al tablero o Siguiente cuando alcances los puntos.")}
              </div>
            </div>

            <div class="session-list">
              ${e.map(l=>{const c=te(l.currentLevel),u=l.currentLevel<10?te(l.currentLevel+1):null,p=le(l),m=l.levels[l.currentLevel],F=m?.bestTimeSec!=null?oe(m.bestTimeSec):"—",w=m?.wins??0;let E=100;if(u){const I=Math.max(1,u.requiredPoints-c.requiredPoints);E=Math.max(0,Math.min(100,Math.round((l.points-c.requiredPoints)/I*100)))}const S=ze(l.nickname),A=S&&S.status!=="won"?ce(S):0,N=A>0?`${A}/${c.tileCount}`:`${c.tileCount}`,V=l.extraModesUnlocked?`
                      <div style="display:flex; gap:0.4rem; flex-wrap:wrap; padding-top:0.3rem; border-top:1px solid var(--border-subtle);">
                        ${i.map(I=>`
                            <button type="button" class="btn btn--sm" data-action="start-extra-layout" data-nick="${X(l.nickname)}" data-layout="${I.id}">
                              ${I.name}
                            </button>
                          `).join("")}
                      </div>
                    `:"";return`
                    <div class="session-item" style="flex-direction:column; align-items:stretch; gap:0.65rem;">
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
                        <strong style="font-size:1.05rem;">${y("user",15)} ${X(l.nickname)}</strong>
                        <span class="badge">Tortuga · ${c.name}/10</span>
                      </div>

                      <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                        <span class="stat-pill">${y("tiles",14)} <strong>${N}</strong></span>
                        <span class="stat-pill">${y("clock",14)} <strong>${F}</strong></span>
                        <span class="stat-pill">${y("trophy",14)} <strong>${w}</strong></span>
                        <span class="stat-pill">${y("star",14)} <strong>${l.points}${u?` / ${u.requiredPoints}`:""} pts</strong></span>
                      </div>

                      <div class="progress-track">
                        <div class="progress-fill" style="width:${E}%;"></div>
                      </div>

                      <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
                        <button type="button" class="btn btn--success" style="flex:1;" data-action="resume-session" data-nick="${X(l.nickname)}">
                          Reanudar
                        </button>
                        ${u?`<button type="button" class="btn ${p?"btn--primary":""}" style="flex:1;" data-action="advance-and-play-next" data-nick="${X(l.nickname)}" ${p?"":"disabled"}>
                                ${p?y("next",16):y("lock",14)} ${p?`Siguiente (${u.name})`:`${u.name} (${u.requiredPoints} pts)`}
                              </button>`:""}
                      </div>

                      ${V}
                    </div>
                  `}).join("")}
            </div>
          </section>
        `:"",a=`
      <section class="single-career-card">
        <div class="mode-card__header">
          <div style="display:flex; align-items:center; gap:0.45rem;">
            <h2 class="mode-card__title" style="font-size:1.2rem;">Nueva partida</h2>
            ${j("Escribe un seudónimo y pulsa Jugar para empezar una carrera desde el Nivel 1 (20 fichas).")}
          </div>
          <span class="badge">Nivel 1 · 20 fichas</span>
        </div>

        <form id="fresh-career-form" class="nick-form">
          <input
            id="nickname-input"
            class="nick-input"
            type="text"
            maxlength="20"
            required
            autocomplete="off"
            placeholder="Tu seudónimo..."
          />
          <button type="submit" class="btn btn--primary btn--play-lg">
            Jugar
          </button>
        </form>
      </section>
    `;return`
      <header class="topbar">
        <div class="topbar__left">
          <span class="badge">Offline</span>
        </div>
        <div class="topbar__right">
          ${n?"":`<button type="button" class="btn btn--primary btn--sm" data-action="install-pwa" aria-label="Instalar">${y("install",17)} <span class="hide-label-sm">Instalar</span></button>`}
          <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="guide" aria-label="Reglas">${y("book",18)}</button>
          <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="stats" aria-label="Récords">${y("trophy",18)}</button>
          <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="settings" aria-label="Ajustes">${y("palette",18)}</button>
          <button type="button" class="btn btn--sm btn--icon" data-action="toggle-sound" aria-label="Sonido">
            ${y(this.settings.soundEnabled?"volume-on":"volume-off",18)}
          </button>
          <button type="button" class="btn btn--sm btn--icon" data-action="toggle-fullscreen" aria-label="Pantalla completa">${y("fullscreen",18)}</button>
        </div>
      </header>

      <main class="lobby">
        <div class="brand">
          ${r}
          <div style="display:flex; align-items:center; gap:0.55rem;">
            <h1 class="brand__title">Mahjong</h1>
            ${j(`Modo Carrera en Tortuga Clásica (10 niveles). Al llegar al Nivel 10 (${te(10).requiredPoints} pts) se desbloquean los demás tableros.`)}
          </div>
        </div>

        ${o}
        ${a}
      </main>
    `}renderSolitaireScreen(){const e=this.solitaireState;if(!e)return this.renderStartScreen();const i=e.careerLevel!==null?`Nv. ${e.careerLevel}`:ye(e.layoutId).name,s=Qe(e.layoutId,e.careerLevel),n=ce(e),r=de(e),o=Me(e),a=Ht(e);let l=1/0,c=1/0,u=-1/0,p=-1/0;for(const f of s){const g=f.gx*49-f.gz*11,x=f.gy*67-f.gz*11;g-2<l&&(l=g-2),x-8<c&&(c=x-8),g+114>u&&(u=g+114),x+152>p&&(p=x+152)}const m=12,F=Math.floor(l-m),w=Math.floor(c-m),E=Math.ceil(u-l+m*2),S=Math.ceil(p-c+m*2),A=a.map(f=>si({uid:f.uid,faceId:f.faceId,x:f.gx*49,y:f.gy*67,z:f.gz,isFree:o.has(f.uid),isSelected:e.selectedUid===f.uid,isHinted:e.hintPair!==null&&(e.hintPair[0]===f.uid||e.hintPair[1]===f.uid),dimBlocked:this.settings.highlightFreeTiles})).join(""),N=e.status==="stuck"?ke(e):0,V=e.status==="stuck"?`
        <div class="floating-alert">
          <strong>Sin parejas libres</strong>
          <button type="button" class="btn btn--primary btn--sm" data-action="sol-shuffle">${y("shuffle",16)} Mezclar (-${N} pts)</button>
          <button type="button" class="btn btn--sm" data-action="sol-undo" ${e.undoStack.length===0?"disabled":""}>${y("undo",16)} Deshacer</button>
        </div>
      `:"",I=this.career?le(this.career):!1,Q=e.status==="won"&&!this.isCelebratingWin?`
        <div class="modal-backdrop" data-testid="win-overlay">
          <div class="modal-card win-modal-card">
            <h2 class="modal-card__title">🎉 ¡Completado!</h2>

            <div style="display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="badge">${y("star",13)} ${this.lastWinEarnedPoints>=0?"+":""}${this.lastWinEarnedPoints} pts</span>
              ${this.solitaireNewRecord?'<span class="badge">🏆 Récord</span>':""}
              ${e.careerLevel!==null&&I?`<span class="badge">🔓 Nivel ${(this.career?.currentLevel??1)+1} desbloqueado</span>`:""}
            </div>

            <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
              <span class="stat-pill">${y("clock",15)} <strong>${oe(e.elapsedSec)}</strong></span>
              <span class="stat-pill">${y("star",15)} Total: <strong>${this.career?.points??0}</strong></span>
            </div>

            <div class="win-actions">
              <button type="button" class="btn btn--primary btn--play-lg win-actions__btn" data-action="win-play">Jugar</button>
              <button type="button" class="btn btn--primary btn--play-lg win-actions__btn" data-action="go-start">Menu</button>
            </div>
          </div>
        </div>
      `:"";return`
      <div class="game-shell">
        <header class="topbar topbar--game">
          <div class="topbar__left">
            <button type="button" class="btn btn--sm btn--icon topbar__back-btn" data-action="go-start" aria-label="Inicio">${y("back",18)}</button>
            <span class="stat-pill stat-pill--wide stat-pill--player" title="${X(this.career?.nickname??"")} · ${i}"><strong>${X(this.career?.nickname??"")} · ${i}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Fichas">${y("tiles",15)} <span class="stat-pill__label">Fichas</span> <strong>${n}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Parejas">${y("pairs",15)} <span class="stat-pill__label">Parejas</span> <strong>${r.length}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Puntos">${y("star",14)} <strong>${e.sessionScore>=0?"+":""}${e.sessionScore}</strong></span>
            <span class="stat-pill stat-pill--wide" aria-label="Tiempo">${y("clock",15)} <strong id="sol-timer-val">${oe(e.elapsedSec)}</strong></span>
            ${j("Fichas restantes · Parejas libres · Puntos ganados · Tiempo")}
          </div>
          <div class="topbar__right">
            <button type="button" class="btn btn--sm topbar__hint-btn" data-action="sol-hint" aria-label="Pista" ${r.length===0?"disabled":""}>${y("hint",17)} <span class="hide-label-sm">Pista</span></button>
            <button type="button" class="btn btn--sm btn--icon" data-action="sol-undo" aria-label="Deshacer" ${e.undoStack.length===0||e.status==="won"?"disabled":""}>${y("undo",17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="sol-shuffle" aria-label="Mezclar" ${n<2?"disabled":""}>${y("shuffle",17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="restart-current" aria-label="Reiniciar">${y("restart",17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="open-modal" data-modal="settings" aria-label="Ajustes">${y("palette",17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="toggle-sound" aria-label="Sonido">${y(this.settings.soundEnabled?"volume-on":"volume-off",17)}</button>
            <button type="button" class="btn btn--sm btn--icon" data-action="toggle-fullscreen" aria-label="Pantalla completa">${y("fullscreen",17)}</button>
          </div>
        </header>

        <main class="solitaire-stage">
          <svg class="solitaire-svg" viewBox="${F} ${w} ${E} ${S}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
            ${ii(this.settings.showCornerIndices)}
            ${A}
          </svg>
          ${V}
        </main>
      </div>
      ${Q}
    `}renderActiveModal(){if(this.activeModal==="none")return"";if(this.activeModal==="install"){const i=re.getDiagnostics(),s=i.hasInstallPrompt,n=i.isSecureContext;return`
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:520px;">
            <div class="modal-card__header">
              <h2 class="modal-card__title">Instalar en Android</h2>
              <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${y("close",18)}</button>
            </div>

            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              <span class="stat-pill">HTTPS: <strong>${n?"✅":"❌"}</strong></span>
              <span class="stat-pill">Manifiesto: <strong>${i.manifestLoaded?"✅":"⏳"}</strong></span>
              <span class="stat-pill">Offline: <strong>${i.swActive?"✅":i.isSslCertError?"❌ SSL":"⏳"}</strong></span>
              ${j(`Origen actual: ${i.url}`)}
            </div>

            ${i.isSslCertError?`
                <div class="setting-row" style="border-color:var(--danger);">
                  <div style="display:flex; align-items:center; gap:0.45rem;">
                    <strong>Certificado local requerido</strong>
                    ${j("Descarga mahjong-ca.crt e instálalo en Ajustes → Seguridad → Cifrado y credenciales → Instalar certificado → Certificado de CA. Luego reinicia Chrome.")}
                  </div>
                  <a class="btn btn--primary btn--sm" href="/mahjong-ca.crt" download="mahjong-ca.crt">${y("install",16)} Certificado</a>
                </div>
              `:""}

            ${n?"":`
                <div class="setting-row" style="border-color:var(--danger);">
                  <div style="display:flex; align-items:center; gap:0.45rem;">
                    <strong>Abre la URL con HTTPS</strong>
                    ${j("Android oculta la instalación PWA en direcciones http://. Usa npm.cmd run preview:https o sube la carpeta dist/ a Netlify Drop.")}
                  </div>
                </div>
              `}

            ${s?`
                <button type="button" class="btn btn--primary" data-action="install-pwa">
                  ${y("install",18)} Instalar Ahora
                </button>
              `:`
                <div class="setting-row">
                  <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
                    <span>Chrome: <strong>Menú ⋮ → Añadir a pantalla de inicio → Instalar</strong></span>
                    ${j("Si ya creaste antes un icono de prueba en la pantalla de inicio, bórralo primero para que Android vuelva a mostrar Instalar.")}
                  </div>
                </div>
              `}
          </div>
        </div>
      `}if(this.activeModal==="settings")return`
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:500px;">
            <div class="modal-card__header">
              <h2 class="modal-card__title">Ajustes</h2>
              <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${y("close",18)}</button>
            </div>

            <div class="theme-grid">
              ${$t.map(i=>`
                <button type="button" class="layout-option ${this.settings.theme===i.id?"is-active":""}" style="display:flex; align-items:center; gap:0.55rem;" data-action="set-theme" data-theme="${i.id}">
                  <span class="theme-dot" style="background:${oi[i.id]};"></span>
                  <span class="layout-option__name">${i.name}</span>
                </button>
              `).join("")}
            </div>

            <div class="setting-row">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <strong>Sonido</strong>
                ${j("Sonido táctil de fichas de marfil sintetizado sin conexión.")}
              </div>
              <button type="button" class="btn btn--sm ${this.settings.soundEnabled?"btn--primary":""}" data-action="toggle-sound">
                ${this.settings.soundEnabled?"Sí":"No"}
              </button>
            </div>

            <div class="setting-row">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <strong>Resaltar libres</strong>
                ${j("Oscurece suavemente las fichas que están bloqueadas por otras.")}
              </div>
              <button type="button" class="btn btn--sm ${this.settings.highlightFreeTiles?"btn--primary":""}" data-action="toggle-free-highlight">
                ${this.settings.highlightFreeTiles?"Sí":"No"}
              </button>
            </div>

            <div class="setting-row">
              <div style="display:flex; align-items:center; gap:0.45rem;">
                <strong>Guía en esquinas</strong>
                ${j("Muestra números (1-9) e iniciales (E/S/O/N) en la esquina de cada ficha.")}
              </div>
              <button type="button" class="btn btn--sm ${this.settings.showCornerIndices?"btn--primary":""}" data-action="toggle-corners">
                ${this.settings.showCornerIndices?"Sí":"No"}
              </button>
            </div>
          </div>
        </div>
      `;if(this.activeModal==="stats"){const i=this.career??$e()[0]??null,s=ge.map(n=>{const r=i?.levels[n.level];return`
          <li>
            <span><strong>${n.name}</strong> (${n.tileCount}) · ${y("trophy",13)} ${r?.wins??0}</span>
            <strong>${r?.bestTimeSec!=null?oe(r.bestTimeSec):"—"}</strong>
          </li>
        `}).join("");return`
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:480px;">
            <div class="modal-card__header">
              <h2 class="modal-card__title">${X(i?.nickname??"Récords")}</h2>
              <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${y("close",18)}</button>
            </div>

            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <span class="stat-pill">${y("star",14)} <strong>${i?.points??0} pts</strong></span>
              <span class="stat-pill">Nivel: <strong>${i?.currentLevel??1}/10</strong></span>
            </div>

            <ul class="fan-list">${s}</ul>
          </div>
        </div>
      `}const e=i=>`<div class="guide-tiles-row">${i.map(s=>je({faceId:s,showCornerIndex:!0})).join("")}</div>`;return`
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:520px;">
          <div class="modal-card__header">
            <h2 class="modal-card__title">Reglas</h2>
            <button type="button" class="btn btn--sm btn--icon" data-action="close-modal" aria-label="Cerrar">${y("close",18)}</button>
          </div>

          <div class="setting-row">
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <strong>1. Toca parejas libres</strong>
              ${j("Una ficha está libre si no tiene ninguna otra encima y tiene el lado izquierdo o el derecho despejado.")}
            </div>
            <span class="badge">Nv. 1–10</span>
          </div>

          <div>
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <strong>2. Fichas idénticas</strong>
              ${j("Círculos, Bambúes, Caracteres, Vientos y Dragones emparejan con otra ficha exactamente igual.")}
            </div>
            ${e(["dots-1","dots-1","bamboo-1","bamboo-1","dragons-1","dragons-1"])}
          </div>

          <div>
            <div style="display:flex; align-items:center; gap:0.45rem;">
              <strong>3. Flores y Estaciones</strong>
              ${j("Cualquier Flor (F1–F4) vale con cualquier Flor; cualquier Estación (E1–E4) vale con cualquier Estación.")}
            </div>
            ${e(["flowers-1","flowers-3","seasons-1","seasons-4"])}
          </div>
        </div>
      </div>
    `}}function ci(){re.registerServiceWorker();const t=document.getElementById("app");t&&new li(t)}ci();
