var at=Object.defineProperty;var st=(e,t,n)=>t in e?at(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var M=(e,t,n)=>st(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();/*! Capacitor: https://capacitorjs.com/ - MIT License */const it=e=>{const t=new Map;t.set("web",{name:"web"});const n=e.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},a=(i,r)=>{n.platforms.set(i,r)},s=i=>{n.platforms.has(i)&&(n.currentPlatform=n.platforms.get(i))};return n.addPlatform=a,n.setPlatform=s,n},ot=e=>e.CapacitorPlatforms=it(e),We=ot(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});We.addPlatform;We.setPlatform;var se;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(se||(se={}));class Se extends Error{constructor(t,n,a){super(t),this.message=t,this.code=n,this.data=a}}const rt=e=>{var t,n;return e?.androidBridge?"android":!((n=(t=e?.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},lt=e=>{var t,n,a,s,i;const r=e.CapacitorCustomPlatform||null,o=e.Capacitor||{},l=o.Plugins=o.Plugins||{},d=e.CapacitorPlatforms,u=()=>r!==null?r.name:rt(e),c=((t=d?.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||u,h=()=>c()!=="web",m=((n=d?.currentPlatform)===null||n===void 0?void 0:n.isNativePlatform)||h,p=k=>{const C=g.get(k);return!!(C?.platforms.has(c())||P(k))},w=((a=d?.currentPlatform)===null||a===void 0?void 0:a.isPluginAvailable)||p,S=k=>{var C;return(C=o.PluginHeaders)===null||C===void 0?void 0:C.find(G=>G.name===k)},P=((s=d?.currentPlatform)===null||s===void 0?void 0:s.getPluginHeader)||S,W=k=>e.console.error(k),E=(k,C,G)=>Promise.reject(`${G} does not have an implementation of "${C}".`),g=new Map,A=(k,C={})=>{const G=g.get(k);if(G)return console.warn(`Capacitor plugin "${k}" already registered. Cannot register plugins twice.`),G.proxy;const U=c(),q=P(k);let j;const ve=async()=>(!j&&U in C?j=typeof C[U]=="function"?j=await C[U]():j=C[U]:r!==null&&!j&&"web"in C&&(j=typeof C.web=="function"?j=await C.web():j=C.web),j),tt=(_,L)=>{var B,K;if(q){const J=q?.methods.find(z=>L===z.name);if(J)return J.rtype==="promise"?z=>o.nativePromise(k,L.toString(),z):(z,ue)=>o.nativeCallback(k,L.toString(),z,ue);if(_)return(B=_[L])===null||B===void 0?void 0:B.bind(_)}else{if(_)return(K=_[L])===null||K===void 0?void 0:K.bind(_);throw new Se(`"${k}" plugin is not implemented on ${U}`,se.Unimplemented)}},we=_=>{let L;const B=(...K)=>{const J=ve().then(z=>{const ue=tt(z,_);if(ue){const fe=ue(...K);return L=fe?.remove,fe}else throw new Se(`"${k}.${_}()" is not implemented on ${U}`,se.Unimplemented)});return _==="addListener"&&(J.remove=async()=>L()),J};return B.toString=()=>`${_.toString()}() { [capacitor code] }`,Object.defineProperty(B,"name",{value:_,writable:!1,configurable:!1}),B},Ce=we("addListener"),Ee=we("removeListener"),nt=(_,L)=>{const B=Ce({eventName:_},L),K=async()=>{const z=await B;Ee({eventName:_,callbackId:z},L)},J=new Promise(z=>B.then(()=>z({remove:K})));return J.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await K()},J},$e=new Proxy({},{get(_,L){switch(L){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return q?nt:Ce;case"removeListener":return Ee;default:return we(L)}}});return l[k]=$e,g.set(k,{name:k,proxy:$e,platforms:new Set([...Object.keys(C),...q?[U]:[]])}),$e},V=((i=d?.currentPlatform)===null||i===void 0?void 0:i.registerPlugin)||A;return o.convertFileSrc||(o.convertFileSrc=k=>k),o.getPlatform=c,o.handleError=W,o.isNativePlatform=m,o.isPluginAvailable=w,o.pluginMethodNoop=E,o.registerPlugin=V,o.Exception=Se,o.DEBUG=!!o.DEBUG,o.isLoggingEnabled=!!o.isLoggingEnabled,o.platform=o.getPlatform(),o.isNative=o.isNativePlatform(),o},dt=e=>e.Capacitor=lt(e),te=dt(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ze=te.registerPlugin;te.Plugins;class Ne{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,n){let a=!1;this.listeners[t]||(this.listeners[t]=[],a=!0),this.listeners[t].push(n);const i=this.windowListeners[t];i&&!i.registered&&this.addWindowListener(i),a&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,n);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,a){const s=this.listeners[t];if(!s){if(a){let i=this.retainedEventArguments[t];i||(i=[]),i.push(n),this.retainedEventArguments[t]=i}return}s.forEach(i=>i(n))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(t="not implemented"){return new te.Exception(t,se.Unimplemented)}unavailable(t="not available"){return new te.Exception(t,se.Unavailable)}async removeListener(t,n){const a=this.listeners[t];if(!a)return;const s=a.indexOf(n);this.listeners[t].splice(s,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(a=>{this.notifyListeners(t,a)}))}}const Ae=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Me=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class ct extends Ne{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(a=>{if(a.length<=0)return;let[s,i]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Me(s).trim(),i=Me(i).trim(),n[s]=i}),n}async setCookie(t){try{const n=Ae(t.key),a=Ae(t.value),s=`; expires=${(t.expires||"").replace("expires=","")}`,i=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${a||""}${s}; path=${i}; ${r};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}ze("CapacitorCookies",{web:()=>new ct});const ut=async e=>new Promise((t,n)=>{const a=new FileReader;a.onload=()=>{const s=a.result;t(s.indexOf(",")>=0?s.split(",")[1]:s)},a.onerror=s=>n(s),a.readAsDataURL(e)}),ft=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(s=>s.toLocaleLowerCase()).reduce((s,i,r)=>(s[i]=e[t[r]],s),{})},ht=(e,t=!0)=>e?Object.entries(e).reduce((a,s)=>{const[i,r]=s;let o,l;return Array.isArray(r)?(l="",r.forEach(d=>{o=t?encodeURIComponent(d):d,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(r):r,l=`${i}=${o}`),`${a}&${l}`},"").substr(1):null,pt=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),s=ft(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(s.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[r,o]of Object.entries(e.data||{}))i.set(r,o);n.body=i.toString()}else if(s.includes("multipart/form-data")||e.data instanceof FormData){const i=new FormData;if(e.data instanceof FormData)e.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(e.data))i.append(o,e.data[o]);n.body=i;const r=new Headers(n.headers);r.delete("content-type"),n.headers=r}else(s.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class gt extends Ne{async request(t){const n=pt(t,t.webFetchExtra),a=ht(t.params,t.shouldEncodeUrlParams),s=a?`${t.url}?${a}`:t.url,i=await fetch(s,n),r=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?t:{};r.includes("application/json")&&(o="json");let l,d;switch(o){case"arraybuffer":case"blob":d=await i.blob(),l=await ut(d);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const u={};return i.headers.forEach((c,h)=>{u[h]=c}),{data:l,headers:u,status:i.status,url:i.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}ze("CapacitorHttp",{web:()=>new gt});class mt{constructor(){M(this,"deferredPrompt",null);M(this,"installed",!1);M(this,"offlineReady",!1);M(this,"swError",null);M(this,"manifestLoaded",!1);M(this,"listeners",new Set);if(typeof window>"u")return;this.installed=this.detectStandalone(),window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),this.deferredPrompt=n,this.notify()}),window.addEventListener("appinstalled",()=>{this.deferredPrompt=null,this.installed=!0,this.notify()}),window.matchMedia?.("(display-mode: standalone)")?.addEventListener?.("change",n=>{n.matches&&(this.installed=!0,this.deferredPrompt=null,this.notify())}),window.addEventListener("online",()=>this.notify()),window.addEventListener("offline",()=>this.notify())}detectStandalone(){if(typeof window>"u")return!1;if(te.isNativePlatform())return!0;const t=window.matchMedia?.("(display-mode: standalone)").matches||window.matchMedia?.("(display-mode: fullscreen)").matches,n=!!window.navigator.standalone;return!!(t||n)}isInstalled(){return this.installed||this.detectStandalone()}canTriggerNativePrompt(){return!this.isInstalled()&&this.deferredPrompt!==null}isOfflineReady(){return this.offlineReady||te.isNativePlatform()}isCurrentlyOffline(){return typeof navigator>"u"?!1:navigator.onLine===!1}isSecureContextAvailable(){return typeof window>"u"?!0:!!window.isSecureContext}getDiagnostics(){const t=this.swError??"",n=/ssl|certificate|cert|security/i.test(t);return{url:typeof window<"u"?window.location.origin:"",isSecureContext:this.isSecureContextAvailable(),swSupported:typeof navigator<"u"&&"serviceWorker"in navigator,swActive:this.offlineReady,swError:this.swError,isSslCertError:n,manifestLoaded:this.manifestLoaded,hasInstallPrompt:this.deferredPrompt!==null,isInstalled:this.isInstalled()}}async triggerInstallPrompt(){if(!this.deferredPrompt)return"unavailable";const t=this.deferredPrompt;this.deferredPrompt=null;try{await t.prompt();const n=await t.userChoice;return n.outcome==="accepted"&&(this.installed=!0),this.notify(),n.outcome}catch{return this.notify(),"unavailable"}}registerServiceWorker(){if(typeof window>"u"||te.isNativePlatform())return;if(fetch("./manifest.json").then(n=>{n.ok&&(this.manifestLoaded=!0,this.notify())}).catch(()=>{}),!("serviceWorker"in navigator)){this.swError="Service Worker bloqueado por falta de HTTPS válido.",this.notify();return}const t=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).then(n=>{this.swError=null,n.active&&(this.offlineReady=!0,this.notify()),n.addEventListener("updatefound",()=>{const a=n.installing;a&&a.addEventListener("statechange",()=>{(a.state==="activated"||a.state==="installed")&&(this.offlineReady=!0,this.notify())})})}).catch(n=>{this.swError=n instanceof Error?n.message:String(n),this.notify()}),navigator.serviceWorker.ready.then(()=>{this.swError=null,this.offlineReady=!0,this.notify()}).catch(()=>{})};document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(){for(const t of this.listeners)t()}}const Z=new mt;class yt{constructor(){M(this,"ctx",null);M(this,"enabled",!0)}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}ensureContext(){if(!this.enabled||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}playSelect(){const t=this.ensureContext();if(!t)return;const n=t.currentTime,a=t.createOscillator(),s=t.createGain();a.type="triangle",a.frequency.setValueAtTime(780,n),a.frequency.exponentialRampToValueAtTime(340,n+.055),s.gain.setValueAtTime(.18,n),s.gain.exponentialRampToValueAtTime(.001,n+.06),a.connect(s),s.connect(t.destination),a.start(n),a.stop(n+.065)}playTileClack(){const t=this.ensureContext();if(!t)return;const n=t.currentTime;[0,.032].forEach((a,s)=>{const i=t.createOscillator(),r=t.createGain();i.type="sine";const o=s===0?960:1240;i.frequency.setValueAtTime(o,n+a),i.frequency.exponentialRampToValueAtTime(280,n+a+.065),r.gain.setValueAtTime(s===0?.22:.16,n+a),r.gain.exponentialRampToValueAtTime(.001,n+a+.07),i.connect(r),r.connect(t.destination),i.start(n+a),i.stop(n+a+.075)})}playMatch(){const t=this.ensureContext();if(!t)return;this.playTileClack();const n=t.currentTime;[523.25,659.25].forEach((a,s)=>{const i=t.createOscillator(),r=t.createGain();i.type="sine";const o=n+.03+s*.045;i.frequency.setValueAtTime(a,o),r.gain.setValueAtTime(.11,o),r.gain.exponentialRampToValueAtTime(.001,o+.22),i.connect(r),r.connect(t.destination),i.start(o),i.stop(o+.24)})}playBlocked(){const t=this.ensureContext();if(!t)return;const n=t.currentTime,a=t.createOscillator(),s=t.createGain();a.type="sine",a.frequency.setValueAtTime(190,n),a.frequency.exponentialRampToValueAtTime(125,n+.09),s.gain.setValueAtTime(.15,n),s.gain.exponentialRampToValueAtTime(.001,n+.1),a.connect(s),s.connect(t.destination),a.start(n),a.stop(n+.11)}playCall(){const t=this.ensureContext();if(!t)return;const n=t.currentTime;[440,587.33,880].forEach((a,s)=>{const i=t.createOscillator(),r=t.createGain();i.type="triangle";const o=n+s*.055;i.frequency.setValueAtTime(a,o),r.gain.setValueAtTime(.14,o),r.gain.exponentialRampToValueAtTime(.001,o+.25),i.connect(r),r.connect(t.destination),i.start(o),i.stop(o+.26)})}playVictory(){const t=this.ensureContext();if(!t)return;const n=t.currentTime;[523.25,587.33,659.25,783.99,1046.5].forEach((s,i)=>{const r=t.createOscillator(),o=t.createGain();r.type="sine";const l=n+i*.09;r.frequency.setValueAtTime(s,l),o.gain.setValueAtTime(.18,l),o.gain.exponentialRampToValueAtTime(.001,l+.55),r.connect(o),o.connect(t.destination),r.start(l),r.stop(l+.58)})}}const b=new yt,bt=[{id:"jade",name:"Jade Imperial",description:"Tapete clásico verde esmeralda de salón tradicional",accent:"#eab308"},{id:"wood",name:"Madera de Cerezo",description:"Mesa cálida de caoba y laca oriental",accent:"#f59e0b"},{id:"night",name:"Noche Zen",description:"Azul pizarra profundo ideal para jugar con poca luz",accent:"#38bdf8"},{id:"linen",name:"Seda y Bambú",description:"Tono pergamino suave de alto contraste diurno",accent:"#0f766e"}],F={SETTINGS:"majhong_offline_settings_v1",STATS:"majhong_offline_stats_v1",SOLITAIRE_SAVE:"majhong_offline_solitaire_save_v1",TRADITIONAL_SAVE:"majhong_offline_traditional_save_v1"},vt={theme:"jade",soundEnabled:!0,highlightFreeTiles:!0,showCornerIndices:!0},_e={solitaireByLayout:{},traditional:{roundsPlayed:0,roundsWonByPlayer:0,highestScore:1e3,totalPointsEarned:0}};function Be(e,t){try{const n=localStorage.getItem(e);return n?{...t,...JSON.parse(n)}:t}catch{return t}}function ye(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function wt(){return Be(F.SETTINGS,vt)}function he(e){ye(F.SETTINGS,e)}function ae(){const e=Be(F.STATS,_e);return{solitaireByLayout:e.solitaireByLayout??{},traditional:{..._e.traditional,...e.traditional??{}}}}function $t(e){const t=ae(),n=t.solitaireByLayout[e]??{gamesWon:0,gamesPlayed:0,bestTimeSec:null,bestMoves:null};t.solitaireByLayout[e]={...n,gamesPlayed:n.gamesPlayed+1},ye(F.STATS,t)}function St(e,t,n){const a=ae(),s=a.solitaireByLayout[e]??{gamesWon:0,gamesPlayed:1,bestTimeSec:null,bestMoves:null},i={gamesPlayed:Math.max(1,s.gamesPlayed),gamesWon:s.gamesWon+1,bestTimeSec:s.bestTimeSec===null?t:Math.min(s.bestTimeSec,t),bestMoves:s.bestMoves===null?n:Math.min(s.bestMoves,n)};return a.solitaireByLayout[e]=i,ye(F.STATS,a),i}function xt(e,t,n){const a=ae();a.traditional.roundsPlayed+=1,e&&(a.traditional.roundsWonByPlayer+=1,a.traditional.totalPointsEarned+=Math.max(0,t)),n>a.traditional.highestScore&&(a.traditional.highestScore=n),ye(F.STATS,a)}function X(e){try{e===null?localStorage.removeItem(F.SOLITAIRE_SAVE):localStorage.setItem(F.SOLITAIRE_SAVE,JSON.stringify(e))}catch{}}function Tt(){try{const e=localStorage.getItem(F.SOLITAIRE_SAVE);return e?JSON.parse(e):null}catch{return null}}function H(e){try{e===null?localStorage.removeItem(F.TRADITIONAL_SAVE):localStorage.setItem(F.TRADITIONAL_SAVE,JSON.stringify(e))}catch{}}function It(){try{const e=localStorage.getItem(F.TRADITIONAL_SAVE);return e?JSON.parse(e):null}catch{return null}}const kt=["Este","Sur","Oeste","Norte"],Pt=["E","S","O","N"],Ct=["Dragón Rojo","Dragón Verde","Dragón Blanco"],Et=["DR","DV","DB"],At=["#c0292b","#157a4c","#245299"],Mt=["Flor de Ciruelo","Orquídea","Crisantemo","Bambú Noble"],_t=["Primavera","Verano","Otoño","Invierno"],T={},re=[];function ne(e){T[e.faceId]=e,re.push(e.faceId)}for(let e=1;e<=9;e++)ne({faceId:`dots-${e}`,suit:"dots",value:e,solitaireMatchKey:`dots-${e}`,nameEs:`${e} de Círculos`,cornerLabel:`${e}`,cornerColor:"#1f4e8c"});for(let e=1;e<=9;e++)ne({faceId:`bamboo-${e}`,suit:"bamboo",value:e,solitaireMatchKey:`bamboo-${e}`,nameEs:`${e} de Bambú`,cornerLabel:`${e}`,cornerColor:"#167044"});for(let e=1;e<=9;e++)ne({faceId:`characters-${e}`,suit:"characters",value:e,solitaireMatchKey:`characters-${e}`,nameEs:`${e} de Caracteres`,cornerLabel:`${e}`,cornerColor:"#b32424"});for(let e=1;e<=4;e++)ne({faceId:`winds-${e}`,suit:"winds",value:e,solitaireMatchKey:`winds-${e}`,nameEs:`Viento ${kt[e-1]}`,cornerLabel:Pt[e-1],cornerColor:"#1d2939"});for(let e=1;e<=3;e++)ne({faceId:`dragons-${e}`,suit:"dragons",value:e,solitaireMatchKey:`dragons-${e}`,nameEs:Ct[e-1],cornerLabel:Et[e-1],cornerColor:At[e-1]});for(let e=1;e<=4;e++)ne({faceId:`flowers-${e}`,suit:"flowers",value:e,solitaireMatchKey:"flowers-any",nameEs:Mt[e-1],cornerLabel:`F${e}`,cornerColor:"#a62660"});for(let e=1;e<=4;e++)ne({faceId:`seasons-${e}`,suit:"seasons",value:e,solitaireMatchKey:"seasons-any",nameEs:_t[e-1],cornerLabel:`E${e}`,cornerColor:"#9c5711"});function Lt(){const e=[];let t=1;for(const n of re){const a=T[n],s=a.suit==="flowers"||a.suit==="seasons"?1:4;for(let i=0;i<s;i++)e.push({uid:t++,def:a})}return e}function jt(){const e=[];let t=1;for(const n of re){const a=T[n];if(!(a.suit==="flowers"||a.suit==="seasons"))for(let s=0;s<4;s++)e.push({uid:t++,def:a})}return e}function Ue(e,t){const n={characters:1,dots:2,bamboo:3,winds:4,dragons:5,flowers:6,seasons:7},a=n[e.suit]-n[t.suit];return a!==0?a:e.value-t.value}function He(e,t){return e.solitaireMatchKey===t.solitaireMatchKey}function ce(e){return e==="dots"||e==="bamboo"||e==="characters"}function f(e,t,n,a,s){const i=[];for(let r=0;r<a;r++)for(let o=0;o<t;o++)i.push({gx:e+o*2,gy:n+r*2,gz:s});return i}function Ot(){const e=[];return[12,8,10,12,12,10,8,12].forEach((n,a)=>{const s=2+(12-n);for(let i=0;i<n;i++)e.push({gx:s+i*2,gy:a*2,gz:0})}),e.push({gx:0,gy:7,gz:0}),e.push({gx:26,gy:7,gz:0}),e.push({gx:28,gy:7,gz:0}),e.push(...f(8,6,2,6,1)),e.push(...f(10,4,4,4,2)),e.push(...f(12,2,6,2,3)),e.push({gx:13,gy:7,gz:4}),e}function Rt(){const e=[];return e.push(...f(2,10,0,6,0)),e.push(...f(0,1,2,4,0)),e.push(...f(22,1,2,4,0)),e.push(...f(4,8,1,5,1)),e.push(...f(6,6,2,4,2)),e.push(...f(8,4,4,2,3)),e.push(...f(9,3,5,1,4)),e.push({gx:11,gy:5,gz:5}),e}function Dt(){const e=[];e.push(...f(2,10,2,6,0));for(const t of[4,6,16,18])e.push({gx:t,gy:0,gz:0}),e.push({gx:t,gy:14,gz:0});for(const t of[4,6,8,10])e.push({gx:0,gy:t,gz:0}),e.push({gx:22,gy:t,gz:0});return e.push(...f(2,3,2,2,1)),e.push(...f(16,3,2,2,1)),e.push(...f(2,3,10,2,1)),e.push(...f(16,3,10,2,1)),e.push(...f(8,4,4,4,1)),e.push(...f(3,2,2,2,2)),e.push(...f(17,2,2,2,2)),e.push(...f(3,2,10,2,2)),e.push(...f(17,2,10,2,2)),e.push(...f(10,2,6,2,2)),e.push({gx:4,gy:3,gz:3}),e.push({gx:18,gy:3,gz:3}),e.push({gx:4,gy:11,gz:3}),e.push({gx:18,gy:11,gz:3}),e.push(...f(10,2,6,2,3)),e}function Ft(){const e=[];return e.push(...f(2,4,0,7,0)),e.push(...f(18,4,0,7,0)),e.push(...f(10,4,2,5,0)),e.push({gx:0,gy:4,gz:0},{gx:0,gy:8,gz:0}),e.push({gx:26,gy:4,gz:0},{gx:26,gy:8,gz:0}),e.push(...f(3,3,2,5,1)),e.push(...f(19,3,2,5,1)),e.push(...f(10,4,4,3,1)),e.push(...f(4,2,4,3,2)),e.push(...f(20,2,4,3,2)),e.push(...f(11,3,5,2,2)),e.push({gx:5,gy:6,gz:3}),e.push({gx:21,gy:6,gz:3}),e.push({gx:12,gy:6,gz:3}),e.push({gx:14,gy:6,gz:3}),e}function Wt(){const e=[];return e.push(...f(2,3,3,4,0)),e.push({gx:0,gy:4,gz:0},{gx:0,gy:8,gz:0}),e.push(...f(8,4,0,4,0)),e.push(...f(12,4,2,6,0)),e.push(...f(16,4,6,4,0)),e.length=0,e.push({gx:0,gy:4,gz:0},{gx:0,gy:8,gz:0}),e.push(...f(2,3,2,5,0)),e.push(...f(8,2,0,6,0)),e.push(...f(12,3,0,7,0)),e.push(...f(18,2,2,6,0)),e.push(...f(22,3,2,5,0)),e.push({gx:28,gy:4,gz:0},{gx:28,gy:6,gz:0},{gx:28,gy:8,gz:0}),e.push(...f(3,2,4,3,1)),e.push(...f(8,2,2,4,1)),e.push(...f(12,3,3,4,1)),e.push(...f(18,2,4,4,1)),e.push(...f(23,2,4,3,1)),e.push(...f(4,1,5,2,2)),e.push(...f(10,5,4,2,2)),e.push(...f(20,2,5,2,2)),e.push(...f(24,1,5,2,2)),e.push({gx:4,gy:6,gz:3}),e.push({gx:11,gy:5,gz:3}),e.push({gx:13,gy:5,gz:3}),e.push({gx:15,gy:5,gz:3}),e.push({gx:21,gy:6,gz:3}),e.push({gx:13,gy:5,gz:4}),e}const ge=[{id:"turtle",name:"Tortuga Clásica",difficulty:"Clásico",description:"La formación tradicional de Shanghai de 5 alturas equilibrada.",slots:Ot()},{id:"pyramid",name:"Gran Pirámide",difficulty:"Media",description:"Zigurat imperial escalonado de 6 niveles hasta la cúspide.",slots:Rt()},{id:"fortress",name:"Fortaleza Imperial",difficulty:"Media",description:"Cuatro torres vigías en las esquinas rodeando el bastión central.",slots:Dt()},{id:"bridge",name:"Puente de Jade",difficulty:"Alta",description:"Dos pagodas gemelas conectadas por un arco elevado sobre el agua.",slots:Ft()},{id:"dragon",name:"Dragón Imperial",difficulty:"Experto",description:"Silueta sinuosa de espinazo alto con la perla imperial en la cima.",slots:Wt()}];function pe(e){return ge.find(t=>t.id===e)??ge[0]}function me(e){for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1)),a=e[t];e[t]=e[n],e[n]=a}return e}function Ve(e,t){let n=!1,a=!1;for(let s=0;s<t.length;s++){const i=t[s];if(i!==e){if(i.gz>e.gz&&Math.abs(i.gx-e.gx)<2&&Math.abs(i.gy-e.gy)<2)return!1;i.gz===e.gz&&Math.abs(i.gy-e.gy)<2&&(i.gx===e.gx-2?n=!0:i.gx===e.gx+2&&(a=!0))}}return!n||!a}function Ge(e){if(e.length%2!==0)return null;for(let n=0;n<80;n++){const a=e.map((r,o)=>o),s=[];let i=!1;for(;a.length>0;){const r=a.map(S=>e[S]),o=[];for(let S=0;S<r.length;S++)Ve(r[S],r)&&o.push(S);if(o.length<2){i=!0;break}const l=o.map(S=>{const P=r[S],W=P.gz*3.2+Math.abs(P.gx-13)*.18+Math.random()*4;return{localIdx:S,weight:W}});l.sort((S,P)=>P.weight-S.weight);const d=l[0].localIdx,u=l.slice(1,Math.min(l.length,6)),c=u[Math.floor(Math.random()*u.length)].localIdx,h=a[d],m=a[c];s.push([h,m]);const p=Math.max(d,c),w=Math.min(d,c);a.splice(p,1),a.splice(w,1)}if(!i)return s}return null}function qe(e){const t=new Map;for(const a of e){const s=a.def.solitaireMatchKey,i=t.get(s)??[];i.push(a),t.set(s,i)}const n=[];for(const a of t.values()){me(a);for(let s=0;s+1<a.length;s+=2)n.push([a[s],a[s+1]])}return me(n)}function Le(e){const t=pe(e),n=Lt(),a=qe(n),s=Ge(t.slots),i=new Array(t.slots.length);if(s&&s.length===a.length)for(let o=0;o<s.length;o++){const[l,d]=s[o],[u,c]=a[o];i[l]=u,i[d]=c}else{const o=me([...n]);for(let l=0;l<t.slots.length;l++)i[l]=o[l]}const r=t.slots.map((o,l)=>({uid:i[l].uid,faceId:i[l].def.faceId,gx:o.gx,gy:o.gy,gz:o.gz,removed:!1}));return{layoutId:t.id,tiles:r,selectedUid:null,hintPair:null,undoStack:[],moves:0,shufflesUsed:0,hintsUsed:0,elapsedSec:0,status:"playing"}}function Ie(e){const t=e.tiles.filter(a=>!a.removed),n=new Set;for(const a of t)Ve(a,t)&&n.add(a.uid);return n}function ke(e){const t=Ie(e),n=e.tiles.filter(s=>!s.removed&&t.has(s.uid)),a=[];for(let s=0;s<n.length;s++){const i=T[n[s].faceId];for(let r=s+1;r<n.length;r++){const o=T[n[r].faceId];if(He(i,o)){const l=n[s].gz+n[r].gz;a.push({pair:[n[s].uid,n[r].uid],score:l})}}}return a.sort((s,i)=>i.score-s.score),a.map(s=>s.pair)}function de(e){return e.tiles.reduce((t,n)=>t+(n.removed?0:1),0)}function Pe(e){if(de(e)===0){e.status="won";return}const n=ke(e);e.status=n.length===0?"stuck":"playing"}function zt(e,t){if(e.status==="won")return"blocked";const n=e.tiles.find(o=>o.uid===t&&!o.removed);if(!n||!Ie(e).has(t))return"blocked";if(e.hintPair=null,e.selectedUid===null)return e.selectedUid=t,"selected";if(e.selectedUid===t)return e.selectedUid=null,"deselected";const s=e.tiles.find(o=>o.uid===e.selectedUid&&!o.removed);if(!s)return e.selectedUid=t,"selected";const i=T[s.faceId],r=T[n.faceId];return He(i,r)?(s.removed=!0,n.removed=!0,e.undoStack.push({uidA:s.uid,uidB:n.uid}),e.selectedUid=null,e.moves+=1,Pe(e),"matched"):(e.selectedUid=t,"switched")}function Nt(e){const t=e.undoStack.pop();if(!t)return!1;const n=e.tiles.find(s=>s.uid===t.uidA),a=e.tiles.find(s=>s.uid===t.uidB);return n&&(n.removed=!1),a&&(a.removed=!1),e.selectedUid=null,e.hintPair=null,Pe(e),!0}function Bt(e){const t=ke(e);return t.length===0?(e.hintPair=null,null):(e.hintsUsed+=1,e.hintPair=t[0],e.selectedUid=t[0][0],t[0])}function Ut(e){const t=e.tiles.filter(r=>!r.removed);if(t.length<2)return!1;const n=t.map(r=>({gx:r.gx,gy:r.gy,gz:r.gz})),a=t.map(r=>({uid:r.uid,def:T[r.faceId]})),s=qe(a),i=Ge(n);if(i&&i.length===s.length)for(let r=0;r<i.length;r++){const[o,l]=i[r],[d,u]=s[r];t[o].uid=d.uid,t[o].faceId=d.def.faceId,t[l].uid=u.uid,t[l].faceId=u.def.faceId}else{me(a);for(let r=0;r<t.length;r++)t[r].uid=a[r].uid,t[r].faceId=a[r].def.faceId}return e.selectedUid=null,e.hintPair=null,e.shufflesUsed+=1,Pe(e),!0}function Ht(e){return e.tiles.filter(t=>!t.removed).sort((t,n)=>t.gz!==n.gz?t.gz-n.gz:t.gy!==n.gy?t.gy-n.gy:t.gx-n.gx)}const v="#1d4d8f",y="#157a4c",I="#c42828",R="#c68a1c",be="#1a2332";function $(e,t,n,a,s=!1){const i=+(n*.58).toFixed(2),r=+(n*.24).toFixed(2);let o="";const l=s?8:6;for(let d=0;d<l;d++){const u=d*Math.PI*2/l,c=+(e+Math.cos(u)*(n*.58)).toFixed(2),h=+(t+Math.sin(u)*(n*.58)).toFixed(2);o+=`<circle cx="${c}" cy="${h}" r="${+(n*.13).toFixed(2)}" fill="#fffaf0" opacity="0.92"/>`}return s?`
      <g>
        <circle cx="${e}" cy="${t}" r="${n}" fill="${y}" stroke="${be}" stroke-width="1.8"/>
        <circle cx="${e}" cy="${t}" r="${+(n*.82).toFixed(2)}" fill="#fff9ee" stroke="${R}" stroke-width="1.5"/>
        <circle cx="${e}" cy="${t}" r="${+(n*.68).toFixed(2)}" fill="${I}"/>
        ${o}
        <circle cx="${e}" cy="${t}" r="${+(n*.36).toFixed(2)}" fill="#fff9ee" stroke="${v}" stroke-width="1.6"/>
        <circle cx="${e}" cy="${t}" r="${+(n*.2).toFixed(2)}" fill="${R}"/>
      </g>
    `:`
    <g>
      <circle cx="${e}" cy="${t}" r="${n}" fill="${a}" stroke="#ffffff" stroke-width="1"/>
      <circle cx="${e}" cy="${t}" r="${+(n*.86).toFixed(2)}" fill="none" stroke="#fffaf0" stroke-width="1.3" opacity="0.75"/>
      ${o}
      <circle cx="${e}" cy="${t}" r="${i}" fill="none" stroke="#fffaf0" stroke-width="1.1"/>
      <circle cx="${e}" cy="${t}" r="${r}" fill="#fffaf0"/>
    </g>
  `}function Vt(e){switch(e){case 1:return $(50,72,31,I,!0);case 2:return $(50,46,18,y)+$(50,96,18,v);case 3:return $(28,42,14.5,v)+$(50,71,14.5,I)+$(72,100,14.5,y);case 4:return $(32,47,15,v)+$(68,47,15,y)+$(32,95,15,y)+$(68,95,15,v);case 5:return $(30,44,13.5,v)+$(70,44,13.5,y)+$(50,71,13.5,I)+$(30,98,13.5,y)+$(70,98,13.5,v);case 6:return $(33,43,12.5,y)+$(67,43,12.5,y)+$(33,76,12.5,I)+$(67,76,12.5,I)+$(33,103,12.5,I)+$(67,103,12.5,I);case 7:return $(26,37,10.5,y)+$(50,46,10.5,y)+$(74,55,10.5,y)+$(34,80,11.5,I)+$(66,80,11.5,I)+$(34,105,11.5,I)+$(66,105,11.5,I);case 8:return[38,61,84,107].map(t=>$(34,t,10.3,v)+$(66,t,10.3,v)).join("");case 9:{const t=[26,50,74];return[{y:42,c:v},{y:72,c:I},{y:102,c:y}].map(a=>t.map(s=>$(s,a.y,10.5,a.c)).join("")).join("")}default:return""}}function x(e,t,n,a,s=0){const i=n/2,r=Math.max(6.2,n*.24),o=r/2;return`
    <g${s!==0?` transform="rotate(${s} ${e} ${t})"`:""}>
      <rect x="${+(e-o).toFixed(2)}" y="${+(t-i).toFixed(2)}" width="${+r.toFixed(2)}" height="${+n.toFixed(2)}" rx="${+(o*.85).toFixed(2)}" fill="${a}"/>
      <ellipse cx="${e}" cy="${+(t-i+1.6).toFixed(2)}" rx="${+(o*1.12).toFixed(2)}" ry="2.1" fill="${a}"/>
      <ellipse cx="${e}" cy="${+(t+i-1.6).toFixed(2)}" rx="${+(o*1.12).toFixed(2)}" ry="2.1" fill="${a}"/>
      <line x1="${+(e-o*.35).toFixed(2)}" y1="${+(t-i+3).toFixed(2)}" x2="${+(e-o*.35).toFixed(2)}" y2="${+(t+i-3).toFixed(2)}" stroke="#ffffff" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <rect x="${+(e-o*1.12).toFixed(2)}" y="${+(t-1.6).toFixed(2)}" width="${+(r*1.12).toFixed(2)}" height="3.2" rx="1.4" fill="#fffaf0"/>
      <rect x="${+(e-o*1.12).toFixed(2)}" y="${+(t-.7).toFixed(2)}" width="${+(r*1.12).toFixed(2)}" height="1.4" rx="0.7" fill="${a}"/>
    </g>
  `}function Gt(){return`
    <g>
      <!-- Rama dorada -->
      <path d="M20 98 Q50 90 82 100" fill="none" stroke="${R}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="25" cy="95" r="3" fill="${I}"/>
      <circle cx="77" cy="96" r="2.6" fill="${y}"/>
      <!-- Cola de plumas -->
      <path d="M44 82 L22 108 Q30 114 42 104 L50 86 Z" fill="${y}"/>
      <path d="M48 83 L32 112 Q42 116 51 102 L55 86 Z" fill="${v}"/>
      <!-- Cuerpo del ave -->
      <ellipse cx="53" cy="72" rx="16" ry="20" transform="rotate(-14 53 72)" fill="${y}"/>
      <!-- Pecho carmesí y dorado -->
      <path d="M45 62 Q63 64 64 81 Q52 88 43 76 Z" fill="${I}"/>
      <path d="M47 67 Q59 69 59 79 Q51 83 46 75 Z" fill="${R}" opacity="0.85"/>
      <!-- Ala detallada -->
      <path d="M39 64 Q54 58 61 77 Q46 82 38 71 Z" fill="${v}"/>
      <path d="M42 68 L56 73" stroke="#fffaf0" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Cabeza y cresta -->
      <circle cx="56" cy="47" r="10.5" fill="${y}"/>
      <path d="M51 37 Q46 28 39 32 Q45 36 48 41" fill="none" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M55 37 Q53 26 46 28" fill="none" stroke="${R}" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Pico y ojo -->
      <polygon points="65,45 76,48 65,52" fill="${R}"/>
      <circle cx="58" cy="46" r="2.6" fill="#fffaf0"/>
      <circle cx="58.7" cy="46" r="1.4" fill="${be}"/>
      <!-- Patas -->
      <line x1="49" y1="89" x2="47" y2="96" stroke="${R}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="58" y1="89" x2="59" y2="96" stroke="${R}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  `}function qt(e){switch(e){case 1:return Gt();case 2:return x(50,49,32,v)+x(50,93,32,y);case 3:return x(50,48,30,v)+x(34,93,30,y)+x(66,93,30,y);case 4:return x(34,49,31,v)+x(66,49,31,y)+x(34,93,31,y)+x(66,93,31,v);case 5:return x(28,49,29,y)+x(72,49,29,v)+x(50,71,29,I)+x(28,93,29,v)+x(72,93,29,y);case 6:return[30,50,70].map(t=>x(t,49,29,y)).join("")+[30,50,70].map(t=>x(t,93,29,v)).join("");case 7:return x(50,39,23,I)+[30,50,70].map(t=>x(t,69,23,y)).join("")+[30,50,70].map(t=>x(t,99,23,v)).join("");case 8:return x(26,49,28,y)+x(42,50,26,y,22)+x(58,50,26,y,-22)+x(74,49,28,y)+x(26,94,28,v)+x(42,93,26,v,-22)+x(58,93,26,v,22)+x(74,94,28,v);case 9:{const t=[{x:28,c:y},{x:50,c:I},{x:72,c:v}];return[42,71,100].map(a=>t.map(s=>x(s.x,a,23,s.c)).join("")).join("")}default:return""}}const Kt=["一","二","三","四","五","六","七","八","九"];function Jt(e){const t=Kt[e-1]??"";return`
    <g>
      <text x="50" y="57" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="34" font-weight="800" fill="${be}">${t}</text>
      <line x1="28" y1="74" x2="72" y2="74" stroke="${R}" stroke-width="1.2" opacity="0.6"/>
      <text x="50" y="98" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="34" font-weight="800" fill="${I}">萬</text>
    </g>
  `}const Qt=["東","南","西","北"],Zt=["ESTE","SUR","OESTE","NORTE"];function Yt(e){const t=Qt[e-1]??"東",n=Zt[e-1]??"ESTE";return`
    <g>
      <circle cx="50" cy="68" r="31" fill="none" stroke="${R}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.65"/>
      <text x="50" y="67" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
        font-size="44" font-weight="800" fill="${be}">${t}</text>
      <text x="50" y="111" text-anchor="middle"
        font-family="system-ui, -apple-system, sans-serif"
        font-size="9.5" font-weight="700" letter-spacing="1.2" fill="#526075">${n}</text>
    </g>
  `}function Xt(e){return e===1?`
      <g>
        <circle cx="50" cy="70" r="30" fill="#fdf2f2" stroke="${I}" stroke-width="1.5" opacity="0.9"/>
        <text x="50" y="70" text-anchor="middle" dominant-baseline="central"
          font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
          font-size="46" font-weight="800" fill="${I}">中</text>
        <text x="50" y="113" text-anchor="middle" font-family="system-ui, sans-serif"
          font-size="8.5" font-weight="700" letter-spacing="1" fill="${I}">ROJO</text>
      </g>
    `:e===2?`
      <g>
        <circle cx="50" cy="70" r="30" fill="#effaf4" stroke="${y}" stroke-width="1.5" opacity="0.9"/>
        <text x="50" y="70" text-anchor="middle" dominant-baseline="central"
          font-family="'Noto Serif SC', 'Microsoft YaHei', 'SimSun', Georgia, serif"
          font-size="44" font-weight="800" fill="${y}">發</text>
        <text x="50" y="113" text-anchor="middle" font-family="system-ui, sans-serif"
          font-size="8.5" font-weight="700" letter-spacing="1" fill="${y}">VERDE</text>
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
  `}function en(e){const t=["梅","蘭","菊","竹"][e-1]??"梅",a=["#d43f6a","#7c3aed","#d97706","#15803d"][e-1]??"#d43f6a";let s="";const i=e===3?10:5;for(let r=0;r<i;r++){const o=r*360/i;s+=`<ellipse cx="50" cy="64" rx="${e===3?5:8.5}" ry="17" transform="rotate(${o} 50 76)" fill="${a}" opacity="0.88"/>`}return`
    <g>
      <!-- Sello imperial -->
      <rect x="66" y="16" width="18" height="18" rx="3" fill="${I}"/>
      <text x="75" y="25.5" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', Georgia, serif" font-size="12" font-weight="700" fill="#fffaf0">${t}</text>
      <!-- Tallo y hojas -->
      <path d="M50 78 Q48 98 38 112" fill="none" stroke="${y}" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="58" cy="96" rx="9" ry="4.5" transform="rotate(-24 58 96)" fill="${y}"/>
      <ellipse cx="40" cy="94" rx="8" ry="4" transform="rotate(25 40 94)" fill="${y}"/>
      <!-- Flor -->
      ${s}
      <circle cx="50" cy="76" r="6.5" fill="${R}" stroke="#fffaf0" stroke-width="1.4"/>
    </g>
  `}function tn(e){const t=["春","夏","秋","冬"][e-1]??"春",n=["PRIMAVERA","VERANO","OTOÑO","INVIERNO"][e-1]??"";let a="";return e===1?a=`
      <circle cx="50" cy="72" r="18" fill="#f59e0b" opacity="0.22"/>
      <circle cx="50" cy="72" r="11" fill="#ef4444"/>
      <path d="M34 94 Q50 82 66 94" fill="none" stroke="${y}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="88" r="4" fill="#ec4899"/>
      <circle cx="62" cy="88" r="4" fill="#ec4899"/>
    `:e===2?a=`
      <path d="M26 94 Q38 88 50 94 T74 94" fill="none" stroke="${v}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M50 54 Q60 68 50 86 Q40 68 50 54 Z" fill="#e11d48"/>
      <path d="M50 86 Q68 74 66 58 Q54 66 50 86 Z" fill="#f43f5e" opacity="0.88"/>
      <path d="M50 86 Q32 74 34 58 Q46 66 50 86 Z" fill="#f43f5e" opacity="0.88"/>
    `:e===3?a=`
      <polygon points="50,48 57,62 72,60 62,73 70,85 54,83 50,98 46,83 30,85 38,73 28,60 43,62"
        fill="#d97706" stroke="${I}" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="50" y1="60" x2="50" y2="102" stroke="${I}" stroke-width="2" stroke-linecap="round"/>
    `:a=`
      <g stroke="${v}" stroke-width="2.6" stroke-linecap="round">
        <line x1="50" y1="50" x2="50" y2="96"/>
        <line x1="30" y1="61" x2="70" y2="85"/>
        <line x1="70" y1="61" x2="30" y2="85"/>
      </g>
      <circle cx="50" cy="73" r="6" fill="#eff6ff" stroke="${v}" stroke-width="2"/>
    `,`
    <g>
      <rect x="66" y="16" width="18" height="18" rx="3" fill="${R}"/>
      <text x="75" y="25.5" text-anchor="middle" dominant-baseline="central"
        font-family="'Noto Serif SC', Georgia, serif" font-size="12" font-weight="700" fill="#fffaf0">${t}</text>
      ${a}
      <text x="50" y="115" text-anchor="middle" font-family="system-ui, sans-serif"
        font-size="7.5" font-weight="700" letter-spacing="0.9" fill="#6b5235">${n}</text>
    </g>
  `}function Ke(e,t=!0){let n="";switch(e.suit){case"dots":n=Vt(e.value);break;case"bamboo":n=qt(e.value);break;case"characters":n=Jt(e.value);break;case"winds":n=Yt(e.value);break;case"dragons":n=Xt(e.value);break;case"flowers":n=en(e.value);break;case"seasons":n=tn(e.value);break}return`${t?`<text x="14" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="${e.cornerColor}">${e.cornerLabel}</text>`:""}${n}`}function nn(e=!0){return`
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
      ${re.map(n=>{const a=T[n];return`<g id="face-${n}">${Ke(a,e)}</g>`}).join("")}
    </defs>
  `}function an(e){const{uid:t,faceId:n,x:a,y:s,z:i,isFree:r,isSelected:o,isHinted:l,dimBlocked:d}=e,u=i*11,c=o?-6:0,h=+(a-u).toFixed(1),m=+(s-u+c).toFixed(1),p=11,w=100,S=136,P=13;let W="url(#tile-ivory-grad)",E="#cbbba0",g=1.6;o?(W="url(#tile-selected-grad)",E="#d97706",g=3.4):l&&(W="url(#tile-hint-grad)",E="#059669",g=3.4);const A=d&&!r?`<rect x="0" y="0" width="${w}" height="${S}" rx="${P}" fill="#0f172a" opacity="0.24" pointer-events="none"/>`:"";return`
    <g class="${[r?"sol-tile sol-tile--free":"sol-tile sol-tile--locked",o?"sol-tile--selected":"",l?"sol-tile--hinted":""].filter(Boolean).join(" ")}" data-uid="${t}" data-free="${r?"1":"0"}" transform="translate(${h}, ${m})">
      <!-- Sombra proyectada -->
      <rect x="${p+2}" y="${p+4}" width="${w}" height="${S}" rx="${P}" fill="#000000" opacity="0.28"/>
      <!-- Capa base inferior de jade (dorso de la ficha) -->
      <rect x="${p}" y="${p}" width="${w}" height="${S}" rx="${P}" fill="url(#tile-back-jade)" stroke="#093323" stroke-width="1.2"/>
      <!-- Capa intermedia de marfil (cuerpo 3D) -->
      <rect x="${+(p*.5).toFixed(1)}" y="${+(p*.5).toFixed(1)}" width="${w}" height="${S}" rx="${P}" fill="url(#tile-side-ivory)" stroke="#b5a485" stroke-width="1"/>
      <!-- Cara frontal superior -->
      <rect x="0" y="0" width="${w}" height="${S}" rx="${P}" fill="${W}" stroke="${E}" stroke-width="${g}"/>
      <!-- Brillo bisel interior -->
      <rect x="2.5" y="2.5" width="${w-5}" height="${S-5}" rx="${P-2}" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.65"/>
      <!-- Arte vectorial de la ficha -->
      <use href="#face-${n}"/>
      ${A}
    </g>
  `}function Q(e){const{faceId:t,concealed:n=!1,selected:a=!1,highlighted:s=!1,showCornerIndex:i=!0,className:r="",dataAttrs:o={}}=e,l=Object.entries(o).map(([m,p])=>`data-${m}="${p}"`).join(" ");if(n||!t)return`
      <svg class="mj-standalone-tile mj-standalone-tile--back ${r}" ${l} viewBox="0 0 108 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ficha oculta">
        <rect x="6" y="8" width="100" height="136" rx="13" fill="#07281c" opacity="0.38"/>
        <rect x="3" y="4" width="100" height="136" rx="13" fill="#dfd2b7"/>
        <rect x="1" y="1" width="100" height="136" rx="13" fill="#176949" stroke="#0c3f2b" stroke-width="2"/>
        <rect x="9" y="9" width="84" height="120" rx="8" fill="none" stroke="#eab308" stroke-width="1.3" opacity="0.55"/>
        <rect x="15" y="15" width="72" height="108" rx="5" fill="none" stroke="#eab308" stroke-width="0.9" stroke-dasharray="4 3" opacity="0.4"/>
        <circle cx="51" cy="69" r="14" fill="none" stroke="#eab308" stroke-width="1.4" opacity="0.55"/>
        <path d="M43 69 L51 61 L59 69 L51 77 Z" fill="#eab308" opacity="0.45"/>
      </svg>
    `;const d=T[t],u=a?"#fef3c7":s?"#d1fae5":"#fbf6ea",c=a?"#d97706":s?"#059669":"#c8b89a",h=a||s?3.2:1.8;return`
    <svg class="mj-standalone-tile ${a?"is-selected":""} ${s?"is-highlighted":""} ${r}" ${l} viewBox="0 0 108 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${d?.nameEs??t}">
      <rect x="6" y="8" width="100" height="136" rx="13" fill="#092c1f" opacity="0.32"/>
      <rect x="4" y="5" width="100" height="136" rx="13" fill="#166546"/>
      <rect x="2" y="2.5" width="100" height="136" rx="13" fill="#d7c9ad"/>
      <g transform="translate(0.5, 0.5)">
        <rect x="0" y="0" width="100" height="136" rx="13" fill="${u}" stroke="${c}" stroke-width="${h}"/>
        <rect x="3" y="3" width="94" height="130" rx="10" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>
        ${d?Ke(d,i):""}
      </g>
    </svg>
  `}function sn(e){const t=new Map;for(const n of e)t.set(n,(t.get(n)??0)+1);return t}function Te(e,t,n){if(t===0){for(const r of e.values())if(r!==0)return!1;return!0}let a=null;for(const r of re)if((e.get(r)??0)>0){a=r;break}if(!a)return!1;const s=e.get(a)??0;if(s>=3){if(e.set(a,s-3),n.push({type:"pong",faces:[a,a,a]}),Te(e,t-1,n))return!0;n.pop(),e.set(a,s)}const i=T[a];if(i&&ce(i.suit)&&i.value<=7){const r=`${i.suit}-${i.value+1}`,o=`${i.suit}-${i.value+2}`,l=e.get(r)??0,d=e.get(o)??0;if(l>0&&d>0){if(e.set(a,s-1),e.set(r,l-1),e.set(o,d-1),n.push({type:"chow",faces:[a,r,o]}),Te(e,t-1,n))return!0;n.pop(),e.set(a,s),e.set(r,l),e.set(o,d)}}return!1}const on=["dots-1","dots-9","bamboo-1","bamboo-9","characters-1","characters-9","winds-1","winds-2","winds-3","winds-4","dragons-1","dragons-2","dragons-3"];function Y(e,t,n={selfDraw:!1,seatWindValue:1,roundWindValue:1}){const a=4-t.length;if(a<0||e.length!==a*3+2)return{isWin:!1,totalFan:0,points:0,items:[]};const s=sn(e);if(t.length===0){let c=!0,h=!1;for(const p of on){const w=s.get(p)??0;if(w===0){c=!1;break}w===2&&(h=!0)}if(c&&h&&e.length===14){const p=[{name:"Trece Huérfanos Imperiales",fan:8}];n.selfDraw&&p.push({name:"Robo Propio",fan:1});const w=p.reduce((S,P)=>S+P.fan,0);return{isWin:!0,totalFan:w,points:w*60,items:p}}let m=0;for(const p of s.values())p===2?m+=1:p===4&&(m+=2);if(m===7){const p=[{name:"Siete Parejas",fan:4}];n.selfDraw&&p.push({name:"Robo Propio",fan:1}),je(e,[],p);const w=p.reduce((S,P)=>S+P.fan,0);return{isWin:!0,totalFan:w,points:Oe(w),items:p}}}let i=null;for(const[c,h]of s.entries())if(h>=2){const m=new Map(s);m.set(c,h-2);const p=[];if(Te(m,a,p)){i={pairFace:c,melds:p};break}}if(!i)return{isWin:!1,totalFan:0,points:0,items:[]};const r=[{name:"Mano Completa (Mahjong)",fan:1}];n.selfDraw&&r.push({name:"Robo Propio (Tsumo)",fan:1}),t.every(c=>c.concealed)&&r.push({name:"Mano Oculta",fan:1});const l=[...t.map(c=>({type:c.type,faces:c.faceIds})),...i.melds];if(l.length===4&&l.every(c=>c.type==="pong"||c.type==="kong")&&r.push({name:"Todo Tríos (Todo Pongs)",fan:3}),l.length===4&&l.every(c=>c.type==="chow")){const c=T[i.pairFace];c&&ce(c.suit)&&r.push({name:"Mano Fluida (Todo Escaleras)",fan:1})}for(const c of l)if(c.type==="pong"||c.type==="kong"){const h=T[c.faces[0]];if(!h)continue;h.suit==="dragons"?r.push({name:`Trío de ${h.nameEs}`,fan:1}):h.suit==="winds"&&(h.value===n.seatWindValue&&r.push({name:`Viento Propio (${h.nameEs})`,fan:1}),h.value===n.roundWindValue&&n.roundWindValue!==n.seatWindValue&&r.push({name:`Viento de Ronda (${h.nameEs})`,fan:1})),c.type==="kong"&&r.push({name:"Cuarteto (Kong)",fan:1})}const d=[...e,...t.flatMap(c=>c.faceIds.slice(0,3))];je(d,t,r);const u=r.reduce((c,h)=>c+h.fan,0);return{isWin:!0,totalFan:u,points:Oe(u),items:r}}function je(e,t,n){const a=e.map(o=>T[o]).filter(o=>!!o),s=new Set;let i=!1,r=!0;for(const o of a)ce(o.suit)?(s.add(o.suit),(o.value===1||o.value===9)&&(r=!1)):(i=!0,r=!1);r&&n.push({name:"Todo Simples (2 al 8)",fan:1}),s.size===1&&!i?n.push({name:"Mano Pura (Un solo palo)",fan:6}):s.size===1&&i&&n.push({name:"Media Limpia (Un palo + Honores)",fan:3})}function Oe(e){const t=Math.min(e,10);return 40+t*35+(t>=5?(t-4)*30:0)}function Re(e,t){const n=4-t.length;if(e.length!==n*3+1)return[];const a=[];for(const s of re){const i=T[s];if(!i||i.suit==="flowers"||i.suit==="seasons")continue;const r=[...e,s];Y(r,t).isWin&&a.push(s)}return a}function Je(e,t){const n=T[t];if(!n||!ce(n.suit))return[];const a=r=>r>=1&&r<=9&&e.includes(`${n.suit}-${r}`),s=n.value,i=[];return a(s-2)&&a(s-1)&&i.push([`${n.suit}-${s-2}`,`${n.suit}-${s-1}`]),a(s-1)&&a(s+1)&&i.push([`${n.suit}-${s-1}`,`${n.suit}-${s+1}`]),a(s+1)&&a(s+2)&&i.push([`${n.suit}-${s+1}`,`${n.suit}-${s+2}`]),i}function Qe(e){return[...e].sort((t,n)=>Ue(T[t],T[n]))}function rn(e){for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1)),a=e[t];e[t]=e[n],e[n]=a}return e}function O(e){const t=e.justDrawnUid;e.hand.sort((n,a)=>{if(t!==null){if(n.uid===t)return 1;if(a.uid===t)return-1}const s=Ue(n.def,a.def);return s!==0?s:n.uid-a.uid})}function D(e,t){e.actionLog.unshift(t),e.actionLog.length>18&&(e.actionLog.length=18)}function De(){const t={roundNumber:0,roundWind:1,dealerSeat:0,currentTurn:0,phase:"human_turn",wall:[],players:[{seat:0,name:"Tú",isHuman:!0,seatWind:1,score:1e3,hand:[],justDrawnUid:null,melds:[],discards:[]},{seat:1,name:"Maestro Lin",isHuman:!1,seatWind:2,score:1e3,hand:[],justDrawnUid:null,melds:[],discards:[]},{seat:2,name:"Dama Mei",isHuman:!1,seatWind:3,score:1e3,hand:[],justDrawnUid:null,melds:[],discards:[]},{seat:3,name:"Sabio Chen",isHuman:!1,seatWind:4,score:1e3,hand:[],justDrawnUid:null,melds:[],discards:[]}],selectedTileUid:null,lastDiscard:null,pendingClaim:null,actionLog:[],roundResult:null};return Ze(t),t}function Ze(e){e.roundNumber===0||e.roundResult&&e.roundResult.winnerSeat!==e.dealerSeat&&(e.dealerSeat=(e.dealerSeat+1)%4,e.dealerSeat===0&&(e.roundWind=e.roundWind===1?2:1)),e.roundNumber+=1;const n=rn(jt());for(let s=0;s<4;s++){const i=e.players[s];i.seatWind=(s-e.dealerSeat+4)%4+1,i.hand=n.splice(0,13),i.justDrawnUid=null,i.melds=[],i.discards=[],O(i)}e.wall=n,e.currentTurn=e.dealerSeat,e.selectedTileUid=null,e.lastDiscard=null,e.pendingClaim=null,e.roundResult=null,e.actionLog=[];const a=e.players[e.dealerSeat];D(e,`Ronda ${e.roundNumber}: ${a.name} comienza como Viento Este.`),ie(e)}function ie(e){if(e.wall.length<=14){e.phase="round_over",e.roundResult={winnerSeat:null,loserSeat:null,selfDraw:!1,winningFaceId:null,evaluation:null},D(e,"Muro agotado: La ronda termina en empate.");return}const t=e.wall.pop(),n=e.players[e.currentTurn];n.hand.push(t),n.justDrawnUid=t.uid,O(n),n.isHuman?(e.phase="human_turn",e.selectedTileUid=t.uid):e.phase="bot_thinking"}function Ye(e){if(e.phase!=="human_turn")return null;const t=e.players[0],n=Y(t.hand.map(a=>a.def.faceId),t.melds,{selfDraw:!0,seatWindValue:t.seatWind,roundWindValue:e.roundWind});return n.isWin?n:null}function ln(e){if(e.phase!=="human_turn")return[];const t=e.players[0],n=new Map;for(const s of t.hand)n.set(s.def.faceId,(n.get(s.def.faceId)??0)+1);const a=[];for(const[s,i]of n.entries())i===4&&a.push(s);for(const s of t.melds)s.type==="pong"&&(n.get(s.faceIds[0])??0)>=1&&a.push(s.faceIds[0]);return a}function dn(e){const t=Ye(e);if(!t)return!1;const n=e.players[0],a=n.hand.find(s=>s.uid===n.justDrawnUid)?.def.faceId??n.hand[n.hand.length-1]?.def.faceId??null;return oe(e,0,null,!0,a,t),!0}function cn(e,t){if(e.phase!=="human_turn"||e.wall.length<=14)return!1;const n=e.players[0],a=n.hand.filter(i=>i.def.faceId===t);if(a.length===4)return n.hand=n.hand.filter(i=>i.def.faceId!==t),n.melds.push({type:"kong",faceIds:[t,t,t,t],concealed:!0}),n.justDrawnUid=null,D(e,`Tú declaras Kong Oculto de ${T[t].nameEs}.`),ie(e),!0;const s=n.melds.find(i=>i.type==="pong"&&i.faceIds[0]===t);if(s&&a.length>=1){const i=a[0].uid;return n.hand=n.hand.filter(r=>r.uid!==i),s.type="kong",s.faceIds=[t,t,t,t],n.justDrawnUid=null,D(e,`Tú promueves Pong a Kong de ${T[t].nameEs}.`),ie(e),!0}return!1}function Fe(e,t){if(e.phase!=="human_turn"||e.currentTurn!==0)return!1;const n=e.players[0],a=n.hand.findIndex(i=>i.uid===t);if(a===-1)return!1;const[s]=n.hand.splice(a,1);return n.justDrawnUid=null,O(n),e.selectedTileUid=null,Xe(e,0,s),!0}function oe(e,t,n,a,s,i){const r=i.points;if(a){const o=Math.round(r/2);for(let l=0;l<4;l++)l===t?e.players[l].score+=o*3:e.players[l].score-=o}else n!==null&&(e.players[t].score+=r,e.players[n].score-=r);e.phase="round_over",e.pendingClaim=null,e.roundResult={winnerSeat:t,loserSeat:n,selfDraw:a,winningFaceId:s,evaluation:i},D(e,`¡${e.players[t].name} hace MAHJONG! (${i.totalFan} Fan · +${a?Math.round(r/2)*3:r} pts)`)}function Xe(e,t,n){const a=n.def.faceId;if(e.players[t].discards.push(a),e.lastDiscard={seat:t,tile:n},D(e,`${e.players[t].name} descarta ${n.def.nameEs}.`),t!==0){const s=e.players[0],i=s.hand.map(c=>c.def.faceId),r=Y([...i,a],s.melds,{selfDraw:!1,seatWindValue:s.seatWind,roundWindValue:e.roundWind}),o=i.filter(c=>c===a).length,l=o>=2,d=o>=3&&e.wall.length>14,u=t===3?Je(i,a):[];if(!r.isWin)for(let c=1;c<=3;c++){const h=(t+c)%4;if(h===0)continue;const m=e.players[h],p=Y([...m.hand.map(w=>w.def.faceId),a],m.melds,{selfDraw:!1,seatWindValue:m.seatWind,roundWindValue:e.roundWind});if(p.isWin){m.hand.push(n),O(m),oe(e,h,t,!1,a,p);return}}if(r.isWin||l||d||u.length>0){e.pendingClaim={discardFaceId:a,fromSeat:t,canWin:r.isWin,canPong:l,canKong:d,chowOptions:u},e.phase="human_claim";return}}else for(let s=1;s<=3;s++){const i=(t+s)%4,r=e.players[i],o=Y([...r.hand.map(l=>l.def.faceId),a],r.melds,{selfDraw:!1,seatWindValue:r.seatWind,roundWindValue:e.roundWind});if(o.isWin){r.hand.push(n),O(r),oe(e,i,t,!1,a,o);return}}et(e,t,n)}function N(e,t){const n=e.hand.findIndex(a=>a.def.faceId===t);return n===-1?!1:(e.hand.splice(n,1),!0)}function ee(e,t){const n=e.players[t].discards;n.length>0&&n.pop(),e.lastDiscard=null}function un(e,t,n=0){const a=e.pendingClaim;if(e.phase!=="human_claim"||!a||!e.lastDiscard)return;const s=e.players[0],i=e.lastDiscard.tile,r=a.discardFaceId,o=a.fromSeat;if(e.pendingClaim=null,t==="win"&&a.canWin){ee(e,o),s.hand.push(i),s.justDrawnUid=i.uid,O(s);const l=Y(s.hand.map(d=>d.def.faceId),s.melds,{selfDraw:!1,seatWindValue:s.seatWind,roundWindValue:e.roundWind});oe(e,0,o,!1,r,l);return}if(t==="pong"&&a.canPong){ee(e,o),N(s,r),N(s,r),s.melds.push({type:"pong",faceIds:[r,r,r],fromSeat:o}),s.justDrawnUid=null,O(s),e.currentTurn=0,e.phase="human_turn",D(e,`¡Tú llamas PONG de ${T[r].nameEs}!`);return}if(t==="kong"&&a.canKong){ee(e,o),N(s,r),N(s,r),N(s,r),s.melds.push({type:"kong",faceIds:[r,r,r,r],fromSeat:o}),s.justDrawnUid=null,O(s),e.currentTurn=0,D(e,`¡Tú llamas KONG de ${T[r].nameEs}!`),ie(e);return}if(t==="chow"&&a.chowOptions.length>0){const l=a.chowOptions[n]??a.chowOptions[0];ee(e,o),N(s,l[0]),N(s,l[1]);const d=Qe([l[0],l[1],r]);s.melds.push({type:"chow",faceIds:d,fromSeat:o}),s.justDrawnUid=null,O(s),e.currentTurn=0,e.phase="human_turn",D(e,`¡Tú llamas CHOW (${d.map(u=>T[u].cornerLabel).join("-")})!`);return}for(let l=1;l<=3;l++){const d=(o+l)%4;if(d===0)continue;const u=e.players[d],c=Y([...u.hand.map(h=>h.def.faceId),r],u.melds,{selfDraw:!1,seatWindValue:u.seatWind,roundWindValue:e.roundWind});if(c.isWin){ee(e,o),u.hand.push(i),O(u),oe(e,d,o,!1,r,c);return}}et(e,o,i)}function fn(e,t,n){const a=T[t];if(!a)return!1;if(a.suit==="dragons"||a.suit==="winds"&&(a.value===e.seatWind||a.value===n))return!0;const s=new Map;for(const r of e.hand)s.set(r.def.faceId,(s.get(r.def.faceId)??0)+1);if((s.get(t)??0)!==2)return!1;let i=0;for(const r of s.values())r>=2&&i++;return i>=2}function et(e,t,n){const a=n.def.faceId;for(let i=1;i<=3;i++){const r=(t+i)%4;if(r===0)continue;const o=e.players[r];if(o.hand.filter(d=>d.def.faceId===a).length>=2&&fn(o,a,e.roundWind)){ee(e,t),N(o,a),N(o,a),o.melds.push({type:"pong",faceIds:[a,a,a],fromSeat:t}),o.justDrawnUid=null,O(o),e.currentTurn=r,e.phase="bot_thinking",D(e,`${o.name} llama PONG de ${T[a].nameEs}.`);return}}const s=(t+1)%4;if(s!==0){const i=e.players[s],r=i.hand.map(l=>l.def.faceId),o=Je(r,a);if(o.length>0&&i.melds.length>=1){const l=o.find(([d,u])=>{const c=r.filter(m=>m===d).length,h=r.filter(m=>m===u).length;return c===1&&h===1});if(l){ee(e,t),N(i,l[0]),N(i,l[1]);const d=Qe([l[0],l[1],a]);i.melds.push({type:"chow",faceIds:d,fromSeat:t}),i.justDrawnUid=null,O(i),e.currentTurn=s,e.phase="bot_thinking",D(e,`${i.name} llama CHOW.`);return}}}e.currentTurn=s,ie(e)}function hn(e,t){const n=new Map;for(const r of t.hand)n.set(r.def.faceId,(n.get(r.def.faceId)??0)+1);const a=new Map;for(const r of e.players){for(const o of r.discards)a.set(o,(a.get(o)??0)+1);for(const o of r.melds)for(const l of o.faceIds)a.set(l,(a.get(l)??0)+1)}let s=t.hand[0],i=1/0;for(const r of t.hand){const o=r.def,l=o.faceId,d=n.get(l)??1;let u=0;if(d>=3?u+=45:d===2&&(u+=20),ce(o.suit)){const c=n.get(`${o.suit}-${o.value-1}`)??0,h=n.get(`${o.suit}-${o.value+1}`)??0,m=n.get(`${o.suit}-${o.value-2}`)??0,p=n.get(`${o.suit}-${o.value+2}`)??0;c>0&&h>0?u+=24:(c>0||h>0)&&(u+=13),(m>0||p>0)&&(u+=6),o.value>=3&&o.value<=7&&(u+=3)}else if(d===1){const c=a.get(l)??0;u-=4+c*5}else o.suit==="dragons"&&(u+=8),o.suit==="winds"&&o.value===t.seatWind&&(u+=6);u+=r.uid%5*.01,u<i&&(i=u,s=r)}return s}function pn(e){if(e.phase!=="bot_thinking")return;const t=e.players[e.currentTurn];if(!t||t.isHuman)return;const n=4-t.melds.length;if(t.hand.length===n*3+2){const i=Y(t.hand.map(r=>r.def.faceId),t.melds,{selfDraw:!0,seatWindValue:t.seatWind,roundWindValue:e.roundWind});if(i.isWin){const r=t.hand.find(o=>o.uid===t.justDrawnUid)?.def.faceId??t.hand[t.hand.length-1].def.faceId;oe(e,t.seat,null,!0,r,i);return}if(e.wall.length>14){const r=new Map;for(const o of t.hand)r.set(o.def.faceId,(r.get(o.def.faceId)??0)+1);for(const[o,l]of r.entries())if(l===4){t.hand=t.hand.filter(d=>d.def.faceId!==o),t.melds.push({type:"kong",faceIds:[o,o,o,o],concealed:!0}),t.justDrawnUid=null,D(e,`${t.name} declara un Kong Oculto.`),ie(e);return}}}const a=hn(e,t),s=t.hand.findIndex(i=>i.uid===a.uid);s!==-1&&t.hand.splice(s,1),t.justDrawnUid=null,O(t),Xe(e,t.seat,a)}const gn={jade:"#0b291e",wood:"#2a150d",night:"#0b1120",linen:"#dcd3c1"},xe=["Este","Sur","Oeste","Norte"];function le(e){const t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}class mn{constructor(t){M(this,"root");M(this,"screen","lobby");M(this,"activeModal","none");M(this,"settings");M(this,"selectedLayoutId","turtle");M(this,"solitaireState",null);M(this,"solitaireNewRecord",!1);M(this,"solitaireTimerId",null);M(this,"traditionalState",null);M(this,"botTimerId",null);M(this,"roundRecorded",!1);this.root=t,this.settings=wt(),b.setEnabled(this.settings.soundEnabled),this.applyTheme(this.settings.theme),this.solitaireState=Tt(),this.solitaireState&&(this.selectedLayoutId=this.solitaireState.layoutId),this.traditionalState=It();const n=new URLSearchParams(window.location.search).get("mode");n==="solitaire"?((!this.solitaireState||this.solitaireState.status==="won"||de(this.solitaireState)===0)&&(this.solitaireState=Le(this.selectedLayoutId),X(this.solitaireState)),this.screen="solitaire",this.startSolitaireClock()):n==="traditional"&&(this.traditionalState||(this.traditionalState=De(),H(this.traditionalState)),this.roundRecorded=this.traditionalState.phase==="round_over",this.screen="traditional"),Z.subscribe(()=>{(this.screen==="lobby"||this.activeModal==="install")&&this.render()}),this.bindEvents(),this.render()}applyTheme(t){document.documentElement.setAttribute("data-theme",t);const n=document.querySelector('meta[name="theme-color"]');n&&n.setAttribute("content",gn[t]??"#0b291e")}startSolitaireClock(){this.stopSolitaireClock(),this.solitaireTimerId=window.setInterval(()=>{if(this.screen==="solitaire"&&this.solitaireState&&this.solitaireState.status==="playing"&&this.activeModal==="none"){this.solitaireState.elapsedSec+=1;const t=document.getElementById("sol-timer-val");t&&(t.textContent=le(this.solitaireState.elapsedSec)),this.solitaireState.elapsedSec%5===0&&X(this.solitaireState)}},1e3)}stopSolitaireClock(){this.solitaireTimerId!==null&&(clearInterval(this.solitaireTimerId),this.solitaireTimerId=null)}clearBotTimer(){this.botTimerId!==null&&(clearTimeout(this.botTimerId),this.botTimerId=null)}scheduleBotIfNeeded(){this.clearBotTimer(),!(this.screen!=="traditional"||!this.traditionalState||this.traditionalState.phase!=="bot_thinking")&&(this.botTimerId=window.setTimeout(()=>{if(!this.traditionalState||this.traditionalState.phase!=="bot_thinking")return;const t=this.traditionalState.phase;pn(this.traditionalState);const n=this.traditionalState.phase;n==="round_over"?this.handleTraditionalRoundOver():n==="human_claim"?b.playCall():t==="bot_thinking"&&b.playTileClack(),H(this.traditionalState),this.render()},460))}handleTraditionalRoundOver(){if(!this.traditionalState||!this.traditionalState.roundResult)return;const t=this.traditionalState.roundResult;if(t.winnerSeat===0?b.playVictory():t.winnerSeat!==null&&b.playCall(),!this.roundRecorded){this.roundRecorded=!0;const n=this.traditionalState.players[0].score,a=t.evaluation?.points??0;xt(t.winnerSeat===0,a,n)}}bindEvents(){this.root.addEventListener("click",t=>{const n=t.target;if(!n)return;const a=n.closest(".sol-tile");if(a&&this.screen==="solitaire"&&this.solitaireState){const o=Number(a.dataset.uid);Number.isNaN(o)||this.onTapSolitaireTile(o);return}const s=n.closest("[data-hand-uid]");if(s&&this.screen==="traditional"&&this.traditionalState){const o=Number(s.dataset.handUid);Number.isNaN(o)||this.onTapTraditionalHandTile(o);return}const i=n.closest("[data-action]");if(!i)return;const r=i.dataset.action;r&&this.handleAction(r,i)})}onTapSolitaireTile(t){if(!this.solitaireState)return;switch(zt(this.solitaireState,t)){case"selected":case"switched":case"deselected":b.playSelect();break;case"blocked":b.playBlocked();return;case"matched":if(this.solitaireState.status==="won"){b.playVictory();const a=ae().solitaireByLayout[this.solitaireState.layoutId]?.bestTimeSec??null;St(this.solitaireState.layoutId,this.solitaireState.elapsedSec,this.solitaireState.moves),this.solitaireNewRecord=a===null||this.solitaireState.elapsedSec<a,X(null)}else b.playMatch(),X(this.solitaireState);break}this.render()}onTapTraditionalHandTile(t){const n=this.traditionalState;if(n){if(n.phase!=="human_turn"||n.currentTurn!==0){b.playSelect(),n.selectedTileUid=n.selectedTileUid===t?null:t,this.render();return}n.selectedTileUid===t?Fe(n,t)&&(b.playTileClack(),n.phase==="round_over"&&this.handleTraditionalRoundOver(),H(n),this.render()):(n.selectedTileUid=t,b.playSelect(),this.render())}}handleAction(t,n){switch(t){case"go-lobby":this.stopSolitaireClock(),this.clearBotTimer(),this.screen="lobby",this.render();break;case"pick-layout":{const a=n.dataset.layout;a&&(this.selectedLayoutId=a,b.playSelect(),this.render());break}case"start-solitaire":{const a=n.dataset.layout??this.selectedLayoutId;this.selectedLayoutId=a,this.solitaireState=Le(a),this.solitaireNewRecord=!1,$t(a),X(this.solitaireState),this.screen="solitaire",b.playSelect(),this.startSolitaireClock(),this.render();break}case"resume-solitaire":this.solitaireState&&(this.screen="solitaire",b.playSelect(),this.startSolitaireClock(),this.render());break;case"sol-hint":this.solitaireState&&this.solitaireState.status==="playing"&&(Bt(this.solitaireState)?(b.playCall(),this.render()):b.playBlocked());break;case"sol-undo":this.solitaireState&&Nt(this.solitaireState)&&(b.playSelect(),X(this.solitaireState),this.render());break;case"sol-shuffle":this.solitaireState&&Ut(this.solitaireState)&&(b.playCall(),X(this.solitaireState),this.render());break;case"start-traditional":this.clearBotTimer(),this.roundRecorded=!1,this.traditionalState=De(),H(this.traditionalState),this.screen="traditional",b.playSelect(),this.render();break;case"resume-traditional":this.traditionalState&&(this.roundRecorded=this.traditionalState.phase==="round_over",this.screen="traditional",b.playSelect(),this.render());break;case"trad-discard-selected":this.traditionalState&&this.traditionalState.selectedTileUid!==null&&Fe(this.traditionalState,this.traditionalState.selectedTileUid)&&(b.playTileClack(),this.traditionalState.phase==="round_over"&&this.handleTraditionalRoundOver(),H(this.traditionalState),this.render());break;case"trad-self-win":this.traditionalState&&dn(this.traditionalState)&&(this.handleTraditionalRoundOver(),H(this.traditionalState),this.render());break;case"trad-turn-kong":{const a=n.dataset.face;this.traditionalState&&a&&cn(this.traditionalState,a)&&(b.playCall(),H(this.traditionalState),this.render());break}case"trad-claim":{const a=n.dataset.claim,s=Number(n.dataset.chowIdx??"0");this.traditionalState&&a&&(un(this.traditionalState,a,s),this.traditionalState.phase==="round_over"?this.handleTraditionalRoundOver():a!=="pass"?b.playCall():b.playSelect(),H(this.traditionalState),this.render());break}case"trad-next-round":this.traditionalState&&(this.roundRecorded=!1,Ze(this.traditionalState),H(this.traditionalState),b.playSelect(),this.render());break;case"toggle-sound":this.settings.soundEnabled=!this.settings.soundEnabled,b.setEnabled(this.settings.soundEnabled),he(this.settings),this.settings.soundEnabled&&b.playSelect(),this.render();break;case"toggle-free-highlight":this.settings.highlightFreeTiles=!this.settings.highlightFreeTiles,he(this.settings),b.playSelect(),this.render();break;case"toggle-corners":this.settings.showCornerIndices=!this.settings.showCornerIndices,he(this.settings),b.playSelect(),this.render();break;case"set-theme":{const a=n.dataset.theme;a&&(this.settings.theme=a,this.applyTheme(a),he(this.settings),b.playSelect(),this.render());break}case"toggle-fullscreen":document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{});break;case"install-pwa":b.playSelect(),Z.canTriggerNativePrompt()?Z.triggerInstallPrompt().then(a=>{a==="accepted"&&(this.activeModal="none",b.playVictory()),this.render()}):(this.activeModal="install",this.render());break;case"open-modal":{const a=n.dataset.modal;a&&(this.activeModal=a,b.playSelect(),this.render());break}case"close-modal":this.activeModal="none",b.playSelect(),this.render();break}}render(){let t="";this.screen==="lobby"?t=this.renderLobby():this.screen==="solitaire"?t=this.renderSolitaireScreen():t=this.renderTraditionalScreen();const n=this.renderActiveModal();this.root.innerHTML=`${t}${n}`,this.screen==="traditional"&&this.scheduleBotIfNeeded()}renderLobby(){const t=ae(),n=this.solitaireState&&this.solitaireState.status!=="won"&&de(this.solitaireState)>0?this.solitaireState:null,a=ge.map(w=>{const S=t.solitaireByLayout[w.id],P=S?.bestTimeSec!=null?`Mejor: ${le(S.bestTimeSec)}`:w.difficulty;return`
        <button type="button" class="layout-option ${this.selectedLayoutId===w.id?"is-active":""}" data-action="pick-layout" data-layout="${w.id}">
          <span class="layout-option__name">${w.name}</span>
          <span class="layout-option__meta">${P}</span>
        </button>
      `}).join(""),s=pe(this.selectedLayoutId),i=this.traditionalState,r=Q({faceId:"dragons-1",showCornerIndex:!1,className:"brand__crest"}),o=Z.getDiagnostics(),l=o.isInstalled,d=Z.canTriggerNativePrompt(),u=Z.isCurrentlyOffline(),c=o.swActive,h=o.isSecureContext;let m="100% Offline · Tablet & Android";h?o.isSslCertError?m="⚠ Certificado HTTPS no instalado en Android":u?m="✈ Modo Sin Conexión Activo":l?m="✓ App Instalada · Lista Sin Internet":c&&(m="✓ PWA Lista para Instalar"):m="⚠ HTTP Local (Usa HTTPS para instalar PWA)";const p=l?"":`
        <section class="pwa-install-banner">
          <div class="pwa-install-banner__info">
            <img src="./icons/icon-192.png" alt="Mahjong Imperial" class="pwa-install-banner__icon" />
            <div>
              <strong style="display:block; font-size:0.98rem;">
                ${h?o.isSslCertError?"⚠ Certificado local pendiente: Chrome ha bloqueado el modo PWA":"Instalar Mahjong Imperial en tu Android / Tablet":"⚠ Estás en HTTP sin cifrar: Android oculta la instalación PWA"}
              </strong>
              <span style="font-size:0.84rem; color:var(--text-muted);">
                ${h?o.isSslCertError?"Has entrado saltando el aviso de seguridad de Chrome. Instala el certificado local CA o usa un enlace HTTPS público.":d?"¡Lista! Pulsa «Instalar Aplicación» para añadirla en 1 toque a tu cajón de apps de Android.":"En Chrome Android: abre el menú ⋮ → «Añadir a pantalla de inicio» → «Instalar».":"Has abierto el puerto HTTP (4173). Toca el botón para ver cómo abrirla con HTTPS válido."}
              </span>
            </div>
          </div>
          <button type="button" class="btn btn--primary" data-action="install-pwa">
            📲 ${d?"Instalar Aplicación":"Ver Estado / Instalar"}
          </button>
        </section>
      `;return`
      <header class="topbar">
        <div class="topbar__left">
          <span class="badge">${m}</span>
        </div>
        <div class="topbar__right">
          ${l?"":'<button type="button" class="btn btn--primary btn--sm" data-action="install-pwa">📲 Instalar App</button>'}
          <button type="button" class="btn btn--sm" data-action="open-modal" data-modal="guide">📖 Reglas y Fichas</button>
          <button type="button" class="btn btn--sm" data-action="open-modal" data-modal="stats">🏆 Récords</button>
          <button type="button" class="btn btn--sm" data-action="open-modal" data-modal="settings">🎨 Tema y Ajustes</button>
          <button type="button" class="btn btn--sm" data-action="toggle-sound">
            ${this.settings.soundEnabled?"🔊 Sonido":"🔇 Silencio"}
          </button>
          <button type="button" class="btn btn--sm" data-action="toggle-fullscreen">⛶ Pantalla</button>
        </div>
      </header>

      <main class="lobby">
        <div class="lobby__header">
          <div class="brand">
            ${r}
            <div>
              <h1 class="brand__title">Mahjong Imperial</h1>
              <p class="brand__subtitle">Solitario Shanghai 3D &amp; Mesa Tradicional de 4 Jugadores con IA local</p>
            </div>
          </div>
        </div>

        ${p}

        <div class="lobby__grid">
          <!-- MODO 1: SOLITARIO SHANGHAI -->
          <section class="mode-card">
            <div class="mode-card__header">
              <div>
                <h2 class="mode-card__title">Mahjong Solitario</h2>
                <p class="mode-card__desc">
                  Desmonta las 144 fichas apiladas emparejando fichas libres iguales. Todos los tableros se generan con solución garantizada.
                </p>
              </div>
              <span class="badge">5 Tableros 3D</span>
            </div>

            <div class="layout-picker">
              ${a}
            </div>

            <p class="mode-card__desc" style="margin:0;">
              <strong>${s.name}:</strong> ${s.description}
            </p>

            <div class="mode-card__actions">
              <button type="button" class="btn btn--primary" data-action="start-solitaire" data-layout="${this.selectedLayoutId}">
                🀄 Nueva Partida (${s.name})
              </button>
              ${n?`<button type="button" class="btn btn--success" data-action="resume-solitaire">
                      ▶ Reanudar (${pe(n.layoutId).name} · ${de(n)} fichas)
                    </button>`:""}
            </div>
          </section>

          <!-- MODO 2: TRADICIONAL 4 JUGADORES VS IA -->
          <section class="mode-card">
            <div class="mode-card__header">
              <div>
                <h2 class="mode-card__title">Mahjong Tradicional (4 Jugadores)</h2>
                <p class="mode-card__desc">
                  Compite sin conexión contra 3 maestros de IA (Maestro Lin, Dama Mei y Sabio Chen). Forma 4 combinaciones (Chow, Pong, Kong) y 1 pareja para cantar ¡Mahjong!
                </p>
              </div>
              <span class="badge">IA Offline</span>
            </div>

            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <span class="stat-pill">Victorias: <strong>${t.traditional.roundsWonByPlayer}</strong></span>
              <span class="stat-pill">Rondas: <strong>${t.traditional.roundsPlayed}</strong></span>
              <span class="stat-pill">Récord: <strong>${t.traditional.highestScore} pts</strong></span>
            </div>

            <p class="mode-card__desc" style="margin:0;">
              Incluye detector automático de fichas ganadoras en espera (<em>Tenpai</em>), llamadas táctiles de Chow / Pong / Kong y desglose completo de Fan en español.
            </p>

            <div class="mode-card__actions">
              <button type="button" class="btn btn--primary" data-action="start-traditional">
                🏮 Nueva Mesa (4 Jugadores)
              </button>
              ${i?`<button type="button" class="btn btn--success" data-action="resume-traditional">
                      ▶ Continuar Mesa (Ronda ${i.roundNumber} · ${i.players[0].score} pts)
                    </button>`:""}
            </div>
          </section>
        </div>
      </main>
    `}renderSolitaireScreen(){const t=this.solitaireState;if(!t)return this.renderLobby();const n=pe(t.layoutId),a=de(t),s=ke(t),i=Ie(t),r=Ht(t);let o=1/0,l=1/0,d=-1/0,u=-1/0;for(const E of n.slots){const g=E.gx*49-E.gz*11,A=E.gy*67-E.gz*11;g<o&&(o=g),A<l&&(l=A),g+114>d&&(d=g+114),A+151>u&&(u=A+151)}const c=22,h=Math.floor(o-c),m=Math.floor(l-c),p=Math.ceil(d-o+c*2),w=Math.ceil(u-l+c*2),S=r.map(E=>an({uid:E.uid,faceId:E.faceId,x:E.gx*49,y:E.gy*67,z:E.gz,isFree:i.has(E.uid),isSelected:t.selectedUid===E.uid,isHinted:t.hintPair!==null&&(t.hintPair[0]===E.uid||t.hintPair[1]===E.uid),dimBlocked:this.settings.highlightFreeTiles})).join(""),P=t.status==="stuck"?`
        <div class="floating-alert">
          <span><strong>No quedan parejas libres</strong> (${a} fichas restantes)</span>
          <button type="button" class="btn btn--primary btn--sm" data-action="sol-shuffle">🔀 Mezclar Fichas</button>
          <button type="button" class="btn btn--sm" data-action="sol-undo" ${t.undoStack.length===0?"disabled":""}>↩ Deshacer</button>
        </div>
      `:"",W=t.status==="won"?`
        <div class="modal-backdrop">
          <div class="modal-card" style="text-align:center;">
            <h2 class="modal-card__title">🎉 ¡Tablero Completado!</h2>
            <p style="margin:0; color:var(--text-muted);">Has despejado las 144 fichas de <strong>${n.name}</strong>.</p>
            ${this.solitaireNewRecord?'<div><span class="badge">🏆 ¡Nuevo Récord de Tiempo!</span></div>':""}
            <div style="display:flex; justify-content:center; gap:0.7rem; flex-wrap:wrap;">
              <span class="stat-pill">Tiempo: <strong>${le(t.elapsedSec)}</strong></span>
              <span class="stat-pill">Parejas: <strong>${t.moves}</strong></span>
              <span class="stat-pill">Mezclas: <strong>${t.shufflesUsed}</strong></span>
            </div>
            <div style="display:flex; justify-content:center; gap:0.7rem; flex-wrap:wrap; margin-top:0.5rem;">
              <button type="button" class="btn btn--primary" data-action="start-solitaire" data-layout="${t.layoutId}">🀄 Jugar de Nuevo</button>
              <button type="button" class="btn" data-action="go-lobby">Cambiar Tablero</button>
            </div>
          </div>
        </div>
      `:"";return`
      <header class="topbar">
        <div class="topbar__left">
          <button type="button" class="btn btn--sm" data-action="go-lobby">← Menú</button>
          <span class="stat-pill"><strong>${n.name}</strong></span>
          <span class="stat-pill">Fichas: <strong>${a}</strong></span>
          <span class="stat-pill">Parejas: <strong>${s.length}</strong></span>
          <span class="stat-pill">⏱ <strong id="sol-timer-val">${le(t.elapsedSec)}</strong></span>
        </div>
        <div class="topbar__right">
          <button type="button" class="btn btn--sm" data-action="sol-hint" ${s.length===0?"disabled":""}>💡 Pista</button>
          <button type="button" class="btn btn--sm" data-action="sol-undo" ${t.undoStack.length===0?"disabled":""}>↩ Deshacer</button>
          <button type="button" class="btn btn--sm" data-action="sol-shuffle" ${a<2?"disabled":""}>🔀 Mezclar</button>
          <button type="button" class="btn btn--sm" data-action="start-solitaire" data-layout="${t.layoutId}">↻ Nueva</button>
          <button type="button" class="btn btn--sm" data-action="open-modal" data-modal="settings">⚙</button>
          <button type="button" class="btn btn--sm" data-action="toggle-sound">${this.settings.soundEnabled?"🔊":"🔇"}</button>
        </div>
      </header>

      <main class="solitaire-stage">
        <svg class="solitaire-svg" viewBox="${h} ${m} ${p} ${w}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
          ${nn(this.settings.showCornerIndices)}
          ${S}
        </svg>
        ${P}
      </main>
      ${W}
    `}renderMeldGroups(t,n){return t.length===0?"":`
      <div class="exposed-melds">
        ${t.map(a=>`
            <div class="meld-group ${n}">
              ${a.faceIds.map((s,i)=>Q({faceId:s,concealed:!!(a.concealed&&(i===0||i===3)),showCornerIndex:this.settings.showCornerIndices})).join("")}
            </div>
          `).join("")}
      </div>
    `}renderBotSeatPanel(t,n,a=!1){const s=xe[t.seatWind-1]??"Este",i=Math.min(t.hand.length,a?13:8),r=Array.from({length:i}).map(()=>Q({concealed:!0})).join("");return`
      <div class="seat-panel ${a?"seat-panel--north":""} ${n?"is-turn":""}">
        <div class="seat-header">
          <span class="seat-name">${t.name} <span class="badge">${s}</span></span>
          <span class="seat-score">${t.score} pts</span>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted);">
          ${t.hand.length} fichas ${n?"· Pensando…":""}
        </div>
        <div class="mini-backs">${r}</div>
        ${this.renderMeldGroups(t.melds,"meld-group--small")}
      </div>
    `}renderTraditionalScreen(){const t=this.traditionalState;if(!t)return this.renderLobby();const n=t.players[0],a=t.players[1],s=t.players[2],i=t.players[3],r=xe[t.roundWind-1]??"Este",o=xe[n.seatWind-1]??"Este",l=Math.max(0,t.wall.length-14);let d=[];const u=4-n.melds.length;if(n.hand.length===u*3+1)d=Re(n.hand.map(g=>g.def.faceId),n.melds);else if(n.hand.length===u*3+2&&t.selectedTileUid!==null){const g=n.hand.filter(A=>A.uid!==t.selectedTileUid).map(A=>A.def.faceId);d=Re(g,n.melds)}const c=d.length>0?`
        <div class="tenpai-bar">
          <span>✨ A 1 ficha de Mahjong (${n.hand.length===u*3+2?"si descartas selección":"esperando"}):</span>
          ${d.slice(0,7).map(g=>Q({faceId:g,showCornerIndex:this.settings.showCornerIndices})).join("")}
        </div>
      `:"";let h="";if(t.phase==="human_claim"&&t.pendingClaim){const g=t.pendingClaim,A=T[g.discardFaceId],V=t.players[g.fromSeat].name,k=g.chowOptions.map(([C,G],U)=>{const q=[C,G,g.discardFaceId].map(j=>T[j].value).sort((j,ve)=>j-ve).join("-");return`<button type="button" class="btn btn--primary btn--sm" data-action="trad-claim" data-claim="chow" data-chow-idx="${U}">CHOW (${q})</button>`}).join("");h=`
        <div class="claim-bar">
          <span style="font-size:0.86rem; font-weight:700;">
            ${V} descartó <strong>${A.nameEs}</strong>:
          </span>
          ${g.canWin?'<button type="button" class="btn btn--success btn--sm" data-action="trad-claim" data-claim="win">🀄 ¡MAHJONG!</button>':""}
          ${g.canPong?'<button type="button" class="btn btn--primary btn--sm" data-action="trad-claim" data-claim="pong">PONG (Trío)</button>':""}
          ${g.canKong?'<button type="button" class="btn btn--primary btn--sm" data-action="trad-claim" data-claim="kong">KONG (4)</button>':""}
          ${k}
          <button type="button" class="btn btn--sm" data-action="trad-claim" data-claim="pass">Pasar</button>
        </div>
      `}const m=Ye(t),p=ln(t),w=n.hand.find(g=>g.uid===t.selectedTileUid)??null,P=[0,1,2,3].map(g=>{const A=t.players[g],V=t.lastDiscard?.seat===g;return`
          <div class="river-box">
            <div class="river-box__label">
              <strong>${A.name}</strong>
              <span>${A.discards.length} descartes</span>
            </div>
            <div class="river-tiles">
              ${A.discards.map((k,C)=>Q({faceId:k,highlighted:V&&C===A.discards.length-1,showCornerIndex:this.settings.showCornerIndices})).join("")}
            </div>
          </div>
        `}).join(""),W=n.hand.map(g=>{const A=t.selectedTileUid===g.uid,V=n.justDrawnUid===g.uid;return`
          <button type="button" class="hand-tile-btn ${A?"is-selected":""} ${V?"is-drawn":""}" data-hand-uid="${g.uid}" title="${g.def.nameEs}">
            ${Q({faceId:g.def.faceId,selected:A,showCornerIndex:this.settings.showCornerIndices})}
          </button>
        `}).join(""),E=t.phase==="round_over"?this.renderRoundOverModal(t):"";return`
      <header class="topbar">
        <div class="topbar__left">
          <button type="button" class="btn btn--sm" data-action="go-lobby">← Menú</button>
          <span class="stat-pill">Ronda <strong>${t.roundNumber}</strong> · Viento <strong>${r}</strong></span>
          <span class="stat-pill">Muro: <strong>${l}</strong></span>
        </div>
        <div class="topbar__right">
          <button type="button" class="btn btn--sm" data-action="open-modal" data-modal="guide">📖 Guía</button>
          <button type="button" class="btn btn--sm" data-action="start-traditional">↻ Nueva Mesa</button>
          <button type="button" class="btn btn--sm" data-action="open-modal" data-modal="settings">⚙</button>
          <button type="button" class="btn btn--sm" data-action="toggle-sound">${this.settings.soundEnabled?"🔊":"🔇"}</button>
        </div>
      </header>

      <main class="trad-table">
        <!-- Norte (Dama Mei) -->
        <div class="trad-north-row">
          ${this.renderBotSeatPanel(s,t.currentTurn===2&&t.phase==="bot_thinking",!0)}
        </div>

        <!-- Oeste (Sabio Chen) + Centro + Este (Maestro Lin) -->
        <div class="trad-middle-row">
          ${this.renderBotSeatPanel(i,t.currentTurn===3&&t.phase==="bot_thinking")}

          <section class="trad-courtyard">
            <div class="courtyard-hud">
              <span class="courtyard-log">📜 ${t.actionLog[0]??"Mesa lista."}</span>
              <span class="badge">
                ${t.phase==="human_turn"?"🟢 Tu turno: Toca una ficha para elegir y tócala de nuevo para descartar":t.phase==="human_claim"?"⚡ ¡Oportunidad de reclamar descarte!":`Turno de ${t.players[t.currentTurn].name}`}
              </span>
            </div>
            <div class="discard-rivers">
              ${P}
            </div>
          </section>

          ${this.renderBotSeatPanel(a,t.currentTurn===1&&t.phase==="bot_thinking")}
        </div>

        <!-- Sur (Jugador Humano) -->
        <section class="trad-player-zone ${t.phase==="human_turn"||t.phase==="human_claim"?"is-turn":""}">
          ${h}

          <div class="player-toolbar">
            <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="seat-name">Tú <span class="badge">Viento ${o}</span></span>
              <span class="stat-pill">Puntos: <strong>${n.score}</strong></span>
              ${c}
            </div>

            <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
              ${m?`<button type="button" class="btn btn--success btn--sm" data-action="trad-self-win">🀄 ¡MAHJONG! (${m.totalFan} Fan)</button>`:""}
              ${p.map(g=>`<button type="button" class="btn btn--primary btn--sm" data-action="trad-turn-kong" data-face="${g}">KONG (${T[g].nameEs})</button>`).join("")}
              ${t.phase==="human_turn"&&w?`<button type="button" class="btn btn--primary btn--sm" data-action="trad-discard-selected">
                      Descartar ${w.def.nameEs}
                    </button>`:""}
            </div>
          </div>

          <div class="player-rack">
            ${this.renderMeldGroups(n.melds,"meld-group--player")}
            <div class="player-hand">
              ${W}
            </div>
          </div>
        </section>
      </main>
      ${E}
    `}renderRoundOverModal(t){const n=t.roundResult;if(!n)return"";if(n.winnerSeat===null||!n.evaluation)return`
        <div class="modal-backdrop">
          <div class="modal-card" style="text-align:center;">
            <h2 class="modal-card__title">🤝 Ronda en Empate</h2>
            <p style="margin:0; color:var(--text-muted);">Se alcanzó el muro muerto sin que ningún jugador completara Mahjong.</p>
            <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
              ${t.players.map(o=>`<span class="stat-pill">${o.name}: <strong>${o.score} pts</strong></span>`).join("")}
            </div>
            <div style="display:flex; justify-content:center; gap:0.7rem;">
              <button type="button" class="btn btn--primary" data-action="trad-next-round">▶ Siguiente Ronda</button>
              <button type="button" class="btn" data-action="go-lobby">Menú Principal</button>
            </div>
          </div>
        </div>
      `;const a=t.players[n.winnerSeat],s=n.selfDraw||n.loserSeat===null?"Robo Propio (todos pagan)":`Descarte de ${t.players[n.loserSeat].name}`,i=[...a.melds.flatMap(o=>o.faceIds),...a.hand.map(o=>o.def.faceId)].map(o=>Q({faceId:o,highlighted:o===n.winningFaceId,showCornerIndex:this.settings.showCornerIndices})).join(""),r=n.evaluation.items.map(o=>`
        <li>
          <span>${o.name}</span>
          <strong>+${o.fan} Fan</strong>
        </li>
      `).join("");return`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-card__header">
            <h2 class="modal-card__title">
              ${n.winnerSeat===0?"🏆 ¡Has hecho MAHJONG!":`🀄 ${a.name} hace Mahjong`}
            </h2>
            <span class="badge">${n.evaluation.totalFan} Fan · ${n.evaluation.points} pts</span>
          </div>

          <p style="margin:0; color:var(--text-muted); font-size:0.9rem;">
            Victoria mediante: <strong>${s}</strong>
          </p>

          <div class="winning-hand-preview">
            ${i}
          </div>

          <ul class="fan-list">
            ${r}
          </ul>

          <div style="display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap;">
            ${t.players.map(o=>`<span class="stat-pill">${o.name}: <strong>${o.score} pts</strong></span>`).join("")}
          </div>

          <div style="display:flex; justify-content:flex-end; gap:0.7rem; flex-wrap:wrap;">
            <button type="button" class="btn" data-action="go-lobby">Menú Principal</button>
            <button type="button" class="btn btn--primary" data-action="trad-next-round">▶ Siguiente Ronda</button>
          </div>
        </div>
      </div>
    `}renderActiveModal(){if(this.activeModal==="none")return"";if(this.activeModal==="install"){const n=Z.getDiagnostics(),a=n.hasInstallPrompt,s=n.isSecureContext;return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-card__header">
              <h2 class="modal-card__title">📲 Diagnóstico e Instalación PWA</h2>
              <button type="button" class="btn btn--sm" data-action="close-modal">✕ Cerrar</button>
            </div>

            <ul class="fan-list">
              <li>
                <span>Origen actual: <code>${n.url}</code></span>
                <strong>${s?"✅ HTTPS / Seguro":"❌ HTTP sin cifrar"}</strong>
              </li>
              <li>
                <span>Manifiesto PWA (<code>manifest.json</code>)</span>
                <strong>${n.manifestLoaded?"✅ Cargado":"⏳ Comprobando"}</strong>
              </li>
              <li>
                <span>Motor Offline (Service Worker)</span>
                <strong>${n.swActive?"✅ Activo":n.isSslCertError?"❌ Bloqueado por aviso SSL":n.swError?"❌ Bloqueado":"⏳ Activando"}</strong>
              </li>
            </ul>

            ${n.isSslCertError?`
                <div class="setting-row" style="border-color:var(--danger); flex-direction:column; align-items:flex-start;">
                  <div>
                    <strong>🔑 Causa detectada: Aviso rojo de certificado HTTPS local</strong>
                    <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.3rem;">
                      Si entraste pulsando <em>«Configuración avanzada → Continuar a sitio no seguro»</em>, Chrome desactiva automáticamente la opción de instalar como PWA.<br/>
                      <strong>Solución A (en red local):</strong> descarga e instala el certificado CA en tu tablet (<em>Ajustes → Seguridad → Cifrado y credenciales → Instalar certificado → Certificado de CA</em>) y luego cierra y reabre Chrome:
                    </div>
                  </div>
                  <a class="btn btn--primary btn--sm" href="/mahjong-ca.crt" download="mahjong-ca.crt">⬇ Descargar mahjong-ca.crt</a>
                </div>
              `:""}

            ${s?"":`
                <div class="setting-row" style="border-color:var(--danger);">
                  <div>
                    <strong>⚠ Causa detectada: Estás en HTTP sin cifrar (<code>${n.url}</code>)</strong>
                    <div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.25rem;">
                      En direcciones <code>http://192.168.x.x</code> Chrome oculta la opción de instalar como PWA. Debes entrar por un enlace <code>https://</code> con candado válido (usando <code>npm.cmd run preview:https</code> o subiendo la carpeta <code>dist/</code> a Netlify Drop / GitHub Pages).
                    </div>
                  </div>
                </div>
              `}

            ${a?`
                <div class="setting-row">
                  <div>
                    <strong>✅ Instalación nativa lista</strong>
                    <div style="font-size:0.85rem; color:var(--text-muted);">Pulsa el botón para instalar Mahjong en el cajón de apps de tu Android.</div>
                  </div>
                  <button type="button" class="btn btn--primary" data-action="install-pwa">📲 Instalar Ahora</button>
                </div>
              `:""}

            <div style="font-size:0.9rem; line-height:1.5; color:var(--text-main);">
              <p style="margin:0 0 0.45rem;"><strong>¿Dónde está la opción en el menú de Chrome Android actual?</strong></p>
              <ul class="fan-list">
                <li>
                  <span>En las versiones recientes de Chrome en Android, abre el menú <strong>⋮</strong> (arriba a la derecha) y pulsa <strong>«Añadir a pantalla de inicio»</strong>: cuando el candado HTTPS es válido, se abrirá una ventana con el botón <strong>«Instalar»</strong> (en lugar de simple acceso directo).</span>
                </li>
                <li>
                  <span><em>Nota:</em> si antes creaste un acceso directo de prueba en el escritorio de la tablet, elimínalo primero para que Android vuelva a mostrar «Instalar».</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      `}if(this.activeModal==="settings")return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-card__header">
              <h2 class="modal-card__title">🎨 Tema de Mesa y Ajustes</h2>
              <button type="button" class="btn btn--sm" data-action="close-modal">✕ Cerrar</button>
            </div>

            <div>
              <p style="margin:0 0 0.5rem; font-weight:700;">Tapete de la Mesa</p>
              <div class="theme-grid">
                ${bt.map(n=>`
                  <button type="button" class="layout-option ${this.settings.theme===n.id?"is-active":""}" data-action="set-theme" data-theme="${n.id}">
                    <span class="layout-option__name">${n.name}</span>
                    <span class="layout-option__meta">${n.description}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="setting-row">
              <div>
                <strong>Efectos de sonido (Web Audio Offline)</strong>
                <div style="font-size:0.82rem; color:var(--text-muted);">Sonido táctil de fichas de marfil y campanas orientales</div>
              </div>
              <button type="button" class="btn btn--sm ${this.settings.soundEnabled?"btn--primary":""}" data-action="toggle-sound">
                ${this.settings.soundEnabled?"Activado":"Silenciado"}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <strong>Resaltar fichas libres en Solitario</strong>
                <div style="font-size:0.82rem; color:var(--text-muted);">Atenúa suavemente las fichas bloqueadas por otras</div>
              </div>
              <button type="button" class="btn btn--sm ${this.settings.highlightFreeTiles?"btn--primary":""}" data-action="toggle-free-highlight">
                ${this.settings.highlightFreeTiles?"Activado":"Clásico"}
              </button>
            </div>

            <div class="setting-row">
              <div>
                <strong>Índices occidentales en las esquinas</strong>
                <div style="font-size:0.82rem; color:var(--text-muted);">Muestra números (1-9) e iniciales (E/S/O/N) para lectura rápida</div>
              </div>
              <button type="button" class="btn btn--sm ${this.settings.showCornerIndices?"btn--primary":""}" data-action="toggle-corners">
                ${this.settings.showCornerIndices?"Visibles":"Ocultos"}
              </button>
            </div>
          </div>
        </div>
      `;if(this.activeModal==="stats"){const n=ae();return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-card__header">
              <h2 class="modal-card__title">🏆 Estadísticas y Récords Locales</h2>
              <button type="button" class="btn btn--sm" data-action="close-modal">✕ Cerrar</button>
            </div>

            <h3 style="margin:0; font-size:1.05rem;">Mahjong Solitario (Mejores Tiempos)</h3>
            <ul class="fan-list">${ge.map(s=>{const i=n.solitaireByLayout[s.id];return`
          <li>
            <span><strong>${s.name}</strong> (${i?.gamesWon??0} victorias / ${i?.gamesPlayed??0} partidas)</span>
            <strong>${i?.bestTimeSec!=null?le(i.bestTimeSec):"—"}</strong>
          </li>
        `}).join("")}</ul>

            <h3 style="margin:0.4rem 0 0; font-size:1.05rem;">Mahjong Tradicional (4 Jugadores)</h3>
            <ul class="fan-list">
              <li><span>Rondas ganadas</span><strong>${n.traditional.roundsWonByPlayer} de ${n.traditional.roundsPlayed}</strong></li>
              <li><span>Puntuación máxima alcanzada</span><strong>${n.traditional.highestScore} pts</strong></li>
              <li><span>Puntos totales ganados</span><strong>+${n.traditional.totalPointsEarned} pts</strong></li>
            </ul>
          </div>
        </div>
      `}const t=n=>`<div class="guide-tiles-row">${n.map(a=>Q({faceId:a,showCornerIndex:!0})).join("")}</div>`;return`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div class="modal-card__header">
            <h2 class="modal-card__title">📖 Guía Rápida de Reglas y Fichas</h2>
            <button type="button" class="btn btn--sm" data-action="close-modal">✕ Cerrar</button>
          </div>

          <div>
            <h3 style="margin:0 0 0.3rem; font-size:1.05rem;">1. Mahjong Solitario (Shanghai)</h3>
            <p style="margin:0; font-size:0.9rem; color:var(--text-muted); line-height:1.45;">
              Elimina todas las fichas en parejas idénticas. Una ficha está <strong>libre</strong> si no tiene ninguna ficha encima y tiene al menos un lado (izquierdo o derecho) despejado. Cualquier <strong>Flor</strong> empareja con cualquier Flor, y cualquier <strong>Estación</strong> con cualquier Estación:
            </p>
            ${t(["flowers-1","flowers-2","seasons-1","seasons-4"])}
          </div>

          <div>
            <h3 style="margin:0 0 0.3rem; font-size:1.05rem;">2. Mahjong Tradicional (4 Jugadores)</h3>
            <p style="margin:0; font-size:0.9rem; color:var(--text-muted); line-height:1.45;">
              El objetivo es reunir <strong>14 fichas</strong> organizadas en <strong>4 combinaciones + 1 pareja</strong> (o <strong>7 parejas</strong>):
            </p>
            <p style="margin:0.45rem 0 0.15rem; font-size:0.86rem;"><strong>• CHOW (Escalera):</strong> 3 fichas consecutivas del mismo palo numérico (puedes reclamar el descarte del jugador de tu izquierda, Sabio Chen).</p>
            ${t(["dots-3","dots-4","dots-5","bamboo-6","bamboo-7","bamboo-8"])}
            <p style="margin:0.45rem 0 0.15rem; font-size:0.86rem;"><strong>• PONG (Trío) / KONG (Cuarteto):</strong> 3 o 4 fichas iguales (puedes reclamar el descarte de cualquier jugador).</p>
            ${t(["dragons-1","dragons-1","dragons-1","winds-1","winds-1","winds-1"])}
            <p style="margin:0.45rem 0 0.15rem; font-size:0.86rem;"><strong>• PAREJA (Ojos):</strong> 2 fichas idénticas cualesquiera para cerrar la mano de 14 fichas y cantar <strong>¡MAHJONG!</strong></p>
            ${t(["characters-9","characters-9"])}
          </div>
        </div>
      </div>
    `}}function yn(){Z.registerServiceWorker();const e=document.getElementById("app");e&&new mn(e)}yn();
