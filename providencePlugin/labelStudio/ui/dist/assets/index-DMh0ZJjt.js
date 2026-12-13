const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./TabletScreen-lyCDSRSm.js","./TemplateThumb-JbOSNNP2.js","./TemplateThumb-CRHJxTCA.css","./SheetPages-D4KXo8bJ.js","./SheetPages-roKEdSPA.css","./TabletScreen-CaGM-KJ6.css","./EditorScreen-D70LYGfq.js","./DemoMenu-DUEnEVOq.js","./DemoMenu-WOSNCUYx.css","./EditorScreen-BUYz5NJX.css","./PrintScreen-CqfefdF3.js","./PrintScreen-BeG4i5Az.css","./InstallScreen-KWteUzME.js","./InstallScreen-CxzoRRQS.css","./ConfigScreen-B9Yho7Bo.js","./ConfigScreen-AM4SY96_.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function qi(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const re={},Yt=[],lt=()=>{},No=()=>!1,zr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),qr=e=>e.startsWith("onUpdate:"),de=Object.assign,ji=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},ql=Object.prototype.hasOwnProperty,Q=(e,t)=>ql.call(e,t),N=Array.isArray,Ot=e=>wn(e)==="[object Map]",Tt=e=>wn(e)==="[object Set]",Es=e=>wn(e)==="[object Date]",H=e=>typeof e=="function",ae=e=>typeof e=="string",Ye=e=>typeof e=="symbol",X=e=>e!==null&&typeof e=="object",Do=e=>(X(e)||H(e))&&H(e.then)&&H(e.catch),Fo=Object.prototype.toString,wn=e=>Fo.call(e),jl=e=>wn(e).slice(8,-1),zo=e=>wn(e)==="[object Object]",Hi=e=>ae(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Bn=qi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Hl=1e4,jr=e=>{let t=Object.create(null),n=0;return(r=>{const i=t[r];return i!==void 0?i:(++n>Hl&&(t=Object.create(null),n=1),t[r]=e(r))})},Ul=/-\w/g,ke=jr(e=>e.replace(Ul,t=>t.slice(1).toUpperCase())),Vl=/\B([A-Z])/g,Ft=jr(e=>e.replace(Vl,"-$1").toLowerCase()),Hr=jr(e=>e.charAt(0).toUpperCase()+e.slice(1)),oi=jr(e=>e?`on${Hr(e)}`:""),ot=(e,t)=>!Object.is(e,t),wr=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},qo=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},tr=e=>{const t=parseFloat(e);return isNaN(t)?e:t},$l=e=>{const t=ae(e)?Number(e):NaN;return isNaN(t)?e:t};let As;const Ur=()=>As||(As=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ui(e){if(N(e)){const t={};for(let n=0;n<e.length;n++){const r=e[n],i=ae(r)?Ql(r):Ui(r);if(i)for(const s in i)t[s]=i[s]}return t}else if(ae(e)||X(e))return e}const Kl=/;(?![^(]*\))/g,Wl=/:([^]+)/,Gl=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Ql(e){const t={};return e.replace(Gl,n=>n.startsWith("/*")?"":n).split(Kl).forEach(n=>{if(n){const r=n.split(Wl);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function Vr(e){let t="";if(ae(e))t=e;else if(N(e))for(let n=0;n<e.length;n++){const r=Vr(e[n]);r&&(t+=r+" ")}else if(X(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Jl="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Yl=qi(Jl);function jo(e){return!!e||e===""}function Xl(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Xe(e[i],t[i],n);return r}function Ps(e,t,n){if(e.size!==t.size)return!1;const r=Array.from(t),i=new Uint8Array(r.length);for(const s of e){let o=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Xe(s,r[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function Zl(e,t,n){let r=Ot(e),i=Ot(t);if(r||i||(r=Tt(e),i=Tt(t),r||i))return r&&i?Ps(e,t,n):!1;const s=Object.keys(e).length,o=Object.keys(t).length;if(s!==o)return!1;for(const a in e){const l=Q(e,a),f=Q(t,a);if(l&&!f||!l&&f||!Xe(e[a],t[a],n))return!1}return ks(e)===ks(t)}function Ls(e,t,n,r){n||(n=[new Map,new Map]);const[i,s]=n;if(i.has(e)||s.has(t))return i.get(e)===t&&s.get(t)===e;i.set(e,t),s.set(t,e);const o=r(e,t,n);return i.delete(e),s.delete(t),o}function Xe(e,t,n){if(e===t)return!0;let r=Es(e),i=Es(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=Ye(e),i=Ye(t),r||i?e===t:(r=N(e),i=N(t),r||i?r&&i?Ls(e,t,n,Xl):!1:(r=X(e),i=X(t),r||i?!r||!i?!1:Ls(e,t,n,Zl):String(e)===String(t))))}function Vi(e,t){return e.findIndex(n=>Xe(n,t))}function ks(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?wn(e):String(e)}const Ho=e=>!!(e&&e.__v_isRef===!0),Ve=e=>ae(e)?e:e==null?"":N(e)||X(e)&&(e.toString===Fo||!H(e.toString))?Ho(e)?Ve(e.value):JSON.stringify(e,Uo,2):String(e),Uo=(e,t)=>Ho(t)?Uo(e,t.value):Ot(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[r,i],s)=>(n[ai(r,s)+" =>"]=i,n),{})}:Tt(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ai(n))}:Ye(t)?ai(t):X(t)&&!N(t)&&!zo(t)?String(t):t,ai=(e,t="")=>{var n;return Ye(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let me;class Vo{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&me&&(me.active?(this.parent=me,this.index=(me.scopes||(me.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const r=this.scopes.slice();for(t=0,n=r.length;t<n;t++)r[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const i=this.scopes.slice();for(t=0,n=i.length;t<n;t++)i[t].resume()}const r=this.effects.slice();for(t=0,n=r.length;t<n;t++)r[t].resume()}}run(t){if(this._active){const n=me;try{return me=this,t()}finally{me=n}}}on(){++this._on===1&&(this.prevScope=me,me=this)}off(){if(this._on>0&&--this._on===0){if(me===this)me=this.prevScope;else{let t=me;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,r;for(n=0,r=this.effects.length;n<r;n++)this.effects[n].stop();for(this.effects.length=0,n=0,r=this.cleanups.length;n<r;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,r=i.length;n<r;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function $o(){return me}function Ko(e,t=!1){me&&(me.active?me.cleanups.push(e):e())}let se;const li=new WeakSet;class Wo{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,me&&(me.active?me.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,li.has(this)&&(li.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Qo(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Rs(this),Jo(this);const t=se,n=Je;se=this,Je=!0;try{return this.fn()}finally{Yo(this),se=t,Je=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Wi(t);this.deps=this.depsTail=void 0,Rs(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?li.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){xi(this)&&this.run()}get dirty(){return xi(this)}}let Go=0,Nn,Dn;function Qo(e,t=!1){if(e.flags|=8,t){e.next=Dn,Dn=e;return}e.next=Nn,Nn=e}function $i(){Go++}function Ki(){if(--Go>0)return;if(Dn){let t=Dn;for(Dn=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Nn;){let t=Nn;for(Nn=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){e||(e=r)}t=n}}if(e)throw e}function Jo(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Yo(e){let t,n=e.depsTail,r=n;for(;r;){const i=r.prevDep;r.version===-1?(r===n&&(n=i),Wi(r),ec(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=i}e.deps=t,e.depsTail=n}function xi(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Xo(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Xo(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Un)||(e.globalVersion=Un,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!xi(e))))return;e.flags|=2;const t=e.dep,n=se,r=Je;se=e,Je=!0;try{Jo(e);const i=e.fn(e._value);(t.version===0||ot(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{se=n,Je=r,Yo(e),e.flags&=-3}}function Wi(e,t=!1){const{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)Wi(s,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function ec(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Je=!0;const Zo=[];function ut(){Zo.push(Je),Je=!1}function ft(){const e=Zo.pop();Je=e===void 0?!0:e}function Rs(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=se;se=void 0;try{t()}finally{se=n}}}let Un=0;class tc{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Gi{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!se||!Je||se===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==se)n=this.activeLink=new tc(se,this),se.deps?(n.prevDep=se.depsTail,se.depsTail.nextDep=n,se.depsTail=n):se.deps=se.depsTail=n,ea(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const r=n.nextDep;r.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=r),n.prevDep=se.depsTail,n.nextDep=void 0,se.depsTail.nextDep=n,se.depsTail=n,se.deps===n&&(se.deps=r)}return n}trigger(t){this.version++,Un++,this.notify(t)}notify(t){$i();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Ki()}}}function ea(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)ea(r)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Si=new WeakMap,Zt=Symbol(""),Ci=Symbol(""),pn=Symbol("");function xe(e,t,n){if(Je&&se){let r=Si.get(e);r||Si.set(e,r=new Map);let i=r.get(n);i||(r.set(n,i=new Gi),i.map=r,i.key=n),i.track()}}function yt(e,t,n,r,i,s){const o=Si.get(e);if(!o){Un++;return}const a=l=>{l&&l.trigger()};if($i(),t==="clear")o.forEach(a);else{const l=N(e),f=l&&Hi(n);if(l&&n==="length"){const c=Number(r);o.forEach((h,m)=>{(m==="length"||m===pn||!Ye(m)&&m>=c)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),f&&a(o.get(pn)),t){case"add":l?f&&a(o.get("length")):(a(o.get(Zt)),Ot(e)&&a(o.get(Ci)));break;case"delete":l||(a(o.get(Zt)),Ot(e)&&a(o.get(Ci)));break;case"set":Ot(e)&&a(o.get(Zt));break}}Ki()}function on(e){const t=G(e);return t===e||(xe(t,"iterate",pn),ze(e))?t:Ze(e)?xt(e)?t.map(n=>Bt(je(n))):t.map(Bt):t.map(je)}function $r(e){return xe(e=G(e),"iterate",pn),e}const nc=e=>Bt(je(e));function gt(e){return Ze(e)?xt(e)?nc:Bt:je}const rc={__proto__:null,[Symbol.iterator](){return ci(this,Symbol.iterator,gt(this))},concat(...e){return on(this).concat(...e.map(t=>N(t)?on(t):t))},entries(){const e=gt(this);return ci(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return ht(this,"every",e,t,void 0,arguments)},filter(e,t){return ht(this,"filter",e,t,n=>n.map(gt(this)),arguments)},find(e,t){return ht(this,"find",e,t,n=>gt(this)(n),arguments)},findIndex(e,t){return ht(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return ht(this,"findLast",e,t,n=>gt(this)(n),arguments)},findLastIndex(e,t){return ht(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return ht(this,"forEach",e,t,void 0,arguments)},includes(...e){return ui(this,"includes",e)},indexOf(...e){return ui(this,"indexOf",e)},join(e){return on(this).join(e)},lastIndexOf(...e){return ui(this,"lastIndexOf",e)},map(e,t){return ht(this,"map",e,t,void 0,arguments)},pop(){return Cn(this,"pop")},push(...e){return Cn(this,"push",e)},reduce(e,...t){return Is(this,"reduce",e,t)},reduceRight(e,...t){return Is(this,"reduceRight",e,t)},shift(){return Cn(this,"shift")},some(e,t){return ht(this,"some",e,t,void 0,arguments)},splice(...e){return Cn(this,"splice",e)},toReversed(){return on(this).toReversed()},toSorted(e){return on(this).toSorted(e)},toSpliced(...e){return on(this).toSpliced(...e)},unshift(...e){return Cn(this,"unshift",e)},values(){return ci(this,"values",gt(this))}};function ci(e,t,n){const r=$r(e),i=r[t],s=i.call(r);if(r!==e&&!ze(e)){if(s[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(s));return o.next=()=>Os(s.next(),n),i!==ta[t]&&Object.defineProperties(o,{return:{get(){const a=s.return;return typeof a=="function"?a.bind(s):a}},throw:{get(){const a=s.throw;return typeof a=="function"?a.bind(s):a}}}),o}s._next=s.next,s.next=()=>Os(s._next(),n)}return s}function Os(e,t){return e.done||(e.value=t(e.value)),e}const ta=Array.prototype;function ht(e,t,n,r,i,s){const o=$r(e),a=o!==e&&!ze(e),l=o[t];if(l!==ta[t]){const h=l.apply(e,s);return a?je(h):h}let f=n;if(o!==e)if(a){const h=gt(e);f=function(m,S){return n.call(this,h(m),S,e)}}else n.length>2&&(f=function(h,m){return n.call(this,h,m,e)});const c=l.call(o,f,r);return a&&i?i(c):c}function Is(e,t,n,r){const i=$r(e),s=i!==e&&!ze(e);let o=n,a=!1;if(i!==e)if(s){const f=gt(e);a=r.length===0,o=function(c,h,m){return a&&(a=!1,c=f(c)),n.call(this,c,f(h),m,e)}}else n.length>3&&(o=function(f,c,h){return n.call(this,f,c,h,e)});const l=i[t](o,...r);return a?gt(e)(l):l}function ui(e,t,n){const r=G(e);xe(r,"iterate",pn);const i=r[t](...n);return(i===-1||i===!1)&&Yi(n[0])?(n[0]=G(n[0]),r[t](...n)):i}function Cn(e,t,n=[]){ut(),$i();const r=G(e)[t].apply(e,n);return Ki(),ft(),r}const ic=qi("__proto__,__v_isRef,__isVue"),na=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ye));function sc(e){Ye(e)||(e=String(e));const t=G(this);return xe(t,"has",e),t.hasOwnProperty(e)}class ra{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,r){if(n==="__v_skip")return t.__v_skip;const i=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return s;if(n==="__v_raw")return r===(i?s?mc:aa:s?oa:sa).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const o=N(t);if(!i){let l;if(o&&(l=rc[n]))return l;if(n==="hasOwnProperty")return sc}const a=Reflect.get(t,n,Te(t)?t:r);if((Ye(n)?na.has(n):ic(n))||(i||xe(t,"get",n),s))return a;if(Te(a)){const l=o&&Hi(n)?a:a.value;return i&&X(l)?Ti(l):l}return X(a)?i?Ti(a):ye(a):a}}class ia extends ra{constructor(t=!1){super(!1,t)}set(t,n,r,i){let s=t[n];const o=N(t)&&Hi(n);if(!this._isShallow){const f=Ze(s);if(!ze(r)&&!Ze(r)&&(s=G(s),r=G(r)),!o&&Te(s)&&!Te(r))return f||(s.value=r),!0}const a=o?Number(n)<t.length:Q(t,n),l=Reflect.set(t,n,r,Te(t)?t:i);return t===G(i)&&l&&(a?ot(r,s)&&yt(t,"set",n,r):yt(t,"add",n,r)),l}deleteProperty(t,n){const r=Q(t,n);t[n];const i=Reflect.deleteProperty(t,n);return i&&r&&yt(t,"delete",n,void 0),i}has(t,n){const r=Reflect.has(t,n);return(!Ye(n)||!na.has(n))&&xe(t,"has",n),r}ownKeys(t){return xe(t,"iterate",N(t)?"length":Zt),Reflect.ownKeys(t)}}class oc extends ra{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const ac=new ia,lc=new oc,cc=new ia(!0);const Mi=e=>e,cr=e=>Reflect.getPrototypeOf(e);function uc(e,t,n){return function(...r){const i=this.__v_raw,s=G(i),o=Ot(s),a=e==="entries"||e===Symbol.iterator&&o,l=e==="keys"&&o,f=i[e](...r),c=n?Mi:t?Bt:je;return!t&&xe(s,"iterate",l?Ci:Zt),de(Object.create(f),{next(){const{value:h,done:m}=f.next();return m?{value:h,done:m}:{value:a?[c(h[0]),c(h[1])]:c(h),done:m}}})}}function ur(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function fc(e,t){const n={get(i){const s=this.__v_raw,o=G(s),a=G(i);e||(ot(i,a)&&xe(o,"get",i),xe(o,"get",a));const{has:l}=cr(o),f=t?Mi:e?Bt:je;if(l.call(o,i))return f(s.get(i));if(l.call(o,a))return f(s.get(a));s!==o&&s.get(i)},get size(){const i=this.__v_raw;return!e&&xe(G(i),"iterate",Zt),i.size},has(i){const s=this.__v_raw,o=G(s),a=G(i);return e||(ot(i,a)&&xe(o,"has",i),xe(o,"has",a)),i===a?s.has(i):s.has(i)||s.has(a)},forEach(i,s){const o=this,a=o.__v_raw,l=G(a),f=t?Mi:e?Bt:je;return!e&&xe(l,"iterate",Zt),a.forEach((c,h)=>i.call(s,f(c),f(h),o))}};return de(n,e?{add:ur("add"),set:ur("set"),delete:ur("delete"),clear:ur("clear")}:{add(i){const s=G(this),o=cr(s),a=G(i),l=!t&&!ze(i)&&!Ze(i)?a:i;return o.has.call(s,l)||ot(i,l)&&o.has.call(s,i)||ot(a,l)&&o.has.call(s,a)||(s.add(l),yt(s,"add",l,l)),this},set(i,s){!t&&!ze(s)&&!Ze(s)&&(s=G(s));const o=G(this),{has:a,get:l}=cr(o);let f=a.call(o,i);f||(i=G(i),f=a.call(o,i));const c=l.call(o,i);return o.set(i,s),f?ot(s,c)&&yt(o,"set",i,s):yt(o,"add",i,s),this},delete(i){const s=G(this),{has:o,get:a}=cr(s);let l=o.call(s,i);l||(i=G(i),l=o.call(s,i)),a&&a.call(s,i);const f=s.delete(i);return l&&yt(s,"delete",i,void 0),f},clear(){const i=G(this),s=i.size!==0,o=i.clear();return s&&yt(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=uc(i,e,t)}),n}function Qi(e,t){const n=fc(e,t);return(r,i,s)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_isShallow"?t:i==="__v_raw"?r:Reflect.get(Q(n,i)&&i in r?n:r,i,s)}const dc={get:Qi(!1,!1)},hc={get:Qi(!1,!0)},pc={get:Qi(!0,!1)};const sa=new WeakMap,oa=new WeakMap,aa=new WeakMap,mc=new WeakMap;function gc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ye(e){return Ze(e)?e:Ji(e,!1,ac,dc,sa)}function bc(e){return Ji(e,!1,cc,hc,oa)}function Ti(e){return Ji(e,!0,lc,pc,aa)}function Ji(e,t,n,r,i){if(!X(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const s=i.get(e);if(s)return s;const o=gc(jl(e));if(o===0)return e;const a=new Proxy(e,o===2?r:n);return i.set(e,a),a}function xt(e){return Ze(e)?xt(e.__v_raw):!!(e&&e.__v_isReactive)}function Ze(e){return!!(e&&e.__v_isReadonly)}function ze(e){return!!(e&&e.__v_isShallow)}function Yi(e){return e?!!e.__v_raw:!1}function G(e){const t=e&&e.__v_raw;return t?G(t):e}function vc(e){return!Q(e,"__v_skip")&&Object.isExtensible(e)&&qo(e,"__v_skip",!0),e}const je=e=>X(e)?ye(e):e,Bt=e=>X(e)?Ti(e):e;function Te(e){return e?e.__v_isRef===!0:!1}function en(e){return ca(e,!1)}function la(e){return ca(e,!0)}function ca(e,t){return Te(e)?e:new yc(e,t)}class yc{constructor(t,n){this.dep=new Gi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:G(t),this._value=n?t:je(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,r=this.__v_isShallow||ze(t)||Ze(t);t=r?t:G(t),ot(t,n)&&(this._rawValue=t,this._value=r?t:je(t),this.dep.trigger())}}function le(e){return Te(e)?e.value:e}const wc={get:(e,t,n)=>t==="__v_raw"?e:le(Reflect.get(e,t,n)),set:(e,t,n,r)=>{const i=e[t];return Te(i)&&!Te(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function ua(e){return xt(e)?e:new Proxy(e,wc)}class _c{constructor(t,n,r){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Gi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Un-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&se!==this)return Qo(this,!0),!0}get value(){const t=this.dep.track();return Xo(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function xc(e,t,n=!1){let r,i;return H(e)?r=e:(r=e.get,i=e.set),new _c(r,i,n)}const fr={},Er=new WeakMap;let Wt;function Sc(e,t=!1,n=Wt){if(n){let r=Er.get(n);r||Er.set(n,r=[]),r.push(e)}}function Cc(e,t,n=re){const{immediate:r,deep:i,once:s,scheduler:o,augmentJob:a,call:l,onStop:f}=n,c=j=>i?j:ze(j)||i===!1||i===0?rt(j,1):rt(j);let h,m,S,g,w=!1,C=!1;if(Te(e)?(m=()=>e.value,w=ze(e)):xt(e)?(m=()=>c(e),w=!0):N(e)?(C=!0,w=e.some(j=>xt(j)||ze(j)),m=()=>e.map(j=>{if(Te(j))return j.value;if(xt(j))return c(j);if(H(j))return l?l(j,2):j()})):H(e)?t?m=l?()=>l(e,2):e:m=()=>{if(S){ut();try{S()}finally{ft()}}const j=Wt;Wt=h;try{return l?l(e,3,[g]):e(g)}finally{Wt=j}}:m=lt,t&&i){const j=m,B=i===!0?1/0:i;m=()=>rt(j(),C?B+1:B)}const R=$o(),L=()=>{h.stop(),R&&R.active&&ji(R.effects,h)};let V=!1;if(s&&t){const j=t;t=(...B)=>{V=!0;try{return j(...B)}finally{L()}}}let U=C?new Array(e.length).fill(fr):fr;const $=j=>{if(!(V||!(h.flags&1)||!h.dirty&&!j))if(t){const B=h.run();if(j||i||w||(C?B.some((k,F)=>ot(k,U[F])):ot(B,U))){const k=Wt;ut();try{S&&S(),Wt=h;const F=[B,U===fr?void 0:C&&U[0]===fr?[]:U,g];U=B,l?l(t,3,F):t(...F)}finally{Wt=k,ft()}}}else h.run()};return a&&a($),h=new Wo(m),h.scheduler=o?()=>o($,!1):$,g=j=>Sc(j,!1,h),S=h.onStop=()=>{const j=Er.get(h);if(j){if(l)l(j,4);else for(const B of j)B();Er.delete(h)}},f&&(h.onStop=()=>{S(),f()}),t?r?$(!0):U=h.run():o?o($.bind(null,!0),!0):h.run(),L.pause=h.pause.bind(h),L.resume=h.resume.bind(h),L.stop=L,L}function rt(e,t=1/0,n){if(t<=0||!X(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Te(e))rt(e.value,t,n);else if(N(e))if(xt(e)&&!Ze(e)&&!ze(e)){const r=G(e);xe(r,"iterate",pn);for(let i=0;i<r.length;i++){const s=r[i];rt(Te(s)?s:je(s),t,n)}}else for(let r=0;r<e.length;r++)rt(e[r],t,n);else if(Tt(e)||Ot(e))e.forEach(r=>{rt(r,t,n)});else if(zo(e)){for(const i in e)rt(e[i],t,n);const r=G(e);for(const i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&rt(e[i],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function nr(e,t,n,r){try{return r?e(...r):e()}catch(i){rr(i,t,n)}}function Ke(e,t,n,r){if(H(e)){const i=nr(e,t,n,r);return i&&Do(i)&&i.catch(s=>{rr(s,t,n,void 0,!0)}),i}if(N(e)){const i=[];for(let s=0;s<e.length;s++)i.push(Ke(e[s],t,n,r));return i}}function rr(e,t,n,r=!0,i=!1){const s=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||re;if(t){let l=t.parent;const f=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!i||l.scope.active)){for(let m=0;m<h.length;m++)if(h[m](e,f,c)===!1)return}l=l.parent}if(o){ut(),nr(o,null,10,[e,f,c]),ft();return}}Mc(e,n,s,r,a)}function Mc(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}const Le=[];let Qe=-1;const it=[];let kt=null,ln=0;const fa=Promise.resolve();let Ar=null;function Xi(e){const t=Ar||fa;return e?t.then(this?e.bind(this):e):t}function Tc(e){let t=Qe+1,n=Le.length;for(;t<n;){const r=t+n>>>1,i=Le[r],s=Vn(i);s<e||s===e&&i.flags&2?t=r+1:n=r}return t}function Kr(e){if(!(e.flags&1)){const t=Vn(e),n=Le[Le.length-1];!n||!(e.flags&2)&&t>=Vn(n)?Le.push(e):Le.splice(Tc(t),0,e),e.flags|=1,da()}}function da(){Ar||(Ar=fa.then(ma))}function Ec(e){if(!N(e))kt&&e.id===-1?kt.splice(ln+1,0,e):e.flags&1||(it.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)it.push(e[t]);da()}function ha(e,t,n,r=Qe+1){for(;r<Le.length;r++){const i=Le[r];if(i&&i.flags&2){if(e&&i.id!==e.uid||t!==void 0&&!(i.id>=t))continue;Le.splice(r,1),r=e?r-1:Qe,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function pa(e,t,n=0){if(it.length){let r=it,i=0;if(t){r=[];for(let o=0;o<it.length;o++){const a=it[o];(a.i!==void 0?!a.i||a.i.uid<n:t.has(a))?it[i++]=a:r.push(a)}}const s=[...new Set(r)].sort((o,a)=>Vn(o)-Vn(a));if(it.length=i,kt){for(let o=0;o<s.length;o++)kt.push(s[o]);return}for(kt=s,ln=0;ln<kt.length;ln++){const o=kt[ln];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}kt=null,ln=0}}let fi=!1;function Ac(e,t){if(fi){e();return}const n=t===void 0?void 0:new Set(it);e(),fi=!0;try{ha(void 0,t),pa(void 0,n,t)}finally{fi=!1}}const Vn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function ma(e){try{for(Qe=0;Qe<Le.length;Qe++){const t=Le[Qe];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),nr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Qe<Le.length;Qe++){const t=Le[Qe];t&&(t.flags&=-2)}Qe=-1,Le.length=0,pa(),Ar=null,(Le.length||it.length)&&ma()}}let Ce=null,ga=null;function Pr(e){const t=Ce;return Ce=e,ga=e&&e.type.__scopeId||null,t}function ba(e,t=Ce,n){if(!t||e._n)return e;const r=(...i)=>{r._d&&Or(-1);const s=Pr(t),o=St.length;let a;try{a=e(...i)}finally{for(let l=St.length;l>o;l--)ss();Pr(s),r._d&&Or(1)}return a};return r._n=!0,r._c=!0,r._d=!0,r}function Th(e,t){if(Ce===null)return e;const n=Jr(Ce),r=e.dirs||(e.dirs=[]);for(let i=0;i<t.length;i++){let[s,o,a,l=re]=t[i];s&&(H(s)&&(s={mounted:s,updated:s}),s.deep&&rt(o),r.push({dir:s,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return e}function Ht(e,t,n,r){let i=e;if(r==="beforeMount")e._mount=e;else if(r==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(r==="mounted"){const a=e._latest;e._mount=e._latest=void 0,a&&(i=a,a._mount=void 0)}const s=i.dirs,o=t&&t.dirs;for(let a=0;a<s.length;a++){let l=s[a];o?l.oldValue=o[a].value:r==="mounted"&&l.oldValue!==void 0&&(l=de({},l,{oldValue:void 0}));let f=l.dir[r];f&&(ut(),Ke(f,n,8,[e.el,l,i,t]),ft())}}function Pc(e,t){if(Se){let n=Se.provides;const r=Se.parent&&Se.parent.provides;r===n&&(n=Se.provides=Object.create(r)),n[e]=t}}function _r(e,t,n=!1){const r=os();if(r||fn){let i=fn?fn._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&H(t)?t.call(r&&r.proxy):t}}const Lc=Symbol.for("v-scx"),kc=()=>_r(Lc);function Eh(e,t){return Zi(e,null,t)}function ct(e,t,n){return Zi(e,t,n)}function Zi(e,t,n=re){const{immediate:r,deep:i,flush:s,once:o}=n,a=de({},n),l=t&&r||!t&&s!=="post";let f;if(gn){if(s==="sync"){const g=kc();f=g.__watcherHandles||(g.__watcherHandles=[])}else if(!l){const g=()=>{};return g.stop=lt,g.resume=lt,g.pause=lt,g}}let c=Se,h;if(c&&$o()!==c.scope)if(c.scope.active){const g=c.scope.run(()=>new Vo);g.run(()=>Ko(()=>Promise.resolve().then(()=>{c=null,h&&(h.i=null)}))),a.onStop=()=>g.stop()}else c=null;a.call=(g,w,C)=>Ke(g,c,w,C);let m=!1;s==="post"?a.scheduler=g=>{g.i=c,Ae(g,c&&c.suspense)}:s!=="sync"&&(m=!0,a.scheduler=(g,w)=>{w?g():Kr(g)}),a.augmentJob=g=>{h=g,t&&(g.flags|=4),m&&(g.flags|=2,c&&(g.id=c.uid,g.i=c))};const S=Cc(e,t,a);return gn&&(f?f.push(S):l&&S()),S}function Rc(e,t,n){const r=this.proxy,i=ae(e)?e.includes(".")?va(r,e):()=>r[e]:e.bind(r,r);let s;H(t)?s=t:(s=t.handler,n=t);const o=sr(this),a=Zi(i,s.bind(r),n);return o(),a}function va(e,t){const n=t.split(".");return()=>{let r=e;for(let i=0;i<n.length&&r;i++)r=r[n[i]];return r}}const Lt=new WeakMap,ya=Symbol("_vte"),Wr=e=>e.__isTeleport,Gt=e=>e&&(e.disabled||e.disabled===""),Oc=e=>e&&(e.defer||e.defer===""),Bs=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ns=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Ei=(e,t)=>{const n=e&&e.to;return ae(n)?t?t(n):null:n},Ic={name:"Teleport",__isTeleport:!0,process(e,t,n,r,i,s,o,a,l,f){const{mc:c,pc:h,pbc:m,o:{insert:S,querySelector:g,createText:w,createComment:C,parentNode:R}}=f,L=Gt(t.props);let{dynamicChildren:V}=t;const U=(B,k,F)=>{B.shapeFlag&16&&c(B.children,k,F,i,s,o,a,l)},$=(B=t)=>{const k=Gt(B.props),F=B.target=Ei(B.props,g),J=Ai(F,B,w,S);F&&(o!=="svg"&&Bs(F)?o="svg":o!=="mathml"&&Ns(F)&&(o="mathml"),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(F),k||(U(B,F,J),Ln(B,!1)))},j=B=>{const k=()=>{if(Lt.get(B)===k){if(Lt.delete(B),Gt(B.props)){const F=R(B.el)||n;U(B,F,B.anchor),Ln(B,!0)}$(B)}};Lt.set(B,k),Ae(k,s)};if(e==null){const B=t.el=w(""),k=t.anchor=w("");if(S(B,n,r),S(k,n,r),Oc(t.props)||s&&s.pendingBranch){j(t);return}L&&(U(t,n,k),Ln(t,!0)),$()}else{t.el=e.el;const B=t.anchor=e.anchor,k=Lt.get(e);if(k){k.flags|=8,Lt.delete(e),j(t);return}t.targetStart=e.targetStart;const F=t.target=e.target,J=t.targetAnchor=e.targetAnchor,Z=Gt(e.props),P=Z?n:F,ee=Z?B:J;if(o==="svg"||Bs(F)?o="svg":(o==="mathml"||Ns(F))&&(o="mathml"),V?(m(e.dynamicChildren,V,P,i,s,o,a),is(e,t,!0)):l||h(e,t,P,ee,i,s,o,a,!1),L)Z?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):dr(t,n,B,f,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const he=Ei(t.props,g);he&&(t.target=he,dr(t,he,null,f,0))}else Z&&dr(t,F,J,f,1);Ln(t,L)}},remove(e,t,n,{um:r,o:{remove:i}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:f,targetAnchor:c,target:h,props:m}=e,S=Gt(m),g=s||!S,w=Lt.get(e);if(w&&(w.flags|=8,Lt.delete(e)),h&&(i(f),i(c)),s&&i(l),!w&&(S||h)&&o&16)for(let C=0;C<a.length;C++){const R=a[C];r(R,t,n,g,!!R.dynamicChildren)}},move:dr,hydrate:Bc};function dr(e,t,n,{o:{insert:r},m:i},s=2){s===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);const{el:o,anchor:a,shapeFlag:l,children:f,props:c}=e,h=s===2;if(h&&r(o,t,n),!Lt.has(e)&&(!h||Gt(c))&&l&16)for(let m=0;m<f.length;m++)i(f[m],t,n,2);h&&r(a,t,n)}function Bc(e,t,n,r,i,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:f,createText:c}},h){function m(C,R){let L=R;for(;L;){if(L&&L.nodeType===8){if(L.data==="teleport start anchor")t.targetStart=L;else if(L.data==="teleport anchor"){t.targetAnchor=L,C._lpa=t.targetAnchor&&o(t.targetAnchor);break}}L=o(L)}}function S(C,R){R.anchor=h(o(C),R,a(C),n,r,i,s)}const g=t.target=Ei(t.props,l),w=Gt(t.props);if(g){const C=g._lpa||g.firstChild;if(t.shapeFlag&16)if(w)m(g,C),S(e,t),t.targetAnchor||Ai(g,t,c,f,a(e)===g?e:null);else{t.anchor=o(e),m(g,C);const R=!!t.targetAnchor;R||Ai(g,t,c,f),h(R?C&&o(C):null,t,g,n,r,i,s,t.targetAnchor)}Ln(t,w)}else w&&t.shapeFlag&16&&(S(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}const Ah=Ic;function Ln(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Ai(e,t,n,r,i=null){const s=t.targetStart=n(""),o=t.targetAnchor=n("");return s[ya]=o,e&&(r(s,e,i),r(o,e,i)),o}const Ie=Symbol("_leaveCb"),Mn=Symbol("_enterCb");function Nc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return ts(()=>{e.isMounted=!0}),Ma(()=>{e.isUnmounting=!0}),e}const Ue=[Function,Array],wa={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ue,onEnter:Ue,onAfterEnter:Ue,onEnterCancelled:Ue,onBeforeLeave:Ue,onLeave:Ue,onAfterLeave:Ue,onLeaveCancelled:Ue,onBeforeAppear:Ue,onAppear:Ue,onAfterAppear:Ue,onAppearCancelled:Ue},Dc={name:"BaseTransition",props:wa,setup(e,{slots:t}){const n=os(),r=Nc();return()=>{const i=t.default&&Sa(t.default(),!0),s=i&&i.length?_a(i):n.subTree?Rn():void 0;if(!s)return;const o=G(e),{mode:a}=o;if(r.isLeaving)return di(s);const l=Lr(s);if(!l)return di(s);const f=Pi(l,o,r,n);l.type!==Me&&tn(l,f);let c=n.subTree&&Lr(n.subTree);if(c&&c.type!==Me&&!Qt(c,l)&&$n(n.subTree)){let h=Pi(c,o,r,n);if(tn(c,h),a==="out-in"&&l.type!==Me)return r.isLeaving=!0,h.afterLeave=()=>{if(r.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const m=()=>{n.job.flags&8||n.update()};m.i=n,Kr(m)}else n.update();delete h.afterLeave,c=void 0},di(s);a==="in-out"&&l.type!==Me?h.delayLeave=(m,S,g)=>{const w=xa(r,c);w[String(c.key)]=c,m[Ie]=()=>{S(),m[Ie]=void 0,delete f.delayedLeave,delete h.delayLeave,c=void 0},f.delayedLeave=()=>{g(),delete f.delayedLeave,delete h.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return s}}};function _a(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Me){t=n;break}}return t}const Fc=Dc;function xa(e,t){const{leavingVNodes:n}=e;let r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function Pi(e,t,n,r){const{appear:i,mode:s,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:f,onEnterCancelled:c,onBeforeLeave:h,onLeave:m,onAfterLeave:S,onLeaveCancelled:g,onBeforeAppear:w,onAppear:C,onAfterAppear:R,onAppearCancelled:L}=t,V=String(e.key),U=xa(n,e),$=(k,F)=>{k&&Ke(k,r,9,F)},j=(k,F)=>{const J=F[1];$(k,F),N(k)?k.every(Z=>Z.length<=1)&&J():k.length<=1&&J()},B={mode:s,persisted:o,beforeEnter(k){let F=a;if(!n.isMounted)if(i)F=w||a;else return;k[Ie]&&k[Ie](!0);const J=U[V];if(J&&Qt(e,J)){let Z=J.el[Ie];if(!Z){const P=$n(J);Z=P&&P.el[Ie]}Z&&Z()}$(F,[k])},enter(k){if(k[Ie]){B.delayedLeave&&B.delayedLeave();return}let F=l,J=f,Z=c;if(!n.isMounted)if(i)F=C||l,J=R||f,Z=L||c;else return;let P=!1;k[Mn]=he=>{P||(P=!0,he?$(Z,[k]):$(J,[k]),B.delayedLeave&&B.delayedLeave(),k[Mn]=void 0)};const ee=k[Mn].bind(null,!1);F?j(F,[k,ee]):ee()},leave(k,F){const J=String(e.key);if(k[Mn]&&k[Mn](!0),n.isUnmounting)return F();$(h,[k]);let Z=!1;k[Ie]=ee=>{Z||(Z=!0,F(),ee?$(g,[k]):$(S,[k]),k[Ie]=void 0,U[J]===e&&delete U[J])};const P=k[Ie].bind(null,!1);U[J]=e,m?j(m,[k,P]):P()},clone(k){const F=Pi(k,t,n,r);return F.afterLeave=()=>{B.afterLeave&&B.afterLeave()},F.delayLeave=(J,Z,P)=>{B.delayLeave?B.delayLeave(J,Z,P):P()},F.delayedLeave=()=>{B.delayedLeave&&B.delayedLeave()},F}};return B}function di(e){if(ir(e))return e=Nt(e),e.children=null,e}function Lr(e){if(!ir(e))return Wr(e.type)&&e.children?_a(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&H(n.default))return n.default()}}function tn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;tn(Wr(n.type)&&Lr(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const r=n.isHydrating?n.pendingBranch:n.activeBranch;r&&tn(r,t.clone(r))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===ve&&N(e.children)){const n=Oa(e.children,!1);n&&tn(n,t)}}function Sa(e,t=!1,n){let r=[],i=0;for(let s=0;s<e.length;s++){let o=e[s];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:s);o.type===ve?(o.patchFlag&128&&i++,r=r.concat(Sa(o.children,t,a))):(t||o.type!==Me)&&r.push(a!=null?Nt(o,{key:a}):o)}if(i>1)for(let s=0;s<r.length;s++)r[s].patchFlag=-2;return r}function $n(e){if(e.component)return $n(e.component.subTree);if(e.type===ve){const t=N(e.children)&&Oa(e.children,!1);return t?$n(t):void 0}if(e.type!==Me)return e}function zc(e,t){return H(e)?de({name:e.name},t,{setup:e}):e}function Ph(){const e=os();return e?(e.appContext.config.idPrefix||"v")+"-"+e.ids[0]+e.ids[1]++:""}function es(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ds(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const kr=new WeakMap;function Fn(e,t,n,r,i=!1){if(N(e)){e.forEach((w,C)=>Fn(w,t&&(N(t)?t[C]:t),n,r,i));return}if(un(r)&&!i){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&Fn(e,t,n,r.component.subTree);return}const s=r.shapeFlag&4?Jr(r.component):r.el,o=i?null:s,{i:a,r:l}=e,f=t&&t.r,c=a.refs===re?a.refs={}:a.refs,h=a.setupState,m=G(h),S=h===re?No:w=>Ds(c,w)?!1:Q(m,w),g=(w,C)=>!(C&&Ds(c,C));if(f!=null&&f!==l){if(Fs(t),ae(f))c[f]=null,S(f)&&(h[f]=null);else if(Te(f)){const w=t;g(f,w.k)&&(f.value=null),w.k&&(c[w.k]=null)}}if(H(l))nr(l,a,12,[o,c]);else{const w=ae(l),C=Te(l);if(w||C){const R=()=>{if(e.f){const L=w?S(l)?h[l]:c[l]:g()||!e.k?l.value:c[e.k];if(i)N(L)&&ji(L,s);else if(N(L))L.includes(s)||L.push(s);else if(w)c[l]=[s],S(l)&&(h[l]=c[l]);else{const V=[s];g(l,e.k)&&(l.value=V),e.k&&(c[e.k]=V)}}else w?(c[l]=o,S(l)&&(h[l]=o)):C&&(g(l,e.k)&&(l.value=o),e.k&&(c[e.k]=o))};if(o){const L=()=>{R(),kr.delete(e)};L.id=-1,kr.set(e,L),Ae(L,n)}else Fs(e),R()}}}function Fs(e){const t=kr.get(e);t&&(t.flags|=8,kr.delete(e))}const zs=e=>e.nodeType===8;Ur().requestIdleCallback;Ur().cancelIdleCallback;function qc(e,t){if(zs(e)&&e.data==="["){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(zs(r))if(r.data==="]"){if(--n===0)break}else r.data==="["&&n++;r=r.nextSibling}}else t(e)}const un=e=>!!e.type.__asyncLoader;function jc(e){H(e)&&(e={loader:e});const{loader:t,loadingComponent:n,errorComponent:r,delay:i=200,hydrate:s,timeout:o,suspensible:a=!0,onError:l}=e;let f=null,c,h=0;const m=()=>(h++,f=null,S()),S=()=>{let g;return f||(g=f=t().catch(w=>{if(w=w instanceof Error?w:new Error(String(w)),l)return new Promise((C,R)=>{l(w,()=>C(m()),()=>R(w),h+1)});throw w}).then(w=>g!==f&&f?f:(w&&(w.__esModule||w[Symbol.toStringTag]==="Module")&&(w=w.default),c=w,w)))};return zc({name:"AsyncComponentWrapper",__asyncLoader:S,__asyncHydrate(g,w,C){const R=g.isConnected;let L=!1;(w.bu||(w.bu=[])).push(()=>L=!0);const V=()=>{L||!g.parentNode||R&&!g.isConnected||C()},U=s?()=>{const $=s(V,j=>qc(g,j));$&&(w.bum||(w.bum=[])).push($)}:V;c?U():S().then(()=>!w.isUnmounted&&U())},get __asyncResolved(){return c},setup(){const g=Se;if(es(g),c)return()=>hr(c,g);const w=$=>{f=null,rr($,g,13,!r,!0)};if(a&&g.suspense||gn)return S().then($=>()=>hr($,g)).catch($=>(w($),()=>r?oe(r,{error:$}):null));const C=en(!1),R=en(),L=en(!!i);let V,U;return Ko(()=>{V!=null&&clearTimeout(V),U!=null&&clearTimeout(U)}),i&&(U=setTimeout(()=>{g.isUnmounted||(L.value=!1)},i)),o!=null&&(V=setTimeout(()=>{if(!g.isUnmounted&&!C.value&&!R.value){const $=new Error(`Async component timed out after ${o}ms.`);w($),R.value=$}},o)),S().then(()=>{g.isUnmounted||(C.value=!0,g.parent&&ir(g.parent.vnode)&&g.parent.update())}).catch($=>{if(g.isUnmounted){f=null;return}w($),R.value=$}),()=>{if(C.value&&c)return hr(c,g);if(R.value&&r)return oe(r,{error:R.value});if(n&&!L.value)return hr(n,g)}}})}function hr(e,t){const{ref:n,props:r,children:i,ce:s}=t.vnode,o=oe(e,r,i);return o.ref=n,o.ce=s,delete t.vnode.ce,o}const ir=e=>e.type.__isKeepAlive;function Hc(e,t){Ca(e,"a",t)}function Uc(e,t){Ca(e,"da",t)}function Ca(e,t,n=Se){const r=e.__wdc||(e.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return e()});if(Kn(t,r,n),n){let i=n.parent;for(;i&&i.parent;)ir(i.parent.vnode)&&Vc(r,t,n,i),i=i.parent}}function Vc(e,t,n,r){const i=Kn(t,e,r,!0),s=Kn("um",()=>ji(r[t],i),n);s.flags=16}function Kn(e,t,n=Se,r=!1){if(n){const i=n[e]||(n[e]=[]),s=t.__weh||(t.__weh=(...o)=>{ut();const a=sr(n),l=Ke(t,n,e,o);return a(),ft(),l});return r?i.unshift(s):i.push(s),s}}const Et=e=>(t,n=Se)=>{(!gn||e==="sp")&&Kn(e,(...r)=>t(...r),n)},$c=Et("bm"),ts=Et("m"),Kc=Et("bu"),Wc=Et("u"),Ma=Et("bum"),Gc=Et("um"),Qc=Et("sp"),Jc=Et("rtg"),Yc=Et("rtc");function Xc(e,t=Se){Kn("ec",e,t)}const Zc="components",Ta=Symbol.for("v-ndc");function eu(e){return ae(e)?tu(Zc,e,!1)||e:e||Ta}function tu(e,t,n=!0,r=!1){const i=Ce||Se;if(i){const s=i.type;{const a=zu(s,!1);if(a&&(a===t||a===ke(t)||a===Hr(ke(t))))return s}const o=qs(i[e]||s[e],t)||qs(i.appContext[e],t);return!o&&r?s:o}}function qs(e,t){return e&&(e[t]||e[ke(t)]||e[Hr(ke(t))])}function Ea(e,t,n,r){let i;const s=n,o=N(e);if(o||ae(e)){const a=o&&xt(e);let l=!1,f=!1;a&&(l=!ze(e),f=Ze(e),e=$r(e)),i=new Array(e.length);for(let c=0,h=e.length;c<h;c++)i[c]=t(l?f?Bt(je(e[c])):je(e[c]):e[c],c,void 0,s)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)i=[];else{i=new Array(e);for(let a=0;a<e;a++)i[a]=t(a+1,a,void 0,s)}else if(X(e))if(e[Symbol.iterator])i=Array.from(e,(a,l)=>t(a,l,void 0,s));else{const a=Object.keys(e);i=new Array(a.length);for(let l=0,f=a.length;l<f;l++){const c=a[l];i[l]=t(e[c],c,l,s)}}else i=[];return i}function Lh(e,t,n,r,i,s){if(n==null&&(n={}),Ce.ce||Ce.parent&&un(Ce.parent)&&Ce.parent.ce){const f=n,c=Object.keys(f).length>0;return t!=="default"&&(f.name=t),_e(),Ir(ve,null,[oe("slot",f,r&&r())],c?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);const a=St.length;_e();let l;try{const f=o&&Aa(o(n)),c=n.key||s||f&&f.key;l=Ir(ve,{key:(c&&!Ye(c)?c:`_${t}`)+(!f&&r?"_fb":"")},f||(r?r():[]),f&&e._===1?64:-2)}catch(f){for(let c=St.length;c>a;c--)ss();throw f}finally{o&&o._c&&(o._d=!0)}return l}function Aa(e){return e.some(t=>mn(t)?!(t.type===Me||t.type===ve&&!Aa(t.children)):!0)?e:null}const Li=e=>e?Ga(e)?Jr(e):Li(e.parent):null,zn=de(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Li(e.parent),$root:e=>Li(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>La(e),$forceUpdate:e=>e.f||(e.f=()=>{Kr(e.update)}),$nextTick:e=>e.n||(e.n=Xi.bind(e.proxy)),$watch:e=>Rc.bind(e)}),hi=(e,t)=>e!==re&&!e.__isScriptSetup&&Q(e,t),nu={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:r,data:i,props:s,accessCache:o,type:a,appContext:l}=e;if(t[0]!=="$"){const m=o[t];if(m!==void 0)switch(m){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return s[t]}else{if(hi(r,t))return o[t]=1,r[t];if(i!==re&&Q(i,t))return o[t]=2,i[t];if(Q(s,t))return o[t]=3,s[t];if(n!==re&&Q(n,t))return o[t]=4,n[t];ki&&(o[t]=0)}}const f=zn[t];let c,h;if(f)return t==="$attrs"&&xe(e.attrs,"get",""),f(e);if((c=a.__cssModules)&&(c=c[t]))return c;if(n!==re&&Q(n,t))return o[t]=4,n[t];if(h=l.config.globalProperties,Q(h,t))return h[t]},set({_:e},t,n){const{data:r,setupState:i,ctx:s}=e;return hi(i,t)?(i[t]=n,!0):r!==re&&Q(r,t)?(r[t]=n,!0):Q(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(s[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:s,type:o}},a){let l;return!!(n[a]||e!==re&&a[0]!=="$"&&Q(e,a)||hi(t,a)||Q(s,a)||Q(r,a)||Q(zn,a)||Q(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Q(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function js(e){return N(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let ki=!0;function ru(e){const t=La(e),n=e.proxy,r=e.ctx;ki=!1,t.beforeCreate&&Hs(t.beforeCreate,e,"bc");const{data:i,computed:s,methods:o,watch:a,provide:l,inject:f,created:c,beforeMount:h,mounted:m,beforeUpdate:S,updated:g,activated:w,deactivated:C,beforeDestroy:R,beforeUnmount:L,destroyed:V,unmounted:U,render:$,renderTracked:j,renderTriggered:B,errorCaptured:k,serverPrefetch:F,expose:J,inheritAttrs:Z,components:P,directives:ee,filters:he}=t;if(f&&iu(f,r,null),o)for(const ce in o){const ie=o[ce];H(ie)&&(r[ce]=ie.bind(n))}if(i){const ce=i.call(n,n);X(ce)&&(e.data=ye(ce))}if(ki=!0,s)for(const ce in s){const ie=s[ce],qt=H(ie)?ie.bind(n,n):H(ie.get)?ie.get.bind(n,n):lt,ar=!H(ie)&&H(ie.set)?ie.set.bind(n):lt,jt=fe({get:qt,set:ar});Object.defineProperty(r,ce,{enumerable:!0,configurable:!0,get:()=>jt.value,set:We=>jt.value=We})}if(a)for(const ce in a)Pa(a[ce],r,n,ce);if(l){const ce=H(l)?l.call(n):l;Reflect.ownKeys(ce).forEach(ie=>{Pc(ie,ce[ie])})}c&&Hs(c,e,"c");function ue(ce,ie){N(ie)?ie.forEach(qt=>ce(qt.bind(n))):ie&&ce(ie.bind(n))}if(ue($c,h),ue(ts,m),ue(Kc,S),ue(Wc,g),ue(Hc,w),ue(Uc,C),ue(Xc,k),ue(Yc,j),ue(Jc,B),ue(Ma,L),ue(Gc,U),ue(Qc,F),N(J))if(J.length){const ce=e.exposed||(e.exposed={});J.forEach(ie=>{Object.defineProperty(ce,ie,{get:()=>n[ie],set:qt=>n[ie]=qt,enumerable:!0})})}else e.exposed||(e.exposed={});$&&e.render===lt&&(e.render=$),Z!=null&&(e.inheritAttrs=Z),P&&(e.components=P),ee&&(e.directives=ee),F&&es(e)}function iu(e,t,n=lt){N(e)&&(e=Ri(e));for(const r in e){const i=e[r];let s;X(i)?"default"in i?s=_r(i.from||r,i.default,!0):s=_r(i.from||r):s=_r(i),Te(s)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):t[r]=s}}function Hs(e,t,n){Ke(N(e)?e.map(r=>r.bind(t.proxy)):e.bind(t.proxy),t,n)}function Pa(e,t,n,r){let i=r.includes(".")?va(n,r):()=>n[r];if(ae(e)){const s=t[e];H(s)&&ct(i,s)}else if(H(e))ct(i,e.bind(n));else if(X(e))if(N(e))e.forEach(s=>Pa(s,t,n,r));else{const s=H(e.handler)?e.handler.bind(n):t[e.handler];H(s)&&ct(i,s,e)}}function La(e){const t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:s,config:{optionMergeStrategies:o}}=e.appContext,a=s.get(t);let l;return a?l=a:!i.length&&!n&&!r?l=t:(l={},i.length&&i.forEach(f=>Rr(l,f,o,!0)),Rr(l,t,o)),X(t)&&s.set(t,l),l}function Rr(e,t,n,r=!1){const{mixins:i,extends:s}=t;s&&Rr(e,s,n,!0),i&&i.forEach(o=>Rr(e,o,n,!0));for(const o in t)if(!(r&&o==="expose")){const a=su[o]||n&&n[o];e[o]=a?a(e[o],t[o]):t[o]}return e}const su={data:Us,props:Vs,emits:Vs,methods:kn,computed:kn,beforeCreate:Pe,created:Pe,beforeMount:Pe,mounted:Pe,beforeUpdate:Pe,updated:Pe,beforeDestroy:Pe,beforeUnmount:Pe,destroyed:Pe,unmounted:Pe,activated:Pe,deactivated:Pe,errorCaptured:Pe,serverPrefetch:Pe,components:kn,directives:kn,watch:au,provide:Us,inject:ou};function Us(e,t){return t?e?function(){return de(H(e)?e.call(this,this):e,H(t)?t.call(this,this):t)}:t:e}function ou(e,t){return kn(Ri(e),Ri(t))}function Ri(e){if(N(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Pe(e,t){return e?[...new Set([].concat(e,t))]:t}function kn(e,t){return e?de(Object.create(null),e,t):t}function Vs(e,t){return e?N(e)&&N(t)?[...new Set([...e,...t])]:de(Object.create(null),js(e),js(t??{})):t}function au(e,t){if(!e)return t;if(!t)return e;const n=de(Object.create(null),e);for(const r in t)n[r]=Pe(e[r],t[r]);return n}function ka(){return{app:null,config:{isNativeTag:No,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let lu=0;function cu(e,t){return function(r,i=null){H(r)||(r=de({},r)),i!=null&&!X(i)&&(i=null);const s=ka(),o=new WeakSet,a=[];let l=!1;const f=s.app={_uid:lu++,_component:r,_props:i,_container:null,_context:s,_instance:null,version:Hu,get config(){return s.config},set config(c){},use(c,...h){return o.has(c)||(c&&H(c.install)?(o.add(c),c.install(f,...h)):H(c)&&(o.add(c),c(f,...h))),f},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),f},component(c,h){return h?(s.components[c]=h,f):s.components[c]},directive(c,h){return h?(s.directives[c]=h,f):s.directives[c]},mount(c,h,m){if(!l){const S=f._ceVNode||oe(r,i);return S.appContext=s,m===!0?m="svg":m===!1&&(m=void 0),e(S,c,m),l=!0,f._container=c,c.__vue_app__=f,Jr(S.component)}},onUnmount(c){a.push(c)},unmount(){l&&(Ke(a,f._instance,16),e(null,f._container),delete f._container.__vue_app__)},provide(c,h){return s.provides[c]=h,f},runWithContext(c){const h=fn;fn=f;try{return c()}finally{fn=h}}};return f}}let fn=null;const uu=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${ke(t)}Modifiers`]||e[`${Ft(t)}Modifiers`];function fu(e,t,...n){if(e.isUnmounted)return;const r=e.vnode.props||re;let i=n;const s=t.startsWith("update:"),o=s&&uu(r,t.slice(7));o&&(o.trim&&(i=n.map(c=>ae(c)?c.trim():c)),o.number&&(i=i.map(tr)));let a,l=r[a=oi(t)]||r[a=oi(ke(t))];!l&&s&&(l=r[a=oi(Ft(t))]),l&&Ke(l,e,6,i);const f=r[a+"Once"];if(f){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Ke(f,e,6,i)}}const du=new WeakMap;function Ra(e,t,n=!1){const r=n?du:t.emitsCache,i=r.get(e);if(i!==void 0)return i;const s=e.emits;let o={},a=!1;if(!H(e)){const l=f=>{const c=Ra(f,t,!0);c&&(a=!0,de(o,c))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!s&&!a?(X(e)&&r.set(e,null),null):(N(s)?s.forEach(l=>o[l]=null):de(o,s),X(e)&&r.set(e,o),o)}function Gr(e,t){return!e||!zr(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Q(e,t[0].toLowerCase()+t.slice(1))||Q(e,Ft(t))||Q(e,t))}function $s(e){const{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[s],slots:o,attrs:a,emit:l,render:f,renderCache:c,props:h,data:m,setupState:S,ctx:g,inheritAttrs:w}=e,C=Pr(e);let R,L;try{if(n.shapeFlag&4){const U=i||r,$=U;R=st(f.call($,U,c,h,S,m,g)),L=a}else{const U=t;R=st(U.length>1?U(h,{attrs:a,slots:o,emit:l}):U(h,null)),L=t.props?a:hu(a)}}catch(U){St.length=0,rr(U,e,1),R=oe(Me)}let V=R;if(L&&w!==!1){const U=Object.keys(L),{shapeFlag:$}=V;U.length&&$&7&&(s&&U.some(qr)&&(L=pu(L,s)),V=Nt(V,L,!1,!0))}if(n.dirs&&(V=Nt(V,null,!1,!0),V.dirs=V.dirs?V.dirs.concat(n.dirs):n.dirs),n.transition){const U=Wr(V.type)&&Lr(V)||V;tn(U,n.transition)}return R=V,Pr(C),R}function Oa(e,t=!0){let n;for(let r=0;r<e.length;r++){const i=e[r];if(mn(i)){if(i.type!==Me||i.children==="v-if"){if(n)return;n=i}}else return}return n}const hu=e=>{let t;for(const n in e)(n==="class"||n==="style"||zr(n))&&((t||(t={}))[n]=e[n]);return t},pu=(e,t)=>{const n={};for(const r in e)(!qr(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function mu(e,t,n){const{props:r,children:i,component:s}=e,{props:o,children:a,patchFlag:l}=t,f=s.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return r?Ks(r,o,f):!!o;if(l&8){const c=t.dynamicProps;for(let h=0;h<c.length;h++){const m=c[h];if(Ia(o,r,m)&&!Gr(f,m))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:r===o?!1:r?o?Ks(r,o,f):!0:!!o;return!1}function Ks(e,t,n){const r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){const s=r[i];if(!Q(e,s)||Ia(t,e,s)&&!Gr(n,s))return!0}return!1}function Ia(e,t,n){const r=e[n],i=t[n];return n==="style"&&X(r)&&X(i)?!Xe(r,i):r!==i}function gu({vnode:e,parent:t,suspense:n},r){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.suspense.vnode.el=i.el=r,e=i),i===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}const Ba={},Na=()=>Object.create(Ba),Da=e=>Object.getPrototypeOf(e)===Ba;function bu(e,t,n,r=!1){const i={},s=Na();e.propsDefaults=Object.create(null),Fa(e,t,i,s);for(const o in e.propsOptions[0])o in i||(i[o]=void 0);n?e.props=r?i:bc(i):e.type.props?e.props=i:e.props=s,e.attrs=s}function vu(e,t,n,r){const{props:i,attrs:s,vnode:{patchFlag:o}}=e,a=G(i),[l]=e.propsOptions;let f=!1;if((r||o>0)&&!(o&16)){if(o&8){const c=e.vnode.dynamicProps;for(let h=0;h<c.length;h++){let m=c[h];if(Gr(e.emitsOptions,m))continue;const S=t[m];if(l)if(Q(s,m))S!==s[m]&&(s[m]=S,f=!0);else{const g=ke(m);i[g]=Oi(l,a,g,S,e,!1)}else S!==s[m]&&(s[m]=S,f=!0)}}}else{Fa(e,t,i,s)&&(f=!0);let c;for(const h in a)(!t||!Q(t,h)&&((c=Ft(h))===h||!Q(t,c)))&&(l?n&&(n[h]!==void 0||n[c]!==void 0)&&(i[h]=Oi(l,a,h,void 0,e,!0)):delete i[h]);if(s!==a)for(const h in s)(!t||!Q(t,h))&&(delete s[h],f=!0)}f&&yt(e.attrs,"set","")}function Fa(e,t,n,r){const[i,s]=e.propsOptions;let o=!1,a;if(t)for(let l in t){if(Bn(l))continue;const f=t[l];let c;i&&Q(i,c=ke(l))?!s||!s.includes(c)?n[c]=f:(a||(a={}))[c]=f:Gr(e.emitsOptions,l)||(!(l in r)||f!==r[l])&&(r[l]=f,o=!0)}if(s){const l=G(n),f=a||re;for(let c=0;c<s.length;c++){const h=s[c];n[h]=Oi(i,l,h,f[h],e,!Q(f,h))}}return o}function Oi(e,t,n,r,i,s){const o=e[n];if(o!=null){const a=Q(o,"default");if(a&&r===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&H(l)){const{propsDefaults:f}=i;if(n in f)r=f[n];else{const c=sr(i);r=f[n]=l.call(null,t),c()}}else r=l;i.ce&&i.ce._setProp(n,r)}o[0]&&(s&&!a?r=!1:o[1]&&(r===""||r===Ft(n))&&(r=!0))}return r}const yu=new WeakMap;function za(e,t,n=!1){const r=n?yu:t.propsCache,i=r.get(e);if(i)return i;const s=e.props,o={},a=[];let l=!1;if(!H(e)){const c=h=>{l=!0;const[m,S]=za(h,t,!0);de(o,m),S&&a.push(...S)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!s&&!l)return X(e)&&r.set(e,Yt),Yt;if(N(s))for(let c=0;c<s.length;c++){const h=ke(s[c]);Ws(h)&&(o[h]=re)}else if(s)for(const c in s){const h=ke(c);if(Ws(h)){const m=s[c],S=o[h]=N(m)||H(m)?{type:m}:de({},m),g=S.type;let w=!1,C=!0;if(N(g))for(let R=0;R<g.length;++R){const L=g[R],V=H(L)&&L.name;if(V==="Boolean"){w=!0;break}else V==="String"&&(C=!1)}else w=H(g)&&g.name==="Boolean";S[0]=w,S[1]=C,(w||Q(S,"default"))&&a.push(h)}}const f=[o,a];return X(e)&&r.set(e,f),f}function Ws(e){return e[0]!=="$"&&!Bn(e)}const ns=e=>e==="_"||e==="_ctx"||e==="$stable",rs=e=>N(e)?e.map(st):[st(e)],wu=(e,t,n)=>{if(t._n)return t;const r=ba((...i)=>rs(t(...i)),n);return r._c=!1,r},qa=(e,t,n)=>{const r=e._ctx;for(const i in e){if(ns(i))continue;const s=e[i];if(H(s))t[i]=wu(i,s,r);else if(s!=null){const o=rs(s);t[i]=()=>o}}},ja=(e,t)=>{const n=rs(t);e.slots.default=()=>n},Ha=(e,t,n)=>{for(const r in t)(n||!ns(r))&&(e[r]=t[r])},_u=(e,t,n)=>{const r=e.slots=Na();if(e.vnode.shapeFlag&32){const i=t._;i?(Ha(r,t,n),n&&qo(r,"_",i,!0)):qa(t,r)}else t&&ja(e,t)},xu=(e,t,n)=>{const{vnode:r,slots:i}=e;let s=!0,o=re;if(r.shapeFlag&32){const a=t._;a?n&&a===1?s=!1:Ha(i,t,n):(s=!t.$stable,qa(t,i)),o=t}else t&&(ja(e,t),o={default:1});if(s)for(const a in i)!ns(a)&&o[a]==null&&delete i[a]},Ae=Au;function Su(e){return Cu(e)}function Cu(e,t){const n=Ur();n.__VUE__=!0;const{insert:r,remove:i,patchProp:s,createElement:o,createText:a,createComment:l,setText:f,setElementText:c,parentNode:h,nextSibling:m,setScopeId:S=lt,insertStaticContent:g}=e,w=(u,d,p,x=null,b=null,y=null,E=void 0,T=null,M=!!d.dynamicChildren)=>{if(u===d)return;u&&!Qt(u,d)&&(x=lr(u),We(u,b,y,!0),u=null),d.patchFlag===-2&&(M=!1,d.dynamicChildren=null),d.dynamicChildren&&u&&u.dynamicChildren&&u.dynamicChildren.hasOnce&&(d.dynamicChildren===Yt&&(d.dynamicChildren=[]),d.dynamicChildren.hasOnce=!0);const{type:v,ref:I,shapeFlag:A}=d;switch(v){case Qr:C(u,d,p,x);break;case Me:R(u,d,p,x);break;case xr:u==null&&L(d,p,x,E);break;case ve:P(u,d,p,x,b,y,E,T,M);break;default:A&1?$(u,d,p,x,b,y,E,T,M):A&6?ee(u,d,p,x,b,y,E,T,M):(A&64||A&128)&&v.process(u,d,p,x,b,y,E,T,M,Sn)}I!=null&&b?Fn(I,u&&u.ref,y,d||u,!d):I==null&&u&&u.ref!=null&&Fn(u.ref,null,y,u,!0)},C=(u,d,p,x)=>{if(u==null)r(d.el=a(d.children),p,x);else{const b=d.el=u.el;d.children!==u.children&&f(b,d.children)}},R=(u,d,p,x)=>{u==null?r(d.el=l(d.children||""),p,x):d.el=u.el},L=(u,d,p,x)=>{[u.el,u.anchor]=g(u.children,d,p,x,u.el,u.anchor)},V=({el:u,anchor:d},p,x)=>{let b;for(;u&&u!==d;)b=m(u),r(u,p,x),u=b;r(d,p,x)},U=({el:u,anchor:d})=>{let p;for(;u&&u!==d;)p=m(u),i(u),u=p;i(d)},$=(u,d,p,x,b,y,E,T,M)=>{if(d.type==="svg"?E="svg":d.type==="math"&&(E="mathml"),u==null)j(d,p,x,b,y,E,T,M);else{const v=u.el&&u.el._isVueCE?u.el:null;try{v&&v._beginPatch(),F(u,d,b,y,E,T,M)}finally{v&&v._endPatch()}}},j=(u,d,p,x,b,y,E,T)=>{let M,v;const{props:I,shapeFlag:A,transition:D,dirs:q}=u;if(M=u.el=o(u.type,y,I&&I.is,I),A&8?c(M,u.children):A&16&&k(u.children,M,null,x,b,pi(u,y),E,T),q&&Ht(u,null,x,"created"),B(M,u,u.scopeId,E,x),I){for(const ne in I)ne!=="value"&&!Bn(ne)&&s(M,ne,null,I[ne],y,x);"value"in I&&s(M,"value",null,I.value,y),(v=I.onVnodeBeforeMount)&&nt(v,x,u)}q&&Ht(u,null,x,"beforeMount");const W=Mu(b,D);W?D.beforeEnter(M):D&&!D.persisted&&(M[Eu]=!0),r(M,d,p),((v=I&&I.onVnodeMounted)||W||q)&&Ae(()=>{try{v&&nt(v,x,u),W&&D.enter(M),q&&Ht(u,null,x,"mounted")}finally{}},b)},B=(u,d,p,x,b)=>{if(p&&S(u,p),x)for(let y=0;y<x.length;y++)S(u,x[y]);if(b){let y=b.subTree;if(d===y||Va(y.type)&&(y.ssContent===d||y.ssFallback===d)){const E=b.vnode;B(u,E,E.scopeId,E.slotScopeIds,b.parent)}}},k=(u,d,p,x,b,y,E,T,M=0)=>{for(let v=M;v<u.length;v++){const I=u[v]=T?bt(u[v]):st(u[v]);w(null,I,d,p,x,b,y,E,T)}},F=(u,d,p,x,b,y,E)=>{const T=d.el=u.el;let{patchFlag:M,dynamicChildren:v,dirs:I}=d;M|=u.patchFlag&16;const A=u.props||re,D=d.props||re;let q;if(p&&Ut(p,!1),(q=D.onVnodeBeforeUpdate)&&nt(q,p,d,u),I&&Ht(d,u,p,"beforeUpdate"),p&&Ut(p,!0),v&&(!u.dynamicChildren||u.dynamicChildren.length!==v.length)&&(M=0,E=!1,v=null),(A.innerHTML&&D.innerHTML==null||A.textContent&&D.textContent==null)&&c(T,""),v?J(u.dynamicChildren,v,T,p,x,pi(d,b),y):E||ie(u,d,T,null,p,x,pi(d,b),y,!1),M>0){if(M&16)Z(T,A,D,p,b);else if(M&2&&A.class!==D.class&&s(T,"class",null,D.class,b),M&4&&s(T,"style",A.style,D.style,b),M&8){const W=d.dynamicProps;for(let ne=0;ne<W.length;ne++){const te=W[ne],pe=A[te],we=D[te];(we!==pe||te==="value")&&s(T,te,pe,we,b,p)}}M&1&&u.children!==d.children&&c(T,d.children)}else!E&&v==null&&Z(T,A,D,p,b);((q=D.onVnodeUpdated)||I)&&Ae(()=>{q&&nt(q,p,d,u),I&&Ht(d,u,p,"updated")},x)},J=(u,d,p,x,b,y,E)=>{for(let T=0;T<d.length;T++){const M=u[T],v=d[T],I=M.el||qn(M),A=I&&(M.type===ve||!Qt(M,v)||M.shapeFlag&198)?h(I):p;w(M,v,A,null,x,b,y,E,!0)}},Z=(u,d,p,x,b)=>{if(d!==p){if(d!==re)for(const y in d)!Bn(y)&&!(y in p)&&s(u,y,d[y],null,b,x);for(const y in p){if(Bn(y))continue;const E=p[y],T=d[y];E!==T&&y!=="value"&&s(u,y,T,E,b,x)}"value"in p&&s(u,"value",d.value,p.value,b)}},P=(u,d,p,x,b,y,E,T,M)=>{const v=d.el=u?u.el:a(""),I=d.anchor=u?u.anchor:a("");let{patchFlag:A,dynamicChildren:D,slotScopeIds:q}=d;q&&(T=T?T.concat(q):q),u==null?(r(v,p,x),r(I,p,x),k(d.children||[],p,I,b,y,E,T,M)):A>0&&A&64&&D&&u.dynamicChildren&&u.dynamicChildren.length===D.length?(J(u.dynamicChildren,D,p,b,y,E,T),(d.key!=null||b&&d===b.subTree)&&is(u,d,!0)):ie(u,d,p,I,b,y,E,T,M)},ee=(u,d,p,x,b,y,E,T,M)=>{d.slotScopeIds=T,u==null?d.shapeFlag&512?b.ctx.activate(d,p,x,E,M):he(d,p,x,b,y,E,M):zt(u,d,M)},he=(u,d,p,x,b,y,E)=>{const T=u.component=Iu(u,x,b);if(ir(u)&&(T.ctx.renderer=Sn),Bu(T,!1,E),T.asyncDep){if(b&&b.registerDep(T,ue,E,y),!u.el){const M=T.subTree=oe(Me);R(null,M,d,p),u.placeholder=M.el}}else ue(T,u,d,p,b,y,E)},zt=(u,d,p)=>{const x=d.component=u.component;if(mu(u,d,p))if(x.asyncDep&&!x.asyncResolved){d.el=u.el,d.placeholder=u.placeholder,ce(x,d,p);return}else x.next=d,x.update();else d.el=u.el,d.placeholder=u.placeholder,x.vnode=d},ue=(u,d,p,x,b,y,E)=>{const T=()=>{if(u.isMounted){let{next:A,bu:D,u:q,parent:W,vnode:ne}=u;{const et=Ua(u);if(et){A&&(A.el=ne.el,ce(u,A,E)),et.asyncDep.then(()=>{const dt=()=>{u.job.flags&8||(b&&b.pendingBranch?Ae(dt,b):v())};dt.flags=48,Ae(dt,b)});return}}let te=A,pe;Ut(u,!1),A?(A.el=ne.el,ce(u,A,E)):A=ne,D&&wr(D),(pe=A.props&&A.props.onVnodeBeforeUpdate)&&nt(pe,W,A,ne),Ut(u,!0);const we=$s(u),Ge=u.subTree;u.subTree=we,w(Ge,we,h(Ge.el||qn(Ge)),lr(Ge),u,b,y),A.el=we.el,te===null&&gu(u,we.el),q&&Ae(q,b),(pe=A.props&&A.props.onVnodeUpdated)&&Ae(()=>nt(pe,W,A,ne),b)}else{let A;const{el:D,props:q}=d,{bm:W,m:ne,parent:te,root:pe,type:we}=u,Ge=un(d);Ut(u,!1),W&&wr(W),!Ge&&(A=q&&q.onVnodeBeforeMount)&&nt(A,te,d),Ut(u,!0);{pe.ce&&pe.ce._hasShadowRoot()&&pe.ce._injectChildStyle(we,u.parent?u.parent.type:void 0);const et=u.subTree=$s(u);w(null,et,p,x,u,b,y),d.el=et.el}if(ne&&Ae(ne,b),!Ge&&(A=q&&q.onVnodeMounted)){const et=d;Ae(()=>nt(A,te,et),b)}(d.shapeFlag&256||te&&un(te.vnode)&&te.vnode.shapeFlag&256)&&u.a&&Ae(u.a,b),u.isMounted=!0,d=p=x=null}};u.scope.on();const M=u.effect=new Wo(T);u.scope.off();const v=u.update=M.run.bind(M),I=u.job=M.runIfDirty.bind(M);I.i=u,I.id=u.uid,M.scheduler=()=>Kr(I),Ut(u,!0),v()},ce=(u,d,p)=>{d.component=u;const x=u.vnode.props;u.vnode=d,u.next=null,vu(u,d.props,x,p),xu(u,d.children,p),ut(),ha(u),ft()},ie=(u,d,p,x,b,y,E,T,M=!1)=>{const v=u&&u.children,I=u?u.shapeFlag:0,A=d.children,{patchFlag:D,shapeFlag:q}=d;if(D>0){if(D&128){ar(v,A,p,x,b,y,E,T,M);return}else if(D&256){qt(v,A,p,x,b,y,E,T,M);return}}q&8?(I&16&&xn(v,b,y),A!==v&&c(p,A)):I&16?q&16?ar(v,A,p,x,b,y,E,T,M):xn(v,b,y,!0):(I&8&&c(p,""),q&16&&k(A,p,x,b,y,E,T,M))},qt=(u,d,p,x,b,y,E,T,M)=>{u=u||Yt,d=d||Yt;const v=u.length,I=d.length,A=Math.min(v,I);let D;for(D=0;D<A;D++){const q=d[D]=M?bt(d[D]):st(d[D]);w(u[D],q,p,null,b,y,E,T,M)}v>I?xn(u,b,y,!0,!1,A):k(d,p,x,b,y,E,T,M,A)},ar=(u,d,p,x,b,y,E,T,M)=>{let v=0;const I=d.length;let A=u.length-1,D=I-1;for(;v<=A&&v<=D;){const q=u[v],W=d[v]=M?bt(d[v]):st(d[v]);if(Qt(q,W))w(q,W,p,null,b,y,E,T,M);else break;v++}for(;v<=A&&v<=D;){const q=u[A],W=d[D]=M?bt(d[D]):st(d[D]);if(Qt(q,W))w(q,W,p,null,b,y,E,T,M);else break;A--,D--}if(v>A){if(v<=D){const q=D+1,W=q<I?d[q].el:x;for(;v<=D;)w(null,d[v]=M?bt(d[v]):st(d[v]),p,W,b,y,E,T,M),v++}}else if(v>D)for(;v<=A;)We(u[v],b,y,!0),v++;else{const q=v,W=v,ne=new Map;for(v=W;v<=D;v++){const Oe=d[v]=M?bt(d[v]):st(d[v]);Oe.key!=null&&ne.set(Oe.key,v)}let te,pe=0;const we=D-W+1;let Ge=!1,et=0;const dt=new Array(we);for(v=0;v<we;v++)dt[v]=0;for(v=q;v<=A;v++){const Oe=u[v];if(pe>=we){We(Oe,b,y,!0);continue}let tt;if(Oe.key!=null)tt=ne.get(Oe.key);else for(te=W;te<=D;te++)if(dt[te-W]===0&&Qt(Oe,d[te])){tt=te;break}tt===void 0?We(Oe,b,y,!0):(dt[tt-W]=v+1,tt>=et?et=tt:Ge=!0,w(Oe,d[tt],p,null,b,y,E,T,M),pe++)}const Cs=Ge?Tu(dt):Yt;for(te=Cs.length-1,v=we-1;v>=0;v--){const Oe=W+v,tt=d[Oe],Ms=d[Oe+1],Ts=Oe+1<I?Ms.el||qn(Ms):x;dt[v]===0?w(null,tt,p,Ts,b,y,E,T,M):Ge&&(te<0||v!==Cs[te]?jt(tt,p,Ts,2):te--)}}},jt=(u,d,p,x,b=null)=>{const{el:y,type:E,transition:T,children:M,shapeFlag:v}=u;if(v&6){jt(u.component.subTree,d,p,x);return}if(v&128){u.suspense.move(d,p,x);return}if(v&64){E.move(u,d,p,Sn);return}if(E===ve){r(y,d,p);for(let A=0;A<M.length;A++)jt(M[A],d,p,x);r(u.anchor,d,p);return}if(E===xr){V(u,d,p);return}if(x!==2&&v&1&&T)if(x===0)T.persisted&&!y[Ie]?r(y,d,p):(T.beforeEnter(y),r(y,d,p),Ae(()=>T.enter(y),b));else{const{leave:A,delayLeave:D,afterLeave:q}=T,W=()=>{u.ctx.isUnmounted?i(y):r(y,d,p)},ne=()=>{const te=y._isLeaving||!!y[Ie];y._isLeaving&&y[Ie](!0),T.persisted&&!te?W():A(y,()=>{W(),q&&q()})};D?D(y,W,ne):ne()}else r(y,d,p)},We=(u,d,p,x=!1,b=!1)=>{const{type:y,props:E,ref:T,children:M,dynamicChildren:v,shapeFlag:I,patchFlag:A,dirs:D,cacheIndex:q,memo:W}=u;if((A===-2||v&&v.hasOnce)&&(b=!1),T!=null&&(ut(),Fn(T,null,p,u,!0),ft()),q!=null&&(!u.ctx||u.ctx===d)&&(d.renderCache[q]=void 0),I&256&&d.ctx.deactivate(u))return;const ne=I&1&&D,te=!un(u);let pe;if(te&&(pe=E&&E.onVnodeBeforeUnmount)&&nt(pe,d,u),I&6)zl(u.component,p,x);else{if(I&128){u.suspense.unmount(p,x);return}ne&&Ht(u,null,d,"beforeUnmount"),I&64?u.type.remove(u,d,p,Sn,x):v&&!v.hasOnce&&(y!==ve||A>0&&A&64)?xn(v,d,p,!1,!0):(y===ve&&A&384||!b&&I&16)&&xn(M,d,p),x&&_s(u)}const we=W!=null&&q==null;(te&&(pe=E&&E.onVnodeUnmounted)||ne||we)&&Ae(()=>{pe&&nt(pe,d,u),ne&&Ht(u,null,d,"unmounted"),we&&(u.el=null)},p)},_s=u=>{const{type:d,el:p,anchor:x,transition:b}=u,y=d===ve;if(y&&!b){xs(p,x);return}if(d===xr){U(u),b&&!b.persisted&&b.afterLeave&&b.afterLeave();return}const E=y?$n(u):u,T=()=>{y?h(p)&&xs(p,x):i(p),b&&!b.persisted&&b.afterLeave&&b.afterLeave()};if(E&&E.shapeFlag&1&&b&&!b.persisted){const{leave:M,delayLeave:v}=b,I=E.el,A=()=>M(I,T);v?v(I,T,A):A()}else T()},xs=(u,d)=>{let p;for(;u!==d;)p=m(u),i(u),u=p;i(d)},zl=(u,d,p)=>{const{bum:x,scope:b,job:y,subTree:E,um:T,m:M,a:v}=u;Gs(M),Gs(v),x&&wr(x),b.stop(),y?(y.flags|=8,We(E,u,d,p)):E&&(E.transition=u.vnode.transition,We(E,u,d,p)),T&&Ae(T,d);const I=()=>{u.isUnmounted=!0};I.flags=16,Ae(I,d)},xn=(u,d,p,x=!1,b=!1,y=0)=>{for(let E=y;E<u.length;E++)We(u[E],d,p,x,b)},lr=u=>{if(u.shapeFlag&6)return lr(u.component.subTree);if(u.shapeFlag&128)return u.suspense.next();const d=m(u.anchor||u.el),p=d&&d[ya];return p?m(p):d},Ss=(u,d,p)=>{const x=u&&d._vnode?void 0:u&&u.component?u.component.uid:Ou();Ac(()=>{u==null?d._vnode&&We(d._vnode,null,null,!0):w(d._vnode||null,u,d,null,null,null,p),d._vnode=u},x)},Sn={p:w,um:We,m:jt,r:_s,mt:he,mc:k,pc:ie,pbc:J,n:lr,o:e};return{render:Ss,hydrate:void 0,createApp:cu(Ss)}}function pi({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Ut({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Mu(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function is(e,t,n=!1){const r=e.children,i=t.children;if(N(r)&&N(i))for(let s=0;s<r.length;s++){const o=r[s];let a=i[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[s]=bt(i[s]),a.el=o.el),!n&&a.patchFlag!==-2&&is(o,a)),a.type===Qr&&(a.patchFlag===-1&&(a=i[s]=bt(a)),a.el=o.el),a.type===Me&&!a.el&&(a.el=o.el)}}function Tu(e){const t=e.slice(),n=[0];let r,i,s,o,a;const l=e.length;for(r=0;r<l;r++){const f=e[r];if(f!==0){if(i=n[n.length-1],e[i]<f){t[r]=i,n.push(r);continue}for(s=0,o=n.length-1;s<o;)a=s+o>>1,e[n[a]]<f?s=a+1:o=a;f<e[n[s]]&&(s>0&&(t[r]=n[s-1]),n[s]=r)}}for(s=n.length,o=n[s-1];s-- >0;)n[s]=o,o=t[o];return n}function Ua(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Ua(t)}function Gs(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function qn(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return qn(t.subTree);const n=e.suspense;return n&&n.activeBranch?qn(n.activeBranch):null}const Va=e=>e.__isSuspense,Eu=Symbol("_deferredEnter");function Au(e,t){t&&t.pendingBranch?N(e)?t.effects.push(...e):t.effects.push(e):Ec(e)}const ve=Symbol.for("v-fgt"),Qr=Symbol.for("v-txt"),Me=Symbol.for("v-cmt"),xr=Symbol.for("v-stc"),St=[];let De=null;function _e(e=!1){St.push(De=e?null:[])}function ss(){St.pop(),De=St[St.length-1]||null}let Wn=1;function Or(e,t=!1){Wn+=e,e<0&&De&&t&&(De.hasOnce=!0)}function $a(e){return e.dynamicChildren=Wn>0?De||Yt:null,ss(),Wn>0&&De&&De.push(e),e}function Be(e,t,n,r,i,s){return $a(dn(e,t,n,r,i,s,!0))}function Ir(e,t,n,r,i){return $a(oe(e,t,n,r,i,!0))}function mn(e){return e?e.__v_isVNode===!0:!1}function Qt(e,t){return e.type===t.type&&e.key===t.key}const Ka=({key:e})=>e??null,Sr=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?ae(e)||Te(e)||H(e)?{i:Ce,r:e,k:t,f:!!n}:e:null);function dn(e,t=null,n=null,r=0,i=null,s=e===ve?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ka(t),ref:t&&Sr(t),scopeId:ga,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Ce};return a?(Br(l,n),s&128&&e.normalize(l)):n&&(l.shapeFlag|=ae(n)?8:16),Wn>0&&!o&&De&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&De.push(l),l}const oe=Pu;function Pu(e,t=null,n=null,r=0,i=null,s=!1){if((!e||e===Ta)&&(e=Me),mn(e)){const a=Nt(e,t,!0);return n&&Br(a,n),Wn>0&&!s&&De&&(a.shapeFlag&6?De[De.indexOf(e)]=a:De.push(a)),a.patchFlag=-2,a}if(qu(e)&&(e=e.__vccOpts),t){t=Lu(t);let{class:a,style:l}=t;a&&!ae(a)&&(t.class=Vr(a)),X(l)&&(Yi(l)&&!N(l)&&(l=de({},l)),t.style=Ui(l))}const o=ae(e)?1:Va(e)?128:Wr(e)?64:X(e)?4:H(e)?2:0;return dn(e,t,n,r,i,o,s,!0)}function Lu(e){return e?Yi(e)?de({},e):Da(e)?de({},e[Ja]||e):e:null}function Nt(e,t,n=!1,r=!1){const{props:i,ref:s,patchFlag:o,children:a,transition:l}=e,f=t?ku(i||{},t):i,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:f,key:f&&Ka(f),ref:t&&t.ref?n&&s?N(s)?s.concat(Sr(t)):[s,Sr(t)]:Sr(t):s,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ve?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Nt(e.ssContent),ssFallback:e.ssFallback&&Nt(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return l&&r&&tn(c,l.clone(c)),c}function Rt(e=" ",t=0){return oe(Qr,null,e,t)}function kh(e,t){const n=oe(xr,null,e);return n.staticCount=t,n}function Rn(e="",t=!1){return t?(_e(),Ir(Me,null,e)):oe(Me,null,e)}function st(e){return e==null||typeof e=="boolean"?oe(Me):N(e)?oe(ve,null,e.slice()):mn(e)?bt(e):oe(Qr,null,String(e))}function bt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Nt(e)}function Br(e,t){let n=0;const{shapeFlag:r}=e;if(t==null)t=null;else if(N(t))n=16;else if(typeof t=="object")if(r&65){const i=t.default;i&&(i._c&&(i._d=!1),Br(e,i()),i._c&&(i._d=!0));return}else{n=32;const i=t._;!i&&!Da(t)?t._ctx=Ce:i===3&&Ce&&(Ce.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(H(t)){if(r&65){Br(e,{default:t});return}t={default:t,_ctx:Ce},n=32}else t=String(t),r&64?(n=16,t=[Rt(t)]):n=8;e.children=t,e.shapeFlag|=n}function ku(...e){const t={};for(let n=0;n<e.length;n++){const r=e[n];for(const i in r)if(i==="class")t.class!==r.class&&(t.class=Vr([t.class,r.class]));else if(i==="style")t.style=Ui([t.style,r.style]);else if(zr(i)){const s=t[i],o=r[i];o&&s!==o&&!(N(s)&&s.includes(o))?t[i]=s?[].concat(s,o):o:o==null&&s==null&&!qr(i)&&(t[i]=o)}else i!==""&&(t[i]=r[i])}return t}function nt(e,t,n,r=null){Ke(e,t,7,[n,r])}const Ru=ka();let Wa=0;function Ou(){return Wa}function Iu(e,t,n){const r=e.type,i=(t?t.appContext:e.appContext)||Ru,s={uid:Wa++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Vo(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:za(r,i),emitsOptions:Ra(r,i),emit:null,emitted:null,propsDefaults:re,inheritAttrs:r.inheritAttrs,ctx:re,data:re,props:re,attrs:re,slots:re,refs:re,setupState:re,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=t?t.root:s,s.emit=fu.bind(null,s),e.ce&&e.ce(s),s}let Se=null;const os=()=>Se||Ce;let Nr,Gn;{const e=Ur(),t=(n,r)=>{let i;return(i=e[n])||(i=e[n]=[]),i.push(r),s=>{i.length>1?i.forEach(o=>o(s)):i[0](s)}};Nr=t("__VUE_INSTANCE_SETTERS__",n=>Se=n),Gn=t("__VUE_SSR_SETTERS__",n=>gn=n)}const sr=e=>{const t=Se;return Nr(e),e.scope.on(),()=>{e.scope.off(),Nr(t)}},Qs=()=>{Se&&Se.scope.off(),Nr(null)};function Ga(e){return e.vnode.shapeFlag&4}let gn=!1;function Bu(e,t=!1,n=!1){t&&Gn(t);const{props:r,children:i}=e.vnode,s=Ga(e);bu(e,r,s,t),_u(e,i,n||t);const o=s?Nu(e,t):void 0;return t&&Gn(!1),o}function Nu(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,nu);const{setup:r}=n;if(r){ut();const i=e.setupContext=r.length>1?Fu(e):null,s=sr(e),o=nr(r,e,0,[e.props,i]),a=Do(o);if(ft(),s(),(a||e.sp)&&!un(e)&&es(e),a){if(o.then(Qs,Qs),t)return o.then(l=>{Gn(!0);try{Js(e,l,t)}finally{Gn(!1)}}).catch(l=>{rr(l,e,0,void 0,!0),e.ssrRender=(f,c)=>c("<!---->")});e.asyncDep=o}else Js(e,o)}else Qa(e)}function Js(e,t,n){H(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:X(t)&&(e.setupState=ua(t)),Qa(e)}function Qa(e,t,n){const r=e.type;e.render||(e.render=r.render||lt);{const i=sr(e);ut();try{ru(e)}finally{ft(),i()}}}const Ja=Symbol(),Du={get(e,t){return xe(e,"get",""),t===Ja?e:e[t]}};function Fu(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Du),slots:e.slots,emit:e.emit,expose:t}}function Jr(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ua(vc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in zn)return zn[n](e)},has(t,n){return n in t||n in zn}})):e.proxy}function zu(e,t=!0){return H(e)?e.displayName||e.name:e.name||t&&e.__name}function qu(e){return H(e)&&"__vccOpts"in e}const fe=(e,t)=>xc(e,t,gn);function ju(e,t,n){try{Or(-1);const r=arguments.length;return r===2?X(t)&&!N(t)?mn(t)?oe(e,null,[t]):oe(e,t):oe(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&mn(n)&&(n=[n]),oe(e,t,n))}finally{Or(1)}}const Hu="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ii;const Ys=typeof window<"u"&&window.trustedTypes;if(Ys)try{Ii=Ys.createPolicy("vue",{createHTML:e=>e})}catch{}const Ya=Ii?e=>Ii.createHTML(e):e=>e,Uu="http://www.w3.org/2000/svg",Vu="http://www.w3.org/1998/Math/MathML",mt=typeof document<"u"?document:null,Xs=mt&&mt.createElement("template"),$u={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{const i=t==="svg"?mt.createElementNS(Uu,e):t==="mathml"?mt.createElementNS(Vu,e):n?mt.createElement(e,{is:n}):mt.createElement(e);return e==="select"&&r&&r.multiple!=null&&i.setAttribute("multiple",r.multiple),i},createText:e=>mt.createTextNode(e),createComment:e=>mt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>mt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,r,i,s){const o=n?n.previousSibling:t.lastChild;if(i&&(i===s||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===s||!(i=i.nextSibling)););else{Xs.innerHTML=Ya(r==="svg"?`<svg>${e}</svg>`:r==="mathml"?`<math>${e}</math>`:e);const a=Xs.content;if(r==="svg"||r==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},At="transition",Tn="animation",Qn=Symbol("_vtc"),Xa={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Ku=de({},wa,Xa),Wu=e=>(e.displayName="Transition",e.props=Ku,e),Gu=Wu((e,{slots:t})=>ju(Fc,Qu(e),t)),Vt=(e,t=[])=>{N(e)?e.forEach(n=>n(...t)):e&&e(...t)},Zs=e=>e?N(e)?e.some(t=>t.length>1):e.length>1:!1;function Qu(e){const t={};for(const P in e)P in Xa||(t[P]=e[P]);if(e.css===!1)return t;const{name:n="v",type:r,duration:i,enterFromClass:s=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=s,appearActiveClass:f=o,appearToClass:c=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:m=`${n}-leave-active`,leaveToClass:S=`${n}-leave-to`}=e,g=Ju(i),w=g&&g[0],C=g&&g[1],{onBeforeEnter:R,onEnter:L,onEnterCancelled:V,onLeave:U,onLeaveCancelled:$,onBeforeAppear:j=R,onAppear:B=L,onAppearCancelled:k=V}=t,F=(P,ee,he,zt)=>{P._enterResolve=void 0,P._enterCancelled=zt,$t(P,ee?c:a),$t(P,ee?f:o),he&&he()},J=(P,ee)=>{P._leaveResolve=void 0,P._isLeaving=!1,$t(P,h),$t(P,S),$t(P,m),ee&&ee()},Z=P=>(ee,he)=>{const zt=P?B:L,ue=()=>{ee._enterResolve===ue&&F(ee,P,he)};ee._enterResolve=ue,Vt(zt,[ee,ue]),eo(()=>{$t(ee,P?l:s),ee._enterResolve===ue&&(pt(ee,P?c:a),Zs(zt)||to(ee,r,w,ue))})};return de(t,{onBeforeEnter(P){Vt(R,[P]),pt(P,s),pt(P,o)},onBeforeAppear(P){Vt(j,[P]),pt(P,l),pt(P,f)},onEnter:Z(!1),onAppear:Z(!0),onLeave(P,ee){P._isLeaving=!0;const he=()=>{P._leaveResolve===he&&J(P,ee)};P._leaveResolve=he,pt(P,h),P._enterCancelled?(pt(P,m),io(P)):(io(P),pt(P,m)),eo(()=>{P._leaveResolve===he&&($t(P,h),pt(P,S),Zs(U)||to(P,r,C,he))}),Vt(U,[P,he])},onEnterCancelled(P){F(P,!1,void 0,!0),Vt(V,[P])},onAppearCancelled(P){F(P,!0,void 0,!0),Vt(k,[P])},onLeaveCancelled(P){J(P),Vt($,[P])}})}function Ju(e){if(e==null)return null;if(X(e))return[mi(e.enter),mi(e.leave)];{const t=mi(e);return[t,t]}}function mi(e){return $l(e)}function pt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Qn]||(e[Qn]=new Set)).add(t)}function $t(e,t){t.split(/\s+/).forEach(r=>r&&e.classList.remove(r));const n=e[Qn];n&&(n.delete(t),n.size||(e[Qn]=void 0))}function eo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Yu=0;function to(e,t,n,r){const i=e._endId=++Yu,s=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(s,n);const{type:o,timeout:a,propCount:l}=Xu(e,t);if(!o)return r();const f=o+"end";let c=0;const h=()=>{e.removeEventListener(f,m),s()},m=S=>{S.target===e&&++c>=l&&h()};setTimeout(()=>{c<l&&h()},a+1),e.addEventListener(f,m)}function Xu(e,t){const n=window.getComputedStyle(e),r=g=>(n[g]||"").split(", "),i=r(`${At}Delay`),s=r(`${At}Duration`),o=no(i,s),a=r(`${Tn}Delay`),l=r(`${Tn}Duration`),f=no(a,l);let c=null,h=0,m=0;t===At?o>0&&(c=At,h=o,m=s.length):t===Tn?f>0&&(c=Tn,h=f,m=l.length):(h=Math.max(o,f),c=h>0?o>f?At:Tn:null,m=c?c===At?s.length:l.length:0);const S=c===At&&/\b(?:transform|all)(?:,|$)/.test(r(`${At}Property`).toString());return{type:c,timeout:h,propCount:m,hasTransform:S}}function no(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,r)=>ro(n)+ro(e[r])))}function ro(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function io(e){return(e?e.ownerDocument:document).body.offsetHeight}function Zu(e,t,n){const r=e[Qn];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Dr=Symbol("_vod"),Za=Symbol("_vsh"),Rh={name:"show",beforeMount(e,{value:t},{transition:n}){e[Dr]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):En(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),En(e,!0),r.enter(e)):r.leave(e,()=>{En(e,!1)}):En(e,t))},beforeUnmount(e,{value:t}){En(e,t)}};function En(e,t){e.style.display=t?e[Dr]:"none",e[Za]=!t}const ef=Symbol(""),tf=/(?:^|;)\s*display\s*:/;function nf(e,t,n){const r=e.style,i=ae(n);let s=!1;if(n&&!i){if(t)if(ae(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&On(r,a,"")}else for(const o in t)n[o]==null&&On(r,o,"");for(const o in n){o==="display"&&(s=!0);const a=n[o];a!=null?sf(e,o,!ae(t)&&t?t[o]:void 0,a)||On(r,o,a):On(r,o,"")}}else if(i){if(t!==n){const o=r[ef];o&&(n+=";"+o),r.cssText=n,s=tf.test(n)}}else t&&e.removeAttribute("style");Dr in e&&((!i||t!==n)&&(e[Dr]=s?r.display:""),e[Za]&&(r.display="none"))}const pr=/\s*!important$/;function On(e,t,n){if(N(n))n.forEach(r=>On(e,t,r));else if(n==null&&(n=""),t.startsWith("--"))pr.test(n)?e.setProperty(t,n.replace(pr,""),"important"):e.setProperty(t,n);else{const r=rf(e,t);pr.test(n)?e.setProperty(Ft(r),n.replace(pr,""),"important"):e[r]=n}}const so=["Webkit","Moz","ms"],gi={};function rf(e,t){const n=gi[t];if(n)return n;let r=ke(t);if(r!=="filter"&&r in e)return gi[t]=r;r=Hr(r);for(let i=0;i<so.length;i++){const s=so[i]+r;if(s in e)return gi[t]=s}return t}function sf(e,t,n,r){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&ae(r)&&n===r}const oo="http://www.w3.org/1999/xlink";function ao(e,t,n,r,i,s=Yl(t)){r&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(oo,t.slice(6,t.length)):e.setAttributeNS(oo,t,n):n==null||s&&!jo(n)?e.removeAttribute(t):e.setAttribute(t,s?"":Ye(n)?String(n):n)}function lo(e,t,n,r,i){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Ya(n):n);return}const s=e.tagName;if(t==="value"&&s!=="PROGRESS"&&!s.includes("-")){const a=s==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const a=typeof e[t];a==="boolean"?n=jo(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function wt(e,t,n,r){e.addEventListener(t,n,r)}function of(e,t,n,r){e.removeEventListener(t,n,r)}const co=Symbol("_vei");function af(e,t,n,r,i=null){const s=e[co]||(e[co]={}),o=s[t];if(r&&o)o.value=r;else{const[a,l]=uf(t);if(r){const f=s[t]=hf(r,i);wt(e,a,f,l)}else o&&(of(e,a,o,l),s[t]=void 0)}}const lf=/(Once|Passive|Capture)$/,cf=/^on:?(?:Once|Passive|Capture)$/;function uf(e){let t,n;for(;(n=e.match(lf))&&!cf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Ft(e.slice(2)),t]}let bi=0;const ff=Promise.resolve(),df=()=>bi||(ff.then(()=>bi=0),bi=Date.now());function hf(e,t){const n=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=n.attached)return;const i=n.value;if(N(i)){const s=r.stopImmediatePropagation;r.stopImmediatePropagation=()=>{s.call(r),r._stopped=!0};const o=i.slice(),a=[r];for(let l=0;l<o.length&&!r._stopped;l++){const f=o[l];f&&Ke(f,t,5,a)}}else Ke(i,t,5,[r])};return n.value=e,n.attached=df(),n}const uo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,pf=(e,t,n,r,i,s)=>{const o=i==="svg";t==="class"?Zu(e,r,o):t==="style"?nf(e,n,r):zr(t)?qr(t)||af(e,t,n,r,s):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):mf(e,t,r,o))?(lo(e,t,r),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ao(e,t,r,o,s,t!=="value")):e._isVueCE&&(gf(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!ae(r)))?lo(e,ke(t),r,s,t):(t==="true-value"?e._trueValue=r:t==="false-value"&&(e._falseValue=r),ao(e,t,r,o))};function mf(e,t,n,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in e&&uo(t)&&H(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const i=e.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return uo(t)&&ae(n)?!1:t in e}function gf(e,t){const n=e._def.props;if(!n)return!1;const r=ke(t);return Array.isArray(n)?n.some(i=>ke(i)===r):Object.keys(n).some(i=>ke(i)===r)}const Dt=e=>{const t=e.props["onUpdate:modelValue"]||!1;return N(t)?n=>wr(t,n):t};function bf(e){e.target.composing=!0}function fo(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Fe=Symbol("_assign"),mr=Symbol("_initialValue");function vi(e,t,n){return t&&(e=e.trim()),n&&(e=tr(e)),e}const Oh={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type==="text"?e[mr]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[mr]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Fe]=Dt(i);const s=r||i.props&&i.props.type==="number";wt(e,t?"change":"input",o=>{o.target.composing||e[Fe](vi(e.value,n,s))}),(n||s)&&wt(e,"change",()=>{e.value=vi(e.value,n,s)}),t||(wt(e,"compositionstart",bf),wt(e,"compositionend",fo),wt(e,"change",fo))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){const i=t??"",s=e[mr];delete e[mr],s!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==s?e[Fe](vi(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:s}},o){if(e[Fe]=Dt(o),e.composing)return;const a=(s||e.type==="number")&&!/^0\d/.test(e.value)?tr(e.value):e.value,l=t??"";if(a===l)return;const f=e.getRootNode();(f instanceof Document||f instanceof ShadowRoot)&&f.activeElement===e&&e.type!=="range"&&(r&&t===n||i&&e.value.trim()===l)||(e.value=l)}},Ih={deep:!0,created(e,t,n){e[Fe]=Dt(n),wt(e,"change",()=>{const r=e._modelValue,i=bn(e),s=e.checked,o=e[Fe];if(N(r)){const a=Vi(r,i),l=a!==-1;if(s&&!l)o(r.concat(i));else if(!s&&l){const f=[...r];f.splice(a,1),o(f)}}else if(Tt(r)){const a=new Set(r);s?a.add(i):a.delete(i),o(a)}else o(el(e,s))})},mounted:ho,beforeUpdate(e,t,n){e[Fe]=Dt(n),ho(e,t,n)}};function ho(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(N(t))i=Vi(t,r.props.value)>-1;else if(Tt(t))i=t.has(r.props.value);else{if(t===n)return;i=Xe(t,el(e,!0))}e.checked!==i&&(e.checked=i)}const Bh={created(e,{value:t},n){e.checked=Xe(t,n.props.value),e[Fe]=Dt(n),wt(e,"change",()=>{e[Fe](bn(e))})},beforeUpdate(e,{value:t,oldValue:n},r){e[Fe]=Dt(r),t!==n&&(e.checked=Xe(t,r.props.value))}},Nh={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,wt(e,"change",()=>{const i=Array.prototype.filter.call(e.options,l=>l.selected).map(l=>n?tr(bn(l)):bn(l)),s=e.multiple,o=s?Tt(e._modelValue)?new Set(i):i:i[0],a=e._pendingValue=[s,s?N(o)?i.slice():i:o];try{e[Fe](o)}finally{Xi(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[Fe]=Dt(r)},mounted(e,{value:t,modifiers:{number:n}}){po(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Fe]=Dt(n)},updated(e,{value:t,modifiers:{number:n}}){const r=e._pendingValue;e._pendingValue=void 0,(!r||r[0]!==e.multiple||!vf(t,r[1],r[0]))&&po(e,t,n)}};function vf(e,t,n){if(!n||N(e))return Xe(e,t);if(Tt(e)){if(e.size!==t.length)return!1;for(const r of t)if(!e.has(r))return!1;return!0}return!1}function po(e,t,n=!1){const r=e.multiple,i=N(t);if(!(r&&!i&&!Tt(t))){for(let s=0,o=e.options.length;s<o;s++){const a=e.options[s],l=bn(a);if(r)if(i){const f=typeof l;f==="string"||f==="number"?a.selected=t.some(c=>String(c)===String(l)):a.selected=Vi(t,l)>-1}else a.selected=t.has(l)||n&&typeof l=="string"&&t.has(tr(l));else if(Xe(bn(a),t)){e.selectedIndex!==s&&(e.selectedIndex=s);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function bn(e){return"_value"in e?e._value:e.value}function el(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const yf=["ctrl","shift","alt","meta"],wf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>yf.some(n=>e[`${n}Key`]&&!t.includes(n))},Dh=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),r=t.join(".");return n[r]||(n[r]=((i,...s)=>{for(let o=0;o<t.length;o++){const a=wf[t[o]];if(a&&a(i,t))return}return e(i,...s)}))},_f={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Fh=(e,t)=>{const n=e._withKeys||(e._withKeys={}),r=t.join("."),i=n[r];if(i)return i;const s=t.some(o=>o==="left"||o==="right");return n[r]=(o=>{if(!("key"in o))return s?e(o):void 0;const a=Ft(o.key);if(t.some(l=>l===a||_f[l]===a))return e(o)})},xf=de({patchProp:pf},$u);let mo;function Sf(){return mo||(mo=Su(xf))}const Cf=((...e)=>{const t=Sf().createApp(...e),{mount:n}=t;return t.mount=r=>{const i=Tf(r);if(!i)return;const s=t._component;!H(s)&&!s.render&&!s.template&&(s.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,Mf(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},t});function Mf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Tf(e){return ae(e)?document.querySelector(e):e}const Ef="modulepreload",Af=function(e,t){return new URL(e,t).href},go={},An=function(t,n,r){let i=Promise.resolve();if(n&&n.length>0){let o=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),f=l?.nonce||l?.getAttribute("nonce");i=o(n.map(c=>{if(c=Af(c,r),c in go)return;go[c]=!0;const h=c.endsWith(".css"),m=h?'[rel="stylesheet"]':"";if(!!r)for(let w=a.length-1;w>=0;w--){const C=a[w];if(C.href===c&&(!h||C.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${m}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":Ef,h||(g.as="script"),g.crossOrigin="",g.href=c,f&&g.setAttribute("nonce",f),document.head.appendChild(g),h)return new Promise((w,C)=>{g.addEventListener("load",w),g.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})},Pf={"The template has unsaved changes. Close anyway?":"Le modèle a des modifications non enregistrées. Fermer quand même ?","Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.":"Champs inconnus dans ce modèle, imprimés vides : {list}. Remplacez-les par des champs de la palette.","Show properties":"Afficher les propriétés",Properties:"Propriétés","Sample record used for the preview":"Enregistrement d'exemple utilisé pour l'aperçu","Record from the selection used for the preview (the first 20)":"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)","Record from the database used for the preview (the first 10)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)",Close:"Fermer",Back:"Retour",Label:"Étiquette","Edit the label":"Édition de l'étiquette",Sheet:"Planche","Preview of the full sheet":"Aperçu de la planche complète","Filled preview":"Aperçu rempli","Show sample values":"Afficher les valeurs d'exemple",Fields:"Champs","Show field names":"Afficher les noms des champs","Template editor":"Éditeur de modèles",Editor:"Éditeur","Print labels from a selection":"Imprimer des étiquettes à partir d'une sélection","Print labels":"Imprimer des étiquettes","Previous record":"Enregistrement précédent","Next record":"Enregistrement suivant","Record {i}/{n} · {title}":"Fiche {i}/{n} · {title}","Sample {i}/{n} · {title}":"Exemple {i}/{n} · {title}","Undo (Ctrl Z)":"Annuler (Ctrl Z)","Redo (Shift Ctrl Z)":"Rétablir (Maj Ctrl Z)","Print a test sheet with the sample records (Ctrl P)":"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)","Test sheet":"Planche d'essai","Show / hide properties":"Afficher / masquer les propriétés","The current template has unsaved changes. Continue anyway?":"Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?","{name} (copy)":"{name} (copie)","Permanently delete the template “{name}”?":"Supprimer définitivement le modèle « {name} » ?","Template deleted from the library (it stays open, unsaved)":"Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)","Template “{name}” opened":"Modèle « {name} » ouvert","Template: open, save, rename…":"Modèle : ouvrir, enregistrer, renommer…","Unsaved changes":"Modifications non enregistrées",Save:"Enregistrer","Save as…":"Enregistrer sous…","Shift Ctrl S":"Maj Ctrl S","Rename…":"Renommer…","Duplicate into my templates…":"Dupliquer dans mes modèles…","Delete from the library":"Supprimer de la bibliothèque","Open a template…":"Ouvrir un modèle…","New template":"Nouveau modèle","Load a JSON file…":"Charger un fichier JSON…","Export as a JSON file":"Exporter en fichier JSON","Read-only shared template: “Save” will create a copy in your templates.":"Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.","Save template":"Enregistrer le modèle","Rename template":"Renommer le modèle","This shared template cannot be edited: the new name will apply to your copy when you save.":"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.",Cancel:"Annuler",Rename:"Renommer","Open a template":"Ouvrir un modèle",Open:"Ouvrir","My templates":"Mes modèles","Visible only to you":"Visible par vous seul·e","Shared · {scope}":"Partagé · {scope}","Template name":"Nom du modèle","Save to":"Enregistrer dans",Group:"Groupe","Shared templates ({names}) are managed by administrators.":"Les modèles partagés ({names}) sont gérés par les administratrices.",Choose:"Choisir","Shared templates":"Modèles partagés","Defined by administrators, for your group or for the whole institution":"Définis par les administratrices, pour votre groupe ou pour tout l'établissement","Your personal templates, which you can edit":"Vos modèles personnels, que vous pouvez modifier","Load a file":"Charger un fichier","A template you received or exported, in .json format":"Un modèle reçu ou exporté, au format .json","Group {code}":"Groupe {code}","Custom paper":"Papier perso.","{paper} landscape":"{paper} paysage","“{name}” added to My templates":"« {name} » ajouté à Mes modèles","Delete the template “{name}”? This cannot be undone.":"Supprimer le modèle « {name} » ? Cette action est définitive.","Template deleted":"Modèle supprimé","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","Filter templates by name":"Filtrer les modèles par nom","{size} · {paper} · {per} per sheet":"{size} · {paper} · {per} par planche","Duplicate into my templates to adapt it":"Dupliquer dans mes modèles pour l'adapter",Duplicate:"Dupliquer",Delete:"Supprimer","Create a template":"Créer un modèle","Opens the editor with a blank template":"Ouvre l'éditeur avec un modèle vierge","No template matches this filter.":"Aucun modèle ne correspond à ce filtre.","No template in this category yet.":"Aucun modèle dans cette catégorie pour le moment.","Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.":"Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter.","Administrator mode is on: you can rename or delete them.":"Mode administratrice actif : vous pouvez les renommer ou les supprimer.","Drop a template file here":"Déposez un fichier de modèle ici","or <u>choose a file</u> on your computer (.json)":"ou <u>choisissez un fichier</u> sur votre ordinateur (.json)",File:"Fichier","{size} · {paper} · {per} per sheet · {n} element":"{size} · {paper} · {per} par planche · {n} éléments","{size} · {paper} · {per} per sheet · {n} elements":"{size} · {paper} · {per} par planche · {n} éléments","{action} this template":"{action} ce modèle","Save to My templates":"Enregistrer dans Mes modèles","Choose another file":"Choisir un autre fichier","Horizontal or vertical line":"Trait horizontal ou vertical","Frame, coloured background":"Cadre, fond de couleur","“{name}”: only the JPEG format is accepted.":"« {name} » : seul le format JPEG est accepté.","“{name}” is {kb} KB: the maximum is 200 KB.":"« {name} » pèse {kb} Ko : 200 Ko maximum.","“{name}” is not a real JPEG file.":"« {name} » n'est pas un vrai fichier JPEG.","“{name}” cannot be read.":"« {name} » est illisible.","Collapse / expand all":"Tout replier / déplier","Search for a field or a value":"Rechercher un champ ou une valeur",Clear:"Effacer","Drag onto the label — double-click or Enter to add at the centre":"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre","Field already on the label":"Champ déjà présent","No field matches “{q}”.":"Aucun champ ne correspond à « {q} ».","Drop an image":"Déposer une image","JPEG only, 200 KB maximum":"JPEG uniquement, 200 Ko maximum","{name} — drag onto the label":"{name} — glisser sur l'étiquette","Remove the image (and its occurrences on the label)":"Retirer l'image (et ses occurrences sur l'étiquette)","Drag a field onto the label, or double-click to add it at the centre.":"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.","Units: millimetres":"Unités : millimètres","Drag a field from the list on the left to place it on the label":"Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette","Show the grid":"Afficher la grille","Snap to grid (hold Alt while moving to ignore it)":"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)","Grid step":"Pas de la grille","Alignment guides":"Repères d'alignement","{n} elements · {w} × {h} mm":"{n} éléments · {w} × {h} mm","Elements extending beyond the safety margin":"Éléments qui dépassent la marge de sécurité","{n} outside the margin":"{n} hors marge",Element:"Élément","Collapse the panel":"Replier le panneau","Close (Esc)":"Fermer (Échap)",None:"Aucune","No colour":"Aucune couleur",Contain:"Contenir","Whole image, proportions kept":"Image entière, proportions gardées",Fill:"Remplir","Fills the box, proportions kept (crops)":"Remplit la zone, proportions gardées (rogne)",Stretch:"Étirer","Fills the box by distorting the image":"Remplit la zone en déformant","In this template":"Dans ce modèle","e.g. “OA”, “Dep.”":"ex. « OA », « Dép. »","e.g. “INV-”":"ex. « INV- »","e.g. “https://…”":"ex. « https://… »","Text placed before the value":"Texte placé avant la valeur","Fixed text encoded before the value, in the barcode":"Texte figé codé avant la valeur, dans le code-barres","Fixed text encoded before the value, for example the start of a web address":"Texte figé codé avant la valeur, par exemple le début d'une adresse web",Text:"Texte",Barcode:"Code-barres",QR:"QR","Align left":"Aligner à gauche",Centre:"Centrer","Align right":"Aligner à droite",Justify:"Justifier","At the top":"En haut","In the middle":"Au milieu","At the bottom":"En bas","Wrap lines":"Retour à la ligne","One line, truncated":"Une ligne, tronquée","Shrink to fit (multi-line)":"Réduire pour tenir (multiligne)","One line, shrunk to fit":"Une ligne, réduite pour tenir",Solid:"Plein",Dashed:"Tirets",Dotted:"Points","Centre horizontally":"Centrer horizontalement","Align top":"Aligner en haut","Centre vertically":"Centrer verticalement","Align bottom":"Aligner en bas","Align left on the label":"Aligner à gauche sur l'étiquette","Centre horizontally on the label":"Centrer horizontalement sur l'étiquette","Align right on the label":"Aligner à droite sur l'étiquette","Align top on the label":"Aligner en haut sur l'étiquette","Centre vertically on the label":"Centrer verticalement sur l'étiquette","Align bottom on the label":"Aligner en bas sur l'étiquette","No element selected":"Aucun élément sélectionné","Click an element on the label, or draw a frame to select several.":"Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.","{key} selects everything.":"{key} sélectionne tout.","{n} elements":"{n} éléments","Multiple selection":"Sélection multiple","Duplicate (Ctrl D)":"Dupliquer (Ctrl D)","Delete (Del)":"Supprimer (Suppr)","Align and distribute":"Aligner et répartir","Distribute horizontally (3 elements or more)":"Répartir horizontalement (3 éléments ou plus)","Distribute vertically (3 elements or more)":"Répartir verticalement (3 éléments ou plus)","Aligned to the bounds of the selection":"Alignement sur l'emprise de la sélection",Position:"Position","Text box":"Zone de texte","QR code":"QR code",Line:"Ligne",Rectangle:"Rectangle",Image:"Image","Bring to front":"Premier plan","Send to back":"Arrière-plan",Content:"Contenu",Source:"Source","Enter the text":"Saisissez le texte",Prefix:"Préfixe",Rendering:"Rendu","Position and size":"Position et taille","Horizontal position":"Position horizontale","Vertical position":"Position verticale",W:"L",H:"H",Width:"Largeur",Height:"Hauteur",Lock:"Verrouiller",Hide:"Masquer","Text under the code":"Texte sous le code",Typography:"Typographie",Font:"Police",Size:"Corps","Size in points":"Taille en points",Weight:"Graisse","Lead.":"Interl.","Leading (multiple of the font size)":"Interlignage (multiple du corps)","Track.":"Appr.","Tracking (letter spacing)":"Approche (espacement des lettres)",Italic:"Italique",Uppercase:"Majuscules",Overflow:"Débordement",Code:"Code","Show the value under the code":"Afficher la valeur sous le code",Colour:"Couleur","Simulated rendering: stable pattern derived from the value, not readable by a scanner.":"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",Stroke:"Trait","Thick.":"Ép.","Stroke thickness":"Épaisseur du trait","Stroke style":"Style du trait",Background:"Fond",Corners:"Coins","The line follows the longer side of its box: horizontal if the box is wider than it is tall.":"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.","Image fit":"Ajustement",Box:"Zone",Padding:"Marge","Inner padding":"Marge intérieure","Corner radius":"Rayon des coins",Border:"Bord.","Border thickness":"Épaisseur de la bordure",Template:"Modèle",Name:"Nom","Label size":"Format de l'étiquette",Preset:"Prédéfini","{name} (rotated)":"{name} (pivoté)","Custom size":"Personnalisé","Swap width and height":"Permuter largeur et hauteur","From {min} to {max} mm (full A3 page).":"De {min} à {max} mm (pleine page A3).",Appearance:"Apparence","Rounded corners":"Coins arrondis","Show the cut border":"Afficher la bordure de coupe","Safety margin":"Marge de sécurité",Margin:"Marge","Show the margin (dotted line)":"Afficher la marge (pointillés)","{n} element extends beyond the safety margin; trimming may crop it.":"{n} élément dépasse la marge de sécurité ; le massicotage risque de le rogner.","{n} elements extend beyond the safety margin; trimming may crop them.":"{n} éléments dépassent la marge de sécurité ; le massicotage risque de les rogner.","Inner area where content is safe from cutting tolerances.":"Zone intérieure où le contenu est à l'abri des tolérances de découpe.","Layers ({n})":"Calques ({n})",Unlock:"Déverrouiller",Show:"Afficher","The label is empty.":"L'étiquette est vide.",Custom:"Perso.",Portrait:"Portrait",Landscape:"Paysage","In sequence":"À la suite","Records one after another, each repeated by the number of copies":"Enregistrements successifs, chacun répété selon le nombre de copies","One sheet per record":"Une planche par enreg.","Each record fills a whole sheet":"Chaque enregistrement remplit une planche entière","Some labels fall outside the paper (in red in the preview).":"Des étiquettes sortent du papier (en rouge dans l'aperçu).","The grid overflows the margins in width and in height.":"La grille déborde des marges en largeur et en hauteur.","The grid overflows the margins in width.":"La grille déborde des marges en largeur.","The grid overflows the margins in height.":"La grille déborde des marges en hauteur.","Reduce the grid, the margins or the spacing.":"Réduisez la grille, les marges ou l'espacement.","Footprint {w} × {h} mm of {aw} × {ah} mm usable":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles","Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles · calcul automatique","{labels} on {sheets}":"{labels} sur {sheets}","<strong>{n}</strong> label":"<strong>{n}</strong> étiquette","<strong>{n}</strong> labels":"<strong>{n}</strong> étiquettes","<strong>{n}</strong> sheet":"<strong>{n}</strong> planche","<strong>{n}</strong> sheets":"<strong>{n}</strong> planches",Paper:"Papier","Paper width":"Largeur du papier","Paper height":"Hauteur du papier","The “Print labels” screen will then offer A5, A4 or A3":"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3","Allow choosing the paper when printing":"Laisser choisir le papier à l'impression","Sheet margins":"Marges de la planche",Top:"Haut",Bottom:"Bas",Left:"Gauche",Right:"Droite","Even out the margins to centre the grid of labels":"Répartir les marges pour centrer la grille d'étiquettes","Centre the grid on the page":"Centrer la grille sur la page",Spacing:"Espacements","Horiz.":"Horiz.","Vert.":"Vert.","Space between columns":"Espace entre colonnes","Space between rows":"Espace entre lignes",Grid:"Grille","Force the number of columns and rows":"Forcer le nombre de colonnes et de lignes",Cols:"Col.",Rows:"Lignes","= {n} labels per sheet":"= {n} étiquettes par planche","No label fits in the usable area.":"Aucune étiquette ne tient dans la zone utile.","Fill order":"Remplissage",Copies:"Copies","Number of labels per record":"Nombre d'étiquettes par enregistrement","1st cell":"1re case","First free cell on a partly used sheet":"Première case libre sur une planche entamée","Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.":"Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges.","Records ({n}/{total})":"Enregistrements ({n}/{total})","Select all":"Tous","Select none":"Aucun","Print the sheet":"Imprimer la planche","In the print dialog: 100% scale, no margins or headers.":"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.","The template could not be renamed.":"Le modèle n'a pas pu être renommé.","The template could not be deleted.":"Le modèle n'a pas pu être supprimé.","The template could not be duplicated.":"Le modèle n'a pas pu être dupliqué.","The new template could not be created.":"Le nouveau modèle n'a pas pu être créé.","The image could not be added.":"L'image n'a pas pu être ajoutée.","This template was changed by someone else since you opened it. Save your version under another name.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture. Enregistrez votre version sous un autre nom.","This template was changed by someone else since you opened it: open it again before renaming it.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture : rouvrez-le avant de le renommer.","Loading the fields…":"Chargement des champs…","Choose a colour":"Choisir une couleur","Border colour":"Couleur de la bordure","Text colour":"Couleur du texte",Layers:"Calques","The fields could not be loaded: {message}":"Les champs n'ont pas pu être chargés : {message}"},Lf={"{n} label":"{n} étiquette","{n} labels":"{n} étiquettes","{n} page":"{n} page","{n} pages":"{n} pages","{n} sheet":"{n} planche","{n} sheets":"{n} planches","{n} record":"{n} fiche","{n} records":"{n} fiches","{n} result":"{n} résultat","{n} results":"{n} résultats","Print labels":"Imprimer des étiquettes","Label editor":"Éditeur d'étiquettes","labelStudio configuration":"Configuration de labelStudio","labelStudio installation":"Installation de labelStudio",Labels:"Étiquettes","Plugin version older than the database: template editing disabled":"Version du plugin antérieure à la base : modification des modèles désactivée","Preparing the selection…":"Préparation de la sélection…","PDF ready: {labels}, {pages}":"PDF prêt : {labels}, {pages}","Printing failed":"L'impression a échoué","Preparing…":"Préparation…","Queued ({n})…":"En attente ({n})…","Queued…":"En attente…","Producing the PDF… {n}%":"Production du PDF… {n} %","{label} (simulation)":"{label} (simulation)","Create or edit label templates":"Créer ou modifier des modèles d'étiquettes","Template editor":"Éditeur de modèles","Choose a label template for the {n} record of the set.":"Choisissez un modèle d'étiquette pour les {n} fiche de l'ensemble.","Choose a label template for the {n} records of the set.":"Choisissez un modèle d'étiquette pour les {n} fiches de l'ensemble.","Choose a label template for the {n} result of the search.":"Choisissez un modèle d'étiquette pour les {n} résultat de la recherche.","Choose a label template for the {n} results of the search.":"Choisissez un modèle d'étiquette pour les {n} résultats de la recherche.","The preview shows the first record.":"L'aperçu montre la première fiche.","This template no longer exists. Choose another one.":"Ce modèle n'existe plus. Choisissez-en un autre.","No label template for records of type {types}.":"Aucun modèle d'étiquette pour les fiches de type {types}.","No label template for the records of this table.":"Aucun modèle d'étiquette pour les fiches de cette table.","Create a first template in the editor.":"Créez un premier modèle dans l'éditeur.","Ask a labelStudio administrator to create a template or to share one with you.":"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.","Create a template":"Créer un modèle",Use:"Utiliser","Change template":"Changer de modèle","Label {w} × {h} mm · {n} per {paper} sheet":"Étiquette {w} × {h} mm · {n} par planche {paper}","Copies per record":"Copies par fiche","Fewer copies":"Moins","More copies":"Plus",Paper:"Papier","My sheet is already partly used":"Ma planche est déjà entamée","Click the first free cell, here or on the preview.":"Cliquez sur la première case libre, ici ou sur l'aperçu.","Cell {n}":"Case {n}","Printing starts at cell {cell} ({n} cell left blank).":"Impression à partir de la case {cell} ({n} case laissée vierge).","Printing starts at cell {cell} ({n} cells left blank).":"Impression à partir de la case {cell} ({n} cases laissées vierges).","This template does not fit on this paper.":"Ce modèle ne tient pas sur ce papier.","Reading records… {done} / {total}":"Lecture des fiches… {done} / {total}","{n} record of another type will not be printed.":"{n} fiche d'un autre type ne sera pas imprimée.","{n} records of another type will not be printed.":"{n} fiches d'un autre type ne seront pas imprimées.","on {sheets} of {paper}":"sur {sheets} {paper}",Print:"Imprimer","Download the PDF":"Télécharger le PDF","When printing: 100% scale, no margins.":"À l'impression : échelle 100 %, sans marges.","The PDF opens in a new tab: print it at 100%, without fit-to-page.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.","Edit this template":"Modifier ce modèle",Shared:"Partagés","My templates":"Mes modèles",File:"Fichier","{w} × {h} mm · {n} per {paper} sheet":"{w} × {h} mm · {n} par planche {paper}","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","PDF generation failed":"La génération du PDF a échoué","Labels to generate":"Étiquettes à générer","No personal template on this tablet.":"Aucun modèle personnel sur cette tablette.","No template.":"Aucun modèle.","Choose a template file":"Choisir un fichier de modèle",".json file exported from the editor on a computer":"Fichier .json exporté depuis l'éditeur sur ordinateur","Save to My templates":"Enregistrer dans Mes modèles","Sheet already partly used":"Planche déjà entamée","First free cell":"Première case libre","Previous cell":"Case précédente","Next cell":"Case suivante","You can also tap the cell in the preview.":"Vous pouvez aussi toucher la case dans l'aperçu.","Choose a template.":"Choisissez un modèle.","Generating…":"Génération en cours…","Generate the PDF":"Générer le PDF",Record:"Fiche","New group":"Nouveau groupe","Configuration saved":"Configuration enregistrée","Demo: nothing is saved":"Démonstration : rien n'est enregistré",Configuration:"Configuration",Installation:"Installation",Close:"Fermer","Demo: simulated catalogue (the real catalogue is computed by the plugin).":"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).","Fields offered in the editor":"Champs proposés dans l'éditeur",Table:"Table",Type:"Type","All types":"Tous les types","Search for a field":"Rechercher un champ","{n} / {total} fields offered":"{n} / {total} champs proposés","The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.":"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.","The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.":"Les groupes sont ceux de la palette de l'éditeur. Pour ranger un champ, faites-le glisser par sa poignée, dans son groupe ou vers un autre ; au clavier, flèches haut et bas sur la poignée. Un groupe vide n'est pas enregistré.","Loading…":"Chargement…","Group name":"Nom du groupe","Check all":"Tout cocher","Uncheck all":"Tout décocher","Move group up":"Monter le groupe","Move group down":"Descendre le groupe","Remove this empty group":"Retirer ce groupe vide","Offered in the editor":"Proposé dans l'éditeur","Hidden in the editor":"Masqué dans l'éditeur",added:"ajouté","Drag to move (or up and down arrows)":"Glisser pour déplacer (ou flèches haut et bas)","Move the field":"Déplacer le champ","Empty group: drag fields here.":"Groupe vide : faites glisser des champs ici.","Add a group":"Ajouter un groupe",Settings:"Réglages","Every print job produces a PDF on the server (recommended)":"Toute impression produit un PDF sur le serveur (recommandé)","A single sheet is printed by the browser":"Une planche seule s'imprime par le navigateur","Open labelStudio on top of the CollectiveAccess page":"Ouvrir labelStudio par-dessus la page de CollectiveAccess","Open labelStudio in a new tab":"Ouvrir labelStudio dans un nouvel onglet",Save:"Enregistrer","Tables installed and up to date.":"Tables installées et à jour.","The PDF engine works.":"Le moteur PDF fonctionne.","in service":"en service","not found":"introuvable",misconfigured:"mal configuré","unsupported version":"version non prise en charge","failing its test run":"en échec à l'essai","wkhtmltopdfPath setting":"réglage wkhtmltopdfPath","Providence external_applications.conf":"external_applications.conf de Providence","server PATH":"PATH du serveur","Demo: simulated state, no action is sent to the server.":"Démonstration : état simulé, aucune action n'est envoyée au serveur.","labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.":"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.","Label printing is not available on this server. Contact the CollectiveAccess administrator.":"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.","labelStudio tables":"Tables de labelStudio","Update labelStudio":"Mettre à jour labelStudio","Install labelStudio":"Installer labelStudio","Migration {n} · {name}":"Migration {n} · {name}","Table to create: {name}":"Table à créer : {name}","Installing…":"Installation en cours…",Update:"Mettre à jour",Install:"Installer","Schema version:":"Version du schéma :","(newer than plugin {version}: template editing disabled)":"(plus récente que le plugin {version} : modification des modèles désactivée)","No.":"N°",Migration:"Migration","Applied on":"Appliquée le",By:"Par","PDF engine":"Moteur PDF",State:"État",Program:"Programme",Version:"Version",Reason:"Raison","with patched Qt":"avec Qt patché","without patched Qt":"sans Qt patché","labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.":"labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple {command}), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.","Path to wkhtmltopdf (wkhtmltopdfPath)":"Chemin de wkhtmltopdf (wkhtmltopdfPath)","Checking…":"Vérification…","Check again":"Vérifier de nouveau","Sheet {i} of {total} · {n} label":"Planche {i} sur {total} · {n} étiquette","Sheet {i} of {total} · {n} labels":"Planche {i} sur {total} · {n} étiquettes","Start printing at this cell":"Commencer l'impression à cette case","+ {n} sheet not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","+ {n} sheets not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","No label fits on the sheet.":"Aucune étiquette ne tient sur la planche.","Reduce the margins or the spacing, choose a larger paper, or force the grid.":"Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille.","Sheet {n}":"Planche {n}","Cell already used — click to start here":"Case déjà utilisée — cliquer pour commencer ici","Click to start printing at this cell":"Cliquer pour commencer l'impression à cette case",used:"utilisée","+ {n} sheet not shown — it will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","+ {n} sheets not shown — they will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","per sheet":"par planche","Paper {w} × {h} mm":"Papier {w} × {h} mm",Overflow:"Débordement",Set:"Ensemble",Search:"Recherche","Demo settings":"Réglages de démonstration",Demo:"Démo",admin:"admin","Simulation (demo)":"Simulation (démonstration)","Coming from":"Arrivée depuis","I am an administrator":"Je suis administratrice","The administrator can save, rename or delete shared templates (region, national).":"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).","{n}%":"{n} %","Zoom out (Ctrl −)":"Zoom arrière (Ctrl −)","Zoom (Ctrl + wheel)":"Zoom (Ctrl + molette)","Zoom in (Ctrl +)":"Zoom avant (Ctrl +)","Fit to screen (Ctrl 0)":"Ajuster à l'écran (Ctrl 0)",Fit:"Ajuster","100% = actual size (Ctrl 1)":"100 % = taille réelle (Ctrl 1)","Actual size":"Taille réelle","The records could not be read: {message}":"Les fiches n'ont pas pu être lues : {message}","The browser blocked the new tab.":"Le navigateur a bloqué le nouvel onglet.","Open the PDF":"Ouvrir le PDF","Cancel printing":"Annuler l'impression","The changes to the fields have not been saved. Discard them?":"Les modifications des champs ne sont pas enregistrées. Les abandonner ?","Cancelling…":"Annulation…","The configuration could not be read: {message}":"La configuration n'a pas pu être lue : {message}","The fields could not be read: {message}":"Les champs n'ont pas pu être lus : {message}","Offer {key} in the editor":"Proposer {key} dans l'éditeur","Label of {key}":"Libellé de {key}","Fields that cannot be read, printed empty: {list}":"Champs illisibles, imprimés vides : {list}","{n} record of the selection cannot be read (deleted, or not allowed): it will not be printed.":"{n} fiche de la sélection ne peut pas être lue (supprimée ou non autorisée) : elle ne sera pas imprimée.","{n} records of the selection cannot be read (deleted, or not allowed): they will not be printed.":"{n} fiches de la sélection ne peuvent pas être lues (supprimées ou non autorisées) : elles ne seront pas imprimées."},kf={Number:"Numéro",Record:"Fiche","label-{slug}.json":"etiquette-{slug}.json","label-template.json":"etiquette-modele.json","Template exported":"Modèle exporté","Template “{name}” loaded from the file":"Modèle « {name} » chargé depuis le fichier","Test sheet ready: {labels} label(s), {pages} page(s)":"Planche d'essai prête : {labels} étiquette(s), {pages} page(s)","Printing the test sheet failed":"L'impression de la planche d'essai a échoué","Template “{name}” saved":"Modèle « {name} » enregistré","Configuration is reserved for labelStudio administrators":"La configuration est réservée aux administrateurs de labelStudio","Templates can only be edited on a computer":"La modification des modèles se fait sur ordinateur","You are not allowed to edit templates":"Vous n'avez pas le droit de modifier les modèles","Your CollectiveAccess session has expired: please log in again.":"Votre session CollectiveAccess a expiré : reconnectez-vous.","Plugin API unavailable (demo).":"API du plugin indisponible (démonstration).","The server is not responding.":"Le serveur ne répond pas.","Server error.":"Erreur du serveur.","My group":"Mon groupe",Group:"Groupe","all members of the group":"tous les membres du groupe","Whole database":"Toute la base","All users":"Tous les utilisateurs","My templates":"Mes modèles",Personal:"Personnel",File:"Fichier","Saving is not allowed in this space":"Enregistrement non autorisé dans cet espace","{name} (copy)":"{name} (copie)","No file.":"Aucun fichier.","“{file}” is not a JSON file. Choose a template exported from the editor (.json).":"« {file} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).","File too large (5 MB maximum).":"Fichier trop volumineux (5 Mo au maximum).","“{file}” cannot be read: its content is not valid JSON.":"« {file} » est illisible : le contenu n'est pas du JSON valide.","“{file}” is not a label template: label format or list of elements missing.":"« {file} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.","Printing cancelled.":"Impression annulée.","The PDF could not be produced.":"La production du PDF a échoué.","labels.pdf":"etiquettes.pdf",Labels:"Étiquettes","The labels could not be rendered.":"Le rendu des étiquettes a échoué.","Back to the record":"Retour à la fiche",Selection:"Sélection","Back to the results":"Retour aux résultats",Set:"Ensemble","Back to the set":"Retour à l'ensemble",Search:"Recherche",Close:"Fermer","Free text":"Texte libre",Line:"Ligne","Image · {name}":"Image · {name}","Image · untitled":"Image · sans nom",Rectangle:"Rectangle","Barcode · {source}":"Code-barres · {source}","QR · {source}":"QR · {source}","Invalid template":"Modèle invalide","Untitled template":"Modèle sans nom",Background:"Fond","Label 70 x 37":"Etiquette 70 x 37",Other:"Autres","Today’s date":"Date du jour",Barcode:"Code-barres","QR code":"QR code","no. {id}":"n° {id}","no record":"aucune fiche","Entered text":"Texte saisi","300 · Light":"300 · Léger","400 · Regular":"400 · Normal","500 · Medium":"500 · Moyen","600 · Semi-bold":"600 · Demi-gras","700 · Bold":"700 · Gras","800 · Extra-bold":"800 · Extra-gras","38 × 99.1 mm":"38 × 99,1 mm","63.5 × 38.1 mm":"63,5 × 38,1 mm","99.1 × 38.1 mm":"99,1 × 38,1 mm","Something went wrong.":"Une erreur est survenue.","An unexpected error occurred. If it happens again, reload the page.":"Une erreur inattendue est survenue. Si elle se reproduit, rechargez la page.","The template library could not be loaded: {message}":"La bibliothèque de modèles n'a pas pu être chargée : {message}","This screen could not be loaded.":"Cet écran n'a pas pu être chargé.","Reload the page":"Recharger la page",Retry:"Réessayer","The template could not be saved.":"Le modèle n'a pas pu être enregistré.","unknown error":"erreur inconnue","The PDF took too long to produce: the job was stopped.":"La production du PDF a pris trop de temps : le travail a été arrêté.","The cancellation could not be confirmed: the PDF may still be produced on the server.":"L'annulation n'a pas pu être confirmée : le PDF est peut-être encore produit sur le serveur.","The print job has been waiting in the server queue for too long: it is no longer followed here.":"Le travail d'impression attend depuis trop longtemps dans la file du serveur : il n'est plus suivi ici."},Rf={...kf,...Lf,...Pf},Of=Object.freeze(Object.defineProperty({__proto__:null,default:Rf},Symbol.toStringTag,{value:"Module"})),If=Object.assign({"./fr/index.js":Of}),tl=Object.fromEntries(Object.entries(If).map(([e,t])=>[e.split("/")[1],t.default])),as="en",Bf="en-GB";function Nf(){const e=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,t=typeof location<"u"?new URLSearchParams(location.search).get("lang"):null;return String(t||e&&e.locale||typeof navigator<"u"&&navigator.language||as)}function Df(e,t){if(t===as)return Bf;const n=e.replace(/_/g,"-");if(n.slice(0,2).toLowerCase()===t&&n.length>2)try{return Intl.getCanonicalLocales(n)[0]}catch{}return t}const nl=Nf(),bo=nl.slice(0,2).toLowerCase(),Yr=tl[bo]?bo:as,Ff=Df(nl,Yr),ls=tl[Yr]||{},zf=new Intl.PluralRules(Ff),rl=e=>Object.prototype.hasOwnProperty.call(ls,e),il=(e,t)=>t?e.replace(/\{(\w+)\}/g,(n,r)=>r in t?String(t[r]):n):e;function _(e,t=null){const n=rl(e)?ls[e]:e;return il(typeof n=="object"?n.other:n,t)}function zh(e,t,n,r=null){const i=zf.select(n),s=i==="one"?e:t,o=rl(s)?ls[s]:s,a=typeof o=="object"?o[i]??o.other:o;return il(a,{n,...r||{}})}typeof document<"u"&&(document.documentElement.lang=Yr);const sl="labelstudio",ol=1,Xr=typeof window<"u"&&window.parent!==window;function Jn(e,t={}){if(Xr)try{window.parent.postMessage({ns:sl,v:ol,type:e,...t},location.origin)}catch{}}let Bi=null;function qh(e){Bi=e}async function qf({refresh:e=!1,force:t=!1}={}){if(!t&&Bi&&await Bi()===!1)return!1;if(Xr)return Jn("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let r;try{r=!!window.opener&&window.opener.location.origin===location.origin}catch{r=!1}if(r)return window.close(),!0;const i=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=i,!0}function jh(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(Xr?Jn("navigate",{url:e}):location.href=e)}function jf(){if(!Xr)return()=>{};const e=t=>{if(t.origin!==location.origin||t.source!==window.parent)return;const n=t.data;!n||n.ns!==sl||n.v!==ol||n.type==="close-request"&&qf()};return window.addEventListener("message",e),()=>window.removeEventListener("message",e)}const vo=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,Y=vo?ye({...vo}):null,K=!!(Y&&Y.apiBase);function Hh(e){Y&&Object.assign(Y,e)}class hn extends Error{constructor(t,n,r=0,i=null){super(n),this.code=t,this.status=r,this.details=i}}let yo=!1;function yi(){return yo||(yo=!0,Jn("session-expired")),new hn("SESSION_EXPIRED",_("Your CollectiveAccess session has expired: please log in again."),401)}async function wo(e,t,{query:n=null,body:r=null}={}){if(!K)throw new hn("NOT_AVAILABLE",_("Plugin API unavailable (demo)."));let i=Y.apiBase.replace(/\/$/,"")+"/"+t;if(n){const f=new URLSearchParams;for(const[h,m]of Object.entries(n))m!=null&&f.append(h,String(m));const c=f.toString();c&&(i+="?"+c)}const s={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(s["Content-Type"]="application/json",s["X-CSRF-Token"]=Y.csrfToken||"");let o;try{o=await fetch(i,{method:e,headers:s,credentials:"same-origin",body:r===null?void 0:JSON.stringify(r)})}catch{throw new hn("NETWORK",_("The server is not responding."),0)}if(!(o.headers.get("Content-Type")||"").includes("application/json"))throw yi();let l;try{l=await o.json()}catch{throw yi()}if(!l||l.ok!==!0){const f=l&&l.error||{};throw f.code==="SESSION_EXPIRED"?yi():new hn(f.code||"INTERNAL",f.message||_("Server error."),o.status,f.details||null)}return{data:l.data,meta:l.meta||null,status:o.status}}const Re={get:(e,t)=>wo("GET",e,{query:t}),post:(e,t)=>wo("POST",e,{body:t||{}})};function Hf(e,t={}){K&&Re.post("Log",{event:"client.error",data:{...t,message:String(e).slice(0,500)}}).catch(()=>{})}const Uf=[],Vf=()=>null,$f={},_o=null,Uh=()=>null,Kf=null,Vh={schema:{},engine:{},rights:{},pluginVersion:""},$h=[],Kh=()=>[],Wf=ye({admin:!1}),Ni={id:"au",label:_("Other"),icon:"shapes",fields:[{key:"today",label:_("Today’s date"),kind:"date"},{key:"free",label:_("Free text"),kind:"free"},{key:"barcode",label:_("Barcode"),kind:"barcode"},{key:"qr",label:_("QR code"),kind:"qr"},{key:"line",label:_("Line"),kind:"line"},{key:"rect",label:_("Rectangle"),kind:"rect"}]},Gf=Object.fromEntries(Ni.fields.map(e=>[e.key,e])),al=e=>Gf[e]||Vf();function ll(e){return al(e)?.label||e}const Qf="dd/MM/yyyy";function Jf(e,t){const n=i=>String(i).padStart(2,"0"),r={yyyy:String(e.getFullYear()),yy:n(e.getFullYear()%100),MM:n(e.getMonth()+1),dd:n(e.getDate())};return String(t).replace(/yyyy|yy|MM|dd/g,i=>r[i])}function cl(){return Jf(new Date,Y?.settings?.dateFormat||Qf)}function Wh(e,t){return e==="today"?cl():e==="free"?_("Entered text"):t?.[e]??""}const Gh=e=>e&&(e._title||e._id!=null)?e._title||_("no. {id}",{id:e._id}):_("no record");let Yf=0;const cs=()=>"e"+Date.now().toString(36)+(Yf++).toString(36),ul={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},fl={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},Cr={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},In={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function vt(e){return{id:cs(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...ul},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...fl}}}function Qh(e){const t=al(e),n=t?.kind||"text";let r;switch(n){case"barcode":r=vt("barcode"),Object.assign(r,{source:_o,w:44,h:11}),r.style.size=5.5,r.style.font="plex-mono",r.style.align="center",r.style.padding=0;break;case"qr":r=vt("qr"),Object.assign(r,{source:_o,w:14,h:14}),r.style.padding=0;break;case"line":r=vt("line"),Object.assign(r,{w:30,h:1});break;case"rect":r=vt("rect"),Object.assign(r,{w:24,h:12});break;case"free":r=vt("text"),Object.assign(r,{source:"free",text:_("Free text"),w:26,h:5});break;default:r=vt("text"),Object.assign(r,{source:e,w:t?.w??30,h:t?.h??5})}return r}function Jh(e,t=null){if(e.name)return e.name;if(e.type==="line")return _("Line");if(e.type==="image")return e.fileName?_("Image · {name}",{name:e.fileName}):_("Image · untitled");if(e.type==="rect")return _("Rectangle");const n=e.source==="free"?(e.text||_("Free text")).slice(0,24):t&&t[e.source]&&t[e.source].label||ll(e.source);return e.type==="barcode"?_("Barcode · {source}",{source:n}):e.type==="qr"?_("QR · {source}",{source:n}):n}const Xf=/^-?\d+(\.\d+)?$/,Fr=(e,t)=>{const n=typeof e=="string"&&Xf.test(e.trim())?Number(e):e;return typeof n=="number"&&Number.isFinite(n)?n:t};function Xt(e,t){const n={...t,...e};for(const[r,i]of Object.entries(t))typeof i=="number"&&(n[r]=Fr(e[r],i));return n}const Yn=(e,t)=>{const n=Fr(e,t);return n>0?n:t};function Zf(e){const t=vt(e.type||"text"),n={x:Fr(e.x,t.x),y:Fr(e.y,t.y),w:Yn(e.w,t.w),h:Yn(e.h,t.h)};return{...t,...e,...n,id:e.id||t.id,style:Xt(e.style||{},ul),code:{...t.code,...e.code||{}},shape:Xt(e.shape||{},fl)}}const ed={global:"national",group:"region",user:"personal"},dl={national:"global",region:"group",personal:"user",file:"user"},td=Object.keys(dl),us=e=>dl[e]||"user",hl=e=>ed[e]||"personal",nd=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,pl=["free","today","input"],ml=e=>typeof e=="string"&&nd.test(e),gl=e=>typeof e=="string"&&!1;function rd(e){const t={...e};for(const n of["width","height"]){if(!(n in t))continue;const r=Yn(t[n],null);r===null?delete t[n]:t[n]=r}return t}function id(e){const t=Xt(e,Cr);return t.width=Yn(e.width,Cr.width),t.height=Yn(e.height,Cr.height),t}function rn(e){if(!e||typeof e!="object"||!e.label)throw new Error(_("Invalid template"));const t=e.schemaVersion===2,n=e.sheet||{},r=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},i=(e.elements||[]).map(Zf);for(const s of i){if(typeof s.source=="string"&&s.source.startsWith("t_")){const o=s.source.slice(2),a=r[s.source];a?.demo!==!1&&(a?a.template==="demo:"+o:gl(o))&&(delete r[s.source],s.source=o)}[0,90,180,270].includes(s.rotation)||(s.rotation=0)}return{schemaVersion:2,id:e.id||null,scope:td.includes(e.scope)?e.scope:t&&e.scope?hl(e.scope):null,group:e.group||null,name:e.name||_("Untitled template"),description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(s=>typeof s=="string"):[],fields:r,label:id(e.label),elements:i,images:Array.isArray(e.images)?e.images.filter(s=>s&&s.id&&s.src).map(rd):[],sheet:{...Xt(n,In),custom:Xt(n.custom||{},In.custom),margins:Xt(n.margins||{},In.margins),gap:Xt(n.gap||{},In.gap)},origin:e.origin||null}}function Yh(e){const t=new Set;for(const n of e.elements||[])!n.source||pl.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function fs(e){const t={},n=(e.elements||[]).map(r=>{const i=JSON.parse(JSON.stringify(r));for(const s of Object.keys(i))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(s)||delete i[s];if((i.type==="line"||i.type==="rect"||i.type==="image")&&(i.source=null),gl(i.source)){const s="t_"+i.source;t[s]={label:ll(i.source),group:"Démonstration",kind:"template",template:"demo:"+i.source},i.source=s}else i.source&&!pl.includes(i.source)&&e.fields?.[i.source]&&(t[i.source]=e.fields[i.source]);return i});return{schemaVersion:2,name:e.name||_("Untitled template"),description:e.description||"",table:e.table||"",types:e.types||[],scope:us(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(r=>({...r})),origin:e.origin||null}}function gr(e,t,n,r,i,s={},o={}){const a=vt("text");return{...a,source:e,x:t,y:n,w:r,h:i,style:{...a.style,...s},...o}}function Xn({table:e="ca_objects",keys:t=$f,fields:n={}}={}){const r=[];t.idno&&r.push(gr(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&r.push(gr(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&r.push(gr(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const i=vt("rect");return Object.assign(i,{name:_("Background"),x:2,y:27.5,w:66,h:7.5}),Object.assign(i.shape,{fill:"#1b1f24",strokeWidth:0}),r.push(i),t.place&&r.push(gr(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),rn({table:e,name:_("Label 70 x 37"),label:{...Cr},fields:n,elements:r,sheet:JSON.parse(JSON.stringify(In))})}const xo="labelstudio.ui.v1",O=ye({template:Xn(),ui:{view:"label",mode:"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1},smartGuides:!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1}});function sd(){let e;try{e=JSON.parse(localStorage.getItem(xo)||"{}")||{}}catch{e={}}const t=O.ui;t.view=e.view==="sheet"?"sheet":"label",t.mode=e.mode==="fields"?"fields":"filled",t.grid={...t.grid,...e.grid||{}},t.smartGuides=e.smartGuides??!0,ct(()=>[t.view,t.mode,t.grid,t.smartGuides],()=>{const{view:n,mode:r,grid:i,smartGuides:s}=t;localStorage.setItem(xo,JSON.stringify({view:n,mode:r,grid:i,smartGuides:s}))},{deep:!0})}const od=()=>[],Xh=e=>String(e).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function ad(e,t,n=(r,i)=>`${r} (${i})`){const r=typeof t=="function"?t:s=>t.has(s);if(!r(e))return e;let i=2;for(;r(n(e,i));)i++;return n(e,i)}const So="labelstudio.library.v1",jn=fe(()=>K?(Y.user&&Y.user.groups||[]).filter(e=>e.member!==!1):[]),br=fe(()=>K?jn.value.length===1?jn.value[0]:null:Kf),Di={group:_("My group"),groupBadge:_("Group"),groupHint:_("all members of the group"),all:_("Whole database"),allBadge:_("Whole database"),allHint:_("All users")};function ld(){const e={},t=Y&&Y.scopeLabels||{};for(const n of Object.keys(Di))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const _t=fe(()=>K?{...Di,...ld()}:Di),bl=ye({myGroups:jn,hasGroup:fe(()=>!K||jn.value.length>0),groupCode:fe(()=>br.value?.code||""),wording:_t,groupTitle:fe(()=>br.value?.name?`${_t.value.group} · ${br.value.name}`:_t.value.group),groupDetail:fe(()=>{const e=_t.value,t=br.value;return t?.name?`${t.name}${t.code?` (${t.code})`:""} — ${e.groupHint}`:e.groupHint.charAt(0).toUpperCase()+e.groupHint.slice(1)}),sharedNames:fe(()=>{const e=_t.value;return jn.value.length>0||!K?`${e.groupBadge.toLowerCase()}, ${e.allBadge.toLowerCase()}`:e.allBadge.toLowerCase()})}),Zh=ye({national:fe(()=>({label:_t.value.all,badge:_t.value.allBadge,icon:"globe",shared:!0})),region:fe(()=>({label:_t.value.group,badge:_t.value.groupBadge,icon:"pin",shared:!0})),personal:{label:_("My templates"),badge:_("Personal"),icon:"user",shared:!1},file:{label:_("File"),badge:_("File"),icon:"file",shared:!1}}),cd={async list(){try{const e=localStorage.getItem(So);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(So,JSON.stringify(e))}},Fi=cd,Ee=ye({ready:!1,items:[]}),wi=()=>K?Y.rights||{}:{editTemplates:!0,manageShared:Wf.admin},Zr=e=>e==="personal"?!!wi().editTemplates:e==="region"?!!wi().manageShared&&bl.hasGroup:e==="national"?!!wi().manageShared:!1;function ei(e){const t="s"+e.id,n=hl(e.scope),r=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},i=rn({...r,scope:e.scope});return Object.assign(i,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:i}}function ds(e,t=e.id){const n=Ee.items.findIndex(r=>r.id===t);n>=0?Ee.items.splice(n,1,e):Ee.items.push(e)}async function ud(e){const t=[];let n=0;for(;;){const{data:r,meta:i}=await Re.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const s of r)try{t.push(ei(s))}catch{}if(n+=r.length,!r.length||!i||i.total==null||n>=i.total)break}return Ee.items=t,Ee.ready=!0,t}function vl(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}async function fd(e=null){if(K)return ud(e);let t=await Fi.list();return t===null&&(t=od().map(({template:n,scope:r})=>(n.id="m"+cs(),vl(n,r))),await Fi.writeAll(t)),t=t.map(n=>n),Ee.items=t.map(n=>{try{const r=n.scope||"personal";return{...n,scope:r,template:rn({...n.template,id:n.id,name:n.name,scope:r})}}catch{return null}}).filter(Boolean),Ee.ready=!0,Ee.items}const hs=()=>K?Promise.resolve():Fi.writeAll(Ee.items),He=e=>Ee.items.find(t=>t.id===e)||null,ep=e=>Ee.items.filter(t=>t.scope===e);async function ti(e,t,n=null,r=null){if(!Zr(t))throw new Error(_("Saving is not allowed in this space"));if(K){const o=e.id?He(e.id):null,a=o&&o.scope===t,l={id:a?o.serverId:null,scope:us(t),template:fs({...e,scope:t})};a&&(l.revision=r??o.revision),t==="region"&&(l.groupId=n??(a?o.group?.id:null)??bl.myGroups[0]?.id??null);const{data:f}=await Re.post("TemplateSave",l),c=ei(f);return ds(c,a?o.id:c.id),e.id=c.id,e.scope=t,c}(!e.id||e.scope!==t||!He(e.id))&&(e.id="m"+cs()),e.scope=t;const i=vl(e,t),s=Ee.items.findIndex(o=>o.id===e.id);return s>=0?Ee.items.splice(s,1,i):Ee.items.push(i),await hs(),i}async function yl(e,t,n=null){const r=He(e);if(!(!r||!Zr(r.scope))){if(K){const{data:i}=await Re.post("TemplateSave",{id:r.serverId,revision:n??r.revision,scope:us(r.scope),groupId:r.group?.id??null,template:fs({...r.template,name:t})});ds(ei(i),e);return}r.name=t,r.template.name=t,r.updatedAt=Date.now(),await hs()}}async function tp(e){const t=He(e);if(!t)return null;if(K){const{data:r}=await Re.post("TemplateDuplicate",{id:t.serverId,name:zi(_("{name} (copy)",{name:t.name}))}),i=ei(r);return ds(i),i}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=zi(_("{name} (copy)",{name:t.name})),ti(n,"personal")}async function dd(e){const t=He(e);!t||!Zr(t.scope)||(K&&await Re.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Ee.items=Ee.items.filter(n=>n.id!==e),await hs())}function zi(e){return ad(e,new Set(Ee.items.map(t=>t.name)))}function np(e){const t=JSON.parse(JSON.stringify(e));return t.id=null,t.name=zi(t.name),ti(t,"personal")}async function rp(e){if(!e)throw new Error(_("No file."));if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(_("“{file}” is not a JSON file. Choose a template exported from the editor (.json).",{file:e.name}));if(e.size>5*1024*1024)throw new Error(_("File too large (5 MB maximum)."));let t;try{t=JSON.parse(await e.text())}catch{throw new Error(_("“{file}” cannot be read: its content is not valid JSON.",{file:e.name}))}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(_("“{file}” is not a label template: label format or list of elements missing.",{file:e.name}));const r=rn(t);return r.id=null,r.scope="file",r}const hd={record:{kindLabel:_("Record"),back:_("Back to the record")},ids:{kindLabel:_("Selection"),back:_("Back to the results")},set:{kindLabel:_("Set"),back:_("Back to the set")},find:{kindLabel:_("Search"),back:_("Back to the results")}},z=ye({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:_("Close"),title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0,recordsError:null});function Co(e){Object.assign(z,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||Y.returnUrl||null,...hd[e.kind]})}async function pd(){if(!K)return;const e=Y.context||{};try{if(e.sel)Co((await Re.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:Y.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),Co((await Re.post("Selection",t)).data);const n=new URL(location.href);for(const r of["ctx","id","set_id","find_type"])n.searchParams.delete(r);n.searchParams.set("sel",z.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(z,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:_("Close")})}catch(t){z.error=t}z.ready=!0}function md(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function ps(e){const t=e&&e.id?He(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([r])=>ml(r)&&!String(e.fields[r].template||"").startsWith("demo:")).map(([r,i])=>({key:r,definition:i}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function wl(e,t,n,r){const i=Y.limits&&Y.limits.recordsPerRequest||1e3,s=[];let o={},a=0;for(let l=0;l<t.length;l+=i){const{data:f}=await Re.post("Records",{table:e,ids:t.slice(l,l+i),...n});for(const c of f.records)s.push(md(c));o={...o,...f.fieldErrors||{}},a+=(f.missing||[]).length+(f.denied||[]).length,r&&r(Math.min(t.length,l+i))}return{records:s,errors:o,missing:a}}let Pt=null;async function ip(e){if(!K||!e||!z.ids.length)return;const{key:t,body:n}=ps(e);if(z.recordsKey===t)return;if(Pt&&Pt.key===t)return Pt.p;z.loading=!0,z.progress=0,z.recordsError=null,z.fieldErrors={},z.missing=0;const r={key:t,p:null};return Pt=r,r.p=(async()=>{try{if(!n.templateId&&!n.fields.length)z.records=z.ids.map(i=>({_id:i,_type:null,_title:""}));else{const i=await wl(z.table,z.ids,n,s=>{z.progress=s});if(Pt!==r)return;z.records=i.records,z.fieldErrors=i.errors,z.missing=i.missing}z.recordsKey=t}catch(i){Pt===r&&(z.records=[],z.recordsKey=null,z.recordsError=i)}finally{Pt===r&&(z.loading=!1,Pt=null)}})(),r.p}const gd=50,an=new Map;function bd(e){if(!K||!e||!z.ids.length)return null;const{key:t,body:n}=ps(e);return n.templateId||n.fields.length?t:null}function sp(e){const t=bd(e);if(!t)return{record:null,promise:Promise.resolve(null)};let n=an.get(t);if(n)an.delete(t);else{const{body:r}=ps(e);n={record:null,promise:null},n.promise=wl(z.table,z.ids.slice(0,1),r).then(i=>n.record=i.records[0]||null).catch(()=>null),an.size>=gd&&an.delete(an.keys().next().value)}return an.set(t,n),n}const _l="labelstudio.template.v1",xl="labelstudio.template.origin.v1",Sl=()=>K?{user:Y.user?.id??null,instance:Y.apiBase}:{user:null,instance:"demo"},qe=ye({id:null,serverId:null,revision:null});function Cl(){try{localStorage.setItem(xl,JSON.stringify({...Sl(),id:qe.id,serverId:qe.serverId,revision:qe.revision}))}catch(e){console.warn(e)}}function sn(e){Object.assign(qe,e?{id:e.id,serverId:e.serverId??null,revision:e.revision??null}:{id:null,serverId:null,revision:null}),Cl()}function vd(){try{const e=JSON.parse(localStorage.getItem(xl)||"null");return e&&typeof e=="object"?e:null}catch{return null}}function ms(e){e.id=null,e.scope!=="file"&&(e.scope=null)}function ni(e){try{localStorage.setItem(_l,e)}catch(t){console.warn(t)}Cl()}function yd(){try{const e=localStorage.getItem(_l),t=vd(),n=Sl(),r=t&&(t.user!==n.user||t.instance!==n.instance);if(e&&!r){const i=rn(JSON.parse(e));return i.id&&t&&t.id===i.id?Object.assign(qe,{id:t.id,serverId:t.serverId??null,revision:t.revision??null}):ms(i),O.template=i,!1}}catch(e){console.warn("Unreadable local template, default template loaded",e)}return O.template=K?Xn({table:z.table||"ca_objects",keys:{}}):Xn(),!0}function Zn(e){return Array.isArray(e)?"["+e.map(Zn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Zn(e[t])).join(",")+"}":JSON.stringify(e??null)}function Ml(e){const{images:t,...n}=e;return Zn(n)}function gs(e){return Array.isArray(e)?e.map(t=>({...t})):void 0}const Mo=e=>e&&typeof e=="object"?{...e,src:null}:e;function Tl(e,t){return!Array.isArray(e)||!Array.isArray(t)?!Array.isArray(e)&&!Array.isArray(t):e.length!==t.length?!1:e.every((n,r)=>n?.src===t[r]?.src&&Zn(Mo(n))===Zn(Mo(t[r])))}const wd=200,_d=300,It=[],vn=[],To=ye({canUndo:!1,canRedo:!1});let Ne=ri(null),Hn=0,yn=null;function ri(e){const{images:t,...n}=O.template,r=e&&Tl(t,e.images)?e.images:gs(t);return{json:JSON.stringify(n),images:r}}function ii(){To.canUndo=It.length>0,To.canRedo=vn.length>0}function or(){clearTimeout(yn),yn=null;const e=ri(Ne);e.json===Ne.json&&e.images===Ne.images||(It.push(Ne),It.length>wd&&It.shift(),vn.length=0,Ne=e,ni(JSON.stringify(O.template)),ii())}function xd(){Ne=ri(null),ii(),ct(()=>O.template,()=>{Hn||(clearTimeout(yn),yn=setTimeout(or,_d))},{deep:!0})}function op(){Hn++}function ap(){Hn=Math.max(0,Hn-1),Hn||or()}function El(){clearTimeout(yn),yn=null,It.length=0,vn.length=0,Ne=ri(null),ni(JSON.stringify(O.template)),ii()}function Al(e){const t=JSON.parse(e.json);e.images&&(t.images=gs(e.images)),O.template=t,ni(JSON.stringify(t));const n=new Set(O.template.elements.map(r=>r.id));O.ui.selected=O.ui.selected.filter(r=>n.has(r)),ii()}function lp(){or(),It.length&&(vn.push(Ne),Ne=It.pop(),Al(Ne))}function cp(){or(),vn.length&&(It.push(Ne),Ne=vn.pop(),Al(Ne))}const Eo=["flag","box","shapes","pin","layers"],be=ye({table:null,type:null,fields:[],loaded:!1,loading:!1,error:null});let vr=0,Kt=null;function bs(e,t=null,{force:n=!1}={}){if(!K||!e)return Promise.resolve();if(t=t||null,Kt&&Kt.table===e&&Kt.type===t)return Kt.promise;if(!n&&!Kt&&be.loaded&&be.table===e&&be.type===t)return Promise.resolve();const r=++vr;be.loading=!0,(be.table!==e||be.type!==t)&&Object.assign(be,{table:e,type:t,fields:[],loaded:!1,error:null});const i=(async()=>{try{const{data:s}=await Re.get("Fields",{table:e,type:t,mode:"editor"});if(r!==vr)return;Object.assign(be,{table:e,type:t,fields:s.fields.filter(o=>o.enabled!==!1),loaded:!0,error:null})}catch(s){if(r!==vr)return;Object.assign(be,{table:e,type:t,fields:[],loaded:!1,error:s})}finally{r===vr&&(be.loading=!1,Kt=null)}})();return Kt={table:e,type:t,promise:i},i}function up(){return bs(be.table,be.type,{force:!0})}const fp=fe(()=>{if(!K)return[...Uf,Ni];const e=new Map;for(const n of[...be.fields].sort((r,i)=>r.rank-i.rank)){const r=n.group||_("Record");e.has(r)||e.set(r,[]),e.get(r).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,r],i)=>({id:"g"+i,label:n,icon:Eo[i%Eo.length],fields:r})),Ni]});function Sd(e){const t=be.fields.find(r=>r.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const $e=la(null),Cd=3200,Md=12e3;function Ct(e,t="info",n=null){const r={msg:e,kind:t,t:Date.now(),link:n};$e.value=r,setTimeout(()=>{$e.value===r&&($e.value=null)},n?Md:Cd)}function Ao(){$e.value=null}const Td=1e3;async function Pl(e){if(!K)return Xn();const t=e||"ca_objects";await bs(t,null);const n=be.table===t?be.fields:[],r=a=>n.some(l=>l.key===a),i=(...a)=>a.find(r)||null,s={idno:i(t+".idno",t+".idno_stub"),label:i(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:i("t_ca_entities_preferred_labels"),place:i("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},o={};for(const a of Object.values(s))a&&(o[a]=Sd(a));return Xn({table:t,keys:s,fields:o})}function Ed({pristine:e}){if(K&&(ct(()=>[O.template.table||z.table,z.ready],([t,n])=>{n&&bs(t,O.template.types?.[0]||null)},{immediate:!0}),e)){const t=JSON.stringify(O.template),n=ct(()=>be.fields.length,async r=>{if(!r)return;n();const i=await Pl(be.table);JSON.stringify(O.template)===t&&vs(i,{asNew:!0})})}}const Mr=la(null);function _n(e){Mr.value=e?{doc:Ml(e),images:gs(e.images)}:null}const dp=fe(()=>!Mr.value||Ml(O.template)!==Mr.value.doc||!Tl(O.template.images,Mr.value.images)),Ll=fe(()=>!!O.template.id&&qe.id===O.template.id&&!!He(O.template.id)&&Zr(O.template.scope));async function Ad(e=null){await fd(e);const t=O.template.id?He(O.template.id):null;t&&qe.id===t.id&&(!K||qe.serverId===t.serverId&&qe.revision!=null)?_n(t.template):O.template.id&&(ms(O.template),sn(null))}function vs(e,{asNew:t=!1}={}){O.template=rn(JSON.parse(JSON.stringify(e))),O.ui.selected=[],_n(t?null:O.template),sn(!t&&O.template.id?He(O.template.id):null),El()}async function hp(e=null){const t=await Pl(e||O.template.table||z.table||"ca_objects");vs(t,{asNew:!0})}async function pp(){if(!Ll.value)return!1;const e=await ti(O.template,O.template.scope,null,qe.revision);return _n(e.template),sn(e),ni(JSON.stringify(O.template)),Ct(_("Template “{name}” saved",{name:O.template.name})),!0}async function mp(e,t,n=null){const r={...O.template,name:e,id:null},i=await ti(r,t,n);O.template.name=e,O.template.id=i.id,O.template.scope=t,_n(i.template),sn(i),El(),Ct(_("Template “{name}” saved",{name:e}))}async function gp(e){if(Ll.value){const t=O.template.id;await yl(t,e,qe.revision),O.template.name=e;const n=He(t);n&&_n(n.template),sn(n);return}O.template.name=e}async function bp(e,t){const n=He(e),r=!!n&&O.template.id===e&&qe.id===e&&qe.revision===(n.revision??null);await yl(e,t);const i=He(e);!r||!i||i.name!==t||(O.template.name=t,_n(i.template),sn(i))}async function vp(e){await dd(e),!(O.template.id!==e||He(e))&&(ms(O.template),sn(null))}function yp(){const e=JSON.stringify(fs(O.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),r=(O.template.name||"modele").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=r?_("label-{slug}.json",{slug:r}):_("label-template.json"),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),Td),Ct(_("Template exported"))}function wp(e){const t=rn(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",vs(t,{asNew:!0}),Ct(_("Template “{name}” loaded from the file",{name:t.name}))}const er={set:{kind:"set",kindLabel:_("Set"),title:"",back:_("Back to the set"),records:[]},search:{kind:"search",kindLabel:_("Search"),title:"",back:_("Back to the results"),records:[]}},kl=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,Rl=`/*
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
`;function Po(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}function Pd(){window.LabelStudioPrint||(window.qrcode||Po(kl,"ls-qrcode"),Po(Rl,"ls-render"))}const at=()=>window.LabelStudioPrint,Ld=en(!1),kd=en(0);let Lo=null;const Rd=8e3;function Ol(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function _p(e=Ol()){if(Lo===e)return;Lo=e,at().injectFontFaces(e,[]);const t=[];for(const n of Object.keys(at().fontFaces))for(const r of Object.keys(at().fontFaces[n].files))t.push({family:n,weight:parseInt(r,10),style:r.endsWith("i")?"italic":"normal"});at().whenFontsReady(t,n=>{n&&console.warn("labelstudio: fonts",n.code,n.message),at().clearCache(),Ld.value=!0,kd.value++},Rd)}function ys(e,t){const n=t.map((r,i)=>i);return Array.isArray(e.records)?e.records.filter(r=>r>=0&&r<t.length):n}function xp(e,t){return{...at().layout({label:t},e),label:t}}function Sp(e,t,n,r=200){const i=ys(t,n),s=at().paginate({template:{label:e.label},sheet:t,records:i},{maxPages:r});for(const o of s)for(const a of o.cells)a.rec!==null&&(a.rec=i[a.rec]);return s}function Cp(e,t,n){return at().pageCount({template:e,sheet:t,records:ys(t,n)})}function Mp(e,t,n){const r=e.perPage,i=ys(t,n).length;return!r||!i?0:t.fill==="page"?i*r-Math.min(Math.max(0,Math.round(t.start)||0),r):i*Math.max(1,Math.round(t.copies)||1)}const Od=`/*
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
`,Id={intervalMs:1e3,maxRunMs:2400*1e3,maxQueuedMs:14400*1e3,maxNetworkErrors:5,now:()=>Date.now()};function Bd(e,t){return new Promise(n=>{if(t&&t.aborted){n();return}const r=()=>{clearTimeout(i),t&&t.removeEventListener("abort",r),n()},i=setTimeout(r,e);t&&t.addEventListener("abort",r)})}const Nd=3e4,Dd=50,Fd=1e3,ko=(e=null)=>Object.assign(new Error(_("Printing cancelled.")),{code:"CANCELLED",job:e});function zd(){return Y&&Y.settings&&Y.settings.singlePageEngine||"server"}function qd(e){return K?e<=1&&zd()==="browser"?"browser":"server":"browser"}async function jd(e,t=()=>{},n=null,r={}){const{intervalMs:i,maxRunMs:s,maxQueuedMs:o,maxNetworkErrors:a,now:l}={...Id,...r};if(n&&n.aborted)throw ko();let{data:f}=await Re.post("Jobs",e);t(f);let c=0,h=null,m=null;const S=()=>{f.status==="running"?(h===null&&(h=l()),m=null):f.status==="queued"&&(m===null&&(m=l()),h=null)};S();const g=async()=>{try{return(await Re.post("JobCancel",{id:f.id})).data||null}catch{return null}},w=(C,R)=>Object.assign(new Error(C),{code:R,job:f});for(;f.status==="queued"||f.status==="running";){if(n&&n.aborted){const C=await g();if(C&&C.status!=="queued"&&C.status!=="running"){f=C;break}throw w(_("The cancellation could not be confirmed: the PDF may still be produced on the server."),"CANCEL_UNCONFIRMED")}if(h!==null&&l()-h>=s)throw await g(),w(_("The PDF took too long to produce: the job was stopped."),"TIMEOUT");if(m!==null&&l()-m>=o)throw w(_("The print job has been waiting in the server queue for too long: it is no longer followed here."),"QUEUE_TIMEOUT");if(await Bd(i*2**Math.min(c,4),n),!(n&&n.aborted)){try{f=(await Re.get("Job",{id:f.id})).data,c=0,S()}catch(C){if(C?.code!=="NETWORK"||++c>a)throw C;continue}t(f)}}if(f.status==="cancelled")throw ko(f);if(f.status!=="done"){const C=f.error||{};throw Object.assign(new Error(C.message||_("The PDF could not be produced.")),{code:C.code||"ENGINE_FAILED",job:f})}return f}function Il(e,t){const n=e.downloadUrl||Y.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Hd(e,t){const n=Il(e,t?"attachment":"inline");if(t){const i=document.createElement("a");return i.href=n,i.download=e.fileName||_("labels.pdf"),document.body.appendChild(i),i.click(),i.remove(),!0}const r=window.open(n,"_blank");if(!r||r.closed)return!1;try{r.opener=null}catch{}return!0}function Ud(e){return new Promise((t,n)=>{const r=document.createElement("iframe");r.setAttribute("aria-hidden","true"),r.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(r);const i=r.contentWindow,s=r.contentDocument,o=new URL(Ol(),location.href).href,a={v:1,inputs:{},today:cl(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:o},l=at().paperSize(a.sheet);s.open(),s.write(`<!DOCTYPE html><html lang="${Yr}"><head><meta charset="utf-8"><title></title></head><body></body></html>`),s.title=_("Labels"),s.close();const f=s.createElement("style");f.textContent=Od+`
@page { size: ${l.w}mm ${l.h}mm; margin: 0; }`,s.head.appendChild(f);for(const S of[kl,Rl]){const g=s.createElement("script");g.textContent=S,s.head.appendChild(g)}const c=Date.now(),h=()=>{setTimeout(()=>r.remove(),Fd)},m=()=>{const S=i.LS_RESULT;if(!S&&Date.now()-c<Nd){setTimeout(m,Dd);return}if(!S||!S.ok){h(),n(Object.assign(new Error(S&&S.message||_("The labels could not be rendered.")),{code:S&&S.code||"RENDER"}));return}i.addEventListener("afterprint",h),i.focus(),i.print(),t({pages:S.pages,labels:S.labels})};i.LabelStudioPrint.run(a),m()})}async function Vd(e){const t=at().pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?K?"server":"browser":qd(t);if(n==="browser"){const o=Date.now(),a=await Ud({template:e.template,sheet:e.sheet,records:e.records.map($d),inputs:e.inputs||{}});return K&&Re.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:a.labels,pages:a.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-o,device:e.device||"desktop"}}).catch(()=>{}),{...a,engine:n}}const r={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(o=>o._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?r.template=e.template:e.revision!=null&&(r.revision=e.revision);const i=await jd(r,e.onProgress,e.signal||null),s=e.purpose==="preview"||Hd(i,e.download);return{pages:i.pages,labels:i.labelsTotal,engine:n,job:i,blockedUrl:s?null:Il(i,"inline")}}function $d(e){const t={};for(const[n,r]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=r);return{id:e?._id??null,type:e?._type??null,values:t}}const Ro=20,Kd=10,cn=ye(K?[{}]:[...er.set.records,...er.search.records]);function Wd(){if(!K)return;let e=0;ct(()=>JSON.stringify([z.ready,O.template.fields,O.template.table,z.table,z.ids.slice(0,Ro)]),async()=>{if(!z.ready)return;const t=++e,n=z.ids.slice(0,Ro),r=Object.entries(O.template.fields||{}).filter(([s,o])=>ml(s)&&!String(o.template||"").startsWith("demo:")).map(([s,o])=>({key:s,definition:o})),i=n.length?z.table:O.template.table||z.table||"ca_objects";try{const{data:s}=await Re.post("Records",{table:i,...n.length?{ids:n}:{sample:Kd},fields:r});if(t!==e)return;const o=s.records.map(a=>({...a.values,_id:a.id,_type:a.type,_title:a.title}));cn.splice(0,cn.length,...o.length?o:[{}])}catch{t===e&&cn.splice(0,cn.length,...n.length?n.map(s=>({_id:s})):[{}])}O.ui.record>=cn.length&&(O.ui.record=0)},{immediate:!0})}async function Tp(){if(!O.ui.printing){or(),O.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(O.template)),t=await Vd({template:e,templateId:null,sheet:e.sheet,records:cn,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.blockedUrl?Ct(_("The browser blocked the new tab."),"error",{href:t.blockedUrl,label:_("Open the PDF")}):t.engine==="server"&&Ct(_("Test sheet ready: {labels} label(s), {pages} page(s)",{labels:t.labels,pages:t.pages}))}catch(e){console.error(e),Ct(e.message||_("Printing the test sheet failed"),"error")}finally{O.ui.printing=!1}}}function Gd(){sd();const e=yd();xd(),Wd(),Ed({pristine:e})}const Bl=/SM-X30\d/i;function Qd(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}function Jd(){const e=new URLSearchParams(location.search).get("appareil");if(e==="tablette"||e==="ordinateur")return{tablet:e==="tablette",source:"parameter"};const t=Qd("comodo_appareil");return t==="tablette"||t==="ordinateur"?{tablet:t==="tablette",source:"cookie"}:Bl.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const nn=ye({tablet:!1,source:null});function Yd(){Object.assign(nn,Jd()),!nn.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{Bl.test(e.model||"")&&Object.assign(nn,{tablet:!0,source:"client hint"})}).catch(()=>{})}const ge=ye({name:"editor",templateId:null,table:null}),si=ye({from:"set",fromUrl:!1}),Oo={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Nl={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Xd={print:!0,editTemplates:!0,manageShared:!0,configure:!0},Mt=ye({schema:fe(()=>K?Y.schema&&Y.schema.state||"error":"ok"),engine:fe(()=>K?Y.engine&&Y.engine.state||"missing":"ok"),rights:fe(()=>K?Y.rights||{}:Xd)}),Zd=()=>!nn.tablet&&Mt.schema!=="newer"&&!!(Mt.rights.editTemplates||Mt.rights.manageShared);function yr(e,t){ge.name=e,ge.templateId=null,ge.table=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Nl[e]}`),t&&setTimeout(()=>Ct(t),0)}function Tr(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),r=K?Y.route&&Oo[Y.route]||"print":si.fromUrl||nn.tablet?"print":"editor";if(ge.name=Oo[t]||r,ge.templateId=ge.name==="config"?null:n||null,ge.table=ge.name==="config"&&n||null,["absent","error","outdated"].includes(Mt.schema)||ge.name!=="install"&&ge.name!=="config"&&Mt.engine!=="ok"){ge.name!=="install"&&yr("install");return}if(ge.name==="config"&&!Mt.rights.configure)return yr("print",_("Configuration is reserved for labelStudio administrators"));if(nn.tablet&&(ge.name==="editor"||ge.name==="config"))return yr("print",_("Templates can only be edited on a computer"));if(ge.name==="editor"&&!Zd())return yr("print",_("You are not allowed to edit templates"))}function eh(){const e=new URLSearchParams(location.search).get("from");return Object.assign(si,{from:er[e]?e:"set",fromUrl:!!er[e]}),Tr(),window.addEventListener("hashchange",Tr),()=>window.removeEventListener("hashchange",Tr)}function Ep(e,t=null){const n="#/"+(Nl[e]||"imprimer")+(t?"/"+t:"");location.hash===n?Tr():location.hash=n}const Ap=()=>K?z:er[si.from];function Pp(e){si.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const ws=(e,t)=>{const n=e.__vccOpts||e;for(const[r,i]of t)n[r]=i;return n},th=["width","height","stroke-width"],nh=["d"],rh={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},r=fe(()=>n[t.name]||n.info);return(i,s)=>(_e(),Be("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(_e(!0),Be(ve,null,Ea(r.value,(o,a)=>(_e(),Be("path",{key:a,d:o},null,8,nh))),128))],8,th))}},Jt=ws(rh,[["__scopeId","data-v-481046cf"]]),ih={key:0,class:"boot err screen-error"},sh={key:1,class:"boot"},oh={__name:"ScreenFallback",props:{error:{type:Error,default:null}},setup(e){const t=()=>location.reload();return(n,r)=>e.error?(_e(),Be("div",ih,[oe(Jt,{name:"warning",size:18}),Rt(Ve(le(_)("This screen could not be loaded."))+" ",1),dn("button",{class:"btn",onClick:t},Ve(le(_)("Reload the page")),1)])):(_e(),Be("div",sh,[oe(Jt,{name:"clock",size:18}),Rt(Ve(le(_)("Loading…")),1)]))}},Io=ws(oh,[["__scopeId","data-v-47ae7d8e"]]),Dl=new WeakMap;function Pn(e){let t=null;const n=()=>t??(t=e().catch(i=>{throw t=null,lh(i)})),r=jc({loader:n,loadingComponent:Io,errorComponent:Io,delay:200});return Dl.set(r,n),r}function ah(e){return Dl.get(e)?.()??Promise.resolve()}function lh(e){if(!(e instanceof Error))return e;const t=new(e instanceof TypeError?TypeError:Error)(String(e.message).replace(/\b[a-z][\w+.-]*:\/\/\S*\/([^/\s]+)/gi,"$1"));return t.stack=t.name+": "+t.message,t}const ch={key:0,class:"newer"},uh={key:2,class:"boot"},fh={key:3,class:"boot err"},dh={key:4,class:"boot err"},hh=["aria-live"],ph=["href"],mh={__name:"App",setup(e){const t=Pn(()=>An(()=>import("./TabletScreen-lyCDSRSm.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)),n=Pn(()=>An(()=>import("./EditorScreen-D70LYGfq.js"),__vite__mapDeps([6,1,2,7,8,9]),import.meta.url)),r=Pn(()=>An(()=>import("./PrintScreen-CqfefdF3.js"),__vite__mapDeps([10,1,2,3,4,7,8,11]),import.meta.url)),i=Pn(()=>An(()=>import("./InstallScreen-KWteUzME.js"),__vite__mapDeps([12,13]),import.meta.url)),s=Pn(()=>An(()=>import("./ConfigScreen-B9Yho7Bo.js"),__vite__mapDeps([14,15]),import.meta.url)),o=fe(()=>!K||z.ready),a=fe(()=>["ok","newer"].includes(Mt.schema)&&Mt.engine==="ok"),l=en(!1),f=en(null);async function c(){if(f.value=null,!(K&&(!l.value||z.error)&&(z.error=null,z.ready=!1,await pd(),z.error))){l.value=!0;try{await Ad(K?z.table:null)}catch(C){console.error(C);const R=C instanceof Error?C.message:C?String(C):"";f.value={message:R||_("unknown error")}}}}const h=fe(()=>ge.name==="install"?i:ge.name==="config"?s:!o.value||z.error&&K||f.value?null:nn.tablet?t:ge.name==="print"?r:n);async function m(){await Xi();try{await ah(h.value)}catch{}await new Promise(C=>setTimeout(C,0))}ts(async()=>{(!K||a.value)&&await c(),await m(),Jn("ready",{route:ge.name})}),ct(a,(C,R)=>{K&&C&&!R&&!l.value&&c()});const S=["polite","assertive"],g=C=>C.kind==="error"?"assertive":"polite",w={print:_("Print labels"),editor:_("Label editor"),config:_("labelStudio configuration"),install:_("labelStudio installation")};return ct(()=>ge.name,C=>{document.title=w[C]||_("Labels"),Jn("title",{title:document.title})},{immediate:!0}),(C,R)=>(_e(),Be(ve,null,[le(K)&&le(Mt).schema==="newer"?(_e(),Be("div",ch,[oe(Jt,{name:"warning",size:14}),Rt(Ve(le(_)("Plugin version older than the database: template editing disabled")),1)])):Rn("",!0),h.value?(_e(),Ir(eu(h.value),{key:1})):o.value?le(z).error&&le(K)?(_e(),Be("div",fh,[oe(Jt,{name:"warning",size:18}),Rt(Ve(le(z).error.message)+" ",1),dn("button",{class:"btn",onClick:c},Ve(le(_)("Retry")),1)])):f.value?(_e(),Be("div",dh,[oe(Jt,{name:"warning",size:18}),Rt(Ve(le(_)("The template library could not be loaded: {message}",{message:f.value.message}))+" ",1),dn("button",{class:"btn",onClick:c},Ve(le(_)("Retry")),1)])):Rn("",!0):(_e(),Be("div",uh,[oe(Jt,{name:"clock",size:18}),Rt(Ve(le(_)("Preparing the selection…")),1)])),(_e(),Be(ve,null,Ea(S,L=>dn("div",{key:L,"aria-live":L,"aria-atomic":"true"},[oe(Gu,{name:"toast"},{default:ba(()=>[le($e)&&g(le($e))===L?(_e(),Be("div",{key:0,class:Vr(["toast",le($e).kind])},[oe(Jt,{name:le($e).kind==="error"?"warning":"check",size:14},null,8,["name"]),Rt(Ve(le($e).msg)+" ",1),le($e).link?(_e(),Be("a",{key:0,href:le($e).link.href,target:"_blank",rel:"noopener",onClick:R[0]||(R[0]=(...V)=>le(Ao)&&le(Ao)(...V))},Ve(le($e).link.label),9,ph)):Rn("",!0)],2)):Rn("",!0)]),_:2},1024)],8,hh)),64))],64))}},gh=ws(mh,[["__scopeId","data-v-00a8c493"]]),bh=10,_i=new Set;function vh(e,t){return(e&&(e instanceof hn||e.constructor===Error)&&typeof e.message=="string"?e.message:"")||t}function yh(e){const t=String(e.stack||"").split(`
`).map(n=>n.trim()).filter(Boolean);return t.length&&(t[0]===e.name||t[0].startsWith(e.name+":"))&&t.shift(),t.filter(n=>/^at\s|@/.test(n)).slice(0,2).join(" | ")}function wh(e){if(!(e instanceof Error))return"Non-error value: "+typeof e;const t=yh(e),n=e instanceof SyntaxError?"(message withheld)":String(e.message).slice(0,200);return`${e.name}: ${n}${t?" @ "+t:""}`}const _h=new Set(["TIMEOUT","QUEUE_TIMEOUT"]);function xh(e,t){if(e instanceof hn||e?.job&&!_h.has(e.code))return;const n=wh(e),r=t+"|"+n;_i.has(r)||_i.size>=bh||(_i.add(r),Hf(n,{where:String(t||"").slice(0,200)}))}function Bo(e,t=_("Something went wrong."),n=""){console.error(e),Ct(vh(e,t),"error"),xh(e,n)}function Sh(e){const t=_("An unexpected error occurred. If it happens again, reload the page.");e.config.errorHandler=(n,r,i)=>{const s=r?.$options?.__name||r?.$options?.name||"app";Bo(n,t,`vue:${s}:${i}`)},window.addEventListener("unhandledrejection",n=>{n.preventDefault(),Bo(n.reason,t,"unhandledrejection")})}function Ch(){Yd(),Pd();const e=jf();Gd();const t=eh();return()=>{e(),t()}}const Fl=Cf(gh);Sh(Fl);Ch();Fl.mount("#app");export{vs as $,rp as A,np as B,Bo as C,Ct as D,O as E,ve as F,cs as G,Qh as H,Jt as I,K as J,ml as K,Sd as L,vt as M,ba as N,Th as O,Fh as P,Oh as Q,Bh as R,Zh as S,Nh as T,Zr as U,dp as V,yp as W,zi as X,cn as Y,pp as Z,ws as _,_e as a,$h as a$,vp as a0,Ll as a1,hp as a2,wp as a3,mp as a4,gp as a5,Xi as a6,kh as a7,Ep as a8,lp as a9,Te as aA,qd as aB,jh as aC,Vd as aD,Mp as aE,Cp as aF,Ap as aG,Ah as aH,tp as aI,bp as aJ,Wf as aK,Pp as aL,si as aM,Ff as aN,_p as aO,kd as aP,at as aQ,ll as aR,cl as aS,sp as aT,bd as aU,Re as aV,Y as aW,Vh as aX,Hh as aY,ad as aZ,Kh as a_,To as aa,cp as ab,Tp as ac,qf as ad,Gh as ae,be as af,up as ag,Rh as ah,Dh as ai,fp as aj,ye as ak,Wh as al,Xh as am,Ma as an,ap as ao,op as ap,Eh as aq,Ui as ar,Lh as as,Jh as at,Sp as au,ys as av,Uh as aw,qh as ax,Yh as ay,Zd as az,dn as b,Ih as b0,Be as c,le as d,oe as e,Ve as f,Rt as g,Rn as h,Ir as i,z as j,ip as k,Ee as l,zh as m,Vr as n,ts as o,ge as p,He as q,Ea as r,bl as s,_ as t,Ph as u,ep as v,ct as w,en as x,xp as y,fe as z};
