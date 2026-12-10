(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ui(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ze={},Vn=[],Wt=()=>{},Er=()=>!1,ql=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Fl=e=>e.startsWith("onUpdate:"),Je=Object.assign,Hi=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Ou=Object.prototype.hasOwnProperty,Ce=(e,t)=>Ou.call(e,t),fe=Array.isArray,bn=e=>ps(e)==="[object Map]",dn=e=>ps(e)==="[object Set]",_o=e=>ps(e)==="[object Date]",ye=e=>typeof e=="function",Ne=e=>typeof e=="string",zt=e=>typeof e=="symbol",Pe=e=>e!==null&&typeof e=="object",Pr=e=>(Pe(e)||ye(e))&&ye(e.then)&&ye(e.catch),Ar=Object.prototype.toString,ps=e=>Ar.call(e),Ru=e=>ps(e).slice(8,-1),Lr=e=>ps(e)==="[object Object]",Ki=e=>Ne(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Es=Ui(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Du=1e4,jl=e=>{let t=Object.create(null),n=0;return(s=>{const l=t[s];return l!==void 0?l:(++n>Du&&(t=Object.create(null),n=1),t[s]=e(s))})},Bu=/-\w/g,At=jl(e=>e.replace(Bu,t=>t.slice(1).toUpperCase())),Nu=/\B([A-Z])/g,Mn=jl(e=>e.replace(Nu,"-$1").toLowerCase()),zr=jl(e=>e.charAt(0).toUpperCase()+e.slice(1)),ii=jl(e=>e?`on${zr(e)}`:""),Ut=(e,t)=>!Object.is(e,t),vl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ir=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Xs=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Vu=e=>{const t=Ne(e)?Number(e):NaN;return isNaN(t)?e:t};let xo;const Ul=()=>xo||(xo=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ae(e){if(fe(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],l=Ne(s)?Uu(s):Ae(s);if(l)for(const i in l)t[i]=l[i]}return t}else if(Ne(e)||Pe(e))return e}const qu=/;(?![^(]*\))/g,Fu=/:([^]+)/,ju=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Uu(e){const t={};return e.replace(ju,n=>n.startsWith("/*")?"":n).split(qu).forEach(n=>{if(n){const s=n.split(Fu);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function he(e){let t="";if(Ne(e))t=e;else if(fe(e))for(let n=0;n<e.length;n++){const s=he(e[n]);s&&(t+=s+" ")}else if(Pe(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Hu="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Ku=Ui(Hu);function Or(e){return!!e||e===""}function Wu(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=It(e[l],t[l],n);return s}function ko(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const i of e){let o=-1;for(let r=0;r<s.length;r++)if(!l[r]&&It(i,s[r],n)){o=r;break}if(o<0)return!1;l[o]=1}return!0}function Gu(e,t,n){let s=bn(e),l=bn(t);if(s||l||(s=dn(e),l=dn(t),s||l))return s&&l?ko(e,t,n):!1;const i=Object.keys(e).length,o=Object.keys(t).length;if(i!==o)return!1;for(const r in e){const u=Ce(e,r),d=Ce(t,r);if(u&&!d||!u&&d||!It(e[r],t[r],n))return!1}return So(e)===So(t)}function Co(e,t,n,s){n||(n=[new Map,new Map]);const[l,i]=n;if(l.has(e)||i.has(t))return l.get(e)===t&&i.get(t)===e;l.set(e,t),i.set(t,e);const o=s(e,t,n);return l.delete(e),i.delete(t),o}function It(e,t,n){if(e===t)return!0;let s=_o(e),l=_o(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=zt(e),l=zt(t),s||l?e===t:(s=fe(e),l=fe(t),s||l?s&&l?Co(e,t,n,Wu):!1:(s=Pe(e),l=Pe(t),s||l?!s||!l?!1:Co(e,t,n,Gu):String(e)===String(t))))}function Wi(e,t){return e.findIndex(n=>It(n,t))}function So(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?ps(e):String(e)}const Rr=e=>!!(e&&e.__v_isRef===!0),S=e=>Ne(e)?e:e==null?"":fe(e)||Pe(e)&&(e.toString===Ar||!ye(e.toString))?Rr(e)?S(e.value):JSON.stringify(e,Dr,2):String(e),Dr=(e,t)=>Rr(t)?Dr(e,t.value):bn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,l],i)=>(n[oi(s,i)+" =>"]=l,n),{})}:dn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>oi(n))}:zt(t)?oi(t):Pe(t)&&!fe(t)&&!Lr(t)?String(t):t,oi=(e,t="")=>{var n;return zt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class Br{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&We&&(We.active?(this.parent=We,this.index=(We.scopes||(We.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=We;try{return We=this,t()}finally{We=n}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){if(this._on>0&&--this._on===0){if(We===this)We=this.prevScope;else{let t=We;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(n=0,s=l.length;n<s;n++)l[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Nr(){return We}function Ju(e,t=!1){We&&(We.active?We.cleanups.push(e):e())}let Re;const ri=new WeakSet;class Vr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&(We.active?We.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ri.has(this)&&(ri.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Fr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Mo(this),jr(this);const t=Re,n=Lt;Re=this,Lt=!0;try{return this.fn()}finally{Ur(this),Re=t,Lt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Qi(t);this.deps=this.depsTail=void 0,Mo(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ri.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ti(this)&&this.run()}get dirty(){return Ti(this)}}let qr=0,Ps,As;function Fr(e,t=!1){if(e.flags|=8,t){e.next=As,As=e;return}e.next=Ps,Ps=e}function Gi(){qr++}function Ji(){if(--qr>0)return;if(As){let t=As;for(As=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Ps;){let t=Ps;for(Ps=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function jr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ur(e){let t,n=e.depsTail,s=n;for(;s;){const l=s.prevDep;s.version===-1?(s===n&&(n=l),Qi(s),Qu(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=n}function Ti(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Hr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Hr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Rs)||(e.globalVersion=Rs,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ti(e))))return;e.flags|=2;const t=e.dep,n=Re,s=Lt;Re=e,Lt=!0;try{jr(e);const l=e.fn(e._value);(t.version===0||Ut(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{Re=n,Lt=s,Ur(e),e.flags&=-3}}function Qi(e,t=!1){const{dep:n,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Qi(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Qu(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Lt=!0;const Kr=[];function Gt(){Kr.push(Lt),Lt=!1}function Jt(){const e=Kr.pop();Lt=e===void 0?!0:e}function Mo(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Re;Re=void 0;try{t()}finally{Re=n}}}let Rs=0;class Xu{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Xi{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Re||!Lt||Re===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Re)n=this.activeLink=new Xu(Re,this),Re.deps?(n.prevDep=Re.depsTail,Re.depsTail.nextDep=n,Re.depsTail=n):Re.deps=Re.depsTail=n,Wr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Re.depsTail,n.nextDep=void 0,Re.depsTail.nextDep=n,Re.depsTail=n,Re.deps===n&&(Re.deps=s)}return n}trigger(t){this.version++,Rs++,this.notify(t)}notify(t){Gi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Ji()}}}function Wr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Wr(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const $i=new WeakMap,qn=Symbol(""),Ei=Symbol(""),ns=Symbol("");function Ze(e,t,n){if(Lt&&Re){let s=$i.get(e);s||$i.set(e,s=new Map);let l=s.get(n);l||(s.set(n,l=new Xi),l.map=s,l.key=n),l.track()}}function nn(e,t,n,s,l,i){const o=$i.get(e);if(!o){Rs++;return}const r=u=>{u&&u.trigger()};if(Gi(),t==="clear")o.forEach(r);else{const u=fe(e),d=u&&Ki(n);if(u&&n==="length"){const c=Number(s);o.forEach((f,C)=>{(C==="length"||C===ns||!zt(C)&&C>=c)&&r(f)})}else switch((n!==void 0||o.has(void 0))&&r(o.get(n)),d&&r(o.get(ns)),t){case"add":u?d&&r(o.get("length")):(r(o.get(qn)),bn(e)&&r(o.get(Ei)));break;case"delete":u||(r(o.get(qn)),bn(e)&&r(o.get(Ei)));break;case"set":bn(e)&&r(o.get(qn));break}}Ji()}function Jn(e){const t=ke(e);return t===e||(Ze(t,"iterate",ns),gt(e))?t:Ot(e)?ln(e)?t.map(n=>_n(bt(n))):t.map(_n):t.map(bt)}function Hl(e){return Ze(e=ke(e),"iterate",ns),e}const Yu=e=>_n(bt(e));function en(e){return Ot(e)?ln(e)?Yu:_n:bt}const Zu={__proto__:null,[Symbol.iterator](){return ai(this,Symbol.iterator,en(this))},concat(...e){return Jn(this).concat(...e.map(t=>fe(t)?Jn(t):t))},entries(){const e=en(this);return ai(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Xt(this,"every",e,t,void 0,arguments)},filter(e,t){return Xt(this,"filter",e,t,n=>n.map(en(this)),arguments)},find(e,t){return Xt(this,"find",e,t,n=>en(this)(n),arguments)},findIndex(e,t){return Xt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Xt(this,"findLast",e,t,n=>en(this)(n),arguments)},findLastIndex(e,t){return Xt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Xt(this,"forEach",e,t,void 0,arguments)},includes(...e){return ui(this,"includes",e)},indexOf(...e){return ui(this,"indexOf",e)},join(e){return Jn(this).join(e)},lastIndexOf(...e){return ui(this,"lastIndexOf",e)},map(e,t){return Xt(this,"map",e,t,void 0,arguments)},pop(){return bs(this,"pop")},push(...e){return bs(this,"push",e)},reduce(e,...t){return $o(this,"reduce",e,t)},reduceRight(e,...t){return $o(this,"reduceRight",e,t)},shift(){return bs(this,"shift")},some(e,t){return Xt(this,"some",e,t,void 0,arguments)},splice(...e){return bs(this,"splice",e)},toReversed(){return Jn(this).toReversed()},toSorted(e){return Jn(this).toSorted(e)},toSpliced(...e){return Jn(this).toSpliced(...e)},unshift(...e){return bs(this,"unshift",e)},values(){return ai(this,"values",en(this))}};function ai(e,t,n){const s=Hl(e),l=s[t],i=l.call(s);if(s!==e&&!gt(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>To(i.next(),n),l!==Gr[t]&&Object.defineProperties(o,{return:{get(){const r=i.return;return typeof r=="function"?r.bind(i):r}},throw:{get(){const r=i.throw;return typeof r=="function"?r.bind(i):r}}}),o}i._next=i.next,i.next=()=>To(i._next(),n)}return i}function To(e,t){return e.done||(e.value=t(e.value)),e}const Gr=Array.prototype;function Xt(e,t,n,s,l,i){const o=Hl(e),r=o!==e&&!gt(e),u=o[t];if(u!==Gr[t]){const f=u.apply(e,i);return r?bt(f):f}let d=n;if(o!==e)if(r){const f=en(e);d=function(C,L){return n.call(this,f(C),L,e)}}else n.length>2&&(d=function(f,C){return n.call(this,f,C,e)});const c=u.call(o,d,s);return r&&l?l(c):c}function $o(e,t,n,s){const l=Hl(e),i=l!==e&&!gt(e);let o=n,r=!1;if(l!==e)if(i){const d=en(e);r=s.length===0,o=function(c,f,C){return r&&(r=!1,c=d(c)),n.call(this,c,d(f),C,e)}}else n.length>3&&(o=function(d,c,f){return n.call(this,d,c,f,e)});const u=l[t](o,...s);return r?en(e)(u):u}function ui(e,t,n){const s=ke(e);Ze(s,"iterate",ns);const l=s[t](...n);return(l===-1||l===!1)&&eo(n[0])?(n[0]=ke(n[0]),s[t](...n)):l}function bs(e,t,n=[]){Gt(),Gi();const s=ke(e)[t].apply(e,n);return Ji(),Jt(),s}const ec=Ui("__proto__,__v_isRef,__isVue"),Jr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(zt));function tc(e){zt(e)||(e=String(e));const t=ke(this);return Ze(t,"has",e),t.hasOwnProperty(e)}class Qr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const l=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!l;if(n==="__v_isReadonly")return l;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(l?i?dc:ea:i?Zr:Yr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const o=fe(t);if(!l){let u;if(o&&(u=Zu[n]))return u;if(n==="hasOwnProperty")return tc}const r=Reflect.get(t,n,tt(t)?t:s);if((zt(n)?Jr.has(n):ec(n))||(l||Ze(t,"get",n),i))return r;if(tt(r)){const u=o&&Ki(n)?r:r.value;return l&&Pe(u)?Ai(u):u}return Pe(r)?l?Ai(r):it(r):r}}class Xr extends Qr{constructor(t=!1){super(!1,t)}set(t,n,s,l){let i=t[n];const o=fe(t)&&Ki(n);if(!this._isShallow){const d=Ot(i);if(!gt(s)&&!Ot(s)&&(i=ke(i),s=ke(s)),!o&&tt(i)&&!tt(s))return d||(i.value=s),!0}const r=o?Number(n)<t.length:Ce(t,n),u=Reflect.set(t,n,s,tt(t)?t:l);return t===ke(l)&&u&&(r?Ut(s,i)&&nn(t,"set",n,s):nn(t,"add",n,s)),u}deleteProperty(t,n){const s=Ce(t,n);t[n];const l=Reflect.deleteProperty(t,n);return l&&s&&nn(t,"delete",n,void 0),l}has(t,n){const s=Reflect.has(t,n);return(!zt(n)||!Jr.has(n))&&Ze(t,"has",n),s}ownKeys(t){return Ze(t,"iterate",fe(t)?"length":qn),Reflect.ownKeys(t)}}class nc extends Qr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const sc=new Xr,lc=new nc,ic=new Xr(!0);const Pi=e=>e,ol=e=>Reflect.getPrototypeOf(e);function oc(e,t,n){return function(...s){const l=this.__v_raw,i=ke(l),o=bn(i),r=e==="entries"||e===Symbol.iterator&&o,u=e==="keys"&&o,d=l[e](...s),c=n?Pi:t?_n:bt;return!t&&Ze(i,"iterate",u?Ei:qn),Je(Object.create(d),{next(){const{value:f,done:C}=d.next();return C?{value:f,done:C}:{value:r?[c(f[0]),c(f[1])]:c(f),done:C}}})}}function rl(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function rc(e,t){const n={get(l){const i=this.__v_raw,o=ke(i),r=ke(l);e||(Ut(l,r)&&Ze(o,"get",l),Ze(o,"get",r));const{has:u}=ol(o),d=t?Pi:e?_n:bt;if(u.call(o,l))return d(i.get(l));if(u.call(o,r))return d(i.get(r));i!==o&&i.get(l)},get size(){const l=this.__v_raw;return!e&&Ze(ke(l),"iterate",qn),l.size},has(l){const i=this.__v_raw,o=ke(i),r=ke(l);return e||(Ut(l,r)&&Ze(o,"has",l),Ze(o,"has",r)),l===r?i.has(l):i.has(l)||i.has(r)},forEach(l,i){const o=this,r=o.__v_raw,u=ke(r),d=t?Pi:e?_n:bt;return!e&&Ze(u,"iterate",qn),r.forEach((c,f)=>l.call(i,d(c),d(f),o))}};return Je(n,e?{add:rl("add"),set:rl("set"),delete:rl("delete"),clear:rl("clear")}:{add(l){const i=ke(this),o=ol(i),r=ke(l),u=!t&&!gt(l)&&!Ot(l)?r:l;return o.has.call(i,u)||Ut(l,u)&&o.has.call(i,l)||Ut(r,u)&&o.has.call(i,r)||(i.add(u),nn(i,"add",u,u)),this},set(l,i){!t&&!gt(i)&&!Ot(i)&&(i=ke(i));const o=ke(this),{has:r,get:u}=ol(o);let d=r.call(o,l);d||(l=ke(l),d=r.call(o,l));const c=u.call(o,l);return o.set(l,i),d?Ut(i,c)&&nn(o,"set",l,i):nn(o,"add",l,i),this},delete(l){const i=ke(this),{has:o,get:r}=ol(i);let u=o.call(i,l);u||(l=ke(l),u=o.call(i,l)),r&&r.call(i,l);const d=i.delete(l);return u&&nn(i,"delete",l,void 0),d},clear(){const l=ke(this),i=l.size!==0,o=l.clear();return i&&nn(l,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=oc(l,e,t)}),n}function Yi(e,t){const n=rc(e,t);return(s,l,i)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(Ce(n,l)&&l in s?n:s,l,i)}const ac={get:Yi(!1,!1)},uc={get:Yi(!1,!0)},cc={get:Yi(!0,!1)};const Yr=new WeakMap,Zr=new WeakMap,ea=new WeakMap,dc=new WeakMap;function fc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function it(e){return Ot(e)?e:Zi(e,!1,sc,ac,Yr)}function pc(e){return Zi(e,!1,ic,uc,Zr)}function Ai(e){return Zi(e,!0,lc,cc,ea)}function Zi(e,t,n,s,l){if(!Pe(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=l.get(e);if(i)return i;const o=fc(Ru(e));if(o===0)return e;const r=new Proxy(e,o===2?s:n);return l.set(e,r),r}function ln(e){return Ot(e)?ln(e.__v_raw):!!(e&&e.__v_isReactive)}function Ot(e){return!!(e&&e.__v_isReadonly)}function gt(e){return!!(e&&e.__v_isShallow)}function eo(e){return e?!!e.__v_raw:!1}function ke(e){const t=e&&e.__v_raw;return t?ke(t):e}function mc(e){return!Ce(e,"__v_skip")&&Object.isExtensible(e)&&Ir(e,"__v_skip",!0),e}const bt=e=>Pe(e)?it(e):e,_n=e=>Pe(e)?Ai(e):e;function tt(e){return e?e.__v_isRef===!0:!1}function se(e){return hc(e,!1)}function hc(e,t){return tt(e)?e:new vc(e,t)}class vc{constructor(t,n){this.dep=new Xi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:ke(t),this._value=n?t:bt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||gt(t)||Ot(t);t=s?t:ke(t),Ut(t,n)&&(this._rawValue=t,this._value=s?t:bt(t),this.dep.trigger())}}function T(e){return tt(e)?e.value:e}const gc={get:(e,t,n)=>t==="__v_raw"?e:T(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const l=e[t];return tt(l)&&!tt(n)?(l.value=n,!0):Reflect.set(e,t,n,s)}};function ta(e){return ln(e)?e:new Proxy(e,gc)}class bc{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Xi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Rs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Re!==this)return Fr(this,!0),!0}get value(){const t=this.dep.track();return Hr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function yc(e,t,n=!1){let s,l;return ye(e)?s=e:(s=e.get,l=e.set),new bc(s,l,n)}const al={},kl=new WeakMap;let Rn;function wc(e,t=!1,n=Rn){if(n){let s=kl.get(n);s||kl.set(n,s=[]),s.push(e)}}function _c(e,t,n=ze){const{immediate:s,deep:l,once:i,scheduler:o,augmentJob:r,call:u,onStop:d}=n,c=_=>l?_:gt(_)||l===!1||l===0?Vt(_,1):Vt(_);let f,C,L,A,M=!1,z=!1;if(tt(e)?(C=()=>e.value,M=gt(e)):ln(e)?(C=()=>c(e),M=!0):fe(e)?(z=!0,M=e.some(_=>ln(_)||gt(_)),C=()=>e.map(_=>{if(tt(_))return _.value;if(ln(_))return c(_);if(ye(_))return u?u(_,2):_()})):ye(e)?t?C=u?()=>u(e,2):e:C=()=>{if(L){Gt();try{L()}finally{Jt()}}const _=Rn;Rn=f;try{return u?u(e,3,[A]):e(A)}finally{Rn=_}}:C=Wt,t&&l){const _=C,y=l===!0?1/0:l;C=()=>Vt(_(),z?y+1:y)}const V=Nr(),R=()=>{f.stop(),V&&V.active&&Hi(V.effects,f)};let p=!1;if(i&&t){const _=t;t=(...y)=>{p=!0;try{return _(...y)}finally{R()}}}let v=z?new Array(e.length).fill(al):al;const P=_=>{if(!(p||!(f.flags&1)||!f.dirty&&!_))if(t){const y=f.run();if(_||l||M||(z?y.some((x,E)=>Ut(x,v[E])):Ut(y,v))){const x=Rn;Gt();try{L&&L(),Rn=f;const E=[y,v===al?void 0:z&&v[0]===al?[]:v,A];v=y,u?u(t,3,E):t(...E)}finally{Rn=x,Jt()}}}else f.run()};return r&&r(P),f=new Vr(C),f.scheduler=o?()=>o(P,!1):P,A=_=>wc(_,!1,f),L=f.onStop=()=>{const _=kl.get(f);if(_){if(u)u(_,4);else for(const y of _)y();kl.delete(f)}},d&&(f.onStop=()=>{L(),d()}),t?s?P(!0):v=f.run():o?o(P.bind(null,!0),!0):f.run(),R.pause=f.pause.bind(f),R.resume=f.resume.bind(f),R.stop=R,R}function Vt(e,t=1/0,n){if(t<=0||!Pe(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,tt(e))Vt(e.value,t,n);else if(fe(e))if(ln(e)&&!Ot(e)&&!gt(e)){const s=ke(e);Ze(s,"iterate",ns);for(let l=0;l<s.length;l++){const i=s[l];Vt(tt(i)?i:bt(i),t,n)}}else for(let s=0;s<e.length;s++)Vt(e[s],t,n);else if(dn(e)||bn(e))e.forEach(s=>{Vt(s,t,n)});else if(Lr(e)){for(const l in e)Vt(e[l],t,n);const s=ke(e);for(const l of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,l)&&Vt(e[l],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ys(e,t,n,s){try{return s?e(...s):e()}catch(l){Kl(l,t,n)}}function St(e,t,n,s){if(ye(e)){const l=Ys(e,t,n,s);return l&&Pr(l)&&l.catch(i=>{Kl(i,t,n,void 0,!0)}),l}if(fe(e)){const l=[];for(let i=0;i<e.length;i++)l.push(St(e[i],t,n,s));return l}}function Kl(e,t,n,s=!0,l=!1){const i=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||ze;if(t){let u=t.parent;const d=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;u;){const f=u.ec;if(f&&!u.isUnmounted&&(!l||u.scope.active)){for(let C=0;C<f.length;C++)if(f[C](e,d,c)===!1)return}u=u.parent}if(o){Gt(),Ys(o,null,10,[e,d,c]),Jt();return}}xc(e,n,i,s,r)}function xc(e,t,n,s=!0,l=!1){if(l)throw e;console.error(e)}const rt=[];let $t=-1;const qt=[];let vn=null,Qn=0;const na=Promise.resolve();let Cl=null;function yn(e){const t=Cl||na;return e?t.then(this?e.bind(this):e):t}function kc(e){let t=$t+1,n=rt.length;for(;t<n;){const s=t+n>>>1,l=rt[s],i=Ds(l);i<e||i===e&&l.flags&2?t=s+1:n=s}return t}function Wl(e){if(!(e.flags&1)){const t=Ds(e),n=rt[rt.length-1];!n||!(e.flags&2)&&t>=Ds(n)?rt.push(e):rt.splice(kc(t),0,e),e.flags|=1,sa()}}function sa(){Cl||(Cl=na.then(oa))}function Cc(e){if(!fe(e))vn&&e.id===-1?vn.splice(Qn+1,0,e):e.flags&1||(qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)qt.push(e[t]);sa()}function la(e,t,n,s=$t+1){for(;s<rt.length;s++){const l=rt[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;rt.splice(s,1),s=e?s-1:$t,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function ia(e,t,n=0){if(qt.length){let s=qt,l=0;if(t){s=[];for(let o=0;o<qt.length;o++){const r=qt[o];(r.i!==void 0?!r.i||r.i.uid<n:t.has(r))?qt[l++]=r:s.push(r)}}const i=[...new Set(s)].sort((o,r)=>Ds(o)-Ds(r));if(qt.length=l,vn){for(let o=0;o<i.length;o++)vn.push(i[o]);return}for(vn=i,Qn=0;Qn<vn.length;Qn++){const o=vn[Qn];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}vn=null,Qn=0}}let ci=!1;function Sc(e,t){if(ci){e();return}const n=t===void 0?void 0:new Set(qt);e(),ci=!0;try{la(void 0,t),ia(void 0,n,t)}finally{ci=!1}}const Ds=e=>e.id==null?e.flags&2?-1:1/0:e.id;function oa(e){try{for($t=0;$t<rt.length;$t++){const t=rt[$t];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Ys(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;$t<rt.length;$t++){const t=rt[$t];t&&(t.flags&=-2)}$t=-1,rt.length=0,ia(),Cl=null,(rt.length||qt.length)&&oa()}}let lt=null,ra=null;function Sl(e){const t=lt;return lt=e,ra=e&&e.type.__scopeId||null,t}function we(e,t=lt,n){if(!t||e._n)return e;const s=(...l)=>{s._d&&El(-1);const i=Sl(t),o=on.length;let r;try{r=e(...l)}finally{for(let u=on.length;u>o;u--)io();Sl(i),s._d&&El(1)}return r};return s._n=!0,s._c=!0,s._d=!0,s}function Me(e,t){if(lt===null)return e;const n=Yl(lt),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[i,o,r,u=ze]=t[l];i&&(ye(i)&&(i={mounted:i,updated:i}),i.deep&&Vt(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:r,modifiers:u}))}return e}function Pn(e,t,n,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const r=t&&t._mount;r&&(r._latest=e,e._mount=r)}else if(s==="mounted"){const r=e._latest;e._mount=e._latest=void 0,r&&(l=r,r._mount=void 0)}const i=l.dirs,o=t&&t.dirs;for(let r=0;r<i.length;r++){let u=i[r];o?u.oldValue=o[r].value:s==="mounted"&&u.oldValue!==void 0&&(u=Je({},u,{oldValue:void 0}));let d=u.dir[s];d&&(Gt(),St(d,n,8,[e.el,u,l,t]),Jt())}}function Mc(e,t){if(at){let n=at.provides;const s=at.parent&&at.parent.provides;s===n&&(n=at.provides=Object.create(s)),n[e]=t}}function gl(e,t,n=!1){const s=Ra();if(s||ts){let l=ts?ts._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return n&&ye(t)?t.call(s&&s.proxy):t}}const Tc=Symbol.for("v-scx"),$c=()=>gl(Tc);function Ec(e,t){return to(e,null,t)}function Fe(e,t,n){return to(e,t,n)}function to(e,t,n=ze){const{immediate:s,deep:l,flush:i,once:o}=n,r=Je({},n),u=t&&s||!t&&i!=="post";let d;if(Fs){if(i==="sync"){const A=$c();d=A.__watcherHandles||(A.__watcherHandles=[])}else if(!u){const A=()=>{};return A.stop=Wt,A.resume=Wt,A.pause=Wt,A}}let c=at,f;if(c&&Nr()!==c.scope)if(c.scope.active){const A=c.scope.run(()=>new Br);A.run(()=>Ju(()=>Promise.resolve().then(()=>{c=null,f&&(f.i=null)}))),r.onStop=()=>A.stop()}else c=null;r.call=(A,M,z)=>St(A,c,M,z);let C=!1;i==="post"?r.scheduler=A=>{A.i=c,nt(A,c&&c.suspense)}:i!=="sync"&&(C=!0,r.scheduler=(A,M)=>{M?A():Wl(A)}),r.augmentJob=A=>{f=A,t&&(A.flags|=4),C&&(A.flags|=2,c&&(A.id=c.uid,A.i=c))};const L=_c(e,t,r);return Fs&&(d?d.push(L):u&&L()),L}function Pc(e,t,n){const s=this.proxy,l=Ne(e)?e.includes(".")?aa(s,e):()=>s[e]:e.bind(s,s);let i;ye(t)?i=t:(i=t.handler,n=t);const o=Zs(this),r=to(l,i.bind(s),n);return o(),r}function aa(e,t){const n=t.split(".");return()=>{let s=e;for(let l=0;l<n.length&&s;l++)s=s[n[l]];return s}}const hn=new WeakMap,ua=Symbol("_vte"),Gl=e=>e.__isTeleport,Bn=e=>e&&(e.disabled||e.disabled===""),Ac=e=>e&&(e.defer||e.defer===""),Eo=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Po=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Li=(e,t)=>{const n=e&&e.to;return Ne(n)?t?t(n):null:n},Lc={name:"Teleport",__isTeleport:!0,process(e,t,n,s,l,i,o,r,u,d){const{mc:c,pc:f,pbc:C,o:{insert:L,querySelector:A,createText:M,createComment:z,parentNode:V}}=d,R=Bn(t.props);let{dynamicChildren:p}=t;const v=(y,x,E)=>{y.shapeFlag&16&&c(y.children,x,E,l,i,o,r,u)},P=(y=t)=>{const x=Bn(y.props),E=y.target=Li(y.props,A),N=zi(E,y,M,L);E&&(o!=="svg"&&Eo(E)?o="svg":o!=="mathml"&&Po(E)&&(o="mathml"),l&&l.isCE&&(l.ce._teleportTargets||(l.ce._teleportTargets=new Set)).add(E),x||(v(y,E,N),ks(y,!1)))},_=y=>{const x=()=>{if(hn.get(y)===x){if(hn.delete(y),Bn(y.props)){const E=V(y.el)||n;v(y,E,y.anchor),ks(y,!0)}P(y)}};hn.set(y,x),nt(x,i)};if(e==null){const y=t.el=M(""),x=t.anchor=M("");if(L(y,n,s),L(x,n,s),Ac(t.props)||i&&i.pendingBranch){_(t);return}R&&(v(t,n,x),ks(t,!0)),P()}else{t.el=e.el;const y=t.anchor=e.anchor,x=hn.get(e);if(x){x.flags|=8,hn.delete(e),_(t);return}t.targetStart=e.targetStart;const E=t.target=e.target,N=t.targetAnchor=e.targetAnchor,Y=Bn(e.props),q=Y?n:E,ue=Y?y:N;if(o==="svg"||Eo(E)?o="svg":(o==="mathml"||Po(E))&&(o="mathml"),p?(C(e.dynamicChildren,p,q,l,i,o,r),lo(e,t,!0)):u||f(e,t,q,ue,l,i,o,r,!1),R)Y?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):ul(t,n,y,d,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const _e=Li(t.props,A);_e&&(t.target=_e,ul(t,_e,null,d,0))}else Y&&ul(t,E,N,d,1);ks(t,R)}},remove(e,t,n,{um:s,o:{remove:l}},i){const{shapeFlag:o,children:r,anchor:u,targetStart:d,targetAnchor:c,target:f,props:C}=e,L=Bn(C),A=i||!L,M=hn.get(e);if(M&&(M.flags|=8,hn.delete(e)),f&&(l(d),l(c)),i&&l(u),!M&&(L||f)&&o&16)for(let z=0;z<r.length;z++){const V=r[z];s(V,t,n,A,!!V.dynamicChildren)}},move:ul,hydrate:zc};function ul(e,t,n,{o:{insert:s},m:l},i=2){i===0&&(e.targetStart&&s(e.targetStart,t,n),s(e.targetAnchor,t,n),n=e.targetAnchor);const{el:o,anchor:r,shapeFlag:u,children:d,props:c}=e,f=i===2;if(f&&s(o,t,n),!hn.has(e)&&(!f||Bn(c))&&u&16)for(let C=0;C<d.length;C++)l(d[C],t,n,2);f&&s(r,t,n)}function zc(e,t,n,s,l,i,{o:{nextSibling:o,parentNode:r,querySelector:u,insert:d,createText:c}},f){function C(z,V){let R=V;for(;R;){if(R&&R.nodeType===8){if(R.data==="teleport start anchor")t.targetStart=R;else if(R.data==="teleport anchor"){t.targetAnchor=R,z._lpa=t.targetAnchor&&o(t.targetAnchor);break}}R=o(R)}}function L(z,V){V.anchor=f(o(z),V,r(z),n,s,l,i)}const A=t.target=Li(t.props,u),M=Bn(t.props);if(A){const z=A._lpa||A.firstChild;if(t.shapeFlag&16)if(M)C(A,z),L(e,t),t.targetAnchor||zi(A,t,c,d,r(e)===A?e:null);else{t.anchor=o(e),C(A,z);const V=!!t.targetAnchor;V||zi(A,t,c,d),f(V?z&&o(z):null,t,A,n,s,l,i,t.targetAnchor)}ks(t,M)}else M&&t.shapeFlag&16&&(L(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}const Ic=Lc;function ks(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function zi(e,t,n,s,l=null){const i=t.targetStart=n(""),o=t.targetAnchor=n("");return i[ua]=o,e&&(s(i,e,l),s(o,e,l)),o}const ft=Symbol("_leaveCb"),ys=Symbol("_enterCb");function Oc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return wt(()=>{e.isMounted=!0}),Mt(()=>{e.isUnmounting=!0}),e}const _t=[Function,Array],ca={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_t,onEnter:_t,onAfterEnter:_t,onEnterCancelled:_t,onBeforeLeave:_t,onLeave:_t,onAfterLeave:_t,onLeaveCancelled:_t,onBeforeAppear:_t,onAppear:_t,onAfterAppear:_t,onAppearCancelled:_t},Rc={name:"BaseTransition",props:ca,setup(e,{slots:t}){const n=Ra(),s=Oc();return()=>{const l=t.default&&pa(t.default(),!0),i=l&&l.length?da(l):n.subTree?F():void 0;if(!i)return;const o=ke(e),{mode:r}=o;if(s.isLeaving)return di(i);const u=Ml(i);if(!u)return di(i);const d=Ii(u,o,s,n);u.type!==et&&Fn(u,d);let c=n.subTree&&Ml(n.subTree);if(c&&c.type!==et&&!Nn(c,u)&&Bs(n.subTree)){let f=Ii(c,o,s,n);if(Fn(c,f),r==="out-in"&&u.type!==et)return s.isLeaving=!0,f.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const C=()=>{n.job.flags&8||n.update()};C.i=n,Wl(C)}else n.update();delete f.afterLeave,c=void 0},di(i);r==="in-out"&&u.type!==et?f.delayLeave=(C,L,A)=>{const M=fa(s,c);M[String(c.key)]=c,C[ft]=()=>{L(),C[ft]=void 0,delete d.delayedLeave,delete f.delayLeave,c=void 0},d.delayedLeave=()=>{A(),delete d.delayedLeave,delete f.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return i}}};function da(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==et){t=n;break}}return t}const Dc=Rc;function fa(e,t){const{leavingVNodes:n}=e;let s=n.get(t.type);return s||(s=Object.create(null),n.set(t.type,s)),s}function Ii(e,t,n,s){const{appear:l,mode:i,persisted:o=!1,onBeforeEnter:r,onEnter:u,onAfterEnter:d,onEnterCancelled:c,onBeforeLeave:f,onLeave:C,onAfterLeave:L,onLeaveCancelled:A,onBeforeAppear:M,onAppear:z,onAfterAppear:V,onAppearCancelled:R}=t,p=String(e.key),v=fa(n,e),P=(x,E)=>{x&&St(x,s,9,E)},_=(x,E)=>{const N=E[1];P(x,E),fe(x)?x.every(Y=>Y.length<=1)&&N():x.length<=1&&N()},y={mode:i,persisted:o,beforeEnter(x){let E=r;if(!n.isMounted)if(l)E=M||r;else return;x[ft]&&x[ft](!0);const N=v[p];if(N&&Nn(e,N)){let Y=N.el[ft];if(!Y){const q=Bs(N);Y=q&&q.el[ft]}Y&&Y()}P(E,[x])},enter(x){if(x[ft]){y.delayedLeave&&y.delayedLeave();return}let E=u,N=d,Y=c;if(!n.isMounted)if(l)E=z||u,N=V||d,Y=R||c;else return;let q=!1;x[ys]=_e=>{q||(q=!0,_e?P(Y,[x]):P(N,[x]),y.delayedLeave&&y.delayedLeave(),x[ys]=void 0)};const ue=x[ys].bind(null,!1);E?_(E,[x,ue]):ue()},leave(x,E){const N=String(e.key);if(x[ys]&&x[ys](!0),n.isUnmounting)return E();P(f,[x]);let Y=!1;x[ft]=ue=>{Y||(Y=!0,E(),ue?P(A,[x]):P(L,[x]),x[ft]=void 0,v[N]===e&&delete v[N])};const q=x[ft].bind(null,!1);v[N]=e,C?_(C,[x,q]):q()},clone(x){const E=Ii(x,t,n,s);return E.afterLeave=()=>{y.afterLeave&&y.afterLeave()},E.delayLeave=(N,Y,q)=>{y.delayLeave?y.delayLeave(N,Y,q):q()},E.delayedLeave=()=>{y.delayedLeave&&y.delayedLeave()},E}};return y}function di(e){if(Jl(e))return e=xn(e),e.children=null,e}function Ml(e){if(!Jl(e))return Gl(e.type)&&e.children?da(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ye(n.default))return n.default()}}function Fn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Fn(Gl(n.type)&&Ml(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&Fn(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===te&&fe(e.children)){const n=_a(e.children,!1);n&&Fn(n,t)}}function pa(e,t=!1,n){let s=[],l=0;for(let i=0;i<e.length;i++){let o=e[i];const r=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===te?(o.patchFlag&128&&l++,s=s.concat(pa(o.children,t,r))):(t||o.type!==et)&&s.push(r!=null?xn(o,{key:r}):o)}if(l>1)for(let i=0;i<s.length;i++)s[i].patchFlag=-2;return s}function Bs(e){if(e.component)return Bs(e.component.subTree);if(e.type===te){const t=fe(e.children)&&_a(e.children,!1);return t?Bs(t):void 0}if(e.type!==et)return e}function ma(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ao(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Tl=new WeakMap;function Ls(e,t,n,s,l=!1){if(fe(e)){e.forEach((M,z)=>Ls(M,t&&(fe(t)?t[z]:t),n,s,l));return}if(es(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ls(e,t,n,s.component.subTree);return}const i=s.shapeFlag&4?Yl(s.component):s.el,o=l?null:i,{i:r,r:u}=e,d=t&&t.r,c=r.refs===ze?r.refs={}:r.refs,f=r.setupState,C=ke(f),L=f===ze?Er:M=>Ao(c,M)?!1:Ce(C,M),A=(M,z)=>!(z&&Ao(c,z));if(d!=null&&d!==u){if(Lo(t),Ne(d))c[d]=null,L(d)&&(f[d]=null);else if(tt(d)){const M=t;A(d,M.k)&&(d.value=null),M.k&&(c[M.k]=null)}}if(ye(u))Ys(u,r,12,[o,c]);else{const M=Ne(u),z=tt(u);if(M||z){const V=()=>{if(e.f){const R=M?L(u)?f[u]:c[u]:A()||!e.k?u.value:c[e.k];if(l)fe(R)&&Hi(R,i);else if(fe(R))R.includes(i)||R.push(i);else if(M)c[u]=[i],L(u)&&(f[u]=c[u]);else{const p=[i];A(u,e.k)&&(u.value=p),e.k&&(c[e.k]=p)}}else M?(c[u]=o,L(u)&&(f[u]=o)):z&&(A(u,e.k)&&(u.value=o),e.k&&(c[e.k]=o))};if(o){const R=()=>{V(),Tl.delete(e)};R.id=-1,Tl.set(e,R),nt(R,n)}else Lo(e),V()}}}function Lo(e){const t=Tl.get(e);t&&(t.flags|=8,Tl.delete(e))}Ul().requestIdleCallback;Ul().cancelIdleCallback;const es=e=>!!e.type.__asyncLoader,Jl=e=>e.type.__isKeepAlive;function Bc(e,t){ha(e,"a",t)}function Nc(e,t){ha(e,"da",t)}function ha(e,t,n=at){const s=e.__wdc||(e.__wdc=()=>{let l=n;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(Ns(t,s,n),n){let l=n.parent;for(;l&&l.parent;)Jl(l.parent.vnode)&&Vc(s,t,n,l),l=l.parent}}function Vc(e,t,n,s){const l=Ns(t,e,s,!0),i=Ns("um",()=>Hi(s[t],l),n);i.flags=16}function Ns(e,t,n=at,s=!1){if(n){const l=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{Gt();const r=Zs(n),u=St(t,n,e,o);return r(),Jt(),u});return s?l.unshift(i):l.push(i),i}}const fn=e=>(t,n=at)=>{(!Fs||e==="sp")&&Ns(e,(...s)=>t(...s),n)},qc=fn("bm"),wt=fn("m"),Fc=fn("bu"),jc=fn("u"),Mt=fn("bum"),Uc=fn("um"),Hc=fn("sp"),Kc=fn("rtg"),Wc=fn("rtc");function Gc(e,t=at){Ns("ec",e,t)}const Jc=Symbol.for("v-ndc");function be(e,t,n,s){let l;const i=n,o=fe(e);if(o||Ne(e)){const r=o&&ln(e);let u=!1,d=!1;r&&(u=!gt(e),d=Ot(e),e=Hl(e)),l=new Array(e.length);for(let c=0,f=e.length;c<f;c++)l[c]=t(u?d?_n(bt(e[c])):bt(e[c]):e[c],c,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let r=0;r<e;r++)l[r]=t(r+1,r,void 0,i)}else if(Pe(e))if(e[Symbol.iterator])l=Array.from(e,(r,u)=>t(r,u,void 0,i));else{const r=Object.keys(e);l=new Array(r.length);for(let u=0,d=r.length;u<d;u++){const c=r[u];l[u]=t(e[c],c,u,i)}}else l=[];return l}function ss(e,t,n,s,l,i){if(n==null&&(n={}),lt.ce||lt.parent&&es(lt.parent)&&lt.parent.ce){const d=n,c=Object.keys(d).length>0;return t!=="default"&&(d.name=t),m(),Se(te,null,[g("slot",d,s&&s())],c?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);const r=on.length;m();let u;try{const d=o&&va(o(n)),c=n.key||i||d&&d.key;u=Se(te,{key:(c&&!zt(c)?c:`_${t}`)+(!d&&s?"_fb":"")},d||(s?s():[]),d&&e._===1?64:-2)}catch(d){for(let c=on.length;c>r;c--)io();throw d}finally{o&&o._c&&(o._d=!0)}return u}function va(e){return e.some(t=>ls(t)?!(t.type===et||t.type===te&&!va(t.children)):!0)?e:null}const Oi=e=>e?Da(e)?Yl(e):Oi(e.parent):null,zs=Je(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Oi(e.parent),$root:e=>Oi(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ba(e),$forceUpdate:e=>e.f||(e.f=()=>{Wl(e.update)}),$nextTick:e=>e.n||(e.n=yn.bind(e.proxy)),$watch:e=>Pc.bind(e)}),fi=(e,t)=>e!==ze&&!e.__isScriptSetup&&Ce(e,t),Qc={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:l,props:i,accessCache:o,type:r,appContext:u}=e;if(t[0]!=="$"){const C=o[t];if(C!==void 0)switch(C){case 1:return s[t];case 2:return l[t];case 4:return n[t];case 3:return i[t]}else{if(fi(s,t))return o[t]=1,s[t];if(l!==ze&&Ce(l,t))return o[t]=2,l[t];if(Ce(i,t))return o[t]=3,i[t];if(n!==ze&&Ce(n,t))return o[t]=4,n[t];Ri&&(o[t]=0)}}const d=zs[t];let c,f;if(d)return t==="$attrs"&&Ze(e.attrs,"get",""),d(e);if((c=r.__cssModules)&&(c=c[t]))return c;if(n!==ze&&Ce(n,t))return o[t]=4,n[t];if(f=u.config.globalProperties,Ce(f,t))return f[t]},set({_:e},t,n){const{data:s,setupState:l,ctx:i}=e;return fi(l,t)?(l[t]=n,!0):s!==ze&&Ce(s,t)?(s[t]=n,!0):Ce(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:l,props:i,type:o}},r){let u;return!!(n[r]||e!==ze&&r[0]!=="$"&&Ce(e,r)||fi(t,r)||Ce(i,r)||Ce(s,r)||Ce(zs,r)||Ce(l.config.globalProperties,r)||(u=o.__cssModules)&&u[r])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ce(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function zo(e){return fe(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Ri=!0;function Xc(e){const t=ba(e),n=e.proxy,s=e.ctx;Ri=!1,t.beforeCreate&&Io(t.beforeCreate,e,"bc");const{data:l,computed:i,methods:o,watch:r,provide:u,inject:d,created:c,beforeMount:f,mounted:C,beforeUpdate:L,updated:A,activated:M,deactivated:z,beforeDestroy:V,beforeUnmount:R,destroyed:p,unmounted:v,render:P,renderTracked:_,renderTriggered:y,errorCaptured:x,serverPrefetch:E,expose:N,inheritAttrs:Y,components:q,directives:ue,filters:_e}=t;if(d&&Yc(d,s,null),o)for(const ne in o){const Q=o[ne];ye(Q)&&(s[ne]=Q.bind(n))}if(l){const ne=l.call(n,n);Pe(ne)&&(e.data=it(ne))}if(Ri=!0,i)for(const ne in i){const Q=i[ne],pe=ye(Q)?Q.bind(n,n):ye(Q.get)?Q.get.bind(n,n):Wt,re=!ye(Q)&&ye(Q.set)?Q.set.bind(n):Wt,le=H({get:pe,set:re});Object.defineProperty(s,ne,{enumerable:!0,configurable:!0,get:()=>le.value,set:oe=>le.value=oe})}if(r)for(const ne in r)ga(r[ne],s,n,ne);if(u){const ne=ye(u)?u.call(n):u;Reflect.ownKeys(ne).forEach(Q=>{Mc(Q,ne[Q])})}c&&Io(c,e,"c");function Le(ne,Q){fe(Q)?Q.forEach(pe=>ne(pe.bind(n))):Q&&ne(Q.bind(n))}if(Le(qc,f),Le(wt,C),Le(Fc,L),Le(jc,A),Le(Bc,M),Le(Nc,z),Le(Gc,x),Le(Wc,_),Le(Kc,y),Le(Mt,R),Le(Uc,v),Le(Hc,E),fe(N))if(N.length){const ne=e.exposed||(e.exposed={});N.forEach(Q=>{Object.defineProperty(ne,Q,{get:()=>n[Q],set:pe=>n[Q]=pe,enumerable:!0})})}else e.exposed||(e.exposed={});P&&e.render===Wt&&(e.render=P),Y!=null&&(e.inheritAttrs=Y),q&&(e.components=q),ue&&(e.directives=ue),E&&ma(e)}function Yc(e,t,n=Wt){fe(e)&&(e=Di(e));for(const s in e){const l=e[s];let i;Pe(l)?"default"in l?i=gl(l.from||s,l.default,!0):i=gl(l.from||s):i=gl(l),tt(i)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[s]=i}}function Io(e,t,n){St(fe(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function ga(e,t,n,s){let l=s.includes(".")?aa(n,s):()=>n[s];if(Ne(e)){const i=t[e];ye(i)&&Fe(l,i)}else if(ye(e))Fe(l,e.bind(n));else if(Pe(e))if(fe(e))e.forEach(i=>ga(i,t,n,s));else{const i=ye(e.handler)?e.handler.bind(n):t[e.handler];ye(i)&&Fe(l,i,e)}}function ba(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:l,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,r=i.get(t);let u;return r?u=r:!l.length&&!n&&!s?u=t:(u={},l.length&&l.forEach(d=>$l(u,d,o,!0)),$l(u,t,o)),Pe(t)&&i.set(t,u),u}function $l(e,t,n,s=!1){const{mixins:l,extends:i}=t;i&&$l(e,i,n,!0),l&&l.forEach(o=>$l(e,o,n,!0));for(const o in t)if(!(s&&o==="expose")){const r=Zc[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}const Zc={data:Oo,props:Ro,emits:Ro,methods:Cs,computed:Cs,beforeCreate:ot,created:ot,beforeMount:ot,mounted:ot,beforeUpdate:ot,updated:ot,beforeDestroy:ot,beforeUnmount:ot,destroyed:ot,unmounted:ot,activated:ot,deactivated:ot,errorCaptured:ot,serverPrefetch:ot,components:Cs,directives:Cs,watch:td,provide:Oo,inject:ed};function Oo(e,t){return t?e?function(){return Je(ye(e)?e.call(this,this):e,ye(t)?t.call(this,this):t)}:t:e}function ed(e,t){return Cs(Di(e),Di(t))}function Di(e){if(fe(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ot(e,t){return e?[...new Set([].concat(e,t))]:t}function Cs(e,t){return e?Je(Object.create(null),e,t):t}function Ro(e,t){return e?fe(e)&&fe(t)?[...new Set([...e,...t])]:Je(Object.create(null),zo(e),zo(t??{})):t}function td(e,t){if(!e)return t;if(!t)return e;const n=Je(Object.create(null),e);for(const s in t)n[s]=ot(e[s],t[s]);return n}function ya(){return{app:null,config:{isNativeTag:Er,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let nd=0;function sd(e,t){return function(s,l=null){ye(s)||(s=Je({},s)),l!=null&&!Pe(l)&&(l=null);const i=ya(),o=new WeakSet,r=[];let u=!1;const d=i.app={_uid:nd++,_component:s,_props:l,_container:null,_context:i,_instance:null,version:Rd,get config(){return i.config},set config(c){},use(c,...f){return o.has(c)||(c&&ye(c.install)?(o.add(c),c.install(d,...f)):ye(c)&&(o.add(c),c(d,...f))),d},mixin(c){return i.mixins.includes(c)||i.mixins.push(c),d},component(c,f){return f?(i.components[c]=f,d):i.components[c]},directive(c,f){return f?(i.directives[c]=f,d):i.directives[c]},mount(c,f,C){if(!u){const L=d._ceVNode||g(s,l);return L.appContext=i,C===!0?C="svg":C===!1&&(C=void 0),e(L,c,C),u=!0,d._container=c,c.__vue_app__=d,Yl(L.component)}},onUnmount(c){r.push(c)},unmount(){u&&(St(r,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(c,f){return i.provides[c]=f,d},runWithContext(c){const f=ts;ts=d;try{return c()}finally{ts=f}}};return d}}let ts=null;const ld=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${At(t)}Modifiers`]||e[`${Mn(t)}Modifiers`];function id(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||ze;let l=n;const i=t.startsWith("update:"),o=i&&ld(s,t.slice(7));o&&(o.trim&&(l=n.map(c=>Ne(c)?c.trim():c)),o.number&&(l=l.map(Xs)));let r,u=s[r=ii(t)]||s[r=ii(At(t))];!u&&i&&(u=s[r=ii(Mn(t))]),u&&St(u,e,6,l);const d=s[r+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[r])return;e.emitted[r]=!0,St(d,e,6,l)}}const od=new WeakMap;function wa(e,t,n=!1){const s=n?od:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const i=e.emits;let o={},r=!1;if(!ye(e)){const u=d=>{const c=wa(d,t,!0);c&&(r=!0,Je(o,c))};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}return!i&&!r?(Pe(e)&&s.set(e,null),null):(fe(i)?i.forEach(u=>o[u]=null):Je(o,i),Pe(e)&&s.set(e,o),o)}function Ql(e,t){return!e||!ql(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ce(e,t[0].toLowerCase()+t.slice(1))||Ce(e,Mn(t))||Ce(e,t))}function Do(e){const{type:t,vnode:n,proxy:s,withProxy:l,propsOptions:[i],slots:o,attrs:r,emit:u,render:d,renderCache:c,props:f,data:C,setupState:L,ctx:A,inheritAttrs:M}=e,z=Sl(e);let V,R;try{if(n.shapeFlag&4){const v=l||s,P=v;V=Ft(d.call(P,v,c,f,L,C,A)),R=r}else{const v=t;V=Ft(v.length>1?v(f,{attrs:r,slots:o,emit:u}):v(f,null)),R=t.props?r:rd(r)}}catch(v){on.length=0,Kl(v,e,1),V=g(et)}let p=V;if(R&&M!==!1){const v=Object.keys(R),{shapeFlag:P}=p;v.length&&P&7&&(i&&v.some(Fl)&&(R=ad(R,i)),p=xn(p,R,!1,!0))}if(n.dirs&&(p=xn(p,null,!1,!0),p.dirs=p.dirs?p.dirs.concat(n.dirs):n.dirs),n.transition){const v=Gl(p.type)&&Ml(p)||p;Fn(v,n.transition)}return V=p,Sl(z),V}function _a(e,t=!0){let n;for(let s=0;s<e.length;s++){const l=e[s];if(ls(l)){if(l.type!==et||l.children==="v-if"){if(n)return;n=l}}else return}return n}const rd=e=>{let t;for(const n in e)(n==="class"||n==="style"||ql(n))&&((t||(t={}))[n]=e[n]);return t},ad=(e,t)=>{const n={};for(const s in e)(!Fl(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function ud(e,t,n){const{props:s,children:l,component:i}=e,{props:o,children:r,patchFlag:u}=t,d=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&u>=0){if(u&1024)return!0;if(u&16)return s?Bo(s,o,d):!!o;if(u&8){const c=t.dynamicProps;for(let f=0;f<c.length;f++){const C=c[f];if(xa(o,s,C)&&!Ql(d,C))return!0}}}else return(l||r)&&(!r||!r.$stable)?!0:s===o?!1:s?o?Bo(s,o,d):!0:!!o;return!1}function Bo(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const i=s[l];if(!Ce(e,i)||xa(t,e,i)&&!Ql(n,i))return!0}return!1}function xa(e,t,n){const s=e[n],l=t[n];return n==="style"&&Pe(s)&&Pe(l)?!It(s,l):s!==l}function cd({vnode:e,parent:t,suspense:n},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const ka={},Ca=()=>Object.create(ka),Sa=e=>Object.getPrototypeOf(e)===ka;function dd(e,t,n,s=!1){const l={},i=Ca();e.propsDefaults=Object.create(null),Ma(e,t,l,i);for(const o in e.propsOptions[0])o in l||(l[o]=void 0);n?e.props=s?l:pc(l):e.type.props?e.props=l:e.props=i,e.attrs=i}function fd(e,t,n,s){const{props:l,attrs:i,vnode:{patchFlag:o}}=e,r=ke(l),[u]=e.propsOptions;let d=!1;if((s||o>0)&&!(o&16)){if(o&8){const c=e.vnode.dynamicProps;for(let f=0;f<c.length;f++){let C=c[f];if(Ql(e.emitsOptions,C))continue;const L=t[C];if(u)if(Ce(i,C))L!==i[C]&&(i[C]=L,d=!0);else{const A=At(C);l[A]=Bi(u,r,A,L,e,!1)}else L!==i[C]&&(i[C]=L,d=!0)}}}else{Ma(e,t,l,i)&&(d=!0);let c;for(const f in r)(!t||!Ce(t,f)&&((c=Mn(f))===f||!Ce(t,c)))&&(u?n&&(n[f]!==void 0||n[c]!==void 0)&&(l[f]=Bi(u,r,f,void 0,e,!0)):delete l[f]);if(i!==r)for(const f in i)(!t||!Ce(t,f))&&(delete i[f],d=!0)}d&&nn(e.attrs,"set","")}function Ma(e,t,n,s){const[l,i]=e.propsOptions;let o=!1,r;if(t)for(let u in t){if(Es(u))continue;const d=t[u];let c;l&&Ce(l,c=At(u))?!i||!i.includes(c)?n[c]=d:(r||(r={}))[c]=d:Ql(e.emitsOptions,u)||(!(u in s)||d!==s[u])&&(s[u]=d,o=!0)}if(i){const u=ke(n),d=r||ze;for(let c=0;c<i.length;c++){const f=i[c];n[f]=Bi(l,u,f,d[f],e,!Ce(d,f))}}return o}function Bi(e,t,n,s,l,i){const o=e[n];if(o!=null){const r=Ce(o,"default");if(r&&s===void 0){const u=o.default;if(o.type!==Function&&!o.skipFactory&&ye(u)){const{propsDefaults:d}=l;if(n in d)s=d[n];else{const c=Zs(l);s=d[n]=u.call(null,t),c()}}else s=u;l.ce&&l.ce._setProp(n,s)}o[0]&&(i&&!r?s=!1:o[1]&&(s===""||s===Mn(n))&&(s=!0))}return s}const pd=new WeakMap;function Ta(e,t,n=!1){const s=n?pd:t.propsCache,l=s.get(e);if(l)return l;const i=e.props,o={},r=[];let u=!1;if(!ye(e)){const c=f=>{u=!0;const[C,L]=Ta(f,t,!0);Je(o,C),L&&r.push(...L)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!i&&!u)return Pe(e)&&s.set(e,Vn),Vn;if(fe(i))for(let c=0;c<i.length;c++){const f=At(i[c]);No(f)&&(o[f]=ze)}else if(i)for(const c in i){const f=At(c);if(No(f)){const C=i[c],L=o[f]=fe(C)||ye(C)?{type:C}:Je({},C),A=L.type;let M=!1,z=!0;if(fe(A))for(let V=0;V<A.length;++V){const R=A[V],p=ye(R)&&R.name;if(p==="Boolean"){M=!0;break}else p==="String"&&(z=!1)}else M=ye(A)&&A.name==="Boolean";L[0]=M,L[1]=z,(M||Ce(L,"default"))&&r.push(f)}}const d=[o,r];return Pe(e)&&s.set(e,d),d}function No(e){return e[0]!=="$"&&!Es(e)}const no=e=>e==="_"||e==="_ctx"||e==="$stable",so=e=>fe(e)?e.map(Ft):[Ft(e)],md=(e,t,n)=>{if(t._n)return t;const s=we((...l)=>so(t(...l)),n);return s._c=!1,s},$a=(e,t,n)=>{const s=e._ctx;for(const l in e){if(no(l))continue;const i=e[l];if(ye(i))t[l]=md(l,i,s);else if(i!=null){const o=so(i);t[l]=()=>o}}},Ea=(e,t)=>{const n=so(t);e.slots.default=()=>n},Pa=(e,t,n)=>{for(const s in t)(n||!no(s))&&(e[s]=t[s])},hd=(e,t,n)=>{const s=e.slots=Ca();if(e.vnode.shapeFlag&32){const l=t._;l?(Pa(s,t,n),n&&Ir(s,"_",l,!0)):$a(t,s)}else t&&Ea(e,t)},vd=(e,t,n)=>{const{vnode:s,slots:l}=e;let i=!0,o=ze;if(s.shapeFlag&32){const r=t._;r?n&&r===1?i=!1:Pa(l,t,n):(i=!t.$stable,$a(t,l)),o=t}else t&&(Ea(e,t),o={default:1});if(i)for(const r in l)!no(r)&&o[r]==null&&delete l[r]},nt=xd;function gd(e){return bd(e)}function bd(e,t){const n=Ul();n.__VUE__=!0;const{insert:s,remove:l,patchProp:i,createElement:o,createText:r,createComment:u,setText:d,setElementText:c,parentNode:f,nextSibling:C,setScopeId:L=Wt,insertStaticContent:A}=e,M=(h,k,B,J=null,U=null,W=null,ee=void 0,Z=null,X=!!k.dynamicChildren)=>{if(h===k)return;h&&!Nn(h,k)&&(J=Wn(h),oe(h,U,W,!0),h=null),k.patchFlag===-2&&(X=!1,k.dynamicChildren=null),k.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(k.dynamicChildren===Vn&&(k.dynamicChildren=[]),k.dynamicChildren.hasOnce=!0);const{type:K,ref:ae,shapeFlag:$}=k;switch(K){case Xl:z(h,k,B,J);break;case et:V(h,k,B,J);break;case bl:h==null&&R(k,B,J,ee);break;case te:q(h,k,B,J,U,W,ee,Z,X);break;default:$&1?P(h,k,B,J,U,W,ee,Z,X):$&6?ue(h,k,B,J,U,W,ee,Z,X):($&64||$&128)&&K.process(h,k,B,J,U,W,ee,Z,X,pn)}ae!=null&&U?Ls(ae,h&&h.ref,W,k||h,!k):ae==null&&h&&h.ref!=null&&Ls(h.ref,null,W,h,!0)},z=(h,k,B,J)=>{if(h==null)s(k.el=r(k.children),B,J);else{const U=k.el=h.el;k.children!==h.children&&d(U,k.children)}},V=(h,k,B,J)=>{h==null?s(k.el=u(k.children||""),B,J):k.el=h.el},R=(h,k,B,J)=>{[h.el,h.anchor]=A(h.children,k,B,J,h.el,h.anchor)},p=({el:h,anchor:k},B,J)=>{let U;for(;h&&h!==k;)U=C(h),s(h,B,J),h=U;s(k,B,J)},v=({el:h,anchor:k})=>{let B;for(;h&&h!==k;)B=C(h),l(h),h=B;l(k)},P=(h,k,B,J,U,W,ee,Z,X)=>{if(k.type==="svg"?ee="svg":k.type==="math"&&(ee="mathml"),h==null)_(k,B,J,U,W,ee,Z,X);else{const K=h.el&&h.el._isVueCE?h.el:null;try{K&&K._beginPatch(),E(h,k,U,W,ee,Z,X)}finally{K&&K._endPatch()}}},_=(h,k,B,J,U,W,ee,Z)=>{let X,K;const{props:ae,shapeFlag:$,transition:I,dirs:O}=h;if(X=h.el=o(h.type,W,ae&&ae.is,ae),$&8?c(X,h.children):$&16&&x(h.children,X,null,J,U,pi(h,W),ee,Z),O&&Pn(h,null,J,"created"),y(X,h,h.scopeId,ee,J),ae){for(const ie in ae)ie!=="value"&&!Es(ie)&&i(X,ie,null,ae[ie],W,J);"value"in ae&&i(X,"value",null,ae.value,W),(K=ae.onVnodeBeforeMount)&&Bt(K,J,h)}O&&Pn(h,null,J,"beforeMount");const j=yd(U,I);j?I.beforeEnter(X):I&&!I.persisted&&(X[_d]=!0),s(X,k,B),((K=ae&&ae.onVnodeMounted)||j||O)&&nt(()=>{try{K&&Bt(K,J,h),j&&I.enter(X),O&&Pn(h,null,J,"mounted")}finally{}},U)},y=(h,k,B,J,U)=>{if(B&&L(h,B),J)for(let W=0;W<J.length;W++)L(h,J[W]);if(U){let W=U.subTree;if(k===W||La(W.type)&&(W.ssContent===k||W.ssFallback===k)){const ee=U.vnode;y(h,ee,ee.scopeId,ee.slotScopeIds,U.parent)}}},x=(h,k,B,J,U,W,ee,Z,X=0)=>{for(let K=X;K<h.length;K++){const ae=h[K]=Z?tn(h[K]):Ft(h[K]);M(null,ae,k,B,J,U,W,ee,Z)}},E=(h,k,B,J,U,W,ee)=>{const Z=k.el=h.el;let{patchFlag:X,dynamicChildren:K,dirs:ae}=k;X|=h.patchFlag&16;const $=h.props||ze,I=k.props||ze;let O;if(B&&An(B,!1),(O=I.onVnodeBeforeUpdate)&&Bt(O,B,k,h),ae&&Pn(k,h,B,"beforeUpdate"),B&&An(B,!0),K&&(!h.dynamicChildren||h.dynamicChildren.length!==K.length)&&(X=0,ee=!1,K=null),($.innerHTML&&I.innerHTML==null||$.textContent&&I.textContent==null)&&c(Z,""),K?N(h.dynamicChildren,K,Z,B,J,pi(k,U),W):ee||Q(h,k,Z,null,B,J,pi(k,U),W,!1),X>0){if(X&16)Y(Z,$,I,B,U);else if(X&2&&$.class!==I.class&&i(Z,"class",null,I.class,U),X&4&&i(Z,"style",$.style,I.style,U),X&8){const j=k.dynamicProps;for(let ie=0;ie<j.length;ie++){const de=j[ie],ve=$[de],me=I[de];(me!==ve||de==="value")&&i(Z,de,ve,me,U,B)}}X&1&&h.children!==k.children&&c(Z,k.children)}else!ee&&K==null&&Y(Z,$,I,B,U);((O=I.onVnodeUpdated)||ae)&&nt(()=>{O&&Bt(O,B,k,h),ae&&Pn(k,h,B,"updated")},J)},N=(h,k,B,J,U,W,ee)=>{for(let Z=0;Z<k.length;Z++){const X=h[Z],K=k[Z],ae=X.el||Is(X),$=ae&&(X.type===te||!Nn(X,K)||X.shapeFlag&198)?f(ae):B;M(X,K,$,null,J,U,W,ee,!0)}},Y=(h,k,B,J,U)=>{if(k!==B){if(k!==ze)for(const W in k)!Es(W)&&!(W in B)&&i(h,W,k[W],null,U,J);for(const W in B){if(Es(W))continue;const ee=B[W],Z=k[W];ee!==Z&&W!=="value"&&i(h,W,Z,ee,U,J)}"value"in B&&i(h,"value",k.value,B.value,U)}},q=(h,k,B,J,U,W,ee,Z,X)=>{const K=k.el=h?h.el:r(""),ae=k.anchor=h?h.anchor:r("");let{patchFlag:$,dynamicChildren:I,slotScopeIds:O}=k;O&&(Z=Z?Z.concat(O):O),h==null?(s(K,B,J),s(ae,B,J),x(k.children||[],B,ae,U,W,ee,Z,X)):$>0&&$&64&&I&&h.dynamicChildren&&h.dynamicChildren.length===I.length?(N(h.dynamicChildren,I,B,U,W,ee,Z),(k.key!=null||U&&k===U.subTree)&&lo(h,k,!0)):Q(h,k,B,ae,U,W,ee,Z,X)},ue=(h,k,B,J,U,W,ee,Z,X)=>{k.slotScopeIds=Z,h==null?k.shapeFlag&512?U.ctx.activate(k,B,J,ee,X):_e(k,B,J,U,W,ee,X):Ke(h,k,X)},_e=(h,k,B,J,U,W,ee)=>{const Z=h.component=Ed(h,J,U);if(Jl(h)&&(Z.ctx.renderer=pn),Pd(Z,!1,ee),Z.asyncDep){if(U&&U.registerDep(Z,Le,ee,W),!h.el){const X=Z.subTree=g(et);V(null,X,k,B),h.placeholder=X.el}}else Le(Z,h,k,B,U,W,ee)},Ke=(h,k,B)=>{const J=k.component=h.component;if(ud(h,k,B))if(J.asyncDep&&!J.asyncResolved){k.el=h.el,k.placeholder=h.placeholder,ne(J,k,B);return}else J.next=k,J.update();else k.el=h.el,k.placeholder=h.placeholder,J.vnode=k},Le=(h,k,B,J,U,W,ee)=>{const Z=()=>{if(h.isMounted){let{next:$,bu:I,u:O,parent:j,vnode:ie}=h;{const Oe=Aa(h);if(Oe){$&&($.el=ie.el,ne(h,$,ee)),Oe.asyncDep.then(()=>{const je=()=>{h.job.flags&8||(U&&U.pendingBranch?nt(je,U):K())};je.flags=48,nt(je,U)});return}}let de=$,ve;An(h,!1),$?($.el=ie.el,ne(h,$,ee)):$=ie,I&&vl(I),(ve=$.props&&$.props.onVnodeBeforeUpdate)&&Bt(ve,j,$,ie),An(h,!0);const me=Do(h),$e=h.subTree;h.subTree=me,M($e,me,f($e.el||Is($e)),Wn($e),h,U,W),$.el=me.el,de===null&&cd(h,me.el),O&&nt(O,U),(ve=$.props&&$.props.onVnodeUpdated)&&nt(()=>Bt(ve,j,$,ie),U)}else{let $;const{el:I,props:O}=k,{bm:j,m:ie,parent:de,root:ve,type:me}=h,$e=es(k);An(h,!1),j&&vl(j),!$e&&($=O&&O.onVnodeBeforeMount)&&Bt($,de,k),An(h,!0);{ve.ce&&ve.ce._hasShadowRoot()&&ve.ce._injectChildStyle(me,h.parent?h.parent.type:void 0);const Oe=h.subTree=Do(h);M(null,Oe,B,J,h,U,W),k.el=Oe.el}if(ie&&nt(ie,U),!$e&&($=O&&O.onVnodeMounted)){const Oe=k;nt(()=>Bt($,de,Oe),U)}(k.shapeFlag&256||de&&es(de.vnode)&&de.vnode.shapeFlag&256)&&h.a&&nt(h.a,U),h.isMounted=!0,k=B=J=null}};h.scope.on();const X=h.effect=new Vr(Z);h.scope.off();const K=h.update=X.run.bind(X),ae=h.job=X.runIfDirty.bind(X);ae.i=h,ae.id=h.uid,X.scheduler=()=>Wl(ae),An(h,!0),K()},ne=(h,k,B)=>{k.component=h;const J=h.vnode.props;h.vnode=k,h.next=null,fd(h,k.props,J,B),vd(h,k.children,B),Gt(),la(h),Jt()},Q=(h,k,B,J,U,W,ee,Z,X=!1)=>{const K=h&&h.children,ae=h?h.shapeFlag:0,$=k.children,{patchFlag:I,shapeFlag:O}=k;if(I>0){if(I&128){re(K,$,B,J,U,W,ee,Z,X);return}else if(I&256){pe(K,$,B,J,U,W,ee,Z,X);return}}O&8?(ae&16&&$n(K,U,W),$!==K&&c(B,$)):ae&16?O&16?re(K,$,B,J,U,W,ee,Z,X):$n(K,U,W,!0):(ae&8&&c(B,""),O&16&&x($,B,J,U,W,ee,Z,X))},pe=(h,k,B,J,U,W,ee,Z,X)=>{h=h||Vn,k=k||Vn;const K=h.length,ae=k.length,$=Math.min(K,ae);let I;for(I=0;I<$;I++){const O=k[I]=X?tn(k[I]):Ft(k[I]);M(h[I],O,B,null,U,W,ee,Z,X)}K>ae?$n(h,U,W,!0,!1,$):x(k,B,J,U,W,ee,Z,X,$)},re=(h,k,B,J,U,W,ee,Z,X)=>{let K=0;const ae=k.length;let $=h.length-1,I=ae-1;for(;K<=$&&K<=I;){const O=h[K],j=k[K]=X?tn(k[K]):Ft(k[K]);if(Nn(O,j))M(O,j,B,null,U,W,ee,Z,X);else break;K++}for(;K<=$&&K<=I;){const O=h[$],j=k[I]=X?tn(k[I]):Ft(k[I]);if(Nn(O,j))M(O,j,B,null,U,W,ee,Z,X);else break;$--,I--}if(K>$){if(K<=I){const O=I+1,j=O<ae?k[O].el:J;for(;K<=I;)M(null,k[K]=X?tn(k[K]):Ft(k[K]),B,j,U,W,ee,Z,X),K++}}else if(K>I)for(;K<=$;)oe(h[K],U,W,!0),K++;else{const O=K,j=K,ie=new Map;for(K=j;K<=I;K++){const Xe=k[K]=X?tn(k[K]):Ft(k[K]);Xe.key!=null&&ie.set(Xe.key,K)}let de,ve=0;const me=I-j+1;let $e=!1,Oe=0;const je=new Array(me);for(K=0;K<me;K++)je[K]=0;for(K=O;K<=$;K++){const Xe=h[K];if(ve>=me){oe(Xe,U,W,!0);continue}let ct;if(Xe.key!=null)ct=ie.get(Xe.key);else for(de=j;de<=I;de++)if(je[de-j]===0&&Nn(Xe,k[de])){ct=de;break}ct===void 0?oe(Xe,U,W,!0):(je[ct-j]=K+1,ct>=Oe?Oe=ct:$e=!0,M(Xe,k[ct],B,null,U,W,ee,Z,X),ve++)}const vs=$e?wd(je):Vn;for(de=vs.length-1,K=me-1;K>=0;K--){const Xe=j+K,ct=k[Xe],Gn=k[Xe+1],gs=Xe+1<ae?Gn.el||Is(Gn):J;je[K]===0?M(null,ct,B,gs,U,W,ee,Z,X):$e&&(de<0||K!==vs[de]?le(ct,B,gs,2):de--)}}},le=(h,k,B,J,U=null)=>{const{el:W,type:ee,transition:Z,children:X,shapeFlag:K}=h;if(K&6){le(h.component.subTree,k,B,J);return}if(K&128){h.suspense.move(k,B,J);return}if(K&64){ee.move(h,k,B,pn);return}if(ee===te){s(W,k,B);for(let $=0;$<X.length;$++)le(X[$],k,B,J);s(h.anchor,k,B);return}if(ee===bl){p(h,k,B);return}if(J!==2&&K&1&&Z)if(J===0)Z.persisted&&!W[ft]?s(W,k,B):(Z.beforeEnter(W),s(W,k,B),nt(()=>Z.enter(W),U));else{const{leave:$,delayLeave:I,afterLeave:O}=Z,j=()=>{h.ctx.isUnmounted?l(W):s(W,k,B)},ie=()=>{const de=W._isLeaving||!!W[ft];W._isLeaving&&W[ft](!0),Z.persisted&&!de?j():$(W,()=>{j(),O&&O()})};I?I(W,j,ie):ie()}else s(W,k,B)},oe=(h,k,B,J=!1,U=!1)=>{const{type:W,props:ee,ref:Z,children:X,dynamicChildren:K,shapeFlag:ae,patchFlag:$,dirs:I,cacheIndex:O,memo:j}=h;if(($===-2||K&&K.hasOnce)&&(U=!1),Z!=null&&(Gt(),Ls(Z,null,B,h,!0),Jt()),O!=null&&(!h.ctx||h.ctx===k)&&(k.renderCache[O]=void 0),ae&256&&k.ctx.deactivate(h))return;const ie=ae&1&&I,de=!es(h);let ve;if(de&&(ve=ee&&ee.onVnodeBeforeUnmount)&&Bt(ve,k,h),ae&6)li(h.component,B,J);else{if(ae&128){h.suspense.unmount(B,J);return}ie&&Pn(h,null,k,"beforeUnmount"),ae&64?h.type.remove(h,k,B,pn,J):K&&!K.hasOnce&&(W!==te||$>0&&$&64)?$n(K,k,B,!1,!0):(W===te&&$&384||!U&&ae&16)&&$n(X,k,B),J&&Tn(h)}const me=j!=null&&O==null;(de&&(ve=ee&&ee.onVnodeUnmounted)||ie||me)&&nt(()=>{ve&&Bt(ve,k,h),ie&&Pn(h,null,k,"unmounted"),me&&(h.el=null)},B)},Tn=h=>{const{type:k,el:B,anchor:J,transition:U}=h,W=k===te;if(W&&!U){il(B,J);return}if(k===bl){v(h),U&&!U.persisted&&U.afterLeave&&U.afterLeave();return}const ee=W?Bs(h):h,Z=()=>{W?f(B)&&il(B,J):l(B),U&&!U.persisted&&U.afterLeave&&U.afterLeave()};if(ee&&ee.shapeFlag&1&&U&&!U.persisted){const{leave:X,delayLeave:K}=U,ae=ee.el,$=()=>X(ae,Z);K?K(ae,Z,$):$()}else Z()},il=(h,k)=>{let B;for(;h!==k;)B=C(h),l(h),h=B;l(k)},li=(h,k,B)=>{const{bum:J,scope:U,job:W,subTree:ee,um:Z,m:X,a:K}=h;Vo(X),Vo(K),J&&vl(J),U.stop(),W?(W.flags|=8,oe(ee,h,k,B)):ee&&(ee.transition=h.vnode.transition,oe(ee,h,k,B)),Z&&nt(Z,k);const ae=()=>{h.isUnmounted=!0};ae.flags=16,nt(ae,k)},$n=(h,k,B,J=!1,U=!1,W=0)=>{for(let ee=W;ee<h.length;ee++)oe(h[ee],k,B,J,U)},Wn=h=>{if(h.shapeFlag&6)return Wn(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const k=C(h.anchor||h.el),B=k&&k[ua];return B?C(B):k},En=(h,k,B)=>{const J=h&&k._vnode?void 0:h&&h.component?h.component.uid:$d();Sc(()=>{h==null?k._vnode&&oe(k._vnode,null,null,!0):M(k._vnode||null,h,k,null,null,null,B),k._vnode=h},J)},pn={p:M,um:oe,m:le,r:Tn,mt:_e,mc:x,pc:Q,pbc:N,n:Wn,o:e};return{render:En,hydrate:void 0,createApp:sd(En)}}function pi({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function An({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function yd(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function lo(e,t,n=!1){const s=e.children,l=t.children;if(fe(s)&&fe(l))for(let i=0;i<s.length;i++){const o=s[i];let r=l[i];r.shapeFlag&1&&!r.dynamicChildren&&((r.patchFlag<=0||r.patchFlag===32)&&(r=l[i]=tn(l[i]),r.el=o.el),!n&&r.patchFlag!==-2&&lo(o,r)),r.type===Xl&&(r.patchFlag===-1&&(r=l[i]=tn(r)),r.el=o.el),r.type===et&&!r.el&&(r.el=o.el)}}function wd(e){const t=e.slice(),n=[0];let s,l,i,o,r;const u=e.length;for(s=0;s<u;s++){const d=e[s];if(d!==0){if(l=n[n.length-1],e[l]<d){t[s]=l,n.push(s);continue}for(i=0,o=n.length-1;i<o;)r=i+o>>1,e[n[r]]<d?i=r+1:o=r;d<e[n[i]]&&(i>0&&(t[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function Aa(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Aa(t)}function Vo(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Is(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Is(t.subTree);const n=e.suspense;return n&&n.activeBranch?Is(n.activeBranch):null}const La=e=>e.__isSuspense,_d=Symbol("_deferredEnter");function xd(e,t){t&&t.pendingBranch?fe(e)?t.effects.push(...e):t.effects.push(e):Cc(e)}const te=Symbol.for("v-fgt"),Xl=Symbol.for("v-txt"),et=Symbol.for("v-cmt"),bl=Symbol.for("v-stc"),on=[];let ht=null;function m(e=!1){on.push(ht=e?null:[])}function io(){on.pop(),ht=on[on.length-1]||null}let Vs=1;function El(e,t=!1){Vs+=e,e<0&&ht&&t&&(ht.hasOnce=!0)}function za(e){return e.dynamicChildren=Vs>0?ht||Vn:null,io(),Vs>0&&ht&&ht.push(e),e}function b(e,t,n,s,l,i){return za(a(e,t,n,s,l,i,!0))}function Se(e,t,n,s,l){return za(g(e,t,n,s,l,!0))}function ls(e){return e?e.__v_isVNode===!0:!1}function Nn(e,t){return e.type===t.type&&e.key===t.key}const Ia=({key:e})=>e??null,yl=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Ne(e)||tt(e)||ye(e)?{i:lt,r:e,k:t,f:!!n}:e:null);function a(e,t=null,n=null,s=0,l=null,i=e===te?0:1,o=!1,r=!1){const u={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ia(t),ref:t&&yl(t),scopeId:ra,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:lt};return r?(Pl(u,n),i&128&&e.normalize(u)):n&&(u.shapeFlag|=Ne(n)?8:16),Vs>0&&!o&&ht&&(u.patchFlag>0||i&6)&&u.patchFlag!==32&&ht.push(u),u}const g=kd;function kd(e,t=null,n=null,s=0,l=null,i=!1){if((!e||e===Jc)&&(e=et),ls(e)){const r=xn(e,t,!0);return n&&Pl(r,n),Vs>0&&!i&&ht&&(r.shapeFlag&6?ht[ht.indexOf(e)]=r:ht.push(r)),r.patchFlag=-2,r}if(Id(e)&&(e=e.__vccOpts),t){t=Cd(t);let{class:r,style:u}=t;r&&!Ne(r)&&(t.class=he(r)),Pe(u)&&(eo(u)&&!fe(u)&&(u=Je({},u)),t.style=Ae(u))}const o=Ne(e)?1:La(e)?128:Gl(e)?64:Pe(e)?4:ye(e)?2:0;return a(e,t,n,s,l,o,i,!0)}function Cd(e){return e?eo(e)?Je({},e):Sa(e)?Je({},e[Na]||e):e:null}function xn(e,t,n=!1,s=!1){const{props:l,ref:i,patchFlag:o,children:r,transition:u}=e,d=t?Md(l||{},t):l,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&Ia(d),ref:t&&t.ref?n&&i?fe(i)?i.concat(yl(t)):[i,yl(t)]:yl(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:r,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==te?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:u,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&xn(e.ssContent),ssFallback:e.ssFallback&&xn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return u&&s&&Fn(c,u.clone(c)),c}function G(e=" ",t=0){return g(Xl,null,e,t)}function Sd(e,t){const n=g(bl,null,e);return n.staticCount=t,n}function F(e="",t=!1){return t?(m(),Se(et,null,e)):g(et,null,e)}function Ft(e){return e==null||typeof e=="boolean"?g(et):fe(e)?g(te,null,e.slice()):ls(e)?tn(e):g(Xl,null,String(e))}function tn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:xn(e)}function Pl(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(fe(t))n=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),Pl(e,l()),l._c&&(l._d=!0));return}else{n=32;const l=t._;!l&&!Sa(t)?t._ctx=lt:l===3&&lt&&(lt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ye(t)){if(s&65){Pl(e,{default:t});return}t={default:t,_ctx:lt},n=32}else t=String(t),s&64?(n=16,t=[G(t)]):n=8;e.children=t,e.shapeFlag|=n}function Md(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=he([t.class,s.class]));else if(l==="style")t.style=Ae([t.style,s.style]);else if(ql(l)){const i=t[l],o=s[l];o&&i!==o&&!(fe(i)&&i.includes(o))?t[l]=i?[].concat(i,o):o:o==null&&i==null&&!Fl(l)&&(t[l]=o)}else l!==""&&(t[l]=s[l])}return t}function Bt(e,t,n,s=null){St(e,t,7,[n,s])}const Td=ya();let Oa=0;function $d(){return Oa}function Ed(e,t,n){const s=e.type,l=(t?t.appContext:e.appContext)||Td,i={uid:Oa++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Br(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ta(s,l),emitsOptions:wa(s,l),emit:null,emitted:null,propsDefaults:ze,inheritAttrs:s.inheritAttrs,ctx:ze,data:ze,props:ze,attrs:ze,slots:ze,refs:ze,setupState:ze,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=id.bind(null,i),e.ce&&e.ce(i),i}let at=null;const Ra=()=>at||lt;let Al,qs;{const e=Ul(),t=(n,s)=>{let l;return(l=e[n])||(l=e[n]=[]),l.push(s),i=>{l.length>1?l.forEach(o=>o(i)):l[0](i)}};Al=t("__VUE_INSTANCE_SETTERS__",n=>at=n),qs=t("__VUE_SSR_SETTERS__",n=>Fs=n)}const Zs=e=>{const t=at;return Al(e),e.scope.on(),()=>{e.scope.off(),Al(t)}},qo=()=>{at&&at.scope.off(),Al(null)};function Da(e){return e.vnode.shapeFlag&4}let Fs=!1;function Pd(e,t=!1,n=!1){t&&qs(t);const{props:s,children:l}=e.vnode,i=Da(e);dd(e,s,i,t),hd(e,l,n||t);const o=i?Ad(e,t):void 0;return t&&qs(!1),o}function Ad(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Qc);const{setup:s}=n;if(s){Gt();const l=e.setupContext=s.length>1?zd(e):null,i=Zs(e),o=Ys(s,e,0,[e.props,l]),r=Pr(o);if(Jt(),i(),(r||e.sp)&&!es(e)&&ma(e),r){if(o.then(qo,qo),t)return o.then(u=>{qs(!0);try{Fo(e,u,t)}finally{qs(!1)}}).catch(u=>{Kl(u,e,0,void 0,!0),e.ssrRender=(d,c)=>c("<!---->")});e.asyncDep=o}else Fo(e,o)}else Ba(e)}function Fo(e,t,n){ye(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Pe(t)&&(e.setupState=ta(t)),Ba(e)}function Ba(e,t,n){const s=e.type;e.render||(e.render=s.render||Wt);{const l=Zs(e);Gt();try{Xc(e)}finally{Jt(),l()}}}const Na=Symbol(),Ld={get(e,t){return Ze(e,"get",""),t===Na?e:e[t]}};function zd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Ld),slots:e.slots,emit:e.emit,expose:t}}function Yl(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ta(mc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in zs)return zs[n](e)},has(t,n){return n in t||n in zs}})):e.proxy}function Id(e){return ye(e)&&"__vccOpts"in e}const H=(e,t)=>yc(e,t,Fs);function Od(e,t,n){try{El(-1);const s=arguments.length;return s===2?Pe(t)&&!fe(t)?ls(t)?g(e,null,[t]):g(e,t):g(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&ls(n)&&(n=[n]),g(e,t,n))}finally{El(1)}}const Rd="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ni;const jo=typeof window<"u"&&window.trustedTypes;if(jo)try{Ni=jo.createPolicy("vue",{createHTML:e=>e})}catch{}const Va=Ni?e=>Ni.createHTML(e):e=>e,Dd="http://www.w3.org/2000/svg",Bd="http://www.w3.org/1998/Math/MathML",Zt=typeof document<"u"?document:null,Uo=Zt&&Zt.createElement("template"),Nd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const l=t==="svg"?Zt.createElementNS(Dd,e):t==="mathml"?Zt.createElementNS(Bd,e):n?Zt.createElement(e,{is:n}):Zt.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>Zt.createTextNode(e),createComment:e=>Zt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Zt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,l,i){const o=n?n.previousSibling:t.lastChild;if(l&&(l===i||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),n),!(l===i||!(l=l.nextSibling)););else{Uo.innerHTML=Va(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const r=Uo.content;if(s==="svg"||s==="mathml"){const u=r.firstChild;for(;u.firstChild;)r.appendChild(u.firstChild);r.removeChild(u)}t.insertBefore(r,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},mn="transition",ws="animation",js=Symbol("_vtc"),qa={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Vd=Je({},ca,qa),qd=e=>(e.displayName="Transition",e.props=Vd,e),Fd=qd((e,{slots:t})=>Od(Dc,jd(e),t)),Ln=(e,t=[])=>{fe(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ho=e=>e?fe(e)?e.some(t=>t.length>1):e.length>1:!1;function jd(e){const t={};for(const q in e)q in qa||(t[q]=e[q]);if(e.css===!1)return t;const{name:n="v",type:s,duration:l,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:r=`${n}-enter-to`,appearFromClass:u=i,appearActiveClass:d=o,appearToClass:c=r,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:C=`${n}-leave-active`,leaveToClass:L=`${n}-leave-to`}=e,A=Ud(l),M=A&&A[0],z=A&&A[1],{onBeforeEnter:V,onEnter:R,onEnterCancelled:p,onLeave:v,onLeaveCancelled:P,onBeforeAppear:_=V,onAppear:y=R,onAppearCancelled:x=p}=t,E=(q,ue,_e,Ke)=>{q._enterResolve=void 0,q._enterCancelled=Ke,zn(q,ue?c:r),zn(q,ue?d:o),_e&&_e()},N=(q,ue)=>{q._leaveResolve=void 0,q._isLeaving=!1,zn(q,f),zn(q,L),zn(q,C),ue&&ue()},Y=q=>(ue,_e)=>{const Ke=q?y:R,Le=()=>{ue._enterResolve===Le&&E(ue,q,_e)};ue._enterResolve=Le,Ln(Ke,[ue,Le]),Ko(()=>{zn(ue,q?u:i),ue._enterResolve===Le&&(Yt(ue,q?c:r),Ho(Ke)||Wo(ue,s,M,Le))})};return Je(t,{onBeforeEnter(q){Ln(V,[q]),Yt(q,i),Yt(q,o)},onBeforeAppear(q){Ln(_,[q]),Yt(q,u),Yt(q,d)},onEnter:Y(!1),onAppear:Y(!0),onLeave(q,ue){q._isLeaving=!0;const _e=()=>{q._leaveResolve===_e&&N(q,ue)};q._leaveResolve=_e,Yt(q,f),q._enterCancelled?(Yt(q,C),Qo(q)):(Qo(q),Yt(q,C)),Ko(()=>{q._leaveResolve===_e&&(zn(q,f),Yt(q,L),Ho(v)||Wo(q,s,z,_e))}),Ln(v,[q,_e])},onEnterCancelled(q){E(q,!1,void 0,!0),Ln(p,[q])},onAppearCancelled(q){E(q,!0,void 0,!0),Ln(x,[q])},onLeaveCancelled(q){N(q),Ln(P,[q])}})}function Ud(e){if(e==null)return null;if(Pe(e))return[mi(e.enter),mi(e.leave)];{const t=mi(e);return[t,t]}}function mi(e){return Vu(e)}function Yt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[js]||(e[js]=new Set)).add(t)}function zn(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[js];n&&(n.delete(t),n.size||(e[js]=void 0))}function Ko(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Hd=0;function Wo(e,t,n,s){const l=e._endId=++Hd,i=()=>{l===e._endId&&s()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:r,propCount:u}=Kd(e,t);if(!o)return s();const d=o+"end";let c=0;const f=()=>{e.removeEventListener(d,C),i()},C=L=>{L.target===e&&++c>=u&&f()};setTimeout(()=>{c<u&&f()},r+1),e.addEventListener(d,C)}function Kd(e,t){const n=window.getComputedStyle(e),s=A=>(n[A]||"").split(", "),l=s(`${mn}Delay`),i=s(`${mn}Duration`),o=Go(l,i),r=s(`${ws}Delay`),u=s(`${ws}Duration`),d=Go(r,u);let c=null,f=0,C=0;t===mn?o>0&&(c=mn,f=o,C=i.length):t===ws?d>0&&(c=ws,f=d,C=u.length):(f=Math.max(o,d),c=f>0?o>d?mn:ws:null,C=c?c===mn?i.length:u.length:0);const L=c===mn&&/\b(?:transform|all)(?:,|$)/.test(s(`${mn}Property`).toString());return{type:c,timeout:f,propCount:C,hasTransform:L}}function Go(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,s)=>Jo(n)+Jo(e[s])))}function Jo(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Qo(e){return(e?e.ownerDocument:document).body.offsetHeight}function Wd(e,t,n){const s=e[js];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ll=Symbol("_vod"),Fa=Symbol("_vsh"),oo={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ll]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):_s(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:s}){!t!=!n&&(s?t?(s.beforeEnter(e),_s(e,!0),s.enter(e)):s.leave(e,()=>{_s(e,!1)}):_s(e,t))},beforeUnmount(e,{value:t}){_s(e,t)}};function _s(e,t){e.style.display=t?e[Ll]:"none",e[Fa]=!t}const Gd=Symbol(""),Jd=/(?:^|;)\s*display\s*:/;function Qd(e,t,n){const s=e.style,l=Ne(n);let i=!1;if(n&&!l){if(t)if(Ne(t))for(const o of t.split(";")){const r=o.slice(0,o.indexOf(":")).trim();n[r]==null&&Ss(s,r,"")}else for(const o in t)n[o]==null&&Ss(s,o,"");for(const o in n){o==="display"&&(i=!0);const r=n[o];r!=null?Yd(e,o,!Ne(t)&&t?t[o]:void 0,r)||Ss(s,o,r):Ss(s,o,"")}}else if(l){if(t!==n){const o=s[Gd];o&&(n+=";"+o),s.cssText=n,i=Jd.test(n)}}else t&&e.removeAttribute("style");Ll in e&&((!l||t!==n)&&(e[Ll]=i?s.display:""),e[Fa]&&(s.display="none"))}const cl=/\s*!important$/;function Ss(e,t,n){if(fe(n))n.forEach(s=>Ss(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))cl.test(n)?e.setProperty(t,n.replace(cl,""),"important"):e.setProperty(t,n);else{const s=Xd(e,t);cl.test(n)?e.setProperty(Mn(s),n.replace(cl,""),"important"):e[s]=n}}const Xo=["Webkit","Moz","ms"],hi={};function Xd(e,t){const n=hi[t];if(n)return n;let s=At(t);if(s!=="filter"&&s in e)return hi[t]=s;s=zr(s);for(let l=0;l<Xo.length;l++){const i=Xo[l]+s;if(i in e)return hi[t]=i}return t}function Yd(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ne(s)&&n===s}const Yo="http://www.w3.org/1999/xlink";function Zo(e,t,n,s,l,i=Ku(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Yo,t.slice(6,t.length)):e.setAttributeNS(Yo,t,n):n==null||i&&!Or(n)?e.removeAttribute(t):e.setAttribute(t,i?"":zt(n)?String(n):n)}function er(e,t,n,s,l){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Va(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const r=i==="OPTION"?e.getAttribute("value")||"":e.value,u=n==null?e.type==="checkbox"?"on":"":String(n);(r!==u||!("_value"in e))&&(e.value=u),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const r=typeof e[t];r==="boolean"?n=Or(n):n==null&&r==="string"?(n="",o=!0):r==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(l||t)}function sn(e,t,n,s){e.addEventListener(t,n,s)}function Zd(e,t,n,s){e.removeEventListener(t,n,s)}const tr=Symbol("_vei");function ef(e,t,n,s,l=null){const i=e[tr]||(e[tr]={}),o=i[t];if(s&&o)o.value=s;else{const[r,u]=sf(t);if(s){const d=i[t]=rf(s,l);sn(e,r,d,u)}else o&&(Zd(e,r,o,u),i[t]=void 0)}}const tf=/(Once|Passive|Capture)$/,nf=/^on:?(?:Once|Passive|Capture)$/;function sf(e){let t,n;for(;(n=e.match(tf))&&!nf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Mn(e.slice(2)),t]}let vi=0;const lf=Promise.resolve(),of=()=>vi||(lf.then(()=>vi=0),vi=Date.now());function rf(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const l=n.value;if(fe(l)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=l.slice(),r=[s];for(let u=0;u<o.length&&!s._stopped;u++){const d=o[u];d&&St(d,t,5,r)}}else St(l,t,5,[s])};return n.value=e,n.attached=of(),n}const nr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,af=(e,t,n,s,l,i)=>{const o=l==="svg";t==="class"?Wd(e,s,o):t==="style"?Qd(e,n,s):ql(t)?Fl(t)||ef(e,t,n,s,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):uf(e,t,s,o))?(er(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Zo(e,t,s,o,i,t!=="value")):e._isVueCE&&(cf(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ne(s)))?er(e,At(t),s,i,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Zo(e,t,s,o))};function uf(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&nr(t)&&ye(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return nr(t)&&Ne(n)?!1:t in e}function cf(e,t){const n=e._def.props;if(!n)return!1;const s=At(t);return Array.isArray(n)?n.some(l=>At(l)===s):Object.keys(n).some(l=>At(l)===s)}const kn=e=>{const t=e.props["onUpdate:modelValue"]||!1;return fe(t)?n=>vl(t,n):t};function df(e){e.target.composing=!0}function sr(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const vt=Symbol("_assign"),dl=Symbol("_initialValue");function gi(e,t,n){return t&&(e=e.trim()),n&&(e=Xs(e)),e}const yt={created(e,{modifiers:{lazy:t,trim:n,number:s}},l){e.parentNode&&(e.type==="text"?e[dl]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[dl]=e.defaultValue.replace(/\r\n?/g,`
`))),e[vt]=kn(l);const i=s||l.props&&l.props.type==="number";sn(e,t?"change":"input",o=>{o.target.composing||e[vt](gi(e.value,n,i))}),(n||i)&&sn(e,"change",()=>{e.value=gi(e.value,n,i)}),t||(sn(e,"compositionstart",df),sn(e,"compositionend",sr),sn(e,"change",sr))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const l=t??"",i=e[dl];delete e[dl],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[vt](gi(e.value,n,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:l,number:i}},o){if(e[vt]=kn(o),e.composing)return;const r=(i||e.type==="number")&&!/^0\d/.test(e.value)?Xs(e.value):e.value,u=t??"";if(r===u)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===n||l&&e.value.trim()===u)||(e.value=u)}},ff={deep:!0,created(e,t,n){e[vt]=kn(n),sn(e,"change",()=>{const s=e._modelValue,l=is(e),i=e.checked,o=e[vt];if(fe(s)){const r=Wi(s,l),u=r!==-1;if(i&&!u)o(s.concat(l));else if(!i&&u){const d=[...s];d.splice(r,1),o(d)}}else if(dn(s)){const r=new Set(s);i?r.add(l):r.delete(l),o(r)}else o(ja(e,i))})},mounted:lr,beforeUpdate(e,t,n){e[vt]=kn(n),lr(e,t,n)}};function lr(e,{value:t,oldValue:n},s){e._modelValue=t;let l;if(fe(t))l=Wi(t,s.props.value)>-1;else if(dn(t))l=t.has(s.props.value);else{if(t===n)return;l=It(t,ja(e,!0))}e.checked!==l&&(e.checked=l)}const Ms={created(e,{value:t},n){e.checked=It(t,n.props.value),e[vt]=kn(n),sn(e,"change",()=>{e[vt](is(e))})},beforeUpdate(e,{value:t,oldValue:n},s){e[vt]=kn(s),t!==n&&(e.checked=It(t,s.props.value))}},Ht={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,sn(e,"change",()=>{const l=Array.prototype.filter.call(e.options,u=>u.selected).map(u=>n?Xs(is(u)):is(u)),i=e.multiple,o=i?dn(e._modelValue)?new Set(l):l:l[0],r=e._pendingValue=[i,i?fe(o)?l.slice():l:o];try{e[vt](o)}finally{yn(()=>{e._pendingValue===r&&(e._pendingValue=void 0)})}}),e[vt]=kn(s)},mounted(e,{value:t,modifiers:{number:n}}){ir(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[vt]=kn(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!pf(t,s[1],s[0]))&&ir(e,t,n)}};function pf(e,t,n){if(!n||fe(e))return It(e,t);if(dn(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function ir(e,t,n=!1){const s=e.multiple,l=fe(t);if(!(s&&!l&&!dn(t))){for(let i=0,o=e.options.length;i<o;i++){const r=e.options[i],u=is(r);if(s)if(l){const d=typeof u;d==="string"||d==="number"?r.selected=t.some(c=>String(c)===String(u)):r.selected=Wi(t,u)>-1}else r.selected=t.has(u)||n&&typeof u=="string"&&t.has(Xs(u));else if(It(is(r),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function is(e){return"_value"in e?e._value:e.value}function ja(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const mf=["ctrl","shift","alt","meta"],hf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>mf.some(n=>e[`${n}Key`]&&!t.includes(n))},kt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((l,...i)=>{for(let o=0;o<t.length;o++){const r=hf[t[o]];if(r&&r(l,t))return}return e(l,...i)}))},vf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},rn=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join("."),l=n[s];if(l)return l;const i=t.some(o=>o==="left"||o==="right");return n[s]=(o=>{if(!("key"in o))return i?e(o):void 0;const r=Mn(o.key);if(t.some(u=>u===r||vf[u]===r))return e(o)})},gf=Je({patchProp:af},Nd);let or;function bf(){return or||(or=gd(gf))}const yf=((...e)=>{const t=bf().createApp(...e),{mount:n}=t;return t.mount=s=>{const l=_f(s);if(!l)return;const i=t._component;!ye(i)&&!i.render&&!i.template&&(i.template=l.innerHTML),l.nodeType===1&&(l.textContent="");const o=n(l,!1,wf(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),o},t});function wf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function _f(e){return Ne(e)?document.querySelector(e):e}const el=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:"Autres",icon:"shapes",fields:[{key:"today",label:"Date du jour",kind:"date"},{key:"free",label:"Texte libre",kind:"free"},{key:"barcode",label:"Code-barres",kind:"barcode"},{key:"qr",label:"QR code",kind:"qr"},{key:"line",label:"Ligne",kind:"line"},{key:"rect",label:"Rectangle",kind:"rect"}]}],Ua=el.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),ro=Object.fromEntries(Ua.map(e=>[e.key,e]));Ua.filter(e=>e.kind==="text");function In(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}In({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),In({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),In({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),In({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),In({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),In({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),In({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Ha=e=>`${e.ct_id} — ${e.mo_categorie}`;function ao(){return new Date().toLocaleDateString("fr-FR")}function uo(e){return ro[e]?.label||e}function xf(e,t){return e==="today"?ao():e==="free"?"Texte saisi":t?.[e]??""}const ut=3.7795,Cn=(e,t,n)=>Math.min(n,Math.max(t,e)),Ie=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Qe=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Ie(e,t)).replace(".",",");let kf=0;const os=()=>"e"+Date.now().toString(36)+(kf++).toString(36),Ka={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},Wa={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},ms={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},Yn={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Et(e){return{id:os(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...Ka},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...Wa}}}function jn(e){const n=ro[e]?.kind||"text";let s;switch(n){case"barcode":s=Et("barcode"),Object.assign(s,{source:"ct_id",w:44,h:11}),s.style.size=5.5,s.style.font="plex-mono",s.style.align="center",s.style.padding=0;break;case"qr":s=Et("qr"),Object.assign(s,{source:"ct_id",w:14,h:14}),s.style.padding=0;break;case"line":s=Et("line"),Object.assign(s,{w:30,h:1});break;case"rect":s=Et("rect"),Object.assign(s,{w:24,h:12});break;case"free":s=Et("text"),Object.assign(s,{source:"free",text:"Texte libre",w:26,h:5});break;default:s=Et("text"),Object.assign(s,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return s}function zl(e){if(e.name)return e.name;if(e.type==="line")return"Ligne";if(e.type==="image")return`Image · ${e.fileName||"sans nom"}`;if(e.type==="rect")return"Rectangle";const t=e.source==="free"?(e.text||"Texte libre").slice(0,24):uo(e.source);return e.type==="barcode"?`Code-barres · ${t}`:e.type==="qr"?`QR · ${t}`:t}function Cf(e){const t=Et(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...Ka,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...Wa,...e.shape||{}}}}const Sf={global:"national",group:"region",user:"personal"},Mf={national:"global",region:"group",personal:"user",file:"user"},co=e=>Mf[e]||"user",Ga=e=>Sf[e]||"personal",Tf=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,fo=["free","today","input"],Us=e=>typeof e=="string"&&Tf.test(e),Ja=e=>typeof e=="string"&&!!ro[e]&&!fo.includes(e)&&!Us(e);function Rt(e){if(!e||typeof e!="object"||!e.label)throw new Error("Modèle invalide");const t=e.schemaVersion===2,n=e.sheet||{},s=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},l=(e.elements||[]).map(Cf);for(const i of l)typeof i.source=="string"&&i.source.startsWith("t_")&&Ja(i.source.slice(2))&&s[i.source]?.demo!==!1&&(!s[i.source]||s[i.source].template==="demo:"+i.source.slice(2))&&(delete s[i.source],i.source=i.source.slice(2)),[0,90,180,270].includes(i.rotation)||(i.rotation=0);return{schemaVersion:2,id:t?null:e.id||null,scope:t?e.scope?Ga(e.scope):null:e.scope||null,group:e.group||null,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(i=>typeof i=="string"):[],fields:s,label:{...ms,...e.label},elements:l,images:Array.isArray(e.images)?e.images.filter(i=>i&&i.id&&i.src):[],sheet:{...Yn,...n,custom:{...Yn.custom,...n.custom||{}},margins:{...Yn.margins,...n.margins||{}},gap:{...Yn.gap,...n.gap||{}}},origin:e.origin||null}}function $f(e){const t=new Set;for(const n of e.elements||[])!n.source||fo.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function po(e){const t={},n=(e.elements||[]).map(s=>{const l=JSON.parse(JSON.stringify(s));for(const i of Object.keys(l))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(i)||delete l[i];if((l.type==="line"||l.type==="rect"||l.type==="image")&&(l.source=null),Ja(l.source)){const i="t_"+l.source;t[i]={label:uo(l.source),group:"Démonstration",kind:"template",template:"demo:"+l.source},l.source=i}else l.source&&!fo.includes(l.source)&&e.fields?.[l.source]&&(t[l.source]=e.fields[l.source]);return l});return{schemaVersion:2,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:e.types||[],scope:co(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(s=>({...s})),origin:e.origin||null}}function xe(e,t,n,s,l,i={},o={}){const r=Et("text");return{...r,source:e,x:t,y:n,w:s,h:l,style:{...r.style,...i},...o}}const Ef={idno:"ct_id",label:"op_nom",people:"op_responsable",place:"lo_emplacement"};function Il({table:e="ca_objects",keys:t=Ef,fields:n={}}={}){const s=[];t.idno&&s.push(xe(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&s.push(xe(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&s.push(xe(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const l=Et("rect");return Object.assign(l,{name:"Fond",x:2,y:27.5,w:66,h:7.5}),Object.assign(l.shape,{fill:"#1b1f24",strokeWidth:0}),s.push(l),t.place&&s.push(xe(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Rt({table:e,name:"Etiquette 70 x 37",label:{...ms},fields:n,elements:s,sheet:JSON.parse(JSON.stringify(Yn))})}const Hs={set:{kind:"set",kindLabel:"Ensemble",title:"",back:"Retour à l'ensemble",records:[]},search:{kind:"search",kindLabel:"Recherche",title:"",back:"Retour aux résultats",records:[]}},Qa="labelstudio",Xa=1,Zl=typeof window<"u"&&window.parent!==window;function Ks(e,t={}){if(Zl)try{window.parent.postMessage({ns:Qa,v:Xa,type:e,...t},location.origin)}catch{}}let Vi=null;function rr(e){Vi=e}async function tl({refresh:e=!1,force:t=!1}={}){if(!t&&Vi&&await Vi()===!1)return!1;if(Zl)return Ks("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let s=!1;try{s=!!window.opener&&window.opener.location.origin===location.origin}catch{s=!1}if(s)return window.close(),!0;const l=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=l,!0}function Pf(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(Zl?Ks("navigate",{url:e}):location.href=e)}Zl&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==Qa||t.v!==Xa||t.type==="close-request"&&tl()});const He=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,ce=!!(He&&He.apiBase);class wl extends Error{constructor(t,n,s=0,l=null){super(n),this.code=t,this.status=s,this.details=l}}let ar=!1;function bi(){return ar||(ar=!0,Ks("session-expired")),new wl("SESSION_EXPIRED","Votre session CollectiveAccess a expiré : reconnectez-vous.",401)}async function ur(e,t,{query:n=null,body:s=null}={}){if(!ce)throw new wl("NOT_AVAILABLE","API du plugin indisponible (démonstration).");let l=He.apiBase.replace(/\/$/,"")+"/"+t;if(n){const d=new URLSearchParams;for(const[f,C]of Object.entries(n))C!=null&&d.append(f,String(C));const c=d.toString();c&&(l+="?"+c)}const i={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(i["Content-Type"]="application/json",i["X-CSRF-Token"]=He.csrfToken||"");let o;try{o=await fetch(l,{method:e,headers:i,credentials:"same-origin",body:s===null?void 0:JSON.stringify(s)})}catch{throw new wl("NETWORK","Le serveur ne répond pas.",0)}if(!(o.headers.get("Content-Type")||"").includes("application/json"))throw bi();let u;try{u=await o.json()}catch{throw bi()}if(!u||u.ok!==!0){const d=u&&u.error||{};throw d.code==="SESSION_EXPIRED"?bi():new wl(d.code||"INTERNAL",d.message||"Erreur du serveur.",o.status,d.details||null)}return{data:u.data,meta:u.meta||null,status:o.status}}const Ve={get:(e,t)=>ur("GET",e,{query:t}),post:(e,t)=>ur("POST",e,{body:t||{}})},Ya=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,Za=`/*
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
    if (el.type !== 'text') return collapse(v);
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
`;function cr(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||cr(Ya,"ls-qrcode"),cr(Za,"ls-render"));const Kt=window.LabelStudioPrint,Af=se(!1),eu=se(0);let dr=null;function tu(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function Lf(e=tu()){if(dr===e)return;dr=e,Kt.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(Kt.fontFaces))for(const s of Object.keys(Kt.fontFaces[n].files))t.push({family:n,weight:parseInt(s,10),style:s.endsWith("i")?"italic":"normal"});Kt.whenFontsReady(t,n=>{n&&console.warn("labelstudio : polices",n.code,n.message),Kt.clearCache(),Af.value=!0,eu.value++},8e3)}function nu(e,t){const n=t.map((s,l)=>l);return Array.isArray(e.records)?e.records.filter(s=>s>=0&&s<t.length):n}function an(e,t){return{...Kt.layout({label:t},e),label:t}}function nl(e,t,n,s=200){const l=nu(t,n),i=Kt.paginate({template:{label:e.label},sheet:t,records:l},{maxPages:s});for(const o of i)for(const r of o.cells)r.rec!==null&&(r.rec=l[r.rec]);return i}const zf=`/*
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
`,If=e=>new Promise(t=>setTimeout(t,e));function Of(){return He&&He.settings&&He.settings.singlePageEngine||"server"}function su(e){return ce?e<=1&&Of()==="browser"?"browser":"server":"browser"}async function Rf(e,t=()=>{},n=null){let{data:s}=await Ve.post("Jobs",e);for(t(s);s.status==="queued"||s.status==="running";){if(n&&n.aborted)throw await Ve.post("JobCancel",{id:s.id}).catch(()=>{}),Object.assign(new Error("Impression annulée."),{code:"CANCELLED"});await If(1e3),s=(await Ve.get("Job",{id:s.id})).data,t(s)}if(s.status!=="done"){const l=s.error||{};throw Object.assign(new Error(l.message||"La production du PDF a échoué."),{code:l.code||"ENGINE_FAILED",job:s})}return s}function Df(e,t){const n=e.downloadUrl||He.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Bf(e,t){const n=Df(e,t?"attachment":"inline");if(t){const s=document.createElement("a");s.href=n,s.download=e.fileName||"etiquettes.pdf",document.body.appendChild(s),s.click(),s.remove()}else window.open(n,"_blank","noopener")}function Nf(e){return new Promise((t,n)=>{const s=document.createElement("iframe");s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(s);const l=s.contentWindow,i=s.contentDocument,o=new URL(tu(),location.href).href,r={v:1,inputs:{},today:ao(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:o},u=Kt.paperSize(r.sheet);i.open(),i.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Étiquettes</title></head><body></body></html>'),i.close();const d=i.createElement("style");d.textContent=zf+`
@page { size: ${u.w}mm ${u.h}mm; margin: 0; }`,i.head.appendChild(d);for(const L of[Ya,Za]){const A=i.createElement("script");A.textContent=L,i.head.appendChild(A)}const c=Date.now(),f=()=>{setTimeout(()=>s.remove(),1e3)},C=()=>{const L=l.LS_RESULT;if(!L&&Date.now()-c<3e4){setTimeout(C,50);return}if(!L||!L.ok){f(),n(Object.assign(new Error(L&&L.message||"Le rendu des étiquettes a échoué."),{code:L&&L.code||"RENDER"}));return}l.addEventListener("afterprint",f),l.focus(),l.print(),t({pages:L.pages,labels:L.labels})};l.LabelStudioPrint.run(r),C()})}async function mo(e){const t=Kt.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?ce?"server":"browser":su(t);if(n==="browser"){const i=Date.now(),o=await Nf({template:e.template,sheet:e.sheet,records:e.records.map(Vf),inputs:e.inputs||{}});return ce&&Ve.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:o.labels,pages:o.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-i,device:e.device||"desktop"}}).catch(()=>{}),{...o,engine:n}}const s={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(i=>i._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?s.template=e.template:e.revision!=null&&(s.revision=e.revision);const l=await Rf(s,e.onProgress);return e.purpose!=="preview"&&Bf(l,e.download),{pages:l.pages,labels:l.labelsTotal,engine:n,job:l}}function Vf(e){const t={};for(const[n,s]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=s);return{id:e?._id??null,type:e?._type??null,values:t}}const ei=e=>({...JSON.parse(JSON.stringify(Yn)),...e});function Ws(e,t,n,s,l,i,o={}){const r=jn(e);return Object.assign(r,{source:t,x:n,y:s,w:l,h:i},o)}function lu(e,t,n,s,l,i={}){return xe("free",t,n,s,l,i,{text:e})}function qf(){const e=jn("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=jn("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=jn("line");return Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25,Rt({table:"ca_objects",name:"Contenant 70 × 37",label:{...ms},elements:[xe("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),xe("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),xe("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),xe("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),xe("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,xe("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),xe("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,xe("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})],sheet:ei({})})}function Ff(){return Rt({name:"Sachet 21 × 38",label:{...ms,width:21,height:38,safety:1},elements:[xe("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),xe("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),Ws("qr","mo_inventaire",2.5,7.8,16,16),xe("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),xe("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),xe("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:ei({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function iu(){return Rt({name:"MED · Emplacement de palette 99,1 × 38,1",label:{...ms,width:99.1,height:38.1,safety:2},elements:[xe("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),xe("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),Ws("barcode","lo_emplacement",3,25.5,62,10),Ws("qr","lo_emplacement",70,3,26,26),lu("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:ei({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function jf(){const e=Et("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=jn("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Rt({name:"MED · Palette A6 105 × 148",label:{...ms,width:105,height:148,safety:4},elements:[e,lu("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),xe("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),xe("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),xe("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),xe("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),xe("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,xe("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),xe("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),xe("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),xe("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),xe("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),xe("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),Ws("qr","ct_id",6,83,38,38),xe("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),xe("lo_emplacement",48,92,51,6,{size:10}),xe("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),Ws("barcode","ct_id",6,126,93,17,{style:{...jn("barcode").style,size:8}})],sheet:ei({allowPaperChange:!0})})}function Uf(){return[qf(),Ff(),iu(),jf()]}const fr="labelstudio.library.v1",ou="labelstudio.admin.v1",wn=ce?(He.user&&He.user.groups||[]).filter(e=>e.member!==!1):[],rs=wn.length===1?wn[0]:null,sl=!ce||wn.length>0,Hf=ce?rs?rs.name:"Mon groupe":"Méditerranée",as=ce?rs?rs.code:"":"MED",ru={group:"Mon groupe",groupBadge:"Groupe",groupHint:"tous les membres du groupe",all:"Toute la base",allBadge:"Toute la base",allHint:"Tous les utilisateurs"},Kf={group:"Ma région",groupBadge:"Région",groupHint:"tous les agents de la région",all:"National",allBadge:"National",allHint:"Toutes les régions"};function Wf(){const e={},t=He&&He.scopeLabels||{};for(const n of Object.keys(ru))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const Ye=ce?{...ru,...Wf()}:Kf,Ol=ce?rs?rs.name:"":Hf,au=Ol?`${Ye.group} · ${Ol}`:Ye.group,Gf=Ol?`${Ol}${as?` (${as})`:""} — ${Ye.groupHint}`:Ye.groupHint.charAt(0).toUpperCase()+Ye.groupHint.slice(1),Jf=sl?`${Ye.groupBadge.toLowerCase()}, ${Ye.allBadge.toLowerCase()}`:Ye.allBadge.toLowerCase(),Un={national:{label:Ye.all,badge:Ye.allBadge,icon:"globe",shared:!0},region:{label:Ye.group,badge:Ye.groupBadge,icon:"pin",shared:!0},personal:{label:"Mes modèles",badge:"Personnel",icon:"user",shared:!1},file:{label:"Fichier",badge:"Fichier",icon:"file",shared:!1}},Qf={async list(){try{const e=localStorage.getItem(fr);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(fr,JSON.stringify(e))}},_l=Qf,Be=it({ready:!1,items:[]}),Zn=it({admin:localStorage.getItem(ou)==="1"});Fe(()=>Zn.admin,e=>localStorage.setItem(ou,e?"1":"0"));const yi=()=>ce?He.rights||{}:{editTemplates:!0,manageShared:Zn.admin},Qt=e=>e==="personal"?!!yi().editTemplates:e==="region"?!!yi().manageShared&&sl:e==="national"?!!yi().manageShared:!1;function ti(e){const t="s"+e.id,n=Ga(e.scope),s=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},l=Rt({...s,scope:e.scope});return Object.assign(l,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:l}}function ho(e,t=e.id){const n=Be.items.findIndex(s=>s.id===t);n>=0?Be.items.splice(n,1,e):Be.items.push(e)}async function Xf(e){const t=[];let n=0;for(;;){const{data:s,meta:l}=await Ve.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const i of s)try{t.push(ti(i))}catch{}if(n+=s.length,!s.length||!l||l.total==null||n>=l.total)break}return Be.items=t,Be.ready=!0,t}function xl(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const Yf=["national","national","region","region"];async function Zf(e=null){if(ce)return Xf(e);let t=await _l.list();if(t===null){const s=Uf();t=s.map((o,r)=>(o.id="m"+os(),xl(o,Yf[r]||"national")));const l=JSON.parse(JSON.stringify(s[0]));l.id="m"+os(),l.name="Contenant 70 × 37 — sans QR code",l.elements=l.elements.filter(o=>o.type!=="qr");const i=l.elements.find(o=>o.source==="op_nom");i&&(i.w=66),t.push(xl(l,"personal")),await _l.writeAll(t)}let n=!1;return t=t.map(s=>{if(!String(s.name||"").startsWith("MED · Emplacement de tablette"))return s;n=!0;const l=iu();return l.id=s.id,{...xl(l,s.scope),updatedAt:Date.now()}}),n&&await _l.writeAll(t),Be.items=t.map(s=>{try{const l=s.scope||"personal";return{...s,scope:l,template:Rt({...s.template,id:s.id,name:s.name,scope:l})}}catch{return null}}).filter(Boolean),Be.ready=!0,Be.items}const vo=()=>_l.writeAll(Be.items),st=e=>Be.items.find(t=>t.id===e)||null,pt=e=>Be.items.filter(t=>t.scope===e);async function ll(e,t,n=null){if(!Qt(t))throw new Error("Enregistrement non autorisé dans cet espace");if(ce){const i=e.id?st(e.id):null,o=i&&i.scope===t,r={id:o?i.serverId:null,scope:co(t),template:po({...e,scope:t})};o&&(r.revision=i.revision),t==="region"&&(r.groupId=n??(o?i.group?.id:null)??wn[0]?.id??null);const{data:u}=await Ve.post("TemplateSave",r),d=ti(u);return ho(d,o?i.id:d.id),e.id=d.id,e.scope=t,d}(!e.id||e.scope!==t||!st(e.id))&&(e.id="m"+os()),e.scope=t;const s=xl(e,t),l=Be.items.findIndex(i=>i.id===e.id);return l>=0?Be.items.splice(l,1,s):Be.items.push(s),await vo(),s}async function uu(e,t){const n=st(e);if(!(!n||!Qt(n.scope))){if(ce){const{data:s}=await Ve.post("TemplateSave",{id:n.serverId,revision:n.revision,scope:co(n.scope),groupId:n.group?.id??null,template:po({...n.template,name:t})});ho(ti(s),e);return}n.name=t,n.template.name=t,n.updatedAt=Date.now(),await vo()}}async function ep(e){const t=st(e);if(!t)return null;if(ce){const{data:s}=await Ve.post("TemplateDuplicate",{id:t.serverId,name:us(`${t.name} (copie)`)}),l=ti(s);return ho(l),l}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=us(`${t.name} (copie)`),ll(n,"personal")}async function cu(e){const t=st(e);!t||!Qt(t.scope)||(ce&&await Ve.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Be.items=Be.items.filter(n=>n.id!==e),await vo())}function us(e){const t=new Set(Be.items.map(s=>s.name));if(!t.has(e))return e;let n=2;for(;t.has(`${e} (${n})`);)n++;return`${e} (${n})`}async function go(e){if(!e)throw new Error("Aucun fichier.");if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(`« ${e.name} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).`);if(e.size>5*1024*1024)throw new Error("Fichier trop volumineux (5 Mo au maximum).");let t;try{t=JSON.parse(await e.text())}catch{throw new Error(`« ${e.name} » est illisible : le contenu n'est pas du JSON valide.`)}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(`« ${e.name} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.`);const s=Rt(t);return s.id=null,s.scope="file",s}const tp={record:{kindLabel:"Fiche",back:"Retour à la fiche"},ids:{kindLabel:"Sélection",back:"Retour aux résultats"},set:{kindLabel:"Ensemble",back:"Retour à l'ensemble"},find:{kindLabel:"Recherche",back:"Retour aux résultats"}},ge=it({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:"Fermer",title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0});function pr(e){Object.assign(ge,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||He.returnUrl||null,...tp[e.kind]})}async function np(){if(!ce)return;const e=He.context||{};try{if(e.sel)pr((await Ve.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:He.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),pr((await Ve.post("Selection",t)).data);const n=new URL(location.href);for(const s of["ctx","id","set_id","find_type"])n.searchParams.delete(s);n.searchParams.set("sel",ge.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(ge,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:"Fermer"})}catch(t){ge.error=t}ge.ready=!0}function sp(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function du(e){const t=e&&e.id?st(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([s])=>Us(s)&&!String(e.fields[s].template||"").startsWith("demo:")).map(([s,l])=>({key:s,definition:l}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function fu(e,t,n,s){const l=He.limits&&He.limits.recordsPerRequest||1e3,i=[];let o={},r=0;for(let u=0;u<t.length;u+=l){const{data:d}=await Ve.post("Records",{table:e,ids:t.slice(u,u+l),...n});for(const c of d.records)i.push(sp(c));o={...o,...d.fieldErrors||{}},r+=(d.missing||[]).length+(d.denied||[]).length,s&&s(Math.min(t.length,u+l))}return{records:i,errors:o,missing:r}}let On=null;async function pu(e){if(!ce||!e||!ge.ids.length)return;const{key:t,body:n}=du(e);if(ge.recordsKey===t)return;if(On&&On.key===t)return On.p;ge.loading=!0,ge.progress=0;const s=(async()=>{try{if(!n.templateId&&!n.fields.length)ge.records=ge.ids.map(l=>({_id:l,_type:null,_title:""}));else{const l=await fu(ge.table,ge.ids,n,i=>{ge.progress=i});if(On?.key!==t)return;ge.records=l.records,ge.fieldErrors=l.errors,ge.missing=l.missing}ge.recordsKey=t}catch(l){ge.error=l}finally{On?.key===t&&(ge.loading=!1,On=null)}})();return On={key:t,p:s},s}const fl=it({});function lp(e){if(!ce||!e||!ge.ids.length)return null;const{key:t,body:n}=du(e);return t in fl||(fl[t]=null,(n.templateId||n.fields.length)&&fu(ge.table,ge.ids.slice(0,1),n).then(s=>{fl[t]=s.records[0]||null}).catch(()=>{})),fl[t]}const ip=el.find(e=>e.id==="au"),mr=["flag","box","shapes","pin","layers"],mt=it({table:null,type:null,fields:[],loading:!1,error:null});async function mu(e,t=null){if(!(!ce||!e)&&!(mt.table===e&&mt.type===t&&mt.fields.length)){mt.loading=!0;try{const{data:n}=await Ve.get("Fields",{table:e,type:t||null,mode:"editor"});Object.assign(mt,{table:e,type:t,fields:n.fields.filter(s=>s.enabled!==!1),error:null})}catch(n){mt.error=n}finally{mt.loading=!1}}}const wi=H(()=>{if(!ce)return el;const e=new Map;for(const n of[...mt.fields].sort((s,l)=>s.rank-l.rank)){const s=n.group||"Fiche";e.has(s)||e.set(s,[]),e.get(s).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,s],l)=>({id:"g"+l,label:n,icon:mr[l%mr.length],fields:s})),ip]});function hu(e){const t=mt.fields.find(s=>s.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const vu="labelstudio.template.v1",gu="labelstudio.ui.v1";let bu=!1;function op(){try{const e=localStorage.getItem(vu);if(e)return Rt(JSON.parse(e))}catch(e){console.warn("Modèle local illisible, modèle par défaut chargé",e)}return bu=!0,ce?Il({table:ge.table||"ca_objects",keys:{}}):Il()}async function yu(e){if(!ce)return Il();const t=e||"ca_objects";await mu(t,null);const n=mt.table===t?mt.fields:[],s=r=>n.some(u=>u.key===r),l=(...r)=>r.find(s)||null,i={idno:l(t+".idno",t+".idno_stub"),label:l(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:l("t_ca_entities_preferred_labels"),place:l("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},o={};for(const r of Object.values(i))r&&(o[r]=hu(r));return Il({table:t,keys:i,fields:o})}function rp(){try{return JSON.parse(localStorage.getItem(gu)||"{}")}catch{return{}}}const pl=rp(),w=it({template:op(),ui:{view:pl.view==="sheet"?"sheet":"label",mode:pl.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...pl.grid||{}},smartGuides:pl.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),Ue=it(ce?[{}]:[...Hs.set.records,...Hs.search.records]);if(ce){let e=0;if(Fe(()=>JSON.stringify([w.template.fields,w.template.table,ge.ids.length]),async()=>{const t=++e,n=ge.ids.slice(0,50),s=Object.entries(w.template.fields||{}).filter(([l,i])=>Us(l)&&!String(i.template||"").startsWith("demo:")).map(([l,i])=>({key:l,definition:i}));if(!n.length||!s.length){Ue.splice(0,Ue.length,...n.length?n.map(l=>({_id:l})):[{}]);return}try{const{data:l}=await Ve.post("Records",{table:ge.table,ids:n,fields:s});if(t!==e)return;const i=l.records.map(o=>({...o.values,_id:o.id,_type:o.type,_title:o.title}));Ue.splice(0,Ue.length,...i.length?i:[{}])}catch{}}),Fe(()=>w.template.table||ge.table,t=>mu(t,w.template.types?.[0]||null),{immediate:!0}),bu){const t=JSON.stringify(w.template),n=Fe(()=>mt.fields.length,async s=>{if(!s)return;n();const l=await yu(mt.table);JSON.stringify(w.template)===t&&ds(l,{asNew:!0})})}}const gn={fit:null,actual:null,zoomIn:null,zoomOut:null};Fe(()=>[w.ui.view,w.ui.mode,w.ui.grid,w.ui.smartGuides,w.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}=w.ui;localStorage.setItem(gu,JSON.stringify({view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}))},{deep:!0});const Hn=[],Gs=[],Rl=it({canUndo:!1,canRedo:!1});let un=JSON.stringify(w.template),Os=0,Dl=null;function bo(e){try{localStorage.setItem(vu,e),w.ui.savedAt=Date.now()}catch(t){console.warn(t)}}function wu(){Rl.canUndo=Hn.length>0,Rl.canRedo=Gs.length>0}function Sn(){clearTimeout(Dl),Dl=null;const e=JSON.stringify(w.template);e!==un&&(Hn.push(un),Hn.length>200&&Hn.shift(),Gs.length=0,un=e,bo(e),wu())}Fe(()=>w.template,()=>{Os||(clearTimeout(Dl),Dl=setTimeout(Sn,300))},{deep:!0});function qi(){Os++}function _u(){Os=Math.max(0,Os-1),Os||Sn()}function xu(e){w.template=JSON.parse(e),bo(e);const t=new Set(w.template.elements.map(n=>n.id));w.ui.selected=w.ui.selected.filter(n=>t.has(n)),wu()}function Fi(){Sn(),Hn.length&&(Gs.push(un),un=Hn.pop(),xu(un))}function Bl(){Sn(),Gs.length&&(Hn.push(un),un=Gs.pop(),xu(un))}const xt=H(()=>w.template.elements.filter(e=>w.ui.selected.includes(e.id)));function ku(e){const t=w.ui.selected;w.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function ap(){w.ui.selected=w.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Nl(e){if(!e.length)return null;const t=Math.min(...e.map(i=>i.x)),n=Math.min(...e.map(i=>i.y)),s=Math.max(...e.map(i=>i.x+i.w)),l=Math.max(...e.map(i=>i.y+i.h));return{x:t,y:n,w:s-t,h:l-n}}function Cu(e,t,n){const s=w.template.label,l=jn(e);if(ce){const d=w.template.table||ge.table||"ca_objects";if((l.type==="barcode"||l.type==="qr")&&!Us(l.source)&&(l.source=d+".idno"),Us(l.source)&&!w.template.fields[l.source]){const c=hu(l.source)||(l.source===d+".idno"?{label:"Numéro",group:"Fiche",kind:"bundle",bundle:l.source}:null);c&&(w.template.fields[l.source]=c)}}l.w=Math.min(l.w,Math.max(1,s.width-2*s.safety)),l.h=Math.min(l.h,Math.max(.5,s.height-2*s.safety)),l.type==="qr"&&(l.w=l.h=Math.min(l.w,l.h));const i=t??s.width/2,o=n??s.height/2;let r=i-l.w/2,u=o-l.h/2;if(w.ui.grid.snap){const d=w.ui.grid.step;r=Math.round(r/d)*d,u=Math.round(u/d)*d}return l.x=Ie(Cn(r,0,Math.max(0,s.width-l.w))),l.y=Ie(Cn(u,0,Math.max(0,s.height-l.h))),w.template.elements.push(l),w.ui.selected=[l.id],w.ui.panelTab="element",l}const up=200*1024;function cp({name:e,src:t,width:n,height:s}){w.template.images||(w.template.images=[]);const l={id:os(),name:e,src:t,width:n,height:s};return w.template.images.push(l),l}function dp(e){w.template.images=(w.template.images||[]).filter(t=>t.id!==e),w.template.elements=w.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function fp(e){return(w.template.images||[]).find(t=>t.id===e)||null}function Su(e,t,n){const s=fp(e);if(!s)return null;const l=w.template.label,i=Et("image"),o=Math.max(1,l.width-2*l.safety),r=Math.max(1,l.height-2*l.safety),u=s.width&&s.height?s.width/s.height:1;let d=Math.min(25,o),c=d/u;c>r&&(c=r,d=c*u),Object.assign(i,{imageId:e,fileName:s.name,fit:"contain",w:Ie(d),h:Ie(c)}),i.style.padding=0;const f=t??l.width/2,C=n??l.height/2;return i.x=Ie(Cn(f-d/2,0,Math.max(0,l.width-d))),i.y=Ie(Cn(C-c/2,0,Math.max(0,l.height-c))),w.template.elements.push(i),w.ui.selected=[i.id],i}function Ts(){const e=new Set(w.ui.selected);w.template.elements=w.template.elements.filter(t=>!e.has(t.id)||t.locked),w.ui.selected=[]}function $s(){const e=xt.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=os(),n.x=Ie(t.x+2),n.y=Ie(t.y+2),n.locked=!1,n});e.length&&(w.template.elements.push(...e),w.ui.selected=e.map(t=>t.id))}function pp(e,t){for(const n of xt.value)n.locked||(n.x=Ie(n.x+e),n.y=Ie(n.y+t))}function hr(e){const t=xt.value.filter(l=>!l.locked);if(!t.length)return;const n=w.template.label,s=t.length>1?Nl(t):{x:0,y:0,w:n.width,h:n.height};for(const l of t)e==="left"&&(l.x=s.x),e==="hcenter"&&(l.x=s.x+(s.w-l.w)/2),e==="right"&&(l.x=s.x+s.w-l.w),e==="top"&&(l.y=s.y),e==="vcenter"&&(l.y=s.y+(s.h-l.h)/2),e==="bottom"&&(l.y=s.y+s.h-l.h),l.x=Ie(l.x),l.y=Ie(l.y)}function vr(e){const t=xt.value.filter(c=>!c.locked);if(t.length<3)return;const n=e==="x"?"x":"y",s=e==="x"?"w":"h",l=[...t].sort((c,f)=>c[n]-f[n]),i=l[0],o=l[l.length-1],r=l.reduce((c,f)=>c+f[s],0),u=(o[n]+o[s]-i[n]-r)/(l.length-1);let d=i[n];for(const c of l)c[n]=Ie(d),d+=c[s]+u}function gr(e){const t=w.template.elements,n=new Set(w.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const l=t.filter(o=>n.has(o.id)),i=t.filter(o=>!n.has(o.id));w.template.elements=e==="front"?[...i,...l]:[...l,...i];return}const s=[...t];if(e==="up")for(let l=s.length-2;l>=0;l--)n.has(s[l].id)&&!n.has(s[l+1].id)&&([s[l],s[l+1]]=[s[l+1],s[l]]);else for(let l=1;l<s.length;l++)n.has(s[l].id)&&!n.has(s[l-1].id)&&([s[l],s[l-1]]=[s[l-1],s[l]]);w.template.elements=s}function mp(e,t){const n=[...w.template.elements],[s]=n.splice(e,1);n.splice(t,0,s),w.template.elements=n}function qe(e,t="info"){w.ui.toast={msg:e,kind:t,t:Date.now()};const n=w.ui.toast.t;setTimeout(()=>{w.ui.toast?.t===n&&(w.ui.toast=null)},3200)}async function Mu(e=null){const t=await yu(e||w.template.table||ge.table||"ca_objects");ds(t,{asNew:!0})}function hp(){const e=JSON.stringify(po(w.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),s=(w.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=`etiquette-${s||"modele"}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),qe("Modèle exporté")}function vp(e){const t=Rt(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",ds(t,{asNew:!0}),qe(`Modèle « ${t.name} » chargé depuis le fichier`)}function br(e,t){const n=w.template.label;n.width=Ie(e),n.height=Ie(t)}async function Js(){if(!w.ui.printing){Sn(),w.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(w.template)),t=await mo({template:e,templateId:null,sheet:e.sheet,records:Ue,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.engine==="server"&&qe(`Planche d'essai prête : ${t.labels} étiquette(s), ${t.pages} page(s)`)}catch(e){console.error(e),qe(e.message||"L'impression de la planche d'essai a échoué","error")}finally{w.ui.printing=!1}}}function Kn(e){return Array.isArray(e)?"["+e.map(Kn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Kn(e[t])).join(",")+"}":JSON.stringify(e??null)}const cs=se(null),ji=H(()=>cs.value===null||Kn(w.template)!==cs.value),Tu=H(()=>!!w.template.id&&!!st(w.template.id)&&Qt(w.template.scope));async function yr(e=null){await Zf(e);const t=w.template.id?st(w.template.id):null;t?cs.value=Kn(t.template):w.template.id&&(w.template.id=null,w.template.scope!=="file"&&(w.template.scope=null))}function ds(e,{asNew:t=!1}={}){Sn(),w.template=Rt(JSON.parse(JSON.stringify(e))),w.ui.selected=[],cs.value=t?null:Kn(w.template),Sn()}async function wr(){if(!Tu.value)return!1;const e=await ll(w.template,w.template.scope);return cs.value=Kn(e.template),bo(JSON.stringify(w.template)),qe(`Modèle « ${w.template.name} » enregistré`),!0}async function gp(e,t,n=null){w.template.name=e,w.template.id=null;const s=await ll(w.template,t,n);w.template.id=s.id,w.template.scope=t,cs.value=Kn(s.template),Sn(),qe(`Modèle « ${e} » enregistré`)}const $u=/SM-X30\d/i;function bp(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const _i=new URLSearchParams(location.search).get("appareil"),xi=bp("comodo_appareil");function yp(){return _i==="tablette"||_i==="ordinateur"?{tablet:_i==="tablette",source:"paramètre"}:xi==="tablette"||xi==="ordinateur"?{tablet:xi==="tablette",source:"cookie"}:$u.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const fs=it(yp());!fs.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{$u.test(e.model||"")&&Object.assign(fs,{tablet:!0,source:"client hint"})}).catch(()=>{});const wp=new URLSearchParams(location.search),ki=wp.get("from"),De=it({name:"editor",templateId:null}),ni=it({from:Hs[ki]?ki:"set",fromUrl:!!Hs[ki]}),_r={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Eu={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Nt=ce?window.LABELSTUDIO_BOOT:null,Ct=it({schema:Nt?Nt.schema&&Nt.schema.state||"error":"ok",engine:Nt?Nt.engine&&Nt.engine.state||"missing":"ok",rights:Nt?Nt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),Xn=()=>!fs.tablet&&Ct.schema!=="newer"&&!!(Ct.rights.editTemplates||Ct.rights.manageShared);function ml(e,t){De.name=e,De.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Eu[e]}`),t&&setTimeout(()=>qe(t),0)}function yo(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),s=ce?Nt.route&&_r[Nt.route]||"print":ni.fromUrl||fs.tablet?"print":"editor";if(De.name=_r[t]||s,De.templateId=n||null,["absent","error","outdated"].includes(Ct.schema)||De.name!=="install"&&De.name!=="config"&&Ct.engine!=="ok"){De.name!=="install"&&ml("install");return}if(De.name==="config"&&!Ct.rights.configure)return ml("print","La configuration est réservée aux administrateurs de labelStudio");if(fs.tablet&&(De.name==="editor"||De.name==="config"))return ml("print","La modification des modèles se fait sur ordinateur");if(De.name==="editor"&&!Xn())return ml("print","Vous n'avez pas le droit de modifier les modèles")}yo();window.addEventListener("hashchange",yo);function jt(e,t=null){const n="#/"+(Eu[e]||"imprimer")+(t?"/"+t:"");location.hash===n?yo():location.hash=n}const Pu=()=>ce?ge:Hs[ni.from];function _p(e){ni.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const hl=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:"38 × 99,1 mm",w:38,h:99.1},{id:"63x38",label:"63,5 × 38,1 mm",w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:"99,1 × 38,1 mm",w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],wo=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],Ci=10,Si=420,Te=(e,t)=>{const n=e.__vccOpts||e;for(const[s,l]of t)n[s]=l;return n},xp=["width","height","stroke-width"],kp=["d"],Cp={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},s=H(()=>n[t.name]||n.info);return(l,i)=>(m(),b("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(m(!0),b(te,null,be(s.value,(o,r)=>(m(),b("path",{key:r,d:o},null,8,kp))),128))],8,xp))}},D=Te(Cp,[["__scopeId","data-v-481046cf"]]),xs=new Map,Sp={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;Lf();const n=se(null),s=H(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||w.template?.images||[]).map(c=>c.id+":"+(c.src||"").length),eu.value]));function l(){const c=t.images||w.template?.images||[],f={label:t.label,elements:t.elements,images:c},C=t.fields||w.template?.fields||null;return Kt.renderLabel(f,t.record,{mode:t.mode==="fields"?"fields":"filled",today:ao(),cut:t.cut,editor:!0,fieldLabel:L=>C&&C[L]&&C[L].label||uo(L)})}function i(c){let f=xs.get(c);return f||(f=l(),xs.set(c,f),xs.size>300&&xs.delete(xs.keys().next().value)),f.cloneNode(!0)}let o=0,r=null;function u(){if(r=null,o=Date.now(),!n.value)return;const c=i(s.value);n.value.replaceChildren(c)}function d(){if(r)return;const c=Math.max(0,100-(Date.now()-o));c===0?u():r=setTimeout(u,c)}return Fe(s,d),wt(u),Mt(()=>clearTimeout(r)),(c,f)=>(m(),b("div",{ref_key:"host",ref:n,class:"lbl",style:Ae({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},si=Te(Sp,[["__scopeId","data-v-bd5a7a9d"]]),Mp={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=H(()=>t.template.label),s=H(()=>ce?lp(t.template):t.record),l=H(()=>Math.min(t.maxW/(n.value.width*ut),t.maxH/(n.value.height*ut),4));return(i,o)=>(m(),b("div",{class:"thumb",style:Ae({width:n.value.width*T(ut)*l.value+"px",height:n.value.height*T(ut)*l.value+"px",borderRadius:n.value.radius*T(ut)*l.value+"px"})},[a("div",{class:"inner",style:Ae({transform:`scale(${l.value})`})},[g(si,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:s.value},null,8,["label","elements","images","fields","record"])],4)],4))}},Qs=Te(Mp,[["__scopeId","data-v-cd9e6531"]]),Tp={class:"pcap"},$p=["title","onClick"],Ep={key:0,class:"more"},Pp={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const s=e,l=n,i=se(null),o=se(800);let r;wt(()=>{r=new ResizeObserver(([z])=>{o.value=z.contentRect.width}),r.observe(i.value)}),Mt(()=>r?.disconnect());const u=H(()=>s.template.label),d=H(()=>an(s.sheet,u.value)),c=H(()=>nl(d.value,s.sheet,s.records)),f=H(()=>d.value.paper),C=se(window.innerHeight),L=()=>{C.value=window.innerHeight};window.addEventListener("resize",L),Mt(()=>window.removeEventListener("resize",L));const A=H(()=>Math.min((o.value-8)/(f.value.w*ut),(C.value-s.reserve)/(f.value.h*ut),1.1)),M=z=>z+"mm";return t({pages:c,layout:d}),(z,V)=>(m(),b("div",{ref_key:"box",ref:i,class:"pages"},[(m(!0),b(te,null,be(c.value.slice(0,e.maxPages),(R,p)=>(m(),b("div",{key:p,class:"pwrap"},[a("div",Tp,"Planche "+S(p+1)+" sur "+S(c.value.length)+" · "+S(R.count)+" étiquette"+S(R.count>1?"s":""),1),a("div",{class:"page",style:Ae({width:f.value.w*T(ut)*A.value+"px",height:f.value.h*T(ut)*A.value+"px"})},[a("div",{class:"scaled",style:Ae({transform:`scale(${A.value})`,width:M(f.value.w),height:M(f.value.h)})},[(m(!0),b(te,null,be(R.cells,v=>(m(),b("div",{key:v.index,class:he(["cell",{used:v.used,blank:!v.used&&v.rec===null,out:v.out,pick:e.pickable&&p===0}]),style:Ae({left:M(v.x),top:M(v.y),width:M(u.value.width),height:M(u.value.height),borderRadius:M(u.value.radius)}),title:e.pickable&&p===0?"Commencer l'impression à cette case":"",onClick:P=>e.pickable&&p===0&&l("start",v.index)},[v.rec!==null?(m(),Se(si,{key:0,label:u.value,elements:e.template.elements,images:e.template.images,record:e.records[v.rec],cut:u.value.showCut},null,8,["label","elements","images","record","cut"])):F("",!0)],14,$p))),128))],4)],4)]))),128)),c.value.length>e.maxPages?(m(),b("p",Ep,"+ "+S(c.value.length-e.maxPages)+" planche(s) non affichée(s), incluses dans l'impression.",1)):F("",!0)],512))}},Au=Te(Pp,[["__scopeId","data-v-b4093ca9"]]),Ap={class:"tablet"},Lp={class:"ctxbar"},zp={class:"back",type:"button"},Ip={class:"kind"},Op={class:"ctitle"},Rp={class:"ccount"},Dp={class:"body"},Bp={class:"choose"},Np={class:"tabs",role:"tablist"},Vp=["aria-selected","onClick"],qp={key:0,class:"models"},Fp={key:0,class:"gtitle"},jp={key:0,class:"muted"},Up=["onClick"],Hp={class:"mthumb"},Kp={class:"mtxt"},Wp={class:"mname"},Gp={class:"msub"},Jp={class:"radio","aria-hidden":"true"},Qp={key:1,class:"empty"},Xp={key:1,class:"file"},Yp={key:0,class:"err"},Zp={class:"mthumb"},em={class:"mtxt"},tm={class:"mname"},nm={class:"msub"},sm={key:2,class:"fbtns"},lm={key:2,class:"settings"},im={class:"set"},om={class:"stepper"},rm=["disabled"],am=["disabled"],um={key:0,class:"set"},cm={class:"seg"},dm=["onClick"],fm=["aria-checked"],pm={key:1,class:"set"},mm={class:"stepper"},hm=["disabled"],vm=["disabled"],gm={key:2,class:"hint"},bm={class:"preview"},ym={class:"pinfo"},wm={key:1,class:"empty big"},_m={class:"action"},xm={key:0,class:"summary"},km=["disabled"],xr="labelstudio.print.last",Cm={__name:"TabletScreen",setup(e){const t=H(()=>Pu()),n=H(()=>t.value.records),s=(ne,Q)=>`${ne} ${Q}${ne>1?"s":""}`,l=[{id:"shared",icon:"users",label:"Partagés"},{id:"personal",icon:"user",label:"Mes modèles"},{id:"file",icon:"fileUp",label:"Fichier"}],i=se("shared"),o=se(null),r=se(null),u=se(!1),d=H(()=>(u.value?r.value:st(o.value)?.template)||null),c=H(()=>u.value?"file":st(o.value)?.scope);Fe(d,ne=>{ne&&pu(ne)},{immediate:!0});const f=H(()=>{const ne=d.value?.types;return ce&&ne?.length?n.value.filter(Q=>ne.includes(Q._type)):n.value}),C=H(()=>i.value==="shared"?[...sl||pt("region").length?[{id:"region",title:au,items:pt("region")}]:[],{id:"national",title:Ye.all,items:pt("national")}]:[{id:"personal",title:"",items:pt("personal")}]);function L(ne){o.value=ne,u.value=!1,localStorage.setItem(xr,ne)}function A(){const Q=[De.templateId,localStorage.getItem(xr)].find(pe=>pe&&st(pe))||pt("region")[0]?.id||pt("national")[0]?.id||Be.items[0]?.id;Q&&(o.value=Q,st(Q)?.scope==="personal"&&(i.value="personal"))}wt(()=>{Be.ready&&A()}),Fe(()=>Be.ready,ne=>{ne&&!o.value&&A()});const M=ne=>`${Qe(ne.label.width,1)} × ${Qe(ne.label.height,1)} mm · ${an(ne.sheet,ne.label).perPage} par planche ${ne.sheet.paper}`,z=se(null),V=se("");async function R(ne){const Q=ne.target.files?.[0];if(ne.target.value="",V.value="",!!Q)try{r.value=await go(Q)}catch(pe){r.value=null,V.value=pe.message}}function p(){u.value=!0}async function v(){const ne=JSON.parse(JSON.stringify(r.value));ne.id=null,ne.name=us(ne.name);const Q=await ll(ne,"personal");qe(`« ${ne.name} » enregistré dans Mes modèles`),r.value=null,i.value="personal",L(Q.id)}const P=se(1),_=se(!1),y=se(0),x=se(null);Fe(d,ne=>{_.value=!1,y.value=0,x.value=ne?.sheet.paper||null});const E=H(()=>{const ne=d.value;return ne?{...ne.sheet,paper:ne.sheet.allowPaperChange&&x.value?x.value:ne.sheet.paper,copies:P.value,start:_.value?y.value:0,fill:"successive",records:null}:null}),N=H(()=>d.value?an(E.value,d.value.label):null),Y=H(()=>d.value?nl(N.value,E.value,f.value):[]),q=H(()=>Y.value.reduce((ne,Q)=>ne+Q.count,0)),ue=H(()=>d.value?.sheet.allowPaperChange?wo.filter(ne=>an({...d.value.sheet,paper:ne.id},d.value.label).perPage>0):[]),_e=ne=>Math.min(Math.max(0,ne),Math.max(0,(N.value?.perPage||1)-1)),Ke=se(!1);async function Le(){if(!(!q.value||Ke.value)){Ke.value=!0;try{const ne=u.value?null:st(o.value),Q=await mo({template:d.value,templateId:ne?.serverId??null,revision:ne?.revision??null,sheet:E.value,records:f.value,table:t.value.table,sel:t.value.sel??null,context:u.value?"file":t.value.kind,device:"tablet",download:!1});Q.engine==="server"&&qe(`PDF prêt : ${s(Q.labels,"étiquette")}, ${s(Q.pages,"page")}`)}catch(ne){console.error(ne),qe(ne.message||"La génération du PDF a échoué","error")}finally{Ke.value=!1}}}return(ne,Q)=>(m(),b("div",Ap,[a("header",Lp,[a("button",zp,[g(D,{name:"arrowLeft",size:20}),a("span",null,S(t.value.back),1)]),a("span",Ip,[g(D,{name:t.value.kind==="set"?"layers":"search",size:14},null,8,["name"]),G(S(t.value.kindLabel),1)]),a("span",Op,S(t.value.title),1),a("span",Rp,S(s(T(ce)&&!d.value?T(ge).count:f.value.length,t.value.kind==="set"?"fiche":"résultat")),1)]),a("div",Dp,[a("section",Bp,[Q[14]||(Q[14]=a("h1",null,"Étiquettes à générer",-1)),a("div",Np,[(m(),b(te,null,be(l,pe=>a("button",{key:pe.id,type:"button",role:"tab","aria-selected":i.value===pe.id,class:he({on:i.value===pe.id}),onClick:re=>i.value=pe.id},[g(D,{name:pe.icon,size:20},null,8,["name"]),G(S(pe.label),1)],10,Vp)),64))]),i.value!=="file"?(m(),b("div",qp,[(m(!0),b(te,null,be(C.value,pe=>(m(),b(te,{key:pe.id},[pe.title?(m(),b("div",Fp,[g(D,{name:T(Un)[pe.id].icon,size:15},null,8,["name"]),G(S(pe.title),1),pe.id==="region"&&T(as)?(m(),b("span",jp," · "+S(T(as)),1)):F("",!0)])):F("",!0),(m(!0),b(te,null,be(pe.items,re=>(m(),b("button",{key:re.id,type:"button",class:he(["model",{sel:!u.value&&re.id===o.value}]),onClick:le=>L(re.id)},[a("span",Hp,[g(Qs,{template:re.template,record:f.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),a("span",Kp,[a("span",Wp,S(re.name),1),a("span",Gp,S(M(re.template)),1)]),a("span",Jp,[!u.value&&re.id===o.value?(m(),Se(D,{key:0,name:"check",size:18,stroke:2.5})):F("",!0)])],10,Up))),128)),pe.items.length?F("",!0):(m(),b("p",Qp,"Aucun modèle"+S(pe.id==="personal"?" personnel sur cette tablette":"")+".",1))],64))),128))])):(m(),b("div",Xp,[a("button",{type:"button",class:"pick-file",onClick:Q[0]||(Q[0]=pe=>z.value.click())},[g(D,{name:"fileUp",size:24}),Q[7]||(Q[7]=a("span",null,[a("strong",null,"Choisir un fichier de modèle"),a("small",null,"Fichier .json exporté depuis l'éditeur sur ordinateur")],-1))]),a("input",{ref_key:"fileInput",ref:z,type:"file",accept:".json,application/json",hidden:"",onChange:R},null,544),V.value?(m(),b("div",Yp,[g(D,{name:"warning",size:18}),G(S(V.value),1)])):F("",!0),r.value?(m(),b("div",{key:1,class:he(["fcard",{sel:u.value}])},[a("span",Zp,[g(Qs,{template:r.value,record:f.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),a("span",em,[a("span",tm,S(r.value.name),1),a("span",nm,S(M(r.value)),1)])],2)):F("",!0),r.value?(m(),b("div",sm,[a("button",{type:"button",class:"tbtn primary",onClick:p},[g(D,{name:"check",size:18}),Q[8]||(Q[8]=G("Utiliser",-1))]),a("button",{type:"button",class:"tbtn",onClick:v},[g(D,{name:"save",size:18}),Q[9]||(Q[9]=G("Enregistrer dans Mes modèles",-1))])])):F("",!0)])),d.value?(m(),b("div",lm,[a("div",im,[Q[10]||(Q[10]=a("span",{class:"slabel"},"Copies par fiche",-1)),a("div",om,[a("button",{type:"button",disabled:P.value<=1,"aria-label":"Moins",onClick:Q[1]||(Q[1]=pe=>P.value--)},[g(D,{name:"minus",size:22})],8,rm),a("output",null,S(P.value),1),a("button",{type:"button",disabled:P.value>=99,"aria-label":"Plus",onClick:Q[2]||(Q[2]=pe=>P.value++)},[g(D,{name:"plus",size:22})],8,am)])]),ue.value.length>1?(m(),b("div",um,[Q[11]||(Q[11]=a("span",{class:"slabel"},"Papier",-1)),a("div",cm,[(m(!0),b(te,null,be(ue.value,pe=>(m(),b("button",{key:pe.id,type:"button",class:he({on:E.value.paper===pe.id}),onClick:re=>x.value=pe.id},S(pe.id),11,dm))),128))])])):F("",!0),a("button",{type:"button",class:he(["toggle",{on:_.value}]),role:"switch","aria-checked":_.value,onClick:Q[3]||(Q[3]=pe=>_.value=!_.value)},[...Q[12]||(Q[12]=[a("span",{class:"slabel"},"Planche déjà entamée",-1),a("span",{class:"track"},[a("span",{class:"knob"})],-1)])],10,fm),_.value?(m(),b("div",pm,[Q[13]||(Q[13]=a("span",{class:"slabel"},"Première case libre",-1)),a("div",mm,[a("button",{type:"button",disabled:y.value<=0,"aria-label":"Case précédente",onClick:Q[4]||(Q[4]=pe=>y.value=_e(y.value-1))},[g(D,{name:"minus",size:22})],8,hm),a("output",null,S(y.value+1),1),a("button",{type:"button",disabled:y.value>=N.value.perPage-1,"aria-label":"Case suivante",onClick:Q[5]||(Q[5]=pe=>y.value=_e(y.value+1))},[g(D,{name:"plus",size:22})],8,vm)])])):F("",!0),_.value?(m(),b("p",gm,"Vous pouvez aussi toucher la case dans l'aperçu.")):F("",!0)])):F("",!0)]),a("section",bm,[d.value?(m(),b(te,{key:0},[a("div",ym,[a("strong",null,S(d.value.name),1),a("span",{class:he(["badge","b-"+c.value])},S(T(Un)[c.value]?.badge),3)]),g(Au,{template:d.value,sheet:E.value,records:f.value,"max-pages":3,reserve:260,pickable:_.value,onStart:Q[6]||(Q[6]=pe=>y.value=pe)},null,8,["template","sheet","records","pickable"])],64)):(m(),b("p",wm,"Choisissez un modèle."))])]),a("footer",_m,[d.value?(m(),b("span",xm,[a("strong",null,S(s(q.value,"étiquette")),1),G(" · "+S(s(Y.value.length,"planche"))+" "+S(E.value.paper),1)])):F("",!0),a("button",{type:"button",class:"generate",disabled:!d.value||!q.value||Ke.value,onClick:Le},[g(D,{name:"download",size:24}),G(S(Ke.value?"Génération en cours…":"Générer le PDF"),1)],8,km)])]))}},Sm=Te(Cm,[["__scopeId","data-v-f78687fa"]]),Mm=["aria-label"],Tm={class:"mbody scroll"},$m={key:0},Em={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,s=l=>{l.key==="Escape"&&(l.stopPropagation(),n("close"))};return wt(()=>window.addEventListener("keydown",s,!0)),Mt(()=>window.removeEventListener("keydown",s,!0)),(l,i)=>(m(),Se(Ic,{to:"body"},[a("div",{class:"backdrop",onPointerdown:i[1]||(i[1]=kt(o=>n("close"),["self"]))},[a("div",{class:he(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[a("header",null,[a("h2",null,S(e.title),1),a("button",{class:"icon-btn",title:"Fermer (Échap)",onClick:i[0]||(i[0]=o=>n("close"))},[g(D,{name:"x"})])]),a("div",Tm,[ss(l.$slots,"default",{},void 0)]),l.$slots.footer?(m(),b("footer",$m,[ss(l.$slots,"footer",{},void 0)])):F("",!0)],10,Mm)],32)]))}},Vl=Te(Em,[["__scopeId","data-v-c41d62b4"]]),Pm={class:"form"},Am={class:"dests"},Lm=["value"],zm={class:"dico"},Im={class:"dtxt"},Om=["value"],Rm={key:1,class:"hint"},Dm=["disabled"],Bm={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:"Enregistrer le modèle"}},emits:["save","close"],setup(e,{emit:t}){const n=e,s=t,l=se(n.name),i=se("personal"),o=se(wn[0]?.id??null),r=H(()=>[{id:"personal",icon:"user",label:"Mes modèles",hint:"Visible par vous seul·e"},...Qt("national")?[...sl?[{id:"region",icon:"pin",label:`Partagé · ${Ye.group}`,hint:Gf}]:[],{id:"national",icon:"globe",label:`Partagé · ${Ye.all}`,hint:Ye.allHint}]:[]]);function u(){l.value.trim()&&s("save",{name:l.value.trim(),scope:i.value,groupId:i.value==="region"?o.value:null})}return(d,c)=>(m(),Se(Vl,{title:e.title,onClose:c[4]||(c[4]=f=>s("close"))},{footer:we(()=>[a("button",{class:"btn ghost",onClick:c[3]||(c[3]=f=>s("close"))},"Annuler"),a("button",{class:"btn primary",disabled:!l.value.trim(),onClick:u},[g(D,{name:"save",size:15}),c[8]||(c[8]=G("Enregistrer",-1))],8,Dm)]),default:we(()=>[a("div",Pm,[c[6]||(c[6]=a("label",{class:"fl"},"Nom du modèle",-1)),Me(a("input",{"onUpdate:modelValue":c[0]||(c[0]=f=>l.value=f),class:"input big",autofocus:"",spellcheck:"false",onKeydown:rn(u,["enter"])},null,544),[[yt,l.value]]),c[7]||(c[7]=a("label",{class:"fl"},"Enregistrer dans",-1)),a("div",Am,[(m(!0),b(te,null,be(r.value,f=>(m(),b("label",{key:f.id,class:he(["dest",{on:i.value===f.id}])},[Me(a("input",{"onUpdate:modelValue":c[1]||(c[1]=C=>i.value=C),type:"radio",name:"dest",value:f.id},null,8,Lm),[[Ms,i.value]]),a("span",zm,[g(D,{name:f.icon,size:16},null,8,["name"])]),a("span",Im,[a("strong",null,S(f.label),1),a("span",null,S(f.hint),1)])],2))),128))]),i.value==="region"&&T(wn).length>1?(m(),b(te,{key:0},[c[5]||(c[5]=a("label",{class:"fl",for:"ls-save-group"},"Groupe",-1)),Me(a("select",{id:"ls-save-group","onUpdate:modelValue":c[2]||(c[2]=f=>o.value=f),class:"input"},[(m(!0),b(te,null,be(T(wn),f=>(m(),b("option",{key:f.id,value:f.id},S(f.name)+S(f.code?` (${f.code})`:""),9,Om))),128))],512),[[Ht,o.value]])],64)):F("",!0),T(Qt)("national")?F("",!0):(m(),b("p",Rm,[g(D,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),G(" Les modèles partagés ("+S(T(Jf))+") sont gérés par les administratrices. ",1)]))])]),_:1},8,["title"]))}},Nm=Te(Bm,[["__scopeId","data-v-eaab1cfa"]]),Vm={class:"picker"},qm={class:"tabs",role:"tablist"},Fm=["aria-selected","onClick"],jm={class:"tico"},Um={class:"ttxt"},Hm={class:"tlabel"},Km={key:0,class:"tcount"},Wm={class:"thint"},Gm={key:0,class:"search"},Jm={key:0},Qm={key:0,class:"muted"},Xm={class:"grid"},Ym=["onClick","onKeydown"],Zm={class:"preview"},eh={class:"meta"},th={class:"nrow"},nh=["title"],sh={class:"sub"},lh=["title","onClick"],ih=["onClick"],oh=["onClick"],rh={class:"cplus"},ah={key:1,class:"empty"},uh={key:0,class:"foot-hint"},ch={key:2,class:"section file"},dh={key:1,class:"note warn"},fh={key:2,class:"fpreview"},ph={class:"fthumb"},mh={class:"finfo"},hh={class:"fname"},vh={class:"sub"},gh={class:"fbtns"},bh={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:"Choisir"},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,s=t,l=[{id:"shared",icon:"users",label:"Modèles partagés",hint:"Définis par les administratrices, pour votre groupe ou pour tout l'établissement"},{id:"personal",icon:"user",label:"Mes modèles",hint:"Vos modèles personnels, que vous pouvez modifier"},{id:"file",icon:"fileUp",label:"Charger un fichier",hint:"Un modèle reçu ou exporté, au format .json"}],i=se(n.initialTab),o=se(""),r=E=>String(E).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),u=E=>{const N=r(o.value.trim());return N?E.filter(Y=>r(Y.name).includes(N)):E},d=H(()=>({shared:pt("national").length+pt("region").length,personal:pt("personal").length})),c=H(()=>(i.value==="shared"?d.value.shared:d.value.personal)>6),f=H(()=>i.value==="shared"?[...sl||pt("region").length?[{id:"region",title:au,sub:as?`Groupe ${as}`:"",items:u(pt("region"))}]:[],{id:"national",title:Ye.all,sub:Ye.allHint,items:u(pt("national"))}]:i.value==="personal"?[{id:"personal",title:"",items:u(pt("personal"))}]:[]);function C(E){const N=an(E.sheet,E.label);return{size:`${Qe(E.label.width,1)} × ${Qe(E.label.height,1)} mm`,paper:`${E.sheet.paper==="custom"?"Papier perso.":E.sheet.paper}${E.sheet.orientation==="landscape"?" paysage":""}`,per:N.perPage}}const L=se(null);function A(E){L.value={id:E.id,name:E.name}}async function M(){const E=L.value;E&&E.name.trim()&&await uu(E.id,E.name.trim()),L.value=null}async function z(E){const N=await ep(E.id);qe(`« ${N.name} » ajouté à Mes modèles`),i.value="personal"}async function V(E){confirm(`Supprimer le modèle « ${E.name} » ? Cette action est définitive.`)&&(await cu(E.id),qe("Modèle supprimé"))}const R=se(null),p=se(null),v=se(""),P=se(!1);async function _(E){v.value="",p.value=null;try{p.value=await go(E)}catch(N){v.value=N.message}}function y(E){P.value=!1;const N=E.dataTransfer.files?.[0];N&&_(N)}async function x(){const E=JSON.parse(JSON.stringify(p.value));E.id=null,E.name=us(E.name),await ll(E,"personal"),qe(`« ${E.name} » enregistré dans Mes modèles`),p.value=null,i.value="personal"}return(E,N)=>(m(),b("div",Vm,[a("div",qm,[(m(),b(te,null,be(l,Y=>a("button",{key:Y.id,role:"tab",class:he(["tab",{on:i.value===Y.id}]),"aria-selected":i.value===Y.id,onClick:q=>{i.value=Y.id,o.value=""}},[a("span",jm,[g(D,{name:Y.icon,size:18},null,8,["name"])]),a("span",Um,[a("span",Hm,[G(S(Y.label),1),Y.id!=="file"?(m(),b("span",Km,S(d.value[Y.id]),1)):F("",!0)]),a("span",Wm,S(Y.hint),1)])],10,Fm)),64))]),c.value?(m(),b("label",Gm,[g(D,{name:"search",size:15}),Me(a("input",{"onUpdate:modelValue":N[0]||(N[0]=Y=>o.value=Y),placeholder:"Filtrer les modèles par nom",spellcheck:"false"},null,512),[[yt,o.value]])])):F("",!0),i.value!=="file"?(m(),b(te,{key:1},[(m(!0),b(te,null,be(f.value,Y=>(m(),b("section",{key:Y.id,class:"section"},[Y.title?(m(),b("h3",Jm,[g(D,{name:T(Un)[Y.id].icon,size:15},null,8,["name"]),G(S(Y.title),1),Y.sub?(m(),b("span",Qm," · "+S(Y.sub),1)):F("",!0)])):F("",!0),a("div",Xm,[(m(!0),b(te,null,be(Y.items,q=>(m(),b("article",{key:q.id,class:he(["card",{sel:q.id===e.selectedId}]),tabindex:"0",onClick:ue=>s("pick",q.template),onKeydown:rn(ue=>s("pick",q.template),["enter"])},[a("div",Zm,[g(Qs,{template:q.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),a("div",eh,[a("div",th,[a("span",{class:"name",title:q.name},S(q.name),9,nh),a("span",{class:he(["badge","b-"+q.scope])},S(q.scope==="region"&&T(wn).length>1&&q.group?q.group.name:T(Un)[q.scope].badge),3)]),a("div",sh,S(C(q.template).size)+" · "+S(C(q.template).paper)+" · "+S(C(q.template).per)+" par planche",1)]),a("div",{class:"actions",onClick:N[1]||(N[1]=kt(()=>{},["stop"]))},[a("button",{class:"icon-btn sm",title:T(Un)[q.scope].shared?"Dupliquer dans mes modèles pour l'adapter":"Dupliquer",onClick:ue=>z(q)},[g(D,{name:"copy",size:14})],8,lh),T(Qt)(q.scope)?(m(),b(te,{key:0},[a("button",{class:"icon-btn sm",title:"Renommer",onClick:ue=>A(q)},[g(D,{name:"edit",size:14})],8,ih),a("button",{class:"icon-btn sm danger",title:"Supprimer",onClick:ue=>V(q)},[g(D,{name:"trash",size:14})],8,oh)],64)):F("",!0)])],42,Ym))),128)),Y.id==="personal"&&!o.value&&e.canCreate?(m(),b("button",{key:0,class:"card create",onClick:N[2]||(N[2]=q=>s("create"))},[a("span",rh,[g(D,{name:"plus",size:20})]),N[12]||(N[12]=a("span",{class:"name"},"Créer un modèle",-1)),N[13]||(N[13]=a("span",{class:"sub"},"Ouvre l'éditeur avec un modèle vierge",-1))])):F("",!0)]),!Y.items.length&&(Y.id!=="personal"||o.value)?(m(),b("p",ah,S(o.value?"Aucun modèle ne correspond à ce filtre.":"Aucun modèle dans cette catégorie pour le moment."),1)):F("",!0)]))),128)),i.value==="shared"?(m(),b("p",uh,[g(D,{name:"info",size:13}),N[14]||(N[14]=G(" Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter. ",-1)),T(Qt)("national")?(m(),b(te,{key:0},[G(" Mode administratrice actif : vous pouvez les renommer ou les supprimer.")],64)):F("",!0)])):F("",!0)],64)):(m(),b("section",ch,[p.value?F("",!0):(m(),b("div",{key:0,class:he(["drop",{over:P.value}]),onDragover:N[4]||(N[4]=kt(Y=>P.value=!0,["prevent"])),onDragleave:N[5]||(N[5]=Y=>P.value=!1),onDrop:kt(y,["prevent"]),onClick:N[6]||(N[6]=Y=>R.value.click())},[g(D,{name:"fileUp",size:30,stroke:1.5}),N[15]||(N[15]=a("strong",null,"Déposez un fichier de modèle ici",-1)),N[16]||(N[16]=a("span",null,[G("ou "),a("u",null,"choisissez un fichier"),G(" sur votre ordinateur (.json)")],-1)),a("input",{ref_key:"fileInput",ref:R,type:"file",accept:".json,application/json",hidden:"",onChange:N[3]||(N[3]=Y=>{_(Y.target.files[0]),Y.target.value=""})},null,544)],34)),v.value?(m(),b("div",dh,[g(D,{name:"warning",size:15}),a("span",null,S(v.value),1)])):F("",!0),p.value?(m(),b("div",fh,[a("div",ph,[g(Qs,{template:p.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),a("div",mh,[N[18]||(N[18]=a("span",{class:"badge b-file"},"Fichier",-1)),a("div",hh,S(p.value.name),1),a("div",vh,S(C(p.value).size)+" · "+S(C(p.value).paper)+" · "+S(C(p.value).per)+" par planche · "+S(p.value.elements.length)+" éléments",1),a("div",gh,[a("button",{class:"btn primary",onClick:N[7]||(N[7]=Y=>s("pick",p.value))},[g(D,{name:"check",size:15}),G(S(e.pickLabel)+" ce modèle",1)]),a("button",{class:"btn",onClick:x},[g(D,{name:"save",size:15}),N[17]||(N[17]=G("Enregistrer dans Mes modèles",-1))]),a("button",{class:"btn ghost",onClick:N[8]||(N[8]=Y=>p.value=null)},"Choisir un autre fichier")])])])):F("",!0)])),L.value?(m(),Se(Vl,{key:3,title:"Renommer le modèle",onClose:N[11]||(N[11]=Y=>L.value=null)},{footer:we(()=>[a("button",{class:"btn ghost",onClick:N[10]||(N[10]=Y=>L.value=null)},"Annuler"),a("button",{class:"btn primary",onClick:M},"Renommer")]),default:we(()=>[Me(a("input",{"onUpdate:modelValue":N[9]||(N[9]=Y=>L.value.name=Y),class:"input big",autofocus:"",onKeydown:rn(M,["enter"])},null,544),[[yt,L.value.name]])]),_:1})):F("",!0)]))}},Lu=Te(bh,[["__scopeId","data-v-9eab25ac"]]),yh={class:"tn"},wh={key:1,class:"dot",title:"Modifications non enregistrées"},_h={key:0,class:"menu",tabindex:"-1"},xh=["disabled"],kh={key:0,class:"mnote"},Ch={key:0,class:"hint",style:{"margin-top":"8px"}},Sh={__name:"TemplateMenu",setup(e,{expose:t}){const n=se(!1),s=se(null),l=se(""),i=se(null),o=H(()=>w.template),r=H(()=>o.value.scope?Un[o.value.scope]:null),u=H(()=>Tu.value);function d(){n.value=!1}function c(){return!ji.value||confirm("Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?")}async function f(){d(),await wr()||(s.value="save")}function C(){d(),s.value="saveas"}async function L({name:y,scope:x,groupId:E}){s.value=null,await gp(y,x,E)}function A(){d(),l.value=o.value.name,s.value="rename"}async function M(){const y=l.value.trim();y&&(o.value.name=y,o.value.id&&st(o.value.id)&&Qt(o.value.scope)&&(await uu(o.value.id,y),await wr()),s.value=null)}async function z(){d();const y=JSON.parse(JSON.stringify(o.value));y.id=null,y.scope=null,y.name=us(`${o.value.name} (copie)`),ds(y,{asNew:!0}),s.value="saveas"}async function V(){d(),!(!o.value.id||!Qt(o.value.scope))&&confirm(`Supprimer définitivement le modèle « ${o.value.name} » ?`)&&(await cu(o.value.id),o.value.id=null,o.value.scope=null,qe("Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)"))}function R(){d(),s.value="open"}function p(y){c()&&(ds(y,{asNew:y.scope==="file"}),s.value=null,qe(`Modèle « ${y.name} » ouvert`))}function v(){d(),s.value=null,c()&&Mu()}async function P(y){const x=y.target.files?.[0];if(y.target.value="",!!x)try{const E=await go(x);c()&&vp(E)}catch(E){qe(E.message,"error")}}function _(y){(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),y.shiftKey?C():f())}return t({onKey:_}),(y,x)=>(m(),b("div",{class:"tmenu",onFocusout:x[8]||(x[8]=E=>{E.currentTarget.contains(E.relatedTarget)||(n.value=!1)})},[a("button",{class:he(["tbtn",{on:n.value}]),title:"Modèle : ouvrir, enregistrer, renommer…",onClick:x[0]||(x[0]=E=>n.value=!n.value)},[g(D,{name:"folder",size:15}),a("span",yh,S(o.value.name),1),r.value?(m(),b("span",{key:0,class:he(["sb","b-"+o.value.scope])},S(r.value.badge),3)):F("",!0),T(ji)?(m(),b("span",wh)):F("",!0),g(D,{name:"chevronDown",size:13})],2),n.value?(m(),b("div",_h,[a("button",{onClick:f},[g(D,{name:"save",size:15}),x[9]||(x[9]=G("Enregistrer",-1)),x[10]||(x[10]=a("span",{class:"k"},"Ctrl S",-1))]),a("button",{onClick:C},[g(D,{name:"copy",size:15}),x[11]||(x[11]=G("Enregistrer sous…",-1)),x[12]||(x[12]=a("span",{class:"k"},"Maj Ctrl S",-1))]),a("button",{onClick:A},[g(D,{name:"edit",size:15}),x[13]||(x[13]=G("Renommer…",-1))]),a("button",{onClick:z},[g(D,{name:"copy",size:15}),x[14]||(x[14]=G("Dupliquer dans mes modèles…",-1))]),a("button",{disabled:!u.value,onClick:V},[g(D,{name:"trash",size:15}),x[15]||(x[15]=G("Supprimer de la bibliothèque",-1))],8,xh),x[20]||(x[20]=a("hr",null,null,-1)),a("button",{onClick:R},[g(D,{name:"folder",size:15}),x[16]||(x[16]=G("Ouvrir un modèle…",-1))]),a("button",{onClick:v},[g(D,{name:"fileNew",size:15}),x[17]||(x[17]=G("Nouveau modèle",-1))]),x[21]||(x[21]=a("hr",null,null,-1)),a("button",{onClick:x[1]||(x[1]=E=>{d(),i.value.click()})},[g(D,{name:"upload",size:15}),x[18]||(x[18]=G("Charger un fichier JSON…",-1))]),a("button",{onClick:x[2]||(x[2]=E=>{d(),T(hp)()})},[g(D,{name:"download",size:15}),x[19]||(x[19]=G("Exporter en fichier JSON",-1))]),o.value.scope&&!u.value&&o.value.scope!=="file"?(m(),b("p",kh," Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles. ")):F("",!0)])):F("",!0),a("input",{ref_key:"fileInput",ref:i,type:"file",accept:".json,application/json",hidden:"",onChange:P},null,544),s.value==="save"||s.value==="saveas"?(m(),Se(Nm,{key:1,name:s.value==="save"&&!o.value.id?o.value.name:o.value.scope&&!u.value?T(us)(o.value.name):o.value.name,title:s.value==="save"?"Enregistrer le modèle":"Enregistrer sous…",onSave:L,onClose:x[3]||(x[3]=E=>s.value=null)},null,8,["name","title"])):F("",!0),s.value==="rename"?(m(),Se(Vl,{key:2,title:"Renommer le modèle",onClose:x[6]||(x[6]=E=>s.value=null)},{footer:we(()=>[a("button",{class:"btn ghost",onClick:x[5]||(x[5]=E=>s.value=null)},"Annuler"),a("button",{class:"btn primary",onClick:M},"Renommer")]),default:we(()=>[Me(a("input",{"onUpdate:modelValue":x[4]||(x[4]=E=>l.value=E),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:rn(M,["enter"])},null,544),[[yt,l.value]]),o.value.scope&&!u.value?(m(),b("p",Ch,"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.")):F("",!0)]),_:1})):F("",!0),s.value==="open"?(m(),Se(Vl,{key:3,title:"Ouvrir un modèle",wide:"",onClose:x[7]||(x[7]=E=>s.value=null)},{default:we(()=>[g(Lu,{record:T(Ue)[0],"selected-id":o.value.id,"pick-label":"Ouvrir",onPick:p,onCreate:v},null,8,["record","selected-id"])]),_:1})):F("",!0)],32))}},Mh=Te(Sh,[["__scopeId","data-v-308152bc"]]),Th=["title"],$h=["checked"],Eh={class:"txt"},Ph={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(m(),b("label",{class:"check",title:e.title},[a("input",{type:"checkbox",checked:e.modelValue,onChange:l[0]||(l[0]=i=>n("update:modelValue",i.target.checked))},null,40,$h),l[1]||(l[1]=a("span",{class:"track"},[a("span",{class:"thumb"})],-1)),a("span",Eh,[ss(s.$slots,"default",{},()=>[G(S(e.label),1)])])],8,Th))}},cn=Te(Ph,[["__scopeId","data-v-7394cc48"]]),Ah=["aria-checked","title","onClick"],Lh={key:1},zh={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(m(),b("div",{class:he(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(m(!0),b(te,null,be(e.options,i=>(m(),b("button",{key:String(i.value),type:"button",role:"radio","aria-checked":e.modelValue===i.value,class:he({on:e.modelValue===i.value}),title:i.title||i.label,onClick:o=>n("update:modelValue",i.value)},[i.icon?(m(),Se(D,{key:0,name:i.icon,size:15},null,8,["name"])):F("",!0),i.label&&!e.iconOnly?(m(),b("span",Lh,S(i.label),1)):F("",!0)],10,Ah))),128))],2))}},Pt=Te(zh,[["__scopeId","data-v-2f45b723"]]),Ih={key:0,class:"adm"},Oh={key:0,class:"pop",tabindex:"-1"},Rh={class:"row2"},Dh={__name:"DemoMenu",setup(e){const t=se(!1),n=[{value:"set",label:"Ensemble"},{value:"search",label:"Recherche"}];return(s,l)=>T(ce)?F("",!0):(m(),b("div",{key:0,class:"demo",onFocusout:l[2]||(l[2]=i=>{i.currentTarget.contains(i.relatedTarget)||(t.value=!1)})},[a("button",{class:he(["dbtn",{on:t.value,admin:T(Zn).admin}]),title:"Réglages de démonstration",onClick:l[0]||(l[0]=i=>t.value=!t.value)},[g(D,{name:"flask",size:14}),l[3]||(l[3]=G("Démo",-1)),T(Zn).admin?(m(),b("span",Ih,"admin")):F("",!0)],2),t.value?(m(),b("div",Oh,[l[6]||(l[6]=a("div",{class:"ph"},"Simulation (démonstration)",-1)),a("div",Rh,[l[4]||(l[4]=a("span",null,"Arrivée depuis",-1)),g(Pt,{"model-value":T(ni).from,options:n,"onUpdate:modelValue":T(_p)},null,8,["model-value","onUpdate:modelValue"])]),g(cn,{modelValue:T(Zn).admin,"onUpdate:modelValue":l[1]||(l[1]=i=>T(Zn).admin=i)},{default:we(()=>[...l[5]||(l[5]=[G("Je suis administratrice",-1)])]),_:1},8,["modelValue"]),l[7]||(l[7]=a("p",{class:"hint"},"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).",-1))])):F("",!0)],32))}},zu=Te(Dh,[["__scopeId","data-v-9b7addbc"]]),Bh={class:"toolbar"},Nh=["title"],Vh={key:1,class:"sep"},qh={class:"screens"},Fh={class:"recnav",title:"Enregistrement d'exemple utilisé pour l'aperçu"},jh=["value"],Uh=["disabled"],Hh=["disabled"],Kh={__name:"Toolbar",setup(e,{expose:t}){const n=se(null),s=H(()=>ge.ready&&ge.back&&ge.back!=="Fermer"?ge.back:"Retour");function l(){tl()}t({onKey:d=>n.value?.onKey(d)});const i=[{value:"label",label:"Étiquette",icon:"label",title:"Édition de l'étiquette"},{value:"sheet",label:"Planche",icon:"sheet",title:"Aperçu de la planche complète"}],o=[{value:"filled",label:"Aperçu rempli",icon:"eye",title:"Afficher les valeurs d'exemple"},{value:"fields",label:"Champs",icon:"braces",title:"Afficher les noms des champs"}];function r(d){w.ui.view=d,d==="sheet"?w.ui.panelTab="sheet":w.ui.panelTab=w.ui.selected.length?"element":"label"}function u(d){const c=Ue.length;w.ui.record=(w.ui.record+d+c)%c}return(d,c)=>(m(),b("header",Bh,[T(ce)?(m(),b("button",{key:0,class:"back",type:"button",title:s.value,onClick:l},[g(D,{name:"arrowLeft",size:15}),G(S(s.value),1)],8,Nh)):F("",!0),T(ce)?(m(),b("span",Vh)):F("",!0),c[11]||(c[11]=Sd('<div class="brand" data-v-f08f35d0><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-f08f35d0><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-f08f35d0></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-f08f35d0></path></svg><span class="bname" data-v-f08f35d0>labelStudio</span></div>',1)),a("nav",qh,[c[9]||(c[9]=a("button",{class:"scr on",title:"Éditeur de modèles"},"Éditeur",-1)),a("button",{class:"scr",title:"Imprimer des étiquettes à partir d'une sélection",onClick:c[0]||(c[0]=f=>T(jt)("print"))},"Imprimer des étiquettes")]),c[12]||(c[12]=a("span",{class:"sep"},null,-1)),g(Mh,{ref_key:"menu",ref:n},null,512),c[13]||(c[13]=a("span",{class:"sep"},null,-1)),g(Pt,{"model-value":T(w).ui.view,options:i,"onUpdate:modelValue":r},null,8,["model-value"]),g(Pt,{modelValue:T(w).ui.mode,"onUpdate:modelValue":c[1]||(c[1]=f=>T(w).ui.mode=f),options:o},null,8,["modelValue"]),a("div",Fh,[a("button",{class:"icon-btn sm",title:"Enregistrement précédent",onClick:c[2]||(c[2]=f=>u(-1))},[g(D,{name:"chevronLeft",size:14})]),Me(a("select",{"onUpdate:modelValue":c[3]||(c[3]=f=>T(w).ui.record=f),class:"recsel"},[(m(!0),b(te,null,be(T(Ue),(f,C)=>(m(),b("option",{key:C,value:C},"Exemple "+S(C+1)+"/"+S(T(Ue).length)+" · "+S(T(Ha)(f)),9,jh))),128))],512),[[Ht,T(w).ui.record,void 0,{number:!0}]]),a("button",{class:"icon-btn sm",title:"Enregistrement suivant",onClick:c[4]||(c[4]=f=>u(1))},[g(D,{name:"chevronRight",size:14})])]),c[14]||(c[14]=a("span",{class:"sep"},null,-1)),a("button",{class:"icon-btn",disabled:!T(Rl).canUndo,title:"Annuler (Ctrl Z)",onClick:c[5]||(c[5]=(...f)=>T(Fi)&&T(Fi)(...f))},[g(D,{name:"undo"})],8,Uh),a("button",{class:"icon-btn",disabled:!T(Rl).canRedo,title:"Rétablir (Maj Ctrl Z)",onClick:c[6]||(c[6]=(...f)=>T(Bl)&&T(Bl)(...f))},[g(D,{name:"redo"})],8,Hh),c[15]||(c[15]=a("span",{class:"spacer"},null,-1)),g(zu),a("button",{class:"btn",title:"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)",onClick:c[7]||(c[7]=(...f)=>T(Js)&&T(Js)(...f))},[g(D,{name:"print",size:15}),c[10]||(c[10]=G("Planche d'essai",-1))]),a("button",{class:he(["icon-btn",{on:T(w).ui.panelOpen}]),title:"Afficher / masquer les propriétés",onClick:c[8]||(c[8]=f=>T(w).ui.panelOpen=!T(w).ui.panelOpen)},[g(D,{name:"panel"})],2)]))}},Wh=Te(Kh,[["__scopeId","data-v-f08f35d0"]]),Gh={class:"palette"},Jh={class:"head"},Qh={class:"title"},Xh={class:"count"},Yh={class:"search"},Zh={class:"list scroll"},e1=["onClick"],t1={class:"gname"},n1={class:"gcount"},s1={class:"fields"},l1=["onDragstart","onDblclick","onKeydown"],i1={class:"ficon"},o1={class:"ftext"},r1={class:"flabel"},a1={class:"fltxt"},u1={key:0,class:"used","aria-label":"Champ déjà présent","data-tip":"Champ déjà présent"},c1={class:"fsample"},d1={class:"grip"},f1={key:0,class:"none"},p1={class:"images"},m1={key:0,class:"dzerr"},h1={key:1,class:"thumbs"},v1=["title","onDragstart","onDblclick"],g1=["src"],b1={class:"tn"},y1=["onClick"],w1={class:"foot"},_1={__name:"FieldPalette",setup(e){const t=se(""),n=se(!1),s=se(""),l=se(null),i=it({}),o=H(()=>Ue[w.ui.record]||Ue[0]),r={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},u=_=>String(_).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),d=H(()=>new Set(w.template.elements.map(_=>_.source).filter(Boolean)));function c(_){const y=_.kind||"text";return y==="line"?"Trait horizontal ou vertical":y==="rect"?"Cadre, fond de couleur":y==="barcode"||y==="qr"?o.value?.ct_id??"":xf(_.key,o.value)}const f=H(()=>{const _=u(t.value.trim());return wi.value.map(y=>({...y,fields:y.fields.filter(x=>!_||u(x.label).includes(_)||u(c(x)).includes(_)||u(x.key).includes(_))})).filter(y=>y.fields.length)}),C=H(()=>f.value.reduce((_,y)=>_+y.fields.length,0)),L=_=>!!t.value.trim()||!i[_.id];async function A(_){s.value="";for(const y of _){const x=/\.jpe?g$/i.test(y.name);if(y.type!=="image/jpeg"||!x){s.value=`« ${y.name} » : seul le format JPEG est accepté.`;continue}if(y.size>up){s.value=`« ${y.name} » pèse ${Math.round(y.size/1024)} Ko : 200 Ko maximum.`;continue}const E=new Uint8Array(await y.slice(0,3).arrayBuffer());if(E[0]!==255||E[1]!==216||E[2]!==255){s.value=`« ${y.name} » n'est pas un vrai fichier JPEG.`;continue}const N=await new Promise((q,ue)=>{const _e=new FileReader;_e.onload=()=>q(_e.result),_e.onerror=ue,_e.readAsDataURL(y)}),Y=await new Promise(q=>{const ue=new Image;ue.onload=()=>q({width:ue.naturalWidth,height:ue.naturalHeight}),ue.onerror=()=>q(null),ue.src=N});if(!Y){s.value=`« ${y.name} » est illisible.`;continue}cp({name:y.name,src:N,...Y})}}function M(_){n.value=!1,A([..._.dataTransfer.files||[]])}function z(_){A([..._.target.files||[]]),_.target.value=""}function V(_,y){w.ui.mode="fields",y.dataTransfer.setData("text/x-image",_.id),y.dataTransfer.effectAllowed="copy"}function R(_){Su(_.id)}function p(_,y){w.ui.mode="fields",y.dataTransfer.setData("text/x-field",_.key),y.dataTransfer.setData("text/plain",_.label),y.dataTransfer.effectAllowed="copy"}function v(_){w.ui.mode="fields",w.ui.view!=="label"&&(w.ui.view="label"),Cu(_.key)}function P(){const _=wi.value.some(y=>!i[y.id]);wi.value.forEach(y=>{i[y.id]=_})}return(_,y)=>(m(),b("aside",Gh,[a("div",Jh,[a("div",Qh,[y[7]||(y[7]=a("span",null,"Champs",-1)),a("span",Xh,S(C.value),1),y[8]||(y[8]=a("span",{class:"spacer"},null,-1)),a("button",{class:"icon-btn sm",title:"Tout replier / déplier",onClick:P},[g(D,{name:"layers",size:14})])]),a("label",Yh,[g(D,{name:"search",size:14}),Me(a("input",{"onUpdate:modelValue":y[0]||(y[0]=x=>t.value=x),placeholder:"Rechercher un champ ou une valeur",spellcheck:"false",onKeydown:y[1]||(y[1]=rn(x=>t.value="",["esc"]))},null,544),[[yt,t.value]]),t.value?(m(),b("button",{key:0,class:"icon-btn sm",title:"Effacer",onClick:y[2]||(y[2]=x=>t.value="")},[g(D,{name:"x",size:12})])):F("",!0)])]),a("div",Zh,[(m(!0),b(te,null,be(f.value,x=>(m(),b("div",{key:x.id,class:"group"},[a("button",{class:"ghead",onClick:E=>i[x.id]=!i[x.id]},[g(D,{name:L(x)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),g(D,{name:x.icon,size:14,class:"gicon"},null,8,["name"]),a("span",t1,S(x.label),1),a("span",n1,S(x.fields.length),1)],8,e1),Me(a("ul",s1,[(m(!0),b(te,null,be(x.fields,E=>(m(),b("li",{key:E.key,class:"field",draggable:"true",tabindex:"0",title:"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre",onDragstart:N=>p(E,N),onDblclick:N=>v(E),onKeydown:rn(N=>v(E),["enter"])},[a("span",i1,[g(D,{name:r[E.kind||"text"],size:13},null,8,["name"])]),a("span",o1,[a("span",r1,[a("span",a1,S(E.label),1),d.value.has(E.key)?(m(),b("span",u1)):F("",!0)]),a("span",c1,S(c(E)||"—"),1)]),a("span",d1,[g(D,{name:"grip",size:14,stroke:2.6})])],40,l1))),128))],512),[[oo,L(x)]])]))),128)),f.value.length?F("",!0):(m(),b("div",f1,"Aucun champ ne correspond à « "+S(t.value)+" ».",1))]),a("div",p1,[a("div",{class:he(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:y[3]||(y[3]=kt(x=>n.value=x.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:y[4]||(y[4]=x=>n.value=!1),onDrop:kt(M,["prevent"]),onClick:y[5]||(y[5]=x=>l.value.click()),onKeydown:y[6]||(y[6]=rn(x=>l.value.click(),["enter"]))},[g(D,{name:"image",size:18}),y[9]||(y[9]=a("span",null,[a("strong",null,"Déposer une image"),a("br"),a("span",{class:"dzh"},"JPEG uniquement, 200 Ko maximum")],-1)),a("input",{ref_key:"fileInput",ref:l,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:z},null,544)],34),s.value?(m(),b("p",m1,S(s.value),1)):F("",!0),T(w).template.images&&T(w).template.images.length?(m(),b("ul",h1,[(m(!0),b(te,null,be(T(w).template.images,x=>(m(),b("li",{key:x.id,draggable:"true",title:`${x.name} — glisser sur l'étiquette`,onDragstart:E=>V(x,E),onDblclick:E=>R(x)},[a("img",{src:x.src,alt:""},null,8,g1),a("span",b1,S(x.name),1),a("button",{class:"icon-btn sm",title:"Retirer l'image (et ses occurrences sur l'étiquette)",onClick:kt(E=>T(dp)(x.id),["stop"])},[g(D,{name:"x",size:12})],8,y1)],40,v1))),128))])):F("",!0)]),a("div",w1,[g(D,{name:"info",size:13}),y[10]||(y[10]=a("span",null,"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.",-1))])]))}},x1=Te(_1,[["__scopeId","data-v-2fb808ae"]]),k1={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=se(null),s=se({w:0,h:0});let l;wt(()=>{l=new ResizeObserver(([o])=>{s.value={w:o.contentRect.width,h:o.contentRect.height}}),l.observe(n.value)}),Mt(()=>l?.disconnect());const i=[1,2,5,10,20,50,100,200,500];return Ec(()=>{const o=n.value,{w:r,h:u}=s.value;if(!o||!r||!u)return;const d=window.devicePixelRatio||1;o.width=Math.round(r*d),o.height=Math.round(u*d);const c=o.getContext("2d");c.setTransform(d,0,0,d,0,0);const f=t.orient==="h",C=f?r:u,L=f?u:r,A=t.scale,M=t.origin;c.fillStyle="#f7f8fa",c.fillRect(0,0,r,u);const z=M,V=M+t.length*A;if(c.fillStyle="#ffffff",f?c.fillRect(z,0,V-z,u):c.fillRect(0,z,r,V-z),t.sel){c.fillStyle="rgba(36, 86, 214, 0.14)";const y=M+t.sel[0]*A,x=M+t.sel[1]*A;f?c.fillRect(y,0,x-y,u):c.fillRect(0,y,r,x-y)}const R=i.find(y=>y*A>=46)||1e3,p=[1,10,100].includes(R)?10:[2,20,200].includes(R)?4:5;let v=R/p;v*A<4&&(v=R/2);const P=Math.floor(-M/A/v)*v,_=(C-M)/A;c.strokeStyle="#a3aab3",c.lineWidth=1,c.fillStyle="#6b737d",c.font="500 9.5px Inter, system-ui, sans-serif",c.textBaseline="top",c.beginPath();for(let y=P;y<=_+v;y+=v){const x=Math.round(y*1e6)/1e6,E=Math.round(M+x*A)+.5,N=Math.abs(x/R-Math.round(x/R))<1e-6,Y=!N&&Math.abs(x*2/R-Math.round(x*2/R))<1e-6,q=N?L:Y?L*.45:L*.25;if(f?(c.moveTo(E,u),c.lineTo(E,u-q)):(c.moveTo(r,E),c.lineTo(r-q,E)),N){const ue=String(Math.round(x));f?c.fillText(ue,E+3,2):(c.save(),c.translate(2,E+3),c.rotate(Math.PI/2),c.fillText(ue,0,-9),c.restore())}}if(c.stroke(),c.strokeStyle="#d5d9df",c.beginPath(),f?(c.moveTo(0,u-.5),c.lineTo(r,u-.5)):(c.moveTo(r-.5,0),c.lineTo(r-.5,u)),c.stroke(),t.cursor!=null){const y=Math.round(M+t.cursor*A)+.5;c.strokeStyle="#2456d6",c.beginPath(),f?(c.moveTo(y,0),c.lineTo(y,u)):(c.moveTo(0,y),c.lineTo(r,y)),c.stroke()}}),(o,r)=>(m(),b("canvas",{ref_key:"cv",ref:n,class:he(["ruler",e.orient])},null,2))}},kr=Te(k1,[["__scopeId","data-v-a44b84e0"]]),C1={class:"vfoot"},S1={class:"left"},M1={class:"zoom"},T1={key:0,class:"zmenu"},$1=["onMousedown"],E1={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,s=t,l=se(""),i=()=>{l.value=Math.round(n.zoom*100)+" %"};Fe(()=>n.zoom,i,{immediate:!0});function o(d){const c=parseFloat(String(l.value).replace(",","."));Number.isNaN(c)?i():s("zoom",c/100),d?.target?.blur()}const r=[10,25,50,75,100,150,200,300,400,600,800],u=se(!1);return(d,c)=>(m(),b("footer",C1,[a("div",S1,[ss(d.$slots,"default",{},void 0)]),a("div",M1,[a("button",{class:"icon-btn sm",title:"Zoom arrière (Ctrl −)",onClick:c[0]||(c[0]=f=>s("step",-1))},[g(D,{name:"zoomOut",size:15})]),a("div",{class:"zbox",onFocusout:c[3]||(c[3]=f=>u.value=!1)},[Me(a("input",{"onUpdate:modelValue":c[1]||(c[1]=f=>l.value=f),class:"zin",spellcheck:"false",title:"Zoom (Ctrl + molette)",onFocus:c[2]||(c[2]=f=>{f.target.select(),u.value=!0}),onKeydown:rn(o,["enter"]),onBlur:i},null,544),[[yt,l.value]]),u.value?(m(),b("div",T1,[(m(),b(te,null,be(r,f=>a("button",{key:f,class:he({on:Math.round(e.zoom*100)===f}),onMousedown:kt(C=>{s("zoom",f/100),u.value=!1,C.target.closest(".zbox").querySelector("input").blur()},["prevent"])},S(f)+" %",43,$1)),64))])):F("",!0)],32),a("button",{class:"icon-btn sm",title:"Zoom avant (Ctrl +)",onClick:c[4]||(c[4]=f=>s("step",1))},[g(D,{name:"zoomIn",size:15})]),c[9]||(c[9]=a("span",{class:"sep"},null,-1)),a("button",{class:"btn ghost sm",title:"Ajuster à l'écran (Ctrl 0)",onClick:c[5]||(c[5]=f=>s("fit"))},[g(D,{name:"fit",size:14}),c[7]||(c[7]=G("Ajuster",-1))]),a("button",{class:"btn ghost sm",title:"100 % = taille réelle (Ctrl 1)",onClick:c[6]||(c[6]=f=>s("actual"))},[g(D,{name:"actual",size:14}),c[8]||(c[8]=G("Taille réelle",-1))])])]))}},Iu=Te(E1,[["__scopeId","data-v-f7e334fa"]]),P1={class:"ruler-h"},A1={class:"ruler-v"},L1=["title","onPointerdown","onPointerenter"],z1=["onPointerdown"],I1={class:"dim"},O1=["value"],R1={class:"coord"},D1={class:"coord sel"},B1={class:"warn-chip",title:"Éléments qui dépassent la marge de sécurité"},Cr=56,Sr=.1,Mr=8,N1={__name:"LabelCanvas",setup(e){const t=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],n=se(null),s=se(null),l=se({w:800,h:600}),i=se({x:0,y:0}),o=se([]),r=se(null),u=se(!1),d=se(!1),c=se(null),f=H(()=>w.template.label),C=H(()=>w.template.elements),L=H(()=>w.ui.zoom),A=H(()=>ut*L.value),M=H(()=>f.value.width*A.value),z=H(()=>f.value.height*A.value),V=H(()=>Math.max(l.value.w,M.value+Cr*2)),R=H(()=>Math.max(l.value.h,z.value+Cr*2)),p=H(()=>Math.round((V.value-M.value)/2)),v=H(()=>Math.round((R.value-z.value)/2)),P=H(()=>Ue[w.ui.record]||Ue[0]),_=H(()=>Nl(xt.value)),y=H(()=>xt.value.length===1?xt.value[0]:null),x=$=>({left:$.x*A.value+"px",top:$.y*A.value+"px",width:$.w*A.value+"px",height:$.h*A.value+"px"}),E=H(()=>{const $=f.value.safety,I=f.value.width,O=f.value.height;return new Set(C.value.filter(j=>!j.hidden&&$>0&&(j.x<$-.01||j.y<$-.01||j.x+j.w>I-$+.01||j.y+j.h>O-$+.01)).map(j=>j.id))}),N=H(()=>{const I=w.ui.grid.step*A.value,O=10*A.value,j=[],ie=[];return O>=8&&(j.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),ie.push(`${O}px ${O}px`,`${O}px ${O}px`)),I>=6&&(j.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),ie.push(`${I}px ${I}px`,`${I}px ${I}px`)),{backgroundImage:j.join(","),backgroundSize:ie.join(",")}});let Y;wt(()=>{Y=new ResizeObserver(([I])=>{l.value={w:I.contentRect.width,h:I.contentRect.height}}),Y.observe(n.value);const $=n.value.getBoundingClientRect();l.value={w:$.width,h:$.height},Object.assign(gn,{fit:Ke,actual:()=>ue(1),zoomIn:()=>_e(1),zoomOut:()=>_e(-1)}),yn(Ke)}),Mt(()=>{Y?.disconnect(),Object.assign(gn,{fit:null,actual:null,zoomIn:null,zoomOut:null})});function q(){i.value={x:n.value.scrollLeft,y:n.value.scrollTop}}function ue($,I,O){$=Cn($,Sr,Mr);const j=n.value,ie=j.getBoundingClientRect(),de=I??ie.left+ie.width/2,ve=O??ie.top+ie.height/2,me=(de-ie.left+j.scrollLeft-p.value)/A.value,$e=(ve-ie.top+j.scrollTop-v.value)/A.value;w.ui.zoom=$,yn(()=>{j.scrollLeft=p.value+me*A.value-(de-ie.left),j.scrollTop=v.value+$e*A.value-(ve-ie.top),q()})}function _e($){const I=L.value,O=$>0?t.find(j=>j>I+.001):[...t].reverse().find(j=>j<I-.001);ue(O??I)}function Ke(){const $=n.value;if(!$)return;const I=$.getBoundingClientRect(),O=Cn(Math.min((I.width-80)/(f.value.width*ut),(I.height-80)/(f.value.height*ut)),Sr,Mr);w.ui.zoom=Math.round(O*100)/100,yn(()=>{$.scrollLeft=($.scrollWidth-$.clientWidth)/2,$.scrollTop=($.scrollHeight-$.clientHeight)/2,q()})}let Le;Fe(()=>[f.value.width,f.value.height],()=>{clearTimeout(Le),Le=setTimeout(Ke,250)});function ne($){if(!($.ctrlKey||$.metaKey))return;$.preventDefault();const I=Math.exp(-$.deltaY*($.deltaMode===1?.05:.0022));ue(L.value*I,$.clientX,$.clientY)}function Q($){const I=s.value.getBoundingClientRect();return{x:($.clientX-I.left)/A.value,y:($.clientY-I.top)/A.value}}function pe($){const I=f.value.width,O=f.value.height,j=f.value.safety,ie=[0,I/2,I],de=[0,O/2,O];j>0&&(ie.push(j,I-j),de.push(j,O-j));for(const ve of C.value)$.has(ve.id)||ve.hidden||(ie.push(ve.x,ve.x+ve.w/2,ve.x+ve.w),de.push(ve.y,ve.y+ve.h/2,ve.y+ve.h));return{xs:ie,ys:de}}function re($,I,O){let j=null;for(const ie of $)for(const de of I){const ve=de-ie;Math.abs(ve)<=O&&(!j||Math.abs(ve)<Math.abs(j.d))&&(j={d:ve,t:de})}return j}const le=$=>Math.round($/w.ui.grid.step)*w.ui.grid.step;let oe=null;function Tn(){window.addEventListener("pointermove",pn),window.addEventListener("pointerup",hs),window.addEventListener("pointercancel",hs)}function il(){window.removeEventListener("pointermove",pn),window.removeEventListener("pointerup",hs),window.removeEventListener("pointercancel",hs)}function li($,I){if(I.button!==0)return;if(I.stopPropagation(),I.shiftKey||I.ctrlKey||I.metaKey){if(ku($.id),!w.ui.selected.includes($.id))return}else w.ui.selected.includes($.id)||(w.ui.selected=[$.id]);w.ui.panelTab="element";const O=xt.value.filter(j=>!j.locked);O.length&&(oe={kind:"move",el:$,p0:Q(I),moved:!1,shift:I.shiftKey,starts:O.map(j=>({el:j,x:j.x,y:j.y})),bb:Nl(O),targets:pe(new Set(O.map(j=>j.id)))},qi(),Tn())}function $n($,I){if(I.button!==0||!y.value)return;I.stopPropagation();const O=y.value;oe={kind:"resize",el:O,dir:$,p0:Q(I),r0:{x:O.x,y:O.y,w:O.w,h:O.h},targets:pe(new Set([O.id]))},qi(),Tn()}function Wn($){if($.button!==0)return;const I=Q($);$.shiftKey||$.ctrlKey||$.metaKey||(w.ui.selected=[]),oe={kind:"marquee",p0:I,base:[...w.ui.selected],moved:!1},Tn()}function En($,I,O){if(O)return{v:$,g:null};const j=5/A.value;if(w.ui.smartGuides){const ie=re([$],I==="x"?oe.targets.xs:oe.targets.ys,j);if(ie)return{v:ie.t,g:ie.t}}return{v:w.ui.grid.snap?le($):$,g:null}}function pn($){if(!oe)return;const I=Q($);if(w.ui.cursor=I,oe.kind==="move"){let O=I.x-oe.p0.x,j=I.y-oe.p0.y;if(!oe.moved&&Math.hypot(O,j)*A.value<3)return;oe.moved=!0,$.shiftKey&&(Math.abs(O)>Math.abs(j)?j=0:O=0);const ie=oe.bb,de={x:ie.x+O,y:ie.y+j},ve=[];if(!$.altKey){const me=5/A.value,$e=w.ui.smartGuides?re([de.x,de.x+ie.w/2,de.x+ie.w],oe.targets.xs,me):null;$e?(O+=$e.d,ve.push({axis:"x",pos:$e.t})):w.ui.grid.snap&&(O+=le(de.x)-de.x);const Oe=w.ui.smartGuides?re([de.y,de.y+ie.h/2,de.y+ie.h],oe.targets.ys,me):null;Oe?(j+=Oe.d,ve.push({axis:"y",pos:Oe.t})):w.ui.grid.snap&&(j+=le(de.y)-de.y)}for(const me of oe.starts)me.el.x=Ie(me.x+O),me.el.y=Ie(me.y+j);o.value=ve}else if(oe.kind==="resize"){const{r0:O,dir:j,el:ie}=oe,de=I.x-oe.p0.x,ve=I.y-oe.p0.y;let me=O.x,$e=O.y,Oe=O.x+O.w,je=O.y+O.h;const vs=[],Xe=(Dt,dt)=>(Dt.g!=null&&vs.push({axis:dt,pos:Dt.g}),Dt.v);j.includes("w")&&(me=Xe(En(me+de,"x",$.altKey),"x")),j.includes("e")&&(Oe=Xe(En(Oe+de,"x",$.altKey),"x")),j.includes("n")&&($e=Xe(En($e+ve,"y",$.altKey),"y")),j.includes("s")&&(je=Xe(En(je+ve,"y",$.altKey),"y"));const ct=ie.type==="line"?.2:1,Gn=ie.type==="line"?.2:1;Oe-me<ct&&(j.includes("w")?me=Oe-ct:Oe=me+ct),je-$e<Gn&&(j.includes("n")?$e=je-Gn:je=$e+Gn);const gs=ie.type==="qr"||(ie.type==="image"?!$.shiftKey:$.shiftKey);if(gs&&j.length===1&&ie.type==="image"){const Dt=O.w/O.h;if(j==="e"||j==="w"){const dt=(Oe-me)/Dt,Tt=O.y+O.h/2;$e=Tt-dt/2,je=Tt+dt/2}else{const dt=(je-$e)*Dt,Tt=O.x+O.w/2;me=Tt-dt/2,Oe=Tt+dt/2}}if(gs&&j.length===2){const Dt=O.w/O.h;let dt=Oe-me,Tt=je-$e;dt/Tt>Dt?Tt=dt/Dt:dt=Tt*Dt,j.includes("w")?me=Oe-dt:Oe=me+dt,j.includes("n")?$e=je-Tt:je=$e+Tt}ie.x=Ie(me),ie.y=Ie($e),ie.w=Ie(Oe-me),ie.h=Ie(je-$e),o.value=vs}else if(oe.kind==="marquee"){const O=Math.min(oe.p0.x,I.x),j=Math.min(oe.p0.y,I.y),ie=Math.abs(I.x-oe.p0.x),de=Math.abs(I.y-oe.p0.y);if(!oe.moved&&Math.hypot(ie,de)*A.value<3)return;oe.moved=!0,r.value={x:O,y:j,w:ie,h:de};const ve=C.value.filter(me=>!me.locked&&!me.hidden&&me.x<O+ie&&me.x+me.w>O&&me.y<j+de&&me.y+me.h>j).map(me=>me.id);w.ui.selected=[...new Set([...oe.base,...ve])]}}function hs(){oe&&(oe.kind==="move"&&!oe.moved&&!oe.shift&&w.ui.selected.length>1&&(w.ui.selected=[oe.el.id]),oe.kind!=="marquee"&&_u(),oe=null,o.value=[],r.value=null,il())}let h=null;function k($){(w.ui.spaceDown||$.button===1)&&($.preventDefault(),$.stopPropagation(),h={x:$.clientX,y:$.clientY,sl:n.value.scrollLeft,st:n.value.scrollTop},d.value=!0,window.addEventListener("pointermove",B),window.addEventListener("pointerup",J,{once:!0}))}function B($){n.value.scrollLeft=h.sl-($.clientX-h.x),n.value.scrollTop=h.st-($.clientY-h.y)}function J(){window.removeEventListener("pointermove",B),d.value=!1,h=null}function U($){s.value&&(w.ui.cursor=Q($))}function W($){!$.dataTransfer.types.includes("text/x-field")&&!$.dataTransfer.types.includes("text/x-image")||($.preventDefault(),$.dataTransfer.dropEffect="copy",u.value=!0,w.ui.cursor=Q($))}function ee($){u.value=!1;const I=Q($),O=$.dataTransfer.getData("text/x-image");if(O){$.preventDefault(),Su(O,I.x,I.y);return}const j=$.dataTransfer.getData("text/x-field");j&&($.preventDefault(),Cu(j,I.x,I.y))}const Z=["nw","n","ne","e","se","s","sw","w"],X=$=>({left:($.includes("w")?0:$.includes("e")?100:50)+"%",top:($.includes("n")?0:$.includes("s")?100:50)+"%"}),K=H(()=>{const $=w.ui.cursor;return $?`X ${Qe($.x,1)}  Y ${Qe($.y,1)} mm`:"—"}),ae=[.5,1,2,5];return($,I)=>(m(),b("div",{class:he(["canvas",{space:T(w).ui.spaceDown,panning:d.value}])},[I[12]||(I[12]=a("div",{class:"corner",title:"Unités : millimètres"},"mm",-1)),a("div",P1,[g(kr,{orient:"h",origin:p.value-i.value.x,scale:A.value,length:f.value.width,sel:_.value?[_.value.x,_.value.x+_.value.w]:null,cursor:T(w).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),a("div",A1,[g(kr,{orient:"v",origin:v.value-i.value.y,scale:A.value,length:f.value.height,sel:_.value?[_.value.y,_.value.y+_.value.h]:null,cursor:T(w).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),a("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:q,onWheel:ne,onPointerdownCapture:k,onPointerdown:Wn,onPointermove:U,onPointerleave:I[1]||(I[1]=O=>T(w).ui.cursor=null),onDragover:W,onDragleave:I[2]||(I[2]=O=>u.value=!1),onDrop:ee},[a("div",{class:"stage",style:Ae({width:V.value+"px",height:R.value+"px"})},[a("div",{ref_key:"layer",ref:s,class:he(["layer",{dropping:u.value}]),style:Ae({left:p.value+"px",top:v.value+"px",width:M.value+"px",height:z.value+"px"})},[a("div",{class:he(["paper",{cut:f.value.showCut}]),style:Ae({borderRadius:f.value.radius*A.value+"px"})},null,6),a("div",{class:"scaled",style:Ae({transform:`scale(${L.value})`})},[g(si,{label:f.value,elements:C.value,record:P.value,mode:T(w).ui.mode},null,8,["label","elements","record","mode"])],4),T(w).ui.grid.show?(m(),b("div",{key:0,class:"grid",style:Ae([N.value,{borderRadius:f.value.radius*A.value+"px"}])},null,4)):F("",!0),f.value.showSafety&&f.value.safety>0?(m(),b("div",{key:1,class:"safety",style:Ae({inset:f.value.safety*A.value+"px",borderRadius:Math.max(0,f.value.radius-f.value.safety)*A.value+"px"})},null,4)):F("",!0),(m(!0),b(te,null,be(C.value,O=>Me((m(),b("div",{key:O.id,class:he(["hit",{sel:T(w).ui.selected.includes(O.id),locked:O.locked,warn:E.value.has(O.id),hover:c.value===O.id,thin:O.type==="line"}]),style:Ae(x(O)),title:T(zl)(O),onPointerdown:j=>li(O,j),onPointerenter:j=>c.value=O.id,onPointerleave:I[0]||(I[0]=j=>c.value=null)},null,46,L1)),[[oo,!O.hidden]])),128)),_.value&&T(xt).length>1?(m(),b("div",{key:2,class:"multi",style:Ae(x(_.value))},null,4)):F("",!0),y.value&&!y.value.locked?(m(),b("div",{key:3,class:"handles",style:Ae(x(y.value))},[(m(),b(te,null,be(Z,O=>a("span",{key:O,class:he(["hdl","hdl-"+O]),style:Ae(X(O)),onPointerdown:j=>$n(O,j)},null,46,z1)),64)),a("span",I1,S(T(Qe)(y.value.w,1))+" × "+S(T(Qe)(y.value.h,1)),1)],4)):F("",!0),(m(!0),b(te,null,be(o.value,(O,j)=>(m(),b("div",{key:j,class:he(["guide",O.axis]),style:Ae(O.axis==="x"?{left:O.pos*A.value+"px"}:{top:O.pos*A.value+"px"})},null,6))),128)),r.value?(m(),b("div",{key:4,class:"marquee",style:Ae(x(r.value))},null,4)):F("",!0)],6),C.value.length?F("",!0):(m(),b("div",{key:0,class:"empty-hint",style:Ae({top:v.value+z.value+16+"px"})},[g(D,{name:"cursor",size:14}),I[8]||(I[8]=G(" Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette ",-1))],4))],4)],544),g(Iu,{class:"foot",zoom:L.value,onZoom:ue,onStep:_e,onFit:Ke,onActual:I[7]||(I[7]=O=>ue(1))},{default:we(()=>[a("button",{class:he(["icon-btn sm",{on:T(w).ui.grid.show}]),title:"Afficher la grille",onClick:I[3]||(I[3]=O=>T(w).ui.grid.show=!T(w).ui.grid.show)},[g(D,{name:"grid",size:15})],2),a("button",{class:he(["icon-btn sm",{on:T(w).ui.grid.snap}]),title:"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)",onClick:I[4]||(I[4]=O=>T(w).ui.grid.snap=!T(w).ui.grid.snap)},[g(D,{name:"magnet",size:15})],2),Me(a("select",{"onUpdate:modelValue":I[5]||(I[5]=O=>T(w).ui.grid.step=O),class:"step",title:"Pas de la grille"},[(m(),b(te,null,be(ae,O=>a("option",{key:O,value:O},S(T(Qe)(O,1))+" mm",9,O1)),64))],512),[[Ht,T(w).ui.grid.step,void 0,{number:!0}]]),a("button",{class:he(["icon-btn sm",{on:T(w).ui.smartGuides}]),title:"Repères d'alignement",onClick:I[6]||(I[6]=O=>T(w).ui.smartGuides=!T(w).ui.smartGuides)},[g(D,{name:"guides",size:15})],2),I[11]||(I[11]=a("span",{class:"sep"},null,-1)),a("span",R1,S(K.value),1),_.value?(m(),b(te,{key:0},[I[9]||(I[9]=a("span",{class:"sep"},null,-1)),a("span",D1,S(T(xt).length>1?T(xt).length+" éléments · ":"")+S(T(Qe)(_.value.w,1))+" × "+S(T(Qe)(_.value.h,1))+" mm ",1)],64)):F("",!0),E.value.size?(m(),b(te,{key:1},[I[10]||(I[10]=a("span",{class:"sep"},null,-1)),a("span",B1,[g(D,{name:"warning",size:13}),G(" "+S(E.value.size)+" hors marge ",1)])],64)):F("",!0)]),_:1},8,["zoom"])],2))}},V1=Te(N1,[["__scopeId","data-v-7d1b279e"]]),q1={class:"pages"},F1={key:0,class:"empty"},j1={class:"page-head"},U1={class:"pname"},H1={class:"muted"},K1={class:"muted"},W1=["title","onClick"],G1={key:1,class:"used-tag"},J1={key:1,class:"more"},Q1={class:"info"},X1={class:"info"},Y1={class:"info"},Z1={class:"warn-chip"},Mi=12,ev={__name:"SheetPreview",setup(e){const t=se(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],s=H(()=>w.template.sheet),l=H(()=>w.template.label),i=H(()=>an(s.value,l.value)),o=H(()=>nl(i.value,s.value,Ue)),r=H(()=>w.ui.sheetZoom),u=H(()=>ut*r.value),d=H(()=>i.value.paper),c=H(()=>o.value.reduce((_,y)=>_+y.count,0)),f=H(()=>o.value.slice(0,Mi));wt(()=>{Object.assign(gn,{fit:A,actual:()=>C(1),zoomIn:()=>L(1),zoomOut:()=>L(-1)}),yn(A)}),Mt(()=>Object.assign(gn,{fit:null,actual:null,zoomIn:null,zoomOut:null}));function C(_,y,x){_=Cn(_,.1,8);const E=t.value,N=E.getBoundingClientRect(),Y=(y??N.left+N.width/2)-N.left,q=(x??N.top+N.height/2)-N.top,ue=(E.scrollLeft+Y)/E.scrollWidth,_e=(E.scrollTop+q)/E.scrollHeight;w.ui.sheetZoom=_,yn(()=>{E.scrollLeft=ue*E.scrollWidth-Y,E.scrollTop=_e*E.scrollHeight-q})}function L(_){const y=r.value,x=_>0?n.find(E=>E>y+.001):[...n].reverse().find(E=>E<y-.001);C(x??y)}function A(){const _=t.value;if(!_)return;const y=_.getBoundingClientRect(),x=Math.min((y.width-96)/(d.value.w*ut),(y.height-110)/(d.value.h*ut));w.ui.sheetZoom=Math.round(Cn(x,.1,8)*100)/100,yn(()=>{_.scrollTop=0,_.scrollLeft=(_.scrollWidth-_.clientWidth)/2})}function M(_){(_.ctrlKey||_.metaKey)&&(_.preventDefault(),C(r.value*Math.exp(-_.deltaY*(_.deltaMode===1?.05:.0022)),_.clientX,_.clientY))}let z=null;const V=se(!1);function R(_){(w.ui.spaceDown||_.button===1)&&(_.preventDefault(),z={x:_.clientX,y:_.clientY,sl:t.value.scrollLeft,st:t.value.scrollTop},V.value=!0,window.addEventListener("pointermove",p),window.addEventListener("pointerup",()=>{window.removeEventListener("pointermove",p),V.value=!1},{once:!0}))}function p(_){t.value.scrollLeft=z.sl-(_.clientX-z.x),t.value.scrollTop=z.st-(_.clientY-z.y)}function v(_,y){_!==0||w.ui.spaceDown||(s.value.start=s.value.start===y.index?0:y.index)}const P=_=>_+"mm";return(_,y)=>(m(),b("div",{class:he(["sheetview",{space:T(w).ui.spaceDown,panning:V.value}])},[a("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:M,onPointerdown:R},[a("div",q1,[i.value.perPage?F("",!0):(m(),b("div",F1,[g(D,{name:"warning",size:18}),y[1]||(y[1]=a("div",null,[a("strong",null,"Aucune étiquette ne tient sur la planche."),a("br"),G(" Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille. ")],-1))])),(m(!0),b(te,null,be(f.value,(x,E)=>(m(),b("div",{key:E,class:"page-wrap"},[a("div",j1,[a("span",U1,[G("Planche "+S(E+1),1),a("span",H1," / "+S(o.value.length),1)]),a("span",K1,S(x.count)+" étiquette"+S(x.count>1?"s":""),1)]),a("div",{class:"page",style:Ae({width:d.value.w*u.value+"px",height:d.value.h*u.value+"px"})},[a("div",{class:"scaled",style:Ae({transform:`scale(${r.value})`,width:P(d.value.w),height:P(d.value.h)})},[a("div",{class:"margins",style:Ae({left:P(s.value.margins.left),top:P(s.value.margins.top),right:P(s.value.margins.right),bottom:P(s.value.margins.bottom)})},null,4),(m(!0),b(te,null,be(x.cells,N=>(m(),b("div",{key:N.index,class:he(["cell",{used:N.used,blank:!N.used&&N.rec===null,out:N.out,first:E===0}]),style:Ae({left:P(N.x),top:P(N.y),width:P(l.value.width),height:P(l.value.height),borderRadius:P(l.value.radius)}),title:E===0?N.used?"Case déjà utilisée — cliquer pour commencer ici":"Cliquer pour commencer l'impression à cette case":"",onClick:Y=>v(E,N)},[N.rec!==null?(m(),Se(si,{key:0,label:l.value,elements:T(w).template.elements,record:T(Ue)[N.rec],mode:T(w).ui.mode,cut:l.value.showCut},null,8,["label","elements","record","mode","cut"])):N.used?(m(),b("span",G1,"utilisée")):F("",!0)],14,W1))),128))],4)],4)]))),128)),o.value.length>Mi?(m(),b("div",J1," + "+S(o.value.length-Mi)+" planche(s) non affichée(s) — elles seront imprimées. ",1)):F("",!0)])],544),g(Iu,{zoom:r.value,onZoom:C,onStep:L,onFit:A,onActual:y[0]||(y[0]=x=>C(1))},{default:we(()=>[a("span",Q1,[a("strong",null,S(i.value.cols)+" × "+S(i.value.rows),1),y[2]||(y[2]=G(" par planche",-1))]),y[5]||(y[5]=a("span",{class:"sep"},null,-1)),a("span",X1,S(c.value)+" étiquette"+S(c.value>1?"s":"")+" · "+S(o.value.length)+" planche"+S(o.value.length>1?"s":""),1),y[6]||(y[6]=a("span",{class:"sep"},null,-1)),a("span",Y1,"Papier "+S(T(Qe)(d.value.w,1))+" × "+S(T(Qe)(d.value.h,1))+" mm",1),i.value.overflowX||i.value.overflowY||i.value.outsidePaper?(m(),b(te,{key:0},[y[4]||(y[4]=a("span",{class:"sep"},null,-1)),a("span",Z1,[g(D,{name:"warning",size:13}),y[3]||(y[3]=G(" Débordement",-1))])],64)):F("",!0)]),_:1},8,["zoom"])],2))}},tv=Te(ev,[["__scopeId","data-v-962acf5b"]]),Tr=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],nv=[{value:300,label:"300 · Léger"},{value:400,label:"400 · Normal"},{value:500,label:"500 · Moyen"},{value:600,label:"600 · Demi-gras"},{value:700,label:"700 · Gras"},{value:800,label:"800 · Extra-gras"}],sv=["title"],lv=["value","disabled"],iv={key:1,class:"num-unit"},ov={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,l=V=>V==null||Number.isNaN(V)?"":String(i(V)).replace(".",","),i=V=>Math.round(V*10**n.decimals)/10**n.decimals,o=V=>i(Math.min(n.max,Math.max(n.min,V))),r=V=>{const R=parseFloat(String(V).replace(/\s/g,"").replace(",","."));return Number.isNaN(R)?null:R},u=se(l(n.modelValue)),d=se(!1);Fe(()=>n.modelValue,V=>{d.value||(u.value=l(V))});function c(V){u.value=V.target.value;const R=r(u.value);R!==null&&R>=n.min&&R<=n.max&&s("update:modelValue",i(R))}function f(){d.value=!1;const V=r(u.value),R=V===null?n.modelValue:o(V);R!==n.modelValue&&s("update:modelValue",R),u.value=l(R)}function C(V){if(V.key==="ArrowUp"||V.key==="ArrowDown"){V.preventDefault();const R=r(u.value)??n.modelValue,p=o(R+(V.key==="ArrowUp"?1:-1)*n.step*(V.shiftKey?10:1));u.value=l(p),s("update:modelValue",p)}else V.key==="Enter"?(f(),V.target.blur()):V.key==="Escape"&&(u.value=l(n.modelValue),V.target.blur())}let L=null;function A(V){n.disabled||V.button!==0||(V.preventDefault(),L={x:V.clientX,v:n.modelValue},qi(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",M),window.addEventListener("pointerup",z,{once:!0}))}function M(V){const R=Math.round((V.clientX-L.x)/3),p=o(L.v+R*n.step*(V.shiftKey?10:1));u.value=l(p),s("update:modelValue",p)}function z(){window.removeEventListener("pointermove",M),document.body.style.cursor="",L=null,_u()}return(V,R)=>(m(),b("label",{class:he(["num",{disabled:e.disabled,focused:d.value}]),title:e.title},[e.label?(m(),b("span",{key:0,class:"num-label",onPointerdown:A},S(e.label),33)):F("",!0),a("input",{value:u.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:c,onFocus:R[0]||(R[0]=p=>{d.value=!0,p.target.select()}),onBlur:f,onKeydown:C},null,40,lv),e.unit?(m(),b("span",iv,S(e.unit),1)):F("",!0)],10,sv))}},Ee=Te(ov,[["__scopeId","data-v-1f865afe"]]),rv={class:"color"},av=["title"],uv=["value"],cv=["value"],dv={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t;function l(i){let o=i.target.value.trim();if(!o||/^aucune$/i.test(o)){n.allowNone?s("update:modelValue",""):i.target.value=n.modelValue;return}o.startsWith("#")||(o="#"+o),/^#[0-9a-f]{3}$/i.test(o)&&(o="#"+[...o.slice(1)].map(r=>r+r).join("")),/^#[0-9a-f]{6}$/i.test(o)?s("update:modelValue",o.toLowerCase()):i.target.value=n.modelValue||"Aucune"}return(i,o)=>(m(),b("div",rv,[a("label",{class:he(["swatch",{none:!e.modelValue}]),title:e.modelValue||"Aucune couleur"},[a("span",{class:"chip",style:Ae({background:e.modelValue||"transparent"})},null,4),a("input",{type:"color",value:e.modelValue||"#ffffff",onInput:o[0]||(o[0]=r=>s("update:modelValue",r.target.value))},null,40,uv)],10,av),a("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():"Aucune",spellcheck:"false",onChange:l,onKeydown:o[1]||(o[1]=rn(r=>r.target.blur(),["enter"]))},null,40,cv),e.allowNone&&e.modelValue?(m(),b("button",{key:0,type:"button",class:"icon-btn sm",title:"Aucune couleur",onClick:o[2]||(o[2]=r=>s("update:modelValue",""))},[g(D,{name:"x",size:13})])):F("",!0)]))}},Dn=Te(dv,[["__scopeId","data-v-b039492c"]]),fv={class:"sec-head"},pv={class:"sec-actions"},mv={class:"sec-body"},hv={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=se(!e.collapsed);return(s,l)=>(m(),b("section",{class:he(["sec",{closed:!n.value}])},[a("header",fv,[a("button",{type:"button",class:"sec-toggle",onClick:l[0]||(l[0]=i=>n.value=!n.value)},[g(D,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),a("span",null,S(e.title),1)]),a("div",pv,[ss(s.$slots,"actions",{},void 0)])]),Me(a("div",mv,[ss(s.$slots,"default",{},void 0)],512),[[oo,n.value]])],2))}},Ge=Te(hv,[["__scopeId","data-v-b8f05396"]]),vv={class:"layers"},gv=["onDragstart","onDragover","onClick"],bv={class:"nm"},yv=["title","onClick"],wv=["title","onClick"],_v={key:0,class:"hint",style:{padding:"6px 2px"}},xv={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=H(()=>w.template.elements.map((f,C)=>({el:f,i:C})).reverse());function s(f,C){C.shiftKey||C.ctrlKey||C.metaKey?ku(f.id):w.ui.selected=[f.id]}let l=null;const i=se(null);function o(f,C){l=f,C.dataTransfer.effectAllowed="move",C.dataTransfer.setData("text/x-layer",String(f))}function r(f,C){if(l===null)return;const L=C.currentTarget.getBoundingClientRect();i.value=C.clientY<L.top+L.height/2?f:f+1}function u(){i.value=null}function d(){const f=n.value.length;if(l!==null&&i.value!==null){const C=f-1-l;let L=i.value;C<L&&(L-=1),L!==C&&mp(l,f-1-L)}l=null,u()}function c(){l=null,u()}return(f,C)=>(m(),Se(Ge,{title:`Calques (${n.value.length})`},{default:we(()=>[a("ul",vv,[(m(!0),b(te,null,be(n.value,({el:L,i:A},M)=>(m(),b("li",{key:L.id,class:he(["layer",{sel:T(w).ui.selected.includes(L.id),hidden:L.hidden,"drop-before":i.value===M,"drop-after":i.value===M+1&&M===n.value.length-1}]),draggable:"true",onDragstart:z=>o(A,z),onDragover:kt(z=>r(M,z),["prevent"]),onDrop:kt(d,["prevent"]),onDragend:c,onClick:z=>s(L,z)},[g(D,{name:t[L.type],size:13,class:"ti"},null,8,["name"]),a("span",bv,S(T(zl)(L)),1),a("button",{class:he(["icon-btn sm",{act:L.locked}]),title:L.locked?"Déverrouiller":"Verrouiller",onClick:kt(z=>L.locked=!L.locked,["stop"])},[g(D,{name:L.locked?"lock":"unlock",size:13},null,8,["name"])],10,yv),a("button",{class:he(["icon-btn sm",{act:L.hidden}]),title:L.hidden?"Afficher":"Masquer",onClick:kt(z=>L.hidden=!L.hidden,["stop"])},[g(D,{name:L.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,wv)],42,gv))),128)),n.value.length?F("",!0):(m(),b("li",_v,"L'étiquette est vide."))])]),_:1},8,["title"]))}},kv=Te(xv,[["__scopeId","data-v-bdfc0843"]]),Cv={class:"eprops"},Sv={key:0,class:"empty"},Mv={class:"empty-ico"},Tv={class:"ehead"},$v={class:"eico"},Ev={class:"ename"},Pv={class:"row"},Av={class:"btn-group"},Lv=["title","onClick"],zv={class:"row"},Iv={class:"btn-group"},Ov=["disabled"],Rv=["disabled"],Dv={class:"g2"},Bv={class:"ehead"},Nv={class:"eico"},Vv={class:"ename"},qv=["title"],Fv={class:"hint"},jv={class:"quick"},Uv={class:"btn-group"},Hv=["title","onClick"],Kv={class:"btn-group"},Wv={class:"prow"},Gv=["label"],Jv=["value"],Qv={key:1,class:"prow"},Xv={class:"g2"},Yv={class:"row"},Zv=["value"],eg={class:"g2"},tg=["value"],ng={key:0,class:"g2"},sg={class:"row"},lg={class:"row"},ig={class:"grow"},og={key:1,class:"prow"},rg=["value"],ag={key:0,class:"row"},ug={class:"prow"},cg={class:"g2"},dg=["value"],fg={class:"prow"},pg={class:"prow"},mg={class:"prow"},hg={key:1,class:"hint"},vg={class:"prow"},gg={class:"g2"},bg={class:"g2"},yg={__name:"ElementProps",setup(e){const t=H(()=>xt.value),n=H(()=>t.value.length===1?t.value[0]:null),s=H(()=>n.value?.style),l=H(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),i=H(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),o={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},r=[{value:"contain",label:"Contenir",title:"Image entière, proportions gardées"},{value:"cover",label:"Remplir",title:"Remplit la zone, proportions gardées (rogne)"},{value:"stretch",label:"Étirer",title:"Remplit la zone en déformant"}],u=el.map(R=>({label:R.label,fields:R.fields.filter(p=>!p.kind||p.kind==="date"||p.kind==="free")})),d=[{value:"text",label:"Texte",icon:"text"},{value:"barcode",label:"Code-barres",icon:"barcode"},{value:"qr",label:"QR",icon:"qr"}],c=[{value:"left",icon:"textLeft",title:"Aligner à gauche"},{value:"center",icon:"textCenter",title:"Centrer"},{value:"right",icon:"textRight",title:"Aligner à droite"},{value:"justify",icon:"textJustify",title:"Justifier"}],f=[{value:"top",icon:"vTop",title:"En haut"},{value:"middle",icon:"vMiddle",title:"Au milieu"},{value:"bottom",icon:"vBottom",title:"En bas"}],C=[{value:"wrap",label:"Retour à la ligne"},{value:"nowrap",label:"Une ligne, tronquée"},{value:"shrink",label:"Réduire pour tenir (multiligne)"},{value:"shrinkLine",label:"Une ligne, réduite pour tenir"}],L=[{value:"solid",label:"Plein"},{value:"dashed",label:"Tirets"},{value:"dotted",label:"Points"}],A=[{m:"left",icon:"alignLeft",t:"Aligner à gauche"},{m:"hcenter",icon:"alignHCenter",t:"Centrer horizontalement"},{m:"right",icon:"alignRight",t:"Aligner à droite"},{m:"top",icon:"alignTop",t:"Aligner en haut"},{m:"vcenter",icon:"alignVCenter",t:"Centrer verticalement"},{m:"bottom",icon:"alignBottom",t:"Aligner en bas"}];function M(R){const p=n.value;if(p.type!==R){if(R==="barcode"&&(Object.assign(p.style,{font:"plex-mono",size:Math.min(p.style.size,6),align:"center",padding:0}),p.h=Math.max(p.h,8)),R==="qr"){const v=Math.max(8,Math.min(p.w,p.h,20));p.w=v,p.h=v,p.style.padding=0}R==="text"&&p.source===null&&(p.source="free"),p.type=R}}const z=H(()=>t.value.length>1?Nl(t.value):null);function V(R,p){const v=p-z.value[R];t.value.forEach(P=>{P.locked||(P[R]=Ie(P[R]+v))})}return(R,p)=>(m(),b("div",Cv,[t.value.length?n.value?(m(),b(te,{key:2},[a("div",Bv,[a("span",Nv,[g(D,{name:o[n.value.type],size:15},null,8,["name"])]),a("div",Vv,[a("strong",{title:T(zl)(n.value)},S(T(zl)(n.value)),9,qv),a("span",Fv,S({text:"Zone de texte",barcode:"Code-barres",qr:"QR code",line:"Ligne",rect:"Rectangle",image:"Image"}[n.value.type]),1)]),a("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:p[6]||(p[6]=(...v)=>T($s)&&T($s)(...v))},[g(D,{name:"copy",size:15})]),a("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:p[7]||(p[7]=(...v)=>T(Ts)&&T(Ts)(...v))},[g(D,{name:"trash",size:15})])]),a("div",jv,[a("div",Uv,[(m(),b(te,null,be(A,v=>a("button",{key:v.m,class:"icon-btn",title:v.t+" sur l'étiquette",onClick:P=>T(hr)(v.m)},[g(D,{name:v.icon,size:15},null,8,["name"])],8,Hv)),64))]),a("div",Kv,[a("button",{class:"icon-btn",title:"Premier plan",onClick:p[8]||(p[8]=v=>T(gr)("front"))},[g(D,{name:"front",size:15})]),a("button",{class:"icon-btn",title:"Arrière-plan",onClick:p[9]||(p[9]=v=>T(gr)("back"))},[g(D,{name:"back",size:15})])])]),l.value?(m(),Se(Ge,{key:0,title:"Contenu"},{default:we(()=>[a("div",Wv,[p[47]||(p[47]=a("span",{class:"lbl"},"Source",-1)),Me(a("select",{"onUpdate:modelValue":p[10]||(p[10]=v=>n.value.source=v),class:"select"},[(m(!0),b(te,null,be(T(u),v=>(m(),b("optgroup",{key:v.label,label:v.label},[(m(!0),b(te,null,be(v.fields,P=>(m(),b("option",{key:P.key,value:P.key},S(P.label),9,Jv))),128))],8,Gv))),128))],512),[[Ht,n.value.source]])]),n.value.source==="free"?Me((m(),b("textarea",{key:0,"onUpdate:modelValue":p[11]||(p[11]=v=>n.value.text=v),class:"textarea",rows:"2",placeholder:"Saisissez le texte"},null,512)),[[yt,n.value.text]]):F("",!0),n.value.type==="text"?(m(),b("div",Qv,[p[48]||(p[48]=a("span",{class:"lbl"},"Préfixe",-1)),Me(a("input",{"onUpdate:modelValue":p[12]||(p[12]=v=>n.value.prefix=v),class:"input",placeholder:"ex. « OA », « Dép. »",spellcheck:"false"},null,512),[[yt,n.value.prefix]])])):F("",!0),g(Pt,{"model-value":n.value.type,options:d,stretch:"",title:"Rendu","onUpdate:modelValue":M},null,8,["model-value"])]),_:1})):F("",!0),g(Ge,{title:"Position et taille"},{default:we(()=>[a("div",Xv,[g(Ee,{modelValue:n.value.x,"onUpdate:modelValue":p[13]||(p[13]=v=>n.value.x=v),label:"X",unit:"mm",step:.5,title:"Position horizontale"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.y,"onUpdate:modelValue":p[14]||(p[14]=v=>n.value.y=v),label:"Y",unit:"mm",step:.5,title:"Position verticale"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.w,"onUpdate:modelValue":p[15]||(p[15]=v=>n.value.w=v),label:"L",unit:"mm",step:.5,min:.2,title:"Largeur"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.h,"onUpdate:modelValue":p[16]||(p[16]=v=>n.value.h=v),label:"H",unit:"mm",step:.5,min:.2,title:"Hauteur"},null,8,["modelValue"])]),a("div",Yv,[g(cn,{modelValue:n.value.locked,"onUpdate:modelValue":p[17]||(p[17]=v=>n.value.locked=v)},{default:we(()=>[...p[49]||(p[49]=[G("Verrouiller",-1)])]),_:1},8,["modelValue"]),p[51]||(p[51]=a("span",{class:"spacer"},null,-1)),g(cn,{modelValue:n.value.hidden,"onUpdate:modelValue":p[18]||(p[18]=v=>n.value.hidden=v)},{default:we(()=>[...p[50]||(p[50]=[G("Masquer",-1)])]),_:1},8,["modelValue"])])]),_:1}),i.value?(m(),Se(Ge,{key:1,title:n.value.type==="barcode"?"Texte sous le code":"Typographie"},{default:we(()=>[Me(a("select",{"onUpdate:modelValue":p[19]||(p[19]=v=>s.value.font=v),class:"select",title:"Police",style:Ae({fontFamily:T(Tr).find(v=>v.id===s.value.font)?.css})},[(m(!0),b(te,null,be(T(Tr),v=>(m(),b("option",{key:v.id,value:v.id},S(v.label),9,Zv))),128))],4),[[Ht,s.value.font]]),a("div",eg,[g(Ee,{modelValue:s.value.size,"onUpdate:modelValue":p[20]||(p[20]=v=>s.value.size=v),label:"Corps",unit:"pt",step:.5,min:2,max:400,decimals:2,title:"Taille en points"},null,8,["modelValue"]),Me(a("select",{"onUpdate:modelValue":p[21]||(p[21]=v=>s.value.weight=v),class:"select",title:"Graisse"},[(m(!0),b(te,null,be(T(nv),v=>(m(),b("option",{key:v.value,value:v.value},S(v.label),9,tg))),128))],512),[[Ht,s.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(m(),b("div",ng,[g(Ee,{modelValue:s.value.lineHeight,"onUpdate:modelValue":p[22]||(p[22]=v=>s.value.lineHeight=v),label:"Interl.",step:.05,min:.6,max:3,title:"Interlignage (multiple du corps)"},null,8,["modelValue"]),g(Ee,{modelValue:s.value.letterSpacing,"onUpdate:modelValue":p[23]||(p[23]=v=>s.value.letterSpacing=v),label:"Appr.",unit:"pt",step:.1,min:-2,max:10,title:"Approche (espacement des lettres)"},null,8,["modelValue"])])):F("",!0),a("div",sg,[g(Pt,{modelValue:s.value.align,"onUpdate:modelValue":p[24]||(p[24]=v=>s.value.align=v),options:n.value.type==="text"?c:c.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(m(),Se(Pt,{key:0,modelValue:s.value.valign,"onUpdate:modelValue":p[25]||(p[25]=v=>s.value.valign=v),options:f,"icon-only":""},null,8,["modelValue"])):F("",!0)]),a("div",lg,[a("button",{class:he(["icon-btn",{on:s.value.italic}]),title:"Italique",onClick:p[26]||(p[26]=v=>s.value.italic=!s.value.italic)},[g(D,{name:"italic",size:15})],2),n.value.type==="text"?(m(),b("button",{key:0,class:he(["icon-btn",{on:s.value.uppercase}]),title:"Majuscules",onClick:p[27]||(p[27]=v=>s.value.uppercase=!s.value.uppercase)},[g(D,{name:"caseUpper",size:15})],2)):F("",!0),a("div",ig,[g(Dn,{modelValue:s.value.color,"onUpdate:modelValue":p[28]||(p[28]=v=>s.value.color=v)},null,8,["modelValue"])])]),n.value.type==="text"?(m(),b("div",og,[p[52]||(p[52]=a("span",{class:"lbl"},"Débordement",-1)),Me(a("select",{"onUpdate:modelValue":p[29]||(p[29]=v=>s.value.fit=v),class:"select"},[(m(),b(te,null,be(C,v=>a("option",{key:v.value,value:v.value},S(v.label),9,rg)),64))],512),[[Ht,s.value.fit]])])):F("",!0)]),_:1},8,["title"])):F("",!0),n.value.type==="barcode"||n.value.type==="qr"?(m(),Se(Ge,{key:2,title:"Code"},{default:we(()=>[n.value.type==="barcode"?(m(),b("div",ag,[g(cn,{modelValue:n.value.code.showText,"onUpdate:modelValue":p[30]||(p[30]=v=>n.value.code.showText=v)},{default:we(()=>[...p[53]||(p[53]=[G("Afficher la valeur sous le code",-1)])]),_:1},8,["modelValue"])])):F("",!0),a("div",ug,[p[54]||(p[54]=a("span",{class:"lbl"},"Couleur",-1)),g(Dn,{modelValue:s.value.color,"onUpdate:modelValue":p[31]||(p[31]=v=>s.value.color=v)},null,8,["modelValue"])]),p[55]||(p[55]=a("p",{class:"hint"},"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",-1))]),_:1})):F("",!0),n.value.type==="line"||n.value.type==="rect"?(m(),Se(Ge,{key:3,title:"Trait"},{default:we(()=>[a("div",cg,[g(Ee,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":p[32]||(p[32]=v=>n.value.shape.strokeWidth=v),label:"Ép.",unit:"mm",step:.05,min:0,max:20,title:"Épaisseur du trait"},null,8,["modelValue"]),Me(a("select",{"onUpdate:modelValue":p[33]||(p[33]=v=>n.value.shape.dash=v),class:"select",title:"Style du trait"},[(m(),b(te,null,be(L,v=>a("option",{key:v.value,value:v.value},S(v.label),9,dg)),64))],512),[[Ht,n.value.shape.dash]])]),a("div",fg,[p[56]||(p[56]=a("span",{class:"lbl"},"Couleur",-1)),g(Dn,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":p[34]||(p[34]=v=>n.value.shape.strokeColor=v)},null,8,["modelValue"])]),n.value.type==="rect"?(m(),b(te,{key:0},[a("div",pg,[p[57]||(p[57]=a("span",{class:"lbl"},"Fond",-1)),g(Dn,{modelValue:n.value.shape.fill,"onUpdate:modelValue":p[35]||(p[35]=v=>n.value.shape.fill=v),"allow-none":""},null,8,["modelValue"])]),a("div",mg,[p[58]||(p[58]=a("span",{class:"lbl"},"Coins",-1)),g(Ee,{modelValue:s.value.radius,"onUpdate:modelValue":p[36]||(p[36]=v=>s.value.radius=v),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):F("",!0),n.value.type==="line"?(m(),b("p",hg,"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.")):F("",!0)]),_:1})):F("",!0),n.value.type==="image"?(m(),Se(Ge,{key:4,title:"Image"},{default:we(()=>[g(Pt,{modelValue:n.value.fit,"onUpdate:modelValue":p[37]||(p[37]=v=>n.value.fit=v),options:r,stretch:"",title:"Ajustement"},null,8,["modelValue"])]),_:1})):F("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(m(),Se(Ge,{key:5,title:"Zone"},{default:we(()=>[a("div",vg,[p[59]||(p[59]=a("span",{class:"lbl"},"Fond",-1)),g(Dn,{modelValue:s.value.bg,"onUpdate:modelValue":p[38]||(p[38]=v=>s.value.bg=v),"allow-none":""},null,8,["modelValue"])]),a("div",gg,[g(Ee,{modelValue:s.value.padding,"onUpdate:modelValue":p[39]||(p[39]=v=>s.value.padding=v),label:"Marge",unit:"mm",step:.1,min:0,max:50,title:"Marge intérieure"},null,8,["modelValue"]),g(Ee,{modelValue:s.value.radius,"onUpdate:modelValue":p[40]||(p[40]=v=>s.value.radius=v),label:"Coins",unit:"mm",step:.5,min:0,title:"Rayon des coins"},null,8,["modelValue"])]),a("div",bg,[g(Ee,{modelValue:s.value.borderWidth,"onUpdate:modelValue":p[41]||(p[41]=v=>s.value.borderWidth=v),label:"Bord.",unit:"mm",step:.05,min:0,max:10,title:"Épaisseur de la bordure"},null,8,["modelValue"]),g(Dn,{modelValue:s.value.borderColor,"onUpdate:modelValue":p[42]||(p[42]=v=>s.value.borderColor=v)},null,8,["modelValue"])])]),_:1})):F("",!0)],64)):(m(),b(te,{key:1},[a("div",Tv,[a("span",$v,[g(D,{name:"layers",size:15})]),a("div",Ev,[a("strong",null,S(t.value.length)+" éléments",1),p[45]||(p[45]=a("span",{class:"hint"},"Sélection multiple",-1))]),a("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:p[0]||(p[0]=(...v)=>T($s)&&T($s)(...v))},[g(D,{name:"copy",size:15})]),a("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:p[1]||(p[1]=(...v)=>T(Ts)&&T(Ts)(...v))},[g(D,{name:"trash",size:15})])]),g(Ge,{title:"Aligner et répartir"},{default:we(()=>[a("div",Pv,[a("div",Av,[(m(),b(te,null,be(A,v=>a("button",{key:v.m,class:"icon-btn",title:v.t,onClick:P=>T(hr)(v.m)},[g(D,{name:v.icon,size:15},null,8,["name"])],8,Lv)),64))])]),a("div",zv,[a("div",Iv,[a("button",{class:"icon-btn",title:"Répartir horizontalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:p[2]||(p[2]=v=>T(vr)("x"))},[g(D,{name:"distributeH",size:15})],8,Ov),a("button",{class:"icon-btn",title:"Répartir verticalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:p[3]||(p[3]=v=>T(vr)("y"))},[g(D,{name:"distributeV",size:15})],8,Rv)]),p[46]||(p[46]=a("span",{class:"hint"},"Alignement sur l'emprise de la sélection",-1))])]),_:1}),g(Ge,{title:"Position"},{default:we(()=>[a("div",Dv,[g(Ee,{label:"X",unit:"mm","model-value":T(Ie)(z.value.x),"onUpdate:modelValue":p[4]||(p[4]=v=>V("x",v))},null,8,["model-value"]),g(Ee,{label:"Y",unit:"mm","model-value":T(Ie)(z.value.y),"onUpdate:modelValue":p[5]||(p[5]=v=>V("y",v))},null,8,["model-value"])])]),_:1})],64)):(m(),b("div",Sv,[a("div",Mv,[g(D,{name:"cursor",size:20})]),p[43]||(p[43]=a("div",{class:"empty-t"},"Aucun élément sélectionné",-1)),p[44]||(p[44]=a("div",{class:"hint"},[G("Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs. "),a("span",{class:"kbd"},"Ctrl A"),G(" sélectionne tout.")],-1))])),g(kv)]))}},wg=Te(yg,[["__scopeId","data-v-cef2c58f"]]),_g={class:"prow"},xg={class:"prow"},kg=["value"],Cg={value:"",disabled:""},Sg=["value"],Mg={class:"size-row"},Tg={class:"hint"},$g={class:"prow"},Eg={class:"prow"},Pg={class:"prow"},Ag={key:0,class:"note warn"},Lg={key:1,class:"hint"},zg={__name:"LabelProps",setup(e){const t=H(()=>w.template.label),n=H(()=>hl.find(r=>Math.abs(r.w-t.value.width)<.01&&Math.abs(r.h-t.value.height)<.01)?.id||""),s=H(()=>hl.find(r=>Math.abs(r.h-t.value.width)<.01&&Math.abs(r.w-t.value.height)<.01));function l(r){const u=hl.find(d=>d.id===r);u&&br(u.w,u.h)}function i(){br(t.value.height,t.value.width)}const o=H(()=>{const r=t.value.safety;return w.template.elements.filter(u=>!u.hidden&&(u.x<r-.01||u.y<r-.01||u.x+u.w>t.value.width-r+.01||u.y+u.h>t.value.height-r+.01)).length});return(r,u)=>(m(),b("div",null,[g(Ge,{title:"Modèle"},{default:we(()=>[a("div",_g,[u[9]||(u[9]=a("span",{class:"lbl"},"Nom",-1)),Me(a("input",{"onUpdate:modelValue":u[0]||(u[0]=d=>T(w).template.name=d),class:"input",spellcheck:"false"},null,512),[[yt,T(w).template.name]])])]),_:1}),g(Ge,{title:"Format de l'étiquette"},{default:we(()=>[a("div",xg,[u[10]||(u[10]=a("span",{class:"lbl"},"Prédéfini",-1)),a("select",{class:"select",value:n.value,onChange:u[1]||(u[1]=d=>l(d.target.value))},[a("option",Cg,S(s.value?s.value.label+" (pivoté)":"Personnalisé"),1),(m(!0),b(te,null,be(T(hl),d=>(m(),b("option",{key:d.id,value:d.id},S(d.label),9,Sg))),128))],40,kg)]),a("div",Mg,[g(Ee,{"model-value":t.value.width,label:"L",unit:"mm",step:1,min:T(Ci),max:T(Si),title:"Largeur","onUpdate:modelValue":u[2]||(u[2]=d=>t.value.width=d)},null,8,["model-value","min","max"]),a("button",{class:"icon-btn",title:"Permuter largeur et hauteur",onClick:i},[g(D,{name:"swap",size:15})]),g(Ee,{"model-value":t.value.height,label:"H",unit:"mm",step:1,min:T(Ci),max:T(Si),title:"Hauteur","onUpdate:modelValue":u[3]||(u[3]=d=>t.value.height=d)},null,8,["model-value","min","max"])]),a("p",Tg,"De "+S(T(Ci))+" à "+S(T(Si))+" mm (pleine page A3).",1)]),_:1}),g(Ge,{title:"Apparence"},{default:we(()=>[a("div",$g,[u[11]||(u[11]=a("span",{class:"lbl"},"Fond",-1)),g(Dn,{modelValue:t.value.bg,"onUpdate:modelValue":u[4]||(u[4]=d=>t.value.bg=d)},null,8,["modelValue"])]),a("div",Eg,[u[12]||(u[12]=a("span",{class:"lbl"},"Coins arrondis",-1)),g(Ee,{modelValue:t.value.radius,"onUpdate:modelValue":u[5]||(u[5]=d=>t.value.radius=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(cn,{modelValue:t.value.showCut,"onUpdate:modelValue":u[6]||(u[6]=d=>t.value.showCut=d)},{default:we(()=>[...u[13]||(u[13]=[G("Afficher la bordure de coupe",-1)])]),_:1},8,["modelValue"])]),_:1}),g(Ge,{title:"Marge de sécurité"},{default:we(()=>[a("div",Pg,[u[14]||(u[14]=a("span",{class:"lbl"},"Marge",-1)),g(Ee,{modelValue:t.value.safety,"onUpdate:modelValue":u[7]||(u[7]=d=>t.value.safety=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(cn,{modelValue:t.value.showSafety,"onUpdate:modelValue":u[8]||(u[8]=d=>t.value.showSafety=d)},{default:we(()=>[...u[15]||(u[15]=[G("Afficher la marge (pointillés)",-1)])]),_:1},8,["modelValue"]),o.value?(m(),b("div",Ag,[g(D,{name:"warning",size:14}),a("span",null,S(o.value)+" élément"+S(o.value>1?"s dépassent":" dépasse")+" la marge de sécurité ; le massicotage risque de "+S(o.value>1?"les":"le")+" rogner.",1)])):(m(),b("p",Lg,"Zone intérieure où le contenu est à l'abri des tolérances de découpe."))]),_:1})]))}},Ig=Te(zg,[["__scopeId","data-v-af31527d"]]),Og={key:0,class:"g2"},Rg={class:"g2"},Dg={class:"g2"},Bg={class:"g2"},Ng={class:"summary"},Vg={class:"big"},qg={class:"hint"},Fg={key:0,class:"note warn"},jg={key:1,class:"note warn"},Ug={class:"g2"},Hg={class:"row"},Kg={class:"recs"},Wg={class:"rec"},Gg=["checked","onChange"],Jg={class:"rnum"},Qg=["title"],Xg={class:"rid"},Yg={class:"hint"},Zg={class:"print-box"},e0={class:"totals"},t0=["disabled"],n0={__name:"SheetProps",setup(e){const t=H(()=>w.template.sheet),n=H(()=>w.template.label),s=H(()=>an(t.value,n.value)),l=H(()=>nl(s.value,t.value,Ue)),i=H(()=>l.value.reduce((A,M)=>A+M.count,0)),o=H(()=>nu(t.value,Ue)),r=[...wo.map(A=>({value:A.id,label:A.id})),{value:"custom",label:"Perso."}],u=[{value:"portrait",label:"Portrait",icon:"portrait"},{value:"landscape",label:"Paysage",icon:"landscape"}],d=[{value:"successive",label:"À la suite",title:"Enregistrements successifs, chacun répété selon le nombre de copies"},{value:"page",label:"Une planche par enreg.",title:"Chaque enregistrement remplit une planche entière"}];function c(A){A&&(t.value.cols=Math.max(1,s.value.cols),t.value.rows=Math.max(1,s.value.rows)),t.value.force=A}function f(){const A=s.value.paper,M=t.value.margins,z=s.value.usedW,V=s.value.usedH;M.left=M.right=Ie(Math.max(0,(A.w-z)/2)),M.top=M.bottom=Ie(Math.max(0,(A.h-V)/2))}function C(A){const M=new Set(o.value);M.has(A)?M.delete(A):M.add(A);const z=Ue.map((V,R)=>R).filter(V=>M.has(V));t.value.records=z.length===Ue.length?null:z}function L(A){t.value.records=A?null:[]}return(A,M)=>(m(),b("div",null,[g(Ge,{title:"Papier"},{default:we(()=>[g(Pt,{modelValue:t.value.paper,"onUpdate:modelValue":M[0]||(M[0]=z=>t.value.paper=z),options:r,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(m(),b("div",Og,[g(Ee,{modelValue:t.value.custom.w,"onUpdate:modelValue":M[1]||(M[1]=z=>t.value.custom.w=z),label:"L",unit:"mm",step:1,min:20,max:1e3,title:"Largeur du papier"},null,8,["modelValue"]),g(Ee,{modelValue:t.value.custom.h,"onUpdate:modelValue":M[2]||(M[2]=z=>t.value.custom.h=z),label:"H",unit:"mm",step:1,min:20,max:1e3,title:"Hauteur du papier"},null,8,["modelValue"])])):F("",!0),g(Pt,{modelValue:t.value.orientation,"onUpdate:modelValue":M[3]||(M[3]=z=>t.value.orientation=z),options:u,stretch:""},null,8,["modelValue"]),g(cn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":M[4]||(M[4]=z=>t.value.allowPaperChange=z),title:"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3"},{default:we(()=>[...M[19]||(M[19]=[G("Laisser choisir le papier à l'impression",-1)])]),_:1},8,["modelValue"])]),_:1}),g(Ge,{title:"Marges de la planche"},{default:we(()=>[a("div",Rg,[g(Ee,{modelValue:t.value.margins.top,"onUpdate:modelValue":M[5]||(M[5]=z=>t.value.margins.top=z),label:"Haut",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":M[6]||(M[6]=z=>t.value.margins.bottom=z),label:"Bas",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.left,"onUpdate:modelValue":M[7]||(M[7]=z=>t.value.margins.left=z),label:"Gauche",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.right,"onUpdate:modelValue":M[8]||(M[8]=z=>t.value.margins.right=z),label:"Droite",unit:"mm",step:.5,min:0},null,8,["modelValue"])]),a("button",{class:"btn ghost small",title:"Répartir les marges pour centrer la grille d'étiquettes",onClick:f},[g(D,{name:"center",size:14}),M[20]||(M[20]=G(" Centrer la grille sur la page ",-1))])]),_:1}),g(Ge,{title:"Espacements"},{default:we(()=>[a("div",Dg,[g(Ee,{modelValue:t.value.gap.h,"onUpdate:modelValue":M[9]||(M[9]=z=>t.value.gap.h=z),label:"Horiz.",unit:"mm",step:.5,min:0,title:"Espace entre colonnes"},null,8,["modelValue"]),g(Ee,{modelValue:t.value.gap.v,"onUpdate:modelValue":M[10]||(M[10]=z=>t.value.gap.v=z),label:"Vert.",unit:"mm",step:.5,min:0,title:"Espace entre lignes"},null,8,["modelValue"])])]),_:1}),g(Ge,{title:"Grille"},{default:we(()=>[g(cn,{"model-value":t.value.force,"onUpdate:modelValue":c},{default:we(()=>[...M[21]||(M[21]=[G("Forcer le nombre de colonnes et de lignes",-1)])]),_:1},8,["model-value"]),a("div",Bg,[g(Ee,{"model-value":t.value.force?t.value.cols:s.value.autoCols,label:"Col.",step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":M[11]||(M[11]=z=>t.value.cols=z)},null,8,["model-value","disabled"]),g(Ee,{"model-value":t.value.force?t.value.rows:s.value.autoRows,label:"Lignes",step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":M[12]||(M[12]=z=>t.value.rows=z)},null,8,["model-value","disabled"])]),a("div",Ng,[a("div",Vg,[G(S(s.value.cols)+" × "+S(s.value.rows)+" ",1),a("span",null,"= "+S(s.value.perPage)+" étiquettes par planche",1)]),a("div",qg,[G(" Emprise "+S(T(Qe)(s.value.usedW,1))+" × "+S(T(Qe)(s.value.usedH,1))+" mm sur "+S(T(Qe)(s.value.availW,1))+" × "+S(T(Qe)(s.value.availH,1))+" mm utiles ",1),t.value.force?F("",!0):(m(),b(te,{key:0},[G(" · calcul automatique")],64))])]),s.value.overflowX||s.value.overflowY||s.value.outsidePaper?(m(),b("div",Fg,[g(D,{name:"warning",size:14}),a("span",null,[s.value.outsidePaper?(m(),b(te,{key:0},[G("Des étiquettes sortent du papier (en rouge dans l'aperçu).")],64)):(m(),b(te,{key:1},[G("La grille déborde des marges"+S(s.value.overflowX?" en largeur":"")+S(s.value.overflowX&&s.value.overflowY?" et":"")+S(s.value.overflowY?" en hauteur":"")+".",1)],64)),M[22]||(M[22]=G(" Réduisez la grille, les marges ou l'espacement. ",-1))])])):s.value.perPage?F("",!0):(m(),b("div",jg,[g(D,{name:"warning",size:14}),M[23]||(M[23]=a("span",null,"Aucune étiquette ne tient dans la zone utile.",-1))]))]),_:1}),g(Ge,{title:"Remplissage"},{default:we(()=>[g(Pt,{modelValue:t.value.fill,"onUpdate:modelValue":M[13]||(M[13]=z=>t.value.fill=z),options:d,stretch:""},null,8,["modelValue"]),a("div",Ug,[g(Ee,{modelValue:t.value.copies,"onUpdate:modelValue":M[14]||(M[14]=z=>t.value.copies=z),label:"Copies",step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:"Nombre d'étiquettes par enregistrement"},null,8,["modelValue","disabled"]),g(Ee,{"model-value":t.value.start+1,label:"1re case",step:1,min:1,max:Math.max(1,s.value.perPage),decimals:0,title:"Première case libre sur une planche entamée","onUpdate:modelValue":M[15]||(M[15]=z=>t.value.start=z-1)},null,8,["model-value","max"])]),M[24]||(M[24]=a("p",{class:"hint"}," Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges. ",-1))]),_:1}),g(Ge,{title:`Enregistrements (${o.value.length}/${T(Ue).length})`},{default:we(()=>[a("div",Hg,[a("button",{class:"btn ghost small",onClick:M[16]||(M[16]=z=>L(!0))},"Tous"),a("button",{class:"btn ghost small",onClick:M[17]||(M[17]=z=>L(!1))},"Aucun")]),a("ul",Kg,[(m(!0),b(te,null,be(T(Ue),(z,V)=>(m(),b("li",{key:V},[a("label",Wg,[a("input",{type:"checkbox",checked:o.value.includes(V),onChange:R=>C(V)},null,40,Gg),a("span",Jg,S(V+1),1),a("span",{class:"rtxt",title:T(Ha)(z)},[a("span",Xg,S(z.ct_id),1),a("span",Yg,S(z.op_nom)+" · "+S(z.mo_categorie),1)],8,Qg)])]))),128))])]),_:1},8,["title"]),a("div",Zg,[a("div",e0,[a("strong",null,S(i.value),1),G(" étiquette"+S(i.value>1?"s":"")+" sur ",1),a("strong",null,S(l.value.length),1),G(" planche"+S(l.value.length>1?"s":""),1)]),a("button",{class:"btn primary",disabled:!i.value,onClick:M[18]||(M[18]=(...z)=>T(Js)&&T(Js)(...z))},[g(D,{name:"print",size:15}),M[25]||(M[25]=G(" Imprimer la planche",-1))],8,t0),M[26]||(M[26]=a("p",{class:"hint"},"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.",-1))])]))}},s0=Te(n0,[["__scopeId","data-v-50d64bff"]]),l0={class:"props"},i0={class:"tabs",role:"tablist"},o0=["aria-selected","onClick"],r0={key:0,class:"badge"},a0={class:"body scroll"},u0={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:"Élément",icon:"cursor"},{id:"label",label:"Étiquette",icon:"label"},{id:"sheet",label:"Planche",icon:"sheet"}],n=H(()=>w.ui.selected.length);return(s,l)=>(m(),b("aside",l0,[a("nav",i0,[(m(),b(te,null,be(t,i=>a("button",{key:i.id,role:"tab","aria-selected":T(w).ui.panelTab===i.id,class:he({on:T(w).ui.panelTab===i.id}),onClick:o=>T(w).ui.panelTab=i.id},[g(D,{name:i.icon,size:14},null,8,["name"]),a("span",null,S(i.label),1),i.id==="element"&&n.value?(m(),b("span",r0,S(n.value),1)):F("",!0)],10,o0)),64)),a("button",{class:"icon-btn sm close",title:"Replier le panneau",onClick:l[0]||(l[0]=i=>T(w).ui.panelOpen=!1)},[g(D,{name:"chevronRight",size:14})])]),a("div",a0,[T(w).ui.panelTab==="element"?(m(),Se(wg,{key:0})):T(w).ui.panelTab==="label"?(m(),Se(Ig,{key:1})):(m(),Se(s0,{key:2}))])]))}},c0=Te(u0,[["__scopeId","data-v-fba69c15"]]),d0={class:"app"},f0={key:0,class:"unknown"},p0={class:"main"},m0={class:"work"},h0={class:"center"},v0={__name:"EditorScreen",setup(e){const t=H(()=>ce?$f(w.template):[]);rr(()=>!ji.value||window.confirm("Le modèle a des modifications non enregistrées. Fermer quand même ?")),Mt(()=>rr(null));const n=r=>{const u=r.target;return u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"||u.tagName==="SELECT"||u.isContentEditable)},s=se(null);function l(r){const u=r.ctrlKey||r.metaKey,d=r.key.length===1?r.key.toLowerCase():r.key;if(u&&d==="s"){s.value?.onKey(r);return}if(u&&d==="p"){r.preventDefault(),Js();return}if(n(r))return;if(u&&d==="z"){r.preventDefault(),r.shiftKey?Bl():Fi();return}if(u&&d==="y"){r.preventDefault(),Bl();return}if(u&&(d==="0"||r.code==="Digit0"||r.code==="Numpad0")){r.preventDefault(),gn.fit?.();return}if(u&&(d==="1"||r.code==="Digit1"||r.code==="Numpad1")){r.preventDefault(),gn.actual?.();return}if(u&&(d==="="||d==="+"||r.code==="NumpadAdd")){r.preventDefault(),gn.zoomIn?.();return}if(u&&(d==="-"||r.code==="NumpadSubtract")){r.preventDefault(),gn.zoomOut?.();return}if(d===" "){r.preventDefault(),w.ui.spaceDown=!0;return}if(w.ui.view!=="label")return;if(u&&d==="d"){r.preventDefault(),$s();return}if(u&&d==="a"){r.preventDefault(),ap();return}if(d==="Delete"||d==="Backspace"){w.ui.selected.length&&(r.preventDefault(),Ts());return}if(d==="Escape"){w.ui.selected=[];return}const c=r.shiftKey?5:.5,f={ArrowLeft:[-c,0],ArrowRight:[c,0],ArrowUp:[0,-c],ArrowDown:[0,c]};f[d]&&w.ui.selected.length&&(r.preventDefault(),pp(...f[d]))}function i(r){r.key===" "&&(w.ui.spaceDown=!1)}function o(){w.ui.spaceDown=!1}return wt(()=>{window.addEventListener("keydown",l),window.addEventListener("keyup",i),window.addEventListener("blur",o)}),Mt(()=>{window.removeEventListener("keydown",l),window.removeEventListener("keyup",i),window.removeEventListener("blur",o)}),Fe(()=>w.ui.selected.length,(r,u)=>{r&&!u&&w.ui.view==="label"&&(w.ui.panelTab="element")}),(r,u)=>(m(),b("div",d0,[g(Wh,{ref_key:"toolbar",ref:s},null,512),t.value.length?(m(),b("div",f0,[g(D,{name:"warning",size:14}),G(" Champs inconnus dans ce modèle, imprimés vides : "+S(t.value.join(", "))+". Remplacez-les par des champs de la palette.",1)])):F("",!0),a("div",p0,[g(x1),a("div",m0,[a("div",h0,[T(w).ui.view==="label"?(m(),Se(V1,{key:0})):(m(),Se(tv,{key:1}))]),T(w).ui.panelOpen?(m(),Se(c0,{key:0})):(m(),b("button",{key:1,class:"reopen",title:"Afficher les propriétés",onClick:u[0]||(u[0]=d=>T(w).ui.panelOpen=!0)},[g(D,{name:"chevronLeft",size:14}),u[1]||(u[1]=a("span",null,"Propriétés",-1))]))])])]))}},g0=Te(v0,[["__scopeId","data-v-4ded1741"]]),b0={class:"pscreen"},y0={class:"ctxbar"},w0=["title"],_0={class:"ctitle"},x0={class:"ccount"},k0={class:"scroll"},C0={key:0,class:"wrap"},S0={class:"head"},M0={key:0,class:"note warn"},T0={key:1,class:"empty"},$0={key:0},E0={key:1},P0={key:1,class:"wrap step2"},A0={class:"preview"},L0={class:"side"},z0={class:"model"},I0={class:"mthumb"},O0={class:"mname"},R0={class:"msub"},D0={class:"field"},B0={class:"stepper"},N0=["disabled"],V0=["disabled"],q0={key:0,class:"field col"},F0={class:"field col"},j0=["title","onClick"],U0={class:"hint"},H0={key:1,class:"note warn"},K0={key:2,class:"note"},W0={key:3,class:"note warn"},G0={class:"summary"},J0=["disabled"],Q0=["disabled"],X0={class:"hint center"},$r="labelstudio.print.last",Y0={__name:"PrintScreen",setup(e){const t=H(()=>Pu()),n=H(()=>t.value.records),s=se(null),l=H(()=>De.templateId&&De.templateId!=="fichier"?st(De.templateId):null),i=H(()=>(De.templateId==="fichier"?s.value:l.value?.template)||null),o=H(()=>De.templateId==="fichier"?"file":l.value?.scope);Fe(i,re=>{re&&pu(re)},{immediate:!0});const r=H(()=>{const re=i.value?.types;return ce&&re?.length?n.value.filter(le=>re.includes(le._type)):n.value}),u=H(()=>n.value.length-r.value.length),d=H(()=>ce&&!i.value?ge.count:r.value.length);function c(re){re.id&&st(re.id)?(localStorage.setItem($r,re.id),jt("print",re.id)):(s.value=re,jt("print","fichier"))}const f=se(1),C=se(!1),L=se(0),A=se(null);Fe(i,re=>{f.value=1,C.value=!1,L.value=0,A.value=re?.sheet.paper||null});const M=H(()=>{const re=i.value;return re?{...re.sheet,paper:re.sheet.allowPaperChange&&A.value?A.value:re.sheet.paper,copies:f.value,start:C.value?L.value:0,fill:"successive",records:null}:null}),z=H(()=>i.value?an(M.value,i.value.label):null),V=H(()=>i.value?nl(z.value,M.value,r.value):[]),R=H(()=>V.value.reduce((re,le)=>re+le.count,0)),p=H(()=>wo.map(re=>({value:re.id,label:re.id}))),v=re=>an({...i.value.sheet,paper:re},i.value.label).perPage>0,P=se(""),_=se(null);async function y(re){if(!(!R.value||P.value)){P.value=re?"pdf":"print",_.value=null;try{const le=await mo({template:i.value,templateId:l.value?.serverId??null,revision:l.value?.revision??null,sheet:M.value,records:r.value,table:t.value.table,sel:t.value.sel??null,context:o.value==="file"?"file":t.value.kind,device:"desktop",download:re,onProgress:oe=>{_.value=oe}});le.engine==="server"&&qe(`PDF prêt : ${pe(le.labels,"étiquette")}, ${pe(le.pages,"page")}`)}catch(le){console.error(le),qe(le.message||"L'impression a échoué","error")}finally{P.value="",_.value=null}}}const x=()=>y(!1),E=()=>y(!0),N=H(()=>{const re=_.value;return re?re.status==="queued"?re.queuePosition?`En attente (${re.queuePosition})…`:"En attente…":`Production du PDF… ${re.progress||0} %`:"Préparation…"}),Y=H(()=>su(V.value.length)==="browser"),q=re=>{(re.ctrlKey||re.metaKey)&&re.key.toLowerCase()==="p"&&i.value&&(re.preventDefault(),x())};wt(()=>window.addEventListener("keydown",q)),Mt(()=>window.removeEventListener("keydown",q));function ue(){ds(i.value,{asNew:o.value==="file"}),jt("editor")}async function _e(){await Mu(t.value.table||null),jt("editor")}const Ke=localStorage.getItem($r),Le=H(()=>!Be.items.some(re=>!ce||!re.table||!t.value.table||re.table===t.value.table)),ne=H(()=>Object.keys(t.value.types||{}).join(", "));function Q(){ce&&(t.value.returnUrl?Pf(t.value.returnUrl):tl())}const pe=(re,le)=>`${re} ${le}${re>1?"s":""}`;return(re,le)=>(m(),b("div",b0,[a("div",y0,[a("button",{class:"back",title:T(ce)?t.value.back:t.value.back+" (simulation)",onClick:Q},[g(D,{name:"arrowLeft",size:15}),G(S(t.value.back),1)],8,w0),le[10]||(le[10]=a("span",{class:"vsep"},null,-1)),a("span",{class:he(["kind",t.value.kind])},[g(D,{name:t.value.kind==="set"?"layers":"search",size:13},null,8,["name"]),G(S(t.value.kindLabel),1)],2),a("span",_0,S(t.value.title),1),a("span",x0,"· "+S(pe(d.value,t.value.kind==="set"?"fiche":"résultat")),1),le[11]||(le[11]=a("span",{class:"spacer"},null,-1)),T(Xn)()?(m(),b("button",{key:0,class:"link",title:"Créer ou modifier des modèles d'étiquettes",onClick:le[0]||(le[0]=oe=>T(jt)("editor"))},[g(D,{name:"edit",size:14}),le[9]||(le[9]=G("Éditeur de modèles",-1))])):F("",!0),g(zu)]),a("main",k0,[i.value?(m(),b("div",P0,[a("div",A0,[g(Au,{template:i.value,sheet:M.value,records:r.value,pickable:C.value,onStart:le[1]||(le[1]=oe=>L.value=oe)},null,8,["template","sheet","records","pickable"])]),a("aside",L0,[a("button",{class:"change",onClick:le[2]||(le[2]=oe=>T(jt)("print"))},[g(D,{name:"chevronLeft",size:14}),le[15]||(le[15]=G("Changer de modèle",-1))]),a("div",z0,[a("div",I0,[g(Qs,{template:i.value,record:r.value[0],"max-w":250,"max-h":120},null,8,["template","record"])]),a("div",O0,[G(S(i.value.name)+" ",1),a("span",{class:he(["badge","b-"+o.value])},S(T(Un)[o.value]?.badge),3)]),a("div",R0,"Étiquette "+S(T(Qe)(i.value.label.width,1))+" × "+S(T(Qe)(i.value.label.height,1))+" mm · "+S(z.value.perPage)+" par planche "+S(M.value.paper),1)]),a("div",D0,[le[16]||(le[16]=a("span",{class:"flabel"},"Copies par fiche",-1)),a("div",B0,[a("button",{disabled:f.value<=1,title:"Moins",onClick:le[3]||(le[3]=oe=>f.value--)},[g(D,{name:"minus",size:15})],8,N0),Me(a("input",{"onUpdate:modelValue":le[4]||(le[4]=oe=>f.value=oe),inputmode:"numeric",onChange:le[5]||(le[5]=oe=>f.value=Math.min(99,Math.max(1,Math.round(f.value)||1)))},null,544),[[yt,f.value,void 0,{number:!0}]]),a("button",{disabled:f.value>=99,title:"Plus",onClick:le[6]||(le[6]=oe=>f.value++)},[g(D,{name:"plus",size:15})],8,V0)])]),i.value.sheet.allowPaperChange?(m(),b("div",q0,[le[17]||(le[17]=a("span",{class:"flabel"},"Papier",-1)),g(Pt,{modelValue:A.value,"onUpdate:modelValue":le[7]||(le[7]=oe=>A.value=oe),options:p.value.filter(oe=>v(oe.value)),stretch:""},null,8,["modelValue","options"])])):F("",!0),a("div",F0,[g(cn,{modelValue:C.value,"onUpdate:modelValue":le[8]||(le[8]=oe=>C.value=oe)},{default:we(()=>[...le[18]||(le[18]=[G("Ma planche est déjà entamée",-1)])]),_:1},8,["modelValue"]),C.value?(m(),b(te,{key:0},[le[20]||(le[20]=a("p",{class:"hint"},"Cliquez sur la première case libre, ici ou sur l'aperçu.",-1)),a("div",{class:"mini",style:Ae({gridTemplateColumns:`repeat(${z.value.cols}, 1fr)`,aspectRatio:`${z.value.paper.w} / ${z.value.paper.h}`})},[(m(!0),b(te,null,be(z.value.perPage,oe=>(m(),b("button",{key:oe,class:he({used:oe-1<L.value,first:oe-1===L.value}),title:`Case ${oe}`,onClick:Tn=>L.value=oe-1},null,10,j0))),128))],4),a("p",U0,[le[19]||(le[19]=G("Impression à partir de la case ",-1)),a("strong",null,S(L.value+1),1),G(" ("+S(L.value)+" case"+S(L.value>1?"s":"")+" laissée"+S(L.value>1?"s":"")+" vierge"+S(L.value>1?"s":"")+").",1)])],64)):F("",!0)]),z.value.perPage?F("",!0):(m(),b("div",H0,[g(D,{name:"warning",size:15}),le[21]||(le[21]=a("span",null,"Ce modèle ne tient pas sur ce papier.",-1))])),T(ge).loading?(m(),b("div",K0,[g(D,{name:"clock",size:15}),a("span",null,"Lecture des fiches… "+S(T(ge).progress)+" / "+S(T(ge).ids.length),1)])):F("",!0),u.value?(m(),b("div",W0,[g(D,{name:"warning",size:15}),a("span",null,S(u.value)+" fiche"+S(u.value>1?"s":"")+" d'un autre type ne "+S(u.value>1?"seront":"sera")+" pas imprimée"+S(u.value>1?"s":"")+".",1)])):F("",!0),a("div",G0,[a("strong",null,S(pe(R.value,"étiquette")),1),G(" sur "+S(pe(V.value.length,"planche"))+" "+S(M.value.paper),1)]),a("button",{class:"btn primary big",disabled:!R.value||!!P.value||T(ge).loading,onClick:x},[g(D,{name:"print",size:18}),G(S(P.value==="print"?N.value:"Imprimer"),1)],8,J0),a("button",{class:"btn big2",disabled:!R.value||!!P.value||T(ge).loading,onClick:E},[g(D,{name:"download",size:16}),G(S(P.value==="pdf"?N.value:"Télécharger le PDF"),1)],8,Q0),a("p",X0,S(Y.value?"À l'impression : échelle 100 %, sans marges.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page."),1),T(Xn)()?(m(),b("button",{key:4,class:"link small",onClick:ue},[g(D,{name:"edit",size:13}),le[22]||(le[22]=G("Modifier ce modèle",-1))])):F("",!0)])])):(m(),b("div",C0,[a("header",S0,[le[12]||(le[12]=a("h1",null,"Imprimer des étiquettes",-1)),a("p",null,"Choisissez un modèle d'étiquette pour les "+S(pe(d.value,t.value.kind==="set"?"fiche":"résultat"))+" "+S(t.value.kind==="set"?"de l'ensemble":"de la recherche")+". L'aperçu montre la première fiche.",1)]),T(De).templateId&&T(Be).ready?(m(),b("div",M0,[g(D,{name:"warning",size:15}),le[13]||(le[13]=a("span",null,"Ce modèle n'existe plus. Choisissez-en un autre.",-1))])):F("",!0),T(Be).ready&&Le.value?(m(),b("div",T0,[g(D,{name:"label",size:28}),a("h2",null,"Aucun modèle d'étiquette pour les fiches "+S(ne.value?"de type "+ne.value:"de cette table")+".",1),T(Xn)()?(m(),b("p",$0,"Créez un premier modèle dans l'éditeur.")):(m(),b("p",E0,"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.")),T(Xn)()?(m(),b("button",{key:2,class:"btn primary",onClick:_e},[g(D,{name:"plus",size:15}),le[14]||(le[14]=G("Créer un modèle",-1))])):F("",!0)])):F("",!0),T(Be).ready?(m(),Se(Lu,{key:2,"can-create":T(Xn)(),record:r.value[0],"selected-id":T(Ke),"pick-label":"Utiliser",onPick:c,onCreate:_e},null,8,["can-create","record","selected-id"])):F("",!0)]))])]))}},Z0=Te(Y0,[["__scopeId","data-v-f7d4f7cd"]]),eb={class:"install"},tb={class:"bar"},nb={class:"brand"},sb={key:0,class:"note"},lb={key:1},ib={key:0},ob={key:1},rb={class:"list"},ab=["disabled"],ub={key:0},cb={key:0,class:"hist"},db={class:"kv"},fb={key:0},pb={key:0},mb={key:1},hb={key:0},vb={key:1},gb={class:"field"},bb=["disabled"],yb={key:0,class:"note ok"},wb={key:1,class:"note warn"},_b={__name:"InstallScreen",setup(e){const n=se(ce?He:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),s=H(()=>n.value.schema||{}),l=H(()=>n.value.engine||{}),i=H(()=>!!(n.value.rights||{}).configure),o=H(()=>["absent","error","outdated"].includes(s.value.state)),r=se(""),u=se(""),d=se(""),c=se("");async function f(){if(!ce)return;const{data:R}=await Ve.get("Status");n.value={...He,...R},Object.assign(He,R),Ct.schema=R.schema.state,Ct.engine=R.engine.state}async function C(){r.value="migrate",d.value="",u.value="";try{ce&&await Ve.post("Migrate",{target:s.value.latest}),await f(),u.value=s.value.state==="ok"?"Tables installées et à jour.":""}catch(R){d.value=R.message}finally{r.value=""}}async function L(){r.value="engine",d.value="",u.value="";try{if(ce){c.value.trim()&&await Ve.post("SettingsSave",{wkhtmltopdfPath:c.value.trim()});const{data:R}=await Ve.post("EngineCheck",{});n.value={...n.value,engine:R},Ct.engine=R.state,await f()}u.value=l.value.state==="ok"?"Le moteur PDF fonctionne.":""}catch(R){d.value=R.message}finally{r.value=""}}const A=H(()=>!o.value&&l.value.state==="ok"),M={ok:"en service",missing:"introuvable",misconfigured:"mal configuré",unsupported:"version non prise en charge",failing:"en échec à l'essai"},z={setting:"réglage wkhtmltopdfPath",providence:"external_applications.conf de Providence",path:"PATH du serveur"},V=R=>R?new Date(R).toLocaleString("fr-FR"):"";return(R,p)=>(m(),b("div",eb,[a("header",tb,[a("span",nb,[g(D,{name:"label",size:18}),p[3]||(p[3]=G("labelStudio",-1))]),p[6]||(p[6]=a("span",{class:"title"},"Installation",-1)),p[7]||(p[7]=a("span",{class:"spacer"},null,-1)),A.value?(m(),b("button",{key:0,class:"link",onClick:p[0]||(p[0]=v=>T(jt)("print"))},[g(D,{name:"print",size:14}),p[4]||(p[4]=G("Imprimer des étiquettes",-1))])):F("",!0),a("button",{class:"link",onClick:p[1]||(p[1]=v=>T(tl)())},[g(D,{name:"close",size:14}),p[5]||(p[5]=G("Fermer",-1))])]),a("main",null,[T(ce)?F("",!0):(m(),b("p",sb,[g(D,{name:"flask",size:15}),p[8]||(p[8]=a("span",null,"Démonstration : état simulé, aucune action n'est envoyée au serveur.",-1))])),i.value?(m(),b(te,{key:2},[a("section",null,[p[13]||(p[13]=a("h2",null,"Tables de labelStudio",-1)),o.value?(m(),b(te,{key:0},[a("h1",null,S(s.value.state==="outdated"?"Mettre à jour labelStudio":"Installer labelStudio"),1),a("ul",rb,[(m(!0),b(te,null,be(s.value.pending||[],v=>(m(),b("li",{key:"m"+v.version},"Migration "+S(String(v.version).padStart(3,"0"))+" · "+S(v.name),1))),128)),(m(!0),b(te,null,be(s.value.missingTables||[],v=>(m(),b("li",{key:"t"+v},"Table à créer : "+S(v),1))),128))]),a("button",{class:"btn primary",disabled:!!r.value,onClick:C},[g(D,{name:"check",size:15}),G(S(r.value==="migrate"?"Installation en cours…":s.value.state==="outdated"?"Mettre à jour":"Installer"),1)],8,ab)],64)):(m(),b(te,{key:1},[a("p",null,[p[10]||(p[10]=G("Version du schéma : ",-1)),a("strong",null,S(s.value.version),1),s.value.state==="newer"?(m(),b("span",ub," (plus récente que le plugin "+S(n.value.pluginVersion)+" : modification des modèles désactivée)",1)):F("",!0),p[11]||(p[11]=G(".",-1))]),(s.value.history||[]).length?(m(),b("table",cb,[p[12]||(p[12]=a("tr",null,[a("th",null,"N°"),a("th",null,"Migration"),a("th",null,"Appliquée le"),a("th",null,"Par")],-1)),(m(!0),b(te,null,be(s.value.history,v=>(m(),b("tr",{key:v.version},[a("td",null,S(String(v.version).padStart(3,"0")),1),a("td",null,S(v.name),1),a("td",null,S(V(v.appliedOn)),1),a("td",null,S(v.appliedBy),1)]))),128))])):F("",!0)],64))]),a("section",null,[p[19]||(p[19]=a("h2",null,"Moteur PDF",-1)),a("dl",db,[p[14]||(p[14]=a("dt",null,"État",-1)),a("dd",{class:he(l.value.state==="ok"?"ok":"ko")},S(M[l.value.state]||l.value.state),3),p[15]||(p[15]=a("dt",null,"Programme",-1)),a("dd",null,[G(S(l.value.path||"—"),1),l.value.source?(m(),b("span",fb," ("+S(z[l.value.source])+")",1)):F("",!0)]),p[16]||(p[16]=a("dt",null,"Version",-1)),a("dd",null,[G(S(l.value.version||"—"),1),l.value.patchedQt===!0?(m(),b("span",pb," avec Qt patché")):l.value.patchedQt===!1?(m(),b("span",mb," sans Qt patché")):F("",!0)]),l.value.reason?(m(),b("dt",hb,"Raison")):F("",!0),l.value.reason?(m(),b("dd",vb,S(l.value.reason),1)):F("",!0)]),l.value.state!=="ok"?(m(),b(te,{key:0},[p[18]||(p[18]=a("p",{class:"msg"},[G("labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple "),a("code",null,"apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb"),G("), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.")],-1)),a("label",gb,[p[17]||(p[17]=G("Chemin de wkhtmltopdf (wkhtmltopdfPath) ",-1)),Me(a("input",{"onUpdate:modelValue":p[2]||(p[2]=v=>c.value=v),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[yt,c.value]])])],64)):F("",!0),a("button",{class:"btn",disabled:!!r.value,onClick:L},[g(D,{name:"refresh",size:15}),G(S(r.value==="engine"?"Vérification…":"Vérifier de nouveau"),1)],8,bb)]),u.value?(m(),b("p",yb,[g(D,{name:"check",size:15}),a("span",null,S(u.value),1)])):F("",!0),d.value?(m(),b("p",wb,[g(D,{name:"warning",size:15}),a("span",null,S(d.value),1)])):F("",!0)],64)):(m(),b("section",lb,[p[9]||(p[9]=a("h1",null,"labelStudio",-1)),o.value?(m(),b("p",ib,"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.")):l.value.state!=="ok"?(m(),b("p",ob,"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.")):F("",!0)]))])]))}},xb=Te(_b,[["__scopeId","data-v-214efc02"]]),kb={class:"config"},Cb={class:"bar"},Sb={class:"brand"},Mb={key:0,class:"note"},Tb={class:"filters"},$b=["value"],Eb=["value"],Pb={class:"count"},Ab={key:0,class:"hint"},Lb={class:"ghead"},zb=["onClick"],Ib=["onClick"],Ob=["onUpdate:modelValue","title"],Rb=["onUpdate:modelValue"],Db=["title"],Bb={class:"src"},Nb=["onClick"],Vb=["onClick"],qb={class:"opt"},Fb={class:"opt"},jb={class:"opt"},Ub={class:"opt"},Hb={class:"actions"},Kb=["disabled"],Wb={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let v=0;return el.flatMap(P=>P.fields.filter(_=>!_.kind).map(_=>({key:"t_"+_.key,label:_.label,group:P.label,kind:"template",template:"demo:"+_.key,enabled:!/poids|volume|classe/.test(_.key),rank:v++,source:"default",typeCode:null})))}const s=se([]),l=se(De.templateId||"ca_objects"),i=se(""),o=se([]),r=se(!1),u=se(!1),d=se(""),c=se({singlePageEngine:"server",openMode:"iframe"});async function f(){s.value=ce?(await Ve.get("Tables")).data:t,s.value.some(v=>v.table===l.value)||(l.value=s.value[0]?.table||"ca_objects")}async function C(){r.value=!0;try{o.value=ce?(await Ve.get("Fields",{table:l.value,type:i.value||null,mode:"config"})).data.fields:n(),o.value.sort((v,P)=>v.rank-P.rank),u.value=!1}catch(v){qe(v.message,"error")}finally{r.value=!1}}async function L(){ce&&(c.value=(await Ve.get("Settings")).data)}wt(async()=>{try{await f(),await C(),await L()}catch(v){qe(v.message,"error")}}),Fe([l,i],()=>{C(),De.templateId!==l.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${l.value}`)}),Fe(l,()=>{i.value=""});const A=H(()=>s.value.find(v=>v.table===l.value)?.types||[]),M=H(()=>{const v=_=>String(_).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),P=new Map;for(const _ of o.value)d.value&&!v(_.label+" "+_.key).includes(v(d.value))||(P.has(_.group)||P.set(_.group,[]),P.get(_.group).push(_));return[...P.entries()]}),z=H(()=>o.value.filter(v=>v.enabled).length);function V(v,P){for(const _ of v)_.enabled=P;u.value=!0}function R(v,P){const _=o.value.indexOf(v),y=_+P;y<0||y>=o.value.length||(o.value.splice(_,1),o.value.splice(y,0,v),o.value.forEach((x,E)=>{x.rank=E}),u.value=!0)}async function p(){try{if(ce){const v={table:l.value,type:i.value||null,fields:o.value.map((P,_)=>({key:P.key,enabled:P.enabled,rank:_,label:P.label,group:P.group,definition:P.source==="custom"?P.kind==="bundle"?{kind:"bundle",bundle:P.bundle}:{kind:"template",template:P.template,options:P.options}:null}))};o.value=(await Ve.post("FieldsSave",v)).data.fields,await Ve.post("SettingsSave",{singlePageEngine:c.value.singlePageEngine,openMode:c.value.openMode})}u.value=!1,qe(ce?"Configuration enregistrée":"Démonstration : rien n'est enregistré")}catch(v){qe(v.message,"error")}}return(v,P)=>(m(),b("div",kb,[a("header",Cb,[a("span",Sb,[g(D,{name:"label",size:18}),P[16]||(P[16]=G("labelStudio",-1))]),P[20]||(P[20]=a("span",{class:"title"},"Configuration",-1)),P[21]||(P[21]=a("span",{class:"spacer"},null,-1)),a("button",{class:"link",onClick:P[0]||(P[0]=_=>T(jt)("install"))},[g(D,{name:"shield",size:14}),P[17]||(P[17]=G("Installation",-1))]),a("button",{class:"link",onClick:P[1]||(P[1]=_=>T(jt)("print"))},[g(D,{name:"print",size:14}),P[18]||(P[18]=G("Imprimer des étiquettes",-1))]),a("button",{class:"link",onClick:P[2]||(P[2]=_=>T(tl)())},[g(D,{name:"close",size:14}),P[19]||(P[19]=G("Fermer",-1))])]),a("main",null,[T(ce)?F("",!0):(m(),b("p",Mb,[g(D,{name:"flask",size:15}),P[22]||(P[22]=a("span",null,"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).",-1))])),a("section",null,[P[26]||(P[26]=a("h1",null,"Champs proposés dans l'éditeur",-1)),a("div",Tb,[a("label",null,[P[23]||(P[23]=G("Table ",-1)),Me(a("select",{"onUpdate:modelValue":P[3]||(P[3]=_=>l.value=_),class:"select"},[(m(!0),b(te,null,be(s.value,_=>(m(),b("option",{key:_.table,value:_.table},S(_.name),9,$b))),128))],512),[[Ht,l.value]])]),a("label",null,[P[25]||(P[25]=G("Type ",-1)),Me(a("select",{"onUpdate:modelValue":P[4]||(P[4]=_=>i.value=_),class:"select"},[P[24]||(P[24]=a("option",{value:""},"Tous les types",-1)),(m(!0),b(te,null,be(A.value,_=>(m(),b("option",{key:_.code,value:_.code},S(_.name),9,Eb))),128))],512),[[Ht,i.value]])]),Me(a("input",{"onUpdate:modelValue":P[5]||(P[5]=_=>d.value=_),class:"input search",type:"search",placeholder:"Rechercher un champ"},null,512),[[yt,d.value]]),a("span",Pb,S(z.value)+" / "+S(o.value.length)+" champs proposés",1)]),P[27]||(P[27]=a("p",{class:"hint"},"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.",-1)),r.value?(m(),b("div",Ab,"Chargement…")):F("",!0),(m(!0),b(te,null,be(M.value,([_,y])=>(m(),b("div",{key:_,class:"group"},[a("div",Lb,[a("strong",null,S(_),1),a("button",{class:"link small",onClick:x=>V(y,!0)},"Tout cocher",8,zb),a("button",{class:"link small",onClick:x=>V(y,!1)},"Tout décocher",8,Ib)]),(m(!0),b(te,null,be(y,x=>(m(),b("div",{key:x.key,class:he(["row",{off:!x.enabled}])},[Me(a("input",{"onUpdate:modelValue":E=>x.enabled=E,type:"checkbox",title:x.enabled?"Proposé dans l'éditeur":"Masqué dans l'éditeur",onChange:P[6]||(P[6]=E=>u.value=!0)},null,40,Ob),[[ff,x.enabled]]),Me(a("input",{"onUpdate:modelValue":E=>x.label=E,class:"input lbl",type:"text",maxlength:"255",onInput:P[7]||(P[7]=E=>u.value=!0)},null,40,Rb),[[yt,x.label]]),a("code",{class:"key",title:x.kind==="template"?x.template:x.bundle},S(x.key),9,Db),a("span",Bb,S(x.source==="custom"?"ajouté":"catalogue"),1),a("button",{class:"icon-btn sm",title:"Monter",onClick:E=>R(x,-1)},[g(D,{name:"chevronUp",size:13})],8,Nb),a("button",{class:"icon-btn sm",title:"Descendre",onClick:E=>R(x,1)},[g(D,{name:"chevronDown",size:13})],8,Vb)],2))),128))]))),128))]),a("section",null,[P[32]||(P[32]=a("h2",null,"Réglages",-1)),a("label",qb,[Me(a("input",{"onUpdate:modelValue":P[8]||(P[8]=_=>c.value.singlePageEngine=_),type:"radio",value:"server",onChange:P[9]||(P[9]=_=>u.value=!0)},null,544),[[Ms,c.value.singlePageEngine]]),P[28]||(P[28]=G(" Toute impression produit un PDF sur le serveur (recommandé)",-1))]),a("label",Fb,[Me(a("input",{"onUpdate:modelValue":P[10]||(P[10]=_=>c.value.singlePageEngine=_),type:"radio",value:"browser",onChange:P[11]||(P[11]=_=>u.value=!0)},null,544),[[Ms,c.value.singlePageEngine]]),P[29]||(P[29]=G(" Une planche seule s'imprime par le navigateur",-1))]),a("label",jb,[Me(a("input",{"onUpdate:modelValue":P[12]||(P[12]=_=>c.value.openMode=_),type:"radio",value:"iframe",onChange:P[13]||(P[13]=_=>u.value=!0)},null,544),[[Ms,c.value.openMode]]),P[30]||(P[30]=G(" Ouvrir labelStudio par-dessus la page de CollectiveAccess",-1))]),a("label",Ub,[Me(a("input",{"onUpdate:modelValue":P[14]||(P[14]=_=>c.value.openMode=_),type:"radio",value:"tab",onChange:P[15]||(P[15]=_=>u.value=!0)},null,544),[[Ms,c.value.openMode]]),P[31]||(P[31]=G(" Ouvrir labelStudio dans un nouvel onglet",-1))])]),a("div",Hb,[a("button",{class:"btn primary",disabled:!u.value,onClick:p},[g(D,{name:"save",size:15}),P[33]||(P[33]=G("Enregistrer",-1))],8,Kb)])])]))}},Gb=Te(Wb,[["__scopeId","data-v-c37a06f3"]]),Jb={key:0,class:"newer"},Qb={key:3,class:"boot"},Xb={key:4,class:"boot err"},Yb={__name:"App",setup(e){const t=H(()=>!ce||ge.ready),n=H(()=>["ok","newer"].includes(Ct.schema)&&Ct.engine==="ok");wt(async()=>{ce&&n.value?(await np(),await yr(ge.table)):ce?ge.ready=!0:await yr(),Ks("ready",{route:De.name})});const s={print:"Imprimer des étiquettes",editor:"Éditeur d'étiquettes",config:"Configuration de labelStudio",install:"Installation de labelStudio"};return Fe(()=>De.name,l=>{document.title=s[l]||"Étiquettes",Ks("title",{title:document.title})},{immediate:!0}),(l,i)=>(m(),b(te,null,[T(ce)&&T(Ct).schema==="newer"?(m(),b("div",Jb,[g(D,{name:"warning",size:14}),i[0]||(i[0]=G("Version du plugin antérieure à la base : modification des modèles désactivée ",-1))])):F("",!0),T(De).name==="install"?(m(),Se(xb,{key:1})):T(De).name==="config"?(m(),Se(Gb,{key:2})):t.value?T(ge).error&&T(ce)?(m(),b("div",Xb,[g(D,{name:"warning",size:18}),G(S(T(ge).error.message),1)])):T(fs).tablet?(m(),Se(Sm,{key:5})):T(De).name==="print"?(m(),Se(Z0,{key:6})):(m(),Se(g0,{key:7})):(m(),b("div",Qb,[g(D,{name:"clock",size:18}),i[1]||(i[1]=G("Préparation de la sélection…",-1))])),g(Fd,{name:"toast"},{default:we(()=>[T(w).ui.toast?(m(),b("div",{key:0,class:he(["toast",T(w).ui.toast.kind])},[g(D,{name:T(w).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),G(S(T(w).ui.toast.msg),1)],2)):F("",!0)]),_:1})],64))}},Zb=Te(Yb,[["__scopeId","data-v-7d491408"]]);yf(Zb).mount("#app");
