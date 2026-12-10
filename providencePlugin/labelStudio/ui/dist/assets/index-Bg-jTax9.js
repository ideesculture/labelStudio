(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&l(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function l(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Jo(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Be={},Kn=[],sn=()=>{},Oa=()=>!1,Ks=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Ws=e=>e.startsWith("onUpdate:"),st=Object.assign,Yo=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},ju=Object.prototype.hasOwnProperty,Ee=(e,t)=>ju.call(e,t),he=Array.isArray,Pn=e=>yl(e)==="[object Map]",xn=e=>yl(e)==="[object Set]",Mi=e=>yl(e)==="[object Date]",ke=e=>typeof e=="function",Ke=e=>typeof e=="string",Ut=e=>typeof e=="symbol",Oe=e=>e!==null&&typeof e=="object",Na=e=>(Oe(e)||ke(e))&&ke(e.then)&&ke(e.catch),Ba=Object.prototype.toString,yl=e=>Ba.call(e),Uu=e=>yl(e).slice(8,-1),Fa=e=>yl(e)==="[object Object]",Xo=e=>Ke(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Rl=Jo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Hu=1e4,Gs=e=>{let t=Object.create(null),n=0;return(l=>{const s=t[l];return s!==void 0?s:(++n>Hu&&(t=Object.create(null),n=1),t[l]=e(l))})},Ku=/-\w/g,qt=Gs(e=>e.replace(Ku,t=>t.slice(1).toUpperCase())),Wu=/\B([A-Z])/g,Dn=Gs(e=>e.replace(Wu,"-$1").toLowerCase()),Va=Gs(e=>e.charAt(0).toUpperCase()+e.slice(1)),fo=Gs(e=>e?`on${Va(e)}`:""),tn=(e,t)=>!Object.is(e,t),ys=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},qa=(e,t,n,l=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:l,value:n})},ts=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Gu=e=>{const t=Ke(e)?Number(e):NaN;return isNaN(t)?e:t};let Ti;const Qs=()=>Ti||(Ti=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ne(e){if(he(e)){const t={};for(let n=0;n<e.length;n++){const l=e[n],s=Ke(l)?Xu(l):Ne(l);if(s)for(const o in s)t[o]=s[o]}return t}else if(Ke(e)||Oe(e))return e}const Qu=/;(?![^(]*\))/g,Ju=/:([^]+)/,Yu=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Xu(e){const t={};return e.replace(Yu,n=>n.startsWith("/*")?"":n).split(Qu).forEach(n=>{if(n){const l=n.split(Ju);l.length>1&&(t[l[0].trim()]=l[1].trim())}}),t}function ve(e){let t="";if(Ke(e))t=e;else if(he(e))for(let n=0;n<e.length;n++){const l=ve(e[n]);l&&(t+=l+" ")}else if(Oe(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Zu="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",ec=Jo(Zu);function ja(e){return!!e||e===""}function tc(e,t,n){if(e.length!==t.length)return!1;let l=!0;for(let s=0;l&&s<e.length;s++)l=Ht(e[s],t[s],n);return l}function Pi(e,t,n){if(e.size!==t.size)return!1;const l=Array.from(t),s=new Uint8Array(l.length);for(const o of e){let a=-1;for(let u=0;u<l.length;u++)if(!s[u]&&Ht(o,l[u],n)){a=u;break}if(a<0)return!1;s[a]=1}return!0}function nc(e,t,n){let l=Pn(e),s=Pn(t);if(l||s||(l=xn(e),s=xn(t),l||s))return l&&s?Pi(e,t,n):!1;const o=Object.keys(e).length,a=Object.keys(t).length;if(o!==a)return!1;for(const u in e){const d=Ee(e,u),m=Ee(t,u);if(d&&!m||!d&&m||!Ht(e[u],t[u],n))return!1}return Ei(e)===Ei(t)}function Ai(e,t,n,l){n||(n=[new Map,new Map]);const[s,o]=n;if(s.has(e)||o.has(t))return s.get(e)===t&&o.get(t)===e;s.set(e,t),o.set(t,e);const a=l(e,t,n);return s.delete(e),o.delete(t),a}function Ht(e,t,n){if(e===t)return!0;let l=Mi(e),s=Mi(t);return l||s?l&&s?e.getTime()===t.getTime():!1:(l=Ut(e),s=Ut(t),l||s?e===t:(l=he(e),s=he(t),l||s?l&&s?Ai(e,t,n,tc):!1:(l=Oe(e),s=Oe(t),l||s?!l||!s?!1:Ai(e,t,n,nc):String(e)===String(t))))}function Zo(e,t){return e.findIndex(n=>Ht(n,t))}function Ei(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?yl(e):String(e)}const Ua=e=>!!(e&&e.__v_isRef===!0),g=e=>Ke(e)?e:e==null?"":he(e)||Oe(e)&&(e.toString===Ba||!ke(e.toString))?Ua(e)?g(e.value):JSON.stringify(e,Ha,2):String(e),Ha=(e,t)=>Ua(t)?Ha(e,t.value):Pn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[l,s],o)=>(n[po(l,o)+" =>"]=s,n),{})}:xn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>po(n))}:Ut(t)?po(t):Oe(t)&&!he(t)&&!Fa(t)?String(t):t,po=(e,t="")=>{var n;return Ut(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let nt;class Ka{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&nt&&(nt.active?(this.parent=nt,this.index=(nt.scopes||(nt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}const l=this.effects.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}}run(t){if(this._active){const n=nt;try{return nt=this,t()}finally{nt=n}}}on(){++this._on===1&&(this.prevScope=nt,nt=this)}off(){if(this._on>0&&--this._on===0){if(nt===this)nt=this.prevScope;else{let t=nt;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,l;for(n=0,l=this.effects.length;n<l;n++)this.effects[n].stop();for(this.effects.length=0,n=0,l=this.cleanups.length;n<l;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(n=0,l=s.length;n<l;n++)s[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Wa(){return nt}function lc(e,t=!1){nt&&(nt.active?nt.cleanups.push(e):e())}let qe;const mo=new WeakSet;class Ga{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,nt&&(nt.active?nt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,mo.has(this)&&(mo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ja(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,$i(this),Ya(this);const t=qe,n=jt;qe=this,jt=!0;try{return this.fn()}finally{Xa(this),qe=t,jt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ni(t);this.deps=this.depsTail=void 0,$i(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?mo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){zo(this)&&this.run()}get dirty(){return zo(this)}}let Qa=0,Dl,Il;function Ja(e,t=!1){if(e.flags|=8,t){e.next=Il,Il=e;return}e.next=Dl,Dl=e}function ei(){Qa++}function ti(){if(--Qa>0)return;if(Il){let t=Il;for(Il=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Dl;){let t=Dl;for(Dl=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(l){e||(e=l)}t=n}}if(e)throw e}function Ya(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Xa(e){let t,n=e.depsTail,l=n;for(;l;){const s=l.prevDep;l.version===-1?(l===n&&(n=s),ni(l),sc(l)):t=l,l.dep.activeLink=l.prevActiveLink,l.prevActiveLink=void 0,l=s}e.deps=t,e.depsTail=n}function zo(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Za(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Za(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Vl)||(e.globalVersion=Vl,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!zo(e))))return;e.flags|=2;const t=e.dep,n=qe,l=jt;qe=e,jt=!0;try{Ya(e);const s=e.fn(e._value);(t.version===0||tn(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{qe=n,jt=l,Xa(e),e.flags&=-3}}function ni(e,t=!1){const{dep:n,prevSub:l,nextSub:s}=e;if(l&&(l.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=l,e.nextSub=void 0),n.subs===e&&(n.subs=l,!l&&n.computed)){n.computed.flags&=-5;for(let o=n.computed.deps;o;o=o.nextDep)ni(o,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function sc(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let jt=!0;const er=[];function an(){er.push(jt),jt=!1}function rn(){const e=er.pop();jt=e===void 0?!0:e}function $i(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=qe;qe=void 0;try{t()}finally{qe=n}}}let Vl=0;class oc{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class li{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!qe||!jt||qe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==qe)n=this.activeLink=new oc(qe,this),qe.deps?(n.prevDep=qe.depsTail,qe.depsTail.nextDep=n,qe.depsTail=n):qe.deps=qe.depsTail=n,tr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const l=n.nextDep;l.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=l),n.prevDep=qe.depsTail,n.nextDep=void 0,qe.depsTail.nextDep=n,qe.depsTail=n,qe.deps===n&&(qe.deps=l)}return n}trigger(t){this.version++,Vl++,this.notify(t)}notify(t){ei();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ti()}}}function tr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let l=t.deps;l;l=l.nextDep)tr(l)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Ro=new WeakMap,Wn=Symbol(""),Do=Symbol(""),al=Symbol("");function ut(e,t,n){if(jt&&qe){let l=Ro.get(e);l||Ro.set(e,l=new Map);let s=l.get(n);s||(l.set(n,s=new li),s.map=l,s.key=n),s.track()}}function hn(e,t,n,l,s,o){const a=Ro.get(e);if(!a){Vl++;return}const u=d=>{d&&d.trigger()};if(ei(),t==="clear")a.forEach(u);else{const d=he(e),m=d&&Xo(n);if(d&&n==="length"){const f=Number(l);a.forEach((p,x)=>{(x==="length"||x===al||!Ut(x)&&x>=f)&&u(p)})}else switch((n!==void 0||a.has(void 0))&&u(a.get(n)),m&&u(a.get(al)),t){case"add":d?m&&u(a.get("length")):(u(a.get(Wn)),Pn(e)&&u(a.get(Do)));break;case"delete":d||(u(a.get(Wn)),Pn(e)&&u(a.get(Do)));break;case"set":Pn(e)&&u(a.get(Wn));break}}ti()}function el(e){const t=Ae(e);return t===e||(ut(t,"iterate",al),Pt(e))?t:Kt(e)?vn(e)?t.map(n=>En(At(n))):t.map(En):t.map(At)}function Js(e){return ut(e=Ae(e),"iterate",al),e}const ic=e=>En(At(e));function pn(e){return Kt(e)?vn(e)?ic:En:At}const ac={__proto__:null,[Symbol.iterator](){return ho(this,Symbol.iterator,pn(this))},concat(...e){return el(this).concat(...e.map(t=>he(t)?el(t):t))},entries(){const e=pn(this);return ho(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return cn(this,"every",e,t,void 0,arguments)},filter(e,t){return cn(this,"filter",e,t,n=>n.map(pn(this)),arguments)},find(e,t){return cn(this,"find",e,t,n=>pn(this)(n),arguments)},findIndex(e,t){return cn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return cn(this,"findLast",e,t,n=>pn(this)(n),arguments)},findLastIndex(e,t){return cn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return cn(this,"forEach",e,t,void 0,arguments)},includes(...e){return go(this,"includes",e)},indexOf(...e){return go(this,"indexOf",e)},join(e){return el(this).join(e)},lastIndexOf(...e){return go(this,"lastIndexOf",e)},map(e,t){return cn(this,"map",e,t,void 0,arguments)},pop(){return kl(this,"pop")},push(...e){return kl(this,"push",e)},reduce(e,...t){return zi(this,"reduce",e,t)},reduceRight(e,...t){return zi(this,"reduceRight",e,t)},shift(){return kl(this,"shift")},some(e,t){return cn(this,"some",e,t,void 0,arguments)},splice(...e){return kl(this,"splice",e)},toReversed(){return el(this).toReversed()},toSorted(e){return el(this).toSorted(e)},toSpliced(...e){return el(this).toSpliced(...e)},unshift(...e){return kl(this,"unshift",e)},values(){return ho(this,"values",pn(this))}};function ho(e,t,n){const l=Js(e),s=l[t],o=s.call(l);if(l!==e&&!Pt(e)){if(o[Symbol.toStringTag]==="Array Iterator"){const a=Object.create(Object.getPrototypeOf(o));return a.next=()=>Li(o.next(),n),s!==nr[t]&&Object.defineProperties(a,{return:{get(){const u=o.return;return typeof u=="function"?u.bind(o):u}},throw:{get(){const u=o.throw;return typeof u=="function"?u.bind(o):u}}}),a}o._next=o.next,o.next=()=>Li(o._next(),n)}return o}function Li(e,t){return e.done||(e.value=t(e.value)),e}const nr=Array.prototype;function cn(e,t,n,l,s,o){const a=Js(e),u=a!==e&&!Pt(e),d=a[t];if(d!==nr[t]){const p=d.apply(e,o);return u?At(p):p}let m=n;if(a!==e)if(u){const p=pn(e);m=function(x,P){return n.call(this,p(x),P,e)}}else n.length>2&&(m=function(p,x){return n.call(this,p,x,e)});const f=d.call(a,m,l);return u&&s?s(f):f}function zi(e,t,n,l){const s=Js(e),o=s!==e&&!Pt(e);let a=n,u=!1;if(s!==e)if(o){const m=pn(e);u=l.length===0,a=function(f,p,x){return u&&(u=!1,f=m(f)),n.call(this,f,m(p),x,e)}}else n.length>3&&(a=function(m,f,p){return n.call(this,m,f,p,e)});const d=s[t](a,...l);return u?pn(e)(d):d}function go(e,t,n){const l=Ae(e);ut(l,"iterate",al);const s=l[t](...n);return(s===-1||s===!1)&&ii(n[0])?(n[0]=Ae(n[0]),l[t](...n)):s}function kl(e,t,n=[]){an(),ei();const l=Ae(e)[t].apply(e,n);return ti(),rn(),l}const rc=Jo("__proto__,__v_isRef,__isVue"),lr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ut));function uc(e){Ut(e)||(e=String(e));const t=Ae(this);return ut(t,"has",e),t.hasOwnProperty(e)}class sr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,l){if(n==="__v_skip")return t.__v_skip;const s=this._isReadonly,o=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return o;if(n==="__v_raw")return l===(s?o?yc:rr:o?ar:ir).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(l)?t:void 0;const a=he(t);if(!s){let d;if(a&&(d=ac[n]))return d;if(n==="hasOwnProperty")return uc}const u=Reflect.get(t,n,dt(t)?t:l);if((Ut(n)?lr.has(n):rc(n))||(s||ut(t,"get",n),o))return u;if(dt(u)){const d=a&&Xo(n)?u:u.value;return s&&Oe(d)?Oo(d):d}return Oe(u)?s?Oo(u):ht(u):u}}class or extends sr{constructor(t=!1){super(!1,t)}set(t,n,l,s){let o=t[n];const a=he(t)&&Xo(n);if(!this._isShallow){const m=Kt(o);if(!Pt(l)&&!Kt(l)&&(o=Ae(o),l=Ae(l)),!a&&dt(o)&&!dt(l))return m||(o.value=l),!0}const u=a?Number(n)<t.length:Ee(t,n),d=Reflect.set(t,n,l,dt(t)?t:s);return t===Ae(s)&&d&&(u?tn(l,o)&&hn(t,"set",n,l):hn(t,"add",n,l)),d}deleteProperty(t,n){const l=Ee(t,n);t[n];const s=Reflect.deleteProperty(t,n);return s&&l&&hn(t,"delete",n,void 0),s}has(t,n){const l=Reflect.has(t,n);return(!Ut(n)||!lr.has(n))&&ut(t,"has",n),l}ownKeys(t){return ut(t,"iterate",he(t)?"length":Wn),Reflect.ownKeys(t)}}class cc extends sr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const dc=new or,fc=new cc,pc=new or(!0);const Io=e=>e,us=e=>Reflect.getPrototypeOf(e);function mc(e,t,n){return function(...l){const s=this.__v_raw,o=Ae(s),a=Pn(o),u=e==="entries"||e===Symbol.iterator&&a,d=e==="keys"&&a,m=s[e](...l),f=n?Io:t?En:At;return!t&&ut(o,"iterate",d?Do:Wn),st(Object.create(m),{next(){const{value:p,done:x}=m.next();return x?{value:p,done:x}:{value:u?[f(p[0]),f(p[1])]:f(p),done:x}}})}}function cs(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function hc(e,t){const n={get(s){const o=this.__v_raw,a=Ae(o),u=Ae(s);e||(tn(s,u)&&ut(a,"get",s),ut(a,"get",u));const{has:d}=us(a),m=t?Io:e?En:At;if(d.call(a,s))return m(o.get(s));if(d.call(a,u))return m(o.get(u));o!==a&&o.get(s)},get size(){const s=this.__v_raw;return!e&&ut(Ae(s),"iterate",Wn),s.size},has(s){const o=this.__v_raw,a=Ae(o),u=Ae(s);return e||(tn(s,u)&&ut(a,"has",s),ut(a,"has",u)),s===u?o.has(s):o.has(s)||o.has(u)},forEach(s,o){const a=this,u=a.__v_raw,d=Ae(u),m=t?Io:e?En:At;return!e&&ut(d,"iterate",Wn),u.forEach((f,p)=>s.call(o,m(f),m(p),a))}};return st(n,e?{add:cs("add"),set:cs("set"),delete:cs("delete"),clear:cs("clear")}:{add(s){const o=Ae(this),a=us(o),u=Ae(s),d=!t&&!Pt(s)&&!Kt(s)?u:s;return a.has.call(o,d)||tn(s,d)&&a.has.call(o,s)||tn(u,d)&&a.has.call(o,u)||(o.add(d),hn(o,"add",d,d)),this},set(s,o){!t&&!Pt(o)&&!Kt(o)&&(o=Ae(o));const a=Ae(this),{has:u,get:d}=us(a);let m=u.call(a,s);m||(s=Ae(s),m=u.call(a,s));const f=d.call(a,s);return a.set(s,o),m?tn(o,f)&&hn(a,"set",s,o):hn(a,"add",s,o),this},delete(s){const o=Ae(this),{has:a,get:u}=us(o);let d=a.call(o,s);d||(s=Ae(s),d=a.call(o,s)),u&&u.call(o,s);const m=o.delete(s);return d&&hn(o,"delete",s,void 0),m},clear(){const s=Ae(this),o=s.size!==0,a=s.clear();return o&&hn(s,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=mc(s,e,t)}),n}function si(e,t){const n=hc(e,t);return(l,s,o)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_isShallow"?t:s==="__v_raw"?l:Reflect.get(Ee(n,s)&&s in l?n:l,s,o)}const gc={get:si(!1,!1)},vc={get:si(!1,!0)},bc={get:si(!0,!1)};const ir=new WeakMap,ar=new WeakMap,rr=new WeakMap,yc=new WeakMap;function _c(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ht(e){return Kt(e)?e:oi(e,!1,dc,gc,ir)}function wc(e){return oi(e,!1,pc,vc,ar)}function Oo(e){return oi(e,!0,fc,bc,rr)}function oi(e,t,n,l,s){if(!Oe(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=s.get(e);if(o)return o;const a=_c(Uu(e));if(a===0)return e;const u=new Proxy(e,a===2?l:n);return s.set(e,u),u}function vn(e){return Kt(e)?vn(e.__v_raw):!!(e&&e.__v_isReactive)}function Kt(e){return!!(e&&e.__v_isReadonly)}function Pt(e){return!!(e&&e.__v_isShallow)}function ii(e){return e?!!e.__v_raw:!1}function Ae(e){const t=e&&e.__v_raw;return t?Ae(t):e}function xc(e){return!Ee(e,"__v_skip")&&Object.isExtensible(e)&&qa(e,"__v_skip",!0),e}const At=e=>Oe(e)?ht(e):e,En=e=>Oe(e)?Oo(e):e;function dt(e){return e?e.__v_isRef===!0:!1}function oe(e){return kc(e,!1)}function kc(e,t){return dt(e)?e:new Cc(e,t)}class Cc{constructor(t,n){this.dep=new li,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Ae(t),this._value=n?t:At(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,l=this.__v_isShallow||Pt(t)||Kt(t);t=l?t:Ae(t),tn(t,n)&&(this._rawValue=t,this._value=l?t:At(t),this.dep.trigger())}}function r(e){return dt(e)?e.value:e}const Sc={get:(e,t,n)=>t==="__v_raw"?e:r(Reflect.get(e,t,n)),set:(e,t,n,l)=>{const s=e[t];return dt(s)&&!dt(n)?(s.value=n,!0):Reflect.set(e,t,n,l)}};function ur(e){return vn(e)?e:new Proxy(e,Sc)}class Mc{constructor(t,n,l){this.fn=t,this.setter=n,this._value=void 0,this.dep=new li(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Vl-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=l}notify(){if(this.flags|=16,!(this.flags&8)&&qe!==this)return Ja(this,!0),!0}get value(){const t=this.dep.track();return Za(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Tc(e,t,n=!1){let l,s;return ke(e)?l=e:(l=e.get,s=e.set),new Mc(l,s,n)}const ds={},Ts=new WeakMap;let qn;function Pc(e,t=!1,n=qn){if(n){let l=Ts.get(n);l||Ts.set(n,l=[]),l.push(e)}}function Ac(e,t,n=Be){const{immediate:l,deep:s,once:o,scheduler:a,augmentJob:u,call:d,onStop:m}=n,f=b=>s?b:Pt(b)||s===!1||s===0?Yt(b,1):Yt(b);let p,x,P,E,V=!1,J=!1;if(dt(e)?(x=()=>e.value,V=Pt(e)):vn(e)?(x=()=>f(e),V=!0):he(e)?(J=!0,V=e.some(b=>vn(b)||Pt(b)),x=()=>e.map(b=>{if(dt(b))return b.value;if(vn(b))return f(b);if(ke(b))return d?d(b,2):b()})):ke(e)?t?x=d?()=>d(e,2):e:x=()=>{if(P){an();try{P()}finally{rn()}}const b=qn;qn=p;try{return d?d(e,3,[E]):e(E)}finally{qn=b}}:x=sn,t&&s){const b=x,h=s===!0?1/0:s;x=()=>Yt(b(),J?h+1:h)}const F=Wa(),A=()=>{p.stop(),F&&F.active&&Yo(F.effects,p)};let $=!1;if(o&&t){const b=t;t=(...h)=>{$=!0;try{return b(...h)}finally{A()}}}let U=J?new Array(e.length).fill(ds):ds;const G=b=>{if(!($||!(p.flags&1)||!p.dirty&&!b))if(t){const h=p.run();if(b||s||V||(J?h.some((T,M)=>tn(T,U[M])):tn(h,U))){const T=qn;an();try{P&&P(),qn=p;const M=[h,U===ds?void 0:J&&U[0]===ds?[]:U,E];U=h,d?d(t,3,M):t(...M)}finally{qn=T,rn()}}}else p.run()};return u&&u(G),p=new Ga(x),p.scheduler=a?()=>a(G,!1):G,E=b=>Pc(b,!1,p),P=p.onStop=()=>{const b=Ts.get(p);if(b){if(d)d(b,4);else for(const h of b)h();Ts.delete(p)}},m&&(p.onStop=()=>{P(),m()}),t?l?G(!0):U=p.run():a?a(G.bind(null,!0),!0):p.run(),A.pause=p.pause.bind(p),A.resume=p.resume.bind(p),A.stop=A,A}function Yt(e,t=1/0,n){if(t<=0||!Oe(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,dt(e))Yt(e.value,t,n);else if(he(e))if(vn(e)&&!Kt(e)&&!Pt(e)){const l=Ae(e);ut(l,"iterate",al);for(let s=0;s<l.length;s++){const o=l[s];Yt(dt(o)?o:At(o),t,n)}}else for(let l=0;l<e.length;l++)Yt(e[l],t,n);else if(xn(e)||Pn(e))e.forEach(l=>{Yt(l,t,n)});else if(Fa(e)){for(const s in e)Yt(e[s],t,n);const l=Ae(e);for(const s of Object.getOwnPropertySymbols(l))Object.prototype.propertyIsEnumerable.call(l,s)&&Yt(e[s],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ns(e,t,n,l){try{return l?e(...l):e()}catch(s){Ys(s,t,n)}}function It(e,t,n,l){if(ke(e)){const s=ns(e,t,n,l);return s&&Na(s)&&s.catch(o=>{Ys(o,t,n,void 0,!0)}),s}if(he(e)){const s=[];for(let o=0;o<e.length;o++)s.push(It(e[o],t,n,l));return s}}function Ys(e,t,n,l=!0,s=!1){const o=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:u}=t&&t.appContext.config||Be;if(t){let d=t.parent;const m=t.proxy,f=`https://vuejs.org/error-reference/#runtime-${n}`;for(;d;){const p=d.ec;if(p&&!d.isUnmounted&&(!s||d.scope.active)){for(let x=0;x<p.length;x++)if(p[x](e,m,f)===!1)return}d=d.parent}if(a){an(),ns(a,null,10,[e,m,f]),rn();return}}Ec(e,n,o,l,u)}function Ec(e,t,n,l=!0,s=!1){if(s)throw e;console.error(e)}const vt=[];let Bt=-1;const Xt=[];let Mn=null,tl=0;const cr=Promise.resolve();let Ps=null;function on(e){const t=Ps||cr;return e?t.then(this?e.bind(this):e):t}function $c(e){let t=Bt+1,n=vt.length;for(;t<n;){const l=t+n>>>1,s=vt[l],o=ql(s);o<e||o===e&&s.flags&2?t=l+1:n=l}return t}function Xs(e){if(!(e.flags&1)){const t=ql(e),n=vt[vt.length-1];!n||!(e.flags&2)&&t>=ql(n)?vt.push(e):vt.splice($c(t),0,e),e.flags|=1,dr()}}function dr(){Ps||(Ps=cr.then(mr))}function Lc(e){if(!he(e))Mn&&e.id===-1?Mn.splice(tl+1,0,e):e.flags&1||(Xt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Xt.push(e[t]);dr()}function fr(e,t,n,l=Bt+1){for(;l<vt.length;l++){const s=vt[l];if(s&&s.flags&2){if(e&&s.id!==e.uid||t!==void 0&&!(s.id>=t))continue;vt.splice(l,1),l=e?l-1:Bt,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function pr(e,t,n=0){if(Xt.length){let l=Xt,s=0;if(t){l=[];for(let a=0;a<Xt.length;a++){const u=Xt[a];(u.i!==void 0?!u.i||u.i.uid<n:t.has(u))?Xt[s++]=u:l.push(u)}}const o=[...new Set(l)].sort((a,u)=>ql(a)-ql(u));if(Xt.length=s,Mn){for(let a=0;a<o.length;a++)Mn.push(o[a]);return}for(Mn=o,tl=0;tl<Mn.length;tl++){const a=Mn[tl];a.flags&4&&(a.flags&=-2),a.flags&8||a(),a.flags&=-2}Mn=null,tl=0}}let vo=!1;function zc(e,t){if(vo){e();return}const n=t===void 0?void 0:new Set(Xt);e(),vo=!0;try{fr(void 0,t),pr(void 0,n,t)}finally{vo=!1}}const ql=e=>e.id==null?e.flags&2?-1:1/0:e.id;function mr(e){try{for(Bt=0;Bt<vt.length;Bt++){const t=vt[Bt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),ns(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Bt<vt.length;Bt++){const t=vt[Bt];t&&(t.flags&=-2)}Bt=-1,vt.length=0,pr(),Ps=null,(vt.length||Xt.length)&&mr()}}let mt=null,hr=null;function As(e){const t=mt;return mt=e,hr=e&&e.type.__scopeId||null,t}function Se(e,t=mt,n){if(!t||e._n)return e;const l=(...s)=>{l._d&&zs(-1);const o=As(t),a=bn.length;let u;try{u=e(...s)}finally{for(let d=bn.length;d>a;d--)di();As(o),l._d&&zs(1)}return u};return l._n=!0,l._c=!0,l._d=!0,l}function $e(e,t){if(mt===null)return e;const n=lo(mt),l=e.dirs||(e.dirs=[]);for(let s=0;s<t.length;s++){let[o,a,u,d=Be]=t[s];o&&(ke(o)&&(o={mounted:o,updated:o}),o.deep&&Yt(a),l.push({dir:o,instance:n,value:a,oldValue:void 0,arg:u,modifiers:d}))}return e}function In(e,t,n,l){let s=e;if(l==="beforeMount")e._mount=e;else if(l==="beforeUpdate"){const u=t&&t._mount;u&&(u._latest=e,e._mount=u)}else if(l==="mounted"){const u=e._latest;e._mount=e._latest=void 0,u&&(s=u,u._mount=void 0)}const o=s.dirs,a=t&&t.dirs;for(let u=0;u<o.length;u++){let d=o[u];a?d.oldValue=a[u].value:l==="mounted"&&d.oldValue!==void 0&&(d=st({},d,{oldValue:void 0}));let m=d.dir[l];m&&(an(),It(m,n,8,[e.el,d,s,t]),rn())}}function Rc(e,t){if(bt){let n=bt.provides;const l=bt.parent&&bt.parent.provides;l===n&&(n=bt.provides=Object.create(l)),n[e]=t}}function _s(e,t,n=!1){const l=Ur();if(l||il){let s=il?il._context.provides:l?l.parent==null||l.ce?l.vnode.appContext&&l.vnode.appContext.provides:l.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return n&&ke(t)?t.call(l&&l.proxy):t}}const Dc=Symbol.for("v-scx"),Ic=()=>_s(Dc);function Oc(e,t){return ai(e,null,t)}function Je(e,t,n){return ai(e,t,n)}function ai(e,t,n=Be){const{immediate:l,deep:s,flush:o,once:a}=n,u=st({},n),d=t&&l||!t&&o!=="post";let m;if(Wl){if(o==="sync"){const E=Ic();m=E.__watcherHandles||(E.__watcherHandles=[])}else if(!d){const E=()=>{};return E.stop=sn,E.resume=sn,E.pause=sn,E}}let f=bt,p;if(f&&Wa()!==f.scope)if(f.scope.active){const E=f.scope.run(()=>new Ka);E.run(()=>lc(()=>Promise.resolve().then(()=>{f=null,p&&(p.i=null)}))),u.onStop=()=>E.stop()}else f=null;u.call=(E,V,J)=>It(E,f,V,J);let x=!1;o==="post"?u.scheduler=E=>{E.i=f,ft(E,f&&f.suspense)}:o!=="sync"&&(x=!0,u.scheduler=(E,V)=>{V?E():Xs(E)}),u.augmentJob=E=>{p=E,t&&(E.flags|=4),x&&(E.flags|=2,f&&(E.id=f.uid,E.i=f))};const P=Ac(e,t,u);return Wl&&(m?m.push(P):d&&P()),P}function Nc(e,t,n){const l=this.proxy,s=Ke(e)?e.includes(".")?gr(l,e):()=>l[e]:e.bind(l,l);let o;ke(t)?o=t:(o=t.handler,n=t);const a=ls(this),u=ai(s,o.bind(l),n);return a(),u}function gr(e,t){const n=t.split(".");return()=>{let l=e;for(let s=0;s<n.length&&l;s++)l=l[n[s]];return l}}const Sn=new WeakMap,vr=Symbol("_vte"),Zs=e=>e.__isTeleport,Un=e=>e&&(e.disabled||e.disabled===""),Bc=e=>e&&(e.defer||e.defer===""),Ri=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Di=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,No=(e,t)=>{const n=e&&e.to;return Ke(n)?t?t(n):null:n},Fc={name:"Teleport",__isTeleport:!0,process(e,t,n,l,s,o,a,u,d,m){const{mc:f,pc:p,pbc:x,o:{insert:P,querySelector:E,createText:V,createComment:J,parentNode:F}}=m,A=Un(t.props);let{dynamicChildren:$}=t;const U=(h,T,M)=>{h.shapeFlag&16&&f(h.children,T,M,s,o,a,u,d)},G=(h=t)=>{const T=Un(h.props),M=h.target=No(h.props,E),B=Bo(M,h,V,P);M&&(a!=="svg"&&Ri(M)?a="svg":a!=="mathml"&&Di(M)&&(a="mathml"),s&&s.isCE&&(s.ce._teleportTargets||(s.ce._teleportTargets=new Set)).add(M),T||(U(h,M,B),Pl(h,!1)))},b=h=>{const T=()=>{if(Sn.get(h)===T){if(Sn.delete(h),Un(h.props)){const M=F(h.el)||n;U(h,M,h.anchor),Pl(h,!0)}G(h)}};Sn.set(h,T),ft(T,o)};if(e==null){const h=t.el=V(""),T=t.anchor=V("");if(P(h,n,l),P(T,n,l),Bc(t.props)||o&&o.pendingBranch){b(t);return}A&&(U(t,n,T),Pl(t,!0)),G()}else{t.el=e.el;const h=t.anchor=e.anchor,T=Sn.get(e);if(T){T.flags|=8,Sn.delete(e),b(t);return}t.targetStart=e.targetStart;const M=t.target=e.target,B=t.targetAnchor=e.targetAnchor,X=Un(e.props),N=X?n:M,re=X?h:B;if(a==="svg"||Ri(M)?a="svg":(a==="mathml"||Di(M))&&(a="mathml"),$?(x(e.dynamicChildren,$,N,s,o,a,u),ci(e,t,!0)):d||p(e,t,N,re,s,o,a,u,!1),A)X?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):fs(t,n,h,m,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const Ce=No(t.props,E);Ce&&(t.target=Ce,fs(t,Ce,null,m,0))}else X&&fs(t,M,B,m,1);Pl(t,A)}},remove(e,t,n,{um:l,o:{remove:s}},o){const{shapeFlag:a,children:u,anchor:d,targetStart:m,targetAnchor:f,target:p,props:x}=e,P=Un(x),E=o||!P,V=Sn.get(e);if(V&&(V.flags|=8,Sn.delete(e)),p&&(s(m),s(f)),o&&s(d),!V&&(P||p)&&a&16)for(let J=0;J<u.length;J++){const F=u[J];l(F,t,n,E,!!F.dynamicChildren)}},move:fs,hydrate:Vc};function fs(e,t,n,{o:{insert:l},m:s},o=2){o===0&&(e.targetStart&&l(e.targetStart,t,n),l(e.targetAnchor,t,n),n=e.targetAnchor);const{el:a,anchor:u,shapeFlag:d,children:m,props:f}=e,p=o===2;if(p&&l(a,t,n),!Sn.has(e)&&(!p||Un(f))&&d&16)for(let x=0;x<m.length;x++)s(m[x],t,n,2);p&&l(u,t,n)}function Vc(e,t,n,l,s,o,{o:{nextSibling:a,parentNode:u,querySelector:d,insert:m,createText:f}},p){function x(J,F){let A=F;for(;A;){if(A&&A.nodeType===8){if(A.data==="teleport start anchor")t.targetStart=A;else if(A.data==="teleport anchor"){t.targetAnchor=A,J._lpa=t.targetAnchor&&a(t.targetAnchor);break}}A=a(A)}}function P(J,F){F.anchor=p(a(J),F,u(J),n,l,s,o)}const E=t.target=No(t.props,d),V=Un(t.props);if(E){const J=E._lpa||E.firstChild;if(t.shapeFlag&16)if(V)x(E,J),P(e,t),t.targetAnchor||Bo(E,t,f,m,u(e)===E?e:null);else{t.anchor=a(e),x(E,J);const F=!!t.targetAnchor;F||Bo(E,t,f,m),p(F?J&&a(J):null,t,E,n,l,s,o,t.targetAnchor)}Pl(t,V)}else V&&t.shapeFlag&16&&(P(e,t),t.targetStart=e,t.targetAnchor=a(e));return t.anchor&&a(t.anchor)}const qc=Fc;function Pl(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Bo(e,t,n,l,s=null){const o=t.targetStart=n(""),a=t.targetAnchor=n("");return o[vr]=a,e&&(l(o,e,s),l(a,e,s)),a}const kt=Symbol("_leaveCb"),Cl=Symbol("_enterCb");function jc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return $t(()=>{e.isMounted=!0}),Ot(()=>{e.isUnmounting=!0}),e}const Lt=[Function,Array],br={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Lt,onEnter:Lt,onAfterEnter:Lt,onEnterCancelled:Lt,onBeforeLeave:Lt,onLeave:Lt,onAfterLeave:Lt,onLeaveCancelled:Lt,onBeforeAppear:Lt,onAppear:Lt,onAfterAppear:Lt,onAppearCancelled:Lt},Uc={name:"BaseTransition",props:br,setup(e,{slots:t}){const n=Ur(),l=jc();return()=>{const s=t.default&&wr(t.default(),!0),o=s&&s.length?yr(s):n.subTree?q():void 0;if(!o)return;const a=Ae(e),{mode:u}=a;if(l.isLeaving)return bo(o);const d=Es(o);if(!d)return bo(o);const m=Fo(d,a,l,n);d.type!==ct&&Gn(d,m);let f=n.subTree&&Es(n.subTree);if(f&&f.type!==ct&&!Hn(f,d)&&jl(n.subTree)){let p=Fo(f,a,l,n);if(Gn(f,p),u==="out-in"&&d.type!==ct)return l.isLeaving=!0,p.afterLeave=()=>{if(l.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const x=()=>{n.job.flags&8||n.update()};x.i=n,Xs(x)}else n.update();delete p.afterLeave,f=void 0},bo(o);u==="in-out"&&d.type!==ct?p.delayLeave=(x,P,E)=>{const V=_r(l,f);V[String(f.key)]=f,x[kt]=()=>{P(),x[kt]=void 0,delete m.delayedLeave,delete p.delayLeave,f=void 0},m.delayedLeave=()=>{E(),delete m.delayedLeave,delete p.delayLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return o}}};function yr(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==ct){t=n;break}}return t}const Hc=Uc;function _r(e,t){const{leavingVNodes:n}=e;let l=n.get(t.type);return l||(l=Object.create(null),n.set(t.type,l)),l}function Fo(e,t,n,l){const{appear:s,mode:o,persisted:a=!1,onBeforeEnter:u,onEnter:d,onAfterEnter:m,onEnterCancelled:f,onBeforeLeave:p,onLeave:x,onAfterLeave:P,onLeaveCancelled:E,onBeforeAppear:V,onAppear:J,onAfterAppear:F,onAppearCancelled:A}=t,$=String(e.key),U=_r(n,e),G=(T,M)=>{T&&It(T,l,9,M)},b=(T,M)=>{const B=M[1];G(T,M),he(T)?T.every(X=>X.length<=1)&&B():T.length<=1&&B()},h={mode:o,persisted:a,beforeEnter(T){let M=u;if(!n.isMounted)if(s)M=V||u;else return;T[kt]&&T[kt](!0);const B=U[$];if(B&&Hn(e,B)){let X=B.el[kt];if(!X){const N=jl(B);X=N&&N.el[kt]}X&&X()}G(M,[T])},enter(T){if(T[kt]){h.delayedLeave&&h.delayedLeave();return}let M=d,B=m,X=f;if(!n.isMounted)if(s)M=J||d,B=F||m,X=A||f;else return;let N=!1;T[Cl]=Ce=>{N||(N=!0,Ce?G(X,[T]):G(B,[T]),h.delayedLeave&&h.delayedLeave(),T[Cl]=void 0)};const re=T[Cl].bind(null,!1);M?b(M,[T,re]):re()},leave(T,M){const B=String(e.key);if(T[Cl]&&T[Cl](!0),n.isUnmounting)return M();G(p,[T]);let X=!1;T[kt]=re=>{X||(X=!0,M(),re?G(E,[T]):G(P,[T]),T[kt]=void 0,U[B]===e&&delete U[B])};const N=T[kt].bind(null,!1);U[B]=e,x?b(x,[T,N]):N()},clone(T){const M=Fo(T,t,n,l);return M.afterLeave=()=>{h.afterLeave&&h.afterLeave()},M.delayLeave=(B,X,N)=>{h.delayLeave?h.delayLeave(B,X,N):N()},M.delayedLeave=()=>{h.delayedLeave&&h.delayedLeave()},M}};return h}function bo(e){if(eo(e))return e=$n(e),e.children=null,e}function Es(e){if(!eo(e))return Zs(e.type)&&e.children?yr(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ke(n.default))return n.default()}}function Gn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Gn(Zs(n.type)&&Es(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const l=n.isHydrating?n.pendingBranch:n.activeBranch;l&&Gn(l,t.clone(l))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===ie&&he(e.children)){const n=Ar(e.children,!1);n&&Gn(n,t)}}function wr(e,t=!1,n){let l=[],s=0;for(let o=0;o<e.length;o++){let a=e[o];const u=n==null?a.key:String(n)+String(a.key!=null?a.key:o);a.type===ie?(a.patchFlag&128&&s++,l=l.concat(wr(a.children,t,u))):(t||a.type!==ct)&&l.push(u!=null?$n(a,{key:u}):a)}if(s>1)for(let o=0;o<l.length;o++)l[o].patchFlag=-2;return l}function jl(e){if(e.component)return jl(e.component.subTree);if(e.type===ie){const t=he(e.children)&&Ar(e.children,!1);return t?jl(t):void 0}if(e.type!==ct)return e}function xr(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ii(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const $s=new WeakMap;function Ol(e,t,n,l,s=!1){if(he(e)){e.forEach((V,J)=>Ol(V,t&&(he(t)?t[J]:t),n,l,s));return}if(ol(l)&&!s){l.shapeFlag&512&&l.type.__asyncResolved&&l.component.subTree.component&&Ol(e,t,n,l.component.subTree);return}const o=l.shapeFlag&4?lo(l.component):l.el,a=s?null:o,{i:u,r:d}=e,m=t&&t.r,f=u.refs===Be?u.refs={}:u.refs,p=u.setupState,x=Ae(p),P=p===Be?Oa:V=>Ii(f,V)?!1:Ee(x,V),E=(V,J)=>!(J&&Ii(f,J));if(m!=null&&m!==d){if(Oi(t),Ke(m))f[m]=null,P(m)&&(p[m]=null);else if(dt(m)){const V=t;E(m,V.k)&&(m.value=null),V.k&&(f[V.k]=null)}}if(ke(d))ns(d,u,12,[a,f]);else{const V=Ke(d),J=dt(d);if(V||J){const F=()=>{if(e.f){const A=V?P(d)?p[d]:f[d]:E()||!e.k?d.value:f[e.k];if(s)he(A)&&Yo(A,o);else if(he(A))A.includes(o)||A.push(o);else if(V)f[d]=[o],P(d)&&(p[d]=f[d]);else{const $=[o];E(d,e.k)&&(d.value=$),e.k&&(f[e.k]=$)}}else V?(f[d]=a,P(d)&&(p[d]=a)):J&&(E(d,e.k)&&(d.value=a),e.k&&(f[e.k]=a))};if(a){const A=()=>{F(),$s.delete(e)};A.id=-1,$s.set(e,A),ft(A,n)}else Oi(e),F()}}}function Oi(e){const t=$s.get(e);t&&(t.flags|=8,$s.delete(e))}Qs().requestIdleCallback;Qs().cancelIdleCallback;const ol=e=>!!e.type.__asyncLoader,eo=e=>e.type.__isKeepAlive;function Kc(e,t){kr(e,"a",t)}function Wc(e,t){kr(e,"da",t)}function kr(e,t,n=bt){const l=e.__wdc||(e.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(Ul(t,l,n),n){let s=n.parent;for(;s&&s.parent;)eo(s.parent.vnode)&&Gc(l,t,n,s),s=s.parent}}function Gc(e,t,n,l){const s=Ul(t,e,l,!0),o=Ul("um",()=>Yo(l[t],s),n);o.flags=16}function Ul(e,t,n=bt,l=!1){if(n){const s=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...a)=>{an();const u=ls(n),d=It(t,n,e,a);return u(),rn(),d});return l?s.unshift(o):s.push(o),o}}const kn=e=>(t,n=bt)=>{(!Wl||e==="sp")&&Ul(e,(...l)=>t(...l),n)},Qc=kn("bm"),$t=kn("m"),Jc=kn("bu"),Yc=kn("u"),Ot=kn("bum"),Xc=kn("um"),Zc=kn("sp"),ed=kn("rtg"),td=kn("rtc");function nd(e,t=bt){Ul("ec",e,t)}const ld=Symbol.for("v-ndc");function xe(e,t,n,l){let s;const o=n,a=he(e);if(a||Ke(e)){const u=a&&vn(e);let d=!1,m=!1;u&&(d=!Pt(e),m=Kt(e),e=Js(e)),s=new Array(e.length);for(let f=0,p=e.length;f<p;f++)s[f]=t(d?m?En(At(e[f])):At(e[f]):e[f],f,void 0,o)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)s=[];else{s=new Array(e);for(let u=0;u<e;u++)s[u]=t(u+1,u,void 0,o)}else if(Oe(e))if(e[Symbol.iterator])s=Array.from(e,(u,d)=>t(u,d,void 0,o));else{const u=Object.keys(e);s=new Array(u.length);for(let d=0,m=u.length;d<m;d++){const f=u[d];s[d]=t(e[f],f,d,o)}}else s=[];return s}function rl(e,t,n,l,s,o){if(n==null&&(n={}),mt.ce||mt.parent&&ol(mt.parent)&&mt.parent.ce){const m=n,f=Object.keys(m).length>0;return t!=="default"&&(m.name=t),v(),Le(ie,null,[_("slot",m,l&&l())],f?-2:64)}let a=e[t];a&&a._c&&(a._d=!1);const u=bn.length;v();let d;try{const m=a&&Cr(a(n)),f=n.key||o||m&&m.key;d=Le(ie,{key:(f&&!Ut(f)?f:`_${t}`)+(!m&&l?"_fb":"")},m||(l?l():[]),m&&e._===1?64:-2)}catch(m){for(let f=bn.length;f>u;f--)di();throw m}finally{a&&a._c&&(a._d=!0)}return d}function Cr(e){return e.some(t=>ul(t)?!(t.type===ct||t.type===ie&&!Cr(t.children)):!0)?e:null}const Vo=e=>e?Hr(e)?lo(e):Vo(e.parent):null,Nl=st(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Vo(e.parent),$root:e=>Vo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Mr(e),$forceUpdate:e=>e.f||(e.f=()=>{Xs(e.update)}),$nextTick:e=>e.n||(e.n=on.bind(e.proxy)),$watch:e=>Nc.bind(e)}),yo=(e,t)=>e!==Be&&!e.__isScriptSetup&&Ee(e,t),sd={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:l,data:s,props:o,accessCache:a,type:u,appContext:d}=e;if(t[0]!=="$"){const x=a[t];if(x!==void 0)switch(x){case 1:return l[t];case 2:return s[t];case 4:return n[t];case 3:return o[t]}else{if(yo(l,t))return a[t]=1,l[t];if(s!==Be&&Ee(s,t))return a[t]=2,s[t];if(Ee(o,t))return a[t]=3,o[t];if(n!==Be&&Ee(n,t))return a[t]=4,n[t];qo&&(a[t]=0)}}const m=Nl[t];let f,p;if(m)return t==="$attrs"&&ut(e.attrs,"get",""),m(e);if((f=u.__cssModules)&&(f=f[t]))return f;if(n!==Be&&Ee(n,t))return a[t]=4,n[t];if(p=d.config.globalProperties,Ee(p,t))return p[t]},set({_:e},t,n){const{data:l,setupState:s,ctx:o}=e;return yo(s,t)?(s[t]=n,!0):l!==Be&&Ee(l,t)?(l[t]=n,!0):Ee(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:l,appContext:s,props:o,type:a}},u){let d;return!!(n[u]||e!==Be&&u[0]!=="$"&&Ee(e,u)||yo(t,u)||Ee(o,u)||Ee(l,u)||Ee(Nl,u)||Ee(s.config.globalProperties,u)||(d=a.__cssModules)&&d[u])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ee(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Ni(e){return he(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let qo=!0;function od(e){const t=Mr(e),n=e.proxy,l=e.ctx;qo=!1,t.beforeCreate&&Bi(t.beforeCreate,e,"bc");const{data:s,computed:o,methods:a,watch:u,provide:d,inject:m,created:f,beforeMount:p,mounted:x,beforeUpdate:P,updated:E,activated:V,deactivated:J,beforeDestroy:F,beforeUnmount:A,destroyed:$,unmounted:U,render:G,renderTracked:b,renderTriggered:h,errorCaptured:T,serverPrefetch:M,expose:B,inheritAttrs:X,components:N,directives:re,filters:Ce}=t;if(m&&id(m,l,null),a)for(const Me in a){const we=a[Me];ke(we)&&(l[Me]=we.bind(n))}if(s){const Me=s.call(n,n);Oe(Me)&&(e.data=ht(Me))}if(qo=!0,o)for(const Me in o){const we=o[Me],at=ke(we)?we.bind(n,n):ke(we.get)?we.get.bind(n,n):sn,ue=!ke(we)&&ke(we.set)?we.set.bind(n):sn,ye=j({get:at,set:ue});Object.defineProperty(l,Me,{enumerable:!0,configurable:!0,get:()=>ye.value,set:te=>ye.value=te})}if(u)for(const Me in u)Sr(u[Me],l,n,Me);if(d){const Me=ke(d)?d.call(n):d;Reflect.ownKeys(Me).forEach(we=>{Rc(we,Me[we])})}f&&Bi(f,e,"c");function Pe(Me,we){he(we)?we.forEach(at=>Me(at.bind(n))):we&&Me(we.bind(n))}if(Pe(Qc,p),Pe($t,x),Pe(Jc,P),Pe(Yc,E),Pe(Kc,V),Pe(Wc,J),Pe(nd,T),Pe(td,b),Pe(ed,h),Pe(Ot,A),Pe(Xc,U),Pe(Zc,M),he(B))if(B.length){const Me=e.exposed||(e.exposed={});B.forEach(we=>{Object.defineProperty(Me,we,{get:()=>n[we],set:at=>n[we]=at,enumerable:!0})})}else e.exposed||(e.exposed={});G&&e.render===sn&&(e.render=G),X!=null&&(e.inheritAttrs=X),N&&(e.components=N),re&&(e.directives=re),M&&xr(e)}function id(e,t,n=sn){he(e)&&(e=jo(e));for(const l in e){const s=e[l];let o;Oe(s)?"default"in s?o=_s(s.from||l,s.default,!0):o=_s(s.from||l):o=_s(s),dt(o)?Object.defineProperty(t,l,{enumerable:!0,configurable:!0,get:()=>o.value,set:a=>o.value=a}):t[l]=o}}function Bi(e,t,n){It(he(e)?e.map(l=>l.bind(t.proxy)):e.bind(t.proxy),t,n)}function Sr(e,t,n,l){let s=l.includes(".")?gr(n,l):()=>n[l];if(Ke(e)){const o=t[e];ke(o)&&Je(s,o)}else if(ke(e))Je(s,e.bind(n));else if(Oe(e))if(he(e))e.forEach(o=>Sr(o,t,n,l));else{const o=ke(e.handler)?e.handler.bind(n):t[e.handler];ke(o)&&Je(s,o,e)}}function Mr(e){const t=e.type,{mixins:n,extends:l}=t,{mixins:s,optionsCache:o,config:{optionMergeStrategies:a}}=e.appContext,u=o.get(t);let d;return u?d=u:!s.length&&!n&&!l?d=t:(d={},s.length&&s.forEach(m=>Ls(d,m,a,!0)),Ls(d,t,a)),Oe(t)&&o.set(t,d),d}function Ls(e,t,n,l=!1){const{mixins:s,extends:o}=t;o&&Ls(e,o,n,!0),s&&s.forEach(a=>Ls(e,a,n,!0));for(const a in t)if(!(l&&a==="expose")){const u=ad[a]||n&&n[a];e[a]=u?u(e[a],t[a]):t[a]}return e}const ad={data:Fi,props:Vi,emits:Vi,methods:Al,computed:Al,beforeCreate:gt,created:gt,beforeMount:gt,mounted:gt,beforeUpdate:gt,updated:gt,beforeDestroy:gt,beforeUnmount:gt,destroyed:gt,unmounted:gt,activated:gt,deactivated:gt,errorCaptured:gt,serverPrefetch:gt,components:Al,directives:Al,watch:ud,provide:Fi,inject:rd};function Fi(e,t){return t?e?function(){return st(ke(e)?e.call(this,this):e,ke(t)?t.call(this,this):t)}:t:e}function rd(e,t){return Al(jo(e),jo(t))}function jo(e){if(he(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function gt(e,t){return e?[...new Set([].concat(e,t))]:t}function Al(e,t){return e?st(Object.create(null),e,t):t}function Vi(e,t){return e?he(e)&&he(t)?[...new Set([...e,...t])]:st(Object.create(null),Ni(e),Ni(t??{})):t}function ud(e,t){if(!e)return t;if(!t)return e;const n=st(Object.create(null),e);for(const l in t)n[l]=gt(e[l],t[l]);return n}function Tr(){return{app:null,config:{isNativeTag:Oa,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let cd=0;function dd(e,t){return function(l,s=null){ke(l)||(l=st({},l)),s!=null&&!Oe(s)&&(s=null);const o=Tr(),a=new WeakSet,u=[];let d=!1;const m=o.app={_uid:cd++,_component:l,_props:s,_container:null,_context:o,_instance:null,version:Ud,get config(){return o.config},set config(f){},use(f,...p){return a.has(f)||(f&&ke(f.install)?(a.add(f),f.install(m,...p)):ke(f)&&(a.add(f),f(m,...p))),m},mixin(f){return o.mixins.includes(f)||o.mixins.push(f),m},component(f,p){return p?(o.components[f]=p,m):o.components[f]},directive(f,p){return p?(o.directives[f]=p,m):o.directives[f]},mount(f,p,x){if(!d){const P=m._ceVNode||_(l,s);return P.appContext=o,x===!0?x="svg":x===!1&&(x=void 0),e(P,f,x),d=!0,m._container=f,f.__vue_app__=m,lo(P.component)}},onUnmount(f){u.push(f)},unmount(){d&&(It(u,m._instance,16),e(null,m._container),delete m._container.__vue_app__)},provide(f,p){return o.provides[f]=p,m},runWithContext(f){const p=il;il=m;try{return f()}finally{il=p}}};return m}}let il=null;const fd=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${qt(t)}Modifiers`]||e[`${Dn(t)}Modifiers`];function pd(e,t,...n){if(e.isUnmounted)return;const l=e.vnode.props||Be;let s=n;const o=t.startsWith("update:"),a=o&&fd(l,t.slice(7));a&&(a.trim&&(s=n.map(f=>Ke(f)?f.trim():f)),a.number&&(s=s.map(ts)));let u,d=l[u=fo(t)]||l[u=fo(qt(t))];!d&&o&&(d=l[u=fo(Dn(t))]),d&&It(d,e,6,s);const m=l[u+"Once"];if(m){if(!e.emitted)e.emitted={};else if(e.emitted[u])return;e.emitted[u]=!0,It(m,e,6,s)}}const md=new WeakMap;function Pr(e,t,n=!1){const l=n?md:t.emitsCache,s=l.get(e);if(s!==void 0)return s;const o=e.emits;let a={},u=!1;if(!ke(e)){const d=m=>{const f=Pr(m,t,!0);f&&(u=!0,st(a,f))};!n&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}return!o&&!u?(Oe(e)&&l.set(e,null),null):(he(o)?o.forEach(d=>a[d]=null):st(a,o),Oe(e)&&l.set(e,a),a)}function to(e,t){return!e||!Ks(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ee(e,t[0].toLowerCase()+t.slice(1))||Ee(e,Dn(t))||Ee(e,t))}function qi(e){const{type:t,vnode:n,proxy:l,withProxy:s,propsOptions:[o],slots:a,attrs:u,emit:d,render:m,renderCache:f,props:p,data:x,setupState:P,ctx:E,inheritAttrs:V}=e,J=As(e);let F,A;try{if(n.shapeFlag&4){const U=s||l,G=U;F=Zt(m.call(G,U,f,p,P,x,E)),A=u}else{const U=t;F=Zt(U.length>1?U(p,{attrs:u,slots:a,emit:d}):U(p,null)),A=t.props?u:hd(u)}}catch(U){bn.length=0,Ys(U,e,1),F=_(ct)}let $=F;if(A&&V!==!1){const U=Object.keys(A),{shapeFlag:G}=$;U.length&&G&7&&(o&&U.some(Ws)&&(A=gd(A,o)),$=$n($,A,!1,!0))}if(n.dirs&&($=$n($,null,!1,!0),$.dirs=$.dirs?$.dirs.concat(n.dirs):n.dirs),n.transition){const U=Zs($.type)&&Es($)||$;Gn(U,n.transition)}return F=$,As(J),F}function Ar(e,t=!0){let n;for(let l=0;l<e.length;l++){const s=e[l];if(ul(s)){if(s.type!==ct||s.children==="v-if"){if(n)return;n=s}}else return}return n}const hd=e=>{let t;for(const n in e)(n==="class"||n==="style"||Ks(n))&&((t||(t={}))[n]=e[n]);return t},gd=(e,t)=>{const n={};for(const l in e)(!Ws(l)||!(l.slice(9)in t))&&(n[l]=e[l]);return n};function vd(e,t,n){const{props:l,children:s,component:o}=e,{props:a,children:u,patchFlag:d}=t,m=o.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&d>=0){if(d&1024)return!0;if(d&16)return l?ji(l,a,m):!!a;if(d&8){const f=t.dynamicProps;for(let p=0;p<f.length;p++){const x=f[p];if(Er(a,l,x)&&!to(m,x))return!0}}}else return(s||u)&&(!u||!u.$stable)?!0:l===a?!1:l?a?ji(l,a,m):!0:!!a;return!1}function ji(e,t,n){const l=Object.keys(t);if(l.length!==Object.keys(e).length)return!0;for(let s=0;s<l.length;s++){const o=l[s];if(!Ee(e,o)||Er(t,e,o)&&!to(n,o))return!0}return!1}function Er(e,t,n){const l=e[n],s=t[n];return n==="style"&&Oe(l)&&Oe(s)?!Ht(l,s):l!==s}function bd({vnode:e,parent:t,suspense:n},l){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.suspense.vnode.el=s.el=l,e=s),s===e)(e=t.vnode).el=l,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=l)}const $r={},Lr=()=>Object.create($r),zr=e=>Object.getPrototypeOf(e)===$r;function yd(e,t,n,l=!1){const s={},o=Lr();e.propsDefaults=Object.create(null),Rr(e,t,s,o);for(const a in e.propsOptions[0])a in s||(s[a]=void 0);n?e.props=l?s:wc(s):e.type.props?e.props=s:e.props=o,e.attrs=o}function _d(e,t,n,l){const{props:s,attrs:o,vnode:{patchFlag:a}}=e,u=Ae(s),[d]=e.propsOptions;let m=!1;if((l||a>0)&&!(a&16)){if(a&8){const f=e.vnode.dynamicProps;for(let p=0;p<f.length;p++){let x=f[p];if(to(e.emitsOptions,x))continue;const P=t[x];if(d)if(Ee(o,x))P!==o[x]&&(o[x]=P,m=!0);else{const E=qt(x);s[E]=Uo(d,u,E,P,e,!1)}else P!==o[x]&&(o[x]=P,m=!0)}}}else{Rr(e,t,s,o)&&(m=!0);let f;for(const p in u)(!t||!Ee(t,p)&&((f=Dn(p))===p||!Ee(t,f)))&&(d?n&&(n[p]!==void 0||n[f]!==void 0)&&(s[p]=Uo(d,u,p,void 0,e,!0)):delete s[p]);if(o!==u)for(const p in o)(!t||!Ee(t,p))&&(delete o[p],m=!0)}m&&hn(e.attrs,"set","")}function Rr(e,t,n,l){const[s,o]=e.propsOptions;let a=!1,u;if(t)for(let d in t){if(Rl(d))continue;const m=t[d];let f;s&&Ee(s,f=qt(d))?!o||!o.includes(f)?n[f]=m:(u||(u={}))[f]=m:to(e.emitsOptions,d)||(!(d in l)||m!==l[d])&&(l[d]=m,a=!0)}if(o){const d=Ae(n),m=u||Be;for(let f=0;f<o.length;f++){const p=o[f];n[p]=Uo(s,d,p,m[p],e,!Ee(m,p))}}return a}function Uo(e,t,n,l,s,o){const a=e[n];if(a!=null){const u=Ee(a,"default");if(u&&l===void 0){const d=a.default;if(a.type!==Function&&!a.skipFactory&&ke(d)){const{propsDefaults:m}=s;if(n in m)l=m[n];else{const f=ls(s);l=m[n]=d.call(null,t),f()}}else l=d;s.ce&&s.ce._setProp(n,l)}a[0]&&(o&&!u?l=!1:a[1]&&(l===""||l===Dn(n))&&(l=!0))}return l}const wd=new WeakMap;function Dr(e,t,n=!1){const l=n?wd:t.propsCache,s=l.get(e);if(s)return s;const o=e.props,a={},u=[];let d=!1;if(!ke(e)){const f=p=>{d=!0;const[x,P]=Dr(p,t,!0);st(a,x),P&&u.push(...P)};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!o&&!d)return Oe(e)&&l.set(e,Kn),Kn;if(he(o))for(let f=0;f<o.length;f++){const p=qt(o[f]);Ui(p)&&(a[p]=Be)}else if(o)for(const f in o){const p=qt(f);if(Ui(p)){const x=o[f],P=a[p]=he(x)||ke(x)?{type:x}:st({},x),E=P.type;let V=!1,J=!0;if(he(E))for(let F=0;F<E.length;++F){const A=E[F],$=ke(A)&&A.name;if($==="Boolean"){V=!0;break}else $==="String"&&(J=!1)}else V=ke(E)&&E.name==="Boolean";P[0]=V,P[1]=J,(V||Ee(P,"default"))&&u.push(p)}}const m=[a,u];return Oe(e)&&l.set(e,m),m}function Ui(e){return e[0]!=="$"&&!Rl(e)}const ri=e=>e==="_"||e==="_ctx"||e==="$stable",ui=e=>he(e)?e.map(Zt):[Zt(e)],xd=(e,t,n)=>{if(t._n)return t;const l=Se((...s)=>ui(t(...s)),n);return l._c=!1,l},Ir=(e,t,n)=>{const l=e._ctx;for(const s in e){if(ri(s))continue;const o=e[s];if(ke(o))t[s]=xd(s,o,l);else if(o!=null){const a=ui(o);t[s]=()=>a}}},Or=(e,t)=>{const n=ui(t);e.slots.default=()=>n},Nr=(e,t,n)=>{for(const l in t)(n||!ri(l))&&(e[l]=t[l])},kd=(e,t,n)=>{const l=e.slots=Lr();if(e.vnode.shapeFlag&32){const s=t._;s?(Nr(l,t,n),n&&qa(l,"_",s,!0)):Ir(t,l)}else t&&Or(e,t)},Cd=(e,t,n)=>{const{vnode:l,slots:s}=e;let o=!0,a=Be;if(l.shapeFlag&32){const u=t._;u?n&&u===1?o=!1:Nr(s,t,n):(o=!t.$stable,Ir(t,s)),a=t}else t&&(Or(e,t),a={default:1});if(o)for(const u in s)!ri(u)&&a[u]==null&&delete s[u]},ft=Ed;function Sd(e){return Md(e)}function Md(e,t){const n=Qs();n.__VUE__=!0;const{insert:l,remove:s,patchProp:o,createElement:a,createText:u,createComment:d,setText:m,setElementText:f,parentNode:p,nextSibling:x,setScopeId:P=sn,insertStaticContent:E}=e,V=(y,C,O,Y=null,K=null,Q=null,se=void 0,le=null,ne=!!C.dynamicChildren)=>{if(y===C)return;y&&!Hn(y,C)&&(Y=de(y),te(y,K,Q,!0),y=null),C.patchFlag===-2&&(ne=!1,C.dynamicChildren=null),C.dynamicChildren&&y&&y.dynamicChildren&&y.dynamicChildren.hasOnce&&(C.dynamicChildren===Kn&&(C.dynamicChildren=[]),C.dynamicChildren.hasOnce=!0);const{type:W,ref:pe,shapeFlag:S}=C;switch(W){case no:J(y,C,O,Y);break;case ct:F(y,C,O,Y);break;case ws:y==null&&A(C,O,Y,se);break;case ie:N(y,C,O,Y,K,Q,se,le,ne);break;default:S&1?G(y,C,O,Y,K,Q,se,le,ne):S&6?re(y,C,O,Y,K,Q,se,le,ne):(S&64||S&128)&&W.process(y,C,O,Y,K,Q,se,le,ne,Re)}pe!=null&&K?Ol(pe,y&&y.ref,Q,C||y,!C):pe==null&&y&&y.ref!=null&&Ol(y.ref,null,Q,y,!0)},J=(y,C,O,Y)=>{if(y==null)l(C.el=u(C.children),O,Y);else{const K=C.el=y.el;C.children!==y.children&&m(K,C.children)}},F=(y,C,O,Y)=>{y==null?l(C.el=d(C.children||""),O,Y):C.el=y.el},A=(y,C,O,Y)=>{[y.el,y.anchor]=E(y.children,C,O,Y,y.el,y.anchor)},$=({el:y,anchor:C},O,Y)=>{let K;for(;y&&y!==C;)K=x(y),l(y,O,Y),y=K;l(C,O,Y)},U=({el:y,anchor:C})=>{let O;for(;y&&y!==C;)O=x(y),s(y),y=O;s(C)},G=(y,C,O,Y,K,Q,se,le,ne)=>{if(C.type==="svg"?se="svg":C.type==="math"&&(se="mathml"),y==null)b(C,O,Y,K,Q,se,le,ne);else{const W=y.el&&y.el._isVueCE?y.el:null;try{W&&W._beginPatch(),M(y,C,K,Q,se,le,ne)}finally{W&&W._endPatch()}}},b=(y,C,O,Y,K,Q,se,le)=>{let ne,W;const{props:pe,shapeFlag:S,transition:R,dirs:z}=y;if(ne=y.el=a(y.type,Q,pe&&pe.is,pe),S&8?f(ne,y.children):S&16&&T(y.children,ne,null,Y,K,_o(y,Q),se,le),z&&In(y,null,Y,"created"),h(ne,y,y.scopeId,se,Y),pe){for(const ae in pe)ae!=="value"&&!Rl(ae)&&o(ne,ae,null,pe[ae],Q,Y);"value"in pe&&o(ne,"value",null,pe.value,Q),(W=pe.onVnodeBeforeMount)&&Qt(W,Y,y)}z&&In(y,null,Y,"beforeMount");const H=Td(K,R);H?R.beforeEnter(ne):R&&!R.persisted&&(ne[Ad]=!0),l(ne,C,O),((W=pe&&pe.onVnodeMounted)||H||z)&&ft(()=>{try{W&&Qt(W,Y,y),H&&R.enter(ne),z&&In(y,null,Y,"mounted")}finally{}},K)},h=(y,C,O,Y,K)=>{if(O&&P(y,O),Y)for(let Q=0;Q<Y.length;Q++)P(y,Y[Q]);if(K){let Q=K.subTree;if(C===Q||Fr(Q.type)&&(Q.ssContent===C||Q.ssFallback===C)){const se=K.vnode;h(y,se,se.scopeId,se.slotScopeIds,K.parent)}}},T=(y,C,O,Y,K,Q,se,le,ne=0)=>{for(let W=ne;W<y.length;W++){const pe=y[W]=le?mn(y[W]):Zt(y[W]);V(null,pe,C,O,Y,K,Q,se,le)}},M=(y,C,O,Y,K,Q,se)=>{const le=C.el=y.el;let{patchFlag:ne,dynamicChildren:W,dirs:pe}=C;ne|=y.patchFlag&16;const S=y.props||Be,R=C.props||Be;let z;if(O&&On(O,!1),(z=R.onVnodeBeforeUpdate)&&Qt(z,O,C,y),pe&&In(C,y,O,"beforeUpdate"),O&&On(O,!0),W&&(!y.dynamicChildren||y.dynamicChildren.length!==W.length)&&(ne=0,se=!1,W=null),(S.innerHTML&&R.innerHTML==null||S.textContent&&R.textContent==null)&&f(le,""),W?B(y.dynamicChildren,W,le,O,Y,_o(C,K),Q):se||we(y,C,le,null,O,Y,_o(C,K),Q,!1),ne>0){if(ne&16)X(le,S,R,O,K);else if(ne&2&&S.class!==R.class&&o(le,"class",null,R.class,K),ne&4&&o(le,"style",S.style,R.style,K),ne&8){const H=C.dynamicProps;for(let ae=0;ae<H.length;ae++){const me=H[ae],_e=S[me],be=R[me];(be!==_e||me==="value")&&o(le,me,_e,be,K,O)}}ne&1&&y.children!==C.children&&f(le,C.children)}else!se&&W==null&&X(le,S,R,O,K);((z=R.onVnodeUpdated)||pe)&&ft(()=>{z&&Qt(z,O,C,y),pe&&In(C,y,O,"updated")},Y)},B=(y,C,O,Y,K,Q,se)=>{for(let le=0;le<C.length;le++){const ne=y[le],W=C[le],pe=ne.el||Bl(ne),S=pe&&(ne.type===ie||!Hn(ne,W)||ne.shapeFlag&198)?p(pe):O;V(ne,W,S,null,Y,K,Q,se,!0)}},X=(y,C,O,Y,K)=>{if(C!==O){if(C!==Be)for(const Q in C)!Rl(Q)&&!(Q in O)&&o(y,Q,C[Q],null,K,Y);for(const Q in O){if(Rl(Q))continue;const se=O[Q],le=C[Q];se!==le&&Q!=="value"&&o(y,Q,le,se,K,Y)}"value"in O&&o(y,"value",C.value,O.value,K)}},N=(y,C,O,Y,K,Q,se,le,ne)=>{const W=C.el=y?y.el:u(""),pe=C.anchor=y?y.anchor:u("");let{patchFlag:S,dynamicChildren:R,slotScopeIds:z}=C;z&&(le=le?le.concat(z):z),y==null?(l(W,O,Y),l(pe,O,Y),T(C.children||[],O,pe,K,Q,se,le,ne)):S>0&&S&64&&R&&y.dynamicChildren&&y.dynamicChildren.length===R.length?(B(y.dynamicChildren,R,O,K,Q,se,le),(C.key!=null||K&&C===K.subTree)&&ci(y,C,!0)):we(y,C,O,pe,K,Q,se,le,ne)},re=(y,C,O,Y,K,Q,se,le,ne)=>{C.slotScopeIds=le,y==null?C.shapeFlag&512?K.ctx.activate(C,O,Y,se,ne):Ce(C,O,Y,K,Q,se,ne):et(y,C,ne)},Ce=(y,C,O,Y,K,Q,se)=>{const le=y.component=Od(y,Y,K);if(eo(y)&&(le.ctx.renderer=Re),Nd(le,!1,se),le.asyncDep){if(K&&K.registerDep(le,Pe,se,Q),!y.el){const ne=le.subTree=_(ct);F(null,ne,C,O),y.placeholder=ne.el}}else Pe(le,y,C,O,K,Q,se)},et=(y,C,O)=>{const Y=C.component=y.component;if(vd(y,C,O))if(Y.asyncDep&&!Y.asyncResolved){C.el=y.el,C.placeholder=y.placeholder,Me(Y,C,O);return}else Y.next=C,Y.update();else C.el=y.el,C.placeholder=y.placeholder,Y.vnode=C},Pe=(y,C,O,Y,K,Q,se)=>{const le=()=>{if(y.isMounted){let{next:S,bu:R,u:z,parent:H,vnode:ae}=y;{const Ve=Br(y);if(Ve){S&&(S.el=ae.el,Me(y,S,se)),Ve.asyncDep.then(()=>{const Ye=()=>{y.job.flags&8||(K&&K.pendingBranch?ft(Ye,K):W())};Ye.flags=48,ft(Ye,K)});return}}let me=S,_e;On(y,!1),S?(S.el=ae.el,Me(y,S,se)):S=ae,R&&ys(R),(_e=S.props&&S.props.onVnodeBeforeUpdate)&&Qt(_e,H,S,ae),On(y,!0);const be=qi(y),De=y.subTree;y.subTree=be,V(De,be,p(De.el||Bl(De)),de(De),y,K,Q),S.el=be.el,me===null&&bd(y,be.el),z&&ft(z,K),(_e=S.props&&S.props.onVnodeUpdated)&&ft(()=>Qt(_e,H,S,ae),K)}else{let S;const{el:R,props:z}=C,{bm:H,m:ae,parent:me,root:_e,type:be}=y,De=ol(C);On(y,!1),H&&ys(H),!De&&(S=z&&z.onVnodeBeforeMount)&&Qt(S,me,C),On(y,!0);{_e.ce&&_e.ce._hasShadowRoot()&&_e.ce._injectChildStyle(be,y.parent?y.parent.type:void 0);const Ve=y.subTree=qi(y);V(null,Ve,O,Y,y,K,Q),C.el=Ve.el}if(ae&&ft(ae,K),!De&&(S=z&&z.onVnodeMounted)){const Ve=C;ft(()=>Qt(S,me,Ve),K)}(C.shapeFlag&256||me&&ol(me.vnode)&&me.vnode.shapeFlag&256)&&y.a&&ft(y.a,K),y.isMounted=!0,C=O=Y=null}};y.scope.on();const ne=y.effect=new Ga(le);y.scope.off();const W=y.update=ne.run.bind(ne),pe=y.job=ne.runIfDirty.bind(ne);pe.i=y,pe.id=y.uid,ne.scheduler=()=>Xs(pe),On(y,!0),W()},Me=(y,C,O)=>{C.component=y;const Y=y.vnode.props;y.vnode=C,y.next=null,_d(y,C.props,Y,O),Cd(y,C.children,O),an(),fr(y),rn()},we=(y,C,O,Y,K,Q,se,le,ne=!1)=>{const W=y&&y.children,pe=y?y.shapeFlag:0,S=C.children,{patchFlag:R,shapeFlag:z}=C;if(R>0){if(R&128){ue(W,S,O,Y,K,Q,se,le,ne);return}else if(R&256){at(W,S,O,Y,K,Q,se,le,ne);return}}z&8?(pe&16&&I(W,K,Q),S!==W&&f(O,S)):pe&16?z&16?ue(W,S,O,Y,K,Q,se,le,ne):I(W,K,Q,!0):(pe&8&&f(O,""),z&16&&T(S,O,Y,K,Q,se,le,ne))},at=(y,C,O,Y,K,Q,se,le,ne)=>{y=y||Kn,C=C||Kn;const W=y.length,pe=C.length,S=Math.min(W,pe);let R;for(R=0;R<S;R++){const z=C[R]=ne?mn(C[R]):Zt(C[R]);V(y[R],z,O,null,K,Q,se,le,ne)}W>pe?I(y,K,Q,!0,!1,S):T(C,O,Y,K,Q,se,le,ne,S)},ue=(y,C,O,Y,K,Q,se,le,ne)=>{let W=0;const pe=C.length;let S=y.length-1,R=pe-1;for(;W<=S&&W<=R;){const z=y[W],H=C[W]=ne?mn(C[W]):Zt(C[W]);if(Hn(z,H))V(z,H,O,null,K,Q,se,le,ne);else break;W++}for(;W<=S&&W<=R;){const z=y[S],H=C[R]=ne?mn(C[R]):Zt(C[R]);if(Hn(z,H))V(z,H,O,null,K,Q,se,le,ne);else break;S--,R--}if(W>S){if(W<=R){const z=R+1,H=z<pe?C[z].el:Y;for(;W<=R;)V(null,C[W]=ne?mn(C[W]):Zt(C[W]),O,H,K,Q,se,le,ne),W++}}else if(W>R)for(;W<=S;)te(y[W],K,Q,!0),W++;else{const z=W,H=W,ae=new Map;for(W=H;W<=R;W++){const ot=C[W]=ne?mn(C[W]):Zt(C[W]);ot.key!=null&&ae.set(ot.key,W)}let me,_e=0;const be=R-H+1;let De=!1,Ve=0;const Ye=new Array(be);for(W=0;W<be;W++)Ye[W]=0;for(W=z;W<=S;W++){const ot=y[W];if(_e>=be){te(ot,K,Q,!0);continue}let _t;if(ot.key!=null)_t=ae.get(ot.key);else for(me=H;me<=R;me++)if(Ye[me-H]===0&&Hn(ot,C[me])){_t=me;break}_t===void 0?te(ot,K,Q,!0):(Ye[_t-H]=W+1,_t>=Ve?Ve=_t:De=!0,V(ot,C[_t],O,null,K,Q,se,le,ne),_e++)}const wl=De?Pd(Ye):Kn;for(me=wl.length-1,W=be-1;W>=0;W--){const ot=H+W,_t=C[ot],Zn=C[ot+1],xl=ot+1<pe?Zn.el||Bl(Zn):Y;Ye[W]===0?V(null,_t,O,xl,K,Q,se,le,ne):De&&(me<0||W!==wl[me]?ye(_t,O,xl,2):me--)}}},ye=(y,C,O,Y,K=null)=>{const{el:Q,type:se,transition:le,children:ne,shapeFlag:W}=y;if(W&6){ye(y.component.subTree,C,O,Y);return}if(W&128){y.suspense.move(C,O,Y);return}if(W&64){se.move(y,C,O,Re);return}if(se===ie){l(Q,C,O);for(let S=0;S<ne.length;S++)ye(ne[S],C,O,Y);l(y.anchor,C,O);return}if(se===ws){$(y,C,O);return}if(Y!==2&&W&1&&le)if(Y===0)le.persisted&&!Q[kt]?l(Q,C,O):(le.beforeEnter(Q),l(Q,C,O),ft(()=>le.enter(Q),K));else{const{leave:S,delayLeave:R,afterLeave:z}=le,H=()=>{y.ctx.isUnmounted?s(Q):l(Q,C,O)},ae=()=>{const me=Q._isLeaving||!!Q[kt];Q._isLeaving&&Q[kt](!0),le.persisted&&!me?H():S(Q,()=>{H(),z&&z()})};R?R(Q,H,ae):ae()}else l(Q,C,O)},te=(y,C,O,Y=!1,K=!1)=>{const{type:Q,props:se,ref:le,children:ne,dynamicChildren:W,shapeFlag:pe,patchFlag:S,dirs:R,cacheIndex:z,memo:H}=y;if((S===-2||W&&W.hasOnce)&&(K=!1),le!=null&&(an(),Ol(le,null,O,y,!0),rn()),z!=null&&(!y.ctx||y.ctx===C)&&(C.renderCache[z]=void 0),pe&256&&C.ctx.deactivate(y))return;const ae=pe&1&&R,me=!ol(y);let _e;if(me&&(_e=se&&se.onVnodeBeforeUnmount)&&Qt(_e,C,y),pe&6)L(y.component,O,Y);else{if(pe&128){y.suspense.unmount(O,Y);return}ae&&In(y,null,C,"beforeUnmount"),pe&64?y.type.remove(y,C,O,Re,Y):W&&!W.hasOnce&&(Q!==ie||S>0&&S&64)?I(W,C,O,!1,!0):(Q===ie&&S&384||!K&&pe&16)&&I(ne,C,O),Y&&tt(y)}const be=H!=null&&z==null;(me&&(_e=se&&se.onVnodeUnmounted)||ae||be)&&ft(()=>{_e&&Qt(_e,C,y),ae&&In(y,null,C,"unmounted"),be&&(y.el=null)},O)},tt=y=>{const{type:C,el:O,anchor:Y,transition:K}=y,Q=C===ie;if(Q&&!K){Z(O,Y);return}if(C===ws){U(y),K&&!K.persisted&&K.afterLeave&&K.afterLeave();return}const se=Q?jl(y):y,le=()=>{Q?p(O)&&Z(O,Y):s(O),K&&!K.persisted&&K.afterLeave&&K.afterLeave()};if(se&&se.shapeFlag&1&&K&&!K.persisted){const{leave:ne,delayLeave:W}=K,pe=se.el,S=()=>ne(pe,le);W?W(pe,le,S):S()}else le()},Z=(y,C)=>{let O;for(;y!==C;)O=x(y),s(y),y=O;s(C)},L=(y,C,O)=>{const{bum:Y,scope:K,job:Q,subTree:se,um:le,m:ne,a:W}=y;Hi(ne),Hi(W),Y&&ys(Y),K.stop(),Q?(Q.flags|=8,te(se,y,C,O)):se&&(se.transition=y.vnode.transition,te(se,y,C,O)),le&&ft(le,C);const pe=()=>{y.isUnmounted=!0};pe.flags=16,ft(pe,C)},I=(y,C,O,Y=!1,K=!1,Q=0)=>{for(let se=Q;se<y.length;se++)te(y[se],C,O,Y,K)},de=y=>{if(y.shapeFlag&6)return de(y.component.subTree);if(y.shapeFlag&128)return y.suspense.next();const C=x(y.anchor||y.el),O=C&&C[vr];return O?x(O):C},ce=(y,C,O)=>{const Y=y&&C._vnode?void 0:y&&y.component?y.component.uid:Id();zc(()=>{y==null?C._vnode&&te(C._vnode,null,null,!0):V(C._vnode||null,y,C,null,null,null,O),C._vnode=y},Y)},Re={p:V,um:te,m:ye,r:tt,mt:Ce,mc:T,pc:we,pbc:B,n:de,o:e};return{render:ce,hydrate:void 0,createApp:dd(ce)}}function _o({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function On({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Td(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function ci(e,t,n=!1){const l=e.children,s=t.children;if(he(l)&&he(s))for(let o=0;o<l.length;o++){const a=l[o];let u=s[o];u.shapeFlag&1&&!u.dynamicChildren&&((u.patchFlag<=0||u.patchFlag===32)&&(u=s[o]=mn(s[o]),u.el=a.el),!n&&u.patchFlag!==-2&&ci(a,u)),u.type===no&&(u.patchFlag===-1&&(u=s[o]=mn(u)),u.el=a.el),u.type===ct&&!u.el&&(u.el=a.el)}}function Pd(e){const t=e.slice(),n=[0];let l,s,o,a,u;const d=e.length;for(l=0;l<d;l++){const m=e[l];if(m!==0){if(s=n[n.length-1],e[s]<m){t[l]=s,n.push(l);continue}for(o=0,a=n.length-1;o<a;)u=o+a>>1,e[n[u]]<m?o=u+1:a=u;m<e[n[o]]&&(o>0&&(t[l]=n[o-1]),n[o]=l)}}for(o=n.length,a=n[o-1];o-- >0;)n[o]=a,a=t[a];return n}function Br(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Br(t)}function Hi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Bl(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Bl(t.subTree);const n=e.suspense;return n&&n.activeBranch?Bl(n.activeBranch):null}const Fr=e=>e.__isSuspense,Ad=Symbol("_deferredEnter");function Ed(e,t){t&&t.pendingBranch?he(e)?t.effects.push(...e):t.effects.push(e):Lc(e)}const ie=Symbol.for("v-fgt"),no=Symbol.for("v-txt"),ct=Symbol.for("v-cmt"),ws=Symbol.for("v-stc"),bn=[];let Mt=null;function v(e=!1){bn.push(Mt=e?null:[])}function di(){bn.pop(),Mt=bn[bn.length-1]||null}let Hl=1;function zs(e,t=!1){Hl+=e,e<0&&Mt&&t&&(Mt.hasOnce=!0)}function Vr(e){return e.dynamicChildren=Hl>0?Mt||Kn:null,di(),Hl>0&&Mt&&Mt.push(e),e}function w(e,t,n,l,s,o){return Vr(c(e,t,n,l,s,o,!0))}function Le(e,t,n,l,s){return Vr(_(e,t,n,l,s,!0))}function ul(e){return e?e.__v_isVNode===!0:!1}function Hn(e,t){return e.type===t.type&&e.key===t.key}const qr=({key:e})=>e??null,xs=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Ke(e)||dt(e)||ke(e)?{i:mt,r:e,k:t,f:!!n}:e:null);function c(e,t=null,n=null,l=0,s=null,o=e===ie?0:1,a=!1,u=!1){const d={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&qr(t),ref:t&&xs(t),scopeId:hr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:l,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:mt};return u?(Rs(d,n),o&128&&e.normalize(d)):n&&(d.shapeFlag|=Ke(n)?8:16),Hl>0&&!a&&Mt&&(d.patchFlag>0||o&6)&&d.patchFlag!==32&&Mt.push(d),d}const _=$d;function $d(e,t=null,n=null,l=0,s=null,o=!1){if((!e||e===ld)&&(e=ct),ul(e)){const u=$n(e,t,!0);return n&&Rs(u,n),Hl>0&&!o&&Mt&&(u.shapeFlag&6?Mt[Mt.indexOf(e)]=u:Mt.push(u)),u.patchFlag=-2,u}if(qd(e)&&(e=e.__vccOpts),t){t=Ld(t);let{class:u,style:d}=t;u&&!Ke(u)&&(t.class=ve(u)),Oe(d)&&(ii(d)&&!he(d)&&(d=st({},d)),t.style=Ne(d))}const a=Ke(e)?1:Fr(e)?128:Zs(e)?64:Oe(e)?4:ke(e)?2:0;return c(e,t,n,l,s,a,o,!0)}function Ld(e){return e?ii(e)?st({},e):zr(e)?st({},e[Wr]||e):e:null}function $n(e,t,n=!1,l=!1){const{props:s,ref:o,patchFlag:a,children:u,transition:d}=e,m=t?Rd(s||{},t):s,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:m,key:m&&qr(m),ref:t&&t.ref?n&&o?he(o)?o.concat(xs(t)):[o,xs(t)]:xs(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:u,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ie?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:d,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&$n(e.ssContent),ssFallback:e.ssFallback&&$n(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return d&&l&&Gn(f,d.clone(f)),f}function ee(e=" ",t=0){return _(no,null,e,t)}function zd(e,t){const n=_(ws,null,e);return n.staticCount=t,n}function q(e="",t=!1){return t?(v(),Le(ct,null,e)):_(ct,null,e)}function Zt(e){return e==null||typeof e=="boolean"?_(ct):he(e)?_(ie,null,e.slice()):ul(e)?mn(e):_(no,null,String(e))}function mn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:$n(e)}function Rs(e,t){let n=0;const{shapeFlag:l}=e;if(t==null)t=null;else if(he(t))n=16;else if(typeof t=="object")if(l&65){const s=t.default;s&&(s._c&&(s._d=!1),Rs(e,s()),s._c&&(s._d=!0));return}else{n=32;const s=t._;!s&&!zr(t)?t._ctx=mt:s===3&&mt&&(mt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ke(t)){if(l&65){Rs(e,{default:t});return}t={default:t,_ctx:mt},n=32}else t=String(t),l&64?(n=16,t=[ee(t)]):n=8;e.children=t,e.shapeFlag|=n}function Rd(...e){const t={};for(let n=0;n<e.length;n++){const l=e[n];for(const s in l)if(s==="class")t.class!==l.class&&(t.class=ve([t.class,l.class]));else if(s==="style")t.style=Ne([t.style,l.style]);else if(Ks(s)){const o=t[s],a=l[s];a&&o!==a&&!(he(o)&&o.includes(a))?t[s]=o?[].concat(o,a):a:a==null&&o==null&&!Ws(s)&&(t[s]=a)}else s!==""&&(t[s]=l[s])}return t}function Qt(e,t,n,l=null){It(e,t,7,[n,l])}const Dd=Tr();let jr=0;function Id(){return jr}function Od(e,t,n){const l=e.type,s=(t?t.appContext:e.appContext)||Dd,o={uid:jr++,vnode:e,type:l,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ka(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Dr(l,s),emitsOptions:Pr(l,s),emit:null,emitted:null,propsDefaults:Be,inheritAttrs:l.inheritAttrs,ctx:Be,data:Be,props:Be,attrs:Be,slots:Be,refs:Be,setupState:Be,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=pd.bind(null,o),e.ce&&e.ce(o),o}let bt=null;const Ur=()=>bt||mt;let Ds,Kl;{const e=Qs(),t=(n,l)=>{let s;return(s=e[n])||(s=e[n]=[]),s.push(l),o=>{s.length>1?s.forEach(a=>a(o)):s[0](o)}};Ds=t("__VUE_INSTANCE_SETTERS__",n=>bt=n),Kl=t("__VUE_SSR_SETTERS__",n=>Wl=n)}const ls=e=>{const t=bt;return Ds(e),e.scope.on(),()=>{e.scope.off(),Ds(t)}},Ki=()=>{bt&&bt.scope.off(),Ds(null)};function Hr(e){return e.vnode.shapeFlag&4}let Wl=!1;function Nd(e,t=!1,n=!1){t&&Kl(t);const{props:l,children:s}=e.vnode,o=Hr(e);yd(e,l,o,t),kd(e,s,n||t);const a=o?Bd(e,t):void 0;return t&&Kl(!1),a}function Bd(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,sd);const{setup:l}=n;if(l){an();const s=e.setupContext=l.length>1?Vd(e):null,o=ls(e),a=ns(l,e,0,[e.props,s]),u=Na(a);if(rn(),o(),(u||e.sp)&&!ol(e)&&xr(e),u){if(a.then(Ki,Ki),t)return a.then(d=>{Kl(!0);try{Wi(e,d,t)}finally{Kl(!1)}}).catch(d=>{Ys(d,e,0,void 0,!0),e.ssrRender=(m,f)=>f("<!---->")});e.asyncDep=a}else Wi(e,a)}else Kr(e)}function Wi(e,t,n){ke(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Oe(t)&&(e.setupState=ur(t)),Kr(e)}function Kr(e,t,n){const l=e.type;e.render||(e.render=l.render||sn);{const s=ls(e);an();try{od(e)}finally{rn(),s()}}}const Wr=Symbol(),Fd={get(e,t){return ut(e,"get",""),t===Wr?e:e[t]}};function Vd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Fd),slots:e.slots,emit:e.emit,expose:t}}function lo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ur(xc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Nl)return Nl[n](e)},has(t,n){return n in t||n in Nl}})):e.proxy}function qd(e){return ke(e)&&"__vccOpts"in e}const j=(e,t)=>Tc(e,t,Wl);function jd(e,t,n){try{zs(-1);const l=arguments.length;return l===2?Oe(t)&&!he(t)?ul(t)?_(e,null,[t]):_(e,t):_(e,null,t):(l>3?n=Array.prototype.slice.call(arguments,2):l===3&&ul(n)&&(n=[n]),_(e,t,n))}finally{zs(1)}}const Ud="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ho;const Gi=typeof window<"u"&&window.trustedTypes;if(Gi)try{Ho=Gi.createPolicy("vue",{createHTML:e=>e})}catch{}const Gr=Ho?e=>Ho.createHTML(e):e=>e,Hd="http://www.w3.org/2000/svg",Kd="http://www.w3.org/1998/Math/MathML",fn=typeof document<"u"?document:null,Qi=fn&&fn.createElement("template"),Wd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,l)=>{const s=t==="svg"?fn.createElementNS(Hd,e):t==="mathml"?fn.createElementNS(Kd,e):n?fn.createElement(e,{is:n}):fn.createElement(e);return e==="select"&&l&&l.multiple!=null&&s.setAttribute("multiple",l.multiple),s},createText:e=>fn.createTextNode(e),createComment:e=>fn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>fn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,l,s,o){const a=n?n.previousSibling:t.lastChild;if(s&&(s===o||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),n),!(s===o||!(s=s.nextSibling)););else{Qi.innerHTML=Gr(l==="svg"?`<svg>${e}</svg>`:l==="mathml"?`<math>${e}</math>`:e);const u=Qi.content;if(l==="svg"||l==="mathml"){const d=u.firstChild;for(;d.firstChild;)u.appendChild(d.firstChild);u.removeChild(d)}t.insertBefore(u,n)}return[a?a.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Cn="transition",Sl="animation",Gl=Symbol("_vtc"),Qr={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Gd=st({},br,Qr),Qd=e=>(e.displayName="Transition",e.props=Gd,e),Jd=Qd((e,{slots:t})=>jd(Hc,Yd(e),t)),Nn=(e,t=[])=>{he(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ji=e=>e?he(e)?e.some(t=>t.length>1):e.length>1:!1;function Yd(e){const t={};for(const N in e)N in Qr||(t[N]=e[N]);if(e.css===!1)return t;const{name:n="v",type:l,duration:s,enterFromClass:o=`${n}-enter-from`,enterActiveClass:a=`${n}-enter-active`,enterToClass:u=`${n}-enter-to`,appearFromClass:d=o,appearActiveClass:m=a,appearToClass:f=u,leaveFromClass:p=`${n}-leave-from`,leaveActiveClass:x=`${n}-leave-active`,leaveToClass:P=`${n}-leave-to`}=e,E=Xd(s),V=E&&E[0],J=E&&E[1],{onBeforeEnter:F,onEnter:A,onEnterCancelled:$,onLeave:U,onLeaveCancelled:G,onBeforeAppear:b=F,onAppear:h=A,onAppearCancelled:T=$}=t,M=(N,re,Ce,et)=>{N._enterResolve=void 0,N._enterCancelled=et,Bn(N,re?f:u),Bn(N,re?m:a),Ce&&Ce()},B=(N,re)=>{N._leaveResolve=void 0,N._isLeaving=!1,Bn(N,p),Bn(N,P),Bn(N,x),re&&re()},X=N=>(re,Ce)=>{const et=N?h:A,Pe=()=>{re._enterResolve===Pe&&M(re,N,Ce)};re._enterResolve=Pe,Nn(et,[re,Pe]),Yi(()=>{Bn(re,N?d:o),re._enterResolve===Pe&&(dn(re,N?f:u),Ji(et)||Xi(re,l,V,Pe))})};return st(t,{onBeforeEnter(N){Nn(F,[N]),dn(N,o),dn(N,a)},onBeforeAppear(N){Nn(b,[N]),dn(N,d),dn(N,m)},onEnter:X(!1),onAppear:X(!0),onLeave(N,re){N._isLeaving=!0;const Ce=()=>{N._leaveResolve===Ce&&B(N,re)};N._leaveResolve=Ce,dn(N,p),N._enterCancelled?(dn(N,x),ta(N)):(ta(N),dn(N,x)),Yi(()=>{N._leaveResolve===Ce&&(Bn(N,p),dn(N,P),Ji(U)||Xi(N,l,J,Ce))}),Nn(U,[N,Ce])},onEnterCancelled(N){M(N,!1,void 0,!0),Nn($,[N])},onAppearCancelled(N){M(N,!0,void 0,!0),Nn(T,[N])},onLeaveCancelled(N){B(N),Nn(G,[N])}})}function Xd(e){if(e==null)return null;if(Oe(e))return[wo(e.enter),wo(e.leave)];{const t=wo(e);return[t,t]}}function wo(e){return Gu(e)}function dn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Gl]||(e[Gl]=new Set)).add(t)}function Bn(e,t){t.split(/\s+/).forEach(l=>l&&e.classList.remove(l));const n=e[Gl];n&&(n.delete(t),n.size||(e[Gl]=void 0))}function Yi(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Zd=0;function Xi(e,t,n,l){const s=e._endId=++Zd,o=()=>{s===e._endId&&l()};if(n!=null)return setTimeout(o,n);const{type:a,timeout:u,propCount:d}=ef(e,t);if(!a)return l();const m=a+"end";let f=0;const p=()=>{e.removeEventListener(m,x),o()},x=P=>{P.target===e&&++f>=d&&p()};setTimeout(()=>{f<d&&p()},u+1),e.addEventListener(m,x)}function ef(e,t){const n=window.getComputedStyle(e),l=E=>(n[E]||"").split(", "),s=l(`${Cn}Delay`),o=l(`${Cn}Duration`),a=Zi(s,o),u=l(`${Sl}Delay`),d=l(`${Sl}Duration`),m=Zi(u,d);let f=null,p=0,x=0;t===Cn?a>0&&(f=Cn,p=a,x=o.length):t===Sl?m>0&&(f=Sl,p=m,x=d.length):(p=Math.max(a,m),f=p>0?a>m?Cn:Sl:null,x=f?f===Cn?o.length:d.length:0);const P=f===Cn&&/\b(?:transform|all)(?:,|$)/.test(l(`${Cn}Property`).toString());return{type:f,timeout:p,propCount:x,hasTransform:P}}function Zi(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,l)=>ea(n)+ea(e[l])))}function ea(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function ta(e){return(e?e.ownerDocument:document).body.offsetHeight}function tf(e,t,n){const l=e[Gl];l&&(t=(t?[t,...l]:[...l]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Is=Symbol("_vod"),Jr=Symbol("_vsh"),so={name:"show",beforeMount(e,{value:t},{transition:n}){e[Is]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Ml(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:l}){!t!=!n&&(l?t?(l.beforeEnter(e),Ml(e,!0),l.enter(e)):l.leave(e,()=>{Ml(e,!1)}):Ml(e,t))},beforeUnmount(e,{value:t}){Ml(e,t)}};function Ml(e,t){e.style.display=t?e[Is]:"none",e[Jr]=!t}const nf=Symbol(""),lf=/(?:^|;)\s*display\s*:/;function sf(e,t,n){const l=e.style,s=Ke(n);let o=!1;if(n&&!s){if(t)if(Ke(t))for(const a of t.split(";")){const u=a.slice(0,a.indexOf(":")).trim();n[u]==null&&El(l,u,"")}else for(const a in t)n[a]==null&&El(l,a,"");for(const a in n){a==="display"&&(o=!0);const u=n[a];u!=null?af(e,a,!Ke(t)&&t?t[a]:void 0,u)||El(l,a,u):El(l,a,"")}}else if(s){if(t!==n){const a=l[nf];a&&(n+=";"+a),l.cssText=n,o=lf.test(n)}}else t&&e.removeAttribute("style");Is in e&&((!s||t!==n)&&(e[Is]=o?l.display:""),e[Jr]&&(l.display="none"))}const ps=/\s*!important$/;function El(e,t,n){if(he(n))n.forEach(l=>El(e,t,l));else if(n==null&&(n=""),t.startsWith("--"))ps.test(n)?e.setProperty(t,n.replace(ps,""),"important"):e.setProperty(t,n);else{const l=of(e,t);ps.test(n)?e.setProperty(Dn(l),n.replace(ps,""),"important"):e[l]=n}}const na=["Webkit","Moz","ms"],xo={};function of(e,t){const n=xo[t];if(n)return n;let l=qt(t);if(l!=="filter"&&l in e)return xo[t]=l;l=Va(l);for(let s=0;s<na.length;s++){const o=na[s]+l;if(o in e)return xo[t]=o}return t}function af(e,t,n,l){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ke(l)&&n===l}const la="http://www.w3.org/1999/xlink";function sa(e,t,n,l,s,o=ec(t)){l&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(la,t.slice(6,t.length)):e.setAttributeNS(la,t,n):n==null||o&&!ja(n)?e.removeAttribute(t):e.setAttribute(t,o?"":Ut(n)?String(n):n)}function oa(e,t,n,l,s){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Gr(n):n);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const u=o==="OPTION"?e.getAttribute("value")||"":e.value,d=n==null?e.type==="checkbox"?"on":"":String(n);(u!==d||!("_value"in e))&&(e.value=d),n==null&&e.removeAttribute(t),e._value=n;return}let a=!1;if(n===""||n==null){const u=typeof e[t];u==="boolean"?n=ja(n):n==null&&u==="string"?(n="",a=!0):u==="number"&&(n=0,a=!0)}try{e[t]=n}catch{}a&&e.removeAttribute(s||t)}function gn(e,t,n,l){e.addEventListener(t,n,l)}function rf(e,t,n,l){e.removeEventListener(t,n,l)}const ia=Symbol("_vei");function uf(e,t,n,l,s=null){const o=e[ia]||(e[ia]={}),a=o[t];if(l&&a)a.value=l;else{const[u,d]=ff(t);if(l){const m=o[t]=hf(l,s);gn(e,u,m,d)}else a&&(rf(e,u,a,d),o[t]=void 0)}}const cf=/(Once|Passive|Capture)$/,df=/^on:?(?:Once|Passive|Capture)$/;function ff(e){let t,n;for(;(n=e.match(cf))&&!df.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Dn(e.slice(2)),t]}let ko=0;const pf=Promise.resolve(),mf=()=>ko||(pf.then(()=>ko=0),ko=Date.now());function hf(e,t){const n=l=>{if(!l._vts)l._vts=Date.now();else if(l._vts<=n.attached)return;const s=n.value;if(he(s)){const o=l.stopImmediatePropagation;l.stopImmediatePropagation=()=>{o.call(l),l._stopped=!0};const a=s.slice(),u=[l];for(let d=0;d<a.length&&!l._stopped;d++){const m=a[d];m&&It(m,t,5,u)}}else It(s,t,5,[l])};return n.value=e,n.attached=mf(),n}const aa=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,gf=(e,t,n,l,s,o)=>{const a=s==="svg";t==="class"?tf(e,l,a):t==="style"?sf(e,n,l):Ks(t)?Ws(t)||uf(e,t,n,l,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):vf(e,t,l,a))?(oa(e,t,l),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&sa(e,t,l,a,o,t!=="value")):e._isVueCE&&(bf(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ke(l)))?oa(e,qt(t),l,o,t):(t==="true-value"?e._trueValue=l:t==="false-value"&&(e._falseValue=l),sa(e,t,l,a))};function vf(e,t,n,l){if(l)return!!(t==="innerHTML"||t==="textContent"||t in e&&aa(t)&&ke(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return aa(t)&&Ke(n)?!1:t in e}function bf(e,t){const n=e._def.props;if(!n)return!1;const l=qt(t);return Array.isArray(n)?n.some(s=>qt(s)===l):Object.keys(n).some(s=>qt(s)===l)}const Ln=e=>{const t=e.props["onUpdate:modelValue"]||!1;return he(t)?n=>ys(t,n):t};function yf(e){e.target.composing=!0}function ra(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Tt=Symbol("_assign"),ms=Symbol("_initialValue");function Co(e,t,n){return t&&(e=e.trim()),n&&(e=ts(e)),e}const Et={created(e,{modifiers:{lazy:t,trim:n,number:l}},s){e.parentNode&&(e.type==="text"?e[ms]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[ms]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Tt]=Ln(s);const o=l||s.props&&s.props.type==="number";gn(e,t?"change":"input",a=>{a.target.composing||e[Tt](Co(e.value,n,o))}),(n||o)&&gn(e,"change",()=>{e.value=Co(e.value,n,o)}),t||(gn(e,"compositionstart",yf),gn(e,"compositionend",ra),gn(e,"change",ra))},mounted(e,{value:t,modifiers:{trim:n,number:l}}){const s=t??"",o=e[ms];delete e[ms],o!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==o?e[Tt](Co(e.value,n,l)):e.value=s},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:l,trim:s,number:o}},a){if(e[Tt]=Ln(a),e.composing)return;const u=(o||e.type==="number")&&!/^0\d/.test(e.value)?ts(e.value):e.value,d=t??"";if(u===d)return;const m=e.getRootNode();(m instanceof Document||m instanceof ShadowRoot)&&m.activeElement===e&&e.type!=="range"&&(l&&t===n||s&&e.value.trim()===d)||(e.value=d)}},_f={deep:!0,created(e,t,n){e[Tt]=Ln(n),gn(e,"change",()=>{const l=e._modelValue,s=cl(e),o=e.checked,a=e[Tt];if(he(l)){const u=Zo(l,s),d=u!==-1;if(o&&!d)a(l.concat(s));else if(!o&&d){const m=[...l];m.splice(u,1),a(m)}}else if(xn(l)){const u=new Set(l);o?u.add(s):u.delete(s),a(u)}else a(Yr(e,o))})},mounted:ua,beforeUpdate(e,t,n){e[Tt]=Ln(n),ua(e,t,n)}};function ua(e,{value:t,oldValue:n},l){e._modelValue=t;let s;if(he(t))s=Zo(t,l.props.value)>-1;else if(xn(t))s=t.has(l.props.value);else{if(t===n)return;s=Ht(t,Yr(e,!0))}e.checked!==s&&(e.checked=s)}const $l={created(e,{value:t},n){e.checked=Ht(t,n.props.value),e[Tt]=Ln(n),gn(e,"change",()=>{e[Tt](cl(e))})},beforeUpdate(e,{value:t,oldValue:n},l){e[Tt]=Ln(l),t!==n&&(e.checked=Ht(t,l.props.value))}},nn={deep:!0,created(e,{value:t,modifiers:{number:n}},l){e._modelValue=t,gn(e,"change",()=>{const s=Array.prototype.filter.call(e.options,d=>d.selected).map(d=>n?ts(cl(d)):cl(d)),o=e.multiple,a=o?xn(e._modelValue)?new Set(s):s:s[0],u=e._pendingValue=[o,o?he(a)?s.slice():s:a];try{e[Tt](a)}finally{on(()=>{e._pendingValue===u&&(e._pendingValue=void 0)})}}),e[Tt]=Ln(l)},mounted(e,{value:t,modifiers:{number:n}}){ca(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Tt]=Ln(n)},updated(e,{value:t,modifiers:{number:n}}){const l=e._pendingValue;e._pendingValue=void 0,(!l||l[0]!==e.multiple||!wf(t,l[1],l[0]))&&ca(e,t,n)}};function wf(e,t,n){if(!n||he(e))return Ht(e,t);if(xn(e)){if(e.size!==t.length)return!1;for(const l of t)if(!e.has(l))return!1;return!0}return!1}function ca(e,t,n=!1){const l=e.multiple,s=he(t);if(!(l&&!s&&!xn(t))){for(let o=0,a=e.options.length;o<a;o++){const u=e.options[o],d=cl(u);if(l)if(s){const m=typeof d;m==="string"||m==="number"?u.selected=t.some(f=>String(f)===String(d)):u.selected=Zo(t,d)>-1}else u.selected=t.has(d)||n&&typeof d=="string"&&t.has(ts(d));else if(Ht(cl(u),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!l&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function cl(e){return"_value"in e?e._value:e.value}function Yr(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const xf=["ctrl","shift","alt","meta"],kf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>xf.some(n=>e[`${n}Key`]&&!t.includes(n))},wt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),l=t.join(".");return n[l]||(n[l]=((s,...o)=>{for(let a=0;a<t.length;a++){const u=kf[t[a]];if(u&&u(s,t))return}return e(s,...o)}))},Cf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Rt=(e,t)=>{const n=e._withKeys||(e._withKeys={}),l=t.join("."),s=n[l];if(s)return s;const o=t.some(a=>a==="left"||a==="right");return n[l]=(a=>{if(!("key"in a))return o?e(a):void 0;const u=Dn(a.key);if(t.some(d=>d===u||Cf[d]===u))return e(a)})},Sf=st({patchProp:gf},Wd);let da;function Mf(){return da||(da=Sd(Sf))}const Tf=((...e)=>{const t=Mf().createApp(...e),{mount:n}=t;return t.mount=l=>{const s=Af(l);if(!s)return;const o=t._component;!ke(o)&&!o.render&&!o.template&&(o.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const a=n(s,!1,Pf(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),a},t});function Pf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Af(e){return Ke(e)?document.querySelector(e):e}const Ef={"The template has unsaved changes. Close anyway?":"Le modèle a des modifications non enregistrées. Fermer quand même ?","Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.":"Champs inconnus dans ce modèle, imprimés vides : {list}. Remplacez-les par des champs de la palette.","Show properties":"Afficher les propriétés",Properties:"Propriétés","Sample record used for the preview":"Enregistrement d'exemple utilisé pour l'aperçu","Record from the selection used for the preview (the first 20)":"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)","Record from the database used for the preview (the first 10)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)",Close:"Fermer",Back:"Retour",Label:"Étiquette","Edit the label":"Édition de l'étiquette",Sheet:"Planche","Preview of the full sheet":"Aperçu de la planche complète","Filled preview":"Aperçu rempli","Show sample values":"Afficher les valeurs d'exemple",Fields:"Champs","Show field names":"Afficher les noms des champs","Template editor":"Éditeur de modèles",Editor:"Éditeur","Print labels from a selection":"Imprimer des étiquettes à partir d'une sélection","Print labels":"Imprimer des étiquettes","Previous record":"Enregistrement précédent","Next record":"Enregistrement suivant","Record {i}/{n} · {title}":"Fiche {i}/{n} · {title}","Sample {i}/{n} · {title}":"Exemple {i}/{n} · {title}","Undo (Ctrl Z)":"Annuler (Ctrl Z)","Redo (Shift Ctrl Z)":"Rétablir (Maj Ctrl Z)","Print a test sheet with the sample records (Ctrl P)":"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)","Test sheet":"Planche d'essai","Show / hide properties":"Afficher / masquer les propriétés","The current template has unsaved changes. Continue anyway?":"Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?","{name} (copy)":"{name} (copie)","Permanently delete the template “{name}”?":"Supprimer définitivement le modèle « {name} » ?","Template deleted from the library (it stays open, unsaved)":"Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)","Template “{name}” opened":"Modèle « {name} » ouvert","Template: open, save, rename…":"Modèle : ouvrir, enregistrer, renommer…","Unsaved changes":"Modifications non enregistrées",Save:"Enregistrer","Save as…":"Enregistrer sous…","Shift Ctrl S":"Maj Ctrl S","Rename…":"Renommer…","Duplicate into my templates…":"Dupliquer dans mes modèles…","Delete from the library":"Supprimer de la bibliothèque","Open a template…":"Ouvrir un modèle…","New template":"Nouveau modèle","Load a JSON file…":"Charger un fichier JSON…","Export as a JSON file":"Exporter en fichier JSON","Read-only shared template: “Save” will create a copy in your templates.":"Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.","Save template":"Enregistrer le modèle","Rename template":"Renommer le modèle","This shared template cannot be edited: the new name will apply to your copy when you save.":"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.",Cancel:"Annuler",Rename:"Renommer","Open a template":"Ouvrir un modèle",Open:"Ouvrir","My templates":"Mes modèles","Visible only to you":"Visible par vous seul·e","Shared · {scope}":"Partagé · {scope}","Template name":"Nom du modèle","Save to":"Enregistrer dans",Group:"Groupe","Shared templates ({names}) are managed by administrators.":"Les modèles partagés ({names}) sont gérés par les administratrices.",Choose:"Choisir","Shared templates":"Modèles partagés","Defined by administrators, for your group or for the whole institution":"Définis par les administratrices, pour votre groupe ou pour tout l'établissement","Your personal templates, which you can edit":"Vos modèles personnels, que vous pouvez modifier","Load a file":"Charger un fichier","A template you received or exported, in .json format":"Un modèle reçu ou exporté, au format .json","Group {code}":"Groupe {code}","Custom paper":"Papier perso.","{paper} landscape":"{paper} paysage","“{name}” added to My templates":"« {name} » ajouté à Mes modèles","Delete the template “{name}”? This cannot be undone.":"Supprimer le modèle « {name} » ? Cette action est définitive.","Template deleted":"Modèle supprimé","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","Filter templates by name":"Filtrer les modèles par nom","{size} · {paper} · {per} per sheet":"{size} · {paper} · {per} par planche","Duplicate into my templates to adapt it":"Dupliquer dans mes modèles pour l'adapter",Duplicate:"Dupliquer",Delete:"Supprimer","Create a template":"Créer un modèle","Opens the editor with a blank template":"Ouvre l'éditeur avec un modèle vierge","No template matches this filter.":"Aucun modèle ne correspond à ce filtre.","No template in this category yet.":"Aucun modèle dans cette catégorie pour le moment.","Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.":"Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter.","Administrator mode is on: you can rename or delete them.":"Mode administratrice actif : vous pouvez les renommer ou les supprimer.","Drop a template file here":"Déposez un fichier de modèle ici","or <u>choose a file</u> on your computer (.json)":"ou <u>choisissez un fichier</u> sur votre ordinateur (.json)",File:"Fichier","{size} · {paper} · {per} per sheet · {n} element":"{size} · {paper} · {per} par planche · {n} éléments","{size} · {paper} · {per} per sheet · {n} elements":"{size} · {paper} · {per} par planche · {n} éléments","{action} this template":"{action} ce modèle","Save to My templates":"Enregistrer dans Mes modèles","Choose another file":"Choisir un autre fichier","Horizontal or vertical line":"Trait horizontal ou vertical","Frame, coloured background":"Cadre, fond de couleur","“{name}”: only the JPEG format is accepted.":"« {name} » : seul le format JPEG est accepté.","“{name}” is {kb} KB: the maximum is 200 KB.":"« {name} » pèse {kb} Ko : 200 Ko maximum.","“{name}” is not a real JPEG file.":"« {name} » n'est pas un vrai fichier JPEG.","“{name}” cannot be read.":"« {name} » est illisible.","Collapse / expand all":"Tout replier / déplier","Search for a field or a value":"Rechercher un champ ou une valeur",Clear:"Effacer","Drag onto the label — double-click or Enter to add at the centre":"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre","Field already on the label":"Champ déjà présent","No field matches “{q}”.":"Aucun champ ne correspond à « {q} ».","Drop an image":"Déposer une image","JPEG only, 200 KB maximum":"JPEG uniquement, 200 Ko maximum","{name} — drag onto the label":"{name} — glisser sur l'étiquette","Remove the image (and its occurrences on the label)":"Retirer l'image (et ses occurrences sur l'étiquette)","Drag a field onto the label, or double-click to add it at the centre.":"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.","Units: millimetres":"Unités : millimètres","Drag a field from the list on the left to place it on the label":"Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette","Show the grid":"Afficher la grille","Snap to grid (hold Alt while moving to ignore it)":"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)","Grid step":"Pas de la grille","Alignment guides":"Repères d'alignement","{n} elements · {w} × {h} mm":"{n} éléments · {w} × {h} mm","Elements extending beyond the safety margin":"Éléments qui dépassent la marge de sécurité","{n} outside the margin":"{n} hors marge",Element:"Élément","Collapse the panel":"Replier le panneau","Close (Esc)":"Fermer (Échap)",None:"Aucune","No colour":"Aucune couleur",Contain:"Contenir","Whole image, proportions kept":"Image entière, proportions gardées",Fill:"Remplir","Fills the box, proportions kept (crops)":"Remplit la zone, proportions gardées (rogne)",Stretch:"Étirer","Fills the box by distorting the image":"Remplit la zone en déformant","In this template":"Dans ce modèle","e.g. “OA”, “Dep.”":"ex. « OA », « Dép. »","e.g. “INV-”":"ex. « INV- »","e.g. “https://…”":"ex. « https://… »","Text placed before the value":"Texte placé avant la valeur","Fixed text encoded before the value, in the barcode":"Texte figé codé avant la valeur, dans le code-barres","Fixed text encoded before the value, for example the start of a web address":"Texte figé codé avant la valeur, par exemple le début d'une adresse web",Text:"Texte",Barcode:"Code-barres",QR:"QR","Align left":"Aligner à gauche",Centre:"Centrer","Align right":"Aligner à droite",Justify:"Justifier","At the top":"En haut","In the middle":"Au milieu","At the bottom":"En bas","Wrap lines":"Retour à la ligne","One line, truncated":"Une ligne, tronquée","Shrink to fit (multi-line)":"Réduire pour tenir (multiligne)","One line, shrunk to fit":"Une ligne, réduite pour tenir",Solid:"Plein",Dashed:"Tirets",Dotted:"Points","Centre horizontally":"Centrer horizontalement","Align top":"Aligner en haut","Centre vertically":"Centrer verticalement","Align bottom":"Aligner en bas","Align left on the label":"Aligner à gauche sur l'étiquette","Centre horizontally on the label":"Centrer horizontalement sur l'étiquette","Align right on the label":"Aligner à droite sur l'étiquette","Align top on the label":"Aligner en haut sur l'étiquette","Centre vertically on the label":"Centrer verticalement sur l'étiquette","Align bottom on the label":"Aligner en bas sur l'étiquette","No element selected":"Aucun élément sélectionné","Click an element on the label, or draw a frame to select several.":"Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.","{key} selects everything.":"{key} sélectionne tout.","{n} elements":"{n} éléments","Multiple selection":"Sélection multiple","Duplicate (Ctrl D)":"Dupliquer (Ctrl D)","Delete (Del)":"Supprimer (Suppr)","Align and distribute":"Aligner et répartir","Distribute horizontally (3 elements or more)":"Répartir horizontalement (3 éléments ou plus)","Distribute vertically (3 elements or more)":"Répartir verticalement (3 éléments ou plus)","Aligned to the bounds of the selection":"Alignement sur l'emprise de la sélection",Position:"Position","Text box":"Zone de texte","QR code":"QR code",Line:"Ligne",Rectangle:"Rectangle",Image:"Image","Bring to front":"Premier plan","Send to back":"Arrière-plan",Content:"Contenu",Source:"Source","Enter the text":"Saisissez le texte",Prefix:"Préfixe",Rendering:"Rendu","Position and size":"Position et taille","Horizontal position":"Position horizontale","Vertical position":"Position verticale",W:"L",H:"H",Width:"Largeur",Height:"Hauteur",Lock:"Verrouiller",Hide:"Masquer","Text under the code":"Texte sous le code",Typography:"Typographie",Font:"Police",Size:"Corps","Size in points":"Taille en points",Weight:"Graisse","Lead.":"Interl.","Leading (multiple of the font size)":"Interlignage (multiple du corps)","Track.":"Appr.","Tracking (letter spacing)":"Approche (espacement des lettres)",Italic:"Italique",Uppercase:"Majuscules",Overflow:"Débordement",Code:"Code","Show the value under the code":"Afficher la valeur sous le code",Colour:"Couleur","Simulated rendering: stable pattern derived from the value, not readable by a scanner.":"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",Stroke:"Trait","Thick.":"Ép.","Stroke thickness":"Épaisseur du trait","Stroke style":"Style du trait",Background:"Fond",Corners:"Coins","The line follows the longer side of its box: horizontal if the box is wider than it is tall.":"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.","Image fit":"Ajustement",Box:"Zone",Padding:"Marge","Inner padding":"Marge intérieure","Corner radius":"Rayon des coins",Border:"Bord.","Border thickness":"Épaisseur de la bordure",Template:"Modèle",Name:"Nom","Label size":"Format de l'étiquette",Preset:"Prédéfini","{name} (rotated)":"{name} (pivoté)","Custom size":"Personnalisé","Swap width and height":"Permuter largeur et hauteur","From {min} to {max} mm (full A3 page).":"De {min} à {max} mm (pleine page A3).",Appearance:"Apparence","Rounded corners":"Coins arrondis","Show the cut border":"Afficher la bordure de coupe","Safety margin":"Marge de sécurité",Margin:"Marge","Show the margin (dotted line)":"Afficher la marge (pointillés)","{n} element extends beyond the safety margin; trimming may crop it.":"{n} élément dépasse la marge de sécurité ; le massicotage risque de le rogner.","{n} elements extend beyond the safety margin; trimming may crop them.":"{n} éléments dépassent la marge de sécurité ; le massicotage risque de les rogner.","Inner area where content is safe from cutting tolerances.":"Zone intérieure où le contenu est à l'abri des tolérances de découpe.","Layers ({n})":"Calques ({n})",Unlock:"Déverrouiller",Show:"Afficher","The label is empty.":"L'étiquette est vide.",Custom:"Perso.",Portrait:"Portrait",Landscape:"Paysage","In sequence":"À la suite","Records one after another, each repeated by the number of copies":"Enregistrements successifs, chacun répété selon le nombre de copies","One sheet per record":"Une planche par enreg.","Each record fills a whole sheet":"Chaque enregistrement remplit une planche entière","Some labels fall outside the paper (in red in the preview).":"Des étiquettes sortent du papier (en rouge dans l'aperçu).","The grid overflows the margins in width and in height.":"La grille déborde des marges en largeur et en hauteur.","The grid overflows the margins in width.":"La grille déborde des marges en largeur.","The grid overflows the margins in height.":"La grille déborde des marges en hauteur.","Reduce the grid, the margins or the spacing.":"Réduisez la grille, les marges ou l'espacement.","Footprint {w} × {h} mm of {aw} × {ah} mm usable":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles","Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles · calcul automatique","{labels} on {sheets}":"{labels} sur {sheets}","<strong>{n}</strong> label":"<strong>{n}</strong> étiquette","<strong>{n}</strong> labels":"<strong>{n}</strong> étiquettes","<strong>{n}</strong> sheet":"<strong>{n}</strong> planche","<strong>{n}</strong> sheets":"<strong>{n}</strong> planches",Paper:"Papier","Paper width":"Largeur du papier","Paper height":"Hauteur du papier","The “Print labels” screen will then offer A5, A4 or A3":"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3","Allow choosing the paper when printing":"Laisser choisir le papier à l'impression","Sheet margins":"Marges de la planche",Top:"Haut",Bottom:"Bas",Left:"Gauche",Right:"Droite","Even out the margins to centre the grid of labels":"Répartir les marges pour centrer la grille d'étiquettes","Centre the grid on the page":"Centrer la grille sur la page",Spacing:"Espacements","Horiz.":"Horiz.","Vert.":"Vert.","Space between columns":"Espace entre colonnes","Space between rows":"Espace entre lignes",Grid:"Grille","Force the number of columns and rows":"Forcer le nombre de colonnes et de lignes",Cols:"Col.",Rows:"Lignes","= {n} labels per sheet":"= {n} étiquettes par planche","No label fits in the usable area.":"Aucune étiquette ne tient dans la zone utile.","Fill order":"Remplissage",Copies:"Copies","Number of labels per record":"Nombre d'étiquettes par enregistrement","1st cell":"1re case","First free cell on a partly used sheet":"Première case libre sur une planche entamée","Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.":"Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges.","Records ({n}/{total})":"Enregistrements ({n}/{total})","Select all":"Tous","Select none":"Aucun","Print the sheet":"Imprimer la planche","In the print dialog: 100% scale, no margins or headers.":"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes."},$f={"{n} label":"{n} étiquette","{n} labels":"{n} étiquettes","{n} page":"{n} page","{n} pages":"{n} pages","{n} sheet":"{n} planche","{n} sheets":"{n} planches","{n} record":"{n} fiche","{n} records":"{n} fiches","{n} result":"{n} résultat","{n} results":"{n} résultats","Print labels":"Imprimer des étiquettes","Label editor":"Éditeur d'étiquettes","labelStudio configuration":"Configuration de labelStudio","labelStudio installation":"Installation de labelStudio",Labels:"Étiquettes","Plugin version older than the database: template editing disabled":"Version du plugin antérieure à la base : modification des modèles désactivée","Preparing the selection…":"Préparation de la sélection…","PDF ready: {labels}, {pages}":"PDF prêt : {labels}, {pages}","Printing failed":"L'impression a échoué","Preparing…":"Préparation…","Queued ({n})…":"En attente ({n})…","Queued…":"En attente…","Producing the PDF… {n}%":"Production du PDF… {n} %","{label} (simulation)":"{label} (simulation)","Create or edit label templates":"Créer ou modifier des modèles d'étiquettes","Template editor":"Éditeur de modèles","Choose a label template for the {n} record of the set.":"Choisissez un modèle d'étiquette pour les {n} fiche de l'ensemble.","Choose a label template for the {n} records of the set.":"Choisissez un modèle d'étiquette pour les {n} fiches de l'ensemble.","Choose a label template for the {n} result of the search.":"Choisissez un modèle d'étiquette pour les {n} résultat de la recherche.","Choose a label template for the {n} results of the search.":"Choisissez un modèle d'étiquette pour les {n} résultats de la recherche.","The preview shows the first record.":"L'aperçu montre la première fiche.","This template no longer exists. Choose another one.":"Ce modèle n'existe plus. Choisissez-en un autre.","No label template for records of type {types}.":"Aucun modèle d'étiquette pour les fiches de type {types}.","No label template for the records of this table.":"Aucun modèle d'étiquette pour les fiches de cette table.","Create a first template in the editor.":"Créez un premier modèle dans l'éditeur.","Ask a labelStudio administrator to create a template or to share one with you.":"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.","Create a template":"Créer un modèle",Use:"Utiliser","Change template":"Changer de modèle","Label {w} × {h} mm · {n} per {paper} sheet":"Étiquette {w} × {h} mm · {n} par planche {paper}","Copies per record":"Copies par fiche","Fewer copies":"Moins","More copies":"Plus",Paper:"Papier","My sheet is already partly used":"Ma planche est déjà entamée","Click the first free cell, here or on the preview.":"Cliquez sur la première case libre, ici ou sur l'aperçu.","Cell {n}":"Case {n}","Printing starts at cell {cell} ({n} cell left blank).":"Impression à partir de la case {cell} ({n} case laissée vierge).","Printing starts at cell {cell} ({n} cells left blank).":"Impression à partir de la case {cell} ({n} cases laissées vierges).","This template does not fit on this paper.":"Ce modèle ne tient pas sur ce papier.","Reading records… {done} / {total}":"Lecture des fiches… {done} / {total}","{n} record of another type will not be printed.":"{n} fiche d'un autre type ne sera pas imprimée.","{n} records of another type will not be printed.":"{n} fiches d'un autre type ne seront pas imprimées.","on {sheets} of {paper}":"sur {sheets} {paper}",Print:"Imprimer","Download the PDF":"Télécharger le PDF","When printing: 100% scale, no margins.":"À l'impression : échelle 100 %, sans marges.","The PDF opens in a new tab: print it at 100%, without fit-to-page.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.","Edit this template":"Modifier ce modèle",Shared:"Partagés","My templates":"Mes modèles",File:"Fichier","{w} × {h} mm · {n} per {paper} sheet":"{w} × {h} mm · {n} par planche {paper}","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","PDF generation failed":"La génération du PDF a échoué","Labels to generate":"Étiquettes à générer","No personal template on this tablet.":"Aucun modèle personnel sur cette tablette.","No template.":"Aucun modèle.","Choose a template file":"Choisir un fichier de modèle",".json file exported from the editor on a computer":"Fichier .json exporté depuis l'éditeur sur ordinateur","Save to My templates":"Enregistrer dans Mes modèles","Sheet already partly used":"Planche déjà entamée","First free cell":"Première case libre","Previous cell":"Case précédente","Next cell":"Case suivante","You can also tap the cell in the preview.":"Vous pouvez aussi toucher la case dans l'aperçu.","Choose a template.":"Choisissez un modèle.","Generating…":"Génération en cours…","Generate the PDF":"Générer le PDF",Record:"Fiche","New group":"Nouveau groupe","Configuration saved":"Configuration enregistrée","Demo: nothing is saved":"Démonstration : rien n'est enregistré",Configuration:"Configuration",Installation:"Installation",Close:"Fermer","Demo: simulated catalogue (the real catalogue is computed by the plugin).":"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).","Fields offered in the editor":"Champs proposés dans l'éditeur",Table:"Table",Type:"Type","All types":"Tous les types","Search for a field":"Rechercher un champ","{n} / {total} fields offered":"{n} / {total} champs proposés","The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.":"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.","The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.":"Les groupes sont ceux de la palette de l'éditeur. Pour ranger un champ, faites-le glisser par sa poignée, dans son groupe ou vers un autre ; au clavier, flèches haut et bas sur la poignée. Un groupe vide n'est pas enregistré.","Loading…":"Chargement…","Group name":"Nom du groupe","Check all":"Tout cocher","Uncheck all":"Tout décocher","Move group up":"Monter le groupe","Move group down":"Descendre le groupe","Remove this empty group":"Retirer ce groupe vide","Offered in the editor":"Proposé dans l'éditeur","Hidden in the editor":"Masqué dans l'éditeur",added:"ajouté","Drag to move (or up and down arrows)":"Glisser pour déplacer (ou flèches haut et bas)","Move the field":"Déplacer le champ","Empty group: drag fields here.":"Groupe vide : faites glisser des champs ici.","Add a group":"Ajouter un groupe",Settings:"Réglages","Every print job produces a PDF on the server (recommended)":"Toute impression produit un PDF sur le serveur (recommandé)","A single sheet is printed by the browser":"Une planche seule s'imprime par le navigateur","Open labelStudio on top of the CollectiveAccess page":"Ouvrir labelStudio par-dessus la page de CollectiveAccess","Open labelStudio in a new tab":"Ouvrir labelStudio dans un nouvel onglet",Save:"Enregistrer","Tables installed and up to date.":"Tables installées et à jour.","The PDF engine works.":"Le moteur PDF fonctionne.","in service":"en service","not found":"introuvable",misconfigured:"mal configuré","unsupported version":"version non prise en charge","failing its test run":"en échec à l'essai","wkhtmltopdfPath setting":"réglage wkhtmltopdfPath","Providence external_applications.conf":"external_applications.conf de Providence","server PATH":"PATH du serveur","Demo: simulated state, no action is sent to the server.":"Démonstration : état simulé, aucune action n'est envoyée au serveur.","labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.":"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.","Label printing is not available on this server. Contact the CollectiveAccess administrator.":"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.","labelStudio tables":"Tables de labelStudio","Update labelStudio":"Mettre à jour labelStudio","Install labelStudio":"Installer labelStudio","Migration {n} · {name}":"Migration {n} · {name}","Table to create: {name}":"Table à créer : {name}","Installing…":"Installation en cours…",Update:"Mettre à jour",Install:"Installer","Schema version:":"Version du schéma :","(newer than plugin {version}: template editing disabled)":"(plus récente que le plugin {version} : modification des modèles désactivée)","No.":"N°",Migration:"Migration","Applied on":"Appliquée le",By:"Par","PDF engine":"Moteur PDF",State:"État",Program:"Programme",Version:"Version",Reason:"Raison","with patched Qt":"avec Qt patché","without patched Qt":"sans Qt patché","labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.":"labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple {command}), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.","Path to wkhtmltopdf (wkhtmltopdfPath)":"Chemin de wkhtmltopdf (wkhtmltopdfPath)","Checking…":"Vérification…","Check again":"Vérifier de nouveau","Sheet {i} of {total} · {n} label":"Planche {i} sur {total} · {n} étiquette","Sheet {i} of {total} · {n} labels":"Planche {i} sur {total} · {n} étiquettes","Start printing at this cell":"Commencer l'impression à cette case","+ {n} sheet not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","+ {n} sheets not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","No label fits on the sheet.":"Aucune étiquette ne tient sur la planche.","Reduce the margins or the spacing, choose a larger paper, or force the grid.":"Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille.","Sheet {n}":"Planche {n}","Cell already used — click to start here":"Case déjà utilisée — cliquer pour commencer ici","Click to start printing at this cell":"Cliquer pour commencer l'impression à cette case",used:"utilisée","+ {n} sheet not shown — it will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","+ {n} sheets not shown — they will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","per sheet":"par planche","Paper {w} × {h} mm":"Papier {w} × {h} mm",Overflow:"Débordement",Set:"Ensemble",Search:"Recherche","Demo settings":"Réglages de démonstration",Demo:"Démo",admin:"admin","Simulation (demo)":"Simulation (démonstration)","Coming from":"Arrivée depuis","I am an administrator":"Je suis administratrice","The administrator can save, rename or delete shared templates (region, national).":"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).","{n}%":"{n} %","Zoom out (Ctrl −)":"Zoom arrière (Ctrl −)","Zoom (Ctrl + wheel)":"Zoom (Ctrl + molette)","Zoom in (Ctrl +)":"Zoom avant (Ctrl +)","Fit to screen (Ctrl 0)":"Ajuster à l'écran (Ctrl 0)",Fit:"Ajuster","100% = actual size (Ctrl 1)":"100 % = taille réelle (Ctrl 1)","Actual size":"Taille réelle"},Lf={Number:"Numéro",Record:"Fiche","label-{slug}.json":"etiquette-{slug}.json","label-template.json":"etiquette-modele.json","Template exported":"Modèle exporté","Template “{name}” loaded from the file":"Modèle « {name} » chargé depuis le fichier","Test sheet ready: {labels} label(s), {pages} page(s)":"Planche d'essai prête : {labels} étiquette(s), {pages} page(s)","Printing the test sheet failed":"L'impression de la planche d'essai a échoué","Template “{name}” saved":"Modèle « {name} » enregistré","Configuration is reserved for labelStudio administrators":"La configuration est réservée aux administrateurs de labelStudio","Templates can only be edited on a computer":"La modification des modèles se fait sur ordinateur","You are not allowed to edit templates":"Vous n'avez pas le droit de modifier les modèles","Your CollectiveAccess session has expired: please log in again.":"Votre session CollectiveAccess a expiré : reconnectez-vous.","Plugin API unavailable (demo).":"API du plugin indisponible (démonstration).","The server is not responding.":"Le serveur ne répond pas.","Server error.":"Erreur du serveur.","My group":"Mon groupe",Group:"Groupe","all members of the group":"tous les membres du groupe","Whole database":"Toute la base","All users":"Tous les utilisateurs","My templates":"Mes modèles",Personal:"Personnel",File:"Fichier","Saving is not allowed in this space":"Enregistrement non autorisé dans cet espace","{name} (copy)":"{name} (copie)","No file.":"Aucun fichier.","“{file}” is not a JSON file. Choose a template exported from the editor (.json).":"« {file} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).","File too large (5 MB maximum).":"Fichier trop volumineux (5 Mo au maximum).","“{file}” cannot be read: its content is not valid JSON.":"« {file} » est illisible : le contenu n'est pas du JSON valide.","“{file}” is not a label template: label format or list of elements missing.":"« {file} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.","Printing cancelled.":"Impression annulée.","The PDF could not be produced.":"La production du PDF a échoué.","labels.pdf":"etiquettes.pdf",Labels:"Étiquettes","The labels could not be rendered.":"Le rendu des étiquettes a échoué.","Back to the record":"Retour à la fiche",Selection:"Sélection","Back to the results":"Retour aux résultats",Set:"Ensemble","Back to the set":"Retour à l'ensemble",Search:"Recherche",Close:"Fermer","Free text":"Texte libre",Line:"Ligne","Image · {name}":"Image · {name}","Image · untitled":"Image · sans nom",Rectangle:"Rectangle","Barcode · {source}":"Code-barres · {source}","QR · {source}":"QR · {source}","Invalid template":"Modèle invalide","Untitled template":"Modèle sans nom",Background:"Fond","Label 70 x 37":"Etiquette 70 x 37",Other:"Autres","Today’s date":"Date du jour",Barcode:"Code-barres","QR code":"QR code","no. {id}":"n° {id}","no record":"aucune fiche","Entered text":"Texte saisi","300 · Light":"300 · Léger","400 · Regular":"400 · Normal","500 · Medium":"500 · Moyen","600 · Semi-bold":"600 · Demi-gras","700 · Bold":"700 · Gras","800 · Extra-bold":"800 · Extra-gras","38 × 99.1 mm":"38 × 99,1 mm","63.5 × 38.1 mm":"63,5 × 38,1 mm","99.1 × 38.1 mm":"99,1 × 38,1 mm"},zf={...Lf,...$f,...Ef},Xr={fr:zf};function fa(){const e=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,n=(typeof location<"u"?new URLSearchParams(location.search).get("lang"):null)||e&&e.locale||typeof navigator<"u"&&navigator.language||"en";return String(n).slice(0,2).toLowerCase()}const ss=Xr[fa()]?fa():"en",Zr={fr:"fr-FR",en:"en-GB"}[ss]||"en-GB",pa=Xr[ss]||{};function i(e,t=null){let n=Object.prototype.hasOwnProperty.call(pa,e)?pa[e]:e;return t&&(n=n.replace(/\{(\w+)\}/g,(l,s)=>s in t?String(t[s]):l)),n}function Ue(e,t,n,l=null){return i(n===1||n===0&&ss==="fr"?e:t,{n,...l||{}})}typeof document<"u"&&(document.documentElement.lang=ss);const oo=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:i("Other"),icon:"shapes",fields:[{key:"today",label:i("Today’s date"),kind:"date"},{key:"free",label:i("Free text"),kind:"free"},{key:"barcode",label:i("Barcode"),kind:"barcode"},{key:"qr",label:i("QR code"),kind:"qr"},{key:"line",label:i("Line"),kind:"line"},{key:"rect",label:i("Rectangle"),kind:"rect"}]}],eu=oo.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),fi=Object.fromEntries(eu.map(e=>[e.key,e]));eu.filter(e=>e.kind==="text");function Fn(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}Fn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),Fn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),Fn({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),Fn({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),Fn({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),Fn({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),Fn({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Os=e=>e&&(e._title||e._id!=null)?e._title||i("no. {id}",{id:e._id}):e&&e.ct_id?`${e.ct_id} — ${e.mo_categorie}`:i("no record");function pi(){return new Date().toLocaleDateString(Zr)}function mi(e){return fi[e]?.label||e}function Rf(e,t){return e==="today"?pi():e==="free"?i("Entered text"):t?.[e]??""}const yt=3.7795,zn=(e,t,n)=>Math.min(n,Math.max(t,e)),Fe=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Xe=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Fe(e,t)).replace(".",",");let Df=0;const dl=()=>"e"+Date.now().toString(36)+(Df++).toString(36),tu={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},nu={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},_l={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},ll={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Ft(e){return{id:dl(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...tu},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...nu}}}function Qn(e){const n=fi[e]?.kind||"text";let l;switch(n){case"barcode":l=Ft("barcode"),Object.assign(l,{source:"ct_id",w:44,h:11}),l.style.size=5.5,l.style.font="plex-mono",l.style.align="center",l.style.padding=0;break;case"qr":l=Ft("qr"),Object.assign(l,{source:"ct_id",w:14,h:14}),l.style.padding=0;break;case"line":l=Ft("line"),Object.assign(l,{w:30,h:1});break;case"rect":l=Ft("rect"),Object.assign(l,{w:24,h:12});break;case"free":l=Ft("text"),Object.assign(l,{source:"free",text:i("Free text"),w:26,h:5});break;default:l=Ft("text"),Object.assign(l,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return l}function Ns(e,t=null){if(e.name)return e.name;if(e.type==="line")return i("Line");if(e.type==="image")return e.fileName?i("Image · {name}",{name:e.fileName}):i("Image · untitled");if(e.type==="rect")return i("Rectangle");const n=e.source==="free"?(e.text||i("Free text")).slice(0,24):t&&t[e.source]&&t[e.source].label||mi(e.source);return e.type==="barcode"?i("Barcode · {source}",{source:n}):e.type==="qr"?i("QR · {source}",{source:n}):n}function If(e){const t=Ft(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...tu,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...nu,...e.shape||{}}}}const Of={global:"national",group:"region",user:"personal"},Nf={national:"global",region:"group",personal:"user",file:"user"},hi=e=>Nf[e]||"user",lu=e=>Of[e]||"personal",Bf=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,gi=["free","today","input"],fl=e=>typeof e=="string"&&Bf.test(e),su=e=>typeof e=="string"&&!!fi[e]&&!gi.includes(e)&&!fl(e);function Wt(e){if(!e||typeof e!="object"||!e.label)throw new Error(i("Invalid template"));const t=e.schemaVersion===2,n=e.sheet||{},l=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},s=(e.elements||[]).map(If);for(const o of s)typeof o.source=="string"&&o.source.startsWith("t_")&&su(o.source.slice(2))&&l[o.source]?.demo!==!1&&(!l[o.source]||l[o.source].template==="demo:"+o.source.slice(2))&&(delete l[o.source],o.source=o.source.slice(2)),[0,90,180,270].includes(o.rotation)||(o.rotation=0);return{schemaVersion:2,id:t?null:e.id||null,scope:t?e.scope?lu(e.scope):null:e.scope||null,group:e.group||null,name:e.name||i("Untitled template"),description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(o=>typeof o=="string"):[],fields:l,label:{..._l,...e.label},elements:s,images:Array.isArray(e.images)?e.images.filter(o=>o&&o.id&&o.src):[],sheet:{...ll,...n,custom:{...ll.custom,...n.custom||{}},margins:{...ll.margins,...n.margins||{}},gap:{...ll.gap,...n.gap||{}}},origin:e.origin||null}}function Ff(e){const t=new Set;for(const n of e.elements||[])!n.source||gi.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function vi(e){const t={},n=(e.elements||[]).map(l=>{const s=JSON.parse(JSON.stringify(l));for(const o of Object.keys(s))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(o)||delete s[o];if((s.type==="line"||s.type==="rect"||s.type==="image")&&(s.source=null),su(s.source)){const o="t_"+s.source;t[o]={label:mi(s.source),group:"Démonstration",kind:"template",template:"demo:"+s.source},s.source=o}else s.source&&!gi.includes(s.source)&&e.fields?.[s.source]&&(t[s.source]=e.fields[s.source]);return s});return{schemaVersion:2,name:e.name||i("Untitled template"),description:e.description||"",table:e.table||"",types:e.types||[],scope:hi(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(l=>({...l})),origin:e.origin||null}}function Te(e,t,n,l,s,o={},a={}){const u=Ft("text");return{...u,source:e,x:t,y:n,w:l,h:s,style:{...u.style,...o},...a}}const Vf={idno:"ct_id",label:"op_nom",people:"op_responsable",place:"lo_emplacement"};function Bs({table:e="ca_objects",keys:t=Vf,fields:n={}}={}){const l=[];t.idno&&l.push(Te(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&l.push(Te(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&l.push(Te(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const s=Ft("rect");return Object.assign(s,{name:i("Background"),x:2,y:27.5,w:66,h:7.5}),Object.assign(s.shape,{fill:"#1b1f24",strokeWidth:0}),l.push(s),t.place&&l.push(Te(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Wt({table:e,name:i("Label 70 x 37"),label:{..._l},fields:n,elements:l,sheet:JSON.parse(JSON.stringify(ll))})}const Ql={set:{kind:"set",kindLabel:i("Set"),title:"",back:i("Back to the set"),records:[]},search:{kind:"search",kindLabel:i("Search"),title:"",back:i("Back to the results"),records:[]}},ou="labelstudio",iu=1,io=typeof window<"u"&&window.parent!==window;function Jl(e,t={}){if(io)try{window.parent.postMessage({ns:ou,v:iu,type:e,...t},location.origin)}catch{}}let Ko=null;function ma(e){Ko=e}async function os({refresh:e=!1,force:t=!1}={}){if(!t&&Ko&&await Ko()===!1)return!1;if(io)return Jl("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let l=!1;try{l=!!window.opener&&window.opener.location.origin===location.origin}catch{l=!1}if(l)return window.close(),!0;const s=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=s,!0}function qf(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(io?Jl("navigate",{url:e}):location.href=e)}io&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==ou||t.v!==iu||t.type==="close-request"&&os()});const Ze=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,fe=!!(Ze&&Ze.apiBase);class ks extends Error{constructor(t,n,l=0,s=null){super(n),this.code=t,this.status=l,this.details=s}}let ha=!1;function So(){return ha||(ha=!0,Jl("session-expired")),new ks("SESSION_EXPIRED",i("Your CollectiveAccess session has expired: please log in again."),401)}async function ga(e,t,{query:n=null,body:l=null}={}){if(!fe)throw new ks("NOT_AVAILABLE",i("Plugin API unavailable (demo)."));let s=Ze.apiBase.replace(/\/$/,"")+"/"+t;if(n){const m=new URLSearchParams;for(const[p,x]of Object.entries(n))x!=null&&m.append(p,String(x));const f=m.toString();f&&(s+="?"+f)}const o={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(o["Content-Type"]="application/json",o["X-CSRF-Token"]=Ze.csrfToken||"");let a;try{a=await fetch(s,{method:e,headers:o,credentials:"same-origin",body:l===null?void 0:JSON.stringify(l)})}catch{throw new ks("NETWORK",i("The server is not responding."),0)}if(!(a.headers.get("Content-Type")||"").includes("application/json"))throw So();let d;try{d=await a.json()}catch{throw So()}if(!d||d.ok!==!0){const m=d&&d.error||{};throw m.code==="SESSION_EXPIRED"?So():new ks(m.code||"INTERNAL",m.message||i("Server error."),a.status,m.details||null)}return{data:d.data,meta:d.meta||null,status:a.status}}const Ge={get:(e,t)=>ga("GET",e,{query:t}),post:(e,t)=>ga("POST",e,{body:t||{}})},au=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,ru=`/*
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
`;function va(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||va(au,"ls-qrcode"),va(ru,"ls-render"));const ln=window.LabelStudioPrint,jf=oe(!1),uu=oe(0);let ba=null;function cu(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function Uf(e=cu()){if(ba===e)return;ba=e,ln.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(ln.fontFaces))for(const l of Object.keys(ln.fontFaces[n].files))t.push({family:n,weight:parseInt(l,10),style:l.endsWith("i")?"italic":"normal"});ln.whenFontsReady(t,n=>{n&&console.warn("labelstudio: fonts",n.code,n.message),ln.clearCache(),jf.value=!0,uu.value++},8e3)}function du(e,t){const n=t.map((l,s)=>s);return Array.isArray(e.records)?e.records.filter(l=>l>=0&&l<t.length):n}function yn(e,t){return{...ln.layout({label:t},e),label:t}}function is(e,t,n,l=200){const s=du(t,n),o=ln.paginate({template:{label:e.label},sheet:t,records:s},{maxPages:l});for(const a of o)for(const u of a.cells)u.rec!==null&&(u.rec=s[u.rec]);return o}const Hf=`/*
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
`,Kf=e=>new Promise(t=>setTimeout(t,e));function Wf(){return Ze&&Ze.settings&&Ze.settings.singlePageEngine||"server"}function fu(e){return fe?e<=1&&Wf()==="browser"?"browser":"server":"browser"}async function Gf(e,t=()=>{},n=null){let{data:l}=await Ge.post("Jobs",e);for(t(l);l.status==="queued"||l.status==="running";){if(n&&n.aborted)throw await Ge.post("JobCancel",{id:l.id}).catch(()=>{}),Object.assign(new Error(i("Printing cancelled.")),{code:"CANCELLED"});await Kf(1e3),l=(await Ge.get("Job",{id:l.id})).data,t(l)}if(l.status!=="done"){const s=l.error||{};throw Object.assign(new Error(s.message||i("The PDF could not be produced.")),{code:s.code||"ENGINE_FAILED",job:l})}return l}function Qf(e,t){const n=e.downloadUrl||Ze.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Jf(e,t){const n=Qf(e,t?"attachment":"inline");if(t){const l=document.createElement("a");l.href=n,l.download=e.fileName||i("labels.pdf"),document.body.appendChild(l),l.click(),l.remove()}else window.open(n,"_blank","noopener")}function Yf(e){return new Promise((t,n)=>{const l=document.createElement("iframe");l.setAttribute("aria-hidden","true"),l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(l);const s=l.contentWindow,o=l.contentDocument,a=new URL(cu(),location.href).href,u={v:1,inputs:{},today:pi(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:a},d=ln.paperSize(u.sheet);o.open(),o.write(`<!DOCTYPE html><html lang="${ss}"><head><meta charset="utf-8"><title></title></head><body></body></html>`),o.title=i("Labels"),o.close();const m=o.createElement("style");m.textContent=Hf+`
@page { size: ${d.w}mm ${d.h}mm; margin: 0; }`,o.head.appendChild(m);for(const P of[au,ru]){const E=o.createElement("script");E.textContent=P,o.head.appendChild(E)}const f=Date.now(),p=()=>{setTimeout(()=>l.remove(),1e3)},x=()=>{const P=s.LS_RESULT;if(!P&&Date.now()-f<3e4){setTimeout(x,50);return}if(!P||!P.ok){p(),n(Object.assign(new Error(P&&P.message||i("The labels could not be rendered.")),{code:P&&P.code||"RENDER"}));return}s.addEventListener("afterprint",p),s.focus(),s.print(),t({pages:P.pages,labels:P.labels})};s.LabelStudioPrint.run(u),x()})}async function bi(e){const t=ln.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?fe?"server":"browser":fu(t);if(n==="browser"){const o=Date.now(),a=await Yf({template:e.template,sheet:e.sheet,records:e.records.map(Xf),inputs:e.inputs||{}});return fe&&Ge.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:a.labels,pages:a.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-o,device:e.device||"desktop"}}).catch(()=>{}),{...a,engine:n}}const l={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(o=>o._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?l.template=e.template:e.revision!=null&&(l.revision=e.revision);const s=await Gf(l,e.onProgress);return e.purpose!=="preview"&&Jf(s,e.download),{pages:s.pages,labels:s.labelsTotal,engine:n,job:s}}function Xf(e){const t={};for(const[n,l]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=l);return{id:e?._id??null,type:e?._type??null,values:t}}const ao=e=>({...JSON.parse(JSON.stringify(ll)),...e});function Yl(e,t,n,l,s,o,a={}){const u=Qn(e);return Object.assign(u,{source:t,x:n,y:l,w:s,h:o},a)}function pu(e,t,n,l,s,o={}){return Te("free",t,n,l,s,o,{text:e})}function Zf(){const e=Qn("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=Qn("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=Qn("line");return Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25,Wt({table:"ca_objects",name:"Contenant 70 × 37",label:{..._l},elements:[Te("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),Te("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),Te("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),Te("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),Te("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,Te("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),Te("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,Te("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})],sheet:ao({})})}function ep(){return Wt({name:"Sachet 21 × 38",label:{..._l,width:21,height:38,safety:1},elements:[Te("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),Te("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),Yl("qr","mo_inventaire",2.5,7.8,16,16),Te("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),Te("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),Te("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:ao({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function mu(){return Wt({name:"MED · Emplacement de palette 99,1 × 38,1",label:{..._l,width:99.1,height:38.1,safety:2},elements:[Te("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),Te("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),Yl("barcode","lo_emplacement",3,25.5,62,10),Yl("qr","lo_emplacement",70,3,26,26),pu("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:ao({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function tp(){const e=Ft("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=Qn("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Wt({name:"MED · Palette A6 105 × 148",label:{..._l,width:105,height:148,safety:4},elements:[e,pu("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),Te("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),Te("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),Te("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),Te("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),Te("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,Te("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),Te("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),Te("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),Te("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),Te("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),Te("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),Yl("qr","ct_id",6,83,38,38),Te("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),Te("lo_emplacement",48,92,51,6,{size:10}),Te("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),Yl("barcode","ct_id",6,126,93,17,{style:{...Qn("barcode").style,size:8}})],sheet:ao({allowPaperChange:!0})})}function np(){return[Zf(),ep(),mu(),tp()]}const ya="labelstudio.library.v1",hu="labelstudio.admin.v1",An=fe?(Ze.user&&Ze.user.groups||[]).filter(e=>e.member!==!1):[],pl=An.length===1?An[0]:null,as=!fe||An.length>0,lp=fe?pl?pl.name:i("My group"):"Méditerranée",ml=fe?pl?pl.code:"":"MED",gu={group:i("My group"),groupBadge:i("Group"),groupHint:i("all members of the group"),all:i("Whole database"),allBadge:i("Whole database"),allHint:i("All users")},sp={group:"Ma région",groupBadge:"Région",groupHint:"tous les agents de la région",all:"National",allBadge:"National",allHint:"Toutes les régions"};function op(){const e={},t=Ze&&Ze.scopeLabels||{};for(const n of Object.keys(gu))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const it=fe?{...gu,...op()}:sp,Fs=fe?pl?pl.name:"":lp,vu=Fs?`${it.group} · ${Fs}`:it.group,ip=Fs?`${Fs}${ml?` (${ml})`:""} — ${it.groupHint}`:it.groupHint.charAt(0).toUpperCase()+it.groupHint.slice(1),ap=as?`${it.groupBadge.toLowerCase()}, ${it.allBadge.toLowerCase()}`:it.allBadge.toLowerCase(),Jn={national:{label:it.all,badge:it.allBadge,icon:"globe",shared:!0},region:{label:it.group,badge:it.groupBadge,icon:"pin",shared:!0},personal:{label:i("My templates"),badge:i("Personal"),icon:"user",shared:!1},file:{label:i("File"),badge:i("File"),icon:"file",shared:!1}},rp={async list(){try{const e=localStorage.getItem(ya);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(ya,JSON.stringify(e))}},Cs=rp,He=ht({ready:!1,items:[]}),sl=ht({admin:localStorage.getItem(hu)==="1"});Je(()=>sl.admin,e=>localStorage.setItem(hu,e?"1":"0"));const Mo=()=>fe?Ze.rights||{}:{editTemplates:!0,manageShared:sl.admin},un=e=>e==="personal"?!!Mo().editTemplates:e==="region"?!!Mo().manageShared&&as:e==="national"?!!Mo().manageShared:!1;function ro(e){const t="s"+e.id,n=lu(e.scope),l=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},s=Wt({...l,scope:e.scope});return Object.assign(s,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:s}}function yi(e,t=e.id){const n=He.items.findIndex(l=>l.id===t);n>=0?He.items.splice(n,1,e):He.items.push(e)}async function up(e){const t=[];let n=0;for(;;){const{data:l,meta:s}=await Ge.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const o of l)try{t.push(ro(o))}catch{}if(n+=l.length,!l.length||!s||s.total==null||n>=s.total)break}return He.items=t,He.ready=!0,t}function Ss(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const cp=["national","national","region","region"];async function dp(e=null){if(fe)return up(e);let t=await Cs.list();if(t===null){const l=np();t=l.map((a,u)=>(a.id="m"+dl(),Ss(a,cp[u]||"national")));const s=JSON.parse(JSON.stringify(l[0]));s.id="m"+dl(),s.name="Contenant 70 × 37 — sans QR code",s.elements=s.elements.filter(a=>a.type!=="qr");const o=s.elements.find(a=>a.source==="op_nom");o&&(o.w=66),t.push(Ss(s,"personal")),await Cs.writeAll(t)}let n=!1;return t=t.map(l=>{if(!String(l.name||"").startsWith("MED · Emplacement de tablette"))return l;n=!0;const s=mu();return s.id=l.id,{...Ss(s,l.scope),updatedAt:Date.now()}}),n&&await Cs.writeAll(t),He.items=t.map(l=>{try{const s=l.scope||"personal";return{...l,scope:s,template:Wt({...l.template,id:l.id,name:l.name,scope:s})}}catch{return null}}).filter(Boolean),He.ready=!0,He.items}const _i=()=>Cs.writeAll(He.items),pt=e=>He.items.find(t=>t.id===e)||null,Ct=e=>He.items.filter(t=>t.scope===e);async function rs(e,t,n=null){if(!un(t))throw new Error(i("Saving is not allowed in this space"));if(fe){const o=e.id?pt(e.id):null,a=o&&o.scope===t,u={id:a?o.serverId:null,scope:hi(t),template:vi({...e,scope:t})};a&&(u.revision=o.revision),t==="region"&&(u.groupId=n??(a?o.group?.id:null)??An[0]?.id??null);const{data:d}=await Ge.post("TemplateSave",u),m=ro(d);return yi(m,a?o.id:m.id),e.id=m.id,e.scope=t,m}(!e.id||e.scope!==t||!pt(e.id))&&(e.id="m"+dl()),e.scope=t;const l=Ss(e,t),s=He.items.findIndex(o=>o.id===e.id);return s>=0?He.items.splice(s,1,l):He.items.push(l),await _i(),l}async function bu(e,t){const n=pt(e);if(!(!n||!un(n.scope))){if(fe){const{data:l}=await Ge.post("TemplateSave",{id:n.serverId,revision:n.revision,scope:hi(n.scope),groupId:n.group?.id??null,template:vi({...n.template,name:t})});yi(ro(l),e);return}n.name=t,n.template.name=t,n.updatedAt=Date.now(),await _i()}}async function fp(e){const t=pt(e);if(!t)return null;if(fe){const{data:l}=await Ge.post("TemplateDuplicate",{id:t.serverId,name:hl(i("{name} (copy)",{name:t.name}))}),s=ro(l);return yi(s),s}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=hl(i("{name} (copy)",{name:t.name})),rs(n,"personal")}async function yu(e){const t=pt(e);!t||!un(t.scope)||(fe&&await Ge.post("TemplateDelete",{id:t.serverId,revision:t.revision}),He.items=He.items.filter(n=>n.id!==e),await _i())}function hl(e){const t=new Set(He.items.map(l=>l.name));if(!t.has(e))return e;let n=2;for(;t.has(`${e} (${n})`);)n++;return`${e} (${n})`}async function wi(e){if(!e)throw new Error(i("No file."));if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(i("“{file}” is not a JSON file. Choose a template exported from the editor (.json).",{file:e.name}));if(e.size>5*1024*1024)throw new Error(i("File too large (5 MB maximum)."));let t;try{t=JSON.parse(await e.text())}catch{throw new Error(i("“{file}” cannot be read: its content is not valid JSON.",{file:e.name}))}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(i("“{file}” is not a label template: label format or list of elements missing.",{file:e.name}));const l=Wt(t);return l.id=null,l.scope="file",l}const pp={record:{kindLabel:i("Record"),back:i("Back to the record")},ids:{kindLabel:i("Selection"),back:i("Back to the results")},set:{kindLabel:i("Set"),back:i("Back to the set")},find:{kindLabel:i("Search"),back:i("Back to the results")}},ge=ht({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:i("Close"),title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0});function _a(e){Object.assign(ge,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||Ze.returnUrl||null,...pp[e.kind]})}async function mp(){if(!fe)return;const e=Ze.context||{};try{if(e.sel)_a((await Ge.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:Ze.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),_a((await Ge.post("Selection",t)).data);const n=new URL(location.href);for(const l of["ctx","id","set_id","find_type"])n.searchParams.delete(l);n.searchParams.set("sel",ge.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(ge,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:i("Close")})}catch(t){ge.error=t}ge.ready=!0}function hp(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function _u(e){const t=e&&e.id?pt(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([l])=>fl(l)&&!String(e.fields[l].template||"").startsWith("demo:")).map(([l,s])=>({key:l,definition:s}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function wu(e,t,n,l){const s=Ze.limits&&Ze.limits.recordsPerRequest||1e3,o=[];let a={},u=0;for(let d=0;d<t.length;d+=s){const{data:m}=await Ge.post("Records",{table:e,ids:t.slice(d,d+s),...n});for(const f of m.records)o.push(hp(f));a={...a,...m.fieldErrors||{}},u+=(m.missing||[]).length+(m.denied||[]).length,l&&l(Math.min(t.length,d+s))}return{records:o,errors:a,missing:u}}let Vn=null;async function xu(e){if(!fe||!e||!ge.ids.length)return;const{key:t,body:n}=_u(e);if(ge.recordsKey===t)return;if(Vn&&Vn.key===t)return Vn.p;ge.loading=!0,ge.progress=0;const l=(async()=>{try{if(!n.templateId&&!n.fields.length)ge.records=ge.ids.map(s=>({_id:s,_type:null,_title:""}));else{const s=await wu(ge.table,ge.ids,n,o=>{ge.progress=o});if(Vn?.key!==t)return;ge.records=s.records,ge.fieldErrors=s.errors,ge.missing=s.missing}ge.recordsKey=t}catch(s){ge.error=s}finally{Vn?.key===t&&(ge.loading=!1,Vn=null)}})();return Vn={key:t,p:l},l}const hs=ht({});function gp(e){if(!fe||!e||!ge.ids.length)return null;const{key:t,body:n}=_u(e);return t in hs||(hs[t]=null,(n.templateId||n.fields.length)&&wu(ge.table,ge.ids.slice(0,1),n).then(l=>{hs[t]=l.records[0]||null}).catch(()=>{})),hs[t]}const vp=oo.find(e=>e.id==="au"),wa=["flag","box","shapes","pin","layers"],St=ht({table:null,type:null,fields:[],loading:!1,error:null});async function ku(e,t=null){if(!(!fe||!e)&&!(St.table===e&&St.type===t&&St.fields.length)){St.loading=!0;try{const{data:n}=await Ge.get("Fields",{table:e,type:t||null,mode:"editor"});Object.assign(St,{table:e,type:t,fields:n.fields.filter(l=>l.enabled!==!1),error:null})}catch(n){St.error=n}finally{St.loading=!1}}}const Ms=j(()=>{if(!fe)return oo;const e=new Map;for(const n of[...St.fields].sort((l,s)=>l.rank-s.rank)){const l=n.group||i("Record");e.has(l)||e.set(l,[]),e.get(l).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,l],s)=>({id:"g"+s,label:n,icon:wa[s%wa.length],fields:l})),vp]});function xi(e){const t=St.fields.find(l=>l.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const Cu="labelstudio.template.v1",Su="labelstudio.ui.v1";let Mu=!1;function bp(){try{const e=localStorage.getItem(Cu);if(e)return Wt(JSON.parse(e))}catch(e){console.warn("Unreadable local template, default template loaded",e)}return Mu=!0,fe?Bs({table:ge.table||"ca_objects",keys:{}}):Bs()}async function Tu(e){if(!fe)return Bs();const t=e||"ca_objects";await ku(t,null);const n=St.table===t?St.fields:[],l=u=>n.some(d=>d.key===u),s=(...u)=>u.find(l)||null,o={idno:s(t+".idno",t+".idno_stub"),label:s(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:s("t_ca_entities_preferred_labels"),place:s("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},a={};for(const u of Object.values(o))u&&(a[u]=xi(u));return Bs({table:t,keys:o,fields:a})}function yp(){try{return JSON.parse(localStorage.getItem(Su)||"{}")}catch{return{}}}const gs=yp(),k=ht({template:bp(),ui:{view:gs.view==="sheet"?"sheet":"label",mode:gs.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...gs.grid||{}},smartGuides:gs.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),xa=20,_p=10,We=ht(fe?[{}]:[...Ql.set.records,...Ql.search.records]);if(fe){let e=0;if(Je(()=>JSON.stringify([ge.ready,k.template.fields,k.template.table,ge.table,ge.ids.slice(0,xa)]),async()=>{if(!ge.ready)return;const t=++e,n=ge.ids.slice(0,xa),l=Object.entries(k.template.fields||{}).filter(([o,a])=>fl(o)&&!String(a.template||"").startsWith("demo:")).map(([o,a])=>({key:o,definition:a})),s=n.length?ge.table:k.template.table||ge.table||"ca_objects";try{const{data:o}=await Ge.post("Records",{table:s,...n.length?{ids:n}:{sample:_p},fields:l});if(t!==e)return;const a=o.records.map(u=>({...u.values,_id:u.id,_type:u.type,_title:u.title}));We.splice(0,We.length,...a.length?a:[{}])}catch{t===e&&We.splice(0,We.length,...n.length?n.map(o=>({_id:o})):[{}])}k.ui.record>=We.length&&(k.ui.record=0)},{immediate:!0}),Je(()=>k.template.table||ge.table,t=>ku(t,k.template.types?.[0]||null),{immediate:!0}),Mu){const t=JSON.stringify(k.template),n=Je(()=>St.fields.length,async l=>{if(!l)return;n();const s=await Tu(St.table);JSON.stringify(k.template)===t&&vl(s,{asNew:!0})})}}const Tn={fit:null,actual:null,zoomIn:null,zoomOut:null};Je(()=>[k.ui.view,k.ui.mode,k.ui.grid,k.ui.smartGuides,k.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:l,panelOpen:s}=k.ui;localStorage.setItem(Su,JSON.stringify({view:e,mode:t,grid:n,smartGuides:l,panelOpen:s}))},{deep:!0});const Yn=[],Xl=[],Vs=ht({canUndo:!1,canRedo:!1});let _n=JSON.stringify(k.template),Fl=0,qs=null;function ki(e){try{localStorage.setItem(Cu,e),k.ui.savedAt=Date.now()}catch(t){console.warn(t)}}function Pu(){Vs.canUndo=Yn.length>0,Vs.canRedo=Xl.length>0}function Rn(){clearTimeout(qs),qs=null;const e=JSON.stringify(k.template);e!==_n&&(Yn.push(_n),Yn.length>200&&Yn.shift(),Xl.length=0,_n=e,ki(e),Pu())}Je(()=>k.template,()=>{Fl||(clearTimeout(qs),qs=setTimeout(Rn,300))},{deep:!0});function Wo(){Fl++}function Au(){Fl=Math.max(0,Fl-1),Fl||Rn()}function Eu(e){k.template=JSON.parse(e),ki(e);const t=new Set(k.template.elements.map(n=>n.id));k.ui.selected=k.ui.selected.filter(n=>t.has(n)),Pu()}function Go(){Rn(),Yn.length&&(Xl.push(_n),_n=Yn.pop(),Eu(_n))}function js(){Rn(),Xl.length&&(Yn.push(_n),_n=Xl.pop(),Eu(_n))}const zt=j(()=>k.template.elements.filter(e=>k.ui.selected.includes(e.id)));function $u(e){const t=k.ui.selected;k.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function wp(){k.ui.selected=k.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Us(e){if(!e.length)return null;const t=Math.min(...e.map(o=>o.x)),n=Math.min(...e.map(o=>o.y)),l=Math.max(...e.map(o=>o.x+o.w)),s=Math.max(...e.map(o=>o.y+o.h));return{x:t,y:n,w:l-t,h:s-n}}function Lu(e,t,n){const l=k.template.label,s=Qn(e);if(fe){const m=k.template.table||ge.table||"ca_objects";if((s.type==="barcode"||s.type==="qr")&&!fl(s.source)&&(s.source=m+".idno"),fl(s.source)&&!k.template.fields[s.source]){const f=xi(s.source)||(s.source===m+".idno"?{label:i("Number"),group:i("Record"),kind:"bundle",bundle:s.source}:null);f&&(k.template.fields[s.source]=f)}}s.w=Math.min(s.w,Math.max(1,l.width-2*l.safety)),s.h=Math.min(s.h,Math.max(.5,l.height-2*l.safety)),s.type==="qr"&&(s.w=s.h=Math.min(s.w,s.h));const o=t??l.width/2,a=n??l.height/2;let u=o-s.w/2,d=a-s.h/2;if(k.ui.grid.snap){const m=k.ui.grid.step;u=Math.round(u/m)*m,d=Math.round(d/m)*m}return s.x=Fe(zn(u,0,Math.max(0,l.width-s.w))),s.y=Fe(zn(d,0,Math.max(0,l.height-s.h))),k.template.elements.push(s),k.ui.selected=[s.id],k.ui.panelTab="element",s}const xp=200*1024;function kp({name:e,src:t,width:n,height:l}){k.template.images||(k.template.images=[]);const s={id:dl(),name:e,src:t,width:n,height:l};return k.template.images.push(s),s}function Cp(e){k.template.images=(k.template.images||[]).filter(t=>t.id!==e),k.template.elements=k.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function Sp(e){return(k.template.images||[]).find(t=>t.id===e)||null}function zu(e,t,n){const l=Sp(e);if(!l)return null;const s=k.template.label,o=Ft("image"),a=Math.max(1,s.width-2*s.safety),u=Math.max(1,s.height-2*s.safety),d=l.width&&l.height?l.width/l.height:1;let m=Math.min(25,a),f=m/d;f>u&&(f=u,m=f*d),Object.assign(o,{imageId:e,fileName:l.name,fit:"contain",w:Fe(m),h:Fe(f)}),o.style.padding=0;const p=t??s.width/2,x=n??s.height/2;return o.x=Fe(zn(p-m/2,0,Math.max(0,s.width-m))),o.y=Fe(zn(x-f/2,0,Math.max(0,s.height-f))),k.template.elements.push(o),k.ui.selected=[o.id],o}function Ll(){const e=new Set(k.ui.selected);k.template.elements=k.template.elements.filter(t=>!e.has(t.id)||t.locked),k.ui.selected=[]}function zl(){const e=zt.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=dl(),n.x=Fe(t.x+2),n.y=Fe(t.y+2),n.locked=!1,n});e.length&&(k.template.elements.push(...e),k.ui.selected=e.map(t=>t.id))}function Mp(e,t){for(const n of zt.value)n.locked||(n.x=Fe(n.x+e),n.y=Fe(n.y+t))}function ka(e){const t=zt.value.filter(s=>!s.locked);if(!t.length)return;const n=k.template.label,l=t.length>1?Us(t):{x:0,y:0,w:n.width,h:n.height};for(const s of t)e==="left"&&(s.x=l.x),e==="hcenter"&&(s.x=l.x+(l.w-s.w)/2),e==="right"&&(s.x=l.x+l.w-s.w),e==="top"&&(s.y=l.y),e==="vcenter"&&(s.y=l.y+(l.h-s.h)/2),e==="bottom"&&(s.y=l.y+l.h-s.h),s.x=Fe(s.x),s.y=Fe(s.y)}function Ca(e){const t=zt.value.filter(f=>!f.locked);if(t.length<3)return;const n=e==="x"?"x":"y",l=e==="x"?"w":"h",s=[...t].sort((f,p)=>f[n]-p[n]),o=s[0],a=s[s.length-1],u=s.reduce((f,p)=>f+p[l],0),d=(a[n]+a[l]-o[n]-u)/(s.length-1);let m=o[n];for(const f of s)f[n]=Fe(m),m+=f[l]+d}function Sa(e){const t=k.template.elements,n=new Set(k.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const s=t.filter(a=>n.has(a.id)),o=t.filter(a=>!n.has(a.id));k.template.elements=e==="front"?[...o,...s]:[...s,...o];return}const l=[...t];if(e==="up")for(let s=l.length-2;s>=0;s--)n.has(l[s].id)&&!n.has(l[s+1].id)&&([l[s],l[s+1]]=[l[s+1],l[s]]);else for(let s=1;s<l.length;s++)n.has(l[s].id)&&!n.has(l[s-1].id)&&([l[s],l[s-1]]=[l[s-1],l[s]]);k.template.elements=l}function Tp(e,t){const n=[...k.template.elements],[l]=n.splice(e,1);n.splice(t,0,l),k.template.elements=n}function Qe(e,t="info"){k.ui.toast={msg:e,kind:t,t:Date.now()};const n=k.ui.toast.t;setTimeout(()=>{k.ui.toast?.t===n&&(k.ui.toast=null)},3200)}async function Ru(e=null){const t=await Tu(e||k.template.table||ge.table||"ca_objects");vl(t,{asNew:!0})}function Pp(){const e=JSON.stringify(vi(k.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),l=(k.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=l?i("label-{slug}.json",{slug:l}):i("label-template.json"),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),Qe(i("Template exported"))}function Ap(e){const t=Wt(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",vl(t,{asNew:!0}),Qe(i("Template “{name}” loaded from the file",{name:t.name}))}function Ma(e,t){const n=k.template.label;n.width=Fe(e),n.height=Fe(t)}async function Zl(){if(!k.ui.printing){Rn(),k.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(k.template)),t=await bi({template:e,templateId:null,sheet:e.sheet,records:We,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.engine==="server"&&Qe(i("Test sheet ready: {labels} label(s), {pages} page(s)",{labels:t.labels,pages:t.pages}))}catch(e){console.error(e),Qe(e.message||i("Printing the test sheet failed"),"error")}finally{k.ui.printing=!1}}}function Xn(e){return Array.isArray(e)?"["+e.map(Xn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Xn(e[t])).join(",")+"}":JSON.stringify(e??null)}const gl=oe(null),Qo=j(()=>gl.value===null||Xn(k.template)!==gl.value),Du=j(()=>!!k.template.id&&!!pt(k.template.id)&&un(k.template.scope));async function Ta(e=null){await dp(e);const t=k.template.id?pt(k.template.id):null;t?gl.value=Xn(t.template):k.template.id&&(k.template.id=null,k.template.scope!=="file"&&(k.template.scope=null))}function vl(e,{asNew:t=!1}={}){Rn(),k.template=Wt(JSON.parse(JSON.stringify(e))),k.ui.selected=[],gl.value=t?null:Xn(k.template),Rn()}async function Pa(){if(!Du.value)return!1;const e=await rs(k.template,k.template.scope);return gl.value=Xn(e.template),ki(JSON.stringify(k.template)),Qe(i("Template “{name}” saved",{name:k.template.name})),!0}async function Ep(e,t,n=null){k.template.name=e,k.template.id=null;const l=await rs(k.template,t,n);k.template.id=l.id,k.template.scope=t,gl.value=Xn(l.template),Rn(),Qe(i("Template “{name}” saved",{name:e}))}const Iu=/SM-X30\d/i;function $p(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const To=new URLSearchParams(location.search).get("appareil"),Po=$p("comodo_appareil");function Lp(){return To==="tablette"||To==="ordinateur"?{tablet:To==="tablette",source:"parameter"}:Po==="tablette"||Po==="ordinateur"?{tablet:Po==="tablette",source:"cookie"}:Iu.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const bl=ht(Lp());!bl.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{Iu.test(e.model||"")&&Object.assign(bl,{tablet:!0,source:"client hint"})}).catch(()=>{});const zp=new URLSearchParams(location.search),Ao=zp.get("from"),je=ht({name:"editor",templateId:null}),uo=ht({from:Ql[Ao]?Ao:"set",fromUrl:!!Ql[Ao]}),Aa={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Ou={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Jt=fe?window.LABELSTUDIO_BOOT:null,Dt=ht({schema:Jt?Jt.schema&&Jt.schema.state||"error":"ok",engine:Jt?Jt.engine&&Jt.engine.state||"missing":"ok",rights:Jt?Jt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),nl=()=>!bl.tablet&&Dt.schema!=="newer"&&!!(Dt.rights.editTemplates||Dt.rights.manageShared);function vs(e,t){je.name=e,je.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Ou[e]}`),t&&setTimeout(()=>Qe(t),0)}function Ci(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),l=fe?Jt.route&&Aa[Jt.route]||"print":uo.fromUrl||bl.tablet?"print":"editor";if(je.name=Aa[t]||l,je.templateId=n||null,["absent","error","outdated"].includes(Dt.schema)||je.name!=="install"&&je.name!=="config"&&Dt.engine!=="ok"){je.name!=="install"&&vs("install");return}if(je.name==="config"&&!Dt.rights.configure)return vs("print",i("Configuration is reserved for labelStudio administrators"));if(bl.tablet&&(je.name==="editor"||je.name==="config"))return vs("print",i("Templates can only be edited on a computer"));if(je.name==="editor"&&!nl())return vs("print",i("You are not allowed to edit templates"))}Ci();window.addEventListener("hashchange",Ci);function en(e,t=null){const n="#/"+(Ou[e]||"imprimer")+(t?"/"+t:"");location.hash===n?Ci():location.hash=n}const Nu=()=>fe?ge:Ql[uo.from];function Rp(e){uo.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const bs=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:i("38 × 99.1 mm"),w:38,h:99.1},{id:"63x38",label:i("63.5 × 38.1 mm"),w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:i("99.1 × 38.1 mm"),w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],Si=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],Eo=10,$o=420,ze=(e,t)=>{const n=e.__vccOpts||e;for(const[l,s]of t)n[l]=s;return n},Dp=["width","height","stroke-width"],Ip=["d"],Op={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},l=j(()=>n[t.name]||n.info);return(s,o)=>(v(),w("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(v(!0),w(ie,null,xe(l.value,(a,u)=>(v(),w("path",{key:u,d:a},null,8,Ip))),128))],8,Dp))}},D=ze(Op,[["__scopeId","data-v-481046cf"]]),Tl=new Map,Np={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;Uf();const n=oe(null),l=j(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||k.template?.images||[]).map(f=>f.id+":"+(f.src||"").length),uu.value]));function s(){const f=t.images||k.template?.images||[],p={label:t.label,elements:t.elements,images:f},x=t.fields||k.template?.fields||null;return ln.renderLabel(p,t.record,{mode:t.mode==="fields"?"fields":"filled",today:pi(),cut:t.cut,editor:!0,fieldLabel:P=>x&&x[P]&&x[P].label||mi(P)})}function o(f){let p=Tl.get(f);return p||(p=s(),Tl.set(f,p),Tl.size>300&&Tl.delete(Tl.keys().next().value)),p.cloneNode(!0)}let a=0,u=null;function d(){if(u=null,a=Date.now(),!n.value)return;const f=o(l.value);n.value.replaceChildren(f)}function m(){if(u)return;const f=Math.max(0,100-(Date.now()-a));f===0?d():u=setTimeout(d,f)}return Je(l,m),$t(d),Ot(()=>clearTimeout(u)),(f,p)=>(v(),w("div",{ref_key:"host",ref:n,class:"lbl",style:Ne({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},co=ze(Np,[["__scopeId","data-v-01a3c898"]]),Bp={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=j(()=>t.template.label),l=j(()=>fe?gp(t.template):t.record),s=j(()=>Math.min(t.maxW/(n.value.width*yt),t.maxH/(n.value.height*yt),4));return(o,a)=>(v(),w("div",{class:"thumb",style:Ne({width:n.value.width*r(yt)*s.value+"px",height:n.value.height*r(yt)*s.value+"px",borderRadius:n.value.radius*r(yt)*s.value+"px"})},[c("div",{class:"inner",style:Ne({transform:`scale(${s.value})`})},[_(co,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:l.value},null,8,["label","elements","images","fields","record"])],4)],4))}},es=ze(Bp,[["__scopeId","data-v-2033e507"]]),Fp={class:"pcap"},Vp=["title","onClick"],qp={key:0,class:"more"},jp={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const l=e,s=n,o=oe(null),a=oe(800);let u;$t(()=>{u=new ResizeObserver(([J])=>{a.value=J.contentRect.width}),u.observe(o.value)}),Ot(()=>u?.disconnect());const d=j(()=>l.template.label),m=j(()=>yn(l.sheet,d.value)),f=j(()=>is(m.value,l.sheet,l.records)),p=j(()=>m.value.paper),x=oe(window.innerHeight),P=()=>{x.value=window.innerHeight};window.addEventListener("resize",P),Ot(()=>window.removeEventListener("resize",P));const E=j(()=>Math.min((a.value-8)/(p.value.w*yt),(x.value-l.reserve)/(p.value.h*yt),1.1)),V=J=>J+"mm";return t({pages:f,layout:m}),(J,F)=>(v(),w("div",{ref_key:"box",ref:o,class:"pages"},[(v(!0),w(ie,null,xe(f.value.slice(0,e.maxPages),(A,$)=>(v(),w("div",{key:$,class:"pwrap"},[c("div",Fp,g(r(Ue)("Sheet {i} of {total} · {n} label","Sheet {i} of {total} · {n} labels",A.count,{i:$+1,total:f.value.length})),1),c("div",{class:"page",style:Ne({width:p.value.w*r(yt)*E.value+"px",height:p.value.h*r(yt)*E.value+"px"})},[c("div",{class:"scaled",style:Ne({transform:`scale(${E.value})`,width:V(p.value.w),height:V(p.value.h)})},[(v(!0),w(ie,null,xe(A.cells,U=>(v(),w("div",{key:U.index,class:ve(["cell",{used:U.used,blank:!U.used&&U.rec===null,out:U.out,pick:e.pickable&&$===0}]),style:Ne({left:V(U.x),top:V(U.y),width:V(d.value.width),height:V(d.value.height),borderRadius:V(d.value.radius)}),title:e.pickable&&$===0?r(i)("Start printing at this cell"):"",onClick:G=>e.pickable&&$===0&&s("start",U.index)},[U.rec!==null?(v(),Le(co,{key:0,label:d.value,elements:e.template.elements,images:e.template.images,record:e.records[U.rec],cut:d.value.showCut},null,8,["label","elements","images","record","cut"])):q("",!0)],14,Vp))),128))],4)],4)]))),128)),f.value.length>e.maxPages?(v(),w("p",qp,g(r(Ue)("+ {n} sheet not shown, included in the print job.","+ {n} sheets not shown, included in the print job.",f.value.length-e.maxPages)),1)):q("",!0)],512))}},Bu=ze(jp,[["__scopeId","data-v-3fa1a1ac"]]),Up={class:"tablet"},Hp={class:"ctxbar"},Kp={class:"back",type:"button"},Wp={class:"kind"},Gp={class:"ctitle"},Qp={class:"ccount"},Jp={class:"body"},Yp={class:"choose"},Xp={class:"tabs",role:"tablist"},Zp=["aria-selected","onClick"],em={key:0,class:"models"},tm={key:0,class:"gtitle"},nm={key:0,class:"muted"},lm=["onClick"],sm={class:"mthumb"},om={class:"mtxt"},im={class:"mname"},am={class:"msub"},rm={class:"radio","aria-hidden":"true"},um={key:1,class:"empty"},cm={key:1,class:"file"},dm={key:0,class:"err"},fm={class:"mthumb"},pm={class:"mtxt"},mm={class:"mname"},hm={class:"msub"},gm={key:2,class:"fbtns"},vm={key:2,class:"settings"},bm={class:"set"},ym={class:"slabel"},_m={class:"stepper"},wm=["disabled","aria-label"],xm=["disabled","aria-label"],km={key:0,class:"set"},Cm={class:"slabel"},Sm={class:"seg"},Mm=["onClick"],Tm=["aria-checked"],Pm={class:"slabel"},Am={key:1,class:"set"},Em={class:"slabel"},$m={class:"stepper"},Lm=["disabled","aria-label"],zm=["disabled","aria-label"],Rm={key:2,class:"hint"},Dm={class:"preview"},Im={class:"pinfo"},Om={key:1,class:"empty big"},Nm={class:"action"},Bm={key:0,class:"summary"},Fm=["disabled"],Ea="labelstudio.print.last",Vm={__name:"TabletScreen",setup(e){const t=j(()=>Nu()),n=j(()=>t.value.records),l=ue=>Ue("{n} label","{n} labels",ue),s=ue=>Ue("{n} page","{n} pages",ue),o=ue=>Ue("{n} sheet","{n} sheets",ue),a=ue=>t.value.kind==="set"?Ue("{n} record","{n} records",ue):Ue("{n} result","{n} results",ue),u=[{id:"shared",icon:"users",label:i("Shared")},{id:"personal",icon:"user",label:i("My templates")},{id:"file",icon:"fileUp",label:i("File")}],d=oe("shared"),m=oe(null),f=oe(null),p=oe(!1),x=j(()=>(p.value?f.value:pt(m.value)?.template)||null),P=j(()=>p.value?"file":pt(m.value)?.scope);Je(x,ue=>{ue&&xu(ue)},{immediate:!0});const E=j(()=>{const ue=x.value?.types;return fe&&ue?.length?n.value.filter(ye=>ue.includes(ye._type)):n.value}),V=j(()=>d.value==="shared"?[...as||Ct("region").length?[{id:"region",title:vu,items:Ct("region")}]:[],{id:"national",title:it.all,items:Ct("national")}]:[{id:"personal",title:"",items:Ct("personal")}]);function J(ue){m.value=ue,p.value=!1,localStorage.setItem(Ea,ue)}function F(){const ye=[je.templateId,localStorage.getItem(Ea)].find(te=>te&&pt(te))||Ct("region")[0]?.id||Ct("national")[0]?.id||He.items[0]?.id;ye&&(m.value=ye,pt(ye)?.scope==="personal"&&(d.value="personal"))}$t(()=>{He.ready&&F()}),Je(()=>He.ready,ue=>{ue&&!m.value&&F()});const A=ue=>i("{w} × {h} mm · {n} per {paper} sheet",{w:Xe(ue.label.width,1),h:Xe(ue.label.height,1),n:yn(ue.sheet,ue.label).perPage,paper:ue.sheet.paper}),$=oe(null),U=oe("");async function G(ue){const ye=ue.target.files?.[0];if(ue.target.value="",U.value="",!!ye)try{f.value=await wi(ye)}catch(te){f.value=null,U.value=te.message}}function b(){p.value=!0}async function h(){const ue=JSON.parse(JSON.stringify(f.value));ue.id=null,ue.name=hl(ue.name);const ye=await rs(ue,"personal");Qe(i("“{name}” saved to My templates",{name:ue.name})),f.value=null,d.value="personal",J(ye.id)}const T=oe(1),M=oe(!1),B=oe(0),X=oe(null);Je(x,ue=>{M.value=!1,B.value=0,X.value=ue?.sheet.paper||null});const N=j(()=>{const ue=x.value;return ue?{...ue.sheet,paper:ue.sheet.allowPaperChange&&X.value?X.value:ue.sheet.paper,copies:T.value,start:M.value?B.value:0,fill:"successive",records:null}:null}),re=j(()=>x.value?yn(N.value,x.value.label):null),Ce=j(()=>x.value?is(re.value,N.value,E.value):[]),et=j(()=>Ce.value.reduce((ue,ye)=>ue+ye.count,0)),Pe=j(()=>x.value?.sheet.allowPaperChange?Si.filter(ue=>yn({...x.value.sheet,paper:ue.id},x.value.label).perPage>0):[]),Me=ue=>Math.min(Math.max(0,ue),Math.max(0,(re.value?.perPage||1)-1)),we=oe(!1);async function at(){if(!(!et.value||we.value)){we.value=!0;try{const ue=p.value?null:pt(m.value),ye=await bi({template:x.value,templateId:ue?.serverId??null,revision:ue?.revision??null,sheet:N.value,records:E.value,table:t.value.table,sel:t.value.sel??null,context:p.value?"file":t.value.kind,device:"tablet",download:!1});ye.engine==="server"&&Qe(i("PDF ready: {labels}, {pages}",{labels:l(ye.labels),pages:s(ye.pages)}))}catch(ue){console.error(ue),Qe(ue.message||i("PDF generation failed"),"error")}finally{we.value=!1}}}return(ue,ye)=>(v(),w("div",Up,[c("header",Hp,[c("button",Kp,[_(D,{name:"arrowLeft",size:20}),c("span",null,g(t.value.back),1)]),c("span",Wp,[_(D,{name:t.value.kind==="set"?"layers":"search",size:14},null,8,["name"]),ee(g(t.value.kindLabel),1)]),c("span",Gp,g(t.value.title),1),c("span",Qp,g(a(r(fe)&&!x.value?r(ge).count:E.value.length)),1)]),c("div",Jp,[c("section",Yp,[c("h1",null,g(r(i)("Labels to generate")),1),c("div",Xp,[(v(),w(ie,null,xe(u,te=>c("button",{key:te.id,type:"button",role:"tab","aria-selected":d.value===te.id,class:ve({on:d.value===te.id}),onClick:tt=>d.value=te.id},[_(D,{name:te.icon,size:20},null,8,["name"]),ee(g(te.label),1)],10,Zp)),64))]),d.value!=="file"?(v(),w("div",em,[(v(!0),w(ie,null,xe(V.value,te=>(v(),w(ie,{key:te.id},[te.title?(v(),w("div",tm,[_(D,{name:r(Jn)[te.id].icon,size:15},null,8,["name"]),ee(g(te.title),1),te.id==="region"&&r(ml)?(v(),w("span",nm," · "+g(r(ml)),1)):q("",!0)])):q("",!0),(v(!0),w(ie,null,xe(te.items,tt=>(v(),w("button",{key:tt.id,type:"button",class:ve(["model",{sel:!p.value&&tt.id===m.value}]),onClick:Z=>J(tt.id)},[c("span",sm,[_(es,{template:tt.template,record:E.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),c("span",om,[c("span",im,g(tt.name),1),c("span",am,g(A(tt.template)),1)]),c("span",rm,[!p.value&&tt.id===m.value?(v(),Le(D,{key:0,name:"check",size:18,stroke:2.5})):q("",!0)])],10,lm))),128)),te.items.length?q("",!0):(v(),w("p",um,g(te.id==="personal"?r(i)("No personal template on this tablet."):r(i)("No template.")),1))],64))),128))])):(v(),w("div",cm,[c("button",{type:"button",class:"pick-file",onClick:ye[0]||(ye[0]=te=>$.value.click())},[_(D,{name:"fileUp",size:24}),c("span",null,[c("strong",null,g(r(i)("Choose a template file")),1),c("small",null,g(r(i)(".json file exported from the editor on a computer")),1)])]),c("input",{ref_key:"fileInput",ref:$,type:"file",accept:".json,application/json",hidden:"",onChange:G},null,544),U.value?(v(),w("div",dm,[_(D,{name:"warning",size:18}),ee(g(U.value),1)])):q("",!0),f.value?(v(),w("div",{key:1,class:ve(["fcard",{sel:p.value}])},[c("span",fm,[_(es,{template:f.value,record:E.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),c("span",pm,[c("span",mm,g(f.value.name),1),c("span",hm,g(A(f.value)),1)])],2)):q("",!0),f.value?(v(),w("div",gm,[c("button",{type:"button",class:"tbtn primary",onClick:b},[_(D,{name:"check",size:18}),ee(g(r(i)("Use")),1)]),c("button",{type:"button",class:"tbtn",onClick:h},[_(D,{name:"save",size:18}),ee(g(r(i)("Save to My templates")),1)])])):q("",!0)])),x.value?(v(),w("div",vm,[c("div",bm,[c("span",ym,g(r(i)("Copies per record")),1),c("div",_m,[c("button",{type:"button",disabled:T.value<=1,"aria-label":r(i)("Fewer copies"),onClick:ye[1]||(ye[1]=te=>T.value--)},[_(D,{name:"minus",size:22})],8,wm),c("output",null,g(T.value),1),c("button",{type:"button",disabled:T.value>=99,"aria-label":r(i)("More copies"),onClick:ye[2]||(ye[2]=te=>T.value++)},[_(D,{name:"plus",size:22})],8,xm)])]),Pe.value.length>1?(v(),w("div",km,[c("span",Cm,g(r(i)("Paper")),1),c("div",Sm,[(v(!0),w(ie,null,xe(Pe.value,te=>(v(),w("button",{key:te.id,type:"button",class:ve({on:N.value.paper===te.id}),onClick:tt=>X.value=te.id},g(te.id),11,Mm))),128))])])):q("",!0),c("button",{type:"button",class:ve(["toggle",{on:M.value}]),role:"switch","aria-checked":M.value,onClick:ye[3]||(ye[3]=te=>M.value=!M.value)},[c("span",Pm,g(r(i)("Sheet already partly used")),1),ye[7]||(ye[7]=c("span",{class:"track"},[c("span",{class:"knob"})],-1))],10,Tm),M.value?(v(),w("div",Am,[c("span",Em,g(r(i)("First free cell")),1),c("div",$m,[c("button",{type:"button",disabled:B.value<=0,"aria-label":r(i)("Previous cell"),onClick:ye[4]||(ye[4]=te=>B.value=Me(B.value-1))},[_(D,{name:"minus",size:22})],8,Lm),c("output",null,g(B.value+1),1),c("button",{type:"button",disabled:B.value>=re.value.perPage-1,"aria-label":r(i)("Next cell"),onClick:ye[5]||(ye[5]=te=>B.value=Me(B.value+1))},[_(D,{name:"plus",size:22})],8,zm)])])):q("",!0),M.value?(v(),w("p",Rm,g(r(i)("You can also tap the cell in the preview.")),1)):q("",!0)])):q("",!0)]),c("section",Dm,[x.value?(v(),w(ie,{key:0},[c("div",Im,[c("strong",null,g(x.value.name),1),c("span",{class:ve(["badge","b-"+P.value])},g(r(Jn)[P.value]?.badge),3)]),_(Bu,{template:x.value,sheet:N.value,records:E.value,"max-pages":3,reserve:260,pickable:M.value,onStart:ye[6]||(ye[6]=te=>B.value=te)},null,8,["template","sheet","records","pickable"])],64)):(v(),w("p",Om,g(r(i)("Choose a template.")),1))])]),c("footer",Nm,[x.value?(v(),w("span",Bm,[c("strong",null,g(l(et.value)),1),ee(" · "+g(o(Ce.value.length))+" "+g(N.value.paper),1)])):q("",!0),c("button",{type:"button",class:"generate",disabled:!x.value||!et.value||we.value,onClick:at},[_(D,{name:"download",size:24}),ee(g(we.value?r(i)("Generating…"):r(i)("Generate the PDF")),1)],8,Fm)])]))}},qm=ze(Vm,[["__scopeId","data-v-1c64d512"]]),jm=["aria-label"],Um=["title"],Hm={class:"mbody scroll"},Km={key:0},Wm={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,l=s=>{s.key==="Escape"&&(s.stopPropagation(),n("close"))};return $t(()=>window.addEventListener("keydown",l,!0)),Ot(()=>window.removeEventListener("keydown",l,!0)),(s,o)=>(v(),Le(qc,{to:"body"},[c("div",{class:"backdrop",onPointerdown:o[1]||(o[1]=wt(a=>n("close"),["self"]))},[c("div",{class:ve(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[c("header",null,[c("h2",null,g(e.title),1),c("button",{class:"icon-btn",title:r(i)("Close (Esc)"),onClick:o[0]||(o[0]=a=>n("close"))},[_(D,{name:"x"})],8,Um)]),c("div",Hm,[rl(s.$slots,"default",{},void 0)]),s.$slots.footer?(v(),w("footer",Km,[rl(s.$slots,"footer",{},void 0)])):q("",!0)],10,jm)],32)]))}},Hs=ze(Wm,[["__scopeId","data-v-1e1ca193"]]),Gm={class:"form"},Qm={class:"fl"},Jm={class:"fl"},Ym={class:"dests"},Xm=["value"],Zm={class:"dico"},eh={class:"dtxt"},th={class:"fl",for:"ls-save-group"},nh=["value"],lh={key:1,class:"hint"},sh=["disabled"],oh={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:i("Save template")}},emits:["save","close"],setup(e,{emit:t}){const n=e,l=t,s=oe(n.name),o=oe("personal"),a=oe(An[0]?.id??null),u=j(()=>[{id:"personal",icon:"user",label:i("My templates"),hint:i("Visible only to you")},...un("national")?[...as?[{id:"region",icon:"pin",label:i("Shared · {scope}",{scope:it.group}),hint:ip}]:[],{id:"national",icon:"globe",label:i("Shared · {scope}",{scope:it.all}),hint:it.allHint}]:[]]);function d(){s.value.trim()&&l("save",{name:s.value.trim(),scope:o.value,groupId:o.value==="region"?a.value:null})}return(m,f)=>(v(),Le(Hs,{title:e.title,onClose:f[4]||(f[4]=p=>l("close"))},{footer:Se(()=>[c("button",{class:"btn ghost",onClick:f[3]||(f[3]=p=>l("close"))},g(r(i)("Cancel")),1),c("button",{class:"btn primary",disabled:!s.value.trim(),onClick:d},[_(D,{name:"save",size:15}),ee(g(r(i)("Save")),1)],8,sh)]),default:Se(()=>[c("div",Gm,[c("label",Qm,g(r(i)("Template name")),1),$e(c("input",{"onUpdate:modelValue":f[0]||(f[0]=p=>s.value=p),class:"input big",autofocus:"",spellcheck:"false",onKeydown:Rt(d,["enter"])},null,544),[[Et,s.value]]),c("label",Jm,g(r(i)("Save to")),1),c("div",Ym,[(v(!0),w(ie,null,xe(u.value,p=>(v(),w("label",{key:p.id,class:ve(["dest",{on:o.value===p.id}])},[$e(c("input",{"onUpdate:modelValue":f[1]||(f[1]=x=>o.value=x),type:"radio",name:"dest",value:p.id},null,8,Xm),[[$l,o.value]]),c("span",Zm,[_(D,{name:p.icon,size:16},null,8,["name"])]),c("span",eh,[c("strong",null,g(p.label),1),c("span",null,g(p.hint),1)])],2))),128))]),o.value==="region"&&r(An).length>1?(v(),w(ie,{key:0},[c("label",th,g(r(i)("Group")),1),$e(c("select",{id:"ls-save-group","onUpdate:modelValue":f[2]||(f[2]=p=>a.value=p),class:"input"},[(v(!0),w(ie,null,xe(r(An),p=>(v(),w("option",{key:p.id,value:p.id},g(p.name)+g(p.code?` (${p.code})`:""),9,nh))),128))],512),[[nn,a.value]])],64)):q("",!0),r(un)("national")?q("",!0):(v(),w("p",lh,[_(D,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),ee(" "+g(r(i)("Shared templates ({names}) are managed by administrators.",{names:r(ap)})),1)]))])]),_:1},8,["title"]))}},ih=ze(oh,[["__scopeId","data-v-c9a7ae2f"]]),ah={class:"picker"},rh={class:"tabs",role:"tablist"},uh=["aria-selected","onClick"],ch={class:"tico"},dh={class:"ttxt"},fh={class:"tlabel"},ph={key:0,class:"tcount"},mh={class:"thint"},hh={key:0,class:"search"},gh=["placeholder"],vh={key:0},bh={key:0,class:"muted"},yh={class:"grid"},_h=["onClick","onKeydown"],wh={class:"preview"},xh={class:"meta"},kh={class:"nrow"},Ch=["title"],Sh={class:"sub"},Mh=["title","onClick"],Th=["title","onClick"],Ph=["title","onClick"],Ah={class:"cplus"},Eh={class:"name"},$h={class:"sub"},Lh={key:1,class:"empty"},zh={key:0,class:"foot-hint"},Rh={key:2,class:"section file"},Dh=["innerHTML"],Ih={key:1,class:"note warn"},Oh={key:2,class:"fpreview"},Nh={class:"fthumb"},Bh={class:"finfo"},Fh={class:"badge b-file"},Vh={class:"fname"},qh={class:"sub"},jh={class:"fbtns"},Uh={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:i("Choose")},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,l=t,s=[{id:"shared",icon:"users",label:i("Shared templates"),hint:i("Defined by administrators, for your group or for the whole institution")},{id:"personal",icon:"user",label:i("My templates"),hint:i("Your personal templates, which you can edit")},{id:"file",icon:"fileUp",label:i("Load a file"),hint:i("A template you received or exported, in .json format")}],o=oe(n.initialTab),a=oe(""),u=M=>String(M).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),d=M=>{const B=u(a.value.trim());return B?M.filter(X=>u(X.name).includes(B)):M},m=j(()=>({shared:Ct("national").length+Ct("region").length,personal:Ct("personal").length})),f=j(()=>(o.value==="shared"?m.value.shared:m.value.personal)>6),p=j(()=>o.value==="shared"?[...as||Ct("region").length?[{id:"region",title:vu,sub:ml?i("Group {code}",{code:ml}):"",items:d(Ct("region"))}]:[],{id:"national",title:it.all,sub:it.allHint,items:d(Ct("national"))}]:o.value==="personal"?[{id:"personal",title:"",items:d(Ct("personal"))}]:[]);function x(M){const B=yn(M.sheet,M.label),X=M.sheet.paper==="custom"?i("Custom paper"):M.sheet.paper;return{size:`${Xe(M.label.width,1)} × ${Xe(M.label.height,1)} mm`,paper:M.sheet.orientation==="landscape"?i("{paper} landscape",{paper:X}):X,per:B.perPage}}const P=oe(null);function E(M){P.value={id:M.id,name:M.name}}async function V(){const M=P.value;M&&M.name.trim()&&await bu(M.id,M.name.trim()),P.value=null}async function J(M){const B=await fp(M.id);Qe(i("“{name}” added to My templates",{name:B.name})),o.value="personal"}async function F(M){confirm(i("Delete the template “{name}”? This cannot be undone.",{name:M.name}))&&(await yu(M.id),Qe(i("Template deleted")))}const A=oe(null),$=oe(null),U=oe(""),G=oe(!1);async function b(M){U.value="",$.value=null;try{$.value=await wi(M)}catch(B){U.value=B.message}}function h(M){G.value=!1;const B=M.dataTransfer.files?.[0];B&&b(B)}async function T(){const M=JSON.parse(JSON.stringify($.value));M.id=null,M.name=hl(M.name),await rs(M,"personal"),Qe(i("“{name}” saved to My templates",{name:M.name})),$.value=null,o.value="personal"}return(M,B)=>(v(),w("div",ah,[c("div",rh,[(v(),w(ie,null,xe(s,X=>c("button",{key:X.id,role:"tab",class:ve(["tab",{on:o.value===X.id}]),"aria-selected":o.value===X.id,onClick:N=>{o.value=X.id,a.value=""}},[c("span",ch,[_(D,{name:X.icon,size:18},null,8,["name"])]),c("span",dh,[c("span",fh,[ee(g(X.label),1),X.id!=="file"?(v(),w("span",ph,g(m.value[X.id]),1)):q("",!0)]),c("span",mh,g(X.hint),1)])],10,uh)),64))]),f.value?(v(),w("label",hh,[_(D,{name:"search",size:15}),$e(c("input",{"onUpdate:modelValue":B[0]||(B[0]=X=>a.value=X),placeholder:r(i)("Filter templates by name"),spellcheck:"false"},null,8,gh),[[Et,a.value]])])):q("",!0),o.value!=="file"?(v(),w(ie,{key:1},[(v(!0),w(ie,null,xe(p.value,X=>(v(),w("section",{key:X.id,class:"section"},[X.title?(v(),w("h3",vh,[_(D,{name:r(Jn)[X.id].icon,size:15},null,8,["name"]),ee(g(X.title),1),X.sub?(v(),w("span",bh," · "+g(X.sub),1)):q("",!0)])):q("",!0),c("div",yh,[(v(!0),w(ie,null,xe(X.items,N=>(v(),w("article",{key:N.id,class:ve(["card",{sel:N.id===e.selectedId}]),tabindex:"0",onClick:re=>l("pick",N.template),onKeydown:Rt(re=>l("pick",N.template),["enter"])},[c("div",wh,[_(es,{template:N.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),c("div",xh,[c("div",kh,[c("span",{class:"name",title:N.name},g(N.name),9,Ch),c("span",{class:ve(["badge","b-"+N.scope])},g(N.scope==="region"&&r(An).length>1&&N.group?N.group.name:r(Jn)[N.scope].badge),3)]),c("div",Sh,g(r(i)("{size} · {paper} · {per} per sheet",{size:x(N.template).size,paper:x(N.template).paper,per:x(N.template).per})),1)]),c("div",{class:"actions",onClick:B[1]||(B[1]=wt(()=>{},["stop"]))},[c("button",{class:"icon-btn sm",title:r(Jn)[N.scope].shared?r(i)("Duplicate into my templates to adapt it"):r(i)("Duplicate"),onClick:re=>J(N)},[_(D,{name:"copy",size:14})],8,Mh),r(un)(N.scope)?(v(),w(ie,{key:0},[c("button",{class:"icon-btn sm",title:r(i)("Rename"),onClick:re=>E(N)},[_(D,{name:"edit",size:14})],8,Th),c("button",{class:"icon-btn sm danger",title:r(i)("Delete"),onClick:re=>F(N)},[_(D,{name:"trash",size:14})],8,Ph)],64)):q("",!0)])],42,_h))),128)),X.id==="personal"&&!a.value&&e.canCreate?(v(),w("button",{key:0,class:"card create",onClick:B[2]||(B[2]=N=>l("create"))},[c("span",Ah,[_(D,{name:"plus",size:20})]),c("span",Eh,g(r(i)("Create a template")),1),c("span",$h,g(r(i)("Opens the editor with a blank template")),1)])):q("",!0)]),!X.items.length&&(X.id!=="personal"||a.value)?(v(),w("p",Lh,g(a.value?r(i)("No template matches this filter."):r(i)("No template in this category yet.")),1)):q("",!0)]))),128)),o.value==="shared"?(v(),w("p",zh,[_(D,{name:"info",size:13}),ee(" "+g(r(i)("Shared templates cannot be edited here: duplicate them into “My templates” to adapt them."))+" ",1),r(un)("national")?(v(),w(ie,{key:0},[ee(g(" "+r(i)("Administrator mode is on: you can rename or delete them.")),1)],64)):q("",!0)])):q("",!0)],64)):(v(),w("section",Rh,[$.value?q("",!0):(v(),w("div",{key:0,class:ve(["drop",{over:G.value}]),onDragover:B[4]||(B[4]=wt(X=>G.value=!0,["prevent"])),onDragleave:B[5]||(B[5]=X=>G.value=!1),onDrop:wt(h,["prevent"]),onClick:B[6]||(B[6]=X=>A.value.click())},[_(D,{name:"fileUp",size:30,stroke:1.5}),c("strong",null,g(r(i)("Drop a template file here")),1),c("span",{innerHTML:r(i)("or <u>choose a file</u> on your computer (.json)")},null,8,Dh),c("input",{ref_key:"fileInput",ref:A,type:"file",accept:".json,application/json",hidden:"",onChange:B[3]||(B[3]=X=>{b(X.target.files[0]),X.target.value=""})},null,544)],34)),U.value?(v(),w("div",Ih,[_(D,{name:"warning",size:15}),c("span",null,g(U.value),1)])):q("",!0),$.value?(v(),w("div",Oh,[c("div",Nh,[_(es,{template:$.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),c("div",Bh,[c("span",Fh,g(r(i)("File")),1),c("div",Vh,g($.value.name),1),c("div",qh,g(r(Ue)("{size} · {paper} · {per} per sheet · {n} element","{size} · {paper} · {per} per sheet · {n} elements",$.value.elements.length,{size:x($.value).size,paper:x($.value).paper,per:x($.value).per})),1),c("div",jh,[c("button",{class:"btn primary",onClick:B[7]||(B[7]=X=>l("pick",$.value))},[_(D,{name:"check",size:15}),ee(g(r(i)("{action} this template",{action:e.pickLabel})),1)]),c("button",{class:"btn",onClick:T},[_(D,{name:"save",size:15}),ee(g(r(i)("Save to My templates")),1)]),c("button",{class:"btn ghost",onClick:B[8]||(B[8]=X=>$.value=null)},g(r(i)("Choose another file")),1)])])])):q("",!0)])),P.value?(v(),Le(Hs,{key:3,title:r(i)("Rename template"),onClose:B[11]||(B[11]=X=>P.value=null)},{footer:Se(()=>[c("button",{class:"btn ghost",onClick:B[10]||(B[10]=X=>P.value=null)},g(r(i)("Cancel")),1),c("button",{class:"btn primary",onClick:V},g(r(i)("Rename")),1)]),default:Se(()=>[$e(c("input",{"onUpdate:modelValue":B[9]||(B[9]=X=>P.value.name=X),class:"input big",autofocus:"",onKeydown:Rt(V,["enter"])},null,544),[[Et,P.value.name]])]),_:1},8,["title"])):q("",!0)]))}},Fu=ze(Uh,[["__scopeId","data-v-23483766"]]),Hh=["title"],Kh={class:"tn"},Wh=["title"],Gh={key:0,class:"menu",tabindex:"-1"},Qh={class:"k"},Jh=["disabled"],Yh={key:0,class:"mnote"},Xh={key:0,class:"hint",style:{"margin-top":"8px"}},Zh={__name:"TemplateMenu",setup(e,{expose:t}){const n=oe(!1),l=oe(null),s=oe(""),o=oe(null),a=j(()=>k.template),u=j(()=>a.value.scope?Jn[a.value.scope]:null),d=j(()=>Du.value);function m(){n.value=!1}function f(){return!Qo.value||confirm(i("The current template has unsaved changes. Continue anyway?"))}async function p(){m(),await Pa()||(l.value="save")}function x(){m(),l.value="saveas"}async function P({name:h,scope:T,groupId:M}){l.value=null,await Ep(h,T,M)}function E(){m(),s.value=a.value.name,l.value="rename"}async function V(){const h=s.value.trim();h&&(a.value.name=h,a.value.id&&pt(a.value.id)&&un(a.value.scope)&&(await bu(a.value.id,h),await Pa()),l.value=null)}async function J(){m();const h=JSON.parse(JSON.stringify(a.value));h.id=null,h.scope=null,h.name=hl(i("{name} (copy)",{name:a.value.name})),vl(h,{asNew:!0}),l.value="saveas"}async function F(){m(),!(!a.value.id||!un(a.value.scope))&&confirm(i("Permanently delete the template “{name}”?",{name:a.value.name}))&&(await yu(a.value.id),a.value.id=null,a.value.scope=null,Qe(i("Template deleted from the library (it stays open, unsaved)")))}function A(){m(),l.value="open"}function $(h){f()&&(vl(h,{asNew:h.scope==="file"}),l.value=null,Qe(i("Template “{name}” opened",{name:h.name})))}function U(){m(),l.value=null,f()&&Ru()}async function G(h){const T=h.target.files?.[0];if(h.target.value="",!!T)try{const M=await wi(T);f()&&Ap(M)}catch(M){Qe(M.message,"error")}}function b(h){(h.ctrlKey||h.metaKey)&&h.key.toLowerCase()==="s"&&(h.preventDefault(),h.shiftKey?x():p())}return t({onKey:b}),(h,T)=>(v(),w("div",{class:"tmenu",onFocusout:T[8]||(T[8]=M=>{M.currentTarget.contains(M.relatedTarget)||(n.value=!1)})},[c("button",{class:ve(["tbtn",{on:n.value}]),title:r(i)("Template: open, save, rename…"),onClick:T[0]||(T[0]=M=>n.value=!n.value)},[_(D,{name:"folder",size:15}),c("span",Kh,g(a.value.name),1),u.value?(v(),w("span",{key:0,class:ve(["sb","b-"+a.value.scope])},g(u.value.badge),3)):q("",!0),r(Qo)?(v(),w("span",{key:1,class:"dot",title:r(i)("Unsaved changes")},null,8,Wh)):q("",!0),_(D,{name:"chevronDown",size:13})],10,Hh),n.value?(v(),w("div",Gh,[c("button",{onClick:p},[_(D,{name:"save",size:15}),ee(g(r(i)("Save")),1),T[9]||(T[9]=c("span",{class:"k"},"Ctrl S",-1))]),c("button",{onClick:x},[_(D,{name:"copy",size:15}),ee(g(r(i)("Save as…")),1),c("span",Qh,g(r(i)("Shift Ctrl S")),1)]),c("button",{onClick:E},[_(D,{name:"edit",size:15}),ee(g(r(i)("Rename…")),1)]),c("button",{onClick:J},[_(D,{name:"copy",size:15}),ee(g(r(i)("Duplicate into my templates…")),1)]),c("button",{disabled:!d.value,onClick:F},[_(D,{name:"trash",size:15}),ee(g(r(i)("Delete from the library")),1)],8,Jh),T[10]||(T[10]=c("hr",null,null,-1)),c("button",{onClick:A},[_(D,{name:"folder",size:15}),ee(g(r(i)("Open a template…")),1)]),c("button",{onClick:U},[_(D,{name:"fileNew",size:15}),ee(g(r(i)("New template")),1)]),T[11]||(T[11]=c("hr",null,null,-1)),c("button",{onClick:T[1]||(T[1]=M=>{m(),o.value.click()})},[_(D,{name:"upload",size:15}),ee(g(r(i)("Load a JSON file…")),1)]),c("button",{onClick:T[2]||(T[2]=M=>{m(),r(Pp)()})},[_(D,{name:"download",size:15}),ee(g(r(i)("Export as a JSON file")),1)]),a.value.scope&&!d.value&&a.value.scope!=="file"?(v(),w("p",Yh,g(r(i)("Read-only shared template: “Save” will create a copy in your templates.")),1)):q("",!0)])):q("",!0),c("input",{ref_key:"fileInput",ref:o,type:"file",accept:".json,application/json",hidden:"",onChange:G},null,544),l.value==="save"||l.value==="saveas"?(v(),Le(ih,{key:1,name:l.value==="save"&&!a.value.id?a.value.name:a.value.scope&&!d.value?r(hl)(a.value.name):a.value.name,title:l.value==="save"?r(i)("Save template"):r(i)("Save as…"),onSave:P,onClose:T[3]||(T[3]=M=>l.value=null)},null,8,["name","title"])):q("",!0),l.value==="rename"?(v(),Le(Hs,{key:2,title:r(i)("Rename template"),onClose:T[6]||(T[6]=M=>l.value=null)},{footer:Se(()=>[c("button",{class:"btn ghost",onClick:T[5]||(T[5]=M=>l.value=null)},g(r(i)("Cancel")),1),c("button",{class:"btn primary",onClick:V},g(r(i)("Rename")),1)]),default:Se(()=>[$e(c("input",{"onUpdate:modelValue":T[4]||(T[4]=M=>s.value=M),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:Rt(V,["enter"])},null,544),[[Et,s.value]]),a.value.scope&&!d.value?(v(),w("p",Xh,g(r(i)("This shared template cannot be edited: the new name will apply to your copy when you save.")),1)):q("",!0)]),_:1},8,["title"])):q("",!0),l.value==="open"?(v(),Le(Hs,{key:3,title:r(i)("Open a template"),wide:"",onClose:T[7]||(T[7]=M=>l.value=null)},{default:Se(()=>[_(Fu,{record:r(We)[0],"selected-id":a.value.id,"pick-label":r(i)("Open"),onPick:$,onCreate:U},null,8,["record","selected-id","pick-label"])]),_:1},8,["title"])):q("",!0)],32))}},eg=ze(Zh,[["__scopeId","data-v-4b939c55"]]),tg=["title"],ng=["checked"],lg={class:"txt"},sg={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(l,s)=>(v(),w("label",{class:"check",title:e.title},[c("input",{type:"checkbox",checked:e.modelValue,onChange:s[0]||(s[0]=o=>n("update:modelValue",o.target.checked))},null,40,ng),s[1]||(s[1]=c("span",{class:"track"},[c("span",{class:"thumb"})],-1)),c("span",lg,[rl(l.$slots,"default",{},()=>[ee(g(e.label),1)])])],8,tg))}},wn=ze(sg,[["__scopeId","data-v-7394cc48"]]),og=["aria-checked","title","onClick"],ig={key:1},ag={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(l,s)=>(v(),w("div",{class:ve(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(v(!0),w(ie,null,xe(e.options,o=>(v(),w("button",{key:String(o.value),type:"button",role:"radio","aria-checked":e.modelValue===o.value,class:ve({on:e.modelValue===o.value}),title:o.title||o.label,onClick:a=>n("update:modelValue",o.value)},[o.icon?(v(),Le(D,{key:0,name:o.icon,size:15},null,8,["name"])):q("",!0),o.label&&!e.iconOnly?(v(),w("span",ig,g(o.label),1)):q("",!0)],10,og))),128))],2))}},Vt=ze(ag,[["__scopeId","data-v-2f45b723"]]),rg=["title"],ug={key:0,class:"adm"},cg={key:0,class:"pop",tabindex:"-1"},dg={class:"ph"},fg={class:"row2"},pg={class:"hint"},mg={__name:"DemoMenu",setup(e){const t=oe(!1),n=[{value:"set",label:i("Set")},{value:"search",label:i("Search")}];return(l,s)=>r(fe)?q("",!0):(v(),w("div",{key:0,class:"demo",onFocusout:s[2]||(s[2]=o=>{o.currentTarget.contains(o.relatedTarget)||(t.value=!1)})},[c("button",{class:ve(["dbtn",{on:t.value,admin:r(sl).admin}]),title:r(i)("Demo settings"),onClick:s[0]||(s[0]=o=>t.value=!t.value)},[_(D,{name:"flask",size:14}),ee(g(r(i)("Demo")),1),r(sl).admin?(v(),w("span",ug,g(r(i)("admin")),1)):q("",!0)],10,rg),t.value?(v(),w("div",cg,[c("div",dg,g(r(i)("Simulation (demo)")),1),c("div",fg,[c("span",null,g(r(i)("Coming from")),1),_(Vt,{"model-value":r(uo).from,options:n,"onUpdate:modelValue":r(Rp)},null,8,["model-value","onUpdate:modelValue"])]),_(wn,{modelValue:r(sl).admin,"onUpdate:modelValue":s[1]||(s[1]=o=>r(sl).admin=o)},{default:Se(()=>[ee(g(r(i)("I am an administrator")),1)]),_:1},8,["modelValue"]),c("p",pg,g(r(i)("The administrator can save, rename or delete shared templates (region, national).")),1)])):q("",!0)],32))}},Vu=ze(mg,[["__scopeId","data-v-828e5fbb"]]),hg={class:"toolbar"},gg=["title"],vg={key:1,class:"sep"},bg={class:"screens"},yg=["title"],_g=["title"],wg=["title"],xg=["title"],kg=["value"],Cg=["title"],Sg=["disabled","title"],Mg=["disabled","title"],Tg=["title"],Pg=["title"],Ag={__name:"Toolbar",setup(e,{expose:t}){const n=oe(null),l=j(()=>fe?ge.ids.length?i("Record from the selection used for the preview (the first 20)"):i("Record from the database used for the preview (the first 10)"):i("Sample record used for the preview")),s=j(()=>ge.ready&&ge.back&&ge.back!==i("Close")?ge.back:i("Back"));function o(){os()}t({onKey:f=>n.value?.onKey(f)});const a=[{value:"label",label:i("Label"),icon:"label",title:i("Edit the label")},{value:"sheet",label:i("Sheet"),icon:"sheet",title:i("Preview of the full sheet")}],u=[{value:"filled",label:i("Filled preview"),icon:"eye",title:i("Show sample values")},{value:"fields",label:i("Fields"),icon:"braces",title:i("Show field names")}];function d(f){k.ui.view=f,f==="sheet"?k.ui.panelTab="sheet":k.ui.panelTab=k.ui.selected.length?"element":"label"}function m(f){const p=We.length;k.ui.record=(k.ui.record+f+p)%p}return(f,p)=>(v(),w("header",hg,[r(fe)?(v(),w("button",{key:0,class:"back",type:"button",title:s.value,onClick:o},[_(D,{name:"arrowLeft",size:15}),ee(g(s.value),1)],8,gg)):q("",!0),r(fe)?(v(),w("span",vg)):q("",!0),p[9]||(p[9]=zd('<div class="brand" data-v-632a7349><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-632a7349><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-632a7349></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-632a7349></path></svg><span class="bname" data-v-632a7349>labelStudio</span></div>',1)),c("nav",bg,[c("button",{class:"scr on",title:r(i)("Template editor")},g(r(i)("Editor")),9,yg),c("button",{class:"scr",title:r(i)("Print labels from a selection"),onClick:p[0]||(p[0]=x=>r(en)("print"))},g(r(i)("Print labels")),9,_g)]),p[10]||(p[10]=c("span",{class:"sep"},null,-1)),_(eg,{ref_key:"menu",ref:n},null,512),p[11]||(p[11]=c("span",{class:"sep"},null,-1)),_(Vt,{"model-value":r(k).ui.view,options:a,"onUpdate:modelValue":d},null,8,["model-value"]),_(Vt,{modelValue:r(k).ui.mode,"onUpdate:modelValue":p[1]||(p[1]=x=>r(k).ui.mode=x),options:u},null,8,["modelValue"]),c("div",{class:"recnav",title:l.value},[c("button",{class:"icon-btn sm",title:r(i)("Previous record"),onClick:p[2]||(p[2]=x=>m(-1))},[_(D,{name:"chevronLeft",size:14})],8,xg),$e(c("select",{"onUpdate:modelValue":p[3]||(p[3]=x=>r(k).ui.record=x),class:"recsel"},[(v(!0),w(ie,null,xe(r(We),(x,P)=>(v(),w("option",{key:P,value:P},g(r(fe)?r(i)("Record {i}/{n} · {title}",{i:P+1,n:r(We).length,title:r(Os)(x)}):r(i)("Sample {i}/{n} · {title}",{i:P+1,n:r(We).length,title:r(Os)(x)})),9,kg))),128))],512),[[nn,r(k).ui.record,void 0,{number:!0}]]),c("button",{class:"icon-btn sm",title:r(i)("Next record"),onClick:p[4]||(p[4]=x=>m(1))},[_(D,{name:"chevronRight",size:14})],8,Cg)],8,wg),p[12]||(p[12]=c("span",{class:"sep"},null,-1)),c("button",{class:"icon-btn",disabled:!r(Vs).canUndo,title:r(i)("Undo (Ctrl Z)"),onClick:p[5]||(p[5]=(...x)=>r(Go)&&r(Go)(...x))},[_(D,{name:"undo"})],8,Sg),c("button",{class:"icon-btn",disabled:!r(Vs).canRedo,title:r(i)("Redo (Shift Ctrl Z)"),onClick:p[6]||(p[6]=(...x)=>r(js)&&r(js)(...x))},[_(D,{name:"redo"})],8,Mg),p[13]||(p[13]=c("span",{class:"spacer"},null,-1)),_(Vu),c("button",{class:"btn",title:r(i)("Print a test sheet with the sample records (Ctrl P)"),onClick:p[7]||(p[7]=(...x)=>r(Zl)&&r(Zl)(...x))},[_(D,{name:"print",size:15}),ee(g(r(i)("Test sheet")),1)],8,Tg),c("button",{class:ve(["icon-btn",{on:r(k).ui.panelOpen}]),title:r(i)("Show / hide properties"),onClick:p[8]||(p[8]=x=>r(k).ui.panelOpen=!r(k).ui.panelOpen)},[_(D,{name:"panel"})],10,Pg)]))}},Eg=ze(Ag,[["__scopeId","data-v-632a7349"]]),$g={class:"palette"},Lg={class:"head"},zg={class:"title"},Rg={class:"count"},Dg=["title"],Ig={class:"search"},Og=["placeholder"],Ng=["title"],Bg={class:"list scroll"},Fg=["onClick"],Vg={class:"gname"},qg={class:"gcount"},jg={class:"fields"},Ug=["title","onDragstart","onDblclick","onKeydown"],Hg={class:"ficon"},Kg={class:"ftext"},Wg={class:"flabel"},Gg={class:"fltxt"},Qg=["aria-label","data-tip"],Jg={class:"fsample"},Yg={class:"grip"},Xg={key:0,class:"none"},Zg={class:"images"},ev={class:"dzh"},tv={key:0,class:"dzerr"},nv={key:1,class:"thumbs"},lv=["title","onDragstart","onDblclick"],sv=["src"],ov={class:"tn"},iv=["title","onClick"],av={class:"foot"},rv={__name:"FieldPalette",setup(e){const t=oe(""),n=oe(!1),l=oe(""),s=oe(null),o=ht({}),a=j(()=>We[k.ui.record]||We[0]),u={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},d=b=>String(b).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),m=j(()=>new Set(k.template.elements.map(b=>b.source).filter(Boolean)));function f(b){const h=b.kind||"text";return h==="line"?i("Horizontal or vertical line"):h==="rect"?i("Frame, coloured background"):h==="barcode"||h==="qr"?a.value?.ct_id??"":Rf(b.key,a.value)}const p=j(()=>{const b=d(t.value.trim());return Ms.value.map(h=>({...h,fields:h.fields.filter(T=>!b||d(T.label).includes(b)||d(f(T)).includes(b)||d(T.key).includes(b))})).filter(h=>h.fields.length)}),x=j(()=>p.value.reduce((b,h)=>b+h.fields.length,0)),P=b=>!!t.value.trim()||!o[b.id];async function E(b){l.value="";for(const h of b){const T=/\.jpe?g$/i.test(h.name);if(h.type!=="image/jpeg"||!T){l.value=i("“{name}”: only the JPEG format is accepted.",{name:h.name});continue}if(h.size>xp){l.value=i("“{name}” is {kb} KB: the maximum is 200 KB.",{name:h.name,kb:Math.round(h.size/1024)});continue}const M=new Uint8Array(await h.slice(0,3).arrayBuffer());if(M[0]!==255||M[1]!==216||M[2]!==255){l.value=i("“{name}” is not a real JPEG file.",{name:h.name});continue}const B=await new Promise((N,re)=>{const Ce=new FileReader;Ce.onload=()=>N(Ce.result),Ce.onerror=re,Ce.readAsDataURL(h)}),X=await new Promise(N=>{const re=new Image;re.onload=()=>N({width:re.naturalWidth,height:re.naturalHeight}),re.onerror=()=>N(null),re.src=B});if(!X){l.value=i("“{name}” cannot be read.",{name:h.name});continue}kp({name:h.name,src:B,...X})}}function V(b){n.value=!1,E([...b.dataTransfer.files||[]])}function J(b){E([...b.target.files||[]]),b.target.value=""}function F(b,h){k.ui.mode="fields",h.dataTransfer.setData("text/x-image",b.id),h.dataTransfer.effectAllowed="copy"}function A(b){zu(b.id)}function $(b,h){k.ui.mode="fields",h.dataTransfer.setData("text/x-field",b.key),h.dataTransfer.setData("text/plain",b.label),h.dataTransfer.effectAllowed="copy"}function U(b){k.ui.mode="fields",k.ui.view!=="label"&&(k.ui.view="label"),Lu(b.key)}function G(){const b=Ms.value.some(h=>!o[h.id]);Ms.value.forEach(h=>{o[h.id]=b})}return(b,h)=>(v(),w("aside",$g,[c("div",Lg,[c("div",zg,[c("span",null,g(r(i)("Fields")),1),c("span",Rg,g(x.value),1),h[7]||(h[7]=c("span",{class:"spacer"},null,-1)),c("button",{class:"icon-btn sm",title:r(i)("Collapse / expand all"),onClick:G},[_(D,{name:"layers",size:14})],8,Dg)]),c("label",Ig,[_(D,{name:"search",size:14}),$e(c("input",{"onUpdate:modelValue":h[0]||(h[0]=T=>t.value=T),placeholder:r(i)("Search for a field or a value"),spellcheck:"false",onKeydown:h[1]||(h[1]=Rt(T=>t.value="",["esc"]))},null,40,Og),[[Et,t.value]]),t.value?(v(),w("button",{key:0,class:"icon-btn sm",title:r(i)("Clear"),onClick:h[2]||(h[2]=T=>t.value="")},[_(D,{name:"x",size:12})],8,Ng)):q("",!0)])]),c("div",Bg,[(v(!0),w(ie,null,xe(p.value,T=>(v(),w("div",{key:T.id,class:"group"},[c("button",{class:"ghead",onClick:M=>o[T.id]=!o[T.id]},[_(D,{name:P(T)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),_(D,{name:T.icon,size:14,class:"gicon"},null,8,["name"]),c("span",Vg,g(T.label),1),c("span",qg,g(T.fields.length),1)],8,Fg),$e(c("ul",jg,[(v(!0),w(ie,null,xe(T.fields,M=>(v(),w("li",{key:M.key,class:"field",draggable:"true",tabindex:"0",title:r(i)("Drag onto the label — double-click or Enter to add at the centre"),onDragstart:B=>$(M,B),onDblclick:B=>U(M),onKeydown:Rt(B=>U(M),["enter"])},[c("span",Hg,[_(D,{name:u[M.kind||"text"],size:13},null,8,["name"])]),c("span",Kg,[c("span",Wg,[c("span",Gg,g(M.label),1),m.value.has(M.key)?(v(),w("span",{key:0,class:"used","aria-label":r(i)("Field already on the label"),"data-tip":r(i)("Field already on the label")},null,8,Qg)):q("",!0)]),c("span",Jg,g(f(M)||"—"),1)]),c("span",Yg,[_(D,{name:"grip",size:14,stroke:2.6})])],40,Ug))),128))],512),[[so,P(T)]])]))),128)),p.value.length?q("",!0):(v(),w("div",Xg,g(r(i)("No field matches “{q}”.",{q:t.value})),1))]),c("div",Zg,[c("div",{class:ve(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:h[3]||(h[3]=wt(T=>n.value=T.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:h[4]||(h[4]=T=>n.value=!1),onDrop:wt(V,["prevent"]),onClick:h[5]||(h[5]=T=>s.value.click()),onKeydown:h[6]||(h[6]=Rt(T=>s.value.click(),["enter"]))},[_(D,{name:"image",size:18}),c("span",null,[c("strong",null,g(r(i)("Drop an image")),1),h[8]||(h[8]=c("br",null,null,-1)),c("span",ev,g(r(i)("JPEG only, 200 KB maximum")),1)]),c("input",{ref_key:"fileInput",ref:s,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:J},null,544)],34),l.value?(v(),w("p",tv,g(l.value),1)):q("",!0),r(k).template.images&&r(k).template.images.length?(v(),w("ul",nv,[(v(!0),w(ie,null,xe(r(k).template.images,T=>(v(),w("li",{key:T.id,draggable:"true",title:r(i)("{name} — drag onto the label",{name:T.name}),onDragstart:M=>F(T,M),onDblclick:M=>A(T)},[c("img",{src:T.src,alt:""},null,8,sv),c("span",ov,g(T.name),1),c("button",{class:"icon-btn sm",title:r(i)("Remove the image (and its occurrences on the label)"),onClick:wt(M=>r(Cp)(T.id),["stop"])},[_(D,{name:"x",size:12})],8,iv)],40,lv))),128))])):q("",!0)]),c("div",av,[_(D,{name:"info",size:13}),c("span",null,g(r(i)("Drag a field onto the label, or double-click to add it at the centre.")),1)])]))}},uv=ze(rv,[["__scopeId","data-v-468ecbe4"]]),cv={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=oe(null),l=oe({w:0,h:0});let s;$t(()=>{s=new ResizeObserver(([a])=>{l.value={w:a.contentRect.width,h:a.contentRect.height}}),s.observe(n.value)}),Ot(()=>s?.disconnect());const o=[1,2,5,10,20,50,100,200,500];return Oc(()=>{const a=n.value,{w:u,h:d}=l.value;if(!a||!u||!d)return;const m=window.devicePixelRatio||1;a.width=Math.round(u*m),a.height=Math.round(d*m);const f=a.getContext("2d");f.setTransform(m,0,0,m,0,0);const p=t.orient==="h",x=p?u:d,P=p?d:u,E=t.scale,V=t.origin;f.fillStyle="#f7f8fa",f.fillRect(0,0,u,d);const J=V,F=V+t.length*E;if(f.fillStyle="#ffffff",p?f.fillRect(J,0,F-J,d):f.fillRect(0,J,u,F-J),t.sel){f.fillStyle="rgba(36, 86, 214, 0.14)";const h=V+t.sel[0]*E,T=V+t.sel[1]*E;p?f.fillRect(h,0,T-h,d):f.fillRect(0,h,u,T-h)}const A=o.find(h=>h*E>=46)||1e3,$=[1,10,100].includes(A)?10:[2,20,200].includes(A)?4:5;let U=A/$;U*E<4&&(U=A/2);const G=Math.floor(-V/E/U)*U,b=(x-V)/E;f.strokeStyle="#a3aab3",f.lineWidth=1,f.fillStyle="#6b737d",f.font="500 9.5px Inter, system-ui, sans-serif",f.textBaseline="top",f.beginPath();for(let h=G;h<=b+U;h+=U){const T=Math.round(h*1e6)/1e6,M=Math.round(V+T*E)+.5,B=Math.abs(T/A-Math.round(T/A))<1e-6,X=!B&&Math.abs(T*2/A-Math.round(T*2/A))<1e-6,N=B?P:X?P*.45:P*.25;if(p?(f.moveTo(M,d),f.lineTo(M,d-N)):(f.moveTo(u,M),f.lineTo(u-N,M)),B){const re=String(Math.round(T));p?f.fillText(re,M+3,2):(f.save(),f.translate(2,M+3),f.rotate(Math.PI/2),f.fillText(re,0,-9),f.restore())}}if(f.stroke(),f.strokeStyle="#d5d9df",f.beginPath(),p?(f.moveTo(0,d-.5),f.lineTo(u,d-.5)):(f.moveTo(u-.5,0),f.lineTo(u-.5,d)),f.stroke(),t.cursor!=null){const h=Math.round(V+t.cursor*E)+.5;f.strokeStyle="#2456d6",f.beginPath(),p?(f.moveTo(h,0),f.lineTo(h,d)):(f.moveTo(0,h),f.lineTo(u,h)),f.stroke()}}),(a,u)=>(v(),w("canvas",{ref_key:"cv",ref:n,class:ve(["ruler",e.orient])},null,2))}},$a=ze(cv,[["__scopeId","data-v-a44b84e0"]]),dv={class:"vfoot"},fv={class:"left"},pv={class:"zoom"},mv=["title"],hv=["title"],gv={key:0,class:"zmenu"},vv=["onMousedown"],bv=["title"],yv=["title"],_v=["title"],wv={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,l=t,s=oe(""),o=()=>{s.value=i("{n}%",{n:Math.round(n.zoom*100)})};Je(()=>n.zoom,o,{immediate:!0});function a(m){const f=parseFloat(String(s.value).replace(",","."));Number.isNaN(f)?o():l("zoom",f/100),m?.target?.blur()}const u=[10,25,50,75,100,150,200,300,400,600,800],d=oe(!1);return(m,f)=>(v(),w("footer",dv,[c("div",fv,[rl(m.$slots,"default",{},void 0)]),c("div",pv,[c("button",{class:"icon-btn sm",title:r(i)("Zoom out (Ctrl −)"),onClick:f[0]||(f[0]=p=>l("step",-1))},[_(D,{name:"zoomOut",size:15})],8,mv),c("div",{class:"zbox",onFocusout:f[3]||(f[3]=p=>d.value=!1)},[$e(c("input",{"onUpdate:modelValue":f[1]||(f[1]=p=>s.value=p),class:"zin",spellcheck:"false",title:r(i)("Zoom (Ctrl + wheel)"),onFocus:f[2]||(f[2]=p=>{p.target.select(),d.value=!0}),onKeydown:Rt(a,["enter"]),onBlur:o},null,40,hv),[[Et,s.value]]),d.value?(v(),w("div",gv,[(v(),w(ie,null,xe(u,p=>c("button",{key:p,class:ve({on:Math.round(e.zoom*100)===p}),onMousedown:wt(x=>{l("zoom",p/100),d.value=!1,x.target.closest(".zbox").querySelector("input").blur()},["prevent"])},g(r(i)("{n}%",{n:p})),43,vv)),64))])):q("",!0)],32),c("button",{class:"icon-btn sm",title:r(i)("Zoom in (Ctrl +)"),onClick:f[4]||(f[4]=p=>l("step",1))},[_(D,{name:"zoomIn",size:15})],8,bv),f[7]||(f[7]=c("span",{class:"sep"},null,-1)),c("button",{class:"btn ghost sm",title:r(i)("Fit to screen (Ctrl 0)"),onClick:f[5]||(f[5]=p=>l("fit"))},[_(D,{name:"fit",size:14}),ee(g(r(i)("Fit")),1)],8,yv),c("button",{class:"btn ghost sm",title:r(i)("100% = actual size (Ctrl 1)"),onClick:f[6]||(f[6]=p=>l("actual"))},[_(D,{name:"actual",size:14}),ee(g(r(i)("Actual size")),1)],8,_v)])]))}},qu=ze(wv,[["__scopeId","data-v-4a0e3964"]]),xv=["title"],kv={class:"ruler-h"},Cv={class:"ruler-v"},Sv=["title","onPointerdown","onPointerenter"],Mv=["onPointerdown"],Tv={class:"dim"},Pv=["title"],Av=["title"],Ev=["title"],$v=["value"],Lv=["title"],zv={class:"coord"},Rv={class:"coord sel"},Dv=["title"],La=56,za=.1,Ra=8,Iv={__name:"LabelCanvas",setup(e){const t=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],n=oe(null),l=oe(null),s=oe({w:800,h:600}),o=oe({x:0,y:0}),a=oe([]),u=oe(null),d=oe(!1),m=oe(!1),f=oe(null),p=j(()=>k.template.label),x=j(()=>k.template.elements),P=j(()=>k.ui.zoom),E=j(()=>yt*P.value),V=j(()=>p.value.width*E.value),J=j(()=>p.value.height*E.value),F=j(()=>Math.max(s.value.w,V.value+La*2)),A=j(()=>Math.max(s.value.h,J.value+La*2)),$=j(()=>Math.round((F.value-V.value)/2)),U=j(()=>Math.round((A.value-J.value)/2)),G=j(()=>We[k.ui.record]||We[0]),b=j(()=>Us(zt.value)),h=j(()=>zt.value.length===1?zt.value[0]:null),T=S=>({left:S.x*E.value+"px",top:S.y*E.value+"px",width:S.w*E.value+"px",height:S.h*E.value+"px"}),M=j(()=>{const S=p.value.safety,R=p.value.width,z=p.value.height;return new Set(x.value.filter(H=>!H.hidden&&S>0&&(H.x<S-.01||H.y<S-.01||H.x+H.w>R-S+.01||H.y+H.h>z-S+.01)).map(H=>H.id))}),B=j(()=>{const R=k.ui.grid.step*E.value,z=10*E.value,H=[],ae=[];return z>=8&&(H.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),ae.push(`${z}px ${z}px`,`${z}px ${z}px`)),R>=6&&(H.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),ae.push(`${R}px ${R}px`,`${R}px ${R}px`)),{backgroundImage:H.join(","),backgroundSize:ae.join(",")}});let X;$t(()=>{X=new ResizeObserver(([R])=>{s.value={w:R.contentRect.width,h:R.contentRect.height}}),X.observe(n.value);const S=n.value.getBoundingClientRect();s.value={w:S.width,h:S.height},Object.assign(Tn,{fit:et,actual:()=>re(1),zoomIn:()=>Ce(1),zoomOut:()=>Ce(-1)}),on(et)}),Ot(()=>{X?.disconnect(),Object.assign(Tn,{fit:null,actual:null,zoomIn:null,zoomOut:null})});function N(){o.value={x:n.value.scrollLeft,y:n.value.scrollTop}}function re(S,R,z){S=zn(S,za,Ra);const H=n.value,ae=H.getBoundingClientRect(),me=R??ae.left+ae.width/2,_e=z??ae.top+ae.height/2,be=(me-ae.left+H.scrollLeft-$.value)/E.value,De=(_e-ae.top+H.scrollTop-U.value)/E.value;k.ui.zoom=S,on(()=>{H.scrollLeft=$.value+be*E.value-(me-ae.left),H.scrollTop=U.value+De*E.value-(_e-ae.top),N()})}function Ce(S){const R=P.value,z=S>0?t.find(H=>H>R+.001):[...t].reverse().find(H=>H<R-.001);re(z??R)}function et(){const S=n.value;if(!S)return;const R=S.getBoundingClientRect(),z=zn(Math.min((R.width-80)/(p.value.width*yt),(R.height-80)/(p.value.height*yt)),za,Ra);k.ui.zoom=Math.round(z*100)/100,on(()=>{S.scrollLeft=(S.scrollWidth-S.clientWidth)/2,S.scrollTop=(S.scrollHeight-S.clientHeight)/2,N()})}let Pe;Je(()=>[p.value.width,p.value.height],()=>{clearTimeout(Pe),Pe=setTimeout(et,250)});function Me(S){if(!(S.ctrlKey||S.metaKey))return;S.preventDefault();const R=Math.exp(-S.deltaY*(S.deltaMode===1?.05:.0022));re(P.value*R,S.clientX,S.clientY)}function we(S){const R=l.value.getBoundingClientRect();return{x:(S.clientX-R.left)/E.value,y:(S.clientY-R.top)/E.value}}function at(S){const R=p.value.width,z=p.value.height,H=p.value.safety,ae=[0,R/2,R],me=[0,z/2,z];H>0&&(ae.push(H,R-H),me.push(H,z-H));for(const _e of x.value)S.has(_e.id)||_e.hidden||(ae.push(_e.x,_e.x+_e.w/2,_e.x+_e.w),me.push(_e.y,_e.y+_e.h/2,_e.y+_e.h));return{xs:ae,ys:me}}function ue(S,R,z){let H=null;for(const ae of S)for(const me of R){const _e=me-ae;Math.abs(_e)<=z&&(!H||Math.abs(_e)<Math.abs(H.d))&&(H={d:_e,t:me})}return H}const ye=S=>Math.round(S/k.ui.grid.step)*k.ui.grid.step;let te=null;function tt(){window.addEventListener("pointermove",Re),window.addEventListener("pointerup",rt),window.addEventListener("pointercancel",rt)}function Z(){window.removeEventListener("pointermove",Re),window.removeEventListener("pointerup",rt),window.removeEventListener("pointercancel",rt)}function L(S,R){if(R.button!==0)return;if(R.stopPropagation(),R.shiftKey||R.ctrlKey||R.metaKey){if($u(S.id),!k.ui.selected.includes(S.id))return}else k.ui.selected.includes(S.id)||(k.ui.selected=[S.id]);k.ui.panelTab="element";const z=zt.value.filter(H=>!H.locked);z.length&&(te={kind:"move",el:S,p0:we(R),moved:!1,shift:R.shiftKey,starts:z.map(H=>({el:H,x:H.x,y:H.y})),bb:Us(z),targets:at(new Set(z.map(H=>H.id)))},Wo(),tt())}function I(S,R){if(R.button!==0||!h.value)return;R.stopPropagation();const z=h.value;te={kind:"resize",el:z,dir:S,p0:we(R),r0:{x:z.x,y:z.y,w:z.w,h:z.h},targets:at(new Set([z.id]))},Wo(),tt()}function de(S){if(S.button!==0)return;const R=we(S);S.shiftKey||S.ctrlKey||S.metaKey||(k.ui.selected=[]),te={kind:"marquee",p0:R,base:[...k.ui.selected],moved:!1},tt()}function ce(S,R,z){if(z)return{v:S,g:null};const H=5/E.value;if(k.ui.smartGuides){const ae=ue([S],R==="x"?te.targets.xs:te.targets.ys,H);if(ae)return{v:ae.t,g:ae.t}}return{v:k.ui.grid.snap?ye(S):S,g:null}}function Re(S){if(!te)return;const R=we(S);if(k.ui.cursor=R,te.kind==="move"){let z=R.x-te.p0.x,H=R.y-te.p0.y;if(!te.moved&&Math.hypot(z,H)*E.value<3)return;te.moved=!0,S.shiftKey&&(Math.abs(z)>Math.abs(H)?H=0:z=0);const ae=te.bb,me={x:ae.x+z,y:ae.y+H},_e=[];if(!S.altKey){const be=5/E.value,De=k.ui.smartGuides?ue([me.x,me.x+ae.w/2,me.x+ae.w],te.targets.xs,be):null;De?(z+=De.d,_e.push({axis:"x",pos:De.t})):k.ui.grid.snap&&(z+=ye(me.x)-me.x);const Ve=k.ui.smartGuides?ue([me.y,me.y+ae.h/2,me.y+ae.h],te.targets.ys,be):null;Ve?(H+=Ve.d,_e.push({axis:"y",pos:Ve.t})):k.ui.grid.snap&&(H+=ye(me.y)-me.y)}for(const be of te.starts)be.el.x=Fe(be.x+z),be.el.y=Fe(be.y+H);a.value=_e}else if(te.kind==="resize"){const{r0:z,dir:H,el:ae}=te,me=R.x-te.p0.x,_e=R.y-te.p0.y;let be=z.x,De=z.y,Ve=z.x+z.w,Ye=z.y+z.h;const wl=[],ot=(Gt,xt)=>(Gt.g!=null&&wl.push({axis:xt,pos:Gt.g}),Gt.v);H.includes("w")&&(be=ot(ce(be+me,"x",S.altKey),"x")),H.includes("e")&&(Ve=ot(ce(Ve+me,"x",S.altKey),"x")),H.includes("n")&&(De=ot(ce(De+_e,"y",S.altKey),"y")),H.includes("s")&&(Ye=ot(ce(Ye+_e,"y",S.altKey),"y"));const _t=ae.type==="line"?.2:1,Zn=ae.type==="line"?.2:1;Ve-be<_t&&(H.includes("w")?be=Ve-_t:Ve=be+_t),Ye-De<Zn&&(H.includes("n")?De=Ye-Zn:Ye=De+Zn);const xl=ae.type==="qr"||(ae.type==="image"?!S.shiftKey:S.shiftKey);if(xl&&H.length===1&&ae.type==="image"){const Gt=z.w/z.h;if(H==="e"||H==="w"){const xt=(Ve-be)/Gt,Nt=z.y+z.h/2;De=Nt-xt/2,Ye=Nt+xt/2}else{const xt=(Ye-De)*Gt,Nt=z.x+z.w/2;be=Nt-xt/2,Ve=Nt+xt/2}}if(xl&&H.length===2){const Gt=z.w/z.h;let xt=Ve-be,Nt=Ye-De;xt/Nt>Gt?Nt=xt/Gt:xt=Nt*Gt,H.includes("w")?be=Ve-xt:Ve=be+xt,H.includes("n")?De=Ye-Nt:Ye=De+Nt}ae.x=Fe(be),ae.y=Fe(De),ae.w=Fe(Ve-be),ae.h=Fe(Ye-De),a.value=wl}else if(te.kind==="marquee"){const z=Math.min(te.p0.x,R.x),H=Math.min(te.p0.y,R.y),ae=Math.abs(R.x-te.p0.x),me=Math.abs(R.y-te.p0.y);if(!te.moved&&Math.hypot(ae,me)*E.value<3)return;te.moved=!0,u.value={x:z,y:H,w:ae,h:me};const _e=x.value.filter(be=>!be.locked&&!be.hidden&&be.x<z+ae&&be.x+be.w>z&&be.y<H+me&&be.y+be.h>H).map(be=>be.id);k.ui.selected=[...new Set([...te.base,..._e])]}}function rt(){te&&(te.kind==="move"&&!te.moved&&!te.shift&&k.ui.selected.length>1&&(k.ui.selected=[te.el.id]),te.kind!=="marquee"&&Au(),te=null,a.value=[],u.value=null,Z())}let y=null;function C(S){(k.ui.spaceDown||S.button===1)&&(S.preventDefault(),S.stopPropagation(),y={x:S.clientX,y:S.clientY,sl:n.value.scrollLeft,st:n.value.scrollTop},m.value=!0,window.addEventListener("pointermove",O),window.addEventListener("pointerup",Y,{once:!0}))}function O(S){n.value.scrollLeft=y.sl-(S.clientX-y.x),n.value.scrollTop=y.st-(S.clientY-y.y)}function Y(){window.removeEventListener("pointermove",O),m.value=!1,y=null}function K(S){l.value&&(k.ui.cursor=we(S))}function Q(S){!S.dataTransfer.types.includes("text/x-field")&&!S.dataTransfer.types.includes("text/x-image")||(S.preventDefault(),S.dataTransfer.dropEffect="copy",d.value=!0,k.ui.cursor=we(S))}function se(S){d.value=!1;const R=we(S),z=S.dataTransfer.getData("text/x-image");if(z){S.preventDefault(),zu(z,R.x,R.y);return}const H=S.dataTransfer.getData("text/x-field");H&&(S.preventDefault(),Lu(H,R.x,R.y))}const le=["nw","n","ne","e","se","s","sw","w"],ne=S=>({left:(S.includes("w")?0:S.includes("e")?100:50)+"%",top:(S.includes("n")?0:S.includes("s")?100:50)+"%"}),W=j(()=>{const S=k.ui.cursor;return S?`X ${Xe(S.x,1)}  Y ${Xe(S.y,1)} mm`:"—"}),pe=[.5,1,2,5];return(S,R)=>(v(),w("div",{class:ve(["canvas",{space:r(k).ui.spaceDown,panning:m.value}])},[c("div",{class:"corner",title:r(i)("Units: millimetres")},"mm",8,xv),c("div",kv,[_($a,{orient:"h",origin:$.value-o.value.x,scale:E.value,length:p.value.width,sel:b.value?[b.value.x,b.value.x+b.value.w]:null,cursor:r(k).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),c("div",Cv,[_($a,{orient:"v",origin:U.value-o.value.y,scale:E.value,length:p.value.height,sel:b.value?[b.value.y,b.value.y+b.value.h]:null,cursor:r(k).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),c("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:N,onWheel:Me,onPointerdownCapture:C,onPointerdown:de,onPointermove:K,onPointerleave:R[1]||(R[1]=z=>r(k).ui.cursor=null),onDragover:Q,onDragleave:R[2]||(R[2]=z=>d.value=!1),onDrop:se},[c("div",{class:"stage",style:Ne({width:F.value+"px",height:A.value+"px"})},[c("div",{ref_key:"layer",ref:l,class:ve(["layer",{dropping:d.value}]),style:Ne({left:$.value+"px",top:U.value+"px",width:V.value+"px",height:J.value+"px"})},[c("div",{class:ve(["paper",{cut:p.value.showCut}]),style:Ne({borderRadius:p.value.radius*E.value+"px"})},null,6),c("div",{class:"scaled",style:Ne({transform:`scale(${P.value})`})},[_(co,{label:p.value,elements:x.value,record:G.value,mode:r(k).ui.mode},null,8,["label","elements","record","mode"])],4),r(k).ui.grid.show?(v(),w("div",{key:0,class:"grid",style:Ne([B.value,{borderRadius:p.value.radius*E.value+"px"}])},null,4)):q("",!0),p.value.showSafety&&p.value.safety>0?(v(),w("div",{key:1,class:"safety",style:Ne({inset:p.value.safety*E.value+"px",borderRadius:Math.max(0,p.value.radius-p.value.safety)*E.value+"px"})},null,4)):q("",!0),(v(!0),w(ie,null,xe(x.value,z=>$e((v(),w("div",{key:z.id,class:ve(["hit",{sel:r(k).ui.selected.includes(z.id),locked:z.locked,warn:M.value.has(z.id),hover:f.value===z.id,thin:z.type==="line"}]),style:Ne(T(z)),title:r(Ns)(z,r(k).template.fields),onPointerdown:H=>L(z,H),onPointerenter:H=>f.value=z.id,onPointerleave:R[0]||(R[0]=H=>f.value=null)},null,46,Sv)),[[so,!z.hidden]])),128)),b.value&&r(zt).length>1?(v(),w("div",{key:2,class:"multi",style:Ne(T(b.value))},null,4)):q("",!0),h.value&&!h.value.locked?(v(),w("div",{key:3,class:"handles",style:Ne(T(h.value))},[(v(),w(ie,null,xe(le,z=>c("span",{key:z,class:ve(["hdl","hdl-"+z]),style:Ne(ne(z)),onPointerdown:H=>I(z,H)},null,46,Mv)),64)),c("span",Tv,g(r(Xe)(h.value.w,1))+" × "+g(r(Xe)(h.value.h,1)),1)],4)):q("",!0),(v(!0),w(ie,null,xe(a.value,(z,H)=>(v(),w("div",{key:H,class:ve(["guide",z.axis]),style:Ne(z.axis==="x"?{left:z.pos*E.value+"px"}:{top:z.pos*E.value+"px"})},null,6))),128)),u.value?(v(),w("div",{key:4,class:"marquee",style:Ne(T(u.value))},null,4)):q("",!0)],6),x.value.length?q("",!0):(v(),w("div",{key:0,class:"empty-hint",style:Ne({top:U.value+J.value+16+"px"})},[_(D,{name:"cursor",size:14}),ee(" "+g(r(i)("Drag a field from the list on the left to place it on the label")),1)],4))],4)],544),_(qu,{class:"foot",zoom:P.value,onZoom:re,onStep:Ce,onFit:et,onActual:R[7]||(R[7]=z=>re(1))},{default:Se(()=>[c("button",{class:ve(["icon-btn sm",{on:r(k).ui.grid.show}]),title:r(i)("Show the grid"),onClick:R[3]||(R[3]=z=>r(k).ui.grid.show=!r(k).ui.grid.show)},[_(D,{name:"grid",size:15})],10,Pv),c("button",{class:ve(["icon-btn sm",{on:r(k).ui.grid.snap}]),title:r(i)("Snap to grid (hold Alt while moving to ignore it)"),onClick:R[4]||(R[4]=z=>r(k).ui.grid.snap=!r(k).ui.grid.snap)},[_(D,{name:"magnet",size:15})],10,Av),$e(c("select",{"onUpdate:modelValue":R[5]||(R[5]=z=>r(k).ui.grid.step=z),class:"step",title:r(i)("Grid step")},[(v(),w(ie,null,xe(pe,z=>c("option",{key:z,value:z},g(r(Xe)(z,1))+" mm",9,$v)),64))],8,Ev),[[nn,r(k).ui.grid.step,void 0,{number:!0}]]),c("button",{class:ve(["icon-btn sm",{on:r(k).ui.smartGuides}]),title:r(i)("Alignment guides"),onClick:R[6]||(R[6]=z=>r(k).ui.smartGuides=!r(k).ui.smartGuides)},[_(D,{name:"guides",size:15})],10,Lv),R[10]||(R[10]=c("span",{class:"sep"},null,-1)),c("span",zv,g(W.value),1),b.value?(v(),w(ie,{key:0},[R[8]||(R[8]=c("span",{class:"sep"},null,-1)),c("span",Rv,g(r(zt).length>1?r(i)("{n} elements · {w} × {h} mm",{n:r(zt).length,w:r(Xe)(b.value.w,1),h:r(Xe)(b.value.h,1)}):`${r(Xe)(b.value.w,1)} × ${r(Xe)(b.value.h,1)} mm`),1)],64)):q("",!0),M.value.size?(v(),w(ie,{key:1},[R[9]||(R[9]=c("span",{class:"sep"},null,-1)),c("span",{class:"warn-chip",title:r(i)("Elements extending beyond the safety margin")},[_(D,{name:"warning",size:13}),ee(" "+g(r(i)("{n} outside the margin",{n:M.value.size})),1)],8,Dv)],64)):q("",!0)]),_:1},8,["zoom"])],2))}},Ov=ze(Iv,[["__scopeId","data-v-b2734870"]]),Nv={class:"pages"},Bv={key:0,class:"empty"},Fv={class:"page-head"},Vv={class:"pname"},qv={class:"muted"},jv={class:"muted"},Uv=["title","onClick"],Hv={key:1,class:"used-tag"},Kv={key:1,class:"more"},Wv={class:"info"},Gv={class:"info"},Qv={class:"info"},Jv={class:"warn-chip"},Lo=12,Yv={__name:"SheetPreview",setup(e){const t=oe(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],l=j(()=>k.template.sheet),s=j(()=>k.template.label),o=j(()=>yn(l.value,s.value)),a=j(()=>is(o.value,l.value,We)),u=j(()=>k.ui.sheetZoom),d=j(()=>yt*u.value),m=j(()=>o.value.paper),f=j(()=>a.value.reduce((b,h)=>b+h.count,0)),p=j(()=>a.value.slice(0,Lo));$t(()=>{Object.assign(Tn,{fit:E,actual:()=>x(1),zoomIn:()=>P(1),zoomOut:()=>P(-1)}),on(E)}),Ot(()=>Object.assign(Tn,{fit:null,actual:null,zoomIn:null,zoomOut:null}));function x(b,h,T){b=zn(b,.1,8);const M=t.value,B=M.getBoundingClientRect(),X=(h??B.left+B.width/2)-B.left,N=(T??B.top+B.height/2)-B.top,re=(M.scrollLeft+X)/M.scrollWidth,Ce=(M.scrollTop+N)/M.scrollHeight;k.ui.sheetZoom=b,on(()=>{M.scrollLeft=re*M.scrollWidth-X,M.scrollTop=Ce*M.scrollHeight-N})}function P(b){const h=u.value,T=b>0?n.find(M=>M>h+.001):[...n].reverse().find(M=>M<h-.001);x(T??h)}function E(){const b=t.value;if(!b)return;const h=b.getBoundingClientRect(),T=Math.min((h.width-96)/(m.value.w*yt),(h.height-110)/(m.value.h*yt));k.ui.sheetZoom=Math.round(zn(T,.1,8)*100)/100,on(()=>{b.scrollTop=0,b.scrollLeft=(b.scrollWidth-b.clientWidth)/2})}function V(b){(b.ctrlKey||b.metaKey)&&(b.preventDefault(),x(u.value*Math.exp(-b.deltaY*(b.deltaMode===1?.05:.0022)),b.clientX,b.clientY))}let J=null;const F=oe(!1);function A(b){(k.ui.spaceDown||b.button===1)&&(b.preventDefault(),J={x:b.clientX,y:b.clientY,sl:t.value.scrollLeft,st:t.value.scrollTop},F.value=!0,window.addEventListener("pointermove",$),window.addEventListener("pointerup",()=>{window.removeEventListener("pointermove",$),F.value=!1},{once:!0}))}function $(b){t.value.scrollLeft=J.sl-(b.clientX-J.x),t.value.scrollTop=J.st-(b.clientY-J.y)}function U(b,h){b!==0||k.ui.spaceDown||(l.value.start=l.value.start===h.index?0:h.index)}const G=b=>b+"mm";return(b,h)=>(v(),w("div",{class:ve(["sheetview",{space:r(k).ui.spaceDown,panning:F.value}])},[c("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:V,onPointerdown:A},[c("div",Nv,[o.value.perPage?q("",!0):(v(),w("div",Bv,[_(D,{name:"warning",size:18}),c("div",null,[c("strong",null,g(r(i)("No label fits on the sheet.")),1),h[1]||(h[1]=c("br",null,null,-1)),ee(" "+g(r(i)("Reduce the margins or the spacing, choose a larger paper, or force the grid.")),1)])])),(v(!0),w(ie,null,xe(p.value,(T,M)=>(v(),w("div",{key:M,class:"page-wrap"},[c("div",Fv,[c("span",Vv,[ee(g(r(i)("Sheet {n}",{n:M+1})),1),c("span",qv," / "+g(a.value.length),1)]),c("span",jv,g(r(Ue)("{n} label","{n} labels",T.count)),1)]),c("div",{class:"page",style:Ne({width:m.value.w*d.value+"px",height:m.value.h*d.value+"px"})},[c("div",{class:"scaled",style:Ne({transform:`scale(${u.value})`,width:G(m.value.w),height:G(m.value.h)})},[c("div",{class:"margins",style:Ne({left:G(l.value.margins.left),top:G(l.value.margins.top),right:G(l.value.margins.right),bottom:G(l.value.margins.bottom)})},null,4),(v(!0),w(ie,null,xe(T.cells,B=>(v(),w("div",{key:B.index,class:ve(["cell",{used:B.used,blank:!B.used&&B.rec===null,out:B.out,first:M===0}]),style:Ne({left:G(B.x),top:G(B.y),width:G(s.value.width),height:G(s.value.height),borderRadius:G(s.value.radius)}),title:M===0?B.used?r(i)("Cell already used — click to start here"):r(i)("Click to start printing at this cell"):"",onClick:X=>U(M,B)},[B.rec!==null?(v(),Le(co,{key:0,label:s.value,elements:r(k).template.elements,record:r(We)[B.rec],mode:r(k).ui.mode,cut:s.value.showCut},null,8,["label","elements","record","mode","cut"])):B.used?(v(),w("span",Hv,g(r(i)("used")),1)):q("",!0)],14,Uv))),128))],4)],4)]))),128)),a.value.length>Lo?(v(),w("div",Kv,g(r(Ue)("+ {n} sheet not shown — it will be printed.","+ {n} sheets not shown — they will be printed.",a.value.length-Lo)),1)):q("",!0)])],544),_(qu,{zoom:u.value,onZoom:x,onStep:P,onFit:E,onActual:h[0]||(h[0]=T=>x(1))},{default:Se(()=>[c("span",Wv,[c("strong",null,g(o.value.cols)+" × "+g(o.value.rows),1),ee(" "+g(r(i)("per sheet")),1)]),h[3]||(h[3]=c("span",{class:"sep"},null,-1)),c("span",Gv,g(r(Ue)("{n} label","{n} labels",f.value))+" · "+g(r(Ue)("{n} sheet","{n} sheets",a.value.length)),1),h[4]||(h[4]=c("span",{class:"sep"},null,-1)),c("span",Qv,g(r(i)("Paper {w} × {h} mm",{w:r(Xe)(m.value.w,1),h:r(Xe)(m.value.h,1)})),1),o.value.overflowX||o.value.overflowY||o.value.outsidePaper?(v(),w(ie,{key:0},[h[2]||(h[2]=c("span",{class:"sep"},null,-1)),c("span",Jv,[_(D,{name:"warning",size:13}),ee(" "+g(r(i)("Overflow")),1)])],64)):q("",!0)]),_:1},8,["zoom"])],2))}},Xv=ze(Yv,[["__scopeId","data-v-fd0edfe6"]]),Da=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],Zv=[{value:300,label:i("300 · Light")},{value:400,label:i("400 · Regular")},{value:500,label:i("500 · Medium")},{value:600,label:i("600 · Semi-bold")},{value:700,label:i("700 · Bold")},{value:800,label:i("800 · Extra-bold")}],e1=["title"],t1=["value","disabled"],n1={key:1,class:"num-unit"},l1={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,l=t,s=F=>F==null||Number.isNaN(F)?"":String(o(F)).replace(".",","),o=F=>Math.round(F*10**n.decimals)/10**n.decimals,a=F=>o(Math.min(n.max,Math.max(n.min,F))),u=F=>{const A=parseFloat(String(F).replace(/\s/g,"").replace(",","."));return Number.isNaN(A)?null:A},d=oe(s(n.modelValue)),m=oe(!1);Je(()=>n.modelValue,F=>{m.value||(d.value=s(F))});function f(F){d.value=F.target.value;const A=u(d.value);A!==null&&A>=n.min&&A<=n.max&&l("update:modelValue",o(A))}function p(){m.value=!1;const F=u(d.value),A=F===null?n.modelValue:a(F);A!==n.modelValue&&l("update:modelValue",A),d.value=s(A)}function x(F){if(F.key==="ArrowUp"||F.key==="ArrowDown"){F.preventDefault();const A=u(d.value)??n.modelValue,$=a(A+(F.key==="ArrowUp"?1:-1)*n.step*(F.shiftKey?10:1));d.value=s($),l("update:modelValue",$)}else F.key==="Enter"?(p(),F.target.blur()):F.key==="Escape"&&(d.value=s(n.modelValue),F.target.blur())}let P=null;function E(F){n.disabled||F.button!==0||(F.preventDefault(),P={x:F.clientX,v:n.modelValue},Wo(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",V),window.addEventListener("pointerup",J,{once:!0}))}function V(F){const A=Math.round((F.clientX-P.x)/3),$=a(P.v+A*n.step*(F.shiftKey?10:1));d.value=s($),l("update:modelValue",$)}function J(){window.removeEventListener("pointermove",V),document.body.style.cursor="",P=null,Au()}return(F,A)=>(v(),w("label",{class:ve(["num",{disabled:e.disabled,focused:m.value}]),title:e.title},[e.label?(v(),w("span",{key:0,class:"num-label",onPointerdown:E},g(e.label),33)):q("",!0),c("input",{value:d.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:f,onFocus:A[0]||(A[0]=$=>{m.value=!0,$.target.select()}),onBlur:p,onKeydown:x},null,40,t1),e.unit?(v(),w("span",n1,g(e.unit),1)):q("",!0)],10,e1))}},Ie=ze(l1,[["__scopeId","data-v-1f865afe"]]),s1={class:"color"},o1=["title"],i1=["value"],a1=["value"],r1=["title"],u1={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,l=t;function s(o){let a=o.target.value.trim();if(!a||a.toLowerCase()===i("None").toLowerCase()){n.allowNone?l("update:modelValue",""):o.target.value=n.modelValue;return}a.startsWith("#")||(a="#"+a),/^#[0-9a-f]{3}$/i.test(a)&&(a="#"+[...a.slice(1)].map(u=>u+u).join("")),/^#[0-9a-f]{6}$/i.test(a)?l("update:modelValue",a.toLowerCase()):o.target.value=n.modelValue||i("None")}return(o,a)=>(v(),w("div",s1,[c("label",{class:ve(["swatch",{none:!e.modelValue}]),title:e.modelValue||r(i)("No colour")},[c("span",{class:"chip",style:Ne({background:e.modelValue||"transparent"})},null,4),c("input",{type:"color",value:e.modelValue||"#ffffff",onInput:a[0]||(a[0]=u=>l("update:modelValue",u.target.value))},null,40,i1)],10,o1),c("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():r(i)("None"),spellcheck:"false",onChange:s,onKeydown:a[1]||(a[1]=Rt(u=>u.target.blur(),["enter"]))},null,40,a1),e.allowNone&&e.modelValue?(v(),w("button",{key:0,type:"button",class:"icon-btn sm",title:r(i)("No colour"),onClick:a[2]||(a[2]=u=>l("update:modelValue",""))},[_(D,{name:"x",size:13})],8,r1)):q("",!0)]))}},jn=ze(u1,[["__scopeId","data-v-18173f9d"]]),c1={class:"sec-head"},d1={class:"sec-actions"},f1={class:"sec-body"},p1={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=oe(!e.collapsed);return(l,s)=>(v(),w("section",{class:ve(["sec",{closed:!n.value}])},[c("header",c1,[c("button",{type:"button",class:"sec-toggle",onClick:s[0]||(s[0]=o=>n.value=!n.value)},[_(D,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),c("span",null,g(e.title),1)]),c("div",d1,[rl(l.$slots,"actions",{},void 0)])]),$e(c("div",f1,[rl(l.$slots,"default",{},void 0)],512),[[so,n.value]])],2))}},lt=ze(p1,[["__scopeId","data-v-b8f05396"]]),m1={class:"layers"},h1=["onDragstart","onDragover","onClick"],g1={class:"nm"},v1=["title","onClick"],b1=["title","onClick"],y1={key:0,class:"hint",style:{padding:"6px 2px"}},_1={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=j(()=>k.template.elements.map((p,x)=>({el:p,i:x})).reverse());function l(p,x){x.shiftKey||x.ctrlKey||x.metaKey?$u(p.id):k.ui.selected=[p.id]}let s=null;const o=oe(null);function a(p,x){s=p,x.dataTransfer.effectAllowed="move",x.dataTransfer.setData("text/x-layer",String(p))}function u(p,x){if(s===null)return;const P=x.currentTarget.getBoundingClientRect();o.value=x.clientY<P.top+P.height/2?p:p+1}function d(){o.value=null}function m(){const p=n.value.length;if(s!==null&&o.value!==null){const x=p-1-s;let P=o.value;x<P&&(P-=1),P!==x&&Tp(s,p-1-P)}s=null,d()}function f(){s=null,d()}return(p,x)=>(v(),Le(lt,{title:r(i)("Layers ({n})",{n:n.value.length})},{default:Se(()=>[c("ul",m1,[(v(!0),w(ie,null,xe(n.value,({el:P,i:E},V)=>(v(),w("li",{key:P.id,class:ve(["layer",{sel:r(k).ui.selected.includes(P.id),hidden:P.hidden,"drop-before":o.value===V,"drop-after":o.value===V+1&&V===n.value.length-1}]),draggable:"true",onDragstart:J=>a(E,J),onDragover:wt(J=>u(V,J),["prevent"]),onDrop:wt(m,["prevent"]),onDragend:f,onClick:J=>l(P,J)},[_(D,{name:t[P.type],size:13,class:"ti"},null,8,["name"]),c("span",g1,g(r(Ns)(P,r(k).template.fields)),1),c("button",{class:ve(["icon-btn sm",{act:P.locked}]),title:P.locked?r(i)("Unlock"):r(i)("Lock"),onClick:wt(J=>P.locked=!P.locked,["stop"])},[_(D,{name:P.locked?"lock":"unlock",size:13},null,8,["name"])],10,v1),c("button",{class:ve(["icon-btn sm",{act:P.hidden}]),title:P.hidden?r(i)("Show"):r(i)("Hide"),onClick:wt(J=>P.hidden=!P.hidden,["stop"])},[_(D,{name:P.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,b1)],42,h1))),128)),n.value.length?q("",!0):(v(),w("li",y1,g(r(i)("The label is empty.")),1))])]),_:1},8,["title"]))}},w1=ze(_1,[["__scopeId","data-v-ce356c78"]]),x1={class:"eprops"},k1={key:0,class:"empty"},C1={class:"empty-ico"},S1={class:"empty-t"},M1={class:"hint"},T1=["innerHTML"],P1={class:"ehead"},A1={class:"eico"},E1={class:"ename"},$1={class:"hint"},L1=["title"],z1=["title"],R1={class:"row"},D1={class:"btn-group"},I1=["title","onClick"],O1={class:"row"},N1={class:"btn-group"},B1=["title","disabled"],F1=["title","disabled"],V1={class:"hint"},q1={class:"g2"},j1={class:"ehead"},U1={class:"eico"},H1={class:"ename"},K1=["title"],W1={class:"hint"},G1=["title"],Q1=["title"],J1={class:"quick"},Y1={class:"btn-group"},X1=["title","onClick"],Z1={class:"btn-group"},eb=["title"],tb=["title"],nb={class:"prow"},lb={class:"lbl"},sb=["label"],ob=["value"],ib=["placeholder"],ab={class:"prow"},rb={class:"lbl"},ub=["placeholder","title"],cb={class:"g2"},db={class:"row"},fb=["title"],pb=["value"],mb={class:"g2"},hb=["title"],gb=["value"],vb={key:0,class:"g2"},bb={class:"row"},yb={class:"row"},_b=["title"],wb=["title"],xb={class:"grow"},kb={key:1,class:"prow"},Cb={class:"lbl"},Sb=["value"],Mb={key:0,class:"row"},Tb={class:"prow"},Pb={class:"lbl"},Ab={class:"hint"},Eb={class:"g2"},$b=["title"],Lb=["value"],zb={class:"prow"},Rb={class:"lbl"},Db={class:"prow"},Ib={class:"lbl"},Ob={class:"prow"},Nb={class:"lbl"},Bb={key:1,class:"hint"},Fb={class:"prow"},Vb={class:"lbl"},qb={class:"g2"},jb={class:"g2"},Ub='<span class="kbd">Ctrl A</span>',Hb={__name:"ElementProps",setup(e){const t=j(()=>zt.value),n=j(()=>t.value.length===1?t.value[0]:null),l=j(()=>n.value?.style),s=j(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),o=j(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),a={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},u=[{value:"contain",label:i("Contain"),title:i("Whole image, proportions kept")},{value:"cover",label:i("Fill"),title:i("Fills the box, proportions kept (crops)")},{value:"stretch",label:i("Stretch"),title:i("Fills the box by distorting the image")}],d=j(()=>{const G=Ms.value.map(M=>({label:M.label,fields:M.fields.filter(B=>!B.kind||["text","date","free"].includes(B.kind))})).filter(M=>M.fields.length),b=new Set(G.flatMap(M=>M.fields.map(B=>B.key))),h=Object.entries(k.template.fields||{}).filter(([M])=>!b.has(M)).map(([M,B])=>({key:M,label:B&&B.label||M})),T=n.value?.source;return T&&!b.has(T)&&!h.some(M=>M.key===T)&&h.push({key:T,label:T}),h.length&&G.unshift({label:i("In this template"),fields:h}),G});function m(){const G=n.value?.source;if(!fe||!fl(G)||k.template.fields[G])return;const b=xi(G);b&&(k.template.fields[G]=b)}const f={text:i("e.g. “OA”, “Dep.”"),barcode:i("e.g. “INV-”"),qr:i("e.g. “https://…”")},p={text:i("Text placed before the value"),barcode:i("Fixed text encoded before the value, in the barcode"),qr:i("Fixed text encoded before the value, for example the start of a web address")},x=[{value:"text",label:i("Text"),icon:"text"},{value:"barcode",label:i("Barcode"),icon:"barcode"},{value:"qr",label:i("QR"),icon:"qr"}],P=[{value:"left",icon:"textLeft",title:i("Align left")},{value:"center",icon:"textCenter",title:i("Centre")},{value:"right",icon:"textRight",title:i("Align right")},{value:"justify",icon:"textJustify",title:i("Justify")}],E=[{value:"top",icon:"vTop",title:i("At the top")},{value:"middle",icon:"vMiddle",title:i("In the middle")},{value:"bottom",icon:"vBottom",title:i("At the bottom")}],V=[{value:"wrap",label:i("Wrap lines")},{value:"nowrap",label:i("One line, truncated")},{value:"shrink",label:i("Shrink to fit (multi-line)")},{value:"shrinkLine",label:i("One line, shrunk to fit")}],J=[{value:"solid",label:i("Solid")},{value:"dashed",label:i("Dashed")},{value:"dotted",label:i("Dotted")}],F=[{m:"left",icon:"alignLeft",t:i("Align left"),tl:i("Align left on the label")},{m:"hcenter",icon:"alignHCenter",t:i("Centre horizontally"),tl:i("Centre horizontally on the label")},{m:"right",icon:"alignRight",t:i("Align right"),tl:i("Align right on the label")},{m:"top",icon:"alignTop",t:i("Align top"),tl:i("Align top on the label")},{m:"vcenter",icon:"alignVCenter",t:i("Centre vertically"),tl:i("Centre vertically on the label")},{m:"bottom",icon:"alignBottom",t:i("Align bottom"),tl:i("Align bottom on the label")}];function A(G){const b=n.value;if(b.type!==G){if(G==="barcode"&&(Object.assign(b.style,{font:"plex-mono",size:Math.min(b.style.size,6),align:"center",padding:0}),b.h=Math.max(b.h,8)),G==="qr"){const h=Math.max(8,Math.min(b.w,b.h,20));b.w=h,b.h=h,b.style.padding=0}G==="text"&&b.source===null&&(b.source="free"),b.type=G}}const $=j(()=>t.value.length>1?Us(t.value):null);function U(G,b){const h=b-$.value[G];t.value.forEach(T=>{T.locked||(T[G]=Fe(T[G]+h))})}return(G,b)=>(v(),w("div",x1,[t.value.length?n.value?(v(),w(ie,{key:2},[c("div",j1,[c("span",U1,[_(D,{name:a[n.value.type],size:15},null,8,["name"])]),c("div",H1,[c("strong",{title:r(Ns)(n.value,r(k).template.fields)},g(r(Ns)(n.value,r(k).template.fields)),9,K1),c("span",W1,g({text:r(i)("Text box"),barcode:r(i)("Barcode"),qr:r(i)("QR code"),line:r(i)("Line"),rect:r(i)("Rectangle"),image:r(i)("Image")}[n.value.type]),1)]),c("button",{class:"icon-btn",title:r(i)("Duplicate (Ctrl D)"),onClick:b[6]||(b[6]=(...h)=>r(zl)&&r(zl)(...h))},[_(D,{name:"copy",size:15})],8,G1),c("button",{class:"icon-btn danger",title:r(i)("Delete (Del)"),onClick:b[7]||(b[7]=(...h)=>r(Ll)&&r(Ll)(...h))},[_(D,{name:"trash",size:15})],8,Q1)]),c("div",J1,[c("div",Y1,[(v(),w(ie,null,xe(F,h=>c("button",{key:h.m,class:"icon-btn",title:h.tl,onClick:T=>r(ka)(h.m)},[_(D,{name:h.icon,size:15},null,8,["name"])],8,X1)),64))]),c("div",Z1,[c("button",{class:"icon-btn",title:r(i)("Bring to front"),onClick:b[8]||(b[8]=h=>r(Sa)("front"))},[_(D,{name:"front",size:15})],8,eb),c("button",{class:"icon-btn",title:r(i)("Send to back"),onClick:b[9]||(b[9]=h=>r(Sa)("back"))},[_(D,{name:"back",size:15})],8,tb)])]),s.value?(v(),Le(lt,{key:0,title:r(i)("Content")},{default:Se(()=>[c("div",nb,[c("span",lb,g(r(i)("Source")),1),$e(c("select",{"onUpdate:modelValue":b[10]||(b[10]=h=>n.value.source=h),class:"select",onChange:m},[(v(!0),w(ie,null,xe(d.value,h=>(v(),w("optgroup",{key:h.label,label:h.label},[(v(!0),w(ie,null,xe(h.fields,T=>(v(),w("option",{key:T.key,value:T.key},g(T.label),9,ob))),128))],8,sb))),128))],544),[[nn,n.value.source]])]),n.value.source==="free"?$e((v(),w("textarea",{key:0,"onUpdate:modelValue":b[11]||(b[11]=h=>n.value.text=h),class:"textarea",rows:"2",placeholder:r(i)("Enter the text")},null,8,ib)),[[Et,n.value.text]]):q("",!0),c("div",ab,[c("span",rb,g(r(i)("Prefix")),1),$e(c("input",{"onUpdate:modelValue":b[12]||(b[12]=h=>n.value.prefix=h),class:"input",placeholder:f[n.value.type],title:p[n.value.type],spellcheck:"false"},null,8,ub),[[Et,n.value.prefix]])]),_(Vt,{"model-value":n.value.type,options:x,stretch:"",title:r(i)("Rendering"),"onUpdate:modelValue":A},null,8,["model-value","title"])]),_:1},8,["title"])):q("",!0),_(lt,{title:r(i)("Position and size")},{default:Se(()=>[c("div",cb,[_(Ie,{modelValue:n.value.x,"onUpdate:modelValue":b[13]||(b[13]=h=>n.value.x=h),label:"X",unit:"mm",step:.5,title:r(i)("Horizontal position")},null,8,["modelValue","title"]),_(Ie,{modelValue:n.value.y,"onUpdate:modelValue":b[14]||(b[14]=h=>n.value.y=h),label:"Y",unit:"mm",step:.5,title:r(i)("Vertical position")},null,8,["modelValue","title"]),_(Ie,{modelValue:n.value.w,"onUpdate:modelValue":b[15]||(b[15]=h=>n.value.w=h),label:r(i)("W"),unit:"mm",step:.5,min:.2,title:r(i)("Width")},null,8,["modelValue","label","title"]),_(Ie,{modelValue:n.value.h,"onUpdate:modelValue":b[16]||(b[16]=h=>n.value.h=h),label:r(i)("H"),unit:"mm",step:.5,min:.2,title:r(i)("Height")},null,8,["modelValue","label","title"])]),c("div",db,[_(wn,{modelValue:n.value.locked,"onUpdate:modelValue":b[17]||(b[17]=h=>n.value.locked=h)},{default:Se(()=>[ee(g(r(i)("Lock")),1)]),_:1},8,["modelValue"]),b[43]||(b[43]=c("span",{class:"spacer"},null,-1)),_(wn,{modelValue:n.value.hidden,"onUpdate:modelValue":b[18]||(b[18]=h=>n.value.hidden=h)},{default:Se(()=>[ee(g(r(i)("Hide")),1)]),_:1},8,["modelValue"])])]),_:1},8,["title"]),o.value?(v(),Le(lt,{key:1,title:n.value.type==="barcode"?r(i)("Text under the code"):r(i)("Typography")},{default:Se(()=>[$e(c("select",{"onUpdate:modelValue":b[19]||(b[19]=h=>l.value.font=h),class:"select",title:r(i)("Font"),style:Ne({fontFamily:r(Da).find(h=>h.id===l.value.font)?.css})},[(v(!0),w(ie,null,xe(r(Da),h=>(v(),w("option",{key:h.id,value:h.id},g(h.label),9,pb))),128))],12,fb),[[nn,l.value.font]]),c("div",mb,[_(Ie,{modelValue:l.value.size,"onUpdate:modelValue":b[20]||(b[20]=h=>l.value.size=h),label:r(i)("Size"),unit:"pt",step:.5,min:2,max:400,decimals:2,title:r(i)("Size in points")},null,8,["modelValue","label","title"]),$e(c("select",{"onUpdate:modelValue":b[21]||(b[21]=h=>l.value.weight=h),class:"select",title:r(i)("Weight")},[(v(!0),w(ie,null,xe(r(Zv),h=>(v(),w("option",{key:h.value,value:h.value},g(h.label),9,gb))),128))],8,hb),[[nn,l.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(v(),w("div",vb,[_(Ie,{modelValue:l.value.lineHeight,"onUpdate:modelValue":b[22]||(b[22]=h=>l.value.lineHeight=h),label:r(i)("Lead."),step:.05,min:.6,max:3,title:r(i)("Leading (multiple of the font size)")},null,8,["modelValue","label","title"]),_(Ie,{modelValue:l.value.letterSpacing,"onUpdate:modelValue":b[23]||(b[23]=h=>l.value.letterSpacing=h),label:r(i)("Track."),unit:"pt",step:.1,min:-2,max:10,title:r(i)("Tracking (letter spacing)")},null,8,["modelValue","label","title"])])):q("",!0),c("div",bb,[_(Vt,{modelValue:l.value.align,"onUpdate:modelValue":b[24]||(b[24]=h=>l.value.align=h),options:n.value.type==="text"?P:P.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(v(),Le(Vt,{key:0,modelValue:l.value.valign,"onUpdate:modelValue":b[25]||(b[25]=h=>l.value.valign=h),options:E,"icon-only":""},null,8,["modelValue"])):q("",!0)]),c("div",yb,[c("button",{class:ve(["icon-btn",{on:l.value.italic}]),title:r(i)("Italic"),onClick:b[26]||(b[26]=h=>l.value.italic=!l.value.italic)},[_(D,{name:"italic",size:15})],10,_b),n.value.type==="text"?(v(),w("button",{key:0,class:ve(["icon-btn",{on:l.value.uppercase}]),title:r(i)("Uppercase"),onClick:b[27]||(b[27]=h=>l.value.uppercase=!l.value.uppercase)},[_(D,{name:"caseUpper",size:15})],10,wb)):q("",!0),c("div",xb,[_(jn,{modelValue:l.value.color,"onUpdate:modelValue":b[28]||(b[28]=h=>l.value.color=h)},null,8,["modelValue"])])]),n.value.type==="text"?(v(),w("div",kb,[c("span",Cb,g(r(i)("Overflow")),1),$e(c("select",{"onUpdate:modelValue":b[29]||(b[29]=h=>l.value.fit=h),class:"select"},[(v(),w(ie,null,xe(V,h=>c("option",{key:h.value,value:h.value},g(h.label),9,Sb)),64))],512),[[nn,l.value.fit]])])):q("",!0)]),_:1},8,["title"])):q("",!0),n.value.type==="barcode"||n.value.type==="qr"?(v(),Le(lt,{key:2,title:r(i)("Code")},{default:Se(()=>[n.value.type==="barcode"?(v(),w("div",Mb,[_(wn,{modelValue:n.value.code.showText,"onUpdate:modelValue":b[30]||(b[30]=h=>n.value.code.showText=h)},{default:Se(()=>[ee(g(r(i)("Show the value under the code")),1)]),_:1},8,["modelValue"])])):q("",!0),c("div",Tb,[c("span",Pb,g(r(i)("Colour")),1),_(jn,{modelValue:l.value.color,"onUpdate:modelValue":b[31]||(b[31]=h=>l.value.color=h)},null,8,["modelValue"])]),c("p",Ab,g(r(i)("Simulated rendering: stable pattern derived from the value, not readable by a scanner.")),1)]),_:1},8,["title"])):q("",!0),n.value.type==="line"||n.value.type==="rect"?(v(),Le(lt,{key:3,title:r(i)("Stroke")},{default:Se(()=>[c("div",Eb,[_(Ie,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":b[32]||(b[32]=h=>n.value.shape.strokeWidth=h),label:r(i)("Thick."),unit:"mm",step:.05,min:0,max:20,title:r(i)("Stroke thickness")},null,8,["modelValue","label","title"]),$e(c("select",{"onUpdate:modelValue":b[33]||(b[33]=h=>n.value.shape.dash=h),class:"select",title:r(i)("Stroke style")},[(v(),w(ie,null,xe(J,h=>c("option",{key:h.value,value:h.value},g(h.label),9,Lb)),64))],8,$b),[[nn,n.value.shape.dash]])]),c("div",zb,[c("span",Rb,g(r(i)("Colour")),1),_(jn,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":b[34]||(b[34]=h=>n.value.shape.strokeColor=h)},null,8,["modelValue"])]),n.value.type==="rect"?(v(),w(ie,{key:0},[c("div",Db,[c("span",Ib,g(r(i)("Background")),1),_(jn,{modelValue:n.value.shape.fill,"onUpdate:modelValue":b[35]||(b[35]=h=>n.value.shape.fill=h),"allow-none":""},null,8,["modelValue"])]),c("div",Ob,[c("span",Nb,g(r(i)("Corners")),1),_(Ie,{modelValue:l.value.radius,"onUpdate:modelValue":b[36]||(b[36]=h=>l.value.radius=h),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):q("",!0),n.value.type==="line"?(v(),w("p",Bb,g(r(i)("The line follows the longer side of its box: horizontal if the box is wider than it is tall.")),1)):q("",!0)]),_:1},8,["title"])):q("",!0),n.value.type==="image"?(v(),Le(lt,{key:4,title:r(i)("Image")},{default:Se(()=>[_(Vt,{modelValue:n.value.fit,"onUpdate:modelValue":b[37]||(b[37]=h=>n.value.fit=h),options:u,stretch:"",title:r(i)("Image fit")},null,8,["modelValue","title"])]),_:1},8,["title"])):q("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(v(),Le(lt,{key:5,title:r(i)("Box")},{default:Se(()=>[c("div",Fb,[c("span",Vb,g(r(i)("Background")),1),_(jn,{modelValue:l.value.bg,"onUpdate:modelValue":b[38]||(b[38]=h=>l.value.bg=h),"allow-none":""},null,8,["modelValue"])]),c("div",qb,[_(Ie,{modelValue:l.value.padding,"onUpdate:modelValue":b[39]||(b[39]=h=>l.value.padding=h),label:r(i)("Padding"),unit:"mm",step:.1,min:0,max:50,title:r(i)("Inner padding")},null,8,["modelValue","label","title"]),_(Ie,{modelValue:l.value.radius,"onUpdate:modelValue":b[40]||(b[40]=h=>l.value.radius=h),label:r(i)("Corners"),unit:"mm",step:.5,min:0,title:r(i)("Corner radius")},null,8,["modelValue","label","title"])]),c("div",jb,[_(Ie,{modelValue:l.value.borderWidth,"onUpdate:modelValue":b[41]||(b[41]=h=>l.value.borderWidth=h),label:r(i)("Border"),unit:"mm",step:.05,min:0,max:10,title:r(i)("Border thickness")},null,8,["modelValue","label","title"]),_(jn,{modelValue:l.value.borderColor,"onUpdate:modelValue":b[42]||(b[42]=h=>l.value.borderColor=h)},null,8,["modelValue"])])]),_:1},8,["title"])):q("",!0)],64)):(v(),w(ie,{key:1},[c("div",P1,[c("span",A1,[_(D,{name:"layers",size:15})]),c("div",E1,[c("strong",null,g(r(i)("{n} elements",{n:t.value.length})),1),c("span",$1,g(r(i)("Multiple selection")),1)]),c("button",{class:"icon-btn",title:r(i)("Duplicate (Ctrl D)"),onClick:b[0]||(b[0]=(...h)=>r(zl)&&r(zl)(...h))},[_(D,{name:"copy",size:15})],8,L1),c("button",{class:"icon-btn danger",title:r(i)("Delete (Del)"),onClick:b[1]||(b[1]=(...h)=>r(Ll)&&r(Ll)(...h))},[_(D,{name:"trash",size:15})],8,z1)]),_(lt,{title:r(i)("Align and distribute")},{default:Se(()=>[c("div",R1,[c("div",D1,[(v(),w(ie,null,xe(F,h=>c("button",{key:h.m,class:"icon-btn",title:h.t,onClick:T=>r(ka)(h.m)},[_(D,{name:h.icon,size:15},null,8,["name"])],8,I1)),64))])]),c("div",O1,[c("div",N1,[c("button",{class:"icon-btn",title:r(i)("Distribute horizontally (3 elements or more)"),disabled:t.value.length<3,onClick:b[2]||(b[2]=h=>r(Ca)("x"))},[_(D,{name:"distributeH",size:15})],8,B1),c("button",{class:"icon-btn",title:r(i)("Distribute vertically (3 elements or more)"),disabled:t.value.length<3,onClick:b[3]||(b[3]=h=>r(Ca)("y"))},[_(D,{name:"distributeV",size:15})],8,F1)]),c("span",V1,g(r(i)("Aligned to the bounds of the selection")),1)])]),_:1},8,["title"]),_(lt,{title:r(i)("Position")},{default:Se(()=>[c("div",q1,[_(Ie,{label:"X",unit:"mm","model-value":r(Fe)($.value.x),"onUpdate:modelValue":b[4]||(b[4]=h=>U("x",h))},null,8,["model-value"]),_(Ie,{label:"Y",unit:"mm","model-value":r(Fe)($.value.y),"onUpdate:modelValue":b[5]||(b[5]=h=>U("y",h))},null,8,["model-value"])])]),_:1},8,["title"])],64)):(v(),w("div",k1,[c("div",C1,[_(D,{name:"cursor",size:20})]),c("div",S1,g(r(i)("No element selected")),1),c("div",M1,[ee(g(r(i)("Click an element on the label, or draw a frame to select several."))+" ",1),c("span",{innerHTML:r(i)("{key} selects everything.",{key:Ub})},null,8,T1)])])),_(w1)]))}},Kb=ze(Hb,[["__scopeId","data-v-b02768ec"]]),Wb={class:"prow"},Gb={class:"lbl"},Qb={class:"prow"},Jb={class:"lbl"},Yb=["value"],Xb={value:"",disabled:""},Zb=["value"],e0={class:"size-row"},t0=["title"],n0={class:"hint"},l0={class:"prow"},s0={class:"lbl"},o0={class:"prow"},i0={class:"lbl"},a0={class:"prow"},r0={class:"lbl"},u0={key:0,class:"note warn"},c0={key:1,class:"hint"},d0={__name:"LabelProps",setup(e){const t=j(()=>k.template.label),n=j(()=>bs.find(u=>Math.abs(u.w-t.value.width)<.01&&Math.abs(u.h-t.value.height)<.01)?.id||""),l=j(()=>bs.find(u=>Math.abs(u.h-t.value.width)<.01&&Math.abs(u.w-t.value.height)<.01));function s(u){const d=bs.find(m=>m.id===u);d&&Ma(d.w,d.h)}function o(){Ma(t.value.height,t.value.width)}const a=j(()=>{const u=t.value.safety;return k.template.elements.filter(d=>!d.hidden&&(d.x<u-.01||d.y<u-.01||d.x+d.w>t.value.width-u+.01||d.y+d.h>t.value.height-u+.01)).length});return(u,d)=>(v(),w("div",null,[_(lt,{title:r(i)("Template")},{default:Se(()=>[c("div",Wb,[c("span",Gb,g(r(i)("Name")),1),$e(c("input",{"onUpdate:modelValue":d[0]||(d[0]=m=>r(k).template.name=m),class:"input",spellcheck:"false"},null,512),[[Et,r(k).template.name]])])]),_:1},8,["title"]),_(lt,{title:r(i)("Label size")},{default:Se(()=>[c("div",Qb,[c("span",Jb,g(r(i)("Preset")),1),c("select",{class:"select",value:n.value,onChange:d[1]||(d[1]=m=>s(m.target.value))},[c("option",Xb,g(l.value?r(i)("{name} (rotated)",{name:l.value.label}):r(i)("Custom size")),1),(v(!0),w(ie,null,xe(r(bs),m=>(v(),w("option",{key:m.id,value:m.id},g(m.label),9,Zb))),128))],40,Yb)]),c("div",e0,[_(Ie,{"model-value":t.value.width,label:r(i)("W"),unit:"mm",step:1,min:r(Eo),max:r($o),title:r(i)("Width"),"onUpdate:modelValue":d[2]||(d[2]=m=>t.value.width=m)},null,8,["model-value","label","min","max","title"]),c("button",{class:"icon-btn",title:r(i)("Swap width and height"),onClick:o},[_(D,{name:"swap",size:15})],8,t0),_(Ie,{"model-value":t.value.height,label:r(i)("H"),unit:"mm",step:1,min:r(Eo),max:r($o),title:r(i)("Height"),"onUpdate:modelValue":d[3]||(d[3]=m=>t.value.height=m)},null,8,["model-value","label","min","max","title"])]),c("p",n0,g(r(i)("From {min} to {max} mm (full A3 page).",{min:r(Eo),max:r($o)})),1)]),_:1},8,["title"]),_(lt,{title:r(i)("Appearance")},{default:Se(()=>[c("div",l0,[c("span",s0,g(r(i)("Background")),1),_(jn,{modelValue:t.value.bg,"onUpdate:modelValue":d[4]||(d[4]=m=>t.value.bg=m)},null,8,["modelValue"])]),c("div",o0,[c("span",i0,g(r(i)("Rounded corners")),1),_(Ie,{modelValue:t.value.radius,"onUpdate:modelValue":d[5]||(d[5]=m=>t.value.radius=m),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),_(wn,{modelValue:t.value.showCut,"onUpdate:modelValue":d[6]||(d[6]=m=>t.value.showCut=m)},{default:Se(()=>[ee(g(r(i)("Show the cut border")),1)]),_:1},8,["modelValue"])]),_:1},8,["title"]),_(lt,{title:r(i)("Safety margin")},{default:Se(()=>[c("div",a0,[c("span",r0,g(r(i)("Margin")),1),_(Ie,{modelValue:t.value.safety,"onUpdate:modelValue":d[7]||(d[7]=m=>t.value.safety=m),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),_(wn,{modelValue:t.value.showSafety,"onUpdate:modelValue":d[8]||(d[8]=m=>t.value.showSafety=m)},{default:Se(()=>[ee(g(r(i)("Show the margin (dotted line)")),1)]),_:1},8,["modelValue"]),a.value?(v(),w("div",u0,[_(D,{name:"warning",size:14}),c("span",null,g(r(Ue)("{n} element extends beyond the safety margin; trimming may crop it.","{n} elements extend beyond the safety margin; trimming may crop them.",a.value)),1)])):(v(),w("p",c0,g(r(i)("Inner area where content is safe from cutting tolerances.")),1))]),_:1},8,["title"])]))}},f0=ze(d0,[["__scopeId","data-v-7f696794"]]),p0={key:0,class:"g2"},m0={class:"g2"},h0=["title"],g0={class:"g2"},v0={class:"g2"},b0={class:"summary"},y0={class:"big"},_0={class:"hint"},w0={key:0,class:"note warn"},x0={key:1,class:"note warn"},k0={class:"g2"},C0={class:"hint"},S0={class:"row"},M0={class:"recs"},T0={class:"rec"},P0=["checked","onChange"],A0={class:"rnum"},E0=["title"],$0={key:0,class:"rid"},L0={class:"hint"},z0={class:"print-box"},R0=["innerHTML"],D0=["disabled"],I0={class:"hint"},O0={__name:"SheetProps",setup(e){const t=j(()=>k.template.sheet),n=j(()=>k.template.label),l=j(()=>yn(t.value,n.value)),s=j(()=>is(l.value,t.value,We)),o=j(()=>s.value.reduce((F,A)=>F+A.count,0)),a=j(()=>du(t.value,We)),u=[...Si.map(F=>({value:F.id,label:F.id})),{value:"custom",label:i("Custom")}],d=[{value:"portrait",label:i("Portrait"),icon:"portrait"},{value:"landscape",label:i("Landscape"),icon:"landscape"}],m=[{value:"successive",label:i("In sequence"),title:i("Records one after another, each repeated by the number of copies")},{value:"page",label:i("One sheet per record"),title:i("Each record fills a whole sheet")}];function f(F){F&&(t.value.cols=Math.max(1,l.value.cols),t.value.rows=Math.max(1,l.value.rows)),t.value.force=F}function p(){const F=l.value.paper,A=t.value.margins,$=l.value.usedW,U=l.value.usedH;A.left=A.right=Fe(Math.max(0,(F.w-$)/2)),A.top=A.bottom=Fe(Math.max(0,(F.h-U)/2))}function x(F){const A=new Set(a.value);A.has(F)?A.delete(F):A.add(F);const $=We.map((U,G)=>G).filter(U=>A.has(U));t.value.records=$.length===We.length?null:$}function P(F){t.value.records=F?null:[]}const E=j(()=>l.value.outsidePaper?i("Some labels fall outside the paper (in red in the preview)."):l.value.overflowX&&l.value.overflowY?i("The grid overflows the margins in width and in height."):l.value.overflowX?i("The grid overflows the margins in width."):i("The grid overflows the margins in height.")),V=j(()=>{const F={w:Xe(l.value.usedW,1),h:Xe(l.value.usedH,1),aw:Xe(l.value.availW,1),ah:Xe(l.value.availH,1)};return t.value.force?i("Footprint {w} × {h} mm of {aw} × {ah} mm usable",F):i("Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically",F)}),J=j(()=>i("{labels} on {sheets}",{labels:Ue("<strong>{n}</strong> label","<strong>{n}</strong> labels",o.value),sheets:Ue("<strong>{n}</strong> sheet","<strong>{n}</strong> sheets",s.value.length)}));return(F,A)=>(v(),w("div",null,[_(lt,{title:r(i)("Paper")},{default:Se(()=>[_(Vt,{modelValue:t.value.paper,"onUpdate:modelValue":A[0]||(A[0]=$=>t.value.paper=$),options:u,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(v(),w("div",p0,[_(Ie,{modelValue:t.value.custom.w,"onUpdate:modelValue":A[1]||(A[1]=$=>t.value.custom.w=$),label:r(i)("W"),unit:"mm",step:1,min:20,max:1e3,title:r(i)("Paper width")},null,8,["modelValue","label","title"]),_(Ie,{modelValue:t.value.custom.h,"onUpdate:modelValue":A[2]||(A[2]=$=>t.value.custom.h=$),label:r(i)("H"),unit:"mm",step:1,min:20,max:1e3,title:r(i)("Paper height")},null,8,["modelValue","label","title"])])):q("",!0),_(Vt,{modelValue:t.value.orientation,"onUpdate:modelValue":A[3]||(A[3]=$=>t.value.orientation=$),options:d,stretch:""},null,8,["modelValue"]),_(wn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":A[4]||(A[4]=$=>t.value.allowPaperChange=$),title:r(i)("The “Print labels” screen will then offer A5, A4 or A3")},{default:Se(()=>[ee(g(r(i)("Allow choosing the paper when printing")),1)]),_:1},8,["modelValue","title"])]),_:1},8,["title"]),_(lt,{title:r(i)("Sheet margins")},{default:Se(()=>[c("div",m0,[_(Ie,{modelValue:t.value.margins.top,"onUpdate:modelValue":A[5]||(A[5]=$=>t.value.margins.top=$),label:r(i)("Top"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),_(Ie,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":A[6]||(A[6]=$=>t.value.margins.bottom=$),label:r(i)("Bottom"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),_(Ie,{modelValue:t.value.margins.left,"onUpdate:modelValue":A[7]||(A[7]=$=>t.value.margins.left=$),label:r(i)("Left"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),_(Ie,{modelValue:t.value.margins.right,"onUpdate:modelValue":A[8]||(A[8]=$=>t.value.margins.right=$),label:r(i)("Right"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"])]),c("button",{class:"btn ghost small",title:r(i)("Even out the margins to centre the grid of labels"),onClick:p},[_(D,{name:"center",size:14}),ee(" "+g(r(i)("Centre the grid on the page")),1)],8,h0)]),_:1},8,["title"]),_(lt,{title:r(i)("Spacing")},{default:Se(()=>[c("div",g0,[_(Ie,{modelValue:t.value.gap.h,"onUpdate:modelValue":A[9]||(A[9]=$=>t.value.gap.h=$),label:r(i)("Horiz."),unit:"mm",step:.5,min:0,title:r(i)("Space between columns")},null,8,["modelValue","label","title"]),_(Ie,{modelValue:t.value.gap.v,"onUpdate:modelValue":A[10]||(A[10]=$=>t.value.gap.v=$),label:r(i)("Vert."),unit:"mm",step:.5,min:0,title:r(i)("Space between rows")},null,8,["modelValue","label","title"])])]),_:1},8,["title"]),_(lt,{title:r(i)("Grid")},{default:Se(()=>[_(wn,{"model-value":t.value.force,"onUpdate:modelValue":f},{default:Se(()=>[ee(g(r(i)("Force the number of columns and rows")),1)]),_:1},8,["model-value"]),c("div",v0,[_(Ie,{"model-value":t.value.force?t.value.cols:l.value.autoCols,label:r(i)("Cols"),step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":A[11]||(A[11]=$=>t.value.cols=$)},null,8,["model-value","label","disabled"]),_(Ie,{"model-value":t.value.force?t.value.rows:l.value.autoRows,label:r(i)("Rows"),step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":A[12]||(A[12]=$=>t.value.rows=$)},null,8,["model-value","label","disabled"])]),c("div",b0,[c("div",y0,[ee(g(l.value.cols)+" × "+g(l.value.rows)+" ",1),c("span",null,g(r(i)("= {n} labels per sheet",{n:l.value.perPage})),1)]),c("div",_0,g(V.value),1)]),l.value.overflowX||l.value.overflowY||l.value.outsidePaper?(v(),w("div",w0,[_(D,{name:"warning",size:14}),c("span",null,g(E.value)+" "+g(r(i)("Reduce the grid, the margins or the spacing.")),1)])):l.value.perPage?q("",!0):(v(),w("div",x0,[_(D,{name:"warning",size:14}),c("span",null,g(r(i)("No label fits in the usable area.")),1)]))]),_:1},8,["title"]),_(lt,{title:r(i)("Fill order")},{default:Se(()=>[_(Vt,{modelValue:t.value.fill,"onUpdate:modelValue":A[13]||(A[13]=$=>t.value.fill=$),options:m,stretch:""},null,8,["modelValue"]),c("div",k0,[_(Ie,{modelValue:t.value.copies,"onUpdate:modelValue":A[14]||(A[14]=$=>t.value.copies=$),label:r(i)("Copies"),step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:r(i)("Number of labels per record")},null,8,["modelValue","label","disabled","title"]),_(Ie,{"model-value":t.value.start+1,label:r(i)("1st cell"),step:1,min:1,max:Math.max(1,l.value.perPage),decimals:0,title:r(i)("First free cell on a partly used sheet"),"onUpdate:modelValue":A[15]||(A[15]=$=>t.value.start=$-1)},null,8,["model-value","label","max","title"])]),c("p",C0,g(r(i)("Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.")),1)]),_:1},8,["title"]),_(lt,{title:r(i)("Records ({n}/{total})",{n:a.value.length,total:r(We).length})},{default:Se(()=>[c("div",S0,[c("button",{class:"btn ghost small",onClick:A[16]||(A[16]=$=>P(!0))},g(r(i)("Select all")),1),c("button",{class:"btn ghost small",onClick:A[17]||(A[17]=$=>P(!1))},g(r(i)("Select none")),1)]),c("ul",M0,[(v(!0),w(ie,null,xe(r(We),($,U)=>(v(),w("li",{key:U},[c("label",T0,[c("input",{type:"checkbox",checked:a.value.includes(U),onChange:G=>x(U)},null,40,P0),c("span",A0,g(U+1),1),c("span",{class:"rtxt",title:r(Os)($)},[$.ct_id?(v(),w("span",$0,g($.ct_id),1)):q("",!0),c("span",L0,g($.ct_id?`${$.op_nom} · ${$.mo_categorie}`:r(Os)($)),1)],8,E0)])]))),128))])]),_:1},8,["title"]),c("div",z0,[c("div",{class:"totals",innerHTML:J.value},null,8,R0),c("button",{class:"btn primary",disabled:!o.value,onClick:A[18]||(A[18]=(...$)=>r(Zl)&&r(Zl)(...$))},[_(D,{name:"print",size:15}),ee(" "+g(r(i)("Print the sheet")),1)],8,D0),c("p",I0,g(r(i)("In the print dialog: 100% scale, no margins or headers.")),1)])]))}},N0=ze(O0,[["__scopeId","data-v-356aaba2"]]),B0={class:"props"},F0={class:"tabs",role:"tablist"},V0=["aria-selected","onClick"],q0={key:0,class:"badge"},j0=["title"],U0={class:"body scroll"},H0={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:i("Element"),icon:"cursor"},{id:"label",label:i("Label"),icon:"label"},{id:"sheet",label:i("Sheet"),icon:"sheet"}],n=j(()=>k.ui.selected.length);return(l,s)=>(v(),w("aside",B0,[c("nav",F0,[(v(),w(ie,null,xe(t,o=>c("button",{key:o.id,role:"tab","aria-selected":r(k).ui.panelTab===o.id,class:ve({on:r(k).ui.panelTab===o.id}),onClick:a=>r(k).ui.panelTab=o.id},[_(D,{name:o.icon,size:14},null,8,["name"]),c("span",null,g(o.label),1),o.id==="element"&&n.value?(v(),w("span",q0,g(n.value),1)):q("",!0)],10,V0)),64)),c("button",{class:"icon-btn sm close",title:r(i)("Collapse the panel"),onClick:s[0]||(s[0]=o=>r(k).ui.panelOpen=!1)},[_(D,{name:"chevronRight",size:14})],8,j0)]),c("div",U0,[r(k).ui.panelTab==="element"?(v(),Le(Kb,{key:0})):r(k).ui.panelTab==="label"?(v(),Le(f0,{key:1})):(v(),Le(N0,{key:2}))])]))}},K0=ze(H0,[["__scopeId","data-v-404983aa"]]),W0={class:"app"},G0={key:0,class:"unknown"},Q0={class:"main"},J0={class:"work"},Y0={class:"center"},X0=["title"],Z0={__name:"EditorScreen",setup(e){const t=j(()=>fe?Ff(k.template):[]);ma(()=>!Qo.value||window.confirm(i("The template has unsaved changes. Close anyway?"))),Ot(()=>ma(null));const n=u=>{const d=u.target;return d&&(d.tagName==="INPUT"||d.tagName==="TEXTAREA"||d.tagName==="SELECT"||d.isContentEditable)},l=oe(null);function s(u){const d=u.ctrlKey||u.metaKey,m=u.key.length===1?u.key.toLowerCase():u.key;if(d&&m==="s"){l.value?.onKey(u);return}if(d&&m==="p"){u.preventDefault(),Zl();return}if(n(u))return;if(d&&m==="z"){u.preventDefault(),u.shiftKey?js():Go();return}if(d&&m==="y"){u.preventDefault(),js();return}if(d&&(m==="0"||u.code==="Digit0"||u.code==="Numpad0")){u.preventDefault(),Tn.fit?.();return}if(d&&(m==="1"||u.code==="Digit1"||u.code==="Numpad1")){u.preventDefault(),Tn.actual?.();return}if(d&&(m==="="||m==="+"||u.code==="NumpadAdd")){u.preventDefault(),Tn.zoomIn?.();return}if(d&&(m==="-"||u.code==="NumpadSubtract")){u.preventDefault(),Tn.zoomOut?.();return}if(m===" "){u.preventDefault(),k.ui.spaceDown=!0;return}if(k.ui.view!=="label")return;if(d&&m==="d"){u.preventDefault(),zl();return}if(d&&m==="a"){u.preventDefault(),wp();return}if(m==="Delete"||m==="Backspace"){k.ui.selected.length&&(u.preventDefault(),Ll());return}if(m==="Escape"){k.ui.selected=[];return}const f=u.shiftKey?5:.5,p={ArrowLeft:[-f,0],ArrowRight:[f,0],ArrowUp:[0,-f],ArrowDown:[0,f]};p[m]&&k.ui.selected.length&&(u.preventDefault(),Mp(...p[m]))}function o(u){u.key===" "&&(k.ui.spaceDown=!1)}function a(){k.ui.spaceDown=!1}return $t(()=>{window.addEventListener("keydown",s),window.addEventListener("keyup",o),window.addEventListener("blur",a)}),Ot(()=>{window.removeEventListener("keydown",s),window.removeEventListener("keyup",o),window.removeEventListener("blur",a)}),Je(()=>k.ui.selected.length,(u,d)=>{u&&!d&&k.ui.view==="label"&&(k.ui.panelTab="element")}),(u,d)=>(v(),w("div",W0,[_(Eg,{ref_key:"toolbar",ref:l},null,512),t.value.length?(v(),w("div",G0,[_(D,{name:"warning",size:14}),ee(" "+g(r(i)("Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.",{list:t.value.join(", ")})),1)])):q("",!0),c("div",Q0,[_(uv),c("div",J0,[c("div",Y0,[r(k).ui.view==="label"?(v(),Le(Ov,{key:0})):(v(),Le(Xv,{key:1}))]),r(k).ui.panelOpen?(v(),Le(K0,{key:0})):(v(),w("button",{key:1,class:"reopen",title:r(i)("Show properties"),onClick:d[0]||(d[0]=m=>r(k).ui.panelOpen=!0)},[_(D,{name:"chevronLeft",size:14}),c("span",null,g(r(i)("Properties")),1)],8,X0))])])]))}},ey=ze(Z0,[["__scopeId","data-v-d130da00"]]),ty={class:"pscreen"},ny={class:"ctxbar"},ly=["title"],sy={class:"ctitle"},oy={class:"ccount"},iy=["title"],ay={class:"scroll"},ry={key:0,class:"wrap"},uy={class:"head"},cy={key:0,class:"note warn"},dy={key:1,class:"empty"},fy={key:0},py={key:1},my={key:1,class:"wrap step2"},hy={class:"preview"},gy={class:"side"},vy={class:"model"},by={class:"mthumb"},yy={class:"mname"},_y={class:"msub"},wy={class:"field"},xy={class:"flabel"},ky={class:"stepper"},Cy=["disabled","title"],Sy=["disabled","title"],My={key:0,class:"field col"},Ty={class:"flabel"},Py={class:"field col"},Ay={class:"hint"},Ey=["title","onClick"],$y=["innerHTML"],Ly={key:1,class:"note warn"},zy={key:2,class:"note"},Ry={key:3,class:"note warn"},Dy={class:"summary"},Iy=["disabled"],Oy=["disabled"],Ny={class:"hint center"},Ia="labelstudio.print.last",By={__name:"PrintScreen",setup(e){const t=j(()=>Nu()),n=j(()=>t.value.records),l=oe(null),s=j(()=>je.templateId&&je.templateId!=="fichier"?pt(je.templateId):null),o=j(()=>(je.templateId==="fichier"?l.value:s.value?.template)||null),a=j(()=>je.templateId==="fichier"?"file":s.value?.scope);Je(o,L=>{L&&xu(L)},{immediate:!0});const u=j(()=>{const L=o.value?.types;return fe&&L?.length?n.value.filter(I=>L.includes(I._type)):n.value}),d=j(()=>n.value.length-u.value.length),m=j(()=>fe&&!o.value?ge.count:u.value.length);function f(L){L.id&&pt(L.id)?(localStorage.setItem(Ia,L.id),en("print",L.id)):(l.value=L,en("print","fichier"))}const p=oe(1),x=oe(!1),P=oe(0),E=oe(null);Je(o,L=>{p.value=1,x.value=!1,P.value=0,E.value=L?.sheet.paper||null});const V=j(()=>{const L=o.value;return L?{...L.sheet,paper:L.sheet.allowPaperChange&&E.value?E.value:L.sheet.paper,copies:p.value,start:x.value?P.value:0,fill:"successive",records:null}:null}),J=j(()=>o.value?yn(V.value,o.value.label):null),F=j(()=>o.value?is(J.value,V.value,u.value):[]),A=j(()=>F.value.reduce((L,I)=>L+I.count,0)),$=j(()=>Si.map(L=>({value:L.id,label:L.id}))),U=L=>yn({...o.value.sheet,paper:L},o.value.label).perPage>0,G=oe(""),b=oe(null);async function h(L){if(!(!A.value||G.value)){G.value=L?"pdf":"print",b.value=null;try{const I=await bi({template:o.value,templateId:s.value?.serverId??null,revision:s.value?.revision??null,sheet:V.value,records:u.value,table:t.value.table,sel:t.value.sel??null,context:a.value==="file"?"file":t.value.kind,device:"desktop",download:L,onProgress:de=>{b.value=de}});I.engine==="server"&&Qe(i("PDF ready: {labels}, {pages}",{labels:at(I.labels),pages:ue(I.pages)}))}catch(I){console.error(I),Qe(I.message||i("Printing failed"),"error")}finally{G.value="",b.value=null}}}const T=()=>h(!1),M=()=>h(!0),B=j(()=>{const L=b.value;return L?L.status==="queued"?L.queuePosition?i("Queued ({n})…",{n:L.queuePosition}):i("Queued…"):i("Producing the PDF… {n}%",{n:L.progress||0}):i("Preparing…")}),X=j(()=>fu(F.value.length)==="browser"),N=L=>{(L.ctrlKey||L.metaKey)&&L.key.toLowerCase()==="p"&&o.value&&(L.preventDefault(),T())};$t(()=>window.addEventListener("keydown",N)),Ot(()=>window.removeEventListener("keydown",N));function re(){vl(o.value,{asNew:a.value==="file"}),en("editor")}async function Ce(){await Ru(t.value.table||null),en("editor")}const et=localStorage.getItem(Ia),Pe=j(()=>!He.items.some(L=>!fe||!L.table||!t.value.table||L.table===t.value.table)),Me=j(()=>Object.keys(t.value.types||{}).join(", "));function we(){fe&&(t.value.returnUrl?qf(t.value.returnUrl):os())}const at=L=>Ue("{n} label","{n} labels",L),ue=L=>Ue("{n} page","{n} pages",L),ye=L=>Ue("{n} sheet","{n} sheets",L),te=L=>t.value.kind==="set"?Ue("{n} record","{n} records",L):Ue("{n} result","{n} results",L),tt=j(()=>t.value.kind==="set"?Ue("Choose a label template for the {n} record of the set.","Choose a label template for the {n} records of the set.",m.value):Ue("Choose a label template for the {n} result of the search.","Choose a label template for the {n} results of the search.",m.value)),Z=j(()=>Ue("Printing starts at cell {cell} ({n} cell left blank).","Printing starts at cell {cell} ({n} cells left blank).",P.value,{cell:`<strong>${P.value+1}</strong>`}));return(L,I)=>(v(),w("div",ty,[c("div",ny,[c("button",{class:"back",title:r(fe)?t.value.back:r(i)("{label} (simulation)",{label:t.value.back}),onClick:we},[_(D,{name:"arrowLeft",size:15}),ee(g(t.value.back),1)],8,ly),I[9]||(I[9]=c("span",{class:"vsep"},null,-1)),c("span",{class:ve(["kind",t.value.kind])},[_(D,{name:t.value.kind==="set"?"layers":"search",size:13},null,8,["name"]),ee(g(t.value.kindLabel),1)],2),c("span",sy,g(t.value.title),1),c("span",oy,"· "+g(te(m.value)),1),I[10]||(I[10]=c("span",{class:"spacer"},null,-1)),r(nl)()?(v(),w("button",{key:0,class:"link",title:r(i)("Create or edit label templates"),onClick:I[0]||(I[0]=de=>r(en)("editor"))},[_(D,{name:"edit",size:14}),ee(g(r(i)("Template editor")),1)],8,iy)):q("",!0),_(Vu)]),c("main",ay,[o.value?(v(),w("div",my,[c("div",hy,[_(Bu,{template:o.value,sheet:V.value,records:u.value,pickable:x.value,onStart:I[1]||(I[1]=de=>P.value=de)},null,8,["template","sheet","records","pickable"])]),c("aside",gy,[c("button",{class:"change",onClick:I[2]||(I[2]=de=>r(en)("print"))},[_(D,{name:"chevronLeft",size:14}),ee(g(r(i)("Change template")),1)]),c("div",vy,[c("div",by,[_(es,{template:o.value,record:u.value[0],"max-w":250,"max-h":120},null,8,["template","record"])]),c("div",yy,[ee(g(o.value.name)+" ",1),c("span",{class:ve(["badge","b-"+a.value])},g(r(Jn)[a.value]?.badge),3)]),c("div",_y,g(r(i)("Label {w} × {h} mm · {n} per {paper} sheet",{w:r(Xe)(o.value.label.width,1),h:r(Xe)(o.value.label.height,1),n:J.value.perPage,paper:V.value.paper})),1)]),c("div",wy,[c("span",xy,g(r(i)("Copies per record")),1),c("div",ky,[c("button",{disabled:p.value<=1,title:r(i)("Fewer copies"),onClick:I[3]||(I[3]=de=>p.value--)},[_(D,{name:"minus",size:15})],8,Cy),$e(c("input",{"onUpdate:modelValue":I[4]||(I[4]=de=>p.value=de),inputmode:"numeric",onChange:I[5]||(I[5]=de=>p.value=Math.min(99,Math.max(1,Math.round(p.value)||1)))},null,544),[[Et,p.value,void 0,{number:!0}]]),c("button",{disabled:p.value>=99,title:r(i)("More copies"),onClick:I[6]||(I[6]=de=>p.value++)},[_(D,{name:"plus",size:15})],8,Sy)])]),o.value.sheet.allowPaperChange?(v(),w("div",My,[c("span",Ty,g(r(i)("Paper")),1),_(Vt,{modelValue:E.value,"onUpdate:modelValue":I[7]||(I[7]=de=>E.value=de),options:$.value.filter(de=>U(de.value)),stretch:""},null,8,["modelValue","options"])])):q("",!0),c("div",Py,[_(wn,{modelValue:x.value,"onUpdate:modelValue":I[8]||(I[8]=de=>x.value=de)},{default:Se(()=>[ee(g(r(i)("My sheet is already partly used")),1)]),_:1},8,["modelValue"]),x.value?(v(),w(ie,{key:0},[c("p",Ay,g(r(i)("Click the first free cell, here or on the preview.")),1),c("div",{class:"mini",style:Ne({gridTemplateColumns:`repeat(${J.value.cols}, 1fr)`,aspectRatio:`${J.value.paper.w} / ${J.value.paper.h}`})},[(v(!0),w(ie,null,xe(J.value.perPage,de=>(v(),w("button",{key:de,class:ve({used:de-1<P.value,first:de-1===P.value}),title:r(i)("Cell {n}",{n:de}),onClick:ce=>P.value=de-1},null,10,Ey))),128))],4),c("p",{class:"hint",innerHTML:Z.value},null,8,$y)],64)):q("",!0)]),J.value.perPage?q("",!0):(v(),w("div",Ly,[_(D,{name:"warning",size:15}),c("span",null,g(r(i)("This template does not fit on this paper.")),1)])),r(ge).loading?(v(),w("div",zy,[_(D,{name:"clock",size:15}),c("span",null,g(r(i)("Reading records… {done} / {total}",{done:r(ge).progress,total:r(ge).ids.length})),1)])):q("",!0),d.value?(v(),w("div",Ry,[_(D,{name:"warning",size:15}),c("span",null,g(r(Ue)("{n} record of another type will not be printed.","{n} records of another type will not be printed.",d.value)),1)])):q("",!0),c("div",Dy,[c("strong",null,g(at(A.value)),1),ee(" "+g(r(i)("on {sheets} of {paper}",{sheets:ye(F.value.length),paper:V.value.paper})),1)]),c("button",{class:"btn primary big",disabled:!A.value||!!G.value||r(ge).loading,onClick:T},[_(D,{name:"print",size:18}),ee(g(G.value==="print"?B.value:r(i)("Print")),1)],8,Iy),c("button",{class:"btn big2",disabled:!A.value||!!G.value||r(ge).loading,onClick:M},[_(D,{name:"download",size:16}),ee(g(G.value==="pdf"?B.value:r(i)("Download the PDF")),1)],8,Oy),c("p",Ny,g(X.value?r(i)("When printing: 100% scale, no margins."):r(i)("The PDF opens in a new tab: print it at 100%, without fit-to-page.")),1),r(nl)()?(v(),w("button",{key:4,class:"link small",onClick:re},[_(D,{name:"edit",size:13}),ee(g(r(i)("Edit this template")),1)])):q("",!0)])])):(v(),w("div",ry,[c("header",uy,[c("h1",null,g(r(i)("Print labels")),1),c("p",null,g(tt.value)+" "+g(r(i)("The preview shows the first record.")),1)]),r(je).templateId&&r(He).ready?(v(),w("div",cy,[_(D,{name:"warning",size:15}),c("span",null,g(r(i)("This template no longer exists. Choose another one.")),1)])):q("",!0),r(He).ready&&Pe.value?(v(),w("div",dy,[_(D,{name:"label",size:28}),c("h2",null,g(Me.value?r(i)("No label template for records of type {types}.",{types:Me.value}):r(i)("No label template for the records of this table.")),1),r(nl)()?(v(),w("p",fy,g(r(i)("Create a first template in the editor.")),1)):(v(),w("p",py,g(r(i)("Ask a labelStudio administrator to create a template or to share one with you.")),1)),r(nl)()?(v(),w("button",{key:2,class:"btn primary",onClick:Ce},[_(D,{name:"plus",size:15}),ee(g(r(i)("Create a template")),1)])):q("",!0)])):q("",!0),r(He).ready?(v(),Le(Fu,{key:2,"can-create":r(nl)(),record:u.value[0],"selected-id":r(et),"pick-label":r(i)("Use"),onPick:f,onCreate:Ce},null,8,["can-create","record","selected-id","pick-label"])):q("",!0)]))])]))}},Fy=ze(By,[["__scopeId","data-v-7ab299ad"]]),Vy={class:"install"},qy={class:"bar"},jy={class:"brand"},Uy={class:"title"},Hy={key:0,class:"note"},Ky={key:1},Wy={key:0},Gy={key:1},Qy={class:"list"},Jy=["disabled"],Yy={key:0},Xy={key:0,class:"hist"},Zy={class:"kv"},e_={key:0},t_={key:0},n_={key:1},l_={key:0},s_={key:1},o_=["innerHTML"],i_={class:"field"},a_=["disabled"],r_={key:0,class:"note ok"},u_={key:1,class:"note warn"},c_={__name:"InstallScreen",setup(e){const n=oe(fe?Ze:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),l=j(()=>n.value.schema||{}),s=j(()=>n.value.engine||{}),o=j(()=>!!(n.value.rights||{}).configure),a=j(()=>["absent","error","outdated"].includes(l.value.state)),u=oe(""),d=oe(""),m=oe(""),f=oe("");async function p(){if(!fe)return;const{data:$}=await Ge.get("Status");n.value={...Ze,...$},Object.assign(Ze,$),Dt.schema=$.schema.state,Dt.engine=$.engine.state}async function x(){u.value="migrate",m.value="",d.value="";try{fe&&await Ge.post("Migrate",{target:l.value.latest}),await p(),d.value=l.value.state==="ok"?i("Tables installed and up to date."):""}catch($){m.value=$.message}finally{u.value=""}}async function P(){u.value="engine",m.value="",d.value="";try{if(fe){f.value.trim()&&await Ge.post("SettingsSave",{wkhtmltopdfPath:f.value.trim()});const{data:$}=await Ge.post("EngineCheck",{});n.value={...n.value,engine:$},Dt.engine=$.state,await p()}d.value=s.value.state==="ok"?i("The PDF engine works."):""}catch($){m.value=$.message}finally{u.value=""}}const E=j(()=>!a.value&&s.value.state==="ok"),V={ok:i("in service"),missing:i("not found"),misconfigured:i("misconfigured"),unsupported:i("unsupported version"),failing:i("failing its test run")},J={setting:i("wkhtmltopdfPath setting"),providence:i("Providence external_applications.conf"),path:i("server PATH")},F=$=>$?new Date($).toLocaleString(Zr):"",A=i("labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.",{command:"<code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code>"});return($,U)=>(v(),w("div",Vy,[c("header",qy,[c("span",jy,[_(D,{name:"label",size:18}),U[3]||(U[3]=ee("labelStudio",-1))]),c("span",Uy,g(r(i)("Installation")),1),U[4]||(U[4]=c("span",{class:"spacer"},null,-1)),E.value?(v(),w("button",{key:0,class:"link",onClick:U[0]||(U[0]=G=>r(en)("print"))},[_(D,{name:"print",size:14}),ee(g(r(i)("Print labels")),1)])):q("",!0),c("button",{class:"link",onClick:U[1]||(U[1]=G=>r(os)())},[_(D,{name:"close",size:14}),ee(g(r(i)("Close")),1)])]),c("main",null,[r(fe)?q("",!0):(v(),w("p",Hy,[_(D,{name:"flask",size:15}),c("span",null,g(r(i)("Demo: simulated state, no action is sent to the server.")),1)])),o.value?(v(),w(ie,{key:2},[c("section",null,[c("h2",null,g(r(i)("labelStudio tables")),1),a.value?(v(),w(ie,{key:0},[c("h1",null,g(l.value.state==="outdated"?r(i)("Update labelStudio"):r(i)("Install labelStudio")),1),c("ul",Qy,[(v(!0),w(ie,null,xe(l.value.pending||[],G=>(v(),w("li",{key:"m"+G.version},g(r(i)("Migration {n} · {name}",{n:String(G.version).padStart(3,"0"),name:G.name})),1))),128)),(v(!0),w(ie,null,xe(l.value.missingTables||[],G=>(v(),w("li",{key:"t"+G},g(r(i)("Table to create: {name}",{name:G})),1))),128))]),c("button",{class:"btn primary",disabled:!!u.value,onClick:x},[_(D,{name:"check",size:15}),ee(g(u.value==="migrate"?r(i)("Installing…"):l.value.state==="outdated"?r(i)("Update"):r(i)("Install")),1)],8,Jy)],64)):(v(),w(ie,{key:1},[c("p",null,[ee(g(r(i)("Schema version:"))+" ",1),c("strong",null,g(l.value.version),1),l.value.state==="newer"?(v(),w("span",Yy,g(" "+r(i)("(newer than plugin {version}: template editing disabled)",{version:n.value.pluginVersion})),1)):q("",!0),U[6]||(U[6]=ee(".",-1))]),(l.value.history||[]).length?(v(),w("table",Xy,[c("tr",null,[c("th",null,g(r(i)("No.")),1),c("th",null,g(r(i)("Migration")),1),c("th",null,g(r(i)("Applied on")),1),c("th",null,g(r(i)("By")),1)]),(v(!0),w(ie,null,xe(l.value.history,G=>(v(),w("tr",{key:G.version},[c("td",null,g(String(G.version).padStart(3,"0")),1),c("td",null,g(G.name),1),c("td",null,g(F(G.appliedOn)),1),c("td",null,g(G.appliedBy),1)]))),128))])):q("",!0)],64))]),c("section",null,[c("h2",null,g(r(i)("PDF engine")),1),c("dl",Zy,[c("dt",null,g(r(i)("State")),1),c("dd",{class:ve(s.value.state==="ok"?"ok":"ko")},g(V[s.value.state]||s.value.state),3),c("dt",null,g(r(i)("Program")),1),c("dd",null,[ee(g(s.value.path||"—"),1),s.value.source?(v(),w("span",e_," ("+g(J[s.value.source])+")",1)):q("",!0)]),c("dt",null,g(r(i)("Version")),1),c("dd",null,[ee(g(s.value.version||"—"),1),s.value.patchedQt===!0?(v(),w("span",t_,g(" "+r(i)("with patched Qt")),1)):s.value.patchedQt===!1?(v(),w("span",n_,g(" "+r(i)("without patched Qt")),1)):q("",!0)]),s.value.reason?(v(),w("dt",l_,g(r(i)("Reason")),1)):q("",!0),s.value.reason?(v(),w("dd",s_,g(s.value.reason),1)):q("",!0)]),s.value.state!=="ok"?(v(),w(ie,{key:0},[c("p",{class:"msg",innerHTML:r(A)},null,8,o_),c("label",i_,[ee(g(r(i)("Path to wkhtmltopdf (wkhtmltopdfPath)"))+" ",1),$e(c("input",{"onUpdate:modelValue":U[2]||(U[2]=G=>f.value=G),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[Et,f.value]])])],64)):q("",!0),c("button",{class:"btn",disabled:!!u.value,onClick:P},[_(D,{name:"refresh",size:15}),ee(g(u.value==="engine"?r(i)("Checking…"):r(i)("Check again")),1)],8,a_)]),d.value?(v(),w("p",r_,[_(D,{name:"check",size:15}),c("span",null,g(d.value),1)])):q("",!0),m.value?(v(),w("p",u_,[_(D,{name:"warning",size:15}),c("span",null,g(m.value),1)])):q("",!0)],64)):(v(),w("section",Ky,[U[5]||(U[5]=c("h1",null,"labelStudio",-1)),a.value?(v(),w("p",Wy,g(r(i)("labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.")),1)):s.value.state!=="ok"?(v(),w("p",Gy,g(r(i)("Label printing is not available on this server. Contact the CollectiveAccess administrator.")),1)):q("",!0)]))])]))}},d_=ze(c_,[["__scopeId","data-v-7f49d864"]]),f_={class:"config"},p_={class:"bar"},m_={class:"brand"},h_={class:"title"},g_={key:0,class:"note"},v_={class:"filters"},b_=["value"],y_={value:""},__=["value"],w_=["placeholder"],x_={class:"count"},k_={class:"hint"},C_={class:"hint"},S_={key:0,class:"hint"},M_=["data-group","onDragover","onDrop"],T_={class:"ghead"},P_=["value","title","onChange"],A_={class:"gcount"},E_=["onClick"],$_=["onClick"],L_=["title","disabled","onClick"],z_=["title","disabled","onClick"],R_=["title","onClick"],D_=["data-field","onDragover","onDrop"],I_=["onUpdate:modelValue","title"],O_=["onUpdate:modelValue"],N_=["title"],B_={key:0,class:"src"},F_=["title","aria-label","onDragstart","onKeydown"],V_={key:0,class:"empty"},q_={class:"addg"},j_={class:"opt"},U_={class:"opt"},H_={class:"opt"},K_={class:"opt"},W_={class:"actions"},G_=["disabled"],Q_={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let Z=0;return oo.flatMap(L=>L.fields.filter(I=>!I.kind).map(I=>({key:"t_"+I.key,label:I.label,group:L.label,kind:"template",template:"demo:"+I.key,enabled:!/poids|volume|classe/.test(I.key),rank:Z++,source:"default",typeCode:null})))}const l=oe([]),s=oe(je.templateId||"ca_objects"),o=oe(""),a=oe([]);let u=0;const d=j(()=>a.value.flatMap(Z=>Z.fields));function m(Z){const L=a.value.filter(de=>!de.fields.length),I=new Map;for(const de of[...Z].sort((ce,Re)=>ce.rank-Re.rank)){const ce=de.group||i("Record");I.has(ce)||I.set(ce,[]),I.get(ce).push(de)}a.value=[...I.entries()].map(([de,ce])=>({id:++u,name:de,fields:ce}));for(const de of L)I.has(de.name)||a.value.push(de)}const f=oe(!1),p=oe(!1),x=oe(""),P=oe({singlePageEngine:"server",openMode:"iframe"});async function E(){l.value=fe?(await Ge.get("Tables")).data:t,l.value.some(Z=>Z.table===s.value)||(s.value=l.value[0]?.table||"ca_objects")}async function V(){f.value=!0;try{a.value=[],m(fe?(await Ge.get("Fields",{table:s.value,type:o.value||null,mode:"config"})).data.fields:n()),p.value=!1}catch(Z){Qe(Z.message,"error")}finally{f.value=!1}}async function J(){fe&&(P.value=(await Ge.get("Settings")).data)}$t(async()=>{try{await E(),await V(),await J()}catch(Z){Qe(Z.message,"error")}}),Je([s,o],()=>{V(),je.templateId!==s.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${s.value}`)}),Je(s,()=>{o.value=""});const F=j(()=>l.value.find(Z=>Z.table===s.value)?.types||[]),A=Z=>String(Z).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),$=Z=>!x.value||A(Z.label+" "+Z.key).includes(A(x.value)),U=Z=>Z.fields.filter($),G=j(()=>d.value.filter(Z=>Z.enabled).length);function b(Z,L){for(const I of Z)I.enabled=L;p.value=!0}function h(Z){let L=Z;for(let I=2;a.value.some(de=>de.name===L);I++)L=`${Z} ${I}`;return L}function T(){const Z={id:++u,name:h(i("New group")),fields:[]};a.value.push(Z),on(()=>{const L=document.querySelector(`[data-group="${Z.id}"] .gname`);L&&(L.focus(),L.select())})}function M(Z,L){const I=String(L).trim().slice(0,100);if(!I||I===Z.name)return;const de=a.value.find(ce=>ce!==Z&&ce.name===I);if(de){de.fields.push(...Z.fields),a.value.splice(a.value.indexOf(Z),1);for(const ce of de.fields)ce.group=I}else{Z.name=I;for(const ce of Z.fields)ce.group=I}p.value=!0}function B(Z,L){const I=a.value.indexOf(Z),de=I+L;de<0||de>=a.value.length||(a.value.splice(I,1),a.value.splice(de,0,Z),p.value=!0)}function X(Z){Z.fields.length||a.value.splice(a.value.indexOf(Z),1)}const N=oe(null),re=oe(null);function Ce(Z,L,I=null,de="after"){if(I===Z)return;const ce=a.value.find(rt=>rt.fields.includes(Z));ce&&ce.fields.splice(ce.fields.indexOf(Z),1);const Re=I?L.fields.indexOf(I)+(de==="after"?1:0):L.fields.length;L.fields.splice(Re,0,Z),Z.group=L.name,p.value=!0}function et(Z,L){N.value=L,Z.dataTransfer.effectAllowed="move",Z.dataTransfer.setData("text/plain",L.key);const I=Z.currentTarget.closest(".row");I&&Z.dataTransfer.setDragImage(I,12,12)}function Pe(){N.value=null,re.value=null}function Me(Z){const L=Z.currentTarget.getBoundingClientRect();return Z.clientY<L.top+L.height/2?"before":"after"}function we(Z,L){N.value&&(Z.preventDefault(),Z.stopPropagation(),re.value={key:L.key,pos:Me(Z)})}function at(Z,L,I){N.value&&(Z.preventDefault(),Z.stopPropagation(),Ce(N.value,L,I,Me(Z)),Pe())}function ue(Z,L){N.value&&(Z.preventDefault(),re.value={group:L.id})}function ye(Z,L){N.value&&(Z.preventDefault(),Ce(N.value,L),Pe())}function te(Z,L){const I=a.value.findIndex(rt=>rt.fields.includes(Z)),de=a.value[I],ce=de.fields.indexOf(Z),Re=ce+L;if(Re>=0&&Re<de.fields.length)de.fields.splice(ce,1),de.fields.splice(Re,0,Z),p.value=!0;else{const rt=a.value[I+L];if(!rt)return;de.fields.splice(ce,1),L<0?rt.fields.push(Z):rt.fields.unshift(Z),Z.group=rt.name,p.value=!0}on(()=>{const rt=document.querySelector(`[data-field="${CSS.escape(Z.key)}"] .grip`);rt&&rt.focus()})}async function tt(){try{if(fe){const Z={table:s.value,type:o.value||null,fields:a.value.flatMap(L=>L.fields.map(I=>({f:I,group:L.name}))).map(({f:L,group:I},de)=>({key:L.key,enabled:L.enabled,rank:de,label:L.label,group:I,definition:L.source==="custom"?L.kind==="bundle"?{kind:"bundle",bundle:L.bundle}:{kind:"template",template:L.template,options:L.options}:null}))};m((await Ge.post("FieldsSave",Z)).data.fields),await Ge.post("SettingsSave",{singlePageEngine:P.value.singlePageEngine,openMode:P.value.openMode})}p.value=!1,Qe(i(fe?"Configuration saved":"Demo: nothing is saved"))}catch(Z){Qe(Z.message,"error")}}return(Z,L)=>(v(),w("div",f_,[c("header",p_,[c("span",m_,[_(D,{name:"label",size:18}),L[17]||(L[17]=ee("labelStudio",-1))]),c("span",h_,g(r(i)("Configuration")),1),L[18]||(L[18]=c("span",{class:"spacer"},null,-1)),c("button",{class:"link",onClick:L[0]||(L[0]=I=>r(en)("install"))},[_(D,{name:"shield",size:14}),ee(g(r(i)("Installation")),1)]),c("button",{class:"link",onClick:L[1]||(L[1]=I=>r(en)("print"))},[_(D,{name:"print",size:14}),ee(g(r(i)("Print labels")),1)]),c("button",{class:"link",onClick:L[2]||(L[2]=I=>r(os)())},[_(D,{name:"close",size:14}),ee(g(r(i)("Close")),1)])]),c("main",null,[r(fe)?q("",!0):(v(),w("p",g_,[_(D,{name:"flask",size:15}),c("span",null,g(r(i)("Demo: simulated catalogue (the real catalogue is computed by the plugin).")),1)])),c("section",null,[c("h1",null,g(r(i)("Fields offered in the editor")),1),c("div",v_,[c("label",null,[ee(g(r(i)("Table"))+" ",1),$e(c("select",{"onUpdate:modelValue":L[3]||(L[3]=I=>s.value=I),class:"select"},[(v(!0),w(ie,null,xe(l.value,I=>(v(),w("option",{key:I.table,value:I.table},g(I.name),9,b_))),128))],512),[[nn,s.value]])]),c("label",null,[ee(g(r(i)("Type"))+" ",1),$e(c("select",{"onUpdate:modelValue":L[4]||(L[4]=I=>o.value=I),class:"select"},[c("option",y_,g(r(i)("All types")),1),(v(!0),w(ie,null,xe(F.value,I=>(v(),w("option",{key:I.code,value:I.code},g(I.name),9,__))),128))],512),[[nn,o.value]])]),$e(c("input",{"onUpdate:modelValue":L[5]||(L[5]=I=>x.value=I),class:"input search",type:"search",placeholder:r(i)("Search for a field")},null,8,w_),[[Et,x.value]]),c("span",x_,g(r(i)("{n} / {total} fields offered",{n:G.value,total:d.value.length})),1)]),c("p",k_,g(r(i)("The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.")),1),c("p",C_,g(r(i)("The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.")),1),f.value?(v(),w("div",S_,g(r(i)("Loading…")),1)):q("",!0),(v(!0),w(ie,null,xe(a.value,(I,de)=>$e((v(),w("div",{key:I.id,class:ve(["group",{target:re.value&&re.value.group===I.id}]),"data-group":I.id,onDragover:ce=>ue(ce,I),onDrop:ce=>ye(ce,I)},[c("div",T_,[c("input",{class:"input gname",type:"text",maxlength:"100",value:I.name,title:r(i)("Group name"),onChange:ce=>{M(I,ce.target.value),ce.target.value=I.name},onKeydown:L[6]||(L[6]=Rt(ce=>ce.target.blur(),["enter"]))},null,40,P_),c("span",A_,g(I.fields.length),1),L[19]||(L[19]=c("span",{class:"spacer"},null,-1)),c("button",{class:"link small",onClick:ce=>b(U(I),!0)},g(r(i)("Check all")),9,E_),c("button",{class:"link small",onClick:ce=>b(U(I),!1)},g(r(i)("Uncheck all")),9,$_),c("button",{class:"icon-btn sm",title:r(i)("Move group up"),disabled:de===0,onClick:ce=>B(I,-1)},[_(D,{name:"chevronUp",size:13})],8,L_),c("button",{class:"icon-btn sm",title:r(i)("Move group down"),disabled:de===a.value.length-1,onClick:ce=>B(I,1)},[_(D,{name:"chevronDown",size:13})],8,z_),I.fields.length?q("",!0):(v(),w("button",{key:0,class:"icon-btn sm",title:r(i)("Remove this empty group"),onClick:ce=>X(I)},[_(D,{name:"close",size:13})],8,R_))]),(v(!0),w(ie,null,xe(U(I),ce=>(v(),w("div",{key:ce.key,class:ve(["row",{off:!ce.enabled,dragging:N.value===ce,before:re.value&&re.value.key===ce.key&&re.value.pos==="before",after:re.value&&re.value.key===ce.key&&re.value.pos==="after"}]),"data-field":ce.key,onDragover:Re=>we(Re,ce),onDrop:Re=>at(Re,I,ce)},[$e(c("input",{"onUpdate:modelValue":Re=>ce.enabled=Re,type:"checkbox",title:ce.enabled?r(i)("Offered in the editor"):r(i)("Hidden in the editor"),onChange:L[7]||(L[7]=Re=>p.value=!0)},null,40,I_),[[_f,ce.enabled]]),$e(c("input",{"onUpdate:modelValue":Re=>ce.label=Re,class:"input lbl",type:"text",maxlength:"255",onInput:L[8]||(L[8]=Re=>p.value=!0)},null,40,O_),[[Et,ce.label]]),c("code",{class:"key",title:ce.kind==="template"?ce.template:ce.bundle},g(ce.key),9,N_),ce.source==="custom"?(v(),w("span",B_,g(r(i)("added")),1)):q("",!0),c("button",{class:"grip",type:"button",draggable:"true",title:r(i)("Drag to move (or up and down arrows)"),"aria-label":r(i)("Move the field"),onDragstart:Re=>et(Re,ce),onDragend:Pe,onKeydown:[Rt(wt(Re=>te(ce,-1),["prevent"]),["up"]),Rt(wt(Re=>te(ce,1),["prevent"]),["down"])]},[_(D,{name:"grip",size:15})],40,F_)],42,D_))),128)),I.fields.length?q("",!0):(v(),w("p",V_,g(r(i)("Empty group: drag fields here.")),1))],42,M_)),[[so,!x.value||U(I).length]])),128)),c("div",q_,[c("button",{class:"btn ghost small",onClick:T},[_(D,{name:"plus",size:13}),ee(g(r(i)("Add a group")),1)])])]),c("section",null,[c("h2",null,g(r(i)("Settings")),1),c("label",j_,[$e(c("input",{"onUpdate:modelValue":L[9]||(L[9]=I=>P.value.singlePageEngine=I),type:"radio",value:"server",onChange:L[10]||(L[10]=I=>p.value=!0)},null,544),[[$l,P.value.singlePageEngine]]),ee(" "+g(r(i)("Every print job produces a PDF on the server (recommended)")),1)]),c("label",U_,[$e(c("input",{"onUpdate:modelValue":L[11]||(L[11]=I=>P.value.singlePageEngine=I),type:"radio",value:"browser",onChange:L[12]||(L[12]=I=>p.value=!0)},null,544),[[$l,P.value.singlePageEngine]]),ee(" "+g(r(i)("A single sheet is printed by the browser")),1)]),c("label",H_,[$e(c("input",{"onUpdate:modelValue":L[13]||(L[13]=I=>P.value.openMode=I),type:"radio",value:"iframe",onChange:L[14]||(L[14]=I=>p.value=!0)},null,544),[[$l,P.value.openMode]]),ee(" "+g(r(i)("Open labelStudio on top of the CollectiveAccess page")),1)]),c("label",K_,[$e(c("input",{"onUpdate:modelValue":L[15]||(L[15]=I=>P.value.openMode=I),type:"radio",value:"tab",onChange:L[16]||(L[16]=I=>p.value=!0)},null,544),[[$l,P.value.openMode]]),ee(" "+g(r(i)("Open labelStudio in a new tab")),1)])]),c("div",W_,[c("button",{class:"btn primary",disabled:!p.value,onClick:tt},[_(D,{name:"save",size:15}),ee(g(r(i)("Save")),1)],8,G_)])])]))}},J_=ze(Q_,[["__scopeId","data-v-fc27004b"]]),Y_={key:0,class:"newer"},X_={key:3,class:"boot"},Z_={key:4,class:"boot err"},ew={__name:"App",setup(e){const t=j(()=>!fe||ge.ready),n=j(()=>["ok","newer"].includes(Dt.schema)&&Dt.engine==="ok");$t(async()=>{fe&&n.value?(await mp(),await Ta(ge.table)):fe?ge.ready=!0:await Ta(),Jl("ready",{route:je.name})});const l={print:i("Print labels"),editor:i("Label editor"),config:i("labelStudio configuration"),install:i("labelStudio installation")};return Je(()=>je.name,s=>{document.title=l[s]||i("Labels"),Jl("title",{title:document.title})},{immediate:!0}),(s,o)=>(v(),w(ie,null,[r(fe)&&r(Dt).schema==="newer"?(v(),w("div",Y_,[_(D,{name:"warning",size:14}),ee(g(r(i)("Plugin version older than the database: template editing disabled")),1)])):q("",!0),r(je).name==="install"?(v(),Le(d_,{key:1})):r(je).name==="config"?(v(),Le(J_,{key:2})):t.value?r(ge).error&&r(fe)?(v(),w("div",Z_,[_(D,{name:"warning",size:18}),ee(g(r(ge).error.message),1)])):r(bl).tablet?(v(),Le(qm,{key:5})):r(je).name==="print"?(v(),Le(Fy,{key:6})):(v(),Le(ey,{key:7})):(v(),w("div",X_,[_(D,{name:"clock",size:18}),ee(g(r(i)("Preparing the selection…")),1)])),_(Jd,{name:"toast"},{default:Se(()=>[r(k).ui.toast?(v(),w("div",{key:0,class:ve(["toast",r(k).ui.toast.kind])},[_(D,{name:r(k).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),ee(g(r(k).ui.toast.msg),1)],2)):q("",!0)]),_:1})],64))}},tw=ze(ew,[["__scopeId","data-v-46372829"]]);Tf(tw).mount("#app");
