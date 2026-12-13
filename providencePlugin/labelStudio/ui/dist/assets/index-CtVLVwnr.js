const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./TabletScreen-BE5MdlYr.js","./TemplateThumb-GTU4JZQt.js","./TemplateThumb-DIJihNoG.css","./SheetPages-BtbPm8fc.js","./SheetPages-BqXE_8ht.css","./TabletScreen-CIcQTic1.css","./EditorScreen-2ibcj9J7.js","./DemoMenu-DrHrGlvy.js","./DemoMenu-f10zFzPF.css","./EditorScreen-CUjLA9GD.css","./PrintScreen-BsasCpPC.js","./PrintScreen-CP7GYYnL.css","./InstallScreen-CBS3Ouis.js","./InstallScreen-K-pL1trn.css","./ConfigScreen-B64lGefk.js","./ConfigScreen-CZnMd_I5.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ni(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const re={},Yt=[],lt=()=>{},Lo=()=>!1,Nr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Dr=e=>e.startsWith("onUpdate:"),de=Object.assign,Di=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Rl=Object.prototype.hasOwnProperty,Q=(e,t)=>Rl.call(e,t),B=Array.isArray,Ot=e=>vn(e)==="[object Map]",Tt=e=>vn(e)==="[object Set]",ws=e=>vn(e)==="[object Date]",H=e=>typeof e=="function",ae=e=>typeof e=="string",Ye=e=>typeof e=="symbol",Y=e=>e!==null&&typeof e=="object",ko=e=>(Y(e)||H(e))&&H(e.then)&&H(e.catch),Ro=Object.prototype.toString,vn=e=>Ro.call(e),Ol=e=>vn(e).slice(8,-1),Oo=e=>vn(e)==="[object Object]",zi=e=>ae(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,On=Ni(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Il=1e4,zr=e=>{let t=Object.create(null),n=0;return(r=>{const i=t[r];return i!==void 0?i:(++n>Il&&(t=Object.create(null),n=1),t[r]=e(r))})},Bl=/-\w/g,ke=zr(e=>e.replace(Bl,t=>t.slice(1).toUpperCase())),Nl=/\B([A-Z])/g,zt=zr(e=>e.replace(Nl,"-$1").toLowerCase()),Fr=zr(e=>e.charAt(0).toUpperCase()+e.slice(1)),ni=zr(e=>e?`on${Fr(e)}`:""),ot=(e,t)=>!Object.is(e,t),yr=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Io=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},Zn=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Dl=e=>{const t=ae(e)?Number(e):NaN;return isNaN(t)?e:t};let _s;const qr=()=>_s||(_s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Fi(e){if(B(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],i=ae(r)?jl(r):Fi(r);if(i)for(const s in i)t[s]=i[s]}return t}else if(ae(e)||Y(e))return e}const zl=/;(?![^(]*\))/g,Fl=/:([^]+)/,ql=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function jl(e){const t={};return e.replace(ql,n=>n.startsWith("/*")?"":n).split(zl).forEach(n=>{if(n){const r=n.split(Fl);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function jr(e){let t="";if(ae(e))t=e;else if(B(e))for(let n=0;n<e.length;n++){const r=jr(e[n]);r&&(t+=r+" ")}else if(Y(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Hl="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Ul=Ni(Hl);function Bo(e){return!!e||e===""}function Vl(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Xe(e[i],t[i],n);return r}function xs(e,t,n){if(e.size!==t.size)return!1;const r=Array.from(t),i=new Uint8Array(r.length);for(const s of e){let o=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Xe(s,r[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function $l(e,t,n){let r=Ot(e),i=Ot(t);if(r||i||(r=Tt(e),i=Tt(t),r||i))return r&&i?xs(e,t,n):!1;const s=Object.keys(e).length,o=Object.keys(t).length;if(s!==o)return!1;for(const a in e){const l=Q(e,a),u=Q(t,a);if(l&&!u||!l&&u||!Xe(e[a],t[a],n))return!1}return Cs(e)===Cs(t)}function Ss(e,t,n,r){n||(n=[new Map,new Map]);const[i,s]=n;if(i.has(e)||s.has(t))return i.get(e)===t&&s.get(t)===e;i.set(e,t),s.set(t,e);const o=r(e,t,n);return i.delete(e),s.delete(t),o}function Xe(e,t,n){if(e===t)return!0;let r=ws(e),i=ws(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=Ye(e),i=Ye(t),r||i?e===t:(r=B(e),i=B(t),r||i?r&&i?Ss(e,t,n,Vl):!1:(r=Y(e),i=Y(t),r||i?!r||!i?!1:Ss(e,t,n,$l):String(e)===String(t))))}function qi(e,t){return e.findIndex(n=>Xe(n,t))}function Cs(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?vn(e):String(e)}const No=e=>!!(e&&e.__v_isRef===!0),Ue=e=>ae(e)?e:e==null?"":B(e)||Y(e)&&(e.toString===Ro||!H(e.toString))?No(e)?Ue(e.value):JSON.stringify(e,Do,2):String(e),Do=(e,t)=>No(t)?Do(e,t.value):Ot(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,i],s)=>(n[ri(r,s)+" =>"]=i,n),{})}:Tt(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ri(n))}:Ye(t)?ri(t):Y(t)&&!B(t)&&!Oo(t)?String(t):t,ri=(e,t="")=>{var n;return Ye(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let me;class zo{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&me&&(me.active?(this.parent=me,this.index=(me.scopes||(me.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const i=this.scopes.slice();for(t=0,n=i.length;t<n;t++)i[t].resume()}const r=this.effects.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}}run(t){if(this._active){const n=me;try{return me=this,t()}finally{me=n}}}on(){++this._on===1&&(this.prevScope=me,me=this)}off(){if(this._on>0&&--this._on===0){if(me===this)me=this.prevScope;else{let t=me;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,r=i.length;n<r;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Fo(){return me}function qo(e,t=!1){me&&(me.active?me.cleanups.push(e):e())}let se;const ii=new WeakSet;class jo{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,me&&(me.active?me.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ii.has(this)&&(ii.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Uo(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ms(this),Vo(this);const t=se,n=Je;se=this,Je=!0;try{return this.fn()}finally{$o(this),se=t,Je=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Ui(t);this.deps=this.depsTail=void 0,Ms(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ii.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){vi(this)&&this.run()}get dirty(){return vi(this)}}let Ho=0,In,Bn;function Uo(e,t=!1){if(e.flags|=8,t){e.next=Bn,Bn=e;return}e.next=In,In=e}function ji(){Ho++}function Hi(){if(--Ho>0)return;if(Bn){let t=Bn;for(Bn=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;In;){let t=In;for(In=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function Vo(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function $o(e){let t,n=e.depsTail,r=n;for(;r;){const i=r.prevDep;r.version===-1?(r===n&&(n=i),Ui(r),Kl(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=i}e.deps=t,e.depsTail=n}function vi(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ko(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ko(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===jn)||(e.globalVersion=jn,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!vi(e))))return;e.flags|=2;const t=e.dep,n=se,r=Je;se=e,Je=!0;try{Vo(e);const i=e.fn(e._value);(t.version===0||ot(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{se=n,Je=r,$o(e),e.flags&=-3}}function Ui(e,t=!1){const{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)Ui(s,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Kl(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Je=!0;const Wo=[];function ut(){Wo.push(Je),Je=!1}function ft(){const e=Wo.pop();Je=e===void 0?!0:e}function Ms(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=se;se=void 0;try{t()}finally{se=n}}}let jn=0;class Wl{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Vi{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!se||!Je||se===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==se)n=this.activeLink=new Wl(se,this),se.deps?(n.prevDep=se.depsTail,se.depsTail.nextDep=n,se.depsTail=n):se.deps=se.depsTail=n,Go(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=se.depsTail,n.nextDep=void 0,se.depsTail.nextDep=n,se.depsTail=n,se.deps===n&&(se.deps=r)}return n}trigger(t){this.version++,jn++,this.notify(t)}notify(t){ji();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Hi()}}}function Go(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)Go(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const yi=new WeakMap,Xt=Symbol(""),wi=Symbol(""),dn=Symbol("");function ye(e,t,n){if(Je&&se){let r=yi.get(e);r||yi.set(e,r=new Map);let i=r.get(n);i||(r.set(n,i=new Vi),i.map=r,i.key=n),i.track()}}function yt(e,t,n,r,i,s){const o=yi.get(e);if(!o){jn++;return}const a=l=>{l&&l.trigger()};if(ji(),t==="clear")o.forEach(a);else{const l=B(e),u=l&&zi(n);if(l&&n==="length"){const c=Number(r);o.forEach((h,m)=>{(m==="length"||m===dn||!Ye(m)&&m>=c)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),u&&a(o.get(dn)),t){case"add":l?u&&a(o.get("length")):(a(o.get(Xt)),Ot(e)&&a(o.get(wi)));break;case"delete":l||(a(o.get(Xt)),Ot(e)&&a(o.get(wi)));break;case"set":Ot(e)&&a(o.get(Xt));break}}Hi()}function sn(e){const t=G(e);return t===e||(ye(t,"iterate",dn),ze(e))?t:Ze(e)?xt(e)?t.map(n=>Bt(qe(n))):t.map(Bt):t.map(qe)}function Hr(e){return ye(e=G(e),"iterate",dn),e}const Gl=e=>Bt(qe(e));function gt(e){return Ze(e)?xt(e)?Gl:Bt:qe}const Ql={__proto__:null,[Symbol.iterator](){return si(this,Symbol.iterator,gt(this))},concat(...e){return sn(this).concat(...e.map(t=>B(t)?sn(t):t))},entries(){const e=gt(this);return si(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return ht(this,"every",e,t,void 0,arguments)},filter(e,t){return ht(this,"filter",e,t,n=>n.map(gt(this)),arguments)},find(e,t){return ht(this,"find",e,t,n=>gt(this)(n),arguments)},findIndex(e,t){return ht(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return ht(this,"findLast",e,t,n=>gt(this)(n),arguments)},findLastIndex(e,t){return ht(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return ht(this,"forEach",e,t,void 0,arguments)},includes(...e){return oi(this,"includes",e)},indexOf(...e){return oi(this,"indexOf",e)},join(e){return sn(this).join(e)},lastIndexOf(...e){return oi(this,"lastIndexOf",e)},map(e,t){return ht(this,"map",e,t,void 0,arguments)},pop(){return xn(this,"pop")},push(...e){return xn(this,"push",e)},reduce(e,...t){return Es(this,"reduce",e,t)},reduceRight(e,...t){return Es(this,"reduceRight",e,t)},shift(){return xn(this,"shift")},some(e,t){return ht(this,"some",e,t,void 0,arguments)},splice(...e){return xn(this,"splice",e)},toReversed(){return sn(this).toReversed()},toSorted(e){return sn(this).toSorted(e)},toSpliced(...e){return sn(this).toSpliced(...e)},unshift(...e){return xn(this,"unshift",e)},values(){return si(this,"values",gt(this))}};function si(e,t,n){const r=Hr(e),i=r[t],s=i.call(r);if(r!==e&&!ze(e)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>Ts(s.next(),n),i!==Qo[t]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>Ts(s._next(),n)}return s}function Ts(e,t){return e.done||(e.value=t(e.value)),e}const Qo=Array.prototype;function ht(e,t,n,r,i,s){const o=Hr(e),a=o!==e&&!ze(e),l=o[t];if(l!==Qo[t]){const h=l.apply(e,s);return a?qe(h):h}let u=n;if(o!==e)if(a){const h=gt(e);u=function(m,S){return n.call(this,h(m),S,e)}}else n.length>2&&(u=function(h,m){return n.call(this,h,m,e)});const c=l.call(o,u,r);return a&&i?i(c):c}function Es(e,t,n,r){const i=Hr(e),s=i!==e&&!ze(e);let o=n,a=!1;if(i!==e)if(s){const u=gt(e);a=r.length===0,o=function(c,h,m){return a&&(a=!1,c=u(c)),n.call(this,c,u(h),m,e)}}else n.length>3&&(o=function(u,c,h){return n.call(this,u,c,h,e)});const l=i[t](o,...r);return a?gt(e)(l):l}function oi(e,t,n){const r=G(e);ye(r,"iterate",dn);const i=r[t](...n);return(i===-1||i===!1)&&Wi(n[0])?(n[0]=G(n[0]),r[t](...n)):i}function xn(e,t,n=[]){ut(),ji();const r=G(e)[t].apply(e,n);return Hi(),ft(),r}const Jl=Ni("__proto__,__v_isRef,__isVue"),Jo=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ye));function Yl(e){Ye(e)||(e=String(e));const t=G(this);return ye(t,"has",e),t.hasOwnProperty(e)}class Yo{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const i=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return s;if(n==="__v_raw")return r===(i?s?ac:ta:s?ea:Zo).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const o=B(t);if(!i){let l;if(o&&(l=Ql[n]))return l;if(n==="hasOwnProperty")return Yl}const a=Reflect.get(t,n,Ce(t)?t:r);if((Ye(n)?Jo.has(n):Jl(n))||(i||ye(t,"get",n),s))return a;if(Ce(a)){const l=o&&zi(n)?a:a.value;return i&&Y(l)?xi(l):l}return Y(a)?i?xi(a):be(a):a}}class Xo extends Yo{constructor(t=!1){super(!1,t)}set(t,n,r,i){let s=t[n];const o=B(t)&&zi(n);if(!this._isShallow){const u=Ze(s);if(!ze(r)&&!Ze(r)&&(s=G(s),r=G(r)),!o&&Ce(s)&&!Ce(r))return u||(s.value=r),!0}const a=o?Number(n)<t.length:Q(t,n),l=Reflect.set(t,n,r,Ce(t)?t:i);return t===G(i)&&l&&(a?ot(r,s)&&yt(t,"set",n,r):yt(t,"add",n,r)),l}deleteProperty(t,n){const r=Q(t,n);t[n];const i=Reflect.deleteProperty(t,n);return i&&r&&yt(t,"delete",n,void 0),i}has(t,n){const r=Reflect.has(t,n);return(!Ye(n)||!Jo.has(n))&&ye(t,"has",n),r}ownKeys(t){return ye(t,"iterate",B(t)?"length":Xt),Reflect.ownKeys(t)}}class Xl extends Yo{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Zl=new Xo,ec=new Xl,tc=new Xo(!0);const _i=e=>e,lr=e=>Reflect.getPrototypeOf(e);function nc(e,t,n){return function(...r){const i=this.__v_raw,s=G(i),o=Ot(s),a=e==="entries"||e===Symbol.iterator&&o,l=e==="keys"&&o,u=i[e](...r),c=n?_i:t?Bt:qe;return!t&&ye(s,"iterate",l?wi:Xt),de(Object.create(u),{next(){const{value:h,done:m}=u.next();return m?{value:h,done:m}:{value:a?[c(h[0]),c(h[1])]:c(h),done:m}}})}}function cr(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function rc(e,t){const n={get(i){const s=this.__v_raw,o=G(s),a=G(i);e||(ot(i,a)&&ye(o,"get",i),ye(o,"get",a));const{has:l}=lr(o),u=t?_i:e?Bt:qe;if(l.call(o,i))return u(s.get(i));if(l.call(o,a))return u(s.get(a));s!==o&&s.get(i)},get size(){const i=this.__v_raw;return!e&&ye(G(i),"iterate",Xt),i.size},has(i){const s=this.__v_raw,o=G(s),a=G(i);return e||(ot(i,a)&&ye(o,"has",i),ye(o,"has",a)),i===a?s.has(i):s.has(i)||s.has(a)},forEach(i,s){const o=this,a=o.__v_raw,l=G(a),u=t?_i:e?Bt:qe;return!e&&ye(l,"iterate",Xt),a.forEach((c,h)=>i.call(s,u(c),u(h),o))}};return de(n,e?{add:cr("add"),set:cr("set"),delete:cr("delete"),clear:cr("clear")}:{add(i){const s=G(this),o=lr(s),a=G(i),l=!t&&!ze(i)&&!Ze(i)?a:i;return o.has.call(s,l)||ot(i,l)&&o.has.call(s,i)||ot(a,l)&&o.has.call(s,a)||(s.add(l),yt(s,"add",l,l)),this},set(i,s){!t&&!ze(s)&&!Ze(s)&&(s=G(s));const o=G(this),{has:a,get:l}=lr(o);let u=a.call(o,i);u||(i=G(i),u=a.call(o,i));const c=l.call(o,i);return o.set(i,s),u?ot(s,c)&&yt(o,"set",i,s):yt(o,"add",i,s),this},delete(i){const s=G(this),{has:o,get:a}=lr(s);let l=o.call(s,i);l||(i=G(i),l=o.call(s,i)),a&&a.call(s,i);const u=s.delete(i);return l&&yt(s,"delete",i,void 0),u},clear(){const i=G(this),s=i.size!==0,o=i.clear();return s&&yt(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=nc(i,e,t)}),n}function $i(e,t){const n=rc(e,t);return(r,i,s)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_isShallow"?t:i==="__v_raw"?r:Reflect.get(Q(n,i)&&i in r?n:r,i,s)}const ic={get:$i(!1,!1)},sc={get:$i(!1,!0)},oc={get:$i(!0,!1)};const Zo=new WeakMap,ea=new WeakMap,ta=new WeakMap,ac=new WeakMap;function lc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function be(e){return Ze(e)?e:Ki(e,!1,Zl,ic,Zo)}function cc(e){return Ki(e,!1,tc,sc,ea)}function xi(e){return Ki(e,!0,ec,oc,ta)}function Ki(e,t,n,r,i){if(!Y(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const s=i.get(e);if(s)return s;const o=lc(Ol(e));if(o===0)return e;const a=new Proxy(e,o===2?r:n);return i.set(e,a),a}function xt(e){return Ze(e)?xt(e.__v_raw):!!(e&&e.__v_isReactive)}function Ze(e){return!!(e&&e.__v_isReadonly)}function ze(e){return!!(e&&e.__v_isShallow)}function Wi(e){return e?!!e.__v_raw:!1}function G(e){const t=e&&e.__v_raw;return t?G(t):e}function uc(e){return!Q(e,"__v_skip")&&Object.isExtensible(e)&&Io(e,"__v_skip",!0),e}const qe=e=>Y(e)?be(e):e,Bt=e=>Y(e)?xi(e):e;function Ce(e){return e?e.__v_isRef===!0:!1}function Zt(e){return ra(e,!1)}function na(e){return ra(e,!0)}function ra(e,t){return Ce(e)?e:new fc(e,t)}class fc{constructor(t,n){this.dep=new Vi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:G(t),this._value=n?t:qe(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||ze(t)||Ze(t);t=r?t:G(t),ot(t,n)&&(this._rawValue=t,this._value=r?t:qe(t),this.dep.trigger())}}function ce(e){return Ce(e)?e.value:e}const dc={get:(e,t,n)=>t==="__v_raw"?e:ce(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const i=e[t];return Ce(i)&&!Ce(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function ia(e){return xt(e)?e:new Proxy(e,dc)}class hc{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Vi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=jn-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&se!==this)return Uo(this,!0),!0}get value(){const t=this.dep.track();return Ko(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function pc(e,t,n=!1){let r,i;return H(e)?r=e:(r=e.get,i=e.set),new hc(r,i,n)}const ur={},Mr=new WeakMap;let Wt;function mc(e,t=!1,n=Wt){if(n){let r=Mr.get(n);r||Mr.set(n,r=[]),r.push(e)}}function gc(e,t,n=re){const{immediate:r,deep:i,once:s,scheduler:o,augmentJob:a,call:l,onStop:u}=n,c=j=>i?j:ze(j)||i===!1||i===0?rt(j,1):rt(j);let h,m,S,g,v=!1,P=!1;if(Ce(e)?(m=()=>e.value,v=ze(e)):xt(e)?(m=()=>c(e),v=!0):B(e)?(P=!0,v=e.some(j=>xt(j)||ze(j)),m=()=>e.map(j=>{if(Ce(j))return j.value;if(xt(j))return c(j);if(H(j))return l?l(j,2):j()})):H(e)?t?m=l?()=>l(e,2):e:m=()=>{if(S){ut();try{S()}finally{ft()}}const j=Wt;Wt=h;try{return l?l(e,3,[g]):e(g)}finally{Wt=j}}:m=lt,t&&i){const j=m,I=i===!0?1/0:i;m=()=>rt(j(),P?I+1:I)}const D=Fo(),R=()=>{h.stop(),D&&D.active&&Di(D.effects,h)};let K=!1;if(s&&t){const j=t;t=(...I)=>{K=!0;try{return j(...I)}finally{R()}}}let U=P?new Array(e.length).fill(ur):ur;const V=j=>{if(!(K||!(h.flags&1)||!h.dirty&&!j))if(t){const I=h.run();if(j||i||v||(P?I.some((L,z)=>ot(L,U[z])):ot(I,U))){const L=Wt;ut();try{S&&S(),Wt=h;const z=[I,U===ur?void 0:P&&U[0]===ur?[]:U,g];U=I,l?l(t,3,z):t(...z)}finally{Wt=L,ft()}}}else h.run()};return a&&a(V),h=new jo(m),h.scheduler=o?()=>o(V,!1):V,g=j=>mc(j,!1,h),S=h.onStop=()=>{const j=Mr.get(h);if(j){if(l)l(j,4);else for(const I of j)I();Mr.delete(h)}},u&&(h.onStop=()=>{S(),u()}),t?r?V(!0):U=h.run():o?o(V.bind(null,!0),!0):h.run(),R.pause=h.pause.bind(h),R.resume=h.resume.bind(h),R.stop=R,R}function rt(e,t=1/0,n){if(t<=0||!Y(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Ce(e))rt(e.value,t,n);else if(B(e))if(xt(e)&&!Ze(e)&&!ze(e)){const r=G(e);ye(r,"iterate",dn);for(let i=0;i<r.length;i++){const s=r[i];rt(Ce(s)?s:qe(s),t,n)}}else for(let r=0;r<e.length;r++)rt(e[r],t,n);else if(Tt(e)||Ot(e))e.forEach(r=>{rt(r,t,n)});else if(Oo(e)){for(const i in e)rt(e[i],t,n);const r=G(e);for(const i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&rt(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function er(e,t,n,r){try{return r?e(...r):e()}catch(i){tr(i,t,n)}}function $e(e,t,n,r){if(H(e)){const i=er(e,t,n,r);return i&&ko(i)&&i.catch(s=>{tr(s,t,n,void 0,!0)}),i}if(B(e)){const i=[];for(let s=0;s<e.length;s++)i.push($e(e[s],t,n,r));return i}}function tr(e,t,n,r=!0,i=!1){const s=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||re;if(t){let l=t.parent;const u=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!i||l.scope.active)){for(let m=0;m<h.length;m++)if(h[m](e,u,c)===!1)return}l=l.parent}if(o){ut(),er(o,null,10,[e,u,c]),ft();return}}bc(e,n,s,r,a)}function bc(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}const Le=[];let Ge=-1;const it=[];let kt=null,an=0;const sa=Promise.resolve();let Tr=null;function Gi(e){const t=Tr||sa;return e?t.then(this?e.bind(this):e):t}function vc(e){let t=Ge+1,n=Le.length;for(;t<n;){const r=t+n>>>1,i=Le[r],s=Hn(i);s<e||s===e&&i.flags&2?t=r+1:n=r}return t}function Ur(e){if(!(e.flags&1)){const t=Hn(e),n=Le[Le.length-1];!n||!(e.flags&2)&&t>=Hn(n)?Le.push(e):Le.splice(vc(t),0,e),e.flags|=1,oa()}}function oa(){Tr||(Tr=sa.then(ca))}function yc(e){if(!B(e))kt&&e.id===-1?kt.splice(an+1,0,e):e.flags&1||(it.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)it.push(e[t]);oa()}function aa(e,t,n,r=Ge+1){for(;r<Le.length;r++){const i=Le[r];if(i&&i.flags&2){if(e&&i.id!==e.uid||t!==void 0&&!(i.id>=t))continue;Le.splice(r,1),r=e?r-1:Ge,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function la(e,t,n=0){if(it.length){let r=it,i=0;if(t){r=[];for(let o=0;o<it.length;o++){const a=it[o];(a.i!==void 0?!a.i||a.i.uid<n:t.has(a))?it[i++]=a:r.push(a)}}const s=[...new Set(r)].sort((o,a)=>Hn(o)-Hn(a));if(it.length=i,kt){for(let o=0;o<s.length;o++)kt.push(s[o]);return}for(kt=s,an=0;an<kt.length;an++){const o=kt[an];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}kt=null,an=0}}let ai=!1;function wc(e,t){if(ai){e();return}const n=t===void 0?void 0:new Set(it);e(),ai=!0;try{aa(void 0,t),la(void 0,n,t)}finally{ai=!1}}const Hn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function ca(e){try{for(Ge=0;Ge<Le.length;Ge++){const t=Le[Ge];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),er(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Ge<Le.length;Ge++){const t=Le[Ge];t&&(t.flags&=-2)}Ge=-1,Le.length=0,la(),Tr=null,(Le.length||it.length)&&ca()}}let xe=null,ua=null;function Er(e){const t=xe;return xe=e,ua=e&&e.type.__scopeId||null,t}function fa(e,t=xe,n){if(!t||e._n)return e;const r=(...i)=>{r._d&&kr(-1);const s=Er(t),o=St.length;let a;try{a=e(...i)}finally{for(let l=St.length;l>o;l--)ts();Er(s),r._d&&kr(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function nh(e,t){if(xe===null)return e;const n=Wr(xe),r=e.dirs||(e.dirs=[]);for(let i=0;i<t.length;i++){let[s,o,a,l=re]=t[i];s&&(H(s)&&(s={mounted:s,updated:s}),s.deep&&rt(o),r.push({dir:s,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return e}function Ht(e,t,n,r){let i=e;if(r==="beforeMount")e._mount=e;else if(r==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(r==="mounted"){const a=e._latest;e._mount=e._latest=void 0,a&&(i=a,a._mount=void 0)}const s=i.dirs,o=t&&t.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:r==="mounted"&&l.oldValue!==void 0&&(l=de({},l,{oldValue:void 0}));let u=l.dir[r];u&&(ut(),$e(u,n,8,[e.el,l,i,t]),ft())}}function _c(e,t){if(_e){let n=_e.provides;const r=_e.parent&&_e.parent.provides;r===n&&(n=_e.provides=Object.create(r)),n[e]=t}}function wr(e,t,n=!1){const r=ja();if(r||un){let i=un?un._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&H(t)?t.call(r&&r.proxy):t}}const xc=Symbol.for("v-scx"),Sc=()=>wr(xc);function rh(e,t){return Qi(e,null,t)}function ct(e,t,n){return Qi(e,t,n)}function Qi(e,t,n=re){const{immediate:r,deep:i,flush:s,once:o}=n,a=de({},n),l=t&&r||!t&&s!=="post";let u;if(pn){if(s==="sync"){const g=Sc();u=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=lt,g.resume=lt,g.pause=lt,g}}let c=_e,h;if(c&&Fo()!==c.scope)if(c.scope.active){const g=c.scope.run(()=>new zo);g.run(()=>qo(()=>Promise.resolve().then(()=>{c=null,h&&(h.i=null)}))),a.onStop=()=>g.stop()}else c=null;a.call=(g,v,P)=>$e(g,c,v,P);let m=!1;s==="post"?a.scheduler=g=>{g.i=c,Te(g,c&&c.suspense)}:s!=="sync"&&(m=!0,a.scheduler=(g,v)=>{v?g():Ur(g)}),a.augmentJob=g=>{h=g,t&&(g.flags|=4),m&&(g.flags|=2,c&&(g.id=c.uid,g.i=c))};const S=gc(e,t,a);return pn&&(u?u.push(S):l&&S()),S}function Cc(e,t,n){const r=this.proxy,i=ae(e)?e.includes(".")?da(r,e):()=>r[e]:e.bind(r,r);let s;H(t)?s=t:(s=t.handler,n=t);const o=rr(this),a=Qi(i,s.bind(r),n);return o(),a}function da(e,t){const n=t.split(".");return()=>{let r=e;for(let i=0;i<n.length&&r;i++)r=r[n[i]];return r}}const Lt=new WeakMap,ha=Symbol("_vte"),Vr=e=>e.__isTeleport,Gt=e=>e&&(e.disabled||e.disabled===""),Mc=e=>e&&(e.defer||e.defer===""),As=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ps=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Si=(e,t)=>{const n=e&&e.to;return ae(n)?t?t(n):null:n},Tc={name:"Teleport",__isTeleport:!0,process(e,t,n,r,i,s,o,a,l,u){const{mc:c,pc:h,pbc:m,o:{insert:S,querySelector:g,createText:v,createComment:P,parentNode:D}}=u,R=Gt(t.props);let{dynamicChildren:K}=t;const U=(I,L,z)=>{I.shapeFlag&16&&c(I.children,L,z,i,s,o,a,l)},V=(I=t)=>{const L=Gt(I.props),z=I.target=Si(I.props,g),J=Ci(z,I,v,S);z&&(o!=="svg"&&As(z)?o="svg":o!=="mathml"&&Ps(z)&&(o="mathml"),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(z),L||(U(I,z,J),An(I,!1)))},j=I=>{const L=()=>{if(Lt.get(I)===L){if(Lt.delete(I),Gt(I.props)){const z=D(I.el)||n;U(I,z,I.anchor),An(I,!0)}V(I)}};Lt.set(I,L),Te(L,s)};if(e==null){const I=t.el=v(""),L=t.anchor=v("");if(S(I,n,r),S(L,n,r),Mc(t.props)||s&&s.pendingBranch){j(t);return}R&&(U(t,n,L),An(t,!0)),V()}else{t.el=e.el;const I=t.anchor=e.anchor,L=Lt.get(e);if(L){L.flags|=8,Lt.delete(e),j(t);return}t.targetStart=e.targetStart;const z=t.target=e.target,J=t.targetAnchor=e.targetAnchor,Z=Gt(e.props),A=Z?n:z,ee=Z?I:J;if(o==="svg"||As(z)?o="svg":(o==="mathml"||Ps(z))&&(o="mathml"),K?(m(e.dynamicChildren,K,A,i,s,o,a),es(e,t,!0)):l||h(e,t,A,ee,i,s,o,a,!1),R)Z?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):fr(t,n,I,u,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const he=Si(t.props,g);he&&(t.target=he,fr(t,he,null,u,0))}else Z&&fr(t,z,J,u,1);An(t,R)}},remove(e,t,n,{um:r,o:{remove:i}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:u,targetAnchor:c,target:h,props:m}=e,S=Gt(m),g=s||!S,v=Lt.get(e);if(v&&(v.flags|=8,Lt.delete(e)),h&&(i(u),i(c)),s&&i(l),!v&&(S||h)&&o&16)for(let P=0;P<a.length;P++){const D=a[P];r(D,t,n,g,!!D.dynamicChildren)}},move:fr,hydrate:Ec};function fr(e,t,n,{o:{insert:r},m:i},s=2){s===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:u,props:c}=e,h=s===2;if(h&&r(o,t,n),!Lt.has(e)&&(!h||Gt(c))&&l&16)for(let m=0;m<u.length;m++)i(u[m],t,n,2);h&&r(a,t,n)}function Ec(e,t,n,r,i,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:u,createText:c}},h){function m(P,D){let R=D;for(;R;){if(R&&R.nodeType===8){if(R.data==="teleport start anchor")t.targetStart=R;else if(R.data==="teleport anchor"){t.targetAnchor=R,P._lpa=t.targetAnchor&&o(t.targetAnchor);break}}R=o(R)}}function S(P,D){D.anchor=h(o(P),D,a(P),n,r,i,s)}const g=t.target=Si(t.props,l),v=Gt(t.props);if(g){const P=g._lpa||g.firstChild;if(t.shapeFlag&16)if(v)m(g,P),S(e,t),t.targetAnchor||Ci(g,t,c,u,a(e)===g?e:null);else{t.anchor=o(e),m(g,P);const D=!!t.targetAnchor;D||Ci(g,t,c,u),h(D?P&&o(P):null,t,g,n,r,i,s,t.targetAnchor)}An(t,v)}else v&&t.shapeFlag&16&&(S(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}const ih=Tc;function An(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Ci(e,t,n,r,i=null){const s=t.targetStart=n(""),o=t.targetAnchor=n("");return s[ha]=o,e&&(r(s,e,i),r(o,e,i)),o}const Ie=Symbol("_leaveCb"),Sn=Symbol("_enterCb");function Ac(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Yi(()=>{e.isMounted=!0}),ya(()=>{e.isUnmounting=!0}),e}const He=[Function,Array],pa={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:He,onEnter:He,onAfterEnter:He,onEnterCancelled:He,onBeforeLeave:He,onLeave:He,onAfterLeave:He,onLeaveCancelled:He,onBeforeAppear:He,onAppear:He,onAfterAppear:He,onAppearCancelled:He},Pc={name:"BaseTransition",props:pa,setup(e,{slots:t}){const n=ja(),r=Ac();return()=>{const i=t.default&&ba(t.default(),!0),s=i&&i.length?ma(i):n.subTree?Ln():void 0;if(!s)return;const o=G(e),{mode:a}=o;if(r.isLeaving)return li(s);const l=Ar(s);if(!l)return li(s);const u=Mi(l,o,r,n);l.type!==Se&&en(l,u);let c=n.subTree&&Ar(n.subTree);if(c&&c.type!==Se&&!Qt(c,l)&&Un(n.subTree)){let h=Mi(c,o,r,n);if(en(c,h),a==="out-in"&&l.type!==Se)return r.isLeaving=!0,h.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const m=()=>{n.job.flags&8||n.update()};m.i=n,Ur(m)}else n.update();delete h.afterLeave,c=void 0},li(s);a==="in-out"&&l.type!==Se?h.delayLeave=(m,S,g)=>{const v=ga(r,c);v[String(c.key)]=c,m[Ie]=()=>{S(),m[Ie]=void 0,delete u.delayedLeave,delete h.delayLeave,c=void 0},u.delayedLeave=()=>{g(),delete u.delayedLeave,delete h.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return s}}};function ma(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Se){t=n;break}}return t}const Lc=Pc;function ga(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function Mi(e,t,n,r){const{appear:i,mode:s,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:h,onLeave:m,onAfterLeave:S,onLeaveCancelled:g,onBeforeAppear:v,onAppear:P,onAfterAppear:D,onAppearCancelled:R}=t,K=String(e.key),U=ga(n,e),V=(L,z)=>{L&&$e(L,r,9,z)},j=(L,z)=>{const J=z[1];V(L,z),B(L)?L.every(Z=>Z.length<=1)&&J():L.length<=1&&J()},I={mode:s,persisted:o,beforeEnter(L){let z=a;if(!n.isMounted)if(i)z=v||a;else return;L[Ie]&&L[Ie](!0);const J=U[K];if(J&&Qt(e,J)){let Z=J.el[Ie];if(!Z){const A=Un(J);Z=A&&A.el[Ie]}Z&&Z()}V(z,[L])},enter(L){if(L[Ie]){I.delayedLeave&&I.delayedLeave();return}let z=l,J=u,Z=c;if(!n.isMounted)if(i)z=P||l,J=D||u,Z=R||c;else return;let A=!1;L[Sn]=he=>{A||(A=!0,he?V(Z,[L]):V(J,[L]),I.delayedLeave&&I.delayedLeave(),L[Sn]=void 0)};const ee=L[Sn].bind(null,!1);z?j(z,[L,ee]):ee()},leave(L,z){const J=String(e.key);if(L[Sn]&&L[Sn](!0),n.isUnmounting)return z();V(h,[L]);let Z=!1;L[Ie]=ee=>{Z||(Z=!0,z(),ee?V(g,[L]):V(S,[L]),L[Ie]=void 0,U[J]===e&&delete U[J])};const A=L[Ie].bind(null,!1);U[J]=e,m?j(m,[L,A]):A()},clone(L){const z=Mi(L,t,n,r);return z.afterLeave=()=>{I.afterLeave&&I.afterLeave()},z.delayLeave=(J,Z,A)=>{I.delayLeave?I.delayLeave(J,Z,A):A()},z.delayedLeave=()=>{I.delayedLeave&&I.delayedLeave()},z}};return I}function li(e){if(nr(e))return e=Nt(e),e.children=null,e}function Ar(e){if(!nr(e))return Vr(e.type)&&e.children?ma(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&H(n.default))return n.default()}}function en(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;en(Vr(n.type)&&Ar(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const r=n.isHydrating?n.pendingBranch:n.activeBranch;r&&en(r,t.clone(r))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===we&&B(e.children)){const n=Ta(e.children,!1);n&&en(n,t)}}function ba(e,t=!1,n){let r=[],i=0;for(let s=0;s<e.length;s++){let o=e[s];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:s);o.type===we?(o.patchFlag&128&&i++,r=r.concat(ba(o.children,t,a))):(t||o.type!==Se)&&r.push(a!=null?Nt(o,{key:a}):o)}if(i>1)for(let s=0;s<r.length;s++)r[s].patchFlag=-2;return r}function Un(e){if(e.component)return Un(e.component.subTree);if(e.type===we){const t=B(e.children)&&Ta(e.children,!1);return t?Un(t):void 0}if(e.type!==Se)return e}function kc(e,t){return H(e)?de({name:e.name},t,{setup:e}):e}function Ji(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ls(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Pr=new WeakMap;function Nn(e,t,n,r,i=!1){if(B(e)){e.forEach((v,P)=>Nn(v,t&&(B(t)?t[P]:t),n,r,i));return}if(cn(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Nn(e,t,n,r.component.subTree);return}const s=r.shapeFlag&4?Wr(r.component):r.el,o=i?null:s,{i:a,r:l}=e,u=t&&t.r,c=a.refs===re?a.refs={}:a.refs,h=a.setupState,m=G(h),S=h===re?Lo:v=>Ls(c,v)?!1:Q(m,v),g=(v,P)=>!(P&&Ls(c,P));if(u!=null&&u!==l){if(ks(t),ae(u))c[u]=null,S(u)&&(h[u]=null);else if(Ce(u)){const v=t;g(u,v.k)&&(u.value=null),v.k&&(c[v.k]=null)}}if(H(l))er(l,a,12,[o,c]);else{const v=ae(l),P=Ce(l);if(v||P){const D=()=>{if(e.f){const R=v?S(l)?h[l]:c[l]:g()||!e.k?l.value:c[e.k];if(i)B(R)&&Di(R,s);else if(B(R))R.includes(s)||R.push(s);else if(v)c[l]=[s],S(l)&&(h[l]=c[l]);else{const K=[s];g(l,e.k)&&(l.value=K),e.k&&(c[e.k]=K)}}else v?(c[l]=o,S(l)&&(h[l]=o)):P&&(g(l,e.k)&&(l.value=o),e.k&&(c[e.k]=o))};if(o){const R=()=>{D(),Pr.delete(e)};R.id=-1,Pr.set(e,R),Te(R,n)}else ks(e),D()}}}function ks(e){const t=Pr.get(e);t&&(t.flags|=8,Pr.delete(e))}const Rs=e=>e.nodeType===8;qr().requestIdleCallback;qr().cancelIdleCallback;function Rc(e,t){if(Rs(e)&&e.data==="["){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(Rs(r))if(r.data==="]"){if(--n===0)break}else r.data==="["&&n++;r=r.nextSibling}}else t(e)}const cn=e=>!!e.type.__asyncLoader;function Oc(e){H(e)&&(e={loader:e});const{loader:t,loadingComponent:n,errorComponent:r,delay:i=200,hydrate:s,timeout:o,suspensible:a=!0,onError:l}=e;let u=null,c,h=0;const m=()=>(h++,u=null,S()),S=()=>{let g;return u||(g=u=t().catch(v=>{if(v=v instanceof Error?v:new Error(String(v)),l)return new Promise((P,D)=>{l(v,()=>P(m()),()=>D(v),h+1)});throw v}).then(v=>g!==u&&u?u:(v&&(v.__esModule||v[Symbol.toStringTag]==="Module")&&(v=v.default),c=v,v)))};return kc({name:"AsyncComponentWrapper",__asyncLoader:S,__asyncHydrate(g,v,P){const D=g.isConnected;let R=!1;(v.bu||(v.bu=[])).push(()=>R=!0);const K=()=>{R||!g.parentNode||D&&!g.isConnected||P()},U=s?()=>{const V=s(K,j=>Rc(g,j));V&&(v.bum||(v.bum=[])).push(V)}:K;c?U():S().then(()=>!v.isUnmounted&&U())},get __asyncResolved(){return c},setup(){const g=_e;if(Ji(g),c)return()=>dr(c,g);const v=V=>{u=null,tr(V,g,13,!r,!0)};if(a&&g.suspense||pn)return S().then(V=>()=>dr(V,g)).catch(V=>(v(V),()=>r?oe(r,{error:V}):null));const P=Zt(!1),D=Zt(),R=Zt(!!i);let K,U;return qo(()=>{K!=null&&clearTimeout(K),U!=null&&clearTimeout(U)}),i&&(U=setTimeout(()=>{g.isUnmounted||(R.value=!1)},i)),o!=null&&(K=setTimeout(()=>{if(!g.isUnmounted&&!P.value&&!D.value){const V=new Error(`Async component timed out after ${o}ms.`);v(V),D.value=V}},o)),S().then(()=>{g.isUnmounted||(P.value=!0,g.parent&&nr(g.parent.vnode)&&g.parent.update())}).catch(V=>{if(g.isUnmounted){u=null;return}v(V),D.value=V}),()=>{if(P.value&&c)return dr(c,g);if(D.value&&r)return oe(r,{error:D.value});if(n&&!R.value)return dr(n,g)}}})}function dr(e,t){const{ref:n,props:r,children:i,ce:s}=t.vnode,o=oe(e,r,i);return o.ref=n,o.ce=s,delete t.vnode.ce,o}const nr=e=>e.type.__isKeepAlive;function Ic(e,t){va(e,"a",t)}function Bc(e,t){va(e,"da",t)}function va(e,t,n=_e){const r=e.__wdc||(e.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(Vn(t,r,n),n){let i=n.parent;for(;i&&i.parent;)nr(i.parent.vnode)&&Nc(r,t,n,i),i=i.parent}}function Nc(e,t,n,r){const i=Vn(t,e,r,!0),s=Vn("um",()=>Di(r[t],i),n);s.flags=16}function Vn(e,t,n=_e,r=!1){if(n){const i=n[e]||(n[e]=[]),s=t.__weh||(t.__weh=(...o)=>{ut();const a=rr(n),l=$e(t,n,e,o);return a(),ft(),l});return r?i.unshift(s):i.push(s),s}}const Et=e=>(t,n=_e)=>{(!pn||e==="sp")&&Vn(e,(...r)=>t(...r),n)},Dc=Et("bm"),Yi=Et("m"),zc=Et("bu"),Fc=Et("u"),ya=Et("bum"),qc=Et("um"),jc=Et("sp"),Hc=Et("rtg"),Uc=Et("rtc");function Vc(e,t=_e){Vn("ec",e,t)}const $c="components",wa=Symbol.for("v-ndc");function Kc(e){return ae(e)?Wc($c,e,!1)||e:e||wa}function Wc(e,t,n=!0,r=!1){const i=xe||_e;if(i){const s=i.type;{const a=Ru(s,!1);if(a&&(a===t||a===ke(t)||a===Fr(ke(t))))return s}const o=Os(i[e]||s[e],t)||Os(i.appContext[e],t);return!o&&r?s:o}}function Os(e,t){return e&&(e[t]||e[ke(t)]||e[Fr(ke(t))])}function Gc(e,t,n,r){let i;const s=n,o=B(e);if(o||ae(e)){const a=o&&xt(e);let l=!1,u=!1;a&&(l=!ze(e),u=Ze(e),e=Hr(e)),i=new Array(e.length);for(let c=0,h=e.length;c<h;c++)i[c]=t(l?u?Bt(qe(e[c])):qe(e[c]):e[c],c,void 0,s)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)i=[];else{i=new Array(e);for(let a=0;a<e;a++)i[a]=t(a+1,a,void 0,s)}else if(Y(e))if(e[Symbol.iterator])i=Array.from(e,(a,l)=>t(a,l,void 0,s));else{const a=Object.keys(e);i=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];i[l]=t(e[c],c,l,s)}}else i=[];return i}function sh(e,t,n,r,i,s){if(n==null&&(n={}),xe.ce||xe.parent&&cn(xe.parent)&&xe.parent.ce){const u=n,c=Object.keys(u).length>0;return t!=="default"&&(u.name=t),Ae(),Rr(we,null,[oe("slot",u,r&&r())],c?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);const a=St.length;Ae();let l;try{const u=o&&_a(o(n)),c=n.key||s||u&&u.key;l=Rr(we,{key:(c&&!Ye(c)?c:`_${t}`)+(!u&&r?"_fb":"")},u||(r?r():[]),u&&e._===1?64:-2)}catch(u){for(let c=St.length;c>a;c--)ts();throw u}finally{o&&o._c&&(o._d=!0)}return l}function _a(e){return e.some(t=>hn(t)?!(t.type===Se||t.type===we&&!_a(t.children)):!0)?e:null}const Ti=e=>e?Ha(e)?Wr(e):Ti(e.parent):null,Dn=de(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ti(e.parent),$root:e=>Ti(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Sa(e),$forceUpdate:e=>e.f||(e.f=()=>{Ur(e.update)}),$nextTick:e=>e.n||(e.n=Gi.bind(e.proxy)),$watch:e=>Cc.bind(e)}),ci=(e,t)=>e!==re&&!e.__isScriptSetup&&Q(e,t),Qc={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:i,props:s,accessCache:o,type:a,appContext:l}=e;if(t[0]!=="$"){const m=o[t];if(m!==void 0)switch(m){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return s[t]}else{if(ci(r,t))return o[t]=1,r[t];if(i!==re&&Q(i,t))return o[t]=2,i[t];if(Q(s,t))return o[t]=3,s[t];if(n!==re&&Q(n,t))return o[t]=4,n[t];Ei&&(o[t]=0)}}const u=Dn[t];let c,h;if(u)return t==="$attrs"&&ye(e.attrs,"get",""),u(e);if((c=a.__cssModules)&&(c=c[t]))return c;if(n!==re&&Q(n,t))return o[t]=4,n[t];if(h=l.config.globalProperties,Q(h,t))return h[t]},set({_:e},t,n){const{data:r,setupState:i,ctx:s}=e;return ci(i,t)?(i[t]=n,!0):r!==re&&Q(r,t)?(r[t]=n,!0):Q(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(s[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:s,type:o}},a){let l;return!!(n[a]||e!==re&&a[0]!=="$"&&Q(e,a)||ci(t,a)||Q(s,a)||Q(r,a)||Q(Dn,a)||Q(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Q(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Is(e){return B(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Ei=!0;function Jc(e){const t=Sa(e),n=e.proxy,r=e.ctx;Ei=!1,t.beforeCreate&&Bs(t.beforeCreate,e,"bc");const{data:i,computed:s,methods:o,watch:a,provide:l,inject:u,created:c,beforeMount:h,mounted:m,beforeUpdate:S,updated:g,activated:v,deactivated:P,beforeDestroy:D,beforeUnmount:R,destroyed:K,unmounted:U,render:V,renderTracked:j,renderTriggered:I,errorCaptured:L,serverPrefetch:z,expose:J,inheritAttrs:Z,components:A,directives:ee,filters:he}=t;if(u&&Yc(u,r,null),o)for(const le in o){const ie=o[le];H(ie)&&(r[le]=ie.bind(n))}if(i){const le=i.call(n,n);Y(le)&&(e.data=be(le))}if(Ei=!0,s)for(const le in s){const ie=s[le],qt=H(ie)?ie.bind(n,n):H(ie.get)?ie.get.bind(n,n):lt,or=!H(ie)&&H(ie.set)?ie.set.bind(n):lt,jt=fe({get:qt,set:or});Object.defineProperty(r,le,{enumerable:!0,configurable:!0,get:()=>jt.value,set:Ke=>jt.value=Ke})}if(a)for(const le in a)xa(a[le],r,n,le);if(l){const le=H(l)?l.call(n):l;Reflect.ownKeys(le).forEach(ie=>{_c(ie,le[ie])})}c&&Bs(c,e,"c");function ue(le,ie){B(ie)?ie.forEach(qt=>le(qt.bind(n))):ie&&le(ie.bind(n))}if(ue(Dc,h),ue(Yi,m),ue(zc,S),ue(Fc,g),ue(Ic,v),ue(Bc,P),ue(Vc,L),ue(Uc,j),ue(Hc,I),ue(ya,R),ue(qc,U),ue(jc,z),B(J))if(J.length){const le=e.exposed||(e.exposed={});J.forEach(ie=>{Object.defineProperty(le,ie,{get:()=>n[ie],set:qt=>n[ie]=qt,enumerable:!0})})}else e.exposed||(e.exposed={});V&&e.render===lt&&(e.render=V),Z!=null&&(e.inheritAttrs=Z),A&&(e.components=A),ee&&(e.directives=ee),z&&Ji(e)}function Yc(e,t,n=lt){B(e)&&(e=Ai(e));for(const r in e){const i=e[r];let s;Y(i)?"default"in i?s=wr(i.from||r,i.default,!0):s=wr(i.from||r):s=wr(i),Ce(s)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):t[r]=s}}function Bs(e,t,n){$e(B(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function xa(e,t,n,r){let i=r.includes(".")?da(n,r):()=>n[r];if(ae(e)){const s=t[e];H(s)&&ct(i,s)}else if(H(e))ct(i,e.bind(n));else if(Y(e))if(B(e))e.forEach(s=>xa(s,t,n,r));else{const s=H(e.handler)?e.handler.bind(n):t[e.handler];H(s)&&ct(i,s,e)}}function Sa(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:s,config:{optionMergeStrategies:o}}=e.appContext,a=s.get(t);let l;return a?l=a:!i.length&&!n&&!r?l=t:(l={},i.length&&i.forEach(u=>Lr(l,u,o,!0)),Lr(l,t,o)),Y(t)&&s.set(t,l),l}function Lr(e,t,n,r=!1){const{mixins:i,extends:s}=t;s&&Lr(e,s,n,!0),i&&i.forEach(o=>Lr(e,o,n,!0));for(const o in t)if(!(r&&o==="expose")){const a=Xc[o]||n&&n[o];e[o]=a?a(e[o],t[o]):t[o]}return e}const Xc={data:Ns,props:Ds,emits:Ds,methods:Pn,computed:Pn,beforeCreate:Pe,created:Pe,beforeMount:Pe,mounted:Pe,beforeUpdate:Pe,updated:Pe,beforeDestroy:Pe,beforeUnmount:Pe,destroyed:Pe,unmounted:Pe,activated:Pe,deactivated:Pe,errorCaptured:Pe,serverPrefetch:Pe,components:Pn,directives:Pn,watch:eu,provide:Ns,inject:Zc};function Ns(e,t){return t?e?function(){return de(H(e)?e.call(this,this):e,H(t)?t.call(this,this):t)}:t:e}function Zc(e,t){return Pn(Ai(e),Ai(t))}function Ai(e){if(B(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Pe(e,t){return e?[...new Set([].concat(e,t))]:t}function Pn(e,t){return e?de(Object.create(null),e,t):t}function Ds(e,t){return e?B(e)&&B(t)?[...new Set([...e,...t])]:de(Object.create(null),Is(e),Is(t??{})):t}function eu(e,t){if(!e)return t;if(!t)return e;const n=de(Object.create(null),e);for(const r in t)n[r]=Pe(e[r],t[r]);return n}function Ca(){return{app:null,config:{isNativeTag:Lo,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let tu=0;function nu(e,t){return function(r,i=null){H(r)||(r=de({},r)),i!=null&&!Y(i)&&(i=null);const s=Ca(),o=new WeakSet,a=[];let l=!1;const u=s.app={_uid:tu++,_component:r,_props:i,_container:null,_context:s,_instance:null,version:Bu,get config(){return s.config},set config(c){},use(c,...h){return o.has(c)||(c&&H(c.install)?(o.add(c),c.install(u,...h)):H(c)&&(o.add(c),c(u,...h))),u},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),u},component(c,h){return h?(s.components[c]=h,u):s.components[c]},directive(c,h){return h?(s.directives[c]=h,u):s.directives[c]},mount(c,h,m){if(!l){const S=u._ceVNode||oe(r,i);return S.appContext=s,m===!0?m="svg":m===!1&&(m=void 0),e(S,c,m),l=!0,u._container=c,c.__vue_app__=u,Wr(S.component)}},onUnmount(c){a.push(c)},unmount(){l&&($e(a,u._instance,16),e(null,u._container),delete u._container.__vue_app__)},provide(c,h){return s.provides[c]=h,u},runWithContext(c){const h=un;un=u;try{return c()}finally{un=h}}};return u}}let un=null;const ru=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ke(t)}Modifiers`]||e[`${zt(t)}Modifiers`];function iu(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||re;let i=n;const s=t.startsWith("update:"),o=s&&ru(r,t.slice(7));o&&(o.trim&&(i=n.map(c=>ae(c)?c.trim():c)),o.number&&(i=i.map(Zn)));let a,l=r[a=ni(t)]||r[a=ni(ke(t))];!l&&s&&(l=r[a=ni(zt(t))]),l&&$e(l,e,6,i);const u=r[a+"Once"];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,$e(u,e,6,i)}}const su=new WeakMap;function Ma(e,t,n=!1){const r=n?su:t.emitsCache,i=r.get(e);if(i!==void 0)return i;const s=e.emits;let o={},a=!1;if(!H(e)){const l=u=>{const c=Ma(u,t,!0);c&&(a=!0,de(o,c))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!s&&!a?(Y(e)&&r.set(e,null),null):(B(s)?s.forEach(l=>o[l]=null):de(o,s),Y(e)&&r.set(e,o),o)}function $r(e,t){return!e||!Nr(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Q(e,t[0].toLowerCase()+t.slice(1))||Q(e,zt(t))||Q(e,t))}function zs(e){const{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[s],slots:o,attrs:a,emit:l,render:u,renderCache:c,props:h,data:m,setupState:S,ctx:g,inheritAttrs:v}=e,P=Er(e);let D,R;try{if(n.shapeFlag&4){const U=i||r,V=U;D=st(u.call(V,U,c,h,S,m,g)),R=a}else{const U=t;D=st(U.length>1?U(h,{attrs:a,slots:o,emit:l}):U(h,null)),R=t.props?a:ou(a)}}catch(U){St.length=0,tr(U,e,1),D=oe(Se)}let K=D;if(R&&v!==!1){const U=Object.keys(R),{shapeFlag:V}=K;U.length&&V&7&&(s&&U.some(Dr)&&(R=au(R,s)),K=Nt(K,R,!1,!0))}if(n.dirs&&(K=Nt(K,null,!1,!0),K.dirs=K.dirs?K.dirs.concat(n.dirs):n.dirs),n.transition){const U=Vr(K.type)&&Ar(K)||K;en(U,n.transition)}return D=K,Er(P),D}function Ta(e,t=!0){let n;for(let r=0;r<e.length;r++){const i=e[r];if(hn(i)){if(i.type!==Se||i.children==="v-if"){if(n)return;n=i}}else return}return n}const ou=e=>{let t;for(const n in e)(n==="class"||n==="style"||Nr(n))&&((t||(t={}))[n]=e[n]);return t},au=(e,t)=>{const n={};for(const r in e)(!Dr(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function lu(e,t,n){const{props:r,children:i,component:s}=e,{props:o,children:a,patchFlag:l}=t,u=s.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return r?Fs(r,o,u):!!o;if(l&8){const c=t.dynamicProps;for(let h=0;h<c.length;h++){const m=c[h];if(Ea(o,r,m)&&!$r(u,m))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?Fs(r,o,u):!0:!!o;return!1}function Fs(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){const s=r[i];if(!Q(e,s)||Ea(t,e,s)&&!$r(n,s))return!0}return!1}function Ea(e,t,n){const r=e[n],i=t[n];return n==="style"&&Y(r)&&Y(i)?!Xe(r,i):r!==i}function cu({vnode:e,parent:t,suspense:n},r){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.suspense.vnode.el=i.el=r,e=i),i===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}const Aa={},Pa=()=>Object.create(Aa),La=e=>Object.getPrototypeOf(e)===Aa;function uu(e,t,n,r=!1){const i={},s=Pa();e.propsDefaults=Object.create(null),ka(e,t,i,s);for(const o in e.propsOptions[0])o in i||(i[o]=void 0);n?e.props=r?i:cc(i):e.type.props?e.props=i:e.props=s,e.attrs=s}function fu(e,t,n,r){const{props:i,attrs:s,vnode:{patchFlag:o}}=e,a=G(i),[l]=e.propsOptions;let u=!1;if((r||o>0)&&!(o&16)){if(o&8){const c=e.vnode.dynamicProps;for(let h=0;h<c.length;h++){let m=c[h];if($r(e.emitsOptions,m))continue;const S=t[m];if(l)if(Q(s,m))S!==s[m]&&(s[m]=S,u=!0);else{const g=ke(m);i[g]=Pi(l,a,g,S,e,!1)}else S!==s[m]&&(s[m]=S,u=!0)}}}else{ka(e,t,i,s)&&(u=!0);let c;for(const h in a)(!t||!Q(t,h)&&((c=zt(h))===h||!Q(t,c)))&&(l?n&&(n[h]!==void 0||n[c]!==void 0)&&(i[h]=Pi(l,a,h,void 0,e,!0)):delete i[h]);if(s!==a)for(const h in s)(!t||!Q(t,h))&&(delete s[h],u=!0)}u&&yt(e.attrs,"set","")}function ka(e,t,n,r){const[i,s]=e.propsOptions;let o=!1,a;if(t)for(let l in t){if(On(l))continue;const u=t[l];let c;i&&Q(i,c=ke(l))?!s||!s.includes(c)?n[c]=u:(a||(a={}))[c]=u:$r(e.emitsOptions,l)||(!(l in r)||u!==r[l])&&(r[l]=u,o=!0)}if(s){const l=G(n),u=a||re;for(let c=0;c<s.length;c++){const h=s[c];n[h]=Pi(i,l,h,u[h],e,!Q(u,h))}}return o}function Pi(e,t,n,r,i,s){const o=e[n];if(o!=null){const a=Q(o,"default");if(a&&r===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&H(l)){const{propsDefaults:u}=i;if(n in u)r=u[n];else{const c=rr(i);r=u[n]=l.call(null,t),c()}}else r=l;i.ce&&i.ce._setProp(n,r)}o[0]&&(s&&!a?r=!1:o[1]&&(r===""||r===zt(n))&&(r=!0))}return r}const du=new WeakMap;function Ra(e,t,n=!1){const r=n?du:t.propsCache,i=r.get(e);if(i)return i;const s=e.props,o={},a=[];let l=!1;if(!H(e)){const c=h=>{l=!0;const[m,S]=Ra(h,t,!0);de(o,m),S&&a.push(...S)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!s&&!l)return Y(e)&&r.set(e,Yt),Yt;if(B(s))for(let c=0;c<s.length;c++){const h=ke(s[c]);qs(h)&&(o[h]=re)}else if(s)for(const c in s){const h=ke(c);if(qs(h)){const m=s[c],S=o[h]=B(m)||H(m)?{type:m}:de({},m),g=S.type;let v=!1,P=!0;if(B(g))for(let D=0;D<g.length;++D){const R=g[D],K=H(R)&&R.name;if(K==="Boolean"){v=!0;break}else K==="String"&&(P=!1)}else v=H(g)&&g.name==="Boolean";S[0]=v,S[1]=P,(v||Q(S,"default"))&&a.push(h)}}const u=[o,a];return Y(e)&&r.set(e,u),u}function qs(e){return e[0]!=="$"&&!On(e)}const Xi=e=>e==="_"||e==="_ctx"||e==="$stable",Zi=e=>B(e)?e.map(st):[st(e)],hu=(e,t,n)=>{if(t._n)return t;const r=fa((...i)=>Zi(t(...i)),n);return r._c=!1,r},Oa=(e,t,n)=>{const r=e._ctx;for(const i in e){if(Xi(i))continue;const s=e[i];if(H(s))t[i]=hu(i,s,r);else if(s!=null){const o=Zi(s);t[i]=()=>o}}},Ia=(e,t)=>{const n=Zi(t);e.slots.default=()=>n},Ba=(e,t,n)=>{for(const r in t)(n||!Xi(r))&&(e[r]=t[r])},pu=(e,t,n)=>{const r=e.slots=Pa();if(e.vnode.shapeFlag&32){const i=t._;i?(Ba(r,t,n),n&&Io(r,"_",i,!0)):Oa(t,r)}else t&&Ia(e,t)},mu=(e,t,n)=>{const{vnode:r,slots:i}=e;let s=!0,o=re;if(r.shapeFlag&32){const a=t._;a?n&&a===1?s=!1:Ba(i,t,n):(s=!t.$stable,Oa(t,i)),o=t}else t&&(Ia(e,t),o={default:1});if(s)for(const a in i)!Xi(a)&&o[a]==null&&delete i[a]},Te=_u;function gu(e){return bu(e)}function bu(e,t){const n=qr();n.__VUE__=!0;const{insert:r,remove:i,patchProp:s,createElement:o,createText:a,createComment:l,setText:u,setElementText:c,parentNode:h,nextSibling:m,setScopeId:S=lt,insertStaticContent:g}=e,v=(f,d,p,x=null,b=null,w=null,T=void 0,M=null,C=!!d.dynamicChildren)=>{if(f===d)return;f&&!Qt(f,d)&&(x=ar(f),Ke(f,b,w,!0),f=null),d.patchFlag===-2&&(C=!1,d.dynamicChildren=null),d.dynamicChildren&&f&&f.dynamicChildren&&f.dynamicChildren.hasOnce&&(d.dynamicChildren===Yt&&(d.dynamicChildren=[]),d.dynamicChildren.hasOnce=!0);const{type:y,ref:O,shapeFlag:E}=d;switch(y){case Kr:P(f,d,p,x);break;case Se:D(f,d,p,x);break;case _r:f==null&&R(d,p,x,T);break;case we:A(f,d,p,x,b,w,T,M,C);break;default:E&1?V(f,d,p,x,b,w,T,M,C):E&6?ee(f,d,p,x,b,w,T,M,C):(E&64||E&128)&&y.process(f,d,p,x,b,w,T,M,C,_n)}O!=null&&b?Nn(O,f&&f.ref,w,d||f,!d):O==null&&f&&f.ref!=null&&Nn(f.ref,null,w,f,!0)},P=(f,d,p,x)=>{if(f==null)r(d.el=a(d.children),p,x);else{const b=d.el=f.el;d.children!==f.children&&u(b,d.children)}},D=(f,d,p,x)=>{f==null?r(d.el=l(d.children||""),p,x):d.el=f.el},R=(f,d,p,x)=>{[f.el,f.anchor]=g(f.children,d,p,x,f.el,f.anchor)},K=({el:f,anchor:d},p,x)=>{let b;for(;f&&f!==d;)b=m(f),r(f,p,x),f=b;r(d,p,x)},U=({el:f,anchor:d})=>{let p;for(;f&&f!==d;)p=m(f),i(f),f=p;i(d)},V=(f,d,p,x,b,w,T,M,C)=>{if(d.type==="svg"?T="svg":d.type==="math"&&(T="mathml"),f==null)j(d,p,x,b,w,T,M,C);else{const y=f.el&&f.el._isVueCE?f.el:null;try{y&&y._beginPatch(),z(f,d,b,w,T,M,C)}finally{y&&y._endPatch()}}},j=(f,d,p,x,b,w,T,M)=>{let C,y;const{props:O,shapeFlag:E,transition:N,dirs:q}=f;if(C=f.el=o(f.type,w,O&&O.is,O),E&8?c(C,f.children):E&16&&L(f.children,C,null,x,b,ui(f,w),T,M),q&&Ht(f,null,x,"created"),I(C,f,f.scopeId,T,x),O){for(const ne in O)ne!=="value"&&!On(ne)&&s(C,ne,null,O[ne],w,x);"value"in O&&s(C,"value",null,O.value,w),(y=O.onVnodeBeforeMount)&&nt(y,x,f)}q&&Ht(f,null,x,"beforeMount");const W=vu(b,N);W?N.beforeEnter(C):N&&!N.persisted&&(C[wu]=!0),r(C,d,p),((y=O&&O.onVnodeMounted)||W||q)&&Te(()=>{try{y&&nt(y,x,f),W&&N.enter(C),q&&Ht(f,null,x,"mounted")}finally{}},b)},I=(f,d,p,x,b)=>{if(p&&S(f,p),x)for(let w=0;w<x.length;w++)S(f,x[w]);if(b){let w=b.subTree;if(d===w||Da(w.type)&&(w.ssContent===d||w.ssFallback===d)){const T=b.vnode;I(f,T,T.scopeId,T.slotScopeIds,b.parent)}}},L=(f,d,p,x,b,w,T,M,C=0)=>{for(let y=C;y<f.length;y++){const O=f[y]=M?bt(f[y]):st(f[y]);v(null,O,d,p,x,b,w,T,M)}},z=(f,d,p,x,b,w,T)=>{const M=d.el=f.el;let{patchFlag:C,dynamicChildren:y,dirs:O}=d;C|=f.patchFlag&16;const E=f.props||re,N=d.props||re;let q;if(p&&Ut(p,!1),(q=N.onVnodeBeforeUpdate)&&nt(q,p,d,f),O&&Ht(d,f,p,"beforeUpdate"),p&&Ut(p,!0),y&&(!f.dynamicChildren||f.dynamicChildren.length!==y.length)&&(C=0,T=!1,y=null),(E.innerHTML&&N.innerHTML==null||E.textContent&&N.textContent==null)&&c(M,""),y?J(f.dynamicChildren,y,M,p,x,ui(d,b),w):T||ie(f,d,M,null,p,x,ui(d,b),w,!1),C>0){if(C&16)Z(M,E,N,p,b);else if(C&2&&E.class!==N.class&&s(M,"class",null,N.class,b),C&4&&s(M,"style",E.style,N.style,b),C&8){const W=d.dynamicProps;for(let ne=0;ne<W.length;ne++){const te=W[ne],pe=E[te],ve=N[te];(ve!==pe||te==="value")&&s(M,te,pe,ve,b,p)}}C&1&&f.children!==d.children&&c(M,d.children)}else!T&&y==null&&Z(M,E,N,p,b);((q=N.onVnodeUpdated)||O)&&Te(()=>{q&&nt(q,p,d,f),O&&Ht(d,f,p,"updated")},x)},J=(f,d,p,x,b,w,T)=>{for(let M=0;M<d.length;M++){const C=f[M],y=d[M],O=C.el||zn(C),E=O&&(C.type===we||!Qt(C,y)||C.shapeFlag&198)?h(O):p;v(C,y,E,null,x,b,w,T,!0)}},Z=(f,d,p,x,b)=>{if(d!==p){if(d!==re)for(const w in d)!On(w)&&!(w in p)&&s(f,w,d[w],null,b,x);for(const w in p){if(On(w))continue;const T=p[w],M=d[w];T!==M&&w!=="value"&&s(f,w,M,T,b,x)}"value"in p&&s(f,"value",d.value,p.value,b)}},A=(f,d,p,x,b,w,T,M,C)=>{const y=d.el=f?f.el:a(""),O=d.anchor=f?f.anchor:a("");let{patchFlag:E,dynamicChildren:N,slotScopeIds:q}=d;q&&(M=M?M.concat(q):q),f==null?(r(y,p,x),r(O,p,x),L(d.children||[],p,O,b,w,T,M,C)):E>0&&E&64&&N&&f.dynamicChildren&&f.dynamicChildren.length===N.length?(J(f.dynamicChildren,N,p,b,w,T,M),(d.key!=null||b&&d===b.subTree)&&es(f,d,!0)):ie(f,d,p,O,b,w,T,M,C)},ee=(f,d,p,x,b,w,T,M,C)=>{d.slotScopeIds=M,f==null?d.shapeFlag&512?b.ctx.activate(d,p,x,T,C):he(d,p,x,b,w,T,C):Ft(f,d,C)},he=(f,d,p,x,b,w,T)=>{const M=f.component=Eu(f,x,b);if(nr(f)&&(M.ctx.renderer=_n),Au(M,!1,T),M.asyncDep){if(b&&b.registerDep(M,ue,T,w),!f.el){const C=M.subTree=oe(Se);D(null,C,d,p),f.placeholder=C.el}}else ue(M,f,d,p,b,w,T)},Ft=(f,d,p)=>{const x=d.component=f.component;if(lu(f,d,p))if(x.asyncDep&&!x.asyncResolved){d.el=f.el,d.placeholder=f.placeholder,le(x,d,p);return}else x.next=d,x.update();else d.el=f.el,d.placeholder=f.placeholder,x.vnode=d},ue=(f,d,p,x,b,w,T)=>{const M=()=>{if(f.isMounted){let{next:E,bu:N,u:q,parent:W,vnode:ne}=f;{const et=Na(f);if(et){E&&(E.el=ne.el,le(f,E,T)),et.asyncDep.then(()=>{const dt=()=>{f.job.flags&8||(b&&b.pendingBranch?Te(dt,b):y())};dt.flags=48,Te(dt,b)});return}}let te=E,pe;Ut(f,!1),E?(E.el=ne.el,le(f,E,T)):E=ne,N&&yr(N),(pe=E.props&&E.props.onVnodeBeforeUpdate)&&nt(pe,W,E,ne),Ut(f,!0);const ve=zs(f),We=f.subTree;f.subTree=ve,v(We,ve,h(We.el||zn(We)),ar(We),f,b,w),E.el=ve.el,te===null&&cu(f,ve.el),q&&Te(q,b),(pe=E.props&&E.props.onVnodeUpdated)&&Te(()=>nt(pe,W,E,ne),b)}else{let E;const{el:N,props:q}=d,{bm:W,m:ne,parent:te,root:pe,type:ve}=f,We=cn(d);Ut(f,!1),W&&yr(W),!We&&(E=q&&q.onVnodeBeforeMount)&&nt(E,te,d),Ut(f,!0);{pe.ce&&pe.ce._hasShadowRoot()&&pe.ce._injectChildStyle(ve,f.parent?f.parent.type:void 0);const et=f.subTree=zs(f);v(null,et,p,x,f,b,w),d.el=et.el}if(ne&&Te(ne,b),!We&&(E=q&&q.onVnodeMounted)){const et=d;Te(()=>nt(E,te,et),b)}(d.shapeFlag&256||te&&cn(te.vnode)&&te.vnode.shapeFlag&256)&&f.a&&Te(f.a,b),f.isMounted=!0,d=p=x=null}};f.scope.on();const C=f.effect=new jo(M);f.scope.off();const y=f.update=C.run.bind(C),O=f.job=C.runIfDirty.bind(C);O.i=f,O.id=f.uid,C.scheduler=()=>Ur(O),Ut(f,!0),y()},le=(f,d,p)=>{d.component=f;const x=f.vnode.props;f.vnode=d,f.next=null,fu(f,d.props,x,p),mu(f,d.children,p),ut(),aa(f),ft()},ie=(f,d,p,x,b,w,T,M,C=!1)=>{const y=f&&f.children,O=f?f.shapeFlag:0,E=d.children,{patchFlag:N,shapeFlag:q}=d;if(N>0){if(N&128){or(y,E,p,x,b,w,T,M,C);return}else if(N&256){qt(y,E,p,x,b,w,T,M,C);return}}q&8?(O&16&&wn(y,b,w),E!==y&&c(p,E)):O&16?q&16?or(y,E,p,x,b,w,T,M,C):wn(y,b,w,!0):(O&8&&c(p,""),q&16&&L(E,p,x,b,w,T,M,C))},qt=(f,d,p,x,b,w,T,M,C)=>{f=f||Yt,d=d||Yt;const y=f.length,O=d.length,E=Math.min(y,O);let N;for(N=0;N<E;N++){const q=d[N]=C?bt(d[N]):st(d[N]);v(f[N],q,p,null,b,w,T,M,C)}y>O?wn(f,b,w,!0,!1,E):L(d,p,x,b,w,T,M,C,E)},or=(f,d,p,x,b,w,T,M,C)=>{let y=0;const O=d.length;let E=f.length-1,N=O-1;for(;y<=E&&y<=N;){const q=f[y],W=d[y]=C?bt(d[y]):st(d[y]);if(Qt(q,W))v(q,W,p,null,b,w,T,M,C);else break;y++}for(;y<=E&&y<=N;){const q=f[E],W=d[N]=C?bt(d[N]):st(d[N]);if(Qt(q,W))v(q,W,p,null,b,w,T,M,C);else break;E--,N--}if(y>E){if(y<=N){const q=N+1,W=q<O?d[q].el:x;for(;y<=N;)v(null,d[y]=C?bt(d[y]):st(d[y]),p,W,b,w,T,M,C),y++}}else if(y>N)for(;y<=E;)Ke(f[y],b,w,!0),y++;else{const q=y,W=y,ne=new Map;for(y=W;y<=N;y++){const Oe=d[y]=C?bt(d[y]):st(d[y]);Oe.key!=null&&ne.set(Oe.key,y)}let te,pe=0;const ve=N-W+1;let We=!1,et=0;const dt=new Array(ve);for(y=0;y<ve;y++)dt[y]=0;for(y=q;y<=E;y++){const Oe=f[y];if(pe>=ve){Ke(Oe,b,w,!0);continue}let tt;if(Oe.key!=null)tt=ne.get(Oe.key);else for(te=W;te<=N;te++)if(dt[te-W]===0&&Qt(Oe,d[te])){tt=te;break}tt===void 0?Ke(Oe,b,w,!0):(dt[tt-W]=y+1,tt>=et?et=tt:We=!0,v(Oe,d[tt],p,null,b,w,T,M,C),pe++)}const bs=We?yu(dt):Yt;for(te=bs.length-1,y=ve-1;y>=0;y--){const Oe=W+y,tt=d[Oe],vs=d[Oe+1],ys=Oe+1<O?vs.el||zn(vs):x;dt[y]===0?v(null,tt,p,ys,b,w,T,M,C):We&&(te<0||y!==bs[te]?jt(tt,p,ys,2):te--)}}},jt=(f,d,p,x,b=null)=>{const{el:w,type:T,transition:M,children:C,shapeFlag:y}=f;if(y&6){jt(f.component.subTree,d,p,x);return}if(y&128){f.suspense.move(d,p,x);return}if(y&64){T.move(f,d,p,_n);return}if(T===we){r(w,d,p);for(let E=0;E<C.length;E++)jt(C[E],d,p,x);r(f.anchor,d,p);return}if(T===_r){K(f,d,p);return}if(x!==2&&y&1&&M)if(x===0)M.persisted&&!w[Ie]?r(w,d,p):(M.beforeEnter(w),r(w,d,p),Te(()=>M.enter(w),b));else{const{leave:E,delayLeave:N,afterLeave:q}=M,W=()=>{f.ctx.isUnmounted?i(w):r(w,d,p)},ne=()=>{const te=w._isLeaving||!!w[Ie];w._isLeaving&&w[Ie](!0),M.persisted&&!te?W():E(w,()=>{W(),q&&q()})};N?N(w,W,ne):ne()}else r(w,d,p)},Ke=(f,d,p,x=!1,b=!1)=>{const{type:w,props:T,ref:M,children:C,dynamicChildren:y,shapeFlag:O,patchFlag:E,dirs:N,cacheIndex:q,memo:W}=f;if((E===-2||y&&y.hasOnce)&&(b=!1),M!=null&&(ut(),Nn(M,null,p,f,!0),ft()),q!=null&&(!f.ctx||f.ctx===d)&&(d.renderCache[q]=void 0),O&256&&d.ctx.deactivate(f))return;const ne=O&1&&N,te=!cn(f);let pe;if(te&&(pe=T&&T.onVnodeBeforeUnmount)&&nt(pe,d,f),O&6)kl(f.component,p,x);else{if(O&128){f.suspense.unmount(p,x);return}ne&&Ht(f,null,d,"beforeUnmount"),O&64?f.type.remove(f,d,p,_n,x):y&&!y.hasOnce&&(w!==we||E>0&&E&64)?wn(y,d,p,!1,!0):(w===we&&E&384||!b&&O&16)&&wn(C,d,p),x&&ps(f)}const ve=W!=null&&q==null;(te&&(pe=T&&T.onVnodeUnmounted)||ne||ve)&&Te(()=>{pe&&nt(pe,d,f),ne&&Ht(f,null,d,"unmounted"),ve&&(f.el=null)},p)},ps=f=>{const{type:d,el:p,anchor:x,transition:b}=f,w=d===we;if(w&&!b){ms(p,x);return}if(d===_r){U(f),b&&!b.persisted&&b.afterLeave&&b.afterLeave();return}const T=w?Un(f):f,M=()=>{w?h(p)&&ms(p,x):i(p),b&&!b.persisted&&b.afterLeave&&b.afterLeave()};if(T&&T.shapeFlag&1&&b&&!b.persisted){const{leave:C,delayLeave:y}=b,O=T.el,E=()=>C(O,M);y?y(O,M,E):E()}else M()},ms=(f,d)=>{let p;for(;f!==d;)p=m(f),i(f),f=p;i(d)},kl=(f,d,p)=>{const{bum:x,scope:b,job:w,subTree:T,um:M,m:C,a:y}=f;js(C),js(y),x&&yr(x),b.stop(),w?(w.flags|=8,Ke(T,f,d,p)):T&&(T.transition=f.vnode.transition,Ke(T,f,d,p)),M&&Te(M,d);const O=()=>{f.isUnmounted=!0};O.flags=16,Te(O,d)},wn=(f,d,p,x=!1,b=!1,w=0)=>{for(let T=w;T<f.length;T++)Ke(f[T],d,p,x,b)},ar=f=>{if(f.shapeFlag&6)return ar(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const d=m(f.anchor||f.el),p=d&&d[ha];return p?m(p):d},gs=(f,d,p)=>{const x=f&&d._vnode?void 0:f&&f.component?f.component.uid:Tu();wc(()=>{f==null?d._vnode&&Ke(d._vnode,null,null,!0):v(d._vnode||null,f,d,null,null,null,p),d._vnode=f},x)},_n={p:v,um:Ke,m:jt,r:ps,mt:he,mc:L,pc:ie,pbc:J,n:ar,o:e};return{render:gs,hydrate:void 0,createApp:nu(gs)}}function ui({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Ut({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function vu(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function es(e,t,n=!1){const r=e.children,i=t.children;if(B(r)&&B(i))for(let s=0;s<r.length;s++){const o=r[s];let a=i[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[s]=bt(i[s]),a.el=o.el),!n&&a.patchFlag!==-2&&es(o,a)),a.type===Kr&&(a.patchFlag===-1&&(a=i[s]=bt(a)),a.el=o.el),a.type===Se&&!a.el&&(a.el=o.el)}}function yu(e){const t=e.slice(),n=[0];let r,i,s,o,a;const l=e.length;for(r=0;r<l;r++){const u=e[r];if(u!==0){if(i=n[n.length-1],e[i]<u){t[r]=i,n.push(r);continue}for(s=0,o=n.length-1;s<o;)a=s+o>>1,e[n[a]]<u?s=a+1:o=a;u<e[n[s]]&&(s>0&&(t[r]=n[s-1]),n[s]=r)}}for(s=n.length,o=n[s-1];s-- >0;)n[s]=o,o=t[o];return n}function Na(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Na(t)}function js(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function zn(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return zn(t.subTree);const n=e.suspense;return n&&n.activeBranch?zn(n.activeBranch):null}const Da=e=>e.__isSuspense,wu=Symbol("_deferredEnter");function _u(e,t){t&&t.pendingBranch?B(e)?t.effects.push(...e):t.effects.push(e):yc(e)}const we=Symbol.for("v-fgt"),Kr=Symbol.for("v-txt"),Se=Symbol.for("v-cmt"),_r=Symbol.for("v-stc"),St=[];let Ne=null;function Ae(e=!1){St.push(Ne=e?null:[])}function ts(){St.pop(),Ne=St[St.length-1]||null}let $n=1;function kr(e,t=!1){$n+=e,e<0&&Ne&&t&&(Ne.hasOnce=!0)}function za(e){return e.dynamicChildren=$n>0?Ne||Yt:null,ts(),$n>0&&Ne&&Ne.push(e),e}function Ve(e,t,n,r,i,s){return za(Kn(e,t,n,r,i,s,!0))}function Rr(e,t,n,r,i){return za(oe(e,t,n,r,i,!0))}function hn(e){return e?e.__v_isVNode===!0:!1}function Qt(e,t){return e.type===t.type&&e.key===t.key}const Fa=({key:e})=>e??null,xr=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?ae(e)||Ce(e)||H(e)?{i:xe,r:e,k:t,f:!!n}:e:null);function Kn(e,t=null,n=null,r=0,i=null,s=e===we?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Fa(t),ref:t&&xr(t),scopeId:ua,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:xe};return a?(Or(l,n),s&128&&e.normalize(l)):n&&(l.shapeFlag|=ae(n)?8:16),$n>0&&!o&&Ne&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Ne.push(l),l}const oe=xu;function xu(e,t=null,n=null,r=0,i=null,s=!1){if((!e||e===wa)&&(e=Se),hn(e)){const a=Nt(e,t,!0);return n&&Or(a,n),$n>0&&!s&&Ne&&(a.shapeFlag&6?Ne[Ne.indexOf(e)]=a:Ne.push(a)),a.patchFlag=-2,a}if(Ou(e)&&(e=e.__vccOpts),t){t=Su(t);let{class:a,style:l}=t;a&&!ae(a)&&(t.class=jr(a)),Y(l)&&(Wi(l)&&!B(l)&&(l=de({},l)),t.style=Fi(l))}const o=ae(e)?1:Da(e)?128:Vr(e)?64:Y(e)?4:H(e)?2:0;return Kn(e,t,n,r,i,o,s,!0)}function Su(e){return e?Wi(e)?de({},e):La(e)?de({},e[Va]||e):e:null}function Nt(e,t,n=!1,r=!1){const{props:i,ref:s,patchFlag:o,children:a,transition:l}=e,u=t?Cu(i||{},t):i,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:u,key:u&&Fa(u),ref:t&&t.ref?n&&s?B(s)?s.concat(xr(t)):[s,xr(t)]:xr(t):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==we?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Nt(e.ssContent),ssFallback:e.ssFallback&&Nt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&r&&en(c,l.clone(c)),c}function Rt(e=" ",t=0){return oe(Kr,null,e,t)}function oh(e,t){const n=oe(_r,null,e);return n.staticCount=t,n}function Ln(e="",t=!1){return t?(Ae(),Rr(Se,null,e)):oe(Se,null,e)}function st(e){return e==null||typeof e=="boolean"?oe(Se):B(e)?oe(we,null,e.slice()):hn(e)?bt(e):oe(Kr,null,String(e))}function bt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Nt(e)}function Or(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(B(t))n=16;else if(typeof t=="object")if(r&65){const i=t.default;i&&(i._c&&(i._d=!1),Or(e,i()),i._c&&(i._d=!0));return}else{n=32;const i=t._;!i&&!La(t)?t._ctx=xe:i===3&&xe&&(xe.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(H(t)){if(r&65){Or(e,{default:t});return}t={default:t,_ctx:xe},n=32}else t=String(t),r&64?(n=16,t=[Rt(t)]):n=8;e.children=t,e.shapeFlag|=n}function Cu(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const i in r)if(i==="class")t.class!==r.class&&(t.class=jr([t.class,r.class]));else if(i==="style")t.style=Fi([t.style,r.style]);else if(Nr(i)){const s=t[i],o=r[i];o&&s!==o&&!(B(s)&&s.includes(o))?t[i]=s?[].concat(s,o):o:o==null&&s==null&&!Dr(i)&&(t[i]=o)}else i!==""&&(t[i]=r[i])}return t}function nt(e,t,n,r=null){$e(e,t,7,[n,r])}const Mu=Ca();let qa=0;function Tu(){return qa}function Eu(e,t,n){const r=e.type,i=(t?t.appContext:e.appContext)||Mu,s={uid:qa++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new zo(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ra(r,i),emitsOptions:Ma(r,i),emit:null,emitted:null,propsDefaults:re,inheritAttrs:r.inheritAttrs,ctx:re,data:re,props:re,attrs:re,slots:re,refs:re,setupState:re,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=t?t.root:s,s.emit=iu.bind(null,s),e.ce&&e.ce(s),s}let _e=null;const ja=()=>_e||xe;let Ir,Wn;{const e=qr(),t=(n,r)=>{let i;return(i=e[n])||(i=e[n]=[]),i.push(r),s=>{i.length>1?i.forEach(o=>o(s)):i[0](s)}};Ir=t("__VUE_INSTANCE_SETTERS__",n=>_e=n),Wn=t("__VUE_SSR_SETTERS__",n=>pn=n)}const rr=e=>{const t=_e;return Ir(e),e.scope.on(),()=>{e.scope.off(),Ir(t)}},Hs=()=>{_e&&_e.scope.off(),Ir(null)};function Ha(e){return e.vnode.shapeFlag&4}let pn=!1;function Au(e,t=!1,n=!1){t&&Wn(t);const{props:r,children:i}=e.vnode,s=Ha(e);uu(e,r,s,t),pu(e,i,n||t);const o=s?Pu(e,t):void 0;return t&&Wn(!1),o}function Pu(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Qc);const{setup:r}=n;if(r){ut();const i=e.setupContext=r.length>1?ku(e):null,s=rr(e),o=er(r,e,0,[e.props,i]),a=ko(o);if(ft(),s(),(a||e.sp)&&!cn(e)&&Ji(e),a){if(o.then(Hs,Hs),t)return o.then(l=>{Wn(!0);try{Us(e,l,t)}finally{Wn(!1)}}).catch(l=>{tr(l,e,0,void 0,!0),e.ssrRender=(u,c)=>c("<!---->")});e.asyncDep=o}else Us(e,o)}else Ua(e)}function Us(e,t,n){H(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Y(t)&&(e.setupState=ia(t)),Ua(e)}function Ua(e,t,n){const r=e.type;e.render||(e.render=r.render||lt);{const i=rr(e);ut();try{Jc(e)}finally{ft(),i()}}}const Va=Symbol(),Lu={get(e,t){return ye(e,"get",""),t===Va?e:e[t]}};function ku(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Lu),slots:e.slots,emit:e.emit,expose:t}}function Wr(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ia(uc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Dn)return Dn[n](e)},has(t,n){return n in t||n in Dn}})):e.proxy}function Ru(e,t=!0){return H(e)?e.displayName||e.name:e.name||t&&e.__name}function Ou(e){return H(e)&&"__vccOpts"in e}const fe=(e,t)=>pc(e,t,pn);function Iu(e,t,n){try{kr(-1);const r=arguments.length;return r===2?Y(t)&&!B(t)?hn(t)?oe(e,null,[t]):oe(e,t):oe(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&hn(n)&&(n=[n]),oe(e,t,n))}finally{kr(1)}}const Bu="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Li;const Vs=typeof window<"u"&&window.trustedTypes;if(Vs)try{Li=Vs.createPolicy("vue",{createHTML:e=>e})}catch{}const $a=Li?e=>Li.createHTML(e):e=>e,Nu="http://www.w3.org/2000/svg",Du="http://www.w3.org/1998/Math/MathML",mt=typeof document<"u"?document:null,$s=mt&&mt.createElement("template"),zu={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const i=t==="svg"?mt.createElementNS(Nu,e):t==="mathml"?mt.createElementNS(Du,e):n?mt.createElement(e,{is:n}):mt.createElement(e);return e==="select"&&r&&r.multiple!=null&&i.setAttribute("multiple",r.multiple),i},createText:e=>mt.createTextNode(e),createComment:e=>mt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>mt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,i,s){const o=n?n.previousSibling:t.lastChild;if(i&&(i===s||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===s||!(i=i.nextSibling)););else{$s.innerHTML=$a(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const a=$s.content;if(r==="svg"||r==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},At="transition",Cn="animation",Gn=Symbol("_vtc"),Ka={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Fu=de({},pa,Ka),qu=e=>(e.displayName="Transition",e.props=Fu,e),ju=qu((e,{slots:t})=>Iu(Lc,Hu(e),t)),Vt=(e,t=[])=>{B(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ks=e=>e?B(e)?e.some(t=>t.length>1):e.length>1:!1;function Hu(e){const t={};for(const A in e)A in Ka||(t[A]=e[A]);if(e.css===!1)return t;const{name:n="v",type:r,duration:i,enterFromClass:s=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=s,appearActiveClass:u=o,appearToClass:c=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:m=`${n}-leave-active`,leaveToClass:S=`${n}-leave-to`}=e,g=Uu(i),v=g&&g[0],P=g&&g[1],{onBeforeEnter:D,onEnter:R,onEnterCancelled:K,onLeave:U,onLeaveCancelled:V,onBeforeAppear:j=D,onAppear:I=R,onAppearCancelled:L=K}=t,z=(A,ee,he,Ft)=>{A._enterResolve=void 0,A._enterCancelled=Ft,$t(A,ee?c:a),$t(A,ee?u:o),he&&he()},J=(A,ee)=>{A._leaveResolve=void 0,A._isLeaving=!1,$t(A,h),$t(A,S),$t(A,m),ee&&ee()},Z=A=>(ee,he)=>{const Ft=A?I:R,ue=()=>{ee._enterResolve===ue&&z(ee,A,he)};ee._enterResolve=ue,Vt(Ft,[ee,ue]),Ws(()=>{$t(ee,A?l:s),ee._enterResolve===ue&&(pt(ee,A?c:a),Ks(Ft)||Gs(ee,r,v,ue))})};return de(t,{onBeforeEnter(A){Vt(D,[A]),pt(A,s),pt(A,o)},onBeforeAppear(A){Vt(j,[A]),pt(A,l),pt(A,u)},onEnter:Z(!1),onAppear:Z(!0),onLeave(A,ee){A._isLeaving=!0;const he=()=>{A._leaveResolve===he&&J(A,ee)};A._leaveResolve=he,pt(A,h),A._enterCancelled?(pt(A,m),Ys(A)):(Ys(A),pt(A,m)),Ws(()=>{A._leaveResolve===he&&($t(A,h),pt(A,S),Ks(U)||Gs(A,r,P,he))}),Vt(U,[A,he])},onEnterCancelled(A){z(A,!1,void 0,!0),Vt(K,[A])},onAppearCancelled(A){z(A,!0,void 0,!0),Vt(L,[A])},onLeaveCancelled(A){J(A),Vt(V,[A])}})}function Uu(e){if(e==null)return null;if(Y(e))return[fi(e.enter),fi(e.leave)];{const t=fi(e);return[t,t]}}function fi(e){return Dl(e)}function pt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Gn]||(e[Gn]=new Set)).add(t)}function $t(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[Gn];n&&(n.delete(t),n.size||(e[Gn]=void 0))}function Ws(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Vu=0;function Gs(e,t,n,r){const i=e._endId=++Vu,s=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(s,n);const{type:o,timeout:a,propCount:l}=$u(e,t);if(!o)return r();const u=o+"end";let c=0;const h=()=>{e.removeEventListener(u,m),s()},m=S=>{S.target===e&&++c>=l&&h()};setTimeout(()=>{c<l&&h()},a+1),e.addEventListener(u,m)}function $u(e,t){const n=window.getComputedStyle(e),r=g=>(n[g]||"").split(", "),i=r(`${At}Delay`),s=r(`${At}Duration`),o=Qs(i,s),a=r(`${Cn}Delay`),l=r(`${Cn}Duration`),u=Qs(a,l);let c=null,h=0,m=0;t===At?o>0&&(c=At,h=o,m=s.length):t===Cn?u>0&&(c=Cn,h=u,m=l.length):(h=Math.max(o,u),c=h>0?o>u?At:Cn:null,m=c?c===At?s.length:l.length:0);const S=c===At&&/\b(?:transform|all)(?:,|$)/.test(r(`${At}Property`).toString());return{type:c,timeout:h,propCount:m,hasTransform:S}}function Qs(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>Js(n)+Js(e[r])))}function Js(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Ys(e){return(e?e.ownerDocument:document).body.offsetHeight}function Ku(e,t,n){const r=e[Gn];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Br=Symbol("_vod"),Wa=Symbol("_vsh"),ah={name:"show",beforeMount(e,{value:t},{transition:n}){e[Br]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Mn(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),Mn(e,!0),r.enter(e)):r.leave(e,()=>{Mn(e,!1)}):Mn(e,t))},beforeUnmount(e,{value:t}){Mn(e,t)}};function Mn(e,t){e.style.display=t?e[Br]:"none",e[Wa]=!t}const Wu=Symbol(""),Gu=/(?:^|;)\s*display\s*:/;function Qu(e,t,n){const r=e.style,i=ae(n);let s=!1;if(n&&!i){if(t)if(ae(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&kn(r,a,"")}else for(const o in t)n[o]==null&&kn(r,o,"");for(const o in n){o==="display"&&(s=!0);const a=n[o];a!=null?Yu(e,o,!ae(t)&&t?t[o]:void 0,a)||kn(r,o,a):kn(r,o,"")}}else if(i){if(t!==n){const o=r[Wu];o&&(n+=";"+o),r.cssText=n,s=Gu.test(n)}}else t&&e.removeAttribute("style");Br in e&&((!i||t!==n)&&(e[Br]=s?r.display:""),e[Wa]&&(r.display="none"))}const hr=/\s*!important$/;function kn(e,t,n){if(B(n))n.forEach(r=>kn(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))hr.test(n)?e.setProperty(t,n.replace(hr,""),"important"):e.setProperty(t,n);else{const r=Ju(e,t);hr.test(n)?e.setProperty(zt(r),n.replace(hr,""),"important"):e[r]=n}}const Xs=["Webkit","Moz","ms"],di={};function Ju(e,t){const n=di[t];if(n)return n;let r=ke(t);if(r!=="filter"&&r in e)return di[t]=r;r=Fr(r);for(let i=0;i<Xs.length;i++){const s=Xs[i]+r;if(s in e)return di[t]=s}return t}function Yu(e,t,n,r){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&ae(r)&&n===r}const Zs="http://www.w3.org/1999/xlink";function eo(e,t,n,r,i,s=Ul(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Zs,t.slice(6,t.length)):e.setAttributeNS(Zs,t,n):n==null||s&&!Bo(n)?e.removeAttribute(t):e.setAttribute(t,s?"":Ye(n)?String(n):n)}function to(e,t,n,r,i){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?$a(n):n);return}const s=e.tagName;if(t==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const a=typeof e[t];a==="boolean"?n=Bo(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function wt(e,t,n,r){e.addEventListener(t,n,r)}function Xu(e,t,n,r){e.removeEventListener(t,n,r)}const no=Symbol("_vei");function Zu(e,t,n,r,i=null){const s=e[no]||(e[no]={}),o=s[t];if(r&&o)o.value=r;else{const[a,l]=nf(t);if(r){const u=s[t]=of(r,i);wt(e,a,u,l)}else o&&(Xu(e,a,o,l),s[t]=void 0)}}const ef=/(Once|Passive|Capture)$/,tf=/^on:?(?:Once|Passive|Capture)$/;function nf(e){let t,n;for(;(n=e.match(ef))&&!tf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):zt(e.slice(2)),t]}let hi=0;const rf=Promise.resolve(),sf=()=>hi||(rf.then(()=>hi=0),hi=Date.now());function of(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;const i=n.value;if(B(i)){const s=r.stopImmediatePropagation;r.stopImmediatePropagation=()=>{s.call(r),r._stopped=!0};const o=i.slice(),a=[r];for(let l=0;l<o.length&&!r._stopped;l++){const u=o[l];u&&$e(u,t,5,a)}}else $e(i,t,5,[r])};return n.value=e,n.attached=sf(),n}const ro=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,af=(e,t,n,r,i,s)=>{const o=i==="svg";t==="class"?Ku(e,r,o):t==="style"?Qu(e,n,r):Nr(t)?Dr(t)||Zu(e,t,n,r,s):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):lf(e,t,r,o))?(to(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&eo(e,t,r,o,s,t!=="value")):e._isVueCE&&(cf(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!ae(r)))?to(e,ke(t),r,s,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),eo(e,t,r,o))};function lf(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&ro(t)&&H(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return ro(t)&&ae(n)?!1:t in e}function cf(e,t){const n=e._def.props;if(!n)return!1;const r=ke(t);return Array.isArray(n)?n.some(i=>ke(i)===r):Object.keys(n).some(i=>ke(i)===r)}const Dt=e=>{const t=e.props["onUpdate:modelValue"]||!1;return B(t)?n=>yr(t,n):t};function uf(e){e.target.composing=!0}function io(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const De=Symbol("_assign"),pr=Symbol("_initialValue");function pi(e,t,n){return t&&(e=e.trim()),n&&(e=Zn(e)),e}const lh={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type==="text"?e[pr]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[pr]=e.defaultValue.replace(/\r\n?/g,`
`))),e[De]=Dt(i);const s=r||i.props&&i.props.type==="number";wt(e,t?"change":"input",o=>{o.target.composing||e[De](pi(e.value,n,s))}),(n||s)&&wt(e,"change",()=>{e.value=pi(e.value,n,s)}),t||(wt(e,"compositionstart",uf),wt(e,"compositionend",io),wt(e,"change",io))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){const i=t??"",s=e[pr];delete e[pr],s!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==s?e[De](pi(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:s}},o){if(e[De]=Dt(o),e.composing)return;const a=(s||e.type==="number")&&!/^0\d/.test(e.value)?Zn(e.value):e.value,l=t??"";if(a===l)return;const u=e.getRootNode();(u instanceof Document||u instanceof ShadowRoot)&&u.activeElement===e&&e.type!=="range"&&(r&&t===n||i&&e.value.trim()===l)||(e.value=l)}},ch={deep:!0,created(e,t,n){e[De]=Dt(n),wt(e,"change",()=>{const r=e._modelValue,i=mn(e),s=e.checked,o=e[De];if(B(r)){const a=qi(r,i),l=a!==-1;if(s&&!l)o(r.concat(i));else if(!s&&l){const u=[...r];u.splice(a,1),o(u)}}else if(Tt(r)){const a=new Set(r);s?a.add(i):a.delete(i),o(a)}else o(Ga(e,s))})},mounted:so,beforeUpdate(e,t,n){e[De]=Dt(n),so(e,t,n)}};function so(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(B(t))i=qi(t,r.props.value)>-1;else if(Tt(t))i=t.has(r.props.value);else{if(t===n)return;i=Xe(t,Ga(e,!0))}e.checked!==i&&(e.checked=i)}const uh={created(e,{value:t},n){e.checked=Xe(t,n.props.value),e[De]=Dt(n),wt(e,"change",()=>{e[De](mn(e))})},beforeUpdate(e,{value:t,oldValue:n},r){e[De]=Dt(r),t!==n&&(e.checked=Xe(t,r.props.value))}},fh={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,wt(e,"change",()=>{const i=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?Zn(mn(l)):mn(l)),s=e.multiple,o=s?Tt(e._modelValue)?new Set(i):i:i[0],a=e._pendingValue=[s,s?B(o)?i.slice():i:o];try{e[De](o)}finally{Gi(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[De]=Dt(r)},mounted(e,{value:t,modifiers:{number:n}}){oo(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[De]=Dt(n)},updated(e,{value:t,modifiers:{number:n}}){const r=e._pendingValue;e._pendingValue=void 0,(!r||r[0]!==e.multiple||!ff(t,r[1],r[0]))&&oo(e,t,n)}};function ff(e,t,n){if(!n||B(e))return Xe(e,t);if(Tt(e)){if(e.size!==t.length)return!1;for(const r of t)if(!e.has(r))return!1;return!0}return!1}function oo(e,t,n=!1){const r=e.multiple,i=B(t);if(!(r&&!i&&!Tt(t))){for(let s=0,o=e.options.length;s<o;s++){const a=e.options[s],l=mn(a);if(r)if(i){const u=typeof l;u==="string"||u==="number"?a.selected=t.some(c=>String(c)===String(l)):a.selected=qi(t,l)>-1}else a.selected=t.has(l)||n&&typeof l=="string"&&t.has(Zn(l));else if(Xe(mn(a),t)){e.selectedIndex!==s&&(e.selectedIndex=s);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function mn(e){return"_value"in e?e._value:e.value}function Ga(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const df=["ctrl","shift","alt","meta"],hf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>df.some(n=>e[`${n}Key`]&&!t.includes(n))},dh=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((i,...s)=>{for(let o=0;o<t.length;o++){const a=hf[t[o]];if(a&&a(i,t))return}return e(i,...s)}))},pf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},hh=(e,t)=>{const n=e._withKeys||(e._withKeys={}),r=t.join("."),i=n[r];if(i)return i;const s=t.some(o=>o==="left"||o==="right");return n[r]=(o=>{if(!("key"in o))return s?e(o):void 0;const a=zt(o.key);if(t.some(l=>l===a||pf[l]===a))return e(o)})},mf=de({patchProp:af},zu);let ao;function gf(){return ao||(ao=gu(mf))}const bf=((...e)=>{const t=gf().createApp(...e),{mount:n}=t;return t.mount=r=>{const i=yf(r);if(!i)return;const s=t._component;!H(s)&&!s.render&&!s.template&&(s.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,vf(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},t});function vf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function yf(e){return ae(e)?document.querySelector(e):e}const wf="modulepreload",_f=function(e,t){return new URL(e,t).href},lo={},Tn=function(t,n,r){let i=Promise.resolve();if(n&&n.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");i=o(n.map(c=>{if(c=_f(c,r),c in lo)return;lo[c]=!0;const h=c.endsWith(".css"),m=h?'[rel="stylesheet"]':"";if(!!r)for(let v=a.length-1;v>=0;v--){const P=a[v];if(P.href===c&&(!h||P.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${m}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":wf,h||(g.as="script"),g.crossOrigin="",g.href=c,u&&g.setAttribute("nonce",u),document.head.appendChild(g),h)return new Promise((v,P)=>{g.addEventListener("load",v),g.addEventListener("error",()=>P(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},xf={"The template has unsaved changes. Close anyway?":"Le modèle a des modifications non enregistrées. Fermer quand même ?","Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.":"Champs inconnus dans ce modèle, imprimés vides : {list}. Remplacez-les par des champs de la palette.","Show properties":"Afficher les propriétés",Properties:"Propriétés","Sample record used for the preview":"Enregistrement d'exemple utilisé pour l'aperçu","Record from the selection used for the preview (the first 20)":"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)","Record from the database used for the preview (the first 10)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)",Close:"Fermer",Back:"Retour",Label:"Étiquette","Edit the label":"Édition de l'étiquette",Sheet:"Planche","Preview of the full sheet":"Aperçu de la planche complète","Filled preview":"Aperçu rempli","Show sample values":"Afficher les valeurs d'exemple",Fields:"Champs","Show field names":"Afficher les noms des champs","Template editor":"Éditeur de modèles",Editor:"Éditeur","Print labels from a selection":"Imprimer des étiquettes à partir d'une sélection","Print labels":"Imprimer des étiquettes","Previous record":"Enregistrement précédent","Next record":"Enregistrement suivant","Record {i}/{n} · {title}":"Fiche {i}/{n} · {title}","Sample {i}/{n} · {title}":"Exemple {i}/{n} · {title}","Undo (Ctrl Z)":"Annuler (Ctrl Z)","Redo (Shift Ctrl Z)":"Rétablir (Maj Ctrl Z)","Print a test sheet with the sample records (Ctrl P)":"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)","Test sheet":"Planche d'essai","Show / hide properties":"Afficher / masquer les propriétés","The current template has unsaved changes. Continue anyway?":"Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?","{name} (copy)":"{name} (copie)","Permanently delete the template “{name}”?":"Supprimer définitivement le modèle « {name} » ?","Template deleted from the library (it stays open, unsaved)":"Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)","Template “{name}” opened":"Modèle « {name} » ouvert","Template: open, save, rename…":"Modèle : ouvrir, enregistrer, renommer…","Unsaved changes":"Modifications non enregistrées",Save:"Enregistrer","Save as…":"Enregistrer sous…","Shift Ctrl S":"Maj Ctrl S","Rename…":"Renommer…","Duplicate into my templates…":"Dupliquer dans mes modèles…","Delete from the library":"Supprimer de la bibliothèque","Open a template…":"Ouvrir un modèle…","New template":"Nouveau modèle","Load a JSON file…":"Charger un fichier JSON…","Export as a JSON file":"Exporter en fichier JSON","Read-only shared template: “Save” will create a copy in your templates.":"Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.","Save template":"Enregistrer le modèle","Rename template":"Renommer le modèle","This shared template cannot be edited: the new name will apply to your copy when you save.":"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.",Cancel:"Annuler",Rename:"Renommer","Open a template":"Ouvrir un modèle",Open:"Ouvrir","My templates":"Mes modèles","Visible only to you":"Visible par vous seul·e","Shared · {scope}":"Partagé · {scope}","Template name":"Nom du modèle","Save to":"Enregistrer dans",Group:"Groupe","Shared templates ({names}) are managed by administrators.":"Les modèles partagés ({names}) sont gérés par les administratrices.",Choose:"Choisir","Shared templates":"Modèles partagés","Defined by administrators, for your group or for the whole institution":"Définis par les administratrices, pour votre groupe ou pour tout l'établissement","Your personal templates, which you can edit":"Vos modèles personnels, que vous pouvez modifier","Load a file":"Charger un fichier","A template you received or exported, in .json format":"Un modèle reçu ou exporté, au format .json","Group {code}":"Groupe {code}","Custom paper":"Papier perso.","{paper} landscape":"{paper} paysage","“{name}” added to My templates":"« {name} » ajouté à Mes modèles","Delete the template “{name}”? This cannot be undone.":"Supprimer le modèle « {name} » ? Cette action est définitive.","Template deleted":"Modèle supprimé","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","Filter templates by name":"Filtrer les modèles par nom","{size} · {paper} · {per} per sheet":"{size} · {paper} · {per} par planche","Duplicate into my templates to adapt it":"Dupliquer dans mes modèles pour l'adapter",Duplicate:"Dupliquer",Delete:"Supprimer","Create a template":"Créer un modèle","Opens the editor with a blank template":"Ouvre l'éditeur avec un modèle vierge","No template matches this filter.":"Aucun modèle ne correspond à ce filtre.","No template in this category yet.":"Aucun modèle dans cette catégorie pour le moment.","Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.":"Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter.","Administrator mode is on: you can rename or delete them.":"Mode administratrice actif : vous pouvez les renommer ou les supprimer.","Drop a template file here":"Déposez un fichier de modèle ici","or <u>choose a file</u> on your computer (.json)":"ou <u>choisissez un fichier</u> sur votre ordinateur (.json)",File:"Fichier","{size} · {paper} · {per} per sheet · {n} element":"{size} · {paper} · {per} par planche · {n} éléments","{size} · {paper} · {per} per sheet · {n} elements":"{size} · {paper} · {per} par planche · {n} éléments","{action} this template":"{action} ce modèle","Save to My templates":"Enregistrer dans Mes modèles","Choose another file":"Choisir un autre fichier","Horizontal or vertical line":"Trait horizontal ou vertical","Frame, coloured background":"Cadre, fond de couleur","“{name}”: only the JPEG format is accepted.":"« {name} » : seul le format JPEG est accepté.","“{name}” is {kb} KB: the maximum is 200 KB.":"« {name} » pèse {kb} Ko : 200 Ko maximum.","“{name}” is not a real JPEG file.":"« {name} » n'est pas un vrai fichier JPEG.","“{name}” cannot be read.":"« {name} » est illisible.","Collapse / expand all":"Tout replier / déplier","Search for a field or a value":"Rechercher un champ ou une valeur",Clear:"Effacer","Drag onto the label — double-click or Enter to add at the centre":"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre","Field already on the label":"Champ déjà présent","No field matches “{q}”.":"Aucun champ ne correspond à « {q} ».","Drop an image":"Déposer une image","JPEG only, 200 KB maximum":"JPEG uniquement, 200 Ko maximum","{name} — drag onto the label":"{name} — glisser sur l'étiquette","Remove the image (and its occurrences on the label)":"Retirer l'image (et ses occurrences sur l'étiquette)","Drag a field onto the label, or double-click to add it at the centre.":"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.","Units: millimetres":"Unités : millimètres","Drag a field from the list on the left to place it on the label":"Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette","Show the grid":"Afficher la grille","Snap to grid (hold Alt while moving to ignore it)":"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)","Grid step":"Pas de la grille","Alignment guides":"Repères d'alignement","{n} elements · {w} × {h} mm":"{n} éléments · {w} × {h} mm","Elements extending beyond the safety margin":"Éléments qui dépassent la marge de sécurité","{n} outside the margin":"{n} hors marge",Element:"Élément","Collapse the panel":"Replier le panneau","Close (Esc)":"Fermer (Échap)",None:"Aucune","No colour":"Aucune couleur",Contain:"Contenir","Whole image, proportions kept":"Image entière, proportions gardées",Fill:"Remplir","Fills the box, proportions kept (crops)":"Remplit la zone, proportions gardées (rogne)",Stretch:"Étirer","Fills the box by distorting the image":"Remplit la zone en déformant","In this template":"Dans ce modèle","e.g. “OA”, “Dep.”":"ex. « OA », « Dép. »","e.g. “INV-”":"ex. « INV- »","e.g. “https://…”":"ex. « https://… »","Text placed before the value":"Texte placé avant la valeur","Fixed text encoded before the value, in the barcode":"Texte figé codé avant la valeur, dans le code-barres","Fixed text encoded before the value, for example the start of a web address":"Texte figé codé avant la valeur, par exemple le début d'une adresse web",Text:"Texte",Barcode:"Code-barres",QR:"QR","Align left":"Aligner à gauche",Centre:"Centrer","Align right":"Aligner à droite",Justify:"Justifier","At the top":"En haut","In the middle":"Au milieu","At the bottom":"En bas","Wrap lines":"Retour à la ligne","One line, truncated":"Une ligne, tronquée","Shrink to fit (multi-line)":"Réduire pour tenir (multiligne)","One line, shrunk to fit":"Une ligne, réduite pour tenir",Solid:"Plein",Dashed:"Tirets",Dotted:"Points","Centre horizontally":"Centrer horizontalement","Align top":"Aligner en haut","Centre vertically":"Centrer verticalement","Align bottom":"Aligner en bas","Align left on the label":"Aligner à gauche sur l'étiquette","Centre horizontally on the label":"Centrer horizontalement sur l'étiquette","Align right on the label":"Aligner à droite sur l'étiquette","Align top on the label":"Aligner en haut sur l'étiquette","Centre vertically on the label":"Centrer verticalement sur l'étiquette","Align bottom on the label":"Aligner en bas sur l'étiquette","No element selected":"Aucun élément sélectionné","Click an element on the label, or draw a frame to select several.":"Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.","{key} selects everything.":"{key} sélectionne tout.","{n} elements":"{n} éléments","Multiple selection":"Sélection multiple","Duplicate (Ctrl D)":"Dupliquer (Ctrl D)","Delete (Del)":"Supprimer (Suppr)","Align and distribute":"Aligner et répartir","Distribute horizontally (3 elements or more)":"Répartir horizontalement (3 éléments ou plus)","Distribute vertically (3 elements or more)":"Répartir verticalement (3 éléments ou plus)","Aligned to the bounds of the selection":"Alignement sur l'emprise de la sélection",Position:"Position","Text box":"Zone de texte","QR code":"QR code",Line:"Ligne",Rectangle:"Rectangle",Image:"Image","Bring to front":"Premier plan","Send to back":"Arrière-plan",Content:"Contenu",Source:"Source","Enter the text":"Saisissez le texte",Prefix:"Préfixe",Rendering:"Rendu","Position and size":"Position et taille","Horizontal position":"Position horizontale","Vertical position":"Position verticale",W:"L",H:"H",Width:"Largeur",Height:"Hauteur",Lock:"Verrouiller",Hide:"Masquer","Text under the code":"Texte sous le code",Typography:"Typographie",Font:"Police",Size:"Corps","Size in points":"Taille en points",Weight:"Graisse","Lead.":"Interl.","Leading (multiple of the font size)":"Interlignage (multiple du corps)","Track.":"Appr.","Tracking (letter spacing)":"Approche (espacement des lettres)",Italic:"Italique",Uppercase:"Majuscules",Overflow:"Débordement",Code:"Code","Show the value under the code":"Afficher la valeur sous le code",Colour:"Couleur","Simulated rendering: stable pattern derived from the value, not readable by a scanner.":"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",Stroke:"Trait","Thick.":"Ép.","Stroke thickness":"Épaisseur du trait","Stroke style":"Style du trait",Background:"Fond",Corners:"Coins","The line follows the longer side of its box: horizontal if the box is wider than it is tall.":"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.","Image fit":"Ajustement",Box:"Zone",Padding:"Marge","Inner padding":"Marge intérieure","Corner radius":"Rayon des coins",Border:"Bord.","Border thickness":"Épaisseur de la bordure",Template:"Modèle",Name:"Nom","Label size":"Format de l'étiquette",Preset:"Prédéfini","{name} (rotated)":"{name} (pivoté)","Custom size":"Personnalisé","Swap width and height":"Permuter largeur et hauteur","From {min} to {max} mm (full A3 page).":"De {min} à {max} mm (pleine page A3).",Appearance:"Apparence","Rounded corners":"Coins arrondis","Show the cut border":"Afficher la bordure de coupe","Safety margin":"Marge de sécurité",Margin:"Marge","Show the margin (dotted line)":"Afficher la marge (pointillés)","{n} element extends beyond the safety margin; trimming may crop it.":"{n} élément dépasse la marge de sécurité ; le massicotage risque de le rogner.","{n} elements extend beyond the safety margin; trimming may crop them.":"{n} éléments dépassent la marge de sécurité ; le massicotage risque de les rogner.","Inner area where content is safe from cutting tolerances.":"Zone intérieure où le contenu est à l'abri des tolérances de découpe.","Layers ({n})":"Calques ({n})",Unlock:"Déverrouiller",Show:"Afficher","The label is empty.":"L'étiquette est vide.",Custom:"Perso.",Portrait:"Portrait",Landscape:"Paysage","In sequence":"À la suite","Records one after another, each repeated by the number of copies":"Enregistrements successifs, chacun répété selon le nombre de copies","One sheet per record":"Une planche par enreg.","Each record fills a whole sheet":"Chaque enregistrement remplit une planche entière","Some labels fall outside the paper (in red in the preview).":"Des étiquettes sortent du papier (en rouge dans l'aperçu).","The grid overflows the margins in width and in height.":"La grille déborde des marges en largeur et en hauteur.","The grid overflows the margins in width.":"La grille déborde des marges en largeur.","The grid overflows the margins in height.":"La grille déborde des marges en hauteur.","Reduce the grid, the margins or the spacing.":"Réduisez la grille, les marges ou l'espacement.","Footprint {w} × {h} mm of {aw} × {ah} mm usable":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles","Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles · calcul automatique","{labels} on {sheets}":"{labels} sur {sheets}","<strong>{n}</strong> label":"<strong>{n}</strong> étiquette","<strong>{n}</strong> labels":"<strong>{n}</strong> étiquettes","<strong>{n}</strong> sheet":"<strong>{n}</strong> planche","<strong>{n}</strong> sheets":"<strong>{n}</strong> planches",Paper:"Papier","Paper width":"Largeur du papier","Paper height":"Hauteur du papier","The “Print labels” screen will then offer A5, A4 or A3":"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3","Allow choosing the paper when printing":"Laisser choisir le papier à l'impression","Sheet margins":"Marges de la planche",Top:"Haut",Bottom:"Bas",Left:"Gauche",Right:"Droite","Even out the margins to centre the grid of labels":"Répartir les marges pour centrer la grille d'étiquettes","Centre the grid on the page":"Centrer la grille sur la page",Spacing:"Espacements","Horiz.":"Horiz.","Vert.":"Vert.","Space between columns":"Espace entre colonnes","Space between rows":"Espace entre lignes",Grid:"Grille","Force the number of columns and rows":"Forcer le nombre de colonnes et de lignes",Cols:"Col.",Rows:"Lignes","= {n} labels per sheet":"= {n} étiquettes par planche","No label fits in the usable area.":"Aucune étiquette ne tient dans la zone utile.","Fill order":"Remplissage",Copies:"Copies","Number of labels per record":"Nombre d'étiquettes par enregistrement","1st cell":"1re case","First free cell on a partly used sheet":"Première case libre sur une planche entamée","Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.":"Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges.","Records ({n}/{total})":"Enregistrements ({n}/{total})","Select all":"Tous","Select none":"Aucun","Print the sheet":"Imprimer la planche","In the print dialog: 100% scale, no margins or headers.":"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.","The template could not be renamed.":"Le modèle n'a pas pu être renommé.","The template could not be deleted.":"Le modèle n'a pas pu être supprimé.","The template could not be duplicated.":"Le modèle n'a pas pu être dupliqué.","The new template could not be created.":"Le nouveau modèle n'a pas pu être créé.","The image could not be added.":"L'image n'a pas pu être ajoutée.","This template was changed by someone else since you opened it. Save your version under another name.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture. Enregistrez votre version sous un autre nom.","This template was changed by someone else since you opened it: open it again before renaming it.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture : rouvrez-le avant de le renommer.","Loading the fields…":"Chargement des champs…","The fields could not be loaded: {message}":"Les champs n'ont pas pu être chargés : {message}"},Sf={"{n} label":"{n} étiquette","{n} labels":"{n} étiquettes","{n} page":"{n} page","{n} pages":"{n} pages","{n} sheet":"{n} planche","{n} sheets":"{n} planches","{n} record":"{n} fiche","{n} records":"{n} fiches","{n} result":"{n} résultat","{n} results":"{n} résultats","Print labels":"Imprimer des étiquettes","Label editor":"Éditeur d'étiquettes","labelStudio configuration":"Configuration de labelStudio","labelStudio installation":"Installation de labelStudio",Labels:"Étiquettes","Plugin version older than the database: template editing disabled":"Version du plugin antérieure à la base : modification des modèles désactivée","Preparing the selection…":"Préparation de la sélection…","PDF ready: {labels}, {pages}":"PDF prêt : {labels}, {pages}","Printing failed":"L'impression a échoué","Preparing…":"Préparation…","Queued ({n})…":"En attente ({n})…","Queued…":"En attente…","Producing the PDF… {n}%":"Production du PDF… {n} %","{label} (simulation)":"{label} (simulation)","Create or edit label templates":"Créer ou modifier des modèles d'étiquettes","Template editor":"Éditeur de modèles","Choose a label template for the {n} record of the set.":"Choisissez un modèle d'étiquette pour les {n} fiche de l'ensemble.","Choose a label template for the {n} records of the set.":"Choisissez un modèle d'étiquette pour les {n} fiches de l'ensemble.","Choose a label template for the {n} result of the search.":"Choisissez un modèle d'étiquette pour les {n} résultat de la recherche.","Choose a label template for the {n} results of the search.":"Choisissez un modèle d'étiquette pour les {n} résultats de la recherche.","The preview shows the first record.":"L'aperçu montre la première fiche.","This template no longer exists. Choose another one.":"Ce modèle n'existe plus. Choisissez-en un autre.","No label template for records of type {types}.":"Aucun modèle d'étiquette pour les fiches de type {types}.","No label template for the records of this table.":"Aucun modèle d'étiquette pour les fiches de cette table.","Create a first template in the editor.":"Créez un premier modèle dans l'éditeur.","Ask a labelStudio administrator to create a template or to share one with you.":"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.","Create a template":"Créer un modèle",Use:"Utiliser","Change template":"Changer de modèle","Label {w} × {h} mm · {n} per {paper} sheet":"Étiquette {w} × {h} mm · {n} par planche {paper}","Copies per record":"Copies par fiche","Fewer copies":"Moins","More copies":"Plus",Paper:"Papier","My sheet is already partly used":"Ma planche est déjà entamée","Click the first free cell, here or on the preview.":"Cliquez sur la première case libre, ici ou sur l'aperçu.","Cell {n}":"Case {n}","Printing starts at cell {cell} ({n} cell left blank).":"Impression à partir de la case {cell} ({n} case laissée vierge).","Printing starts at cell {cell} ({n} cells left blank).":"Impression à partir de la case {cell} ({n} cases laissées vierges).","This template does not fit on this paper.":"Ce modèle ne tient pas sur ce papier.","Reading records… {done} / {total}":"Lecture des fiches… {done} / {total}","{n} record of another type will not be printed.":"{n} fiche d'un autre type ne sera pas imprimée.","{n} records of another type will not be printed.":"{n} fiches d'un autre type ne seront pas imprimées.","on {sheets} of {paper}":"sur {sheets} {paper}",Print:"Imprimer","Download the PDF":"Télécharger le PDF","When printing: 100% scale, no margins.":"À l'impression : échelle 100 %, sans marges.","The PDF opens in a new tab: print it at 100%, without fit-to-page.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.","Edit this template":"Modifier ce modèle",Shared:"Partagés","My templates":"Mes modèles",File:"Fichier","{w} × {h} mm · {n} per {paper} sheet":"{w} × {h} mm · {n} par planche {paper}","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","PDF generation failed":"La génération du PDF a échoué","Labels to generate":"Étiquettes à générer","No personal template on this tablet.":"Aucun modèle personnel sur cette tablette.","No template.":"Aucun modèle.","Choose a template file":"Choisir un fichier de modèle",".json file exported from the editor on a computer":"Fichier .json exporté depuis l'éditeur sur ordinateur","Save to My templates":"Enregistrer dans Mes modèles","Sheet already partly used":"Planche déjà entamée","First free cell":"Première case libre","Previous cell":"Case précédente","Next cell":"Case suivante","You can also tap the cell in the preview.":"Vous pouvez aussi toucher la case dans l'aperçu.","Choose a template.":"Choisissez un modèle.","Generating…":"Génération en cours…","Generate the PDF":"Générer le PDF",Record:"Fiche","New group":"Nouveau groupe","Configuration saved":"Configuration enregistrée","Demo: nothing is saved":"Démonstration : rien n'est enregistré",Configuration:"Configuration",Installation:"Installation",Close:"Fermer","Demo: simulated catalogue (the real catalogue is computed by the plugin).":"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).","Fields offered in the editor":"Champs proposés dans l'éditeur",Table:"Table",Type:"Type","All types":"Tous les types","Search for a field":"Rechercher un champ","{n} / {total} fields offered":"{n} / {total} champs proposés","The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.":"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.","The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.":"Les groupes sont ceux de la palette de l'éditeur. Pour ranger un champ, faites-le glisser par sa poignée, dans son groupe ou vers un autre ; au clavier, flèches haut et bas sur la poignée. Un groupe vide n'est pas enregistré.","Loading…":"Chargement…","Group name":"Nom du groupe","Check all":"Tout cocher","Uncheck all":"Tout décocher","Move group up":"Monter le groupe","Move group down":"Descendre le groupe","Remove this empty group":"Retirer ce groupe vide","Offered in the editor":"Proposé dans l'éditeur","Hidden in the editor":"Masqué dans l'éditeur",added:"ajouté","Drag to move (or up and down arrows)":"Glisser pour déplacer (ou flèches haut et bas)","Move the field":"Déplacer le champ","Empty group: drag fields here.":"Groupe vide : faites glisser des champs ici.","Add a group":"Ajouter un groupe",Settings:"Réglages","Every print job produces a PDF on the server (recommended)":"Toute impression produit un PDF sur le serveur (recommandé)","A single sheet is printed by the browser":"Une planche seule s'imprime par le navigateur","Open labelStudio on top of the CollectiveAccess page":"Ouvrir labelStudio par-dessus la page de CollectiveAccess","Open labelStudio in a new tab":"Ouvrir labelStudio dans un nouvel onglet",Save:"Enregistrer","Tables installed and up to date.":"Tables installées et à jour.","The PDF engine works.":"Le moteur PDF fonctionne.","in service":"en service","not found":"introuvable",misconfigured:"mal configuré","unsupported version":"version non prise en charge","failing its test run":"en échec à l'essai","wkhtmltopdfPath setting":"réglage wkhtmltopdfPath","Providence external_applications.conf":"external_applications.conf de Providence","server PATH":"PATH du serveur","Demo: simulated state, no action is sent to the server.":"Démonstration : état simulé, aucune action n'est envoyée au serveur.","labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.":"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.","Label printing is not available on this server. Contact the CollectiveAccess administrator.":"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.","labelStudio tables":"Tables de labelStudio","Update labelStudio":"Mettre à jour labelStudio","Install labelStudio":"Installer labelStudio","Migration {n} · {name}":"Migration {n} · {name}","Table to create: {name}":"Table à créer : {name}","Installing…":"Installation en cours…",Update:"Mettre à jour",Install:"Installer","Schema version:":"Version du schéma :","(newer than plugin {version}: template editing disabled)":"(plus récente que le plugin {version} : modification des modèles désactivée)","No.":"N°",Migration:"Migration","Applied on":"Appliquée le",By:"Par","PDF engine":"Moteur PDF",State:"État",Program:"Programme",Version:"Version",Reason:"Raison","with patched Qt":"avec Qt patché","without patched Qt":"sans Qt patché","labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.":"labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple {command}), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.","Path to wkhtmltopdf (wkhtmltopdfPath)":"Chemin de wkhtmltopdf (wkhtmltopdfPath)","Checking…":"Vérification…","Check again":"Vérifier de nouveau","Sheet {i} of {total} · {n} label":"Planche {i} sur {total} · {n} étiquette","Sheet {i} of {total} · {n} labels":"Planche {i} sur {total} · {n} étiquettes","Start printing at this cell":"Commencer l'impression à cette case","+ {n} sheet not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","+ {n} sheets not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","No label fits on the sheet.":"Aucune étiquette ne tient sur la planche.","Reduce the margins or the spacing, choose a larger paper, or force the grid.":"Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille.","Sheet {n}":"Planche {n}","Cell already used — click to start here":"Case déjà utilisée — cliquer pour commencer ici","Click to start printing at this cell":"Cliquer pour commencer l'impression à cette case",used:"utilisée","+ {n} sheet not shown — it will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","+ {n} sheets not shown — they will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","per sheet":"par planche","Paper {w} × {h} mm":"Papier {w} × {h} mm",Overflow:"Débordement",Set:"Ensemble",Search:"Recherche","Demo settings":"Réglages de démonstration",Demo:"Démo",admin:"admin","Simulation (demo)":"Simulation (démonstration)","Coming from":"Arrivée depuis","I am an administrator":"Je suis administratrice","The administrator can save, rename or delete shared templates (region, national).":"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).","{n}%":"{n} %","Zoom out (Ctrl −)":"Zoom arrière (Ctrl −)","Zoom (Ctrl + wheel)":"Zoom (Ctrl + molette)","Zoom in (Ctrl +)":"Zoom avant (Ctrl +)","Fit to screen (Ctrl 0)":"Ajuster à l'écran (Ctrl 0)",Fit:"Ajuster","100% = actual size (Ctrl 1)":"100 % = taille réelle (Ctrl 1)","Actual size":"Taille réelle","The records could not be read: {message}":"Les fiches n'ont pas pu être lues : {message}","The browser blocked the new tab.":"Le navigateur a bloqué le nouvel onglet.","Open the PDF":"Ouvrir le PDF","Cancel printing":"Annuler l'impression","The changes to the fields have not been saved. Discard them?":"Les modifications des champs ne sont pas enregistrées. Les abandonner ?","Cancelling…":"Annulation…","The configuration could not be read: {message}":"La configuration n'a pas pu être lue : {message}","The fields could not be read: {message}":"Les champs n'ont pas pu être lus : {message}"},Cf={Number:"Numéro",Record:"Fiche","label-{slug}.json":"etiquette-{slug}.json","label-template.json":"etiquette-modele.json","Template exported":"Modèle exporté","Template “{name}” loaded from the file":"Modèle « {name} » chargé depuis le fichier","Test sheet ready: {labels} label(s), {pages} page(s)":"Planche d'essai prête : {labels} étiquette(s), {pages} page(s)","Printing the test sheet failed":"L'impression de la planche d'essai a échoué","Template “{name}” saved":"Modèle « {name} » enregistré","Configuration is reserved for labelStudio administrators":"La configuration est réservée aux administrateurs de labelStudio","Templates can only be edited on a computer":"La modification des modèles se fait sur ordinateur","You are not allowed to edit templates":"Vous n'avez pas le droit de modifier les modèles","Your CollectiveAccess session has expired: please log in again.":"Votre session CollectiveAccess a expiré : reconnectez-vous.","Plugin API unavailable (demo).":"API du plugin indisponible (démonstration).","The server is not responding.":"Le serveur ne répond pas.","Server error.":"Erreur du serveur.","My group":"Mon groupe",Group:"Groupe","all members of the group":"tous les membres du groupe","Whole database":"Toute la base","All users":"Tous les utilisateurs","My templates":"Mes modèles",Personal:"Personnel",File:"Fichier","Saving is not allowed in this space":"Enregistrement non autorisé dans cet espace","{name} (copy)":"{name} (copie)","No file.":"Aucun fichier.","“{file}” is not a JSON file. Choose a template exported from the editor (.json).":"« {file} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).","File too large (5 MB maximum).":"Fichier trop volumineux (5 Mo au maximum).","“{file}” cannot be read: its content is not valid JSON.":"« {file} » est illisible : le contenu n'est pas du JSON valide.","“{file}” is not a label template: label format or list of elements missing.":"« {file} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.","Printing cancelled.":"Impression annulée.","The PDF could not be produced.":"La production du PDF a échoué.","labels.pdf":"etiquettes.pdf",Labels:"Étiquettes","The labels could not be rendered.":"Le rendu des étiquettes a échoué.","Back to the record":"Retour à la fiche",Selection:"Sélection","Back to the results":"Retour aux résultats",Set:"Ensemble","Back to the set":"Retour à l'ensemble",Search:"Recherche",Close:"Fermer","Free text":"Texte libre",Line:"Ligne","Image · {name}":"Image · {name}","Image · untitled":"Image · sans nom",Rectangle:"Rectangle","Barcode · {source}":"Code-barres · {source}","QR · {source}":"QR · {source}","Invalid template":"Modèle invalide","Untitled template":"Modèle sans nom",Background:"Fond","Label 70 x 37":"Etiquette 70 x 37",Other:"Autres","Today’s date":"Date du jour",Barcode:"Code-barres","QR code":"QR code","no. {id}":"n° {id}","no record":"aucune fiche","Entered text":"Texte saisi","300 · Light":"300 · Léger","400 · Regular":"400 · Normal","500 · Medium":"500 · Moyen","600 · Semi-bold":"600 · Demi-gras","700 · Bold":"700 · Gras","800 · Extra-bold":"800 · Extra-gras","38 × 99.1 mm":"38 × 99,1 mm","63.5 × 38.1 mm":"63,5 × 38,1 mm","99.1 × 38.1 mm":"99,1 × 38,1 mm","Something went wrong.":"Une erreur est survenue.","An unexpected error occurred. If it happens again, reload the page.":"Une erreur inattendue est survenue. Si elle se reproduit, rechargez la page.","The template library could not be loaded: {message}":"La bibliothèque de modèles n'a pas pu être chargée : {message}","This screen could not be loaded.":"Cet écran n'a pas pu être chargé.","Reload the page":"Recharger la page",Retry:"Réessayer","The template could not be saved.":"Le modèle n'a pas pu être enregistré.","unknown error":"erreur inconnue","The PDF took too long to produce: the job was stopped.":"La production du PDF a pris trop de temps : le travail a été arrêté.","The cancellation could not be confirmed: the PDF may still be produced on the server.":"L'annulation n'a pas pu être confirmée : le PDF est peut-être encore produit sur le serveur.","The print job has been waiting in the server queue for too long: it is no longer followed here.":"Le travail d'impression attend depuis trop longtemps dans la file du serveur : il n'est plus suivi ici."},Mf={...Cf,...Sf,...xf},Qa={fr:Mf};function co(){const e=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,n=(typeof location<"u"?new URLSearchParams(location.search).get("lang"):null)||e&&e.locale||typeof navigator<"u"&&navigator.language||"en";return String(n).slice(0,2).toLowerCase()}const ir=Qa[co()]?co():"en",Tf={fr:"fr-FR",en:"en-GB"}[ir]||"en-GB",uo=Qa[ir]||{};function _(e,t=null){let n=Object.prototype.hasOwnProperty.call(uo,e)?uo[e]:e;return t&&(n=n.replace(/\{(\w+)\}/g,(r,i)=>i in t?String(t[i]):r)),n}function ph(e,t,n,r=null){return _(n===1||n===0&&ir==="fr"?e:t,{n,...r||{}})}typeof document<"u"&&(document.documentElement.lang=ir);const Ef=[],Af=e=>null,Pf={},fo=null,mh=e=>null,Lf=null,gh={schema:{},engine:{},rights:{},pluginVersion:""},bh=[],vh=()=>[],kf=be({admin:!1}),ki={id:"au",label:_("Other"),icon:"shapes",fields:[{key:"today",label:_("Today’s date"),kind:"date"},{key:"free",label:_("Free text"),kind:"free"},{key:"barcode",label:_("Barcode"),kind:"barcode"},{key:"qr",label:_("QR code"),kind:"qr"},{key:"line",label:_("Line"),kind:"line"},{key:"rect",label:_("Rectangle"),kind:"rect"}]},Rf=Object.fromEntries(ki.fields.map(e=>[e.key,e])),Ja=e=>Rf[e]||Af();function Ya(e){return Ja(e)?.label||e}function Xa(){return new Date().toLocaleDateString(Tf)}function yh(e,t){return e==="today"?Xa():e==="free"?_("Entered text"):t?.[e]??""}const wh=e=>e&&(e._title||e._id!=null)?e._title||_("no. {id}",{id:e._id}):_("no record");let Of=0;const ns=()=>"e"+Date.now().toString(36)+(Of++).toString(36),Za={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},el={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},tl={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},Rn={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function vt(e){return{id:ns(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...Za},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...el}}}function _h(e){const t=Ja(e),n=t?.kind||"text";let r;switch(n){case"barcode":r=vt("barcode"),Object.assign(r,{source:fo,w:44,h:11}),r.style.size=5.5,r.style.font="plex-mono",r.style.align="center",r.style.padding=0;break;case"qr":r=vt("qr"),Object.assign(r,{source:fo,w:14,h:14}),r.style.padding=0;break;case"line":r=vt("line"),Object.assign(r,{w:30,h:1});break;case"rect":r=vt("rect"),Object.assign(r,{w:24,h:12});break;case"free":r=vt("text"),Object.assign(r,{source:"free",text:_("Free text"),w:26,h:5});break;default:r=vt("text"),Object.assign(r,{source:e,w:t?.w??30,h:t?.h??5})}return r}function xh(e,t=null){if(e.name)return e.name;if(e.type==="line")return _("Line");if(e.type==="image")return e.fileName?_("Image · {name}",{name:e.fileName}):_("Image · untitled");if(e.type==="rect")return _("Rectangle");const n=e.source==="free"?(e.text||_("Free text")).slice(0,24):t&&t[e.source]&&t[e.source].label||Ya(e.source);return e.type==="barcode"?_("Barcode · {source}",{source:n}):e.type==="qr"?_("QR · {source}",{source:n}):n}function If(e){const t=vt(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...Za,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...el,...e.shape||{}}}}const Bf={global:"national",group:"region",user:"personal"},nl={national:"global",region:"group",personal:"user",file:"user"},Nf=Object.keys(nl),rs=e=>nl[e]||"user",rl=e=>Bf[e]||"personal",Df=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,il=["free","today","input"],sl=e=>typeof e=="string"&&Df.test(e),ol=e=>typeof e=="string"&&!1;function nn(e){if(!e||typeof e!="object"||!e.label)throw new Error(_("Invalid template"));const t=e.schemaVersion===2,n=e.sheet||{},r=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},i=(e.elements||[]).map(If);for(const s of i){if(typeof s.source=="string"&&s.source.startsWith("t_")){const o=s.source.slice(2),a=r[s.source];a?.demo!==!1&&(a?a.template==="demo:"+o:ol(o))&&(delete r[s.source],s.source=o)}[0,90,180,270].includes(s.rotation)||(s.rotation=0)}return{schemaVersion:2,id:e.id||null,scope:Nf.includes(e.scope)?e.scope:t&&e.scope?rl(e.scope):null,group:e.group||null,name:e.name||_("Untitled template"),description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(s=>typeof s=="string"):[],fields:r,label:{...tl,...e.label},elements:i,images:Array.isArray(e.images)?e.images.filter(s=>s&&s.id&&s.src):[],sheet:{...Rn,...n,custom:{...Rn.custom,...n.custom||{}},margins:{...Rn.margins,...n.margins||{}},gap:{...Rn.gap,...n.gap||{}}},origin:e.origin||null}}function Sh(e){const t=new Set;for(const n of e.elements||[])!n.source||il.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function is(e){const t={},n=(e.elements||[]).map(r=>{const i=JSON.parse(JSON.stringify(r));for(const s of Object.keys(i))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(s)||delete i[s];if((i.type==="line"||i.type==="rect"||i.type==="image")&&(i.source=null),ol(i.source)){const s="t_"+i.source;t[s]={label:Ya(i.source),group:"Démonstration",kind:"template",template:"demo:"+i.source},i.source=s}else i.source&&!il.includes(i.source)&&e.fields?.[i.source]&&(t[i.source]=e.fields[i.source]);return i});return{schemaVersion:2,name:e.name||_("Untitled template"),description:e.description||"",table:e.table||"",types:e.types||[],scope:rs(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(r=>({...r})),origin:e.origin||null}}function mr(e,t,n,r,i,s={},o={}){const a=vt("text");return{...a,source:e,x:t,y:n,w:r,h:i,style:{...a.style,...s},...o}}function Qn({table:e="ca_objects",keys:t=Pf,fields:n={}}={}){const r=[];t.idno&&r.push(mr(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&r.push(mr(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&r.push(mr(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const i=vt("rect");return Object.assign(i,{name:_("Background"),x:2,y:27.5,w:66,h:7.5}),Object.assign(i.shape,{fill:"#1b1f24",strokeWidth:0}),r.push(i),t.place&&r.push(mr(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),nn({table:e,name:_("Label 70 x 37"),label:{...tl},fields:n,elements:r,sheet:JSON.parse(JSON.stringify(Rn))})}const ho="labelstudio.ui.v1",k=be({template:Qn(),ui:{view:"label",mode:"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1},smartGuides:!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null}});function zf(){let e;try{e=JSON.parse(localStorage.getItem(ho)||"{}")||{}}catch{e={}}const t=k.ui;t.view=e.view==="sheet"?"sheet":"label",t.mode=e.mode==="fields"?"fields":"filled",t.grid={...t.grid,...e.grid||{}},t.smartGuides=e.smartGuides??!0,ct(()=>[t.view,t.mode,t.grid,t.smartGuides,t.panelOpen],()=>{const{view:n,mode:r,grid:i,smartGuides:s,panelOpen:o}=t;localStorage.setItem(ho,JSON.stringify({view:n,mode:r,grid:i,smartGuides:s,panelOpen:o}))},{deep:!0})}const al="labelstudio",ll=1,Gr=typeof window<"u"&&window.parent!==window;function Jn(e,t={}){if(Gr)try{window.parent.postMessage({ns:al,v:ll,type:e,...t},location.origin)}catch{}}let Ri=null;function Ch(e){Ri=e}async function Ff({refresh:e=!1,force:t=!1}={}){if(!t&&Ri&&await Ri()===!1)return!1;if(Gr)return Jn("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let r;try{r=!!window.opener&&window.opener.location.origin===location.origin}catch{r=!1}if(r)return window.close(),!0;const i=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=i,!0}function Mh(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(Gr?Jn("navigate",{url:e}):location.href=e)}function qf(){if(!Gr)return()=>{};const e=t=>{if(t.origin!==location.origin||t.source!==window.parent)return;const n=t.data;!n||n.ns!==al||n.v!==ll||n.type==="close-request"&&Ff()};return window.addEventListener("message",e),()=>window.removeEventListener("message",e)}const po=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,X=po?be({...po}):null,$=!!(X&&X.apiBase);function Th(e){X&&Object.assign(X,e)}class fn extends Error{constructor(t,n,r=0,i=null){super(n),this.code=t,this.status=r,this.details=i}}let mo=!1;function mi(){return mo||(mo=!0,Jn("session-expired")),new fn("SESSION_EXPIRED",_("Your CollectiveAccess session has expired: please log in again."),401)}async function go(e,t,{query:n=null,body:r=null}={}){if(!$)throw new fn("NOT_AVAILABLE",_("Plugin API unavailable (demo)."));let i=X.apiBase.replace(/\/$/,"")+"/"+t;if(n){const u=new URLSearchParams;for(const[h,m]of Object.entries(n))m!=null&&u.append(h,String(m));const c=u.toString();c&&(i+="?"+c)}const s={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(s["Content-Type"]="application/json",s["X-CSRF-Token"]=X.csrfToken||"");let o;try{o=await fetch(i,{method:e,headers:s,credentials:"same-origin",body:r===null?void 0:JSON.stringify(r)})}catch{throw new fn("NETWORK",_("The server is not responding."),0)}if(!(o.headers.get("Content-Type")||"").includes("application/json"))throw mi();let l;try{l=await o.json()}catch{throw mi()}if(!l||l.ok!==!0){const u=l&&l.error||{};throw u.code==="SESSION_EXPIRED"?mi():new fn(u.code||"INTERNAL",u.message||_("Server error."),o.status,u.details||null)}return{data:l.data,meta:l.meta||null,status:o.status}}const Re={get:(e,t)=>go("GET",e,{query:t}),post:(e,t)=>go("POST",e,{body:t||{}})};function jf(e,t={}){$&&Re.post("Log",{event:"client.error",data:{...t,message:String(e).slice(0,500)}}).catch(()=>{})}const Hf=()=>[],Eh=e=>String(e).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Uf(e,t,n=(r,i)=>`${r} (${i})`){const r=typeof t=="function"?t:s=>t.has(s);if(!r(e))return e;let i=2;for(;r(n(e,i));)i++;return n(e,i)}const bo="labelstudio.library.v1",Fn=fe(()=>$?(X.user&&X.user.groups||[]).filter(e=>e.member!==!1):[]),gr=fe(()=>$?Fn.value.length===1?Fn.value[0]:null:Lf),Oi={group:_("My group"),groupBadge:_("Group"),groupHint:_("all members of the group"),all:_("Whole database"),allBadge:_("Whole database"),allHint:_("All users")};function Vf(){const e={},t=X&&X.scopeLabels||{};for(const n of Object.keys(Oi))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const _t=fe(()=>$?{...Oi,...Vf()}:Oi),cl=be({myGroups:Fn,hasGroup:fe(()=>!$||Fn.value.length>0),groupCode:fe(()=>gr.value?.code||""),wording:_t,groupTitle:fe(()=>gr.value?.name?`${_t.value.group} · ${gr.value.name}`:_t.value.group),groupDetail:fe(()=>{const e=_t.value,t=gr.value;return t?.name?`${t.name}${t.code?` (${t.code})`:""} — ${e.groupHint}`:e.groupHint.charAt(0).toUpperCase()+e.groupHint.slice(1)}),sharedNames:fe(()=>{const e=_t.value;return Fn.value.length>0||!$?`${e.groupBadge.toLowerCase()}, ${e.allBadge.toLowerCase()}`:e.allBadge.toLowerCase()})}),Ah=be({national:fe(()=>({label:_t.value.all,badge:_t.value.allBadge,icon:"globe",shared:!0})),region:fe(()=>({label:_t.value.group,badge:_t.value.groupBadge,icon:"pin",shared:!0})),personal:{label:_("My templates"),badge:_("Personal"),icon:"user",shared:!1},file:{label:_("File"),badge:_("File"),icon:"file",shared:!1}}),$f={async list(){try{const e=localStorage.getItem(bo);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(bo,JSON.stringify(e))}},Ii=$f,Me=be({ready:!1,items:[]}),gi=()=>$?X.rights||{}:{editTemplates:!0,manageShared:kf.admin},Qr=e=>e==="personal"?!!gi().editTemplates:e==="region"?!!gi().manageShared&&cl.hasGroup:e==="national"?!!gi().manageShared:!1;function Jr(e){const t="s"+e.id,n=rl(e.scope),r=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},i=nn({...r,scope:e.scope});return Object.assign(i,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:i}}function ss(e,t=e.id){const n=Me.items.findIndex(r=>r.id===t);n>=0?Me.items.splice(n,1,e):Me.items.push(e)}async function Kf(e){const t=[];let n=0;for(;;){const{data:r,meta:i}=await Re.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const s of r)try{t.push(Jr(s))}catch{}if(n+=r.length,!r.length||!i||i.total==null||n>=i.total)break}return Me.items=t,Me.ready=!0,t}function ul(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}async function Wf(e=null){if($)return Kf(e);let t=await Ii.list();return t===null&&(t=Hf().map(({template:n,scope:r})=>(n.id="m"+ns(),ul(n,r))),await Ii.writeAll(t)),t=t.map(n=>n),Me.items=t.map(n=>{try{const r=n.scope||"personal";return{...n,scope:r,template:nn({...n.template,id:n.id,name:n.name,scope:r})}}catch{return null}}).filter(Boolean),Me.ready=!0,Me.items}const os=()=>$?Promise.resolve():Ii.writeAll(Me.items),je=e=>Me.items.find(t=>t.id===e)||null,Ph=e=>Me.items.filter(t=>t.scope===e);async function Yr(e,t,n=null,r=null){if(!Qr(t))throw new Error(_("Saving is not allowed in this space"));if($){const o=e.id?je(e.id):null,a=o&&o.scope===t,l={id:a?o.serverId:null,scope:rs(t),template:is({...e,scope:t})};a&&(l.revision=r??o.revision),t==="region"&&(l.groupId=n??(a?o.group?.id:null)??cl.myGroups[0]?.id??null);const{data:u}=await Re.post("TemplateSave",l),c=Jr(u);return ss(c,a?o.id:c.id),e.id=c.id,e.scope=t,c}(!e.id||e.scope!==t||!je(e.id))&&(e.id="m"+ns()),e.scope=t;const i=ul(e,t),s=Me.items.findIndex(o=>o.id===e.id);return s>=0?Me.items.splice(s,1,i):Me.items.push(i),await os(),i}async function fl(e,t,n=null){const r=je(e);if(!(!r||!Qr(r.scope))){if($){const{data:i}=await Re.post("TemplateSave",{id:r.serverId,revision:n??r.revision,scope:rs(r.scope),groupId:r.group?.id??null,template:is({...r.template,name:t})});ss(Jr(i),e);return}r.name=t,r.template.name=t,r.updatedAt=Date.now(),await os()}}async function Lh(e){const t=je(e);if(!t)return null;if($){const{data:r}=await Re.post("TemplateDuplicate",{id:t.serverId,name:Bi(_("{name} (copy)",{name:t.name}))}),i=Jr(r);return ss(i),i}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=Bi(_("{name} (copy)",{name:t.name})),Yr(n,"personal")}async function Gf(e){const t=je(e);!t||!Qr(t.scope)||($&&await Re.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Me.items=Me.items.filter(n=>n.id!==e),await os())}function Bi(e){return Uf(e,new Set(Me.items.map(t=>t.name)))}function kh(e){const t=JSON.parse(JSON.stringify(e));return t.id=null,t.name=Bi(t.name),Yr(t,"personal")}async function Rh(e){if(!e)throw new Error(_("No file."));if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(_("“{file}” is not a JSON file. Choose a template exported from the editor (.json).",{file:e.name}));if(e.size>5*1024*1024)throw new Error(_("File too large (5 MB maximum)."));let t;try{t=JSON.parse(await e.text())}catch{throw new Error(_("“{file}” cannot be read: its content is not valid JSON.",{file:e.name}))}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(_("“{file}” is not a label template: label format or list of elements missing.",{file:e.name}));const r=nn(t);return r.id=null,r.scope="file",r}const Qf={record:{kindLabel:_("Record"),back:_("Back to the record")},ids:{kindLabel:_("Selection"),back:_("Back to the results")},set:{kindLabel:_("Set"),back:_("Back to the set")},find:{kindLabel:_("Search"),back:_("Back to the results")}},F=be({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:_("Close"),title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0,recordsError:null});function vo(e){Object.assign(F,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||X.returnUrl||null,...Qf[e.kind]})}async function Jf(){if(!$)return;const e=X.context||{};try{if(e.sel)vo((await Re.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:X.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),vo((await Re.post("Selection",t)).data);const n=new URL(location.href);for(const r of["ctx","id","set_id","find_type"])n.searchParams.delete(r);n.searchParams.set("sel",F.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(F,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:_("Close")})}catch(t){F.error=t}F.ready=!0}function Yf(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function as(e){const t=e&&e.id?je(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([r])=>sl(r)&&!String(e.fields[r].template||"").startsWith("demo:")).map(([r,i])=>({key:r,definition:i}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function dl(e,t,n,r){const i=X.limits&&X.limits.recordsPerRequest||1e3,s=[];let o={},a=0;for(let l=0;l<t.length;l+=i){const{data:u}=await Re.post("Records",{table:e,ids:t.slice(l,l+i),...n});for(const c of u.records)s.push(Yf(c));o={...o,...u.fieldErrors||{}},a+=(u.missing||[]).length+(u.denied||[]).length,r&&r(Math.min(t.length,l+i))}return{records:s,errors:o,missing:a}}let Pt=null;async function Oh(e){if(!$||!e||!F.ids.length)return;const{key:t,body:n}=as(e);if(F.recordsKey===t)return;if(Pt&&Pt.key===t)return Pt.p;F.loading=!0,F.progress=0,F.recordsError=null;const r={key:t,p:null};return Pt=r,r.p=(async()=>{try{if(!n.templateId&&!n.fields.length)F.records=F.ids.map(i=>({_id:i,_type:null,_title:""}));else{const i=await dl(F.table,F.ids,n,s=>{F.progress=s});if(Pt!==r)return;F.records=i.records,F.fieldErrors=i.errors,F.missing=i.missing}F.recordsKey=t}catch(i){Pt===r&&(F.records=[],F.recordsKey=null,F.recordsError=i)}finally{Pt===r&&(F.loading=!1,Pt=null)}})(),r.p}const Xf=50,on=new Map;function Zf(e){if(!$||!e||!F.ids.length)return null;const{key:t,body:n}=as(e);return n.templateId||n.fields.length?t:null}function Ih(e){const t=Zf(e);if(!t)return{record:null,promise:Promise.resolve(null)};let n=on.get(t);if(n)on.delete(t);else{const{body:r}=as(e);n={record:null,promise:null},n.promise=dl(F.table,F.ids.slice(0,1),r).then(i=>n.record=i.records[0]||null).catch(()=>null),on.size>=Xf&&on.delete(on.keys().next().value)}return on.set(t,n),n}const hl="labelstudio.template.v1",pl="labelstudio.template.origin.v1",ml=()=>$?{user:X.user?.id??null,instance:X.apiBase}:{user:null,instance:"demo"},Fe=be({id:null,serverId:null,revision:null});function gl(){try{localStorage.setItem(pl,JSON.stringify({...ml(),id:Fe.id,serverId:Fe.serverId,revision:Fe.revision}))}catch(e){console.warn(e)}}function rn(e){Object.assign(Fe,e?{id:e.id,serverId:e.serverId??null,revision:e.revision??null}:{id:null,serverId:null,revision:null}),gl()}function ed(){try{const e=JSON.parse(localStorage.getItem(pl)||"null");return e&&typeof e=="object"?e:null}catch{return null}}function ls(e){e.id=null,e.scope!=="file"&&(e.scope=null)}function Xr(e){try{localStorage.setItem(hl,e),k.ui.savedAt=Date.now()}catch(t){console.warn(t)}gl()}function td(){try{const e=localStorage.getItem(hl),t=ed(),n=ml(),r=t&&(t.user!==n.user||t.instance!==n.instance);if(e&&!r){const i=nn(JSON.parse(e));return i.id&&t&&t.id===i.id?Object.assign(Fe,{id:t.id,serverId:t.serverId??null,revision:t.revision??null}):ls(i),k.template=i,!1}}catch(e){console.warn("Unreadable local template, default template loaded",e)}return k.template=$?Qn({table:F.table||"ca_objects",keys:{}}):Qn(),!0}function Yn(e){return Array.isArray(e)?"["+e.map(Yn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Yn(e[t])).join(",")+"}":JSON.stringify(e??null)}function bl(e){const{images:t,...n}=e;return Yn(n)}function cs(e){return Array.isArray(e)?e.map(t=>({...t})):void 0}const yo=e=>e&&typeof e=="object"?{...e,src:null}:e;function vl(e,t){return!Array.isArray(e)||!Array.isArray(t)?!Array.isArray(e)&&!Array.isArray(t):e.length!==t.length?!1:e.every((n,r)=>n?.src===t[r]?.src&&Yn(yo(n))===Yn(yo(t[r])))}const nd=200,rd=300,It=[],gn=[],wo=be({canUndo:!1,canRedo:!1});let Be=Zr(null),qn=0,bn=null;function Zr(e){const{images:t,...n}=k.template,r=e&&vl(t,e.images)?e.images:cs(t);return{json:JSON.stringify(n),images:r}}function ei(){wo.canUndo=It.length>0,wo.canRedo=gn.length>0}function sr(){clearTimeout(bn),bn=null;const e=Zr(Be);e.json===Be.json&&e.images===Be.images||(It.push(Be),It.length>nd&&It.shift(),gn.length=0,Be=e,Xr(JSON.stringify(k.template)),ei())}function id(){Be=Zr(null),ei(),ct(()=>k.template,()=>{qn||(clearTimeout(bn),bn=setTimeout(sr,rd))},{deep:!0})}function Bh(){qn++}function Nh(){qn=Math.max(0,qn-1),qn||sr()}function yl(){clearTimeout(bn),bn=null,It.length=0,gn.length=0,Be=Zr(null),Xr(JSON.stringify(k.template)),ei()}function wl(e){const t=JSON.parse(e.json);e.images&&(t.images=cs(e.images)),k.template=t,Xr(JSON.stringify(t));const n=new Set(k.template.elements.map(r=>r.id));k.ui.selected=k.ui.selected.filter(r=>n.has(r)),ei()}function Dh(){sr(),It.length&&(gn.push(Be),Be=It.pop(),wl(Be))}function zh(){sr(),gn.length&&(It.push(Be),Be=gn.pop(),wl(Be))}const _o=["flag","box","shapes","pin","layers"],ge=be({table:null,type:null,fields:[],loaded:!1,loading:!1,error:null});let br=0,Kt=null;function us(e,t=null,{force:n=!1}={}){if(!$||!e)return Promise.resolve();if(t=t||null,Kt&&Kt.table===e&&Kt.type===t)return Kt.promise;if(!n&&!Kt&&ge.loaded&&ge.table===e&&ge.type===t)return Promise.resolve();const r=++br;ge.loading=!0,(ge.table!==e||ge.type!==t)&&Object.assign(ge,{table:e,type:t,fields:[],loaded:!1,error:null});const i=(async()=>{try{const{data:s}=await Re.get("Fields",{table:e,type:t,mode:"editor"});if(r!==br)return;Object.assign(ge,{table:e,type:t,fields:s.fields.filter(o=>o.enabled!==!1),loaded:!0,error:null})}catch(s){if(r!==br)return;Object.assign(ge,{table:e,type:t,fields:[],loaded:!1,error:s})}finally{r===br&&(ge.loading=!1,Kt=null)}})();return Kt={table:e,type:t,promise:i},i}function Fh(){return us(ge.table,ge.type,{force:!0})}const qh=fe(()=>{if(!$)return[...Ef,ki];const e=new Map;for(const n of[...ge.fields].sort((r,i)=>r.rank-i.rank)){const r=n.group||_("Record");e.has(r)||e.set(r,[]),e.get(r).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,r],i)=>({id:"g"+i,label:n,icon:_o[i%_o.length],fields:r})),ki]});function sd(e){const t=ge.fields.find(r=>r.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const Qe=na(null),od=3200,ad=12e3;function Ct(e,t="info",n=null){const r={msg:e,kind:t,t:Date.now(),link:n};Qe.value=r,setTimeout(()=>{Qe.value===r&&(Qe.value=null)},n?ad:od)}function xo(){Qe.value=null}async function _l(e){if(!$)return Qn();const t=e||"ca_objects";await us(t,null);const n=ge.table===t?ge.fields:[],r=a=>n.some(l=>l.key===a),i=(...a)=>a.find(r)||null,s={idno:i(t+".idno",t+".idno_stub"),label:i(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:i("t_ca_entities_preferred_labels"),place:i("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},o={};for(const a of Object.values(s))a&&(o[a]=sd(a));return Qn({table:t,keys:s,fields:o})}function ld({pristine:e}){if($&&(ct(()=>[k.template.table||F.table,F.ready],([t,n])=>{n&&us(t,k.template.types?.[0]||null)},{immediate:!0}),e)){const t=JSON.stringify(k.template),n=ct(()=>ge.fields.length,async r=>{if(!r)return;n();const i=await _l(ge.table);JSON.stringify(k.template)===t&&fs(i,{asNew:!0})})}}const Sr=na(null);function yn(e){Sr.value=e?{doc:bl(e),images:cs(e.images)}:null}const jh=fe(()=>!Sr.value||bl(k.template)!==Sr.value.doc||!vl(k.template.images,Sr.value.images)),xl=fe(()=>!!k.template.id&&Fe.id===k.template.id&&!!je(k.template.id)&&Qr(k.template.scope));async function cd(e=null){await Wf(e);const t=k.template.id?je(k.template.id):null;t&&Fe.id===t.id&&(!$||Fe.serverId===t.serverId&&Fe.revision!=null)?yn(t.template):k.template.id&&(ls(k.template),rn(null))}function fs(e,{asNew:t=!1}={}){k.template=nn(JSON.parse(JSON.stringify(e))),k.ui.selected=[],yn(t?null:k.template),rn(!t&&k.template.id?je(k.template.id):null),yl()}async function Hh(e=null){const t=await _l(e||k.template.table||F.table||"ca_objects");fs(t,{asNew:!0})}async function Uh(){if(!xl.value)return!1;const e=await Yr(k.template,k.template.scope,null,Fe.revision);return yn(e.template),rn(e),Xr(JSON.stringify(k.template)),Ct(_("Template “{name}” saved",{name:k.template.name})),!0}async function Vh(e,t,n=null){const r={...k.template,name:e,id:null},i=await Yr(r,t,n);k.template.name=e,k.template.id=i.id,k.template.scope=t,yn(i.template),rn(i),yl(),Ct(_("Template “{name}” saved",{name:e}))}async function $h(e){if(xl.value){const t=k.template.id;await fl(t,e,Fe.revision),k.template.name=e;const n=je(t);n&&yn(n.template),rn(n);return}k.template.name=e}async function Kh(e,t){const n=je(e),r=!!n&&k.template.id===e&&Fe.id===e&&Fe.revision===(n.revision??null);await fl(e,t);const i=je(e);!r||!i||i.name!==t||(k.template.name=t,yn(i.template),rn(i))}async function Wh(e){await Gf(e),!(k.template.id!==e||je(e))&&(ls(k.template),rn(null))}function Gh(){const e=JSON.stringify(is(k.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),r=(k.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=r?_("label-{slug}.json",{slug:r}):_("label-template.json"),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),Ct(_("Template exported"))}function Qh(e){const t=nn(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",fs(t,{asNew:!0}),Ct(_("Template “{name}” loaded from the file",{name:t.name}))}const Xn={set:{kind:"set",kindLabel:_("Set"),title:"",back:_("Back to the set"),records:[]},search:{kind:"search",kindLabel:_("Search"),title:"",back:_("Back to the results"),records:[]}},Sl=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\\u0020width="';
      img += size;
      img += '"';
      img += '\\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
`,Cl=`/*
 * labelstudio: label rendering engine (print/render.js)
 * Copyright (C) 2026 IdéesCulture
 *
 * This program is free software: you can redistribute it and modify it
 * under the terms of the GNU General Public License version 3, as published by the
 * Free Software Foundation. It is distributed WITHOUT ANY WARRANTY. See the LICENSE
 * file of the plugin or <https://www.gnu.org/licenses/>.
 *
 * Single engine, shared by the browser preview and by the PDF produced by wkhtmltopdf
 * (CONTRAT.md § i.3). HAND-WRITTEN IN ES5, without a build step: no let, const, arrow
 * functions, classes, template literals, Promise, bind, requestAnimationFrame,
 * Array.prototype.includes/find, Object.assign, String.prototype.startsWith.
 * Record values are only inserted through document.createTextNode.
 *
 * Global object: LabelStudioPrint.
 */
(function (root) {
  'use strict';

  var LSP = {};
  LSP.version = '1.0.0';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var MM_PER_PT = 25.4 / 72;
  var EPS = 0.01;
  var PAPERS = { A5: { w: 148, h: 210 }, A4: { w: 210, h: 297 }, A3: { w: 297, h: 420 } };

  /* ------------------------------------------------------------------ fonts */

  /* FONTS:BEGIN (generated by outils/polices.py from fonts/fonts.json, do not edit by hand) */
  var FONT_IDS = {"arial": "ls-arimo", "helvetica": "ls-arimo", "liberation": "ls-arimo", "times": "ls-tinos", "courier": "ls-cousine", "roboto": "ls-roboto", "roboto-condensed": "ls-roboto-condensed", "open-sans": "ls-open-sans", "source-sans": "ls-source-sans", "plex-sans": "ls-plex-sans", "plex-mono": "ls-plex-mono", "dejavu": "ls-dejavu"};
  var FONT_FACES = {"ls-arimo": {"n": [400, 500, 600, 700], "i": [400, 700], "files": {"400n": "Arimo-Regular.ttf", "500n": "Arimo-Medium.ttf", "600n": "Arimo-SemiBold.ttf", "700n": "Arimo-Bold.ttf", "400i": "Arimo-RegularItalic.ttf", "700i": "Arimo-BoldItalic.ttf"}}, "ls-tinos": {"n": [400, 700], "i": [400, 700], "files": {"400n": "Tinos-Regular.ttf", "700n": "Tinos-Bold.ttf", "400i": "Tinos-Italic.ttf", "700i": "Tinos-BoldItalic.ttf"}}, "ls-cousine": {"n": [400, 700], "i": [400, 700], "files": {"400n": "Cousine-Regular.ttf", "700n": "Cousine-Bold.ttf", "400i": "Cousine-Italic.ttf", "700i": "Cousine-BoldItalic.ttf"}}, "ls-roboto": {"n": [300, 400, 500, 600, 700, 800], "i": [400, 700], "files": {"300n": "Roboto-Light.ttf", "400n": "Roboto-Regular.ttf", "500n": "Roboto-Medium.ttf", "600n": "Roboto-SemiBold.ttf", "700n": "Roboto-Bold.ttf", "800n": "Roboto-ExtraBold.ttf", "400i": "Roboto-RegularItalic.ttf", "700i": "Roboto-BoldItalic.ttf"}}, "ls-roboto-condensed": {"n": [300, 400, 500, 600, 700, 800], "i": [400, 700], "files": {"300n": "RobotoCondensed-Light.ttf", "400n": "RobotoCondensed-Regular.ttf", "500n": "RobotoCondensed-Medium.ttf", "600n": "RobotoCondensed-SemiBold.ttf", "700n": "RobotoCondensed-Bold.ttf", "800n": "RobotoCondensed-ExtraBold.ttf", "400i": "RobotoCondensed-RegularItalic.ttf", "700i": "RobotoCondensed-BoldItalic.ttf"}}, "ls-open-sans": {"n": [300, 400, 500, 600, 700, 800], "i": [400, 700], "files": {"300n": "OpenSans-Light.ttf", "400n": "OpenSans-Regular.ttf", "500n": "OpenSans-Medium.ttf", "600n": "OpenSans-SemiBold.ttf", "700n": "OpenSans-Bold.ttf", "800n": "OpenSans-ExtraBold.ttf", "400i": "OpenSans-RegularItalic.ttf", "700i": "OpenSans-BoldItalic.ttf"}}, "ls-source-sans": {"n": [400, 600, 700], "i": [400, 700], "files": {"400n": "SourceSans3-Regular.ttf", "600n": "SourceSans3-Semibold.ttf", "700n": "SourceSans3-Bold.ttf", "400i": "SourceSans3-It.ttf", "700i": "SourceSans3-BoldIt.ttf"}}, "ls-plex-sans": {"n": [400, 600, 700], "i": [400, 700], "files": {"400n": "IBMPlexSans-Regular.ttf", "600n": "IBMPlexSans-SemiBold.ttf", "700n": "IBMPlexSans-Bold.ttf", "400i": "IBMPlexSans-Italic.ttf", "700i": "IBMPlexSans-BoldItalic.ttf"}}, "ls-plex-mono": {"n": [400, 600, 700], "i": [400, 700], "files": {"400n": "IBMPlexMono-Regular.ttf", "600n": "IBMPlexMono-SemiBold.ttf", "700n": "IBMPlexMono-Bold.ttf", "400i": "IBMPlexMono-Italic.ttf", "700i": "IBMPlexMono-BoldItalic.ttf"}}, "ls-dejavu": {"n": [400, 700], "i": [400, 700], "files": {"400n": "DejaVuSans.ttf", "700n": "DejaVuSans-Bold.ttf", "400i": "DejaVuSans-Oblique.ttf", "700i": "DejaVuSans-BoldOblique.ttf"}}};
  /* FONTS:END */

  LSP.fontIds = FONT_IDS;
  LSP.fontFaces = FONT_FACES;

  function fontFamily(id) {
    return FONT_IDS[id] || FONT_IDS.arial;
  }

  // Closest shipped weight; on a tie, the bolder one above 500, the lighter one below
  function nearestWeight(list, w) {
    var best = null, i, d, bd;
    for (i = 0; i < list.length; i++) {
      d = Math.abs(list[i] - w);
      if (best === null || d < bd || (d === bd && ((w > 500 && list[i] > best) || (w <= 500 && list[i] < best)))) {
        best = list[i];
        bd = d;
      }
    }
    return best === null ? 400 : best;
  }

  // Font actually used for a style: {family, weight, style}
  function resolveFace(fontId, weight, italic) {
    var fam = fontFamily(fontId);
    var faces = FONT_FACES[fam];
    var style = italic ? 'italic' : 'normal';
    var w = weight || 400;
    if (faces) {
      var list = faces[italic ? 'i' : 'n'];
      if (!list || !list.length) { style = 'normal'; list = faces.n; }
      w = nearestWeight(list, w);
    }
    return { family: fam, weight: w, style: style };
  }
  LSP.resolveFace = resolveFace;

  function faceKey(f) { return f.family + ':' + f.weight + ':' + f.style; }

  // Fonts used by a template (text, codes)
  LSP.facesForTemplate = function (template) {
    var seen = {}, out = [], els = (template && template.elements) || [], i, el, st, f;
    for (i = 0; i < els.length; i++) {
      el = els[i];
      if (el.hidden || el.type === 'line' || el.type === 'rect' || el.type === 'image' || el.type === 'qr') continue;
      st = el.style || {};
      f = resolveFace(st.font, st.weight, st.italic);
      if (!seen[faceKey(f)]) { seen[faceKey(f)] = 1; out.push(f); }
    }
    return out;
  };

  // Writes the @font-face rules of the requested families (all of them if fontIds is empty)
  LSP.injectFontFaces = function (fontBase, fontIds) {
    var doc = root.document, fams = {}, css = [], fam, k, i, f;
    if (fontIds && fontIds.length) {
      for (i = 0; i < fontIds.length; i++) fams[FONT_IDS[fontIds[i]] || fontIds[i]] = 1;
    } else {
      for (k in FONT_FACES) if (FONT_FACES.hasOwnProperty(k)) fams[k] = 1;
    }
    for (fam in fams) {
      if (!fams.hasOwnProperty(fam) || !FONT_FACES[fam]) continue;
      f = FONT_FACES[fam].files;
      for (k in f) {
        if (!f.hasOwnProperty(k)) continue;
        css.push('@font-face{font-family:"' + fam + '";src:url("' + fontBase + f[k] + '") format("truetype");font-weight:' +
          parseInt(k, 10) + ';font-style:' + (k.charAt(k.length - 1) === 'i' ? 'italic' : 'normal') + ';}');
      }
    }
    var id = 'ls-font-faces';
    var el = doc.getElementById(id);
    if (!el) {
      el = doc.createElement('style');
      el.id = id;
      (doc.head || doc.getElementsByTagName('head')[0] || doc.documentElement).appendChild(el);
    }
    var text = css.join('\\n');
    if (el.getAttribute('data-base') === fontBase && el.textContent === text) return;
    el.setAttribute('data-base', fontBase);
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(doc.createTextNode(text));
    fontCache = {};
  };

  // Waits for the fonts to load: document.fonts.load if it exists, otherwise comparison
  // of the width of a sample text every 50 ms; 5 s at most, then FONT_TIMEOUT error.
  LSP.whenFontsReady = function (faces, callback, timeoutMs) {
    var doc = root.document;
    var list = [], i;
    faces = faces || [];
    for (i = 0; i < faces.length; i++) {
      list.push(typeof faces[i] === 'string' ? resolveFace(faces[i], 400, false) : faces[i]);
    }
    var limit = timeoutMs || 5000;
    var finished = false;
    function finish(err) {
      if (finished) return;
      finished = true;
      callback(err || null);
    }
    if (!list.length) { setTimeout(function () { finish(null); }, 0); return; }
    var timer = setTimeout(function () { finish({ code: 'FONT_TIMEOUT', message: 'Polices non chargées après ' + limit + ' ms' }); }, limit);

    if (doc.fonts && typeof doc.fonts.load === 'function') {
      var left = list.length;
      var failed = null;
      var one = function (f) {
        var spec = (f.style === 'italic' ? 'italic ' : '') + f.weight + ' 16px "' + f.family + '"';
        doc.fonts.load(spec).then(function (res) {
          if (!res || !res.length) failed = f;
          if (--left === 0) {
            clearTimeout(timer);
            finish(failed ? { code: 'FONT_TIMEOUT', message: 'Police introuvable : ' + faceKey(failed) } : null);
          }
        }, function () {
          failed = f;
          if (--left === 0) { clearTimeout(timer); finish({ code: 'FONT_TIMEOUT', message: 'Police introuvable : ' + faceKey(f) }); }
        });
      };
      for (i = 0; i < list.length; i++) one(list[i]);
      return;
    }

    // QtWebKit: width comparison (the font is loaded when both fallbacks give the same width)
    var box = doc.createElement('div');
    box.style.cssText = 'position:absolute;left:-10000px;top:-10000px;visibility:hidden;white-space:nowrap;';
    var probes = [];
    for (i = 0; i < list.length; i++) {
      var a = doc.createElement('span');
      var b = doc.createElement('span');
      var base = 'font-size:40px;font-weight:' + list[i].weight + ';font-style:' + list[i].style + ';font-family:"' + list[i].family + '",';
      a.style.cssText = base + 'monospace;';
      b.style.cssText = base + 'serif;';
      a.appendChild(doc.createTextNode('BESbswy 0123456789 àéèçô WMil'));
      b.appendChild(doc.createTextNode('BESbswy 0123456789 àéèçô WMil'));
      box.appendChild(a);
      box.appendChild(doc.createElement('br'));
      box.appendChild(b);
      box.appendChild(doc.createElement('br'));
      probes.push([a, b]);
    }
    (doc.body || doc.documentElement).appendChild(box);
    function poll() {
      if (finished) return;
      var ok = true, j;
      for (j = 0; j < probes.length; j++) {
        if (probes[j][0].offsetWidth !== probes[j][1].offsetWidth) { ok = false; break; }
      }
      if (ok) {
        clearTimeout(timer);
        box.parentNode.removeChild(box);
        finish(null);
      } else {
        setTimeout(poll, 50);
      }
    }
    poll();
  };

  /* ------------------------------------------------------------------ grid */

  function num(v, d) { v = parseFloat(v); return isNaN(v) ? d : v; }

  LSP.paperSize = function (sheet) {
    var base = sheet.paper === 'custom' && sheet.custom
      ? { w: num(sheet.custom.w, 210), h: num(sheet.custom.h, 297) }
      : (PAPERS[sheet.paper] || PAPERS.A4);
    var s = Math.min(base.w, base.h), l = Math.max(base.w, base.h);
    return sheet.orientation === 'landscape' ? { w: l, h: s } : { w: s, h: l };
  };

  function fitCount(avail, size, gap) {
    if (size <= 0 || avail <= 0) return 0;
    return Math.max(0, Math.floor((avail + gap + EPS) / (size + gap)));
  }

  // Transcription of computeLayout (lib/sheet.js of the mock-up)
  LSP.layout = function (template, sheet) {
    sheet = sheet || template.sheet || {};
    var label = template.label;
    var P = LSP.paperSize(sheet);
    var m = sheet.margins || {}, g = sheet.gap || {};
    var mt = num(m.top, 0), mr = num(m.right, 0), mb = num(m.bottom, 0), ml = num(m.left, 0);
    var gh = num(g.h, 0), gv = num(g.v, 0);
    var availW = P.w - ml - mr, availH = P.h - mt - mb;
    var autoCols = fitCount(availW, label.width, gh);
    var autoRows = fitCount(availH, label.height, gv);
    var cols = sheet.force ? Math.max(1, Math.round(sheet.cols) || 1) : autoCols;
    var rows = sheet.force ? Math.max(1, Math.round(sheet.rows) || 1) : autoRows;
    var usedW = cols > 0 ? cols * label.width + (cols - 1) * gh : 0;
    var usedH = rows > 0 ? rows * label.height + (rows - 1) * gv : 0;
    var cells = [], r, c, x, y, out = false;
    for (r = 0; r < rows; r++) {
      for (c = 0; c < cols; c++) {
        x = ml + c * (label.width + gh);
        y = mt + r * (label.height + gv);
        var cell = {
          index: r * cols + c, row: r, col: c, x: x, y: y,
          out: x + label.width > P.w + EPS || y + label.height > P.h + EPS || x < -EPS || y < -EPS,
          overMargin: x + label.width > P.w - mr + EPS || y + label.height > P.h - mb + EPS
        };
        if (cell.out) out = true;
        cells.push(cell);
      }
    }
    return {
      paper: P, availW: availW, availH: availH, autoCols: autoCols, autoRows: autoRows, cols: cols, rows: rows,
      perPage: cols * rows, usedW: usedW, usedH: usedH, stepX: label.width + gh, stepY: label.height + gv,
      offsetX: ml, offsetY: mt, cells: cells,
      overflowX: usedW > availW + EPS, overflowY: usedH > availH + EPS, outsidePaper: out
    };
  };

  function sheetOf(doc) { return doc.sheet || (doc.template && doc.template.sheet) || {}; }

  // Number of pages, without building the cells
  LSP.pageCount = function (doc) {
    var lay = LSP.layout(doc.template, sheetOf(doc));
    var sh = sheetOf(doc), per = lay.perPage, n = (doc.records || []).length;
    if (!per) return 0;
    var start = Math.min(Math.max(0, Math.round(sh.start) || 0), per);
    if (sh.fill === 'page') return Math.max(1, n);
    var copies = Math.max(1, Math.round(sh.copies) || 1);
    var total = n * copies;
    if (!total) return 1;
    return Math.ceil((total + start) / per);
  };

  // Transcription of paginate: pages and cells. cell.rec = rank of the record in doc.records, or null.
  // options.maxPages: early stop (preview).
  LSP.paginate = function (doc, options) {
    var lay = LSP.layout(doc.template, sheetOf(doc));
    var sh = sheetOf(doc), per = lay.perPage, recs = doc.records || [];
    var pages = [];
    if (!per) return pages;
    var max = options && options.maxPages ? options.maxPages : Infinity;
    var start = Math.min(Math.max(0, Math.round(sh.start) || 0), per);
    var copies = Math.max(1, Math.round(sh.copies) || 1);
    function makePage(firstFree, next) {
      var cells = [], i, c, count = 0;
      for (i = 0; i < lay.cells.length; i++) {
        c = lay.cells[i];
        var rec = i < firstFree ? null : next(i);
        if (rec !== null) count++;
        cells.push({ index: c.index, row: c.row, col: c.col, x: c.x, y: c.y, out: c.out, used: i < firstFree, rec: rec });
      }
      return { cells: cells, count: count };
    }
    var k;
    if (sh.fill === 'page') {
      for (k = 0; k < recs.length && pages.length < max; k++) {
        (function (id) { pages.push(makePage(k === 0 ? start : 0, function () { return id; })); })(k);
      }
      if (!pages.length) pages.push(makePage(start, function () { return null; }));
    } else {
      var total = recs.length * copies, pos = 0, p = 0;
      var next = function () { if (pos < total) { var r = Math.floor(pos / copies); pos++; return r; } return null; };
      do {
        pages.push(makePage(p === 0 ? start : 0, next));
        p++;
      } while (pos < total && pages.length < max);
    }
    return pages;
  };

  /* ------------------------------------------------------------------ Code 128 */

  // Table of the patterns (bar, space, …) of the 107 symbols, plus the final bar of the stop
  var C128 = ['212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
    '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
    '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
    '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
    '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
    '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
    '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
    '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
    '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
    '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
    '114131', '311141', '411131', '211412', '211214', '211232', '233111', '200000'];

  // Non-ASCII characters: accented letters brought back to their base letter, the rest to "?"
  var ASCII_FOLD = {
    'à': 'a', 'á': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'å': 'a', 'æ': 'ae', 'ç': 'c', 'è': 'e', 'é': 'e', 'ê': 'e', 'ë': 'e',
    'ì': 'i', 'í': 'i', 'î': 'i', 'ï': 'i', 'ñ': 'n', 'ò': 'o', 'ó': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o', 'ø': 'o', 'œ': 'oe',
    'ù': 'u', 'ú': 'u', 'û': 'u', 'ü': 'u', 'ý': 'y', 'ÿ': 'y', 'À': 'A', 'Á': 'A', 'Â': 'A', 'Ã': 'A', 'Ä': 'A', 'Å': 'A',
    'Æ': 'AE', 'Ç': 'C', 'È': 'E', 'É': 'E', 'Ê': 'E', 'Ë': 'E', 'Ì': 'I', 'Í': 'I', 'Î': 'I', 'Ï': 'I', 'Ñ': 'N', 'Ò': 'O',
    'Ó': 'O', 'Ô': 'O', 'Õ': 'O', 'Ö': 'O', 'Ø': 'O', 'Œ': 'OE', 'Ù': 'U', 'Ú': 'U', 'Û': 'U', 'Ü': 'U', 'Ý': 'Y', 'ß': 'ss',
    ' ': ' ', '’': "'", '‘': "'", '–': '-', '—': '-', '›': '>', '‹': '<', '«': '"', '»': '"'
  };
  LSP.asciiFold = function (s) {
    var out = '', i, ch, code;
    s = String(s);
    for (i = 0; i < s.length; i++) {
      ch = s.charAt(i);
      code = s.charCodeAt(i);
      if (code < 128) out += ch;
      else if (ASCII_FOLD.hasOwnProperty(ch)) out += ASCII_FOLD[ch];
      else out += '?';
    }
    return out;
  };

  var KEYS_A = ' !"#$%&\\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\\\]^_';
  (function () { for (var i = 0; i < 32; i++) KEYS_A += String.fromCharCode(i); })();
  var KEYS_B = ' !"#$%&\\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\\\]^_\`abcdefghijklmnopqrstuvwxyz{|}~' + String.fromCharCode(127);

  // A/B split (transcription of tc-lib-barcode, get128ABsequence)
  function seqAB(code) {
    var out = [], re, m, end = 0;
    if (!/[\\x00-\\x1f]/.test(code)) return [['B', code]];
    re = /[\\x00-\\x5f]+/g;
    while ((m = re.exec(code)) !== null) {
      if (m.index > end) out.push(['B', code.substring(end, m.index)]);
      out.push(['A', m[0]]);
      end = m.index + m[0].length;
    }
    if (end < code.length) out.push(['B', code.substring(end)]);
    return out;
  }

  // Automatic A, B, C encoding: same choices as tc-lib-barcode (Providence), for identical modules
  LSP.code128 = function (text) {
    var code = LSP.asciiFold(text);
    var seq = [], re = /[0-9]{4,}/g, m, end = 0, i, j;
    while ((m = re.exec(code)) !== null) {
      var off = m.index, len = m[0].length;
      if (len % 2) { len--; off++; }
      if (off > end) seq = seq.concat(seqAB(code.substring(end, off)));
      seq.push(['C', code.substr(off, len)]);
      end = off + len;
    }
    if (end < code.length) seq = seq.concat(seqAB(code.substring(end)));
    var data = [], startid = 104, s, prev;
    for (i = 0; i < seq.length; i++) {
      s = seq[i];
      prev = i > 0 ? seq[i - 1] : null;
      if (s[0] === 'A') {
        if (i === 0) startid = 103;
        else if (prev[0] !== 'A') {
          if (s[1].length === 1 && prev[0] === 'B' && !prev[2]) { data.push(98); s[2] = true; }
          else if (!prev[2]) data.push(101);
        }
        for (j = 0; j < s[1].length; j++) data.push(KEYS_A.indexOf(s[1].charAt(j)));
      } else if (s[0] === 'B') {
        if (i === 0) startid = 104;
        else if (prev[0] !== 'B') {
          if (s[1].length === 1 && prev[0] === 'A' && !prev[2]) { data.push(98); s[2] = true; }
          else if (!prev[2]) data.push(100);
        }
        for (j = 0; j < s[1].length; j++) data.push(KEYS_B.indexOf(s[1].charAt(j)));
      } else {
        if (i === 0) startid = 105;
        else if (prev[0] !== 'C') data.push(99);
        for (j = 0; j < s[1].length; j += 2) data.push(parseInt(s[1].substr(j, 2), 10));
      }
    }
    var sum = startid;
    for (i = 0; i < data.length; i++) sum += data[i] * (i + 1);
    data.push(sum % 103);
    data.push(106);
    data.push(107);
    data.unshift(startid);
    var modules = '', p, w, k;
    for (i = 0; i < data.length; i++) {
      p = C128[data[i]];
      for (k = 0; k < 6; k++) {
        w = parseInt(p.charAt(k), 10);
        modules += new Array(w + 1).join(k % 2 === 0 ? '1' : '0');
      }
    }
    return { text: code, codes: data, modules: modules };
  };

  /* ------------------------------------------------------------------ QR */

  LSP.qrMatrix = function (text, ecc) {
    var q = root.qrcode;
    if (!q) throw new Error('qrcode.js absent');
    if (q.stringToBytesFuncs && q.stringToBytesFuncs['UTF-8']) q.stringToBytes = q.stringToBytesFuncs['UTF-8'];
    var qr = q(0, ecc || 'M');
    qr.addData(String(text));
    qr.make();
    var n = qr.getModuleCount(), rows = [], r, c, row;
    for (r = 0; r < n; r++) {
      row = [];
      for (c = 0; c < n; c++) row.push(qr.isDark(r, c) ? 1 : 0);
      rows.push(row);
    }
    return rows;
  };

  /* ------------------------------------------------------------------ measurements */

  var measureBox = null, measureTxt = null, pxmm = 0, textCache = {}, fontCache = {};

  function ensureMeasure() {
    var doc = root.document;
    if (measureBox && measureBox.parentNode) return;
    measureBox = doc.createElement('div');
    measureBox.className = 'ls-measure';
    measureBox.style.cssText = 'position:absolute;left:-20000px;top:0;visibility:hidden;width:100mm;height:10mm;overflow:hidden;';
    measureTxt = doc.createElement('div');
    measureBox.appendChild(measureTxt);
    (doc.body || doc.documentElement).appendChild(measureBox);
    pxmm = measureBox.offsetWidth / 100 || (96 / 25.4);
  }

  LSP.pxPerMm = function () { ensureMeasure(); return pxmm; };

  function setText(node, text) {
    while (node.firstChild) node.removeChild(node.firstChild);
    node.appendChild(root.document.createTextNode(text));
  }

  // Enlargement of the text before reduction by transform, in the browser only: Chromium rounds
  // advance widths at small sizes (up to 5% off at 6 pt), wkhtmltopdf does not (linear advances, measured).
  // Laid out at 96 pt at least then scaled down, the text has the same width as in the PDF (difference below
  // 0.05%). Never in pdf mode: QtWebKit pushes to the next page the lines whose untransformed
  // box crosses the bottom of the page.
  var upscale = true;
  function scaleFor(sizePt) { return upscale ? Math.max(1, Math.ceil(96 / sizePt)) : 1; }
  LSP.setUpscale = function (on) { on = !!on; if (on !== upscale) { upscale = on; textCache = {}; } };
  LSP.scaleFor = scaleFor;

  var BASE_TXT = 'position:absolute;left:0;top:0;margin:0;padding:0;border:0;font-kerning:none;-webkit-font-kerning:none;' +
    'font-variant-ligatures:none;-webkit-font-variant-ligatures:none;text-rendering:optimizeSpeed;';

  function fontCss(face, sizePt, lh, lsPt) {
    return 'font-family:"' + face.family + '";font-weight:' + face.weight + ';font-style:' + face.style +
      ';font-size:' + sizePt + 'pt;line-height:' + lh + ';letter-spacing:' + (lsPt ? lsPt + 'pt' : 'normal') + ';';
  }

  // Measurement of a text: lines (block mode) or width (one line). Result in mm.
  // mode: 'wrap' (long words are broken), 'words' (no word is broken), 'line' (one line)
  function measure(text, face, sizePt, lh, lsPt, widthMm, mode) {
    var key = mode + '|' + faceKey(face) + '|' + sizePt + '|' + lh + '|' + lsPt + '|' + widthMm + '|' + text;
    var hit = textCache[key];
    if (hit) return hit;
    ensureMeasure();
    var K = scaleFor(sizePt);
    var css = BASE_TXT + fontCss(face, sizePt * K, lh, lsPt * K);
    if (mode === 'line') css += 'white-space:pre;width:auto;';
    else css += 'white-space:pre-line;width:' + (widthMm * K) + 'mm;word-wrap:' + (mode === 'wrap' ? 'break-word' : 'normal') + ';overflow:hidden;';
    measureTxt.style.cssText = css;
    setText(measureTxt, text);
    var res;
    var linePx = lh * sizePt * K * MM_PER_PT * pxmm;
    if (mode === 'line') {
      var r = measureTxt.getBoundingClientRect ? measureTxt.getBoundingClientRect() : null;
      var wpx = r && r.width ? r.width : measureTxt.offsetWidth;
      res = { w: wpx / pxmm / K, lines: 1 };
    } else {
      var h = measureTxt.offsetHeight;
      var lines = text === '' ? 0 : Math.max(1, Math.round(h / linePx));
      res = { lines: lines, overflow: measureTxt.scrollWidth > measureTxt.clientWidth + 0.5, w: measureTxt.scrollWidth / pxmm / K };
    }
    textCache[key] = res;
    return res;
  }

  LSP.clearCache = function () { textCache = {}; };

  /* ------------------------------------------------------------------ values */

  function collapse(s) {
    var lines = String(s).replace(/\\r\\n?/g, '\\n').split('\\n'), out = [], i, l;
    for (i = 0; i < lines.length; i++) {
      l = lines[i].replace(/[ \\t]+/g, ' ').replace(/^ +| +$/g, '');
      out.push(l);
    }
    return out.join('\\n').replace(/^\\n+|\\n+$/g, '');
  }

  // Raw value of an element for a record (without prefix or suffix)
  function rawValue(el, record, ctx) {
    var src = el.source;
    if (src === 'free') return el.text || '';
    if (src === 'today') return ctx.today || '';
    if (src === 'input') {
      if (ctx.inputs && ctx.inputs.hasOwnProperty(el.id)) return ctx.inputs[el.id] == null ? '' : String(ctx.inputs[el.id]);
      return el.text || '';
    }
    if (!src || !record) return '';
    var vals = record.values || record;
    var v = vals[src];
    return v == null ? '' : String(v);
  }

  function placeholderMode(el, ctx) {
    return ctx.mode === 'fields' && el.source && el.source !== 'free';
  }

  LSP.elementText = function (el, record, ctx) {
    ctx = ctx || {};
    var v;
    if (placeholderMode(el, ctx)) {
      var lbl = ctx.fieldLabel ? ctx.fieldLabel(el.source, el) : el.source;
      v = '{' + lbl + '}';
    } else {
      v = rawValue(el, record, ctx);
    }
    // Prefix and suffix also apply to codes (start of the address of a QR code, fixed prefix of a barcode);
    // an empty value stays empty: neither text nor a code reduced to the prefix alone
    v = collapse(v);
    if (v === '') return '';
    return (el.prefix || '') + v + (el.suffix || '');
  };

  /* ------------------------------------------------------------------ rendering of an element */

  function div(cls, css) {
    var d = root.document.createElement('div');
    if (cls) d.className = cls;
    if (css) d.style.cssText = css;
    return d;
  }

  function mm(v) { return (Math.round(v * 10000) / 10000) + 'mm'; }

  function rotateCss(deg) {
    return '-webkit-transform:rotate(' + deg + 'deg);transform:rotate(' + deg + 'deg);-webkit-transform-origin:50% 50%;transform-origin:50% 50%;';
  }

  // Computes the font size and the number of lines kept for a text
  function fitText(text, st, face, cw, ch) {
    var size = num(st.size, 8), lh = num(st.lineHeight, 1.15), ls = num(st.letterSpacing, 0);
    var fit = st.fit || 'wrap';
    var lineMm = function (s) { return lh * s * MM_PER_PT; };
    if (text === '') return { size: size, lines: 0, h: 0, fit: fit };
    if (fit === 'nowrap') return { size: size, lines: 1, h: lineMm(size), fit: fit };
    if (fit === 'wrap') {
      var mw = measure(text, face, size, lh, ls, cw, 'wrap');
      return { size: size, lines: mw.lines, h: mw.lines * lineMm(size), fit: fit };
    }
    // shrink and shrinkLine: size reduced in steps of 0.25 pt, 2 pt at the smallest (binary search over the grid)
    var steps = Math.max(0, Math.floor((size - 2) / 0.25 + 1e-9));
    var sizeAt = function (k) { return Math.round((size - 0.25 * k) * 100) / 100; };
    var fits;
    if (fit === 'shrinkLine') {
      fits = function (k) {
        var s = sizeAt(k);
        var t = text.replace(/\\n/g, ' ');
        return measure(t, face, s, lh, ls, cw, 'line').w <= cw + 0.05 && lineMm(s) <= ch + 0.05;
      };
    } else {
      fits = function (k) {
        var s = sizeAt(k);
        var r = measure(text, face, s, lh, ls, cw, 'words');
        return !r.overflow && r.lines * lineMm(s) <= ch + 0.05;
      };
    }
    var chosen;
    if (fits(0)) chosen = 0;
    else if (!fits(steps)) chosen = steps;
    else {
      var lo = 0, hi = steps; // fits(hi) true, fits(lo) false
      while (hi - lo > 1) {
        var mid = Math.floor((lo + hi) / 2);
        if (fits(mid)) hi = mid; else lo = mid;
      }
      chosen = hi;
    }
    var s2 = sizeAt(chosen);
    if (fit === 'shrinkLine') return { size: s2, lines: 1, h: lineMm(s2), fit: fit };
    var r2 = measure(text, face, s2, lh, ls, cw, 'wrap');
    return { size: s2, lines: r2.lines, h: r2.lines * lineMm(s2), fit: fit };
  }

  function textNode(text, st, face, fitRes, cw, ch, colorOverride) {
    var lh = num(st.lineHeight, 1.15), ls = num(st.letterSpacing, 0);
    var top = 0;
    if (fitRes.h < ch) {
      if (st.valign === 'middle' || !st.valign) top = (ch - fitRes.h) / 2;
      else if (st.valign === 'bottom') top = ch - fitRes.h;
    }
    var K = scaleFor(fitRes.size);
    var css = BASE_TXT + fontCss(face, fitRes.size * K, lh, ls * K) + 'top:' + mm(top) + ';width:' + mm(cw * K) + ';' +
      (K > 1 ? '-webkit-transform:scale(' + (1 / K) + ');transform:scale(' + (1 / K) + ');-webkit-transform-origin:0 0;transform-origin:0 0;' : '') +
      'text-align:' + (st.align || 'left') + ';color:' + (colorOverride || st.color || '#000000') + ';';
    if (fitRes.fit === 'nowrap') css += 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    else if (fitRes.fit === 'shrinkLine') css += 'white-space:pre;overflow:hidden;';
    else css += 'white-space:pre-line;word-wrap:break-word;';
    var t = div('ls-txt', css);
    t.appendChild(root.document.createTextNode(fitRes.fit === 'nowrap' || fitRes.fit === 'shrinkLine' ? text.replace(/\\n/g, ' ') : text));
    return t;
  }

  function svgEl(name, attrs) {
    var e = root.document.createElementNS(SVG_NS, name), k;
    for (k in attrs) if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]);
    return e;
  }

  function barcodeSvg(modules, color, wmm, hmm) {
    var quiet = 10, total = modules.length + 2 * quiet;
    var svg = svgEl('svg', { viewBox: '0 0 ' + total + ' 1', preserveAspectRatio: 'none', 'shape-rendering': 'crispEdges' });
    svg.style.cssText = 'position:absolute;left:0;top:0;width:' + mm(wmm) + ';height:' + mm(hmm) + ';';
    var i = 0, start;
    while (i < modules.length) {
      if (modules.charAt(i) === '1') {
        start = i;
        while (i < modules.length && modules.charAt(i) === '1') i++;
        svg.appendChild(svgEl('rect', { x: start + quiet, y: 0, width: i - start, height: 1, fill: color }));
      } else i++;
    }
    return svg;
  }

  function qrSvg(rows, color, side) {
    var n = rows.length, q = 2, total = n + 2 * q, r, c, start;
    var svg = svgEl('svg', { viewBox: '0 0 ' + total + ' ' + total, preserveAspectRatio: 'none', 'shape-rendering': 'crispEdges' });
    svg.style.cssText = 'position:absolute;left:0;top:0;width:' + mm(side) + ';height:' + mm(side) + ';';
    for (r = 0; r < n; r++) {
      c = 0;
      while (c < n) {
        if (rows[r][c]) {
          start = c;
          while (c < n && rows[r][c]) c++;
          svg.appendChild(svgEl('rect', { x: start + q, y: r + q, width: c - start, height: 1, fill: color }));
        } else c++;
      }
    }
    return svg;
  }

  function findImage(template, id) {
    var list = (template && template.images) || [], i;
    for (i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  // Content of a text, code or image element in its local frame (width cw, height ch, in mm)
  function renderContent(el, record, ctx, template, content, cw, ch, cases) {
    var st = el.style || {};
    var ph = placeholderMode(el, ctx);
    var color = ph ? '#2456d6' : (st.color || '#000000');
    var doc = root.document;
    if (el.type === 'text') {
      var text = LSP.elementText(el, record, ctx);
      if (st.uppercase) text = text.toUpperCase();
      if (text === '') { if (cases) cases.push([el.id, 0, 0]); return; }
      var face = resolveFace(st.font, st.weight, st.italic);
      var f = fitText(text, st, face, cw, ch);
      if (cases) cases.push([el.id, f.size, f.lines]);
      content.appendChild(textNode(text, st, face, f, cw, ch, ph ? color : null));
      return;
    }
    if (el.type === 'barcode') {
      var v = LSP.elementText(el, record, ctx);
      if (v === '') { if (cases) cases.push([el.id, 0, 0]); return; }
      var code = LSP.code128(v);
      var showText = !el.code || el.code.showText !== false;
      var band = showText ? 1.1 * num(st.size, 8) * MM_PER_PT : 0;
      var barsH = Math.max(0, ch - band);
      content.appendChild(barcodeSvg(code.modules, color, cw, barsH));
      if (showText) {
        var face2 = resolveFace(st.font, st.weight, st.italic);
        var st2 = { size: st.size, lineHeight: 1.1, letterSpacing: st.letterSpacing, align: st.align || 'center', valign: 'top', fit: 'shrinkLine', color: st.color };
        var f2 = fitText(v, st2, face2, cw, band + 0.05);
        if (cases) cases.push([el.id, f2.size, 1]);
        var tn = textNode(v, st2, face2, f2, cw, band, ph ? color : null);
        tn.style.top = mm(barsH);
        content.appendChild(tn);
      } else if (cases) cases.push([el.id, 0, 1]);
      return;
    }
    if (el.type === 'qr') {
      var qv = LSP.elementText(el, record, ctx);
      if (qv === '') return;
      var side = Math.min(cw, ch);
      var svg = qrSvg(LSP.qrMatrix(qv, (el.code && el.code.ecc) || 'M'), color, side);
      svg.style.left = mm((cw - side) / 2);
      svg.style.top = mm((ch - side) / 2);
      content.appendChild(svg);
      return;
    }
    if (el.type === 'image') {
      var img = findImage(template, el.imageId);
      if (!img || !img.src) {
        if (ctx.mode === 'fields' || ctx.editor) {
          var miss = div('ls-img-missing', 'position:absolute;left:0;top:0;width:' + mm(cw) + ';height:' + mm(ch) + ';background:#fff4f2;color:#b42318;font:6pt sans-serif;text-align:center;');
          miss.appendChild(doc.createTextNode('Image introuvable'));
          content.appendChild(miss);
        }
        return;
      }
      var iw = img.width, ih = img.height, w = cw, h = ch, fit = el.fit || 'contain';
      if (fit !== 'stretch' && iw > 0 && ih > 0) {
        var sc = fit === 'cover' ? Math.max(cw / iw, ch / ih) : Math.min(cw / iw, ch / ih);
        w = iw * sc;
        h = ih * sc;
      }
      var im = doc.createElement('img');
      im.setAttribute('alt', '');
      im.setAttribute('src', img.src);
      im.style.cssText = 'position:absolute;display:block;border:0;margin:0;padding:0;max-width:none;left:' + mm((cw - w) / 2) + ';top:' + mm((ch - h) / 2) + ';width:' + mm(w) + ';height:' + mm(h) + ';';
      content.appendChild(im);
    }
  }

  function renderElement(el, record, ctx, template, cases) {
    var st = el.style || {};
    var box = div('ls-el ls-' + el.type, 'position:absolute;left:' + mm(el.x) + ';top:' + mm(el.y) + ';width:' + mm(el.w) + ';height:' + mm(el.h) + ';');
    box.setAttribute('data-id', el.id);
    if (el.type === 'line') {
      var sh = el.shape || {}, sw = num(sh.strokeWidth, 0.3);
      var b = sw + 'mm ' + (sh.dash || 'solid') + ' ' + (sh.strokeColor || '#000000');
      var ln = el.w >= el.h
        ? div('ls-line', 'position:absolute;left:0;width:' + mm(el.w) + ';height:0;top:' + mm(el.h / 2 - sw / 2) + ';border-top:' + b + ';')
        : div('ls-line', 'position:absolute;top:0;height:' + mm(el.h) + ';width:0;left:' + mm(el.w / 2 - sw / 2) + ';border-left:' + b + ';');
      box.appendChild(ln);
      return box;
    }
    if (el.type === 'rect') {
      var s2 = el.shape || {}, w2 = num(s2.strokeWidth, 0.3);
      box.style.cssText += '-webkit-box-sizing:border-box;box-sizing:border-box;border:' + (w2 > 0 ? w2 + 'mm ' + (s2.dash || 'solid') + ' ' + (s2.strokeColor || '#000000') : '0') +
        ';background:' + (s2.fill || 'transparent') + ';border-radius:' + num(st.radius, 0) + 'mm;';
      return box;
    }
    var rot = el.rotation || 0;
    var fw = rot === 90 || rot === 270 ? el.h : el.w;
    var fh = rot === 90 || rot === 270 ? el.w : el.h;
    var pad = num(st.padding, 0.3), bw = num(st.borderWidth, 0);
    var frameCss = 'position:absolute;overflow:hidden;left:' + mm((el.w - fw) / 2) + ';top:' + mm((el.h - fh) / 2) + ';width:' + mm(fw) + ';height:' + mm(fh) +
      ';-webkit-box-sizing:border-box;box-sizing:border-box;background:' + (st.bg || 'transparent') + ';border-radius:' + num(st.radius, 0) + 'mm;' +
      (bw > 0 ? 'border:' + bw + 'mm solid ' + (st.borderColor || '#000000') + ';' : 'border:0;') + (rot ? rotateCss(rot) : '');
    var frame = div('ls-frame', frameCss);
    if (placeholderMode(el, ctx) && el.type === 'text') frame.style.backgroundColor = 'rgba(36,86,214,0.07)';
    var cw = Math.max(0, fw - 2 * pad - 2 * bw), ch = Math.max(0, fh - 2 * pad - 2 * bw);
    var content = div('ls-content', 'position:absolute;overflow:hidden;left:' + mm(pad) + ';top:' + mm(pad) + ';width:' + mm(cw) + ';height:' + mm(ch) + ';');
    renderContent(el, record, ctx, template, content, cw, ch, cases);
    frame.appendChild(content);
    box.appendChild(frame);
    return box;
  }

  /* ------------------------------------------------------------------ label, document */

  // DOM node of a label at its dimensions in mm.
  // ctx : {mode: 'filled'|'fields', today, inputs, fieldLabel(source), cut: bool, editor: bool, cases: []}
  LSP.renderLabel = function (template, record, ctx) {
    ctx = ctx || {};
    var L = template.label, els = template.elements || [], i;
    var lbl = div('ls-label', 'position:relative;overflow:hidden;width:' + mm(L.width) + ';height:' + mm(L.height) +
      ';background:' + (L.bg || '#ffffff') + ';border-radius:' + num(L.radius, 0) + 'mm;');
    for (i = 0; i < els.length; i++) {
      if (els[i].hidden) continue;
      lbl.appendChild(renderElement(els[i], record, ctx, template, ctx.cases || null));
    }
    if (ctx.cut && L.showCut !== false) {
      lbl.appendChild(div('ls-cut', 'position:absolute;left:0;top:0;width:' + mm(L.width) + ';height:' + mm(L.height) +
        ';-webkit-box-sizing:border-box;box-sizing:border-box;border:0.1mm solid #8d949c;border-radius:' + num(L.radius, 0) + 'mm;'));
    }
    return lbl;
  };

  // Renders the pages of doc.pageRange into container. options: {maxPages, cases: bool, onPage(node, page, index)}
  LSP.renderDocument = function (doc, container, options) {
    options = options || {};
    var d = root.document;
    var sheet = sheetOf(doc);
    var lay = LSP.layout(doc.template, sheet);
    var range = doc.pageRange || { from: 1, to: null };
    var from = Math.max(1, range.from || 1);
    var to = range.to || Infinity;
    if (options.maxPages) to = Math.min(to, from + options.maxPages - 1);
    var pages = LSP.paginate(doc, { maxPages: to === Infinity ? null : to });
    var ctx = { mode: 'filled', today: doc.today || '', inputs: doc.inputs || {}, cut: true };
    var frag = div('ls-pages', '');
    var cache = {}, labels = 0, rendered = 0, p, c, page, cell, node, pdiv, cases = options.cases ? [] : null;
    for (p = from - 1; p < pages.length && p < to; p++) {
      page = pages[p];
      // height reduced by 0.1 mm: at the exact height, wkhtmltopdf 0.12.6 (patched Qt, 300 dpi) rounds
      // some pages (210 mm high: A4 landscape, A5 portrait) slightly shorter than the block, which
      // then overflows onto a blank page (ENGINE_OUTPUT_MISMATCH)
      pdiv = div('ls-page', 'position:relative;overflow:hidden;background:#ffffff;width:' + mm(lay.paper.w) + ';height:' + mm(lay.paper.h - 0.1) + ';');
      for (c = 0; c < page.cells.length; c++) {
        cell = page.cells[c];
        if (cell.rec === null) continue;
        if (cache[cell.rec]) node = cache[cell.rec].cloneNode(true);
        else {
          var cc = null;
          if (cases) { cc = []; ctx.cases = cc; }
          node = LSP.renderLabel(doc.template, doc.records[cell.rec], ctx);
          ctx.cases = null;
          if (cases) cases.push({ record: doc.records[cell.rec].id, elements: cc });
          cache[cell.rec] = node.cloneNode(true);
        }
        node.style.position = 'absolute';
        node.style.left = mm(cell.x);
        node.style.top = mm(cell.y);
        pdiv.appendChild(node);
        labels++;
      }
      if (options.onPage) options.onPage(pdiv, page, p);
      frag.appendChild(pdiv);
      rendered++;
    }
    var all = frag.childNodes;
    if (all.length) all[all.length - 1].className += ' ls-last';
    container.appendChild(frag);
    return { pages: rendered, labels: labels, totalPages: LSP.pageCount(doc), cases: cases };
  };

  /* ------------------------------------------------------------------ pdf mode */

  function log(s) { if (root.console && root.console.log) root.console.log(s); }

  LSP.run = function (doc) {
    var done = false;
    function finish() { if (!done) { done = true; root.status = 'labelstudio-ready'; } }
    function fail(code, msg) {
      log('LSERR:' + code + ':' + String(msg || '').replace(/[\\r\\n]+/g, ' '));
      root.LS_RESULT = { ok: false, code: code, message: String(msg || '') };
      finish();
    }
    try {
      if (!doc || doc.v !== 1) { fail('BAD_DOCUMENT', 'PrintDocument v1 attendu'); return; }
      LSP.setUpscale(doc.mode !== 'pdf');
      if (doc.mode !== 'pdf' && doc.fontBase) LSP.injectFontFaces(doc.fontBase, null);
      var faces = LSP.facesForTemplate(doc.template);
      LSP.whenFontsReady(faces, function (err) {
        if (err) { fail(err.code, err.message); return; }
        try {
          var count = LSP.pageCount(doc);
          var max = doc.limits && doc.limits.maxPages;
          if (max && count > max) { fail('TOO_MANY_PAGES', count + ' pages pour ' + max + ' au plus'); return; }
          if (!count) { fail('NO_LAYOUT', "aucune étiquette ne tient sur le papier"); return; }
          var body = root.document.body;
          body.className = (body.className ? body.className + ' ' : '') + 'ls-' + (doc.mode === 'pdf' ? 'pdf' : 'screen');
          var res = LSP.renderDocument(doc, body, { cases: !!root.LS_DEBUG_CASES });
          if (res.cases) {
            for (var i = 0; i < res.cases.length; i++) log('LSCASE:' + JSON.stringify(res.cases[i]));
          }
          log('LSOK:' + res.pages + ':' + res.labels);
          res.ok = true;
          root.LS_RESULT = res;
          finish();
        } catch (e2) {
          fail('RENDER_ERROR', e2 && e2.message);
        }
      });
    } catch (e) {
      fail('RENDER_ERROR', e && e.message);
    }
  };

  root.LabelStudioPrint = LSP;
})(this);
`;function So(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}function ud(){window.LabelStudioPrint||(window.qrcode||So(Sl,"ls-qrcode"),So(Cl,"ls-render"))}const at=()=>window.LabelStudioPrint,fd=Zt(!1),dd=Zt(0);let Co=null;function Ml(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function Jh(e=Ml()){if(Co===e)return;Co=e,at().injectFontFaces(e,[]);const t=[];for(const n of Object.keys(at().fontFaces))for(const r of Object.keys(at().fontFaces[n].files))t.push({family:n,weight:parseInt(r,10),style:r.endsWith("i")?"italic":"normal"});at().whenFontsReady(t,n=>{n&&console.warn("labelstudio: fonts",n.code,n.message),at().clearCache(),fd.value=!0,dd.value++},8e3)}function ds(e,t){const n=t.map((r,i)=>i);return Array.isArray(e.records)?e.records.filter(r=>r>=0&&r<t.length):n}function Yh(e,t){return{...at().layout({label:t},e),label:t}}function Xh(e,t,n,r=200){const i=ds(t,n),s=at().paginate({template:{label:e.label},sheet:t,records:i},{maxPages:r});for(const o of s)for(const a of o.cells)a.rec!==null&&(a.rec=i[a.rec]);return s}function Zh(e,t,n){return at().pageCount({template:e,sheet:t,records:ds(t,n)})}function ep(e,t,n){const r=e.perPage,i=ds(t,n).length;return!r||!i?0:t.fill==="page"?i*r-Math.min(Math.max(0,Math.round(t.start)||0),r):i*Math.max(1,Math.round(t.copies)||1)}const hd=`/*
 * labelstudio: stylesheet of the print document (print/print.css)
 * Copyright (C) 2026 IdéesCulture. GPL v3 licence (see LICENSE).
 *
 * Read by wkhtmltopdf (QtWebKit 534) and by the browser: no flexbox, no grid,
 * no calc(), no custom properties, transform only with its prefixed form as well.
 * Positions and dimensions are set inline by render.js.
 */
@page { margin: 0; }

body.ls-pdf { margin: 0; padding: 0; background: #ffffff; }
body.ls-pdf .ls-page { page-break-after: always; page-break-inside: avoid; }
body.ls-pdf .ls-page.ls-last { page-break-after: auto; }

.ls-pages { margin: 0; padding: 0; }
.ls-page, .ls-label, .ls-el, .ls-frame, .ls-content, .ls-txt { -webkit-box-sizing: border-box; box-sizing: border-box; }
.ls-page { position: relative; overflow: hidden; background: #ffffff; }
.ls-label { color: #000000; text-align: left; line-height: normal; }
.ls-label img { max-width: none; }
.ls-txt {
  font-kerning: none; -webkit-font-kerning: none;
  font-variant-ligatures: none; -webkit-font-variant-ligatures: none;
  text-rendering: optimizeSpeed; text-transform: none; text-indent: 0;
}
.ls-measure { position: absolute; left: -20000px; top: 0; visibility: hidden; }

/* Printing by the browser (singlePageEngine = browser): edge-to-edge pages */
@media print {
  body.ls-screen { margin: 0; padding: 0; }
  body.ls-screen .ls-page { page-break-after: always; }
  body.ls-screen .ls-page.ls-last { page-break-after: auto; }
}
`,pd={intervalMs:1e3,maxRunMs:2400*1e3,maxQueuedMs:14400*1e3,maxNetworkErrors:5,now:()=>Date.now()};function md(e,t){return new Promise(n=>{if(t&&t.aborted){n();return}const r=()=>{clearTimeout(i),t&&t.removeEventListener("abort",r),n()},i=setTimeout(r,e);t&&t.addEventListener("abort",r)})}const Mo=(e=null)=>Object.assign(new Error(_("Printing cancelled.")),{code:"CANCELLED",job:e});function gd(){return X&&X.settings&&X.settings.singlePageEngine||"server"}function bd(e){return $?e<=1&&gd()==="browser"?"browser":"server":"browser"}async function vd(e,t=()=>{},n=null,r={}){const{intervalMs:i,maxRunMs:s,maxQueuedMs:o,maxNetworkErrors:a,now:l}={...pd,...r};if(n&&n.aborted)throw Mo();let{data:u}=await Re.post("Jobs",e);t(u);let c=0,h=null,m=null;const S=()=>{u.status==="running"?(h===null&&(h=l()),m=null):u.status==="queued"&&(m===null&&(m=l()),h=null)};S();const g=async()=>{try{return(await Re.post("JobCancel",{id:u.id})).data||null}catch{return null}},v=(P,D)=>Object.assign(new Error(P),{code:D,job:u});for(;u.status==="queued"||u.status==="running";){if(n&&n.aborted){const P=await g();if(P&&P.status!=="queued"&&P.status!=="running"){u=P;break}throw v(_("The cancellation could not be confirmed: the PDF may still be produced on the server."),"CANCEL_UNCONFIRMED")}if(h!==null&&l()-h>=s)throw await g(),v(_("The PDF took too long to produce: the job was stopped."),"TIMEOUT");if(m!==null&&l()-m>=o)throw v(_("The print job has been waiting in the server queue for too long: it is no longer followed here."),"QUEUE_TIMEOUT");if(await md(i*2**Math.min(c,4),n),!(n&&n.aborted)){try{u=(await Re.get("Job",{id:u.id})).data,c=0,S()}catch(P){if(P?.code!=="NETWORK"||++c>a)throw P;continue}t(u)}}if(u.status==="cancelled")throw Mo(u);if(u.status!=="done"){const P=u.error||{};throw Object.assign(new Error(P.message||_("The PDF could not be produced.")),{code:P.code||"ENGINE_FAILED",job:u})}return u}function Tl(e,t){const n=e.downloadUrl||X.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function yd(e,t){const n=Tl(e,t?"attachment":"inline");if(t){const i=document.createElement("a");return i.href=n,i.download=e.fileName||_("labels.pdf"),document.body.appendChild(i),i.click(),i.remove(),!0}const r=window.open(n,"_blank");if(!r||r.closed)return!1;try{r.opener=null}catch{}return!0}function wd(e){return new Promise((t,n)=>{const r=document.createElement("iframe");r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(r);const i=r.contentWindow,s=r.contentDocument,o=new URL(Ml(),location.href).href,a={v:1,inputs:{},today:Xa(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:o},l=at().paperSize(a.sheet);s.open(),s.write(`<!DOCTYPE html><html lang="${ir}"><head><meta charset="utf-8"><title></title></head><body></body></html>`),s.title=_("Labels"),s.close();const u=s.createElement("style");u.textContent=hd+`
@page { size: ${l.w}mm ${l.h}mm; margin: 0; }`,s.head.appendChild(u);for(const S of[Sl,Cl]){const g=s.createElement("script");g.textContent=S,s.head.appendChild(g)}const c=Date.now(),h=()=>{setTimeout(()=>r.remove(),1e3)},m=()=>{const S=i.LS_RESULT;if(!S&&Date.now()-c<3e4){setTimeout(m,50);return}if(!S||!S.ok){h(),n(Object.assign(new Error(S&&S.message||_("The labels could not be rendered.")),{code:S&&S.code||"RENDER"}));return}i.addEventListener("afterprint",h),i.focus(),i.print(),t({pages:S.pages,labels:S.labels})};i.LabelStudioPrint.run(a),m()})}async function _d(e){const t=at().pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?$?"server":"browser":bd(t);if(n==="browser"){const o=Date.now(),a=await wd({template:e.template,sheet:e.sheet,records:e.records.map(xd),inputs:e.inputs||{}});return $&&Re.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:a.labels,pages:a.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-o,device:e.device||"desktop"}}).catch(()=>{}),{...a,engine:n}}const r={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(o=>o._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?r.template=e.template:e.revision!=null&&(r.revision=e.revision);const i=await vd(r,e.onProgress,e.signal||null),s=e.purpose==="preview"||yd(i,e.download);return{pages:i.pages,labels:i.labelsTotal,engine:n,job:i,blockedUrl:s?null:Tl(i,"inline")}}function xd(e){const t={};for(const[n,r]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=r);return{id:e?._id??null,type:e?._type??null,values:t}}const To=20,Sd=10,ln=be($?[{}]:[...Xn.set.records,...Xn.search.records]);function Cd(){if(!$)return;let e=0;ct(()=>JSON.stringify([F.ready,k.template.fields,k.template.table,F.table,F.ids.slice(0,To)]),async()=>{if(!F.ready)return;const t=++e,n=F.ids.slice(0,To),r=Object.entries(k.template.fields||{}).filter(([s,o])=>sl(s)&&!String(o.template||"").startsWith("demo:")).map(([s,o])=>({key:s,definition:o})),i=n.length?F.table:k.template.table||F.table||"ca_objects";try{const{data:s}=await Re.post("Records",{table:i,...n.length?{ids:n}:{sample:Sd},fields:r});if(t!==e)return;const o=s.records.map(a=>({...a.values,_id:a.id,_type:a.type,_title:a.title}));ln.splice(0,ln.length,...o.length?o:[{}])}catch{t===e&&ln.splice(0,ln.length,...n.length?n.map(s=>({_id:s})):[{}])}k.ui.record>=ln.length&&(k.ui.record=0)},{immediate:!0})}async function tp(){if(!k.ui.printing){sr(),k.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(k.template)),t=await _d({template:e,templateId:null,sheet:e.sheet,records:ln,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.blockedUrl?Ct(_("The browser blocked the new tab."),"error",{href:t.blockedUrl,label:_("Open the PDF")}):t.engine==="server"&&Ct(_("Test sheet ready: {labels} label(s), {pages} page(s)",{labels:t.labels,pages:t.pages}))}catch(e){console.error(e),Ct(e.message||_("Printing the test sheet failed"),"error")}finally{k.ui.printing=!1}}}function Md(){zf();const e=td();id(),Cd(),ld({pristine:e})}const El=/SM-X30\d/i;function Td(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}function Ed(){const e=new URLSearchParams(location.search).get("appareil");if(e==="tablette"||e==="ordinateur")return{tablet:e==="tablette",source:"parameter"};const t=Td("comodo_appareil");return t==="tablette"||t==="ordinateur"?{tablet:t==="tablette",source:"cookie"}:El.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const tn=be({tablet:!1,source:null});function Ad(){Object.assign(tn,Ed()),!tn.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{El.test(e.model||"")&&Object.assign(tn,{tablet:!0,source:"client hint"})}).catch(()=>{})}const Ee=be({name:"editor",templateId:null}),ti=be({from:"set",fromUrl:!1}),Eo={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Al={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Pd={print:!0,editTemplates:!0,manageShared:!0,configure:!0},Mt=be({schema:fe(()=>$?X.schema&&X.schema.state||"error":"ok"),engine:fe(()=>$?X.engine&&X.engine.state||"missing":"ok"),rights:fe(()=>$?X.rights||{}:Pd)}),Ld=()=>!tn.tablet&&Mt.schema!=="newer"&&!!(Mt.rights.editTemplates||Mt.rights.manageShared);function vr(e,t){Ee.name=e,Ee.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Al[e]}`),t&&setTimeout(()=>Ct(t),0)}function Cr(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),r=$?X.route&&Eo[X.route]||"print":ti.fromUrl||tn.tablet?"print":"editor";if(Ee.name=Eo[t]||r,Ee.templateId=n||null,["absent","error","outdated"].includes(Mt.schema)||Ee.name!=="install"&&Ee.name!=="config"&&Mt.engine!=="ok"){Ee.name!=="install"&&vr("install");return}if(Ee.name==="config"&&!Mt.rights.configure)return vr("print",_("Configuration is reserved for labelStudio administrators"));if(tn.tablet&&(Ee.name==="editor"||Ee.name==="config"))return vr("print",_("Templates can only be edited on a computer"));if(Ee.name==="editor"&&!Ld())return vr("print",_("You are not allowed to edit templates"))}function kd(){const e=new URLSearchParams(location.search).get("from");return Object.assign(ti,{from:Xn[e]?e:"set",fromUrl:!!Xn[e]}),Cr(),window.addEventListener("hashchange",Cr),()=>window.removeEventListener("hashchange",Cr)}function np(e,t=null){const n="#/"+(Al[e]||"imprimer")+(t?"/"+t:"");location.hash===n?Cr():location.hash=n}const rp=()=>$?F:Xn[ti.from];function ip(e){ti.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const hs=(e,t)=>{const n=e.__vccOpts||e;for(const[r,i]of t)n[r]=i;return n},Rd=["width","height","stroke-width"],Od=["d"],Id={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},r=fe(()=>n[t.name]||n.info);return(i,s)=>(Ae(),Ve("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(Ae(!0),Ve(we,null,Gc(r.value,(o,a)=>(Ae(),Ve("path",{key:a,d:o},null,8,Od))),128))],8,Rd))}},Jt=hs(Id,[["__scopeId","data-v-481046cf"]]),Bd={key:0,class:"boot err screen-error"},Nd={key:1,class:"boot"},Dd={__name:"ScreenFallback",props:{error:{type:Error,default:null}},setup(e){const t=()=>location.reload();return(n,r)=>e.error?(Ae(),Ve("div",Bd,[oe(Jt,{name:"warning",size:18}),Rt(Ue(ce(_)("This screen could not be loaded."))+" ",1),Kn("button",{class:"btn",onClick:t},Ue(ce(_)("Reload the page")),1)])):(Ae(),Ve("div",Nd,[oe(Jt,{name:"clock",size:18}),Rt(Ue(ce(_)("Loading…")),1)]))}},Ao=hs(Dd,[["__scopeId","data-v-47ae7d8e"]]),Pl=new WeakMap;function En(e){let t=null;const n=()=>t??(t=e().catch(i=>{throw t=null,Fd(i)})),r=Oc({loader:n,loadingComponent:Ao,errorComponent:Ao,delay:200});return Pl.set(r,n),r}function zd(e){return Pl.get(e)?.()??Promise.resolve()}function Fd(e){if(!(e instanceof Error))return e;const t=new(e instanceof TypeError?TypeError:Error)(String(e.message).replace(/\b[a-z][\w+.-]*:\/\/\S*\/([^/\s]+)/gi,"$1"));return t.stack=t.name+": "+t.message,t}const qd={key:0,class:"newer"},jd={key:2,class:"boot"},Hd={key:3,class:"boot err"},Ud={key:4,class:"boot err"},Vd=["href"],$d={__name:"App",setup(e){const t=En(()=>Tn(()=>import("./TabletScreen-BE5MdlYr.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)),n=En(()=>Tn(()=>import("./EditorScreen-2ibcj9J7.js"),__vite__mapDeps([6,1,2,7,8,9]),import.meta.url)),r=En(()=>Tn(()=>import("./PrintScreen-BsasCpPC.js"),__vite__mapDeps([10,1,2,3,4,7,8,11]),import.meta.url)),i=En(()=>Tn(()=>import("./InstallScreen-CBS3Ouis.js"),__vite__mapDeps([12,13]),import.meta.url)),s=En(()=>Tn(()=>import("./ConfigScreen-B64lGefk.js"),__vite__mapDeps([14,15]),import.meta.url)),o=fe(()=>!$||F.ready),a=fe(()=>["ok","newer"].includes(Mt.schema)&&Mt.engine==="ok"),l=Zt(!1),u=Zt(null);async function c(){if(u.value=null,!($&&(!l.value||F.error)&&(F.error=null,F.ready=!1,await Jf(),F.error))){l.value=!0;try{await cd($?F.table:null)}catch(g){console.error(g);const v=g instanceof Error?g.message:g?String(g):"";u.value={message:v||_("unknown error")}}}}const h=fe(()=>Ee.name==="install"?i:Ee.name==="config"?s:!o.value||F.error&&$||u.value?null:tn.tablet?t:Ee.name==="print"?r:n);async function m(){await Gi();try{await zd(h.value)}catch{}await new Promise(g=>setTimeout(g,0))}Yi(async()=>{(!$||a.value)&&await c(),await m(),Jn("ready",{route:Ee.name})}),ct(a,(g,v)=>{$&&g&&!v&&!l.value&&c()});const S={print:_("Print labels"),editor:_("Label editor"),config:_("labelStudio configuration"),install:_("labelStudio installation")};return ct(()=>Ee.name,g=>{document.title=S[g]||_("Labels"),Jn("title",{title:document.title})},{immediate:!0}),(g,v)=>(Ae(),Ve(we,null,[ce($)&&ce(Mt).schema==="newer"?(Ae(),Ve("div",qd,[oe(Jt,{name:"warning",size:14}),Rt(Ue(ce(_)("Plugin version older than the database: template editing disabled")),1)])):Ln("",!0),h.value?(Ae(),Rr(Kc(h.value),{key:1})):o.value?ce(F).error&&ce($)?(Ae(),Ve("div",Hd,[oe(Jt,{name:"warning",size:18}),Rt(Ue(ce(F).error.message)+" ",1),Kn("button",{class:"btn",onClick:c},Ue(ce(_)("Retry")),1)])):u.value?(Ae(),Ve("div",Ud,[oe(Jt,{name:"warning",size:18}),Rt(Ue(ce(_)("The template library could not be loaded: {message}",{message:u.value.message}))+" ",1),Kn("button",{class:"btn",onClick:c},Ue(ce(_)("Retry")),1)])):Ln("",!0):(Ae(),Ve("div",jd,[oe(Jt,{name:"clock",size:18}),Rt(Ue(ce(_)("Preparing the selection…")),1)])),oe(ju,{name:"toast"},{default:fa(()=>[ce(Qe)?(Ae(),Ve("div",{key:0,class:jr(["toast",ce(Qe).kind])},[oe(Jt,{name:ce(Qe).kind==="error"?"warning":"check",size:14},null,8,["name"]),Rt(Ue(ce(Qe).msg)+" ",1),ce(Qe).link?(Ae(),Ve("a",{key:0,href:ce(Qe).link.href,target:"_blank",rel:"noopener",onClick:v[0]||(v[0]=(...P)=>ce(xo)&&ce(xo)(...P))},Ue(ce(Qe).link.label),9,Vd)):Ln("",!0)],2)):Ln("",!0)]),_:1})],64))}},Kd=hs($d,[["__scopeId","data-v-1941fb02"]]),Wd=10,bi=new Set;function Gd(e,t){return(e&&(e instanceof fn||e.constructor===Error)&&typeof e.message=="string"?e.message:"")||t}function Qd(e){const t=String(e.stack||"").split(`
`).map(n=>n.trim()).filter(Boolean);return t.length&&(t[0]===e.name||t[0].startsWith(e.name+":"))&&t.shift(),t.filter(n=>/^at\s|@/.test(n)).slice(0,2).join(" | ")}function Jd(e){if(!(e instanceof Error))return"Non-error value: "+typeof e;const t=Qd(e),n=e instanceof SyntaxError?"(message withheld)":String(e.message).slice(0,200);return`${e.name}: ${n}${t?" @ "+t:""}`}const Yd=new Set(["TIMEOUT","QUEUE_TIMEOUT"]);function Xd(e,t){if(e instanceof fn||e?.job&&!Yd.has(e.code))return;const n=Jd(e),r=t+"|"+n;bi.has(r)||bi.size>=Wd||(bi.add(r),jf(n,{where:String(t||"").slice(0,200)}))}function Po(e,t=_("Something went wrong."),n=""){console.error(e),Ct(Gd(e,t),"error"),Xd(e,n)}function Zd(e){const t=_("An unexpected error occurred. If it happens again, reload the page.");e.config.errorHandler=(n,r,i)=>{const s=r?.$options?.__name||r?.$options?.name||"app";Po(n,t,`vue:${s}:${i}`)},window.addEventListener("unhandledrejection",n=>{n.preventDefault(),Po(n.reason,t,"unhandledrejection")})}function eh(){Ad(),ud();const e=qf();Md();const t=kd();return()=>{e(),t()}}const Ll=bf(Kd);Zd(Ll);eh();Ll.mount("#app");export{xl as $,Po as A,Ct as B,k as C,ns as D,_h as E,we as F,$ as G,sl as H,Jt as I,sd as J,vt as K,fa as L,nh as M,hh as N,lh as O,uh as P,fh as Q,Qr as R,Ah as S,jh as T,Gh as U,Bi as V,ln as W,Uh as X,fs as Y,Wh as Z,hs as _,Ae as a,ch as a$,Hh as a0,Qh as a1,Vh as a2,$h as a3,oh as a4,np as a5,wh as a6,Dh as a7,wo as a8,zh as a9,bd as aA,Mh as aB,_d as aC,ep as aD,Zh as aE,rp as aF,ih as aG,Lh as aH,Kh as aI,kf as aJ,ip as aK,ti as aL,Jh as aM,dd as aN,at as aO,Ya as aP,Xa as aQ,Ih as aR,Zf as aS,Re as aT,X as aU,gh as aV,Tf as aW,Th as aX,Uf as aY,vh as aZ,bh as a_,tp as aa,Ff as ab,ge as ac,Fh as ad,ah as ae,dh as af,qh as ag,be as ah,yh as ai,Eh as aj,Gi as ak,ya as al,Nh as am,Bh as an,rh as ao,Fi as ap,sh as aq,xh as ar,ph as as,Xh as at,ds as au,mh as av,Ch as aw,Sh as ax,Ld as ay,Ce as az,Kn as b,Ve as c,oe as d,Ue as e,Rt as f,Ln as g,Rr as h,F as i,Oh as j,Ee as k,Me as l,je as m,jr as n,Yi as o,Ph as p,Zt as q,Gc as r,cl as s,_ as t,ce as u,Yh as v,ct as w,fe as x,Rh as y,kh as z};
