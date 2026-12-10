(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Hi(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ze={},Vn=[],Wt=()=>{},Lr=()=>!1,ql=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Fl=e=>e.startsWith("onUpdate:"),Je=Object.assign,Ki=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Ou=Object.prototype.hasOwnProperty,Ce=(e,t)=>Ou.call(e,t),fe=Array.isArray,bn=e=>ms(e)==="[object Map]",dn=e=>ms(e)==="[object Set]",ko=e=>ms(e)==="[object Date]",ye=e=>typeof e=="function",Ne=e=>typeof e=="string",zt=e=>typeof e=="symbol",Pe=e=>e!==null&&typeof e=="object",zr=e=>(Pe(e)||ye(e))&&ye(e.then)&&ye(e.catch),Ir=Object.prototype.toString,ms=e=>Ir.call(e),Du=e=>ms(e).slice(8,-1),Rr=e=>ms(e)==="[object Object]",Wi=e=>Ne(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ps=Hi(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Bu=1e4,jl=e=>{let t=Object.create(null),n=0;return(s=>{const l=t[s];return l!==void 0?l:(++n>Bu&&(t=Object.create(null),n=1),t[s]=e(s))})},Nu=/-\w/g,At=jl(e=>e.replace(Nu,t=>t.slice(1).toUpperCase())),Vu=/\B([A-Z])/g,Mn=jl(e=>e.replace(Vu,"-$1").toLowerCase()),Or=jl(e=>e.charAt(0).toUpperCase()+e.slice(1)),oi=jl(e=>e?`on${Or(e)}`:""),Ut=(e,t)=>!Object.is(e,t),hl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Dr=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Xs=e=>{const t=parseFloat(e);return isNaN(t)?e:t},qu=e=>{const t=Ne(e)?Number(e):NaN;return isNaN(t)?e:t};let Co;const Ul=()=>Co||(Co=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ae(e){if(fe(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],l=Ne(s)?Hu(s):Ae(s);if(l)for(const i in l)t[i]=l[i]}return t}else if(Ne(e)||Pe(e))return e}const Fu=/;(?![^(]*\))/g,ju=/:([^]+)/,Uu=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Hu(e){const t={};return e.replace(Uu,n=>n.startsWith("/*")?"":n).split(Fu).forEach(n=>{if(n){const s=n.split(ju);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function ve(e){let t="";if(Ne(e))t=e;else if(fe(e))for(let n=0;n<e.length;n++){const s=ve(e[n]);s&&(t+=s+" ")}else if(Pe(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Ku="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Wu=Hi(Ku);function Br(e){return!!e||e===""}function Gu(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=It(e[l],t[l],n);return s}function So(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const i of e){let o=-1;for(let r=0;r<s.length;r++)if(!l[r]&&It(i,s[r],n)){o=r;break}if(o<0)return!1;l[o]=1}return!0}function Ju(e,t,n){let s=bn(e),l=bn(t);if(s||l||(s=dn(e),l=dn(t),s||l))return s&&l?So(e,t,n):!1;const i=Object.keys(e).length,o=Object.keys(t).length;if(i!==o)return!1;for(const r in e){const u=Ce(e,r),d=Ce(t,r);if(u&&!d||!u&&d||!It(e[r],t[r],n))return!1}return To(e)===To(t)}function Mo(e,t,n,s){n||(n=[new Map,new Map]);const[l,i]=n;if(l.has(e)||i.has(t))return l.get(e)===t&&i.get(t)===e;l.set(e,t),i.set(t,e);const o=s(e,t,n);return l.delete(e),i.delete(t),o}function It(e,t,n){if(e===t)return!0;let s=ko(e),l=ko(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=zt(e),l=zt(t),s||l?e===t:(s=fe(e),l=fe(t),s||l?s&&l?Mo(e,t,n,Gu):!1:(s=Pe(e),l=Pe(t),s||l?!s||!l?!1:Mo(e,t,n,Ju):String(e)===String(t))))}function Gi(e,t){return e.findIndex(n=>It(n,t))}function To(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?ms(e):String(e)}const Nr=e=>!!(e&&e.__v_isRef===!0),C=e=>Ne(e)?e:e==null?"":fe(e)||Pe(e)&&(e.toString===Ir||!ye(e.toString))?Nr(e)?C(e.value):JSON.stringify(e,Vr,2):String(e),Vr=(e,t)=>Nr(t)?Vr(e,t.value):bn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,l],i)=>(n[ri(s,i)+" =>"]=l,n),{})}:dn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ri(n))}:zt(t)?ri(t):Pe(t)&&!fe(t)&&!Rr(t)?String(t):t,ri=(e,t="")=>{var n;return zt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class qr{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&We&&(We.active?(this.parent=We,this.index=(We.scopes||(We.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=We;try{return We=this,t()}finally{We=n}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){if(this._on>0&&--this._on===0){if(We===this)We=this.prevScope;else{let t=We;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(n=0,s=l.length;n<s;n++)l[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Fr(){return We}function Qu(e,t=!1){We&&(We.active?We.cleanups.push(e):e())}let Oe;const ai=new WeakSet;class jr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&(We.active?We.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ai.has(this)&&(ai.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Hr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,$o(this),Kr(this);const t=Oe,n=Lt;Oe=this,Lt=!0;try{return this.fn()}finally{Wr(this),Oe=t,Lt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Xi(t);this.deps=this.depsTail=void 0,$o(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ai.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ti(this)&&this.run()}get dirty(){return Ti(this)}}let Ur=0,As,Ls;function Hr(e,t=!1){if(e.flags|=8,t){e.next=Ls,Ls=e;return}e.next=As,As=e}function Ji(){Ur++}function Qi(){if(--Ur>0)return;if(Ls){let t=Ls;for(Ls=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;As;){let t=As;for(As=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function Kr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Wr(e){let t,n=e.depsTail,s=n;for(;s;){const l=s.prevDep;s.version===-1?(s===n&&(n=l),Xi(s),Xu(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=n}function Ti(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Gr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Gr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Ds)||(e.globalVersion=Ds,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ti(e))))return;e.flags|=2;const t=e.dep,n=Oe,s=Lt;Oe=e,Lt=!0;try{Kr(e);const l=e.fn(e._value);(t.version===0||Ut(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{Oe=n,Lt=s,Wr(e),e.flags&=-3}}function Xi(e,t=!1){const{dep:n,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Xi(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Xu(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Lt=!0;const Jr=[];function Gt(){Jr.push(Lt),Lt=!1}function Jt(){const e=Jr.pop();Lt=e===void 0?!0:e}function $o(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Oe;Oe=void 0;try{t()}finally{Oe=n}}}let Ds=0;class Yu{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Yi{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Oe||!Lt||Oe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Oe)n=this.activeLink=new Yu(Oe,this),Oe.deps?(n.prevDep=Oe.depsTail,Oe.depsTail.nextDep=n,Oe.depsTail=n):Oe.deps=Oe.depsTail=n,Qr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Oe.depsTail,n.nextDep=void 0,Oe.depsTail.nextDep=n,Oe.depsTail=n,Oe.deps===n&&(Oe.deps=s)}return n}trigger(t){this.version++,Ds++,this.notify(t)}notify(t){Ji();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Qi()}}}function Qr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Qr(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const $i=new WeakMap,qn=Symbol(""),Ei=Symbol(""),ns=Symbol("");function Ze(e,t,n){if(Lt&&Oe){let s=$i.get(e);s||$i.set(e,s=new Map);let l=s.get(n);l||(s.set(n,l=new Yi),l.map=s,l.key=n),l.track()}}function nn(e,t,n,s,l,i){const o=$i.get(e);if(!o){Ds++;return}const r=u=>{u&&u.trigger()};if(Ji(),t==="clear")o.forEach(r);else{const u=fe(e),d=u&&Wi(n);if(u&&n==="length"){const c=Number(s);o.forEach((p,_)=>{(_==="length"||_===ns||!zt(_)&&_>=c)&&r(p)})}else switch((n!==void 0||o.has(void 0))&&r(o.get(n)),d&&r(o.get(ns)),t){case"add":u?d&&r(o.get("length")):(r(o.get(qn)),bn(e)&&r(o.get(Ei)));break;case"delete":u||(r(o.get(qn)),bn(e)&&r(o.get(Ei)));break;case"set":bn(e)&&r(o.get(qn));break}}Qi()}function Jn(e){const t=ke(e);return t===e||(Ze(t,"iterate",ns),gt(e))?t:Rt(e)?ln(e)?t.map(n=>_n(bt(n))):t.map(_n):t.map(bt)}function Hl(e){return Ze(e=ke(e),"iterate",ns),e}const Zu=e=>_n(bt(e));function en(e){return Rt(e)?ln(e)?Zu:_n:bt}const ec={__proto__:null,[Symbol.iterator](){return ui(this,Symbol.iterator,en(this))},concat(...e){return Jn(this).concat(...e.map(t=>fe(t)?Jn(t):t))},entries(){const e=en(this);return ui(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Xt(this,"every",e,t,void 0,arguments)},filter(e,t){return Xt(this,"filter",e,t,n=>n.map(en(this)),arguments)},find(e,t){return Xt(this,"find",e,t,n=>en(this)(n),arguments)},findIndex(e,t){return Xt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Xt(this,"findLast",e,t,n=>en(this)(n),arguments)},findLastIndex(e,t){return Xt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Xt(this,"forEach",e,t,void 0,arguments)},includes(...e){return ci(this,"includes",e)},indexOf(...e){return ci(this,"indexOf",e)},join(e){return Jn(this).join(e)},lastIndexOf(...e){return ci(this,"lastIndexOf",e)},map(e,t){return Xt(this,"map",e,t,void 0,arguments)},pop(){return ys(this,"pop")},push(...e){return ys(this,"push",e)},reduce(e,...t){return Po(this,"reduce",e,t)},reduceRight(e,...t){return Po(this,"reduceRight",e,t)},shift(){return ys(this,"shift")},some(e,t){return Xt(this,"some",e,t,void 0,arguments)},splice(...e){return ys(this,"splice",e)},toReversed(){return Jn(this).toReversed()},toSorted(e){return Jn(this).toSorted(e)},toSpliced(...e){return Jn(this).toSpliced(...e)},unshift(...e){return ys(this,"unshift",e)},values(){return ui(this,"values",en(this))}};function ui(e,t,n){const s=Hl(e),l=s[t],i=l.call(s);if(s!==e&&!gt(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>Eo(i.next(),n),l!==Xr[t]&&Object.defineProperties(o,{return:{get(){const r=i.return;return typeof r=="function"?r.bind(i):r}},throw:{get(){const r=i.throw;return typeof r=="function"?r.bind(i):r}}}),o}i._next=i.next,i.next=()=>Eo(i._next(),n)}return i}function Eo(e,t){return e.done||(e.value=t(e.value)),e}const Xr=Array.prototype;function Xt(e,t,n,s,l,i){const o=Hl(e),r=o!==e&&!gt(e),u=o[t];if(u!==Xr[t]){const p=u.apply(e,i);return r?bt(p):p}let d=n;if(o!==e)if(r){const p=en(e);d=function(_,E){return n.call(this,p(_),E,e)}}else n.length>2&&(d=function(p,_){return n.call(this,p,_,e)});const c=u.call(o,d,s);return r&&l?l(c):c}function Po(e,t,n,s){const l=Hl(e),i=l!==e&&!gt(e);let o=n,r=!1;if(l!==e)if(i){const d=en(e);r=s.length===0,o=function(c,p,_){return r&&(r=!1,c=d(c)),n.call(this,c,d(p),_,e)}}else n.length>3&&(o=function(d,c,p){return n.call(this,d,c,p,e)});const u=l[t](o,...s);return r?en(e)(u):u}function ci(e,t,n){const s=ke(e);Ze(s,"iterate",ns);const l=s[t](...n);return(l===-1||l===!1)&&to(n[0])?(n[0]=ke(n[0]),s[t](...n)):l}function ys(e,t,n=[]){Gt(),Ji();const s=ke(e)[t].apply(e,n);return Qi(),Jt(),s}const tc=Hi("__proto__,__v_isRef,__isVue"),Yr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(zt));function nc(e){zt(e)||(e=String(e));const t=ke(this);return Ze(t,"has",e),t.hasOwnProperty(e)}class Zr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const l=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!l;if(n==="__v_isReadonly")return l;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(l?i?fc:sa:i?na:ta).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const o=fe(t);if(!l){let u;if(o&&(u=ec[n]))return u;if(n==="hasOwnProperty")return nc}const r=Reflect.get(t,n,tt(t)?t:s);if((zt(n)?Yr.has(n):tc(n))||(l||Ze(t,"get",n),i))return r;if(tt(r)){const u=o&&Wi(n)?r:r.value;return l&&Pe(u)?Ai(u):u}return Pe(r)?l?Ai(r):it(r):r}}class ea extends Zr{constructor(t=!1){super(!1,t)}set(t,n,s,l){let i=t[n];const o=fe(t)&&Wi(n);if(!this._isShallow){const d=Rt(i);if(!gt(s)&&!Rt(s)&&(i=ke(i),s=ke(s)),!o&&tt(i)&&!tt(s))return d||(i.value=s),!0}const r=o?Number(n)<t.length:Ce(t,n),u=Reflect.set(t,n,s,tt(t)?t:l);return t===ke(l)&&u&&(r?Ut(s,i)&&nn(t,"set",n,s):nn(t,"add",n,s)),u}deleteProperty(t,n){const s=Ce(t,n);t[n];const l=Reflect.deleteProperty(t,n);return l&&s&&nn(t,"delete",n,void 0),l}has(t,n){const s=Reflect.has(t,n);return(!zt(n)||!Yr.has(n))&&Ze(t,"has",n),s}ownKeys(t){return Ze(t,"iterate",fe(t)?"length":qn),Reflect.ownKeys(t)}}class sc extends Zr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const lc=new ea,ic=new sc,oc=new ea(!0);const Pi=e=>e,il=e=>Reflect.getPrototypeOf(e);function rc(e,t,n){return function(...s){const l=this.__v_raw,i=ke(l),o=bn(i),r=e==="entries"||e===Symbol.iterator&&o,u=e==="keys"&&o,d=l[e](...s),c=n?Pi:t?_n:bt;return!t&&Ze(i,"iterate",u?Ei:qn),Je(Object.create(d),{next(){const{value:p,done:_}=d.next();return _?{value:p,done:_}:{value:r?[c(p[0]),c(p[1])]:c(p),done:_}}})}}function ol(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function ac(e,t){const n={get(l){const i=this.__v_raw,o=ke(i),r=ke(l);e||(Ut(l,r)&&Ze(o,"get",l),Ze(o,"get",r));const{has:u}=il(o),d=t?Pi:e?_n:bt;if(u.call(o,l))return d(i.get(l));if(u.call(o,r))return d(i.get(r));i!==o&&i.get(l)},get size(){const l=this.__v_raw;return!e&&Ze(ke(l),"iterate",qn),l.size},has(l){const i=this.__v_raw,o=ke(i),r=ke(l);return e||(Ut(l,r)&&Ze(o,"has",l),Ze(o,"has",r)),l===r?i.has(l):i.has(l)||i.has(r)},forEach(l,i){const o=this,r=o.__v_raw,u=ke(r),d=t?Pi:e?_n:bt;return!e&&Ze(u,"iterate",qn),r.forEach((c,p)=>l.call(i,d(c),d(p),o))}};return Je(n,e?{add:ol("add"),set:ol("set"),delete:ol("delete"),clear:ol("clear")}:{add(l){const i=ke(this),o=il(i),r=ke(l),u=!t&&!gt(l)&&!Rt(l)?r:l;return o.has.call(i,u)||Ut(l,u)&&o.has.call(i,l)||Ut(r,u)&&o.has.call(i,r)||(i.add(u),nn(i,"add",u,u)),this},set(l,i){!t&&!gt(i)&&!Rt(i)&&(i=ke(i));const o=ke(this),{has:r,get:u}=il(o);let d=r.call(o,l);d||(l=ke(l),d=r.call(o,l));const c=u.call(o,l);return o.set(l,i),d?Ut(i,c)&&nn(o,"set",l,i):nn(o,"add",l,i),this},delete(l){const i=ke(this),{has:o,get:r}=il(i);let u=o.call(i,l);u||(l=ke(l),u=o.call(i,l)),r&&r.call(i,l);const d=i.delete(l);return u&&nn(i,"delete",l,void 0),d},clear(){const l=ke(this),i=l.size!==0,o=l.clear();return i&&nn(l,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=rc(l,e,t)}),n}function Zi(e,t){const n=ac(e,t);return(s,l,i)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(Ce(n,l)&&l in s?n:s,l,i)}const uc={get:Zi(!1,!1)},cc={get:Zi(!1,!0)},dc={get:Zi(!0,!1)};const ta=new WeakMap,na=new WeakMap,sa=new WeakMap,fc=new WeakMap;function pc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function it(e){return Rt(e)?e:eo(e,!1,lc,uc,ta)}function mc(e){return eo(e,!1,oc,cc,na)}function Ai(e){return eo(e,!0,ic,dc,sa)}function eo(e,t,n,s,l){if(!Pe(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=l.get(e);if(i)return i;const o=pc(Du(e));if(o===0)return e;const r=new Proxy(e,o===2?s:n);return l.set(e,r),r}function ln(e){return Rt(e)?ln(e.__v_raw):!!(e&&e.__v_isReactive)}function Rt(e){return!!(e&&e.__v_isReadonly)}function gt(e){return!!(e&&e.__v_isShallow)}function to(e){return e?!!e.__v_raw:!1}function ke(e){const t=e&&e.__v_raw;return t?ke(t):e}function hc(e){return!Ce(e,"__v_skip")&&Object.isExtensible(e)&&Dr(e,"__v_skip",!0),e}const bt=e=>Pe(e)?it(e):e,_n=e=>Pe(e)?Ai(e):e;function tt(e){return e?e.__v_isRef===!0:!1}function se(e){return vc(e,!1)}function vc(e,t){return tt(e)?e:new gc(e,t)}class gc{constructor(t,n){this.dep=new Yi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:ke(t),this._value=n?t:bt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||gt(t)||Rt(t);t=s?t:ke(t),Ut(t,n)&&(this._rawValue=t,this._value=s?t:bt(t),this.dep.trigger())}}function k(e){return tt(e)?e.value:e}const bc={get:(e,t,n)=>t==="__v_raw"?e:k(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const l=e[t];return tt(l)&&!tt(n)?(l.value=n,!0):Reflect.set(e,t,n,s)}};function la(e){return ln(e)?e:new Proxy(e,bc)}class yc{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Yi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ds-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Oe!==this)return Hr(this,!0),!0}get value(){const t=this.dep.track();return Gr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function wc(e,t,n=!1){let s,l;return ye(e)?s=e:(s=e.get,l=e.set),new yc(s,l,n)}const rl={},kl=new WeakMap;let On;function _c(e,t=!1,n=On){if(n){let s=kl.get(n);s||kl.set(n,s=[]),s.push(e)}}function xc(e,t,n=ze){const{immediate:s,deep:l,once:i,scheduler:o,augmentJob:r,call:u,onStop:d}=n,c=f=>l?f:gt(f)||l===!1||l===0?Vt(f,1):Vt(f);let p,_,E,P,M=!1,A=!1;if(tt(e)?(_=()=>e.value,M=gt(e)):ln(e)?(_=()=>c(e),M=!0):fe(e)?(A=!0,M=e.some(f=>ln(f)||gt(f)),_=()=>e.map(f=>{if(tt(f))return f.value;if(ln(f))return c(f);if(ye(f))return u?u(f,2):f()})):ye(e)?t?_=u?()=>u(e,2):e:_=()=>{if(E){Gt();try{E()}finally{Jt()}}const f=On;On=p;try{return u?u(e,3,[P]):e(P)}finally{On=f}}:_=Wt,t&&l){const f=_,m=l===!0?1/0:l;_=()=>Vt(f(),A?m+1:m)}const V=Fr(),B=()=>{p.stop(),V&&V.active&&Ki(V.effects,p)};let D=!1;if(i&&t){const f=t;t=(...m)=>{D=!0;try{return f(...m)}finally{B()}}}let N=A?new Array(e.length).fill(rl):rl;const $=f=>{if(!(D||!(p.flags&1)||!p.dirty&&!f))if(t){const m=p.run();if(f||l||M||(A?m.some((w,S)=>Ut(w,N[S])):Ut(m,N))){const w=On;Gt();try{E&&E(),On=p;const S=[m,N===rl?void 0:A&&N[0]===rl?[]:N,P];N=m,u?u(t,3,S):t(...S)}finally{On=w,Jt()}}}else p.run()};return r&&r($),p=new jr(_),p.scheduler=o?()=>o($,!1):$,P=f=>_c(f,!1,p),E=p.onStop=()=>{const f=kl.get(p);if(f){if(u)u(f,4);else for(const m of f)m();kl.delete(p)}},d&&(p.onStop=()=>{E(),d()}),t?s?$(!0):N=p.run():o?o($.bind(null,!0),!0):p.run(),B.pause=p.pause.bind(p),B.resume=p.resume.bind(p),B.stop=B,B}function Vt(e,t=1/0,n){if(t<=0||!Pe(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,tt(e))Vt(e.value,t,n);else if(fe(e))if(ln(e)&&!Rt(e)&&!gt(e)){const s=ke(e);Ze(s,"iterate",ns);for(let l=0;l<s.length;l++){const i=s[l];Vt(tt(i)?i:bt(i),t,n)}}else for(let s=0;s<e.length;s++)Vt(e[s],t,n);else if(dn(e)||bn(e))e.forEach(s=>{Vt(s,t,n)});else if(Rr(e)){for(const l in e)Vt(e[l],t,n);const s=ke(e);for(const l of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,l)&&Vt(e[l],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ys(e,t,n,s){try{return s?e(...s):e()}catch(l){Kl(l,t,n)}}function St(e,t,n,s){if(ye(e)){const l=Ys(e,t,n,s);return l&&zr(l)&&l.catch(i=>{Kl(i,t,n,void 0,!0)}),l}if(fe(e)){const l=[];for(let i=0;i<e.length;i++)l.push(St(e[i],t,n,s));return l}}function Kl(e,t,n,s=!0,l=!1){const i=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||ze;if(t){let u=t.parent;const d=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;u;){const p=u.ec;if(p&&!u.isUnmounted&&(!l||u.scope.active)){for(let _=0;_<p.length;_++)if(p[_](e,d,c)===!1)return}u=u.parent}if(o){Gt(),Ys(o,null,10,[e,d,c]),Jt();return}}kc(e,n,i,s,r)}function kc(e,t,n,s=!0,l=!1){if(l)throw e;console.error(e)}const rt=[];let $t=-1;const qt=[];let vn=null,Qn=0;const ia=Promise.resolve();let Cl=null;function yn(e){const t=Cl||ia;return e?t.then(this?e.bind(this):e):t}function Cc(e){let t=$t+1,n=rt.length;for(;t<n;){const s=t+n>>>1,l=rt[s],i=Bs(l);i<e||i===e&&l.flags&2?t=s+1:n=s}return t}function Wl(e){if(!(e.flags&1)){const t=Bs(e),n=rt[rt.length-1];!n||!(e.flags&2)&&t>=Bs(n)?rt.push(e):rt.splice(Cc(t),0,e),e.flags|=1,oa()}}function oa(){Cl||(Cl=ia.then(ua))}function Sc(e){if(!fe(e))vn&&e.id===-1?vn.splice(Qn+1,0,e):e.flags&1||(qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)qt.push(e[t]);oa()}function ra(e,t,n,s=$t+1){for(;s<rt.length;s++){const l=rt[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;rt.splice(s,1),s=e?s-1:$t,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function aa(e,t,n=0){if(qt.length){let s=qt,l=0;if(t){s=[];for(let o=0;o<qt.length;o++){const r=qt[o];(r.i!==void 0?!r.i||r.i.uid<n:t.has(r))?qt[l++]=r:s.push(r)}}const i=[...new Set(s)].sort((o,r)=>Bs(o)-Bs(r));if(qt.length=l,vn){for(let o=0;o<i.length;o++)vn.push(i[o]);return}for(vn=i,Qn=0;Qn<vn.length;Qn++){const o=vn[Qn];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}vn=null,Qn=0}}let di=!1;function Mc(e,t){if(di){e();return}const n=t===void 0?void 0:new Set(qt);e(),di=!0;try{ra(void 0,t),aa(void 0,n,t)}finally{di=!1}}const Bs=e=>e.id==null?e.flags&2?-1:1/0:e.id;function ua(e){try{for($t=0;$t<rt.length;$t++){const t=rt[$t];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Ys(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;$t<rt.length;$t++){const t=rt[$t];t&&(t.flags&=-2)}$t=-1,rt.length=0,aa(),Cl=null,(rt.length||qt.length)&&ua()}}let lt=null,ca=null;function Sl(e){const t=lt;return lt=e,ca=e&&e.type.__scopeId||null,t}function we(e,t=lt,n){if(!t||e._n)return e;const s=(...l)=>{s._d&&El(-1);const i=Sl(t),o=on.length;let r;try{r=e(...l)}finally{for(let u=on.length;u>o;u--)oo();Sl(i),s._d&&El(1)}return r};return s._n=!0,s._c=!0,s._d=!0,s}function Me(e,t){if(lt===null)return e;const n=Yl(lt),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[i,o,r,u=ze]=t[l];i&&(ye(i)&&(i={mounted:i,updated:i}),i.deep&&Vt(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:r,modifiers:u}))}return e}function Pn(e,t,n,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const r=t&&t._mount;r&&(r._latest=e,e._mount=r)}else if(s==="mounted"){const r=e._latest;e._mount=e._latest=void 0,r&&(l=r,r._mount=void 0)}const i=l.dirs,o=t&&t.dirs;for(let r=0;r<i.length;r++){let u=i[r];o?u.oldValue=o[r].value:s==="mounted"&&u.oldValue!==void 0&&(u=Je({},u,{oldValue:void 0}));let d=u.dir[s];d&&(Gt(),St(d,n,8,[e.el,u,l,t]),Jt())}}function Tc(e,t){if(at){let n=at.provides;const s=at.parent&&at.parent.provides;s===n&&(n=at.provides=Object.create(s)),n[e]=t}}function vl(e,t,n=!1){const s=Na();if(s||ts){let l=ts?ts._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return n&&ye(t)?t.call(s&&s.proxy):t}}const $c=Symbol.for("v-scx"),Ec=()=>vl($c);function Pc(e,t){return no(e,null,t)}function je(e,t,n){return no(e,t,n)}function no(e,t,n=ze){const{immediate:s,deep:l,flush:i,once:o}=n,r=Je({},n),u=t&&s||!t&&i!=="post";let d;if(js){if(i==="sync"){const P=Ec();d=P.__watcherHandles||(P.__watcherHandles=[])}else if(!u){const P=()=>{};return P.stop=Wt,P.resume=Wt,P.pause=Wt,P}}let c=at,p;if(c&&Fr()!==c.scope)if(c.scope.active){const P=c.scope.run(()=>new qr);P.run(()=>Qu(()=>Promise.resolve().then(()=>{c=null,p&&(p.i=null)}))),r.onStop=()=>P.stop()}else c=null;r.call=(P,M,A)=>St(P,c,M,A);let _=!1;i==="post"?r.scheduler=P=>{P.i=c,nt(P,c&&c.suspense)}:i!=="sync"&&(_=!0,r.scheduler=(P,M)=>{M?P():Wl(P)}),r.augmentJob=P=>{p=P,t&&(P.flags|=4),_&&(P.flags|=2,c&&(P.id=c.uid,P.i=c))};const E=xc(e,t,r);return js&&(d?d.push(E):u&&E()),E}function Ac(e,t,n){const s=this.proxy,l=Ne(e)?e.includes(".")?da(s,e):()=>s[e]:e.bind(s,s);let i;ye(t)?i=t:(i=t.handler,n=t);const o=Zs(this),r=no(l,i.bind(s),n);return o(),r}function da(e,t){const n=t.split(".");return()=>{let s=e;for(let l=0;l<n.length&&s;l++)s=s[n[l]];return s}}const hn=new WeakMap,fa=Symbol("_vte"),Gl=e=>e.__isTeleport,Bn=e=>e&&(e.disabled||e.disabled===""),Lc=e=>e&&(e.defer||e.defer===""),Ao=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Lo=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Li=(e,t)=>{const n=e&&e.to;return Ne(n)?t?t(n):null:n},zc={name:"Teleport",__isTeleport:!0,process(e,t,n,s,l,i,o,r,u,d){const{mc:c,pc:p,pbc:_,o:{insert:E,querySelector:P,createText:M,createComment:A,parentNode:V}}=d,B=Bn(t.props);let{dynamicChildren:D}=t;const N=(m,w,S)=>{m.shapeFlag&16&&c(m.children,w,S,l,i,o,r,u)},$=(m=t)=>{const w=Bn(m.props),S=m.target=Li(m.props,P),R=zi(S,m,M,E);S&&(o!=="svg"&&Ao(S)?o="svg":o!=="mathml"&&Lo(S)&&(o="mathml"),l&&l.isCE&&(l.ce._teleportTargets||(l.ce._teleportTargets=new Set)).add(S),w||(N(m,S,R),Cs(m,!1)))},f=m=>{const w=()=>{if(hn.get(m)===w){if(hn.delete(m),Bn(m.props)){const S=V(m.el)||n;N(m,S,m.anchor),Cs(m,!0)}$(m)}};hn.set(m,w),nt(w,i)};if(e==null){const m=t.el=M(""),w=t.anchor=M("");if(E(m,n,s),E(w,n,s),Lc(t.props)||i&&i.pendingBranch){f(t);return}B&&(N(t,n,w),Cs(t,!0)),$()}else{t.el=e.el;const m=t.anchor=e.anchor,w=hn.get(e);if(w){w.flags|=8,hn.delete(e),f(t);return}t.targetStart=e.targetStart;const S=t.target=e.target,R=t.targetAnchor=e.targetAnchor,Y=Bn(e.props),q=Y?n:S,ce=Y?m:R;if(o==="svg"||Ao(S)?o="svg":(o==="mathml"||Lo(S))&&(o="mathml"),D?(_(e.dynamicChildren,D,q,l,i,o,r),io(e,t,!0)):u||p(e,t,q,ce,l,i,o,r,!1),B)Y?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):al(t,n,m,d,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const _e=Li(t.props,P);_e&&(t.target=_e,al(t,_e,null,d,0))}else Y&&al(t,S,R,d,1);Cs(t,B)}},remove(e,t,n,{um:s,o:{remove:l}},i){const{shapeFlag:o,children:r,anchor:u,targetStart:d,targetAnchor:c,target:p,props:_}=e,E=Bn(_),P=i||!E,M=hn.get(e);if(M&&(M.flags|=8,hn.delete(e)),p&&(l(d),l(c)),i&&l(u),!M&&(E||p)&&o&16)for(let A=0;A<r.length;A++){const V=r[A];s(V,t,n,P,!!V.dynamicChildren)}},move:al,hydrate:Ic};function al(e,t,n,{o:{insert:s},m:l},i=2){i===0&&(e.targetStart&&s(e.targetStart,t,n),s(e.targetAnchor,t,n),n=e.targetAnchor);const{el:o,anchor:r,shapeFlag:u,children:d,props:c}=e,p=i===2;if(p&&s(o,t,n),!hn.has(e)&&(!p||Bn(c))&&u&16)for(let _=0;_<d.length;_++)l(d[_],t,n,2);p&&s(r,t,n)}function Ic(e,t,n,s,l,i,{o:{nextSibling:o,parentNode:r,querySelector:u,insert:d,createText:c}},p){function _(A,V){let B=V;for(;B;){if(B&&B.nodeType===8){if(B.data==="teleport start anchor")t.targetStart=B;else if(B.data==="teleport anchor"){t.targetAnchor=B,A._lpa=t.targetAnchor&&o(t.targetAnchor);break}}B=o(B)}}function E(A,V){V.anchor=p(o(A),V,r(A),n,s,l,i)}const P=t.target=Li(t.props,u),M=Bn(t.props);if(P){const A=P._lpa||P.firstChild;if(t.shapeFlag&16)if(M)_(P,A),E(e,t),t.targetAnchor||zi(P,t,c,d,r(e)===P?e:null);else{t.anchor=o(e),_(P,A);const V=!!t.targetAnchor;V||zi(P,t,c,d),p(V?A&&o(A):null,t,P,n,s,l,i,t.targetAnchor)}Cs(t,M)}else M&&t.shapeFlag&16&&(E(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}const Rc=zc;function Cs(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function zi(e,t,n,s,l=null){const i=t.targetStart=n(""),o=t.targetAnchor=n("");return i[fa]=o,e&&(s(i,e,l),s(o,e,l)),o}const ft=Symbol("_leaveCb"),ws=Symbol("_enterCb");function Oc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return wt(()=>{e.isMounted=!0}),Mt(()=>{e.isUnmounting=!0}),e}const _t=[Function,Array],pa={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_t,onEnter:_t,onAfterEnter:_t,onEnterCancelled:_t,onBeforeLeave:_t,onLeave:_t,onAfterLeave:_t,onLeaveCancelled:_t,onBeforeAppear:_t,onAppear:_t,onAfterAppear:_t,onAppearCancelled:_t},Dc={name:"BaseTransition",props:pa,setup(e,{slots:t}){const n=Na(),s=Oc();return()=>{const l=t.default&&va(t.default(),!0),i=l&&l.length?ma(l):n.subTree?F():void 0;if(!i)return;const o=ke(e),{mode:r}=o;if(s.isLeaving)return fi(i);const u=Ml(i);if(!u)return fi(i);const d=Ii(u,o,s,n);u.type!==et&&Fn(u,d);let c=n.subTree&&Ml(n.subTree);if(c&&c.type!==et&&!Nn(c,u)&&Ns(n.subTree)){let p=Ii(c,o,s,n);if(Fn(c,p),r==="out-in"&&u.type!==et)return s.isLeaving=!0,p.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const _=()=>{n.job.flags&8||n.update()};_.i=n,Wl(_)}else n.update();delete p.afterLeave,c=void 0},fi(i);r==="in-out"&&u.type!==et?p.delayLeave=(_,E,P)=>{const M=ha(s,c);M[String(c.key)]=c,_[ft]=()=>{E(),_[ft]=void 0,delete d.delayedLeave,delete p.delayLeave,c=void 0},d.delayedLeave=()=>{P(),delete d.delayedLeave,delete p.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return i}}};function ma(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==et){t=n;break}}return t}const Bc=Dc;function ha(e,t){const{leavingVNodes:n}=e;let s=n.get(t.type);return s||(s=Object.create(null),n.set(t.type,s)),s}function Ii(e,t,n,s){const{appear:l,mode:i,persisted:o=!1,onBeforeEnter:r,onEnter:u,onAfterEnter:d,onEnterCancelled:c,onBeforeLeave:p,onLeave:_,onAfterLeave:E,onLeaveCancelled:P,onBeforeAppear:M,onAppear:A,onAfterAppear:V,onAppearCancelled:B}=t,D=String(e.key),N=ha(n,e),$=(w,S)=>{w&&St(w,s,9,S)},f=(w,S)=>{const R=S[1];$(w,S),fe(w)?w.every(Y=>Y.length<=1)&&R():w.length<=1&&R()},m={mode:i,persisted:o,beforeEnter(w){let S=r;if(!n.isMounted)if(l)S=M||r;else return;w[ft]&&w[ft](!0);const R=N[D];if(R&&Nn(e,R)){let Y=R.el[ft];if(!Y){const q=Ns(R);Y=q&&q.el[ft]}Y&&Y()}$(S,[w])},enter(w){if(w[ft]){m.delayedLeave&&m.delayedLeave();return}let S=u,R=d,Y=c;if(!n.isMounted)if(l)S=A||u,R=V||d,Y=B||c;else return;let q=!1;w[ws]=_e=>{q||(q=!0,_e?$(Y,[w]):$(R,[w]),m.delayedLeave&&m.delayedLeave(),w[ws]=void 0)};const ce=w[ws].bind(null,!1);S?f(S,[w,ce]):ce()},leave(w,S){const R=String(e.key);if(w[ws]&&w[ws](!0),n.isUnmounting)return S();$(p,[w]);let Y=!1;w[ft]=ce=>{Y||(Y=!0,S(),ce?$(P,[w]):$(E,[w]),w[ft]=void 0,N[R]===e&&delete N[R])};const q=w[ft].bind(null,!1);N[R]=e,_?f(_,[w,q]):q()},clone(w){const S=Ii(w,t,n,s);return S.afterLeave=()=>{m.afterLeave&&m.afterLeave()},S.delayLeave=(R,Y,q)=>{m.delayLeave?m.delayLeave(R,Y,q):q()},S.delayedLeave=()=>{m.delayedLeave&&m.delayedLeave()},S}};return m}function fi(e){if(Jl(e))return e=xn(e),e.children=null,e}function Ml(e){if(!Jl(e))return Gl(e.type)&&e.children?ma(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ye(n.default))return n.default()}}function Fn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Fn(Gl(n.type)&&Ml(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&Fn(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===te&&fe(e.children)){const n=Ca(e.children,!1);n&&Fn(n,t)}}function va(e,t=!1,n){let s=[],l=0;for(let i=0;i<e.length;i++){let o=e[i];const r=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===te?(o.patchFlag&128&&l++,s=s.concat(va(o.children,t,r))):(t||o.type!==et)&&s.push(r!=null?xn(o,{key:r}):o)}if(l>1)for(let i=0;i<s.length;i++)s[i].patchFlag=-2;return s}function Ns(e){if(e.component)return Ns(e.component.subTree);if(e.type===te){const t=fe(e.children)&&Ca(e.children,!1);return t?Ns(t):void 0}if(e.type!==et)return e}function ga(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function zo(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Tl=new WeakMap;function zs(e,t,n,s,l=!1){if(fe(e)){e.forEach((M,A)=>zs(M,t&&(fe(t)?t[A]:t),n,s,l));return}if(es(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&zs(e,t,n,s.component.subTree);return}const i=s.shapeFlag&4?Yl(s.component):s.el,o=l?null:i,{i:r,r:u}=e,d=t&&t.r,c=r.refs===ze?r.refs={}:r.refs,p=r.setupState,_=ke(p),E=p===ze?Lr:M=>zo(c,M)?!1:Ce(_,M),P=(M,A)=>!(A&&zo(c,A));if(d!=null&&d!==u){if(Io(t),Ne(d))c[d]=null,E(d)&&(p[d]=null);else if(tt(d)){const M=t;P(d,M.k)&&(d.value=null),M.k&&(c[M.k]=null)}}if(ye(u))Ys(u,r,12,[o,c]);else{const M=Ne(u),A=tt(u);if(M||A){const V=()=>{if(e.f){const B=M?E(u)?p[u]:c[u]:P()||!e.k?u.value:c[e.k];if(l)fe(B)&&Ki(B,i);else if(fe(B))B.includes(i)||B.push(i);else if(M)c[u]=[i],E(u)&&(p[u]=c[u]);else{const D=[i];P(u,e.k)&&(u.value=D),e.k&&(c[e.k]=D)}}else M?(c[u]=o,E(u)&&(p[u]=o)):A&&(P(u,e.k)&&(u.value=o),e.k&&(c[e.k]=o))};if(o){const B=()=>{V(),Tl.delete(e)};B.id=-1,Tl.set(e,B),nt(B,n)}else Io(e),V()}}}function Io(e){const t=Tl.get(e);t&&(t.flags|=8,Tl.delete(e))}Ul().requestIdleCallback;Ul().cancelIdleCallback;const es=e=>!!e.type.__asyncLoader,Jl=e=>e.type.__isKeepAlive;function Nc(e,t){ba(e,"a",t)}function Vc(e,t){ba(e,"da",t)}function ba(e,t,n=at){const s=e.__wdc||(e.__wdc=()=>{let l=n;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(Vs(t,s,n),n){let l=n.parent;for(;l&&l.parent;)Jl(l.parent.vnode)&&qc(s,t,n,l),l=l.parent}}function qc(e,t,n,s){const l=Vs(t,e,s,!0),i=Vs("um",()=>Ki(s[t],l),n);i.flags=16}function Vs(e,t,n=at,s=!1){if(n){const l=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{Gt();const r=Zs(n),u=St(t,n,e,o);return r(),Jt(),u});return s?l.unshift(i):l.push(i),i}}const fn=e=>(t,n=at)=>{(!js||e==="sp")&&Vs(e,(...s)=>t(...s),n)},Fc=fn("bm"),wt=fn("m"),jc=fn("bu"),Uc=fn("u"),Mt=fn("bum"),Hc=fn("um"),Kc=fn("sp"),Wc=fn("rtg"),Gc=fn("rtc");function Jc(e,t=at){Vs("ec",e,t)}const Qc=Symbol.for("v-ndc");function be(e,t,n,s){let l;const i=n,o=fe(e);if(o||Ne(e)){const r=o&&ln(e);let u=!1,d=!1;r&&(u=!gt(e),d=Rt(e),e=Hl(e)),l=new Array(e.length);for(let c=0,p=e.length;c<p;c++)l[c]=t(u?d?_n(bt(e[c])):bt(e[c]):e[c],c,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let r=0;r<e;r++)l[r]=t(r+1,r,void 0,i)}else if(Pe(e))if(e[Symbol.iterator])l=Array.from(e,(r,u)=>t(r,u,void 0,i));else{const r=Object.keys(e);l=new Array(r.length);for(let u=0,d=r.length;u<d;u++){const c=r[u];l[u]=t(e[c],c,u,i)}}else l=[];return l}function ss(e,t,n,s,l,i){if(n==null&&(n={}),lt.ce||lt.parent&&es(lt.parent)&&lt.parent.ce){const d=n,c=Object.keys(d).length>0;return t!=="default"&&(d.name=t),h(),Se(te,null,[g("slot",d,s&&s())],c?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);const r=on.length;h();let u;try{const d=o&&ya(o(n)),c=n.key||i||d&&d.key;u=Se(te,{key:(c&&!zt(c)?c:`_${t}`)+(!d&&s?"_fb":"")},d||(s?s():[]),d&&e._===1?64:-2)}catch(d){for(let c=on.length;c>r;c--)oo();throw d}finally{o&&o._c&&(o._d=!0)}return u}function ya(e){return e.some(t=>ls(t)?!(t.type===et||t.type===te&&!ya(t.children)):!0)?e:null}const Ri=e=>e?Va(e)?Yl(e):Ri(e.parent):null,Is=Je(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ri(e.parent),$root:e=>Ri(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>_a(e),$forceUpdate:e=>e.f||(e.f=()=>{Wl(e.update)}),$nextTick:e=>e.n||(e.n=yn.bind(e.proxy)),$watch:e=>Ac.bind(e)}),pi=(e,t)=>e!==ze&&!e.__isScriptSetup&&Ce(e,t),Xc={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:l,props:i,accessCache:o,type:r,appContext:u}=e;if(t[0]!=="$"){const _=o[t];if(_!==void 0)switch(_){case 1:return s[t];case 2:return l[t];case 4:return n[t];case 3:return i[t]}else{if(pi(s,t))return o[t]=1,s[t];if(l!==ze&&Ce(l,t))return o[t]=2,l[t];if(Ce(i,t))return o[t]=3,i[t];if(n!==ze&&Ce(n,t))return o[t]=4,n[t];Oi&&(o[t]=0)}}const d=Is[t];let c,p;if(d)return t==="$attrs"&&Ze(e.attrs,"get",""),d(e);if((c=r.__cssModules)&&(c=c[t]))return c;if(n!==ze&&Ce(n,t))return o[t]=4,n[t];if(p=u.config.globalProperties,Ce(p,t))return p[t]},set({_:e},t,n){const{data:s,setupState:l,ctx:i}=e;return pi(l,t)?(l[t]=n,!0):s!==ze&&Ce(s,t)?(s[t]=n,!0):Ce(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:l,props:i,type:o}},r){let u;return!!(n[r]||e!==ze&&r[0]!=="$"&&Ce(e,r)||pi(t,r)||Ce(i,r)||Ce(s,r)||Ce(Is,r)||Ce(l.config.globalProperties,r)||(u=o.__cssModules)&&u[r])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ce(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Ro(e){return fe(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Oi=!0;function Yc(e){const t=_a(e),n=e.proxy,s=e.ctx;Oi=!1,t.beforeCreate&&Oo(t.beforeCreate,e,"bc");const{data:l,computed:i,methods:o,watch:r,provide:u,inject:d,created:c,beforeMount:p,mounted:_,beforeUpdate:E,updated:P,activated:M,deactivated:A,beforeDestroy:V,beforeUnmount:B,destroyed:D,unmounted:N,render:$,renderTracked:f,renderTriggered:m,errorCaptured:w,serverPrefetch:S,expose:R,inheritAttrs:Y,components:q,directives:ce,filters:_e}=t;if(d&&Zc(d,s,null),o)for(const ne in o){const Q=o[ne];ye(Q)&&(s[ne]=Q.bind(n))}if(l){const ne=l.call(n,n);Pe(ne)&&(e.data=it(ne))}if(Oi=!0,i)for(const ne in i){const Q=i[ne],me=ye(Q)?Q.bind(n,n):ye(Q.get)?Q.get.bind(n,n):Wt,re=!ye(Q)&&ye(Q.set)?Q.set.bind(n):Wt,le=U({get:me,set:re});Object.defineProperty(s,ne,{enumerable:!0,configurable:!0,get:()=>le.value,set:oe=>le.value=oe})}if(r)for(const ne in r)wa(r[ne],s,n,ne);if(u){const ne=ye(u)?u.call(n):u;Reflect.ownKeys(ne).forEach(Q=>{Tc(Q,ne[Q])})}c&&Oo(c,e,"c");function Le(ne,Q){fe(Q)?Q.forEach(me=>ne(me.bind(n))):Q&&ne(Q.bind(n))}if(Le(Fc,p),Le(wt,_),Le(jc,E),Le(Uc,P),Le(Nc,M),Le(Vc,A),Le(Jc,w),Le(Gc,f),Le(Wc,m),Le(Mt,B),Le(Hc,N),Le(Kc,S),fe(R))if(R.length){const ne=e.exposed||(e.exposed={});R.forEach(Q=>{Object.defineProperty(ne,Q,{get:()=>n[Q],set:me=>n[Q]=me,enumerable:!0})})}else e.exposed||(e.exposed={});$&&e.render===Wt&&(e.render=$),Y!=null&&(e.inheritAttrs=Y),q&&(e.components=q),ce&&(e.directives=ce),S&&ga(e)}function Zc(e,t,n=Wt){fe(e)&&(e=Di(e));for(const s in e){const l=e[s];let i;Pe(l)?"default"in l?i=vl(l.from||s,l.default,!0):i=vl(l.from||s):i=vl(l),tt(i)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[s]=i}}function Oo(e,t,n){St(fe(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function wa(e,t,n,s){let l=s.includes(".")?da(n,s):()=>n[s];if(Ne(e)){const i=t[e];ye(i)&&je(l,i)}else if(ye(e))je(l,e.bind(n));else if(Pe(e))if(fe(e))e.forEach(i=>wa(i,t,n,s));else{const i=ye(e.handler)?e.handler.bind(n):t[e.handler];ye(i)&&je(l,i,e)}}function _a(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:l,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,r=i.get(t);let u;return r?u=r:!l.length&&!n&&!s?u=t:(u={},l.length&&l.forEach(d=>$l(u,d,o,!0)),$l(u,t,o)),Pe(t)&&i.set(t,u),u}function $l(e,t,n,s=!1){const{mixins:l,extends:i}=t;i&&$l(e,i,n,!0),l&&l.forEach(o=>$l(e,o,n,!0));for(const o in t)if(!(s&&o==="expose")){const r=ed[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}const ed={data:Do,props:Bo,emits:Bo,methods:Ss,computed:Ss,beforeCreate:ot,created:ot,beforeMount:ot,mounted:ot,beforeUpdate:ot,updated:ot,beforeDestroy:ot,beforeUnmount:ot,destroyed:ot,unmounted:ot,activated:ot,deactivated:ot,errorCaptured:ot,serverPrefetch:ot,components:Ss,directives:Ss,watch:nd,provide:Do,inject:td};function Do(e,t){return t?e?function(){return Je(ye(e)?e.call(this,this):e,ye(t)?t.call(this,this):t)}:t:e}function td(e,t){return Ss(Di(e),Di(t))}function Di(e){if(fe(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ot(e,t){return e?[...new Set([].concat(e,t))]:t}function Ss(e,t){return e?Je(Object.create(null),e,t):t}function Bo(e,t){return e?fe(e)&&fe(t)?[...new Set([...e,...t])]:Je(Object.create(null),Ro(e),Ro(t??{})):t}function nd(e,t){if(!e)return t;if(!t)return e;const n=Je(Object.create(null),e);for(const s in t)n[s]=ot(e[s],t[s]);return n}function xa(){return{app:null,config:{isNativeTag:Lr,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let sd=0;function ld(e,t){return function(s,l=null){ye(s)||(s=Je({},s)),l!=null&&!Pe(l)&&(l=null);const i=xa(),o=new WeakSet,r=[];let u=!1;const d=i.app={_uid:sd++,_component:s,_props:l,_container:null,_context:i,_instance:null,version:Dd,get config(){return i.config},set config(c){},use(c,...p){return o.has(c)||(c&&ye(c.install)?(o.add(c),c.install(d,...p)):ye(c)&&(o.add(c),c(d,...p))),d},mixin(c){return i.mixins.includes(c)||i.mixins.push(c),d},component(c,p){return p?(i.components[c]=p,d):i.components[c]},directive(c,p){return p?(i.directives[c]=p,d):i.directives[c]},mount(c,p,_){if(!u){const E=d._ceVNode||g(s,l);return E.appContext=i,_===!0?_="svg":_===!1&&(_=void 0),e(E,c,_),u=!0,d._container=c,c.__vue_app__=d,Yl(E.component)}},onUnmount(c){r.push(c)},unmount(){u&&(St(r,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(c,p){return i.provides[c]=p,d},runWithContext(c){const p=ts;ts=d;try{return c()}finally{ts=p}}};return d}}let ts=null;const id=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${At(t)}Modifiers`]||e[`${Mn(t)}Modifiers`];function od(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||ze;let l=n;const i=t.startsWith("update:"),o=i&&id(s,t.slice(7));o&&(o.trim&&(l=n.map(c=>Ne(c)?c.trim():c)),o.number&&(l=l.map(Xs)));let r,u=s[r=oi(t)]||s[r=oi(At(t))];!u&&i&&(u=s[r=oi(Mn(t))]),u&&St(u,e,6,l);const d=s[r+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[r])return;e.emitted[r]=!0,St(d,e,6,l)}}const rd=new WeakMap;function ka(e,t,n=!1){const s=n?rd:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const i=e.emits;let o={},r=!1;if(!ye(e)){const u=d=>{const c=ka(d,t,!0);c&&(r=!0,Je(o,c))};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}return!i&&!r?(Pe(e)&&s.set(e,null),null):(fe(i)?i.forEach(u=>o[u]=null):Je(o,i),Pe(e)&&s.set(e,o),o)}function Ql(e,t){return!e||!ql(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ce(e,t[0].toLowerCase()+t.slice(1))||Ce(e,Mn(t))||Ce(e,t))}function No(e){const{type:t,vnode:n,proxy:s,withProxy:l,propsOptions:[i],slots:o,attrs:r,emit:u,render:d,renderCache:c,props:p,data:_,setupState:E,ctx:P,inheritAttrs:M}=e,A=Sl(e);let V,B;try{if(n.shapeFlag&4){const N=l||s,$=N;V=Ft(d.call($,N,c,p,E,_,P)),B=r}else{const N=t;V=Ft(N.length>1?N(p,{attrs:r,slots:o,emit:u}):N(p,null)),B=t.props?r:ad(r)}}catch(N){on.length=0,Kl(N,e,1),V=g(et)}let D=V;if(B&&M!==!1){const N=Object.keys(B),{shapeFlag:$}=D;N.length&&$&7&&(i&&N.some(Fl)&&(B=ud(B,i)),D=xn(D,B,!1,!0))}if(n.dirs&&(D=xn(D,null,!1,!0),D.dirs=D.dirs?D.dirs.concat(n.dirs):n.dirs),n.transition){const N=Gl(D.type)&&Ml(D)||D;Fn(N,n.transition)}return V=D,Sl(A),V}function Ca(e,t=!0){let n;for(let s=0;s<e.length;s++){const l=e[s];if(ls(l)){if(l.type!==et||l.children==="v-if"){if(n)return;n=l}}else return}return n}const ad=e=>{let t;for(const n in e)(n==="class"||n==="style"||ql(n))&&((t||(t={}))[n]=e[n]);return t},ud=(e,t)=>{const n={};for(const s in e)(!Fl(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function cd(e,t,n){const{props:s,children:l,component:i}=e,{props:o,children:r,patchFlag:u}=t,d=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&u>=0){if(u&1024)return!0;if(u&16)return s?Vo(s,o,d):!!o;if(u&8){const c=t.dynamicProps;for(let p=0;p<c.length;p++){const _=c[p];if(Sa(o,s,_)&&!Ql(d,_))return!0}}}else return(l||r)&&(!r||!r.$stable)?!0:s===o?!1:s?o?Vo(s,o,d):!0:!!o;return!1}function Vo(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const i=s[l];if(!Ce(e,i)||Sa(t,e,i)&&!Ql(n,i))return!0}return!1}function Sa(e,t,n){const s=e[n],l=t[n];return n==="style"&&Pe(s)&&Pe(l)?!It(s,l):s!==l}function dd({vnode:e,parent:t,suspense:n},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const Ma={},Ta=()=>Object.create(Ma),$a=e=>Object.getPrototypeOf(e)===Ma;function fd(e,t,n,s=!1){const l={},i=Ta();e.propsDefaults=Object.create(null),Ea(e,t,l,i);for(const o in e.propsOptions[0])o in l||(l[o]=void 0);n?e.props=s?l:mc(l):e.type.props?e.props=l:e.props=i,e.attrs=i}function pd(e,t,n,s){const{props:l,attrs:i,vnode:{patchFlag:o}}=e,r=ke(l),[u]=e.propsOptions;let d=!1;if((s||o>0)&&!(o&16)){if(o&8){const c=e.vnode.dynamicProps;for(let p=0;p<c.length;p++){let _=c[p];if(Ql(e.emitsOptions,_))continue;const E=t[_];if(u)if(Ce(i,_))E!==i[_]&&(i[_]=E,d=!0);else{const P=At(_);l[P]=Bi(u,r,P,E,e,!1)}else E!==i[_]&&(i[_]=E,d=!0)}}}else{Ea(e,t,l,i)&&(d=!0);let c;for(const p in r)(!t||!Ce(t,p)&&((c=Mn(p))===p||!Ce(t,c)))&&(u?n&&(n[p]!==void 0||n[c]!==void 0)&&(l[p]=Bi(u,r,p,void 0,e,!0)):delete l[p]);if(i!==r)for(const p in i)(!t||!Ce(t,p))&&(delete i[p],d=!0)}d&&nn(e.attrs,"set","")}function Ea(e,t,n,s){const[l,i]=e.propsOptions;let o=!1,r;if(t)for(let u in t){if(Ps(u))continue;const d=t[u];let c;l&&Ce(l,c=At(u))?!i||!i.includes(c)?n[c]=d:(r||(r={}))[c]=d:Ql(e.emitsOptions,u)||(!(u in s)||d!==s[u])&&(s[u]=d,o=!0)}if(i){const u=ke(n),d=r||ze;for(let c=0;c<i.length;c++){const p=i[c];n[p]=Bi(l,u,p,d[p],e,!Ce(d,p))}}return o}function Bi(e,t,n,s,l,i){const o=e[n];if(o!=null){const r=Ce(o,"default");if(r&&s===void 0){const u=o.default;if(o.type!==Function&&!o.skipFactory&&ye(u)){const{propsDefaults:d}=l;if(n in d)s=d[n];else{const c=Zs(l);s=d[n]=u.call(null,t),c()}}else s=u;l.ce&&l.ce._setProp(n,s)}o[0]&&(i&&!r?s=!1:o[1]&&(s===""||s===Mn(n))&&(s=!0))}return s}const md=new WeakMap;function Pa(e,t,n=!1){const s=n?md:t.propsCache,l=s.get(e);if(l)return l;const i=e.props,o={},r=[];let u=!1;if(!ye(e)){const c=p=>{u=!0;const[_,E]=Pa(p,t,!0);Je(o,_),E&&r.push(...E)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!i&&!u)return Pe(e)&&s.set(e,Vn),Vn;if(fe(i))for(let c=0;c<i.length;c++){const p=At(i[c]);qo(p)&&(o[p]=ze)}else if(i)for(const c in i){const p=At(c);if(qo(p)){const _=i[c],E=o[p]=fe(_)||ye(_)?{type:_}:Je({},_),P=E.type;let M=!1,A=!0;if(fe(P))for(let V=0;V<P.length;++V){const B=P[V],D=ye(B)&&B.name;if(D==="Boolean"){M=!0;break}else D==="String"&&(A=!1)}else M=ye(P)&&P.name==="Boolean";E[0]=M,E[1]=A,(M||Ce(E,"default"))&&r.push(p)}}const d=[o,r];return Pe(e)&&s.set(e,d),d}function qo(e){return e[0]!=="$"&&!Ps(e)}const so=e=>e==="_"||e==="_ctx"||e==="$stable",lo=e=>fe(e)?e.map(Ft):[Ft(e)],hd=(e,t,n)=>{if(t._n)return t;const s=we((...l)=>lo(t(...l)),n);return s._c=!1,s},Aa=(e,t,n)=>{const s=e._ctx;for(const l in e){if(so(l))continue;const i=e[l];if(ye(i))t[l]=hd(l,i,s);else if(i!=null){const o=lo(i);t[l]=()=>o}}},La=(e,t)=>{const n=lo(t);e.slots.default=()=>n},za=(e,t,n)=>{for(const s in t)(n||!so(s))&&(e[s]=t[s])},vd=(e,t,n)=>{const s=e.slots=Ta();if(e.vnode.shapeFlag&32){const l=t._;l?(za(s,t,n),n&&Dr(s,"_",l,!0)):Aa(t,s)}else t&&La(e,t)},gd=(e,t,n)=>{const{vnode:s,slots:l}=e;let i=!0,o=ze;if(s.shapeFlag&32){const r=t._;r?n&&r===1?i=!1:za(l,t,n):(i=!t.$stable,Aa(t,l)),o=t}else t&&(La(e,t),o={default:1});if(i)for(const r in l)!so(r)&&o[r]==null&&delete l[r]},nt=kd;function bd(e){return yd(e)}function yd(e,t){const n=Ul();n.__VUE__=!0;const{insert:s,remove:l,patchProp:i,createElement:o,createText:r,createComment:u,setText:d,setElementText:c,parentNode:p,nextSibling:_,setScopeId:E=Wt,insertStaticContent:P}=e,M=(v,x,O,J=null,H=null,W=null,ee=void 0,Z=null,X=!!x.dynamicChildren)=>{if(v===x)return;v&&!Nn(v,x)&&(J=Wn(v),oe(v,H,W,!0),v=null),x.patchFlag===-2&&(X=!1,x.dynamicChildren=null),x.dynamicChildren&&v&&v.dynamicChildren&&v.dynamicChildren.hasOnce&&(x.dynamicChildren===Vn&&(x.dynamicChildren=[]),x.dynamicChildren.hasOnce=!0);const{type:K,ref:ue,shapeFlag:T}=x;switch(K){case Xl:A(v,x,O,J);break;case et:V(v,x,O,J);break;case gl:v==null&&B(x,O,J,ee);break;case te:q(v,x,O,J,H,W,ee,Z,X);break;default:T&1?$(v,x,O,J,H,W,ee,Z,X):T&6?ce(v,x,O,J,H,W,ee,Z,X):(T&64||T&128)&&K.process(v,x,O,J,H,W,ee,Z,X,pn)}ue!=null&&H?zs(ue,v&&v.ref,W,x||v,!x):ue==null&&v&&v.ref!=null&&zs(v.ref,null,W,v,!0)},A=(v,x,O,J)=>{if(v==null)s(x.el=r(x.children),O,J);else{const H=x.el=v.el;x.children!==v.children&&d(H,x.children)}},V=(v,x,O,J)=>{v==null?s(x.el=u(x.children||""),O,J):x.el=v.el},B=(v,x,O,J)=>{[v.el,v.anchor]=P(v.children,x,O,J,v.el,v.anchor)},D=({el:v,anchor:x},O,J)=>{let H;for(;v&&v!==x;)H=_(v),s(v,O,J),v=H;s(x,O,J)},N=({el:v,anchor:x})=>{let O;for(;v&&v!==x;)O=_(v),l(v),v=O;l(x)},$=(v,x,O,J,H,W,ee,Z,X)=>{if(x.type==="svg"?ee="svg":x.type==="math"&&(ee="mathml"),v==null)f(x,O,J,H,W,ee,Z,X);else{const K=v.el&&v.el._isVueCE?v.el:null;try{K&&K._beginPatch(),S(v,x,H,W,ee,Z,X)}finally{K&&K._endPatch()}}},f=(v,x,O,J,H,W,ee,Z)=>{let X,K;const{props:ue,shapeFlag:T,transition:L,dirs:z}=v;if(X=v.el=o(v.type,W,ue&&ue.is,ue),T&8?c(X,v.children):T&16&&w(v.children,X,null,J,H,mi(v,W),ee,Z),z&&Pn(v,null,J,"created"),m(X,v,v.scopeId,ee,J),ue){for(const ie in ue)ie!=="value"&&!Ps(ie)&&i(X,ie,null,ue[ie],W,J);"value"in ue&&i(X,"value",null,ue.value,W),(K=ue.onVnodeBeforeMount)&&Bt(K,J,v)}z&&Pn(v,null,J,"beforeMount");const j=wd(H,L);j?L.beforeEnter(X):L&&!L.persisted&&(X[xd]=!0),s(X,x,O),((K=ue&&ue.onVnodeMounted)||j||z)&&nt(()=>{try{K&&Bt(K,J,v),j&&L.enter(X),z&&Pn(v,null,J,"mounted")}finally{}},H)},m=(v,x,O,J,H)=>{if(O&&E(v,O),J)for(let W=0;W<J.length;W++)E(v,J[W]);if(H){let W=H.subTree;if(x===W||Ra(W.type)&&(W.ssContent===x||W.ssFallback===x)){const ee=H.vnode;m(v,ee,ee.scopeId,ee.slotScopeIds,H.parent)}}},w=(v,x,O,J,H,W,ee,Z,X=0)=>{for(let K=X;K<v.length;K++){const ue=v[K]=Z?tn(v[K]):Ft(v[K]);M(null,ue,x,O,J,H,W,ee,Z)}},S=(v,x,O,J,H,W,ee)=>{const Z=x.el=v.el;let{patchFlag:X,dynamicChildren:K,dirs:ue}=x;X|=v.patchFlag&16;const T=v.props||ze,L=x.props||ze;let z;if(O&&An(O,!1),(z=L.onVnodeBeforeUpdate)&&Bt(z,O,x,v),ue&&Pn(x,v,O,"beforeUpdate"),O&&An(O,!0),K&&(!v.dynamicChildren||v.dynamicChildren.length!==K.length)&&(X=0,ee=!1,K=null),(T.innerHTML&&L.innerHTML==null||T.textContent&&L.textContent==null)&&c(Z,""),K?R(v.dynamicChildren,K,Z,O,J,mi(x,H),W):ee||Q(v,x,Z,null,O,J,mi(x,H),W,!1),X>0){if(X&16)Y(Z,T,L,O,H);else if(X&2&&T.class!==L.class&&i(Z,"class",null,L.class,H),X&4&&i(Z,"style",T.style,L.style,H),X&8){const j=x.dynamicProps;for(let ie=0;ie<j.length;ie++){const de=j[ie],ge=T[de],he=L[de];(he!==ge||de==="value")&&i(Z,de,ge,he,H,O)}}X&1&&v.children!==x.children&&c(Z,x.children)}else!ee&&K==null&&Y(Z,T,L,O,H);((z=L.onVnodeUpdated)||ue)&&nt(()=>{z&&Bt(z,O,x,v),ue&&Pn(x,v,O,"updated")},J)},R=(v,x,O,J,H,W,ee)=>{for(let Z=0;Z<x.length;Z++){const X=v[Z],K=x[Z],ue=X.el||Rs(X),T=ue&&(X.type===te||!Nn(X,K)||X.shapeFlag&198)?p(ue):O;M(X,K,T,null,J,H,W,ee,!0)}},Y=(v,x,O,J,H)=>{if(x!==O){if(x!==ze)for(const W in x)!Ps(W)&&!(W in O)&&i(v,W,x[W],null,H,J);for(const W in O){if(Ps(W))continue;const ee=O[W],Z=x[W];ee!==Z&&W!=="value"&&i(v,W,Z,ee,H,J)}"value"in O&&i(v,"value",x.value,O.value,H)}},q=(v,x,O,J,H,W,ee,Z,X)=>{const K=x.el=v?v.el:r(""),ue=x.anchor=v?v.anchor:r("");let{patchFlag:T,dynamicChildren:L,slotScopeIds:z}=x;z&&(Z=Z?Z.concat(z):z),v==null?(s(K,O,J),s(ue,O,J),w(x.children||[],O,ue,H,W,ee,Z,X)):T>0&&T&64&&L&&v.dynamicChildren&&v.dynamicChildren.length===L.length?(R(v.dynamicChildren,L,O,H,W,ee,Z),(x.key!=null||H&&x===H.subTree)&&io(v,x,!0)):Q(v,x,O,ue,H,W,ee,Z,X)},ce=(v,x,O,J,H,W,ee,Z,X)=>{x.slotScopeIds=Z,v==null?x.shapeFlag&512?H.ctx.activate(x,O,J,ee,X):_e(x,O,J,H,W,ee,X):Ke(v,x,X)},_e=(v,x,O,J,H,W,ee)=>{const Z=v.component=Pd(v,J,H);if(Jl(v)&&(Z.ctx.renderer=pn),Ad(Z,!1,ee),Z.asyncDep){if(H&&H.registerDep(Z,Le,ee,W),!v.el){const X=Z.subTree=g(et);V(null,X,x,O),v.placeholder=X.el}}else Le(Z,v,x,O,H,W,ee)},Ke=(v,x,O)=>{const J=x.component=v.component;if(cd(v,x,O))if(J.asyncDep&&!J.asyncResolved){x.el=v.el,x.placeholder=v.placeholder,ne(J,x,O);return}else J.next=x,J.update();else x.el=v.el,x.placeholder=v.placeholder,J.vnode=x},Le=(v,x,O,J,H,W,ee)=>{const Z=()=>{if(v.isMounted){let{next:T,bu:L,u:z,parent:j,vnode:ie}=v;{const Re=Ia(v);if(Re){T&&(T.el=ie.el,ne(v,T,ee)),Re.asyncDep.then(()=>{const Ue=()=>{v.job.flags&8||(H&&H.pendingBranch?nt(Ue,H):K())};Ue.flags=48,nt(Ue,H)});return}}let de=T,ge;An(v,!1),T?(T.el=ie.el,ne(v,T,ee)):T=ie,L&&hl(L),(ge=T.props&&T.props.onVnodeBeforeUpdate)&&Bt(ge,j,T,ie),An(v,!0);const he=No(v),$e=v.subTree;v.subTree=he,M($e,he,p($e.el||Rs($e)),Wn($e),v,H,W),T.el=he.el,de===null&&dd(v,he.el),z&&nt(z,H),(ge=T.props&&T.props.onVnodeUpdated)&&nt(()=>Bt(ge,j,T,ie),H)}else{let T;const{el:L,props:z}=x,{bm:j,m:ie,parent:de,root:ge,type:he}=v,$e=es(x);An(v,!1),j&&hl(j),!$e&&(T=z&&z.onVnodeBeforeMount)&&Bt(T,de,x),An(v,!0);{ge.ce&&ge.ce._hasShadowRoot()&&ge.ce._injectChildStyle(he,v.parent?v.parent.type:void 0);const Re=v.subTree=No(v);M(null,Re,O,J,v,H,W),x.el=Re.el}if(ie&&nt(ie,H),!$e&&(T=z&&z.onVnodeMounted)){const Re=x;nt(()=>Bt(T,de,Re),H)}(x.shapeFlag&256||de&&es(de.vnode)&&de.vnode.shapeFlag&256)&&v.a&&nt(v.a,H),v.isMounted=!0,x=O=J=null}};v.scope.on();const X=v.effect=new jr(Z);v.scope.off();const K=v.update=X.run.bind(X),ue=v.job=X.runIfDirty.bind(X);ue.i=v,ue.id=v.uid,X.scheduler=()=>Wl(ue),An(v,!0),K()},ne=(v,x,O)=>{x.component=v;const J=v.vnode.props;v.vnode=x,v.next=null,pd(v,x.props,J,O),gd(v,x.children,O),Gt(),ra(v),Jt()},Q=(v,x,O,J,H,W,ee,Z,X=!1)=>{const K=v&&v.children,ue=v?v.shapeFlag:0,T=x.children,{patchFlag:L,shapeFlag:z}=x;if(L>0){if(L&128){re(K,T,O,J,H,W,ee,Z,X);return}else if(L&256){me(K,T,O,J,H,W,ee,Z,X);return}}z&8?(ue&16&&$n(K,H,W),T!==K&&c(O,T)):ue&16?z&16?re(K,T,O,J,H,W,ee,Z,X):$n(K,H,W,!0):(ue&8&&c(O,""),z&16&&w(T,O,J,H,W,ee,Z,X))},me=(v,x,O,J,H,W,ee,Z,X)=>{v=v||Vn,x=x||Vn;const K=v.length,ue=x.length,T=Math.min(K,ue);let L;for(L=0;L<T;L++){const z=x[L]=X?tn(x[L]):Ft(x[L]);M(v[L],z,O,null,H,W,ee,Z,X)}K>ue?$n(v,H,W,!0,!1,T):w(x,O,J,H,W,ee,Z,X,T)},re=(v,x,O,J,H,W,ee,Z,X)=>{let K=0;const ue=x.length;let T=v.length-1,L=ue-1;for(;K<=T&&K<=L;){const z=v[K],j=x[K]=X?tn(x[K]):Ft(x[K]);if(Nn(z,j))M(z,j,O,null,H,W,ee,Z,X);else break;K++}for(;K<=T&&K<=L;){const z=v[T],j=x[L]=X?tn(x[L]):Ft(x[L]);if(Nn(z,j))M(z,j,O,null,H,W,ee,Z,X);else break;T--,L--}if(K>T){if(K<=L){const z=L+1,j=z<ue?x[z].el:J;for(;K<=L;)M(null,x[K]=X?tn(x[K]):Ft(x[K]),O,j,H,W,ee,Z,X),K++}}else if(K>L)for(;K<=T;)oe(v[K],H,W,!0),K++;else{const z=K,j=K,ie=new Map;for(K=j;K<=L;K++){const Xe=x[K]=X?tn(x[K]):Ft(x[K]);Xe.key!=null&&ie.set(Xe.key,K)}let de,ge=0;const he=L-j+1;let $e=!1,Re=0;const Ue=new Array(he);for(K=0;K<he;K++)Ue[K]=0;for(K=z;K<=T;K++){const Xe=v[K];if(ge>=he){oe(Xe,H,W,!0);continue}let ct;if(Xe.key!=null)ct=ie.get(Xe.key);else for(de=j;de<=L;de++)if(Ue[de-j]===0&&Nn(Xe,x[de])){ct=de;break}ct===void 0?oe(Xe,H,W,!0):(Ue[ct-j]=K+1,ct>=Re?Re=ct:$e=!0,M(Xe,x[ct],O,null,H,W,ee,Z,X),ge++)}const gs=$e?_d(Ue):Vn;for(de=gs.length-1,K=he-1;K>=0;K--){const Xe=j+K,ct=x[Xe],Gn=x[Xe+1],bs=Xe+1<ue?Gn.el||Rs(Gn):J;Ue[K]===0?M(null,ct,O,bs,H,W,ee,Z,X):$e&&(de<0||K!==gs[de]?le(ct,O,bs,2):de--)}}},le=(v,x,O,J,H=null)=>{const{el:W,type:ee,transition:Z,children:X,shapeFlag:K}=v;if(K&6){le(v.component.subTree,x,O,J);return}if(K&128){v.suspense.move(x,O,J);return}if(K&64){ee.move(v,x,O,pn);return}if(ee===te){s(W,x,O);for(let T=0;T<X.length;T++)le(X[T],x,O,J);s(v.anchor,x,O);return}if(ee===gl){D(v,x,O);return}if(J!==2&&K&1&&Z)if(J===0)Z.persisted&&!W[ft]?s(W,x,O):(Z.beforeEnter(W),s(W,x,O),nt(()=>Z.enter(W),H));else{const{leave:T,delayLeave:L,afterLeave:z}=Z,j=()=>{v.ctx.isUnmounted?l(W):s(W,x,O)},ie=()=>{const de=W._isLeaving||!!W[ft];W._isLeaving&&W[ft](!0),Z.persisted&&!de?j():T(W,()=>{j(),z&&z()})};L?L(W,j,ie):ie()}else s(W,x,O)},oe=(v,x,O,J=!1,H=!1)=>{const{type:W,props:ee,ref:Z,children:X,dynamicChildren:K,shapeFlag:ue,patchFlag:T,dirs:L,cacheIndex:z,memo:j}=v;if((T===-2||K&&K.hasOnce)&&(H=!1),Z!=null&&(Gt(),zs(Z,null,O,v,!0),Jt()),z!=null&&(!v.ctx||v.ctx===x)&&(x.renderCache[z]=void 0),ue&256&&x.ctx.deactivate(v))return;const ie=ue&1&&L,de=!es(v);let ge;if(de&&(ge=ee&&ee.onVnodeBeforeUnmount)&&Bt(ge,x,v),ue&6)ii(v.component,O,J);else{if(ue&128){v.suspense.unmount(O,J);return}ie&&Pn(v,null,x,"beforeUnmount"),ue&64?v.type.remove(v,x,O,pn,J):K&&!K.hasOnce&&(W!==te||T>0&&T&64)?$n(K,x,O,!1,!0):(W===te&&T&384||!H&&ue&16)&&$n(X,x,O),J&&Tn(v)}const he=j!=null&&z==null;(de&&(ge=ee&&ee.onVnodeUnmounted)||ie||he)&&nt(()=>{ge&&Bt(ge,x,v),ie&&Pn(v,null,x,"unmounted"),he&&(v.el=null)},O)},Tn=v=>{const{type:x,el:O,anchor:J,transition:H}=v,W=x===te;if(W&&!H){ll(O,J);return}if(x===gl){N(v),H&&!H.persisted&&H.afterLeave&&H.afterLeave();return}const ee=W?Ns(v):v,Z=()=>{W?p(O)&&ll(O,J):l(O),H&&!H.persisted&&H.afterLeave&&H.afterLeave()};if(ee&&ee.shapeFlag&1&&H&&!H.persisted){const{leave:X,delayLeave:K}=H,ue=ee.el,T=()=>X(ue,Z);K?K(ue,Z,T):T()}else Z()},ll=(v,x)=>{let O;for(;v!==x;)O=_(v),l(v),v=O;l(x)},ii=(v,x,O)=>{const{bum:J,scope:H,job:W,subTree:ee,um:Z,m:X,a:K}=v;Fo(X),Fo(K),J&&hl(J),H.stop(),W?(W.flags|=8,oe(ee,v,x,O)):ee&&(ee.transition=v.vnode.transition,oe(ee,v,x,O)),Z&&nt(Z,x);const ue=()=>{v.isUnmounted=!0};ue.flags=16,nt(ue,x)},$n=(v,x,O,J=!1,H=!1,W=0)=>{for(let ee=W;ee<v.length;ee++)oe(v[ee],x,O,J,H)},Wn=v=>{if(v.shapeFlag&6)return Wn(v.component.subTree);if(v.shapeFlag&128)return v.suspense.next();const x=_(v.anchor||v.el),O=x&&x[fa];return O?_(O):x},En=(v,x,O)=>{const J=v&&x._vnode?void 0:v&&v.component?v.component.uid:Ed();Mc(()=>{v==null?x._vnode&&oe(x._vnode,null,null,!0):M(x._vnode||null,v,x,null,null,null,O),x._vnode=v},J)},pn={p:M,um:oe,m:le,r:Tn,mt:_e,mc:w,pc:Q,pbc:R,n:Wn,o:e};return{render:En,hydrate:void 0,createApp:ld(En)}}function mi({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function An({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function wd(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function io(e,t,n=!1){const s=e.children,l=t.children;if(fe(s)&&fe(l))for(let i=0;i<s.length;i++){const o=s[i];let r=l[i];r.shapeFlag&1&&!r.dynamicChildren&&((r.patchFlag<=0||r.patchFlag===32)&&(r=l[i]=tn(l[i]),r.el=o.el),!n&&r.patchFlag!==-2&&io(o,r)),r.type===Xl&&(r.patchFlag===-1&&(r=l[i]=tn(r)),r.el=o.el),r.type===et&&!r.el&&(r.el=o.el)}}function _d(e){const t=e.slice(),n=[0];let s,l,i,o,r;const u=e.length;for(s=0;s<u;s++){const d=e[s];if(d!==0){if(l=n[n.length-1],e[l]<d){t[s]=l,n.push(s);continue}for(i=0,o=n.length-1;i<o;)r=i+o>>1,e[n[r]]<d?i=r+1:o=r;d<e[n[i]]&&(i>0&&(t[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function Ia(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Ia(t)}function Fo(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Rs(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Rs(t.subTree);const n=e.suspense;return n&&n.activeBranch?Rs(n.activeBranch):null}const Ra=e=>e.__isSuspense,xd=Symbol("_deferredEnter");function kd(e,t){t&&t.pendingBranch?fe(e)?t.effects.push(...e):t.effects.push(e):Sc(e)}const te=Symbol.for("v-fgt"),Xl=Symbol.for("v-txt"),et=Symbol.for("v-cmt"),gl=Symbol.for("v-stc"),on=[];let ht=null;function h(e=!1){on.push(ht=e?null:[])}function oo(){on.pop(),ht=on[on.length-1]||null}let qs=1;function El(e,t=!1){qs+=e,e<0&&ht&&t&&(ht.hasOnce=!0)}function Oa(e){return e.dynamicChildren=qs>0?ht||Vn:null,oo(),qs>0&&ht&&ht.push(e),e}function b(e,t,n,s,l,i){return Oa(a(e,t,n,s,l,i,!0))}function Se(e,t,n,s,l){return Oa(g(e,t,n,s,l,!0))}function ls(e){return e?e.__v_isVNode===!0:!1}function Nn(e,t){return e.type===t.type&&e.key===t.key}const Da=({key:e})=>e??null,bl=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Ne(e)||tt(e)||ye(e)?{i:lt,r:e,k:t,f:!!n}:e:null);function a(e,t=null,n=null,s=0,l=null,i=e===te?0:1,o=!1,r=!1){const u={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Da(t),ref:t&&bl(t),scopeId:ca,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:lt};return r?(Pl(u,n),i&128&&e.normalize(u)):n&&(u.shapeFlag|=Ne(n)?8:16),qs>0&&!o&&ht&&(u.patchFlag>0||i&6)&&u.patchFlag!==32&&ht.push(u),u}const g=Cd;function Cd(e,t=null,n=null,s=0,l=null,i=!1){if((!e||e===Qc)&&(e=et),ls(e)){const r=xn(e,t,!0);return n&&Pl(r,n),qs>0&&!i&&ht&&(r.shapeFlag&6?ht[ht.indexOf(e)]=r:ht.push(r)),r.patchFlag=-2,r}if(Rd(e)&&(e=e.__vccOpts),t){t=Sd(t);let{class:r,style:u}=t;r&&!Ne(r)&&(t.class=ve(r)),Pe(u)&&(to(u)&&!fe(u)&&(u=Je({},u)),t.style=Ae(u))}const o=Ne(e)?1:Ra(e)?128:Gl(e)?64:Pe(e)?4:ye(e)?2:0;return a(e,t,n,s,l,o,i,!0)}function Sd(e){return e?to(e)?Je({},e):$a(e)?Je({},e[Fa]||e):e:null}function xn(e,t,n=!1,s=!1){const{props:l,ref:i,patchFlag:o,children:r,transition:u}=e,d=t?Td(l||{},t):l,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&Da(d),ref:t&&t.ref?n&&i?fe(i)?i.concat(bl(t)):[i,bl(t)]:bl(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:r,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==te?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:u,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&xn(e.ssContent),ssFallback:e.ssFallback&&xn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return u&&s&&Fn(c,u.clone(c)),c}function G(e=" ",t=0){return g(Xl,null,e,t)}function Md(e,t){const n=g(gl,null,e);return n.staticCount=t,n}function F(e="",t=!1){return t?(h(),Se(et,null,e)):g(et,null,e)}function Ft(e){return e==null||typeof e=="boolean"?g(et):fe(e)?g(te,null,e.slice()):ls(e)?tn(e):g(Xl,null,String(e))}function tn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:xn(e)}function Pl(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(fe(t))n=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),Pl(e,l()),l._c&&(l._d=!0));return}else{n=32;const l=t._;!l&&!$a(t)?t._ctx=lt:l===3&&lt&&(lt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ye(t)){if(s&65){Pl(e,{default:t});return}t={default:t,_ctx:lt},n=32}else t=String(t),s&64?(n=16,t=[G(t)]):n=8;e.children=t,e.shapeFlag|=n}function Td(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=ve([t.class,s.class]));else if(l==="style")t.style=Ae([t.style,s.style]);else if(ql(l)){const i=t[l],o=s[l];o&&i!==o&&!(fe(i)&&i.includes(o))?t[l]=i?[].concat(i,o):o:o==null&&i==null&&!Fl(l)&&(t[l]=o)}else l!==""&&(t[l]=s[l])}return t}function Bt(e,t,n,s=null){St(e,t,7,[n,s])}const $d=xa();let Ba=0;function Ed(){return Ba}function Pd(e,t,n){const s=e.type,l=(t?t.appContext:e.appContext)||$d,i={uid:Ba++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new qr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Pa(s,l),emitsOptions:ka(s,l),emit:null,emitted:null,propsDefaults:ze,inheritAttrs:s.inheritAttrs,ctx:ze,data:ze,props:ze,attrs:ze,slots:ze,refs:ze,setupState:ze,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=od.bind(null,i),e.ce&&e.ce(i),i}let at=null;const Na=()=>at||lt;let Al,Fs;{const e=Ul(),t=(n,s)=>{let l;return(l=e[n])||(l=e[n]=[]),l.push(s),i=>{l.length>1?l.forEach(o=>o(i)):l[0](i)}};Al=t("__VUE_INSTANCE_SETTERS__",n=>at=n),Fs=t("__VUE_SSR_SETTERS__",n=>js=n)}const Zs=e=>{const t=at;return Al(e),e.scope.on(),()=>{e.scope.off(),Al(t)}},jo=()=>{at&&at.scope.off(),Al(null)};function Va(e){return e.vnode.shapeFlag&4}let js=!1;function Ad(e,t=!1,n=!1){t&&Fs(t);const{props:s,children:l}=e.vnode,i=Va(e);fd(e,s,i,t),vd(e,l,n||t);const o=i?Ld(e,t):void 0;return t&&Fs(!1),o}function Ld(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Xc);const{setup:s}=n;if(s){Gt();const l=e.setupContext=s.length>1?Id(e):null,i=Zs(e),o=Ys(s,e,0,[e.props,l]),r=zr(o);if(Jt(),i(),(r||e.sp)&&!es(e)&&ga(e),r){if(o.then(jo,jo),t)return o.then(u=>{Fs(!0);try{Uo(e,u,t)}finally{Fs(!1)}}).catch(u=>{Kl(u,e,0,void 0,!0),e.ssrRender=(d,c)=>c("<!---->")});e.asyncDep=o}else Uo(e,o)}else qa(e)}function Uo(e,t,n){ye(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Pe(t)&&(e.setupState=la(t)),qa(e)}function qa(e,t,n){const s=e.type;e.render||(e.render=s.render||Wt);{const l=Zs(e);Gt();try{Yc(e)}finally{Jt(),l()}}}const Fa=Symbol(),zd={get(e,t){return Ze(e,"get",""),t===Fa?e:e[t]}};function Id(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,zd),slots:e.slots,emit:e.emit,expose:t}}function Yl(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(la(hc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Is)return Is[n](e)},has(t,n){return n in t||n in Is}})):e.proxy}function Rd(e){return ye(e)&&"__vccOpts"in e}const U=(e,t)=>wc(e,t,js);function Od(e,t,n){try{El(-1);const s=arguments.length;return s===2?Pe(t)&&!fe(t)?ls(t)?g(e,null,[t]):g(e,t):g(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&ls(n)&&(n=[n]),g(e,t,n))}finally{El(1)}}const Dd="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ni;const Ho=typeof window<"u"&&window.trustedTypes;if(Ho)try{Ni=Ho.createPolicy("vue",{createHTML:e=>e})}catch{}const ja=Ni?e=>Ni.createHTML(e):e=>e,Bd="http://www.w3.org/2000/svg",Nd="http://www.w3.org/1998/Math/MathML",Zt=typeof document<"u"?document:null,Ko=Zt&&Zt.createElement("template"),Vd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const l=t==="svg"?Zt.createElementNS(Bd,e):t==="mathml"?Zt.createElementNS(Nd,e):n?Zt.createElement(e,{is:n}):Zt.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>Zt.createTextNode(e),createComment:e=>Zt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Zt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,l,i){const o=n?n.previousSibling:t.lastChild;if(l&&(l===i||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),n),!(l===i||!(l=l.nextSibling)););else{Ko.innerHTML=ja(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const r=Ko.content;if(s==="svg"||s==="mathml"){const u=r.firstChild;for(;u.firstChild;)r.appendChild(u.firstChild);r.removeChild(u)}t.insertBefore(r,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},mn="transition",_s="animation",Us=Symbol("_vtc"),Ua={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},qd=Je({},pa,Ua),Fd=e=>(e.displayName="Transition",e.props=qd,e),jd=Fd((e,{slots:t})=>Od(Bc,Ud(e),t)),Ln=(e,t=[])=>{fe(e)?e.forEach(n=>n(...t)):e&&e(...t)},Wo=e=>e?fe(e)?e.some(t=>t.length>1):e.length>1:!1;function Ud(e){const t={};for(const q in e)q in Ua||(t[q]=e[q]);if(e.css===!1)return t;const{name:n="v",type:s,duration:l,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:r=`${n}-enter-to`,appearFromClass:u=i,appearActiveClass:d=o,appearToClass:c=r,leaveFromClass:p=`${n}-leave-from`,leaveActiveClass:_=`${n}-leave-active`,leaveToClass:E=`${n}-leave-to`}=e,P=Hd(l),M=P&&P[0],A=P&&P[1],{onBeforeEnter:V,onEnter:B,onEnterCancelled:D,onLeave:N,onLeaveCancelled:$,onBeforeAppear:f=V,onAppear:m=B,onAppearCancelled:w=D}=t,S=(q,ce,_e,Ke)=>{q._enterResolve=void 0,q._enterCancelled=Ke,zn(q,ce?c:r),zn(q,ce?d:o),_e&&_e()},R=(q,ce)=>{q._leaveResolve=void 0,q._isLeaving=!1,zn(q,p),zn(q,E),zn(q,_),ce&&ce()},Y=q=>(ce,_e)=>{const Ke=q?m:B,Le=()=>{ce._enterResolve===Le&&S(ce,q,_e)};ce._enterResolve=Le,Ln(Ke,[ce,Le]),Go(()=>{zn(ce,q?u:i),ce._enterResolve===Le&&(Yt(ce,q?c:r),Wo(Ke)||Jo(ce,s,M,Le))})};return Je(t,{onBeforeEnter(q){Ln(V,[q]),Yt(q,i),Yt(q,o)},onBeforeAppear(q){Ln(f,[q]),Yt(q,u),Yt(q,d)},onEnter:Y(!1),onAppear:Y(!0),onLeave(q,ce){q._isLeaving=!0;const _e=()=>{q._leaveResolve===_e&&R(q,ce)};q._leaveResolve=_e,Yt(q,p),q._enterCancelled?(Yt(q,_),Yo(q)):(Yo(q),Yt(q,_)),Go(()=>{q._leaveResolve===_e&&(zn(q,p),Yt(q,E),Wo(N)||Jo(q,s,A,_e))}),Ln(N,[q,_e])},onEnterCancelled(q){S(q,!1,void 0,!0),Ln(D,[q])},onAppearCancelled(q){S(q,!0,void 0,!0),Ln(w,[q])},onLeaveCancelled(q){R(q),Ln($,[q])}})}function Hd(e){if(e==null)return null;if(Pe(e))return[hi(e.enter),hi(e.leave)];{const t=hi(e);return[t,t]}}function hi(e){return qu(e)}function Yt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Us]||(e[Us]=new Set)).add(t)}function zn(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[Us];n&&(n.delete(t),n.size||(e[Us]=void 0))}function Go(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Kd=0;function Jo(e,t,n,s){const l=e._endId=++Kd,i=()=>{l===e._endId&&s()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:r,propCount:u}=Wd(e,t);if(!o)return s();const d=o+"end";let c=0;const p=()=>{e.removeEventListener(d,_),i()},_=E=>{E.target===e&&++c>=u&&p()};setTimeout(()=>{c<u&&p()},r+1),e.addEventListener(d,_)}function Wd(e,t){const n=window.getComputedStyle(e),s=P=>(n[P]||"").split(", "),l=s(`${mn}Delay`),i=s(`${mn}Duration`),o=Qo(l,i),r=s(`${_s}Delay`),u=s(`${_s}Duration`),d=Qo(r,u);let c=null,p=0,_=0;t===mn?o>0&&(c=mn,p=o,_=i.length):t===_s?d>0&&(c=_s,p=d,_=u.length):(p=Math.max(o,d),c=p>0?o>d?mn:_s:null,_=c?c===mn?i.length:u.length:0);const E=c===mn&&/\b(?:transform|all)(?:,|$)/.test(s(`${mn}Property`).toString());return{type:c,timeout:p,propCount:_,hasTransform:E}}function Qo(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,s)=>Xo(n)+Xo(e[s])))}function Xo(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Yo(e){return(e?e.ownerDocument:document).body.offsetHeight}function Gd(e,t,n){const s=e[Us];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ll=Symbol("_vod"),Ha=Symbol("_vsh"),ro={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ll]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):xs(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:s}){!t!=!n&&(s?t?(s.beforeEnter(e),xs(e,!0),s.enter(e)):s.leave(e,()=>{xs(e,!1)}):xs(e,t))},beforeUnmount(e,{value:t}){xs(e,t)}};function xs(e,t){e.style.display=t?e[Ll]:"none",e[Ha]=!t}const Jd=Symbol(""),Qd=/(?:^|;)\s*display\s*:/;function Xd(e,t,n){const s=e.style,l=Ne(n);let i=!1;if(n&&!l){if(t)if(Ne(t))for(const o of t.split(";")){const r=o.slice(0,o.indexOf(":")).trim();n[r]==null&&Ms(s,r,"")}else for(const o in t)n[o]==null&&Ms(s,o,"");for(const o in n){o==="display"&&(i=!0);const r=n[o];r!=null?Zd(e,o,!Ne(t)&&t?t[o]:void 0,r)||Ms(s,o,r):Ms(s,o,"")}}else if(l){if(t!==n){const o=s[Jd];o&&(n+=";"+o),s.cssText=n,i=Qd.test(n)}}else t&&e.removeAttribute("style");Ll in e&&((!l||t!==n)&&(e[Ll]=i?s.display:""),e[Ha]&&(s.display="none"))}const ul=/\s*!important$/;function Ms(e,t,n){if(fe(n))n.forEach(s=>Ms(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))ul.test(n)?e.setProperty(t,n.replace(ul,""),"important"):e.setProperty(t,n);else{const s=Yd(e,t);ul.test(n)?e.setProperty(Mn(s),n.replace(ul,""),"important"):e[s]=n}}const Zo=["Webkit","Moz","ms"],vi={};function Yd(e,t){const n=vi[t];if(n)return n;let s=At(t);if(s!=="filter"&&s in e)return vi[t]=s;s=Or(s);for(let l=0;l<Zo.length;l++){const i=Zo[l]+s;if(i in e)return vi[t]=i}return t}function Zd(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ne(s)&&n===s}const er="http://www.w3.org/1999/xlink";function tr(e,t,n,s,l,i=Wu(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(er,t.slice(6,t.length)):e.setAttributeNS(er,t,n):n==null||i&&!Br(n)?e.removeAttribute(t):e.setAttribute(t,i?"":zt(n)?String(n):n)}function nr(e,t,n,s,l){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?ja(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const r=i==="OPTION"?e.getAttribute("value")||"":e.value,u=n==null?e.type==="checkbox"?"on":"":String(n);(r!==u||!("_value"in e))&&(e.value=u),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const r=typeof e[t];r==="boolean"?n=Br(n):n==null&&r==="string"?(n="",o=!0):r==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(l||t)}function sn(e,t,n,s){e.addEventListener(t,n,s)}function ef(e,t,n,s){e.removeEventListener(t,n,s)}const sr=Symbol("_vei");function tf(e,t,n,s,l=null){const i=e[sr]||(e[sr]={}),o=i[t];if(s&&o)o.value=s;else{const[r,u]=lf(t);if(s){const d=i[t]=af(s,l);sn(e,r,d,u)}else o&&(ef(e,r,o,u),i[t]=void 0)}}const nf=/(Once|Passive|Capture)$/,sf=/^on:?(?:Once|Passive|Capture)$/;function lf(e){let t,n;for(;(n=e.match(nf))&&!sf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Mn(e.slice(2)),t]}let gi=0;const of=Promise.resolve(),rf=()=>gi||(of.then(()=>gi=0),gi=Date.now());function af(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const l=n.value;if(fe(l)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=l.slice(),r=[s];for(let u=0;u<o.length&&!s._stopped;u++){const d=o[u];d&&St(d,t,5,r)}}else St(l,t,5,[s])};return n.value=e,n.attached=rf(),n}const lr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,uf=(e,t,n,s,l,i)=>{const o=l==="svg";t==="class"?Gd(e,s,o):t==="style"?Xd(e,n,s):ql(t)?Fl(t)||tf(e,t,n,s,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):cf(e,t,s,o))?(nr(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&tr(e,t,s,o,i,t!=="value")):e._isVueCE&&(df(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ne(s)))?nr(e,At(t),s,i,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),tr(e,t,s,o))};function cf(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&lr(t)&&ye(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return lr(t)&&Ne(n)?!1:t in e}function df(e,t){const n=e._def.props;if(!n)return!1;const s=At(t);return Array.isArray(n)?n.some(l=>At(l)===s):Object.keys(n).some(l=>At(l)===s)}const kn=e=>{const t=e.props["onUpdate:modelValue"]||!1;return fe(t)?n=>hl(t,n):t};function ff(e){e.target.composing=!0}function ir(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const vt=Symbol("_assign"),cl=Symbol("_initialValue");function bi(e,t,n){return t&&(e=e.trim()),n&&(e=Xs(e)),e}const yt={created(e,{modifiers:{lazy:t,trim:n,number:s}},l){e.parentNode&&(e.type==="text"?e[cl]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[cl]=e.defaultValue.replace(/\r\n?/g,`
`))),e[vt]=kn(l);const i=s||l.props&&l.props.type==="number";sn(e,t?"change":"input",o=>{o.target.composing||e[vt](bi(e.value,n,i))}),(n||i)&&sn(e,"change",()=>{e.value=bi(e.value,n,i)}),t||(sn(e,"compositionstart",ff),sn(e,"compositionend",ir),sn(e,"change",ir))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const l=t??"",i=e[cl];delete e[cl],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[vt](bi(e.value,n,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:l,number:i}},o){if(e[vt]=kn(o),e.composing)return;const r=(i||e.type==="number")&&!/^0\d/.test(e.value)?Xs(e.value):e.value,u=t??"";if(r===u)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===n||l&&e.value.trim()===u)||(e.value=u)}},pf={deep:!0,created(e,t,n){e[vt]=kn(n),sn(e,"change",()=>{const s=e._modelValue,l=is(e),i=e.checked,o=e[vt];if(fe(s)){const r=Gi(s,l),u=r!==-1;if(i&&!u)o(s.concat(l));else if(!i&&u){const d=[...s];d.splice(r,1),o(d)}}else if(dn(s)){const r=new Set(s);i?r.add(l):r.delete(l),o(r)}else o(Ka(e,i))})},mounted:or,beforeUpdate(e,t,n){e[vt]=kn(n),or(e,t,n)}};function or(e,{value:t,oldValue:n},s){e._modelValue=t;let l;if(fe(t))l=Gi(t,s.props.value)>-1;else if(dn(t))l=t.has(s.props.value);else{if(t===n)return;l=It(t,Ka(e,!0))}e.checked!==l&&(e.checked=l)}const Ts={created(e,{value:t},n){e.checked=It(t,n.props.value),e[vt]=kn(n),sn(e,"change",()=>{e[vt](is(e))})},beforeUpdate(e,{value:t,oldValue:n},s){e[vt]=kn(s),t!==n&&(e.checked=It(t,s.props.value))}},Ht={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,sn(e,"change",()=>{const l=Array.prototype.filter.call(e.options,u=>u.selected).map(u=>n?Xs(is(u)):is(u)),i=e.multiple,o=i?dn(e._modelValue)?new Set(l):l:l[0],r=e._pendingValue=[i,i?fe(o)?l.slice():l:o];try{e[vt](o)}finally{yn(()=>{e._pendingValue===r&&(e._pendingValue=void 0)})}}),e[vt]=kn(s)},mounted(e,{value:t,modifiers:{number:n}}){rr(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[vt]=kn(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!mf(t,s[1],s[0]))&&rr(e,t,n)}};function mf(e,t,n){if(!n||fe(e))return It(e,t);if(dn(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function rr(e,t,n=!1){const s=e.multiple,l=fe(t);if(!(s&&!l&&!dn(t))){for(let i=0,o=e.options.length;i<o;i++){const r=e.options[i],u=is(r);if(s)if(l){const d=typeof u;d==="string"||d==="number"?r.selected=t.some(c=>String(c)===String(u)):r.selected=Gi(t,u)>-1}else r.selected=t.has(u)||n&&typeof u=="string"&&t.has(Xs(u));else if(It(is(r),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function is(e){return"_value"in e?e._value:e.value}function Ka(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const hf=["ctrl","shift","alt","meta"],vf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>hf.some(n=>e[`${n}Key`]&&!t.includes(n))},kt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((l,...i)=>{for(let o=0;o<t.length;o++){const r=vf[t[o]];if(r&&r(l,t))return}return e(l,...i)}))},gf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},rn=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join("."),l=n[s];if(l)return l;const i=t.some(o=>o==="left"||o==="right");return n[s]=(o=>{if(!("key"in o))return i?e(o):void 0;const r=Mn(o.key);if(t.some(u=>u===r||gf[u]===r))return e(o)})},bf=Je({patchProp:uf},Vd);let ar;function yf(){return ar||(ar=bd(bf))}const wf=((...e)=>{const t=yf().createApp(...e),{mount:n}=t;return t.mount=s=>{const l=xf(s);if(!l)return;const i=t._component;!ye(i)&&!i.render&&!i.template&&(i.template=l.innerHTML),l.nodeType===1&&(l.textContent="");const o=n(l,!1,_f(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),o},t});function _f(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function xf(e){return Ne(e)?document.querySelector(e):e}const Zl=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:"Autres",icon:"shapes",fields:[{key:"today",label:"Date du jour",kind:"date"},{key:"free",label:"Texte libre",kind:"free"},{key:"barcode",label:"Code-barres",kind:"barcode"},{key:"qr",label:"QR code",kind:"qr"},{key:"line",label:"Ligne",kind:"line"},{key:"rect",label:"Rectangle",kind:"rect"}]}],Wa=Zl.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),ao=Object.fromEntries(Wa.map(e=>[e.key,e]));Wa.filter(e=>e.kind==="text");function In(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}In({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),In({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),In({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),In({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),In({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),In({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),In({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Vi=e=>e&&(e._title||e._id!=null)?e._title||`n° ${e._id}`:e&&e.ct_id?`${e.ct_id} — ${e.mo_categorie}`:"aucune fiche";function uo(){return new Date().toLocaleDateString("fr-FR")}function co(e){return ao[e]?.label||e}function kf(e,t){return e==="today"?uo():e==="free"?"Texte saisi":t?.[e]??""}const ut=3.7795,Cn=(e,t,n)=>Math.min(n,Math.max(t,e)),Ie=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Qe=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Ie(e,t)).replace(".",",");let Cf=0;const os=()=>"e"+Date.now().toString(36)+(Cf++).toString(36),Ga={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},Ja={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},hs={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},Yn={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Et(e){return{id:os(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...Ga},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...Ja}}}function jn(e){const n=ao[e]?.kind||"text";let s;switch(n){case"barcode":s=Et("barcode"),Object.assign(s,{source:"ct_id",w:44,h:11}),s.style.size=5.5,s.style.font="plex-mono",s.style.align="center",s.style.padding=0;break;case"qr":s=Et("qr"),Object.assign(s,{source:"ct_id",w:14,h:14}),s.style.padding=0;break;case"line":s=Et("line"),Object.assign(s,{w:30,h:1});break;case"rect":s=Et("rect"),Object.assign(s,{w:24,h:12});break;case"free":s=Et("text"),Object.assign(s,{source:"free",text:"Texte libre",w:26,h:5});break;default:s=Et("text"),Object.assign(s,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return s}function zl(e,t=null){if(e.name)return e.name;if(e.type==="line")return"Ligne";if(e.type==="image")return`Image · ${e.fileName||"sans nom"}`;if(e.type==="rect")return"Rectangle";const n=e.source==="free"?(e.text||"Texte libre").slice(0,24):t&&t[e.source]&&t[e.source].label||co(e.source);return e.type==="barcode"?`Code-barres · ${n}`:e.type==="qr"?`QR · ${n}`:n}function Sf(e){const t=Et(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...Ga,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...Ja,...e.shape||{}}}}const Mf={global:"national",group:"region",user:"personal"},Tf={national:"global",region:"group",personal:"user",file:"user"},fo=e=>Tf[e]||"user",Qa=e=>Mf[e]||"personal",$f=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,po=["free","today","input"],rs=e=>typeof e=="string"&&$f.test(e),Xa=e=>typeof e=="string"&&!!ao[e]&&!po.includes(e)&&!rs(e);function Ot(e){if(!e||typeof e!="object"||!e.label)throw new Error("Modèle invalide");const t=e.schemaVersion===2,n=e.sheet||{},s=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},l=(e.elements||[]).map(Sf);for(const i of l)typeof i.source=="string"&&i.source.startsWith("t_")&&Xa(i.source.slice(2))&&s[i.source]?.demo!==!1&&(!s[i.source]||s[i.source].template==="demo:"+i.source.slice(2))&&(delete s[i.source],i.source=i.source.slice(2)),[0,90,180,270].includes(i.rotation)||(i.rotation=0);return{schemaVersion:2,id:t?null:e.id||null,scope:t?e.scope?Qa(e.scope):null:e.scope||null,group:e.group||null,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(i=>typeof i=="string"):[],fields:s,label:{...hs,...e.label},elements:l,images:Array.isArray(e.images)?e.images.filter(i=>i&&i.id&&i.src):[],sheet:{...Yn,...n,custom:{...Yn.custom,...n.custom||{}},margins:{...Yn.margins,...n.margins||{}},gap:{...Yn.gap,...n.gap||{}}},origin:e.origin||null}}function Ef(e){const t=new Set;for(const n of e.elements||[])!n.source||po.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function mo(e){const t={},n=(e.elements||[]).map(s=>{const l=JSON.parse(JSON.stringify(s));for(const i of Object.keys(l))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(i)||delete l[i];if((l.type==="line"||l.type==="rect"||l.type==="image")&&(l.source=null),Xa(l.source)){const i="t_"+l.source;t[i]={label:co(l.source),group:"Démonstration",kind:"template",template:"demo:"+l.source},l.source=i}else l.source&&!po.includes(l.source)&&e.fields?.[l.source]&&(t[l.source]=e.fields[l.source]);return l});return{schemaVersion:2,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:e.types||[],scope:fo(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(s=>({...s})),origin:e.origin||null}}function xe(e,t,n,s,l,i={},o={}){const r=Et("text");return{...r,source:e,x:t,y:n,w:s,h:l,style:{...r.style,...i},...o}}const Pf={idno:"ct_id",label:"op_nom",people:"op_responsable",place:"lo_emplacement"};function Il({table:e="ca_objects",keys:t=Pf,fields:n={}}={}){const s=[];t.idno&&s.push(xe(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&s.push(xe(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&s.push(xe(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const l=Et("rect");return Object.assign(l,{name:"Fond",x:2,y:27.5,w:66,h:7.5}),Object.assign(l.shape,{fill:"#1b1f24",strokeWidth:0}),s.push(l),t.place&&s.push(xe(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Ot({table:e,name:"Etiquette 70 x 37",label:{...hs},fields:n,elements:s,sheet:JSON.parse(JSON.stringify(Yn))})}const Hs={set:{kind:"set",kindLabel:"Ensemble",title:"",back:"Retour à l'ensemble",records:[]},search:{kind:"search",kindLabel:"Recherche",title:"",back:"Retour aux résultats",records:[]}},Ya="labelstudio",Za=1,ei=typeof window<"u"&&window.parent!==window;function Ks(e,t={}){if(ei)try{window.parent.postMessage({ns:Ya,v:Za,type:e,...t},location.origin)}catch{}}let qi=null;function ur(e){qi=e}async function el({refresh:e=!1,force:t=!1}={}){if(!t&&qi&&await qi()===!1)return!1;if(ei)return Ks("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let s=!1;try{s=!!window.opener&&window.opener.location.origin===location.origin}catch{s=!1}if(s)return window.close(),!0;const l=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=l,!0}function Af(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(ei?Ks("navigate",{url:e}):location.href=e)}ei&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==Ya||t.v!==Za||t.type==="close-request"&&el()});const He=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,ae=!!(He&&He.apiBase);class yl extends Error{constructor(t,n,s=0,l=null){super(n),this.code=t,this.status=s,this.details=l}}let cr=!1;function yi(){return cr||(cr=!0,Ks("session-expired")),new yl("SESSION_EXPIRED","Votre session CollectiveAccess a expiré : reconnectez-vous.",401)}async function dr(e,t,{query:n=null,body:s=null}={}){if(!ae)throw new yl("NOT_AVAILABLE","API du plugin indisponible (démonstration).");let l=He.apiBase.replace(/\/$/,"")+"/"+t;if(n){const d=new URLSearchParams;for(const[p,_]of Object.entries(n))_!=null&&d.append(p,String(_));const c=d.toString();c&&(l+="?"+c)}const i={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(i["Content-Type"]="application/json",i["X-CSRF-Token"]=He.csrfToken||"");let o;try{o=await fetch(l,{method:e,headers:i,credentials:"same-origin",body:s===null?void 0:JSON.stringify(s)})}catch{throw new yl("NETWORK","Le serveur ne répond pas.",0)}if(!(o.headers.get("Content-Type")||"").includes("application/json"))throw yi();let u;try{u=await o.json()}catch{throw yi()}if(!u||u.ok!==!0){const d=u&&u.error||{};throw d.code==="SESSION_EXPIRED"?yi():new yl(d.code||"INTERNAL",d.message||"Erreur du serveur.",o.status,d.details||null)}return{data:u.data,meta:u.meta||null,status:o.status}}const Ve={get:(e,t)=>dr("GET",e,{query:t}),post:(e,t)=>dr("POST",e,{body:t||{}})},eu=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,tu=`/*
 * labelstudio : moteur de rendu des étiquettes (print/render.js)
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et le modifier
 * selon les termes de la GNU General Public License version 3, publiée par la
 * Free Software Foundation. Il est distribué sans aucune garantie. Voir le fichier
 * LICENSE du plugin ou <https://www.gnu.org/licenses/>.
 *
 * Moteur unique, commun à l'aperçu du navigateur et au PDF produit par wkhtmltopdf
 * (CONTRAT.md § i.3). ÉCRIT EN ES5 À LA MAIN, sans build : ni let, const, fonctions
 * fléchées, classes, gabarits de chaînes, Promise, bind, requestAnimationFrame,
 * Array.prototype.includes/find, Object.assign, String.prototype.startsWith.
 * Les valeurs des fiches ne sont insérées que par document.createTextNode.
 *
 * Objet global : LabelStudioPrint.
 */
(function (root) {
  'use strict';

  var LSP = {};
  LSP.version = '1.0.0';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var MM_PER_PT = 25.4 / 72;
  var EPS = 0.01;
  var PAPERS = { A5: { w: 148, h: 210 }, A4: { w: 210, h: 297 }, A3: { w: 297, h: 420 } };

  /* ------------------------------------------------------------------ polices */

  /* FONTS:BEGIN (produit par outils/polices.py depuis fonts/fonts.json, ne pas modifier à la main) */
  var FONT_IDS = {"arial": "ls-arimo", "helvetica": "ls-arimo", "liberation": "ls-arimo", "times": "ls-tinos", "courier": "ls-cousine", "roboto": "ls-roboto", "roboto-condensed": "ls-roboto-condensed", "open-sans": "ls-open-sans", "source-sans": "ls-source-sans", "plex-sans": "ls-plex-sans", "plex-mono": "ls-plex-mono", "dejavu": "ls-dejavu"};
  var FONT_FACES = {"ls-arimo": {"n": [400, 500, 600, 700], "i": [400, 700], "files": {"400n": "Arimo-Regular.ttf", "500n": "Arimo-Medium.ttf", "600n": "Arimo-SemiBold.ttf", "700n": "Arimo-Bold.ttf", "400i": "Arimo-RegularItalic.ttf", "700i": "Arimo-BoldItalic.ttf"}}, "ls-tinos": {"n": [400, 700], "i": [400, 700], "files": {"400n": "Tinos-Regular.ttf", "700n": "Tinos-Bold.ttf", "400i": "Tinos-Italic.ttf", "700i": "Tinos-BoldItalic.ttf"}}, "ls-cousine": {"n": [400, 700], "i": [400, 700], "files": {"400n": "Cousine-Regular.ttf", "700n": "Cousine-Bold.ttf", "400i": "Cousine-Italic.ttf", "700i": "Cousine-BoldItalic.ttf"}}, "ls-roboto": {"n": [300, 400, 500, 600, 700, 800], "i": [400, 700], "files": {"300n": "Roboto-Light.ttf", "400n": "Roboto-Regular.ttf", "500n": "Roboto-Medium.ttf", "600n": "Roboto-SemiBold.ttf", "700n": "Roboto-Bold.ttf", "800n": "Roboto-ExtraBold.ttf", "400i": "Roboto-RegularItalic.ttf", "700i": "Roboto-BoldItalic.ttf"}}, "ls-roboto-condensed": {"n": [300, 400, 500, 600, 700, 800], "i": [400, 700], "files": {"300n": "RobotoCondensed-Light.ttf", "400n": "RobotoCondensed-Regular.ttf", "500n": "RobotoCondensed-Medium.ttf", "600n": "RobotoCondensed-SemiBold.ttf", "700n": "RobotoCondensed-Bold.ttf", "800n": "RobotoCondensed-ExtraBold.ttf", "400i": "RobotoCondensed-RegularItalic.ttf", "700i": "RobotoCondensed-BoldItalic.ttf"}}, "ls-open-sans": {"n": [300, 400, 500, 600, 700, 800], "i": [400, 700], "files": {"300n": "OpenSans-Light.ttf", "400n": "OpenSans-Regular.ttf", "500n": "OpenSans-Medium.ttf", "600n": "OpenSans-SemiBold.ttf", "700n": "OpenSans-Bold.ttf", "800n": "OpenSans-ExtraBold.ttf", "400i": "OpenSans-RegularItalic.ttf", "700i": "OpenSans-BoldItalic.ttf"}}, "ls-source-sans": {"n": [400, 600, 700], "i": [400, 700], "files": {"400n": "SourceSans3-Regular.ttf", "600n": "SourceSans3-Semibold.ttf", "700n": "SourceSans3-Bold.ttf", "400i": "SourceSans3-It.ttf", "700i": "SourceSans3-BoldIt.ttf"}}, "ls-plex-sans": {"n": [400, 600, 700], "i": [400, 700], "files": {"400n": "IBMPlexSans-Regular.ttf", "600n": "IBMPlexSans-SemiBold.ttf", "700n": "IBMPlexSans-Bold.ttf", "400i": "IBMPlexSans-Italic.ttf", "700i": "IBMPlexSans-BoldItalic.ttf"}}, "ls-plex-mono": {"n": [400, 600, 700], "i": [400, 700], "files": {"400n": "IBMPlexMono-Regular.ttf", "600n": "IBMPlexMono-SemiBold.ttf", "700n": "IBMPlexMono-Bold.ttf", "400i": "IBMPlexMono-Italic.ttf", "700i": "IBMPlexMono-BoldItalic.ttf"}}, "ls-dejavu": {"n": [400, 700], "i": [400, 700], "files": {"400n": "DejaVuSans.ttf", "700n": "DejaVuSans-Bold.ttf", "400i": "DejaVuSans-Oblique.ttf", "700i": "DejaVuSans-BoldOblique.ttf"}}};
  /* FONTS:END */

  LSP.fontIds = FONT_IDS;
  LSP.fontFaces = FONT_FACES;

  function fontFamily(id) {
    return FONT_IDS[id] || FONT_IDS.arial;
  }

  // Graisse livrée la plus proche ; à égalité, la plus grasse au-dessus de 500, la plus maigre en dessous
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

  // Police réellement employée pour un style : {family, weight, style}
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

  // Polices employées par un modèle (texte, codes)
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

  // Écrit les @font-face des familles demandées (toutes si fontIds est vide)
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

  // Attend le chargement des polices : document.fonts.load s'il existe, sinon comparaison
  // de largeur d'un texte témoin toutes les 50 ms ; 5 s au plus, puis erreur FONT_TIMEOUT.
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

    // QtWebKit : comparaison de largeur (la police est chargée quand les deux replis donnent la même largeur)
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

  /* ------------------------------------------------------------------ grille */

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

  // Transcription de computeLayout (lib/sheet.js de la maquette)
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

  // Nombre de pages, sans construire les cases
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

  // Transcription de paginate : pages et cases. cell.rec = rang de la fiche dans doc.records, ou null.
  // options.maxPages : arrêt anticipé (aperçu).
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

  // Table des motifs (barre, espace, …) des 107 symboles, plus la barre finale du stop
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

  // Caractères hors ASCII : lettres accentuées ramenées à leur lettre de base, le reste en « ? »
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

  // Découpage A/B (transcription de tc-lib-barcode, get128ABsequence)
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

  // Codage automatique A, B, C : mêmes choix que tc-lib-barcode (Providence), pour des modules identiques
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

  /* ------------------------------------------------------------------ mesures */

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

  // Agrandissement du texte avant réduction par transform, dans le navigateur seulement : Chromium arrondit
  // les chasses aux petits corps (jusqu'à 5 % d'écart à 6 pt), wkhtmltopdf non (chasses linéaires, mesuré).
  // Mis en page à 96 pt au moins puis réduit, le texte a la même largeur que dans le PDF (écart inférieur à
  // 0,05 %). Jamais en mode pdf : QtWebKit repousse à la page suivante les lignes dont la boîte non
  // transformée franchit le bas de la page.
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

  // Mesure d'un texte : lignes (mode bloc) ou largeur (une ligne). Résultat en mm.
  // mode : 'wrap' (coupure des mots longs), 'words' (sans couper de mot), 'line' (une ligne)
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

  /* ------------------------------------------------------------------ valeurs */

  function collapse(s) {
    var lines = String(s).replace(/\\r\\n?/g, '\\n').split('\\n'), out = [], i, l;
    for (i = 0; i < lines.length; i++) {
      l = lines[i].replace(/[ \\t]+/g, ' ').replace(/^ +| +$/g, '');
      out.push(l);
    }
    return out.join('\\n').replace(/^\\n+|\\n+$/g, '');
  }

  // Valeur brute d'un élément pour une fiche (sans préfixe ni suffixe)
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
    // Préfixe et suffixe valent aussi pour les codes (début d'adresse d'un QR code, préfixe figé d'un code-barres) ;
    // une valeur vide reste vide : ni texte ni code réduit au seul préfixe
    v = collapse(v);
    if (v === '') return '';
    return (el.prefix || '') + v + (el.suffix || '');
  };

  /* ------------------------------------------------------------------ rendu d'un élément */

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

  // Calcule le corps et le nombre de lignes retenus pour un texte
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
    // shrink et shrinkLine : corps réduit par pas de 0,25 pt, 2 pt au plus petit (recherche par dichotomie sur la grille)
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
      var lo = 0, hi = steps; // fits(hi) vrai, fits(lo) faux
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

  // Contenu d'un élément texte, code ou image dans son cadre local (largeur cw, hauteur ch, en mm)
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

  /* ------------------------------------------------------------------ étiquette, document */

  // Nœud DOM d'une étiquette à ses dimensions en mm.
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

  // Rend les pages de doc.pageRange dans container. options : {maxPages, cases: bool, onPage(node, page, index)}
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
      // hauteur réduite de 0,1 mm : à hauteur exacte, wkhtmltopdf 0.12.6 (Qt patché, 300 dpi) arrondit
      // certaines pages (210 mm de haut : A4 paysage, A5 portrait) un peu plus court que le bloc, qui
      // déborde alors sur une page blanche (ENGINE_OUTPUT_MISMATCH)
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

  /* ------------------------------------------------------------------ mode pdf */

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
`;function fr(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||fr(eu,"ls-qrcode"),fr(tu,"ls-render"));const Kt=window.LabelStudioPrint,Lf=se(!1),nu=se(0);let pr=null;function su(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function zf(e=su()){if(pr===e)return;pr=e,Kt.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(Kt.fontFaces))for(const s of Object.keys(Kt.fontFaces[n].files))t.push({family:n,weight:parseInt(s,10),style:s.endsWith("i")?"italic":"normal"});Kt.whenFontsReady(t,n=>{n&&console.warn("labelstudio : polices",n.code,n.message),Kt.clearCache(),Lf.value=!0,nu.value++},8e3)}function lu(e,t){const n=t.map((s,l)=>l);return Array.isArray(e.records)?e.records.filter(s=>s>=0&&s<t.length):n}function an(e,t){return{...Kt.layout({label:t},e),label:t}}function tl(e,t,n,s=200){const l=lu(t,n),i=Kt.paginate({template:{label:e.label},sheet:t,records:l},{maxPages:s});for(const o of i)for(const r of o.cells)r.rec!==null&&(r.rec=l[r.rec]);return i}const If=`/*
 * labelstudio : feuille du document d'impression (print/print.css)
 * Copyright (C) 2026 IdéesCulture. Licence GPL v3 (voir LICENSE).
 *
 * Lue par wkhtmltopdf (QtWebKit 534) et par le navigateur : ni flexbox, ni grille,
 * ni calc(), ni propriétés personnalisées, transform seulement préfixé en plus.
 * Les positions et dimensions sont posées en ligne par render.js.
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

/* Impression par le navigateur (singlePageEngine = browser) : pages bord à bord */
@media print {
  body.ls-screen { margin: 0; padding: 0; }
  body.ls-screen .ls-page { page-break-after: always; }
  body.ls-screen .ls-page.ls-last { page-break-after: auto; }
}
`,Rf=e=>new Promise(t=>setTimeout(t,e));function Of(){return He&&He.settings&&He.settings.singlePageEngine||"server"}function iu(e){return ae?e<=1&&Of()==="browser"?"browser":"server":"browser"}async function Df(e,t=()=>{},n=null){let{data:s}=await Ve.post("Jobs",e);for(t(s);s.status==="queued"||s.status==="running";){if(n&&n.aborted)throw await Ve.post("JobCancel",{id:s.id}).catch(()=>{}),Object.assign(new Error("Impression annulée."),{code:"CANCELLED"});await Rf(1e3),s=(await Ve.get("Job",{id:s.id})).data,t(s)}if(s.status!=="done"){const l=s.error||{};throw Object.assign(new Error(l.message||"La production du PDF a échoué."),{code:l.code||"ENGINE_FAILED",job:s})}return s}function Bf(e,t){const n=e.downloadUrl||He.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Nf(e,t){const n=Bf(e,t?"attachment":"inline");if(t){const s=document.createElement("a");s.href=n,s.download=e.fileName||"etiquettes.pdf",document.body.appendChild(s),s.click(),s.remove()}else window.open(n,"_blank","noopener")}function Vf(e){return new Promise((t,n)=>{const s=document.createElement("iframe");s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(s);const l=s.contentWindow,i=s.contentDocument,o=new URL(su(),location.href).href,r={v:1,inputs:{},today:uo(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:o},u=Kt.paperSize(r.sheet);i.open(),i.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Étiquettes</title></head><body></body></html>'),i.close();const d=i.createElement("style");d.textContent=If+`
@page { size: ${u.w}mm ${u.h}mm; margin: 0; }`,i.head.appendChild(d);for(const E of[eu,tu]){const P=i.createElement("script");P.textContent=E,i.head.appendChild(P)}const c=Date.now(),p=()=>{setTimeout(()=>s.remove(),1e3)},_=()=>{const E=l.LS_RESULT;if(!E&&Date.now()-c<3e4){setTimeout(_,50);return}if(!E||!E.ok){p(),n(Object.assign(new Error(E&&E.message||"Le rendu des étiquettes a échoué."),{code:E&&E.code||"RENDER"}));return}l.addEventListener("afterprint",p),l.focus(),l.print(),t({pages:E.pages,labels:E.labels})};l.LabelStudioPrint.run(r),_()})}async function ho(e){const t=Kt.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?ae?"server":"browser":iu(t);if(n==="browser"){const i=Date.now(),o=await Vf({template:e.template,sheet:e.sheet,records:e.records.map(qf),inputs:e.inputs||{}});return ae&&Ve.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:o.labels,pages:o.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-i,device:e.device||"desktop"}}).catch(()=>{}),{...o,engine:n}}const s={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(i=>i._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?s.template=e.template:e.revision!=null&&(s.revision=e.revision);const l=await Df(s,e.onProgress);return e.purpose!=="preview"&&Nf(l,e.download),{pages:l.pages,labels:l.labelsTotal,engine:n,job:l}}function qf(e){const t={};for(const[n,s]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=s);return{id:e?._id??null,type:e?._type??null,values:t}}const ti=e=>({...JSON.parse(JSON.stringify(Yn)),...e});function Ws(e,t,n,s,l,i,o={}){const r=jn(e);return Object.assign(r,{source:t,x:n,y:s,w:l,h:i},o)}function ou(e,t,n,s,l,i={}){return xe("free",t,n,s,l,i,{text:e})}function Ff(){const e=jn("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=jn("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=jn("line");return Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25,Ot({table:"ca_objects",name:"Contenant 70 × 37",label:{...hs},elements:[xe("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),xe("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),xe("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),xe("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),xe("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,xe("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),xe("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,xe("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})],sheet:ti({})})}function jf(){return Ot({name:"Sachet 21 × 38",label:{...hs,width:21,height:38,safety:1},elements:[xe("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),xe("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),Ws("qr","mo_inventaire",2.5,7.8,16,16),xe("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),xe("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),xe("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:ti({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function ru(){return Ot({name:"MED · Emplacement de palette 99,1 × 38,1",label:{...hs,width:99.1,height:38.1,safety:2},elements:[xe("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),xe("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),Ws("barcode","lo_emplacement",3,25.5,62,10),Ws("qr","lo_emplacement",70,3,26,26),ou("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:ti({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function Uf(){const e=Et("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=jn("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Ot({name:"MED · Palette A6 105 × 148",label:{...hs,width:105,height:148,safety:4},elements:[e,ou("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),xe("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),xe("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),xe("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),xe("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),xe("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,xe("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),xe("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),xe("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),xe("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),xe("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),xe("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),Ws("qr","ct_id",6,83,38,38),xe("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),xe("lo_emplacement",48,92,51,6,{size:10}),xe("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),Ws("barcode","ct_id",6,126,93,17,{style:{...jn("barcode").style,size:8}})],sheet:ti({allowPaperChange:!0})})}function Hf(){return[Ff(),jf(),ru(),Uf()]}const mr="labelstudio.library.v1",au="labelstudio.admin.v1",wn=ae?(He.user&&He.user.groups||[]).filter(e=>e.member!==!1):[],as=wn.length===1?wn[0]:null,nl=!ae||wn.length>0,Kf=ae?as?as.name:"Mon groupe":"Méditerranée",us=ae?as?as.code:"":"MED",uu={group:"Mon groupe",groupBadge:"Groupe",groupHint:"tous les membres du groupe",all:"Toute la base",allBadge:"Toute la base",allHint:"Tous les utilisateurs"},Wf={group:"Ma région",groupBadge:"Région",groupHint:"tous les agents de la région",all:"National",allBadge:"National",allHint:"Toutes les régions"};function Gf(){const e={},t=He&&He.scopeLabels||{};for(const n of Object.keys(uu))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const Ye=ae?{...uu,...Gf()}:Wf,Rl=ae?as?as.name:"":Kf,cu=Rl?`${Ye.group} · ${Rl}`:Ye.group,Jf=Rl?`${Rl}${us?` (${us})`:""} — ${Ye.groupHint}`:Ye.groupHint.charAt(0).toUpperCase()+Ye.groupHint.slice(1),Qf=nl?`${Ye.groupBadge.toLowerCase()}, ${Ye.allBadge.toLowerCase()}`:Ye.allBadge.toLowerCase(),Un={national:{label:Ye.all,badge:Ye.allBadge,icon:"globe",shared:!0},region:{label:Ye.group,badge:Ye.groupBadge,icon:"pin",shared:!0},personal:{label:"Mes modèles",badge:"Personnel",icon:"user",shared:!1},file:{label:"Fichier",badge:"Fichier",icon:"file",shared:!1}},Xf={async list(){try{const e=localStorage.getItem(mr);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(mr,JSON.stringify(e))}},wl=Xf,Be=it({ready:!1,items:[]}),Zn=it({admin:localStorage.getItem(au)==="1"});je(()=>Zn.admin,e=>localStorage.setItem(au,e?"1":"0"));const wi=()=>ae?He.rights||{}:{editTemplates:!0,manageShared:Zn.admin},Qt=e=>e==="personal"?!!wi().editTemplates:e==="region"?!!wi().manageShared&&nl:e==="national"?!!wi().manageShared:!1;function ni(e){const t="s"+e.id,n=Qa(e.scope),s=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},l=Ot({...s,scope:e.scope});return Object.assign(l,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:l}}function vo(e,t=e.id){const n=Be.items.findIndex(s=>s.id===t);n>=0?Be.items.splice(n,1,e):Be.items.push(e)}async function Yf(e){const t=[];let n=0;for(;;){const{data:s,meta:l}=await Ve.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const i of s)try{t.push(ni(i))}catch{}if(n+=s.length,!s.length||!l||l.total==null||n>=l.total)break}return Be.items=t,Be.ready=!0,t}function _l(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const Zf=["national","national","region","region"];async function ep(e=null){if(ae)return Yf(e);let t=await wl.list();if(t===null){const s=Hf();t=s.map((o,r)=>(o.id="m"+os(),_l(o,Zf[r]||"national")));const l=JSON.parse(JSON.stringify(s[0]));l.id="m"+os(),l.name="Contenant 70 × 37 — sans QR code",l.elements=l.elements.filter(o=>o.type!=="qr");const i=l.elements.find(o=>o.source==="op_nom");i&&(i.w=66),t.push(_l(l,"personal")),await wl.writeAll(t)}let n=!1;return t=t.map(s=>{if(!String(s.name||"").startsWith("MED · Emplacement de tablette"))return s;n=!0;const l=ru();return l.id=s.id,{..._l(l,s.scope),updatedAt:Date.now()}}),n&&await wl.writeAll(t),Be.items=t.map(s=>{try{const l=s.scope||"personal";return{...s,scope:l,template:Ot({...s.template,id:s.id,name:s.name,scope:l})}}catch{return null}}).filter(Boolean),Be.ready=!0,Be.items}const go=()=>wl.writeAll(Be.items),st=e=>Be.items.find(t=>t.id===e)||null,pt=e=>Be.items.filter(t=>t.scope===e);async function sl(e,t,n=null){if(!Qt(t))throw new Error("Enregistrement non autorisé dans cet espace");if(ae){const i=e.id?st(e.id):null,o=i&&i.scope===t,r={id:o?i.serverId:null,scope:fo(t),template:mo({...e,scope:t})};o&&(r.revision=i.revision),t==="region"&&(r.groupId=n??(o?i.group?.id:null)??wn[0]?.id??null);const{data:u}=await Ve.post("TemplateSave",r),d=ni(u);return vo(d,o?i.id:d.id),e.id=d.id,e.scope=t,d}(!e.id||e.scope!==t||!st(e.id))&&(e.id="m"+os()),e.scope=t;const s=_l(e,t),l=Be.items.findIndex(i=>i.id===e.id);return l>=0?Be.items.splice(l,1,s):Be.items.push(s),await go(),s}async function du(e,t){const n=st(e);if(!(!n||!Qt(n.scope))){if(ae){const{data:s}=await Ve.post("TemplateSave",{id:n.serverId,revision:n.revision,scope:fo(n.scope),groupId:n.group?.id??null,template:mo({...n.template,name:t})});vo(ni(s),e);return}n.name=t,n.template.name=t,n.updatedAt=Date.now(),await go()}}async function tp(e){const t=st(e);if(!t)return null;if(ae){const{data:s}=await Ve.post("TemplateDuplicate",{id:t.serverId,name:cs(`${t.name} (copie)`)}),l=ni(s);return vo(l),l}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=cs(`${t.name} (copie)`),sl(n,"personal")}async function fu(e){const t=st(e);!t||!Qt(t.scope)||(ae&&await Ve.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Be.items=Be.items.filter(n=>n.id!==e),await go())}function cs(e){const t=new Set(Be.items.map(s=>s.name));if(!t.has(e))return e;let n=2;for(;t.has(`${e} (${n})`);)n++;return`${e} (${n})`}async function bo(e){if(!e)throw new Error("Aucun fichier.");if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(`« ${e.name} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).`);if(e.size>5*1024*1024)throw new Error("Fichier trop volumineux (5 Mo au maximum).");let t;try{t=JSON.parse(await e.text())}catch{throw new Error(`« ${e.name} » est illisible : le contenu n'est pas du JSON valide.`)}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(`« ${e.name} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.`);const s=Ot(t);return s.id=null,s.scope="file",s}const np={record:{kindLabel:"Fiche",back:"Retour à la fiche"},ids:{kindLabel:"Sélection",back:"Retour aux résultats"},set:{kindLabel:"Ensemble",back:"Retour à l'ensemble"},find:{kindLabel:"Recherche",back:"Retour aux résultats"}},pe=it({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:"Fermer",title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0});function hr(e){Object.assign(pe,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||He.returnUrl||null,...np[e.kind]})}async function sp(){if(!ae)return;const e=He.context||{};try{if(e.sel)hr((await Ve.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:He.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),hr((await Ve.post("Selection",t)).data);const n=new URL(location.href);for(const s of["ctx","id","set_id","find_type"])n.searchParams.delete(s);n.searchParams.set("sel",pe.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(pe,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:"Fermer"})}catch(t){pe.error=t}pe.ready=!0}function lp(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function pu(e){const t=e&&e.id?st(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([s])=>rs(s)&&!String(e.fields[s].template||"").startsWith("demo:")).map(([s,l])=>({key:s,definition:l}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function mu(e,t,n,s){const l=He.limits&&He.limits.recordsPerRequest||1e3,i=[];let o={},r=0;for(let u=0;u<t.length;u+=l){const{data:d}=await Ve.post("Records",{table:e,ids:t.slice(u,u+l),...n});for(const c of d.records)i.push(lp(c));o={...o,...d.fieldErrors||{}},r+=(d.missing||[]).length+(d.denied||[]).length,s&&s(Math.min(t.length,u+l))}return{records:i,errors:o,missing:r}}let Rn=null;async function hu(e){if(!ae||!e||!pe.ids.length)return;const{key:t,body:n}=pu(e);if(pe.recordsKey===t)return;if(Rn&&Rn.key===t)return Rn.p;pe.loading=!0,pe.progress=0;const s=(async()=>{try{if(!n.templateId&&!n.fields.length)pe.records=pe.ids.map(l=>({_id:l,_type:null,_title:""}));else{const l=await mu(pe.table,pe.ids,n,i=>{pe.progress=i});if(Rn?.key!==t)return;pe.records=l.records,pe.fieldErrors=l.errors,pe.missing=l.missing}pe.recordsKey=t}catch(l){pe.error=l}finally{Rn?.key===t&&(pe.loading=!1,Rn=null)}})();return Rn={key:t,p:s},s}const dl=it({});function ip(e){if(!ae||!e||!pe.ids.length)return null;const{key:t,body:n}=pu(e);return t in dl||(dl[t]=null,(n.templateId||n.fields.length)&&mu(pe.table,pe.ids.slice(0,1),n).then(s=>{dl[t]=s.records[0]||null}).catch(()=>{})),dl[t]}const op=Zl.find(e=>e.id==="au"),vr=["flag","box","shapes","pin","layers"],mt=it({table:null,type:null,fields:[],loading:!1,error:null});async function vu(e,t=null){if(!(!ae||!e)&&!(mt.table===e&&mt.type===t&&mt.fields.length)){mt.loading=!0;try{const{data:n}=await Ve.get("Fields",{table:e,type:t||null,mode:"editor"});Object.assign(mt,{table:e,type:t,fields:n.fields.filter(s=>s.enabled!==!1),error:null})}catch(n){mt.error=n}finally{mt.loading=!1}}}const xl=U(()=>{if(!ae)return Zl;const e=new Map;for(const n of[...mt.fields].sort((s,l)=>s.rank-l.rank)){const s=n.group||"Fiche";e.has(s)||e.set(s,[]),e.get(s).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,s],l)=>({id:"g"+l,label:n,icon:vr[l%vr.length],fields:s})),op]});function yo(e){const t=mt.fields.find(s=>s.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const gu="labelstudio.template.v1",bu="labelstudio.ui.v1";let yu=!1;function rp(){try{const e=localStorage.getItem(gu);if(e)return Ot(JSON.parse(e))}catch(e){console.warn("Modèle local illisible, modèle par défaut chargé",e)}return yu=!0,ae?Il({table:pe.table||"ca_objects",keys:{}}):Il()}async function wu(e){if(!ae)return Il();const t=e||"ca_objects";await vu(t,null);const n=mt.table===t?mt.fields:[],s=r=>n.some(u=>u.key===r),l=(...r)=>r.find(s)||null,i={idno:l(t+".idno",t+".idno_stub"),label:l(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:l("t_ca_entities_preferred_labels"),place:l("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},o={};for(const r of Object.values(i))r&&(o[r]=yo(r));return Il({table:t,keys:i,fields:o})}function ap(){try{return JSON.parse(localStorage.getItem(bu)||"{}")}catch{return{}}}const fl=ap(),y=it({template:rp(),ui:{view:fl.view==="sheet"?"sheet":"label",mode:fl.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...fl.grid||{}},smartGuides:fl.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),gr=20,up=10,qe=it(ae?[{}]:[...Hs.set.records,...Hs.search.records]);if(ae){let e=0;if(je(()=>JSON.stringify([pe.ready,y.template.fields,y.template.table,pe.table,pe.ids.slice(0,gr)]),async()=>{if(!pe.ready)return;const t=++e,n=pe.ids.slice(0,gr),s=Object.entries(y.template.fields||{}).filter(([i,o])=>rs(i)&&!String(o.template||"").startsWith("demo:")).map(([i,o])=>({key:i,definition:o})),l=n.length?pe.table:y.template.table||pe.table||"ca_objects";try{const{data:i}=await Ve.post("Records",{table:l,...n.length?{ids:n}:{sample:up},fields:s});if(t!==e)return;const o=i.records.map(r=>({...r.values,_id:r.id,_type:r.type,_title:r.title}));qe.splice(0,qe.length,...o.length?o:[{}])}catch{t===e&&qe.splice(0,qe.length,...n.length?n.map(i=>({_id:i})):[{}])}y.ui.record>=qe.length&&(y.ui.record=0)},{immediate:!0}),je(()=>y.template.table||pe.table,t=>vu(t,y.template.types?.[0]||null),{immediate:!0}),yu){const t=JSON.stringify(y.template),n=je(()=>mt.fields.length,async s=>{if(!s)return;n();const l=await wu(mt.table);JSON.stringify(y.template)===t&&fs(l,{asNew:!0})})}}const gn={fit:null,actual:null,zoomIn:null,zoomOut:null};je(()=>[y.ui.view,y.ui.mode,y.ui.grid,y.ui.smartGuides,y.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}=y.ui;localStorage.setItem(bu,JSON.stringify({view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}))},{deep:!0});const Hn=[],Gs=[],Ol=it({canUndo:!1,canRedo:!1});let un=JSON.stringify(y.template),Os=0,Dl=null;function wo(e){try{localStorage.setItem(gu,e),y.ui.savedAt=Date.now()}catch(t){console.warn(t)}}function _u(){Ol.canUndo=Hn.length>0,Ol.canRedo=Gs.length>0}function Sn(){clearTimeout(Dl),Dl=null;const e=JSON.stringify(y.template);e!==un&&(Hn.push(un),Hn.length>200&&Hn.shift(),Gs.length=0,un=e,wo(e),_u())}je(()=>y.template,()=>{Os||(clearTimeout(Dl),Dl=setTimeout(Sn,300))},{deep:!0});function Fi(){Os++}function xu(){Os=Math.max(0,Os-1),Os||Sn()}function ku(e){y.template=JSON.parse(e),wo(e);const t=new Set(y.template.elements.map(n=>n.id));y.ui.selected=y.ui.selected.filter(n=>t.has(n)),_u()}function ji(){Sn(),Hn.length&&(Gs.push(un),un=Hn.pop(),ku(un))}function Bl(){Sn(),Gs.length&&(Hn.push(un),un=Gs.pop(),ku(un))}const xt=U(()=>y.template.elements.filter(e=>y.ui.selected.includes(e.id)));function Cu(e){const t=y.ui.selected;y.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function cp(){y.ui.selected=y.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Nl(e){if(!e.length)return null;const t=Math.min(...e.map(i=>i.x)),n=Math.min(...e.map(i=>i.y)),s=Math.max(...e.map(i=>i.x+i.w)),l=Math.max(...e.map(i=>i.y+i.h));return{x:t,y:n,w:s-t,h:l-n}}function Su(e,t,n){const s=y.template.label,l=jn(e);if(ae){const d=y.template.table||pe.table||"ca_objects";if((l.type==="barcode"||l.type==="qr")&&!rs(l.source)&&(l.source=d+".idno"),rs(l.source)&&!y.template.fields[l.source]){const c=yo(l.source)||(l.source===d+".idno"?{label:"Numéro",group:"Fiche",kind:"bundle",bundle:l.source}:null);c&&(y.template.fields[l.source]=c)}}l.w=Math.min(l.w,Math.max(1,s.width-2*s.safety)),l.h=Math.min(l.h,Math.max(.5,s.height-2*s.safety)),l.type==="qr"&&(l.w=l.h=Math.min(l.w,l.h));const i=t??s.width/2,o=n??s.height/2;let r=i-l.w/2,u=o-l.h/2;if(y.ui.grid.snap){const d=y.ui.grid.step;r=Math.round(r/d)*d,u=Math.round(u/d)*d}return l.x=Ie(Cn(r,0,Math.max(0,s.width-l.w))),l.y=Ie(Cn(u,0,Math.max(0,s.height-l.h))),y.template.elements.push(l),y.ui.selected=[l.id],y.ui.panelTab="element",l}const dp=200*1024;function fp({name:e,src:t,width:n,height:s}){y.template.images||(y.template.images=[]);const l={id:os(),name:e,src:t,width:n,height:s};return y.template.images.push(l),l}function pp(e){y.template.images=(y.template.images||[]).filter(t=>t.id!==e),y.template.elements=y.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function mp(e){return(y.template.images||[]).find(t=>t.id===e)||null}function Mu(e,t,n){const s=mp(e);if(!s)return null;const l=y.template.label,i=Et("image"),o=Math.max(1,l.width-2*l.safety),r=Math.max(1,l.height-2*l.safety),u=s.width&&s.height?s.width/s.height:1;let d=Math.min(25,o),c=d/u;c>r&&(c=r,d=c*u),Object.assign(i,{imageId:e,fileName:s.name,fit:"contain",w:Ie(d),h:Ie(c)}),i.style.padding=0;const p=t??l.width/2,_=n??l.height/2;return i.x=Ie(Cn(p-d/2,0,Math.max(0,l.width-d))),i.y=Ie(Cn(_-c/2,0,Math.max(0,l.height-c))),y.template.elements.push(i),y.ui.selected=[i.id],i}function $s(){const e=new Set(y.ui.selected);y.template.elements=y.template.elements.filter(t=>!e.has(t.id)||t.locked),y.ui.selected=[]}function Es(){const e=xt.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=os(),n.x=Ie(t.x+2),n.y=Ie(t.y+2),n.locked=!1,n});e.length&&(y.template.elements.push(...e),y.ui.selected=e.map(t=>t.id))}function hp(e,t){for(const n of xt.value)n.locked||(n.x=Ie(n.x+e),n.y=Ie(n.y+t))}function br(e){const t=xt.value.filter(l=>!l.locked);if(!t.length)return;const n=y.template.label,s=t.length>1?Nl(t):{x:0,y:0,w:n.width,h:n.height};for(const l of t)e==="left"&&(l.x=s.x),e==="hcenter"&&(l.x=s.x+(s.w-l.w)/2),e==="right"&&(l.x=s.x+s.w-l.w),e==="top"&&(l.y=s.y),e==="vcenter"&&(l.y=s.y+(s.h-l.h)/2),e==="bottom"&&(l.y=s.y+s.h-l.h),l.x=Ie(l.x),l.y=Ie(l.y)}function yr(e){const t=xt.value.filter(c=>!c.locked);if(t.length<3)return;const n=e==="x"?"x":"y",s=e==="x"?"w":"h",l=[...t].sort((c,p)=>c[n]-p[n]),i=l[0],o=l[l.length-1],r=l.reduce((c,p)=>c+p[s],0),u=(o[n]+o[s]-i[n]-r)/(l.length-1);let d=i[n];for(const c of l)c[n]=Ie(d),d+=c[s]+u}function wr(e){const t=y.template.elements,n=new Set(y.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const l=t.filter(o=>n.has(o.id)),i=t.filter(o=>!n.has(o.id));y.template.elements=e==="front"?[...i,...l]:[...l,...i];return}const s=[...t];if(e==="up")for(let l=s.length-2;l>=0;l--)n.has(s[l].id)&&!n.has(s[l+1].id)&&([s[l],s[l+1]]=[s[l+1],s[l]]);else for(let l=1;l<s.length;l++)n.has(s[l].id)&&!n.has(s[l-1].id)&&([s[l],s[l-1]]=[s[l-1],s[l]]);y.template.elements=s}function vp(e,t){const n=[...y.template.elements],[s]=n.splice(e,1);n.splice(t,0,s),y.template.elements=n}function Fe(e,t="info"){y.ui.toast={msg:e,kind:t,t:Date.now()};const n=y.ui.toast.t;setTimeout(()=>{y.ui.toast?.t===n&&(y.ui.toast=null)},3200)}async function Tu(e=null){const t=await wu(e||y.template.table||pe.table||"ca_objects");fs(t,{asNew:!0})}function gp(){const e=JSON.stringify(mo(y.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),s=(y.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=`etiquette-${s||"modele"}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),Fe("Modèle exporté")}function bp(e){const t=Ot(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",fs(t,{asNew:!0}),Fe(`Modèle « ${t.name} » chargé depuis le fichier`)}function _r(e,t){const n=y.template.label;n.width=Ie(e),n.height=Ie(t)}async function Js(){if(!y.ui.printing){Sn(),y.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(y.template)),t=await ho({template:e,templateId:null,sheet:e.sheet,records:qe,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.engine==="server"&&Fe(`Planche d'essai prête : ${t.labels} étiquette(s), ${t.pages} page(s)`)}catch(e){console.error(e),Fe(e.message||"L'impression de la planche d'essai a échoué","error")}finally{y.ui.printing=!1}}}function Kn(e){return Array.isArray(e)?"["+e.map(Kn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Kn(e[t])).join(",")+"}":JSON.stringify(e??null)}const ds=se(null),Ui=U(()=>ds.value===null||Kn(y.template)!==ds.value),$u=U(()=>!!y.template.id&&!!st(y.template.id)&&Qt(y.template.scope));async function xr(e=null){await ep(e);const t=y.template.id?st(y.template.id):null;t?ds.value=Kn(t.template):y.template.id&&(y.template.id=null,y.template.scope!=="file"&&(y.template.scope=null))}function fs(e,{asNew:t=!1}={}){Sn(),y.template=Ot(JSON.parse(JSON.stringify(e))),y.ui.selected=[],ds.value=t?null:Kn(y.template),Sn()}async function kr(){if(!$u.value)return!1;const e=await sl(y.template,y.template.scope);return ds.value=Kn(e.template),wo(JSON.stringify(y.template)),Fe(`Modèle « ${y.template.name} » enregistré`),!0}async function yp(e,t,n=null){y.template.name=e,y.template.id=null;const s=await sl(y.template,t,n);y.template.id=s.id,y.template.scope=t,ds.value=Kn(s.template),Sn(),Fe(`Modèle « ${e} » enregistré`)}const Eu=/SM-X30\d/i;function wp(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const _i=new URLSearchParams(location.search).get("appareil"),xi=wp("comodo_appareil");function _p(){return _i==="tablette"||_i==="ordinateur"?{tablet:_i==="tablette",source:"paramètre"}:xi==="tablette"||xi==="ordinateur"?{tablet:xi==="tablette",source:"cookie"}:Eu.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const ps=it(_p());!ps.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{Eu.test(e.model||"")&&Object.assign(ps,{tablet:!0,source:"client hint"})}).catch(()=>{});const xp=new URLSearchParams(location.search),ki=xp.get("from"),De=it({name:"editor",templateId:null}),si=it({from:Hs[ki]?ki:"set",fromUrl:!!Hs[ki]}),Cr={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Pu={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Nt=ae?window.LABELSTUDIO_BOOT:null,Ct=it({schema:Nt?Nt.schema&&Nt.schema.state||"error":"ok",engine:Nt?Nt.engine&&Nt.engine.state||"missing":"ok",rights:Nt?Nt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),Xn=()=>!ps.tablet&&Ct.schema!=="newer"&&!!(Ct.rights.editTemplates||Ct.rights.manageShared);function pl(e,t){De.name=e,De.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Pu[e]}`),t&&setTimeout(()=>Fe(t),0)}function _o(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),s=ae?Nt.route&&Cr[Nt.route]||"print":si.fromUrl||ps.tablet?"print":"editor";if(De.name=Cr[t]||s,De.templateId=n||null,["absent","error","outdated"].includes(Ct.schema)||De.name!=="install"&&De.name!=="config"&&Ct.engine!=="ok"){De.name!=="install"&&pl("install");return}if(De.name==="config"&&!Ct.rights.configure)return pl("print","La configuration est réservée aux administrateurs de labelStudio");if(ps.tablet&&(De.name==="editor"||De.name==="config"))return pl("print","La modification des modèles se fait sur ordinateur");if(De.name==="editor"&&!Xn())return pl("print","Vous n'avez pas le droit de modifier les modèles")}_o();window.addEventListener("hashchange",_o);function jt(e,t=null){const n="#/"+(Pu[e]||"imprimer")+(t?"/"+t:"");location.hash===n?_o():location.hash=n}const Au=()=>ae?pe:Hs[si.from];function kp(e){si.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const ml=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:"38 × 99,1 mm",w:38,h:99.1},{id:"63x38",label:"63,5 × 38,1 mm",w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:"99,1 × 38,1 mm",w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],xo=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],Ci=10,Si=420,Te=(e,t)=>{const n=e.__vccOpts||e;for(const[s,l]of t)n[s]=l;return n},Cp=["width","height","stroke-width"],Sp=["d"],Mp={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},s=U(()=>n[t.name]||n.info);return(l,i)=>(h(),b("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(h(!0),b(te,null,be(s.value,(o,r)=>(h(),b("path",{key:r,d:o},null,8,Sp))),128))],8,Cp))}},I=Te(Mp,[["__scopeId","data-v-481046cf"]]),ks=new Map,Tp={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;zf();const n=se(null),s=U(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||y.template?.images||[]).map(c=>c.id+":"+(c.src||"").length),nu.value]));function l(){const c=t.images||y.template?.images||[],p={label:t.label,elements:t.elements,images:c},_=t.fields||y.template?.fields||null;return Kt.renderLabel(p,t.record,{mode:t.mode==="fields"?"fields":"filled",today:uo(),cut:t.cut,editor:!0,fieldLabel:E=>_&&_[E]&&_[E].label||co(E)})}function i(c){let p=ks.get(c);return p||(p=l(),ks.set(c,p),ks.size>300&&ks.delete(ks.keys().next().value)),p.cloneNode(!0)}let o=0,r=null;function u(){if(r=null,o=Date.now(),!n.value)return;const c=i(s.value);n.value.replaceChildren(c)}function d(){if(r)return;const c=Math.max(0,100-(Date.now()-o));c===0?u():r=setTimeout(u,c)}return je(s,d),wt(u),Mt(()=>clearTimeout(r)),(c,p)=>(h(),b("div",{ref_key:"host",ref:n,class:"lbl",style:Ae({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},li=Te(Tp,[["__scopeId","data-v-bd5a7a9d"]]),$p={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=U(()=>t.template.label),s=U(()=>ae?ip(t.template):t.record),l=U(()=>Math.min(t.maxW/(n.value.width*ut),t.maxH/(n.value.height*ut),4));return(i,o)=>(h(),b("div",{class:"thumb",style:Ae({width:n.value.width*k(ut)*l.value+"px",height:n.value.height*k(ut)*l.value+"px",borderRadius:n.value.radius*k(ut)*l.value+"px"})},[a("div",{class:"inner",style:Ae({transform:`scale(${l.value})`})},[g(li,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:s.value},null,8,["label","elements","images","fields","record"])],4)],4))}},Qs=Te($p,[["__scopeId","data-v-cd9e6531"]]),Ep={class:"pcap"},Pp=["title","onClick"],Ap={key:0,class:"more"},Lp={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const s=e,l=n,i=se(null),o=se(800);let r;wt(()=>{r=new ResizeObserver(([A])=>{o.value=A.contentRect.width}),r.observe(i.value)}),Mt(()=>r?.disconnect());const u=U(()=>s.template.label),d=U(()=>an(s.sheet,u.value)),c=U(()=>tl(d.value,s.sheet,s.records)),p=U(()=>d.value.paper),_=se(window.innerHeight),E=()=>{_.value=window.innerHeight};window.addEventListener("resize",E),Mt(()=>window.removeEventListener("resize",E));const P=U(()=>Math.min((o.value-8)/(p.value.w*ut),(_.value-s.reserve)/(p.value.h*ut),1.1)),M=A=>A+"mm";return t({pages:c,layout:d}),(A,V)=>(h(),b("div",{ref_key:"box",ref:i,class:"pages"},[(h(!0),b(te,null,be(c.value.slice(0,e.maxPages),(B,D)=>(h(),b("div",{key:D,class:"pwrap"},[a("div",Ep,"Planche "+C(D+1)+" sur "+C(c.value.length)+" · "+C(B.count)+" étiquette"+C(B.count>1?"s":""),1),a("div",{class:"page",style:Ae({width:p.value.w*k(ut)*P.value+"px",height:p.value.h*k(ut)*P.value+"px"})},[a("div",{class:"scaled",style:Ae({transform:`scale(${P.value})`,width:M(p.value.w),height:M(p.value.h)})},[(h(!0),b(te,null,be(B.cells,N=>(h(),b("div",{key:N.index,class:ve(["cell",{used:N.used,blank:!N.used&&N.rec===null,out:N.out,pick:e.pickable&&D===0}]),style:Ae({left:M(N.x),top:M(N.y),width:M(u.value.width),height:M(u.value.height),borderRadius:M(u.value.radius)}),title:e.pickable&&D===0?"Commencer l'impression à cette case":"",onClick:$=>e.pickable&&D===0&&l("start",N.index)},[N.rec!==null?(h(),Se(li,{key:0,label:u.value,elements:e.template.elements,images:e.template.images,record:e.records[N.rec],cut:u.value.showCut},null,8,["label","elements","images","record","cut"])):F("",!0)],14,Pp))),128))],4)],4)]))),128)),c.value.length>e.maxPages?(h(),b("p",Ap,"+ "+C(c.value.length-e.maxPages)+" planche(s) non affichée(s), incluses dans l'impression.",1)):F("",!0)],512))}},Lu=Te(Lp,[["__scopeId","data-v-b4093ca9"]]),zp={class:"tablet"},Ip={class:"ctxbar"},Rp={class:"back",type:"button"},Op={class:"kind"},Dp={class:"ctitle"},Bp={class:"ccount"},Np={class:"body"},Vp={class:"choose"},qp={class:"tabs",role:"tablist"},Fp=["aria-selected","onClick"],jp={key:0,class:"models"},Up={key:0,class:"gtitle"},Hp={key:0,class:"muted"},Kp=["onClick"],Wp={class:"mthumb"},Gp={class:"mtxt"},Jp={class:"mname"},Qp={class:"msub"},Xp={class:"radio","aria-hidden":"true"},Yp={key:1,class:"empty"},Zp={key:1,class:"file"},em={key:0,class:"err"},tm={class:"mthumb"},nm={class:"mtxt"},sm={class:"mname"},lm={class:"msub"},im={key:2,class:"fbtns"},om={key:2,class:"settings"},rm={class:"set"},am={class:"stepper"},um=["disabled"],cm=["disabled"],dm={key:0,class:"set"},fm={class:"seg"},pm=["onClick"],mm=["aria-checked"],hm={key:1,class:"set"},vm={class:"stepper"},gm=["disabled"],bm=["disabled"],ym={key:2,class:"hint"},wm={class:"preview"},_m={class:"pinfo"},xm={key:1,class:"empty big"},km={class:"action"},Cm={key:0,class:"summary"},Sm=["disabled"],Sr="labelstudio.print.last",Mm={__name:"TabletScreen",setup(e){const t=U(()=>Au()),n=U(()=>t.value.records),s=(ne,Q)=>`${ne} ${Q}${ne>1?"s":""}`,l=[{id:"shared",icon:"users",label:"Partagés"},{id:"personal",icon:"user",label:"Mes modèles"},{id:"file",icon:"fileUp",label:"Fichier"}],i=se("shared"),o=se(null),r=se(null),u=se(!1),d=U(()=>(u.value?r.value:st(o.value)?.template)||null),c=U(()=>u.value?"file":st(o.value)?.scope);je(d,ne=>{ne&&hu(ne)},{immediate:!0});const p=U(()=>{const ne=d.value?.types;return ae&&ne?.length?n.value.filter(Q=>ne.includes(Q._type)):n.value}),_=U(()=>i.value==="shared"?[...nl||pt("region").length?[{id:"region",title:cu,items:pt("region")}]:[],{id:"national",title:Ye.all,items:pt("national")}]:[{id:"personal",title:"",items:pt("personal")}]);function E(ne){o.value=ne,u.value=!1,localStorage.setItem(Sr,ne)}function P(){const Q=[De.templateId,localStorage.getItem(Sr)].find(me=>me&&st(me))||pt("region")[0]?.id||pt("national")[0]?.id||Be.items[0]?.id;Q&&(o.value=Q,st(Q)?.scope==="personal"&&(i.value="personal"))}wt(()=>{Be.ready&&P()}),je(()=>Be.ready,ne=>{ne&&!o.value&&P()});const M=ne=>`${Qe(ne.label.width,1)} × ${Qe(ne.label.height,1)} mm · ${an(ne.sheet,ne.label).perPage} par planche ${ne.sheet.paper}`,A=se(null),V=se("");async function B(ne){const Q=ne.target.files?.[0];if(ne.target.value="",V.value="",!!Q)try{r.value=await bo(Q)}catch(me){r.value=null,V.value=me.message}}function D(){u.value=!0}async function N(){const ne=JSON.parse(JSON.stringify(r.value));ne.id=null,ne.name=cs(ne.name);const Q=await sl(ne,"personal");Fe(`« ${ne.name} » enregistré dans Mes modèles`),r.value=null,i.value="personal",E(Q.id)}const $=se(1),f=se(!1),m=se(0),w=se(null);je(d,ne=>{f.value=!1,m.value=0,w.value=ne?.sheet.paper||null});const S=U(()=>{const ne=d.value;return ne?{...ne.sheet,paper:ne.sheet.allowPaperChange&&w.value?w.value:ne.sheet.paper,copies:$.value,start:f.value?m.value:0,fill:"successive",records:null}:null}),R=U(()=>d.value?an(S.value,d.value.label):null),Y=U(()=>d.value?tl(R.value,S.value,p.value):[]),q=U(()=>Y.value.reduce((ne,Q)=>ne+Q.count,0)),ce=U(()=>d.value?.sheet.allowPaperChange?xo.filter(ne=>an({...d.value.sheet,paper:ne.id},d.value.label).perPage>0):[]),_e=ne=>Math.min(Math.max(0,ne),Math.max(0,(R.value?.perPage||1)-1)),Ke=se(!1);async function Le(){if(!(!q.value||Ke.value)){Ke.value=!0;try{const ne=u.value?null:st(o.value),Q=await ho({template:d.value,templateId:ne?.serverId??null,revision:ne?.revision??null,sheet:S.value,records:p.value,table:t.value.table,sel:t.value.sel??null,context:u.value?"file":t.value.kind,device:"tablet",download:!1});Q.engine==="server"&&Fe(`PDF prêt : ${s(Q.labels,"étiquette")}, ${s(Q.pages,"page")}`)}catch(ne){console.error(ne),Fe(ne.message||"La génération du PDF a échoué","error")}finally{Ke.value=!1}}}return(ne,Q)=>(h(),b("div",zp,[a("header",Ip,[a("button",Rp,[g(I,{name:"arrowLeft",size:20}),a("span",null,C(t.value.back),1)]),a("span",Op,[g(I,{name:t.value.kind==="set"?"layers":"search",size:14},null,8,["name"]),G(C(t.value.kindLabel),1)]),a("span",Dp,C(t.value.title),1),a("span",Bp,C(s(k(ae)&&!d.value?k(pe).count:p.value.length,t.value.kind==="set"?"fiche":"résultat")),1)]),a("div",Np,[a("section",Vp,[Q[14]||(Q[14]=a("h1",null,"Étiquettes à générer",-1)),a("div",qp,[(h(),b(te,null,be(l,me=>a("button",{key:me.id,type:"button",role:"tab","aria-selected":i.value===me.id,class:ve({on:i.value===me.id}),onClick:re=>i.value=me.id},[g(I,{name:me.icon,size:20},null,8,["name"]),G(C(me.label),1)],10,Fp)),64))]),i.value!=="file"?(h(),b("div",jp,[(h(!0),b(te,null,be(_.value,me=>(h(),b(te,{key:me.id},[me.title?(h(),b("div",Up,[g(I,{name:k(Un)[me.id].icon,size:15},null,8,["name"]),G(C(me.title),1),me.id==="region"&&k(us)?(h(),b("span",Hp," · "+C(k(us)),1)):F("",!0)])):F("",!0),(h(!0),b(te,null,be(me.items,re=>(h(),b("button",{key:re.id,type:"button",class:ve(["model",{sel:!u.value&&re.id===o.value}]),onClick:le=>E(re.id)},[a("span",Wp,[g(Qs,{template:re.template,record:p.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),a("span",Gp,[a("span",Jp,C(re.name),1),a("span",Qp,C(M(re.template)),1)]),a("span",Xp,[!u.value&&re.id===o.value?(h(),Se(I,{key:0,name:"check",size:18,stroke:2.5})):F("",!0)])],10,Kp))),128)),me.items.length?F("",!0):(h(),b("p",Yp,"Aucun modèle"+C(me.id==="personal"?" personnel sur cette tablette":"")+".",1))],64))),128))])):(h(),b("div",Zp,[a("button",{type:"button",class:"pick-file",onClick:Q[0]||(Q[0]=me=>A.value.click())},[g(I,{name:"fileUp",size:24}),Q[7]||(Q[7]=a("span",null,[a("strong",null,"Choisir un fichier de modèle"),a("small",null,"Fichier .json exporté depuis l'éditeur sur ordinateur")],-1))]),a("input",{ref_key:"fileInput",ref:A,type:"file",accept:".json,application/json",hidden:"",onChange:B},null,544),V.value?(h(),b("div",em,[g(I,{name:"warning",size:18}),G(C(V.value),1)])):F("",!0),r.value?(h(),b("div",{key:1,class:ve(["fcard",{sel:u.value}])},[a("span",tm,[g(Qs,{template:r.value,record:p.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),a("span",nm,[a("span",sm,C(r.value.name),1),a("span",lm,C(M(r.value)),1)])],2)):F("",!0),r.value?(h(),b("div",im,[a("button",{type:"button",class:"tbtn primary",onClick:D},[g(I,{name:"check",size:18}),Q[8]||(Q[8]=G("Utiliser",-1))]),a("button",{type:"button",class:"tbtn",onClick:N},[g(I,{name:"save",size:18}),Q[9]||(Q[9]=G("Enregistrer dans Mes modèles",-1))])])):F("",!0)])),d.value?(h(),b("div",om,[a("div",rm,[Q[10]||(Q[10]=a("span",{class:"slabel"},"Copies par fiche",-1)),a("div",am,[a("button",{type:"button",disabled:$.value<=1,"aria-label":"Moins",onClick:Q[1]||(Q[1]=me=>$.value--)},[g(I,{name:"minus",size:22})],8,um),a("output",null,C($.value),1),a("button",{type:"button",disabled:$.value>=99,"aria-label":"Plus",onClick:Q[2]||(Q[2]=me=>$.value++)},[g(I,{name:"plus",size:22})],8,cm)])]),ce.value.length>1?(h(),b("div",dm,[Q[11]||(Q[11]=a("span",{class:"slabel"},"Papier",-1)),a("div",fm,[(h(!0),b(te,null,be(ce.value,me=>(h(),b("button",{key:me.id,type:"button",class:ve({on:S.value.paper===me.id}),onClick:re=>w.value=me.id},C(me.id),11,pm))),128))])])):F("",!0),a("button",{type:"button",class:ve(["toggle",{on:f.value}]),role:"switch","aria-checked":f.value,onClick:Q[3]||(Q[3]=me=>f.value=!f.value)},[...Q[12]||(Q[12]=[a("span",{class:"slabel"},"Planche déjà entamée",-1),a("span",{class:"track"},[a("span",{class:"knob"})],-1)])],10,mm),f.value?(h(),b("div",hm,[Q[13]||(Q[13]=a("span",{class:"slabel"},"Première case libre",-1)),a("div",vm,[a("button",{type:"button",disabled:m.value<=0,"aria-label":"Case précédente",onClick:Q[4]||(Q[4]=me=>m.value=_e(m.value-1))},[g(I,{name:"minus",size:22})],8,gm),a("output",null,C(m.value+1),1),a("button",{type:"button",disabled:m.value>=R.value.perPage-1,"aria-label":"Case suivante",onClick:Q[5]||(Q[5]=me=>m.value=_e(m.value+1))},[g(I,{name:"plus",size:22})],8,bm)])])):F("",!0),f.value?(h(),b("p",ym,"Vous pouvez aussi toucher la case dans l'aperçu.")):F("",!0)])):F("",!0)]),a("section",wm,[d.value?(h(),b(te,{key:0},[a("div",_m,[a("strong",null,C(d.value.name),1),a("span",{class:ve(["badge","b-"+c.value])},C(k(Un)[c.value]?.badge),3)]),g(Lu,{template:d.value,sheet:S.value,records:p.value,"max-pages":3,reserve:260,pickable:f.value,onStart:Q[6]||(Q[6]=me=>m.value=me)},null,8,["template","sheet","records","pickable"])],64)):(h(),b("p",xm,"Choisissez un modèle."))])]),a("footer",km,[d.value?(h(),b("span",Cm,[a("strong",null,C(s(q.value,"étiquette")),1),G(" · "+C(s(Y.value.length,"planche"))+" "+C(S.value.paper),1)])):F("",!0),a("button",{type:"button",class:"generate",disabled:!d.value||!q.value||Ke.value,onClick:Le},[g(I,{name:"download",size:24}),G(C(Ke.value?"Génération en cours…":"Générer le PDF"),1)],8,Sm)])]))}},Tm=Te(Mm,[["__scopeId","data-v-f78687fa"]]),$m=["aria-label"],Em={class:"mbody scroll"},Pm={key:0},Am={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,s=l=>{l.key==="Escape"&&(l.stopPropagation(),n("close"))};return wt(()=>window.addEventListener("keydown",s,!0)),Mt(()=>window.removeEventListener("keydown",s,!0)),(l,i)=>(h(),Se(Rc,{to:"body"},[a("div",{class:"backdrop",onPointerdown:i[1]||(i[1]=kt(o=>n("close"),["self"]))},[a("div",{class:ve(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[a("header",null,[a("h2",null,C(e.title),1),a("button",{class:"icon-btn",title:"Fermer (Échap)",onClick:i[0]||(i[0]=o=>n("close"))},[g(I,{name:"x"})])]),a("div",Em,[ss(l.$slots,"default",{},void 0)]),l.$slots.footer?(h(),b("footer",Pm,[ss(l.$slots,"footer",{},void 0)])):F("",!0)],10,$m)],32)]))}},Vl=Te(Am,[["__scopeId","data-v-c41d62b4"]]),Lm={class:"form"},zm={class:"dests"},Im=["value"],Rm={class:"dico"},Om={class:"dtxt"},Dm=["value"],Bm={key:1,class:"hint"},Nm=["disabled"],Vm={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:"Enregistrer le modèle"}},emits:["save","close"],setup(e,{emit:t}){const n=e,s=t,l=se(n.name),i=se("personal"),o=se(wn[0]?.id??null),r=U(()=>[{id:"personal",icon:"user",label:"Mes modèles",hint:"Visible par vous seul·e"},...Qt("national")?[...nl?[{id:"region",icon:"pin",label:`Partagé · ${Ye.group}`,hint:Jf}]:[],{id:"national",icon:"globe",label:`Partagé · ${Ye.all}`,hint:Ye.allHint}]:[]]);function u(){l.value.trim()&&s("save",{name:l.value.trim(),scope:i.value,groupId:i.value==="region"?o.value:null})}return(d,c)=>(h(),Se(Vl,{title:e.title,onClose:c[4]||(c[4]=p=>s("close"))},{footer:we(()=>[a("button",{class:"btn ghost",onClick:c[3]||(c[3]=p=>s("close"))},"Annuler"),a("button",{class:"btn primary",disabled:!l.value.trim(),onClick:u},[g(I,{name:"save",size:15}),c[8]||(c[8]=G("Enregistrer",-1))],8,Nm)]),default:we(()=>[a("div",Lm,[c[6]||(c[6]=a("label",{class:"fl"},"Nom du modèle",-1)),Me(a("input",{"onUpdate:modelValue":c[0]||(c[0]=p=>l.value=p),class:"input big",autofocus:"",spellcheck:"false",onKeydown:rn(u,["enter"])},null,544),[[yt,l.value]]),c[7]||(c[7]=a("label",{class:"fl"},"Enregistrer dans",-1)),a("div",zm,[(h(!0),b(te,null,be(r.value,p=>(h(),b("label",{key:p.id,class:ve(["dest",{on:i.value===p.id}])},[Me(a("input",{"onUpdate:modelValue":c[1]||(c[1]=_=>i.value=_),type:"radio",name:"dest",value:p.id},null,8,Im),[[Ts,i.value]]),a("span",Rm,[g(I,{name:p.icon,size:16},null,8,["name"])]),a("span",Om,[a("strong",null,C(p.label),1),a("span",null,C(p.hint),1)])],2))),128))]),i.value==="region"&&k(wn).length>1?(h(),b(te,{key:0},[c[5]||(c[5]=a("label",{class:"fl",for:"ls-save-group"},"Groupe",-1)),Me(a("select",{id:"ls-save-group","onUpdate:modelValue":c[2]||(c[2]=p=>o.value=p),class:"input"},[(h(!0),b(te,null,be(k(wn),p=>(h(),b("option",{key:p.id,value:p.id},C(p.name)+C(p.code?` (${p.code})`:""),9,Dm))),128))],512),[[Ht,o.value]])],64)):F("",!0),k(Qt)("national")?F("",!0):(h(),b("p",Bm,[g(I,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),G(" Les modèles partagés ("+C(k(Qf))+") sont gérés par les administratrices. ",1)]))])]),_:1},8,["title"]))}},qm=Te(Vm,[["__scopeId","data-v-eaab1cfa"]]),Fm={class:"picker"},jm={class:"tabs",role:"tablist"},Um=["aria-selected","onClick"],Hm={class:"tico"},Km={class:"ttxt"},Wm={class:"tlabel"},Gm={key:0,class:"tcount"},Jm={class:"thint"},Qm={key:0,class:"search"},Xm={key:0},Ym={key:0,class:"muted"},Zm={class:"grid"},eh=["onClick","onKeydown"],th={class:"preview"},nh={class:"meta"},sh={class:"nrow"},lh=["title"],ih={class:"sub"},oh=["title","onClick"],rh=["onClick"],ah=["onClick"],uh={class:"cplus"},ch={key:1,class:"empty"},dh={key:0,class:"foot-hint"},fh={key:2,class:"section file"},ph={key:1,class:"note warn"},mh={key:2,class:"fpreview"},hh={class:"fthumb"},vh={class:"finfo"},gh={class:"fname"},bh={class:"sub"},yh={class:"fbtns"},wh={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:"Choisir"},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,s=t,l=[{id:"shared",icon:"users",label:"Modèles partagés",hint:"Définis par les administratrices, pour votre groupe ou pour tout l'établissement"},{id:"personal",icon:"user",label:"Mes modèles",hint:"Vos modèles personnels, que vous pouvez modifier"},{id:"file",icon:"fileUp",label:"Charger un fichier",hint:"Un modèle reçu ou exporté, au format .json"}],i=se(n.initialTab),o=se(""),r=S=>String(S).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),u=S=>{const R=r(o.value.trim());return R?S.filter(Y=>r(Y.name).includes(R)):S},d=U(()=>({shared:pt("national").length+pt("region").length,personal:pt("personal").length})),c=U(()=>(i.value==="shared"?d.value.shared:d.value.personal)>6),p=U(()=>i.value==="shared"?[...nl||pt("region").length?[{id:"region",title:cu,sub:us?`Groupe ${us}`:"",items:u(pt("region"))}]:[],{id:"national",title:Ye.all,sub:Ye.allHint,items:u(pt("national"))}]:i.value==="personal"?[{id:"personal",title:"",items:u(pt("personal"))}]:[]);function _(S){const R=an(S.sheet,S.label);return{size:`${Qe(S.label.width,1)} × ${Qe(S.label.height,1)} mm`,paper:`${S.sheet.paper==="custom"?"Papier perso.":S.sheet.paper}${S.sheet.orientation==="landscape"?" paysage":""}`,per:R.perPage}}const E=se(null);function P(S){E.value={id:S.id,name:S.name}}async function M(){const S=E.value;S&&S.name.trim()&&await du(S.id,S.name.trim()),E.value=null}async function A(S){const R=await tp(S.id);Fe(`« ${R.name} » ajouté à Mes modèles`),i.value="personal"}async function V(S){confirm(`Supprimer le modèle « ${S.name} » ? Cette action est définitive.`)&&(await fu(S.id),Fe("Modèle supprimé"))}const B=se(null),D=se(null),N=se(""),$=se(!1);async function f(S){N.value="",D.value=null;try{D.value=await bo(S)}catch(R){N.value=R.message}}function m(S){$.value=!1;const R=S.dataTransfer.files?.[0];R&&f(R)}async function w(){const S=JSON.parse(JSON.stringify(D.value));S.id=null,S.name=cs(S.name),await sl(S,"personal"),Fe(`« ${S.name} » enregistré dans Mes modèles`),D.value=null,i.value="personal"}return(S,R)=>(h(),b("div",Fm,[a("div",jm,[(h(),b(te,null,be(l,Y=>a("button",{key:Y.id,role:"tab",class:ve(["tab",{on:i.value===Y.id}]),"aria-selected":i.value===Y.id,onClick:q=>{i.value=Y.id,o.value=""}},[a("span",Hm,[g(I,{name:Y.icon,size:18},null,8,["name"])]),a("span",Km,[a("span",Wm,[G(C(Y.label),1),Y.id!=="file"?(h(),b("span",Gm,C(d.value[Y.id]),1)):F("",!0)]),a("span",Jm,C(Y.hint),1)])],10,Um)),64))]),c.value?(h(),b("label",Qm,[g(I,{name:"search",size:15}),Me(a("input",{"onUpdate:modelValue":R[0]||(R[0]=Y=>o.value=Y),placeholder:"Filtrer les modèles par nom",spellcheck:"false"},null,512),[[yt,o.value]])])):F("",!0),i.value!=="file"?(h(),b(te,{key:1},[(h(!0),b(te,null,be(p.value,Y=>(h(),b("section",{key:Y.id,class:"section"},[Y.title?(h(),b("h3",Xm,[g(I,{name:k(Un)[Y.id].icon,size:15},null,8,["name"]),G(C(Y.title),1),Y.sub?(h(),b("span",Ym," · "+C(Y.sub),1)):F("",!0)])):F("",!0),a("div",Zm,[(h(!0),b(te,null,be(Y.items,q=>(h(),b("article",{key:q.id,class:ve(["card",{sel:q.id===e.selectedId}]),tabindex:"0",onClick:ce=>s("pick",q.template),onKeydown:rn(ce=>s("pick",q.template),["enter"])},[a("div",th,[g(Qs,{template:q.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),a("div",nh,[a("div",sh,[a("span",{class:"name",title:q.name},C(q.name),9,lh),a("span",{class:ve(["badge","b-"+q.scope])},C(q.scope==="region"&&k(wn).length>1&&q.group?q.group.name:k(Un)[q.scope].badge),3)]),a("div",ih,C(_(q.template).size)+" · "+C(_(q.template).paper)+" · "+C(_(q.template).per)+" par planche",1)]),a("div",{class:"actions",onClick:R[1]||(R[1]=kt(()=>{},["stop"]))},[a("button",{class:"icon-btn sm",title:k(Un)[q.scope].shared?"Dupliquer dans mes modèles pour l'adapter":"Dupliquer",onClick:ce=>A(q)},[g(I,{name:"copy",size:14})],8,oh),k(Qt)(q.scope)?(h(),b(te,{key:0},[a("button",{class:"icon-btn sm",title:"Renommer",onClick:ce=>P(q)},[g(I,{name:"edit",size:14})],8,rh),a("button",{class:"icon-btn sm danger",title:"Supprimer",onClick:ce=>V(q)},[g(I,{name:"trash",size:14})],8,ah)],64)):F("",!0)])],42,eh))),128)),Y.id==="personal"&&!o.value&&e.canCreate?(h(),b("button",{key:0,class:"card create",onClick:R[2]||(R[2]=q=>s("create"))},[a("span",uh,[g(I,{name:"plus",size:20})]),R[12]||(R[12]=a("span",{class:"name"},"Créer un modèle",-1)),R[13]||(R[13]=a("span",{class:"sub"},"Ouvre l'éditeur avec un modèle vierge",-1))])):F("",!0)]),!Y.items.length&&(Y.id!=="personal"||o.value)?(h(),b("p",ch,C(o.value?"Aucun modèle ne correspond à ce filtre.":"Aucun modèle dans cette catégorie pour le moment."),1)):F("",!0)]))),128)),i.value==="shared"?(h(),b("p",dh,[g(I,{name:"info",size:13}),R[14]||(R[14]=G(" Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter. ",-1)),k(Qt)("national")?(h(),b(te,{key:0},[G(" Mode administratrice actif : vous pouvez les renommer ou les supprimer.")],64)):F("",!0)])):F("",!0)],64)):(h(),b("section",fh,[D.value?F("",!0):(h(),b("div",{key:0,class:ve(["drop",{over:$.value}]),onDragover:R[4]||(R[4]=kt(Y=>$.value=!0,["prevent"])),onDragleave:R[5]||(R[5]=Y=>$.value=!1),onDrop:kt(m,["prevent"]),onClick:R[6]||(R[6]=Y=>B.value.click())},[g(I,{name:"fileUp",size:30,stroke:1.5}),R[15]||(R[15]=a("strong",null,"Déposez un fichier de modèle ici",-1)),R[16]||(R[16]=a("span",null,[G("ou "),a("u",null,"choisissez un fichier"),G(" sur votre ordinateur (.json)")],-1)),a("input",{ref_key:"fileInput",ref:B,type:"file",accept:".json,application/json",hidden:"",onChange:R[3]||(R[3]=Y=>{f(Y.target.files[0]),Y.target.value=""})},null,544)],34)),N.value?(h(),b("div",ph,[g(I,{name:"warning",size:15}),a("span",null,C(N.value),1)])):F("",!0),D.value?(h(),b("div",mh,[a("div",hh,[g(Qs,{template:D.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),a("div",vh,[R[18]||(R[18]=a("span",{class:"badge b-file"},"Fichier",-1)),a("div",gh,C(D.value.name),1),a("div",bh,C(_(D.value).size)+" · "+C(_(D.value).paper)+" · "+C(_(D.value).per)+" par planche · "+C(D.value.elements.length)+" éléments",1),a("div",yh,[a("button",{class:"btn primary",onClick:R[7]||(R[7]=Y=>s("pick",D.value))},[g(I,{name:"check",size:15}),G(C(e.pickLabel)+" ce modèle",1)]),a("button",{class:"btn",onClick:w},[g(I,{name:"save",size:15}),R[17]||(R[17]=G("Enregistrer dans Mes modèles",-1))]),a("button",{class:"btn ghost",onClick:R[8]||(R[8]=Y=>D.value=null)},"Choisir un autre fichier")])])])):F("",!0)])),E.value?(h(),Se(Vl,{key:3,title:"Renommer le modèle",onClose:R[11]||(R[11]=Y=>E.value=null)},{footer:we(()=>[a("button",{class:"btn ghost",onClick:R[10]||(R[10]=Y=>E.value=null)},"Annuler"),a("button",{class:"btn primary",onClick:M},"Renommer")]),default:we(()=>[Me(a("input",{"onUpdate:modelValue":R[9]||(R[9]=Y=>E.value.name=Y),class:"input big",autofocus:"",onKeydown:rn(M,["enter"])},null,544),[[yt,E.value.name]])]),_:1})):F("",!0)]))}},zu=Te(wh,[["__scopeId","data-v-9eab25ac"]]),_h={class:"tn"},xh={key:1,class:"dot",title:"Modifications non enregistrées"},kh={key:0,class:"menu",tabindex:"-1"},Ch=["disabled"],Sh={key:0,class:"mnote"},Mh={key:0,class:"hint",style:{"margin-top":"8px"}},Th={__name:"TemplateMenu",setup(e,{expose:t}){const n=se(!1),s=se(null),l=se(""),i=se(null),o=U(()=>y.template),r=U(()=>o.value.scope?Un[o.value.scope]:null),u=U(()=>$u.value);function d(){n.value=!1}function c(){return!Ui.value||confirm("Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?")}async function p(){d(),await kr()||(s.value="save")}function _(){d(),s.value="saveas"}async function E({name:m,scope:w,groupId:S}){s.value=null,await yp(m,w,S)}function P(){d(),l.value=o.value.name,s.value="rename"}async function M(){const m=l.value.trim();m&&(o.value.name=m,o.value.id&&st(o.value.id)&&Qt(o.value.scope)&&(await du(o.value.id,m),await kr()),s.value=null)}async function A(){d();const m=JSON.parse(JSON.stringify(o.value));m.id=null,m.scope=null,m.name=cs(`${o.value.name} (copie)`),fs(m,{asNew:!0}),s.value="saveas"}async function V(){d(),!(!o.value.id||!Qt(o.value.scope))&&confirm(`Supprimer définitivement le modèle « ${o.value.name} » ?`)&&(await fu(o.value.id),o.value.id=null,o.value.scope=null,Fe("Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)"))}function B(){d(),s.value="open"}function D(m){c()&&(fs(m,{asNew:m.scope==="file"}),s.value=null,Fe(`Modèle « ${m.name} » ouvert`))}function N(){d(),s.value=null,c()&&Tu()}async function $(m){const w=m.target.files?.[0];if(m.target.value="",!!w)try{const S=await bo(w);c()&&bp(S)}catch(S){Fe(S.message,"error")}}function f(m){(m.ctrlKey||m.metaKey)&&m.key.toLowerCase()==="s"&&(m.preventDefault(),m.shiftKey?_():p())}return t({onKey:f}),(m,w)=>(h(),b("div",{class:"tmenu",onFocusout:w[8]||(w[8]=S=>{S.currentTarget.contains(S.relatedTarget)||(n.value=!1)})},[a("button",{class:ve(["tbtn",{on:n.value}]),title:"Modèle : ouvrir, enregistrer, renommer…",onClick:w[0]||(w[0]=S=>n.value=!n.value)},[g(I,{name:"folder",size:15}),a("span",_h,C(o.value.name),1),r.value?(h(),b("span",{key:0,class:ve(["sb","b-"+o.value.scope])},C(r.value.badge),3)):F("",!0),k(Ui)?(h(),b("span",xh)):F("",!0),g(I,{name:"chevronDown",size:13})],2),n.value?(h(),b("div",kh,[a("button",{onClick:p},[g(I,{name:"save",size:15}),w[9]||(w[9]=G("Enregistrer",-1)),w[10]||(w[10]=a("span",{class:"k"},"Ctrl S",-1))]),a("button",{onClick:_},[g(I,{name:"copy",size:15}),w[11]||(w[11]=G("Enregistrer sous…",-1)),w[12]||(w[12]=a("span",{class:"k"},"Maj Ctrl S",-1))]),a("button",{onClick:P},[g(I,{name:"edit",size:15}),w[13]||(w[13]=G("Renommer…",-1))]),a("button",{onClick:A},[g(I,{name:"copy",size:15}),w[14]||(w[14]=G("Dupliquer dans mes modèles…",-1))]),a("button",{disabled:!u.value,onClick:V},[g(I,{name:"trash",size:15}),w[15]||(w[15]=G("Supprimer de la bibliothèque",-1))],8,Ch),w[20]||(w[20]=a("hr",null,null,-1)),a("button",{onClick:B},[g(I,{name:"folder",size:15}),w[16]||(w[16]=G("Ouvrir un modèle…",-1))]),a("button",{onClick:N},[g(I,{name:"fileNew",size:15}),w[17]||(w[17]=G("Nouveau modèle",-1))]),w[21]||(w[21]=a("hr",null,null,-1)),a("button",{onClick:w[1]||(w[1]=S=>{d(),i.value.click()})},[g(I,{name:"upload",size:15}),w[18]||(w[18]=G("Charger un fichier JSON…",-1))]),a("button",{onClick:w[2]||(w[2]=S=>{d(),k(gp)()})},[g(I,{name:"download",size:15}),w[19]||(w[19]=G("Exporter en fichier JSON",-1))]),o.value.scope&&!u.value&&o.value.scope!=="file"?(h(),b("p",Sh," Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles. ")):F("",!0)])):F("",!0),a("input",{ref_key:"fileInput",ref:i,type:"file",accept:".json,application/json",hidden:"",onChange:$},null,544),s.value==="save"||s.value==="saveas"?(h(),Se(qm,{key:1,name:s.value==="save"&&!o.value.id?o.value.name:o.value.scope&&!u.value?k(cs)(o.value.name):o.value.name,title:s.value==="save"?"Enregistrer le modèle":"Enregistrer sous…",onSave:E,onClose:w[3]||(w[3]=S=>s.value=null)},null,8,["name","title"])):F("",!0),s.value==="rename"?(h(),Se(Vl,{key:2,title:"Renommer le modèle",onClose:w[6]||(w[6]=S=>s.value=null)},{footer:we(()=>[a("button",{class:"btn ghost",onClick:w[5]||(w[5]=S=>s.value=null)},"Annuler"),a("button",{class:"btn primary",onClick:M},"Renommer")]),default:we(()=>[Me(a("input",{"onUpdate:modelValue":w[4]||(w[4]=S=>l.value=S),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:rn(M,["enter"])},null,544),[[yt,l.value]]),o.value.scope&&!u.value?(h(),b("p",Mh,"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.")):F("",!0)]),_:1})):F("",!0),s.value==="open"?(h(),Se(Vl,{key:3,title:"Ouvrir un modèle",wide:"",onClose:w[7]||(w[7]=S=>s.value=null)},{default:we(()=>[g(zu,{record:k(qe)[0],"selected-id":o.value.id,"pick-label":"Ouvrir",onPick:D,onCreate:N},null,8,["record","selected-id"])]),_:1})):F("",!0)],32))}},$h=Te(Th,[["__scopeId","data-v-308152bc"]]),Eh=["title"],Ph=["checked"],Ah={class:"txt"},Lh={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(h(),b("label",{class:"check",title:e.title},[a("input",{type:"checkbox",checked:e.modelValue,onChange:l[0]||(l[0]=i=>n("update:modelValue",i.target.checked))},null,40,Ph),l[1]||(l[1]=a("span",{class:"track"},[a("span",{class:"thumb"})],-1)),a("span",Ah,[ss(s.$slots,"default",{},()=>[G(C(e.label),1)])])],8,Eh))}},cn=Te(Lh,[["__scopeId","data-v-7394cc48"]]),zh=["aria-checked","title","onClick"],Ih={key:1},Rh={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(h(),b("div",{class:ve(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(h(!0),b(te,null,be(e.options,i=>(h(),b("button",{key:String(i.value),type:"button",role:"radio","aria-checked":e.modelValue===i.value,class:ve({on:e.modelValue===i.value}),title:i.title||i.label,onClick:o=>n("update:modelValue",i.value)},[i.icon?(h(),Se(I,{key:0,name:i.icon,size:15},null,8,["name"])):F("",!0),i.label&&!e.iconOnly?(h(),b("span",Ih,C(i.label),1)):F("",!0)],10,zh))),128))],2))}},Pt=Te(Rh,[["__scopeId","data-v-2f45b723"]]),Oh={key:0,class:"adm"},Dh={key:0,class:"pop",tabindex:"-1"},Bh={class:"row2"},Nh={__name:"DemoMenu",setup(e){const t=se(!1),n=[{value:"set",label:"Ensemble"},{value:"search",label:"Recherche"}];return(s,l)=>k(ae)?F("",!0):(h(),b("div",{key:0,class:"demo",onFocusout:l[2]||(l[2]=i=>{i.currentTarget.contains(i.relatedTarget)||(t.value=!1)})},[a("button",{class:ve(["dbtn",{on:t.value,admin:k(Zn).admin}]),title:"Réglages de démonstration",onClick:l[0]||(l[0]=i=>t.value=!t.value)},[g(I,{name:"flask",size:14}),l[3]||(l[3]=G("Démo",-1)),k(Zn).admin?(h(),b("span",Oh,"admin")):F("",!0)],2),t.value?(h(),b("div",Dh,[l[6]||(l[6]=a("div",{class:"ph"},"Simulation (démonstration)",-1)),a("div",Bh,[l[4]||(l[4]=a("span",null,"Arrivée depuis",-1)),g(Pt,{"model-value":k(si).from,options:n,"onUpdate:modelValue":k(kp)},null,8,["model-value","onUpdate:modelValue"])]),g(cn,{modelValue:k(Zn).admin,"onUpdate:modelValue":l[1]||(l[1]=i=>k(Zn).admin=i)},{default:we(()=>[...l[5]||(l[5]=[G("Je suis administratrice",-1)])]),_:1},8,["modelValue"]),l[7]||(l[7]=a("p",{class:"hint"},"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).",-1))])):F("",!0)],32))}},Iu=Te(Nh,[["__scopeId","data-v-9b7addbc"]]),Vh={class:"toolbar"},qh=["title"],Fh={key:1,class:"sep"},jh={class:"screens"},Uh=["title"],Hh=["value"],Kh=["disabled"],Wh=["disabled"],Gh={__name:"Toolbar",setup(e,{expose:t}){const n=se(null),s=U(()=>ae?pe.ids.length?"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)":"Enregistrement d'exemple utilisé pour l'aperçu"),l=U(()=>pe.ready&&pe.back&&pe.back!=="Fermer"?pe.back:"Retour");function i(){el()}t({onKey:c=>n.value?.onKey(c)});const o=[{value:"label",label:"Étiquette",icon:"label",title:"Édition de l'étiquette"},{value:"sheet",label:"Planche",icon:"sheet",title:"Aperçu de la planche complète"}],r=[{value:"filled",label:"Aperçu rempli",icon:"eye",title:"Afficher les valeurs d'exemple"},{value:"fields",label:"Champs",icon:"braces",title:"Afficher les noms des champs"}];function u(c){y.ui.view=c,c==="sheet"?y.ui.panelTab="sheet":y.ui.panelTab=y.ui.selected.length?"element":"label"}function d(c){const p=qe.length;y.ui.record=(y.ui.record+c+p)%p}return(c,p)=>(h(),b("header",Vh,[k(ae)?(h(),b("button",{key:0,class:"back",type:"button",title:l.value,onClick:i},[g(I,{name:"arrowLeft",size:15}),G(C(l.value),1)],8,qh)):F("",!0),k(ae)?(h(),b("span",Fh)):F("",!0),p[11]||(p[11]=Md('<div class="brand" data-v-77bece17><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-77bece17><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-77bece17></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-77bece17></path></svg><span class="bname" data-v-77bece17>labelStudio</span></div>',1)),a("nav",jh,[p[9]||(p[9]=a("button",{class:"scr on",title:"Éditeur de modèles"},"Éditeur",-1)),a("button",{class:"scr",title:"Imprimer des étiquettes à partir d'une sélection",onClick:p[0]||(p[0]=_=>k(jt)("print"))},"Imprimer des étiquettes")]),p[12]||(p[12]=a("span",{class:"sep"},null,-1)),g($h,{ref_key:"menu",ref:n},null,512),p[13]||(p[13]=a("span",{class:"sep"},null,-1)),g(Pt,{"model-value":k(y).ui.view,options:o,"onUpdate:modelValue":u},null,8,["model-value"]),g(Pt,{modelValue:k(y).ui.mode,"onUpdate:modelValue":p[1]||(p[1]=_=>k(y).ui.mode=_),options:r},null,8,["modelValue"]),a("div",{class:"recnav",title:s.value},[a("button",{class:"icon-btn sm",title:"Enregistrement précédent",onClick:p[2]||(p[2]=_=>d(-1))},[g(I,{name:"chevronLeft",size:14})]),Me(a("select",{"onUpdate:modelValue":p[3]||(p[3]=_=>k(y).ui.record=_),class:"recsel"},[(h(!0),b(te,null,be(k(qe),(_,E)=>(h(),b("option",{key:E,value:E},C(k(ae)?"Fiche":"Exemple")+" "+C(E+1)+"/"+C(k(qe).length)+" · "+C(k(Vi)(_)),9,Hh))),128))],512),[[Ht,k(y).ui.record,void 0,{number:!0}]]),a("button",{class:"icon-btn sm",title:"Enregistrement suivant",onClick:p[4]||(p[4]=_=>d(1))},[g(I,{name:"chevronRight",size:14})])],8,Uh),p[14]||(p[14]=a("span",{class:"sep"},null,-1)),a("button",{class:"icon-btn",disabled:!k(Ol).canUndo,title:"Annuler (Ctrl Z)",onClick:p[5]||(p[5]=(..._)=>k(ji)&&k(ji)(..._))},[g(I,{name:"undo"})],8,Kh),a("button",{class:"icon-btn",disabled:!k(Ol).canRedo,title:"Rétablir (Maj Ctrl Z)",onClick:p[6]||(p[6]=(..._)=>k(Bl)&&k(Bl)(..._))},[g(I,{name:"redo"})],8,Wh),p[15]||(p[15]=a("span",{class:"spacer"},null,-1)),g(Iu),a("button",{class:"btn",title:"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)",onClick:p[7]||(p[7]=(..._)=>k(Js)&&k(Js)(..._))},[g(I,{name:"print",size:15}),p[10]||(p[10]=G("Planche d'essai",-1))]),a("button",{class:ve(["icon-btn",{on:k(y).ui.panelOpen}]),title:"Afficher / masquer les propriétés",onClick:p[8]||(p[8]=_=>k(y).ui.panelOpen=!k(y).ui.panelOpen)},[g(I,{name:"panel"})],2)]))}},Jh=Te(Gh,[["__scopeId","data-v-77bece17"]]),Qh={class:"palette"},Xh={class:"head"},Yh={class:"title"},Zh={class:"count"},e1={class:"search"},t1={class:"list scroll"},n1=["onClick"],s1={class:"gname"},l1={class:"gcount"},i1={class:"fields"},o1=["onDragstart","onDblclick","onKeydown"],r1={class:"ficon"},a1={class:"ftext"},u1={class:"flabel"},c1={class:"fltxt"},d1={key:0,class:"used","aria-label":"Champ déjà présent","data-tip":"Champ déjà présent"},f1={class:"fsample"},p1={class:"grip"},m1={key:0,class:"none"},h1={class:"images"},v1={key:0,class:"dzerr"},g1={key:1,class:"thumbs"},b1=["title","onDragstart","onDblclick"],y1=["src"],w1={class:"tn"},_1=["onClick"],x1={class:"foot"},k1={__name:"FieldPalette",setup(e){const t=se(""),n=se(!1),s=se(""),l=se(null),i=it({}),o=U(()=>qe[y.ui.record]||qe[0]),r={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},u=f=>String(f).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),d=U(()=>new Set(y.template.elements.map(f=>f.source).filter(Boolean)));function c(f){const m=f.kind||"text";return m==="line"?"Trait horizontal ou vertical":m==="rect"?"Cadre, fond de couleur":m==="barcode"||m==="qr"?o.value?.ct_id??"":kf(f.key,o.value)}const p=U(()=>{const f=u(t.value.trim());return xl.value.map(m=>({...m,fields:m.fields.filter(w=>!f||u(w.label).includes(f)||u(c(w)).includes(f)||u(w.key).includes(f))})).filter(m=>m.fields.length)}),_=U(()=>p.value.reduce((f,m)=>f+m.fields.length,0)),E=f=>!!t.value.trim()||!i[f.id];async function P(f){s.value="";for(const m of f){const w=/\.jpe?g$/i.test(m.name);if(m.type!=="image/jpeg"||!w){s.value=`« ${m.name} » : seul le format JPEG est accepté.`;continue}if(m.size>dp){s.value=`« ${m.name} » pèse ${Math.round(m.size/1024)} Ko : 200 Ko maximum.`;continue}const S=new Uint8Array(await m.slice(0,3).arrayBuffer());if(S[0]!==255||S[1]!==216||S[2]!==255){s.value=`« ${m.name} » n'est pas un vrai fichier JPEG.`;continue}const R=await new Promise((q,ce)=>{const _e=new FileReader;_e.onload=()=>q(_e.result),_e.onerror=ce,_e.readAsDataURL(m)}),Y=await new Promise(q=>{const ce=new Image;ce.onload=()=>q({width:ce.naturalWidth,height:ce.naturalHeight}),ce.onerror=()=>q(null),ce.src=R});if(!Y){s.value=`« ${m.name} » est illisible.`;continue}fp({name:m.name,src:R,...Y})}}function M(f){n.value=!1,P([...f.dataTransfer.files||[]])}function A(f){P([...f.target.files||[]]),f.target.value=""}function V(f,m){y.ui.mode="fields",m.dataTransfer.setData("text/x-image",f.id),m.dataTransfer.effectAllowed="copy"}function B(f){Mu(f.id)}function D(f,m){y.ui.mode="fields",m.dataTransfer.setData("text/x-field",f.key),m.dataTransfer.setData("text/plain",f.label),m.dataTransfer.effectAllowed="copy"}function N(f){y.ui.mode="fields",y.ui.view!=="label"&&(y.ui.view="label"),Su(f.key)}function $(){const f=xl.value.some(m=>!i[m.id]);xl.value.forEach(m=>{i[m.id]=f})}return(f,m)=>(h(),b("aside",Qh,[a("div",Xh,[a("div",Yh,[m[7]||(m[7]=a("span",null,"Champs",-1)),a("span",Zh,C(_.value),1),m[8]||(m[8]=a("span",{class:"spacer"},null,-1)),a("button",{class:"icon-btn sm",title:"Tout replier / déplier",onClick:$},[g(I,{name:"layers",size:14})])]),a("label",e1,[g(I,{name:"search",size:14}),Me(a("input",{"onUpdate:modelValue":m[0]||(m[0]=w=>t.value=w),placeholder:"Rechercher un champ ou une valeur",spellcheck:"false",onKeydown:m[1]||(m[1]=rn(w=>t.value="",["esc"]))},null,544),[[yt,t.value]]),t.value?(h(),b("button",{key:0,class:"icon-btn sm",title:"Effacer",onClick:m[2]||(m[2]=w=>t.value="")},[g(I,{name:"x",size:12})])):F("",!0)])]),a("div",t1,[(h(!0),b(te,null,be(p.value,w=>(h(),b("div",{key:w.id,class:"group"},[a("button",{class:"ghead",onClick:S=>i[w.id]=!i[w.id]},[g(I,{name:E(w)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),g(I,{name:w.icon,size:14,class:"gicon"},null,8,["name"]),a("span",s1,C(w.label),1),a("span",l1,C(w.fields.length),1)],8,n1),Me(a("ul",i1,[(h(!0),b(te,null,be(w.fields,S=>(h(),b("li",{key:S.key,class:"field",draggable:"true",tabindex:"0",title:"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre",onDragstart:R=>D(S,R),onDblclick:R=>N(S),onKeydown:rn(R=>N(S),["enter"])},[a("span",r1,[g(I,{name:r[S.kind||"text"],size:13},null,8,["name"])]),a("span",a1,[a("span",u1,[a("span",c1,C(S.label),1),d.value.has(S.key)?(h(),b("span",d1)):F("",!0)]),a("span",f1,C(c(S)||"—"),1)]),a("span",p1,[g(I,{name:"grip",size:14,stroke:2.6})])],40,o1))),128))],512),[[ro,E(w)]])]))),128)),p.value.length?F("",!0):(h(),b("div",m1,"Aucun champ ne correspond à « "+C(t.value)+" ».",1))]),a("div",h1,[a("div",{class:ve(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:m[3]||(m[3]=kt(w=>n.value=w.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:m[4]||(m[4]=w=>n.value=!1),onDrop:kt(M,["prevent"]),onClick:m[5]||(m[5]=w=>l.value.click()),onKeydown:m[6]||(m[6]=rn(w=>l.value.click(),["enter"]))},[g(I,{name:"image",size:18}),m[9]||(m[9]=a("span",null,[a("strong",null,"Déposer une image"),a("br"),a("span",{class:"dzh"},"JPEG uniquement, 200 Ko maximum")],-1)),a("input",{ref_key:"fileInput",ref:l,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:A},null,544)],34),s.value?(h(),b("p",v1,C(s.value),1)):F("",!0),k(y).template.images&&k(y).template.images.length?(h(),b("ul",g1,[(h(!0),b(te,null,be(k(y).template.images,w=>(h(),b("li",{key:w.id,draggable:"true",title:`${w.name} — glisser sur l'étiquette`,onDragstart:S=>V(w,S),onDblclick:S=>B(w)},[a("img",{src:w.src,alt:""},null,8,y1),a("span",w1,C(w.name),1),a("button",{class:"icon-btn sm",title:"Retirer l'image (et ses occurrences sur l'étiquette)",onClick:kt(S=>k(pp)(w.id),["stop"])},[g(I,{name:"x",size:12})],8,_1)],40,b1))),128))])):F("",!0)]),a("div",x1,[g(I,{name:"info",size:13}),m[10]||(m[10]=a("span",null,"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.",-1))])]))}},C1=Te(k1,[["__scopeId","data-v-2fb808ae"]]),S1={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=se(null),s=se({w:0,h:0});let l;wt(()=>{l=new ResizeObserver(([o])=>{s.value={w:o.contentRect.width,h:o.contentRect.height}}),l.observe(n.value)}),Mt(()=>l?.disconnect());const i=[1,2,5,10,20,50,100,200,500];return Pc(()=>{const o=n.value,{w:r,h:u}=s.value;if(!o||!r||!u)return;const d=window.devicePixelRatio||1;o.width=Math.round(r*d),o.height=Math.round(u*d);const c=o.getContext("2d");c.setTransform(d,0,0,d,0,0);const p=t.orient==="h",_=p?r:u,E=p?u:r,P=t.scale,M=t.origin;c.fillStyle="#f7f8fa",c.fillRect(0,0,r,u);const A=M,V=M+t.length*P;if(c.fillStyle="#ffffff",p?c.fillRect(A,0,V-A,u):c.fillRect(0,A,r,V-A),t.sel){c.fillStyle="rgba(36, 86, 214, 0.14)";const m=M+t.sel[0]*P,w=M+t.sel[1]*P;p?c.fillRect(m,0,w-m,u):c.fillRect(0,m,r,w-m)}const B=i.find(m=>m*P>=46)||1e3,D=[1,10,100].includes(B)?10:[2,20,200].includes(B)?4:5;let N=B/D;N*P<4&&(N=B/2);const $=Math.floor(-M/P/N)*N,f=(_-M)/P;c.strokeStyle="#a3aab3",c.lineWidth=1,c.fillStyle="#6b737d",c.font="500 9.5px Inter, system-ui, sans-serif",c.textBaseline="top",c.beginPath();for(let m=$;m<=f+N;m+=N){const w=Math.round(m*1e6)/1e6,S=Math.round(M+w*P)+.5,R=Math.abs(w/B-Math.round(w/B))<1e-6,Y=!R&&Math.abs(w*2/B-Math.round(w*2/B))<1e-6,q=R?E:Y?E*.45:E*.25;if(p?(c.moveTo(S,u),c.lineTo(S,u-q)):(c.moveTo(r,S),c.lineTo(r-q,S)),R){const ce=String(Math.round(w));p?c.fillText(ce,S+3,2):(c.save(),c.translate(2,S+3),c.rotate(Math.PI/2),c.fillText(ce,0,-9),c.restore())}}if(c.stroke(),c.strokeStyle="#d5d9df",c.beginPath(),p?(c.moveTo(0,u-.5),c.lineTo(r,u-.5)):(c.moveTo(r-.5,0),c.lineTo(r-.5,u)),c.stroke(),t.cursor!=null){const m=Math.round(M+t.cursor*P)+.5;c.strokeStyle="#2456d6",c.beginPath(),p?(c.moveTo(m,0),c.lineTo(m,u)):(c.moveTo(0,m),c.lineTo(r,m)),c.stroke()}}),(o,r)=>(h(),b("canvas",{ref_key:"cv",ref:n,class:ve(["ruler",e.orient])},null,2))}},Mr=Te(S1,[["__scopeId","data-v-a44b84e0"]]),M1={class:"vfoot"},T1={class:"left"},$1={class:"zoom"},E1={key:0,class:"zmenu"},P1=["onMousedown"],A1={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,s=t,l=se(""),i=()=>{l.value=Math.round(n.zoom*100)+" %"};je(()=>n.zoom,i,{immediate:!0});function o(d){const c=parseFloat(String(l.value).replace(",","."));Number.isNaN(c)?i():s("zoom",c/100),d?.target?.blur()}const r=[10,25,50,75,100,150,200,300,400,600,800],u=se(!1);return(d,c)=>(h(),b("footer",M1,[a("div",T1,[ss(d.$slots,"default",{},void 0)]),a("div",$1,[a("button",{class:"icon-btn sm",title:"Zoom arrière (Ctrl −)",onClick:c[0]||(c[0]=p=>s("step",-1))},[g(I,{name:"zoomOut",size:15})]),a("div",{class:"zbox",onFocusout:c[3]||(c[3]=p=>u.value=!1)},[Me(a("input",{"onUpdate:modelValue":c[1]||(c[1]=p=>l.value=p),class:"zin",spellcheck:"false",title:"Zoom (Ctrl + molette)",onFocus:c[2]||(c[2]=p=>{p.target.select(),u.value=!0}),onKeydown:rn(o,["enter"]),onBlur:i},null,544),[[yt,l.value]]),u.value?(h(),b("div",E1,[(h(),b(te,null,be(r,p=>a("button",{key:p,class:ve({on:Math.round(e.zoom*100)===p}),onMousedown:kt(_=>{s("zoom",p/100),u.value=!1,_.target.closest(".zbox").querySelector("input").blur()},["prevent"])},C(p)+" %",43,P1)),64))])):F("",!0)],32),a("button",{class:"icon-btn sm",title:"Zoom avant (Ctrl +)",onClick:c[4]||(c[4]=p=>s("step",1))},[g(I,{name:"zoomIn",size:15})]),c[9]||(c[9]=a("span",{class:"sep"},null,-1)),a("button",{class:"btn ghost sm",title:"Ajuster à l'écran (Ctrl 0)",onClick:c[5]||(c[5]=p=>s("fit"))},[g(I,{name:"fit",size:14}),c[7]||(c[7]=G("Ajuster",-1))]),a("button",{class:"btn ghost sm",title:"100 % = taille réelle (Ctrl 1)",onClick:c[6]||(c[6]=p=>s("actual"))},[g(I,{name:"actual",size:14}),c[8]||(c[8]=G("Taille réelle",-1))])])]))}},Ru=Te(A1,[["__scopeId","data-v-f7e334fa"]]),L1={class:"ruler-h"},z1={class:"ruler-v"},I1=["title","onPointerdown","onPointerenter"],R1=["onPointerdown"],O1={class:"dim"},D1=["value"],B1={class:"coord"},N1={class:"coord sel"},V1={class:"warn-chip",title:"Éléments qui dépassent la marge de sécurité"},Tr=56,$r=.1,Er=8,q1={__name:"LabelCanvas",setup(e){const t=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],n=se(null),s=se(null),l=se({w:800,h:600}),i=se({x:0,y:0}),o=se([]),r=se(null),u=se(!1),d=se(!1),c=se(null),p=U(()=>y.template.label),_=U(()=>y.template.elements),E=U(()=>y.ui.zoom),P=U(()=>ut*E.value),M=U(()=>p.value.width*P.value),A=U(()=>p.value.height*P.value),V=U(()=>Math.max(l.value.w,M.value+Tr*2)),B=U(()=>Math.max(l.value.h,A.value+Tr*2)),D=U(()=>Math.round((V.value-M.value)/2)),N=U(()=>Math.round((B.value-A.value)/2)),$=U(()=>qe[y.ui.record]||qe[0]),f=U(()=>Nl(xt.value)),m=U(()=>xt.value.length===1?xt.value[0]:null),w=T=>({left:T.x*P.value+"px",top:T.y*P.value+"px",width:T.w*P.value+"px",height:T.h*P.value+"px"}),S=U(()=>{const T=p.value.safety,L=p.value.width,z=p.value.height;return new Set(_.value.filter(j=>!j.hidden&&T>0&&(j.x<T-.01||j.y<T-.01||j.x+j.w>L-T+.01||j.y+j.h>z-T+.01)).map(j=>j.id))}),R=U(()=>{const L=y.ui.grid.step*P.value,z=10*P.value,j=[],ie=[];return z>=8&&(j.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),ie.push(`${z}px ${z}px`,`${z}px ${z}px`)),L>=6&&(j.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),ie.push(`${L}px ${L}px`,`${L}px ${L}px`)),{backgroundImage:j.join(","),backgroundSize:ie.join(",")}});let Y;wt(()=>{Y=new ResizeObserver(([L])=>{l.value={w:L.contentRect.width,h:L.contentRect.height}}),Y.observe(n.value);const T=n.value.getBoundingClientRect();l.value={w:T.width,h:T.height},Object.assign(gn,{fit:Ke,actual:()=>ce(1),zoomIn:()=>_e(1),zoomOut:()=>_e(-1)}),yn(Ke)}),Mt(()=>{Y?.disconnect(),Object.assign(gn,{fit:null,actual:null,zoomIn:null,zoomOut:null})});function q(){i.value={x:n.value.scrollLeft,y:n.value.scrollTop}}function ce(T,L,z){T=Cn(T,$r,Er);const j=n.value,ie=j.getBoundingClientRect(),de=L??ie.left+ie.width/2,ge=z??ie.top+ie.height/2,he=(de-ie.left+j.scrollLeft-D.value)/P.value,$e=(ge-ie.top+j.scrollTop-N.value)/P.value;y.ui.zoom=T,yn(()=>{j.scrollLeft=D.value+he*P.value-(de-ie.left),j.scrollTop=N.value+$e*P.value-(ge-ie.top),q()})}function _e(T){const L=E.value,z=T>0?t.find(j=>j>L+.001):[...t].reverse().find(j=>j<L-.001);ce(z??L)}function Ke(){const T=n.value;if(!T)return;const L=T.getBoundingClientRect(),z=Cn(Math.min((L.width-80)/(p.value.width*ut),(L.height-80)/(p.value.height*ut)),$r,Er);y.ui.zoom=Math.round(z*100)/100,yn(()=>{T.scrollLeft=(T.scrollWidth-T.clientWidth)/2,T.scrollTop=(T.scrollHeight-T.clientHeight)/2,q()})}let Le;je(()=>[p.value.width,p.value.height],()=>{clearTimeout(Le),Le=setTimeout(Ke,250)});function ne(T){if(!(T.ctrlKey||T.metaKey))return;T.preventDefault();const L=Math.exp(-T.deltaY*(T.deltaMode===1?.05:.0022));ce(E.value*L,T.clientX,T.clientY)}function Q(T){const L=s.value.getBoundingClientRect();return{x:(T.clientX-L.left)/P.value,y:(T.clientY-L.top)/P.value}}function me(T){const L=p.value.width,z=p.value.height,j=p.value.safety,ie=[0,L/2,L],de=[0,z/2,z];j>0&&(ie.push(j,L-j),de.push(j,z-j));for(const ge of _.value)T.has(ge.id)||ge.hidden||(ie.push(ge.x,ge.x+ge.w/2,ge.x+ge.w),de.push(ge.y,ge.y+ge.h/2,ge.y+ge.h));return{xs:ie,ys:de}}function re(T,L,z){let j=null;for(const ie of T)for(const de of L){const ge=de-ie;Math.abs(ge)<=z&&(!j||Math.abs(ge)<Math.abs(j.d))&&(j={d:ge,t:de})}return j}const le=T=>Math.round(T/y.ui.grid.step)*y.ui.grid.step;let oe=null;function Tn(){window.addEventListener("pointermove",pn),window.addEventListener("pointerup",vs),window.addEventListener("pointercancel",vs)}function ll(){window.removeEventListener("pointermove",pn),window.removeEventListener("pointerup",vs),window.removeEventListener("pointercancel",vs)}function ii(T,L){if(L.button!==0)return;if(L.stopPropagation(),L.shiftKey||L.ctrlKey||L.metaKey){if(Cu(T.id),!y.ui.selected.includes(T.id))return}else y.ui.selected.includes(T.id)||(y.ui.selected=[T.id]);y.ui.panelTab="element";const z=xt.value.filter(j=>!j.locked);z.length&&(oe={kind:"move",el:T,p0:Q(L),moved:!1,shift:L.shiftKey,starts:z.map(j=>({el:j,x:j.x,y:j.y})),bb:Nl(z),targets:me(new Set(z.map(j=>j.id)))},Fi(),Tn())}function $n(T,L){if(L.button!==0||!m.value)return;L.stopPropagation();const z=m.value;oe={kind:"resize",el:z,dir:T,p0:Q(L),r0:{x:z.x,y:z.y,w:z.w,h:z.h},targets:me(new Set([z.id]))},Fi(),Tn()}function Wn(T){if(T.button!==0)return;const L=Q(T);T.shiftKey||T.ctrlKey||T.metaKey||(y.ui.selected=[]),oe={kind:"marquee",p0:L,base:[...y.ui.selected],moved:!1},Tn()}function En(T,L,z){if(z)return{v:T,g:null};const j=5/P.value;if(y.ui.smartGuides){const ie=re([T],L==="x"?oe.targets.xs:oe.targets.ys,j);if(ie)return{v:ie.t,g:ie.t}}return{v:y.ui.grid.snap?le(T):T,g:null}}function pn(T){if(!oe)return;const L=Q(T);if(y.ui.cursor=L,oe.kind==="move"){let z=L.x-oe.p0.x,j=L.y-oe.p0.y;if(!oe.moved&&Math.hypot(z,j)*P.value<3)return;oe.moved=!0,T.shiftKey&&(Math.abs(z)>Math.abs(j)?j=0:z=0);const ie=oe.bb,de={x:ie.x+z,y:ie.y+j},ge=[];if(!T.altKey){const he=5/P.value,$e=y.ui.smartGuides?re([de.x,de.x+ie.w/2,de.x+ie.w],oe.targets.xs,he):null;$e?(z+=$e.d,ge.push({axis:"x",pos:$e.t})):y.ui.grid.snap&&(z+=le(de.x)-de.x);const Re=y.ui.smartGuides?re([de.y,de.y+ie.h/2,de.y+ie.h],oe.targets.ys,he):null;Re?(j+=Re.d,ge.push({axis:"y",pos:Re.t})):y.ui.grid.snap&&(j+=le(de.y)-de.y)}for(const he of oe.starts)he.el.x=Ie(he.x+z),he.el.y=Ie(he.y+j);o.value=ge}else if(oe.kind==="resize"){const{r0:z,dir:j,el:ie}=oe,de=L.x-oe.p0.x,ge=L.y-oe.p0.y;let he=z.x,$e=z.y,Re=z.x+z.w,Ue=z.y+z.h;const gs=[],Xe=(Dt,dt)=>(Dt.g!=null&&gs.push({axis:dt,pos:Dt.g}),Dt.v);j.includes("w")&&(he=Xe(En(he+de,"x",T.altKey),"x")),j.includes("e")&&(Re=Xe(En(Re+de,"x",T.altKey),"x")),j.includes("n")&&($e=Xe(En($e+ge,"y",T.altKey),"y")),j.includes("s")&&(Ue=Xe(En(Ue+ge,"y",T.altKey),"y"));const ct=ie.type==="line"?.2:1,Gn=ie.type==="line"?.2:1;Re-he<ct&&(j.includes("w")?he=Re-ct:Re=he+ct),Ue-$e<Gn&&(j.includes("n")?$e=Ue-Gn:Ue=$e+Gn);const bs=ie.type==="qr"||(ie.type==="image"?!T.shiftKey:T.shiftKey);if(bs&&j.length===1&&ie.type==="image"){const Dt=z.w/z.h;if(j==="e"||j==="w"){const dt=(Re-he)/Dt,Tt=z.y+z.h/2;$e=Tt-dt/2,Ue=Tt+dt/2}else{const dt=(Ue-$e)*Dt,Tt=z.x+z.w/2;he=Tt-dt/2,Re=Tt+dt/2}}if(bs&&j.length===2){const Dt=z.w/z.h;let dt=Re-he,Tt=Ue-$e;dt/Tt>Dt?Tt=dt/Dt:dt=Tt*Dt,j.includes("w")?he=Re-dt:Re=he+dt,j.includes("n")?$e=Ue-Tt:Ue=$e+Tt}ie.x=Ie(he),ie.y=Ie($e),ie.w=Ie(Re-he),ie.h=Ie(Ue-$e),o.value=gs}else if(oe.kind==="marquee"){const z=Math.min(oe.p0.x,L.x),j=Math.min(oe.p0.y,L.y),ie=Math.abs(L.x-oe.p0.x),de=Math.abs(L.y-oe.p0.y);if(!oe.moved&&Math.hypot(ie,de)*P.value<3)return;oe.moved=!0,r.value={x:z,y:j,w:ie,h:de};const ge=_.value.filter(he=>!he.locked&&!he.hidden&&he.x<z+ie&&he.x+he.w>z&&he.y<j+de&&he.y+he.h>j).map(he=>he.id);y.ui.selected=[...new Set([...oe.base,...ge])]}}function vs(){oe&&(oe.kind==="move"&&!oe.moved&&!oe.shift&&y.ui.selected.length>1&&(y.ui.selected=[oe.el.id]),oe.kind!=="marquee"&&xu(),oe=null,o.value=[],r.value=null,ll())}let v=null;function x(T){(y.ui.spaceDown||T.button===1)&&(T.preventDefault(),T.stopPropagation(),v={x:T.clientX,y:T.clientY,sl:n.value.scrollLeft,st:n.value.scrollTop},d.value=!0,window.addEventListener("pointermove",O),window.addEventListener("pointerup",J,{once:!0}))}function O(T){n.value.scrollLeft=v.sl-(T.clientX-v.x),n.value.scrollTop=v.st-(T.clientY-v.y)}function J(){window.removeEventListener("pointermove",O),d.value=!1,v=null}function H(T){s.value&&(y.ui.cursor=Q(T))}function W(T){!T.dataTransfer.types.includes("text/x-field")&&!T.dataTransfer.types.includes("text/x-image")||(T.preventDefault(),T.dataTransfer.dropEffect="copy",u.value=!0,y.ui.cursor=Q(T))}function ee(T){u.value=!1;const L=Q(T),z=T.dataTransfer.getData("text/x-image");if(z){T.preventDefault(),Mu(z,L.x,L.y);return}const j=T.dataTransfer.getData("text/x-field");j&&(T.preventDefault(),Su(j,L.x,L.y))}const Z=["nw","n","ne","e","se","s","sw","w"],X=T=>({left:(T.includes("w")?0:T.includes("e")?100:50)+"%",top:(T.includes("n")?0:T.includes("s")?100:50)+"%"}),K=U(()=>{const T=y.ui.cursor;return T?`X ${Qe(T.x,1)}  Y ${Qe(T.y,1)} mm`:"—"}),ue=[.5,1,2,5];return(T,L)=>(h(),b("div",{class:ve(["canvas",{space:k(y).ui.spaceDown,panning:d.value}])},[L[12]||(L[12]=a("div",{class:"corner",title:"Unités : millimètres"},"mm",-1)),a("div",L1,[g(Mr,{orient:"h",origin:D.value-i.value.x,scale:P.value,length:p.value.width,sel:f.value?[f.value.x,f.value.x+f.value.w]:null,cursor:k(y).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),a("div",z1,[g(Mr,{orient:"v",origin:N.value-i.value.y,scale:P.value,length:p.value.height,sel:f.value?[f.value.y,f.value.y+f.value.h]:null,cursor:k(y).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),a("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:q,onWheel:ne,onPointerdownCapture:x,onPointerdown:Wn,onPointermove:H,onPointerleave:L[1]||(L[1]=z=>k(y).ui.cursor=null),onDragover:W,onDragleave:L[2]||(L[2]=z=>u.value=!1),onDrop:ee},[a("div",{class:"stage",style:Ae({width:V.value+"px",height:B.value+"px"})},[a("div",{ref_key:"layer",ref:s,class:ve(["layer",{dropping:u.value}]),style:Ae({left:D.value+"px",top:N.value+"px",width:M.value+"px",height:A.value+"px"})},[a("div",{class:ve(["paper",{cut:p.value.showCut}]),style:Ae({borderRadius:p.value.radius*P.value+"px"})},null,6),a("div",{class:"scaled",style:Ae({transform:`scale(${E.value})`})},[g(li,{label:p.value,elements:_.value,record:$.value,mode:k(y).ui.mode},null,8,["label","elements","record","mode"])],4),k(y).ui.grid.show?(h(),b("div",{key:0,class:"grid",style:Ae([R.value,{borderRadius:p.value.radius*P.value+"px"}])},null,4)):F("",!0),p.value.showSafety&&p.value.safety>0?(h(),b("div",{key:1,class:"safety",style:Ae({inset:p.value.safety*P.value+"px",borderRadius:Math.max(0,p.value.radius-p.value.safety)*P.value+"px"})},null,4)):F("",!0),(h(!0),b(te,null,be(_.value,z=>Me((h(),b("div",{key:z.id,class:ve(["hit",{sel:k(y).ui.selected.includes(z.id),locked:z.locked,warn:S.value.has(z.id),hover:c.value===z.id,thin:z.type==="line"}]),style:Ae(w(z)),title:k(zl)(z,k(y).template.fields),onPointerdown:j=>ii(z,j),onPointerenter:j=>c.value=z.id,onPointerleave:L[0]||(L[0]=j=>c.value=null)},null,46,I1)),[[ro,!z.hidden]])),128)),f.value&&k(xt).length>1?(h(),b("div",{key:2,class:"multi",style:Ae(w(f.value))},null,4)):F("",!0),m.value&&!m.value.locked?(h(),b("div",{key:3,class:"handles",style:Ae(w(m.value))},[(h(),b(te,null,be(Z,z=>a("span",{key:z,class:ve(["hdl","hdl-"+z]),style:Ae(X(z)),onPointerdown:j=>$n(z,j)},null,46,R1)),64)),a("span",O1,C(k(Qe)(m.value.w,1))+" × "+C(k(Qe)(m.value.h,1)),1)],4)):F("",!0),(h(!0),b(te,null,be(o.value,(z,j)=>(h(),b("div",{key:j,class:ve(["guide",z.axis]),style:Ae(z.axis==="x"?{left:z.pos*P.value+"px"}:{top:z.pos*P.value+"px"})},null,6))),128)),r.value?(h(),b("div",{key:4,class:"marquee",style:Ae(w(r.value))},null,4)):F("",!0)],6),_.value.length?F("",!0):(h(),b("div",{key:0,class:"empty-hint",style:Ae({top:N.value+A.value+16+"px"})},[g(I,{name:"cursor",size:14}),L[8]||(L[8]=G(" Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette ",-1))],4))],4)],544),g(Ru,{class:"foot",zoom:E.value,onZoom:ce,onStep:_e,onFit:Ke,onActual:L[7]||(L[7]=z=>ce(1))},{default:we(()=>[a("button",{class:ve(["icon-btn sm",{on:k(y).ui.grid.show}]),title:"Afficher la grille",onClick:L[3]||(L[3]=z=>k(y).ui.grid.show=!k(y).ui.grid.show)},[g(I,{name:"grid",size:15})],2),a("button",{class:ve(["icon-btn sm",{on:k(y).ui.grid.snap}]),title:"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)",onClick:L[4]||(L[4]=z=>k(y).ui.grid.snap=!k(y).ui.grid.snap)},[g(I,{name:"magnet",size:15})],2),Me(a("select",{"onUpdate:modelValue":L[5]||(L[5]=z=>k(y).ui.grid.step=z),class:"step",title:"Pas de la grille"},[(h(),b(te,null,be(ue,z=>a("option",{key:z,value:z},C(k(Qe)(z,1))+" mm",9,D1)),64))],512),[[Ht,k(y).ui.grid.step,void 0,{number:!0}]]),a("button",{class:ve(["icon-btn sm",{on:k(y).ui.smartGuides}]),title:"Repères d'alignement",onClick:L[6]||(L[6]=z=>k(y).ui.smartGuides=!k(y).ui.smartGuides)},[g(I,{name:"guides",size:15})],2),L[11]||(L[11]=a("span",{class:"sep"},null,-1)),a("span",B1,C(K.value),1),f.value?(h(),b(te,{key:0},[L[9]||(L[9]=a("span",{class:"sep"},null,-1)),a("span",N1,C(k(xt).length>1?k(xt).length+" éléments · ":"")+C(k(Qe)(f.value.w,1))+" × "+C(k(Qe)(f.value.h,1))+" mm ",1)],64)):F("",!0),S.value.size?(h(),b(te,{key:1},[L[10]||(L[10]=a("span",{class:"sep"},null,-1)),a("span",V1,[g(I,{name:"warning",size:13}),G(" "+C(S.value.size)+" hors marge ",1)])],64)):F("",!0)]),_:1},8,["zoom"])],2))}},F1=Te(q1,[["__scopeId","data-v-ca43b80a"]]),j1={class:"pages"},U1={key:0,class:"empty"},H1={class:"page-head"},K1={class:"pname"},W1={class:"muted"},G1={class:"muted"},J1=["title","onClick"],Q1={key:1,class:"used-tag"},X1={key:1,class:"more"},Y1={class:"info"},Z1={class:"info"},ev={class:"info"},tv={class:"warn-chip"},Mi=12,nv={__name:"SheetPreview",setup(e){const t=se(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],s=U(()=>y.template.sheet),l=U(()=>y.template.label),i=U(()=>an(s.value,l.value)),o=U(()=>tl(i.value,s.value,qe)),r=U(()=>y.ui.sheetZoom),u=U(()=>ut*r.value),d=U(()=>i.value.paper),c=U(()=>o.value.reduce((f,m)=>f+m.count,0)),p=U(()=>o.value.slice(0,Mi));wt(()=>{Object.assign(gn,{fit:P,actual:()=>_(1),zoomIn:()=>E(1),zoomOut:()=>E(-1)}),yn(P)}),Mt(()=>Object.assign(gn,{fit:null,actual:null,zoomIn:null,zoomOut:null}));function _(f,m,w){f=Cn(f,.1,8);const S=t.value,R=S.getBoundingClientRect(),Y=(m??R.left+R.width/2)-R.left,q=(w??R.top+R.height/2)-R.top,ce=(S.scrollLeft+Y)/S.scrollWidth,_e=(S.scrollTop+q)/S.scrollHeight;y.ui.sheetZoom=f,yn(()=>{S.scrollLeft=ce*S.scrollWidth-Y,S.scrollTop=_e*S.scrollHeight-q})}function E(f){const m=r.value,w=f>0?n.find(S=>S>m+.001):[...n].reverse().find(S=>S<m-.001);_(w??m)}function P(){const f=t.value;if(!f)return;const m=f.getBoundingClientRect(),w=Math.min((m.width-96)/(d.value.w*ut),(m.height-110)/(d.value.h*ut));y.ui.sheetZoom=Math.round(Cn(w,.1,8)*100)/100,yn(()=>{f.scrollTop=0,f.scrollLeft=(f.scrollWidth-f.clientWidth)/2})}function M(f){(f.ctrlKey||f.metaKey)&&(f.preventDefault(),_(r.value*Math.exp(-f.deltaY*(f.deltaMode===1?.05:.0022)),f.clientX,f.clientY))}let A=null;const V=se(!1);function B(f){(y.ui.spaceDown||f.button===1)&&(f.preventDefault(),A={x:f.clientX,y:f.clientY,sl:t.value.scrollLeft,st:t.value.scrollTop},V.value=!0,window.addEventListener("pointermove",D),window.addEventListener("pointerup",()=>{window.removeEventListener("pointermove",D),V.value=!1},{once:!0}))}function D(f){t.value.scrollLeft=A.sl-(f.clientX-A.x),t.value.scrollTop=A.st-(f.clientY-A.y)}function N(f,m){f!==0||y.ui.spaceDown||(s.value.start=s.value.start===m.index?0:m.index)}const $=f=>f+"mm";return(f,m)=>(h(),b("div",{class:ve(["sheetview",{space:k(y).ui.spaceDown,panning:V.value}])},[a("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:M,onPointerdown:B},[a("div",j1,[i.value.perPage?F("",!0):(h(),b("div",U1,[g(I,{name:"warning",size:18}),m[1]||(m[1]=a("div",null,[a("strong",null,"Aucune étiquette ne tient sur la planche."),a("br"),G(" Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille. ")],-1))])),(h(!0),b(te,null,be(p.value,(w,S)=>(h(),b("div",{key:S,class:"page-wrap"},[a("div",H1,[a("span",K1,[G("Planche "+C(S+1),1),a("span",W1," / "+C(o.value.length),1)]),a("span",G1,C(w.count)+" étiquette"+C(w.count>1?"s":""),1)]),a("div",{class:"page",style:Ae({width:d.value.w*u.value+"px",height:d.value.h*u.value+"px"})},[a("div",{class:"scaled",style:Ae({transform:`scale(${r.value})`,width:$(d.value.w),height:$(d.value.h)})},[a("div",{class:"margins",style:Ae({left:$(s.value.margins.left),top:$(s.value.margins.top),right:$(s.value.margins.right),bottom:$(s.value.margins.bottom)})},null,4),(h(!0),b(te,null,be(w.cells,R=>(h(),b("div",{key:R.index,class:ve(["cell",{used:R.used,blank:!R.used&&R.rec===null,out:R.out,first:S===0}]),style:Ae({left:$(R.x),top:$(R.y),width:$(l.value.width),height:$(l.value.height),borderRadius:$(l.value.radius)}),title:S===0?R.used?"Case déjà utilisée — cliquer pour commencer ici":"Cliquer pour commencer l'impression à cette case":"",onClick:Y=>N(S,R)},[R.rec!==null?(h(),Se(li,{key:0,label:l.value,elements:k(y).template.elements,record:k(qe)[R.rec],mode:k(y).ui.mode,cut:l.value.showCut},null,8,["label","elements","record","mode","cut"])):R.used?(h(),b("span",Q1,"utilisée")):F("",!0)],14,J1))),128))],4)],4)]))),128)),o.value.length>Mi?(h(),b("div",X1," + "+C(o.value.length-Mi)+" planche(s) non affichée(s) — elles seront imprimées. ",1)):F("",!0)])],544),g(Ru,{zoom:r.value,onZoom:_,onStep:E,onFit:P,onActual:m[0]||(m[0]=w=>_(1))},{default:we(()=>[a("span",Y1,[a("strong",null,C(i.value.cols)+" × "+C(i.value.rows),1),m[2]||(m[2]=G(" par planche",-1))]),m[5]||(m[5]=a("span",{class:"sep"},null,-1)),a("span",Z1,C(c.value)+" étiquette"+C(c.value>1?"s":"")+" · "+C(o.value.length)+" planche"+C(o.value.length>1?"s":""),1),m[6]||(m[6]=a("span",{class:"sep"},null,-1)),a("span",ev,"Papier "+C(k(Qe)(d.value.w,1))+" × "+C(k(Qe)(d.value.h,1))+" mm",1),i.value.overflowX||i.value.overflowY||i.value.outsidePaper?(h(),b(te,{key:0},[m[4]||(m[4]=a("span",{class:"sep"},null,-1)),a("span",tv,[g(I,{name:"warning",size:13}),m[3]||(m[3]=G(" Débordement",-1))])],64)):F("",!0)]),_:1},8,["zoom"])],2))}},sv=Te(nv,[["__scopeId","data-v-962acf5b"]]),Pr=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],lv=[{value:300,label:"300 · Léger"},{value:400,label:"400 · Normal"},{value:500,label:"500 · Moyen"},{value:600,label:"600 · Demi-gras"},{value:700,label:"700 · Gras"},{value:800,label:"800 · Extra-gras"}],iv=["title"],ov=["value","disabled"],rv={key:1,class:"num-unit"},av={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,l=V=>V==null||Number.isNaN(V)?"":String(i(V)).replace(".",","),i=V=>Math.round(V*10**n.decimals)/10**n.decimals,o=V=>i(Math.min(n.max,Math.max(n.min,V))),r=V=>{const B=parseFloat(String(V).replace(/\s/g,"").replace(",","."));return Number.isNaN(B)?null:B},u=se(l(n.modelValue)),d=se(!1);je(()=>n.modelValue,V=>{d.value||(u.value=l(V))});function c(V){u.value=V.target.value;const B=r(u.value);B!==null&&B>=n.min&&B<=n.max&&s("update:modelValue",i(B))}function p(){d.value=!1;const V=r(u.value),B=V===null?n.modelValue:o(V);B!==n.modelValue&&s("update:modelValue",B),u.value=l(B)}function _(V){if(V.key==="ArrowUp"||V.key==="ArrowDown"){V.preventDefault();const B=r(u.value)??n.modelValue,D=o(B+(V.key==="ArrowUp"?1:-1)*n.step*(V.shiftKey?10:1));u.value=l(D),s("update:modelValue",D)}else V.key==="Enter"?(p(),V.target.blur()):V.key==="Escape"&&(u.value=l(n.modelValue),V.target.blur())}let E=null;function P(V){n.disabled||V.button!==0||(V.preventDefault(),E={x:V.clientX,v:n.modelValue},Fi(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",M),window.addEventListener("pointerup",A,{once:!0}))}function M(V){const B=Math.round((V.clientX-E.x)/3),D=o(E.v+B*n.step*(V.shiftKey?10:1));u.value=l(D),s("update:modelValue",D)}function A(){window.removeEventListener("pointermove",M),document.body.style.cursor="",E=null,xu()}return(V,B)=>(h(),b("label",{class:ve(["num",{disabled:e.disabled,focused:d.value}]),title:e.title},[e.label?(h(),b("span",{key:0,class:"num-label",onPointerdown:P},C(e.label),33)):F("",!0),a("input",{value:u.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:c,onFocus:B[0]||(B[0]=D=>{d.value=!0,D.target.select()}),onBlur:p,onKeydown:_},null,40,ov),e.unit?(h(),b("span",rv,C(e.unit),1)):F("",!0)],10,iv))}},Ee=Te(av,[["__scopeId","data-v-1f865afe"]]),uv={class:"color"},cv=["title"],dv=["value"],fv=["value"],pv={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t;function l(i){let o=i.target.value.trim();if(!o||/^aucune$/i.test(o)){n.allowNone?s("update:modelValue",""):i.target.value=n.modelValue;return}o.startsWith("#")||(o="#"+o),/^#[0-9a-f]{3}$/i.test(o)&&(o="#"+[...o.slice(1)].map(r=>r+r).join("")),/^#[0-9a-f]{6}$/i.test(o)?s("update:modelValue",o.toLowerCase()):i.target.value=n.modelValue||"Aucune"}return(i,o)=>(h(),b("div",uv,[a("label",{class:ve(["swatch",{none:!e.modelValue}]),title:e.modelValue||"Aucune couleur"},[a("span",{class:"chip",style:Ae({background:e.modelValue||"transparent"})},null,4),a("input",{type:"color",value:e.modelValue||"#ffffff",onInput:o[0]||(o[0]=r=>s("update:modelValue",r.target.value))},null,40,dv)],10,cv),a("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():"Aucune",spellcheck:"false",onChange:l,onKeydown:o[1]||(o[1]=rn(r=>r.target.blur(),["enter"]))},null,40,fv),e.allowNone&&e.modelValue?(h(),b("button",{key:0,type:"button",class:"icon-btn sm",title:"Aucune couleur",onClick:o[2]||(o[2]=r=>s("update:modelValue",""))},[g(I,{name:"x",size:13})])):F("",!0)]))}},Dn=Te(pv,[["__scopeId","data-v-b039492c"]]),mv={class:"sec-head"},hv={class:"sec-actions"},vv={class:"sec-body"},gv={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=se(!e.collapsed);return(s,l)=>(h(),b("section",{class:ve(["sec",{closed:!n.value}])},[a("header",mv,[a("button",{type:"button",class:"sec-toggle",onClick:l[0]||(l[0]=i=>n.value=!n.value)},[g(I,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),a("span",null,C(e.title),1)]),a("div",hv,[ss(s.$slots,"actions",{},void 0)])]),Me(a("div",vv,[ss(s.$slots,"default",{},void 0)],512),[[ro,n.value]])],2))}},Ge=Te(gv,[["__scopeId","data-v-b8f05396"]]),bv={class:"layers"},yv=["onDragstart","onDragover","onClick"],wv={class:"nm"},_v=["title","onClick"],xv=["title","onClick"],kv={key:0,class:"hint",style:{padding:"6px 2px"}},Cv={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=U(()=>y.template.elements.map((p,_)=>({el:p,i:_})).reverse());function s(p,_){_.shiftKey||_.ctrlKey||_.metaKey?Cu(p.id):y.ui.selected=[p.id]}let l=null;const i=se(null);function o(p,_){l=p,_.dataTransfer.effectAllowed="move",_.dataTransfer.setData("text/x-layer",String(p))}function r(p,_){if(l===null)return;const E=_.currentTarget.getBoundingClientRect();i.value=_.clientY<E.top+E.height/2?p:p+1}function u(){i.value=null}function d(){const p=n.value.length;if(l!==null&&i.value!==null){const _=p-1-l;let E=i.value;_<E&&(E-=1),E!==_&&vp(l,p-1-E)}l=null,u()}function c(){l=null,u()}return(p,_)=>(h(),Se(Ge,{title:`Calques (${n.value.length})`},{default:we(()=>[a("ul",bv,[(h(!0),b(te,null,be(n.value,({el:E,i:P},M)=>(h(),b("li",{key:E.id,class:ve(["layer",{sel:k(y).ui.selected.includes(E.id),hidden:E.hidden,"drop-before":i.value===M,"drop-after":i.value===M+1&&M===n.value.length-1}]),draggable:"true",onDragstart:A=>o(P,A),onDragover:kt(A=>r(M,A),["prevent"]),onDrop:kt(d,["prevent"]),onDragend:c,onClick:A=>s(E,A)},[g(I,{name:t[E.type],size:13,class:"ti"},null,8,["name"]),a("span",wv,C(k(zl)(E,k(y).template.fields)),1),a("button",{class:ve(["icon-btn sm",{act:E.locked}]),title:E.locked?"Déverrouiller":"Verrouiller",onClick:kt(A=>E.locked=!E.locked,["stop"])},[g(I,{name:E.locked?"lock":"unlock",size:13},null,8,["name"])],10,_v),a("button",{class:ve(["icon-btn sm",{act:E.hidden}]),title:E.hidden?"Afficher":"Masquer",onClick:kt(A=>E.hidden=!E.hidden,["stop"])},[g(I,{name:E.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,xv)],42,yv))),128)),n.value.length?F("",!0):(h(),b("li",kv,"L'étiquette est vide."))])]),_:1},8,["title"]))}},Sv=Te(Cv,[["__scopeId","data-v-f41bf838"]]),Mv={class:"eprops"},Tv={key:0,class:"empty"},$v={class:"empty-ico"},Ev={class:"ehead"},Pv={class:"eico"},Av={class:"ename"},Lv={class:"row"},zv={class:"btn-group"},Iv=["title","onClick"],Rv={class:"row"},Ov={class:"btn-group"},Dv=["disabled"],Bv=["disabled"],Nv={class:"g2"},Vv={class:"ehead"},qv={class:"eico"},Fv={class:"ename"},jv=["title"],Uv={class:"hint"},Hv={class:"quick"},Kv={class:"btn-group"},Wv=["title","onClick"],Gv={class:"btn-group"},Jv={class:"prow"},Qv=["label"],Xv=["value"],Yv={class:"prow"},Zv=["placeholder","title"],eg={class:"g2"},tg={class:"row"},ng=["value"],sg={class:"g2"},lg=["value"],ig={key:0,class:"g2"},og={class:"row"},rg={class:"row"},ag={class:"grow"},ug={key:1,class:"prow"},cg=["value"],dg={key:0,class:"row"},fg={class:"prow"},pg={class:"g2"},mg=["value"],hg={class:"prow"},vg={class:"prow"},gg={class:"prow"},bg={key:1,class:"hint"},yg={class:"prow"},wg={class:"g2"},_g={class:"g2"},xg={__name:"ElementProps",setup(e){const t=U(()=>xt.value),n=U(()=>t.value.length===1?t.value[0]:null),s=U(()=>n.value?.style),l=U(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),i=U(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),o={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},r=[{value:"contain",label:"Contenir",title:"Image entière, proportions gardées"},{value:"cover",label:"Remplir",title:"Remplit la zone, proportions gardées (rogne)"},{value:"stretch",label:"Étirer",title:"Remplit la zone en déformant"}],u=U(()=>{const $=xl.value.map(S=>({label:S.label,fields:S.fields.filter(R=>!R.kind||["text","date","free"].includes(R.kind))})).filter(S=>S.fields.length),f=new Set($.flatMap(S=>S.fields.map(R=>R.key))),m=Object.entries(y.template.fields||{}).filter(([S])=>!f.has(S)).map(([S,R])=>({key:S,label:R&&R.label||S})),w=n.value?.source;return w&&!f.has(w)&&!m.some(S=>S.key===w)&&m.push({key:w,label:w}),m.length&&$.unshift({label:"Dans ce modèle",fields:m}),$});function d(){const $=n.value?.source;if(!ae||!rs($)||y.template.fields[$])return;const f=yo($);f&&(y.template.fields[$]=f)}const c={text:"ex. « OA », « Dép. »",barcode:"ex. « INV- »",qr:"ex. « https://… »"},p={text:"Texte placé avant la valeur",barcode:"Texte figé codé avant la valeur, dans le code-barres",qr:"Texte figé codé avant la valeur, par exemple le début d'une adresse web"},_=[{value:"text",label:"Texte",icon:"text"},{value:"barcode",label:"Code-barres",icon:"barcode"},{value:"qr",label:"QR",icon:"qr"}],E=[{value:"left",icon:"textLeft",title:"Aligner à gauche"},{value:"center",icon:"textCenter",title:"Centrer"},{value:"right",icon:"textRight",title:"Aligner à droite"},{value:"justify",icon:"textJustify",title:"Justifier"}],P=[{value:"top",icon:"vTop",title:"En haut"},{value:"middle",icon:"vMiddle",title:"Au milieu"},{value:"bottom",icon:"vBottom",title:"En bas"}],M=[{value:"wrap",label:"Retour à la ligne"},{value:"nowrap",label:"Une ligne, tronquée"},{value:"shrink",label:"Réduire pour tenir (multiligne)"},{value:"shrinkLine",label:"Une ligne, réduite pour tenir"}],A=[{value:"solid",label:"Plein"},{value:"dashed",label:"Tirets"},{value:"dotted",label:"Points"}],V=[{m:"left",icon:"alignLeft",t:"Aligner à gauche"},{m:"hcenter",icon:"alignHCenter",t:"Centrer horizontalement"},{m:"right",icon:"alignRight",t:"Aligner à droite"},{m:"top",icon:"alignTop",t:"Aligner en haut"},{m:"vcenter",icon:"alignVCenter",t:"Centrer verticalement"},{m:"bottom",icon:"alignBottom",t:"Aligner en bas"}];function B($){const f=n.value;if(f.type!==$){if($==="barcode"&&(Object.assign(f.style,{font:"plex-mono",size:Math.min(f.style.size,6),align:"center",padding:0}),f.h=Math.max(f.h,8)),$==="qr"){const m=Math.max(8,Math.min(f.w,f.h,20));f.w=m,f.h=m,f.style.padding=0}$==="text"&&f.source===null&&(f.source="free"),f.type=$}}const D=U(()=>t.value.length>1?Nl(t.value):null);function N($,f){const m=f-D.value[$];t.value.forEach(w=>{w.locked||(w[$]=Ie(w[$]+m))})}return($,f)=>(h(),b("div",Mv,[t.value.length?n.value?(h(),b(te,{key:2},[a("div",Vv,[a("span",qv,[g(I,{name:o[n.value.type],size:15},null,8,["name"])]),a("div",Fv,[a("strong",{title:k(zl)(n.value,k(y).template.fields)},C(k(zl)(n.value,k(y).template.fields)),9,jv),a("span",Uv,C({text:"Zone de texte",barcode:"Code-barres",qr:"QR code",line:"Ligne",rect:"Rectangle",image:"Image"}[n.value.type]),1)]),a("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:f[6]||(f[6]=(...m)=>k(Es)&&k(Es)(...m))},[g(I,{name:"copy",size:15})]),a("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:f[7]||(f[7]=(...m)=>k($s)&&k($s)(...m))},[g(I,{name:"trash",size:15})])]),a("div",Hv,[a("div",Kv,[(h(),b(te,null,be(V,m=>a("button",{key:m.m,class:"icon-btn",title:m.t+" sur l'étiquette",onClick:w=>k(br)(m.m)},[g(I,{name:m.icon,size:15},null,8,["name"])],8,Wv)),64))]),a("div",Gv,[a("button",{class:"icon-btn",title:"Premier plan",onClick:f[8]||(f[8]=m=>k(wr)("front"))},[g(I,{name:"front",size:15})]),a("button",{class:"icon-btn",title:"Arrière-plan",onClick:f[9]||(f[9]=m=>k(wr)("back"))},[g(I,{name:"back",size:15})])])]),l.value?(h(),Se(Ge,{key:0,title:"Contenu"},{default:we(()=>[a("div",Jv,[f[47]||(f[47]=a("span",{class:"lbl"},"Source",-1)),Me(a("select",{"onUpdate:modelValue":f[10]||(f[10]=m=>n.value.source=m),class:"select",onChange:d},[(h(!0),b(te,null,be(u.value,m=>(h(),b("optgroup",{key:m.label,label:m.label},[(h(!0),b(te,null,be(m.fields,w=>(h(),b("option",{key:w.key,value:w.key},C(w.label),9,Xv))),128))],8,Qv))),128))],544),[[Ht,n.value.source]])]),n.value.source==="free"?Me((h(),b("textarea",{key:0,"onUpdate:modelValue":f[11]||(f[11]=m=>n.value.text=m),class:"textarea",rows:"2",placeholder:"Saisissez le texte"},null,512)),[[yt,n.value.text]]):F("",!0),a("div",Yv,[f[48]||(f[48]=a("span",{class:"lbl"},"Préfixe",-1)),Me(a("input",{"onUpdate:modelValue":f[12]||(f[12]=m=>n.value.prefix=m),class:"input",placeholder:c[n.value.type],title:p[n.value.type],spellcheck:"false"},null,8,Zv),[[yt,n.value.prefix]])]),g(Pt,{"model-value":n.value.type,options:_,stretch:"",title:"Rendu","onUpdate:modelValue":B},null,8,["model-value"])]),_:1})):F("",!0),g(Ge,{title:"Position et taille"},{default:we(()=>[a("div",eg,[g(Ee,{modelValue:n.value.x,"onUpdate:modelValue":f[13]||(f[13]=m=>n.value.x=m),label:"X",unit:"mm",step:.5,title:"Position horizontale"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.y,"onUpdate:modelValue":f[14]||(f[14]=m=>n.value.y=m),label:"Y",unit:"mm",step:.5,title:"Position verticale"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.w,"onUpdate:modelValue":f[15]||(f[15]=m=>n.value.w=m),label:"L",unit:"mm",step:.5,min:.2,title:"Largeur"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.h,"onUpdate:modelValue":f[16]||(f[16]=m=>n.value.h=m),label:"H",unit:"mm",step:.5,min:.2,title:"Hauteur"},null,8,["modelValue"])]),a("div",tg,[g(cn,{modelValue:n.value.locked,"onUpdate:modelValue":f[17]||(f[17]=m=>n.value.locked=m)},{default:we(()=>[...f[49]||(f[49]=[G("Verrouiller",-1)])]),_:1},8,["modelValue"]),f[51]||(f[51]=a("span",{class:"spacer"},null,-1)),g(cn,{modelValue:n.value.hidden,"onUpdate:modelValue":f[18]||(f[18]=m=>n.value.hidden=m)},{default:we(()=>[...f[50]||(f[50]=[G("Masquer",-1)])]),_:1},8,["modelValue"])])]),_:1}),i.value?(h(),Se(Ge,{key:1,title:n.value.type==="barcode"?"Texte sous le code":"Typographie"},{default:we(()=>[Me(a("select",{"onUpdate:modelValue":f[19]||(f[19]=m=>s.value.font=m),class:"select",title:"Police",style:Ae({fontFamily:k(Pr).find(m=>m.id===s.value.font)?.css})},[(h(!0),b(te,null,be(k(Pr),m=>(h(),b("option",{key:m.id,value:m.id},C(m.label),9,ng))),128))],4),[[Ht,s.value.font]]),a("div",sg,[g(Ee,{modelValue:s.value.size,"onUpdate:modelValue":f[20]||(f[20]=m=>s.value.size=m),label:"Corps",unit:"pt",step:.5,min:2,max:400,decimals:2,title:"Taille en points"},null,8,["modelValue"]),Me(a("select",{"onUpdate:modelValue":f[21]||(f[21]=m=>s.value.weight=m),class:"select",title:"Graisse"},[(h(!0),b(te,null,be(k(lv),m=>(h(),b("option",{key:m.value,value:m.value},C(m.label),9,lg))),128))],512),[[Ht,s.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(h(),b("div",ig,[g(Ee,{modelValue:s.value.lineHeight,"onUpdate:modelValue":f[22]||(f[22]=m=>s.value.lineHeight=m),label:"Interl.",step:.05,min:.6,max:3,title:"Interlignage (multiple du corps)"},null,8,["modelValue"]),g(Ee,{modelValue:s.value.letterSpacing,"onUpdate:modelValue":f[23]||(f[23]=m=>s.value.letterSpacing=m),label:"Appr.",unit:"pt",step:.1,min:-2,max:10,title:"Approche (espacement des lettres)"},null,8,["modelValue"])])):F("",!0),a("div",og,[g(Pt,{modelValue:s.value.align,"onUpdate:modelValue":f[24]||(f[24]=m=>s.value.align=m),options:n.value.type==="text"?E:E.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(h(),Se(Pt,{key:0,modelValue:s.value.valign,"onUpdate:modelValue":f[25]||(f[25]=m=>s.value.valign=m),options:P,"icon-only":""},null,8,["modelValue"])):F("",!0)]),a("div",rg,[a("button",{class:ve(["icon-btn",{on:s.value.italic}]),title:"Italique",onClick:f[26]||(f[26]=m=>s.value.italic=!s.value.italic)},[g(I,{name:"italic",size:15})],2),n.value.type==="text"?(h(),b("button",{key:0,class:ve(["icon-btn",{on:s.value.uppercase}]),title:"Majuscules",onClick:f[27]||(f[27]=m=>s.value.uppercase=!s.value.uppercase)},[g(I,{name:"caseUpper",size:15})],2)):F("",!0),a("div",ag,[g(Dn,{modelValue:s.value.color,"onUpdate:modelValue":f[28]||(f[28]=m=>s.value.color=m)},null,8,["modelValue"])])]),n.value.type==="text"?(h(),b("div",ug,[f[52]||(f[52]=a("span",{class:"lbl"},"Débordement",-1)),Me(a("select",{"onUpdate:modelValue":f[29]||(f[29]=m=>s.value.fit=m),class:"select"},[(h(),b(te,null,be(M,m=>a("option",{key:m.value,value:m.value},C(m.label),9,cg)),64))],512),[[Ht,s.value.fit]])])):F("",!0)]),_:1},8,["title"])):F("",!0),n.value.type==="barcode"||n.value.type==="qr"?(h(),Se(Ge,{key:2,title:"Code"},{default:we(()=>[n.value.type==="barcode"?(h(),b("div",dg,[g(cn,{modelValue:n.value.code.showText,"onUpdate:modelValue":f[30]||(f[30]=m=>n.value.code.showText=m)},{default:we(()=>[...f[53]||(f[53]=[G("Afficher la valeur sous le code",-1)])]),_:1},8,["modelValue"])])):F("",!0),a("div",fg,[f[54]||(f[54]=a("span",{class:"lbl"},"Couleur",-1)),g(Dn,{modelValue:s.value.color,"onUpdate:modelValue":f[31]||(f[31]=m=>s.value.color=m)},null,8,["modelValue"])]),f[55]||(f[55]=a("p",{class:"hint"},"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",-1))]),_:1})):F("",!0),n.value.type==="line"||n.value.type==="rect"?(h(),Se(Ge,{key:3,title:"Trait"},{default:we(()=>[a("div",pg,[g(Ee,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":f[32]||(f[32]=m=>n.value.shape.strokeWidth=m),label:"Ép.",unit:"mm",step:.05,min:0,max:20,title:"Épaisseur du trait"},null,8,["modelValue"]),Me(a("select",{"onUpdate:modelValue":f[33]||(f[33]=m=>n.value.shape.dash=m),class:"select",title:"Style du trait"},[(h(),b(te,null,be(A,m=>a("option",{key:m.value,value:m.value},C(m.label),9,mg)),64))],512),[[Ht,n.value.shape.dash]])]),a("div",hg,[f[56]||(f[56]=a("span",{class:"lbl"},"Couleur",-1)),g(Dn,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":f[34]||(f[34]=m=>n.value.shape.strokeColor=m)},null,8,["modelValue"])]),n.value.type==="rect"?(h(),b(te,{key:0},[a("div",vg,[f[57]||(f[57]=a("span",{class:"lbl"},"Fond",-1)),g(Dn,{modelValue:n.value.shape.fill,"onUpdate:modelValue":f[35]||(f[35]=m=>n.value.shape.fill=m),"allow-none":""},null,8,["modelValue"])]),a("div",gg,[f[58]||(f[58]=a("span",{class:"lbl"},"Coins",-1)),g(Ee,{modelValue:s.value.radius,"onUpdate:modelValue":f[36]||(f[36]=m=>s.value.radius=m),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):F("",!0),n.value.type==="line"?(h(),b("p",bg,"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.")):F("",!0)]),_:1})):F("",!0),n.value.type==="image"?(h(),Se(Ge,{key:4,title:"Image"},{default:we(()=>[g(Pt,{modelValue:n.value.fit,"onUpdate:modelValue":f[37]||(f[37]=m=>n.value.fit=m),options:r,stretch:"",title:"Ajustement"},null,8,["modelValue"])]),_:1})):F("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(h(),Se(Ge,{key:5,title:"Zone"},{default:we(()=>[a("div",yg,[f[59]||(f[59]=a("span",{class:"lbl"},"Fond",-1)),g(Dn,{modelValue:s.value.bg,"onUpdate:modelValue":f[38]||(f[38]=m=>s.value.bg=m),"allow-none":""},null,8,["modelValue"])]),a("div",wg,[g(Ee,{modelValue:s.value.padding,"onUpdate:modelValue":f[39]||(f[39]=m=>s.value.padding=m),label:"Marge",unit:"mm",step:.1,min:0,max:50,title:"Marge intérieure"},null,8,["modelValue"]),g(Ee,{modelValue:s.value.radius,"onUpdate:modelValue":f[40]||(f[40]=m=>s.value.radius=m),label:"Coins",unit:"mm",step:.5,min:0,title:"Rayon des coins"},null,8,["modelValue"])]),a("div",_g,[g(Ee,{modelValue:s.value.borderWidth,"onUpdate:modelValue":f[41]||(f[41]=m=>s.value.borderWidth=m),label:"Bord.",unit:"mm",step:.05,min:0,max:10,title:"Épaisseur de la bordure"},null,8,["modelValue"]),g(Dn,{modelValue:s.value.borderColor,"onUpdate:modelValue":f[42]||(f[42]=m=>s.value.borderColor=m)},null,8,["modelValue"])])]),_:1})):F("",!0)],64)):(h(),b(te,{key:1},[a("div",Ev,[a("span",Pv,[g(I,{name:"layers",size:15})]),a("div",Av,[a("strong",null,C(t.value.length)+" éléments",1),f[45]||(f[45]=a("span",{class:"hint"},"Sélection multiple",-1))]),a("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:f[0]||(f[0]=(...m)=>k(Es)&&k(Es)(...m))},[g(I,{name:"copy",size:15})]),a("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:f[1]||(f[1]=(...m)=>k($s)&&k($s)(...m))},[g(I,{name:"trash",size:15})])]),g(Ge,{title:"Aligner et répartir"},{default:we(()=>[a("div",Lv,[a("div",zv,[(h(),b(te,null,be(V,m=>a("button",{key:m.m,class:"icon-btn",title:m.t,onClick:w=>k(br)(m.m)},[g(I,{name:m.icon,size:15},null,8,["name"])],8,Iv)),64))])]),a("div",Rv,[a("div",Ov,[a("button",{class:"icon-btn",title:"Répartir horizontalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:f[2]||(f[2]=m=>k(yr)("x"))},[g(I,{name:"distributeH",size:15})],8,Dv),a("button",{class:"icon-btn",title:"Répartir verticalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:f[3]||(f[3]=m=>k(yr)("y"))},[g(I,{name:"distributeV",size:15})],8,Bv)]),f[46]||(f[46]=a("span",{class:"hint"},"Alignement sur l'emprise de la sélection",-1))])]),_:1}),g(Ge,{title:"Position"},{default:we(()=>[a("div",Nv,[g(Ee,{label:"X",unit:"mm","model-value":k(Ie)(D.value.x),"onUpdate:modelValue":f[4]||(f[4]=m=>N("x",m))},null,8,["model-value"]),g(Ee,{label:"Y",unit:"mm","model-value":k(Ie)(D.value.y),"onUpdate:modelValue":f[5]||(f[5]=m=>N("y",m))},null,8,["model-value"])])]),_:1})],64)):(h(),b("div",Tv,[a("div",$v,[g(I,{name:"cursor",size:20})]),f[43]||(f[43]=a("div",{class:"empty-t"},"Aucun élément sélectionné",-1)),f[44]||(f[44]=a("div",{class:"hint"},[G("Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs. "),a("span",{class:"kbd"},"Ctrl A"),G(" sélectionne tout.")],-1))])),g(Sv)]))}},kg=Te(xg,[["__scopeId","data-v-b6258ae7"]]),Cg={class:"prow"},Sg={class:"prow"},Mg=["value"],Tg={value:"",disabled:""},$g=["value"],Eg={class:"size-row"},Pg={class:"hint"},Ag={class:"prow"},Lg={class:"prow"},zg={class:"prow"},Ig={key:0,class:"note warn"},Rg={key:1,class:"hint"},Og={__name:"LabelProps",setup(e){const t=U(()=>y.template.label),n=U(()=>ml.find(r=>Math.abs(r.w-t.value.width)<.01&&Math.abs(r.h-t.value.height)<.01)?.id||""),s=U(()=>ml.find(r=>Math.abs(r.h-t.value.width)<.01&&Math.abs(r.w-t.value.height)<.01));function l(r){const u=ml.find(d=>d.id===r);u&&_r(u.w,u.h)}function i(){_r(t.value.height,t.value.width)}const o=U(()=>{const r=t.value.safety;return y.template.elements.filter(u=>!u.hidden&&(u.x<r-.01||u.y<r-.01||u.x+u.w>t.value.width-r+.01||u.y+u.h>t.value.height-r+.01)).length});return(r,u)=>(h(),b("div",null,[g(Ge,{title:"Modèle"},{default:we(()=>[a("div",Cg,[u[9]||(u[9]=a("span",{class:"lbl"},"Nom",-1)),Me(a("input",{"onUpdate:modelValue":u[0]||(u[0]=d=>k(y).template.name=d),class:"input",spellcheck:"false"},null,512),[[yt,k(y).template.name]])])]),_:1}),g(Ge,{title:"Format de l'étiquette"},{default:we(()=>[a("div",Sg,[u[10]||(u[10]=a("span",{class:"lbl"},"Prédéfini",-1)),a("select",{class:"select",value:n.value,onChange:u[1]||(u[1]=d=>l(d.target.value))},[a("option",Tg,C(s.value?s.value.label+" (pivoté)":"Personnalisé"),1),(h(!0),b(te,null,be(k(ml),d=>(h(),b("option",{key:d.id,value:d.id},C(d.label),9,$g))),128))],40,Mg)]),a("div",Eg,[g(Ee,{"model-value":t.value.width,label:"L",unit:"mm",step:1,min:k(Ci),max:k(Si),title:"Largeur","onUpdate:modelValue":u[2]||(u[2]=d=>t.value.width=d)},null,8,["model-value","min","max"]),a("button",{class:"icon-btn",title:"Permuter largeur et hauteur",onClick:i},[g(I,{name:"swap",size:15})]),g(Ee,{"model-value":t.value.height,label:"H",unit:"mm",step:1,min:k(Ci),max:k(Si),title:"Hauteur","onUpdate:modelValue":u[3]||(u[3]=d=>t.value.height=d)},null,8,["model-value","min","max"])]),a("p",Pg,"De "+C(k(Ci))+" à "+C(k(Si))+" mm (pleine page A3).",1)]),_:1}),g(Ge,{title:"Apparence"},{default:we(()=>[a("div",Ag,[u[11]||(u[11]=a("span",{class:"lbl"},"Fond",-1)),g(Dn,{modelValue:t.value.bg,"onUpdate:modelValue":u[4]||(u[4]=d=>t.value.bg=d)},null,8,["modelValue"])]),a("div",Lg,[u[12]||(u[12]=a("span",{class:"lbl"},"Coins arrondis",-1)),g(Ee,{modelValue:t.value.radius,"onUpdate:modelValue":u[5]||(u[5]=d=>t.value.radius=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(cn,{modelValue:t.value.showCut,"onUpdate:modelValue":u[6]||(u[6]=d=>t.value.showCut=d)},{default:we(()=>[...u[13]||(u[13]=[G("Afficher la bordure de coupe",-1)])]),_:1},8,["modelValue"])]),_:1}),g(Ge,{title:"Marge de sécurité"},{default:we(()=>[a("div",zg,[u[14]||(u[14]=a("span",{class:"lbl"},"Marge",-1)),g(Ee,{modelValue:t.value.safety,"onUpdate:modelValue":u[7]||(u[7]=d=>t.value.safety=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(cn,{modelValue:t.value.showSafety,"onUpdate:modelValue":u[8]||(u[8]=d=>t.value.showSafety=d)},{default:we(()=>[...u[15]||(u[15]=[G("Afficher la marge (pointillés)",-1)])]),_:1},8,["modelValue"]),o.value?(h(),b("div",Ig,[g(I,{name:"warning",size:14}),a("span",null,C(o.value)+" élément"+C(o.value>1?"s dépassent":" dépasse")+" la marge de sécurité ; le massicotage risque de "+C(o.value>1?"les":"le")+" rogner.",1)])):(h(),b("p",Rg,"Zone intérieure où le contenu est à l'abri des tolérances de découpe."))]),_:1})]))}},Dg=Te(Og,[["__scopeId","data-v-af31527d"]]),Bg={key:0,class:"g2"},Ng={class:"g2"},Vg={class:"g2"},qg={class:"g2"},Fg={class:"summary"},jg={class:"big"},Ug={class:"hint"},Hg={key:0,class:"note warn"},Kg={key:1,class:"note warn"},Wg={class:"g2"},Gg={class:"row"},Jg={class:"recs"},Qg={class:"rec"},Xg=["checked","onChange"],Yg={class:"rnum"},Zg=["title"],e0={key:0,class:"rid"},t0={class:"hint"},n0={class:"print-box"},s0={class:"totals"},l0=["disabled"],i0={__name:"SheetProps",setup(e){const t=U(()=>y.template.sheet),n=U(()=>y.template.label),s=U(()=>an(t.value,n.value)),l=U(()=>tl(s.value,t.value,qe)),i=U(()=>l.value.reduce((P,M)=>P+M.count,0)),o=U(()=>lu(t.value,qe)),r=[...xo.map(P=>({value:P.id,label:P.id})),{value:"custom",label:"Perso."}],u=[{value:"portrait",label:"Portrait",icon:"portrait"},{value:"landscape",label:"Paysage",icon:"landscape"}],d=[{value:"successive",label:"À la suite",title:"Enregistrements successifs, chacun répété selon le nombre de copies"},{value:"page",label:"Une planche par enreg.",title:"Chaque enregistrement remplit une planche entière"}];function c(P){P&&(t.value.cols=Math.max(1,s.value.cols),t.value.rows=Math.max(1,s.value.rows)),t.value.force=P}function p(){const P=s.value.paper,M=t.value.margins,A=s.value.usedW,V=s.value.usedH;M.left=M.right=Ie(Math.max(0,(P.w-A)/2)),M.top=M.bottom=Ie(Math.max(0,(P.h-V)/2))}function _(P){const M=new Set(o.value);M.has(P)?M.delete(P):M.add(P);const A=qe.map((V,B)=>B).filter(V=>M.has(V));t.value.records=A.length===qe.length?null:A}function E(P){t.value.records=P?null:[]}return(P,M)=>(h(),b("div",null,[g(Ge,{title:"Papier"},{default:we(()=>[g(Pt,{modelValue:t.value.paper,"onUpdate:modelValue":M[0]||(M[0]=A=>t.value.paper=A),options:r,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(h(),b("div",Bg,[g(Ee,{modelValue:t.value.custom.w,"onUpdate:modelValue":M[1]||(M[1]=A=>t.value.custom.w=A),label:"L",unit:"mm",step:1,min:20,max:1e3,title:"Largeur du papier"},null,8,["modelValue"]),g(Ee,{modelValue:t.value.custom.h,"onUpdate:modelValue":M[2]||(M[2]=A=>t.value.custom.h=A),label:"H",unit:"mm",step:1,min:20,max:1e3,title:"Hauteur du papier"},null,8,["modelValue"])])):F("",!0),g(Pt,{modelValue:t.value.orientation,"onUpdate:modelValue":M[3]||(M[3]=A=>t.value.orientation=A),options:u,stretch:""},null,8,["modelValue"]),g(cn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":M[4]||(M[4]=A=>t.value.allowPaperChange=A),title:"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3"},{default:we(()=>[...M[19]||(M[19]=[G("Laisser choisir le papier à l'impression",-1)])]),_:1},8,["modelValue"])]),_:1}),g(Ge,{title:"Marges de la planche"},{default:we(()=>[a("div",Ng,[g(Ee,{modelValue:t.value.margins.top,"onUpdate:modelValue":M[5]||(M[5]=A=>t.value.margins.top=A),label:"Haut",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":M[6]||(M[6]=A=>t.value.margins.bottom=A),label:"Bas",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.left,"onUpdate:modelValue":M[7]||(M[7]=A=>t.value.margins.left=A),label:"Gauche",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.right,"onUpdate:modelValue":M[8]||(M[8]=A=>t.value.margins.right=A),label:"Droite",unit:"mm",step:.5,min:0},null,8,["modelValue"])]),a("button",{class:"btn ghost small",title:"Répartir les marges pour centrer la grille d'étiquettes",onClick:p},[g(I,{name:"center",size:14}),M[20]||(M[20]=G(" Centrer la grille sur la page ",-1))])]),_:1}),g(Ge,{title:"Espacements"},{default:we(()=>[a("div",Vg,[g(Ee,{modelValue:t.value.gap.h,"onUpdate:modelValue":M[9]||(M[9]=A=>t.value.gap.h=A),label:"Horiz.",unit:"mm",step:.5,min:0,title:"Espace entre colonnes"},null,8,["modelValue"]),g(Ee,{modelValue:t.value.gap.v,"onUpdate:modelValue":M[10]||(M[10]=A=>t.value.gap.v=A),label:"Vert.",unit:"mm",step:.5,min:0,title:"Espace entre lignes"},null,8,["modelValue"])])]),_:1}),g(Ge,{title:"Grille"},{default:we(()=>[g(cn,{"model-value":t.value.force,"onUpdate:modelValue":c},{default:we(()=>[...M[21]||(M[21]=[G("Forcer le nombre de colonnes et de lignes",-1)])]),_:1},8,["model-value"]),a("div",qg,[g(Ee,{"model-value":t.value.force?t.value.cols:s.value.autoCols,label:"Col.",step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":M[11]||(M[11]=A=>t.value.cols=A)},null,8,["model-value","disabled"]),g(Ee,{"model-value":t.value.force?t.value.rows:s.value.autoRows,label:"Lignes",step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":M[12]||(M[12]=A=>t.value.rows=A)},null,8,["model-value","disabled"])]),a("div",Fg,[a("div",jg,[G(C(s.value.cols)+" × "+C(s.value.rows)+" ",1),a("span",null,"= "+C(s.value.perPage)+" étiquettes par planche",1)]),a("div",Ug,[G(" Emprise "+C(k(Qe)(s.value.usedW,1))+" × "+C(k(Qe)(s.value.usedH,1))+" mm sur "+C(k(Qe)(s.value.availW,1))+" × "+C(k(Qe)(s.value.availH,1))+" mm utiles ",1),t.value.force?F("",!0):(h(),b(te,{key:0},[G(" · calcul automatique")],64))])]),s.value.overflowX||s.value.overflowY||s.value.outsidePaper?(h(),b("div",Hg,[g(I,{name:"warning",size:14}),a("span",null,[s.value.outsidePaper?(h(),b(te,{key:0},[G("Des étiquettes sortent du papier (en rouge dans l'aperçu).")],64)):(h(),b(te,{key:1},[G("La grille déborde des marges"+C(s.value.overflowX?" en largeur":"")+C(s.value.overflowX&&s.value.overflowY?" et":"")+C(s.value.overflowY?" en hauteur":"")+".",1)],64)),M[22]||(M[22]=G(" Réduisez la grille, les marges ou l'espacement. ",-1))])])):s.value.perPage?F("",!0):(h(),b("div",Kg,[g(I,{name:"warning",size:14}),M[23]||(M[23]=a("span",null,"Aucune étiquette ne tient dans la zone utile.",-1))]))]),_:1}),g(Ge,{title:"Remplissage"},{default:we(()=>[g(Pt,{modelValue:t.value.fill,"onUpdate:modelValue":M[13]||(M[13]=A=>t.value.fill=A),options:d,stretch:""},null,8,["modelValue"]),a("div",Wg,[g(Ee,{modelValue:t.value.copies,"onUpdate:modelValue":M[14]||(M[14]=A=>t.value.copies=A),label:"Copies",step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:"Nombre d'étiquettes par enregistrement"},null,8,["modelValue","disabled"]),g(Ee,{"model-value":t.value.start+1,label:"1re case",step:1,min:1,max:Math.max(1,s.value.perPage),decimals:0,title:"Première case libre sur une planche entamée","onUpdate:modelValue":M[15]||(M[15]=A=>t.value.start=A-1)},null,8,["model-value","max"])]),M[24]||(M[24]=a("p",{class:"hint"}," Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges. ",-1))]),_:1}),g(Ge,{title:`Enregistrements (${o.value.length}/${k(qe).length})`},{default:we(()=>[a("div",Gg,[a("button",{class:"btn ghost small",onClick:M[16]||(M[16]=A=>E(!0))},"Tous"),a("button",{class:"btn ghost small",onClick:M[17]||(M[17]=A=>E(!1))},"Aucun")]),a("ul",Jg,[(h(!0),b(te,null,be(k(qe),(A,V)=>(h(),b("li",{key:V},[a("label",Qg,[a("input",{type:"checkbox",checked:o.value.includes(V),onChange:B=>_(V)},null,40,Xg),a("span",Yg,C(V+1),1),a("span",{class:"rtxt",title:k(Vi)(A)},[A.ct_id?(h(),b("span",e0,C(A.ct_id),1)):F("",!0),a("span",t0,C(A.ct_id?`${A.op_nom} · ${A.mo_categorie}`:k(Vi)(A)),1)],8,Zg)])]))),128))])]),_:1},8,["title"]),a("div",n0,[a("div",s0,[a("strong",null,C(i.value),1),G(" étiquette"+C(i.value>1?"s":"")+" sur ",1),a("strong",null,C(l.value.length),1),G(" planche"+C(l.value.length>1?"s":""),1)]),a("button",{class:"btn primary",disabled:!i.value,onClick:M[18]||(M[18]=(...A)=>k(Js)&&k(Js)(...A))},[g(I,{name:"print",size:15}),M[25]||(M[25]=G(" Imprimer la planche",-1))],8,l0),M[26]||(M[26]=a("p",{class:"hint"},"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.",-1))])]))}},o0=Te(i0,[["__scopeId","data-v-37d2bd6a"]]),r0={class:"props"},a0={class:"tabs",role:"tablist"},u0=["aria-selected","onClick"],c0={key:0,class:"badge"},d0={class:"body scroll"},f0={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:"Élément",icon:"cursor"},{id:"label",label:"Étiquette",icon:"label"},{id:"sheet",label:"Planche",icon:"sheet"}],n=U(()=>y.ui.selected.length);return(s,l)=>(h(),b("aside",r0,[a("nav",a0,[(h(),b(te,null,be(t,i=>a("button",{key:i.id,role:"tab","aria-selected":k(y).ui.panelTab===i.id,class:ve({on:k(y).ui.panelTab===i.id}),onClick:o=>k(y).ui.panelTab=i.id},[g(I,{name:i.icon,size:14},null,8,["name"]),a("span",null,C(i.label),1),i.id==="element"&&n.value?(h(),b("span",c0,C(n.value),1)):F("",!0)],10,u0)),64)),a("button",{class:"icon-btn sm close",title:"Replier le panneau",onClick:l[0]||(l[0]=i=>k(y).ui.panelOpen=!1)},[g(I,{name:"chevronRight",size:14})])]),a("div",d0,[k(y).ui.panelTab==="element"?(h(),Se(kg,{key:0})):k(y).ui.panelTab==="label"?(h(),Se(Dg,{key:1})):(h(),Se(o0,{key:2}))])]))}},p0=Te(f0,[["__scopeId","data-v-fba69c15"]]),m0={class:"app"},h0={key:0,class:"unknown"},v0={class:"main"},g0={class:"work"},b0={class:"center"},y0={__name:"EditorScreen",setup(e){const t=U(()=>ae?Ef(y.template):[]);ur(()=>!Ui.value||window.confirm("Le modèle a des modifications non enregistrées. Fermer quand même ?")),Mt(()=>ur(null));const n=r=>{const u=r.target;return u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"||u.tagName==="SELECT"||u.isContentEditable)},s=se(null);function l(r){const u=r.ctrlKey||r.metaKey,d=r.key.length===1?r.key.toLowerCase():r.key;if(u&&d==="s"){s.value?.onKey(r);return}if(u&&d==="p"){r.preventDefault(),Js();return}if(n(r))return;if(u&&d==="z"){r.preventDefault(),r.shiftKey?Bl():ji();return}if(u&&d==="y"){r.preventDefault(),Bl();return}if(u&&(d==="0"||r.code==="Digit0"||r.code==="Numpad0")){r.preventDefault(),gn.fit?.();return}if(u&&(d==="1"||r.code==="Digit1"||r.code==="Numpad1")){r.preventDefault(),gn.actual?.();return}if(u&&(d==="="||d==="+"||r.code==="NumpadAdd")){r.preventDefault(),gn.zoomIn?.();return}if(u&&(d==="-"||r.code==="NumpadSubtract")){r.preventDefault(),gn.zoomOut?.();return}if(d===" "){r.preventDefault(),y.ui.spaceDown=!0;return}if(y.ui.view!=="label")return;if(u&&d==="d"){r.preventDefault(),Es();return}if(u&&d==="a"){r.preventDefault(),cp();return}if(d==="Delete"||d==="Backspace"){y.ui.selected.length&&(r.preventDefault(),$s());return}if(d==="Escape"){y.ui.selected=[];return}const c=r.shiftKey?5:.5,p={ArrowLeft:[-c,0],ArrowRight:[c,0],ArrowUp:[0,-c],ArrowDown:[0,c]};p[d]&&y.ui.selected.length&&(r.preventDefault(),hp(...p[d]))}function i(r){r.key===" "&&(y.ui.spaceDown=!1)}function o(){y.ui.spaceDown=!1}return wt(()=>{window.addEventListener("keydown",l),window.addEventListener("keyup",i),window.addEventListener("blur",o)}),Mt(()=>{window.removeEventListener("keydown",l),window.removeEventListener("keyup",i),window.removeEventListener("blur",o)}),je(()=>y.ui.selected.length,(r,u)=>{r&&!u&&y.ui.view==="label"&&(y.ui.panelTab="element")}),(r,u)=>(h(),b("div",m0,[g(Jh,{ref_key:"toolbar",ref:s},null,512),t.value.length?(h(),b("div",h0,[g(I,{name:"warning",size:14}),G(" Champs inconnus dans ce modèle, imprimés vides : "+C(t.value.join(", "))+". Remplacez-les par des champs de la palette.",1)])):F("",!0),a("div",v0,[g(C1),a("div",g0,[a("div",b0,[k(y).ui.view==="label"?(h(),Se(F1,{key:0})):(h(),Se(sv,{key:1}))]),k(y).ui.panelOpen?(h(),Se(p0,{key:0})):(h(),b("button",{key:1,class:"reopen",title:"Afficher les propriétés",onClick:u[0]||(u[0]=d=>k(y).ui.panelOpen=!0)},[g(I,{name:"chevronLeft",size:14}),u[1]||(u[1]=a("span",null,"Propriétés",-1))]))])])]))}},w0=Te(y0,[["__scopeId","data-v-4ded1741"]]),_0={class:"pscreen"},x0={class:"ctxbar"},k0=["title"],C0={class:"ctitle"},S0={class:"ccount"},M0={class:"scroll"},T0={key:0,class:"wrap"},$0={class:"head"},E0={key:0,class:"note warn"},P0={key:1,class:"empty"},A0={key:0},L0={key:1},z0={key:1,class:"wrap step2"},I0={class:"preview"},R0={class:"side"},O0={class:"model"},D0={class:"mthumb"},B0={class:"mname"},N0={class:"msub"},V0={class:"field"},q0={class:"stepper"},F0=["disabled"],j0=["disabled"],U0={key:0,class:"field col"},H0={class:"field col"},K0=["title","onClick"],W0={class:"hint"},G0={key:1,class:"note warn"},J0={key:2,class:"note"},Q0={key:3,class:"note warn"},X0={class:"summary"},Y0=["disabled"],Z0=["disabled"],eb={class:"hint center"},Ar="labelstudio.print.last",tb={__name:"PrintScreen",setup(e){const t=U(()=>Au()),n=U(()=>t.value.records),s=se(null),l=U(()=>De.templateId&&De.templateId!=="fichier"?st(De.templateId):null),i=U(()=>(De.templateId==="fichier"?s.value:l.value?.template)||null),o=U(()=>De.templateId==="fichier"?"file":l.value?.scope);je(i,re=>{re&&hu(re)},{immediate:!0});const r=U(()=>{const re=i.value?.types;return ae&&re?.length?n.value.filter(le=>re.includes(le._type)):n.value}),u=U(()=>n.value.length-r.value.length),d=U(()=>ae&&!i.value?pe.count:r.value.length);function c(re){re.id&&st(re.id)?(localStorage.setItem(Ar,re.id),jt("print",re.id)):(s.value=re,jt("print","fichier"))}const p=se(1),_=se(!1),E=se(0),P=se(null);je(i,re=>{p.value=1,_.value=!1,E.value=0,P.value=re?.sheet.paper||null});const M=U(()=>{const re=i.value;return re?{...re.sheet,paper:re.sheet.allowPaperChange&&P.value?P.value:re.sheet.paper,copies:p.value,start:_.value?E.value:0,fill:"successive",records:null}:null}),A=U(()=>i.value?an(M.value,i.value.label):null),V=U(()=>i.value?tl(A.value,M.value,r.value):[]),B=U(()=>V.value.reduce((re,le)=>re+le.count,0)),D=U(()=>xo.map(re=>({value:re.id,label:re.id}))),N=re=>an({...i.value.sheet,paper:re},i.value.label).perPage>0,$=se(""),f=se(null);async function m(re){if(!(!B.value||$.value)){$.value=re?"pdf":"print",f.value=null;try{const le=await ho({template:i.value,templateId:l.value?.serverId??null,revision:l.value?.revision??null,sheet:M.value,records:r.value,table:t.value.table,sel:t.value.sel??null,context:o.value==="file"?"file":t.value.kind,device:"desktop",download:re,onProgress:oe=>{f.value=oe}});le.engine==="server"&&Fe(`PDF prêt : ${me(le.labels,"étiquette")}, ${me(le.pages,"page")}`)}catch(le){console.error(le),Fe(le.message||"L'impression a échoué","error")}finally{$.value="",f.value=null}}}const w=()=>m(!1),S=()=>m(!0),R=U(()=>{const re=f.value;return re?re.status==="queued"?re.queuePosition?`En attente (${re.queuePosition})…`:"En attente…":`Production du PDF… ${re.progress||0} %`:"Préparation…"}),Y=U(()=>iu(V.value.length)==="browser"),q=re=>{(re.ctrlKey||re.metaKey)&&re.key.toLowerCase()==="p"&&i.value&&(re.preventDefault(),w())};wt(()=>window.addEventListener("keydown",q)),Mt(()=>window.removeEventListener("keydown",q));function ce(){fs(i.value,{asNew:o.value==="file"}),jt("editor")}async function _e(){await Tu(t.value.table||null),jt("editor")}const Ke=localStorage.getItem(Ar),Le=U(()=>!Be.items.some(re=>!ae||!re.table||!t.value.table||re.table===t.value.table)),ne=U(()=>Object.keys(t.value.types||{}).join(", "));function Q(){ae&&(t.value.returnUrl?Af(t.value.returnUrl):el())}const me=(re,le)=>`${re} ${le}${re>1?"s":""}`;return(re,le)=>(h(),b("div",_0,[a("div",x0,[a("button",{class:"back",title:k(ae)?t.value.back:t.value.back+" (simulation)",onClick:Q},[g(I,{name:"arrowLeft",size:15}),G(C(t.value.back),1)],8,k0),le[10]||(le[10]=a("span",{class:"vsep"},null,-1)),a("span",{class:ve(["kind",t.value.kind])},[g(I,{name:t.value.kind==="set"?"layers":"search",size:13},null,8,["name"]),G(C(t.value.kindLabel),1)],2),a("span",C0,C(t.value.title),1),a("span",S0,"· "+C(me(d.value,t.value.kind==="set"?"fiche":"résultat")),1),le[11]||(le[11]=a("span",{class:"spacer"},null,-1)),k(Xn)()?(h(),b("button",{key:0,class:"link",title:"Créer ou modifier des modèles d'étiquettes",onClick:le[0]||(le[0]=oe=>k(jt)("editor"))},[g(I,{name:"edit",size:14}),le[9]||(le[9]=G("Éditeur de modèles",-1))])):F("",!0),g(Iu)]),a("main",M0,[i.value?(h(),b("div",z0,[a("div",I0,[g(Lu,{template:i.value,sheet:M.value,records:r.value,pickable:_.value,onStart:le[1]||(le[1]=oe=>E.value=oe)},null,8,["template","sheet","records","pickable"])]),a("aside",R0,[a("button",{class:"change",onClick:le[2]||(le[2]=oe=>k(jt)("print"))},[g(I,{name:"chevronLeft",size:14}),le[15]||(le[15]=G("Changer de modèle",-1))]),a("div",O0,[a("div",D0,[g(Qs,{template:i.value,record:r.value[0],"max-w":250,"max-h":120},null,8,["template","record"])]),a("div",B0,[G(C(i.value.name)+" ",1),a("span",{class:ve(["badge","b-"+o.value])},C(k(Un)[o.value]?.badge),3)]),a("div",N0,"Étiquette "+C(k(Qe)(i.value.label.width,1))+" × "+C(k(Qe)(i.value.label.height,1))+" mm · "+C(A.value.perPage)+" par planche "+C(M.value.paper),1)]),a("div",V0,[le[16]||(le[16]=a("span",{class:"flabel"},"Copies par fiche",-1)),a("div",q0,[a("button",{disabled:p.value<=1,title:"Moins",onClick:le[3]||(le[3]=oe=>p.value--)},[g(I,{name:"minus",size:15})],8,F0),Me(a("input",{"onUpdate:modelValue":le[4]||(le[4]=oe=>p.value=oe),inputmode:"numeric",onChange:le[5]||(le[5]=oe=>p.value=Math.min(99,Math.max(1,Math.round(p.value)||1)))},null,544),[[yt,p.value,void 0,{number:!0}]]),a("button",{disabled:p.value>=99,title:"Plus",onClick:le[6]||(le[6]=oe=>p.value++)},[g(I,{name:"plus",size:15})],8,j0)])]),i.value.sheet.allowPaperChange?(h(),b("div",U0,[le[17]||(le[17]=a("span",{class:"flabel"},"Papier",-1)),g(Pt,{modelValue:P.value,"onUpdate:modelValue":le[7]||(le[7]=oe=>P.value=oe),options:D.value.filter(oe=>N(oe.value)),stretch:""},null,8,["modelValue","options"])])):F("",!0),a("div",H0,[g(cn,{modelValue:_.value,"onUpdate:modelValue":le[8]||(le[8]=oe=>_.value=oe)},{default:we(()=>[...le[18]||(le[18]=[G("Ma planche est déjà entamée",-1)])]),_:1},8,["modelValue"]),_.value?(h(),b(te,{key:0},[le[20]||(le[20]=a("p",{class:"hint"},"Cliquez sur la première case libre, ici ou sur l'aperçu.",-1)),a("div",{class:"mini",style:Ae({gridTemplateColumns:`repeat(${A.value.cols}, 1fr)`,aspectRatio:`${A.value.paper.w} / ${A.value.paper.h}`})},[(h(!0),b(te,null,be(A.value.perPage,oe=>(h(),b("button",{key:oe,class:ve({used:oe-1<E.value,first:oe-1===E.value}),title:`Case ${oe}`,onClick:Tn=>E.value=oe-1},null,10,K0))),128))],4),a("p",W0,[le[19]||(le[19]=G("Impression à partir de la case ",-1)),a("strong",null,C(E.value+1),1),G(" ("+C(E.value)+" case"+C(E.value>1?"s":"")+" laissée"+C(E.value>1?"s":"")+" vierge"+C(E.value>1?"s":"")+").",1)])],64)):F("",!0)]),A.value.perPage?F("",!0):(h(),b("div",G0,[g(I,{name:"warning",size:15}),le[21]||(le[21]=a("span",null,"Ce modèle ne tient pas sur ce papier.",-1))])),k(pe).loading?(h(),b("div",J0,[g(I,{name:"clock",size:15}),a("span",null,"Lecture des fiches… "+C(k(pe).progress)+" / "+C(k(pe).ids.length),1)])):F("",!0),u.value?(h(),b("div",Q0,[g(I,{name:"warning",size:15}),a("span",null,C(u.value)+" fiche"+C(u.value>1?"s":"")+" d'un autre type ne "+C(u.value>1?"seront":"sera")+" pas imprimée"+C(u.value>1?"s":"")+".",1)])):F("",!0),a("div",X0,[a("strong",null,C(me(B.value,"étiquette")),1),G(" sur "+C(me(V.value.length,"planche"))+" "+C(M.value.paper),1)]),a("button",{class:"btn primary big",disabled:!B.value||!!$.value||k(pe).loading,onClick:w},[g(I,{name:"print",size:18}),G(C($.value==="print"?R.value:"Imprimer"),1)],8,Y0),a("button",{class:"btn big2",disabled:!B.value||!!$.value||k(pe).loading,onClick:S},[g(I,{name:"download",size:16}),G(C($.value==="pdf"?R.value:"Télécharger le PDF"),1)],8,Z0),a("p",eb,C(Y.value?"À l'impression : échelle 100 %, sans marges.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page."),1),k(Xn)()?(h(),b("button",{key:4,class:"link small",onClick:ce},[g(I,{name:"edit",size:13}),le[22]||(le[22]=G("Modifier ce modèle",-1))])):F("",!0)])])):(h(),b("div",T0,[a("header",$0,[le[12]||(le[12]=a("h1",null,"Imprimer des étiquettes",-1)),a("p",null,"Choisissez un modèle d'étiquette pour les "+C(me(d.value,t.value.kind==="set"?"fiche":"résultat"))+" "+C(t.value.kind==="set"?"de l'ensemble":"de la recherche")+". L'aperçu montre la première fiche.",1)]),k(De).templateId&&k(Be).ready?(h(),b("div",E0,[g(I,{name:"warning",size:15}),le[13]||(le[13]=a("span",null,"Ce modèle n'existe plus. Choisissez-en un autre.",-1))])):F("",!0),k(Be).ready&&Le.value?(h(),b("div",P0,[g(I,{name:"label",size:28}),a("h2",null,"Aucun modèle d'étiquette pour les fiches "+C(ne.value?"de type "+ne.value:"de cette table")+".",1),k(Xn)()?(h(),b("p",A0,"Créez un premier modèle dans l'éditeur.")):(h(),b("p",L0,"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.")),k(Xn)()?(h(),b("button",{key:2,class:"btn primary",onClick:_e},[g(I,{name:"plus",size:15}),le[14]||(le[14]=G("Créer un modèle",-1))])):F("",!0)])):F("",!0),k(Be).ready?(h(),Se(zu,{key:2,"can-create":k(Xn)(),record:r.value[0],"selected-id":k(Ke),"pick-label":"Utiliser",onPick:c,onCreate:_e},null,8,["can-create","record","selected-id"])):F("",!0)]))])]))}},nb=Te(tb,[["__scopeId","data-v-f7d4f7cd"]]),sb={class:"install"},lb={class:"bar"},ib={class:"brand"},ob={key:0,class:"note"},rb={key:1},ab={key:0},ub={key:1},cb={class:"list"},db=["disabled"],fb={key:0},pb={key:0,class:"hist"},mb={class:"kv"},hb={key:0},vb={key:0},gb={key:1},bb={key:0},yb={key:1},wb={class:"field"},_b=["disabled"],xb={key:0,class:"note ok"},kb={key:1,class:"note warn"},Cb={__name:"InstallScreen",setup(e){const n=se(ae?He:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),s=U(()=>n.value.schema||{}),l=U(()=>n.value.engine||{}),i=U(()=>!!(n.value.rights||{}).configure),o=U(()=>["absent","error","outdated"].includes(s.value.state)),r=se(""),u=se(""),d=se(""),c=se("");async function p(){if(!ae)return;const{data:B}=await Ve.get("Status");n.value={...He,...B},Object.assign(He,B),Ct.schema=B.schema.state,Ct.engine=B.engine.state}async function _(){r.value="migrate",d.value="",u.value="";try{ae&&await Ve.post("Migrate",{target:s.value.latest}),await p(),u.value=s.value.state==="ok"?"Tables installées et à jour.":""}catch(B){d.value=B.message}finally{r.value=""}}async function E(){r.value="engine",d.value="",u.value="";try{if(ae){c.value.trim()&&await Ve.post("SettingsSave",{wkhtmltopdfPath:c.value.trim()});const{data:B}=await Ve.post("EngineCheck",{});n.value={...n.value,engine:B},Ct.engine=B.state,await p()}u.value=l.value.state==="ok"?"Le moteur PDF fonctionne.":""}catch(B){d.value=B.message}finally{r.value=""}}const P=U(()=>!o.value&&l.value.state==="ok"),M={ok:"en service",missing:"introuvable",misconfigured:"mal configuré",unsupported:"version non prise en charge",failing:"en échec à l'essai"},A={setting:"réglage wkhtmltopdfPath",providence:"external_applications.conf de Providence",path:"PATH du serveur"},V=B=>B?new Date(B).toLocaleString("fr-FR"):"";return(B,D)=>(h(),b("div",sb,[a("header",lb,[a("span",ib,[g(I,{name:"label",size:18}),D[3]||(D[3]=G("labelStudio",-1))]),D[6]||(D[6]=a("span",{class:"title"},"Installation",-1)),D[7]||(D[7]=a("span",{class:"spacer"},null,-1)),P.value?(h(),b("button",{key:0,class:"link",onClick:D[0]||(D[0]=N=>k(jt)("print"))},[g(I,{name:"print",size:14}),D[4]||(D[4]=G("Imprimer des étiquettes",-1))])):F("",!0),a("button",{class:"link",onClick:D[1]||(D[1]=N=>k(el)())},[g(I,{name:"close",size:14}),D[5]||(D[5]=G("Fermer",-1))])]),a("main",null,[k(ae)?F("",!0):(h(),b("p",ob,[g(I,{name:"flask",size:15}),D[8]||(D[8]=a("span",null,"Démonstration : état simulé, aucune action n'est envoyée au serveur.",-1))])),i.value?(h(),b(te,{key:2},[a("section",null,[D[13]||(D[13]=a("h2",null,"Tables de labelStudio",-1)),o.value?(h(),b(te,{key:0},[a("h1",null,C(s.value.state==="outdated"?"Mettre à jour labelStudio":"Installer labelStudio"),1),a("ul",cb,[(h(!0),b(te,null,be(s.value.pending||[],N=>(h(),b("li",{key:"m"+N.version},"Migration "+C(String(N.version).padStart(3,"0"))+" · "+C(N.name),1))),128)),(h(!0),b(te,null,be(s.value.missingTables||[],N=>(h(),b("li",{key:"t"+N},"Table à créer : "+C(N),1))),128))]),a("button",{class:"btn primary",disabled:!!r.value,onClick:_},[g(I,{name:"check",size:15}),G(C(r.value==="migrate"?"Installation en cours…":s.value.state==="outdated"?"Mettre à jour":"Installer"),1)],8,db)],64)):(h(),b(te,{key:1},[a("p",null,[D[10]||(D[10]=G("Version du schéma : ",-1)),a("strong",null,C(s.value.version),1),s.value.state==="newer"?(h(),b("span",fb," (plus récente que le plugin "+C(n.value.pluginVersion)+" : modification des modèles désactivée)",1)):F("",!0),D[11]||(D[11]=G(".",-1))]),(s.value.history||[]).length?(h(),b("table",pb,[D[12]||(D[12]=a("tr",null,[a("th",null,"N°"),a("th",null,"Migration"),a("th",null,"Appliquée le"),a("th",null,"Par")],-1)),(h(!0),b(te,null,be(s.value.history,N=>(h(),b("tr",{key:N.version},[a("td",null,C(String(N.version).padStart(3,"0")),1),a("td",null,C(N.name),1),a("td",null,C(V(N.appliedOn)),1),a("td",null,C(N.appliedBy),1)]))),128))])):F("",!0)],64))]),a("section",null,[D[19]||(D[19]=a("h2",null,"Moteur PDF",-1)),a("dl",mb,[D[14]||(D[14]=a("dt",null,"État",-1)),a("dd",{class:ve(l.value.state==="ok"?"ok":"ko")},C(M[l.value.state]||l.value.state),3),D[15]||(D[15]=a("dt",null,"Programme",-1)),a("dd",null,[G(C(l.value.path||"—"),1),l.value.source?(h(),b("span",hb," ("+C(A[l.value.source])+")",1)):F("",!0)]),D[16]||(D[16]=a("dt",null,"Version",-1)),a("dd",null,[G(C(l.value.version||"—"),1),l.value.patchedQt===!0?(h(),b("span",vb," avec Qt patché")):l.value.patchedQt===!1?(h(),b("span",gb," sans Qt patché")):F("",!0)]),l.value.reason?(h(),b("dt",bb,"Raison")):F("",!0),l.value.reason?(h(),b("dd",yb,C(l.value.reason),1)):F("",!0)]),l.value.state!=="ok"?(h(),b(te,{key:0},[D[18]||(D[18]=a("p",{class:"msg"},[G("labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple "),a("code",null,"apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb"),G("), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.")],-1)),a("label",wb,[D[17]||(D[17]=G("Chemin de wkhtmltopdf (wkhtmltopdfPath) ",-1)),Me(a("input",{"onUpdate:modelValue":D[2]||(D[2]=N=>c.value=N),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[yt,c.value]])])],64)):F("",!0),a("button",{class:"btn",disabled:!!r.value,onClick:E},[g(I,{name:"refresh",size:15}),G(C(r.value==="engine"?"Vérification…":"Vérifier de nouveau"),1)],8,_b)]),u.value?(h(),b("p",xb,[g(I,{name:"check",size:15}),a("span",null,C(u.value),1)])):F("",!0),d.value?(h(),b("p",kb,[g(I,{name:"warning",size:15}),a("span",null,C(d.value),1)])):F("",!0)],64)):(h(),b("section",rb,[D[9]||(D[9]=a("h1",null,"labelStudio",-1)),o.value?(h(),b("p",ab,"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.")):l.value.state!=="ok"?(h(),b("p",ub,"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.")):F("",!0)]))])]))}},Sb=Te(Cb,[["__scopeId","data-v-214efc02"]]),Mb={class:"config"},Tb={class:"bar"},$b={class:"brand"},Eb={key:0,class:"note"},Pb={class:"filters"},Ab=["value"],Lb=["value"],zb={class:"count"},Ib={key:0,class:"hint"},Rb={class:"ghead"},Ob=["onClick"],Db=["onClick"],Bb=["onUpdate:modelValue","title"],Nb=["onUpdate:modelValue"],Vb=["title"],qb={class:"src"},Fb=["onClick"],jb=["onClick"],Ub={class:"opt"},Hb={class:"opt"},Kb={class:"opt"},Wb={class:"opt"},Gb={class:"actions"},Jb=["disabled"],Qb={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let N=0;return Zl.flatMap($=>$.fields.filter(f=>!f.kind).map(f=>({key:"t_"+f.key,label:f.label,group:$.label,kind:"template",template:"demo:"+f.key,enabled:!/poids|volume|classe/.test(f.key),rank:N++,source:"default",typeCode:null})))}const s=se([]),l=se(De.templateId||"ca_objects"),i=se(""),o=se([]),r=se(!1),u=se(!1),d=se(""),c=se({singlePageEngine:"server",openMode:"iframe"});async function p(){s.value=ae?(await Ve.get("Tables")).data:t,s.value.some(N=>N.table===l.value)||(l.value=s.value[0]?.table||"ca_objects")}async function _(){r.value=!0;try{o.value=ae?(await Ve.get("Fields",{table:l.value,type:i.value||null,mode:"config"})).data.fields:n(),o.value.sort((N,$)=>N.rank-$.rank),u.value=!1}catch(N){Fe(N.message,"error")}finally{r.value=!1}}async function E(){ae&&(c.value=(await Ve.get("Settings")).data)}wt(async()=>{try{await p(),await _(),await E()}catch(N){Fe(N.message,"error")}}),je([l,i],()=>{_(),De.templateId!==l.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${l.value}`)}),je(l,()=>{i.value=""});const P=U(()=>s.value.find(N=>N.table===l.value)?.types||[]),M=U(()=>{const N=f=>String(f).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),$=new Map;for(const f of o.value)d.value&&!N(f.label+" "+f.key).includes(N(d.value))||($.has(f.group)||$.set(f.group,[]),$.get(f.group).push(f));return[...$.entries()]}),A=U(()=>o.value.filter(N=>N.enabled).length);function V(N,$){for(const f of N)f.enabled=$;u.value=!0}function B(N,$){const f=o.value.indexOf(N),m=f+$;m<0||m>=o.value.length||(o.value.splice(f,1),o.value.splice(m,0,N),o.value.forEach((w,S)=>{w.rank=S}),u.value=!0)}async function D(){try{if(ae){const N={table:l.value,type:i.value||null,fields:o.value.map(($,f)=>({key:$.key,enabled:$.enabled,rank:f,label:$.label,group:$.group,definition:$.source==="custom"?$.kind==="bundle"?{kind:"bundle",bundle:$.bundle}:{kind:"template",template:$.template,options:$.options}:null}))};o.value=(await Ve.post("FieldsSave",N)).data.fields,await Ve.post("SettingsSave",{singlePageEngine:c.value.singlePageEngine,openMode:c.value.openMode})}u.value=!1,Fe(ae?"Configuration enregistrée":"Démonstration : rien n'est enregistré")}catch(N){Fe(N.message,"error")}}return(N,$)=>(h(),b("div",Mb,[a("header",Tb,[a("span",$b,[g(I,{name:"label",size:18}),$[16]||($[16]=G("labelStudio",-1))]),$[20]||($[20]=a("span",{class:"title"},"Configuration",-1)),$[21]||($[21]=a("span",{class:"spacer"},null,-1)),a("button",{class:"link",onClick:$[0]||($[0]=f=>k(jt)("install"))},[g(I,{name:"shield",size:14}),$[17]||($[17]=G("Installation",-1))]),a("button",{class:"link",onClick:$[1]||($[1]=f=>k(jt)("print"))},[g(I,{name:"print",size:14}),$[18]||($[18]=G("Imprimer des étiquettes",-1))]),a("button",{class:"link",onClick:$[2]||($[2]=f=>k(el)())},[g(I,{name:"close",size:14}),$[19]||($[19]=G("Fermer",-1))])]),a("main",null,[k(ae)?F("",!0):(h(),b("p",Eb,[g(I,{name:"flask",size:15}),$[22]||($[22]=a("span",null,"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).",-1))])),a("section",null,[$[26]||($[26]=a("h1",null,"Champs proposés dans l'éditeur",-1)),a("div",Pb,[a("label",null,[$[23]||($[23]=G("Table ",-1)),Me(a("select",{"onUpdate:modelValue":$[3]||($[3]=f=>l.value=f),class:"select"},[(h(!0),b(te,null,be(s.value,f=>(h(),b("option",{key:f.table,value:f.table},C(f.name),9,Ab))),128))],512),[[Ht,l.value]])]),a("label",null,[$[25]||($[25]=G("Type ",-1)),Me(a("select",{"onUpdate:modelValue":$[4]||($[4]=f=>i.value=f),class:"select"},[$[24]||($[24]=a("option",{value:""},"Tous les types",-1)),(h(!0),b(te,null,be(P.value,f=>(h(),b("option",{key:f.code,value:f.code},C(f.name),9,Lb))),128))],512),[[Ht,i.value]])]),Me(a("input",{"onUpdate:modelValue":$[5]||($[5]=f=>d.value=f),class:"input search",type:"search",placeholder:"Rechercher un champ"},null,512),[[yt,d.value]]),a("span",zb,C(A.value)+" / "+C(o.value.length)+" champs proposés",1)]),$[27]||($[27]=a("p",{class:"hint"},"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.",-1)),r.value?(h(),b("div",Ib,"Chargement…")):F("",!0),(h(!0),b(te,null,be(M.value,([f,m])=>(h(),b("div",{key:f,class:"group"},[a("div",Rb,[a("strong",null,C(f),1),a("button",{class:"link small",onClick:w=>V(m,!0)},"Tout cocher",8,Ob),a("button",{class:"link small",onClick:w=>V(m,!1)},"Tout décocher",8,Db)]),(h(!0),b(te,null,be(m,w=>(h(),b("div",{key:w.key,class:ve(["row",{off:!w.enabled}])},[Me(a("input",{"onUpdate:modelValue":S=>w.enabled=S,type:"checkbox",title:w.enabled?"Proposé dans l'éditeur":"Masqué dans l'éditeur",onChange:$[6]||($[6]=S=>u.value=!0)},null,40,Bb),[[pf,w.enabled]]),Me(a("input",{"onUpdate:modelValue":S=>w.label=S,class:"input lbl",type:"text",maxlength:"255",onInput:$[7]||($[7]=S=>u.value=!0)},null,40,Nb),[[yt,w.label]]),a("code",{class:"key",title:w.kind==="template"?w.template:w.bundle},C(w.key),9,Vb),a("span",qb,C(w.source==="custom"?"ajouté":"catalogue"),1),a("button",{class:"icon-btn sm",title:"Monter",onClick:S=>B(w,-1)},[g(I,{name:"chevronUp",size:13})],8,Fb),a("button",{class:"icon-btn sm",title:"Descendre",onClick:S=>B(w,1)},[g(I,{name:"chevronDown",size:13})],8,jb)],2))),128))]))),128))]),a("section",null,[$[32]||($[32]=a("h2",null,"Réglages",-1)),a("label",Ub,[Me(a("input",{"onUpdate:modelValue":$[8]||($[8]=f=>c.value.singlePageEngine=f),type:"radio",value:"server",onChange:$[9]||($[9]=f=>u.value=!0)},null,544),[[Ts,c.value.singlePageEngine]]),$[28]||($[28]=G(" Toute impression produit un PDF sur le serveur (recommandé)",-1))]),a("label",Hb,[Me(a("input",{"onUpdate:modelValue":$[10]||($[10]=f=>c.value.singlePageEngine=f),type:"radio",value:"browser",onChange:$[11]||($[11]=f=>u.value=!0)},null,544),[[Ts,c.value.singlePageEngine]]),$[29]||($[29]=G(" Une planche seule s'imprime par le navigateur",-1))]),a("label",Kb,[Me(a("input",{"onUpdate:modelValue":$[12]||($[12]=f=>c.value.openMode=f),type:"radio",value:"iframe",onChange:$[13]||($[13]=f=>u.value=!0)},null,544),[[Ts,c.value.openMode]]),$[30]||($[30]=G(" Ouvrir labelStudio par-dessus la page de CollectiveAccess",-1))]),a("label",Wb,[Me(a("input",{"onUpdate:modelValue":$[14]||($[14]=f=>c.value.openMode=f),type:"radio",value:"tab",onChange:$[15]||($[15]=f=>u.value=!0)},null,544),[[Ts,c.value.openMode]]),$[31]||($[31]=G(" Ouvrir labelStudio dans un nouvel onglet",-1))])]),a("div",Gb,[a("button",{class:"btn primary",disabled:!u.value,onClick:D},[g(I,{name:"save",size:15}),$[33]||($[33]=G("Enregistrer",-1))],8,Jb)])])]))}},Xb=Te(Qb,[["__scopeId","data-v-c37a06f3"]]),Yb={key:0,class:"newer"},Zb={key:3,class:"boot"},ey={key:4,class:"boot err"},ty={__name:"App",setup(e){const t=U(()=>!ae||pe.ready),n=U(()=>["ok","newer"].includes(Ct.schema)&&Ct.engine==="ok");wt(async()=>{ae&&n.value?(await sp(),await xr(pe.table)):ae?pe.ready=!0:await xr(),Ks("ready",{route:De.name})});const s={print:"Imprimer des étiquettes",editor:"Éditeur d'étiquettes",config:"Configuration de labelStudio",install:"Installation de labelStudio"};return je(()=>De.name,l=>{document.title=s[l]||"Étiquettes",Ks("title",{title:document.title})},{immediate:!0}),(l,i)=>(h(),b(te,null,[k(ae)&&k(Ct).schema==="newer"?(h(),b("div",Yb,[g(I,{name:"warning",size:14}),i[0]||(i[0]=G("Version du plugin antérieure à la base : modification des modèles désactivée ",-1))])):F("",!0),k(De).name==="install"?(h(),Se(Sb,{key:1})):k(De).name==="config"?(h(),Se(Xb,{key:2})):t.value?k(pe).error&&k(ae)?(h(),b("div",ey,[g(I,{name:"warning",size:18}),G(C(k(pe).error.message),1)])):k(ps).tablet?(h(),Se(Tm,{key:5})):k(De).name==="print"?(h(),Se(nb,{key:6})):(h(),Se(w0,{key:7})):(h(),b("div",Zb,[g(I,{name:"clock",size:18}),i[1]||(i[1]=G("Préparation de la sélection…",-1))])),g(jd,{name:"toast"},{default:we(()=>[k(y).ui.toast?(h(),b("div",{key:0,class:ve(["toast",k(y).ui.toast.kind])},[g(I,{name:k(y).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),G(C(k(y).ui.toast.msg),1)],2)):F("",!0)]),_:1})],64))}},ny=Te(ty,[["__scopeId","data-v-7d491408"]]);wf(ny).mount("#app");
