(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ui(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ze={},Nn=[],Wt=()=>{},Er=()=>!1,ql=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Fl=e=>e.startsWith("onUpdate:"),Je=Object.assign,Hi=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Ou=Object.prototype.hasOwnProperty,Ce=(e,t)=>Ou.call(e,t),ce=Array.isArray,bn=e=>ps(e)==="[object Map]",dn=e=>ps(e)==="[object Set]",_o=e=>ps(e)==="[object Date]",be=e=>typeof e=="function",Ne=e=>typeof e=="string",zt=e=>typeof e=="symbol",Pe=e=>e!==null&&typeof e=="object",Pr=e=>(Pe(e)||be(e))&&be(e.then)&&be(e.catch),Ar=Object.prototype.toString,ps=e=>Ar.call(e),Ru=e=>ps(e).slice(8,-1),Lr=e=>ps(e)==="[object Object]",Ki=e=>Ne(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Es=Ui(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Du=1e4,jl=e=>{let t=Object.create(null),n=0;return(s=>{const l=t[s];return l!==void 0?l:(++n>Du&&(t=Object.create(null),n=1),t[s]=e(s))})},Bu=/-\w/g,At=jl(e=>e.replace(Bu,t=>t.slice(1).toUpperCase())),Nu=/\B([A-Z])/g,Mn=jl(e=>e.replace(Nu,"-$1").toLowerCase()),zr=jl(e=>e.charAt(0).toUpperCase()+e.slice(1)),ii=jl(e=>e?`on${zr(e)}`:""),Ut=(e,t)=>!Object.is(e,t),vl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ir=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Xs=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Vu=e=>{const t=Ne(e)?Number(e):NaN;return isNaN(t)?e:t};let xo;const Ul=()=>xo||(xo=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Le(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],l=Ne(s)?Uu(s):Le(s);if(l)for(const i in l)t[i]=l[i]}return t}else if(Ne(e)||Pe(e))return e}const qu=/;(?![^(]*\))/g,Fu=/:([^]+)/,ju=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Uu(e){const t={};return e.replace(ju,n=>n.startsWith("/*")?"":n).split(qu).forEach(n=>{if(n){const s=n.split(Fu);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function pe(e){let t="";if(Ne(e))t=e;else if(ce(e))for(let n=0;n<e.length;n++){const s=pe(e[n]);s&&(t+=s+" ")}else if(Pe(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Hu="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Ku=Ui(Hu);function Or(e){return!!e||e===""}function Wu(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=It(e[l],t[l],n);return s}function ko(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const i of e){let o=-1;for(let r=0;r<s.length;r++)if(!l[r]&&It(i,s[r],n)){o=r;break}if(o<0)return!1;l[o]=1}return!0}function Gu(e,t,n){let s=bn(e),l=bn(t);if(s||l||(s=dn(e),l=dn(t),s||l))return s&&l?ko(e,t,n):!1;const i=Object.keys(e).length,o=Object.keys(t).length;if(i!==o)return!1;for(const r in e){const u=Ce(e,r),d=Ce(t,r);if(u&&!d||!u&&d||!It(e[r],t[r],n))return!1}return So(e)===So(t)}function Co(e,t,n,s){n||(n=[new Map,new Map]);const[l,i]=n;if(l.has(e)||i.has(t))return l.get(e)===t&&i.get(t)===e;l.set(e,t),i.set(t,e);const o=s(e,t,n);return l.delete(e),i.delete(t),o}function It(e,t,n){if(e===t)return!0;let s=_o(e),l=_o(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=zt(e),l=zt(t),s||l?e===t:(s=ce(e),l=ce(t),s||l?s&&l?Co(e,t,n,Wu):!1:(s=Pe(e),l=Pe(t),s||l?!s||!l?!1:Co(e,t,n,Gu):String(e)===String(t))))}function Wi(e,t){return e.findIndex(n=>It(n,t))}function So(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?ps(e):String(e)}const Rr=e=>!!(e&&e.__v_isRef===!0),S=e=>Ne(e)?e:e==null?"":ce(e)||Pe(e)&&(e.toString===Ar||!be(e.toString))?Rr(e)?S(e.value):JSON.stringify(e,Dr,2):String(e),Dr=(e,t)=>Rr(t)?Dr(e,t.value):bn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,l],i)=>(n[oi(s,i)+" =>"]=l,n),{})}:dn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>oi(n))}:zt(t)?oi(t):Pe(t)&&!ce(t)&&!Lr(t)?String(t):t,oi=(e,t="")=>{var n;return zt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let We;class Br{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&We&&(We.active?(this.parent=We,this.index=(We.scopes||(We.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=We;try{return We=this,t()}finally{We=n}}}on(){++this._on===1&&(this.prevScope=We,We=this)}off(){if(this._on>0&&--this._on===0){if(We===this)We=this.prevScope;else{let t=We;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(n=0,s=l.length;n<s;n++)l[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Nr(){return We}function Ju(e,t=!1){We&&(We.active?We.cleanups.push(e):e())}let Re;const ri=new WeakSet;class Vr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,We&&(We.active?We.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ri.has(this)&&(ri.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Fr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Mo(this),jr(this);const t=Re,n=Lt;Re=this,Lt=!0;try{return this.fn()}finally{Ur(this),Re=t,Lt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Qi(t);this.deps=this.depsTail=void 0,Mo(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ri.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ti(this)&&this.run()}get dirty(){return Ti(this)}}let qr=0,Ps,As;function Fr(e,t=!1){if(e.flags|=8,t){e.next=As,As=e;return}e.next=Ps,Ps=e}function Gi(){qr++}function Ji(){if(--qr>0)return;if(As){let t=As;for(As=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Ps;){let t=Ps;for(Ps=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function jr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Ur(e){let t,n=e.depsTail,s=n;for(;s;){const l=s.prevDep;s.version===-1?(s===n&&(n=l),Qi(s),Qu(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=n}function Ti(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Hr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Hr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Rs)||(e.globalVersion=Rs,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ti(e))))return;e.flags|=2;const t=e.dep,n=Re,s=Lt;Re=e,Lt=!0;try{jr(e);const l=e.fn(e._value);(t.version===0||Ut(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{Re=n,Lt=s,Ur(e),e.flags&=-3}}function Qi(e,t=!1){const{dep:n,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)Qi(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Qu(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Lt=!0;const Kr=[];function Gt(){Kr.push(Lt),Lt=!1}function Jt(){const e=Kr.pop();Lt=e===void 0?!0:e}function Mo(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Re;Re=void 0;try{t()}finally{Re=n}}}let Rs=0;class Xu{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Xi{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Re||!Lt||Re===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Re)n=this.activeLink=new Xu(Re,this),Re.deps?(n.prevDep=Re.depsTail,Re.depsTail.nextDep=n,Re.depsTail=n):Re.deps=Re.depsTail=n,Wr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Re.depsTail,n.nextDep=void 0,Re.depsTail.nextDep=n,Re.depsTail=n,Re.deps===n&&(Re.deps=s)}return n}trigger(t){this.version++,Rs++,this.notify(t)}notify(t){Gi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Ji()}}}function Wr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Wr(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const $i=new WeakMap,Vn=Symbol(""),Ei=Symbol(""),ns=Symbol("");function Ze(e,t,n){if(Lt&&Re){let s=$i.get(e);s||$i.set(e,s=new Map);let l=s.get(n);l||(s.set(n,l=new Xi),l.map=s,l.key=n),l.track()}}function nn(e,t,n,s,l,i){const o=$i.get(e);if(!o){Rs++;return}const r=u=>{u&&u.trigger()};if(Gi(),t==="clear")o.forEach(r);else{const u=ce(e),d=u&&Ki(n);if(u&&n==="length"){const c=Number(s);o.forEach((f,k)=>{(k==="length"||k===ns||!zt(k)&&k>=c)&&r(f)})}else switch((n!==void 0||o.has(void 0))&&r(o.get(n)),d&&r(o.get(ns)),t){case"add":u?d&&r(o.get("length")):(r(o.get(Vn)),bn(e)&&r(o.get(Ei)));break;case"delete":u||(r(o.get(Vn)),bn(e)&&r(o.get(Ei)));break;case"set":bn(e)&&r(o.get(Vn));break}}Ji()}function Jn(e){const t=ke(e);return t===e||(Ze(t,"iterate",ns),gt(e))?t:Ot(e)?ln(e)?t.map(n=>_n(bt(n))):t.map(_n):t.map(bt)}function Hl(e){return Ze(e=ke(e),"iterate",ns),e}const Yu=e=>_n(bt(e));function en(e){return Ot(e)?ln(e)?Yu:_n:bt}const Zu={__proto__:null,[Symbol.iterator](){return ai(this,Symbol.iterator,en(this))},concat(...e){return Jn(this).concat(...e.map(t=>ce(t)?Jn(t):t))},entries(){const e=en(this);return ai(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Xt(this,"every",e,t,void 0,arguments)},filter(e,t){return Xt(this,"filter",e,t,n=>n.map(en(this)),arguments)},find(e,t){return Xt(this,"find",e,t,n=>en(this)(n),arguments)},findIndex(e,t){return Xt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Xt(this,"findLast",e,t,n=>en(this)(n),arguments)},findLastIndex(e,t){return Xt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Xt(this,"forEach",e,t,void 0,arguments)},includes(...e){return ui(this,"includes",e)},indexOf(...e){return ui(this,"indexOf",e)},join(e){return Jn(this).join(e)},lastIndexOf(...e){return ui(this,"lastIndexOf",e)},map(e,t){return Xt(this,"map",e,t,void 0,arguments)},pop(){return bs(this,"pop")},push(...e){return bs(this,"push",e)},reduce(e,...t){return $o(this,"reduce",e,t)},reduceRight(e,...t){return $o(this,"reduceRight",e,t)},shift(){return bs(this,"shift")},some(e,t){return Xt(this,"some",e,t,void 0,arguments)},splice(...e){return bs(this,"splice",e)},toReversed(){return Jn(this).toReversed()},toSorted(e){return Jn(this).toSorted(e)},toSpliced(...e){return Jn(this).toSpliced(...e)},unshift(...e){return bs(this,"unshift",e)},values(){return ai(this,"values",en(this))}};function ai(e,t,n){const s=Hl(e),l=s[t],i=l.call(s);if(s!==e&&!gt(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>To(i.next(),n),l!==Gr[t]&&Object.defineProperties(o,{return:{get(){const r=i.return;return typeof r=="function"?r.bind(i):r}},throw:{get(){const r=i.throw;return typeof r=="function"?r.bind(i):r}}}),o}i._next=i.next,i.next=()=>To(i._next(),n)}return i}function To(e,t){return e.done||(e.value=t(e.value)),e}const Gr=Array.prototype;function Xt(e,t,n,s,l,i){const o=Hl(e),r=o!==e&&!gt(e),u=o[t];if(u!==Gr[t]){const f=u.apply(e,i);return r?bt(f):f}let d=n;if(o!==e)if(r){const f=en(e);d=function(k,L){return n.call(this,f(k),L,e)}}else n.length>2&&(d=function(f,k){return n.call(this,f,k,e)});const c=u.call(o,d,s);return r&&l?l(c):c}function $o(e,t,n,s){const l=Hl(e),i=l!==e&&!gt(e);let o=n,r=!1;if(l!==e)if(i){const d=en(e);r=s.length===0,o=function(c,f,k){return r&&(r=!1,c=d(c)),n.call(this,c,d(f),k,e)}}else n.length>3&&(o=function(d,c,f){return n.call(this,d,c,f,e)});const u=l[t](o,...s);return r?en(e)(u):u}function ui(e,t,n){const s=ke(e);Ze(s,"iterate",ns);const l=s[t](...n);return(l===-1||l===!1)&&eo(n[0])?(n[0]=ke(n[0]),s[t](...n)):l}function bs(e,t,n=[]){Gt(),Gi();const s=ke(e)[t].apply(e,n);return Ji(),Jt(),s}const ec=Ui("__proto__,__v_isRef,__isVue"),Jr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(zt));function tc(e){zt(e)||(e=String(e));const t=ke(this);return Ze(t,"has",e),t.hasOwnProperty(e)}class Qr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const l=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!l;if(n==="__v_isReadonly")return l;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(l?i?dc:ea:i?Zr:Yr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const o=ce(t);if(!l){let u;if(o&&(u=Zu[n]))return u;if(n==="hasOwnProperty")return tc}const r=Reflect.get(t,n,tt(t)?t:s);if((zt(n)?Jr.has(n):ec(n))||(l||Ze(t,"get",n),i))return r;if(tt(r)){const u=o&&Ki(n)?r:r.value;return l&&Pe(u)?Ai(u):u}return Pe(r)?l?Ai(r):it(r):r}}class Xr extends Qr{constructor(t=!1){super(!1,t)}set(t,n,s,l){let i=t[n];const o=ce(t)&&Ki(n);if(!this._isShallow){const d=Ot(i);if(!gt(s)&&!Ot(s)&&(i=ke(i),s=ke(s)),!o&&tt(i)&&!tt(s))return d||(i.value=s),!0}const r=o?Number(n)<t.length:Ce(t,n),u=Reflect.set(t,n,s,tt(t)?t:l);return t===ke(l)&&u&&(r?Ut(s,i)&&nn(t,"set",n,s):nn(t,"add",n,s)),u}deleteProperty(t,n){const s=Ce(t,n);t[n];const l=Reflect.deleteProperty(t,n);return l&&s&&nn(t,"delete",n,void 0),l}has(t,n){const s=Reflect.has(t,n);return(!zt(n)||!Jr.has(n))&&Ze(t,"has",n),s}ownKeys(t){return Ze(t,"iterate",ce(t)?"length":Vn),Reflect.ownKeys(t)}}class nc extends Qr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const sc=new Xr,lc=new nc,ic=new Xr(!0);const Pi=e=>e,ol=e=>Reflect.getPrototypeOf(e);function oc(e,t,n){return function(...s){const l=this.__v_raw,i=ke(l),o=bn(i),r=e==="entries"||e===Symbol.iterator&&o,u=e==="keys"&&o,d=l[e](...s),c=n?Pi:t?_n:bt;return!t&&Ze(i,"iterate",u?Ei:Vn),Je(Object.create(d),{next(){const{value:f,done:k}=d.next();return k?{value:f,done:k}:{value:r?[c(f[0]),c(f[1])]:c(f),done:k}}})}}function rl(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function rc(e,t){const n={get(l){const i=this.__v_raw,o=ke(i),r=ke(l);e||(Ut(l,r)&&Ze(o,"get",l),Ze(o,"get",r));const{has:u}=ol(o),d=t?Pi:e?_n:bt;if(u.call(o,l))return d(i.get(l));if(u.call(o,r))return d(i.get(r));i!==o&&i.get(l)},get size(){const l=this.__v_raw;return!e&&Ze(ke(l),"iterate",Vn),l.size},has(l){const i=this.__v_raw,o=ke(i),r=ke(l);return e||(Ut(l,r)&&Ze(o,"has",l),Ze(o,"has",r)),l===r?i.has(l):i.has(l)||i.has(r)},forEach(l,i){const o=this,r=o.__v_raw,u=ke(r),d=t?Pi:e?_n:bt;return!e&&Ze(u,"iterate",Vn),r.forEach((c,f)=>l.call(i,d(c),d(f),o))}};return Je(n,e?{add:rl("add"),set:rl("set"),delete:rl("delete"),clear:rl("clear")}:{add(l){const i=ke(this),o=ol(i),r=ke(l),u=!t&&!gt(l)&&!Ot(l)?r:l;return o.has.call(i,u)||Ut(l,u)&&o.has.call(i,l)||Ut(r,u)&&o.has.call(i,r)||(i.add(u),nn(i,"add",u,u)),this},set(l,i){!t&&!gt(i)&&!Ot(i)&&(i=ke(i));const o=ke(this),{has:r,get:u}=ol(o);let d=r.call(o,l);d||(l=ke(l),d=r.call(o,l));const c=u.call(o,l);return o.set(l,i),d?Ut(i,c)&&nn(o,"set",l,i):nn(o,"add",l,i),this},delete(l){const i=ke(this),{has:o,get:r}=ol(i);let u=o.call(i,l);u||(l=ke(l),u=o.call(i,l)),r&&r.call(i,l);const d=i.delete(l);return u&&nn(i,"delete",l,void 0),d},clear(){const l=ke(this),i=l.size!==0,o=l.clear();return i&&nn(l,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=oc(l,e,t)}),n}function Yi(e,t){const n=rc(e,t);return(s,l,i)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(Ce(n,l)&&l in s?n:s,l,i)}const ac={get:Yi(!1,!1)},uc={get:Yi(!1,!0)},cc={get:Yi(!0,!1)};const Yr=new WeakMap,Zr=new WeakMap,ea=new WeakMap,dc=new WeakMap;function fc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function it(e){return Ot(e)?e:Zi(e,!1,sc,ac,Yr)}function pc(e){return Zi(e,!1,ic,uc,Zr)}function Ai(e){return Zi(e,!0,lc,cc,ea)}function Zi(e,t,n,s,l){if(!Pe(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=l.get(e);if(i)return i;const o=fc(Ru(e));if(o===0)return e;const r=new Proxy(e,o===2?s:n);return l.set(e,r),r}function ln(e){return Ot(e)?ln(e.__v_raw):!!(e&&e.__v_isReactive)}function Ot(e){return!!(e&&e.__v_isReadonly)}function gt(e){return!!(e&&e.__v_isShallow)}function eo(e){return e?!!e.__v_raw:!1}function ke(e){const t=e&&e.__v_raw;return t?ke(t):e}function mc(e){return!Ce(e,"__v_skip")&&Object.isExtensible(e)&&Ir(e,"__v_skip",!0),e}const bt=e=>Pe(e)?it(e):e,_n=e=>Pe(e)?Ai(e):e;function tt(e){return e?e.__v_isRef===!0:!1}function le(e){return hc(e,!1)}function hc(e,t){return tt(e)?e:new vc(e,t)}class vc{constructor(t,n){this.dep=new Xi,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:ke(t),this._value=n?t:bt(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||gt(t)||Ot(t);t=s?t:ke(t),Ut(t,n)&&(this._rawValue=t,this._value=s?t:bt(t),this.dep.trigger())}}function $(e){return tt(e)?e.value:e}const gc={get:(e,t,n)=>t==="__v_raw"?e:$(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const l=e[t];return tt(l)&&!tt(n)?(l.value=n,!0):Reflect.set(e,t,n,s)}};function ta(e){return ln(e)?e:new Proxy(e,gc)}class bc{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Xi(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Rs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Re!==this)return Fr(this,!0),!0}get value(){const t=this.dep.track();return Hr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function yc(e,t,n=!1){let s,l;return be(e)?s=e:(s=e.get,l=e.set),new bc(s,l,n)}const al={},kl=new WeakMap;let On;function wc(e,t=!1,n=On){if(n){let s=kl.get(n);s||kl.set(n,s=[]),s.push(e)}}function _c(e,t,n=ze){const{immediate:s,deep:l,once:i,scheduler:o,augmentJob:r,call:u,onStop:d}=n,c=_=>l?_:gt(_)||l===!1||l===0?Vt(_,1):Vt(_);let f,k,L,P,M=!1,O=!1;if(tt(e)?(k=()=>e.value,M=gt(e)):ln(e)?(k=()=>c(e),M=!0):ce(e)?(O=!0,M=e.some(_=>ln(_)||gt(_)),k=()=>e.map(_=>{if(tt(_))return _.value;if(ln(_))return c(_);if(be(_))return u?u(_,2):_()})):be(e)?t?k=u?()=>u(e,2):e:k=()=>{if(L){Gt();try{L()}finally{Jt()}}const _=On;On=f;try{return u?u(e,3,[P]):e(P)}finally{On=_}}:k=Wt,t&&l){const _=k,y=l===!0?1/0:l;k=()=>Vt(_(),O?y+1:y)}const V=Nr(),D=()=>{f.stop(),V&&V.active&&Hi(V.effects,f)};let p=!1;if(i&&t){const _=t;t=(...y)=>{p=!0;try{return _(...y)}finally{D()}}}let v=O?new Array(e.length).fill(al):al;const A=_=>{if(!(p||!(f.flags&1)||!f.dirty&&!_))if(t){const y=f.run();if(_||l||M||(O?y.some((x,E)=>Ut(x,v[E])):Ut(y,v))){const x=On;Gt();try{L&&L(),On=f;const E=[y,v===al?void 0:O&&v[0]===al?[]:v,P];v=y,u?u(t,3,E):t(...E)}finally{On=x,Jt()}}}else f.run()};return r&&r(A),f=new Vr(k),f.scheduler=o?()=>o(A,!1):A,P=_=>wc(_,!1,f),L=f.onStop=()=>{const _=kl.get(f);if(_){if(u)u(_,4);else for(const y of _)y();kl.delete(f)}},d&&(f.onStop=()=>{L(),d()}),t?s?A(!0):v=f.run():o?o(A.bind(null,!0),!0):f.run(),D.pause=f.pause.bind(f),D.resume=f.resume.bind(f),D.stop=D,D}function Vt(e,t=1/0,n){if(t<=0||!Pe(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,tt(e))Vt(e.value,t,n);else if(ce(e))if(ln(e)&&!Ot(e)&&!gt(e)){const s=ke(e);Ze(s,"iterate",ns);for(let l=0;l<s.length;l++){const i=s[l];Vt(tt(i)?i:bt(i),t,n)}}else for(let s=0;s<e.length;s++)Vt(e[s],t,n);else if(dn(e)||bn(e))e.forEach(s=>{Vt(s,t,n)});else if(Lr(e)){for(const l in e)Vt(e[l],t,n);const s=ke(e);for(const l of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,l)&&Vt(e[l],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ys(e,t,n,s){try{return s?e(...s):e()}catch(l){Kl(l,t,n)}}function St(e,t,n,s){if(be(e)){const l=Ys(e,t,n,s);return l&&Pr(l)&&l.catch(i=>{Kl(i,t,n,void 0,!0)}),l}if(ce(e)){const l=[];for(let i=0;i<e.length;i++)l.push(St(e[i],t,n,s));return l}}function Kl(e,t,n,s=!0,l=!1){const i=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||ze;if(t){let u=t.parent;const d=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;u;){const f=u.ec;if(f&&!u.isUnmounted&&(!l||u.scope.active)){for(let k=0;k<f.length;k++)if(f[k](e,d,c)===!1)return}u=u.parent}if(o){Gt(),Ys(o,null,10,[e,d,c]),Jt();return}}xc(e,n,i,s,r)}function xc(e,t,n,s=!0,l=!1){if(l)throw e;console.error(e)}const rt=[];let $t=-1;const qt=[];let vn=null,Qn=0;const na=Promise.resolve();let Cl=null;function yn(e){const t=Cl||na;return e?t.then(this?e.bind(this):e):t}function kc(e){let t=$t+1,n=rt.length;for(;t<n;){const s=t+n>>>1,l=rt[s],i=Ds(l);i<e||i===e&&l.flags&2?t=s+1:n=s}return t}function Wl(e){if(!(e.flags&1)){const t=Ds(e),n=rt[rt.length-1];!n||!(e.flags&2)&&t>=Ds(n)?rt.push(e):rt.splice(kc(t),0,e),e.flags|=1,sa()}}function sa(){Cl||(Cl=na.then(oa))}function Cc(e){if(!ce(e))vn&&e.id===-1?vn.splice(Qn+1,0,e):e.flags&1||(qt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)qt.push(e[t]);sa()}function la(e,t,n,s=$t+1){for(;s<rt.length;s++){const l=rt[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;rt.splice(s,1),s=e?s-1:$t,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function ia(e,t,n=0){if(qt.length){let s=qt,l=0;if(t){s=[];for(let o=0;o<qt.length;o++){const r=qt[o];(r.i!==void 0?!r.i||r.i.uid<n:t.has(r))?qt[l++]=r:s.push(r)}}const i=[...new Set(s)].sort((o,r)=>Ds(o)-Ds(r));if(qt.length=l,vn){for(let o=0;o<i.length;o++)vn.push(i[o]);return}for(vn=i,Qn=0;Qn<vn.length;Qn++){const o=vn[Qn];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}vn=null,Qn=0}}let ci=!1;function Sc(e,t){if(ci){e();return}const n=t===void 0?void 0:new Set(qt);e(),ci=!0;try{la(void 0,t),ia(void 0,n,t)}finally{ci=!1}}const Ds=e=>e.id==null?e.flags&2?-1:1/0:e.id;function oa(e){try{for($t=0;$t<rt.length;$t++){const t=rt[$t];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Ys(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;$t<rt.length;$t++){const t=rt[$t];t&&(t.flags&=-2)}$t=-1,rt.length=0,ia(),Cl=null,(rt.length||qt.length)&&oa()}}let lt=null,ra=null;function Sl(e){const t=lt;return lt=e,ra=e&&e.type.__scopeId||null,t}function ye(e,t=lt,n){if(!t||e._n)return e;const s=(...l)=>{s._d&&El(-1);const i=Sl(t),o=on.length;let r;try{r=e(...l)}finally{for(let u=on.length;u>o;u--)io();Sl(i),s._d&&El(1)}return r};return s._n=!0,s._c=!0,s._d=!0,s}function Me(e,t){if(lt===null)return e;const n=Yl(lt),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[i,o,r,u=ze]=t[l];i&&(be(i)&&(i={mounted:i,updated:i}),i.deep&&Vt(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:r,modifiers:u}))}return e}function En(e,t,n,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const r=t&&t._mount;r&&(r._latest=e,e._mount=r)}else if(s==="mounted"){const r=e._latest;e._mount=e._latest=void 0,r&&(l=r,r._mount=void 0)}const i=l.dirs,o=t&&t.dirs;for(let r=0;r<i.length;r++){let u=i[r];o?u.oldValue=o[r].value:s==="mounted"&&u.oldValue!==void 0&&(u=Je({},u,{oldValue:void 0}));let d=u.dir[s];d&&(Gt(),St(d,n,8,[e.el,u,l,t]),Jt())}}function Mc(e,t){if(at){let n=at.provides;const s=at.parent&&at.parent.provides;s===n&&(n=at.provides=Object.create(s)),n[e]=t}}function gl(e,t,n=!1){const s=Ra();if(s||ts){let l=ts?ts._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return n&&be(t)?t.call(s&&s.proxy):t}}const Tc=Symbol.for("v-scx"),$c=()=>gl(Tc);function Ec(e,t){return to(e,null,t)}function Fe(e,t,n){return to(e,t,n)}function to(e,t,n=ze){const{immediate:s,deep:l,flush:i,once:o}=n,r=Je({},n),u=t&&s||!t&&i!=="post";let d;if(Fs){if(i==="sync"){const P=$c();d=P.__watcherHandles||(P.__watcherHandles=[])}else if(!u){const P=()=>{};return P.stop=Wt,P.resume=Wt,P.pause=Wt,P}}let c=at,f;if(c&&Nr()!==c.scope)if(c.scope.active){const P=c.scope.run(()=>new Br);P.run(()=>Ju(()=>Promise.resolve().then(()=>{c=null,f&&(f.i=null)}))),r.onStop=()=>P.stop()}else c=null;r.call=(P,M,O)=>St(P,c,M,O);let k=!1;i==="post"?r.scheduler=P=>{P.i=c,nt(P,c&&c.suspense)}:i!=="sync"&&(k=!0,r.scheduler=(P,M)=>{M?P():Wl(P)}),r.augmentJob=P=>{f=P,t&&(P.flags|=4),k&&(P.flags|=2,c&&(P.id=c.uid,P.i=c))};const L=_c(e,t,r);return Fs&&(d?d.push(L):u&&L()),L}function Pc(e,t,n){const s=this.proxy,l=Ne(e)?e.includes(".")?aa(s,e):()=>s[e]:e.bind(s,s);let i;be(t)?i=t:(i=t.handler,n=t);const o=Zs(this),r=to(l,i.bind(s),n);return o(),r}function aa(e,t){const n=t.split(".");return()=>{let s=e;for(let l=0;l<n.length&&s;l++)s=s[n[l]];return s}}const hn=new WeakMap,ua=Symbol("_vte"),Gl=e=>e.__isTeleport,Dn=e=>e&&(e.disabled||e.disabled===""),Ac=e=>e&&(e.defer||e.defer===""),Eo=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Po=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Li=(e,t)=>{const n=e&&e.to;return Ne(n)?t?t(n):null:n},Lc={name:"Teleport",__isTeleport:!0,process(e,t,n,s,l,i,o,r,u,d){const{mc:c,pc:f,pbc:k,o:{insert:L,querySelector:P,createText:M,createComment:O,parentNode:V}}=d,D=Dn(t.props);let{dynamicChildren:p}=t;const v=(y,x,E)=>{y.shapeFlag&16&&c(y.children,x,E,l,i,o,r,u)},A=(y=t)=>{const x=Dn(y.props),E=y.target=Li(y.props,P),N=zi(E,y,M,L);E&&(o!=="svg"&&Eo(E)?o="svg":o!=="mathml"&&Po(E)&&(o="mathml"),l&&l.isCE&&(l.ce._teleportTargets||(l.ce._teleportTargets=new Set)).add(E),x||(v(y,E,N),ks(y,!1)))},_=y=>{const x=()=>{if(hn.get(y)===x){if(hn.delete(y),Dn(y.props)){const E=V(y.el)||n;v(y,E,y.anchor),ks(y,!0)}A(y)}};hn.set(y,x),nt(x,i)};if(e==null){const y=t.el=M(""),x=t.anchor=M("");if(L(y,n,s),L(x,n,s),Ac(t.props)||i&&i.pendingBranch){_(t);return}D&&(v(t,n,x),ks(t,!0)),A()}else{t.el=e.el;const y=t.anchor=e.anchor,x=hn.get(e);if(x){x.flags|=8,hn.delete(e),_(t);return}t.targetStart=e.targetStart;const E=t.target=e.target,N=t.targetAnchor=e.targetAnchor,Y=Dn(e.props),q=Y?n:E,ae=Y?y:N;if(o==="svg"||Eo(E)?o="svg":(o==="mathml"||Po(E))&&(o="mathml"),p?(k(e.dynamicChildren,p,q,l,i,o,r),lo(e,t,!0)):u||f(e,t,q,ae,l,i,o,r,!1),D)Y?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):ul(t,n,y,d,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const we=Li(t.props,P);we&&(t.target=we,ul(t,we,null,d,0))}else Y&&ul(t,E,N,d,1);ks(t,D)}},remove(e,t,n,{um:s,o:{remove:l}},i){const{shapeFlag:o,children:r,anchor:u,targetStart:d,targetAnchor:c,target:f,props:k}=e,L=Dn(k),P=i||!L,M=hn.get(e);if(M&&(M.flags|=8,hn.delete(e)),f&&(l(d),l(c)),i&&l(u),!M&&(L||f)&&o&16)for(let O=0;O<r.length;O++){const V=r[O];s(V,t,n,P,!!V.dynamicChildren)}},move:ul,hydrate:zc};function ul(e,t,n,{o:{insert:s},m:l},i=2){i===0&&(e.targetStart&&s(e.targetStart,t,n),s(e.targetAnchor,t,n),n=e.targetAnchor);const{el:o,anchor:r,shapeFlag:u,children:d,props:c}=e,f=i===2;if(f&&s(o,t,n),!hn.has(e)&&(!f||Dn(c))&&u&16)for(let k=0;k<d.length;k++)l(d[k],t,n,2);f&&s(r,t,n)}function zc(e,t,n,s,l,i,{o:{nextSibling:o,parentNode:r,querySelector:u,insert:d,createText:c}},f){function k(O,V){let D=V;for(;D;){if(D&&D.nodeType===8){if(D.data==="teleport start anchor")t.targetStart=D;else if(D.data==="teleport anchor"){t.targetAnchor=D,O._lpa=t.targetAnchor&&o(t.targetAnchor);break}}D=o(D)}}function L(O,V){V.anchor=f(o(O),V,r(O),n,s,l,i)}const P=t.target=Li(t.props,u),M=Dn(t.props);if(P){const O=P._lpa||P.firstChild;if(t.shapeFlag&16)if(M)k(P,O),L(e,t),t.targetAnchor||zi(P,t,c,d,r(e)===P?e:null);else{t.anchor=o(e),k(P,O);const V=!!t.targetAnchor;V||zi(P,t,c,d),f(V?O&&o(O):null,t,P,n,s,l,i,t.targetAnchor)}ks(t,M)}else M&&t.shapeFlag&16&&(L(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}const Ic=Lc;function ks(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function zi(e,t,n,s,l=null){const i=t.targetStart=n(""),o=t.targetAnchor=n("");return i[ua]=o,e&&(s(i,e,l),s(o,e,l)),o}const ft=Symbol("_leaveCb"),ys=Symbol("_enterCb");function Oc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return wt(()=>{e.isMounted=!0}),Mt(()=>{e.isUnmounting=!0}),e}const _t=[Function,Array],ca={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_t,onEnter:_t,onAfterEnter:_t,onEnterCancelled:_t,onBeforeLeave:_t,onLeave:_t,onAfterLeave:_t,onLeaveCancelled:_t,onBeforeAppear:_t,onAppear:_t,onAfterAppear:_t,onAppearCancelled:_t},Rc={name:"BaseTransition",props:ca,setup(e,{slots:t}){const n=Ra(),s=Oc();return()=>{const l=t.default&&pa(t.default(),!0),i=l&&l.length?da(l):n.subTree?F():void 0;if(!i)return;const o=ke(e),{mode:r}=o;if(s.isLeaving)return di(i);const u=Ml(i);if(!u)return di(i);const d=Ii(u,o,s,n);u.type!==et&&qn(u,d);let c=n.subTree&&Ml(n.subTree);if(c&&c.type!==et&&!Bn(c,u)&&Bs(n.subTree)){let f=Ii(c,o,s,n);if(qn(c,f),r==="out-in"&&u.type!==et)return s.isLeaving=!0,f.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const k=()=>{n.job.flags&8||n.update()};k.i=n,Wl(k)}else n.update();delete f.afterLeave,c=void 0},di(i);r==="in-out"&&u.type!==et?f.delayLeave=(k,L,P)=>{const M=fa(s,c);M[String(c.key)]=c,k[ft]=()=>{L(),k[ft]=void 0,delete d.delayedLeave,delete f.delayLeave,c=void 0},d.delayedLeave=()=>{P(),delete d.delayedLeave,delete f.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return i}}};function da(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==et){t=n;break}}return t}const Dc=Rc;function fa(e,t){const{leavingVNodes:n}=e;let s=n.get(t.type);return s||(s=Object.create(null),n.set(t.type,s)),s}function Ii(e,t,n,s){const{appear:l,mode:i,persisted:o=!1,onBeforeEnter:r,onEnter:u,onAfterEnter:d,onEnterCancelled:c,onBeforeLeave:f,onLeave:k,onAfterLeave:L,onLeaveCancelled:P,onBeforeAppear:M,onAppear:O,onAfterAppear:V,onAppearCancelled:D}=t,p=String(e.key),v=fa(n,e),A=(x,E)=>{x&&St(x,s,9,E)},_=(x,E)=>{const N=E[1];A(x,E),ce(x)?x.every(Y=>Y.length<=1)&&N():x.length<=1&&N()},y={mode:i,persisted:o,beforeEnter(x){let E=r;if(!n.isMounted)if(l)E=M||r;else return;x[ft]&&x[ft](!0);const N=v[p];if(N&&Bn(e,N)){let Y=N.el[ft];if(!Y){const q=Bs(N);Y=q&&q.el[ft]}Y&&Y()}A(E,[x])},enter(x){if(x[ft]){y.delayedLeave&&y.delayedLeave();return}let E=u,N=d,Y=c;if(!n.isMounted)if(l)E=O||u,N=V||d,Y=D||c;else return;let q=!1;x[ys]=we=>{q||(q=!0,we?A(Y,[x]):A(N,[x]),y.delayedLeave&&y.delayedLeave(),x[ys]=void 0)};const ae=x[ys].bind(null,!1);E?_(E,[x,ae]):ae()},leave(x,E){const N=String(e.key);if(x[ys]&&x[ys](!0),n.isUnmounting)return E();A(f,[x]);let Y=!1;x[ft]=ae=>{Y||(Y=!0,E(),ae?A(P,[x]):A(L,[x]),x[ft]=void 0,v[N]===e&&delete v[N])};const q=x[ft].bind(null,!1);v[N]=e,k?_(k,[x,q]):q()},clone(x){const E=Ii(x,t,n,s);return E.afterLeave=()=>{y.afterLeave&&y.afterLeave()},E.delayLeave=(N,Y,q)=>{y.delayLeave?y.delayLeave(N,Y,q):q()},E.delayedLeave=()=>{y.delayedLeave&&y.delayedLeave()},E}};return y}function di(e){if(Jl(e))return e=xn(e),e.children=null,e}function Ml(e){if(!Jl(e))return Gl(e.type)&&e.children?da(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&be(n.default))return n.default()}}function qn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;qn(Gl(n.type)&&Ml(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&qn(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===ne&&ce(e.children)){const n=_a(e.children,!1);n&&qn(n,t)}}function pa(e,t=!1,n){let s=[],l=0;for(let i=0;i<e.length;i++){let o=e[i];const r=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===ne?(o.patchFlag&128&&l++,s=s.concat(pa(o.children,t,r))):(t||o.type!==et)&&s.push(r!=null?xn(o,{key:r}):o)}if(l>1)for(let i=0;i<s.length;i++)s[i].patchFlag=-2;return s}function Bs(e){if(e.component)return Bs(e.component.subTree);if(e.type===ne){const t=ce(e.children)&&_a(e.children,!1);return t?Bs(t):void 0}if(e.type!==et)return e}function ma(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ao(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const Tl=new WeakMap;function Ls(e,t,n,s,l=!1){if(ce(e)){e.forEach((M,O)=>Ls(M,t&&(ce(t)?t[O]:t),n,s,l));return}if(es(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ls(e,t,n,s.component.subTree);return}const i=s.shapeFlag&4?Yl(s.component):s.el,o=l?null:i,{i:r,r:u}=e,d=t&&t.r,c=r.refs===ze?r.refs={}:r.refs,f=r.setupState,k=ke(f),L=f===ze?Er:M=>Ao(c,M)?!1:Ce(k,M),P=(M,O)=>!(O&&Ao(c,O));if(d!=null&&d!==u){if(Lo(t),Ne(d))c[d]=null,L(d)&&(f[d]=null);else if(tt(d)){const M=t;P(d,M.k)&&(d.value=null),M.k&&(c[M.k]=null)}}if(be(u))Ys(u,r,12,[o,c]);else{const M=Ne(u),O=tt(u);if(M||O){const V=()=>{if(e.f){const D=M?L(u)?f[u]:c[u]:P()||!e.k?u.value:c[e.k];if(l)ce(D)&&Hi(D,i);else if(ce(D))D.includes(i)||D.push(i);else if(M)c[u]=[i],L(u)&&(f[u]=c[u]);else{const p=[i];P(u,e.k)&&(u.value=p),e.k&&(c[e.k]=p)}}else M?(c[u]=o,L(u)&&(f[u]=o)):O&&(P(u,e.k)&&(u.value=o),e.k&&(c[e.k]=o))};if(o){const D=()=>{V(),Tl.delete(e)};D.id=-1,Tl.set(e,D),nt(D,n)}else Lo(e),V()}}}function Lo(e){const t=Tl.get(e);t&&(t.flags|=8,Tl.delete(e))}Ul().requestIdleCallback;Ul().cancelIdleCallback;const es=e=>!!e.type.__asyncLoader,Jl=e=>e.type.__isKeepAlive;function Bc(e,t){ha(e,"a",t)}function Nc(e,t){ha(e,"da",t)}function ha(e,t,n=at){const s=e.__wdc||(e.__wdc=()=>{let l=n;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(Ns(t,s,n),n){let l=n.parent;for(;l&&l.parent;)Jl(l.parent.vnode)&&Vc(s,t,n,l),l=l.parent}}function Vc(e,t,n,s){const l=Ns(t,e,s,!0),i=Ns("um",()=>Hi(s[t],l),n);i.flags=16}function Ns(e,t,n=at,s=!1){if(n){const l=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{Gt();const r=Zs(n),u=St(t,n,e,o);return r(),Jt(),u});return s?l.unshift(i):l.push(i),i}}const fn=e=>(t,n=at)=>{(!Fs||e==="sp")&&Ns(e,(...s)=>t(...s),n)},qc=fn("bm"),wt=fn("m"),Fc=fn("bu"),jc=fn("u"),Mt=fn("bum"),Uc=fn("um"),Hc=fn("sp"),Kc=fn("rtg"),Wc=fn("rtc");function Gc(e,t=at){Ns("ec",e,t)}const Jc=Symbol.for("v-ndc");function ge(e,t,n,s){let l;const i=n,o=ce(e);if(o||Ne(e)){const r=o&&ln(e);let u=!1,d=!1;r&&(u=!gt(e),d=Ot(e),e=Hl(e)),l=new Array(e.length);for(let c=0,f=e.length;c<f;c++)l[c]=t(u?d?_n(bt(e[c])):bt(e[c]):e[c],c,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let r=0;r<e;r++)l[r]=t(r+1,r,void 0,i)}else if(Pe(e))if(e[Symbol.iterator])l=Array.from(e,(r,u)=>t(r,u,void 0,i));else{const r=Object.keys(e);l=new Array(r.length);for(let u=0,d=r.length;u<d;u++){const c=r[u];l[u]=t(e[c],c,u,i)}}else l=[];return l}function ss(e,t,n,s,l,i){if(n==null&&(n={}),lt.ce||lt.parent&&es(lt.parent)&&lt.parent.ce){const d=n,c=Object.keys(d).length>0;return t!=="default"&&(d.name=t),m(),Se(ne,null,[g("slot",d,s&&s())],c?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);const r=on.length;m();let u;try{const d=o&&va(o(n)),c=n.key||i||d&&d.key;u=Se(ne,{key:(c&&!zt(c)?c:`_${t}`)+(!d&&s?"_fb":"")},d||(s?s():[]),d&&e._===1?64:-2)}catch(d){for(let c=on.length;c>r;c--)io();throw d}finally{o&&o._c&&(o._d=!0)}return u}function va(e){return e.some(t=>ls(t)?!(t.type===et||t.type===ne&&!va(t.children)):!0)?e:null}const Oi=e=>e?Da(e)?Yl(e):Oi(e.parent):null,zs=Je(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Oi(e.parent),$root:e=>Oi(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ba(e),$forceUpdate:e=>e.f||(e.f=()=>{Wl(e.update)}),$nextTick:e=>e.n||(e.n=yn.bind(e.proxy)),$watch:e=>Pc.bind(e)}),fi=(e,t)=>e!==ze&&!e.__isScriptSetup&&Ce(e,t),Qc={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:l,props:i,accessCache:o,type:r,appContext:u}=e;if(t[0]!=="$"){const k=o[t];if(k!==void 0)switch(k){case 1:return s[t];case 2:return l[t];case 4:return n[t];case 3:return i[t]}else{if(fi(s,t))return o[t]=1,s[t];if(l!==ze&&Ce(l,t))return o[t]=2,l[t];if(Ce(i,t))return o[t]=3,i[t];if(n!==ze&&Ce(n,t))return o[t]=4,n[t];Ri&&(o[t]=0)}}const d=zs[t];let c,f;if(d)return t==="$attrs"&&Ze(e.attrs,"get",""),d(e);if((c=r.__cssModules)&&(c=c[t]))return c;if(n!==ze&&Ce(n,t))return o[t]=4,n[t];if(f=u.config.globalProperties,Ce(f,t))return f[t]},set({_:e},t,n){const{data:s,setupState:l,ctx:i}=e;return fi(l,t)?(l[t]=n,!0):s!==ze&&Ce(s,t)?(s[t]=n,!0):Ce(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:l,props:i,type:o}},r){let u;return!!(n[r]||e!==ze&&r[0]!=="$"&&Ce(e,r)||fi(t,r)||Ce(i,r)||Ce(s,r)||Ce(zs,r)||Ce(l.config.globalProperties,r)||(u=o.__cssModules)&&u[r])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Ce(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function zo(e){return ce(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Ri=!0;function Xc(e){const t=ba(e),n=e.proxy,s=e.ctx;Ri=!1,t.beforeCreate&&Io(t.beforeCreate,e,"bc");const{data:l,computed:i,methods:o,watch:r,provide:u,inject:d,created:c,beforeMount:f,mounted:k,beforeUpdate:L,updated:P,activated:M,deactivated:O,beforeDestroy:V,beforeUnmount:D,destroyed:p,unmounted:v,render:A,renderTracked:_,renderTriggered:y,errorCaptured:x,serverPrefetch:E,expose:N,inheritAttrs:Y,components:q,directives:ae,filters:we}=t;if(d&&Yc(d,s,null),o)for(const ie in o){const Q=o[ie];be(Q)&&(s[ie]=Q.bind(n))}if(l){const ie=l.call(n,n);Pe(ie)&&(e.data=it(ie))}if(Ri=!0,i)for(const ie in i){const Q=i[ie],X=be(Q)?Q.bind(n,n):be(Q.get)?Q.get.bind(n,n):Wt,se=!be(Q)&&be(Q.set)?Q.set.bind(n):Wt,_e=K({get:X,set:se});Object.defineProperty(s,ie,{enumerable:!0,configurable:!0,get:()=>_e.value,set:he=>_e.value=he})}if(r)for(const ie in r)ga(r[ie],s,n,ie);if(u){const ie=be(u)?u.call(n):u;Reflect.ownKeys(ie).forEach(Q=>{Mc(Q,ie[Q])})}c&&Io(c,e,"c");function Ae(ie,Q){ce(Q)?Q.forEach(X=>ie(X.bind(n))):Q&&ie(Q.bind(n))}if(Ae(qc,f),Ae(wt,k),Ae(Fc,L),Ae(jc,P),Ae(Bc,M),Ae(Nc,O),Ae(Gc,x),Ae(Wc,_),Ae(Kc,y),Ae(Mt,D),Ae(Uc,v),Ae(Hc,E),ce(N))if(N.length){const ie=e.exposed||(e.exposed={});N.forEach(Q=>{Object.defineProperty(ie,Q,{get:()=>n[Q],set:X=>n[Q]=X,enumerable:!0})})}else e.exposed||(e.exposed={});A&&e.render===Wt&&(e.render=A),Y!=null&&(e.inheritAttrs=Y),q&&(e.components=q),ae&&(e.directives=ae),E&&ma(e)}function Yc(e,t,n=Wt){ce(e)&&(e=Di(e));for(const s in e){const l=e[s];let i;Pe(l)?"default"in l?i=gl(l.from||s,l.default,!0):i=gl(l.from||s):i=gl(l),tt(i)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[s]=i}}function Io(e,t,n){St(ce(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function ga(e,t,n,s){let l=s.includes(".")?aa(n,s):()=>n[s];if(Ne(e)){const i=t[e];be(i)&&Fe(l,i)}else if(be(e))Fe(l,e.bind(n));else if(Pe(e))if(ce(e))e.forEach(i=>ga(i,t,n,s));else{const i=be(e.handler)?e.handler.bind(n):t[e.handler];be(i)&&Fe(l,i,e)}}function ba(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:l,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,r=i.get(t);let u;return r?u=r:!l.length&&!n&&!s?u=t:(u={},l.length&&l.forEach(d=>$l(u,d,o,!0)),$l(u,t,o)),Pe(t)&&i.set(t,u),u}function $l(e,t,n,s=!1){const{mixins:l,extends:i}=t;i&&$l(e,i,n,!0),l&&l.forEach(o=>$l(e,o,n,!0));for(const o in t)if(!(s&&o==="expose")){const r=Zc[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}const Zc={data:Oo,props:Ro,emits:Ro,methods:Cs,computed:Cs,beforeCreate:ot,created:ot,beforeMount:ot,mounted:ot,beforeUpdate:ot,updated:ot,beforeDestroy:ot,beforeUnmount:ot,destroyed:ot,unmounted:ot,activated:ot,deactivated:ot,errorCaptured:ot,serverPrefetch:ot,components:Cs,directives:Cs,watch:td,provide:Oo,inject:ed};function Oo(e,t){return t?e?function(){return Je(be(e)?e.call(this,this):e,be(t)?t.call(this,this):t)}:t:e}function ed(e,t){return Cs(Di(e),Di(t))}function Di(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ot(e,t){return e?[...new Set([].concat(e,t))]:t}function Cs(e,t){return e?Je(Object.create(null),e,t):t}function Ro(e,t){return e?ce(e)&&ce(t)?[...new Set([...e,...t])]:Je(Object.create(null),zo(e),zo(t??{})):t}function td(e,t){if(!e)return t;if(!t)return e;const n=Je(Object.create(null),e);for(const s in t)n[s]=ot(e[s],t[s]);return n}function ya(){return{app:null,config:{isNativeTag:Er,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let nd=0;function sd(e,t){return function(s,l=null){be(s)||(s=Je({},s)),l!=null&&!Pe(l)&&(l=null);const i=ya(),o=new WeakSet,r=[];let u=!1;const d=i.app={_uid:nd++,_component:s,_props:l,_container:null,_context:i,_instance:null,version:Rd,get config(){return i.config},set config(c){},use(c,...f){return o.has(c)||(c&&be(c.install)?(o.add(c),c.install(d,...f)):be(c)&&(o.add(c),c(d,...f))),d},mixin(c){return i.mixins.includes(c)||i.mixins.push(c),d},component(c,f){return f?(i.components[c]=f,d):i.components[c]},directive(c,f){return f?(i.directives[c]=f,d):i.directives[c]},mount(c,f,k){if(!u){const L=d._ceVNode||g(s,l);return L.appContext=i,k===!0?k="svg":k===!1&&(k=void 0),e(L,c,k),u=!0,d._container=c,c.__vue_app__=d,Yl(L.component)}},onUnmount(c){r.push(c)},unmount(){u&&(St(r,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(c,f){return i.provides[c]=f,d},runWithContext(c){const f=ts;ts=d;try{return c()}finally{ts=f}}};return d}}let ts=null;const ld=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${At(t)}Modifiers`]||e[`${Mn(t)}Modifiers`];function id(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||ze;let l=n;const i=t.startsWith("update:"),o=i&&ld(s,t.slice(7));o&&(o.trim&&(l=n.map(c=>Ne(c)?c.trim():c)),o.number&&(l=l.map(Xs)));let r,u=s[r=ii(t)]||s[r=ii(At(t))];!u&&i&&(u=s[r=ii(Mn(t))]),u&&St(u,e,6,l);const d=s[r+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[r])return;e.emitted[r]=!0,St(d,e,6,l)}}const od=new WeakMap;function wa(e,t,n=!1){const s=n?od:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const i=e.emits;let o={},r=!1;if(!be(e)){const u=d=>{const c=wa(d,t,!0);c&&(r=!0,Je(o,c))};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}return!i&&!r?(Pe(e)&&s.set(e,null),null):(ce(i)?i.forEach(u=>o[u]=null):Je(o,i),Pe(e)&&s.set(e,o),o)}function Ql(e,t){return!e||!ql(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Ce(e,t[0].toLowerCase()+t.slice(1))||Ce(e,Mn(t))||Ce(e,t))}function Do(e){const{type:t,vnode:n,proxy:s,withProxy:l,propsOptions:[i],slots:o,attrs:r,emit:u,render:d,renderCache:c,props:f,data:k,setupState:L,ctx:P,inheritAttrs:M}=e,O=Sl(e);let V,D;try{if(n.shapeFlag&4){const v=l||s,A=v;V=Ft(d.call(A,v,c,f,L,k,P)),D=r}else{const v=t;V=Ft(v.length>1?v(f,{attrs:r,slots:o,emit:u}):v(f,null)),D=t.props?r:rd(r)}}catch(v){on.length=0,Kl(v,e,1),V=g(et)}let p=V;if(D&&M!==!1){const v=Object.keys(D),{shapeFlag:A}=p;v.length&&A&7&&(i&&v.some(Fl)&&(D=ad(D,i)),p=xn(p,D,!1,!0))}if(n.dirs&&(p=xn(p,null,!1,!0),p.dirs=p.dirs?p.dirs.concat(n.dirs):n.dirs),n.transition){const v=Gl(p.type)&&Ml(p)||p;qn(v,n.transition)}return V=p,Sl(O),V}function _a(e,t=!0){let n;for(let s=0;s<e.length;s++){const l=e[s];if(ls(l)){if(l.type!==et||l.children==="v-if"){if(n)return;n=l}}else return}return n}const rd=e=>{let t;for(const n in e)(n==="class"||n==="style"||ql(n))&&((t||(t={}))[n]=e[n]);return t},ad=(e,t)=>{const n={};for(const s in e)(!Fl(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function ud(e,t,n){const{props:s,children:l,component:i}=e,{props:o,children:r,patchFlag:u}=t,d=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&u>=0){if(u&1024)return!0;if(u&16)return s?Bo(s,o,d):!!o;if(u&8){const c=t.dynamicProps;for(let f=0;f<c.length;f++){const k=c[f];if(xa(o,s,k)&&!Ql(d,k))return!0}}}else return(l||r)&&(!r||!r.$stable)?!0:s===o?!1:s?o?Bo(s,o,d):!0:!!o;return!1}function Bo(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const i=s[l];if(!Ce(e,i)||xa(t,e,i)&&!Ql(n,i))return!0}return!1}function xa(e,t,n){const s=e[n],l=t[n];return n==="style"&&Pe(s)&&Pe(l)?!It(s,l):s!==l}function cd({vnode:e,parent:t,suspense:n},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const ka={},Ca=()=>Object.create(ka),Sa=e=>Object.getPrototypeOf(e)===ka;function dd(e,t,n,s=!1){const l={},i=Ca();e.propsDefaults=Object.create(null),Ma(e,t,l,i);for(const o in e.propsOptions[0])o in l||(l[o]=void 0);n?e.props=s?l:pc(l):e.type.props?e.props=l:e.props=i,e.attrs=i}function fd(e,t,n,s){const{props:l,attrs:i,vnode:{patchFlag:o}}=e,r=ke(l),[u]=e.propsOptions;let d=!1;if((s||o>0)&&!(o&16)){if(o&8){const c=e.vnode.dynamicProps;for(let f=0;f<c.length;f++){let k=c[f];if(Ql(e.emitsOptions,k))continue;const L=t[k];if(u)if(Ce(i,k))L!==i[k]&&(i[k]=L,d=!0);else{const P=At(k);l[P]=Bi(u,r,P,L,e,!1)}else L!==i[k]&&(i[k]=L,d=!0)}}}else{Ma(e,t,l,i)&&(d=!0);let c;for(const f in r)(!t||!Ce(t,f)&&((c=Mn(f))===f||!Ce(t,c)))&&(u?n&&(n[f]!==void 0||n[c]!==void 0)&&(l[f]=Bi(u,r,f,void 0,e,!0)):delete l[f]);if(i!==r)for(const f in i)(!t||!Ce(t,f))&&(delete i[f],d=!0)}d&&nn(e.attrs,"set","")}function Ma(e,t,n,s){const[l,i]=e.propsOptions;let o=!1,r;if(t)for(let u in t){if(Es(u))continue;const d=t[u];let c;l&&Ce(l,c=At(u))?!i||!i.includes(c)?n[c]=d:(r||(r={}))[c]=d:Ql(e.emitsOptions,u)||(!(u in s)||d!==s[u])&&(s[u]=d,o=!0)}if(i){const u=ke(n),d=r||ze;for(let c=0;c<i.length;c++){const f=i[c];n[f]=Bi(l,u,f,d[f],e,!Ce(d,f))}}return o}function Bi(e,t,n,s,l,i){const o=e[n];if(o!=null){const r=Ce(o,"default");if(r&&s===void 0){const u=o.default;if(o.type!==Function&&!o.skipFactory&&be(u)){const{propsDefaults:d}=l;if(n in d)s=d[n];else{const c=Zs(l);s=d[n]=u.call(null,t),c()}}else s=u;l.ce&&l.ce._setProp(n,s)}o[0]&&(i&&!r?s=!1:o[1]&&(s===""||s===Mn(n))&&(s=!0))}return s}const pd=new WeakMap;function Ta(e,t,n=!1){const s=n?pd:t.propsCache,l=s.get(e);if(l)return l;const i=e.props,o={},r=[];let u=!1;if(!be(e)){const c=f=>{u=!0;const[k,L]=Ta(f,t,!0);Je(o,k),L&&r.push(...L)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!i&&!u)return Pe(e)&&s.set(e,Nn),Nn;if(ce(i))for(let c=0;c<i.length;c++){const f=At(i[c]);No(f)&&(o[f]=ze)}else if(i)for(const c in i){const f=At(c);if(No(f)){const k=i[c],L=o[f]=ce(k)||be(k)?{type:k}:Je({},k),P=L.type;let M=!1,O=!0;if(ce(P))for(let V=0;V<P.length;++V){const D=P[V],p=be(D)&&D.name;if(p==="Boolean"){M=!0;break}else p==="String"&&(O=!1)}else M=be(P)&&P.name==="Boolean";L[0]=M,L[1]=O,(M||Ce(L,"default"))&&r.push(f)}}const d=[o,r];return Pe(e)&&s.set(e,d),d}function No(e){return e[0]!=="$"&&!Es(e)}const no=e=>e==="_"||e==="_ctx"||e==="$stable",so=e=>ce(e)?e.map(Ft):[Ft(e)],md=(e,t,n)=>{if(t._n)return t;const s=ye((...l)=>so(t(...l)),n);return s._c=!1,s},$a=(e,t,n)=>{const s=e._ctx;for(const l in e){if(no(l))continue;const i=e[l];if(be(i))t[l]=md(l,i,s);else if(i!=null){const o=so(i);t[l]=()=>o}}},Ea=(e,t)=>{const n=so(t);e.slots.default=()=>n},Pa=(e,t,n)=>{for(const s in t)(n||!no(s))&&(e[s]=t[s])},hd=(e,t,n)=>{const s=e.slots=Ca();if(e.vnode.shapeFlag&32){const l=t._;l?(Pa(s,t,n),n&&Ir(s,"_",l,!0)):$a(t,s)}else t&&Ea(e,t)},vd=(e,t,n)=>{const{vnode:s,slots:l}=e;let i=!0,o=ze;if(s.shapeFlag&32){const r=t._;r?n&&r===1?i=!1:Pa(l,t,n):(i=!t.$stable,$a(t,l)),o=t}else t&&(Ea(e,t),o={default:1});if(i)for(const r in l)!no(r)&&o[r]==null&&delete l[r]},nt=xd;function gd(e){return bd(e)}function bd(e,t){const n=Ul();n.__VUE__=!0;const{insert:s,remove:l,patchProp:i,createElement:o,createText:r,createComment:u,setText:d,setElementText:c,parentNode:f,nextSibling:k,setScopeId:L=Wt,insertStaticContent:P}=e,M=(h,C,B,J=null,U=null,W=null,te=void 0,ee=null,Z=!!C.dynamicChildren)=>{if(h===C)return;h&&!Bn(h,C)&&(J=Wn(h),he(h,U,W,!0),h=null),C.patchFlag===-2&&(Z=!1,C.dynamicChildren=null),C.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(C.dynamicChildren===Nn&&(C.dynamicChildren=[]),C.dynamicChildren.hasOnce=!0);const{type:H,ref:re,shapeFlag:T}=C;switch(H){case Xl:O(h,C,B,J);break;case et:V(h,C,B,J);break;case bl:h==null&&D(C,B,J,te);break;case ne:q(h,C,B,J,U,W,te,ee,Z);break;default:T&1?A(h,C,B,J,U,W,te,ee,Z):T&6?ae(h,C,B,J,U,W,te,ee,Z):(T&64||T&128)&&H.process(h,C,B,J,U,W,te,ee,Z,pn)}re!=null&&U?Ls(re,h&&h.ref,W,C||h,!C):re==null&&h&&h.ref!=null&&Ls(h.ref,null,W,h,!0)},O=(h,C,B,J)=>{if(h==null)s(C.el=r(C.children),B,J);else{const U=C.el=h.el;C.children!==h.children&&d(U,C.children)}},V=(h,C,B,J)=>{h==null?s(C.el=u(C.children||""),B,J):C.el=h.el},D=(h,C,B,J)=>{[h.el,h.anchor]=P(h.children,C,B,J,h.el,h.anchor)},p=({el:h,anchor:C},B,J)=>{let U;for(;h&&h!==C;)U=k(h),s(h,B,J),h=U;s(C,B,J)},v=({el:h,anchor:C})=>{let B;for(;h&&h!==C;)B=k(h),l(h),h=B;l(C)},A=(h,C,B,J,U,W,te,ee,Z)=>{if(C.type==="svg"?te="svg":C.type==="math"&&(te="mathml"),h==null)_(C,B,J,U,W,te,ee,Z);else{const H=h.el&&h.el._isVueCE?h.el:null;try{H&&H._beginPatch(),E(h,C,U,W,te,ee,Z)}finally{H&&H._endPatch()}}},_=(h,C,B,J,U,W,te,ee)=>{let Z,H;const{props:re,shapeFlag:T,transition:z,dirs:I}=h;if(Z=h.el=o(h.type,W,re&&re.is,re),T&8?c(Z,h.children):T&16&&x(h.children,Z,null,J,U,pi(h,W),te,ee),I&&En(h,null,J,"created"),y(Z,h,h.scopeId,te,J),re){for(const oe in re)oe!=="value"&&!Es(oe)&&i(Z,oe,null,re[oe],W,J);"value"in re&&i(Z,"value",null,re.value,W),(H=re.onVnodeBeforeMount)&&Bt(H,J,h)}I&&En(h,null,J,"beforeMount");const j=yd(U,z);j?z.beforeEnter(Z):z&&!z.persisted&&(Z[_d]=!0),s(Z,C,B),((H=re&&re.onVnodeMounted)||j||I)&&nt(()=>{try{H&&Bt(H,J,h),j&&z.enter(Z),I&&En(h,null,J,"mounted")}finally{}},U)},y=(h,C,B,J,U)=>{if(B&&L(h,B),J)for(let W=0;W<J.length;W++)L(h,J[W]);if(U){let W=U.subTree;if(C===W||La(W.type)&&(W.ssContent===C||W.ssFallback===C)){const te=U.vnode;y(h,te,te.scopeId,te.slotScopeIds,U.parent)}}},x=(h,C,B,J,U,W,te,ee,Z=0)=>{for(let H=Z;H<h.length;H++){const re=h[H]=ee?tn(h[H]):Ft(h[H]);M(null,re,C,B,J,U,W,te,ee)}},E=(h,C,B,J,U,W,te)=>{const ee=C.el=h.el;let{patchFlag:Z,dynamicChildren:H,dirs:re}=C;Z|=h.patchFlag&16;const T=h.props||ze,z=C.props||ze;let I;if(B&&Pn(B,!1),(I=z.onVnodeBeforeUpdate)&&Bt(I,B,C,h),re&&En(C,h,B,"beforeUpdate"),B&&Pn(B,!0),H&&(!h.dynamicChildren||h.dynamicChildren.length!==H.length)&&(Z=0,te=!1,H=null),(T.innerHTML&&z.innerHTML==null||T.textContent&&z.textContent==null)&&c(ee,""),H?N(h.dynamicChildren,H,ee,B,J,pi(C,U),W):te||Q(h,C,ee,null,B,J,pi(C,U),W,!1),Z>0){if(Z&16)Y(ee,T,z,B,U);else if(Z&2&&T.class!==z.class&&i(ee,"class",null,z.class,U),Z&4&&i(ee,"style",T.style,z.style,U),Z&8){const j=C.dynamicProps;for(let oe=0;oe<j.length;oe++){const ue=j[oe],me=T[ue],fe=z[ue];(fe!==me||ue==="value")&&i(ee,ue,me,fe,U,B)}}Z&1&&h.children!==C.children&&c(ee,C.children)}else!te&&H==null&&Y(ee,T,z,B,U);((I=z.onVnodeUpdated)||re)&&nt(()=>{I&&Bt(I,B,C,h),re&&En(C,h,B,"updated")},J)},N=(h,C,B,J,U,W,te)=>{for(let ee=0;ee<C.length;ee++){const Z=h[ee],H=C[ee],re=Z.el||Is(Z),T=re&&(Z.type===ne||!Bn(Z,H)||Z.shapeFlag&198)?f(re):B;M(Z,H,T,null,J,U,W,te,!0)}},Y=(h,C,B,J,U)=>{if(C!==B){if(C!==ze)for(const W in C)!Es(W)&&!(W in B)&&i(h,W,C[W],null,U,J);for(const W in B){if(Es(W))continue;const te=B[W],ee=C[W];te!==ee&&W!=="value"&&i(h,W,ee,te,U,J)}"value"in B&&i(h,"value",C.value,B.value,U)}},q=(h,C,B,J,U,W,te,ee,Z)=>{const H=C.el=h?h.el:r(""),re=C.anchor=h?h.anchor:r("");let{patchFlag:T,dynamicChildren:z,slotScopeIds:I}=C;I&&(ee=ee?ee.concat(I):I),h==null?(s(H,B,J),s(re,B,J),x(C.children||[],B,re,U,W,te,ee,Z)):T>0&&T&64&&z&&h.dynamicChildren&&h.dynamicChildren.length===z.length?(N(h.dynamicChildren,z,B,U,W,te,ee),(C.key!=null||U&&C===U.subTree)&&lo(h,C,!0)):Q(h,C,B,re,U,W,te,ee,Z)},ae=(h,C,B,J,U,W,te,ee,Z)=>{C.slotScopeIds=ee,h==null?C.shapeFlag&512?U.ctx.activate(C,B,J,te,Z):we(C,B,J,U,W,te,Z):Ke(h,C,Z)},we=(h,C,B,J,U,W,te)=>{const ee=h.component=Ed(h,J,U);if(Jl(h)&&(ee.ctx.renderer=pn),Pd(ee,!1,te),ee.asyncDep){if(U&&U.registerDep(ee,Ae,te,W),!h.el){const Z=ee.subTree=g(et);V(null,Z,C,B),h.placeholder=Z.el}}else Ae(ee,h,C,B,U,W,te)},Ke=(h,C,B)=>{const J=C.component=h.component;if(ud(h,C,B))if(J.asyncDep&&!J.asyncResolved){C.el=h.el,C.placeholder=h.placeholder,ie(J,C,B);return}else J.next=C,J.update();else C.el=h.el,C.placeholder=h.placeholder,J.vnode=C},Ae=(h,C,B,J,U,W,te)=>{const ee=()=>{if(h.isMounted){let{next:T,bu:z,u:I,parent:j,vnode:oe}=h;{const Oe=Aa(h);if(Oe){T&&(T.el=oe.el,ie(h,T,te)),Oe.asyncDep.then(()=>{const je=()=>{h.job.flags&8||(U&&U.pendingBranch?nt(je,U):H())};je.flags=48,nt(je,U)});return}}let ue=T,me;Pn(h,!1),T?(T.el=oe.el,ie(h,T,te)):T=oe,z&&vl(z),(me=T.props&&T.props.onVnodeBeforeUpdate)&&Bt(me,j,T,oe),Pn(h,!0);const fe=Do(h),$e=h.subTree;h.subTree=fe,M($e,fe,f($e.el||Is($e)),Wn($e),h,U,W),T.el=fe.el,ue===null&&cd(h,fe.el),I&&nt(I,U),(me=T.props&&T.props.onVnodeUpdated)&&nt(()=>Bt(me,j,T,oe),U)}else{let T;const{el:z,props:I}=C,{bm:j,m:oe,parent:ue,root:me,type:fe}=h,$e=es(C);Pn(h,!1),j&&vl(j),!$e&&(T=I&&I.onVnodeBeforeMount)&&Bt(T,ue,C),Pn(h,!0);{me.ce&&me.ce._hasShadowRoot()&&me.ce._injectChildStyle(fe,h.parent?h.parent.type:void 0);const Oe=h.subTree=Do(h);M(null,Oe,B,J,h,U,W),C.el=Oe.el}if(oe&&nt(oe,U),!$e&&(T=I&&I.onVnodeMounted)){const Oe=C;nt(()=>Bt(T,ue,Oe),U)}(C.shapeFlag&256||ue&&es(ue.vnode)&&ue.vnode.shapeFlag&256)&&h.a&&nt(h.a,U),h.isMounted=!0,C=B=J=null}};h.scope.on();const Z=h.effect=new Vr(ee);h.scope.off();const H=h.update=Z.run.bind(Z),re=h.job=Z.runIfDirty.bind(Z);re.i=h,re.id=h.uid,Z.scheduler=()=>Wl(re),Pn(h,!0),H()},ie=(h,C,B)=>{C.component=h;const J=h.vnode.props;h.vnode=C,h.next=null,fd(h,C.props,J,B),vd(h,C.children,B),Gt(),la(h),Jt()},Q=(h,C,B,J,U,W,te,ee,Z=!1)=>{const H=h&&h.children,re=h?h.shapeFlag:0,T=C.children,{patchFlag:z,shapeFlag:I}=C;if(z>0){if(z&128){se(H,T,B,J,U,W,te,ee,Z);return}else if(z&256){X(H,T,B,J,U,W,te,ee,Z);return}}I&8?(re&16&&Tn(H,U,W),T!==H&&c(B,T)):re&16?I&16?se(H,T,B,J,U,W,te,ee,Z):Tn(H,U,W,!0):(re&8&&c(B,""),I&16&&x(T,B,J,U,W,te,ee,Z))},X=(h,C,B,J,U,W,te,ee,Z)=>{h=h||Nn,C=C||Nn;const H=h.length,re=C.length,T=Math.min(H,re);let z;for(z=0;z<T;z++){const I=C[z]=Z?tn(C[z]):Ft(C[z]);M(h[z],I,B,null,U,W,te,ee,Z)}H>re?Tn(h,U,W,!0,!1,T):x(C,B,J,U,W,te,ee,Z,T)},se=(h,C,B,J,U,W,te,ee,Z)=>{let H=0;const re=C.length;let T=h.length-1,z=re-1;for(;H<=T&&H<=z;){const I=h[H],j=C[H]=Z?tn(C[H]):Ft(C[H]);if(Bn(I,j))M(I,j,B,null,U,W,te,ee,Z);else break;H++}for(;H<=T&&H<=z;){const I=h[T],j=C[z]=Z?tn(C[z]):Ft(C[z]);if(Bn(I,j))M(I,j,B,null,U,W,te,ee,Z);else break;T--,z--}if(H>T){if(H<=z){const I=z+1,j=I<re?C[I].el:J;for(;H<=z;)M(null,C[H]=Z?tn(C[H]):Ft(C[H]),B,j,U,W,te,ee,Z),H++}}else if(H>z)for(;H<=T;)he(h[H],U,W,!0),H++;else{const I=H,j=H,oe=new Map;for(H=j;H<=z;H++){const Xe=C[H]=Z?tn(C[H]):Ft(C[H]);Xe.key!=null&&oe.set(Xe.key,H)}let ue,me=0;const fe=z-j+1;let $e=!1,Oe=0;const je=new Array(fe);for(H=0;H<fe;H++)je[H]=0;for(H=I;H<=T;H++){const Xe=h[H];if(me>=fe){he(Xe,U,W,!0);continue}let ct;if(Xe.key!=null)ct=oe.get(Xe.key);else for(ue=j;ue<=z;ue++)if(je[ue-j]===0&&Bn(Xe,C[ue])){ct=ue;break}ct===void 0?he(Xe,U,W,!0):(je[ct-j]=H+1,ct>=Oe?Oe=ct:$e=!0,M(Xe,C[ct],B,null,U,W,te,ee,Z),me++)}const vs=$e?wd(je):Nn;for(ue=vs.length-1,H=fe-1;H>=0;H--){const Xe=j+H,ct=C[Xe],Gn=C[Xe+1],gs=Xe+1<re?Gn.el||Is(Gn):J;je[H]===0?M(null,ct,B,gs,U,W,te,ee,Z):$e&&(ue<0||H!==vs[ue]?_e(ct,B,gs,2):ue--)}}},_e=(h,C,B,J,U=null)=>{const{el:W,type:te,transition:ee,children:Z,shapeFlag:H}=h;if(H&6){_e(h.component.subTree,C,B,J);return}if(H&128){h.suspense.move(C,B,J);return}if(H&64){te.move(h,C,B,pn);return}if(te===ne){s(W,C,B);for(let T=0;T<Z.length;T++)_e(Z[T],C,B,J);s(h.anchor,C,B);return}if(te===bl){p(h,C,B);return}if(J!==2&&H&1&&ee)if(J===0)ee.persisted&&!W[ft]?s(W,C,B):(ee.beforeEnter(W),s(W,C,B),nt(()=>ee.enter(W),U));else{const{leave:T,delayLeave:z,afterLeave:I}=ee,j=()=>{h.ctx.isUnmounted?l(W):s(W,C,B)},oe=()=>{const ue=W._isLeaving||!!W[ft];W._isLeaving&&W[ft](!0),ee.persisted&&!ue?j():T(W,()=>{j(),I&&I()})};z?z(W,j,oe):oe()}else s(W,C,B)},he=(h,C,B,J=!1,U=!1)=>{const{type:W,props:te,ref:ee,children:Z,dynamicChildren:H,shapeFlag:re,patchFlag:T,dirs:z,cacheIndex:I,memo:j}=h;if((T===-2||H&&H.hasOnce)&&(U=!1),ee!=null&&(Gt(),Ls(ee,null,B,h,!0),Jt()),I!=null&&(!h.ctx||h.ctx===C)&&(C.renderCache[I]=void 0),re&256&&C.ctx.deactivate(h))return;const oe=re&1&&z,ue=!es(h);let me;if(ue&&(me=te&&te.onVnodeBeforeUnmount)&&Bt(me,C,h),re&6)li(h.component,B,J);else{if(re&128){h.suspense.unmount(B,J);return}oe&&En(h,null,C,"beforeUnmount"),re&64?h.type.remove(h,C,B,pn,J):H&&!H.hasOnce&&(W!==ne||T>0&&T&64)?Tn(H,C,B,!1,!0):(W===ne&&T&384||!U&&re&16)&&Tn(Z,C,B),J&&Kn(h)}const fe=j!=null&&I==null;(ue&&(me=te&&te.onVnodeUnmounted)||oe||fe)&&nt(()=>{me&&Bt(me,C,h),oe&&En(h,null,C,"unmounted"),fe&&(h.el=null)},B)},Kn=h=>{const{type:C,el:B,anchor:J,transition:U}=h,W=C===ne;if(W&&!U){il(B,J);return}if(C===bl){v(h),U&&!U.persisted&&U.afterLeave&&U.afterLeave();return}const te=W?Bs(h):h,ee=()=>{W?f(B)&&il(B,J):l(B),U&&!U.persisted&&U.afterLeave&&U.afterLeave()};if(te&&te.shapeFlag&1&&U&&!U.persisted){const{leave:Z,delayLeave:H}=U,re=te.el,T=()=>Z(re,ee);H?H(re,ee,T):T()}else ee()},il=(h,C)=>{let B;for(;h!==C;)B=k(h),l(h),h=B;l(C)},li=(h,C,B)=>{const{bum:J,scope:U,job:W,subTree:te,um:ee,m:Z,a:H}=h;Vo(Z),Vo(H),J&&vl(J),U.stop(),W?(W.flags|=8,he(te,h,C,B)):te&&(te.transition=h.vnode.transition,he(te,h,C,B)),ee&&nt(ee,C);const re=()=>{h.isUnmounted=!0};re.flags=16,nt(re,C)},Tn=(h,C,B,J=!1,U=!1,W=0)=>{for(let te=W;te<h.length;te++)he(h[te],C,B,J,U)},Wn=h=>{if(h.shapeFlag&6)return Wn(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const C=k(h.anchor||h.el),B=C&&C[ua];return B?k(B):C},$n=(h,C,B)=>{const J=h&&C._vnode?void 0:h&&h.component?h.component.uid:$d();Sc(()=>{h==null?C._vnode&&he(C._vnode,null,null,!0):M(C._vnode||null,h,C,null,null,null,B),C._vnode=h},J)},pn={p:M,um:he,m:_e,r:Kn,mt:we,mc:x,pc:Q,pbc:N,n:Wn,o:e};return{render:$n,hydrate:void 0,createApp:sd($n)}}function pi({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Pn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function yd(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function lo(e,t,n=!1){const s=e.children,l=t.children;if(ce(s)&&ce(l))for(let i=0;i<s.length;i++){const o=s[i];let r=l[i];r.shapeFlag&1&&!r.dynamicChildren&&((r.patchFlag<=0||r.patchFlag===32)&&(r=l[i]=tn(l[i]),r.el=o.el),!n&&r.patchFlag!==-2&&lo(o,r)),r.type===Xl&&(r.patchFlag===-1&&(r=l[i]=tn(r)),r.el=o.el),r.type===et&&!r.el&&(r.el=o.el)}}function wd(e){const t=e.slice(),n=[0];let s,l,i,o,r;const u=e.length;for(s=0;s<u;s++){const d=e[s];if(d!==0){if(l=n[n.length-1],e[l]<d){t[s]=l,n.push(s);continue}for(i=0,o=n.length-1;i<o;)r=i+o>>1,e[n[r]]<d?i=r+1:o=r;d<e[n[i]]&&(i>0&&(t[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function Aa(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Aa(t)}function Vo(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Is(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Is(t.subTree);const n=e.suspense;return n&&n.activeBranch?Is(n.activeBranch):null}const La=e=>e.__isSuspense,_d=Symbol("_deferredEnter");function xd(e,t){t&&t.pendingBranch?ce(e)?t.effects.push(...e):t.effects.push(e):Cc(e)}const ne=Symbol.for("v-fgt"),Xl=Symbol.for("v-txt"),et=Symbol.for("v-cmt"),bl=Symbol.for("v-stc"),on=[];let ht=null;function m(e=!1){on.push(ht=e?null:[])}function io(){on.pop(),ht=on[on.length-1]||null}let Vs=1;function El(e,t=!1){Vs+=e,e<0&&ht&&t&&(ht.hasOnce=!0)}function za(e){return e.dynamicChildren=Vs>0?ht||Nn:null,io(),Vs>0&&ht&&ht.push(e),e}function b(e,t,n,s,l,i){return za(a(e,t,n,s,l,i,!0))}function Se(e,t,n,s,l){return za(g(e,t,n,s,l,!0))}function ls(e){return e?e.__v_isVNode===!0:!1}function Bn(e,t){return e.type===t.type&&e.key===t.key}const Ia=({key:e})=>e??null,yl=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Ne(e)||tt(e)||be(e)?{i:lt,r:e,k:t,f:!!n}:e:null);function a(e,t=null,n=null,s=0,l=null,i=e===ne?0:1,o=!1,r=!1){const u={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ia(t),ref:t&&yl(t),scopeId:ra,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:lt};return r?(Pl(u,n),i&128&&e.normalize(u)):n&&(u.shapeFlag|=Ne(n)?8:16),Vs>0&&!o&&ht&&(u.patchFlag>0||i&6)&&u.patchFlag!==32&&ht.push(u),u}const g=kd;function kd(e,t=null,n=null,s=0,l=null,i=!1){if((!e||e===Jc)&&(e=et),ls(e)){const r=xn(e,t,!0);return n&&Pl(r,n),Vs>0&&!i&&ht&&(r.shapeFlag&6?ht[ht.indexOf(e)]=r:ht.push(r)),r.patchFlag=-2,r}if(Id(e)&&(e=e.__vccOpts),t){t=Cd(t);let{class:r,style:u}=t;r&&!Ne(r)&&(t.class=pe(r)),Pe(u)&&(eo(u)&&!ce(u)&&(u=Je({},u)),t.style=Le(u))}const o=Ne(e)?1:La(e)?128:Gl(e)?64:Pe(e)?4:be(e)?2:0;return a(e,t,n,s,l,o,i,!0)}function Cd(e){return e?eo(e)?Je({},e):Sa(e)?Je({},e[Na]||e):e:null}function xn(e,t,n=!1,s=!1){const{props:l,ref:i,patchFlag:o,children:r,transition:u}=e,d=t?Md(l||{},t):l,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&Ia(d),ref:t&&t.ref?n&&i?ce(i)?i.concat(yl(t)):[i,yl(t)]:yl(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:r,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ne?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:u,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&xn(e.ssContent),ssFallback:e.ssFallback&&xn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return u&&s&&qn(c,u.clone(c)),c}function G(e=" ",t=0){return g(Xl,null,e,t)}function Sd(e,t){const n=g(bl,null,e);return n.staticCount=t,n}function F(e="",t=!1){return t?(m(),Se(et,null,e)):g(et,null,e)}function Ft(e){return e==null||typeof e=="boolean"?g(et):ce(e)?g(ne,null,e.slice()):ls(e)?tn(e):g(Xl,null,String(e))}function tn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:xn(e)}function Pl(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(ce(t))n=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),Pl(e,l()),l._c&&(l._d=!0));return}else{n=32;const l=t._;!l&&!Sa(t)?t._ctx=lt:l===3&&lt&&(lt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(be(t)){if(s&65){Pl(e,{default:t});return}t={default:t,_ctx:lt},n=32}else t=String(t),s&64?(n=16,t=[G(t)]):n=8;e.children=t,e.shapeFlag|=n}function Md(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=pe([t.class,s.class]));else if(l==="style")t.style=Le([t.style,s.style]);else if(ql(l)){const i=t[l],o=s[l];o&&i!==o&&!(ce(i)&&i.includes(o))?t[l]=i?[].concat(i,o):o:o==null&&i==null&&!Fl(l)&&(t[l]=o)}else l!==""&&(t[l]=s[l])}return t}function Bt(e,t,n,s=null){St(e,t,7,[n,s])}const Td=ya();let Oa=0;function $d(){return Oa}function Ed(e,t,n){const s=e.type,l=(t?t.appContext:e.appContext)||Td,i={uid:Oa++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Br(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ta(s,l),emitsOptions:wa(s,l),emit:null,emitted:null,propsDefaults:ze,inheritAttrs:s.inheritAttrs,ctx:ze,data:ze,props:ze,attrs:ze,slots:ze,refs:ze,setupState:ze,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=id.bind(null,i),e.ce&&e.ce(i),i}let at=null;const Ra=()=>at||lt;let Al,qs;{const e=Ul(),t=(n,s)=>{let l;return(l=e[n])||(l=e[n]=[]),l.push(s),i=>{l.length>1?l.forEach(o=>o(i)):l[0](i)}};Al=t("__VUE_INSTANCE_SETTERS__",n=>at=n),qs=t("__VUE_SSR_SETTERS__",n=>Fs=n)}const Zs=e=>{const t=at;return Al(e),e.scope.on(),()=>{e.scope.off(),Al(t)}},qo=()=>{at&&at.scope.off(),Al(null)};function Da(e){return e.vnode.shapeFlag&4}let Fs=!1;function Pd(e,t=!1,n=!1){t&&qs(t);const{props:s,children:l}=e.vnode,i=Da(e);dd(e,s,i,t),hd(e,l,n||t);const o=i?Ad(e,t):void 0;return t&&qs(!1),o}function Ad(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Qc);const{setup:s}=n;if(s){Gt();const l=e.setupContext=s.length>1?zd(e):null,i=Zs(e),o=Ys(s,e,0,[e.props,l]),r=Pr(o);if(Jt(),i(),(r||e.sp)&&!es(e)&&ma(e),r){if(o.then(qo,qo),t)return o.then(u=>{qs(!0);try{Fo(e,u,t)}finally{qs(!1)}}).catch(u=>{Kl(u,e,0,void 0,!0),e.ssrRender=(d,c)=>c("<!---->")});e.asyncDep=o}else Fo(e,o)}else Ba(e)}function Fo(e,t,n){be(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Pe(t)&&(e.setupState=ta(t)),Ba(e)}function Ba(e,t,n){const s=e.type;e.render||(e.render=s.render||Wt);{const l=Zs(e);Gt();try{Xc(e)}finally{Jt(),l()}}}const Na=Symbol(),Ld={get(e,t){return Ze(e,"get",""),t===Na?e:e[t]}};function zd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Ld),slots:e.slots,emit:e.emit,expose:t}}function Yl(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(ta(mc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in zs)return zs[n](e)},has(t,n){return n in t||n in zs}})):e.proxy}function Id(e){return be(e)&&"__vccOpts"in e}const K=(e,t)=>yc(e,t,Fs);function Od(e,t,n){try{El(-1);const s=arguments.length;return s===2?Pe(t)&&!ce(t)?ls(t)?g(e,null,[t]):g(e,t):g(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&ls(n)&&(n=[n]),g(e,t,n))}finally{El(1)}}const Rd="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ni;const jo=typeof window<"u"&&window.trustedTypes;if(jo)try{Ni=jo.createPolicy("vue",{createHTML:e=>e})}catch{}const Va=Ni?e=>Ni.createHTML(e):e=>e,Dd="http://www.w3.org/2000/svg",Bd="http://www.w3.org/1998/Math/MathML",Zt=typeof document<"u"?document:null,Uo=Zt&&Zt.createElement("template"),Nd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const l=t==="svg"?Zt.createElementNS(Dd,e):t==="mathml"?Zt.createElementNS(Bd,e):n?Zt.createElement(e,{is:n}):Zt.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>Zt.createTextNode(e),createComment:e=>Zt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Zt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,l,i){const o=n?n.previousSibling:t.lastChild;if(l&&(l===i||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),n),!(l===i||!(l=l.nextSibling)););else{Uo.innerHTML=Va(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const r=Uo.content;if(s==="svg"||s==="mathml"){const u=r.firstChild;for(;u.firstChild;)r.appendChild(u.firstChild);r.removeChild(u)}t.insertBefore(r,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},mn="transition",ws="animation",js=Symbol("_vtc"),qa={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Vd=Je({},ca,qa),qd=e=>(e.displayName="Transition",e.props=Vd,e),Fd=qd((e,{slots:t})=>Od(Dc,jd(e),t)),An=(e,t=[])=>{ce(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ho=e=>e?ce(e)?e.some(t=>t.length>1):e.length>1:!1;function jd(e){const t={};for(const q in e)q in qa||(t[q]=e[q]);if(e.css===!1)return t;const{name:n="v",type:s,duration:l,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:r=`${n}-enter-to`,appearFromClass:u=i,appearActiveClass:d=o,appearToClass:c=r,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:k=`${n}-leave-active`,leaveToClass:L=`${n}-leave-to`}=e,P=Ud(l),M=P&&P[0],O=P&&P[1],{onBeforeEnter:V,onEnter:D,onEnterCancelled:p,onLeave:v,onLeaveCancelled:A,onBeforeAppear:_=V,onAppear:y=D,onAppearCancelled:x=p}=t,E=(q,ae,we,Ke)=>{q._enterResolve=void 0,q._enterCancelled=Ke,Ln(q,ae?c:r),Ln(q,ae?d:o),we&&we()},N=(q,ae)=>{q._leaveResolve=void 0,q._isLeaving=!1,Ln(q,f),Ln(q,L),Ln(q,k),ae&&ae()},Y=q=>(ae,we)=>{const Ke=q?y:D,Ae=()=>{ae._enterResolve===Ae&&E(ae,q,we)};ae._enterResolve=Ae,An(Ke,[ae,Ae]),Ko(()=>{Ln(ae,q?u:i),ae._enterResolve===Ae&&(Yt(ae,q?c:r),Ho(Ke)||Wo(ae,s,M,Ae))})};return Je(t,{onBeforeEnter(q){An(V,[q]),Yt(q,i),Yt(q,o)},onBeforeAppear(q){An(_,[q]),Yt(q,u),Yt(q,d)},onEnter:Y(!1),onAppear:Y(!0),onLeave(q,ae){q._isLeaving=!0;const we=()=>{q._leaveResolve===we&&N(q,ae)};q._leaveResolve=we,Yt(q,f),q._enterCancelled?(Yt(q,k),Qo(q)):(Qo(q),Yt(q,k)),Ko(()=>{q._leaveResolve===we&&(Ln(q,f),Yt(q,L),Ho(v)||Wo(q,s,O,we))}),An(v,[q,we])},onEnterCancelled(q){E(q,!1,void 0,!0),An(p,[q])},onAppearCancelled(q){E(q,!0,void 0,!0),An(x,[q])},onLeaveCancelled(q){N(q),An(A,[q])}})}function Ud(e){if(e==null)return null;if(Pe(e))return[mi(e.enter),mi(e.leave)];{const t=mi(e);return[t,t]}}function mi(e){return Vu(e)}function Yt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[js]||(e[js]=new Set)).add(t)}function Ln(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[js];n&&(n.delete(t),n.size||(e[js]=void 0))}function Ko(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Hd=0;function Wo(e,t,n,s){const l=e._endId=++Hd,i=()=>{l===e._endId&&s()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:r,propCount:u}=Kd(e,t);if(!o)return s();const d=o+"end";let c=0;const f=()=>{e.removeEventListener(d,k),i()},k=L=>{L.target===e&&++c>=u&&f()};setTimeout(()=>{c<u&&f()},r+1),e.addEventListener(d,k)}function Kd(e,t){const n=window.getComputedStyle(e),s=P=>(n[P]||"").split(", "),l=s(`${mn}Delay`),i=s(`${mn}Duration`),o=Go(l,i),r=s(`${ws}Delay`),u=s(`${ws}Duration`),d=Go(r,u);let c=null,f=0,k=0;t===mn?o>0&&(c=mn,f=o,k=i.length):t===ws?d>0&&(c=ws,f=d,k=u.length):(f=Math.max(o,d),c=f>0?o>d?mn:ws:null,k=c?c===mn?i.length:u.length:0);const L=c===mn&&/\b(?:transform|all)(?:,|$)/.test(s(`${mn}Property`).toString());return{type:c,timeout:f,propCount:k,hasTransform:L}}function Go(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,s)=>Jo(n)+Jo(e[s])))}function Jo(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Qo(e){return(e?e.ownerDocument:document).body.offsetHeight}function Wd(e,t,n){const s=e[js];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ll=Symbol("_vod"),Fa=Symbol("_vsh"),oo={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ll]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):_s(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:s}){!t!=!n&&(s?t?(s.beforeEnter(e),_s(e,!0),s.enter(e)):s.leave(e,()=>{_s(e,!1)}):_s(e,t))},beforeUnmount(e,{value:t}){_s(e,t)}};function _s(e,t){e.style.display=t?e[Ll]:"none",e[Fa]=!t}const Gd=Symbol(""),Jd=/(?:^|;)\s*display\s*:/;function Qd(e,t,n){const s=e.style,l=Ne(n);let i=!1;if(n&&!l){if(t)if(Ne(t))for(const o of t.split(";")){const r=o.slice(0,o.indexOf(":")).trim();n[r]==null&&Ss(s,r,"")}else for(const o in t)n[o]==null&&Ss(s,o,"");for(const o in n){o==="display"&&(i=!0);const r=n[o];r!=null?Yd(e,o,!Ne(t)&&t?t[o]:void 0,r)||Ss(s,o,r):Ss(s,o,"")}}else if(l){if(t!==n){const o=s[Gd];o&&(n+=";"+o),s.cssText=n,i=Jd.test(n)}}else t&&e.removeAttribute("style");Ll in e&&((!l||t!==n)&&(e[Ll]=i?s.display:""),e[Fa]&&(s.display="none"))}const cl=/\s*!important$/;function Ss(e,t,n){if(ce(n))n.forEach(s=>Ss(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))cl.test(n)?e.setProperty(t,n.replace(cl,""),"important"):e.setProperty(t,n);else{const s=Xd(e,t);cl.test(n)?e.setProperty(Mn(s),n.replace(cl,""),"important"):e[s]=n}}const Xo=["Webkit","Moz","ms"],hi={};function Xd(e,t){const n=hi[t];if(n)return n;let s=At(t);if(s!=="filter"&&s in e)return hi[t]=s;s=zr(s);for(let l=0;l<Xo.length;l++){const i=Xo[l]+s;if(i in e)return hi[t]=i}return t}function Yd(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ne(s)&&n===s}const Yo="http://www.w3.org/1999/xlink";function Zo(e,t,n,s,l,i=Ku(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Yo,t.slice(6,t.length)):e.setAttributeNS(Yo,t,n):n==null||i&&!Or(n)?e.removeAttribute(t):e.setAttribute(t,i?"":zt(n)?String(n):n)}function er(e,t,n,s,l){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Va(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const r=i==="OPTION"?e.getAttribute("value")||"":e.value,u=n==null?e.type==="checkbox"?"on":"":String(n);(r!==u||!("_value"in e))&&(e.value=u),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const r=typeof e[t];r==="boolean"?n=Or(n):n==null&&r==="string"?(n="",o=!0):r==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(l||t)}function sn(e,t,n,s){e.addEventListener(t,n,s)}function Zd(e,t,n,s){e.removeEventListener(t,n,s)}const tr=Symbol("_vei");function ef(e,t,n,s,l=null){const i=e[tr]||(e[tr]={}),o=i[t];if(s&&o)o.value=s;else{const[r,u]=sf(t);if(s){const d=i[t]=rf(s,l);sn(e,r,d,u)}else o&&(Zd(e,r,o,u),i[t]=void 0)}}const tf=/(Once|Passive|Capture)$/,nf=/^on:?(?:Once|Passive|Capture)$/;function sf(e){let t,n;for(;(n=e.match(tf))&&!nf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Mn(e.slice(2)),t]}let vi=0;const lf=Promise.resolve(),of=()=>vi||(lf.then(()=>vi=0),vi=Date.now());function rf(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const l=n.value;if(ce(l)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=l.slice(),r=[s];for(let u=0;u<o.length&&!s._stopped;u++){const d=o[u];d&&St(d,t,5,r)}}else St(l,t,5,[s])};return n.value=e,n.attached=of(),n}const nr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,af=(e,t,n,s,l,i)=>{const o=l==="svg";t==="class"?Wd(e,s,o):t==="style"?Qd(e,n,s):ql(t)?Fl(t)||ef(e,t,n,s,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):uf(e,t,s,o))?(er(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Zo(e,t,s,o,i,t!=="value")):e._isVueCE&&(cf(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ne(s)))?er(e,At(t),s,i,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Zo(e,t,s,o))};function uf(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&nr(t)&&be(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return nr(t)&&Ne(n)?!1:t in e}function cf(e,t){const n=e._def.props;if(!n)return!1;const s=At(t);return Array.isArray(n)?n.some(l=>At(l)===s):Object.keys(n).some(l=>At(l)===s)}const kn=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ce(t)?n=>vl(t,n):t};function df(e){e.target.composing=!0}function sr(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const vt=Symbol("_assign"),dl=Symbol("_initialValue");function gi(e,t,n){return t&&(e=e.trim()),n&&(e=Xs(e)),e}const yt={created(e,{modifiers:{lazy:t,trim:n,number:s}},l){e.parentNode&&(e.type==="text"?e[dl]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[dl]=e.defaultValue.replace(/\r\n?/g,`
`))),e[vt]=kn(l);const i=s||l.props&&l.props.type==="number";sn(e,t?"change":"input",o=>{o.target.composing||e[vt](gi(e.value,n,i))}),(n||i)&&sn(e,"change",()=>{e.value=gi(e.value,n,i)}),t||(sn(e,"compositionstart",df),sn(e,"compositionend",sr),sn(e,"change",sr))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const l=t??"",i=e[dl];delete e[dl],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[vt](gi(e.value,n,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:l,number:i}},o){if(e[vt]=kn(o),e.composing)return;const r=(i||e.type==="number")&&!/^0\d/.test(e.value)?Xs(e.value):e.value,u=t??"";if(r===u)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===n||l&&e.value.trim()===u)||(e.value=u)}},ff={deep:!0,created(e,t,n){e[vt]=kn(n),sn(e,"change",()=>{const s=e._modelValue,l=is(e),i=e.checked,o=e[vt];if(ce(s)){const r=Wi(s,l),u=r!==-1;if(i&&!u)o(s.concat(l));else if(!i&&u){const d=[...s];d.splice(r,1),o(d)}}else if(dn(s)){const r=new Set(s);i?r.add(l):r.delete(l),o(r)}else o(ja(e,i))})},mounted:lr,beforeUpdate(e,t,n){e[vt]=kn(n),lr(e,t,n)}};function lr(e,{value:t,oldValue:n},s){e._modelValue=t;let l;if(ce(t))l=Wi(t,s.props.value)>-1;else if(dn(t))l=t.has(s.props.value);else{if(t===n)return;l=It(t,ja(e,!0))}e.checked!==l&&(e.checked=l)}const Ms={created(e,{value:t},n){e.checked=It(t,n.props.value),e[vt]=kn(n),sn(e,"change",()=>{e[vt](is(e))})},beforeUpdate(e,{value:t,oldValue:n},s){e[vt]=kn(s),t!==n&&(e.checked=It(t,s.props.value))}},Ht={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,sn(e,"change",()=>{const l=Array.prototype.filter.call(e.options,u=>u.selected).map(u=>n?Xs(is(u)):is(u)),i=e.multiple,o=i?dn(e._modelValue)?new Set(l):l:l[0],r=e._pendingValue=[i,i?ce(o)?l.slice():l:o];try{e[vt](o)}finally{yn(()=>{e._pendingValue===r&&(e._pendingValue=void 0)})}}),e[vt]=kn(s)},mounted(e,{value:t,modifiers:{number:n}}){ir(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[vt]=kn(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!pf(t,s[1],s[0]))&&ir(e,t,n)}};function pf(e,t,n){if(!n||ce(e))return It(e,t);if(dn(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function ir(e,t,n=!1){const s=e.multiple,l=ce(t);if(!(s&&!l&&!dn(t))){for(let i=0,o=e.options.length;i<o;i++){const r=e.options[i],u=is(r);if(s)if(l){const d=typeof u;d==="string"||d==="number"?r.selected=t.some(c=>String(c)===String(u)):r.selected=Wi(t,u)>-1}else r.selected=t.has(u)||n&&typeof u=="string"&&t.has(Xs(u));else if(It(is(r),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function is(e){return"_value"in e?e._value:e.value}function ja(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const mf=["ctrl","shift","alt","meta"],hf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>mf.some(n=>e[`${n}Key`]&&!t.includes(n))},kt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((l,...i)=>{for(let o=0;o<t.length;o++){const r=hf[t[o]];if(r&&r(l,t))return}return e(l,...i)}))},vf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},rn=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join("."),l=n[s];if(l)return l;const i=t.some(o=>o==="left"||o==="right");return n[s]=(o=>{if(!("key"in o))return i?e(o):void 0;const r=Mn(o.key);if(t.some(u=>u===r||vf[u]===r))return e(o)})},gf=Je({patchProp:af},Nd);let or;function bf(){return or||(or=gd(gf))}const yf=((...e)=>{const t=bf().createApp(...e),{mount:n}=t;return t.mount=s=>{const l=_f(s);if(!l)return;const i=t._component;!be(i)&&!i.render&&!i.template&&(i.template=l.innerHTML),l.nodeType===1&&(l.textContent="");const o=n(l,!1,wf(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),o},t});function wf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function _f(e){return Ne(e)?document.querySelector(e):e}const el=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:"Autres",icon:"shapes",fields:[{key:"today",label:"Date du jour",kind:"date"},{key:"free",label:"Texte libre",kind:"free"},{key:"barcode",label:"Code-barres",kind:"barcode"},{key:"qr",label:"QR code",kind:"qr"},{key:"line",label:"Ligne",kind:"line"},{key:"rect",label:"Rectangle",kind:"rect"}]}],Ua=el.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),ro=Object.fromEntries(Ua.map(e=>[e.key,e]));Ua.filter(e=>e.kind==="text");function zn(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}zn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),zn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),zn({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),zn({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),zn({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),zn({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),zn({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Ha=e=>`${e.ct_id} — ${e.mo_categorie}`;function ao(){return new Date().toLocaleDateString("fr-FR")}function uo(e){return ro[e]?.label||e}function xf(e,t){return e==="today"?ao():e==="free"?"Texte saisi":t?.[e]??""}const ut=3.7795,Cn=(e,t,n)=>Math.min(n,Math.max(t,e)),Ie=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Qe=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Ie(e,t)).replace(".",",");let kf=0;const os=()=>"e"+Date.now().toString(36)+(kf++).toString(36),Ka={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},Wa={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},ms={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},Yn={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Et(e){return{id:os(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...Ka},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...Wa}}}function Fn(e){const n=ro[e]?.kind||"text";let s;switch(n){case"barcode":s=Et("barcode"),Object.assign(s,{source:"ct_id",w:44,h:11}),s.style.size=5.5,s.style.font="plex-mono",s.style.align="center",s.style.padding=0;break;case"qr":s=Et("qr"),Object.assign(s,{source:"ct_id",w:14,h:14}),s.style.padding=0;break;case"line":s=Et("line"),Object.assign(s,{w:30,h:1});break;case"rect":s=Et("rect"),Object.assign(s,{w:24,h:12});break;case"free":s=Et("text"),Object.assign(s,{source:"free",text:"Texte libre",w:26,h:5});break;default:s=Et("text"),Object.assign(s,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return s}function zl(e){if(e.name)return e.name;if(e.type==="line")return"Ligne";if(e.type==="image")return`Image · ${e.fileName||"sans nom"}`;if(e.type==="rect")return"Rectangle";const t=e.source==="free"?(e.text||"Texte libre").slice(0,24):uo(e.source);return e.type==="barcode"?`Code-barres · ${t}`:e.type==="qr"?`QR · ${t}`:t}function Cf(e){const t=Et(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...Ka,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...Wa,...e.shape||{}}}}const Sf={global:"national",group:"region",user:"personal"},Mf={national:"global",region:"group",personal:"user",file:"user"},co=e=>Mf[e]||"user",Ga=e=>Sf[e]||"personal",Tf=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,fo=["free","today","input"],Us=e=>typeof e=="string"&&Tf.test(e),Ja=e=>typeof e=="string"&&!!ro[e]&&!fo.includes(e)&&!Us(e);function Rt(e){if(!e||typeof e!="object"||!e.label)throw new Error("Modèle invalide");const t=e.schemaVersion===2,n=e.sheet||{},s=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},l=(e.elements||[]).map(Cf);for(const i of l)typeof i.source=="string"&&i.source.startsWith("t_")&&Ja(i.source.slice(2))&&s[i.source]?.demo!==!1&&(!s[i.source]||s[i.source].template==="demo:"+i.source.slice(2))&&(delete s[i.source],i.source=i.source.slice(2)),[0,90,180,270].includes(i.rotation)||(i.rotation=0);return{schemaVersion:2,id:t?null:e.id||null,scope:t?e.scope?Ga(e.scope):null:e.scope||null,group:e.group||null,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(i=>typeof i=="string"):[],fields:s,label:{...ms,...e.label},elements:l,images:Array.isArray(e.images)?e.images.filter(i=>i&&i.id&&i.src):[],sheet:{...Yn,...n,custom:{...Yn.custom,...n.custom||{}},margins:{...Yn.margins,...n.margins||{}},gap:{...Yn.gap,...n.gap||{}}},origin:e.origin||null}}function $f(e){const t=new Set;for(const n of e.elements||[])!n.source||fo.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function po(e){const t={},n=(e.elements||[]).map(s=>{const l=JSON.parse(JSON.stringify(s));for(const i of Object.keys(l))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(i)||delete l[i];if((l.type==="line"||l.type==="rect"||l.type==="image")&&(l.source=null),Ja(l.source)){const i="t_"+l.source;t[i]={label:uo(l.source),group:"Démonstration",kind:"template",template:"demo:"+l.source},l.source=i}else l.source&&!fo.includes(l.source)&&e.fields?.[l.source]&&(t[l.source]=e.fields[l.source]);return l});return{schemaVersion:2,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:e.types||[],scope:co(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(s=>({...s})),origin:e.origin||null}}function xe(e,t,n,s,l,i={},o={}){const r=Et("text");return{...r,source:e,x:t,y:n,w:s,h:l,style:{...r.style,...i},...o}}const Ef={idno:"ct_id",label:"op_nom",people:"op_responsable",place:"lo_emplacement"};function Il({table:e="ca_objects",keys:t=Ef,fields:n={}}={}){const s=[];t.idno&&s.push(xe(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&s.push(xe(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&s.push(xe(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const l=Et("rect");return Object.assign(l,{name:"Fond",x:2,y:27.5,w:66,h:7.5}),Object.assign(l.shape,{fill:"#1b1f24",strokeWidth:0}),s.push(l),t.place&&s.push(xe(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Rt({table:e,name:"Etiquette 70 x 37",label:{...ms},fields:n,elements:s,sheet:JSON.parse(JSON.stringify(Yn))})}const Hs={set:{kind:"set",kindLabel:"Ensemble",title:"",back:"Retour à l'ensemble",records:[]},search:{kind:"search",kindLabel:"Recherche",title:"",back:"Retour aux résultats",records:[]}},Qa="labelstudio",Xa=1,Zl=typeof window<"u"&&window.parent!==window;function Ks(e,t={}){if(Zl)try{window.parent.postMessage({ns:Qa,v:Xa,type:e,...t},location.origin)}catch{}}let Vi=null;function rr(e){Vi=e}async function tl({refresh:e=!1,force:t=!1}={}){if(!t&&Vi&&await Vi()===!1)return!1;if(Zl)return Ks("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let s=!1;try{s=!!window.opener&&window.opener.location.origin===location.origin}catch{s=!1}if(s)return window.close(),!0;const l=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=l,!0}function Pf(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(Zl?Ks("navigate",{url:e}):location.href=e)}Zl&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==Qa||t.v!==Xa||t.type==="close-request"&&tl()});const He=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,de=!!(He&&He.apiBase);class wl extends Error{constructor(t,n,s=0,l=null){super(n),this.code=t,this.status=s,this.details=l}}let ar=!1;function bi(){return ar||(ar=!0,Ks("session-expired")),new wl("SESSION_EXPIRED","Votre session CollectiveAccess a expiré : reconnectez-vous.",401)}async function ur(e,t,{query:n=null,body:s=null}={}){if(!de)throw new wl("NOT_AVAILABLE","API du plugin indisponible (démonstration).");let l=He.apiBase.replace(/\/$/,"")+"/"+t;if(n){const d=new URLSearchParams;for(const[f,k]of Object.entries(n))k!=null&&d.append(f,String(k));const c=d.toString();c&&(l+="?"+c)}const i={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(i["Content-Type"]="application/json",i["X-CSRF-Token"]=He.csrfToken||"");let o;try{o=await fetch(l,{method:e,headers:i,credentials:"same-origin",body:s===null?void 0:JSON.stringify(s)})}catch{throw new wl("NETWORK","Le serveur ne répond pas.",0)}if(!(o.headers.get("Content-Type")||"").includes("application/json"))throw bi();let u;try{u=await o.json()}catch{throw bi()}if(!u||u.ok!==!0){const d=u&&u.error||{};throw d.code==="SESSION_EXPIRED"?bi():new wl(d.code||"INTERNAL",d.message||"Erreur du serveur.",o.status,d.details||null)}return{data:u.data,meta:u.meta||null,status:o.status}}const Ve={get:(e,t)=>ur("GET",e,{query:t}),post:(e,t)=>ur("POST",e,{body:t||{}})},Ya=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`;function cr(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||cr(Ya,"ls-qrcode"),cr(Za,"ls-render"));const Kt=window.LabelStudioPrint,Af=le(!1),eu=le(0);let dr=null;function tu(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function Lf(e=tu()){if(dr===e)return;dr=e,Kt.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(Kt.fontFaces))for(const s of Object.keys(Kt.fontFaces[n].files))t.push({family:n,weight:parseInt(s,10),style:s.endsWith("i")?"italic":"normal"});Kt.whenFontsReady(t,n=>{n&&console.warn("labelstudio : polices",n.code,n.message),Kt.clearCache(),Af.value=!0,eu.value++},8e3)}function nu(e,t){const n=t.map((s,l)=>l);return Array.isArray(e.records)?e.records.filter(s=>s>=0&&s<t.length):n}function an(e,t){return{...Kt.layout({label:t},e),label:t}}function nl(e,t,n,s=200){const l=nu(t,n),i=Kt.paginate({template:{label:e.label},sheet:t,records:l},{maxPages:s});for(const o of i)for(const r of o.cells)r.rec!==null&&(r.rec=l[r.rec]);return i}const zf=`/*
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
`,If=e=>new Promise(t=>setTimeout(t,e));function Of(){return He&&He.settings&&He.settings.singlePageEngine||"server"}function su(e){return de?e<=1&&Of()==="browser"?"browser":"server":"browser"}async function Rf(e,t=()=>{},n=null){let{data:s}=await Ve.post("Jobs",e);for(t(s);s.status==="queued"||s.status==="running";){if(n&&n.aborted)throw await Ve.post("JobCancel",{id:s.id}).catch(()=>{}),Object.assign(new Error("Impression annulée."),{code:"CANCELLED"});await If(1e3),s=(await Ve.get("Job",{id:s.id})).data,t(s)}if(s.status!=="done"){const l=s.error||{};throw Object.assign(new Error(l.message||"La production du PDF a échoué."),{code:l.code||"ENGINE_FAILED",job:s})}return s}function Df(e,t){const n=e.downloadUrl||He.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Bf(e,t){const n=Df(e,t?"attachment":"inline");if(t){const s=document.createElement("a");s.href=n,s.download=e.fileName||"etiquettes.pdf",document.body.appendChild(s),s.click(),s.remove()}else window.open(n,"_blank","noopener")}function Nf(e){return new Promise((t,n)=>{const s=document.createElement("iframe");s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(s);const l=s.contentWindow,i=s.contentDocument,o=new URL(tu(),location.href).href,r={v:1,inputs:{},today:ao(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:o},u=Kt.paperSize(r.sheet);i.open(),i.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Étiquettes</title></head><body></body></html>'),i.close();const d=i.createElement("style");d.textContent=zf+`
@page { size: ${u.w}mm ${u.h}mm; margin: 0; }`,i.head.appendChild(d);for(const L of[Ya,Za]){const P=i.createElement("script");P.textContent=L,i.head.appendChild(P)}const c=Date.now(),f=()=>{setTimeout(()=>s.remove(),1e3)},k=()=>{const L=l.LS_RESULT;if(!L&&Date.now()-c<3e4){setTimeout(k,50);return}if(!L||!L.ok){f(),n(Object.assign(new Error(L&&L.message||"Le rendu des étiquettes a échoué."),{code:L&&L.code||"RENDER"}));return}l.addEventListener("afterprint",f),l.focus(),l.print(),t({pages:L.pages,labels:L.labels})};l.LabelStudioPrint.run(r),k()})}async function mo(e){const t=Kt.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?de?"server":"browser":su(t);if(n==="browser"){const i=Date.now(),o=await Nf({template:e.template,sheet:e.sheet,records:e.records.map(Vf),inputs:e.inputs||{}});return de&&Ve.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:o.labels,pages:o.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-i,device:e.device||"desktop"}}).catch(()=>{}),{...o,engine:n}}const s={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(i=>i._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?s.template=e.template:e.revision!=null&&(s.revision=e.revision);const l=await Rf(s,e.onProgress);return e.purpose!=="preview"&&Bf(l,e.download),{pages:l.pages,labels:l.labelsTotal,engine:n,job:l}}function Vf(e){const t={};for(const[n,s]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=s);return{id:e?._id??null,type:e?._type??null,values:t}}const ei=e=>({...JSON.parse(JSON.stringify(Yn)),...e});function Ws(e,t,n,s,l,i,o={}){const r=Fn(e);return Object.assign(r,{source:t,x:n,y:s,w:l,h:i},o)}function lu(e,t,n,s,l,i={}){return xe("free",t,n,s,l,i,{text:e})}function qf(){const e=Fn("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=Fn("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=Fn("line");return Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25,Rt({table:"ca_objects",name:"Contenant 70 × 37",label:{...ms},elements:[xe("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),xe("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),xe("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),xe("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),xe("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,xe("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),xe("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,xe("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})],sheet:ei({})})}function Ff(){return Rt({name:"Sachet 21 × 38",label:{...ms,width:21,height:38,safety:1},elements:[xe("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),xe("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),Ws("qr","mo_inventaire",2.5,7.8,16,16),xe("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),xe("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),xe("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:ei({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function iu(){return Rt({name:"MED · Emplacement de palette 99,1 × 38,1",label:{...ms,width:99.1,height:38.1,safety:2},elements:[xe("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),xe("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),Ws("barcode","lo_emplacement",3,25.5,62,10),Ws("qr","lo_emplacement",70,3,26,26),lu("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:ei({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function jf(){const e=Et("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=Fn("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Rt({name:"MED · Palette A6 105 × 148",label:{...ms,width:105,height:148,safety:4},elements:[e,lu("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),xe("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),xe("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),xe("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),xe("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),xe("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,xe("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),xe("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),xe("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),xe("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),xe("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),xe("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),Ws("qr","ct_id",6,83,38,38),xe("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),xe("lo_emplacement",48,92,51,6,{size:10}),xe("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),Ws("barcode","ct_id",6,126,93,17,{style:{...Fn("barcode").style,size:8}})],sheet:ei({allowPaperChange:!0})})}function Uf(){return[qf(),Ff(),iu(),jf()]}const fr="labelstudio.library.v1",ou="labelstudio.admin.v1",wn=de?(He.user&&He.user.groups||[]).filter(e=>e.member!==!1):[],rs=wn.length===1?wn[0]:null,sl=!de||wn.length>0,Hf=de?rs?rs.name:"Mon groupe":"Méditerranée",as=de?rs?rs.code:"":"MED",ru={group:"Mon groupe",groupBadge:"Groupe",groupHint:"tous les membres du groupe",all:"Toute la base",allBadge:"Toute la base",allHint:"Tous les utilisateurs"},Kf={group:"Ma région",groupBadge:"Région",groupHint:"tous les agents de la région",all:"National",allBadge:"National",allHint:"Toutes les régions"};function Wf(){const e={},t=He&&He.scopeLabels||{};for(const n of Object.keys(ru))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const Ye=de?{...ru,...Wf()}:Kf,Ol=de?rs?rs.name:"":Hf,au=Ol?`${Ye.group} · ${Ol}`:Ye.group,Gf=Ol?`${Ol}${as?` (${as})`:""} — ${Ye.groupHint}`:Ye.groupHint.charAt(0).toUpperCase()+Ye.groupHint.slice(1),Jf=sl?`${Ye.groupBadge.toLowerCase()}, ${Ye.allBadge.toLowerCase()}`:Ye.allBadge.toLowerCase(),jn={national:{label:Ye.all,badge:Ye.allBadge,icon:"globe",shared:!0},region:{label:Ye.group,badge:Ye.groupBadge,icon:"pin",shared:!0},personal:{label:"Mes modèles",badge:"Personnel",icon:"user",shared:!1},file:{label:"Fichier",badge:"Fichier",icon:"file",shared:!1}},Qf={async list(){try{const e=localStorage.getItem(fr);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(fr,JSON.stringify(e))}},_l=Qf,Be=it({ready:!1,items:[]}),Zn=it({admin:localStorage.getItem(ou)==="1"});Fe(()=>Zn.admin,e=>localStorage.setItem(ou,e?"1":"0"));const yi=()=>de?He.rights||{}:{editTemplates:!0,manageShared:Zn.admin},Qt=e=>e==="personal"?!!yi().editTemplates:e==="region"?!!yi().manageShared&&sl:e==="national"?!!yi().manageShared:!1;function ti(e){const t="s"+e.id,n=Ga(e.scope),s=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},l=Rt({...s,scope:e.scope});return Object.assign(l,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:l}}function ho(e,t=e.id){const n=Be.items.findIndex(s=>s.id===t);n>=0?Be.items.splice(n,1,e):Be.items.push(e)}async function Xf(e){const t=[];let n=0;for(;;){const{data:s,meta:l}=await Ve.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const i of s)try{t.push(ti(i))}catch{}if(n+=s.length,!s.length||!l||l.total==null||n>=l.total)break}return Be.items=t,Be.ready=!0,t}function xl(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const Yf=["national","national","region","region"];async function Zf(e=null){if(de)return Xf(e);let t=await _l.list();if(t===null){const s=Uf();t=s.map((o,r)=>(o.id="m"+os(),xl(o,Yf[r]||"national")));const l=JSON.parse(JSON.stringify(s[0]));l.id="m"+os(),l.name="Contenant 70 × 37 — sans QR code",l.elements=l.elements.filter(o=>o.type!=="qr");const i=l.elements.find(o=>o.source==="op_nom");i&&(i.w=66),t.push(xl(l,"personal")),await _l.writeAll(t)}let n=!1;return t=t.map(s=>{if(!String(s.name||"").startsWith("MED · Emplacement de tablette"))return s;n=!0;const l=iu();return l.id=s.id,{...xl(l,s.scope),updatedAt:Date.now()}}),n&&await _l.writeAll(t),Be.items=t.map(s=>{try{const l=s.scope||"personal";return{...s,scope:l,template:Rt({...s.template,id:s.id,name:s.name,scope:l})}}catch{return null}}).filter(Boolean),Be.ready=!0,Be.items}const vo=()=>_l.writeAll(Be.items),st=e=>Be.items.find(t=>t.id===e)||null,pt=e=>Be.items.filter(t=>t.scope===e);async function ll(e,t,n=null){if(!Qt(t))throw new Error("Enregistrement non autorisé dans cet espace");if(de){const i=e.id?st(e.id):null,o=i&&i.scope===t,r={id:o?i.serverId:null,scope:co(t),template:po({...e,scope:t})};o&&(r.revision=i.revision),t==="region"&&(r.groupId=n??(o?i.group?.id:null)??wn[0]?.id??null);const{data:u}=await Ve.post("TemplateSave",r),d=ti(u);return ho(d,o?i.id:d.id),e.id=d.id,e.scope=t,d}(!e.id||e.scope!==t||!st(e.id))&&(e.id="m"+os()),e.scope=t;const s=xl(e,t),l=Be.items.findIndex(i=>i.id===e.id);return l>=0?Be.items.splice(l,1,s):Be.items.push(s),await vo(),s}async function uu(e,t){const n=st(e);if(!(!n||!Qt(n.scope))){if(de){const{data:s}=await Ve.post("TemplateSave",{id:n.serverId,revision:n.revision,scope:co(n.scope),groupId:n.group?.id??null,template:po({...n.template,name:t})});ho(ti(s),e);return}n.name=t,n.template.name=t,n.updatedAt=Date.now(),await vo()}}async function ep(e){const t=st(e);if(!t)return null;if(de){const{data:s}=await Ve.post("TemplateDuplicate",{id:t.serverId,name:us(`${t.name} (copie)`)}),l=ti(s);return ho(l),l}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=us(`${t.name} (copie)`),ll(n,"personal")}async function cu(e){const t=st(e);!t||!Qt(t.scope)||(de&&await Ve.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Be.items=Be.items.filter(n=>n.id!==e),await vo())}function us(e){const t=new Set(Be.items.map(s=>s.name));if(!t.has(e))return e;let n=2;for(;t.has(`${e} (${n})`);)n++;return`${e} (${n})`}async function go(e){if(!e)throw new Error("Aucun fichier.");if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(`« ${e.name} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).`);if(e.size>5*1024*1024)throw new Error("Fichier trop volumineux (5 Mo au maximum).");let t;try{t=JSON.parse(await e.text())}catch{throw new Error(`« ${e.name} » est illisible : le contenu n'est pas du JSON valide.`)}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(`« ${e.name} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.`);const s=Rt(t);return s.id=null,s.scope="file",s}const tp={record:{kindLabel:"Fiche",back:"Retour à la fiche"},ids:{kindLabel:"Sélection",back:"Retour aux résultats"},set:{kindLabel:"Ensemble",back:"Retour à l'ensemble"},find:{kindLabel:"Recherche",back:"Retour aux résultats"}},ve=it({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:"Fermer",title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0});function pr(e){Object.assign(ve,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||He.returnUrl||null,...tp[e.kind]})}async function np(){if(!de)return;const e=He.context||{};try{if(e.sel)pr((await Ve.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:He.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),pr((await Ve.post("Selection",t)).data);const n=new URL(location.href);for(const s of["ctx","id","set_id","find_type"])n.searchParams.delete(s);n.searchParams.set("sel",ve.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(ve,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:"Fermer"})}catch(t){ve.error=t}ve.ready=!0}function sp(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function du(e){const t=e&&e.id?st(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([s])=>Us(s)&&!String(e.fields[s].template||"").startsWith("demo:")).map(([s,l])=>({key:s,definition:l}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function fu(e,t,n,s){const l=He.limits&&He.limits.recordsPerRequest||1e3,i=[];let o={},r=0;for(let u=0;u<t.length;u+=l){const{data:d}=await Ve.post("Records",{table:e,ids:t.slice(u,u+l),...n});for(const c of d.records)i.push(sp(c));o={...o,...d.fieldErrors||{}},r+=(d.missing||[]).length+(d.denied||[]).length,s&&s(Math.min(t.length,u+l))}return{records:i,errors:o,missing:r}}let In=null;async function pu(e){if(!de||!e||!ve.ids.length)return;const{key:t,body:n}=du(e);if(ve.recordsKey===t)return;if(In&&In.key===t)return In.p;ve.loading=!0,ve.progress=0;const s=(async()=>{try{if(!n.templateId&&!n.fields.length)ve.records=ve.ids.map(l=>({_id:l,_type:null,_title:""}));else{const l=await fu(ve.table,ve.ids,n,i=>{ve.progress=i});if(In?.key!==t)return;ve.records=l.records,ve.fieldErrors=l.errors,ve.missing=l.missing}ve.recordsKey=t}catch(l){ve.error=l}finally{In?.key===t&&(ve.loading=!1,In=null)}})();return In={key:t,p:s},s}const fl=it({});function lp(e){if(!de||!e||!ve.ids.length)return null;const{key:t,body:n}=du(e);return t in fl||(fl[t]=null,(n.templateId||n.fields.length)&&fu(ve.table,ve.ids.slice(0,1),n).then(s=>{fl[t]=s.records[0]||null}).catch(()=>{})),fl[t]}const ip=el.find(e=>e.id==="au"),mr=["flag","box","shapes","pin","layers"],mt=it({table:null,type:null,fields:[],loading:!1,error:null});async function mu(e,t=null){if(!(!de||!e)&&!(mt.table===e&&mt.type===t&&mt.fields.length)){mt.loading=!0;try{const{data:n}=await Ve.get("Fields",{table:e,type:t||null,mode:"editor"});Object.assign(mt,{table:e,type:t,fields:n.fields.filter(s=>s.enabled!==!1),error:null})}catch(n){mt.error=n}finally{mt.loading=!1}}}const wi=K(()=>{if(!de)return el;const e=new Map;for(const n of[...mt.fields].sort((s,l)=>s.rank-l.rank)){const s=n.group||"Fiche";e.has(s)||e.set(s,[]),e.get(s).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,s],l)=>({id:"g"+l,label:n,icon:mr[l%mr.length],fields:s})),ip]});function hu(e){const t=mt.fields.find(s=>s.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const vu="labelstudio.template.v1",gu="labelstudio.ui.v1";let bu=!1;function op(){try{const e=localStorage.getItem(vu);if(e)return Rt(JSON.parse(e))}catch(e){console.warn("Modèle local illisible, modèle par défaut chargé",e)}return bu=!0,de?Il({table:ve.table||"ca_objects",keys:{}}):Il()}async function yu(e){if(!de)return Il();const t=e||"ca_objects";await mu(t,null);const n=mt.table===t?mt.fields:[],s=r=>n.some(u=>u.key===r),l=(...r)=>r.find(s)||null,i={idno:l(t+".idno",t+".idno_stub"),label:l(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:l("t_ca_entities_preferred_labels"),place:l("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},o={};for(const r of Object.values(i))r&&(o[r]=hu(r));return Il({table:t,keys:i,fields:o})}function rp(){try{return JSON.parse(localStorage.getItem(gu)||"{}")}catch{return{}}}const pl=rp(),w=it({template:op(),ui:{view:pl.view==="sheet"?"sheet":"label",mode:pl.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...pl.grid||{}},smartGuides:pl.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),Ue=it(de?[{}]:[...Hs.set.records,...Hs.search.records]);if(de){let e=0;if(Fe(()=>JSON.stringify([w.template.fields,w.template.table,ve.ids.length]),async()=>{const t=++e,n=ve.ids.slice(0,50),s=Object.entries(w.template.fields||{}).filter(([l,i])=>Us(l)&&!String(i.template||"").startsWith("demo:")).map(([l,i])=>({key:l,definition:i}));if(!n.length||!s.length){Ue.splice(0,Ue.length,...n.length?n.map(l=>({_id:l})):[{}]);return}try{const{data:l}=await Ve.post("Records",{table:ve.table,ids:n,fields:s});if(t!==e)return;const i=l.records.map(o=>({...o.values,_id:o.id,_type:o.type,_title:o.title}));Ue.splice(0,Ue.length,...i.length?i:[{}])}catch{}}),Fe(()=>w.template.table||ve.table,t=>mu(t,w.template.types?.[0]||null),{immediate:!0}),bu){const t=JSON.stringify(w.template),n=Fe(()=>mt.fields.length,async s=>{if(!s)return;n();const l=await yu(mt.table);JSON.stringify(w.template)===t&&ds(l,{asNew:!0})})}}const gn={fit:null,actual:null,zoomIn:null,zoomOut:null};Fe(()=>[w.ui.view,w.ui.mode,w.ui.grid,w.ui.smartGuides,w.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}=w.ui;localStorage.setItem(gu,JSON.stringify({view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}))},{deep:!0});const Un=[],Gs=[],Rl=it({canUndo:!1,canRedo:!1});let un=JSON.stringify(w.template),Os=0,Dl=null;function bo(e){try{localStorage.setItem(vu,e),w.ui.savedAt=Date.now()}catch(t){console.warn(t)}}function wu(){Rl.canUndo=Un.length>0,Rl.canRedo=Gs.length>0}function Sn(){clearTimeout(Dl),Dl=null;const e=JSON.stringify(w.template);e!==un&&(Un.push(un),Un.length>200&&Un.shift(),Gs.length=0,un=e,bo(e),wu())}Fe(()=>w.template,()=>{Os||(clearTimeout(Dl),Dl=setTimeout(Sn,300))},{deep:!0});function qi(){Os++}function _u(){Os=Math.max(0,Os-1),Os||Sn()}function xu(e){w.template=JSON.parse(e),bo(e);const t=new Set(w.template.elements.map(n=>n.id));w.ui.selected=w.ui.selected.filter(n=>t.has(n)),wu()}function Fi(){Sn(),Un.length&&(Gs.push(un),un=Un.pop(),xu(un))}function Bl(){Sn(),Gs.length&&(Un.push(un),un=Gs.pop(),xu(un))}const xt=K(()=>w.template.elements.filter(e=>w.ui.selected.includes(e.id)));function ku(e){const t=w.ui.selected;w.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function ap(){w.ui.selected=w.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Nl(e){if(!e.length)return null;const t=Math.min(...e.map(i=>i.x)),n=Math.min(...e.map(i=>i.y)),s=Math.max(...e.map(i=>i.x+i.w)),l=Math.max(...e.map(i=>i.y+i.h));return{x:t,y:n,w:s-t,h:l-n}}function Cu(e,t,n){const s=w.template.label,l=Fn(e);if(de){const d=w.template.table||ve.table||"ca_objects";if((l.type==="barcode"||l.type==="qr")&&!Us(l.source)&&(l.source=d+".idno"),Us(l.source)&&!w.template.fields[l.source]){const c=hu(l.source)||(l.source===d+".idno"?{label:"Numéro",group:"Fiche",kind:"bundle",bundle:l.source}:null);c&&(w.template.fields[l.source]=c)}}l.w=Math.min(l.w,Math.max(1,s.width-2*s.safety)),l.h=Math.min(l.h,Math.max(.5,s.height-2*s.safety)),l.type==="qr"&&(l.w=l.h=Math.min(l.w,l.h));const i=t??s.width/2,o=n??s.height/2;let r=i-l.w/2,u=o-l.h/2;if(w.ui.grid.snap){const d=w.ui.grid.step;r=Math.round(r/d)*d,u=Math.round(u/d)*d}return l.x=Ie(Cn(r,0,Math.max(0,s.width-l.w))),l.y=Ie(Cn(u,0,Math.max(0,s.height-l.h))),w.template.elements.push(l),w.ui.selected=[l.id],w.ui.panelTab="element",l}const up=200*1024;function cp({name:e,src:t,width:n,height:s}){w.template.images||(w.template.images=[]);const l={id:os(),name:e,src:t,width:n,height:s};return w.template.images.push(l),l}function dp(e){w.template.images=(w.template.images||[]).filter(t=>t.id!==e),w.template.elements=w.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function fp(e){return(w.template.images||[]).find(t=>t.id===e)||null}function Su(e,t,n){const s=fp(e);if(!s)return null;const l=w.template.label,i=Et("image"),o=Math.max(1,l.width-2*l.safety),r=Math.max(1,l.height-2*l.safety),u=s.width&&s.height?s.width/s.height:1;let d=Math.min(25,o),c=d/u;c>r&&(c=r,d=c*u),Object.assign(i,{imageId:e,fileName:s.name,fit:"contain",w:Ie(d),h:Ie(c)}),i.style.padding=0;const f=t??l.width/2,k=n??l.height/2;return i.x=Ie(Cn(f-d/2,0,Math.max(0,l.width-d))),i.y=Ie(Cn(k-c/2,0,Math.max(0,l.height-c))),w.template.elements.push(i),w.ui.selected=[i.id],i}function Ts(){const e=new Set(w.ui.selected);w.template.elements=w.template.elements.filter(t=>!e.has(t.id)||t.locked),w.ui.selected=[]}function $s(){const e=xt.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=os(),n.x=Ie(t.x+2),n.y=Ie(t.y+2),n.locked=!1,n});e.length&&(w.template.elements.push(...e),w.ui.selected=e.map(t=>t.id))}function pp(e,t){for(const n of xt.value)n.locked||(n.x=Ie(n.x+e),n.y=Ie(n.y+t))}function hr(e){const t=xt.value.filter(l=>!l.locked);if(!t.length)return;const n=w.template.label,s=t.length>1?Nl(t):{x:0,y:0,w:n.width,h:n.height};for(const l of t)e==="left"&&(l.x=s.x),e==="hcenter"&&(l.x=s.x+(s.w-l.w)/2),e==="right"&&(l.x=s.x+s.w-l.w),e==="top"&&(l.y=s.y),e==="vcenter"&&(l.y=s.y+(s.h-l.h)/2),e==="bottom"&&(l.y=s.y+s.h-l.h),l.x=Ie(l.x),l.y=Ie(l.y)}function vr(e){const t=xt.value.filter(c=>!c.locked);if(t.length<3)return;const n=e==="x"?"x":"y",s=e==="x"?"w":"h",l=[...t].sort((c,f)=>c[n]-f[n]),i=l[0],o=l[l.length-1],r=l.reduce((c,f)=>c+f[s],0),u=(o[n]+o[s]-i[n]-r)/(l.length-1);let d=i[n];for(const c of l)c[n]=Ie(d),d+=c[s]+u}function gr(e){const t=w.template.elements,n=new Set(w.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const l=t.filter(o=>n.has(o.id)),i=t.filter(o=>!n.has(o.id));w.template.elements=e==="front"?[...i,...l]:[...l,...i];return}const s=[...t];if(e==="up")for(let l=s.length-2;l>=0;l--)n.has(s[l].id)&&!n.has(s[l+1].id)&&([s[l],s[l+1]]=[s[l+1],s[l]]);else for(let l=1;l<s.length;l++)n.has(s[l].id)&&!n.has(s[l-1].id)&&([s[l],s[l-1]]=[s[l-1],s[l]]);w.template.elements=s}function mp(e,t){const n=[...w.template.elements],[s]=n.splice(e,1);n.splice(t,0,s),w.template.elements=n}function qe(e,t="info"){w.ui.toast={msg:e,kind:t,t:Date.now()};const n=w.ui.toast.t;setTimeout(()=>{w.ui.toast?.t===n&&(w.ui.toast=null)},3200)}async function Mu(e=null){const t=await yu(e||w.template.table||ve.table||"ca_objects");ds(t,{asNew:!0})}function hp(){const e=JSON.stringify(po(w.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),s=(w.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=`etiquette-${s||"modele"}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),qe("Modèle exporté")}function vp(e){const t=Rt(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",ds(t,{asNew:!0}),qe(`Modèle « ${t.name} » chargé depuis le fichier`)}function br(e,t){const n=w.template.label;n.width=Ie(e),n.height=Ie(t)}async function Js(){if(!w.ui.printing){Sn(),w.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(w.template)),t=await mo({template:e,templateId:null,sheet:e.sheet,records:Ue,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.engine==="server"&&qe(`Planche d'essai prête : ${t.labels} étiquette(s), ${t.pages} page(s)`)}catch(e){console.error(e),qe(e.message||"L'impression de la planche d'essai a échoué","error")}finally{w.ui.printing=!1}}}function Hn(e){return Array.isArray(e)?"["+e.map(Hn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Hn(e[t])).join(",")+"}":JSON.stringify(e??null)}const cs=le(null),ji=K(()=>cs.value===null||Hn(w.template)!==cs.value),Tu=K(()=>!!w.template.id&&!!st(w.template.id)&&Qt(w.template.scope));async function yr(e=null){await Zf(e);const t=w.template.id?st(w.template.id):null;t?cs.value=Hn(t.template):w.template.id&&(w.template.id=null,w.template.scope!=="file"&&(w.template.scope=null))}function ds(e,{asNew:t=!1}={}){Sn(),w.template=Rt(JSON.parse(JSON.stringify(e))),w.ui.selected=[],cs.value=t?null:Hn(w.template),Sn()}async function wr(){if(!Tu.value)return!1;const e=await ll(w.template,w.template.scope);return cs.value=Hn(e.template),bo(JSON.stringify(w.template)),qe(`Modèle « ${w.template.name} » enregistré`),!0}async function gp(e,t,n=null){w.template.name=e,w.template.id=null;const s=await ll(w.template,t,n);w.template.id=s.id,w.template.scope=t,cs.value=Hn(s.template),Sn(),qe(`Modèle « ${e} » enregistré`)}const $u=/SM-X30\d/i;function bp(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const _i=new URLSearchParams(location.search).get("appareil"),xi=bp("comodo_appareil");function yp(){return _i==="tablette"||_i==="ordinateur"?{tablet:_i==="tablette",source:"paramètre"}:xi==="tablette"||xi==="ordinateur"?{tablet:xi==="tablette",source:"cookie"}:$u.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const fs=it(yp());!fs.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{$u.test(e.model||"")&&Object.assign(fs,{tablet:!0,source:"client hint"})}).catch(()=>{});const wp=new URLSearchParams(location.search),ki=wp.get("from"),De=it({name:"editor",templateId:null}),ni=it({from:Hs[ki]?ki:"set",fromUrl:!!Hs[ki]}),_r={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Eu={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Nt=de?window.LABELSTUDIO_BOOT:null,Ct=it({schema:Nt?Nt.schema&&Nt.schema.state||"error":"ok",engine:Nt?Nt.engine&&Nt.engine.state||"missing":"ok",rights:Nt?Nt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),Xn=()=>!fs.tablet&&Ct.schema!=="newer"&&!!(Ct.rights.editTemplates||Ct.rights.manageShared);function ml(e,t){De.name=e,De.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Eu[e]}`),t&&setTimeout(()=>qe(t),0)}function yo(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),s=de?Nt.route&&_r[Nt.route]||"print":ni.fromUrl||fs.tablet?"print":"editor";if(De.name=_r[t]||s,De.templateId=n||null,["absent","error","outdated"].includes(Ct.schema)||De.name!=="install"&&De.name!=="config"&&Ct.engine!=="ok"){De.name!=="install"&&ml("install");return}if(De.name==="config"&&!Ct.rights.configure)return ml("print","La configuration est réservée aux administrateurs de labelStudio");if(fs.tablet&&(De.name==="editor"||De.name==="config"))return ml("print","La modification des modèles se fait sur ordinateur");if(De.name==="editor"&&!Xn())return ml("print","Vous n'avez pas le droit de modifier les modèles")}yo();window.addEventListener("hashchange",yo);function jt(e,t=null){const n="#/"+(Eu[e]||"imprimer")+(t?"/"+t:"");location.hash===n?yo():location.hash=n}const Pu=()=>de?ve:Hs[ni.from];function _p(e){ni.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const hl=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:"38 × 99,1 mm",w:38,h:99.1},{id:"63x38",label:"63,5 × 38,1 mm",w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:"99,1 × 38,1 mm",w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],wo=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],Ci=10,Si=420,Te=(e,t)=>{const n=e.__vccOpts||e;for(const[s,l]of t)n[s]=l;return n},xp=["width","height","stroke-width"],kp=["d"],Cp={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},s=K(()=>n[t.name]||n.info);return(l,i)=>(m(),b("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(m(!0),b(ne,null,ge(s.value,(o,r)=>(m(),b("path",{key:r,d:o},null,8,kp))),128))],8,xp))}},R=Te(Cp,[["__scopeId","data-v-481046cf"]]),xs=new Map,Sp={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;Lf();const n=le(null),s=K(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||w.template?.images||[]).map(c=>c.id+":"+(c.src||"").length),eu.value]));function l(){const c=t.images||w.template?.images||[],f={label:t.label,elements:t.elements,images:c},k=t.fields||w.template?.fields||null;return Kt.renderLabel(f,t.record,{mode:t.mode==="fields"?"fields":"filled",today:ao(),cut:t.cut,editor:!0,fieldLabel:L=>k&&k[L]&&k[L].label||uo(L)})}function i(c){let f=xs.get(c);return f||(f=l(),xs.set(c,f),xs.size>300&&xs.delete(xs.keys().next().value)),f.cloneNode(!0)}let o=0,r=null;function u(){if(r=null,o=Date.now(),!n.value)return;const c=i(s.value);n.value.replaceChildren(c)}function d(){if(r)return;const c=Math.max(0,100-(Date.now()-o));c===0?u():r=setTimeout(u,c)}return Fe(s,d),wt(u),Mt(()=>clearTimeout(r)),(c,f)=>(m(),b("div",{ref_key:"host",ref:n,class:"lbl",style:Le({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},si=Te(Sp,[["__scopeId","data-v-bd5a7a9d"]]),Mp={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=K(()=>t.template.label),s=K(()=>de?lp(t.template):t.record),l=K(()=>Math.min(t.maxW/(n.value.width*ut),t.maxH/(n.value.height*ut),4));return(i,o)=>(m(),b("div",{class:"thumb",style:Le({width:n.value.width*$(ut)*l.value+"px",height:n.value.height*$(ut)*l.value+"px",borderRadius:n.value.radius*$(ut)*l.value+"px"})},[a("div",{class:"inner",style:Le({transform:`scale(${l.value})`})},[g(si,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:s.value},null,8,["label","elements","images","fields","record"])],4)],4))}},Qs=Te(Mp,[["__scopeId","data-v-cd9e6531"]]),Tp={class:"pcap"},$p=["title","onClick"],Ep={key:0,class:"more"},Pp={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const s=e,l=n,i=le(null),o=le(800);let r;wt(()=>{r=new ResizeObserver(([O])=>{o.value=O.contentRect.width}),r.observe(i.value)}),Mt(()=>r?.disconnect());const u=K(()=>s.template.label),d=K(()=>an(s.sheet,u.value)),c=K(()=>nl(d.value,s.sheet,s.records)),f=K(()=>d.value.paper),k=le(window.innerHeight),L=()=>{k.value=window.innerHeight};window.addEventListener("resize",L),Mt(()=>window.removeEventListener("resize",L));const P=K(()=>Math.min((o.value-8)/(f.value.w*ut),(k.value-s.reserve)/(f.value.h*ut),1.1)),M=O=>O+"mm";return t({pages:c,layout:d}),(O,V)=>(m(),b("div",{ref_key:"box",ref:i,class:"pages"},[(m(!0),b(ne,null,ge(c.value.slice(0,e.maxPages),(D,p)=>(m(),b("div",{key:p,class:"pwrap"},[a("div",Tp,"Planche "+S(p+1)+" sur "+S(c.value.length)+" · "+S(D.count)+" étiquette"+S(D.count>1?"s":""),1),a("div",{class:"page",style:Le({width:f.value.w*$(ut)*P.value+"px",height:f.value.h*$(ut)*P.value+"px"})},[a("div",{class:"scaled",style:Le({transform:`scale(${P.value})`,width:M(f.value.w),height:M(f.value.h)})},[(m(!0),b(ne,null,ge(D.cells,v=>(m(),b("div",{key:v.index,class:pe(["cell",{used:v.used,blank:!v.used&&v.rec===null,out:v.out,pick:e.pickable&&p===0}]),style:Le({left:M(v.x),top:M(v.y),width:M(u.value.width),height:M(u.value.height),borderRadius:M(u.value.radius)}),title:e.pickable&&p===0?"Commencer l'impression à cette case":"",onClick:A=>e.pickable&&p===0&&l("start",v.index)},[v.rec!==null?(m(),Se(si,{key:0,label:u.value,elements:e.template.elements,images:e.template.images,record:e.records[v.rec],cut:u.value.showCut},null,8,["label","elements","images","record","cut"])):F("",!0)],14,$p))),128))],4)],4)]))),128)),c.value.length>e.maxPages?(m(),b("p",Ep,"+ "+S(c.value.length-e.maxPages)+" planche(s) non affichée(s), incluses dans l'impression.",1)):F("",!0)],512))}},Au=Te(Pp,[["__scopeId","data-v-b4093ca9"]]),Ap={class:"tablet"},Lp={class:"ctxbar"},zp={class:"back",type:"button"},Ip={class:"kind"},Op={class:"ctitle"},Rp={class:"ccount"},Dp={class:"body"},Bp={class:"choose"},Np={class:"tabs",role:"tablist"},Vp=["aria-selected","onClick"],qp={key:0,class:"models"},Fp={key:0,class:"gtitle"},jp={key:0,class:"muted"},Up=["onClick"],Hp={class:"mthumb"},Kp={class:"mtxt"},Wp={class:"mname"},Gp={class:"msub"},Jp={class:"radio","aria-hidden":"true"},Qp={key:1,class:"empty"},Xp={key:1,class:"file"},Yp={key:0,class:"err"},Zp={class:"mthumb"},em={class:"mtxt"},tm={class:"mname"},nm={class:"msub"},sm={key:2,class:"fbtns"},lm={key:2,class:"settings"},im={class:"set"},om={class:"stepper"},rm=["disabled"],am=["disabled"],um={key:0,class:"set"},cm={class:"seg"},dm=["onClick"],fm=["aria-checked"],pm={key:1,class:"set"},mm={class:"stepper"},hm=["disabled"],vm=["disabled"],gm={key:2,class:"hint"},bm={class:"preview"},ym={class:"pinfo"},wm={key:1,class:"empty big"},_m={class:"action"},xm={key:0,class:"summary"},km=["disabled"],xr="labelstudio.print.last",Cm={__name:"TabletScreen",setup(e){const t=K(()=>Pu()),n=K(()=>t.value.records),s=(ie,Q)=>`${ie} ${Q}${ie>1?"s":""}`,l=[{id:"shared",icon:"users",label:"Partagés"},{id:"personal",icon:"user",label:"Mes modèles"},{id:"file",icon:"fileUp",label:"Fichier"}],i=le("shared"),o=le(null),r=le(null),u=le(!1),d=K(()=>(u.value?r.value:st(o.value)?.template)||null),c=K(()=>u.value?"file":st(o.value)?.scope);Fe(d,ie=>{ie&&pu(ie)},{immediate:!0});const f=K(()=>{const ie=d.value?.types;return de&&ie?.length?n.value.filter(Q=>ie.includes(Q._type)):n.value}),k=K(()=>i.value==="shared"?[...sl||pt("region").length?[{id:"region",title:au,items:pt("region")}]:[],{id:"national",title:Ye.all,items:pt("national")}]:[{id:"personal",title:"",items:pt("personal")}]);function L(ie){o.value=ie,u.value=!1,localStorage.setItem(xr,ie)}function P(){const Q=[De.templateId,localStorage.getItem(xr)].find(X=>X&&st(X))||pt("region")[0]?.id||pt("national")[0]?.id||Be.items[0]?.id;Q&&(o.value=Q,st(Q)?.scope==="personal"&&(i.value="personal"))}wt(()=>{Be.ready&&P()}),Fe(()=>Be.ready,ie=>{ie&&!o.value&&P()});const M=ie=>`${Qe(ie.label.width,1)} × ${Qe(ie.label.height,1)} mm · ${an(ie.sheet,ie.label).perPage} par planche ${ie.sheet.paper}`,O=le(null),V=le("");async function D(ie){const Q=ie.target.files?.[0];if(ie.target.value="",V.value="",!!Q)try{r.value=await go(Q)}catch(X){r.value=null,V.value=X.message}}function p(){u.value=!0}async function v(){const ie=JSON.parse(JSON.stringify(r.value));ie.id=null,ie.name=us(ie.name);const Q=await ll(ie,"personal");qe(`« ${ie.name} » enregistré dans Mes modèles`),r.value=null,i.value="personal",L(Q.id)}const A=le(1),_=le(!1),y=le(0),x=le(null);Fe(d,ie=>{_.value=!1,y.value=0,x.value=ie?.sheet.paper||null});const E=K(()=>{const ie=d.value;return ie?{...ie.sheet,paper:ie.sheet.allowPaperChange&&x.value?x.value:ie.sheet.paper,copies:A.value,start:_.value?y.value:0,fill:"successive",records:null}:null}),N=K(()=>d.value?an(E.value,d.value.label):null),Y=K(()=>d.value?nl(N.value,E.value,f.value):[]),q=K(()=>Y.value.reduce((ie,Q)=>ie+Q.count,0)),ae=K(()=>d.value?.sheet.allowPaperChange?wo.filter(ie=>an({...d.value.sheet,paper:ie.id},d.value.label).perPage>0):[]),we=ie=>Math.min(Math.max(0,ie),Math.max(0,(N.value?.perPage||1)-1)),Ke=le(!1);async function Ae(){if(!(!q.value||Ke.value)){Ke.value=!0;try{const ie=u.value?null:st(o.value),Q=await mo({template:d.value,templateId:ie?.serverId??null,revision:ie?.revision??null,sheet:E.value,records:f.value,table:t.value.table,sel:t.value.sel??null,context:u.value?"file":t.value.kind,device:"tablet",download:!1});Q.engine==="server"&&qe(`PDF prêt : ${s(Q.labels,"étiquette")}, ${s(Q.pages,"page")}`)}catch(ie){console.error(ie),qe(ie.message||"La génération du PDF a échoué","error")}finally{Ke.value=!1}}}return(ie,Q)=>(m(),b("div",Ap,[a("header",Lp,[a("button",zp,[g(R,{name:"arrowLeft",size:20}),a("span",null,S(t.value.back),1)]),a("span",Ip,[g(R,{name:t.value.kind==="set"?"layers":"search",size:14},null,8,["name"]),G(S(t.value.kindLabel),1)]),a("span",Op,S(t.value.title),1),a("span",Rp,S(s(f.value.length,t.value.kind==="set"?"fiche":"résultat")),1)]),a("div",Dp,[a("section",Bp,[Q[14]||(Q[14]=a("h1",null,"Étiquettes à générer",-1)),a("div",Np,[(m(),b(ne,null,ge(l,X=>a("button",{key:X.id,type:"button",role:"tab","aria-selected":i.value===X.id,class:pe({on:i.value===X.id}),onClick:se=>i.value=X.id},[g(R,{name:X.icon,size:20},null,8,["name"]),G(S(X.label),1)],10,Vp)),64))]),i.value!=="file"?(m(),b("div",qp,[(m(!0),b(ne,null,ge(k.value,X=>(m(),b(ne,{key:X.id},[X.title?(m(),b("div",Fp,[g(R,{name:$(jn)[X.id].icon,size:15},null,8,["name"]),G(S(X.title),1),X.id==="region"&&$(as)?(m(),b("span",jp," · "+S($(as)),1)):F("",!0)])):F("",!0),(m(!0),b(ne,null,ge(X.items,se=>(m(),b("button",{key:se.id,type:"button",class:pe(["model",{sel:!u.value&&se.id===o.value}]),onClick:_e=>L(se.id)},[a("span",Hp,[g(Qs,{template:se.template,record:f.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),a("span",Kp,[a("span",Wp,S(se.name),1),a("span",Gp,S(M(se.template)),1)]),a("span",Jp,[!u.value&&se.id===o.value?(m(),Se(R,{key:0,name:"check",size:18,stroke:2.5})):F("",!0)])],10,Up))),128)),X.items.length?F("",!0):(m(),b("p",Qp,"Aucun modèle"+S(X.id==="personal"?" personnel sur cette tablette":"")+".",1))],64))),128))])):(m(),b("div",Xp,[a("button",{type:"button",class:"pick-file",onClick:Q[0]||(Q[0]=X=>O.value.click())},[g(R,{name:"fileUp",size:24}),Q[7]||(Q[7]=a("span",null,[a("strong",null,"Choisir un fichier de modèle"),a("small",null,"Fichier .json exporté depuis l'éditeur sur ordinateur")],-1))]),a("input",{ref_key:"fileInput",ref:O,type:"file",accept:".json,application/json",hidden:"",onChange:D},null,544),V.value?(m(),b("div",Yp,[g(R,{name:"warning",size:18}),G(S(V.value),1)])):F("",!0),r.value?(m(),b("div",{key:1,class:pe(["fcard",{sel:u.value}])},[a("span",Zp,[g(Qs,{template:r.value,record:f.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),a("span",em,[a("span",tm,S(r.value.name),1),a("span",nm,S(M(r.value)),1)])],2)):F("",!0),r.value?(m(),b("div",sm,[a("button",{type:"button",class:"tbtn primary",onClick:p},[g(R,{name:"check",size:18}),Q[8]||(Q[8]=G("Utiliser",-1))]),a("button",{type:"button",class:"tbtn",onClick:v},[g(R,{name:"save",size:18}),Q[9]||(Q[9]=G("Enregistrer dans Mes modèles",-1))])])):F("",!0)])),d.value?(m(),b("div",lm,[a("div",im,[Q[10]||(Q[10]=a("span",{class:"slabel"},"Copies par fiche",-1)),a("div",om,[a("button",{type:"button",disabled:A.value<=1,"aria-label":"Moins",onClick:Q[1]||(Q[1]=X=>A.value--)},[g(R,{name:"minus",size:22})],8,rm),a("output",null,S(A.value),1),a("button",{type:"button",disabled:A.value>=99,"aria-label":"Plus",onClick:Q[2]||(Q[2]=X=>A.value++)},[g(R,{name:"plus",size:22})],8,am)])]),ae.value.length>1?(m(),b("div",um,[Q[11]||(Q[11]=a("span",{class:"slabel"},"Papier",-1)),a("div",cm,[(m(!0),b(ne,null,ge(ae.value,X=>(m(),b("button",{key:X.id,type:"button",class:pe({on:E.value.paper===X.id}),onClick:se=>x.value=X.id},S(X.id),11,dm))),128))])])):F("",!0),a("button",{type:"button",class:pe(["toggle",{on:_.value}]),role:"switch","aria-checked":_.value,onClick:Q[3]||(Q[3]=X=>_.value=!_.value)},[...Q[12]||(Q[12]=[a("span",{class:"slabel"},"Planche déjà entamée",-1),a("span",{class:"track"},[a("span",{class:"knob"})],-1)])],10,fm),_.value?(m(),b("div",pm,[Q[13]||(Q[13]=a("span",{class:"slabel"},"Première case libre",-1)),a("div",mm,[a("button",{type:"button",disabled:y.value<=0,"aria-label":"Case précédente",onClick:Q[4]||(Q[4]=X=>y.value=we(y.value-1))},[g(R,{name:"minus",size:22})],8,hm),a("output",null,S(y.value+1),1),a("button",{type:"button",disabled:y.value>=N.value.perPage-1,"aria-label":"Case suivante",onClick:Q[5]||(Q[5]=X=>y.value=we(y.value+1))},[g(R,{name:"plus",size:22})],8,vm)])])):F("",!0),_.value?(m(),b("p",gm,"Vous pouvez aussi toucher la case dans l'aperçu.")):F("",!0)])):F("",!0)]),a("section",bm,[d.value?(m(),b(ne,{key:0},[a("div",ym,[a("strong",null,S(d.value.name),1),a("span",{class:pe(["badge","b-"+c.value])},S($(jn)[c.value]?.badge),3)]),g(Au,{template:d.value,sheet:E.value,records:f.value,"max-pages":3,reserve:260,pickable:_.value,onStart:Q[6]||(Q[6]=X=>y.value=X)},null,8,["template","sheet","records","pickable"])],64)):(m(),b("p",wm,"Choisissez un modèle."))])]),a("footer",_m,[d.value?(m(),b("span",xm,[a("strong",null,S(s(q.value,"étiquette")),1),G(" · "+S(s(Y.value.length,"planche"))+" "+S(E.value.paper),1)])):F("",!0),a("button",{type:"button",class:"generate",disabled:!d.value||!q.value||Ke.value,onClick:Ae},[g(R,{name:"download",size:24}),G(S(Ke.value?"Génération en cours…":"Générer le PDF"),1)],8,km)])]))}},Sm=Te(Cm,[["__scopeId","data-v-30d84db9"]]),Mm=["aria-label"],Tm={class:"mbody scroll"},$m={key:0},Em={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,s=l=>{l.key==="Escape"&&(l.stopPropagation(),n("close"))};return wt(()=>window.addEventListener("keydown",s,!0)),Mt(()=>window.removeEventListener("keydown",s,!0)),(l,i)=>(m(),Se(Ic,{to:"body"},[a("div",{class:"backdrop",onPointerdown:i[1]||(i[1]=kt(o=>n("close"),["self"]))},[a("div",{class:pe(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[a("header",null,[a("h2",null,S(e.title),1),a("button",{class:"icon-btn",title:"Fermer (Échap)",onClick:i[0]||(i[0]=o=>n("close"))},[g(R,{name:"x"})])]),a("div",Tm,[ss(l.$slots,"default",{},void 0)]),l.$slots.footer?(m(),b("footer",$m,[ss(l.$slots,"footer",{},void 0)])):F("",!0)],10,Mm)],32)]))}},Vl=Te(Em,[["__scopeId","data-v-c41d62b4"]]),Pm={class:"form"},Am={class:"dests"},Lm=["value"],zm={class:"dico"},Im={class:"dtxt"},Om=["value"],Rm={key:1,class:"hint"},Dm=["disabled"],Bm={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:"Enregistrer le modèle"}},emits:["save","close"],setup(e,{emit:t}){const n=e,s=t,l=le(n.name),i=le("personal"),o=le(wn[0]?.id??null),r=K(()=>[{id:"personal",icon:"user",label:"Mes modèles",hint:"Visible par vous seul·e"},...Qt("national")?[...sl?[{id:"region",icon:"pin",label:`Partagé · ${Ye.group}`,hint:Gf}]:[],{id:"national",icon:"globe",label:`Partagé · ${Ye.all}`,hint:Ye.allHint}]:[]]);function u(){l.value.trim()&&s("save",{name:l.value.trim(),scope:i.value,groupId:i.value==="region"?o.value:null})}return(d,c)=>(m(),Se(Vl,{title:e.title,onClose:c[4]||(c[4]=f=>s("close"))},{footer:ye(()=>[a("button",{class:"btn ghost",onClick:c[3]||(c[3]=f=>s("close"))},"Annuler"),a("button",{class:"btn primary",disabled:!l.value.trim(),onClick:u},[g(R,{name:"save",size:15}),c[8]||(c[8]=G("Enregistrer",-1))],8,Dm)]),default:ye(()=>[a("div",Pm,[c[6]||(c[6]=a("label",{class:"fl"},"Nom du modèle",-1)),Me(a("input",{"onUpdate:modelValue":c[0]||(c[0]=f=>l.value=f),class:"input big",autofocus:"",spellcheck:"false",onKeydown:rn(u,["enter"])},null,544),[[yt,l.value]]),c[7]||(c[7]=a("label",{class:"fl"},"Enregistrer dans",-1)),a("div",Am,[(m(!0),b(ne,null,ge(r.value,f=>(m(),b("label",{key:f.id,class:pe(["dest",{on:i.value===f.id}])},[Me(a("input",{"onUpdate:modelValue":c[1]||(c[1]=k=>i.value=k),type:"radio",name:"dest",value:f.id},null,8,Lm),[[Ms,i.value]]),a("span",zm,[g(R,{name:f.icon,size:16},null,8,["name"])]),a("span",Im,[a("strong",null,S(f.label),1),a("span",null,S(f.hint),1)])],2))),128))]),i.value==="region"&&$(wn).length>1?(m(),b(ne,{key:0},[c[5]||(c[5]=a("label",{class:"fl",for:"ls-save-group"},"Groupe",-1)),Me(a("select",{id:"ls-save-group","onUpdate:modelValue":c[2]||(c[2]=f=>o.value=f),class:"input"},[(m(!0),b(ne,null,ge($(wn),f=>(m(),b("option",{key:f.id,value:f.id},S(f.name)+S(f.code?` (${f.code})`:""),9,Om))),128))],512),[[Ht,o.value]])],64)):F("",!0),$(Qt)("national")?F("",!0):(m(),b("p",Rm,[g(R,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),G(" Les modèles partagés ("+S($(Jf))+") sont gérés par les administratrices. ",1)]))])]),_:1},8,["title"]))}},Nm=Te(Bm,[["__scopeId","data-v-eaab1cfa"]]),Vm={class:"picker"},qm={class:"tabs",role:"tablist"},Fm=["aria-selected","onClick"],jm={class:"tico"},Um={class:"ttxt"},Hm={class:"tlabel"},Km={key:0,class:"tcount"},Wm={class:"thint"},Gm={key:0,class:"search"},Jm={key:0},Qm={key:0,class:"muted"},Xm={class:"grid"},Ym=["onClick","onKeydown"],Zm={class:"preview"},eh={class:"meta"},th={class:"nrow"},nh=["title"],sh={class:"sub"},lh=["title","onClick"],ih=["onClick"],oh=["onClick"],rh={class:"cplus"},ah={key:1,class:"empty"},uh={key:0,class:"foot-hint"},ch={key:2,class:"section file"},dh={key:1,class:"note warn"},fh={key:2,class:"fpreview"},ph={class:"fthumb"},mh={class:"finfo"},hh={class:"fname"},vh={class:"sub"},gh={class:"fbtns"},bh={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:"Choisir"},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,s=t,l=[{id:"shared",icon:"users",label:"Modèles partagés",hint:"Définis par les administratrices, pour votre groupe ou pour tout l'établissement"},{id:"personal",icon:"user",label:"Mes modèles",hint:"Vos modèles personnels, que vous pouvez modifier"},{id:"file",icon:"fileUp",label:"Charger un fichier",hint:"Un modèle reçu ou exporté, au format .json"}],i=le(n.initialTab),o=le(""),r=E=>String(E).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),u=E=>{const N=r(o.value.trim());return N?E.filter(Y=>r(Y.name).includes(N)):E},d=K(()=>({shared:pt("national").length+pt("region").length,personal:pt("personal").length})),c=K(()=>(i.value==="shared"?d.value.shared:d.value.personal)>6),f=K(()=>i.value==="shared"?[...sl||pt("region").length?[{id:"region",title:au,sub:as?`Groupe ${as}`:"",items:u(pt("region"))}]:[],{id:"national",title:Ye.all,sub:Ye.allHint,items:u(pt("national"))}]:i.value==="personal"?[{id:"personal",title:"",items:u(pt("personal"))}]:[]);function k(E){const N=an(E.sheet,E.label);return{size:`${Qe(E.label.width,1)} × ${Qe(E.label.height,1)} mm`,paper:`${E.sheet.paper==="custom"?"Papier perso.":E.sheet.paper}${E.sheet.orientation==="landscape"?" paysage":""}`,per:N.perPage}}const L=le(null);function P(E){L.value={id:E.id,name:E.name}}async function M(){const E=L.value;E&&E.name.trim()&&await uu(E.id,E.name.trim()),L.value=null}async function O(E){const N=await ep(E.id);qe(`« ${N.name} » ajouté à Mes modèles`),i.value="personal"}async function V(E){confirm(`Supprimer le modèle « ${E.name} » ? Cette action est définitive.`)&&(await cu(E.id),qe("Modèle supprimé"))}const D=le(null),p=le(null),v=le(""),A=le(!1);async function _(E){v.value="",p.value=null;try{p.value=await go(E)}catch(N){v.value=N.message}}function y(E){A.value=!1;const N=E.dataTransfer.files?.[0];N&&_(N)}async function x(){const E=JSON.parse(JSON.stringify(p.value));E.id=null,E.name=us(E.name),await ll(E,"personal"),qe(`« ${E.name} » enregistré dans Mes modèles`),p.value=null,i.value="personal"}return(E,N)=>(m(),b("div",Vm,[a("div",qm,[(m(),b(ne,null,ge(l,Y=>a("button",{key:Y.id,role:"tab",class:pe(["tab",{on:i.value===Y.id}]),"aria-selected":i.value===Y.id,onClick:q=>{i.value=Y.id,o.value=""}},[a("span",jm,[g(R,{name:Y.icon,size:18},null,8,["name"])]),a("span",Um,[a("span",Hm,[G(S(Y.label),1),Y.id!=="file"?(m(),b("span",Km,S(d.value[Y.id]),1)):F("",!0)]),a("span",Wm,S(Y.hint),1)])],10,Fm)),64))]),c.value?(m(),b("label",Gm,[g(R,{name:"search",size:15}),Me(a("input",{"onUpdate:modelValue":N[0]||(N[0]=Y=>o.value=Y),placeholder:"Filtrer les modèles par nom",spellcheck:"false"},null,512),[[yt,o.value]])])):F("",!0),i.value!=="file"?(m(),b(ne,{key:1},[(m(!0),b(ne,null,ge(f.value,Y=>(m(),b("section",{key:Y.id,class:"section"},[Y.title?(m(),b("h3",Jm,[g(R,{name:$(jn)[Y.id].icon,size:15},null,8,["name"]),G(S(Y.title),1),Y.sub?(m(),b("span",Qm," · "+S(Y.sub),1)):F("",!0)])):F("",!0),a("div",Xm,[(m(!0),b(ne,null,ge(Y.items,q=>(m(),b("article",{key:q.id,class:pe(["card",{sel:q.id===e.selectedId}]),tabindex:"0",onClick:ae=>s("pick",q.template),onKeydown:rn(ae=>s("pick",q.template),["enter"])},[a("div",Zm,[g(Qs,{template:q.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),a("div",eh,[a("div",th,[a("span",{class:"name",title:q.name},S(q.name),9,nh),a("span",{class:pe(["badge","b-"+q.scope])},S(q.scope==="region"&&$(wn).length>1&&q.group?q.group.name:$(jn)[q.scope].badge),3)]),a("div",sh,S(k(q.template).size)+" · "+S(k(q.template).paper)+" · "+S(k(q.template).per)+" par planche",1)]),a("div",{class:"actions",onClick:N[1]||(N[1]=kt(()=>{},["stop"]))},[a("button",{class:"icon-btn sm",title:$(jn)[q.scope].shared?"Dupliquer dans mes modèles pour l'adapter":"Dupliquer",onClick:ae=>O(q)},[g(R,{name:"copy",size:14})],8,lh),$(Qt)(q.scope)?(m(),b(ne,{key:0},[a("button",{class:"icon-btn sm",title:"Renommer",onClick:ae=>P(q)},[g(R,{name:"edit",size:14})],8,ih),a("button",{class:"icon-btn sm danger",title:"Supprimer",onClick:ae=>V(q)},[g(R,{name:"trash",size:14})],8,oh)],64)):F("",!0)])],42,Ym))),128)),Y.id==="personal"&&!o.value&&e.canCreate?(m(),b("button",{key:0,class:"card create",onClick:N[2]||(N[2]=q=>s("create"))},[a("span",rh,[g(R,{name:"plus",size:20})]),N[12]||(N[12]=a("span",{class:"name"},"Créer un modèle",-1)),N[13]||(N[13]=a("span",{class:"sub"},"Ouvre l'éditeur avec un modèle vierge",-1))])):F("",!0)]),!Y.items.length&&(Y.id!=="personal"||o.value)?(m(),b("p",ah,S(o.value?"Aucun modèle ne correspond à ce filtre.":"Aucun modèle dans cette catégorie pour le moment."),1)):F("",!0)]))),128)),i.value==="shared"?(m(),b("p",uh,[g(R,{name:"info",size:13}),N[14]||(N[14]=G(" Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter. ",-1)),$(Qt)("national")?(m(),b(ne,{key:0},[G(" Mode administratrice actif : vous pouvez les renommer ou les supprimer.")],64)):F("",!0)])):F("",!0)],64)):(m(),b("section",ch,[p.value?F("",!0):(m(),b("div",{key:0,class:pe(["drop",{over:A.value}]),onDragover:N[4]||(N[4]=kt(Y=>A.value=!0,["prevent"])),onDragleave:N[5]||(N[5]=Y=>A.value=!1),onDrop:kt(y,["prevent"]),onClick:N[6]||(N[6]=Y=>D.value.click())},[g(R,{name:"fileUp",size:30,stroke:1.5}),N[15]||(N[15]=a("strong",null,"Déposez un fichier de modèle ici",-1)),N[16]||(N[16]=a("span",null,[G("ou "),a("u",null,"choisissez un fichier"),G(" sur votre ordinateur (.json)")],-1)),a("input",{ref_key:"fileInput",ref:D,type:"file",accept:".json,application/json",hidden:"",onChange:N[3]||(N[3]=Y=>{_(Y.target.files[0]),Y.target.value=""})},null,544)],34)),v.value?(m(),b("div",dh,[g(R,{name:"warning",size:15}),a("span",null,S(v.value),1)])):F("",!0),p.value?(m(),b("div",fh,[a("div",ph,[g(Qs,{template:p.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),a("div",mh,[N[18]||(N[18]=a("span",{class:"badge b-file"},"Fichier",-1)),a("div",hh,S(p.value.name),1),a("div",vh,S(k(p.value).size)+" · "+S(k(p.value).paper)+" · "+S(k(p.value).per)+" par planche · "+S(p.value.elements.length)+" éléments",1),a("div",gh,[a("button",{class:"btn primary",onClick:N[7]||(N[7]=Y=>s("pick",p.value))},[g(R,{name:"check",size:15}),G(S(e.pickLabel)+" ce modèle",1)]),a("button",{class:"btn",onClick:x},[g(R,{name:"save",size:15}),N[17]||(N[17]=G("Enregistrer dans Mes modèles",-1))]),a("button",{class:"btn ghost",onClick:N[8]||(N[8]=Y=>p.value=null)},"Choisir un autre fichier")])])])):F("",!0)])),L.value?(m(),Se(Vl,{key:3,title:"Renommer le modèle",onClose:N[11]||(N[11]=Y=>L.value=null)},{footer:ye(()=>[a("button",{class:"btn ghost",onClick:N[10]||(N[10]=Y=>L.value=null)},"Annuler"),a("button",{class:"btn primary",onClick:M},"Renommer")]),default:ye(()=>[Me(a("input",{"onUpdate:modelValue":N[9]||(N[9]=Y=>L.value.name=Y),class:"input big",autofocus:"",onKeydown:rn(M,["enter"])},null,544),[[yt,L.value.name]])]),_:1})):F("",!0)]))}},Lu=Te(bh,[["__scopeId","data-v-9eab25ac"]]),yh={class:"tn"},wh={key:1,class:"dot",title:"Modifications non enregistrées"},_h={key:0,class:"menu",tabindex:"-1"},xh=["disabled"],kh={key:0,class:"mnote"},Ch={key:0,class:"hint",style:{"margin-top":"8px"}},Sh={__name:"TemplateMenu",setup(e,{expose:t}){const n=le(!1),s=le(null),l=le(""),i=le(null),o=K(()=>w.template),r=K(()=>o.value.scope?jn[o.value.scope]:null),u=K(()=>Tu.value);function d(){n.value=!1}function c(){return!ji.value||confirm("Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?")}async function f(){d(),await wr()||(s.value="save")}function k(){d(),s.value="saveas"}async function L({name:y,scope:x,groupId:E}){s.value=null,await gp(y,x,E)}function P(){d(),l.value=o.value.name,s.value="rename"}async function M(){const y=l.value.trim();y&&(o.value.name=y,o.value.id&&st(o.value.id)&&Qt(o.value.scope)&&(await uu(o.value.id,y),await wr()),s.value=null)}async function O(){d();const y=JSON.parse(JSON.stringify(o.value));y.id=null,y.scope=null,y.name=us(`${o.value.name} (copie)`),ds(y,{asNew:!0}),s.value="saveas"}async function V(){d(),!(!o.value.id||!Qt(o.value.scope))&&confirm(`Supprimer définitivement le modèle « ${o.value.name} » ?`)&&(await cu(o.value.id),o.value.id=null,o.value.scope=null,qe("Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)"))}function D(){d(),s.value="open"}function p(y){c()&&(ds(y,{asNew:y.scope==="file"}),s.value=null,qe(`Modèle « ${y.name} » ouvert`))}function v(){d(),s.value=null,c()&&Mu()}async function A(y){const x=y.target.files?.[0];if(y.target.value="",!!x)try{const E=await go(x);c()&&vp(E)}catch(E){qe(E.message,"error")}}function _(y){(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),y.shiftKey?k():f())}return t({onKey:_}),(y,x)=>(m(),b("div",{class:"tmenu",onFocusout:x[8]||(x[8]=E=>{E.currentTarget.contains(E.relatedTarget)||(n.value=!1)})},[a("button",{class:pe(["tbtn",{on:n.value}]),title:"Modèle : ouvrir, enregistrer, renommer…",onClick:x[0]||(x[0]=E=>n.value=!n.value)},[g(R,{name:"folder",size:15}),a("span",yh,S(o.value.name),1),r.value?(m(),b("span",{key:0,class:pe(["sb","b-"+o.value.scope])},S(r.value.badge),3)):F("",!0),$(ji)?(m(),b("span",wh)):F("",!0),g(R,{name:"chevronDown",size:13})],2),n.value?(m(),b("div",_h,[a("button",{onClick:f},[g(R,{name:"save",size:15}),x[9]||(x[9]=G("Enregistrer",-1)),x[10]||(x[10]=a("span",{class:"k"},"Ctrl S",-1))]),a("button",{onClick:k},[g(R,{name:"copy",size:15}),x[11]||(x[11]=G("Enregistrer sous…",-1)),x[12]||(x[12]=a("span",{class:"k"},"Maj Ctrl S",-1))]),a("button",{onClick:P},[g(R,{name:"edit",size:15}),x[13]||(x[13]=G("Renommer…",-1))]),a("button",{onClick:O},[g(R,{name:"copy",size:15}),x[14]||(x[14]=G("Dupliquer dans mes modèles…",-1))]),a("button",{disabled:!u.value,onClick:V},[g(R,{name:"trash",size:15}),x[15]||(x[15]=G("Supprimer de la bibliothèque",-1))],8,xh),x[20]||(x[20]=a("hr",null,null,-1)),a("button",{onClick:D},[g(R,{name:"folder",size:15}),x[16]||(x[16]=G("Ouvrir un modèle…",-1))]),a("button",{onClick:v},[g(R,{name:"fileNew",size:15}),x[17]||(x[17]=G("Nouveau modèle",-1))]),x[21]||(x[21]=a("hr",null,null,-1)),a("button",{onClick:x[1]||(x[1]=E=>{d(),i.value.click()})},[g(R,{name:"upload",size:15}),x[18]||(x[18]=G("Charger un fichier JSON…",-1))]),a("button",{onClick:x[2]||(x[2]=E=>{d(),$(hp)()})},[g(R,{name:"download",size:15}),x[19]||(x[19]=G("Exporter en fichier JSON",-1))]),o.value.scope&&!u.value&&o.value.scope!=="file"?(m(),b("p",kh," Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles. ")):F("",!0)])):F("",!0),a("input",{ref_key:"fileInput",ref:i,type:"file",accept:".json,application/json",hidden:"",onChange:A},null,544),s.value==="save"||s.value==="saveas"?(m(),Se(Nm,{key:1,name:s.value==="save"&&!o.value.id?o.value.name:o.value.scope&&!u.value?$(us)(o.value.name):o.value.name,title:s.value==="save"?"Enregistrer le modèle":"Enregistrer sous…",onSave:L,onClose:x[3]||(x[3]=E=>s.value=null)},null,8,["name","title"])):F("",!0),s.value==="rename"?(m(),Se(Vl,{key:2,title:"Renommer le modèle",onClose:x[6]||(x[6]=E=>s.value=null)},{footer:ye(()=>[a("button",{class:"btn ghost",onClick:x[5]||(x[5]=E=>s.value=null)},"Annuler"),a("button",{class:"btn primary",onClick:M},"Renommer")]),default:ye(()=>[Me(a("input",{"onUpdate:modelValue":x[4]||(x[4]=E=>l.value=E),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:rn(M,["enter"])},null,544),[[yt,l.value]]),o.value.scope&&!u.value?(m(),b("p",Ch,"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.")):F("",!0)]),_:1})):F("",!0),s.value==="open"?(m(),Se(Vl,{key:3,title:"Ouvrir un modèle",wide:"",onClose:x[7]||(x[7]=E=>s.value=null)},{default:ye(()=>[g(Lu,{record:$(Ue)[0],"selected-id":o.value.id,"pick-label":"Ouvrir",onPick:p,onCreate:v},null,8,["record","selected-id"])]),_:1})):F("",!0)],32))}},Mh=Te(Sh,[["__scopeId","data-v-308152bc"]]),Th=["title"],$h=["checked"],Eh={class:"txt"},Ph={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(m(),b("label",{class:"check",title:e.title},[a("input",{type:"checkbox",checked:e.modelValue,onChange:l[0]||(l[0]=i=>n("update:modelValue",i.target.checked))},null,40,$h),l[1]||(l[1]=a("span",{class:"track"},[a("span",{class:"thumb"})],-1)),a("span",Eh,[ss(s.$slots,"default",{},()=>[G(S(e.label),1)])])],8,Th))}},cn=Te(Ph,[["__scopeId","data-v-7394cc48"]]),Ah=["aria-checked","title","onClick"],Lh={key:1},zh={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(m(),b("div",{class:pe(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(m(!0),b(ne,null,ge(e.options,i=>(m(),b("button",{key:String(i.value),type:"button",role:"radio","aria-checked":e.modelValue===i.value,class:pe({on:e.modelValue===i.value}),title:i.title||i.label,onClick:o=>n("update:modelValue",i.value)},[i.icon?(m(),Se(R,{key:0,name:i.icon,size:15},null,8,["name"])):F("",!0),i.label&&!e.iconOnly?(m(),b("span",Lh,S(i.label),1)):F("",!0)],10,Ah))),128))],2))}},Pt=Te(zh,[["__scopeId","data-v-2f45b723"]]),Ih={key:0,class:"adm"},Oh={key:0,class:"pop",tabindex:"-1"},Rh={class:"row2"},Dh={__name:"DemoMenu",setup(e){const t=le(!1),n=[{value:"set",label:"Ensemble"},{value:"search",label:"Recherche"}];return(s,l)=>$(de)?F("",!0):(m(),b("div",{key:0,class:"demo",onFocusout:l[2]||(l[2]=i=>{i.currentTarget.contains(i.relatedTarget)||(t.value=!1)})},[a("button",{class:pe(["dbtn",{on:t.value,admin:$(Zn).admin}]),title:"Réglages de démonstration",onClick:l[0]||(l[0]=i=>t.value=!t.value)},[g(R,{name:"flask",size:14}),l[3]||(l[3]=G("Démo",-1)),$(Zn).admin?(m(),b("span",Ih,"admin")):F("",!0)],2),t.value?(m(),b("div",Oh,[l[6]||(l[6]=a("div",{class:"ph"},"Simulation (démonstration)",-1)),a("div",Rh,[l[4]||(l[4]=a("span",null,"Arrivée depuis",-1)),g(Pt,{"model-value":$(ni).from,options:n,"onUpdate:modelValue":$(_p)},null,8,["model-value","onUpdate:modelValue"])]),g(cn,{modelValue:$(Zn).admin,"onUpdate:modelValue":l[1]||(l[1]=i=>$(Zn).admin=i)},{default:ye(()=>[...l[5]||(l[5]=[G("Je suis administratrice",-1)])]),_:1},8,["modelValue"]),l[7]||(l[7]=a("p",{class:"hint"},"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).",-1))])):F("",!0)],32))}},zu=Te(Dh,[["__scopeId","data-v-9b7addbc"]]),Bh={class:"toolbar"},Nh=["title"],Vh={key:1,class:"sep"},qh={class:"screens"},Fh={class:"recnav",title:"Enregistrement d'exemple utilisé pour l'aperçu"},jh=["value"],Uh=["disabled"],Hh=["disabled"],Kh={__name:"Toolbar",setup(e,{expose:t}){const n=le(null),s=K(()=>ve.ready&&ve.back&&ve.back!=="Fermer"?ve.back:"Retour");function l(){tl()}t({onKey:d=>n.value?.onKey(d)});const i=[{value:"label",label:"Étiquette",icon:"label",title:"Édition de l'étiquette"},{value:"sheet",label:"Planche",icon:"sheet",title:"Aperçu de la planche complète"}],o=[{value:"filled",label:"Aperçu rempli",icon:"eye",title:"Afficher les valeurs d'exemple"},{value:"fields",label:"Champs",icon:"braces",title:"Afficher les noms des champs"}];function r(d){w.ui.view=d,d==="sheet"?w.ui.panelTab="sheet":w.ui.panelTab=w.ui.selected.length?"element":"label"}function u(d){const c=Ue.length;w.ui.record=(w.ui.record+d+c)%c}return(d,c)=>(m(),b("header",Bh,[$(de)?(m(),b("button",{key:0,class:"back",type:"button",title:s.value,onClick:l},[g(R,{name:"arrowLeft",size:15}),G(S(s.value),1)],8,Nh)):F("",!0),$(de)?(m(),b("span",Vh)):F("",!0),c[11]||(c[11]=Sd('<div class="brand" data-v-f08f35d0><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-f08f35d0><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-f08f35d0></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-f08f35d0></path></svg><span class="bname" data-v-f08f35d0>labelStudio</span></div>',1)),a("nav",qh,[c[9]||(c[9]=a("button",{class:"scr on",title:"Éditeur de modèles"},"Éditeur",-1)),a("button",{class:"scr",title:"Imprimer des étiquettes à partir d'une sélection",onClick:c[0]||(c[0]=f=>$(jt)("print"))},"Imprimer des étiquettes")]),c[12]||(c[12]=a("span",{class:"sep"},null,-1)),g(Mh,{ref_key:"menu",ref:n},null,512),c[13]||(c[13]=a("span",{class:"sep"},null,-1)),g(Pt,{"model-value":$(w).ui.view,options:i,"onUpdate:modelValue":r},null,8,["model-value"]),g(Pt,{modelValue:$(w).ui.mode,"onUpdate:modelValue":c[1]||(c[1]=f=>$(w).ui.mode=f),options:o},null,8,["modelValue"]),a("div",Fh,[a("button",{class:"icon-btn sm",title:"Enregistrement précédent",onClick:c[2]||(c[2]=f=>u(-1))},[g(R,{name:"chevronLeft",size:14})]),Me(a("select",{"onUpdate:modelValue":c[3]||(c[3]=f=>$(w).ui.record=f),class:"recsel"},[(m(!0),b(ne,null,ge($(Ue),(f,k)=>(m(),b("option",{key:k,value:k},"Exemple "+S(k+1)+"/"+S($(Ue).length)+" · "+S($(Ha)(f)),9,jh))),128))],512),[[Ht,$(w).ui.record,void 0,{number:!0}]]),a("button",{class:"icon-btn sm",title:"Enregistrement suivant",onClick:c[4]||(c[4]=f=>u(1))},[g(R,{name:"chevronRight",size:14})])]),c[14]||(c[14]=a("span",{class:"sep"},null,-1)),a("button",{class:"icon-btn",disabled:!$(Rl).canUndo,title:"Annuler (Ctrl Z)",onClick:c[5]||(c[5]=(...f)=>$(Fi)&&$(Fi)(...f))},[g(R,{name:"undo"})],8,Uh),a("button",{class:"icon-btn",disabled:!$(Rl).canRedo,title:"Rétablir (Maj Ctrl Z)",onClick:c[6]||(c[6]=(...f)=>$(Bl)&&$(Bl)(...f))},[g(R,{name:"redo"})],8,Hh),c[15]||(c[15]=a("span",{class:"spacer"},null,-1)),g(zu),a("button",{class:"btn",title:"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)",onClick:c[7]||(c[7]=(...f)=>$(Js)&&$(Js)(...f))},[g(R,{name:"print",size:15}),c[10]||(c[10]=G("Planche d'essai",-1))]),a("button",{class:pe(["icon-btn",{on:$(w).ui.panelOpen}]),title:"Afficher / masquer les propriétés",onClick:c[8]||(c[8]=f=>$(w).ui.panelOpen=!$(w).ui.panelOpen)},[g(R,{name:"panel"})],2)]))}},Wh=Te(Kh,[["__scopeId","data-v-f08f35d0"]]),Gh={class:"palette"},Jh={class:"head"},Qh={class:"title"},Xh={class:"count"},Yh={class:"search"},Zh={class:"list scroll"},e1=["onClick"],t1={class:"gname"},n1={class:"gcount"},s1={class:"fields"},l1=["onDragstart","onDblclick","onKeydown"],i1={class:"ficon"},o1={class:"ftext"},r1={class:"flabel"},a1={class:"fltxt"},u1={key:0,class:"used","aria-label":"Champ déjà présent","data-tip":"Champ déjà présent"},c1={class:"fsample"},d1={class:"grip"},f1={key:0,class:"none"},p1={class:"images"},m1={key:0,class:"dzerr"},h1={key:1,class:"thumbs"},v1=["title","onDragstart","onDblclick"],g1=["src"],b1={class:"tn"},y1=["onClick"],w1={class:"foot"},_1={__name:"FieldPalette",setup(e){const t=le(""),n=le(!1),s=le(""),l=le(null),i=it({}),o=K(()=>Ue[w.ui.record]||Ue[0]),r={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},u=_=>String(_).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),d=K(()=>new Set(w.template.elements.map(_=>_.source).filter(Boolean)));function c(_){const y=_.kind||"text";return y==="line"?"Trait horizontal ou vertical":y==="rect"?"Cadre, fond de couleur":y==="barcode"||y==="qr"?o.value?.ct_id??"":xf(_.key,o.value)}const f=K(()=>{const _=u(t.value.trim());return wi.value.map(y=>({...y,fields:y.fields.filter(x=>!_||u(x.label).includes(_)||u(c(x)).includes(_)||u(x.key).includes(_))})).filter(y=>y.fields.length)}),k=K(()=>f.value.reduce((_,y)=>_+y.fields.length,0)),L=_=>!!t.value.trim()||!i[_.id];async function P(_){s.value="";for(const y of _){const x=/\.jpe?g$/i.test(y.name);if(y.type!=="image/jpeg"||!x){s.value=`« ${y.name} » : seul le format JPEG est accepté.`;continue}if(y.size>up){s.value=`« ${y.name} » pèse ${Math.round(y.size/1024)} Ko : 200 Ko maximum.`;continue}const E=new Uint8Array(await y.slice(0,3).arrayBuffer());if(E[0]!==255||E[1]!==216||E[2]!==255){s.value=`« ${y.name} » n'est pas un vrai fichier JPEG.`;continue}const N=await new Promise((q,ae)=>{const we=new FileReader;we.onload=()=>q(we.result),we.onerror=ae,we.readAsDataURL(y)}),Y=await new Promise(q=>{const ae=new Image;ae.onload=()=>q({width:ae.naturalWidth,height:ae.naturalHeight}),ae.onerror=()=>q(null),ae.src=N});if(!Y){s.value=`« ${y.name} » est illisible.`;continue}cp({name:y.name,src:N,...Y})}}function M(_){n.value=!1,P([..._.dataTransfer.files||[]])}function O(_){P([..._.target.files||[]]),_.target.value=""}function V(_,y){w.ui.mode="fields",y.dataTransfer.setData("text/x-image",_.id),y.dataTransfer.effectAllowed="copy"}function D(_){Su(_.id)}function p(_,y){w.ui.mode="fields",y.dataTransfer.setData("text/x-field",_.key),y.dataTransfer.setData("text/plain",_.label),y.dataTransfer.effectAllowed="copy"}function v(_){w.ui.mode="fields",w.ui.view!=="label"&&(w.ui.view="label"),Cu(_.key)}function A(){const _=wi.value.some(y=>!i[y.id]);wi.value.forEach(y=>{i[y.id]=_})}return(_,y)=>(m(),b("aside",Gh,[a("div",Jh,[a("div",Qh,[y[7]||(y[7]=a("span",null,"Champs",-1)),a("span",Xh,S(k.value),1),y[8]||(y[8]=a("span",{class:"spacer"},null,-1)),a("button",{class:"icon-btn sm",title:"Tout replier / déplier",onClick:A},[g(R,{name:"layers",size:14})])]),a("label",Yh,[g(R,{name:"search",size:14}),Me(a("input",{"onUpdate:modelValue":y[0]||(y[0]=x=>t.value=x),placeholder:"Rechercher un champ ou une valeur",spellcheck:"false",onKeydown:y[1]||(y[1]=rn(x=>t.value="",["esc"]))},null,544),[[yt,t.value]]),t.value?(m(),b("button",{key:0,class:"icon-btn sm",title:"Effacer",onClick:y[2]||(y[2]=x=>t.value="")},[g(R,{name:"x",size:12})])):F("",!0)])]),a("div",Zh,[(m(!0),b(ne,null,ge(f.value,x=>(m(),b("div",{key:x.id,class:"group"},[a("button",{class:"ghead",onClick:E=>i[x.id]=!i[x.id]},[g(R,{name:L(x)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),g(R,{name:x.icon,size:14,class:"gicon"},null,8,["name"]),a("span",t1,S(x.label),1),a("span",n1,S(x.fields.length),1)],8,e1),Me(a("ul",s1,[(m(!0),b(ne,null,ge(x.fields,E=>(m(),b("li",{key:E.key,class:"field",draggable:"true",tabindex:"0",title:"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre",onDragstart:N=>p(E,N),onDblclick:N=>v(E),onKeydown:rn(N=>v(E),["enter"])},[a("span",i1,[g(R,{name:r[E.kind||"text"],size:13},null,8,["name"])]),a("span",o1,[a("span",r1,[a("span",a1,S(E.label),1),d.value.has(E.key)?(m(),b("span",u1)):F("",!0)]),a("span",c1,S(c(E)||"—"),1)]),a("span",d1,[g(R,{name:"grip",size:14,stroke:2.6})])],40,l1))),128))],512),[[oo,L(x)]])]))),128)),f.value.length?F("",!0):(m(),b("div",f1,"Aucun champ ne correspond à « "+S(t.value)+" ».",1))]),a("div",p1,[a("div",{class:pe(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:y[3]||(y[3]=kt(x=>n.value=x.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:y[4]||(y[4]=x=>n.value=!1),onDrop:kt(M,["prevent"]),onClick:y[5]||(y[5]=x=>l.value.click()),onKeydown:y[6]||(y[6]=rn(x=>l.value.click(),["enter"]))},[g(R,{name:"image",size:18}),y[9]||(y[9]=a("span",null,[a("strong",null,"Déposer une image"),a("br"),a("span",{class:"dzh"},"JPEG uniquement, 200 Ko maximum")],-1)),a("input",{ref_key:"fileInput",ref:l,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:O},null,544)],34),s.value?(m(),b("p",m1,S(s.value),1)):F("",!0),$(w).template.images&&$(w).template.images.length?(m(),b("ul",h1,[(m(!0),b(ne,null,ge($(w).template.images,x=>(m(),b("li",{key:x.id,draggable:"true",title:`${x.name} — glisser sur l'étiquette`,onDragstart:E=>V(x,E),onDblclick:E=>D(x)},[a("img",{src:x.src,alt:""},null,8,g1),a("span",b1,S(x.name),1),a("button",{class:"icon-btn sm",title:"Retirer l'image (et ses occurrences sur l'étiquette)",onClick:kt(E=>$(dp)(x.id),["stop"])},[g(R,{name:"x",size:12})],8,y1)],40,v1))),128))])):F("",!0)]),a("div",w1,[g(R,{name:"info",size:13}),y[10]||(y[10]=a("span",null,"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.",-1))])]))}},x1=Te(_1,[["__scopeId","data-v-2fb808ae"]]),k1={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=le(null),s=le({w:0,h:0});let l;wt(()=>{l=new ResizeObserver(([o])=>{s.value={w:o.contentRect.width,h:o.contentRect.height}}),l.observe(n.value)}),Mt(()=>l?.disconnect());const i=[1,2,5,10,20,50,100,200,500];return Ec(()=>{const o=n.value,{w:r,h:u}=s.value;if(!o||!r||!u)return;const d=window.devicePixelRatio||1;o.width=Math.round(r*d),o.height=Math.round(u*d);const c=o.getContext("2d");c.setTransform(d,0,0,d,0,0);const f=t.orient==="h",k=f?r:u,L=f?u:r,P=t.scale,M=t.origin;c.fillStyle="#f7f8fa",c.fillRect(0,0,r,u);const O=M,V=M+t.length*P;if(c.fillStyle="#ffffff",f?c.fillRect(O,0,V-O,u):c.fillRect(0,O,r,V-O),t.sel){c.fillStyle="rgba(36, 86, 214, 0.14)";const y=M+t.sel[0]*P,x=M+t.sel[1]*P;f?c.fillRect(y,0,x-y,u):c.fillRect(0,y,r,x-y)}const D=i.find(y=>y*P>=46)||1e3,p=[1,10,100].includes(D)?10:[2,20,200].includes(D)?4:5;let v=D/p;v*P<4&&(v=D/2);const A=Math.floor(-M/P/v)*v,_=(k-M)/P;c.strokeStyle="#a3aab3",c.lineWidth=1,c.fillStyle="#6b737d",c.font="500 9.5px Inter, system-ui, sans-serif",c.textBaseline="top",c.beginPath();for(let y=A;y<=_+v;y+=v){const x=Math.round(y*1e6)/1e6,E=Math.round(M+x*P)+.5,N=Math.abs(x/D-Math.round(x/D))<1e-6,Y=!N&&Math.abs(x*2/D-Math.round(x*2/D))<1e-6,q=N?L:Y?L*.45:L*.25;if(f?(c.moveTo(E,u),c.lineTo(E,u-q)):(c.moveTo(r,E),c.lineTo(r-q,E)),N){const ae=String(Math.round(x));f?c.fillText(ae,E+3,2):(c.save(),c.translate(2,E+3),c.rotate(Math.PI/2),c.fillText(ae,0,-9),c.restore())}}if(c.stroke(),c.strokeStyle="#d5d9df",c.beginPath(),f?(c.moveTo(0,u-.5),c.lineTo(r,u-.5)):(c.moveTo(r-.5,0),c.lineTo(r-.5,u)),c.stroke(),t.cursor!=null){const y=Math.round(M+t.cursor*P)+.5;c.strokeStyle="#2456d6",c.beginPath(),f?(c.moveTo(y,0),c.lineTo(y,u)):(c.moveTo(0,y),c.lineTo(r,y)),c.stroke()}}),(o,r)=>(m(),b("canvas",{ref_key:"cv",ref:n,class:pe(["ruler",e.orient])},null,2))}},kr=Te(k1,[["__scopeId","data-v-a44b84e0"]]),C1={class:"vfoot"},S1={class:"left"},M1={class:"zoom"},T1={key:0,class:"zmenu"},$1=["onMousedown"],E1={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,s=t,l=le(""),i=()=>{l.value=Math.round(n.zoom*100)+" %"};Fe(()=>n.zoom,i,{immediate:!0});function o(d){const c=parseFloat(String(l.value).replace(",","."));Number.isNaN(c)?i():s("zoom",c/100),d?.target?.blur()}const r=[10,25,50,75,100,150,200,300,400,600,800],u=le(!1);return(d,c)=>(m(),b("footer",C1,[a("div",S1,[ss(d.$slots,"default",{},void 0)]),a("div",M1,[a("button",{class:"icon-btn sm",title:"Zoom arrière (Ctrl −)",onClick:c[0]||(c[0]=f=>s("step",-1))},[g(R,{name:"zoomOut",size:15})]),a("div",{class:"zbox",onFocusout:c[3]||(c[3]=f=>u.value=!1)},[Me(a("input",{"onUpdate:modelValue":c[1]||(c[1]=f=>l.value=f),class:"zin",spellcheck:"false",title:"Zoom (Ctrl + molette)",onFocus:c[2]||(c[2]=f=>{f.target.select(),u.value=!0}),onKeydown:rn(o,["enter"]),onBlur:i},null,544),[[yt,l.value]]),u.value?(m(),b("div",T1,[(m(),b(ne,null,ge(r,f=>a("button",{key:f,class:pe({on:Math.round(e.zoom*100)===f}),onMousedown:kt(k=>{s("zoom",f/100),u.value=!1,k.target.closest(".zbox").querySelector("input").blur()},["prevent"])},S(f)+" %",43,$1)),64))])):F("",!0)],32),a("button",{class:"icon-btn sm",title:"Zoom avant (Ctrl +)",onClick:c[4]||(c[4]=f=>s("step",1))},[g(R,{name:"zoomIn",size:15})]),c[9]||(c[9]=a("span",{class:"sep"},null,-1)),a("button",{class:"btn ghost sm",title:"Ajuster à l'écran (Ctrl 0)",onClick:c[5]||(c[5]=f=>s("fit"))},[g(R,{name:"fit",size:14}),c[7]||(c[7]=G("Ajuster",-1))]),a("button",{class:"btn ghost sm",title:"100 % = taille réelle (Ctrl 1)",onClick:c[6]||(c[6]=f=>s("actual"))},[g(R,{name:"actual",size:14}),c[8]||(c[8]=G("Taille réelle",-1))])])]))}},Iu=Te(E1,[["__scopeId","data-v-f7e334fa"]]),P1={class:"ruler-h"},A1={class:"ruler-v"},L1=["title","onPointerdown","onPointerenter"],z1=["onPointerdown"],I1={class:"dim"},O1=["value"],R1={class:"coord"},D1={class:"coord sel"},B1={class:"warn-chip",title:"Éléments qui dépassent la marge de sécurité"},Cr=56,Sr=.1,Mr=8,N1={__name:"LabelCanvas",setup(e){const t=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],n=le(null),s=le(null),l=le({w:800,h:600}),i=le({x:0,y:0}),o=le([]),r=le(null),u=le(!1),d=le(!1),c=le(null),f=K(()=>w.template.label),k=K(()=>w.template.elements),L=K(()=>w.ui.zoom),P=K(()=>ut*L.value),M=K(()=>f.value.width*P.value),O=K(()=>f.value.height*P.value),V=K(()=>Math.max(l.value.w,M.value+Cr*2)),D=K(()=>Math.max(l.value.h,O.value+Cr*2)),p=K(()=>Math.round((V.value-M.value)/2)),v=K(()=>Math.round((D.value-O.value)/2)),A=K(()=>Ue[w.ui.record]||Ue[0]),_=K(()=>Nl(xt.value)),y=K(()=>xt.value.length===1?xt.value[0]:null),x=T=>({left:T.x*P.value+"px",top:T.y*P.value+"px",width:T.w*P.value+"px",height:T.h*P.value+"px"}),E=K(()=>{const T=f.value.safety,z=f.value.width,I=f.value.height;return new Set(k.value.filter(j=>!j.hidden&&T>0&&(j.x<T-.01||j.y<T-.01||j.x+j.w>z-T+.01||j.y+j.h>I-T+.01)).map(j=>j.id))}),N=K(()=>{const z=w.ui.grid.step*P.value,I=10*P.value,j=[],oe=[];return I>=8&&(j.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),oe.push(`${I}px ${I}px`,`${I}px ${I}px`)),z>=6&&(j.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),oe.push(`${z}px ${z}px`,`${z}px ${z}px`)),{backgroundImage:j.join(","),backgroundSize:oe.join(",")}});let Y;wt(()=>{Y=new ResizeObserver(([z])=>{l.value={w:z.contentRect.width,h:z.contentRect.height}}),Y.observe(n.value);const T=n.value.getBoundingClientRect();l.value={w:T.width,h:T.height},Object.assign(gn,{fit:Ke,actual:()=>ae(1),zoomIn:()=>we(1),zoomOut:()=>we(-1)}),yn(Ke)}),Mt(()=>{Y?.disconnect(),Object.assign(gn,{fit:null,actual:null,zoomIn:null,zoomOut:null})});function q(){i.value={x:n.value.scrollLeft,y:n.value.scrollTop}}function ae(T,z,I){T=Cn(T,Sr,Mr);const j=n.value,oe=j.getBoundingClientRect(),ue=z??oe.left+oe.width/2,me=I??oe.top+oe.height/2,fe=(ue-oe.left+j.scrollLeft-p.value)/P.value,$e=(me-oe.top+j.scrollTop-v.value)/P.value;w.ui.zoom=T,yn(()=>{j.scrollLeft=p.value+fe*P.value-(ue-oe.left),j.scrollTop=v.value+$e*P.value-(me-oe.top),q()})}function we(T){const z=L.value,I=T>0?t.find(j=>j>z+.001):[...t].reverse().find(j=>j<z-.001);ae(I??z)}function Ke(){const T=n.value;if(!T)return;const z=T.getBoundingClientRect(),I=Cn(Math.min((z.width-80)/(f.value.width*ut),(z.height-80)/(f.value.height*ut)),Sr,Mr);w.ui.zoom=Math.round(I*100)/100,yn(()=>{T.scrollLeft=(T.scrollWidth-T.clientWidth)/2,T.scrollTop=(T.scrollHeight-T.clientHeight)/2,q()})}let Ae;Fe(()=>[f.value.width,f.value.height],()=>{clearTimeout(Ae),Ae=setTimeout(Ke,250)});function ie(T){if(!(T.ctrlKey||T.metaKey))return;T.preventDefault();const z=Math.exp(-T.deltaY*(T.deltaMode===1?.05:.0022));ae(L.value*z,T.clientX,T.clientY)}function Q(T){const z=s.value.getBoundingClientRect();return{x:(T.clientX-z.left)/P.value,y:(T.clientY-z.top)/P.value}}function X(T){const z=f.value.width,I=f.value.height,j=f.value.safety,oe=[0,z/2,z],ue=[0,I/2,I];j>0&&(oe.push(j,z-j),ue.push(j,I-j));for(const me of k.value)T.has(me.id)||me.hidden||(oe.push(me.x,me.x+me.w/2,me.x+me.w),ue.push(me.y,me.y+me.h/2,me.y+me.h));return{xs:oe,ys:ue}}function se(T,z,I){let j=null;for(const oe of T)for(const ue of z){const me=ue-oe;Math.abs(me)<=I&&(!j||Math.abs(me)<Math.abs(j.d))&&(j={d:me,t:ue})}return j}const _e=T=>Math.round(T/w.ui.grid.step)*w.ui.grid.step;let he=null;function Kn(){window.addEventListener("pointermove",pn),window.addEventListener("pointerup",hs),window.addEventListener("pointercancel",hs)}function il(){window.removeEventListener("pointermove",pn),window.removeEventListener("pointerup",hs),window.removeEventListener("pointercancel",hs)}function li(T,z){if(z.button!==0)return;if(z.stopPropagation(),z.shiftKey||z.ctrlKey||z.metaKey){if(ku(T.id),!w.ui.selected.includes(T.id))return}else w.ui.selected.includes(T.id)||(w.ui.selected=[T.id]);w.ui.panelTab="element";const I=xt.value.filter(j=>!j.locked);I.length&&(he={kind:"move",el:T,p0:Q(z),moved:!1,shift:z.shiftKey,starts:I.map(j=>({el:j,x:j.x,y:j.y})),bb:Nl(I),targets:X(new Set(I.map(j=>j.id)))},qi(),Kn())}function Tn(T,z){if(z.button!==0||!y.value)return;z.stopPropagation();const I=y.value;he={kind:"resize",el:I,dir:T,p0:Q(z),r0:{x:I.x,y:I.y,w:I.w,h:I.h},targets:X(new Set([I.id]))},qi(),Kn()}function Wn(T){if(T.button!==0)return;const z=Q(T);T.shiftKey||T.ctrlKey||T.metaKey||(w.ui.selected=[]),he={kind:"marquee",p0:z,base:[...w.ui.selected],moved:!1},Kn()}function $n(T,z,I){if(I)return{v:T,g:null};const j=5/P.value;if(w.ui.smartGuides){const oe=se([T],z==="x"?he.targets.xs:he.targets.ys,j);if(oe)return{v:oe.t,g:oe.t}}return{v:w.ui.grid.snap?_e(T):T,g:null}}function pn(T){if(!he)return;const z=Q(T);if(w.ui.cursor=z,he.kind==="move"){let I=z.x-he.p0.x,j=z.y-he.p0.y;if(!he.moved&&Math.hypot(I,j)*P.value<3)return;he.moved=!0,T.shiftKey&&(Math.abs(I)>Math.abs(j)?j=0:I=0);const oe=he.bb,ue={x:oe.x+I,y:oe.y+j},me=[];if(!T.altKey){const fe=5/P.value,$e=w.ui.smartGuides?se([ue.x,ue.x+oe.w/2,ue.x+oe.w],he.targets.xs,fe):null;$e?(I+=$e.d,me.push({axis:"x",pos:$e.t})):w.ui.grid.snap&&(I+=_e(ue.x)-ue.x);const Oe=w.ui.smartGuides?se([ue.y,ue.y+oe.h/2,ue.y+oe.h],he.targets.ys,fe):null;Oe?(j+=Oe.d,me.push({axis:"y",pos:Oe.t})):w.ui.grid.snap&&(j+=_e(ue.y)-ue.y)}for(const fe of he.starts)fe.el.x=Ie(fe.x+I),fe.el.y=Ie(fe.y+j);o.value=me}else if(he.kind==="resize"){const{r0:I,dir:j,el:oe}=he,ue=z.x-he.p0.x,me=z.y-he.p0.y;let fe=I.x,$e=I.y,Oe=I.x+I.w,je=I.y+I.h;const vs=[],Xe=(Dt,dt)=>(Dt.g!=null&&vs.push({axis:dt,pos:Dt.g}),Dt.v);j.includes("w")&&(fe=Xe($n(fe+ue,"x",T.altKey),"x")),j.includes("e")&&(Oe=Xe($n(Oe+ue,"x",T.altKey),"x")),j.includes("n")&&($e=Xe($n($e+me,"y",T.altKey),"y")),j.includes("s")&&(je=Xe($n(je+me,"y",T.altKey),"y"));const ct=oe.type==="line"?.2:1,Gn=oe.type==="line"?.2:1;Oe-fe<ct&&(j.includes("w")?fe=Oe-ct:Oe=fe+ct),je-$e<Gn&&(j.includes("n")?$e=je-Gn:je=$e+Gn);const gs=oe.type==="qr"||(oe.type==="image"?!T.shiftKey:T.shiftKey);if(gs&&j.length===1&&oe.type==="image"){const Dt=I.w/I.h;if(j==="e"||j==="w"){const dt=(Oe-fe)/Dt,Tt=I.y+I.h/2;$e=Tt-dt/2,je=Tt+dt/2}else{const dt=(je-$e)*Dt,Tt=I.x+I.w/2;fe=Tt-dt/2,Oe=Tt+dt/2}}if(gs&&j.length===2){const Dt=I.w/I.h;let dt=Oe-fe,Tt=je-$e;dt/Tt>Dt?Tt=dt/Dt:dt=Tt*Dt,j.includes("w")?fe=Oe-dt:Oe=fe+dt,j.includes("n")?$e=je-Tt:je=$e+Tt}oe.x=Ie(fe),oe.y=Ie($e),oe.w=Ie(Oe-fe),oe.h=Ie(je-$e),o.value=vs}else if(he.kind==="marquee"){const I=Math.min(he.p0.x,z.x),j=Math.min(he.p0.y,z.y),oe=Math.abs(z.x-he.p0.x),ue=Math.abs(z.y-he.p0.y);if(!he.moved&&Math.hypot(oe,ue)*P.value<3)return;he.moved=!0,r.value={x:I,y:j,w:oe,h:ue};const me=k.value.filter(fe=>!fe.locked&&!fe.hidden&&fe.x<I+oe&&fe.x+fe.w>I&&fe.y<j+ue&&fe.y+fe.h>j).map(fe=>fe.id);w.ui.selected=[...new Set([...he.base,...me])]}}function hs(){he&&(he.kind==="move"&&!he.moved&&!he.shift&&w.ui.selected.length>1&&(w.ui.selected=[he.el.id]),he.kind!=="marquee"&&_u(),he=null,o.value=[],r.value=null,il())}let h=null;function C(T){(w.ui.spaceDown||T.button===1)&&(T.preventDefault(),T.stopPropagation(),h={x:T.clientX,y:T.clientY,sl:n.value.scrollLeft,st:n.value.scrollTop},d.value=!0,window.addEventListener("pointermove",B),window.addEventListener("pointerup",J,{once:!0}))}function B(T){n.value.scrollLeft=h.sl-(T.clientX-h.x),n.value.scrollTop=h.st-(T.clientY-h.y)}function J(){window.removeEventListener("pointermove",B),d.value=!1,h=null}function U(T){s.value&&(w.ui.cursor=Q(T))}function W(T){!T.dataTransfer.types.includes("text/x-field")&&!T.dataTransfer.types.includes("text/x-image")||(T.preventDefault(),T.dataTransfer.dropEffect="copy",u.value=!0,w.ui.cursor=Q(T))}function te(T){u.value=!1;const z=Q(T),I=T.dataTransfer.getData("text/x-image");if(I){T.preventDefault(),Su(I,z.x,z.y);return}const j=T.dataTransfer.getData("text/x-field");j&&(T.preventDefault(),Cu(j,z.x,z.y))}const ee=["nw","n","ne","e","se","s","sw","w"],Z=T=>({left:(T.includes("w")?0:T.includes("e")?100:50)+"%",top:(T.includes("n")?0:T.includes("s")?100:50)+"%"}),H=K(()=>{const T=w.ui.cursor;return T?`X ${Qe(T.x,1)}  Y ${Qe(T.y,1)} mm`:"—"}),re=[.5,1,2,5];return(T,z)=>(m(),b("div",{class:pe(["canvas",{space:$(w).ui.spaceDown,panning:d.value}])},[z[12]||(z[12]=a("div",{class:"corner",title:"Unités : millimètres"},"mm",-1)),a("div",P1,[g(kr,{orient:"h",origin:p.value-i.value.x,scale:P.value,length:f.value.width,sel:_.value?[_.value.x,_.value.x+_.value.w]:null,cursor:$(w).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),a("div",A1,[g(kr,{orient:"v",origin:v.value-i.value.y,scale:P.value,length:f.value.height,sel:_.value?[_.value.y,_.value.y+_.value.h]:null,cursor:$(w).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),a("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:q,onWheel:ie,onPointerdownCapture:C,onPointerdown:Wn,onPointermove:U,onPointerleave:z[1]||(z[1]=I=>$(w).ui.cursor=null),onDragover:W,onDragleave:z[2]||(z[2]=I=>u.value=!1),onDrop:te},[a("div",{class:"stage",style:Le({width:V.value+"px",height:D.value+"px"})},[a("div",{ref_key:"layer",ref:s,class:pe(["layer",{dropping:u.value}]),style:Le({left:p.value+"px",top:v.value+"px",width:M.value+"px",height:O.value+"px"})},[a("div",{class:pe(["paper",{cut:f.value.showCut}]),style:Le({borderRadius:f.value.radius*P.value+"px"})},null,6),a("div",{class:"scaled",style:Le({transform:`scale(${L.value})`})},[g(si,{label:f.value,elements:k.value,record:A.value,mode:$(w).ui.mode},null,8,["label","elements","record","mode"])],4),$(w).ui.grid.show?(m(),b("div",{key:0,class:"grid",style:Le([N.value,{borderRadius:f.value.radius*P.value+"px"}])},null,4)):F("",!0),f.value.showSafety&&f.value.safety>0?(m(),b("div",{key:1,class:"safety",style:Le({inset:f.value.safety*P.value+"px",borderRadius:Math.max(0,f.value.radius-f.value.safety)*P.value+"px"})},null,4)):F("",!0),(m(!0),b(ne,null,ge(k.value,I=>Me((m(),b("div",{key:I.id,class:pe(["hit",{sel:$(w).ui.selected.includes(I.id),locked:I.locked,warn:E.value.has(I.id),hover:c.value===I.id,thin:I.type==="line"}]),style:Le(x(I)),title:$(zl)(I),onPointerdown:j=>li(I,j),onPointerenter:j=>c.value=I.id,onPointerleave:z[0]||(z[0]=j=>c.value=null)},null,46,L1)),[[oo,!I.hidden]])),128)),_.value&&$(xt).length>1?(m(),b("div",{key:2,class:"multi",style:Le(x(_.value))},null,4)):F("",!0),y.value&&!y.value.locked?(m(),b("div",{key:3,class:"handles",style:Le(x(y.value))},[(m(),b(ne,null,ge(ee,I=>a("span",{key:I,class:pe(["hdl","hdl-"+I]),style:Le(Z(I)),onPointerdown:j=>Tn(I,j)},null,46,z1)),64)),a("span",I1,S($(Qe)(y.value.w,1))+" × "+S($(Qe)(y.value.h,1)),1)],4)):F("",!0),(m(!0),b(ne,null,ge(o.value,(I,j)=>(m(),b("div",{key:j,class:pe(["guide",I.axis]),style:Le(I.axis==="x"?{left:I.pos*P.value+"px"}:{top:I.pos*P.value+"px"})},null,6))),128)),r.value?(m(),b("div",{key:4,class:"marquee",style:Le(x(r.value))},null,4)):F("",!0)],6),k.value.length?F("",!0):(m(),b("div",{key:0,class:"empty-hint",style:Le({top:v.value+O.value+16+"px"})},[g(R,{name:"cursor",size:14}),z[8]||(z[8]=G(" Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette ",-1))],4))],4)],544),g(Iu,{class:"foot",zoom:L.value,onZoom:ae,onStep:we,onFit:Ke,onActual:z[7]||(z[7]=I=>ae(1))},{default:ye(()=>[a("button",{class:pe(["icon-btn sm",{on:$(w).ui.grid.show}]),title:"Afficher la grille",onClick:z[3]||(z[3]=I=>$(w).ui.grid.show=!$(w).ui.grid.show)},[g(R,{name:"grid",size:15})],2),a("button",{class:pe(["icon-btn sm",{on:$(w).ui.grid.snap}]),title:"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)",onClick:z[4]||(z[4]=I=>$(w).ui.grid.snap=!$(w).ui.grid.snap)},[g(R,{name:"magnet",size:15})],2),Me(a("select",{"onUpdate:modelValue":z[5]||(z[5]=I=>$(w).ui.grid.step=I),class:"step",title:"Pas de la grille"},[(m(),b(ne,null,ge(re,I=>a("option",{key:I,value:I},S($(Qe)(I,1))+" mm",9,O1)),64))],512),[[Ht,$(w).ui.grid.step,void 0,{number:!0}]]),a("button",{class:pe(["icon-btn sm",{on:$(w).ui.smartGuides}]),title:"Repères d'alignement",onClick:z[6]||(z[6]=I=>$(w).ui.smartGuides=!$(w).ui.smartGuides)},[g(R,{name:"guides",size:15})],2),z[11]||(z[11]=a("span",{class:"sep"},null,-1)),a("span",R1,S(H.value),1),_.value?(m(),b(ne,{key:0},[z[9]||(z[9]=a("span",{class:"sep"},null,-1)),a("span",D1,S($(xt).length>1?$(xt).length+" éléments · ":"")+S($(Qe)(_.value.w,1))+" × "+S($(Qe)(_.value.h,1))+" mm ",1)],64)):F("",!0),E.value.size?(m(),b(ne,{key:1},[z[10]||(z[10]=a("span",{class:"sep"},null,-1)),a("span",B1,[g(R,{name:"warning",size:13}),G(" "+S(E.value.size)+" hors marge ",1)])],64)):F("",!0)]),_:1},8,["zoom"])],2))}},V1=Te(N1,[["__scopeId","data-v-7d1b279e"]]),q1={class:"pages"},F1={key:0,class:"empty"},j1={class:"page-head"},U1={class:"pname"},H1={class:"muted"},K1={class:"muted"},W1=["title","onClick"],G1={key:1,class:"used-tag"},J1={key:1,class:"more"},Q1={class:"info"},X1={class:"info"},Y1={class:"info"},Z1={class:"warn-chip"},Mi=12,ev={__name:"SheetPreview",setup(e){const t=le(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],s=K(()=>w.template.sheet),l=K(()=>w.template.label),i=K(()=>an(s.value,l.value)),o=K(()=>nl(i.value,s.value,Ue)),r=K(()=>w.ui.sheetZoom),u=K(()=>ut*r.value),d=K(()=>i.value.paper),c=K(()=>o.value.reduce((_,y)=>_+y.count,0)),f=K(()=>o.value.slice(0,Mi));wt(()=>{Object.assign(gn,{fit:P,actual:()=>k(1),zoomIn:()=>L(1),zoomOut:()=>L(-1)}),yn(P)}),Mt(()=>Object.assign(gn,{fit:null,actual:null,zoomIn:null,zoomOut:null}));function k(_,y,x){_=Cn(_,.1,8);const E=t.value,N=E.getBoundingClientRect(),Y=(y??N.left+N.width/2)-N.left,q=(x??N.top+N.height/2)-N.top,ae=(E.scrollLeft+Y)/E.scrollWidth,we=(E.scrollTop+q)/E.scrollHeight;w.ui.sheetZoom=_,yn(()=>{E.scrollLeft=ae*E.scrollWidth-Y,E.scrollTop=we*E.scrollHeight-q})}function L(_){const y=r.value,x=_>0?n.find(E=>E>y+.001):[...n].reverse().find(E=>E<y-.001);k(x??y)}function P(){const _=t.value;if(!_)return;const y=_.getBoundingClientRect(),x=Math.min((y.width-96)/(d.value.w*ut),(y.height-110)/(d.value.h*ut));w.ui.sheetZoom=Math.round(Cn(x,.1,8)*100)/100,yn(()=>{_.scrollTop=0,_.scrollLeft=(_.scrollWidth-_.clientWidth)/2})}function M(_){(_.ctrlKey||_.metaKey)&&(_.preventDefault(),k(r.value*Math.exp(-_.deltaY*(_.deltaMode===1?.05:.0022)),_.clientX,_.clientY))}let O=null;const V=le(!1);function D(_){(w.ui.spaceDown||_.button===1)&&(_.preventDefault(),O={x:_.clientX,y:_.clientY,sl:t.value.scrollLeft,st:t.value.scrollTop},V.value=!0,window.addEventListener("pointermove",p),window.addEventListener("pointerup",()=>{window.removeEventListener("pointermove",p),V.value=!1},{once:!0}))}function p(_){t.value.scrollLeft=O.sl-(_.clientX-O.x),t.value.scrollTop=O.st-(_.clientY-O.y)}function v(_,y){_!==0||w.ui.spaceDown||(s.value.start=s.value.start===y.index?0:y.index)}const A=_=>_+"mm";return(_,y)=>(m(),b("div",{class:pe(["sheetview",{space:$(w).ui.spaceDown,panning:V.value}])},[a("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:M,onPointerdown:D},[a("div",q1,[i.value.perPage?F("",!0):(m(),b("div",F1,[g(R,{name:"warning",size:18}),y[1]||(y[1]=a("div",null,[a("strong",null,"Aucune étiquette ne tient sur la planche."),a("br"),G(" Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille. ")],-1))])),(m(!0),b(ne,null,ge(f.value,(x,E)=>(m(),b("div",{key:E,class:"page-wrap"},[a("div",j1,[a("span",U1,[G("Planche "+S(E+1),1),a("span",H1," / "+S(o.value.length),1)]),a("span",K1,S(x.count)+" étiquette"+S(x.count>1?"s":""),1)]),a("div",{class:"page",style:Le({width:d.value.w*u.value+"px",height:d.value.h*u.value+"px"})},[a("div",{class:"scaled",style:Le({transform:`scale(${r.value})`,width:A(d.value.w),height:A(d.value.h)})},[a("div",{class:"margins",style:Le({left:A(s.value.margins.left),top:A(s.value.margins.top),right:A(s.value.margins.right),bottom:A(s.value.margins.bottom)})},null,4),(m(!0),b(ne,null,ge(x.cells,N=>(m(),b("div",{key:N.index,class:pe(["cell",{used:N.used,blank:!N.used&&N.rec===null,out:N.out,first:E===0}]),style:Le({left:A(N.x),top:A(N.y),width:A(l.value.width),height:A(l.value.height),borderRadius:A(l.value.radius)}),title:E===0?N.used?"Case déjà utilisée — cliquer pour commencer ici":"Cliquer pour commencer l'impression à cette case":"",onClick:Y=>v(E,N)},[N.rec!==null?(m(),Se(si,{key:0,label:l.value,elements:$(w).template.elements,record:$(Ue)[N.rec],mode:$(w).ui.mode,cut:l.value.showCut},null,8,["label","elements","record","mode","cut"])):N.used?(m(),b("span",G1,"utilisée")):F("",!0)],14,W1))),128))],4)],4)]))),128)),o.value.length>Mi?(m(),b("div",J1," + "+S(o.value.length-Mi)+" planche(s) non affichée(s) — elles seront imprimées. ",1)):F("",!0)])],544),g(Iu,{zoom:r.value,onZoom:k,onStep:L,onFit:P,onActual:y[0]||(y[0]=x=>k(1))},{default:ye(()=>[a("span",Q1,[a("strong",null,S(i.value.cols)+" × "+S(i.value.rows),1),y[2]||(y[2]=G(" par planche",-1))]),y[5]||(y[5]=a("span",{class:"sep"},null,-1)),a("span",X1,S(c.value)+" étiquette"+S(c.value>1?"s":"")+" · "+S(o.value.length)+" planche"+S(o.value.length>1?"s":""),1),y[6]||(y[6]=a("span",{class:"sep"},null,-1)),a("span",Y1,"Papier "+S($(Qe)(d.value.w,1))+" × "+S($(Qe)(d.value.h,1))+" mm",1),i.value.overflowX||i.value.overflowY||i.value.outsidePaper?(m(),b(ne,{key:0},[y[4]||(y[4]=a("span",{class:"sep"},null,-1)),a("span",Z1,[g(R,{name:"warning",size:13}),y[3]||(y[3]=G(" Débordement",-1))])],64)):F("",!0)]),_:1},8,["zoom"])],2))}},tv=Te(ev,[["__scopeId","data-v-962acf5b"]]),Tr=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],nv=[{value:300,label:"300 · Léger"},{value:400,label:"400 · Normal"},{value:500,label:"500 · Moyen"},{value:600,label:"600 · Demi-gras"},{value:700,label:"700 · Gras"},{value:800,label:"800 · Extra-gras"}],sv=["title"],lv=["value","disabled"],iv={key:1,class:"num-unit"},ov={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,l=V=>V==null||Number.isNaN(V)?"":String(i(V)).replace(".",","),i=V=>Math.round(V*10**n.decimals)/10**n.decimals,o=V=>i(Math.min(n.max,Math.max(n.min,V))),r=V=>{const D=parseFloat(String(V).replace(/\s/g,"").replace(",","."));return Number.isNaN(D)?null:D},u=le(l(n.modelValue)),d=le(!1);Fe(()=>n.modelValue,V=>{d.value||(u.value=l(V))});function c(V){u.value=V.target.value;const D=r(u.value);D!==null&&D>=n.min&&D<=n.max&&s("update:modelValue",i(D))}function f(){d.value=!1;const V=r(u.value),D=V===null?n.modelValue:o(V);D!==n.modelValue&&s("update:modelValue",D),u.value=l(D)}function k(V){if(V.key==="ArrowUp"||V.key==="ArrowDown"){V.preventDefault();const D=r(u.value)??n.modelValue,p=o(D+(V.key==="ArrowUp"?1:-1)*n.step*(V.shiftKey?10:1));u.value=l(p),s("update:modelValue",p)}else V.key==="Enter"?(f(),V.target.blur()):V.key==="Escape"&&(u.value=l(n.modelValue),V.target.blur())}let L=null;function P(V){n.disabled||V.button!==0||(V.preventDefault(),L={x:V.clientX,v:n.modelValue},qi(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",M),window.addEventListener("pointerup",O,{once:!0}))}function M(V){const D=Math.round((V.clientX-L.x)/3),p=o(L.v+D*n.step*(V.shiftKey?10:1));u.value=l(p),s("update:modelValue",p)}function O(){window.removeEventListener("pointermove",M),document.body.style.cursor="",L=null,_u()}return(V,D)=>(m(),b("label",{class:pe(["num",{disabled:e.disabled,focused:d.value}]),title:e.title},[e.label?(m(),b("span",{key:0,class:"num-label",onPointerdown:P},S(e.label),33)):F("",!0),a("input",{value:u.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:c,onFocus:D[0]||(D[0]=p=>{d.value=!0,p.target.select()}),onBlur:f,onKeydown:k},null,40,lv),e.unit?(m(),b("span",iv,S(e.unit),1)):F("",!0)],10,sv))}},Ee=Te(ov,[["__scopeId","data-v-1f865afe"]]),rv={class:"color"},av=["title"],uv=["value"],cv=["value"],dv={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t;function l(i){let o=i.target.value.trim();if(!o||/^aucune$/i.test(o)){n.allowNone?s("update:modelValue",""):i.target.value=n.modelValue;return}o.startsWith("#")||(o="#"+o),/^#[0-9a-f]{3}$/i.test(o)&&(o="#"+[...o.slice(1)].map(r=>r+r).join("")),/^#[0-9a-f]{6}$/i.test(o)?s("update:modelValue",o.toLowerCase()):i.target.value=n.modelValue||"Aucune"}return(i,o)=>(m(),b("div",rv,[a("label",{class:pe(["swatch",{none:!e.modelValue}]),title:e.modelValue||"Aucune couleur"},[a("span",{class:"chip",style:Le({background:e.modelValue||"transparent"})},null,4),a("input",{type:"color",value:e.modelValue||"#ffffff",onInput:o[0]||(o[0]=r=>s("update:modelValue",r.target.value))},null,40,uv)],10,av),a("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():"Aucune",spellcheck:"false",onChange:l,onKeydown:o[1]||(o[1]=rn(r=>r.target.blur(),["enter"]))},null,40,cv),e.allowNone&&e.modelValue?(m(),b("button",{key:0,type:"button",class:"icon-btn sm",title:"Aucune couleur",onClick:o[2]||(o[2]=r=>s("update:modelValue",""))},[g(R,{name:"x",size:13})])):F("",!0)]))}},Rn=Te(dv,[["__scopeId","data-v-b039492c"]]),fv={class:"sec-head"},pv={class:"sec-actions"},mv={class:"sec-body"},hv={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=le(!e.collapsed);return(s,l)=>(m(),b("section",{class:pe(["sec",{closed:!n.value}])},[a("header",fv,[a("button",{type:"button",class:"sec-toggle",onClick:l[0]||(l[0]=i=>n.value=!n.value)},[g(R,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),a("span",null,S(e.title),1)]),a("div",pv,[ss(s.$slots,"actions",{},void 0)])]),Me(a("div",mv,[ss(s.$slots,"default",{},void 0)],512),[[oo,n.value]])],2))}},Ge=Te(hv,[["__scopeId","data-v-b8f05396"]]),vv={class:"layers"},gv=["onDragstart","onDragover","onClick"],bv={class:"nm"},yv=["title","onClick"],wv=["title","onClick"],_v={key:0,class:"hint",style:{padding:"6px 2px"}},xv={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=K(()=>w.template.elements.map((f,k)=>({el:f,i:k})).reverse());function s(f,k){k.shiftKey||k.ctrlKey||k.metaKey?ku(f.id):w.ui.selected=[f.id]}let l=null;const i=le(null);function o(f,k){l=f,k.dataTransfer.effectAllowed="move",k.dataTransfer.setData("text/x-layer",String(f))}function r(f,k){if(l===null)return;const L=k.currentTarget.getBoundingClientRect();i.value=k.clientY<L.top+L.height/2?f:f+1}function u(){i.value=null}function d(){const f=n.value.length;if(l!==null&&i.value!==null){const k=f-1-l;let L=i.value;k<L&&(L-=1),L!==k&&mp(l,f-1-L)}l=null,u()}function c(){l=null,u()}return(f,k)=>(m(),Se(Ge,{title:`Calques (${n.value.length})`},{default:ye(()=>[a("ul",vv,[(m(!0),b(ne,null,ge(n.value,({el:L,i:P},M)=>(m(),b("li",{key:L.id,class:pe(["layer",{sel:$(w).ui.selected.includes(L.id),hidden:L.hidden,"drop-before":i.value===M,"drop-after":i.value===M+1&&M===n.value.length-1}]),draggable:"true",onDragstart:O=>o(P,O),onDragover:kt(O=>r(M,O),["prevent"]),onDrop:kt(d,["prevent"]),onDragend:c,onClick:O=>s(L,O)},[g(R,{name:t[L.type],size:13,class:"ti"},null,8,["name"]),a("span",bv,S($(zl)(L)),1),a("button",{class:pe(["icon-btn sm",{act:L.locked}]),title:L.locked?"Déverrouiller":"Verrouiller",onClick:kt(O=>L.locked=!L.locked,["stop"])},[g(R,{name:L.locked?"lock":"unlock",size:13},null,8,["name"])],10,yv),a("button",{class:pe(["icon-btn sm",{act:L.hidden}]),title:L.hidden?"Afficher":"Masquer",onClick:kt(O=>L.hidden=!L.hidden,["stop"])},[g(R,{name:L.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,wv)],42,gv))),128)),n.value.length?F("",!0):(m(),b("li",_v,"L'étiquette est vide."))])]),_:1},8,["title"]))}},kv=Te(xv,[["__scopeId","data-v-bdfc0843"]]),Cv={class:"eprops"},Sv={key:0,class:"empty"},Mv={class:"empty-ico"},Tv={class:"ehead"},$v={class:"eico"},Ev={class:"ename"},Pv={class:"row"},Av={class:"btn-group"},Lv=["title","onClick"],zv={class:"row"},Iv={class:"btn-group"},Ov=["disabled"],Rv=["disabled"],Dv={class:"g2"},Bv={class:"ehead"},Nv={class:"eico"},Vv={class:"ename"},qv=["title"],Fv={class:"hint"},jv={class:"quick"},Uv={class:"btn-group"},Hv=["title","onClick"],Kv={class:"btn-group"},Wv={class:"prow"},Gv=["label"],Jv=["value"],Qv={key:1,class:"prow"},Xv={class:"g2"},Yv={class:"row"},Zv=["value"],eg={class:"g2"},tg=["value"],ng={key:0,class:"g2"},sg={class:"row"},lg={class:"row"},ig={class:"grow"},og={key:1,class:"prow"},rg=["value"],ag={key:0,class:"row"},ug={class:"prow"},cg={class:"g2"},dg=["value"],fg={class:"prow"},pg={class:"prow"},mg={class:"prow"},hg={key:1,class:"hint"},vg={class:"prow"},gg={class:"g2"},bg={class:"g2"},yg={__name:"ElementProps",setup(e){const t=K(()=>xt.value),n=K(()=>t.value.length===1?t.value[0]:null),s=K(()=>n.value?.style),l=K(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),i=K(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),o={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},r=[{value:"contain",label:"Contenir",title:"Image entière, proportions gardées"},{value:"cover",label:"Remplir",title:"Remplit la zone, proportions gardées (rogne)"},{value:"stretch",label:"Étirer",title:"Remplit la zone en déformant"}],u=el.map(D=>({label:D.label,fields:D.fields.filter(p=>!p.kind||p.kind==="date"||p.kind==="free")})),d=[{value:"text",label:"Texte",icon:"text"},{value:"barcode",label:"Code-barres",icon:"barcode"},{value:"qr",label:"QR",icon:"qr"}],c=[{value:"left",icon:"textLeft",title:"Aligner à gauche"},{value:"center",icon:"textCenter",title:"Centrer"},{value:"right",icon:"textRight",title:"Aligner à droite"},{value:"justify",icon:"textJustify",title:"Justifier"}],f=[{value:"top",icon:"vTop",title:"En haut"},{value:"middle",icon:"vMiddle",title:"Au milieu"},{value:"bottom",icon:"vBottom",title:"En bas"}],k=[{value:"wrap",label:"Retour à la ligne"},{value:"nowrap",label:"Une ligne, tronquée"},{value:"shrink",label:"Réduire pour tenir (multiligne)"},{value:"shrinkLine",label:"Une ligne, réduite pour tenir"}],L=[{value:"solid",label:"Plein"},{value:"dashed",label:"Tirets"},{value:"dotted",label:"Points"}],P=[{m:"left",icon:"alignLeft",t:"Aligner à gauche"},{m:"hcenter",icon:"alignHCenter",t:"Centrer horizontalement"},{m:"right",icon:"alignRight",t:"Aligner à droite"},{m:"top",icon:"alignTop",t:"Aligner en haut"},{m:"vcenter",icon:"alignVCenter",t:"Centrer verticalement"},{m:"bottom",icon:"alignBottom",t:"Aligner en bas"}];function M(D){const p=n.value;if(p.type!==D){if(D==="barcode"&&(Object.assign(p.style,{font:"plex-mono",size:Math.min(p.style.size,6),align:"center",padding:0}),p.h=Math.max(p.h,8)),D==="qr"){const v=Math.max(8,Math.min(p.w,p.h,20));p.w=v,p.h=v,p.style.padding=0}D==="text"&&p.source===null&&(p.source="free"),p.type=D}}const O=K(()=>t.value.length>1?Nl(t.value):null);function V(D,p){const v=p-O.value[D];t.value.forEach(A=>{A.locked||(A[D]=Ie(A[D]+v))})}return(D,p)=>(m(),b("div",Cv,[t.value.length?n.value?(m(),b(ne,{key:2},[a("div",Bv,[a("span",Nv,[g(R,{name:o[n.value.type],size:15},null,8,["name"])]),a("div",Vv,[a("strong",{title:$(zl)(n.value)},S($(zl)(n.value)),9,qv),a("span",Fv,S({text:"Zone de texte",barcode:"Code-barres",qr:"QR code",line:"Ligne",rect:"Rectangle",image:"Image"}[n.value.type]),1)]),a("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:p[6]||(p[6]=(...v)=>$($s)&&$($s)(...v))},[g(R,{name:"copy",size:15})]),a("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:p[7]||(p[7]=(...v)=>$(Ts)&&$(Ts)(...v))},[g(R,{name:"trash",size:15})])]),a("div",jv,[a("div",Uv,[(m(),b(ne,null,ge(P,v=>a("button",{key:v.m,class:"icon-btn",title:v.t+" sur l'étiquette",onClick:A=>$(hr)(v.m)},[g(R,{name:v.icon,size:15},null,8,["name"])],8,Hv)),64))]),a("div",Kv,[a("button",{class:"icon-btn",title:"Premier plan",onClick:p[8]||(p[8]=v=>$(gr)("front"))},[g(R,{name:"front",size:15})]),a("button",{class:"icon-btn",title:"Arrière-plan",onClick:p[9]||(p[9]=v=>$(gr)("back"))},[g(R,{name:"back",size:15})])])]),l.value?(m(),Se(Ge,{key:0,title:"Contenu"},{default:ye(()=>[a("div",Wv,[p[47]||(p[47]=a("span",{class:"lbl"},"Source",-1)),Me(a("select",{"onUpdate:modelValue":p[10]||(p[10]=v=>n.value.source=v),class:"select"},[(m(!0),b(ne,null,ge($(u),v=>(m(),b("optgroup",{key:v.label,label:v.label},[(m(!0),b(ne,null,ge(v.fields,A=>(m(),b("option",{key:A.key,value:A.key},S(A.label),9,Jv))),128))],8,Gv))),128))],512),[[Ht,n.value.source]])]),n.value.source==="free"?Me((m(),b("textarea",{key:0,"onUpdate:modelValue":p[11]||(p[11]=v=>n.value.text=v),class:"textarea",rows:"2",placeholder:"Saisissez le texte"},null,512)),[[yt,n.value.text]]):F("",!0),n.value.type==="text"?(m(),b("div",Qv,[p[48]||(p[48]=a("span",{class:"lbl"},"Préfixe",-1)),Me(a("input",{"onUpdate:modelValue":p[12]||(p[12]=v=>n.value.prefix=v),class:"input",placeholder:"ex. « OA », « Dép. »",spellcheck:"false"},null,512),[[yt,n.value.prefix]])])):F("",!0),g(Pt,{"model-value":n.value.type,options:d,stretch:"",title:"Rendu","onUpdate:modelValue":M},null,8,["model-value"])]),_:1})):F("",!0),g(Ge,{title:"Position et taille"},{default:ye(()=>[a("div",Xv,[g(Ee,{modelValue:n.value.x,"onUpdate:modelValue":p[13]||(p[13]=v=>n.value.x=v),label:"X",unit:"mm",step:.5,title:"Position horizontale"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.y,"onUpdate:modelValue":p[14]||(p[14]=v=>n.value.y=v),label:"Y",unit:"mm",step:.5,title:"Position verticale"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.w,"onUpdate:modelValue":p[15]||(p[15]=v=>n.value.w=v),label:"L",unit:"mm",step:.5,min:.2,title:"Largeur"},null,8,["modelValue"]),g(Ee,{modelValue:n.value.h,"onUpdate:modelValue":p[16]||(p[16]=v=>n.value.h=v),label:"H",unit:"mm",step:.5,min:.2,title:"Hauteur"},null,8,["modelValue"])]),a("div",Yv,[g(cn,{modelValue:n.value.locked,"onUpdate:modelValue":p[17]||(p[17]=v=>n.value.locked=v)},{default:ye(()=>[...p[49]||(p[49]=[G("Verrouiller",-1)])]),_:1},8,["modelValue"]),p[51]||(p[51]=a("span",{class:"spacer"},null,-1)),g(cn,{modelValue:n.value.hidden,"onUpdate:modelValue":p[18]||(p[18]=v=>n.value.hidden=v)},{default:ye(()=>[...p[50]||(p[50]=[G("Masquer",-1)])]),_:1},8,["modelValue"])])]),_:1}),i.value?(m(),Se(Ge,{key:1,title:n.value.type==="barcode"?"Texte sous le code":"Typographie"},{default:ye(()=>[Me(a("select",{"onUpdate:modelValue":p[19]||(p[19]=v=>s.value.font=v),class:"select",title:"Police",style:Le({fontFamily:$(Tr).find(v=>v.id===s.value.font)?.css})},[(m(!0),b(ne,null,ge($(Tr),v=>(m(),b("option",{key:v.id,value:v.id},S(v.label),9,Zv))),128))],4),[[Ht,s.value.font]]),a("div",eg,[g(Ee,{modelValue:s.value.size,"onUpdate:modelValue":p[20]||(p[20]=v=>s.value.size=v),label:"Corps",unit:"pt",step:.5,min:2,max:400,decimals:2,title:"Taille en points"},null,8,["modelValue"]),Me(a("select",{"onUpdate:modelValue":p[21]||(p[21]=v=>s.value.weight=v),class:"select",title:"Graisse"},[(m(!0),b(ne,null,ge($(nv),v=>(m(),b("option",{key:v.value,value:v.value},S(v.label),9,tg))),128))],512),[[Ht,s.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(m(),b("div",ng,[g(Ee,{modelValue:s.value.lineHeight,"onUpdate:modelValue":p[22]||(p[22]=v=>s.value.lineHeight=v),label:"Interl.",step:.05,min:.6,max:3,title:"Interlignage (multiple du corps)"},null,8,["modelValue"]),g(Ee,{modelValue:s.value.letterSpacing,"onUpdate:modelValue":p[23]||(p[23]=v=>s.value.letterSpacing=v),label:"Appr.",unit:"pt",step:.1,min:-2,max:10,title:"Approche (espacement des lettres)"},null,8,["modelValue"])])):F("",!0),a("div",sg,[g(Pt,{modelValue:s.value.align,"onUpdate:modelValue":p[24]||(p[24]=v=>s.value.align=v),options:n.value.type==="text"?c:c.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(m(),Se(Pt,{key:0,modelValue:s.value.valign,"onUpdate:modelValue":p[25]||(p[25]=v=>s.value.valign=v),options:f,"icon-only":""},null,8,["modelValue"])):F("",!0)]),a("div",lg,[a("button",{class:pe(["icon-btn",{on:s.value.italic}]),title:"Italique",onClick:p[26]||(p[26]=v=>s.value.italic=!s.value.italic)},[g(R,{name:"italic",size:15})],2),n.value.type==="text"?(m(),b("button",{key:0,class:pe(["icon-btn",{on:s.value.uppercase}]),title:"Majuscules",onClick:p[27]||(p[27]=v=>s.value.uppercase=!s.value.uppercase)},[g(R,{name:"caseUpper",size:15})],2)):F("",!0),a("div",ig,[g(Rn,{modelValue:s.value.color,"onUpdate:modelValue":p[28]||(p[28]=v=>s.value.color=v)},null,8,["modelValue"])])]),n.value.type==="text"?(m(),b("div",og,[p[52]||(p[52]=a("span",{class:"lbl"},"Débordement",-1)),Me(a("select",{"onUpdate:modelValue":p[29]||(p[29]=v=>s.value.fit=v),class:"select"},[(m(),b(ne,null,ge(k,v=>a("option",{key:v.value,value:v.value},S(v.label),9,rg)),64))],512),[[Ht,s.value.fit]])])):F("",!0)]),_:1},8,["title"])):F("",!0),n.value.type==="barcode"||n.value.type==="qr"?(m(),Se(Ge,{key:2,title:"Code"},{default:ye(()=>[n.value.type==="barcode"?(m(),b("div",ag,[g(cn,{modelValue:n.value.code.showText,"onUpdate:modelValue":p[30]||(p[30]=v=>n.value.code.showText=v)},{default:ye(()=>[...p[53]||(p[53]=[G("Afficher la valeur sous le code",-1)])]),_:1},8,["modelValue"])])):F("",!0),a("div",ug,[p[54]||(p[54]=a("span",{class:"lbl"},"Couleur",-1)),g(Rn,{modelValue:s.value.color,"onUpdate:modelValue":p[31]||(p[31]=v=>s.value.color=v)},null,8,["modelValue"])]),p[55]||(p[55]=a("p",{class:"hint"},"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",-1))]),_:1})):F("",!0),n.value.type==="line"||n.value.type==="rect"?(m(),Se(Ge,{key:3,title:"Trait"},{default:ye(()=>[a("div",cg,[g(Ee,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":p[32]||(p[32]=v=>n.value.shape.strokeWidth=v),label:"Ép.",unit:"mm",step:.05,min:0,max:20,title:"Épaisseur du trait"},null,8,["modelValue"]),Me(a("select",{"onUpdate:modelValue":p[33]||(p[33]=v=>n.value.shape.dash=v),class:"select",title:"Style du trait"},[(m(),b(ne,null,ge(L,v=>a("option",{key:v.value,value:v.value},S(v.label),9,dg)),64))],512),[[Ht,n.value.shape.dash]])]),a("div",fg,[p[56]||(p[56]=a("span",{class:"lbl"},"Couleur",-1)),g(Rn,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":p[34]||(p[34]=v=>n.value.shape.strokeColor=v)},null,8,["modelValue"])]),n.value.type==="rect"?(m(),b(ne,{key:0},[a("div",pg,[p[57]||(p[57]=a("span",{class:"lbl"},"Fond",-1)),g(Rn,{modelValue:n.value.shape.fill,"onUpdate:modelValue":p[35]||(p[35]=v=>n.value.shape.fill=v),"allow-none":""},null,8,["modelValue"])]),a("div",mg,[p[58]||(p[58]=a("span",{class:"lbl"},"Coins",-1)),g(Ee,{modelValue:s.value.radius,"onUpdate:modelValue":p[36]||(p[36]=v=>s.value.radius=v),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):F("",!0),n.value.type==="line"?(m(),b("p",hg,"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.")):F("",!0)]),_:1})):F("",!0),n.value.type==="image"?(m(),Se(Ge,{key:4,title:"Image"},{default:ye(()=>[g(Pt,{modelValue:n.value.fit,"onUpdate:modelValue":p[37]||(p[37]=v=>n.value.fit=v),options:r,stretch:"",title:"Ajustement"},null,8,["modelValue"])]),_:1})):F("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(m(),Se(Ge,{key:5,title:"Zone"},{default:ye(()=>[a("div",vg,[p[59]||(p[59]=a("span",{class:"lbl"},"Fond",-1)),g(Rn,{modelValue:s.value.bg,"onUpdate:modelValue":p[38]||(p[38]=v=>s.value.bg=v),"allow-none":""},null,8,["modelValue"])]),a("div",gg,[g(Ee,{modelValue:s.value.padding,"onUpdate:modelValue":p[39]||(p[39]=v=>s.value.padding=v),label:"Marge",unit:"mm",step:.1,min:0,max:50,title:"Marge intérieure"},null,8,["modelValue"]),g(Ee,{modelValue:s.value.radius,"onUpdate:modelValue":p[40]||(p[40]=v=>s.value.radius=v),label:"Coins",unit:"mm",step:.5,min:0,title:"Rayon des coins"},null,8,["modelValue"])]),a("div",bg,[g(Ee,{modelValue:s.value.borderWidth,"onUpdate:modelValue":p[41]||(p[41]=v=>s.value.borderWidth=v),label:"Bord.",unit:"mm",step:.05,min:0,max:10,title:"Épaisseur de la bordure"},null,8,["modelValue"]),g(Rn,{modelValue:s.value.borderColor,"onUpdate:modelValue":p[42]||(p[42]=v=>s.value.borderColor=v)},null,8,["modelValue"])])]),_:1})):F("",!0)],64)):(m(),b(ne,{key:1},[a("div",Tv,[a("span",$v,[g(R,{name:"layers",size:15})]),a("div",Ev,[a("strong",null,S(t.value.length)+" éléments",1),p[45]||(p[45]=a("span",{class:"hint"},"Sélection multiple",-1))]),a("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:p[0]||(p[0]=(...v)=>$($s)&&$($s)(...v))},[g(R,{name:"copy",size:15})]),a("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:p[1]||(p[1]=(...v)=>$(Ts)&&$(Ts)(...v))},[g(R,{name:"trash",size:15})])]),g(Ge,{title:"Aligner et répartir"},{default:ye(()=>[a("div",Pv,[a("div",Av,[(m(),b(ne,null,ge(P,v=>a("button",{key:v.m,class:"icon-btn",title:v.t,onClick:A=>$(hr)(v.m)},[g(R,{name:v.icon,size:15},null,8,["name"])],8,Lv)),64))])]),a("div",zv,[a("div",Iv,[a("button",{class:"icon-btn",title:"Répartir horizontalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:p[2]||(p[2]=v=>$(vr)("x"))},[g(R,{name:"distributeH",size:15})],8,Ov),a("button",{class:"icon-btn",title:"Répartir verticalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:p[3]||(p[3]=v=>$(vr)("y"))},[g(R,{name:"distributeV",size:15})],8,Rv)]),p[46]||(p[46]=a("span",{class:"hint"},"Alignement sur l'emprise de la sélection",-1))])]),_:1}),g(Ge,{title:"Position"},{default:ye(()=>[a("div",Dv,[g(Ee,{label:"X",unit:"mm","model-value":$(Ie)(O.value.x),"onUpdate:modelValue":p[4]||(p[4]=v=>V("x",v))},null,8,["model-value"]),g(Ee,{label:"Y",unit:"mm","model-value":$(Ie)(O.value.y),"onUpdate:modelValue":p[5]||(p[5]=v=>V("y",v))},null,8,["model-value"])])]),_:1})],64)):(m(),b("div",Sv,[a("div",Mv,[g(R,{name:"cursor",size:20})]),p[43]||(p[43]=a("div",{class:"empty-t"},"Aucun élément sélectionné",-1)),p[44]||(p[44]=a("div",{class:"hint"},[G("Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs. "),a("span",{class:"kbd"},"Ctrl A"),G(" sélectionne tout.")],-1))])),g(kv)]))}},wg=Te(yg,[["__scopeId","data-v-cef2c58f"]]),_g={class:"prow"},xg={class:"prow"},kg=["value"],Cg={value:"",disabled:""},Sg=["value"],Mg={class:"size-row"},Tg={class:"hint"},$g={class:"prow"},Eg={class:"prow"},Pg={class:"prow"},Ag={key:0,class:"note warn"},Lg={key:1,class:"hint"},zg={__name:"LabelProps",setup(e){const t=K(()=>w.template.label),n=K(()=>hl.find(r=>Math.abs(r.w-t.value.width)<.01&&Math.abs(r.h-t.value.height)<.01)?.id||""),s=K(()=>hl.find(r=>Math.abs(r.h-t.value.width)<.01&&Math.abs(r.w-t.value.height)<.01));function l(r){const u=hl.find(d=>d.id===r);u&&br(u.w,u.h)}function i(){br(t.value.height,t.value.width)}const o=K(()=>{const r=t.value.safety;return w.template.elements.filter(u=>!u.hidden&&(u.x<r-.01||u.y<r-.01||u.x+u.w>t.value.width-r+.01||u.y+u.h>t.value.height-r+.01)).length});return(r,u)=>(m(),b("div",null,[g(Ge,{title:"Modèle"},{default:ye(()=>[a("div",_g,[u[9]||(u[9]=a("span",{class:"lbl"},"Nom",-1)),Me(a("input",{"onUpdate:modelValue":u[0]||(u[0]=d=>$(w).template.name=d),class:"input",spellcheck:"false"},null,512),[[yt,$(w).template.name]])])]),_:1}),g(Ge,{title:"Format de l'étiquette"},{default:ye(()=>[a("div",xg,[u[10]||(u[10]=a("span",{class:"lbl"},"Prédéfini",-1)),a("select",{class:"select",value:n.value,onChange:u[1]||(u[1]=d=>l(d.target.value))},[a("option",Cg,S(s.value?s.value.label+" (pivoté)":"Personnalisé"),1),(m(!0),b(ne,null,ge($(hl),d=>(m(),b("option",{key:d.id,value:d.id},S(d.label),9,Sg))),128))],40,kg)]),a("div",Mg,[g(Ee,{"model-value":t.value.width,label:"L",unit:"mm",step:1,min:$(Ci),max:$(Si),title:"Largeur","onUpdate:modelValue":u[2]||(u[2]=d=>t.value.width=d)},null,8,["model-value","min","max"]),a("button",{class:"icon-btn",title:"Permuter largeur et hauteur",onClick:i},[g(R,{name:"swap",size:15})]),g(Ee,{"model-value":t.value.height,label:"H",unit:"mm",step:1,min:$(Ci),max:$(Si),title:"Hauteur","onUpdate:modelValue":u[3]||(u[3]=d=>t.value.height=d)},null,8,["model-value","min","max"])]),a("p",Tg,"De "+S($(Ci))+" à "+S($(Si))+" mm (pleine page A3).",1)]),_:1}),g(Ge,{title:"Apparence"},{default:ye(()=>[a("div",$g,[u[11]||(u[11]=a("span",{class:"lbl"},"Fond",-1)),g(Rn,{modelValue:t.value.bg,"onUpdate:modelValue":u[4]||(u[4]=d=>t.value.bg=d)},null,8,["modelValue"])]),a("div",Eg,[u[12]||(u[12]=a("span",{class:"lbl"},"Coins arrondis",-1)),g(Ee,{modelValue:t.value.radius,"onUpdate:modelValue":u[5]||(u[5]=d=>t.value.radius=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(cn,{modelValue:t.value.showCut,"onUpdate:modelValue":u[6]||(u[6]=d=>t.value.showCut=d)},{default:ye(()=>[...u[13]||(u[13]=[G("Afficher la bordure de coupe",-1)])]),_:1},8,["modelValue"])]),_:1}),g(Ge,{title:"Marge de sécurité"},{default:ye(()=>[a("div",Pg,[u[14]||(u[14]=a("span",{class:"lbl"},"Marge",-1)),g(Ee,{modelValue:t.value.safety,"onUpdate:modelValue":u[7]||(u[7]=d=>t.value.safety=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(cn,{modelValue:t.value.showSafety,"onUpdate:modelValue":u[8]||(u[8]=d=>t.value.showSafety=d)},{default:ye(()=>[...u[15]||(u[15]=[G("Afficher la marge (pointillés)",-1)])]),_:1},8,["modelValue"]),o.value?(m(),b("div",Ag,[g(R,{name:"warning",size:14}),a("span",null,S(o.value)+" élément"+S(o.value>1?"s dépassent":" dépasse")+" la marge de sécurité ; le massicotage risque de "+S(o.value>1?"les":"le")+" rogner.",1)])):(m(),b("p",Lg,"Zone intérieure où le contenu est à l'abri des tolérances de découpe."))]),_:1})]))}},Ig=Te(zg,[["__scopeId","data-v-af31527d"]]),Og={key:0,class:"g2"},Rg={class:"g2"},Dg={class:"g2"},Bg={class:"g2"},Ng={class:"summary"},Vg={class:"big"},qg={class:"hint"},Fg={key:0,class:"note warn"},jg={key:1,class:"note warn"},Ug={class:"g2"},Hg={class:"row"},Kg={class:"recs"},Wg={class:"rec"},Gg=["checked","onChange"],Jg={class:"rnum"},Qg=["title"],Xg={class:"rid"},Yg={class:"hint"},Zg={class:"print-box"},e0={class:"totals"},t0=["disabled"],n0={__name:"SheetProps",setup(e){const t=K(()=>w.template.sheet),n=K(()=>w.template.label),s=K(()=>an(t.value,n.value)),l=K(()=>nl(s.value,t.value,Ue)),i=K(()=>l.value.reduce((P,M)=>P+M.count,0)),o=K(()=>nu(t.value,Ue)),r=[...wo.map(P=>({value:P.id,label:P.id})),{value:"custom",label:"Perso."}],u=[{value:"portrait",label:"Portrait",icon:"portrait"},{value:"landscape",label:"Paysage",icon:"landscape"}],d=[{value:"successive",label:"À la suite",title:"Enregistrements successifs, chacun répété selon le nombre de copies"},{value:"page",label:"Une planche par enreg.",title:"Chaque enregistrement remplit une planche entière"}];function c(P){P&&(t.value.cols=Math.max(1,s.value.cols),t.value.rows=Math.max(1,s.value.rows)),t.value.force=P}function f(){const P=s.value.paper,M=t.value.margins,O=s.value.usedW,V=s.value.usedH;M.left=M.right=Ie(Math.max(0,(P.w-O)/2)),M.top=M.bottom=Ie(Math.max(0,(P.h-V)/2))}function k(P){const M=new Set(o.value);M.has(P)?M.delete(P):M.add(P);const O=Ue.map((V,D)=>D).filter(V=>M.has(V));t.value.records=O.length===Ue.length?null:O}function L(P){t.value.records=P?null:[]}return(P,M)=>(m(),b("div",null,[g(Ge,{title:"Papier"},{default:ye(()=>[g(Pt,{modelValue:t.value.paper,"onUpdate:modelValue":M[0]||(M[0]=O=>t.value.paper=O),options:r,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(m(),b("div",Og,[g(Ee,{modelValue:t.value.custom.w,"onUpdate:modelValue":M[1]||(M[1]=O=>t.value.custom.w=O),label:"L",unit:"mm",step:1,min:20,max:1e3,title:"Largeur du papier"},null,8,["modelValue"]),g(Ee,{modelValue:t.value.custom.h,"onUpdate:modelValue":M[2]||(M[2]=O=>t.value.custom.h=O),label:"H",unit:"mm",step:1,min:20,max:1e3,title:"Hauteur du papier"},null,8,["modelValue"])])):F("",!0),g(Pt,{modelValue:t.value.orientation,"onUpdate:modelValue":M[3]||(M[3]=O=>t.value.orientation=O),options:u,stretch:""},null,8,["modelValue"]),g(cn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":M[4]||(M[4]=O=>t.value.allowPaperChange=O),title:"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3"},{default:ye(()=>[...M[19]||(M[19]=[G("Laisser choisir le papier à l'impression",-1)])]),_:1},8,["modelValue"])]),_:1}),g(Ge,{title:"Marges de la planche"},{default:ye(()=>[a("div",Rg,[g(Ee,{modelValue:t.value.margins.top,"onUpdate:modelValue":M[5]||(M[5]=O=>t.value.margins.top=O),label:"Haut",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":M[6]||(M[6]=O=>t.value.margins.bottom=O),label:"Bas",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.left,"onUpdate:modelValue":M[7]||(M[7]=O=>t.value.margins.left=O),label:"Gauche",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Ee,{modelValue:t.value.margins.right,"onUpdate:modelValue":M[8]||(M[8]=O=>t.value.margins.right=O),label:"Droite",unit:"mm",step:.5,min:0},null,8,["modelValue"])]),a("button",{class:"btn ghost small",title:"Répartir les marges pour centrer la grille d'étiquettes",onClick:f},[g(R,{name:"center",size:14}),M[20]||(M[20]=G(" Centrer la grille sur la page ",-1))])]),_:1}),g(Ge,{title:"Espacements"},{default:ye(()=>[a("div",Dg,[g(Ee,{modelValue:t.value.gap.h,"onUpdate:modelValue":M[9]||(M[9]=O=>t.value.gap.h=O),label:"Horiz.",unit:"mm",step:.5,min:0,title:"Espace entre colonnes"},null,8,["modelValue"]),g(Ee,{modelValue:t.value.gap.v,"onUpdate:modelValue":M[10]||(M[10]=O=>t.value.gap.v=O),label:"Vert.",unit:"mm",step:.5,min:0,title:"Espace entre lignes"},null,8,["modelValue"])])]),_:1}),g(Ge,{title:"Grille"},{default:ye(()=>[g(cn,{"model-value":t.value.force,"onUpdate:modelValue":c},{default:ye(()=>[...M[21]||(M[21]=[G("Forcer le nombre de colonnes et de lignes",-1)])]),_:1},8,["model-value"]),a("div",Bg,[g(Ee,{"model-value":t.value.force?t.value.cols:s.value.autoCols,label:"Col.",step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":M[11]||(M[11]=O=>t.value.cols=O)},null,8,["model-value","disabled"]),g(Ee,{"model-value":t.value.force?t.value.rows:s.value.autoRows,label:"Lignes",step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":M[12]||(M[12]=O=>t.value.rows=O)},null,8,["model-value","disabled"])]),a("div",Ng,[a("div",Vg,[G(S(s.value.cols)+" × "+S(s.value.rows)+" ",1),a("span",null,"= "+S(s.value.perPage)+" étiquettes par planche",1)]),a("div",qg,[G(" Emprise "+S($(Qe)(s.value.usedW,1))+" × "+S($(Qe)(s.value.usedH,1))+" mm sur "+S($(Qe)(s.value.availW,1))+" × "+S($(Qe)(s.value.availH,1))+" mm utiles ",1),t.value.force?F("",!0):(m(),b(ne,{key:0},[G(" · calcul automatique")],64))])]),s.value.overflowX||s.value.overflowY||s.value.outsidePaper?(m(),b("div",Fg,[g(R,{name:"warning",size:14}),a("span",null,[s.value.outsidePaper?(m(),b(ne,{key:0},[G("Des étiquettes sortent du papier (en rouge dans l'aperçu).")],64)):(m(),b(ne,{key:1},[G("La grille déborde des marges"+S(s.value.overflowX?" en largeur":"")+S(s.value.overflowX&&s.value.overflowY?" et":"")+S(s.value.overflowY?" en hauteur":"")+".",1)],64)),M[22]||(M[22]=G(" Réduisez la grille, les marges ou l'espacement. ",-1))])])):s.value.perPage?F("",!0):(m(),b("div",jg,[g(R,{name:"warning",size:14}),M[23]||(M[23]=a("span",null,"Aucune étiquette ne tient dans la zone utile.",-1))]))]),_:1}),g(Ge,{title:"Remplissage"},{default:ye(()=>[g(Pt,{modelValue:t.value.fill,"onUpdate:modelValue":M[13]||(M[13]=O=>t.value.fill=O),options:d,stretch:""},null,8,["modelValue"]),a("div",Ug,[g(Ee,{modelValue:t.value.copies,"onUpdate:modelValue":M[14]||(M[14]=O=>t.value.copies=O),label:"Copies",step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:"Nombre d'étiquettes par enregistrement"},null,8,["modelValue","disabled"]),g(Ee,{"model-value":t.value.start+1,label:"1re case",step:1,min:1,max:Math.max(1,s.value.perPage),decimals:0,title:"Première case libre sur une planche entamée","onUpdate:modelValue":M[15]||(M[15]=O=>t.value.start=O-1)},null,8,["model-value","max"])]),M[24]||(M[24]=a("p",{class:"hint"}," Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges. ",-1))]),_:1}),g(Ge,{title:`Enregistrements (${o.value.length}/${$(Ue).length})`},{default:ye(()=>[a("div",Hg,[a("button",{class:"btn ghost small",onClick:M[16]||(M[16]=O=>L(!0))},"Tous"),a("button",{class:"btn ghost small",onClick:M[17]||(M[17]=O=>L(!1))},"Aucun")]),a("ul",Kg,[(m(!0),b(ne,null,ge($(Ue),(O,V)=>(m(),b("li",{key:V},[a("label",Wg,[a("input",{type:"checkbox",checked:o.value.includes(V),onChange:D=>k(V)},null,40,Gg),a("span",Jg,S(V+1),1),a("span",{class:"rtxt",title:$(Ha)(O)},[a("span",Xg,S(O.ct_id),1),a("span",Yg,S(O.op_nom)+" · "+S(O.mo_categorie),1)],8,Qg)])]))),128))])]),_:1},8,["title"]),a("div",Zg,[a("div",e0,[a("strong",null,S(i.value),1),G(" étiquette"+S(i.value>1?"s":"")+" sur ",1),a("strong",null,S(l.value.length),1),G(" planche"+S(l.value.length>1?"s":""),1)]),a("button",{class:"btn primary",disabled:!i.value,onClick:M[18]||(M[18]=(...O)=>$(Js)&&$(Js)(...O))},[g(R,{name:"print",size:15}),M[25]||(M[25]=G(" Imprimer la planche",-1))],8,t0),M[26]||(M[26]=a("p",{class:"hint"},"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.",-1))])]))}},s0=Te(n0,[["__scopeId","data-v-50d64bff"]]),l0={class:"props"},i0={class:"tabs",role:"tablist"},o0=["aria-selected","onClick"],r0={key:0,class:"badge"},a0={class:"body scroll"},u0={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:"Élément",icon:"cursor"},{id:"label",label:"Étiquette",icon:"label"},{id:"sheet",label:"Planche",icon:"sheet"}],n=K(()=>w.ui.selected.length);return(s,l)=>(m(),b("aside",l0,[a("nav",i0,[(m(),b(ne,null,ge(t,i=>a("button",{key:i.id,role:"tab","aria-selected":$(w).ui.panelTab===i.id,class:pe({on:$(w).ui.panelTab===i.id}),onClick:o=>$(w).ui.panelTab=i.id},[g(R,{name:i.icon,size:14},null,8,["name"]),a("span",null,S(i.label),1),i.id==="element"&&n.value?(m(),b("span",r0,S(n.value),1)):F("",!0)],10,o0)),64)),a("button",{class:"icon-btn sm close",title:"Replier le panneau",onClick:l[0]||(l[0]=i=>$(w).ui.panelOpen=!1)},[g(R,{name:"chevronRight",size:14})])]),a("div",a0,[$(w).ui.panelTab==="element"?(m(),Se(wg,{key:0})):$(w).ui.panelTab==="label"?(m(),Se(Ig,{key:1})):(m(),Se(s0,{key:2}))])]))}},c0=Te(u0,[["__scopeId","data-v-fba69c15"]]),d0={class:"app"},f0={key:0,class:"unknown"},p0={class:"main"},m0={class:"work"},h0={class:"center"},v0={__name:"EditorScreen",setup(e){const t=K(()=>de?$f(w.template):[]);rr(()=>!ji.value||window.confirm("Le modèle a des modifications non enregistrées. Fermer quand même ?")),Mt(()=>rr(null));const n=r=>{const u=r.target;return u&&(u.tagName==="INPUT"||u.tagName==="TEXTAREA"||u.tagName==="SELECT"||u.isContentEditable)},s=le(null);function l(r){const u=r.ctrlKey||r.metaKey,d=r.key.length===1?r.key.toLowerCase():r.key;if(u&&d==="s"){s.value?.onKey(r);return}if(u&&d==="p"){r.preventDefault(),Js();return}if(n(r))return;if(u&&d==="z"){r.preventDefault(),r.shiftKey?Bl():Fi();return}if(u&&d==="y"){r.preventDefault(),Bl();return}if(u&&(d==="0"||r.code==="Digit0"||r.code==="Numpad0")){r.preventDefault(),gn.fit?.();return}if(u&&(d==="1"||r.code==="Digit1"||r.code==="Numpad1")){r.preventDefault(),gn.actual?.();return}if(u&&(d==="="||d==="+"||r.code==="NumpadAdd")){r.preventDefault(),gn.zoomIn?.();return}if(u&&(d==="-"||r.code==="NumpadSubtract")){r.preventDefault(),gn.zoomOut?.();return}if(d===" "){r.preventDefault(),w.ui.spaceDown=!0;return}if(w.ui.view!=="label")return;if(u&&d==="d"){r.preventDefault(),$s();return}if(u&&d==="a"){r.preventDefault(),ap();return}if(d==="Delete"||d==="Backspace"){w.ui.selected.length&&(r.preventDefault(),Ts());return}if(d==="Escape"){w.ui.selected=[];return}const c=r.shiftKey?5:.5,f={ArrowLeft:[-c,0],ArrowRight:[c,0],ArrowUp:[0,-c],ArrowDown:[0,c]};f[d]&&w.ui.selected.length&&(r.preventDefault(),pp(...f[d]))}function i(r){r.key===" "&&(w.ui.spaceDown=!1)}function o(){w.ui.spaceDown=!1}return wt(()=>{window.addEventListener("keydown",l),window.addEventListener("keyup",i),window.addEventListener("blur",o)}),Mt(()=>{window.removeEventListener("keydown",l),window.removeEventListener("keyup",i),window.removeEventListener("blur",o)}),Fe(()=>w.ui.selected.length,(r,u)=>{r&&!u&&w.ui.view==="label"&&(w.ui.panelTab="element")}),(r,u)=>(m(),b("div",d0,[g(Wh,{ref_key:"toolbar",ref:s},null,512),t.value.length?(m(),b("div",f0,[g(R,{name:"warning",size:14}),G(" Champs inconnus dans ce modèle, imprimés vides : "+S(t.value.join(", "))+". Remplacez-les par des champs de la palette.",1)])):F("",!0),a("div",p0,[g(x1),a("div",m0,[a("div",h0,[$(w).ui.view==="label"?(m(),Se(V1,{key:0})):(m(),Se(tv,{key:1}))]),$(w).ui.panelOpen?(m(),Se(c0,{key:0})):(m(),b("button",{key:1,class:"reopen",title:"Afficher les propriétés",onClick:u[0]||(u[0]=d=>$(w).ui.panelOpen=!0)},[g(R,{name:"chevronLeft",size:14}),u[1]||(u[1]=a("span",null,"Propriétés",-1))]))])])]))}},g0=Te(v0,[["__scopeId","data-v-4ded1741"]]),b0={class:"pscreen"},y0={class:"ctxbar"},w0=["title"],_0={class:"ctitle"},x0={class:"ccount"},k0={class:"scroll"},C0={key:0,class:"wrap"},S0={class:"head"},M0={key:0,class:"note warn"},T0={key:1,class:"empty"},$0={key:0},E0={key:1},P0={key:1,class:"wrap step2"},A0={class:"preview"},L0={class:"side"},z0={class:"model"},I0={class:"mthumb"},O0={class:"mname"},R0={class:"msub"},D0={class:"field"},B0={class:"stepper"},N0=["disabled"],V0=["disabled"],q0={key:0,class:"field col"},F0={class:"field col"},j0=["title","onClick"],U0={class:"hint"},H0={key:1,class:"note warn"},K0={key:2,class:"note"},W0={key:3,class:"note warn"},G0={class:"summary"},J0=["disabled"],Q0=["disabled"],X0={class:"hint center"},$r="labelstudio.print.last",Y0={__name:"PrintScreen",setup(e){const t=K(()=>Pu()),n=K(()=>t.value.records),s=le(null),l=K(()=>De.templateId&&De.templateId!=="fichier"?st(De.templateId):null),i=K(()=>(De.templateId==="fichier"?s.value:l.value?.template)||null),o=K(()=>De.templateId==="fichier"?"file":l.value?.scope);Fe(i,X=>{X&&pu(X)},{immediate:!0});const r=K(()=>{const X=i.value?.types;return de&&X?.length?n.value.filter(se=>X.includes(se._type)):n.value}),u=K(()=>n.value.length-r.value.length);function d(X){X.id&&st(X.id)?(localStorage.setItem($r,X.id),jt("print",X.id)):(s.value=X,jt("print","fichier"))}const c=le(1),f=le(!1),k=le(0),L=le(null);Fe(i,X=>{c.value=1,f.value=!1,k.value=0,L.value=X?.sheet.paper||null});const P=K(()=>{const X=i.value;return X?{...X.sheet,paper:X.sheet.allowPaperChange&&L.value?L.value:X.sheet.paper,copies:c.value,start:f.value?k.value:0,fill:"successive",records:null}:null}),M=K(()=>i.value?an(P.value,i.value.label):null),O=K(()=>i.value?nl(M.value,P.value,r.value):[]),V=K(()=>O.value.reduce((X,se)=>X+se.count,0)),D=K(()=>wo.map(X=>({value:X.id,label:X.id}))),p=X=>an({...i.value.sheet,paper:X},i.value.label).perPage>0,v=le(""),A=le(null);async function _(X){if(!(!V.value||v.value)){v.value=X?"pdf":"print",A.value=null;try{const se=await mo({template:i.value,templateId:l.value?.serverId??null,revision:l.value?.revision??null,sheet:P.value,records:r.value,table:t.value.table,sel:t.value.sel??null,context:o.value==="file"?"file":t.value.kind,device:"desktop",download:X,onProgress:_e=>{A.value=_e}});se.engine==="server"&&qe(`PDF prêt : ${Q(se.labels,"étiquette")}, ${Q(se.pages,"page")}`)}catch(se){console.error(se),qe(se.message||"L'impression a échoué","error")}finally{v.value="",A.value=null}}}const y=()=>_(!1),x=()=>_(!0),E=K(()=>{const X=A.value;return X?X.status==="queued"?X.queuePosition?`En attente (${X.queuePosition})…`:"En attente…":`Production du PDF… ${X.progress||0} %`:"Préparation…"}),N=K(()=>su(O.value.length)==="browser"),Y=X=>{(X.ctrlKey||X.metaKey)&&X.key.toLowerCase()==="p"&&i.value&&(X.preventDefault(),y())};wt(()=>window.addEventListener("keydown",Y)),Mt(()=>window.removeEventListener("keydown",Y));function q(){ds(i.value,{asNew:o.value==="file"}),jt("editor")}async function ae(){await Mu(t.value.table||null),jt("editor")}const we=localStorage.getItem($r),Ke=K(()=>!Be.items.some(X=>!de||!X.table||!t.value.table||X.table===t.value.table)),Ae=K(()=>Object.keys(t.value.types||{}).join(", "));function ie(){de&&(t.value.returnUrl?Pf(t.value.returnUrl):tl())}const Q=(X,se)=>`${X} ${se}${X>1?"s":""}`;return(X,se)=>(m(),b("div",b0,[a("div",y0,[a("button",{class:"back",title:$(de)?t.value.back:t.value.back+" (simulation)",onClick:ie},[g(R,{name:"arrowLeft",size:15}),G(S(t.value.back),1)],8,w0),se[10]||(se[10]=a("span",{class:"vsep"},null,-1)),a("span",{class:pe(["kind",t.value.kind])},[g(R,{name:t.value.kind==="set"?"layers":"search",size:13},null,8,["name"]),G(S(t.value.kindLabel),1)],2),a("span",_0,S(t.value.title),1),a("span",x0,"· "+S(Q(r.value.length,t.value.kind==="set"?"fiche":"résultat")),1),se[11]||(se[11]=a("span",{class:"spacer"},null,-1)),$(Xn)()?(m(),b("button",{key:0,class:"link",title:"Créer ou modifier des modèles d'étiquettes",onClick:se[0]||(se[0]=_e=>$(jt)("editor"))},[g(R,{name:"edit",size:14}),se[9]||(se[9]=G("Éditeur de modèles",-1))])):F("",!0),g(zu)]),a("main",k0,[i.value?(m(),b("div",P0,[a("div",A0,[g(Au,{template:i.value,sheet:P.value,records:r.value,pickable:f.value,onStart:se[1]||(se[1]=_e=>k.value=_e)},null,8,["template","sheet","records","pickable"])]),a("aside",L0,[a("button",{class:"change",onClick:se[2]||(se[2]=_e=>$(jt)("print"))},[g(R,{name:"chevronLeft",size:14}),se[15]||(se[15]=G("Changer de modèle",-1))]),a("div",z0,[a("div",I0,[g(Qs,{template:i.value,record:r.value[0],"max-w":250,"max-h":120},null,8,["template","record"])]),a("div",O0,[G(S(i.value.name)+" ",1),a("span",{class:pe(["badge","b-"+o.value])},S($(jn)[o.value]?.badge),3)]),a("div",R0,"Étiquette "+S($(Qe)(i.value.label.width,1))+" × "+S($(Qe)(i.value.label.height,1))+" mm · "+S(M.value.perPage)+" par planche "+S(P.value.paper),1)]),a("div",D0,[se[16]||(se[16]=a("span",{class:"flabel"},"Copies par fiche",-1)),a("div",B0,[a("button",{disabled:c.value<=1,title:"Moins",onClick:se[3]||(se[3]=_e=>c.value--)},[g(R,{name:"minus",size:15})],8,N0),Me(a("input",{"onUpdate:modelValue":se[4]||(se[4]=_e=>c.value=_e),inputmode:"numeric",onChange:se[5]||(se[5]=_e=>c.value=Math.min(99,Math.max(1,Math.round(c.value)||1)))},null,544),[[yt,c.value,void 0,{number:!0}]]),a("button",{disabled:c.value>=99,title:"Plus",onClick:se[6]||(se[6]=_e=>c.value++)},[g(R,{name:"plus",size:15})],8,V0)])]),i.value.sheet.allowPaperChange?(m(),b("div",q0,[se[17]||(se[17]=a("span",{class:"flabel"},"Papier",-1)),g(Pt,{modelValue:L.value,"onUpdate:modelValue":se[7]||(se[7]=_e=>L.value=_e),options:D.value.filter(_e=>p(_e.value)),stretch:""},null,8,["modelValue","options"])])):F("",!0),a("div",F0,[g(cn,{modelValue:f.value,"onUpdate:modelValue":se[8]||(se[8]=_e=>f.value=_e)},{default:ye(()=>[...se[18]||(se[18]=[G("Ma planche est déjà entamée",-1)])]),_:1},8,["modelValue"]),f.value?(m(),b(ne,{key:0},[se[20]||(se[20]=a("p",{class:"hint"},"Cliquez sur la première case libre, ici ou sur l'aperçu.",-1)),a("div",{class:"mini",style:Le({gridTemplateColumns:`repeat(${M.value.cols}, 1fr)`,aspectRatio:`${M.value.paper.w} / ${M.value.paper.h}`})},[(m(!0),b(ne,null,ge(M.value.perPage,_e=>(m(),b("button",{key:_e,class:pe({used:_e-1<k.value,first:_e-1===k.value}),title:`Case ${_e}`,onClick:he=>k.value=_e-1},null,10,j0))),128))],4),a("p",U0,[se[19]||(se[19]=G("Impression à partir de la case ",-1)),a("strong",null,S(k.value+1),1),G(" ("+S(k.value)+" case"+S(k.value>1?"s":"")+" laissée"+S(k.value>1?"s":"")+" vierge"+S(k.value>1?"s":"")+").",1)])],64)):F("",!0)]),M.value.perPage?F("",!0):(m(),b("div",H0,[g(R,{name:"warning",size:15}),se[21]||(se[21]=a("span",null,"Ce modèle ne tient pas sur ce papier.",-1))])),$(ve).loading?(m(),b("div",K0,[g(R,{name:"clock",size:15}),a("span",null,"Lecture des fiches… "+S($(ve).progress)+" / "+S($(ve).ids.length),1)])):F("",!0),u.value?(m(),b("div",W0,[g(R,{name:"warning",size:15}),a("span",null,S(u.value)+" fiche"+S(u.value>1?"s":"")+" d'un autre type ne "+S(u.value>1?"seront":"sera")+" pas imprimée"+S(u.value>1?"s":"")+".",1)])):F("",!0),a("div",G0,[a("strong",null,S(Q(V.value,"étiquette")),1),G(" sur "+S(Q(O.value.length,"planche"))+" "+S(P.value.paper),1)]),a("button",{class:"btn primary big",disabled:!V.value||!!v.value||$(ve).loading,onClick:y},[g(R,{name:"print",size:18}),G(S(v.value==="print"?E.value:"Imprimer"),1)],8,J0),a("button",{class:"btn big2",disabled:!V.value||!!v.value||$(ve).loading,onClick:x},[g(R,{name:"download",size:16}),G(S(v.value==="pdf"?E.value:"Télécharger le PDF"),1)],8,Q0),a("p",X0,S(N.value?"À l'impression : échelle 100 %, sans marges.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page."),1),$(Xn)()?(m(),b("button",{key:4,class:"link small",onClick:q},[g(R,{name:"edit",size:13}),se[22]||(se[22]=G("Modifier ce modèle",-1))])):F("",!0)])])):(m(),b("div",C0,[a("header",S0,[se[12]||(se[12]=a("h1",null,"Imprimer des étiquettes",-1)),a("p",null,"Choisissez un modèle d'étiquette pour les "+S(Q(r.value.length,t.value.kind==="set"?"fiche":"résultat"))+" "+S(t.value.kind==="set"?"de l'ensemble":"de la recherche")+". L'aperçu montre la première fiche.",1)]),$(De).templateId&&$(Be).ready?(m(),b("div",M0,[g(R,{name:"warning",size:15}),se[13]||(se[13]=a("span",null,"Ce modèle n'existe plus. Choisissez-en un autre.",-1))])):F("",!0),$(Be).ready&&Ke.value?(m(),b("div",T0,[g(R,{name:"label",size:28}),a("h2",null,"Aucun modèle d'étiquette pour les fiches "+S(Ae.value?"de type "+Ae.value:"de cette table")+".",1),$(Xn)()?(m(),b("p",$0,"Créez un premier modèle dans l'éditeur.")):(m(),b("p",E0,"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.")),$(Xn)()?(m(),b("button",{key:2,class:"btn primary",onClick:ae},[g(R,{name:"plus",size:15}),se[14]||(se[14]=G("Créer un modèle",-1))])):F("",!0)])):F("",!0),$(Be).ready?(m(),Se(Lu,{key:2,"can-create":$(Xn)(),record:r.value[0],"selected-id":$(we),"pick-label":"Utiliser",onPick:d,onCreate:ae},null,8,["can-create","record","selected-id"])):F("",!0)]))])]))}},Z0=Te(Y0,[["__scopeId","data-v-84135985"]]),eb={class:"install"},tb={class:"bar"},nb={class:"brand"},sb={key:0,class:"note"},lb={key:1},ib={key:0},ob={key:1},rb={class:"list"},ab=["disabled"],ub={key:0},cb={key:0,class:"hist"},db={class:"kv"},fb={key:0},pb={key:0},mb={key:1},hb={key:0},vb={key:1},gb={class:"field"},bb=["disabled"],yb={key:0,class:"note ok"},wb={key:1,class:"note warn"},_b={__name:"InstallScreen",setup(e){const n=le(de?He:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),s=K(()=>n.value.schema||{}),l=K(()=>n.value.engine||{}),i=K(()=>!!(n.value.rights||{}).configure),o=K(()=>["absent","error","outdated"].includes(s.value.state)),r=le(""),u=le(""),d=le(""),c=le("");async function f(){if(!de)return;const{data:D}=await Ve.get("Status");n.value={...He,...D},Object.assign(He,D),Ct.schema=D.schema.state,Ct.engine=D.engine.state}async function k(){r.value="migrate",d.value="",u.value="";try{de&&await Ve.post("Migrate",{target:s.value.latest}),await f(),u.value=s.value.state==="ok"?"Tables installées et à jour.":""}catch(D){d.value=D.message}finally{r.value=""}}async function L(){r.value="engine",d.value="",u.value="";try{if(de){c.value.trim()&&await Ve.post("SettingsSave",{wkhtmltopdfPath:c.value.trim()});const{data:D}=await Ve.post("EngineCheck",{});n.value={...n.value,engine:D},Ct.engine=D.state,await f()}u.value=l.value.state==="ok"?"Le moteur PDF fonctionne.":""}catch(D){d.value=D.message}finally{r.value=""}}const P=K(()=>!o.value&&l.value.state==="ok"),M={ok:"en service",missing:"introuvable",misconfigured:"mal configuré",unsupported:"version non prise en charge",failing:"en échec à l'essai"},O={setting:"réglage wkhtmltopdfPath",providence:"external_applications.conf de Providence",path:"PATH du serveur"},V=D=>D?new Date(D).toLocaleString("fr-FR"):"";return(D,p)=>(m(),b("div",eb,[a("header",tb,[a("span",nb,[g(R,{name:"label",size:18}),p[3]||(p[3]=G("labelStudio",-1))]),p[6]||(p[6]=a("span",{class:"title"},"Installation",-1)),p[7]||(p[7]=a("span",{class:"spacer"},null,-1)),P.value?(m(),b("button",{key:0,class:"link",onClick:p[0]||(p[0]=v=>$(jt)("print"))},[g(R,{name:"print",size:14}),p[4]||(p[4]=G("Imprimer des étiquettes",-1))])):F("",!0),a("button",{class:"link",onClick:p[1]||(p[1]=v=>$(tl)())},[g(R,{name:"close",size:14}),p[5]||(p[5]=G("Fermer",-1))])]),a("main",null,[$(de)?F("",!0):(m(),b("p",sb,[g(R,{name:"flask",size:15}),p[8]||(p[8]=a("span",null,"Démonstration : état simulé, aucune action n'est envoyée au serveur.",-1))])),i.value?(m(),b(ne,{key:2},[a("section",null,[p[13]||(p[13]=a("h2",null,"Tables de labelStudio",-1)),o.value?(m(),b(ne,{key:0},[a("h1",null,S(s.value.state==="outdated"?"Mettre à jour labelStudio":"Installer labelStudio"),1),a("ul",rb,[(m(!0),b(ne,null,ge(s.value.pending||[],v=>(m(),b("li",{key:"m"+v.version},"Migration "+S(String(v.version).padStart(3,"0"))+" · "+S(v.name),1))),128)),(m(!0),b(ne,null,ge(s.value.missingTables||[],v=>(m(),b("li",{key:"t"+v},"Table à créer : "+S(v),1))),128))]),a("button",{class:"btn primary",disabled:!!r.value,onClick:k},[g(R,{name:"check",size:15}),G(S(r.value==="migrate"?"Installation en cours…":s.value.state==="outdated"?"Mettre à jour":"Installer"),1)],8,ab)],64)):(m(),b(ne,{key:1},[a("p",null,[p[10]||(p[10]=G("Version du schéma : ",-1)),a("strong",null,S(s.value.version),1),s.value.state==="newer"?(m(),b("span",ub," (plus récente que le plugin "+S(n.value.pluginVersion)+" : modification des modèles désactivée)",1)):F("",!0),p[11]||(p[11]=G(".",-1))]),(s.value.history||[]).length?(m(),b("table",cb,[p[12]||(p[12]=a("tr",null,[a("th",null,"N°"),a("th",null,"Migration"),a("th",null,"Appliquée le"),a("th",null,"Par")],-1)),(m(!0),b(ne,null,ge(s.value.history,v=>(m(),b("tr",{key:v.version},[a("td",null,S(String(v.version).padStart(3,"0")),1),a("td",null,S(v.name),1),a("td",null,S(V(v.appliedOn)),1),a("td",null,S(v.appliedBy),1)]))),128))])):F("",!0)],64))]),a("section",null,[p[19]||(p[19]=a("h2",null,"Moteur PDF",-1)),a("dl",db,[p[14]||(p[14]=a("dt",null,"État",-1)),a("dd",{class:pe(l.value.state==="ok"?"ok":"ko")},S(M[l.value.state]||l.value.state),3),p[15]||(p[15]=a("dt",null,"Programme",-1)),a("dd",null,[G(S(l.value.path||"—"),1),l.value.source?(m(),b("span",fb," ("+S(O[l.value.source])+")",1)):F("",!0)]),p[16]||(p[16]=a("dt",null,"Version",-1)),a("dd",null,[G(S(l.value.version||"—"),1),l.value.patchedQt===!0?(m(),b("span",pb," avec Qt patché")):l.value.patchedQt===!1?(m(),b("span",mb," sans Qt patché")):F("",!0)]),l.value.reason?(m(),b("dt",hb,"Raison")):F("",!0),l.value.reason?(m(),b("dd",vb,S(l.value.reason),1)):F("",!0)]),l.value.state!=="ok"?(m(),b(ne,{key:0},[p[18]||(p[18]=a("p",{class:"msg"},[G("labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple "),a("code",null,"apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb"),G("), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.")],-1)),a("label",gb,[p[17]||(p[17]=G("Chemin de wkhtmltopdf (wkhtmltopdfPath) ",-1)),Me(a("input",{"onUpdate:modelValue":p[2]||(p[2]=v=>c.value=v),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[yt,c.value]])])],64)):F("",!0),a("button",{class:"btn",disabled:!!r.value,onClick:L},[g(R,{name:"refresh",size:15}),G(S(r.value==="engine"?"Vérification…":"Vérifier de nouveau"),1)],8,bb)]),u.value?(m(),b("p",yb,[g(R,{name:"check",size:15}),a("span",null,S(u.value),1)])):F("",!0),d.value?(m(),b("p",wb,[g(R,{name:"warning",size:15}),a("span",null,S(d.value),1)])):F("",!0)],64)):(m(),b("section",lb,[p[9]||(p[9]=a("h1",null,"labelStudio",-1)),o.value?(m(),b("p",ib,"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.")):l.value.state!=="ok"?(m(),b("p",ob,"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.")):F("",!0)]))])]))}},xb=Te(_b,[["__scopeId","data-v-214efc02"]]),kb={class:"config"},Cb={class:"bar"},Sb={class:"brand"},Mb={key:0,class:"note"},Tb={class:"filters"},$b=["value"],Eb=["value"],Pb={class:"count"},Ab={key:0,class:"hint"},Lb={class:"ghead"},zb=["onClick"],Ib=["onClick"],Ob=["onUpdate:modelValue","title"],Rb=["onUpdate:modelValue"],Db=["title"],Bb={class:"src"},Nb=["onClick"],Vb=["onClick"],qb={class:"opt"},Fb={class:"opt"},jb={class:"opt"},Ub={class:"opt"},Hb={class:"actions"},Kb=["disabled"],Wb={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let v=0;return el.flatMap(A=>A.fields.filter(_=>!_.kind).map(_=>({key:"t_"+_.key,label:_.label,group:A.label,kind:"template",template:"demo:"+_.key,enabled:!/poids|volume|classe/.test(_.key),rank:v++,source:"default",typeCode:null})))}const s=le([]),l=le(De.templateId||"ca_objects"),i=le(""),o=le([]),r=le(!1),u=le(!1),d=le(""),c=le({singlePageEngine:"server",openMode:"iframe"});async function f(){s.value=de?(await Ve.get("Tables")).data:t,s.value.some(v=>v.table===l.value)||(l.value=s.value[0]?.table||"ca_objects")}async function k(){r.value=!0;try{o.value=de?(await Ve.get("Fields",{table:l.value,type:i.value||null,mode:"config"})).data.fields:n(),o.value.sort((v,A)=>v.rank-A.rank),u.value=!1}catch(v){qe(v.message,"error")}finally{r.value=!1}}async function L(){de&&(c.value=(await Ve.get("Settings")).data)}wt(async()=>{try{await f(),await k(),await L()}catch(v){qe(v.message,"error")}}),Fe([l,i],()=>{k(),De.templateId!==l.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${l.value}`)}),Fe(l,()=>{i.value=""});const P=K(()=>s.value.find(v=>v.table===l.value)?.types||[]),M=K(()=>{const v=_=>String(_).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),A=new Map;for(const _ of o.value)d.value&&!v(_.label+" "+_.key).includes(v(d.value))||(A.has(_.group)||A.set(_.group,[]),A.get(_.group).push(_));return[...A.entries()]}),O=K(()=>o.value.filter(v=>v.enabled).length);function V(v,A){for(const _ of v)_.enabled=A;u.value=!0}function D(v,A){const _=o.value.indexOf(v),y=_+A;y<0||y>=o.value.length||(o.value.splice(_,1),o.value.splice(y,0,v),o.value.forEach((x,E)=>{x.rank=E}),u.value=!0)}async function p(){try{if(de){const v={table:l.value,type:i.value||null,fields:o.value.map((A,_)=>({key:A.key,enabled:A.enabled,rank:_,label:A.label,group:A.group,definition:A.source==="custom"?A.kind==="bundle"?{kind:"bundle",bundle:A.bundle}:{kind:"template",template:A.template,options:A.options}:null}))};o.value=(await Ve.post("FieldsSave",v)).data.fields,await Ve.post("SettingsSave",{singlePageEngine:c.value.singlePageEngine,openMode:c.value.openMode})}u.value=!1,qe(de?"Configuration enregistrée":"Démonstration : rien n'est enregistré")}catch(v){qe(v.message,"error")}}return(v,A)=>(m(),b("div",kb,[a("header",Cb,[a("span",Sb,[g(R,{name:"label",size:18}),A[16]||(A[16]=G("labelStudio",-1))]),A[20]||(A[20]=a("span",{class:"title"},"Configuration",-1)),A[21]||(A[21]=a("span",{class:"spacer"},null,-1)),a("button",{class:"link",onClick:A[0]||(A[0]=_=>$(jt)("install"))},[g(R,{name:"shield",size:14}),A[17]||(A[17]=G("Installation",-1))]),a("button",{class:"link",onClick:A[1]||(A[1]=_=>$(jt)("print"))},[g(R,{name:"print",size:14}),A[18]||(A[18]=G("Imprimer des étiquettes",-1))]),a("button",{class:"link",onClick:A[2]||(A[2]=_=>$(tl)())},[g(R,{name:"close",size:14}),A[19]||(A[19]=G("Fermer",-1))])]),a("main",null,[$(de)?F("",!0):(m(),b("p",Mb,[g(R,{name:"flask",size:15}),A[22]||(A[22]=a("span",null,"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).",-1))])),a("section",null,[A[26]||(A[26]=a("h1",null,"Champs proposés dans l'éditeur",-1)),a("div",Tb,[a("label",null,[A[23]||(A[23]=G("Table ",-1)),Me(a("select",{"onUpdate:modelValue":A[3]||(A[3]=_=>l.value=_),class:"select"},[(m(!0),b(ne,null,ge(s.value,_=>(m(),b("option",{key:_.table,value:_.table},S(_.name),9,$b))),128))],512),[[Ht,l.value]])]),a("label",null,[A[25]||(A[25]=G("Type ",-1)),Me(a("select",{"onUpdate:modelValue":A[4]||(A[4]=_=>i.value=_),class:"select"},[A[24]||(A[24]=a("option",{value:""},"Tous les types",-1)),(m(!0),b(ne,null,ge(P.value,_=>(m(),b("option",{key:_.code,value:_.code},S(_.name),9,Eb))),128))],512),[[Ht,i.value]])]),Me(a("input",{"onUpdate:modelValue":A[5]||(A[5]=_=>d.value=_),class:"input search",type:"search",placeholder:"Rechercher un champ"},null,512),[[yt,d.value]]),a("span",Pb,S(O.value)+" / "+S(o.value.length)+" champs proposés",1)]),A[27]||(A[27]=a("p",{class:"hint"},"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.",-1)),r.value?(m(),b("div",Ab,"Chargement…")):F("",!0),(m(!0),b(ne,null,ge(M.value,([_,y])=>(m(),b("div",{key:_,class:"group"},[a("div",Lb,[a("strong",null,S(_),1),a("button",{class:"link small",onClick:x=>V(y,!0)},"Tout cocher",8,zb),a("button",{class:"link small",onClick:x=>V(y,!1)},"Tout décocher",8,Ib)]),(m(!0),b(ne,null,ge(y,x=>(m(),b("div",{key:x.key,class:pe(["row",{off:!x.enabled}])},[Me(a("input",{"onUpdate:modelValue":E=>x.enabled=E,type:"checkbox",title:x.enabled?"Proposé dans l'éditeur":"Masqué dans l'éditeur",onChange:A[6]||(A[6]=E=>u.value=!0)},null,40,Ob),[[ff,x.enabled]]),Me(a("input",{"onUpdate:modelValue":E=>x.label=E,class:"input lbl",type:"text",maxlength:"255",onInput:A[7]||(A[7]=E=>u.value=!0)},null,40,Rb),[[yt,x.label]]),a("code",{class:"key",title:x.kind==="template"?x.template:x.bundle},S(x.key),9,Db),a("span",Bb,S(x.source==="custom"?"ajouté":"catalogue"),1),a("button",{class:"icon-btn sm",title:"Monter",onClick:E=>D(x,-1)},[g(R,{name:"chevronUp",size:13})],8,Nb),a("button",{class:"icon-btn sm",title:"Descendre",onClick:E=>D(x,1)},[g(R,{name:"chevronDown",size:13})],8,Vb)],2))),128))]))),128))]),a("section",null,[A[32]||(A[32]=a("h2",null,"Réglages",-1)),a("label",qb,[Me(a("input",{"onUpdate:modelValue":A[8]||(A[8]=_=>c.value.singlePageEngine=_),type:"radio",value:"server",onChange:A[9]||(A[9]=_=>u.value=!0)},null,544),[[Ms,c.value.singlePageEngine]]),A[28]||(A[28]=G(" Toute impression produit un PDF sur le serveur (recommandé)",-1))]),a("label",Fb,[Me(a("input",{"onUpdate:modelValue":A[10]||(A[10]=_=>c.value.singlePageEngine=_),type:"radio",value:"browser",onChange:A[11]||(A[11]=_=>u.value=!0)},null,544),[[Ms,c.value.singlePageEngine]]),A[29]||(A[29]=G(" Une planche seule s'imprime par le navigateur",-1))]),a("label",jb,[Me(a("input",{"onUpdate:modelValue":A[12]||(A[12]=_=>c.value.openMode=_),type:"radio",value:"iframe",onChange:A[13]||(A[13]=_=>u.value=!0)},null,544),[[Ms,c.value.openMode]]),A[30]||(A[30]=G(" Ouvrir labelStudio par-dessus la page de CollectiveAccess",-1))]),a("label",Ub,[Me(a("input",{"onUpdate:modelValue":A[14]||(A[14]=_=>c.value.openMode=_),type:"radio",value:"tab",onChange:A[15]||(A[15]=_=>u.value=!0)},null,544),[[Ms,c.value.openMode]]),A[31]||(A[31]=G(" Ouvrir labelStudio dans un nouvel onglet",-1))])]),a("div",Hb,[a("button",{class:"btn primary",disabled:!u.value,onClick:p},[g(R,{name:"save",size:15}),A[33]||(A[33]=G("Enregistrer",-1))],8,Kb)])])]))}},Gb=Te(Wb,[["__scopeId","data-v-c37a06f3"]]),Jb={key:0,class:"newer"},Qb={key:3,class:"boot"},Xb={key:4,class:"boot err"},Yb={__name:"App",setup(e){const t=K(()=>!de||ve.ready),n=K(()=>["ok","newer"].includes(Ct.schema)&&Ct.engine==="ok");wt(async()=>{de&&n.value?(await np(),await yr(ve.table)):de?ve.ready=!0:await yr(),Ks("ready",{route:De.name})});const s={print:"Imprimer des étiquettes",editor:"Éditeur d'étiquettes",config:"Configuration de labelStudio",install:"Installation de labelStudio"};return Fe(()=>De.name,l=>{document.title=s[l]||"Étiquettes",Ks("title",{title:document.title})},{immediate:!0}),(l,i)=>(m(),b(ne,null,[$(de)&&$(Ct).schema==="newer"?(m(),b("div",Jb,[g(R,{name:"warning",size:14}),i[0]||(i[0]=G("Version du plugin antérieure à la base : modification des modèles désactivée ",-1))])):F("",!0),$(De).name==="install"?(m(),Se(xb,{key:1})):$(De).name==="config"?(m(),Se(Gb,{key:2})):t.value?$(ve).error&&$(de)?(m(),b("div",Xb,[g(R,{name:"warning",size:18}),G(S($(ve).error.message),1)])):$(fs).tablet?(m(),Se(Sm,{key:5})):$(De).name==="print"?(m(),Se(Z0,{key:6})):(m(),Se(g0,{key:7})):(m(),b("div",Qb,[g(R,{name:"clock",size:18}),i[1]||(i[1]=G("Préparation de la sélection…",-1))])),g(Fd,{name:"toast"},{default:ye(()=>[$(w).ui.toast?(m(),b("div",{key:0,class:pe(["toast",$(w).ui.toast.kind])},[g(R,{name:$(w).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),G(S($(w).ui.toast.msg),1)],2)):F("",!0)]),_:1})],64))}},Zb=Te(Yb,[["__scopeId","data-v-7d491408"]]);yf(Zb).mount("#app");
