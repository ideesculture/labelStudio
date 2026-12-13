(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(l){if(l.ep)return;l.ep=!0;const o=n(l);fetch(l.href,o)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function si(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Oe={},Gn=[],on=()=>{},Ka=()=>!1,Wl=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Gl=e=>e.startsWith("onUpdate:"),et=Object.assign,li=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},ic=Object.prototype.hasOwnProperty,Se=(e,t)=>ic.call(e,t),ce=Array.isArray,En=e=>Cs(e)==="[object Map]",_n=e=>Cs(e)==="[object Set]",Di=e=>Cs(e)==="[object Date]",ve=e=>typeof e=="function",qe=e=>typeof e=="string",Wt=e=>typeof e=="symbol",$e=e=>e!==null&&typeof e=="object",Wa=e=>($e(e)||ve(e))&&ve(e.then)&&ve(e.catch),Ga=Object.prototype.toString,Cs=e=>Ga.call(e),ac=e=>Cs(e).slice(8,-1),Qa=e=>Cs(e)==="[object Object]",oi=e=>qe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Ds=si(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),rc=1e4,Ql=e=>{let t=Object.create(null),n=0;return(s=>{const l=t[s];return l!==void 0?l:(++n>rc&&(t=Object.create(null),n=1),t[s]=e(s))})},uc=/-\w/g,Ut=Ql(e=>e.replace(uc,t=>t.slice(1).toUpperCase())),cc=/\B([A-Z])/g,Dn=Ql(e=>e.replace(cc,"-$1").toLowerCase()),Ja=Ql(e=>e.charAt(0).toUpperCase()+e.slice(1)),go=Ql(e=>e?`on${Ja(e)}`:""),sn=(e,t)=>!Object.is(e,t),xl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ya=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},ll=e=>{const t=parseFloat(e);return isNaN(t)?e:t},dc=e=>{const t=qe(e)?Number(e):NaN;return isNaN(t)?e:t};let Ni;const Jl=()=>Ni||(Ni=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Re(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],l=qe(s)?hc(s):Re(s);if(l)for(const o in l)t[o]=l[o]}return t}else if(qe(e)||$e(e))return e}const fc=/;(?![^(]*\))/g,pc=/:([^]+)/,mc=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function hc(e){const t={};return e.replace(mc,n=>n.startsWith("/*")?"":n).split(fc).forEach(n=>{if(n){const s=n.split(pc);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function fe(e){let t="";if(qe(e))t=e;else if(ce(e))for(let n=0;n<e.length;n++){const s=fe(e[n]);s&&(t+=s+" ")}else if($e(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const gc="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",vc=si(gc);function Xa(e){return!!e||e===""}function bc(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=Gt(e[l],t[l],n);return s}function Bi(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const o of e){let r=-1;for(let u=0;u<s.length;u++)if(!l[u]&&Gt(o,s[u],n)){r=u;break}if(r<0)return!1;l[r]=1}return!0}function yc(e,t,n){let s=En(e),l=En(t);if(s||l||(s=_n(e),l=_n(t),s||l))return s&&l?Bi(e,t,n):!1;const o=Object.keys(e).length,r=Object.keys(t).length;if(o!==r)return!1;for(const u in e){const d=Se(e,u),p=Se(t,u);if(d&&!p||!d&&p||!Gt(e[u],t[u],n))return!1}return Vi(e)===Vi(t)}function Fi(e,t,n,s){n||(n=[new Map,new Map]);const[l,o]=n;if(l.has(e)||o.has(t))return l.get(e)===t&&o.get(t)===e;l.set(e,t),o.set(t,e);const r=s(e,t,n);return l.delete(e),o.delete(t),r}function Gt(e,t,n){if(e===t)return!0;let s=Di(e),l=Di(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=Wt(e),l=Wt(t),s||l?e===t:(s=ce(e),l=ce(t),s||l?s&&l?Fi(e,t,n,bc):!1:(s=$e(e),l=$e(t),s||l?!s||!l?!1:Fi(e,t,n,yc):String(e)===String(t))))}function ii(e,t){return e.findIndex(n=>Gt(n,t))}function Vi(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Cs(e):String(e)}const Za=e=>!!(e&&e.__v_isRef===!0),h=e=>qe(e)?e:e==null?"":ce(e)||$e(e)&&(e.toString===Ga||!ve(e.toString))?Za(e)?h(e.value):JSON.stringify(e,er,2):String(e),er=(e,t)=>Za(t)?er(e,t.value):En(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,l],o)=>(n[vo(s,o)+" =>"]=l,n),{})}:_n(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>vo(n))}:Wt(t)?vo(t):$e(t)&&!ce(t)&&!Qa(t)?String(t):t,vo=(e,t="")=>{var n;return Wt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Qe;class tr{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Qe&&(Qe.active?(this.parent=Qe,this.index=(Qe.scopes||(Qe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=Qe;try{return Qe=this,t()}finally{Qe=n}}}on(){++this._on===1&&(this.prevScope=Qe,Qe=this)}off(){if(this._on>0&&--this._on===0){if(Qe===this)Qe=this.prevScope;else{let t=Qe;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(n=0,s=l.length;n<s;n++)l[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function nr(){return Qe}function _c(e,t=!1){Qe&&(Qe.active?Qe.cleanups.push(e):e())}let De;const bo=new WeakSet;class sr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Qe&&(Qe.active?Qe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,bo.has(this)&&(bo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||or(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,qi(this),ir(this);const t=De,n=Ht;De=this,Ht=!0;try{return this.fn()}finally{ar(this),De=t,Ht=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ui(t);this.deps=this.depsTail=void 0,qi(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?bo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Bo(this)&&this.run()}get dirty(){return Bo(this)}}let lr=0,Ns,Bs;function or(e,t=!1){if(e.flags|=8,t){e.next=Bs,Bs=e;return}e.next=Ns,Ns=e}function ai(){lr++}function ri(){if(--lr>0)return;if(Bs){let t=Bs;for(Bs=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Ns;){let t=Ns;for(Ns=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function ir(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ar(e){let t,n=e.depsTail,s=n;for(;s;){const l=s.prevDep;s.version===-1?(s===n&&(n=l),ui(s),wc(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=n}function Bo(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(rr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function rr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Us)||(e.globalVersion=Us,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Bo(e))))return;e.flags|=2;const t=e.dep,n=De,s=Ht;De=e,Ht=!0;try{ir(e);const l=e.fn(e._value);(t.version===0||sn(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{De=n,Ht=s,ar(e),e.flags&=-3}}function ui(e,t=!1){const{dep:n,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let o=n.computed.deps;o;o=o.nextDep)ui(o,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function wc(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Ht=!0;const ur=[];function an(){ur.push(Ht),Ht=!1}function rn(){const e=ur.pop();Ht=e===void 0?!0:e}function qi(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=De;De=void 0;try{t()}finally{De=n}}}let Us=0;class xc{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ci{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!De||!Ht||De===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==De)n=this.activeLink=new xc(De,this),De.deps?(n.prevDep=De.depsTail,De.depsTail.nextDep=n,De.depsTail=n):De.deps=De.depsTail=n,cr(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=De.depsTail,n.nextDep=void 0,De.depsTail.nextDep=n,De.depsTail=n,De.deps===n&&(De.deps=s)}return n}trigger(t){this.version++,Us++,this.notify(t)}notify(t){ai();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ri()}}}function cr(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)cr(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Fo=new WeakMap,Qn=Symbol(""),Vo=Symbol(""),ds=Symbol("");function lt(e,t,n){if(Ht&&De){let s=Fo.get(e);s||Fo.set(e,s=new Map);let l=s.get(n);l||(s.set(n,l=new ci),l.map=s,l.key=n),l.track()}}function hn(e,t,n,s,l,o){const r=Fo.get(e);if(!r){Us++;return}const u=d=>{d&&d.trigger()};if(ai(),t==="clear")r.forEach(u);else{const d=ce(e),p=d&&oi(n);if(d&&n==="length"){const f=Number(s);r.forEach((m,w)=>{(w==="length"||w===ds||!Wt(w)&&w>=f)&&u(m)})}else switch((n!==void 0||r.has(void 0))&&u(r.get(n)),p&&u(r.get(ds)),t){case"add":d?p&&u(r.get("length")):(u(r.get(Qn)),En(e)&&u(r.get(Vo)));break;case"delete":d||(u(r.get(Qn)),En(e)&&u(r.get(Vo)));break;case"set":En(e)&&u(r.get(Qn));break}}ri()}function ns(e){const t=Ce(e);return t===e||(lt(t,"iterate",ds),Tt(e))?t:Qt(e)?vn(e)?t.map(n=>Ln(Et(n))):t.map(Ln):t.map(Et)}function Yl(e){return lt(e=Ce(e),"iterate",ds),e}const kc=e=>Ln(Et(e));function pn(e){return Qt(e)?vn(e)?kc:Ln:Et}const Cc={__proto__:null,[Symbol.iterator](){return yo(this,Symbol.iterator,pn(this))},concat(...e){return ns(this).concat(...e.map(t=>ce(t)?ns(t):t))},entries(){const e=pn(this);return yo(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return cn(this,"every",e,t,void 0,arguments)},filter(e,t){return cn(this,"filter",e,t,n=>n.map(pn(this)),arguments)},find(e,t){return cn(this,"find",e,t,n=>pn(this)(n),arguments)},findIndex(e,t){return cn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return cn(this,"findLast",e,t,n=>pn(this)(n),arguments)},findLastIndex(e,t){return cn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return cn(this,"forEach",e,t,void 0,arguments)},includes(...e){return _o(this,"includes",e)},indexOf(...e){return _o(this,"indexOf",e)},join(e){return ns(this).join(e)},lastIndexOf(...e){return _o(this,"lastIndexOf",e)},map(e,t){return cn(this,"map",e,t,void 0,arguments)},pop(){return Ms(this,"pop")},push(...e){return Ms(this,"push",e)},reduce(e,...t){return Ui(this,"reduce",e,t)},reduceRight(e,...t){return Ui(this,"reduceRight",e,t)},shift(){return Ms(this,"shift")},some(e,t){return cn(this,"some",e,t,void 0,arguments)},splice(...e){return Ms(this,"splice",e)},toReversed(){return ns(this).toReversed()},toSorted(e){return ns(this).toSorted(e)},toSpliced(...e){return ns(this).toSpliced(...e)},unshift(...e){return Ms(this,"unshift",e)},values(){return yo(this,"values",pn(this))}};function yo(e,t,n){const s=Yl(e),l=s[t],o=l.call(s);if(s!==e&&!Tt(e)){if(o[Symbol.toStringTag]==="Array Iterator"){const r=Object.create(Object.getPrototypeOf(o));return r.next=()=>ji(o.next(),n),l!==dr[t]&&Object.defineProperties(r,{return:{get(){const u=o.return;return typeof u=="function"?u.bind(o):u}},throw:{get(){const u=o.throw;return typeof u=="function"?u.bind(o):u}}}),r}o._next=o.next,o.next=()=>ji(o._next(),n)}return o}function ji(e,t){return e.done||(e.value=t(e.value)),e}const dr=Array.prototype;function cn(e,t,n,s,l,o){const r=Yl(e),u=r!==e&&!Tt(e),d=r[t];if(d!==dr[t]){const m=d.apply(e,o);return u?Et(m):m}let p=n;if(r!==e)if(u){const m=pn(e);p=function(w,L){return n.call(this,m(w),L,e)}}else n.length>2&&(p=function(m,w){return n.call(this,m,w,e)});const f=d.call(r,p,s);return u&&l?l(f):f}function Ui(e,t,n,s){const l=Yl(e),o=l!==e&&!Tt(e);let r=n,u=!1;if(l!==e)if(o){const p=pn(e);u=s.length===0,r=function(f,m,w){return u&&(u=!1,f=p(f)),n.call(this,f,p(m),w,e)}}else n.length>3&&(r=function(p,f,m){return n.call(this,p,f,m,e)});const d=l[t](r,...s);return u?pn(e)(d):d}function _o(e,t,n){const s=Ce(e);lt(s,"iterate",ds);const l=s[t](...n);return(l===-1||l===!1)&&pi(n[0])?(n[0]=Ce(n[0]),s[t](...n)):l}function Ms(e,t,n=[]){an(),ai();const s=Ce(e)[t].apply(e,n);return ri(),rn(),s}const Sc=si("__proto__,__v_isRef,__isVue"),fr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Wt));function Mc(e){Wt(e)||(e=String(e));const t=Ce(this);return lt(t,"has",e),t.hasOwnProperty(e)}class pr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const l=this._isReadonly,o=this._isShallow;if(n==="__v_isReactive")return!l;if(n==="__v_isReadonly")return l;if(n==="__v_isShallow")return o;if(n==="__v_raw")return s===(l?o?Ic:vr:o?gr:hr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const r=ce(t);if(!l){let d;if(r&&(d=Cc[n]))return d;if(n==="hasOwnProperty")return Mc}const u=Reflect.get(t,n,Xe(t)?t:s);if((Wt(n)?fr.has(n):Sc(n))||(l||lt(t,"get",n),o))return u;if(Xe(u)){const d=r&&oi(n)?u:u.value;return l&&$e(d)?jo(d):d}return $e(u)?l?jo(u):it(u):u}}class mr extends pr{constructor(t=!1){super(!1,t)}set(t,n,s,l){let o=t[n];const r=ce(t)&&oi(n);if(!this._isShallow){const p=Qt(o);if(!Tt(s)&&!Qt(s)&&(o=Ce(o),s=Ce(s)),!r&&Xe(o)&&!Xe(s))return p||(o.value=s),!0}const u=r?Number(n)<t.length:Se(t,n),d=Reflect.set(t,n,s,Xe(t)?t:l);return t===Ce(l)&&d&&(u?sn(s,o)&&hn(t,"set",n,s):hn(t,"add",n,s)),d}deleteProperty(t,n){const s=Se(t,n);t[n];const l=Reflect.deleteProperty(t,n);return l&&s&&hn(t,"delete",n,void 0),l}has(t,n){const s=Reflect.has(t,n);return(!Wt(n)||!fr.has(n))&&lt(t,"has",n),s}ownKeys(t){return lt(t,"iterate",ce(t)?"length":Qn),Reflect.ownKeys(t)}}class Tc extends pr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Pc=new mr,Ec=new Tc,Ac=new mr(!0);const qo=e=>e,dl=e=>Reflect.getPrototypeOf(e);function $c(e,t,n){return function(...s){const l=this.__v_raw,o=Ce(l),r=En(o),u=e==="entries"||e===Symbol.iterator&&r,d=e==="keys"&&r,p=l[e](...s),f=n?qo:t?Ln:Et;return!t&&lt(o,"iterate",d?Vo:Qn),et(Object.create(p),{next(){const{value:m,done:w}=p.next();return w?{value:m,done:w}:{value:u?[f(m[0]),f(m[1])]:f(m),done:w}}})}}function fl(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Lc(e,t){const n={get(l){const o=this.__v_raw,r=Ce(o),u=Ce(l);e||(sn(l,u)&&lt(r,"get",l),lt(r,"get",u));const{has:d}=dl(r),p=t?qo:e?Ln:Et;if(d.call(r,l))return p(o.get(l));if(d.call(r,u))return p(o.get(u));o!==r&&o.get(l)},get size(){const l=this.__v_raw;return!e&&lt(Ce(l),"iterate",Qn),l.size},has(l){const o=this.__v_raw,r=Ce(o),u=Ce(l);return e||(sn(l,u)&&lt(r,"has",l),lt(r,"has",u)),l===u?o.has(l):o.has(l)||o.has(u)},forEach(l,o){const r=this,u=r.__v_raw,d=Ce(u),p=t?qo:e?Ln:Et;return!e&&lt(d,"iterate",Qn),u.forEach((f,m)=>l.call(o,p(f),p(m),r))}};return et(n,e?{add:fl("add"),set:fl("set"),delete:fl("delete"),clear:fl("clear")}:{add(l){const o=Ce(this),r=dl(o),u=Ce(l),d=!t&&!Tt(l)&&!Qt(l)?u:l;return r.has.call(o,d)||sn(l,d)&&r.has.call(o,l)||sn(u,d)&&r.has.call(o,u)||(o.add(d),hn(o,"add",d,d)),this},set(l,o){!t&&!Tt(o)&&!Qt(o)&&(o=Ce(o));const r=Ce(this),{has:u,get:d}=dl(r);let p=u.call(r,l);p||(l=Ce(l),p=u.call(r,l));const f=d.call(r,l);return r.set(l,o),p?sn(o,f)&&hn(r,"set",l,o):hn(r,"add",l,o),this},delete(l){const o=Ce(this),{has:r,get:u}=dl(o);let d=r.call(o,l);d||(l=Ce(l),d=r.call(o,l)),u&&u.call(o,l);const p=o.delete(l);return d&&hn(o,"delete",l,void 0),p},clear(){const l=Ce(this),o=l.size!==0,r=l.clear();return o&&hn(l,"clear",void 0,void 0),r}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=$c(l,e,t)}),n}function di(e,t){const n=Lc(e,t);return(s,l,o)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(Se(n,l)&&l in s?n:s,l,o)}const zc={get:di(!1,!1)},Rc={get:di(!1,!0)},Oc={get:di(!0,!1)};const hr=new WeakMap,gr=new WeakMap,vr=new WeakMap,Ic=new WeakMap;function Dc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function it(e){return Qt(e)?e:fi(e,!1,Pc,zc,hr)}function Nc(e){return fi(e,!1,Ac,Rc,gr)}function jo(e){return fi(e,!0,Ec,Oc,vr)}function fi(e,t,n,s,l){if(!$e(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=l.get(e);if(o)return o;const r=Dc(ac(e));if(r===0)return e;const u=new Proxy(e,r===2?s:n);return l.set(e,u),u}function vn(e){return Qt(e)?vn(e.__v_raw):!!(e&&e.__v_isReactive)}function Qt(e){return!!(e&&e.__v_isReadonly)}function Tt(e){return!!(e&&e.__v_isShallow)}function pi(e){return e?!!e.__v_raw:!1}function Ce(e){const t=e&&e.__v_raw;return t?Ce(t):e}function Bc(e){return!Se(e,"__v_skip")&&Object.isExtensible(e)&&Ya(e,"__v_skip",!0),e}const Et=e=>$e(e)?it(e):e,Ln=e=>$e(e)?jo(e):e;function Xe(e){return e?e.__v_isRef===!0:!1}function Z(e){return Fc(e,!1)}function Fc(e,t){return Xe(e)?e:new Vc(e,t)}class Vc{constructor(t,n){this.dep=new ci,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Ce(t),this._value=n?t:Et(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||Tt(t)||Qt(t);t=s?t:Ce(t),sn(t,n)&&(this._rawValue=t,this._value=s?t:Et(t),this.dep.trigger())}}function i(e){return Xe(e)?e.value:e}const qc={get:(e,t,n)=>t==="__v_raw"?e:i(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const l=e[t];return Xe(l)&&!Xe(n)?(l.value=n,!0):Reflect.set(e,t,n,s)}};function br(e){return vn(e)?e:new Proxy(e,qc)}class jc{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new ci(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Us-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&De!==this)return or(this,!0),!0}get value(){const t=this.dep.track();return rr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Uc(e,t,n=!1){let s,l;return ve(e)?s=e:(s=e.get,l=e.set),new jc(s,l,n)}const pl={},El=new WeakMap;let Un;function Hc(e,t=!1,n=Un){if(n){let s=El.get(n);s||El.set(n,s=[]),s.push(e)}}function Kc(e,t,n=Oe){const{immediate:s,deep:l,once:o,scheduler:r,augmentJob:u,call:d,onStop:p}=n,f=C=>l?C:Tt(C)||l===!1||l===0?Zt(C,1):Zt(C);let m,w,L,F,q=!1,K=!1;if(Xe(e)?(w=()=>e.value,q=Tt(e)):vn(e)?(w=()=>f(e),q=!0):ce(e)?(K=!0,q=e.some(C=>vn(C)||Tt(C)),w=()=>e.map(C=>{if(Xe(C))return C.value;if(vn(C))return f(C);if(ve(C))return d?d(C,2):C()})):ve(e)?t?w=d?()=>d(e,2):e:w=()=>{if(L){an();try{L()}finally{rn()}}const C=Un;Un=m;try{return d?d(e,3,[F]):e(F)}finally{Un=C}}:w=on,t&&l){const C=w,g=l===!0?1/0:l;w=()=>Zt(C(),K?g+1:g)}const B=nr(),E=()=>{m.stop(),B&&B.active&&li(B.effects,m)};let I=!1;if(o&&t){const C=t;t=(...g)=>{I=!0;try{return C(...g)}finally{E()}}}let V=K?new Array(e.length).fill(pl):pl;const H=C=>{if(!(I||!(m.flags&1)||!m.dirty&&!C))if(t){const g=m.run();if(C||l||q||(K?g.some((M,T)=>sn(M,V[T])):sn(g,V))){const M=Un;an();try{L&&L(),Un=m;const T=[g,V===pl?void 0:K&&V[0]===pl?[]:V,F];V=g,d?d(t,3,T):t(...T)}finally{Un=M,rn()}}}else m.run()};return u&&u(H),m=new sr(w),m.scheduler=r?()=>r(H,!1):H,F=C=>Hc(C,!1,m),L=m.onStop=()=>{const C=El.get(m);if(C){if(d)d(C,4);else for(const g of C)g();El.delete(m)}},p&&(m.onStop=()=>{L(),p()}),t?s?H(!0):V=m.run():r?r(H.bind(null,!0),!0):m.run(),E.pause=m.pause.bind(m),E.resume=m.resume.bind(m),E.stop=E,E}function Zt(e,t=1/0,n){if(t<=0||!$e(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Xe(e))Zt(e.value,t,n);else if(ce(e))if(vn(e)&&!Qt(e)&&!Tt(e)){const s=Ce(e);lt(s,"iterate",ds);for(let l=0;l<s.length;l++){const o=s[l];Zt(Xe(o)?o:Et(o),t,n)}}else for(let s=0;s<e.length;s++)Zt(e[s],t,n);else if(_n(e)||En(e))e.forEach(s=>{Zt(s,t,n)});else if(Qa(e)){for(const l in e)Zt(e[l],t,n);const s=Ce(e);for(const l of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,l)&&Zt(e[l],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ol(e,t,n,s){try{return s?e(...s):e()}catch(l){Xl(l,t,n)}}function Bt(e,t,n,s){if(ve(e)){const l=ol(e,t,n,s);return l&&Wa(l)&&l.catch(o=>{Xl(o,t,n,void 0,!0)}),l}if(ce(e)){const l=[];for(let o=0;o<e.length;o++)l.push(Bt(e[o],t,n,s));return l}}function Xl(e,t,n,s=!0,l=!1){const o=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:u}=t&&t.appContext.config||Oe;if(t){let d=t.parent;const p=t.proxy,f=`https://vuejs.org/error-reference/#runtime-${n}`;for(;d;){const m=d.ec;if(m&&!d.isUnmounted&&(!l||d.scope.active)){for(let w=0;w<m.length;w++)if(m[w](e,p,f)===!1)return}d=d.parent}if(r){an(),ol(r,null,10,[e,p,f]),rn();return}}Wc(e,n,o,s,u)}function Wc(e,t,n,s=!0,l=!1){if(l)throw e;console.error(e)}const ht=[];let Ft=-1;const en=[];let Tn=null,ss=0;const yr=Promise.resolve();let Al=null;function Jn(e){const t=Al||yr;return e?t.then(this?e.bind(this):e):t}function Gc(e){let t=Ft+1,n=ht.length;for(;t<n;){const s=t+n>>>1,l=ht[s],o=Hs(l);o<e||o===e&&l.flags&2?t=s+1:n=s}return t}function Zl(e){if(!(e.flags&1)){const t=Hs(e),n=ht[ht.length-1];!n||!(e.flags&2)&&t>=Hs(n)?ht.push(e):ht.splice(Gc(t),0,e),e.flags|=1,_r()}}function _r(){Al||(Al=yr.then(kr))}function Qc(e){if(!ce(e))Tn&&e.id===-1?Tn.splice(ss+1,0,e):e.flags&1||(en.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)en.push(e[t]);_r()}function wr(e,t,n,s=Ft+1){for(;s<ht.length;s++){const l=ht[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;ht.splice(s,1),s=e?s-1:Ft,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function xr(e,t,n=0){if(en.length){let s=en,l=0;if(t){s=[];for(let r=0;r<en.length;r++){const u=en[r];(u.i!==void 0?!u.i||u.i.uid<n:t.has(u))?en[l++]=u:s.push(u)}}const o=[...new Set(s)].sort((r,u)=>Hs(r)-Hs(u));if(en.length=l,Tn){for(let r=0;r<o.length;r++)Tn.push(o[r]);return}for(Tn=o,ss=0;ss<Tn.length;ss++){const r=Tn[ss];r.flags&4&&(r.flags&=-2),r.flags&8||r(),r.flags&=-2}Tn=null,ss=0}}let wo=!1;function Jc(e,t){if(wo){e();return}const n=t===void 0?void 0:new Set(en);e(),wo=!0;try{wr(void 0,t),xr(void 0,n,t)}finally{wo=!1}}const Hs=e=>e.id==null?e.flags&2?-1:1/0:e.id;function kr(e){try{for(Ft=0;Ft<ht.length;Ft++){const t=ht[Ft];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),ol(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Ft<ht.length;Ft++){const t=ht[Ft];t&&(t.flags&=-2)}Ft=-1,ht.length=0,xr(),Al=null,(ht.length||en.length)&&kr()}}let ft=null,Cr=null;function $l(e){const t=ft;return ft=e,Cr=e&&e.type.__scopeId||null,t}function be(e,t=ft,n){if(!t||e._n)return e;const s=(...l)=>{s._d&&Ol(-1);const o=$l(t),r=bn.length;let u;try{u=e(...l)}finally{for(let d=bn.length;d>r;d--)bi();$l(o),s._d&&Ol(1)}return u};return s._n=!0,s._c=!0,s._d=!0,s}function Me(e,t){if(ft===null)return e;const n=lo(ft),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[o,r,u,d=Oe]=t[l];o&&(ve(o)&&(o={mounted:o,updated:o}),o.deep&&Zt(r),s.push({dir:o,instance:n,value:r,oldValue:void 0,arg:u,modifiers:d}))}return e}function Nn(e,t,n,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const u=t&&t._mount;u&&(u._latest=e,e._mount=u)}else if(s==="mounted"){const u=e._latest;e._mount=e._latest=void 0,u&&(l=u,u._mount=void 0)}const o=l.dirs,r=t&&t.dirs;for(let u=0;u<o.length;u++){let d=o[u];r?d.oldValue=r[u].value:s==="mounted"&&d.oldValue!==void 0&&(d=et({},d,{oldValue:void 0}));let p=d.dir[s];p&&(an(),Bt(p,n,8,[e.el,d,l,t]),rn())}}function Yc(e,t){if(gt){let n=gt.provides;const s=gt.parent&&gt.parent.provides;s===n&&(n=gt.provides=Object.create(s)),n[e]=t}}function kl(e,t,n=!1){const s=Zr();if(s||us){let l=us?us._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return n&&ve(t)?t.call(s&&s.proxy):t}}const Xc=Symbol.for("v-scx"),Zc=()=>kl(Xc);function ed(e,t){return mi(e,null,t)}function Ze(e,t,n){return mi(e,t,n)}function mi(e,t,n=Oe){const{immediate:s,deep:l,flush:o,once:r}=n,u=et({},n),d=t&&s||!t&&o!=="post";let p;if(Js){if(o==="sync"){const F=Zc();p=F.__watcherHandles||(F.__watcherHandles=[])}else if(!d){const F=()=>{};return F.stop=on,F.resume=on,F.pause=on,F}}let f=gt,m;if(f&&nr()!==f.scope)if(f.scope.active){const F=f.scope.run(()=>new tr);F.run(()=>_c(()=>Promise.resolve().then(()=>{f=null,m&&(m.i=null)}))),u.onStop=()=>F.stop()}else f=null;u.call=(F,q,K)=>Bt(F,f,q,K);let w=!1;o==="post"?u.scheduler=F=>{F.i=f,dt(F,f&&f.suspense)}:o!=="sync"&&(w=!0,u.scheduler=(F,q)=>{q?F():Zl(F)}),u.augmentJob=F=>{m=F,t&&(F.flags|=4),w&&(F.flags|=2,f&&(F.id=f.uid,F.i=f))};const L=Kc(e,t,u);return Js&&(p?p.push(L):d&&L()),L}function td(e,t,n){const s=this.proxy,l=qe(e)?e.includes(".")?Sr(s,e):()=>s[e]:e.bind(s,s);let o;ve(t)?o=t:(o=t.handler,n=t);const r=il(this),u=mi(l,o.bind(s),n);return r(),u}function Sr(e,t){const n=t.split(".");return()=>{let s=e;for(let l=0;l<n.length&&s;l++)s=s[n[l]];return s}}const Mn=new WeakMap,Mr=Symbol("_vte"),eo=e=>e.__isTeleport,Kn=e=>e&&(e.disabled||e.disabled===""),nd=e=>e&&(e.defer||e.defer===""),Hi=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ki=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Uo=(e,t)=>{const n=e&&e.to;return qe(n)?t?t(n):null:n},sd={name:"Teleport",__isTeleport:!0,process(e,t,n,s,l,o,r,u,d,p){const{mc:f,pc:m,pbc:w,o:{insert:L,querySelector:F,createText:q,createComment:K,parentNode:B}}=p,E=Kn(t.props);let{dynamicChildren:I}=t;const V=(g,M,T)=>{g.shapeFlag&16&&f(g.children,M,T,l,o,r,u,d)},H=(g=t)=>{const M=Kn(g.props),T=g.target=Uo(g.props,F),U=Ho(T,g,q,L);T&&(r!=="svg"&&Hi(T)?r="svg":r!=="mathml"&&Ki(T)&&(r="mathml"),l&&l.isCE&&(l.ce._teleportTargets||(l.ce._teleportTargets=new Set)).add(T),M||(V(g,T,U),$s(g,!1)))},C=g=>{const M=()=>{if(Mn.get(g)===M){if(Mn.delete(g),Kn(g.props)){const T=B(g.el)||n;V(g,T,g.anchor),$s(g,!0)}H(g)}};Mn.set(g,M),dt(M,o)};if(e==null){const g=t.el=q(""),M=t.anchor=q("");if(L(g,n,s),L(M,n,s),nd(t.props)||o&&o.pendingBranch){C(t);return}E&&(V(t,n,M),$s(t,!0)),H()}else{t.el=e.el;const g=t.anchor=e.anchor,M=Mn.get(e);if(M){M.flags|=8,Mn.delete(e),C(t);return}t.targetStart=e.targetStart;const T=t.target=e.target,U=t.targetAnchor=e.targetAnchor,oe=Kn(e.props),J=oe?n:T,ee=oe?g:U;if(r==="svg"||Hi(T)?r="svg":(r==="mathml"||Ki(T))&&(r="mathml"),I?(w(e.dynamicChildren,I,J,l,o,r,u),vi(e,t,!0)):d||m(e,t,J,ee,l,o,r,u,!1),E)oe?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):ml(t,n,g,p,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const ye=Uo(t.props,F);ye&&(t.target=ye,ml(t,ye,null,p,0))}else oe&&ml(t,T,U,p,1);$s(t,E)}},remove(e,t,n,{um:s,o:{remove:l}},o){const{shapeFlag:r,children:u,anchor:d,targetStart:p,targetAnchor:f,target:m,props:w}=e,L=Kn(w),F=o||!L,q=Mn.get(e);if(q&&(q.flags|=8,Mn.delete(e)),m&&(l(p),l(f)),o&&l(d),!q&&(L||m)&&r&16)for(let K=0;K<u.length;K++){const B=u[K];s(B,t,n,F,!!B.dynamicChildren)}},move:ml,hydrate:ld};function ml(e,t,n,{o:{insert:s},m:l},o=2){o===0&&(e.targetStart&&s(e.targetStart,t,n),s(e.targetAnchor,t,n),n=e.targetAnchor);const{el:r,anchor:u,shapeFlag:d,children:p,props:f}=e,m=o===2;if(m&&s(r,t,n),!Mn.has(e)&&(!m||Kn(f))&&d&16)for(let w=0;w<p.length;w++)l(p[w],t,n,2);m&&s(u,t,n)}function ld(e,t,n,s,l,o,{o:{nextSibling:r,parentNode:u,querySelector:d,insert:p,createText:f}},m){function w(K,B){let E=B;for(;E;){if(E&&E.nodeType===8){if(E.data==="teleport start anchor")t.targetStart=E;else if(E.data==="teleport anchor"){t.targetAnchor=E,K._lpa=t.targetAnchor&&r(t.targetAnchor);break}}E=r(E)}}function L(K,B){B.anchor=m(r(K),B,u(K),n,s,l,o)}const F=t.target=Uo(t.props,d),q=Kn(t.props);if(F){const K=F._lpa||F.firstChild;if(t.shapeFlag&16)if(q)w(F,K),L(e,t),t.targetAnchor||Ho(F,t,f,p,u(e)===F?e:null);else{t.anchor=r(e),w(F,K);const B=!!t.targetAnchor;B||Ho(F,t,f,p),m(B?K&&r(K):null,t,F,n,s,l,o,t.targetAnchor)}$s(t,q)}else q&&t.shapeFlag&16&&(L(e,t),t.targetStart=e,t.targetAnchor=r(e));return t.anchor&&r(t.anchor)}const od=sd;function $s(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Ho(e,t,n,s,l=null){const o=t.targetStart=n(""),r=t.targetAnchor=n("");return o[Mr]=r,e&&(s(o,e,l),s(r,e,l)),r}const xt=Symbol("_leaveCb"),Ts=Symbol("_enterCb");function id(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Lt(()=>{e.isMounted=!0}),At(()=>{e.isUnmounting=!0}),e}const Ot=[Function,Array],Tr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Ot,onEnter:Ot,onAfterEnter:Ot,onEnterCancelled:Ot,onBeforeLeave:Ot,onLeave:Ot,onAfterLeave:Ot,onLeaveCancelled:Ot,onBeforeAppear:Ot,onAppear:Ot,onAfterAppear:Ot,onAppearCancelled:Ot},ad={name:"BaseTransition",props:Tr,setup(e,{slots:t}){const n=Zr(),s=id();return()=>{const l=t.default&&Ar(t.default(),!0),o=l&&l.length?Pr(l):n.subTree?j():void 0;if(!o)return;const r=Ce(e),{mode:u}=r;if(s.isLeaving)return xo(o);const d=Ll(o);if(!d)return xo(o);const p=Ko(d,r,s,n);d.type!==ot&&Yn(d,p);let f=n.subTree&&Ll(n.subTree);if(f&&f.type!==ot&&!Wn(f,d)&&Ks(n.subTree)){let m=Ko(f,r,s,n);if(Yn(f,m),u==="out-in"&&d.type!==ot)return s.isLeaving=!0,m.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const w=()=>{n.job.flags&8||n.update()};w.i=n,Zl(w)}else n.update();delete m.afterLeave,f=void 0},xo(o);u==="in-out"&&d.type!==ot?m.delayLeave=(w,L,F)=>{const q=Er(s,f);q[String(f.key)]=f,w[xt]=()=>{L(),w[xt]=void 0,delete p.delayedLeave,delete m.delayLeave,f=void 0},p.delayedLeave=()=>{F(),delete p.delayedLeave,delete m.delayLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return o}}};function Pr(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==ot){t=n;break}}return t}const rd=ad;function Er(e,t){const{leavingVNodes:n}=e;let s=n.get(t.type);return s||(s=Object.create(null),n.set(t.type,s)),s}function Ko(e,t,n,s){const{appear:l,mode:o,persisted:r=!1,onBeforeEnter:u,onEnter:d,onAfterEnter:p,onEnterCancelled:f,onBeforeLeave:m,onLeave:w,onAfterLeave:L,onLeaveCancelled:F,onBeforeAppear:q,onAppear:K,onAfterAppear:B,onAppearCancelled:E}=t,I=String(e.key),V=Er(n,e),H=(M,T)=>{M&&Bt(M,s,9,T)},C=(M,T)=>{const U=T[1];H(M,T),ce(M)?M.every(oe=>oe.length<=1)&&U():M.length<=1&&U()},g={mode:o,persisted:r,beforeEnter(M){let T=u;if(!n.isMounted)if(l)T=q||u;else return;M[xt]&&M[xt](!0);const U=V[I];if(U&&Wn(e,U)){let oe=U.el[xt];if(!oe){const J=Ks(U);oe=J&&J.el[xt]}oe&&oe()}H(T,[M])},enter(M){if(M[xt]){g.delayedLeave&&g.delayedLeave();return}let T=d,U=p,oe=f;if(!n.isMounted)if(l)T=K||d,U=B||p,oe=E||f;else return;let J=!1;M[Ts]=ye=>{J||(J=!0,ye?H(oe,[M]):H(U,[M]),g.delayedLeave&&g.delayedLeave(),M[Ts]=void 0)};const ee=M[Ts].bind(null,!1);T?C(T,[M,ee]):ee()},leave(M,T){const U=String(e.key);if(M[Ts]&&M[Ts](!0),n.isUnmounting)return T();H(m,[M]);let oe=!1;M[xt]=ee=>{oe||(oe=!0,T(),ee?H(F,[M]):H(L,[M]),M[xt]=void 0,V[U]===e&&delete V[U])};const J=M[xt].bind(null,!1);V[U]=e,w?C(w,[M,J]):J()},clone(M){const T=Ko(M,t,n,s);return T.afterLeave=()=>{g.afterLeave&&g.afterLeave()},T.delayLeave=(U,oe,J)=>{g.delayLeave?g.delayLeave(U,oe,J):J()},T.delayedLeave=()=>{g.delayedLeave&&g.delayedLeave()},T}};return g}function xo(e){if(to(e))return e=zn(e),e.children=null,e}function Ll(e){if(!to(e))return eo(e.type)&&e.children?Pr(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ve(n.default))return n.default()}}function Yn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Yn(eo(n.type)&&Ll(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&Yn(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===ne&&ce(e.children)){const n=Nr(e.children,!1);n&&Yn(n,t)}}function Ar(e,t=!1,n){let s=[],l=0;for(let o=0;o<e.length;o++){let r=e[o];const u=n==null?r.key:String(n)+String(r.key!=null?r.key:o);r.type===ne?(r.patchFlag&128&&l++,s=s.concat(Ar(r.children,t,u))):(t||r.type!==ot)&&s.push(u!=null?zn(r,{key:u}):r)}if(l>1)for(let o=0;o<s.length;o++)s[o].patchFlag=-2;return s}function Ks(e){if(e.component)return Ks(e.component.subTree);if(e.type===ne){const t=ce(e.children)&&Nr(e.children,!1);return t?Ks(t):void 0}if(e.type!==ot)return e}function $r(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Wi(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const zl=new WeakMap;function Fs(e,t,n,s,l=!1){if(ce(e)){e.forEach((q,K)=>Fs(q,t&&(ce(t)?t[K]:t),n,s,l));return}if(rs(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Fs(e,t,n,s.component.subTree);return}const o=s.shapeFlag&4?lo(s.component):s.el,r=l?null:o,{i:u,r:d}=e,p=t&&t.r,f=u.refs===Oe?u.refs={}:u.refs,m=u.setupState,w=Ce(m),L=m===Oe?Ka:q=>Wi(f,q)?!1:Se(w,q),F=(q,K)=>!(K&&Wi(f,K));if(p!=null&&p!==d){if(Gi(t),qe(p))f[p]=null,L(p)&&(m[p]=null);else if(Xe(p)){const q=t;F(p,q.k)&&(p.value=null),q.k&&(f[q.k]=null)}}if(ve(d))ol(d,u,12,[r,f]);else{const q=qe(d),K=Xe(d);if(q||K){const B=()=>{if(e.f){const E=q?L(d)?m[d]:f[d]:F()||!e.k?d.value:f[e.k];if(l)ce(E)&&li(E,o);else if(ce(E))E.includes(o)||E.push(o);else if(q)f[d]=[o],L(d)&&(m[d]=f[d]);else{const I=[o];F(d,e.k)&&(d.value=I),e.k&&(f[e.k]=I)}}else q?(f[d]=r,L(d)&&(m[d]=r)):K&&(F(d,e.k)&&(d.value=r),e.k&&(f[e.k]=r))};if(r){const E=()=>{B(),zl.delete(e)};E.id=-1,zl.set(e,E),dt(E,n)}else Gi(e),B()}}}function Gi(e){const t=zl.get(e);t&&(t.flags|=8,zl.delete(e))}Jl().requestIdleCallback;Jl().cancelIdleCallback;const rs=e=>!!e.type.__asyncLoader,to=e=>e.type.__isKeepAlive;function ud(e,t){Lr(e,"a",t)}function cd(e,t){Lr(e,"da",t)}function Lr(e,t,n=gt){const s=e.__wdc||(e.__wdc=()=>{let l=n;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(Ws(t,s,n),n){let l=n.parent;for(;l&&l.parent;)to(l.parent.vnode)&&dd(s,t,n,l),l=l.parent}}function dd(e,t,n,s){const l=Ws(t,e,s,!0),o=Ws("um",()=>li(s[t],l),n);o.flags=16}function Ws(e,t,n=gt,s=!1){if(n){const l=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...r)=>{an();const u=il(n),d=Bt(t,n,e,r);return u(),rn(),d});return s?l.unshift(o):l.push(o),o}}const kn=e=>(t,n=gt)=>{(!Js||e==="sp")&&Ws(e,(...s)=>t(...s),n)},fd=kn("bm"),Lt=kn("m"),pd=kn("bu"),md=kn("u"),At=kn("bum"),hd=kn("um"),gd=kn("sp"),vd=kn("rtg"),bd=kn("rtc");function yd(e,t=gt){Ws("ec",e,t)}const _d=Symbol.for("v-ndc");function ge(e,t,n,s){let l;const o=n,r=ce(e);if(r||qe(e)){const u=r&&vn(e);let d=!1,p=!1;u&&(d=!Tt(e),p=Qt(e),e=Yl(e)),l=new Array(e.length);for(let f=0,m=e.length;f<m;f++)l[f]=t(d?p?Ln(Et(e[f])):Et(e[f]):e[f],f,void 0,o)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let u=0;u<e;u++)l[u]=t(u+1,u,void 0,o)}else if($e(e))if(e[Symbol.iterator])l=Array.from(e,(u,d)=>t(u,d,void 0,o));else{const u=Object.keys(e);l=new Array(u.length);for(let d=0,p=u.length;d<p;d++){const f=u[d];l[d]=t(e[f],f,d,o)}}else l=[];return l}function fs(e,t,n,s,l,o){if(n==null&&(n={}),ft.ce||ft.parent&&rs(ft.parent)&&ft.parent.ce){const p=n,f=Object.keys(p).length>0;return t!=="default"&&(p.name=t),b(),Te(ne,null,[y("slot",p,s&&s())],f?-2:64)}let r=e[t];r&&r._c&&(r._d=!1);const u=bn.length;b();let d;try{const p=r&&zr(r(n)),f=n.key||o||p&&p.key;d=Te(ne,{key:(f&&!Wt(f)?f:`_${t}`)+(!p&&s?"_fb":"")},p||(s?s():[]),p&&e._===1?64:-2)}catch(p){for(let f=bn.length;f>u;f--)bi();throw p}finally{r&&r._c&&(r._d=!0)}return d}function zr(e){return e.some(t=>ps(t)?!(t.type===ot||t.type===ne&&!zr(t.children)):!0)?e:null}const Wo=e=>e?eu(e)?lo(e):Wo(e.parent):null,Vs=et(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Wo(e.parent),$root:e=>Wo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Or(e),$forceUpdate:e=>e.f||(e.f=()=>{Zl(e.update)}),$nextTick:e=>e.n||(e.n=Jn.bind(e.proxy)),$watch:e=>td.bind(e)}),ko=(e,t)=>e!==Oe&&!e.__isScriptSetup&&Se(e,t),wd={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:l,props:o,accessCache:r,type:u,appContext:d}=e;if(t[0]!=="$"){const w=r[t];if(w!==void 0)switch(w){case 1:return s[t];case 2:return l[t];case 4:return n[t];case 3:return o[t]}else{if(ko(s,t))return r[t]=1,s[t];if(l!==Oe&&Se(l,t))return r[t]=2,l[t];if(Se(o,t))return r[t]=3,o[t];if(n!==Oe&&Se(n,t))return r[t]=4,n[t];Go&&(r[t]=0)}}const p=Vs[t];let f,m;if(p)return t==="$attrs"&&lt(e.attrs,"get",""),p(e);if((f=u.__cssModules)&&(f=f[t]))return f;if(n!==Oe&&Se(n,t))return r[t]=4,n[t];if(m=d.config.globalProperties,Se(m,t))return m[t]},set({_:e},t,n){const{data:s,setupState:l,ctx:o}=e;return ko(l,t)?(l[t]=n,!0):s!==Oe&&Se(s,t)?(s[t]=n,!0):Se(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:l,props:o,type:r}},u){let d;return!!(n[u]||e!==Oe&&u[0]!=="$"&&Se(e,u)||ko(t,u)||Se(o,u)||Se(s,u)||Se(Vs,u)||Se(l.config.globalProperties,u)||(d=r.__cssModules)&&d[u])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Se(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Qi(e){return ce(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Go=!0;function xd(e){const t=Or(e),n=e.proxy,s=e.ctx;Go=!1,t.beforeCreate&&Ji(t.beforeCreate,e,"bc");const{data:l,computed:o,methods:r,watch:u,provide:d,inject:p,created:f,beforeMount:m,mounted:w,beforeUpdate:L,updated:F,activated:q,deactivated:K,beforeDestroy:B,beforeUnmount:E,destroyed:I,unmounted:V,render:H,renderTracked:C,renderTriggered:g,errorCaptured:M,serverPrefetch:T,expose:U,inheritAttrs:oe,components:J,directives:ee,filters:ye}=t;if(p&&kd(p,s,null),r)for(const xe in r){const pe=r[xe];ve(pe)&&(s[xe]=pe.bind(n))}if(l){const xe=l.call(n,n);$e(xe)&&(e.data=it(xe))}if(Go=!0,o)for(const xe in o){const pe=o[xe],at=ve(pe)?pe.bind(n,n):ve(pe.get)?pe.get.bind(n,n):on,je=!ve(pe)&&ve(pe.set)?pe.set.bind(n):on,re=G({get:at,set:je});Object.defineProperty(s,xe,{enumerable:!0,configurable:!0,get:()=>re.value,set:Ue=>re.value=Ue})}if(u)for(const xe in u)Rr(u[xe],s,n,xe);if(d){const xe=ve(d)?d.call(n):d;Reflect.ownKeys(xe).forEach(pe=>{Yc(pe,xe[pe])})}f&&Ji(f,e,"c");function we(xe,pe){ce(pe)?pe.forEach(at=>xe(at.bind(n))):pe&&xe(pe.bind(n))}if(we(fd,m),we(Lt,w),we(pd,L),we(md,F),we(ud,q),we(cd,K),we(yd,M),we(bd,C),we(vd,g),we(At,E),we(hd,V),we(gd,T),ce(U))if(U.length){const xe=e.exposed||(e.exposed={});U.forEach(pe=>{Object.defineProperty(xe,pe,{get:()=>n[pe],set:at=>n[pe]=at,enumerable:!0})})}else e.exposed||(e.exposed={});H&&e.render===on&&(e.render=H),oe!=null&&(e.inheritAttrs=oe),J&&(e.components=J),ee&&(e.directives=ee),T&&$r(e)}function kd(e,t,n=on){ce(e)&&(e=Qo(e));for(const s in e){const l=e[s];let o;$e(l)?"default"in l?o=kl(l.from||s,l.default,!0):o=kl(l.from||s):o=kl(l),Xe(o)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>o.value,set:r=>o.value=r}):t[s]=o}}function Ji(e,t,n){Bt(ce(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function Rr(e,t,n,s){let l=s.includes(".")?Sr(n,s):()=>n[s];if(qe(e)){const o=t[e];ve(o)&&Ze(l,o)}else if(ve(e))Ze(l,e.bind(n));else if($e(e))if(ce(e))e.forEach(o=>Rr(o,t,n,s));else{const o=ve(e.handler)?e.handler.bind(n):t[e.handler];ve(o)&&Ze(l,o,e)}}function Or(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:l,optionsCache:o,config:{optionMergeStrategies:r}}=e.appContext,u=o.get(t);let d;return u?d=u:!l.length&&!n&&!s?d=t:(d={},l.length&&l.forEach(p=>Rl(d,p,r,!0)),Rl(d,t,r)),$e(t)&&o.set(t,d),d}function Rl(e,t,n,s=!1){const{mixins:l,extends:o}=t;o&&Rl(e,o,n,!0),l&&l.forEach(r=>Rl(e,r,n,!0));for(const r in t)if(!(s&&r==="expose")){const u=Cd[r]||n&&n[r];e[r]=u?u(e[r],t[r]):t[r]}return e}const Cd={data:Yi,props:Xi,emits:Xi,methods:Ls,computed:Ls,beforeCreate:mt,created:mt,beforeMount:mt,mounted:mt,beforeUpdate:mt,updated:mt,beforeDestroy:mt,beforeUnmount:mt,destroyed:mt,unmounted:mt,activated:mt,deactivated:mt,errorCaptured:mt,serverPrefetch:mt,components:Ls,directives:Ls,watch:Md,provide:Yi,inject:Sd};function Yi(e,t){return t?e?function(){return et(ve(e)?e.call(this,this):e,ve(t)?t.call(this,this):t)}:t:e}function Sd(e,t){return Ls(Qo(e),Qo(t))}function Qo(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function mt(e,t){return e?[...new Set([].concat(e,t))]:t}function Ls(e,t){return e?et(Object.create(null),e,t):t}function Xi(e,t){return e?ce(e)&&ce(t)?[...new Set([...e,...t])]:et(Object.create(null),Qi(e),Qi(t??{})):t}function Md(e,t){if(!e)return t;if(!t)return e;const n=et(Object.create(null),e);for(const s in t)n[s]=mt(e[s],t[s]);return n}function Ir(){return{app:null,config:{isNativeTag:Ka,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Td=0;function Pd(e,t){return function(s,l=null){ve(s)||(s=et({},s)),l!=null&&!$e(l)&&(l=null);const o=Ir(),r=new WeakSet,u=[];let d=!1;const p=o.app={_uid:Td++,_component:s,_props:l,_container:null,_context:o,_instance:null,version:rf,get config(){return o.config},set config(f){},use(f,...m){return r.has(f)||(f&&ve(f.install)?(r.add(f),f.install(p,...m)):ve(f)&&(r.add(f),f(p,...m))),p},mixin(f){return o.mixins.includes(f)||o.mixins.push(f),p},component(f,m){return m?(o.components[f]=m,p):o.components[f]},directive(f,m){return m?(o.directives[f]=m,p):o.directives[f]},mount(f,m,w){if(!d){const L=p._ceVNode||y(s,l);return L.appContext=o,w===!0?w="svg":w===!1&&(w=void 0),e(L,f,w),d=!0,p._container=f,f.__vue_app__=p,lo(L.component)}},onUnmount(f){u.push(f)},unmount(){d&&(Bt(u,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(f,m){return o.provides[f]=m,p},runWithContext(f){const m=us;us=p;try{return f()}finally{us=m}}};return p}}let us=null;const Ed=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Ut(t)}Modifiers`]||e[`${Dn(t)}Modifiers`];function Ad(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||Oe;let l=n;const o=t.startsWith("update:"),r=o&&Ed(s,t.slice(7));r&&(r.trim&&(l=n.map(f=>qe(f)?f.trim():f)),r.number&&(l=l.map(ll)));let u,d=s[u=go(t)]||s[u=go(Ut(t))];!d&&o&&(d=s[u=go(Dn(t))]),d&&Bt(d,e,6,l);const p=s[u+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[u])return;e.emitted[u]=!0,Bt(p,e,6,l)}}const $d=new WeakMap;function Dr(e,t,n=!1){const s=n?$d:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const o=e.emits;let r={},u=!1;if(!ve(e)){const d=p=>{const f=Dr(p,t,!0);f&&(u=!0,et(r,f))};!n&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}return!o&&!u?($e(e)&&s.set(e,null),null):(ce(o)?o.forEach(d=>r[d]=null):et(r,o),$e(e)&&s.set(e,r),r)}function no(e,t){return!e||!Wl(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Se(e,t[0].toLowerCase()+t.slice(1))||Se(e,Dn(t))||Se(e,t))}function Zi(e){const{type:t,vnode:n,proxy:s,withProxy:l,propsOptions:[o],slots:r,attrs:u,emit:d,render:p,renderCache:f,props:m,data:w,setupState:L,ctx:F,inheritAttrs:q}=e,K=$l(e);let B,E;try{if(n.shapeFlag&4){const V=l||s,H=V;B=tn(p.call(H,V,f,m,L,w,F)),E=u}else{const V=t;B=tn(V.length>1?V(m,{attrs:u,slots:r,emit:d}):V(m,null)),E=t.props?u:Ld(u)}}catch(V){bn.length=0,Xl(V,e,1),B=y(ot)}let I=B;if(E&&q!==!1){const V=Object.keys(E),{shapeFlag:H}=I;V.length&&H&7&&(o&&V.some(Gl)&&(E=zd(E,o)),I=zn(I,E,!1,!0))}if(n.dirs&&(I=zn(I,null,!1,!0),I.dirs=I.dirs?I.dirs.concat(n.dirs):n.dirs),n.transition){const V=eo(I.type)&&Ll(I)||I;Yn(V,n.transition)}return B=I,$l(K),B}function Nr(e,t=!0){let n;for(let s=0;s<e.length;s++){const l=e[s];if(ps(l)){if(l.type!==ot||l.children==="v-if"){if(n)return;n=l}}else return}return n}const Ld=e=>{let t;for(const n in e)(n==="class"||n==="style"||Wl(n))&&((t||(t={}))[n]=e[n]);return t},zd=(e,t)=>{const n={};for(const s in e)(!Gl(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function Rd(e,t,n){const{props:s,children:l,component:o}=e,{props:r,children:u,patchFlag:d}=t,p=o.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&d>=0){if(d&1024)return!0;if(d&16)return s?ea(s,r,p):!!r;if(d&8){const f=t.dynamicProps;for(let m=0;m<f.length;m++){const w=f[m];if(Br(r,s,w)&&!no(p,w))return!0}}}else return(l||u)&&(!u||!u.$stable)?!0:s===r?!1:s?r?ea(s,r,p):!0:!!r;return!1}function ea(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const o=s[l];if(!Se(e,o)||Br(t,e,o)&&!no(n,o))return!0}return!1}function Br(e,t,n){const s=e[n],l=t[n];return n==="style"&&$e(s)&&$e(l)?!Gt(s,l):s!==l}function Od({vnode:e,parent:t,suspense:n},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const Fr={},Vr=()=>Object.create(Fr),qr=e=>Object.getPrototypeOf(e)===Fr;function Id(e,t,n,s=!1){const l={},o=Vr();e.propsDefaults=Object.create(null),jr(e,t,l,o);for(const r in e.propsOptions[0])r in l||(l[r]=void 0);n?e.props=s?l:Nc(l):e.type.props?e.props=l:e.props=o,e.attrs=o}function Dd(e,t,n,s){const{props:l,attrs:o,vnode:{patchFlag:r}}=e,u=Ce(l),[d]=e.propsOptions;let p=!1;if((s||r>0)&&!(r&16)){if(r&8){const f=e.vnode.dynamicProps;for(let m=0;m<f.length;m++){let w=f[m];if(no(e.emitsOptions,w))continue;const L=t[w];if(d)if(Se(o,w))L!==o[w]&&(o[w]=L,p=!0);else{const F=Ut(w);l[F]=Jo(d,u,F,L,e,!1)}else L!==o[w]&&(o[w]=L,p=!0)}}}else{jr(e,t,l,o)&&(p=!0);let f;for(const m in u)(!t||!Se(t,m)&&((f=Dn(m))===m||!Se(t,f)))&&(d?n&&(n[m]!==void 0||n[f]!==void 0)&&(l[m]=Jo(d,u,m,void 0,e,!0)):delete l[m]);if(o!==u)for(const m in o)(!t||!Se(t,m))&&(delete o[m],p=!0)}p&&hn(e.attrs,"set","")}function jr(e,t,n,s){const[l,o]=e.propsOptions;let r=!1,u;if(t)for(let d in t){if(Ds(d))continue;const p=t[d];let f;l&&Se(l,f=Ut(d))?!o||!o.includes(f)?n[f]=p:(u||(u={}))[f]=p:no(e.emitsOptions,d)||(!(d in s)||p!==s[d])&&(s[d]=p,r=!0)}if(o){const d=Ce(n),p=u||Oe;for(let f=0;f<o.length;f++){const m=o[f];n[m]=Jo(l,d,m,p[m],e,!Se(p,m))}}return r}function Jo(e,t,n,s,l,o){const r=e[n];if(r!=null){const u=Se(r,"default");if(u&&s===void 0){const d=r.default;if(r.type!==Function&&!r.skipFactory&&ve(d)){const{propsDefaults:p}=l;if(n in p)s=p[n];else{const f=il(l);s=p[n]=d.call(null,t),f()}}else s=d;l.ce&&l.ce._setProp(n,s)}r[0]&&(o&&!u?s=!1:r[1]&&(s===""||s===Dn(n))&&(s=!0))}return s}const Nd=new WeakMap;function Ur(e,t,n=!1){const s=n?Nd:t.propsCache,l=s.get(e);if(l)return l;const o=e.props,r={},u=[];let d=!1;if(!ve(e)){const f=m=>{d=!0;const[w,L]=Ur(m,t,!0);et(r,w),L&&u.push(...L)};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!o&&!d)return $e(e)&&s.set(e,Gn),Gn;if(ce(o))for(let f=0;f<o.length;f++){const m=Ut(o[f]);ta(m)&&(r[m]=Oe)}else if(o)for(const f in o){const m=Ut(f);if(ta(m)){const w=o[f],L=r[m]=ce(w)||ve(w)?{type:w}:et({},w),F=L.type;let q=!1,K=!0;if(ce(F))for(let B=0;B<F.length;++B){const E=F[B],I=ve(E)&&E.name;if(I==="Boolean"){q=!0;break}else I==="String"&&(K=!1)}else q=ve(F)&&F.name==="Boolean";L[0]=q,L[1]=K,(q||Se(L,"default"))&&u.push(m)}}const p=[r,u];return $e(e)&&s.set(e,p),p}function ta(e){return e[0]!=="$"&&!Ds(e)}const hi=e=>e==="_"||e==="_ctx"||e==="$stable",gi=e=>ce(e)?e.map(tn):[tn(e)],Bd=(e,t,n)=>{if(t._n)return t;const s=be((...l)=>gi(t(...l)),n);return s._c=!1,s},Hr=(e,t,n)=>{const s=e._ctx;for(const l in e){if(hi(l))continue;const o=e[l];if(ve(o))t[l]=Bd(l,o,s);else if(o!=null){const r=gi(o);t[l]=()=>r}}},Kr=(e,t)=>{const n=gi(t);e.slots.default=()=>n},Wr=(e,t,n)=>{for(const s in t)(n||!hi(s))&&(e[s]=t[s])},Fd=(e,t,n)=>{const s=e.slots=Vr();if(e.vnode.shapeFlag&32){const l=t._;l?(Wr(s,t,n),n&&Ya(s,"_",l,!0)):Hr(t,s)}else t&&Kr(e,t)},Vd=(e,t,n)=>{const{vnode:s,slots:l}=e;let o=!0,r=Oe;if(s.shapeFlag&32){const u=t._;u?n&&u===1?o=!1:Wr(l,t,n):(o=!t.$stable,Hr(t,l)),r=t}else t&&(Kr(e,t),r={default:1});if(o)for(const u in l)!hi(u)&&r[u]==null&&delete l[u]},dt=Wd;function qd(e){return jd(e)}function jd(e,t){const n=Jl();n.__VUE__=!0;const{insert:s,remove:l,patchProp:o,createElement:r,createText:u,createComment:d,setText:p,setElementText:f,parentNode:m,nextSibling:w,setScopeId:L=on,insertStaticContent:F}=e,q=(_,v,S,P=null,D=null,z=null,W=void 0,Q=null,$=!!v.dynamicChildren)=>{if(_===v)return;_&&!Wn(_,v)&&(P=te(_),Ue(_,D,z,!0),_=null),v.patchFlag===-2&&($=!1,v.dynamicChildren=null),v.dynamicChildren&&_&&_.dynamicChildren&&_.dynamicChildren.hasOnce&&(v.dynamicChildren===Gn&&(v.dynamicChildren=[]),v.dynamicChildren.hasOnce=!0);const{type:A,ref:R,shapeFlag:N}=v;switch(A){case so:K(_,v,S,P);break;case ot:B(_,v,S,P);break;case Cl:_==null&&E(v,S,P,W);break;case ne:J(_,v,S,P,D,z,W,Q,$);break;default:N&1?H(_,v,S,P,D,z,W,Q,$):N&6?ee(_,v,S,P,D,z,W,Q,$):(N&64||N&128)&&A.process(_,v,S,P,D,z,W,Q,$,vt)}R!=null&&D?Fs(R,_&&_.ref,z,v||_,!v):R==null&&_&&_.ref!=null&&Fs(_.ref,null,z,_,!0)},K=(_,v,S,P)=>{if(_==null)s(v.el=u(v.children),S,P);else{const D=v.el=_.el;v.children!==_.children&&p(D,v.children)}},B=(_,v,S,P)=>{_==null?s(v.el=d(v.children||""),S,P):v.el=_.el},E=(_,v,S,P)=>{[_.el,_.anchor]=F(_.children,v,S,P,_.el,_.anchor)},I=({el:_,anchor:v},S,P)=>{let D;for(;_&&_!==v;)D=w(_),s(_,S,P),_=D;s(v,S,P)},V=({el:_,anchor:v})=>{let S;for(;_&&_!==v;)S=w(_),l(_),_=S;l(v)},H=(_,v,S,P,D,z,W,Q,$)=>{if(v.type==="svg"?W="svg":v.type==="math"&&(W="mathml"),_==null)C(v,S,P,D,z,W,Q,$);else{const A=_.el&&_.el._isVueCE?_.el:null;try{A&&A._beginPatch(),T(_,v,D,z,W,Q,$)}finally{A&&A._endPatch()}}},C=(_,v,S,P,D,z,W,Q)=>{let $,A;const{props:R,shapeFlag:N,transition:X,dirs:se}=_;if($=_.el=r(_.type,z,R&&R.is,R),N&8?f($,_.children):N&16&&M(_.children,$,null,P,D,Co(_,z),W,Q),se&&Nn(_,null,P,"created"),g($,_,_.scopeId,W,P),R){for(const ue in R)ue!=="value"&&!Ds(ue)&&o($,ue,null,R[ue],z,P);"value"in R&&o($,"value",null,R.value,z),(A=R.onVnodeBeforeMount)&&Yt(A,P,_)}se&&Nn(_,null,P,"beforeMount");const de=Ud(D,X);de?X.beforeEnter($):X&&!X.persisted&&($[Kd]=!0),s($,v,S),((A=R&&R.onVnodeMounted)||de||se)&&dt(()=>{try{A&&Yt(A,P,_),de&&X.enter($),se&&Nn(_,null,P,"mounted")}finally{}},D)},g=(_,v,S,P,D)=>{if(S&&L(_,S),P)for(let z=0;z<P.length;z++)L(_,P[z]);if(D){let z=D.subTree;if(v===z||Qr(z.type)&&(z.ssContent===v||z.ssFallback===v)){const W=D.vnode;g(_,W,W.scopeId,W.slotScopeIds,D.parent)}}},M=(_,v,S,P,D,z,W,Q,$=0)=>{for(let A=$;A<_.length;A++){const R=_[A]=Q?mn(_[A]):tn(_[A]);q(null,R,v,S,P,D,z,W,Q)}},T=(_,v,S,P,D,z,W)=>{const Q=v.el=_.el;let{patchFlag:$,dynamicChildren:A,dirs:R}=v;$|=_.patchFlag&16;const N=_.props||Oe,X=v.props||Oe;let se;if(S&&Bn(S,!1),(se=X.onVnodeBeforeUpdate)&&Yt(se,S,v,_),R&&Nn(v,_,S,"beforeUpdate"),S&&Bn(S,!0),A&&(!_.dynamicChildren||_.dynamicChildren.length!==A.length)&&($=0,W=!1,A=null),(N.innerHTML&&X.innerHTML==null||N.textContent&&X.textContent==null)&&f(Q,""),A?U(_.dynamicChildren,A,Q,S,P,Co(v,D),z):W||pe(_,v,Q,null,S,P,Co(v,D),z,!1),$>0){if($&16)oe(Q,N,X,S,D);else if($&2&&N.class!==X.class&&o(Q,"class",null,X.class,D),$&4&&o(Q,"style",N.style,X.style,D),$&8){const de=v.dynamicProps;for(let ue=0;ue<de.length;ue++){const me=de[ue],_e=N[me],ze=X[me];(ze!==_e||me==="value")&&o(Q,me,_e,ze,D,S)}}$&1&&_.children!==v.children&&f(Q,v.children)}else!W&&A==null&&oe(Q,N,X,S,D);((se=X.onVnodeUpdated)||R)&&dt(()=>{se&&Yt(se,S,v,_),R&&Nn(v,_,S,"updated")},P)},U=(_,v,S,P,D,z,W)=>{for(let Q=0;Q<v.length;Q++){const $=_[Q],A=v[Q],R=$.el||qs($),N=R&&($.type===ne||!Wn($,A)||$.shapeFlag&198)?m(R):S;q($,A,N,null,P,D,z,W,!0)}},oe=(_,v,S,P,D)=>{if(v!==S){if(v!==Oe)for(const z in v)!Ds(z)&&!(z in S)&&o(_,z,v[z],null,D,P);for(const z in S){if(Ds(z))continue;const W=S[z],Q=v[z];W!==Q&&z!=="value"&&o(_,z,Q,W,D,P)}"value"in S&&o(_,"value",v.value,S.value,D)}},J=(_,v,S,P,D,z,W,Q,$)=>{const A=v.el=_?_.el:u(""),R=v.anchor=_?_.anchor:u("");let{patchFlag:N,dynamicChildren:X,slotScopeIds:se}=v;se&&(Q=Q?Q.concat(se):se),_==null?(s(A,S,P),s(R,S,P),M(v.children||[],S,R,D,z,W,Q,$)):N>0&&N&64&&X&&_.dynamicChildren&&_.dynamicChildren.length===X.length?(U(_.dynamicChildren,X,S,D,z,W,Q),(v.key!=null||D&&v===D.subTree)&&vi(_,v,!0)):pe(_,v,S,R,D,z,W,Q,$)},ee=(_,v,S,P,D,z,W,Q,$)=>{v.slotScopeIds=Q,_==null?v.shapeFlag&512?D.ctx.activate(v,S,P,W,$):ye(v,S,P,D,z,W,$):Le(_,v,$)},ye=(_,v,S,P,D,z,W)=>{const Q=_.component=ef(_,P,D);if(to(_)&&(Q.ctx.renderer=vt),tf(Q,!1,W),Q.asyncDep){if(D&&D.registerDep(Q,we,W,z),!_.el){const $=Q.subTree=y(ot);B(null,$,v,S),_.placeholder=$.el}}else we(Q,_,v,S,D,z,W)},Le=(_,v,S)=>{const P=v.component=_.component;if(Rd(_,v,S))if(P.asyncDep&&!P.asyncResolved){v.el=_.el,v.placeholder=_.placeholder,xe(P,v,S);return}else P.next=v,P.update();else v.el=_.el,v.placeholder=_.placeholder,P.vnode=v},we=(_,v,S,P,D,z,W)=>{const Q=()=>{if(_.isMounted){let{next:N,bu:X,u:se,parent:de,vnode:ue}=_;{const pt=Gr(_);if(pt){N&&(N.el=ue.el,xe(_,N,W)),pt.asyncDep.then(()=>{const wt=()=>{_.job.flags&8||(D&&D.pendingBranch?dt(wt,D):A())};wt.flags=48,dt(wt,D)});return}}let me=N,_e;Bn(_,!1),N?(N.el=ue.el,xe(_,N,W)):N=ue,X&&xl(X),(_e=N.props&&N.props.onVnodeBeforeUpdate)&&Yt(_e,de,N,ue),Bn(_,!0);const ze=Zi(_),bt=_.subTree;_.subTree=ze,q(bt,ze,m(bt.el||qs(bt)),te(bt),_,D,z),N.el=ze.el,me===null&&Od(_,ze.el),se&&dt(se,D),(_e=N.props&&N.props.onVnodeUpdated)&&dt(()=>Yt(_e,de,N,ue),D)}else{let N;const{el:X,props:se}=v,{bm:de,m:ue,parent:me,root:_e,type:ze}=_,bt=rs(v);Bn(_,!1),de&&xl(de),!bt&&(N=se&&se.onVnodeBeforeMount)&&Yt(N,me,v),Bn(_,!0);{_e.ce&&_e.ce._hasShadowRoot()&&_e.ce._injectChildStyle(ze,_.parent?_.parent.type:void 0);const pt=_.subTree=Zi(_);q(null,pt,S,P,_,D,z),v.el=pt.el}if(ue&&dt(ue,D),!bt&&(N=se&&se.onVnodeMounted)){const pt=v;dt(()=>Yt(N,me,pt),D)}(v.shapeFlag&256||me&&rs(me.vnode)&&me.vnode.shapeFlag&256)&&_.a&&dt(_.a,D),_.isMounted=!0,v=S=P=null}};_.scope.on();const $=_.effect=new sr(Q);_.scope.off();const A=_.update=$.run.bind($),R=_.job=$.runIfDirty.bind($);R.i=_,R.id=_.uid,$.scheduler=()=>Zl(R),Bn(_,!0),A()},xe=(_,v,S)=>{v.component=_;const P=_.vnode.props;_.vnode=v,_.next=null,Dd(_,v.props,P,S),Vd(_,v.children,S),an(),wr(_),rn()},pe=(_,v,S,P,D,z,W,Q,$=!1)=>{const A=_&&_.children,R=_?_.shapeFlag:0,N=v.children,{patchFlag:X,shapeFlag:se}=v;if(X>0){if(X&128){je(A,N,S,P,D,z,W,Q,$);return}else if(X&256){at(A,N,S,P,D,z,W,Q,$);return}}se&8?(R&16&&ae(A,D,z),N!==A&&f(S,N)):R&16?se&16?je(A,N,S,P,D,z,W,Q,$):ae(A,D,z,!0):(R&8&&f(S,""),se&16&&M(N,S,P,D,z,W,Q,$))},at=(_,v,S,P,D,z,W,Q,$)=>{_=_||Gn,v=v||Gn;const A=_.length,R=v.length,N=Math.min(A,R);let X;for(X=0;X<N;X++){const se=v[X]=$?mn(v[X]):tn(v[X]);q(_[X],se,S,null,D,z,W,Q,$)}A>R?ae(_,D,z,!0,!1,N):M(v,S,P,D,z,W,Q,$,N)},je=(_,v,S,P,D,z,W,Q,$)=>{let A=0;const R=v.length;let N=_.length-1,X=R-1;for(;A<=N&&A<=X;){const se=_[A],de=v[A]=$?mn(v[A]):tn(v[A]);if(Wn(se,de))q(se,de,S,null,D,z,W,Q,$);else break;A++}for(;A<=N&&A<=X;){const se=_[N],de=v[X]=$?mn(v[X]):tn(v[X]);if(Wn(se,de))q(se,de,S,null,D,z,W,Q,$);else break;N--,X--}if(A>N){if(A<=X){const se=X+1,de=se<R?v[se].el:P;for(;A<=X;)q(null,v[A]=$?mn(v[A]):tn(v[A]),S,de,D,z,W,Q,$),A++}}else if(A>X)for(;A<=N;)Ue(_[A],D,z,!0),A++;else{const se=A,de=A,ue=new Map;for(A=de;A<=X;A++){const rt=v[A]=$?mn(v[A]):tn(v[A]);rt.key!=null&&ue.set(rt.key,A)}let me,_e=0;const ze=X-de+1;let bt=!1,pt=0;const wt=new Array(ze);for(A=0;A<ze;A++)wt[A]=0;for(A=se;A<=N;A++){const rt=_[A];if(_e>=ze){Ue(rt,D,z,!0);continue}let ut;if(rt.key!=null)ut=ue.get(rt.key);else for(me=de;me<=X;me++)if(wt[me-de]===0&&Wn(rt,v[me])){ut=me;break}ut===void 0?Ue(rt,D,z,!0):(wt[ut-de]=A+1,ut>=pt?pt=ut:bt=!0,q(rt,v[ut],S,null,D,z,W,Q,$),_e++)}const ts=bt?Hd(wt):Gn;for(me=ts.length-1,A=ze-1;A>=0;A--){const rt=de+A,ut=v[rt],nt=v[rt+1],ct=rt+1<R?nt.el||qs(nt):P;wt[A]===0?q(null,ut,S,ct,D,z,W,Q,$):bt&&(me<0||A!==ts[me]?re(ut,S,ct,2):me--)}}},re=(_,v,S,P,D=null)=>{const{el:z,type:W,transition:Q,children:$,shapeFlag:A}=_;if(A&6){re(_.component.subTree,v,S,P);return}if(A&128){_.suspense.move(v,S,P);return}if(A&64){W.move(_,v,S,vt);return}if(W===ne){s(z,v,S);for(let N=0;N<$.length;N++)re($[N],v,S,P);s(_.anchor,v,S);return}if(W===Cl){I(_,v,S);return}if(P!==2&&A&1&&Q)if(P===0)Q.persisted&&!z[xt]?s(z,v,S):(Q.beforeEnter(z),s(z,v,S),dt(()=>Q.enter(z),D));else{const{leave:N,delayLeave:X,afterLeave:se}=Q,de=()=>{_.ctx.isUnmounted?l(z):s(z,v,S)},ue=()=>{const me=z._isLeaving||!!z[xt];z._isLeaving&&z[xt](!0),Q.persisted&&!me?de():N(z,()=>{de(),se&&se()})};X?X(z,de,ue):ue()}else s(z,v,S)},Ue=(_,v,S,P=!1,D=!1)=>{const{type:z,props:W,ref:Q,children:$,dynamicChildren:A,shapeFlag:R,patchFlag:N,dirs:X,cacheIndex:se,memo:de}=_;if((N===-2||A&&A.hasOnce)&&(D=!1),Q!=null&&(an(),Fs(Q,null,S,_,!0),rn()),se!=null&&(!_.ctx||_.ctx===v)&&(v.renderCache[se]=void 0),R&256&&v.ctx.deactivate(_))return;const ue=R&1&&X,me=!rs(_);let _e;if(me&&(_e=W&&W.onVnodeBeforeUnmount)&&Yt(_e,v,_),R&6)Pe(_.component,S,P);else{if(R&128){_.suspense.unmount(S,P);return}ue&&Nn(_,null,v,"beforeUnmount"),R&64?_.type.remove(_,v,S,vt,P):A&&!A.hasOnce&&(z!==ne||N>0&&N&64)?ae(A,v,S,!1,!0):(z===ne&&N&384||!D&&R&16)&&ae($,v,S),P&&zt(_)}const ze=de!=null&&se==null;(me&&(_e=W&&W.onVnodeUnmounted)||ue||ze)&&dt(()=>{_e&&Yt(_e,v,_),ue&&Nn(_,null,v,"unmounted"),ze&&(_.el=null)},S)},zt=_=>{const{type:v,el:S,anchor:P,transition:D}=_,z=v===ne;if(z&&!D){Rt(S,P);return}if(v===Cl){V(_),D&&!D.persisted&&D.afterLeave&&D.afterLeave();return}const W=z?Ks(_):_,Q=()=>{z?m(S)&&Rt(S,P):l(S),D&&!D.persisted&&D.afterLeave&&D.afterLeave()};if(W&&W.shapeFlag&1&&D&&!D.persisted){const{leave:$,delayLeave:A}=D,R=W.el,N=()=>$(R,Q);A?A(R,Q,N):N()}else Q()},Rt=(_,v)=>{let S;for(;_!==v;)S=w(_),l(_),_=S;l(v)},Pe=(_,v,S)=>{const{bum:P,scope:D,job:z,subTree:W,um:Q,m:$,a:A}=_;na($),na(A),P&&xl(P),D.stop(),z?(z.flags|=8,Ue(W,_,v,S)):W&&(W.transition=_.vnode.transition,Ue(W,_,v,S)),Q&&dt(Q,v);const R=()=>{_.isUnmounted=!0};R.flags=16,dt(R,v)},ae=(_,v,S,P=!1,D=!1,z=0)=>{for(let W=z;W<_.length;W++)Ue(_[W],v,S,P,D)},te=_=>{if(_.shapeFlag&6)return te(_.component.subTree);if(_.shapeFlag&128)return _.suspense.next();const v=w(_.anchor||_.el),S=v&&v[Mr];return S?w(S):v},he=(_,v,S)=>{const P=_&&v._vnode?void 0:_&&_.component?_.component.uid:Zd();Jc(()=>{_==null?v._vnode&&Ue(v._vnode,null,null,!0):q(v._vnode||null,_,v,null,null,null,S),v._vnode=_},P)},vt={p:q,um:Ue,m:re,r:zt,mt:ye,mc:M,pc:pe,pbc:U,n:te,o:e};return{render:he,hydrate:void 0,createApp:Pd(he)}}function Co({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Bn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Ud(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function vi(e,t,n=!1){const s=e.children,l=t.children;if(ce(s)&&ce(l))for(let o=0;o<s.length;o++){const r=s[o];let u=l[o];u.shapeFlag&1&&!u.dynamicChildren&&((u.patchFlag<=0||u.patchFlag===32)&&(u=l[o]=mn(l[o]),u.el=r.el),!n&&u.patchFlag!==-2&&vi(r,u)),u.type===so&&(u.patchFlag===-1&&(u=l[o]=mn(u)),u.el=r.el),u.type===ot&&!u.el&&(u.el=r.el)}}function Hd(e){const t=e.slice(),n=[0];let s,l,o,r,u;const d=e.length;for(s=0;s<d;s++){const p=e[s];if(p!==0){if(l=n[n.length-1],e[l]<p){t[s]=l,n.push(s);continue}for(o=0,r=n.length-1;o<r;)u=o+r>>1,e[n[u]]<p?o=u+1:r=u;p<e[n[o]]&&(o>0&&(t[s]=n[o-1]),n[o]=s)}}for(o=n.length,r=n[o-1];o-- >0;)n[o]=r,r=t[r];return n}function Gr(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Gr(t)}function na(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function qs(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return qs(t.subTree);const n=e.suspense;return n&&n.activeBranch?qs(n.activeBranch):null}const Qr=e=>e.__isSuspense,Kd=Symbol("_deferredEnter");function Wd(e,t){t&&t.pendingBranch?ce(e)?t.effects.push(...e):t.effects.push(e):Qc(e)}const ne=Symbol.for("v-fgt"),so=Symbol.for("v-txt"),ot=Symbol.for("v-cmt"),Cl=Symbol.for("v-stc"),bn=[];let St=null;function b(e=!1){bn.push(St=e?null:[])}function bi(){bn.pop(),St=bn[bn.length-1]||null}let Gs=1;function Ol(e,t=!1){Gs+=e,e<0&&St&&t&&(St.hasOnce=!0)}function Jr(e){return e.dynamicChildren=Gs>0?St||Gn:null,bi(),Gs>0&&St&&St.push(e),e}function x(e,t,n,s,l,o){return Jr(c(e,t,n,s,l,o,!0))}function Te(e,t,n,s,l){return Jr(y(e,t,n,s,l,!0))}function ps(e){return e?e.__v_isVNode===!0:!1}function Wn(e,t){return e.type===t.type&&e.key===t.key}const Yr=({key:e})=>e??null,Sl=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?qe(e)||Xe(e)||ve(e)?{i:ft,r:e,k:t,f:!!n}:e:null);function c(e,t=null,n=null,s=0,l=null,o=e===ne?0:1,r=!1,u=!1){const d={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Yr(t),ref:t&&Sl(t),scopeId:Cr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:ft};return u?(Il(d,n),o&128&&e.normalize(d)):n&&(d.shapeFlag|=qe(n)?8:16),Gs>0&&!r&&St&&(d.patchFlag>0||o&6)&&d.patchFlag!==32&&St.push(d),d}const y=Gd;function Gd(e,t=null,n=null,s=0,l=null,o=!1){if((!e||e===_d)&&(e=ot),ps(e)){const u=zn(e,t,!0);return n&&Il(u,n),Gs>0&&!o&&St&&(u.shapeFlag&6?St[St.indexOf(e)]=u:St.push(u)),u.patchFlag=-2,u}if(of(e)&&(e=e.__vccOpts),t){t=Qd(t);let{class:u,style:d}=t;u&&!qe(u)&&(t.class=fe(u)),$e(d)&&(pi(d)&&!ce(d)&&(d=et({},d)),t.style=Re(d))}const r=qe(e)?1:Qr(e)?128:eo(e)?64:$e(e)?4:ve(e)?2:0;return c(e,t,n,s,l,r,o,!0)}function Qd(e){return e?pi(e)?et({},e):qr(e)?et({},e[nu]||e):e:null}function zn(e,t,n=!1,s=!1){const{props:l,ref:o,patchFlag:r,children:u,transition:d}=e,p=t?Yd(l||{},t):l,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&Yr(p),ref:t&&t.ref?n&&o?ce(o)?o.concat(Sl(t)):[o,Sl(t)]:Sl(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:u,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ne?r===-1?16:r|16:r,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:d,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&zn(e.ssContent),ssFallback:e.ssFallback&&zn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return d&&s&&Yn(f,d.clone(f)),f}function Y(e=" ",t=0){return y(so,null,e,t)}function Jd(e,t){const n=y(Cl,null,e);return n.staticCount=t,n}function j(e="",t=!1){return t?(b(),Te(ot,null,e)):y(ot,null,e)}function tn(e){return e==null||typeof e=="boolean"?y(ot):ce(e)?y(ne,null,e.slice()):ps(e)?mn(e):y(so,null,String(e))}function mn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:zn(e)}function Il(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(ce(t))n=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),Il(e,l()),l._c&&(l._d=!0));return}else{n=32;const l=t._;!l&&!qr(t)?t._ctx=ft:l===3&&ft&&(ft.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ve(t)){if(s&65){Il(e,{default:t});return}t={default:t,_ctx:ft},n=32}else t=String(t),s&64?(n=16,t=[Y(t)]):n=8;e.children=t,e.shapeFlag|=n}function Yd(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=fe([t.class,s.class]));else if(l==="style")t.style=Re([t.style,s.style]);else if(Wl(l)){const o=t[l],r=s[l];r&&o!==r&&!(ce(o)&&o.includes(r))?t[l]=o?[].concat(o,r):r:r==null&&o==null&&!Gl(l)&&(t[l]=r)}else l!==""&&(t[l]=s[l])}return t}function Yt(e,t,n,s=null){Bt(e,t,7,[n,s])}const Xd=Ir();let Xr=0;function Zd(){return Xr}function ef(e,t,n){const s=e.type,l=(t?t.appContext:e.appContext)||Xd,o={uid:Xr++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new tr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ur(s,l),emitsOptions:Dr(s,l),emit:null,emitted:null,propsDefaults:Oe,inheritAttrs:s.inheritAttrs,ctx:Oe,data:Oe,props:Oe,attrs:Oe,slots:Oe,refs:Oe,setupState:Oe,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=Ad.bind(null,o),e.ce&&e.ce(o),o}let gt=null;const Zr=()=>gt||ft;let Dl,Qs;{const e=Jl(),t=(n,s)=>{let l;return(l=e[n])||(l=e[n]=[]),l.push(s),o=>{l.length>1?l.forEach(r=>r(o)):l[0](o)}};Dl=t("__VUE_INSTANCE_SETTERS__",n=>gt=n),Qs=t("__VUE_SSR_SETTERS__",n=>Js=n)}const il=e=>{const t=gt;return Dl(e),e.scope.on(),()=>{e.scope.off(),Dl(t)}},sa=()=>{gt&&gt.scope.off(),Dl(null)};function eu(e){return e.vnode.shapeFlag&4}let Js=!1;function tf(e,t=!1,n=!1){t&&Qs(t);const{props:s,children:l}=e.vnode,o=eu(e);Id(e,s,o,t),Fd(e,l,n||t);const r=o?nf(e,t):void 0;return t&&Qs(!1),r}function nf(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,wd);const{setup:s}=n;if(s){an();const l=e.setupContext=s.length>1?lf(e):null,o=il(e),r=ol(s,e,0,[e.props,l]),u=Wa(r);if(rn(),o(),(u||e.sp)&&!rs(e)&&$r(e),u){if(r.then(sa,sa),t)return r.then(d=>{Qs(!0);try{la(e,d,t)}finally{Qs(!1)}}).catch(d=>{Xl(d,e,0,void 0,!0),e.ssrRender=(p,f)=>f("<!---->")});e.asyncDep=r}else la(e,r)}else tu(e)}function la(e,t,n){ve(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:$e(t)&&(e.setupState=br(t)),tu(e)}function tu(e,t,n){const s=e.type;e.render||(e.render=s.render||on);{const l=il(e);an();try{xd(e)}finally{rn(),l()}}}const nu=Symbol(),sf={get(e,t){return lt(e,"get",""),t===nu?e:e[t]}};function lf(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,sf),slots:e.slots,emit:e.emit,expose:t}}function lo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(br(Bc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Vs)return Vs[n](e)},has(t,n){return n in t||n in Vs}})):e.proxy}function of(e){return ve(e)&&"__vccOpts"in e}const G=(e,t)=>Uc(e,t,Js);function af(e,t,n){try{Ol(-1);const s=arguments.length;return s===2?$e(t)&&!ce(t)?ps(t)?y(e,null,[t]):y(e,t):y(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&ps(n)&&(n=[n]),y(e,t,n))}finally{Ol(1)}}const rf="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Yo;const oa=typeof window<"u"&&window.trustedTypes;if(oa)try{Yo=oa.createPolicy("vue",{createHTML:e=>e})}catch{}const su=Yo?e=>Yo.createHTML(e):e=>e,uf="http://www.w3.org/2000/svg",cf="http://www.w3.org/1998/Math/MathML",fn=typeof document<"u"?document:null,ia=fn&&fn.createElement("template"),df={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const l=t==="svg"?fn.createElementNS(uf,e):t==="mathml"?fn.createElementNS(cf,e):n?fn.createElement(e,{is:n}):fn.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>fn.createTextNode(e),createComment:e=>fn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>fn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,l,o){const r=n?n.previousSibling:t.lastChild;if(l&&(l===o||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),n),!(l===o||!(l=l.nextSibling)););else{ia.innerHTML=su(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const u=ia.content;if(s==="svg"||s==="mathml"){const d=u.firstChild;for(;d.firstChild;)u.appendChild(d.firstChild);u.removeChild(d)}t.insertBefore(u,n)}return[r?r.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Cn="transition",Ps="animation",Ys=Symbol("_vtc"),lu={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ff=et({},Tr,lu),pf=e=>(e.displayName="Transition",e.props=ff,e),mf=pf((e,{slots:t})=>af(rd,hf(e),t)),Fn=(e,t=[])=>{ce(e)?e.forEach(n=>n(...t)):e&&e(...t)},aa=e=>e?ce(e)?e.some(t=>t.length>1):e.length>1:!1;function hf(e){const t={};for(const J in e)J in lu||(t[J]=e[J]);if(e.css===!1)return t;const{name:n="v",type:s,duration:l,enterFromClass:o=`${n}-enter-from`,enterActiveClass:r=`${n}-enter-active`,enterToClass:u=`${n}-enter-to`,appearFromClass:d=o,appearActiveClass:p=r,appearToClass:f=u,leaveFromClass:m=`${n}-leave-from`,leaveActiveClass:w=`${n}-leave-active`,leaveToClass:L=`${n}-leave-to`}=e,F=gf(l),q=F&&F[0],K=F&&F[1],{onBeforeEnter:B,onEnter:E,onEnterCancelled:I,onLeave:V,onLeaveCancelled:H,onBeforeAppear:C=B,onAppear:g=E,onAppearCancelled:M=I}=t,T=(J,ee,ye,Le)=>{J._enterResolve=void 0,J._enterCancelled=Le,Vn(J,ee?f:u),Vn(J,ee?p:r),ye&&ye()},U=(J,ee)=>{J._leaveResolve=void 0,J._isLeaving=!1,Vn(J,m),Vn(J,L),Vn(J,w),ee&&ee()},oe=J=>(ee,ye)=>{const Le=J?g:E,we=()=>{ee._enterResolve===we&&T(ee,J,ye)};ee._enterResolve=we,Fn(Le,[ee,we]),ra(()=>{Vn(ee,J?d:o),ee._enterResolve===we&&(dn(ee,J?f:u),aa(Le)||ua(ee,s,q,we))})};return et(t,{onBeforeEnter(J){Fn(B,[J]),dn(J,o),dn(J,r)},onBeforeAppear(J){Fn(C,[J]),dn(J,d),dn(J,p)},onEnter:oe(!1),onAppear:oe(!0),onLeave(J,ee){J._isLeaving=!0;const ye=()=>{J._leaveResolve===ye&&U(J,ee)};J._leaveResolve=ye,dn(J,m),J._enterCancelled?(dn(J,w),fa(J)):(fa(J),dn(J,w)),ra(()=>{J._leaveResolve===ye&&(Vn(J,m),dn(J,L),aa(V)||ua(J,s,K,ye))}),Fn(V,[J,ye])},onEnterCancelled(J){T(J,!1,void 0,!0),Fn(I,[J])},onAppearCancelled(J){T(J,!0,void 0,!0),Fn(M,[J])},onLeaveCancelled(J){U(J),Fn(H,[J])}})}function gf(e){if(e==null)return null;if($e(e))return[So(e.enter),So(e.leave)];{const t=So(e);return[t,t]}}function So(e){return dc(e)}function dn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Ys]||(e[Ys]=new Set)).add(t)}function Vn(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[Ys];n&&(n.delete(t),n.size||(e[Ys]=void 0))}function ra(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let vf=0;function ua(e,t,n,s){const l=e._endId=++vf,o=()=>{l===e._endId&&s()};if(n!=null)return setTimeout(o,n);const{type:r,timeout:u,propCount:d}=bf(e,t);if(!r)return s();const p=r+"end";let f=0;const m=()=>{e.removeEventListener(p,w),o()},w=L=>{L.target===e&&++f>=d&&m()};setTimeout(()=>{f<d&&m()},u+1),e.addEventListener(p,w)}function bf(e,t){const n=window.getComputedStyle(e),s=F=>(n[F]||"").split(", "),l=s(`${Cn}Delay`),o=s(`${Cn}Duration`),r=ca(l,o),u=s(`${Ps}Delay`),d=s(`${Ps}Duration`),p=ca(u,d);let f=null,m=0,w=0;t===Cn?r>0&&(f=Cn,m=r,w=o.length):t===Ps?p>0&&(f=Ps,m=p,w=d.length):(m=Math.max(r,p),f=m>0?r>p?Cn:Ps:null,w=f?f===Cn?o.length:d.length:0);const L=f===Cn&&/\b(?:transform|all)(?:,|$)/.test(s(`${Cn}Property`).toString());return{type:f,timeout:m,propCount:w,hasTransform:L}}function ca(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,s)=>da(n)+da(e[s])))}function da(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function fa(e){return(e?e.ownerDocument:document).body.offsetHeight}function yf(e,t,n){const s=e[Ys];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Nl=Symbol("_vod"),ou=Symbol("_vsh"),oo={name:"show",beforeMount(e,{value:t},{transition:n}){e[Nl]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):Es(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:s}){!t!=!n&&(s?t?(s.beforeEnter(e),Es(e,!0),s.enter(e)):s.leave(e,()=>{Es(e,!1)}):Es(e,t))},beforeUnmount(e,{value:t}){Es(e,t)}};function Es(e,t){e.style.display=t?e[Nl]:"none",e[ou]=!t}const _f=Symbol(""),wf=/(?:^|;)\s*display\s*:/;function xf(e,t,n){const s=e.style,l=qe(n);let o=!1;if(n&&!l){if(t)if(qe(t))for(const r of t.split(";")){const u=r.slice(0,r.indexOf(":")).trim();n[u]==null&&zs(s,u,"")}else for(const r in t)n[r]==null&&zs(s,r,"");for(const r in n){r==="display"&&(o=!0);const u=n[r];u!=null?Cf(e,r,!qe(t)&&t?t[r]:void 0,u)||zs(s,r,u):zs(s,r,"")}}else if(l){if(t!==n){const r=s[_f];r&&(n+=";"+r),s.cssText=n,o=wf.test(n)}}else t&&e.removeAttribute("style");Nl in e&&((!l||t!==n)&&(e[Nl]=o?s.display:""),e[ou]&&(s.display="none"))}const hl=/\s*!important$/;function zs(e,t,n){if(ce(n))n.forEach(s=>zs(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))hl.test(n)?e.setProperty(t,n.replace(hl,""),"important"):e.setProperty(t,n);else{const s=kf(e,t);hl.test(n)?e.setProperty(Dn(s),n.replace(hl,""),"important"):e[s]=n}}const pa=["Webkit","Moz","ms"],Mo={};function kf(e,t){const n=Mo[t];if(n)return n;let s=Ut(t);if(s!=="filter"&&s in e)return Mo[t]=s;s=Ja(s);for(let l=0;l<pa.length;l++){const o=pa[l]+s;if(o in e)return Mo[t]=o}return t}function Cf(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&qe(s)&&n===s}const ma="http://www.w3.org/1999/xlink";function ha(e,t,n,s,l,o=vc(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(ma,t.slice(6,t.length)):e.setAttributeNS(ma,t,n):n==null||o&&!Xa(n)?e.removeAttribute(t):e.setAttribute(t,o?"":Wt(n)?String(n):n)}function ga(e,t,n,s,l){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?su(n):n);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const u=o==="OPTION"?e.getAttribute("value")||"":e.value,d=n==null?e.type==="checkbox"?"on":"":String(n);(u!==d||!("_value"in e))&&(e.value=d),n==null&&e.removeAttribute(t),e._value=n;return}let r=!1;if(n===""||n==null){const u=typeof e[t];u==="boolean"?n=Xa(n):n==null&&u==="string"?(n="",r=!0):u==="number"&&(n=0,r=!0)}try{e[t]=n}catch{}r&&e.removeAttribute(l||t)}function gn(e,t,n,s){e.addEventListener(t,n,s)}function Sf(e,t,n,s){e.removeEventListener(t,n,s)}const va=Symbol("_vei");function Mf(e,t,n,s,l=null){const o=e[va]||(e[va]={}),r=o[t];if(s&&r)r.value=s;else{const[u,d]=Ef(t);if(s){const p=o[t]=Lf(s,l);gn(e,u,p,d)}else r&&(Sf(e,u,r,d),o[t]=void 0)}}const Tf=/(Once|Passive|Capture)$/,Pf=/^on:?(?:Once|Passive|Capture)$/;function Ef(e){let t,n;for(;(n=e.match(Tf))&&!Pf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Dn(e.slice(2)),t]}let To=0;const Af=Promise.resolve(),$f=()=>To||(Af.then(()=>To=0),To=Date.now());function Lf(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const l=n.value;if(ce(l)){const o=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{o.call(s),s._stopped=!0};const r=l.slice(),u=[s];for(let d=0;d<r.length&&!s._stopped;d++){const p=r[d];p&&Bt(p,t,5,u)}}else Bt(l,t,5,[s])};return n.value=e,n.attached=$f(),n}const ba=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,zf=(e,t,n,s,l,o)=>{const r=l==="svg";t==="class"?yf(e,s,r):t==="style"?xf(e,n,s):Wl(t)?Gl(t)||Mf(e,t,n,s,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Rf(e,t,s,r))?(ga(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ha(e,t,s,r,o,t!=="value")):e._isVueCE&&(Of(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!qe(s)))?ga(e,Ut(t),s,o,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),ha(e,t,s,r))};function Rf(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&ba(t)&&ve(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return ba(t)&&qe(n)?!1:t in e}function Of(e,t){const n=e._def.props;if(!n)return!1;const s=Ut(t);return Array.isArray(n)?n.some(l=>Ut(l)===s):Object.keys(n).some(l=>Ut(l)===s)}const Rn=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ce(t)?n=>xl(t,n):t};function If(e){e.target.composing=!0}function ya(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Mt=Symbol("_assign"),gl=Symbol("_initialValue");function Po(e,t,n){return t&&(e=e.trim()),n&&(e=ll(e)),e}const $t={created(e,{modifiers:{lazy:t,trim:n,number:s}},l){e.parentNode&&(e.type==="text"?e[gl]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[gl]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Mt]=Rn(l);const o=s||l.props&&l.props.type==="number";gn(e,t?"change":"input",r=>{r.target.composing||e[Mt](Po(e.value,n,o))}),(n||o)&&gn(e,"change",()=>{e.value=Po(e.value,n,o)}),t||(gn(e,"compositionstart",If),gn(e,"compositionend",ya),gn(e,"change",ya))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const l=t??"",o=e[gl];delete e[gl],o!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==o?e[Mt](Po(e.value,n,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:l,number:o}},r){if(e[Mt]=Rn(r),e.composing)return;const u=(o||e.type==="number")&&!/^0\d/.test(e.value)?ll(e.value):e.value,d=t??"";if(u===d)return;const p=e.getRootNode();(p instanceof Document||p instanceof ShadowRoot)&&p.activeElement===e&&e.type!=="range"&&(s&&t===n||l&&e.value.trim()===d)||(e.value=d)}},Df={deep:!0,created(e,t,n){e[Mt]=Rn(n),gn(e,"change",()=>{const s=e._modelValue,l=ms(e),o=e.checked,r=e[Mt];if(ce(s)){const u=ii(s,l),d=u!==-1;if(o&&!d)r(s.concat(l));else if(!o&&d){const p=[...s];p.splice(u,1),r(p)}}else if(_n(s)){const u=new Set(s);o?u.add(l):u.delete(l),r(u)}else r(iu(e,o))})},mounted:_a,beforeUpdate(e,t,n){e[Mt]=Rn(n),_a(e,t,n)}};function _a(e,{value:t,oldValue:n},s){e._modelValue=t;let l;if(ce(t))l=ii(t,s.props.value)>-1;else if(_n(t))l=t.has(s.props.value);else{if(t===n)return;l=Gt(t,iu(e,!0))}e.checked!==l&&(e.checked=l)}const Rs={created(e,{value:t},n){e.checked=Gt(t,n.props.value),e[Mt]=Rn(n),gn(e,"change",()=>{e[Mt](ms(e))})},beforeUpdate(e,{value:t,oldValue:n},s){e[Mt]=Rn(s),t!==n&&(e.checked=Gt(t,s.props.value))}},ln={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,gn(e,"change",()=>{const l=Array.prototype.filter.call(e.options,d=>d.selected).map(d=>n?ll(ms(d)):ms(d)),o=e.multiple,r=o?_n(e._modelValue)?new Set(l):l:l[0],u=e._pendingValue=[o,o?ce(r)?l.slice():l:r];try{e[Mt](r)}finally{Jn(()=>{e._pendingValue===u&&(e._pendingValue=void 0)})}}),e[Mt]=Rn(s)},mounted(e,{value:t,modifiers:{number:n}}){wa(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Mt]=Rn(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!Nf(t,s[1],s[0]))&&wa(e,t,n)}};function Nf(e,t,n){if(!n||ce(e))return Gt(e,t);if(_n(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function wa(e,t,n=!1){const s=e.multiple,l=ce(t);if(!(s&&!l&&!_n(t))){for(let o=0,r=e.options.length;o<r;o++){const u=e.options[o],d=ms(u);if(s)if(l){const p=typeof d;p==="string"||p==="number"?u.selected=t.some(f=>String(f)===String(d)):u.selected=ii(t,d)>-1}else u.selected=t.has(d)||n&&typeof d=="string"&&t.has(ll(d));else if(Gt(ms(u),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function ms(e){return"_value"in e?e._value:e.value}function iu(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const Bf=["ctrl","shift","alt","meta"],Ff={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>Bf.some(n=>e[`${n}Key`]&&!t.includes(n))},_t=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((l,...o)=>{for(let r=0;r<t.length;r++){const u=Ff[t[r]];if(u&&u(l,t))return}return e(l,...o)}))},Vf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Dt=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join("."),l=n[s];if(l)return l;const o=t.some(r=>r==="left"||r==="right");return n[s]=(r=>{if(!("key"in r))return o?e(r):void 0;const u=Dn(r.key);if(t.some(d=>d===u||Vf[d]===u))return e(r)})},qf=et({patchProp:zf},df);let xa;function jf(){return xa||(xa=qd(qf))}const Uf=((...e)=>{const t=jf().createApp(...e),{mount:n}=t;return t.mount=s=>{const l=Kf(s);if(!l)return;const o=t._component;!ve(o)&&!o.render&&!o.template&&(o.template=l.innerHTML),l.nodeType===1&&(l.textContent="");const r=n(l,!1,Hf(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),r},t});function Hf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Kf(e){return qe(e)?document.querySelector(e):e}const Wf={"The template has unsaved changes. Close anyway?":"Le modèle a des modifications non enregistrées. Fermer quand même ?","Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.":"Champs inconnus dans ce modèle, imprimés vides : {list}. Remplacez-les par des champs de la palette.","Show properties":"Afficher les propriétés",Properties:"Propriétés","Sample record used for the preview":"Enregistrement d'exemple utilisé pour l'aperçu","Record from the selection used for the preview (the first 20)":"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)","Record from the database used for the preview (the first 10)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)",Close:"Fermer",Back:"Retour",Label:"Étiquette","Edit the label":"Édition de l'étiquette",Sheet:"Planche","Preview of the full sheet":"Aperçu de la planche complète","Filled preview":"Aperçu rempli","Show sample values":"Afficher les valeurs d'exemple",Fields:"Champs","Show field names":"Afficher les noms des champs","Template editor":"Éditeur de modèles",Editor:"Éditeur","Print labels from a selection":"Imprimer des étiquettes à partir d'une sélection","Print labels":"Imprimer des étiquettes","Previous record":"Enregistrement précédent","Next record":"Enregistrement suivant","Record {i}/{n} · {title}":"Fiche {i}/{n} · {title}","Sample {i}/{n} · {title}":"Exemple {i}/{n} · {title}","Undo (Ctrl Z)":"Annuler (Ctrl Z)","Redo (Shift Ctrl Z)":"Rétablir (Maj Ctrl Z)","Print a test sheet with the sample records (Ctrl P)":"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)","Test sheet":"Planche d'essai","Show / hide properties":"Afficher / masquer les propriétés","The current template has unsaved changes. Continue anyway?":"Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?","{name} (copy)":"{name} (copie)","Permanently delete the template “{name}”?":"Supprimer définitivement le modèle « {name} » ?","Template deleted from the library (it stays open, unsaved)":"Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)","Template “{name}” opened":"Modèle « {name} » ouvert","Template: open, save, rename…":"Modèle : ouvrir, enregistrer, renommer…","Unsaved changes":"Modifications non enregistrées",Save:"Enregistrer","Save as…":"Enregistrer sous…","Shift Ctrl S":"Maj Ctrl S","Rename…":"Renommer…","Duplicate into my templates…":"Dupliquer dans mes modèles…","Delete from the library":"Supprimer de la bibliothèque","Open a template…":"Ouvrir un modèle…","New template":"Nouveau modèle","Load a JSON file…":"Charger un fichier JSON…","Export as a JSON file":"Exporter en fichier JSON","Read-only shared template: “Save” will create a copy in your templates.":"Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.","Save template":"Enregistrer le modèle","Rename template":"Renommer le modèle","This shared template cannot be edited: the new name will apply to your copy when you save.":"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.",Cancel:"Annuler",Rename:"Renommer","Open a template":"Ouvrir un modèle",Open:"Ouvrir","My templates":"Mes modèles","Visible only to you":"Visible par vous seul·e","Shared · {scope}":"Partagé · {scope}","Template name":"Nom du modèle","Save to":"Enregistrer dans",Group:"Groupe","Shared templates ({names}) are managed by administrators.":"Les modèles partagés ({names}) sont gérés par les administratrices.",Choose:"Choisir","Shared templates":"Modèles partagés","Defined by administrators, for your group or for the whole institution":"Définis par les administratrices, pour votre groupe ou pour tout l'établissement","Your personal templates, which you can edit":"Vos modèles personnels, que vous pouvez modifier","Load a file":"Charger un fichier","A template you received or exported, in .json format":"Un modèle reçu ou exporté, au format .json","Group {code}":"Groupe {code}","Custom paper":"Papier perso.","{paper} landscape":"{paper} paysage","“{name}” added to My templates":"« {name} » ajouté à Mes modèles","Delete the template “{name}”? This cannot be undone.":"Supprimer le modèle « {name} » ? Cette action est définitive.","Template deleted":"Modèle supprimé","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","Filter templates by name":"Filtrer les modèles par nom","{size} · {paper} · {per} per sheet":"{size} · {paper} · {per} par planche","Duplicate into my templates to adapt it":"Dupliquer dans mes modèles pour l'adapter",Duplicate:"Dupliquer",Delete:"Supprimer","Create a template":"Créer un modèle","Opens the editor with a blank template":"Ouvre l'éditeur avec un modèle vierge","No template matches this filter.":"Aucun modèle ne correspond à ce filtre.","No template in this category yet.":"Aucun modèle dans cette catégorie pour le moment.","Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.":"Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter.","Administrator mode is on: you can rename or delete them.":"Mode administratrice actif : vous pouvez les renommer ou les supprimer.","Drop a template file here":"Déposez un fichier de modèle ici","or <u>choose a file</u> on your computer (.json)":"ou <u>choisissez un fichier</u> sur votre ordinateur (.json)",File:"Fichier","{size} · {paper} · {per} per sheet · {n} element":"{size} · {paper} · {per} par planche · {n} éléments","{size} · {paper} · {per} per sheet · {n} elements":"{size} · {paper} · {per} par planche · {n} éléments","{action} this template":"{action} ce modèle","Save to My templates":"Enregistrer dans Mes modèles","Choose another file":"Choisir un autre fichier","Horizontal or vertical line":"Trait horizontal ou vertical","Frame, coloured background":"Cadre, fond de couleur","“{name}”: only the JPEG format is accepted.":"« {name} » : seul le format JPEG est accepté.","“{name}” is {kb} KB: the maximum is 200 KB.":"« {name} » pèse {kb} Ko : 200 Ko maximum.","“{name}” is not a real JPEG file.":"« {name} » n'est pas un vrai fichier JPEG.","“{name}” cannot be read.":"« {name} » est illisible.","Collapse / expand all":"Tout replier / déplier","Search for a field or a value":"Rechercher un champ ou une valeur",Clear:"Effacer","Drag onto the label — double-click or Enter to add at the centre":"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre","Field already on the label":"Champ déjà présent","No field matches “{q}”.":"Aucun champ ne correspond à « {q} ».","Drop an image":"Déposer une image","JPEG only, 200 KB maximum":"JPEG uniquement, 200 Ko maximum","{name} — drag onto the label":"{name} — glisser sur l'étiquette","Remove the image (and its occurrences on the label)":"Retirer l'image (et ses occurrences sur l'étiquette)","Drag a field onto the label, or double-click to add it at the centre.":"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.","Units: millimetres":"Unités : millimètres","Drag a field from the list on the left to place it on the label":"Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette","Show the grid":"Afficher la grille","Snap to grid (hold Alt while moving to ignore it)":"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)","Grid step":"Pas de la grille","Alignment guides":"Repères d'alignement","{n} elements · {w} × {h} mm":"{n} éléments · {w} × {h} mm","Elements extending beyond the safety margin":"Éléments qui dépassent la marge de sécurité","{n} outside the margin":"{n} hors marge",Element:"Élément","Collapse the panel":"Replier le panneau","Close (Esc)":"Fermer (Échap)",None:"Aucune","No colour":"Aucune couleur",Contain:"Contenir","Whole image, proportions kept":"Image entière, proportions gardées",Fill:"Remplir","Fills the box, proportions kept (crops)":"Remplit la zone, proportions gardées (rogne)",Stretch:"Étirer","Fills the box by distorting the image":"Remplit la zone en déformant","In this template":"Dans ce modèle","e.g. “OA”, “Dep.”":"ex. « OA », « Dép. »","e.g. “INV-”":"ex. « INV- »","e.g. “https://…”":"ex. « https://… »","Text placed before the value":"Texte placé avant la valeur","Fixed text encoded before the value, in the barcode":"Texte figé codé avant la valeur, dans le code-barres","Fixed text encoded before the value, for example the start of a web address":"Texte figé codé avant la valeur, par exemple le début d'une adresse web",Text:"Texte",Barcode:"Code-barres",QR:"QR","Align left":"Aligner à gauche",Centre:"Centrer","Align right":"Aligner à droite",Justify:"Justifier","At the top":"En haut","In the middle":"Au milieu","At the bottom":"En bas","Wrap lines":"Retour à la ligne","One line, truncated":"Une ligne, tronquée","Shrink to fit (multi-line)":"Réduire pour tenir (multiligne)","One line, shrunk to fit":"Une ligne, réduite pour tenir",Solid:"Plein",Dashed:"Tirets",Dotted:"Points","Centre horizontally":"Centrer horizontalement","Align top":"Aligner en haut","Centre vertically":"Centrer verticalement","Align bottom":"Aligner en bas","Align left on the label":"Aligner à gauche sur l'étiquette","Centre horizontally on the label":"Centrer horizontalement sur l'étiquette","Align right on the label":"Aligner à droite sur l'étiquette","Align top on the label":"Aligner en haut sur l'étiquette","Centre vertically on the label":"Centrer verticalement sur l'étiquette","Align bottom on the label":"Aligner en bas sur l'étiquette","No element selected":"Aucun élément sélectionné","Click an element on the label, or draw a frame to select several.":"Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.","{key} selects everything.":"{key} sélectionne tout.","{n} elements":"{n} éléments","Multiple selection":"Sélection multiple","Duplicate (Ctrl D)":"Dupliquer (Ctrl D)","Delete (Del)":"Supprimer (Suppr)","Align and distribute":"Aligner et répartir","Distribute horizontally (3 elements or more)":"Répartir horizontalement (3 éléments ou plus)","Distribute vertically (3 elements or more)":"Répartir verticalement (3 éléments ou plus)","Aligned to the bounds of the selection":"Alignement sur l'emprise de la sélection",Position:"Position","Text box":"Zone de texte","QR code":"QR code",Line:"Ligne",Rectangle:"Rectangle",Image:"Image","Bring to front":"Premier plan","Send to back":"Arrière-plan",Content:"Contenu",Source:"Source","Enter the text":"Saisissez le texte",Prefix:"Préfixe",Rendering:"Rendu","Position and size":"Position et taille","Horizontal position":"Position horizontale","Vertical position":"Position verticale",W:"L",H:"H",Width:"Largeur",Height:"Hauteur",Lock:"Verrouiller",Hide:"Masquer","Text under the code":"Texte sous le code",Typography:"Typographie",Font:"Police",Size:"Corps","Size in points":"Taille en points",Weight:"Graisse","Lead.":"Interl.","Leading (multiple of the font size)":"Interlignage (multiple du corps)","Track.":"Appr.","Tracking (letter spacing)":"Approche (espacement des lettres)",Italic:"Italique",Uppercase:"Majuscules",Overflow:"Débordement",Code:"Code","Show the value under the code":"Afficher la valeur sous le code",Colour:"Couleur","Simulated rendering: stable pattern derived from the value, not readable by a scanner.":"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",Stroke:"Trait","Thick.":"Ép.","Stroke thickness":"Épaisseur du trait","Stroke style":"Style du trait",Background:"Fond",Corners:"Coins","The line follows the longer side of its box: horizontal if the box is wider than it is tall.":"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.","Image fit":"Ajustement",Box:"Zone",Padding:"Marge","Inner padding":"Marge intérieure","Corner radius":"Rayon des coins",Border:"Bord.","Border thickness":"Épaisseur de la bordure",Template:"Modèle",Name:"Nom","Label size":"Format de l'étiquette",Preset:"Prédéfini","{name} (rotated)":"{name} (pivoté)","Custom size":"Personnalisé","Swap width and height":"Permuter largeur et hauteur","From {min} to {max} mm (full A3 page).":"De {min} à {max} mm (pleine page A3).",Appearance:"Apparence","Rounded corners":"Coins arrondis","Show the cut border":"Afficher la bordure de coupe","Safety margin":"Marge de sécurité",Margin:"Marge","Show the margin (dotted line)":"Afficher la marge (pointillés)","{n} element extends beyond the safety margin; trimming may crop it.":"{n} élément dépasse la marge de sécurité ; le massicotage risque de le rogner.","{n} elements extend beyond the safety margin; trimming may crop them.":"{n} éléments dépassent la marge de sécurité ; le massicotage risque de les rogner.","Inner area where content is safe from cutting tolerances.":"Zone intérieure où le contenu est à l'abri des tolérances de découpe.","Layers ({n})":"Calques ({n})",Unlock:"Déverrouiller",Show:"Afficher","The label is empty.":"L'étiquette est vide.",Custom:"Perso.",Portrait:"Portrait",Landscape:"Paysage","In sequence":"À la suite","Records one after another, each repeated by the number of copies":"Enregistrements successifs, chacun répété selon le nombre de copies","One sheet per record":"Une planche par enreg.","Each record fills a whole sheet":"Chaque enregistrement remplit une planche entière","Some labels fall outside the paper (in red in the preview).":"Des étiquettes sortent du papier (en rouge dans l'aperçu).","The grid overflows the margins in width and in height.":"La grille déborde des marges en largeur et en hauteur.","The grid overflows the margins in width.":"La grille déborde des marges en largeur.","The grid overflows the margins in height.":"La grille déborde des marges en hauteur.","Reduce the grid, the margins or the spacing.":"Réduisez la grille, les marges ou l'espacement.","Footprint {w} × {h} mm of {aw} × {ah} mm usable":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles","Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles · calcul automatique","{labels} on {sheets}":"{labels} sur {sheets}","<strong>{n}</strong> label":"<strong>{n}</strong> étiquette","<strong>{n}</strong> labels":"<strong>{n}</strong> étiquettes","<strong>{n}</strong> sheet":"<strong>{n}</strong> planche","<strong>{n}</strong> sheets":"<strong>{n}</strong> planches",Paper:"Papier","Paper width":"Largeur du papier","Paper height":"Hauteur du papier","The “Print labels” screen will then offer A5, A4 or A3":"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3","Allow choosing the paper when printing":"Laisser choisir le papier à l'impression","Sheet margins":"Marges de la planche",Top:"Haut",Bottom:"Bas",Left:"Gauche",Right:"Droite","Even out the margins to centre the grid of labels":"Répartir les marges pour centrer la grille d'étiquettes","Centre the grid on the page":"Centrer la grille sur la page",Spacing:"Espacements","Horiz.":"Horiz.","Vert.":"Vert.","Space between columns":"Espace entre colonnes","Space between rows":"Espace entre lignes",Grid:"Grille","Force the number of columns and rows":"Forcer le nombre de colonnes et de lignes",Cols:"Col.",Rows:"Lignes","= {n} labels per sheet":"= {n} étiquettes par planche","No label fits in the usable area.":"Aucune étiquette ne tient dans la zone utile.","Fill order":"Remplissage",Copies:"Copies","Number of labels per record":"Nombre d'étiquettes par enregistrement","1st cell":"1re case","First free cell on a partly used sheet":"Première case libre sur une planche entamée","Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.":"Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges.","Records ({n}/{total})":"Enregistrements ({n}/{total})","Select all":"Tous","Select none":"Aucun","Print the sheet":"Imprimer la planche","In the print dialog: 100% scale, no margins or headers.":"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.","The template could not be renamed.":"Le modèle n'a pas pu être renommé.","The template could not be deleted.":"Le modèle n'a pas pu être supprimé.","The template could not be duplicated.":"Le modèle n'a pas pu être dupliqué.","The new template could not be created.":"Le nouveau modèle n'a pas pu être créé.","The image could not be added.":"L'image n'a pas pu être ajoutée.","This template was changed by someone else since you opened it. Save your version under another name.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture. Enregistrez votre version sous un autre nom.","This template was changed by someone else since you opened it: open it again before renaming it.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture : rouvrez-le avant de le renommer.","Loading the fields…":"Chargement des champs…","The fields could not be loaded: {message}":"Les champs n'ont pas pu être chargés : {message}"},Gf={"{n} label":"{n} étiquette","{n} labels":"{n} étiquettes","{n} page":"{n} page","{n} pages":"{n} pages","{n} sheet":"{n} planche","{n} sheets":"{n} planches","{n} record":"{n} fiche","{n} records":"{n} fiches","{n} result":"{n} résultat","{n} results":"{n} résultats","Print labels":"Imprimer des étiquettes","Label editor":"Éditeur d'étiquettes","labelStudio configuration":"Configuration de labelStudio","labelStudio installation":"Installation de labelStudio",Labels:"Étiquettes","Plugin version older than the database: template editing disabled":"Version du plugin antérieure à la base : modification des modèles désactivée","Preparing the selection…":"Préparation de la sélection…","PDF ready: {labels}, {pages}":"PDF prêt : {labels}, {pages}","Printing failed":"L'impression a échoué","Preparing…":"Préparation…","Queued ({n})…":"En attente ({n})…","Queued…":"En attente…","Producing the PDF… {n}%":"Production du PDF… {n} %","{label} (simulation)":"{label} (simulation)","Create or edit label templates":"Créer ou modifier des modèles d'étiquettes","Template editor":"Éditeur de modèles","Choose a label template for the {n} record of the set.":"Choisissez un modèle d'étiquette pour les {n} fiche de l'ensemble.","Choose a label template for the {n} records of the set.":"Choisissez un modèle d'étiquette pour les {n} fiches de l'ensemble.","Choose a label template for the {n} result of the search.":"Choisissez un modèle d'étiquette pour les {n} résultat de la recherche.","Choose a label template for the {n} results of the search.":"Choisissez un modèle d'étiquette pour les {n} résultats de la recherche.","The preview shows the first record.":"L'aperçu montre la première fiche.","This template no longer exists. Choose another one.":"Ce modèle n'existe plus. Choisissez-en un autre.","No label template for records of type {types}.":"Aucun modèle d'étiquette pour les fiches de type {types}.","No label template for the records of this table.":"Aucun modèle d'étiquette pour les fiches de cette table.","Create a first template in the editor.":"Créez un premier modèle dans l'éditeur.","Ask a labelStudio administrator to create a template or to share one with you.":"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.","Create a template":"Créer un modèle",Use:"Utiliser","Change template":"Changer de modèle","Label {w} × {h} mm · {n} per {paper} sheet":"Étiquette {w} × {h} mm · {n} par planche {paper}","Copies per record":"Copies par fiche","Fewer copies":"Moins","More copies":"Plus",Paper:"Papier","My sheet is already partly used":"Ma planche est déjà entamée","Click the first free cell, here or on the preview.":"Cliquez sur la première case libre, ici ou sur l'aperçu.","Cell {n}":"Case {n}","Printing starts at cell {cell} ({n} cell left blank).":"Impression à partir de la case {cell} ({n} case laissée vierge).","Printing starts at cell {cell} ({n} cells left blank).":"Impression à partir de la case {cell} ({n} cases laissées vierges).","This template does not fit on this paper.":"Ce modèle ne tient pas sur ce papier.","Reading records… {done} / {total}":"Lecture des fiches… {done} / {total}","{n} record of another type will not be printed.":"{n} fiche d'un autre type ne sera pas imprimée.","{n} records of another type will not be printed.":"{n} fiches d'un autre type ne seront pas imprimées.","on {sheets} of {paper}":"sur {sheets} {paper}",Print:"Imprimer","Download the PDF":"Télécharger le PDF","When printing: 100% scale, no margins.":"À l'impression : échelle 100 %, sans marges.","The PDF opens in a new tab: print it at 100%, without fit-to-page.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.","Edit this template":"Modifier ce modèle",Shared:"Partagés","My templates":"Mes modèles",File:"Fichier","{w} × {h} mm · {n} per {paper} sheet":"{w} × {h} mm · {n} par planche {paper}","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","PDF generation failed":"La génération du PDF a échoué","Labels to generate":"Étiquettes à générer","No personal template on this tablet.":"Aucun modèle personnel sur cette tablette.","No template.":"Aucun modèle.","Choose a template file":"Choisir un fichier de modèle",".json file exported from the editor on a computer":"Fichier .json exporté depuis l'éditeur sur ordinateur","Save to My templates":"Enregistrer dans Mes modèles","Sheet already partly used":"Planche déjà entamée","First free cell":"Première case libre","Previous cell":"Case précédente","Next cell":"Case suivante","You can also tap the cell in the preview.":"Vous pouvez aussi toucher la case dans l'aperçu.","Choose a template.":"Choisissez un modèle.","Generating…":"Génération en cours…","Generate the PDF":"Générer le PDF",Record:"Fiche","New group":"Nouveau groupe","Configuration saved":"Configuration enregistrée","Demo: nothing is saved":"Démonstration : rien n'est enregistré",Configuration:"Configuration",Installation:"Installation",Close:"Fermer","Demo: simulated catalogue (the real catalogue is computed by the plugin).":"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).","Fields offered in the editor":"Champs proposés dans l'éditeur",Table:"Table",Type:"Type","All types":"Tous les types","Search for a field":"Rechercher un champ","{n} / {total} fields offered":"{n} / {total} champs proposés","The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.":"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.","The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.":"Les groupes sont ceux de la palette de l'éditeur. Pour ranger un champ, faites-le glisser par sa poignée, dans son groupe ou vers un autre ; au clavier, flèches haut et bas sur la poignée. Un groupe vide n'est pas enregistré.","Loading…":"Chargement…","Group name":"Nom du groupe","Check all":"Tout cocher","Uncheck all":"Tout décocher","Move group up":"Monter le groupe","Move group down":"Descendre le groupe","Remove this empty group":"Retirer ce groupe vide","Offered in the editor":"Proposé dans l'éditeur","Hidden in the editor":"Masqué dans l'éditeur",added:"ajouté","Drag to move (or up and down arrows)":"Glisser pour déplacer (ou flèches haut et bas)","Move the field":"Déplacer le champ","Empty group: drag fields here.":"Groupe vide : faites glisser des champs ici.","Add a group":"Ajouter un groupe",Settings:"Réglages","Every print job produces a PDF on the server (recommended)":"Toute impression produit un PDF sur le serveur (recommandé)","A single sheet is printed by the browser":"Une planche seule s'imprime par le navigateur","Open labelStudio on top of the CollectiveAccess page":"Ouvrir labelStudio par-dessus la page de CollectiveAccess","Open labelStudio in a new tab":"Ouvrir labelStudio dans un nouvel onglet",Save:"Enregistrer","Tables installed and up to date.":"Tables installées et à jour.","The PDF engine works.":"Le moteur PDF fonctionne.","in service":"en service","not found":"introuvable",misconfigured:"mal configuré","unsupported version":"version non prise en charge","failing its test run":"en échec à l'essai","wkhtmltopdfPath setting":"réglage wkhtmltopdfPath","Providence external_applications.conf":"external_applications.conf de Providence","server PATH":"PATH du serveur","Demo: simulated state, no action is sent to the server.":"Démonstration : état simulé, aucune action n'est envoyée au serveur.","labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.":"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.","Label printing is not available on this server. Contact the CollectiveAccess administrator.":"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.","labelStudio tables":"Tables de labelStudio","Update labelStudio":"Mettre à jour labelStudio","Install labelStudio":"Installer labelStudio","Migration {n} · {name}":"Migration {n} · {name}","Table to create: {name}":"Table à créer : {name}","Installing…":"Installation en cours…",Update:"Mettre à jour",Install:"Installer","Schema version:":"Version du schéma :","(newer than plugin {version}: template editing disabled)":"(plus récente que le plugin {version} : modification des modèles désactivée)","No.":"N°",Migration:"Migration","Applied on":"Appliquée le",By:"Par","PDF engine":"Moteur PDF",State:"État",Program:"Programme",Version:"Version",Reason:"Raison","with patched Qt":"avec Qt patché","without patched Qt":"sans Qt patché","labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.":"labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple {command}), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.","Path to wkhtmltopdf (wkhtmltopdfPath)":"Chemin de wkhtmltopdf (wkhtmltopdfPath)","Checking…":"Vérification…","Check again":"Vérifier de nouveau","Sheet {i} of {total} · {n} label":"Planche {i} sur {total} · {n} étiquette","Sheet {i} of {total} · {n} labels":"Planche {i} sur {total} · {n} étiquettes","Start printing at this cell":"Commencer l'impression à cette case","+ {n} sheet not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","+ {n} sheets not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","No label fits on the sheet.":"Aucune étiquette ne tient sur la planche.","Reduce the margins or the spacing, choose a larger paper, or force the grid.":"Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille.","Sheet {n}":"Planche {n}","Cell already used — click to start here":"Case déjà utilisée — cliquer pour commencer ici","Click to start printing at this cell":"Cliquer pour commencer l'impression à cette case",used:"utilisée","+ {n} sheet not shown — it will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","+ {n} sheets not shown — they will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","per sheet":"par planche","Paper {w} × {h} mm":"Papier {w} × {h} mm",Overflow:"Débordement",Set:"Ensemble",Search:"Recherche","Demo settings":"Réglages de démonstration",Demo:"Démo",admin:"admin","Simulation (demo)":"Simulation (démonstration)","Coming from":"Arrivée depuis","I am an administrator":"Je suis administratrice","The administrator can save, rename or delete shared templates (region, national).":"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).","{n}%":"{n} %","Zoom out (Ctrl −)":"Zoom arrière (Ctrl −)","Zoom (Ctrl + wheel)":"Zoom (Ctrl + molette)","Zoom in (Ctrl +)":"Zoom avant (Ctrl +)","Fit to screen (Ctrl 0)":"Ajuster à l'écran (Ctrl 0)",Fit:"Ajuster","100% = actual size (Ctrl 1)":"100 % = taille réelle (Ctrl 1)","Actual size":"Taille réelle","The records could not be read: {message}":"Les fiches n'ont pas pu être lues : {message}","The browser blocked the new tab.":"Le navigateur a bloqué le nouvel onglet.","Open the PDF":"Ouvrir le PDF","Cancel printing":"Annuler l'impression","The changes to the fields have not been saved. Discard them?":"Les modifications des champs ne sont pas enregistrées. Les abandonner ?","Cancelling…":"Annulation…","The configuration could not be read: {message}":"La configuration n'a pas pu être lue : {message}","The fields could not be read: {message}":"Les champs n'ont pas pu être lus : {message}"},Qf={Number:"Numéro",Record:"Fiche","label-{slug}.json":"etiquette-{slug}.json","label-template.json":"etiquette-modele.json","Template exported":"Modèle exporté","Template “{name}” loaded from the file":"Modèle « {name} » chargé depuis le fichier","Test sheet ready: {labels} label(s), {pages} page(s)":"Planche d'essai prête : {labels} étiquette(s), {pages} page(s)","Printing the test sheet failed":"L'impression de la planche d'essai a échoué","Template “{name}” saved":"Modèle « {name} » enregistré","Configuration is reserved for labelStudio administrators":"La configuration est réservée aux administrateurs de labelStudio","Templates can only be edited on a computer":"La modification des modèles se fait sur ordinateur","You are not allowed to edit templates":"Vous n'avez pas le droit de modifier les modèles","Your CollectiveAccess session has expired: please log in again.":"Votre session CollectiveAccess a expiré : reconnectez-vous.","Plugin API unavailable (demo).":"API du plugin indisponible (démonstration).","The server is not responding.":"Le serveur ne répond pas.","Server error.":"Erreur du serveur.","My group":"Mon groupe",Group:"Groupe","all members of the group":"tous les membres du groupe","Whole database":"Toute la base","All users":"Tous les utilisateurs","My templates":"Mes modèles",Personal:"Personnel",File:"Fichier","Saving is not allowed in this space":"Enregistrement non autorisé dans cet espace","{name} (copy)":"{name} (copie)","No file.":"Aucun fichier.","“{file}” is not a JSON file. Choose a template exported from the editor (.json).":"« {file} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).","File too large (5 MB maximum).":"Fichier trop volumineux (5 Mo au maximum).","“{file}” cannot be read: its content is not valid JSON.":"« {file} » est illisible : le contenu n'est pas du JSON valide.","“{file}” is not a label template: label format or list of elements missing.":"« {file} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.","Printing cancelled.":"Impression annulée.","The PDF could not be produced.":"La production du PDF a échoué.","labels.pdf":"etiquettes.pdf",Labels:"Étiquettes","The labels could not be rendered.":"Le rendu des étiquettes a échoué.","Back to the record":"Retour à la fiche",Selection:"Sélection","Back to the results":"Retour aux résultats",Set:"Ensemble","Back to the set":"Retour à l'ensemble",Search:"Recherche",Close:"Fermer","Free text":"Texte libre",Line:"Ligne","Image · {name}":"Image · {name}","Image · untitled":"Image · sans nom",Rectangle:"Rectangle","Barcode · {source}":"Code-barres · {source}","QR · {source}":"QR · {source}","Invalid template":"Modèle invalide","Untitled template":"Modèle sans nom",Background:"Fond","Label 70 x 37":"Etiquette 70 x 37",Other:"Autres","Today’s date":"Date du jour",Barcode:"Code-barres","QR code":"QR code","no. {id}":"n° {id}","no record":"aucune fiche","Entered text":"Texte saisi","300 · Light":"300 · Léger","400 · Regular":"400 · Normal","500 · Medium":"500 · Moyen","600 · Semi-bold":"600 · Demi-gras","700 · Bold":"700 · Gras","800 · Extra-bold":"800 · Extra-gras","38 × 99.1 mm":"38 × 99,1 mm","63.5 × 38.1 mm":"63,5 × 38,1 mm","99.1 × 38.1 mm":"99,1 × 38,1 mm","Something went wrong.":"Une erreur est survenue.","An unexpected error occurred. If it happens again, reload the page.":"Une erreur inattendue est survenue. Si elle se reproduit, rechargez la page.","The template library could not be loaded: {message}":"La bibliothèque de modèles n'a pas pu être chargée : {message}",Retry:"Réessayer","The template could not be saved.":"Le modèle n'a pas pu être enregistré.","unknown error":"erreur inconnue","The PDF took too long to produce: the job was stopped.":"La production du PDF a pris trop de temps : le travail a été arrêté.","The cancellation could not be confirmed: the PDF may still be produced on the server.":"L'annulation n'a pas pu être confirmée : le PDF est peut-être encore produit sur le serveur.","The print job has been waiting in the server queue for too long: it is no longer followed here.":"Le travail d'impression attend depuis trop longtemps dans la file du serveur : il n'est plus suivi ici."},Jf={...Qf,...Gf,...Wf},au={fr:Jf};function ka(){const e=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,n=(typeof location<"u"?new URLSearchParams(location.search).get("lang"):null)||e&&e.locale||typeof navigator<"u"&&navigator.language||"en";return String(n).slice(0,2).toLowerCase()}const al=au[ka()]?ka():"en",ru={fr:"fr-FR",en:"en-GB"}[al]||"en-GB",Ca=au[al]||{};function a(e,t=null){let n=Object.prototype.hasOwnProperty.call(Ca,e)?Ca[e]:e;return t&&(n=n.replace(/\{(\w+)\}/g,(s,l)=>l in t?String(t[l]):s)),n}function tt(e,t,n,s=null){return a(n===1||n===0&&al==="fr"?e:t,{n,...s||{}})}typeof document<"u"&&(document.documentElement.lang=al);const io=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:a("Other"),icon:"shapes",fields:[{key:"today",label:a("Today’s date"),kind:"date"},{key:"free",label:a("Free text"),kind:"free"},{key:"barcode",label:a("Barcode"),kind:"barcode"},{key:"qr",label:a("QR code"),kind:"qr"},{key:"line",label:a("Line"),kind:"line"},{key:"rect",label:a("Rectangle"),kind:"rect"}]}],uu=io.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),yi=Object.fromEntries(uu.map(e=>[e.key,e]));uu.filter(e=>e.kind==="text");function qn(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}qn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),qn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),qn({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),qn({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),qn({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),qn({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),qn({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Bl=e=>e&&(e._title||e._id!=null)?e._title||a("no. {id}",{id:e._id}):e&&e.ct_id?`${e.ct_id} — ${e.mo_categorie}`:a("no record");function _i(){return new Date().toLocaleDateString(ru)}function wi(e){return yi[e]?.label||e}function Yf(e,t){return e==="today"?_i():e==="free"?a("Entered text"):t?.[e]??""}const Ct=3.7795,hs=(e,t,n)=>Math.min(n,Math.max(t,e)),Ie=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},We=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Ie(e,t)).replace(".",",");let Xf=0;const gs=()=>"e"+Date.now().toString(36)+(Xf++).toString(36),cu={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},du={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},Ss={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},os={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Vt(e){return{id:gs(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...cu},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...du}}}function Xn(e){const n=yi[e]?.kind||"text";let s;switch(n){case"barcode":s=Vt("barcode"),Object.assign(s,{source:"ct_id",w:44,h:11}),s.style.size=5.5,s.style.font="plex-mono",s.style.align="center",s.style.padding=0;break;case"qr":s=Vt("qr"),Object.assign(s,{source:"ct_id",w:14,h:14}),s.style.padding=0;break;case"line":s=Vt("line"),Object.assign(s,{w:30,h:1});break;case"rect":s=Vt("rect"),Object.assign(s,{w:24,h:12});break;case"free":s=Vt("text"),Object.assign(s,{source:"free",text:a("Free text"),w:26,h:5});break;default:s=Vt("text"),Object.assign(s,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return s}function Fl(e,t=null){if(e.name)return e.name;if(e.type==="line")return a("Line");if(e.type==="image")return e.fileName?a("Image · {name}",{name:e.fileName}):a("Image · untitled");if(e.type==="rect")return a("Rectangle");const n=e.source==="free"?(e.text||a("Free text")).slice(0,24):t&&t[e.source]&&t[e.source].label||wi(e.source);return e.type==="barcode"?a("Barcode · {source}",{source:n}):e.type==="qr"?a("QR · {source}",{source:n}):n}function Zf(e){const t=Vt(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...cu,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...du,...e.shape||{}}}}const ep={global:"national",group:"region",user:"personal"},fu={national:"global",region:"group",personal:"user",file:"user"},tp=Object.keys(fu),xi=e=>fu[e]||"user",pu=e=>ep[e]||"personal",np=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,ki=["free","today","input"],vs=e=>typeof e=="string"&&np.test(e),mu=e=>typeof e=="string"&&!!yi[e]&&!ki.includes(e)&&!vs(e);function Jt(e){if(!e||typeof e!="object"||!e.label)throw new Error(a("Invalid template"));const t=e.schemaVersion===2,n=e.sheet||{},s=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},l=(e.elements||[]).map(Zf);for(const o of l)typeof o.source=="string"&&o.source.startsWith("t_")&&mu(o.source.slice(2))&&s[o.source]?.demo!==!1&&(!s[o.source]||s[o.source].template==="demo:"+o.source.slice(2))&&(delete s[o.source],o.source=o.source.slice(2)),[0,90,180,270].includes(o.rotation)||(o.rotation=0);return{schemaVersion:2,id:e.id||null,scope:tp.includes(e.scope)?e.scope:t&&e.scope?pu(e.scope):null,group:e.group||null,name:e.name||a("Untitled template"),description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(o=>typeof o=="string"):[],fields:s,label:{...Ss,...e.label},elements:l,images:Array.isArray(e.images)?e.images.filter(o=>o&&o.id&&o.src):[],sheet:{...os,...n,custom:{...os.custom,...n.custom||{}},margins:{...os.margins,...n.margins||{}},gap:{...os.gap,...n.gap||{}}},origin:e.origin||null}}function sp(e){const t=new Set;for(const n of e.elements||[])!n.source||ki.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function Ci(e){const t={},n=(e.elements||[]).map(s=>{const l=JSON.parse(JSON.stringify(s));for(const o of Object.keys(l))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(o)||delete l[o];if((l.type==="line"||l.type==="rect"||l.type==="image")&&(l.source=null),mu(l.source)){const o="t_"+l.source;t[o]={label:wi(l.source),group:"Démonstration",kind:"template",template:"demo:"+l.source},l.source=o}else l.source&&!ki.includes(l.source)&&e.fields?.[l.source]&&(t[l.source]=e.fields[l.source]);return l});return{schemaVersion:2,name:e.name||a("Untitled template"),description:e.description||"",table:e.table||"",types:e.types||[],scope:xi(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(s=>({...s})),origin:e.origin||null}}function ke(e,t,n,s,l,o={},r={}){const u=Vt("text");return{...u,source:e,x:t,y:n,w:s,h:l,style:{...u.style,...o},...r}}const lp={idno:"ct_id",label:"op_nom",people:"op_responsable",place:"lo_emplacement"};function Vl({table:e="ca_objects",keys:t=lp,fields:n={}}={}){const s=[];t.idno&&s.push(ke(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&s.push(ke(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&s.push(ke(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const l=Vt("rect");return Object.assign(l,{name:a("Background"),x:2,y:27.5,w:66,h:7.5}),Object.assign(l.shape,{fill:"#1b1f24",strokeWidth:0}),s.push(l),t.place&&s.push(ke(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Jt({table:e,name:a("Label 70 x 37"),label:{...Ss},fields:n,elements:s,sheet:JSON.parse(JSON.stringify(os))})}const Xs={set:{kind:"set",kindLabel:a("Set"),title:"",back:a("Back to the set"),records:[]},search:{kind:"search",kindLabel:a("Search"),title:"",back:a("Back to the results"),records:[]}},hu="labelstudio",gu=1,ao=typeof window<"u"&&window.parent!==window;function Zs(e,t={}){if(ao)try{window.parent.postMessage({ns:hu,v:gu,type:e,...t},location.origin)}catch{}}let Xo=null;function Sa(e){Xo=e}async function rl({refresh:e=!1,force:t=!1}={}){if(!t&&Xo&&await Xo()===!1)return!1;if(ao)return Zs("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let s;try{s=!!window.opener&&window.opener.location.origin===location.origin}catch{s=!1}if(s)return window.close(),!0;const l=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=l,!0}function op(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(ao?Zs("navigate",{url:e}):location.href=e)}ao&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==hu||t.v!==gu||t.type==="close-request"&&rl()});const Ke=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,ie=!!(Ke&&Ke.apiBase);class cs extends Error{constructor(t,n,s=0,l=null){super(n),this.code=t,this.status=s,this.details=l}}let Ma=!1;function Eo(){return Ma||(Ma=!0,Zs("session-expired")),new cs("SESSION_EXPIRED",a("Your CollectiveAccess session has expired: please log in again."),401)}async function Ta(e,t,{query:n=null,body:s=null}={}){if(!ie)throw new cs("NOT_AVAILABLE",a("Plugin API unavailable (demo)."));let l=Ke.apiBase.replace(/\/$/,"")+"/"+t;if(n){const p=new URLSearchParams;for(const[m,w]of Object.entries(n))w!=null&&p.append(m,String(w));const f=p.toString();f&&(l+="?"+f)}const o={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(o["Content-Type"]="application/json",o["X-CSRF-Token"]=Ke.csrfToken||"");let r;try{r=await fetch(l,{method:e,headers:o,credentials:"same-origin",body:s===null?void 0:JSON.stringify(s)})}catch{throw new cs("NETWORK",a("The server is not responding."),0)}if(!(r.headers.get("Content-Type")||"").includes("application/json"))throw Eo();let d;try{d=await r.json()}catch{throw Eo()}if(!d||d.ok!==!0){const p=d&&d.error||{};throw p.code==="SESSION_EXPIRED"?Eo():new cs(p.code||"INTERNAL",p.message||a("Server error."),r.status,p.details||null)}return{data:d.data,meta:d.meta||null,status:r.status}}const Fe={get:(e,t)=>Ta("GET",e,{query:t}),post:(e,t)=>Ta("POST",e,{body:t||{}})};function ip(e,t={}){ie&&Fe.post("Log",{event:"client.error",data:{...t,message:String(e).slice(0,500)}}).catch(()=>{})}const vu=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,bu=`/*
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
`;function Pa(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||Pa(vu,"ls-qrcode"),Pa(bu,"ls-render"));const qt=window.LabelStudioPrint,ap=Z(!1),yu=Z(0);let Ea=null;function _u(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function rp(e=_u()){if(Ea===e)return;Ea=e,qt.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(qt.fontFaces))for(const s of Object.keys(qt.fontFaces[n].files))t.push({family:n,weight:parseInt(s,10),style:s.endsWith("i")?"italic":"normal"});qt.whenFontsReady(t,n=>{n&&console.warn("labelstudio: fonts",n.code,n.message),qt.clearCache(),ap.value=!0,yu.value++},8e3)}function ro(e,t){const n=t.map((s,l)=>l);return Array.isArray(e.records)?e.records.filter(s=>s>=0&&s<t.length):n}function On(e,t){return{...qt.layout({label:t},e),label:t}}function Si(e,t,n,s=200){const l=ro(t,n),o=qt.paginate({template:{label:e.label},sheet:t,records:l},{maxPages:s});for(const r of o)for(const u of r.cells)u.rec!==null&&(u.rec=l[u.rec]);return o}function up(e,t,n){return qt.pageCount({template:e,sheet:t,records:ro(t,n)})}function cp(e,t,n){const s=e.perPage,l=ro(t,n).length;return!s||!l?0:t.fill==="page"?l*s-Math.min(Math.max(0,Math.round(t.start)||0),s):l*Math.max(1,Math.round(t.copies)||1)}const dp=`/*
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
`,fp={intervalMs:1e3,maxRunMs:2400*1e3,maxQueuedMs:14400*1e3,maxNetworkErrors:5,now:()=>Date.now()};function pp(e,t){return new Promise(n=>{if(t&&t.aborted){n();return}const s=()=>{clearTimeout(l),t&&t.removeEventListener("abort",s),n()},l=setTimeout(s,e);t&&t.addEventListener("abort",s)})}const Aa=(e=null)=>Object.assign(new Error(a("Printing cancelled.")),{code:"CANCELLED",job:e});function mp(){return Ke&&Ke.settings&&Ke.settings.singlePageEngine||"server"}function wu(e){return ie?e<=1&&mp()==="browser"?"browser":"server":"browser"}async function hp(e,t=()=>{},n=null,s={}){const{intervalMs:l,maxRunMs:o,maxQueuedMs:r,maxNetworkErrors:u,now:d}={...fp,...s};if(n&&n.aborted)throw Aa();let{data:p}=await Fe.post("Jobs",e);t(p);let f=0,m=null,w=null;const L=()=>{p.status==="running"?(m===null&&(m=d()),w=null):p.status==="queued"&&(w===null&&(w=d()),m=null)};L();const F=async()=>{try{return(await Fe.post("JobCancel",{id:p.id})).data||null}catch{return null}},q=(K,B)=>Object.assign(new Error(K),{code:B,job:p});for(;p.status==="queued"||p.status==="running";){if(n&&n.aborted){const K=await F();if(K&&K.status!=="queued"&&K.status!=="running"){p=K;break}throw q(a("The cancellation could not be confirmed: the PDF may still be produced on the server."),"CANCEL_UNCONFIRMED")}if(m!==null&&d()-m>=o)throw await F(),q(a("The PDF took too long to produce: the job was stopped."),"TIMEOUT");if(w!==null&&d()-w>=r)throw q(a("The print job has been waiting in the server queue for too long: it is no longer followed here."),"QUEUE_TIMEOUT");if(await pp(l*2**Math.min(f,4),n),!(n&&n.aborted)){try{p=(await Fe.get("Job",{id:p.id})).data,f=0,L()}catch(K){if(K?.code!=="NETWORK"||++f>u)throw K;continue}t(p)}}if(p.status==="cancelled")throw Aa(p);if(p.status!=="done"){const K=p.error||{};throw Object.assign(new Error(K.message||a("The PDF could not be produced.")),{code:K.code||"ENGINE_FAILED",job:p})}return p}function xu(e,t){const n=e.downloadUrl||Ke.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function gp(e,t){const n=xu(e,t?"attachment":"inline");if(t){const l=document.createElement("a");return l.href=n,l.download=e.fileName||a("labels.pdf"),document.body.appendChild(l),l.click(),l.remove(),!0}const s=window.open(n,"_blank");if(!s||s.closed)return!1;try{s.opener=null}catch{}return!0}function vp(e){return new Promise((t,n)=>{const s=document.createElement("iframe");s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(s);const l=s.contentWindow,o=s.contentDocument,r=new URL(_u(),location.href).href,u={v:1,inputs:{},today:_i(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:r},d=qt.paperSize(u.sheet);o.open(),o.write(`<!DOCTYPE html><html lang="${al}"><head><meta charset="utf-8"><title></title></head><body></body></html>`),o.title=a("Labels"),o.close();const p=o.createElement("style");p.textContent=dp+`
@page { size: ${d.w}mm ${d.h}mm; margin: 0; }`,o.head.appendChild(p);for(const L of[vu,bu]){const F=o.createElement("script");F.textContent=L,o.head.appendChild(F)}const f=Date.now(),m=()=>{setTimeout(()=>s.remove(),1e3)},w=()=>{const L=l.LS_RESULT;if(!L&&Date.now()-f<3e4){setTimeout(w,50);return}if(!L||!L.ok){m(),n(Object.assign(new Error(L&&L.message||a("The labels could not be rendered.")),{code:L&&L.code||"RENDER"}));return}l.addEventListener("afterprint",m),l.focus(),l.print(),t({pages:L.pages,labels:L.labels})};l.LabelStudioPrint.run(u),w()})}async function ku(e){const t=qt.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?ie?"server":"browser":wu(t);if(n==="browser"){const r=Date.now(),u=await vp({template:e.template,sheet:e.sheet,records:e.records.map(bp),inputs:e.inputs||{}});return ie&&Fe.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:u.labels,pages:u.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-r,device:e.device||"desktop"}}).catch(()=>{}),{...u,engine:n}}const s={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(r=>r._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?s.template=e.template:e.revision!=null&&(s.revision=e.revision);const l=await hp(s,e.onProgress,e.signal||null),o=e.purpose==="preview"||gp(l,e.download);return{pages:l.pages,labels:l.labelsTotal,engine:n,job:l,blockedUrl:o?null:xu(l,"inline")}}function bp(e){const t={};for(const[n,s]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=s);return{id:e?._id??null,type:e?._type??null,values:t}}const uo=e=>({...JSON.parse(JSON.stringify(os)),...e});function el(e,t,n,s,l,o,r={}){const u=Xn(e);return Object.assign(u,{source:t,x:n,y:s,w:l,h:o},r)}function Cu(e,t,n,s,l,o={}){return ke("free",t,n,s,l,o,{text:e})}function yp(){const e=Xn("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=Xn("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=Xn("line");return Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25,Jt({table:"ca_objects",name:"Contenant 70 × 37",label:{...Ss},elements:[ke("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),ke("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),ke("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),ke("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),ke("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,ke("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),ke("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,ke("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})],sheet:uo({})})}function _p(){return Jt({name:"Sachet 21 × 38",label:{...Ss,width:21,height:38,safety:1},elements:[ke("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),ke("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),el("qr","mo_inventaire",2.5,7.8,16,16),ke("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),ke("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),ke("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:uo({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function Su(){return Jt({name:"MED · Emplacement de palette 99,1 × 38,1",label:{...Ss,width:99.1,height:38.1,safety:2},elements:[ke("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),ke("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),el("barcode","lo_emplacement",3,25.5,62,10),el("qr","lo_emplacement",70,3,26,26),Cu("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:uo({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function wp(){const e=Vt("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=Xn("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Jt({name:"MED · Palette A6 105 × 148",label:{...Ss,width:105,height:148,safety:4},elements:[e,Cu("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),ke("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),ke("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),ke("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),ke("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),ke("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,ke("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),ke("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),ke("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),ke("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),ke("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),ke("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),el("qr","ct_id",6,83,38,38),ke("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),ke("lo_emplacement",48,92,51,6,{size:10}),ke("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),el("barcode","ct_id",6,126,93,17,{style:{...Xn("barcode").style,size:8}})],sheet:uo({allowPaperChange:!0})})}function xp(){return[yp(),_p(),Su(),wp()]}const Pn=e=>String(e).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Mu(e,t,n=(s,l)=>`${s} (${l})`){const s=typeof t=="function"?t:o=>t.has(o);if(!s(e))return e;let l=2;for(;s(n(e,l));)l++;return n(e,l)}const $a="labelstudio.library.v1",Tu="labelstudio.admin.v1",An=ie?(Ke.user&&Ke.user.groups||[]).filter(e=>e.member!==!1):[],bs=An.length===1?An[0]:null,ul=!ie||An.length>0,kp=ie?bs?bs.name:a("My group"):"Méditerranée",ys=ie?bs?bs.code:"":"MED",Pu={group:a("My group"),groupBadge:a("Group"),groupHint:a("all members of the group"),all:a("Whole database"),allBadge:a("Whole database"),allHint:a("All users")},Cp={group:"Ma région",groupBadge:"Région",groupHint:"tous les agents de la région",all:"National",allBadge:"National",allHint:"Toutes les régions"};function Sp(){const e={},t=Ke&&Ke.scopeLabels||{};for(const n of Object.keys(Pu))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const st=ie?{...Pu,...Sp()}:Cp,ql=ie?bs?bs.name:"":kp,Eu=ql?`${st.group} · ${ql}`:st.group,Mp=ql?`${ql}${ys?` (${ys})`:""} — ${st.groupHint}`:st.groupHint.charAt(0).toUpperCase()+st.groupHint.slice(1),Tp=ul?`${st.groupBadge.toLowerCase()}, ${st.allBadge.toLowerCase()}`:st.allBadge.toLowerCase(),Zn={national:{label:st.all,badge:st.allBadge,icon:"globe",shared:!0},region:{label:st.group,badge:st.groupBadge,icon:"pin",shared:!0},personal:{label:a("My templates"),badge:a("Personal"),icon:"user",shared:!1},file:{label:a("File"),badge:a("File"),icon:"file",shared:!1}},Pp={async list(){try{const e=localStorage.getItem($a);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem($a,JSON.stringify(e))}},Ml=Pp,Ve=it({ready:!1,items:[]}),is=it({admin:localStorage.getItem(Tu)==="1"});Ze(()=>is.admin,e=>localStorage.setItem(Tu,e?"1":"0"));const Ao=()=>ie?Ke.rights||{}:{editTemplates:!0,manageShared:is.admin},wn=e=>e==="personal"?!!Ao().editTemplates:e==="region"?!!Ao().manageShared&&ul:e==="national"?!!Ao().manageShared:!1;function co(e){const t="s"+e.id,n=pu(e.scope),s=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},l=Jt({...s,scope:e.scope});return Object.assign(l,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:l}}function Mi(e,t=e.id){const n=Ve.items.findIndex(s=>s.id===t);n>=0?Ve.items.splice(n,1,e):Ve.items.push(e)}async function Ep(e){const t=[];let n=0;for(;;){const{data:s,meta:l}=await Fe.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const o of s)try{t.push(co(o))}catch{}if(n+=s.length,!s.length||!l||l.total==null||n>=l.total)break}return Ve.items=t,Ve.ready=!0,t}function Tl(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const Ap=["national","national","region","region"];async function $p(e=null){if(ie)return Ep(e);let t=await Ml.list();if(t===null){const s=xp();t=s.map((r,u)=>(r.id="m"+gs(),Tl(r,Ap[u]||"national")));const l=JSON.parse(JSON.stringify(s[0]));l.id="m"+gs(),l.name="Contenant 70 × 37 — sans QR code",l.elements=l.elements.filter(r=>r.type!=="qr");const o=l.elements.find(r=>r.source==="op_nom");o&&(o.w=66),t.push(Tl(l,"personal")),await Ml.writeAll(t)}let n=!1;return t=t.map(s=>{if(!String(s.name||"").startsWith("MED · Emplacement de tablette"))return s;n=!0;const l=Su();return l.id=s.id,{...Tl(l,s.scope),updatedAt:Date.now()}}),n&&await Ml.writeAll(t),Ve.items=t.map(s=>{try{const l=s.scope||"personal";return{...s,scope:l,template:Jt({...s.template,id:s.id,name:s.name,scope:l})}}catch{return null}}).filter(Boolean),Ve.ready=!0,Ve.items}const Ti=()=>ie?Promise.resolve():Ml.writeAll(Ve.items),Ye=e=>Ve.items.find(t=>t.id===e)||null,kt=e=>Ve.items.filter(t=>t.scope===e);async function fo(e,t,n=null,s=null){if(!wn(t))throw new Error(a("Saving is not allowed in this space"));if(ie){const r=e.id?Ye(e.id):null,u=r&&r.scope===t,d={id:u?r.serverId:null,scope:xi(t),template:Ci({...e,scope:t})};u&&(d.revision=s??r.revision),t==="region"&&(d.groupId=n??(u?r.group?.id:null)??An[0]?.id??null);const{data:p}=await Fe.post("TemplateSave",d),f=co(p);return Mi(f,u?r.id:f.id),e.id=f.id,e.scope=t,f}(!e.id||e.scope!==t||!Ye(e.id))&&(e.id="m"+gs()),e.scope=t;const l=Tl(e,t),o=Ve.items.findIndex(r=>r.id===e.id);return o>=0?Ve.items.splice(o,1,l):Ve.items.push(l),await Ti(),l}async function Au(e,t,n=null){const s=Ye(e);if(!(!s||!wn(s.scope))){if(ie){const{data:l}=await Fe.post("TemplateSave",{id:s.serverId,revision:n??s.revision,scope:xi(s.scope),groupId:s.group?.id??null,template:Ci({...s.template,name:t})});Mi(co(l),e);return}s.name=t,s.template.name=t,s.updatedAt=Date.now(),await Ti()}}async function Lp(e){const t=Ye(e);if(!t)return null;if(ie){const{data:s}=await Fe.post("TemplateDuplicate",{id:t.serverId,name:tl(a("{name} (copy)",{name:t.name}))}),l=co(s);return Mi(l),l}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=tl(a("{name} (copy)",{name:t.name})),fo(n,"personal")}async function zp(e){const t=Ye(e);!t||!wn(t.scope)||(ie&&await Fe.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Ve.items=Ve.items.filter(n=>n.id!==e),await Ti())}function tl(e){return Mu(e,new Set(Ve.items.map(t=>t.name)))}function $u(e){const t=JSON.parse(JSON.stringify(e));return t.id=null,t.name=tl(t.name),fo(t,"personal")}async function Pi(e){if(!e)throw new Error(a("No file."));if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(a("“{file}” is not a JSON file. Choose a template exported from the editor (.json).",{file:e.name}));if(e.size>5*1024*1024)throw new Error(a("File too large (5 MB maximum)."));let t;try{t=JSON.parse(await e.text())}catch{throw new Error(a("“{file}” cannot be read: its content is not valid JSON.",{file:e.name}))}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(a("“{file}” is not a label template: label format or list of elements missing.",{file:e.name}));const s=Jt(t);return s.id=null,s.scope="file",s}const Rp={record:{kindLabel:a("Record"),back:a("Back to the record")},ids:{kindLabel:a("Selection"),back:a("Back to the results")},set:{kindLabel:a("Set"),back:a("Back to the set")},find:{kindLabel:a("Search"),back:a("Back to the results")}},le=it({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:a("Close"),title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0,recordsError:null});function La(e){Object.assign(le,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||Ke.returnUrl||null,...Rp[e.kind]})}async function Op(){if(!ie)return;const e=Ke.context||{};try{if(e.sel)La((await Fe.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:Ke.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),La((await Fe.post("Selection",t)).data);const n=new URL(location.href);for(const s of["ctx","id","set_id","find_type"])n.searchParams.delete(s);n.searchParams.set("sel",le.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(le,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:a("Close")})}catch(t){le.error=t}le.ready=!0}function Ip(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function Lu(e){const t=e&&e.id?Ye(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([s])=>vs(s)&&!String(e.fields[s].template||"").startsWith("demo:")).map(([s,l])=>({key:s,definition:l}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function zu(e,t,n,s){const l=Ke.limits&&Ke.limits.recordsPerRequest||1e3,o=[];let r={},u=0;for(let d=0;d<t.length;d+=l){const{data:p}=await Fe.post("Records",{table:e,ids:t.slice(d,d+l),...n});for(const f of p.records)o.push(Ip(f));r={...r,...p.fieldErrors||{}},u+=(p.missing||[]).length+(p.denied||[]).length,s&&s(Math.min(t.length,d+l))}return{records:o,errors:r,missing:u}}let Sn=null;async function Ei(e){if(!ie||!e||!le.ids.length)return;const{key:t,body:n}=Lu(e);if(le.recordsKey===t)return;if(Sn&&Sn.key===t)return Sn.p;le.loading=!0,le.progress=0,le.recordsError=null;const s={key:t,p:null};return Sn=s,s.p=(async()=>{try{if(!n.templateId&&!n.fields.length)le.records=le.ids.map(l=>({_id:l,_type:null,_title:""}));else{const l=await zu(le.table,le.ids,n,o=>{le.progress=o});if(Sn!==s)return;le.records=l.records,le.fieldErrors=l.errors,le.missing=l.missing}le.recordsKey=t}catch(l){Sn===s&&(le.records=[],le.recordsKey=null,le.recordsError=l)}finally{Sn===s&&(le.loading=!1,Sn=null)}})(),s.p}const vl=it({});function Dp(e){if(!ie||!e||!le.ids.length)return null;const{key:t,body:n}=Lu(e);return t in vl||(vl[t]=null,(n.templateId||n.fields.length)&&zu(le.table,le.ids.slice(0,1),n).then(s=>{vl[t]=s.records[0]||null}).catch(()=>{})),vl[t]}const Np=io.find(e=>e.id==="au"),za=["flag","box","shapes","pin","layers"],Ge=it({table:null,type:null,fields:[],loaded:!1,loading:!1,error:null});let bl=0,jn=null;function Ai(e,t=null,{force:n=!1}={}){if(!ie||!e)return Promise.resolve();if(t=t||null,jn&&jn.table===e&&jn.type===t)return jn.promise;if(!n&&!jn&&Ge.loaded&&Ge.table===e&&Ge.type===t)return Promise.resolve();const s=++bl;Ge.loading=!0,(Ge.table!==e||Ge.type!==t)&&Object.assign(Ge,{table:e,type:t,fields:[],loaded:!1,error:null});const l=(async()=>{try{const{data:o}=await Fe.get("Fields",{table:e,type:t,mode:"editor"});if(s!==bl)return;Object.assign(Ge,{table:e,type:t,fields:o.fields.filter(r=>r.enabled!==!1),loaded:!0,error:null})}catch(o){if(s!==bl)return;Object.assign(Ge,{table:e,type:t,fields:[],loaded:!1,error:o})}finally{s===bl&&(Ge.loading=!1,jn=null)}})();return jn={table:e,type:t,promise:l},l}function Ra(){return Ai(Ge.table,Ge.type,{force:!0})}const Pl=G(()=>{if(!ie)return io;const e=new Map;for(const n of[...Ge.fields].sort((s,l)=>s.rank-l.rank)){const s=n.group||a("Record");e.has(s)||e.set(s,[]),e.get(s).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,s],l)=>({id:"g"+l,label:n,icon:za[l%za.length],fields:s})),Np]});function $i(e){const t=Ge.fields.find(s=>s.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const Ru="labelstudio.template.v1",Ou="labelstudio.ui.v1",Iu="labelstudio.template.origin.v1",Zo=ie?{user:Ke.user?.id??null,instance:Ke.apiBase}:{user:null,instance:"demo"},Pt=it({id:null,serverId:null,revision:null});function Du(){try{localStorage.setItem(Iu,JSON.stringify({...Zo,id:Pt.id,serverId:Pt.serverId,revision:Pt.revision}))}catch(e){console.warn(e)}}function es(e){Object.assign(Pt,e?{id:e.id,serverId:e.serverId??null,revision:e.revision??null}:{id:null,serverId:null,revision:null}),Du()}function Bp(){try{const e=JSON.parse(localStorage.getItem(Iu)||"null");return e&&typeof e=="object"?e:null}catch{return null}}function Li(e){e.id=null,e.scope!=="file"&&(e.scope=null)}let Nu=!1;function Fp(){try{const e=localStorage.getItem(Ru),t=Bp(),n=t&&(t.user!==Zo.user||t.instance!==Zo.instance);if(e&&!n){const s=Jt(JSON.parse(e));return s.id&&t&&t.id===s.id?Object.assign(Pt,{id:t.id,serverId:t.serverId??null,revision:t.revision??null}):Li(s),s}}catch(e){console.warn("Unreadable local template, default template loaded",e)}return Nu=!0,ie?Vl({table:le.table||"ca_objects",keys:{}}):Vl()}async function Bu(e){if(!ie)return Vl();const t=e||"ca_objects";await Ai(t,null);const n=Ge.table===t?Ge.fields:[],s=u=>n.some(d=>d.key===u),l=(...u)=>u.find(s)||null,o={idno:l(t+".idno",t+".idno_stub"),label:l(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:l("t_ca_entities_preferred_labels"),place:l("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},r={};for(const u of Object.values(o))u&&(r[u]=$i(u));return Vl({table:t,keys:o,fields:r})}function Vp(){try{return JSON.parse(localStorage.getItem(Ou)||"{}")}catch{return{}}}const yl=Vp(),k=it({template:Fp(),ui:{view:yl.view==="sheet"?"sheet":"label",mode:yl.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...yl.grid||{}},smartGuides:yl.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),Oa=20,qp=10,He=it(ie?[{}]:[...Xs.set.records,...Xs.search.records]);if(ie){let e=0;if(Ze(()=>JSON.stringify([le.ready,k.template.fields,k.template.table,le.table,le.ids.slice(0,Oa)]),async()=>{if(!le.ready)return;const t=++e,n=le.ids.slice(0,Oa),s=Object.entries(k.template.fields||{}).filter(([o,r])=>vs(o)&&!String(r.template||"").startsWith("demo:")).map(([o,r])=>({key:o,definition:r})),l=n.length?le.table:k.template.table||le.table||"ca_objects";try{const{data:o}=await Fe.post("Records",{table:l,...n.length?{ids:n}:{sample:qp},fields:s});if(t!==e)return;const r=o.records.map(u=>({...u.values,_id:u.id,_type:u.type,_title:u.title}));He.splice(0,He.length,...r.length?r:[{}])}catch{t===e&&He.splice(0,He.length,...n.length?n.map(o=>({_id:o})):[{}])}k.ui.record>=He.length&&(k.ui.record=0)},{immediate:!0}),Ze(()=>[k.template.table||le.table,le.ready],([t,n])=>{n&&Ai(t,k.template.types?.[0]||null)},{immediate:!0}),Nu){const t=JSON.stringify(k.template),n=Ze(()=>Ge.fields.length,async s=>{if(!s)return;n();const l=await Bu(Ge.table);JSON.stringify(k.template)===t&&xs(l,{asNew:!0})})}}const as={fit:null,actual:null,zoomIn:null,zoomOut:null};Ze(()=>[k.ui.view,k.ui.mode,k.ui.grid,k.ui.smartGuides,k.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}=k.ui;localStorage.setItem(Ou,JSON.stringify({view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}))},{deep:!0});const $n=[],_s=[],jl=it({canUndo:!1,canRedo:!1});let Kt=JSON.stringify(k.template),js=0,ws=null;function po(e){try{localStorage.setItem(Ru,e),k.ui.savedAt=Date.now()}catch(t){console.warn(t)}Du()}function zi(){jl.canUndo=$n.length>0,jl.canRedo=_s.length>0}function cl(){clearTimeout(ws),ws=null;const e=JSON.stringify(k.template);e!==Kt&&($n.push(Kt),$n.length>200&&$n.shift(),_s.length=0,Kt=e,po(e),zi())}Ze(()=>k.template,()=>{js||(clearTimeout(ws),ws=setTimeout(cl,300))},{deep:!0});function ei(){js++}function Fu(){js=Math.max(0,js-1),js||cl()}function Vu(){clearTimeout(ws),ws=null,$n.length=0,_s.length=0,Kt=JSON.stringify(k.template),po(Kt),zi()}function qu(e){k.template=JSON.parse(e),po(e);const t=new Set(k.template.elements.map(n=>n.id));k.ui.selected=k.ui.selected.filter(n=>t.has(n)),zi()}function ti(){cl(),$n.length&&(_s.push(Kt),Kt=$n.pop(),qu(Kt))}function Ul(){cl(),_s.length&&($n.push(Kt),Kt=_s.pop(),qu(Kt))}const It=G(()=>k.template.elements.filter(e=>k.ui.selected.includes(e.id)));function ju(e){const t=k.ui.selected;k.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function jp(){k.ui.selected=k.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Hl(e){if(!e.length)return null;const t=Math.min(...e.map(o=>o.x)),n=Math.min(...e.map(o=>o.y)),s=Math.max(...e.map(o=>o.x+o.w)),l=Math.max(...e.map(o=>o.y+o.h));return{x:t,y:n,w:s-t,h:l-n}}function Uu(e,t,n){const s=k.template.label,l=Xn(e);if(ie){const p=k.template.table||le.table||"ca_objects";if((l.type==="barcode"||l.type==="qr")&&!vs(l.source)&&(l.source=p+".idno"),vs(l.source)&&!k.template.fields[l.source]){const f=$i(l.source)||(l.source===p+".idno"?{label:a("Number"),group:a("Record"),kind:"bundle",bundle:l.source}:null);f&&(k.template.fields[l.source]=f)}}l.w=Math.min(l.w,Math.max(1,s.width-2*s.safety)),l.h=Math.min(l.h,Math.max(.5,s.height-2*s.safety)),l.type==="qr"&&(l.w=l.h=Math.min(l.w,l.h));const o=t??s.width/2,r=n??s.height/2;let u=o-l.w/2,d=r-l.h/2;if(k.ui.grid.snap){const p=k.ui.grid.step;u=Math.round(u/p)*p,d=Math.round(d/p)*p}return l.x=Ie(hs(u,0,Math.max(0,s.width-l.w))),l.y=Ie(hs(d,0,Math.max(0,s.height-l.h))),k.template.elements.push(l),k.ui.selected=[l.id],k.ui.panelTab="element",l}const Up=200*1024;function Hp({name:e,src:t,width:n,height:s}){k.template.images||(k.template.images=[]);const l={id:gs(),name:e,src:t,width:n,height:s};return k.template.images.push(l),l}function Kp(e){k.template.images=(k.template.images||[]).filter(t=>t.id!==e),k.template.elements=k.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function Wp(e){return(k.template.images||[]).find(t=>t.id===e)||null}function Hu(e,t,n){const s=Wp(e);if(!s)return null;const l=k.template.label,o=Vt("image"),r=Math.max(1,l.width-2*l.safety),u=Math.max(1,l.height-2*l.safety),d=s.width&&s.height?s.width/s.height:1;let p=Math.min(25,r),f=p/d;f>u&&(f=u,p=f*d),Object.assign(o,{imageId:e,fileName:s.name,fit:"contain",w:Ie(p),h:Ie(f)}),o.style.padding=0;const m=t??l.width/2,w=n??l.height/2;return o.x=Ie(hs(m-p/2,0,Math.max(0,l.width-p))),o.y=Ie(hs(w-f/2,0,Math.max(0,l.height-f))),k.template.elements.push(o),k.ui.selected=[o.id],o}function Os(){const e=new Set(k.ui.selected);k.template.elements=k.template.elements.filter(t=>!e.has(t.id)||t.locked),k.ui.selected=[]}function Is(){const e=It.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=gs(),n.x=Ie(t.x+2),n.y=Ie(t.y+2),n.locked=!1,n});e.length&&(k.template.elements.push(...e),k.ui.selected=e.map(t=>t.id))}function Gp(e,t){for(const n of It.value)n.locked||(n.x=Ie(n.x+e),n.y=Ie(n.y+t))}function Ia(e){const t=It.value.filter(l=>!l.locked);if(!t.length)return;const n=k.template.label,s=t.length>1?Hl(t):{x:0,y:0,w:n.width,h:n.height};for(const l of t)e==="left"&&(l.x=s.x),e==="hcenter"&&(l.x=s.x+(s.w-l.w)/2),e==="right"&&(l.x=s.x+s.w-l.w),e==="top"&&(l.y=s.y),e==="vcenter"&&(l.y=s.y+(s.h-l.h)/2),e==="bottom"&&(l.y=s.y+s.h-l.h),l.x=Ie(l.x),l.y=Ie(l.y)}function Da(e){const t=It.value.filter(f=>!f.locked);if(t.length<3)return;const n=e==="x"?"x":"y",s=e==="x"?"w":"h",l=[...t].sort((f,m)=>f[n]-m[n]),o=l[0],r=l[l.length-1],u=l.reduce((f,m)=>f+m[s],0),d=(r[n]+r[s]-o[n]-u)/(l.length-1);let p=o[n];for(const f of l)f[n]=Ie(p),p+=f[s]+d}function Na(e){const t=k.template.elements,n=new Set(k.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const l=t.filter(r=>n.has(r.id)),o=t.filter(r=>!n.has(r.id));k.template.elements=e==="front"?[...o,...l]:[...l,...o];return}const s=[...t];if(e==="up")for(let l=s.length-2;l>=0;l--)n.has(s[l].id)&&!n.has(s[l+1].id)&&([s[l],s[l+1]]=[s[l+1],s[l]]);else for(let l=1;l<s.length;l++)n.has(s[l].id)&&!n.has(s[l-1].id)&&([s[l],s[l-1]]=[s[l-1],s[l]]);k.template.elements=s}function Qp(e,t){const n=[...k.template.elements],[s]=n.splice(e,1);n.splice(t,0,s),k.template.elements=n}function Be(e,t="info",n=null){k.ui.toast={msg:e,kind:t,t:Date.now(),link:n};const s=k.ui.toast.t;setTimeout(()=>{k.ui.toast?.t===s&&(k.ui.toast=null)},n?12e3:3200)}async function Ku(e=null){const t=await Bu(e||k.template.table||le.table||"ca_objects");xs(t,{asNew:!0})}function Jp(){const e=JSON.stringify(Ci(k.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),s=(k.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=s?a("label-{slug}.json",{slug:s}):a("label-template.json"),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),Be(a("Template exported"))}function Yp(e){const t=Jt(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",xs(t,{asNew:!0}),Be(a("Template “{name}” loaded from the file",{name:t.name}))}function Ba(e,t){const n=k.template.label;n.width=Ie(e),n.height=Ie(t)}async function nl(){if(!k.ui.printing){cl(),k.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(k.template)),t=await ku({template:e,templateId:null,sheet:e.sheet,records:He,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.blockedUrl?Be(a("The browser blocked the new tab."),"error",{href:t.blockedUrl,label:a("Open the PDF")}):t.engine==="server"&&Be(a("Test sheet ready: {labels} label(s), {pages} page(s)",{labels:t.labels,pages:t.pages}))}catch(e){console.error(e),Be(e.message||a("Printing the test sheet failed"),"error")}finally{k.ui.printing=!1}}}function xn(e){return Array.isArray(e)?"["+e.map(xn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+xn(e[t])).join(",")+"}":JSON.stringify(e??null)}const In=Z(null),ni=G(()=>In.value===null||xn(k.template)!==In.value),Ri=G(()=>!!k.template.id&&Pt.id===k.template.id&&!!Ye(k.template.id)&&wn(k.template.scope));async function Xp(e=null){await $p(e);const t=k.template.id?Ye(k.template.id):null;t&&Pt.id===t.id&&(!ie||Pt.serverId===t.serverId&&Pt.revision!=null)?In.value=xn(t.template):k.template.id&&(Li(k.template),es(null))}function xs(e,{asNew:t=!1}={}){k.template=Jt(JSON.parse(JSON.stringify(e))),k.ui.selected=[],In.value=t?null:xn(k.template),es(!t&&k.template.id?Ye(k.template.id):null),Vu()}async function Zp(){if(!Ri.value)return!1;const e=await fo(k.template,k.template.scope,null,Pt.revision);return In.value=xn(e.template),es(e),po(JSON.stringify(k.template)),Be(a("Template “{name}” saved",{name:k.template.name})),!0}async function em(e,t,n=null){const s={...k.template,name:e,id:null},l=await fo(s,t,n);k.template.name=e,k.template.id=l.id,k.template.scope=t,In.value=xn(l.template),es(l),Vu(),Be(a("Template “{name}” saved",{name:e}))}async function tm(e){if(Ri.value){const t=k.template.id;await Au(t,e,Pt.revision),k.template.name=e;const n=Ye(t);n&&(In.value=xn(n.template)),es(n);return}k.template.name=e}async function nm(e,t){const n=Ye(e),s=!!n&&k.template.id===e&&Pt.id===e&&Pt.revision===(n.revision??null);await Au(e,t);const l=Ye(e);!s||!l||l.name!==t||(k.template.name=t,In.value=xn(l.template),es(l))}async function Wu(e){await zp(e),!(k.template.id!==e||Ye(e))&&(Li(k.template),es(null))}const Gu=/SM-X30\d/i;function sm(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const $o=new URLSearchParams(location.search).get("appareil"),Lo=sm("comodo_appareil");function lm(){return $o==="tablette"||$o==="ordinateur"?{tablet:$o==="tablette",source:"parameter"}:Lo==="tablette"||Lo==="ordinateur"?{tablet:Lo==="tablette",source:"cookie"}:Gu.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const ks=it(lm());!ks.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{Gu.test(e.model||"")&&Object.assign(ks,{tablet:!0,source:"client hint"})}).catch(()=>{});const om=new URLSearchParams(location.search),zo=om.get("from"),Ne=it({name:"editor",templateId:null}),mo=it({from:Xs[zo]?zo:"set",fromUrl:!!Xs[zo]}),Fa={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Qu={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Xt=ie?window.LABELSTUDIO_BOOT:null,Nt=it({schema:Xt?Xt.schema&&Xt.schema.state||"error":"ok",engine:Xt?Xt.engine&&Xt.engine.state||"missing":"ok",rights:Xt?Xt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),ls=()=>!ks.tablet&&Nt.schema!=="newer"&&!!(Nt.rights.editTemplates||Nt.rights.manageShared);function _l(e,t){Ne.name=e,Ne.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Qu[e]}`),t&&setTimeout(()=>Be(t),0)}function Oi(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),s=ie?Xt.route&&Fa[Xt.route]||"print":mo.fromUrl||ks.tablet?"print":"editor";if(Ne.name=Fa[t]||s,Ne.templateId=n||null,["absent","error","outdated"].includes(Nt.schema)||Ne.name!=="install"&&Ne.name!=="config"&&Nt.engine!=="ok"){Ne.name!=="install"&&_l("install");return}if(Ne.name==="config"&&!Nt.rights.configure)return _l("print",a("Configuration is reserved for labelStudio administrators"));if(ks.tablet&&(Ne.name==="editor"||Ne.name==="config"))return _l("print",a("Templates can only be edited on a computer"));if(Ne.name==="editor"&&!ls())return _l("print",a("You are not allowed to edit templates"))}Oi();window.addEventListener("hashchange",Oi);function nn(e,t=null){const n="#/"+(Qu[e]||"imprimer")+(t?"/"+t:"");location.hash===n?Oi():location.hash=n}const im=()=>ie?le:Xs[mo.from];function am(e){mo.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const wl=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:a("38 × 99.1 mm"),w:38,h:99.1},{id:"63x38",label:a("63.5 × 38.1 mm"),w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:a("99.1 × 38.1 mm"),w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],Ii=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],Ro=10,Oo=420,rm=10,Io=new Set;function um(e,t){return(e&&(e instanceof cs||e.constructor===Error)&&typeof e.message=="string"?e.message:"")||t}function cm(e){const t=String(e.stack||"").split(`
`).map(n=>n.trim()).filter(Boolean);return t.length&&(t[0]===e.name||t[0].startsWith(e.name+":"))&&t.shift(),t.filter(n=>/^at\s|@/.test(n)).slice(0,2).join(" | ")}function dm(e){if(!(e instanceof Error))return"Non-error value: "+typeof e;const t=cm(e),n=e instanceof SyntaxError?"(message withheld)":String(e.message).slice(0,200);return`${e.name}: ${n}${t?" @ "+t:""}`}const fm=new Set(["TIMEOUT","QUEUE_TIMEOUT"]);function pm(e,t){if(e instanceof cs||e?.job&&!fm.has(e.code))return;const n=dm(e),s=t+"|"+n;Io.has(s)||Io.size>=rm||(Io.add(s),ip(n,{where:String(t||"").slice(0,200)}))}function yt(e,t=a("Something went wrong."),n=""){console.error(e),Be(um(e,t),"error"),pm(e,n)}function mm(e){const t=a("An unexpected error occurred. If it happens again, reload the page.");e.config.errorHandler=(n,s,l)=>{const o=s?.$options?.__name||s?.$options?.name||"app";yt(n,t,`vue:${o}:${l}`)},window.addEventListener("unhandledrejection",n=>{n.preventDefault(),yt(n.reason,t,"unhandledrejection")})}function Ju(e){const t=e.template,n=G(()=>im()),s=G(()=>n.value.records);Ze(t,ee=>{ee&&Ei(ee)},{immediate:!0});const l=G(()=>{const ee=t.value?.types;return ie&&ee?.length?s.value.filter(ye=>ee.includes(ye._type)):s.value}),o=G(()=>s.value.length-l.value.length),r=G(()=>ie&&!t.value?le.count:l.value.length),u=Z(1),d=Z(!1),p=Z(0),f=Z(null),m=Z(null);Ze(t,ee=>{e.resetCopies&&(u.value=1),d.value=!1,p.value=0,f.value=ee?.sheet.paper||null,m.value=null});const w=G(()=>{const ee=t.value;return ee?{...ee.sheet,paper:ee.sheet.allowPaperChange&&f.value?f.value:ee.sheet.paper,copies:u.value,start:d.value?p.value:0,fill:"successive",records:null}:null}),L=G(()=>t.value?On(w.value,t.value.label):null),F=G(()=>t.value?up(t.value,w.value,l.value):0),q=G(()=>t.value?cp(L.value,w.value,l.value):0),K=Z(""),B=Z(null),E=Z(!1);let I=null;async function V(ee=!1){if(!q.value||K.value||le.loading||le.recordsError)return;K.value=ee?"pdf":"print",B.value=null,m.value=null,E.value=!1,I=new AbortController;const ye=e.entry.value;try{const Le=await ku({template:t.value,templateId:ye?.serverId??null,revision:ye?.revision??null,sheet:w.value,records:l.value,table:n.value.table,sel:n.value.sel??null,context:e.fromFile.value?"file":n.value.kind,device:e.device,download:ee,onProgress:we=>{B.value=we},signal:I.signal});Le.blockedUrl?m.value=Le.blockedUrl:Le.engine==="server"&&Be(a("PDF ready: {labels}, {pages}",{labels:T(Le.labels),pages:U(Le.pages)}))}catch(Le){Le?.code==="CANCELLED"?Be(a("Printing cancelled.")):Le?.code==="CANCEL_UNCONFIRMED"?Be(Le.message,"error"):yt(Le,e.failMessage,e.where)}finally{K.value="",B.value=null,E.value=!1,I=null}}const H=G(()=>!!K.value&&!!B.value&&["queued","running"].includes(B.value.status));function C(){!I||E.value||(E.value=!0,I.abort())}const g=G(()=>{const ee=B.value;return ee?ee.status==="queued"?ee.queuePosition?a("Queued ({n})…",{n:ee.queuePosition}):a("Queued…"):a("Producing the PDF… {n}%",{n:ee.progress||0}):a("Preparing…")});function M(){ie&&(n.value.returnUrl?op(n.value.returnUrl):rl())}const T=ee=>tt("{n} label","{n} labels",ee),U=ee=>tt("{n} page","{n} pages",ee);return{ctx:n,recs:l,otherType:o,shownCount:r,copies:u,started:d,start:p,paper:f,blockedUrl:m,sheet:w,layout:L,totalPages:F,total:q,busy:K,progress:B,busyLabel:g,run:V,canCancel:H,cancel:C,cancelling:E,goBack:M,nLabels:T,nPages:U,nSheets:ee=>tt("{n} sheet","{n} sheets",ee),nRecords:ee=>n.value.kind==="set"?tt("{n} record","{n} records",ee):tt("{n} result","{n} results",ee)}}const Ee=(e,t)=>{const n=e.__vccOpts||e;for(const[s,l]of t)n[s]=l;return n},hm=["width","height","stroke-width"],gm=["d"],vm={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},s=G(()=>n[t.name]||n.info);return(l,o)=>(b(),x("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(b(!0),x(ne,null,ge(s.value,(r,u)=>(b(),x("path",{key:u,d:r},null,8,gm))),128))],8,hm))}},O=Ee(vm,[["__scopeId","data-v-481046cf"]]),As=new Map,bm={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;rp();const n=Z(null),s=G(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||k.template?.images||[]).map(f=>f.id+":"+(f.src||"").length),yu.value]));function l(){const f=t.images||k.template?.images||[],m={label:t.label,elements:t.elements,images:f},w=t.fields||k.template?.fields||null;return qt.renderLabel(m,t.record,{mode:t.mode==="fields"?"fields":"filled",today:_i(),cut:t.cut,editor:!0,fieldLabel:L=>w&&w[L]&&w[L].label||wi(L)})}function o(f){let m=As.get(f);return m||(m=l(),As.set(f,m),As.size>300&&As.delete(As.keys().next().value)),m.cloneNode(!0)}let r=0,u=null;function d(){if(u=null,r=Date.now(),!n.value)return;const f=o(s.value);n.value.replaceChildren(f)}function p(){if(u)return;const f=Math.max(0,100-(Date.now()-r));f===0?d():u=setTimeout(d,f)}return Ze(s,p),Lt(d),At(()=>clearTimeout(u)),(f,m)=>(b(),x("div",{ref_key:"host",ref:n,class:"lbl",style:Re({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},ho=Ee(bm,[["__scopeId","data-v-01a3c898"]]),ym={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=G(()=>t.template.label),s=G(()=>ie?Dp(t.template):t.record),l=G(()=>Math.min(t.maxW/(n.value.width*Ct),t.maxH/(n.value.height*Ct),4));return(o,r)=>(b(),x("div",{class:"thumb",style:Re({width:n.value.width*i(Ct)*l.value+"px",height:n.value.height*i(Ct)*l.value+"px",borderRadius:n.value.radius*i(Ct)*l.value+"px"})},[c("div",{class:"inner",style:Re({transform:`scale(${l.value})`})},[y(ho,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:s.value},null,8,["label","elements","images","fields","record"])],4)],4))}},sl=Ee(ym,[["__scopeId","data-v-2033e507"]]),_m={class:"pcap"},wm=["title","onClick"],xm={key:0,class:"more"},km={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const s=e,l=n,o=Z(null),r=Z(800);let u;Lt(()=>{u=new ResizeObserver(([K])=>{r.value=K.contentRect.width}),u.observe(o.value)}),At(()=>u?.disconnect());const d=G(()=>s.template.label),p=G(()=>On(s.sheet,d.value)),f=G(()=>Si(p.value,s.sheet,s.records)),m=G(()=>p.value.paper),w=Z(window.innerHeight),L=()=>{w.value=window.innerHeight};window.addEventListener("resize",L),At(()=>window.removeEventListener("resize",L));const F=G(()=>Math.min((r.value-8)/(m.value.w*Ct),(w.value-s.reserve)/(m.value.h*Ct),1.1)),q=K=>K+"mm";return t({pages:f,layout:p}),(K,B)=>(b(),x("div",{ref_key:"box",ref:o,class:"pages"},[(b(!0),x(ne,null,ge(f.value.slice(0,e.maxPages),(E,I)=>(b(),x("div",{key:I,class:"pwrap"},[c("div",_m,h(i(tt)("Sheet {i} of {total} · {n} label","Sheet {i} of {total} · {n} labels",E.count,{i:I+1,total:f.value.length})),1),c("div",{class:"page",style:Re({width:m.value.w*i(Ct)*F.value+"px",height:m.value.h*i(Ct)*F.value+"px"})},[c("div",{class:"scaled",style:Re({transform:`scale(${F.value})`,width:q(m.value.w),height:q(m.value.h)})},[(b(!0),x(ne,null,ge(E.cells,V=>(b(),x("div",{key:V.index,class:fe(["cell",{used:V.used,blank:!V.used&&V.rec===null,out:V.out,pick:e.pickable&&I===0}]),style:Re({left:q(V.x),top:q(V.y),width:q(d.value.width),height:q(d.value.height),borderRadius:q(d.value.radius)}),title:e.pickable&&I===0?i(a)("Start printing at this cell"):"",onClick:H=>e.pickable&&I===0&&l("start",V.index)},[V.rec!==null?(b(),Te(ho,{key:0,label:d.value,elements:e.template.elements,images:e.template.images,record:e.records[V.rec],cut:d.value.showCut},null,8,["label","elements","images","record","cut"])):j("",!0)],14,wm))),128))],4)],4)]))),128)),f.value.length>e.maxPages?(b(),x("p",xm,h(i(tt)("+ {n} sheet not shown, included in the print job.","+ {n} sheets not shown, included in the print job.",f.value.length-e.maxPages)),1)):j("",!0)],512))}},Yu=Ee(km,[["__scopeId","data-v-3fa1a1ac"]]),Cm={class:"tablet"},Sm={class:"ctxbar"},Mm={class:"kind"},Tm={class:"ctitle"},Pm={class:"ccount"},Em={class:"body"},Am={class:"choose"},$m={class:"tabs",role:"tablist"},Lm=["aria-selected","onClick"],zm={key:0,class:"models"},Rm={key:0,class:"gtitle"},Om={key:0,class:"muted"},Im=["onClick"],Dm={class:"mthumb"},Nm={class:"mtxt"},Bm={class:"mname"},Fm={class:"msub"},Vm={class:"radio","aria-hidden":"true"},qm={key:1,class:"empty"},jm={key:1,class:"file"},Um={key:0,class:"err"},Hm={class:"mthumb"},Km={class:"mtxt"},Wm={class:"mname"},Gm={class:"msub"},Qm={key:2,class:"fbtns"},Jm={key:2,class:"settings"},Ym={class:"set"},Xm={class:"slabel"},Zm={class:"stepper"},eh=["disabled","aria-label"],th=["disabled","aria-label"],nh={key:0,class:"set"},sh={class:"slabel"},lh={class:"seg"},oh=["onClick"],ih=["aria-checked"],ah={class:"slabel"},rh={key:1,class:"set"},uh={class:"slabel"},ch={class:"stepper"},dh=["disabled","aria-label"],fh=["disabled","aria-label"],ph={key:2,class:"hint"},mh={class:"preview"},hh={key:0,class:"err"},gh={class:"grow"},vh={key:1,class:"err"},bh={class:"grow"},yh=["href"],_h={class:"pinfo"},wh={key:3,class:"empty big"},xh={class:"action"},kh={key:0,class:"summary"},Ch=["disabled"],Sh=["disabled"],Va="labelstudio.print.last",Mh={__name:"TabletScreen",setup(e){const t=[{id:"shared",icon:"users",label:a("Shared")},{id:"personal",icon:"user",label:a("My templates")},{id:"file",icon:"fileUp",label:a("File")}],n=Z("shared"),s=Z(null),l=Z(null),o=Z(!1),r=G(()=>(o.value?l.value:Ye(s.value)?.template)||null),u=G(()=>o.value?"file":Ye(s.value)?.scope),{ctx:d,recs:p,shownCount:f,copies:m,started:w,start:L,paper:F,blockedUrl:q,sheet:K,layout:B,totalPages:E,total:I,busy:V,run:H,canCancel:C,cancel:g,cancelling:M,goBack:T,nLabels:U,nSheets:oe,nRecords:J}=Ju({template:r,entry:G(()=>o.value?null:Ye(s.value)),fromFile:o,device:"tablet",resetCopies:!1,failMessage:a("PDF generation failed"),where:"TabletScreen.makePdf"}),ee=G(()=>n.value==="shared"?[...ul||kt("region").length?[{id:"region",title:Eu,items:kt("region")}]:[],{id:"national",title:st.all,items:kt("national")}]:[{id:"personal",title:"",items:kt("personal")}]);function ye(Pe){s.value=Pe,o.value=!1,localStorage.setItem(Va,Pe)}function Le(){const ae=[Ne.templateId,localStorage.getItem(Va)].find(te=>te&&Ye(te))||kt("region")[0]?.id||kt("national")[0]?.id||Ve.items[0]?.id;ae&&(s.value=ae,Ye(ae)?.scope==="personal"&&(n.value="personal"))}Lt(()=>{Ve.ready&&Le()}),Ze(()=>Ve.ready,Pe=>{Pe&&!s.value&&Le()});const we=Pe=>a("{w} × {h} mm · {n} per {paper} sheet",{w:We(Pe.label.width,1),h:We(Pe.label.height,1),n:On(Pe.sheet,Pe.label).perPage,paper:Pe.sheet.paper}),xe=Z(null),pe=Z("");async function at(Pe){const ae=Pe.target.files?.[0];if(Pe.target.value="",pe.value="",!!ae)try{l.value=await Pi(ae)}catch(te){l.value=null,pe.value=te.message}}function je(){o.value=!0}async function re(){let Pe;try{Pe=await $u(l.value)}catch(ae){yt(ae,a("The template could not be saved."),"TabletScreen.saveFile");return}Be(a("“{name}” saved to My templates",{name:Pe.name})),l.value=null,n.value="personal",ye(Pe.id)}const Ue=G(()=>r.value?.sheet.allowPaperChange?Ii.filter(Pe=>On({...r.value.sheet,paper:Pe.id},r.value.label).perPage>0):[]),zt=Pe=>Math.min(Math.max(0,Pe),Math.max(0,(B.value?.perPage||1)-1)),Rt=()=>H(!1);return(Pe,ae)=>(b(),x("div",Cm,[c("header",Sm,[c("button",{class:"back",type:"button",onClick:ae[0]||(ae[0]=(...te)=>i(T)&&i(T)(...te))},[y(O,{name:"arrowLeft",size:20}),c("span",null,h(i(d).back),1)]),c("span",Mm,[y(O,{name:i(d).kind==="set"?"layers":"search",size:14},null,8,["name"]),Y(h(i(d).kindLabel),1)]),c("span",Tm,h(i(d).title),1),c("span",Pm,h(i(J)(i(f))),1)]),c("div",Em,[c("section",Am,[c("h1",null,h(i(a)("Labels to generate")),1),c("div",$m,[(b(),x(ne,null,ge(t,te=>c("button",{key:te.id,type:"button",role:"tab","aria-selected":n.value===te.id,class:fe({on:n.value===te.id}),onClick:he=>n.value=te.id},[y(O,{name:te.icon,size:20},null,8,["name"]),Y(h(te.label),1)],10,Lm)),64))]),n.value!=="file"?(b(),x("div",zm,[(b(!0),x(ne,null,ge(ee.value,te=>(b(),x(ne,{key:te.id},[te.title?(b(),x("div",Rm,[y(O,{name:i(Zn)[te.id].icon,size:15},null,8,["name"]),Y(h(te.title),1),te.id==="region"&&i(ys)?(b(),x("span",Om," · "+h(i(ys)),1)):j("",!0)])):j("",!0),(b(!0),x(ne,null,ge(te.items,he=>(b(),x("button",{key:he.id,type:"button",class:fe(["model",{sel:!o.value&&he.id===s.value}]),onClick:vt=>ye(he.id)},[c("span",Dm,[y(sl,{template:he.template,record:i(p)[0],"max-w":112,"max-h":64},null,8,["template","record"])]),c("span",Nm,[c("span",Bm,h(he.name),1),c("span",Fm,h(we(he.template)),1)]),c("span",Vm,[!o.value&&he.id===s.value?(b(),Te(O,{key:0,name:"check",size:18,stroke:2.5})):j("",!0)])],10,Im))),128)),te.items.length?j("",!0):(b(),x("p",qm,h(te.id==="personal"?i(a)("No personal template on this tablet."):i(a)("No template.")),1))],64))),128))])):(b(),x("div",jm,[c("button",{type:"button",class:"pick-file",onClick:ae[1]||(ae[1]=te=>xe.value.click())},[y(O,{name:"fileUp",size:24}),c("span",null,[c("strong",null,h(i(a)("Choose a template file")),1),c("small",null,h(i(a)(".json file exported from the editor on a computer")),1)])]),c("input",{ref_key:"fileInput",ref:xe,type:"file",accept:".json,application/json",hidden:"",onChange:at},null,544),pe.value?(b(),x("div",Um,[y(O,{name:"warning",size:18}),Y(h(pe.value),1)])):j("",!0),l.value?(b(),x("div",{key:1,class:fe(["fcard",{sel:o.value}])},[c("span",Hm,[y(sl,{template:l.value,record:i(p)[0],"max-w":112,"max-h":64},null,8,["template","record"])]),c("span",Km,[c("span",Wm,h(l.value.name),1),c("span",Gm,h(we(l.value)),1)])],2)):j("",!0),l.value?(b(),x("div",Qm,[c("button",{type:"button",class:"tbtn primary",onClick:je},[y(O,{name:"check",size:18}),Y(h(i(a)("Use")),1)]),c("button",{type:"button",class:"tbtn",onClick:re},[y(O,{name:"save",size:18}),Y(h(i(a)("Save to My templates")),1)])])):j("",!0)])),r.value?(b(),x("div",Jm,[c("div",Ym,[c("span",Xm,h(i(a)("Copies per record")),1),c("div",Zm,[c("button",{type:"button",disabled:i(m)<=1,"aria-label":i(a)("Fewer copies"),onClick:ae[2]||(ae[2]=te=>m.value--)},[y(O,{name:"minus",size:22})],8,eh),c("output",null,h(i(m)),1),c("button",{type:"button",disabled:i(m)>=99,"aria-label":i(a)("More copies"),onClick:ae[3]||(ae[3]=te=>m.value++)},[y(O,{name:"plus",size:22})],8,th)])]),Ue.value.length>1?(b(),x("div",nh,[c("span",sh,h(i(a)("Paper")),1),c("div",lh,[(b(!0),x(ne,null,ge(Ue.value,te=>(b(),x("button",{key:te.id,type:"button",class:fe({on:i(K).paper===te.id}),onClick:he=>F.value=te.id},h(te.id),11,oh))),128))])])):j("",!0),c("button",{type:"button",class:fe(["toggle",{on:i(w)}]),role:"switch","aria-checked":i(w),onClick:ae[4]||(ae[4]=te=>w.value=!i(w))},[c("span",ah,h(i(a)("Sheet already partly used")),1),ae[11]||(ae[11]=c("span",{class:"track"},[c("span",{class:"knob"})],-1))],10,ih),i(w)?(b(),x("div",rh,[c("span",uh,h(i(a)("First free cell")),1),c("div",ch,[c("button",{type:"button",disabled:i(L)<=0,"aria-label":i(a)("Previous cell"),onClick:ae[5]||(ae[5]=te=>L.value=zt(i(L)-1))},[y(O,{name:"minus",size:22})],8,dh),c("output",null,h(i(L)+1),1),c("button",{type:"button",disabled:i(L)>=i(B).perPage-1,"aria-label":i(a)("Next cell"),onClick:ae[6]||(ae[6]=te=>L.value=zt(i(L)+1))},[y(O,{name:"plus",size:22})],8,fh)])])):j("",!0),i(w)?(b(),x("p",ph,h(i(a)("You can also tap the cell in the preview.")),1)):j("",!0)])):j("",!0)]),c("section",mh,[i(le).recordsError?(b(),x("div",hh,[y(O,{name:"warning",size:18}),c("span",gh,h(i(a)("The records could not be read: {message}",{message:i(le).recordsError.message})),1),c("button",{type:"button",class:"tbtn",onClick:ae[7]||(ae[7]=te=>i(Ei)(r.value))},h(i(a)("Retry")),1)])):j("",!0),i(q)?(b(),x("div",vh,[y(O,{name:"warning",size:18}),c("span",bh,[Y(h(i(a)("The browser blocked the new tab."))+" ",1),c("a",{href:i(q),target:"_blank",rel:"noopener",onClick:ae[8]||(ae[8]=te=>q.value=null)},h(i(a)("Open the PDF")),9,yh)])])):j("",!0),r.value?(b(),x(ne,{key:2},[c("div",_h,[c("strong",null,h(r.value.name),1),c("span",{class:fe(["badge","b-"+u.value])},h(i(Zn)[u.value]?.badge),3)]),y(Yu,{template:r.value,sheet:i(K),records:i(p),"max-pages":3,reserve:260,pickable:i(w),onStart:ae[9]||(ae[9]=te=>L.value=te)},null,8,["template","sheet","records","pickable"])],64)):(b(),x("p",wh,h(i(a)("Choose a template.")),1))])]),c("footer",xh,[r.value?(b(),x("span",kh,[c("strong",null,h(i(U)(i(I))),1),Y(" · "+h(i(oe)(i(E)))+" "+h(i(K).paper),1)])):j("",!0),i(C)?(b(),x("button",{key:1,type:"button",class:"tbtn cancel",disabled:i(M),onClick:ae[10]||(ae[10]=(...te)=>i(g)&&i(g)(...te))},[y(O,{name:"close",size:20}),Y(h(i(M)?i(a)("Cancelling…"):i(a)("Cancel")),1)],8,Ch)):j("",!0),c("button",{type:"button",class:"generate",disabled:!r.value||!i(I)||!!i(V)||i(le).loading||!!i(le).recordsError,onClick:Rt},[y(O,{name:"download",size:24}),Y(h(i(V)?i(a)("Generating…"):i(a)("Generate the PDF")),1)],8,Sh)])]))}},Th=Ee(Mh,[["__scopeId","data-v-5ad982cb"]]),Ph=["aria-label"],Eh=["title"],Ah={class:"mbody scroll"},$h={key:0},Lh={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,s=l=>{l.key==="Escape"&&(l.stopPropagation(),n("close"))};return Lt(()=>window.addEventListener("keydown",s,!0)),At(()=>window.removeEventListener("keydown",s,!0)),(l,o)=>(b(),Te(od,{to:"body"},[c("div",{class:"backdrop",onPointerdown:o[1]||(o[1]=_t(r=>n("close"),["self"]))},[c("div",{class:fe(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[c("header",null,[c("h2",null,h(e.title),1),c("button",{class:"icon-btn",title:i(a)("Close (Esc)"),onClick:o[0]||(o[0]=r=>n("close"))},[y(O,{name:"x"})],8,Eh)]),c("div",Ah,[fs(l.$slots,"default",{},void 0)]),l.$slots.footer?(b(),x("footer",$h,[fs(l.$slots,"footer",{},void 0)])):j("",!0)],10,Ph)],32)]))}},Kl=Ee(Lh,[["__scopeId","data-v-49ea4651"]]),zh={class:"form"},Rh={class:"fl"},Oh={class:"fl"},Ih={class:"dests"},Dh=["value"],Nh={class:"dico"},Bh={class:"dtxt"},Fh={class:"fl",for:"ls-save-group"},Vh=["value"],qh={key:1,class:"hint"},jh=["disabled"],Uh={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:a("Save template")}},emits:["save","close"],setup(e,{emit:t}){const n=e,s=t,l=Z(n.name),o=Z("personal"),r=Z(An[0]?.id??null),u=G(()=>[{id:"personal",icon:"user",label:a("My templates"),hint:a("Visible only to you")},...wn("national")?[...ul?[{id:"region",icon:"pin",label:a("Shared · {scope}",{scope:st.group}),hint:Mp}]:[],{id:"national",icon:"globe",label:a("Shared · {scope}",{scope:st.all}),hint:st.allHint}]:[]]);function d(){l.value.trim()&&s("save",{name:l.value.trim(),scope:o.value,groupId:o.value==="region"?r.value:null})}return(p,f)=>(b(),Te(Kl,{title:e.title,onClose:f[4]||(f[4]=m=>s("close"))},{footer:be(()=>[c("button",{class:"btn ghost",onClick:f[3]||(f[3]=m=>s("close"))},h(i(a)("Cancel")),1),c("button",{class:"btn primary",disabled:!l.value.trim(),onClick:d},[y(O,{name:"save",size:15}),Y(h(i(a)("Save")),1)],8,jh)]),default:be(()=>[c("div",zh,[c("label",Rh,h(i(a)("Template name")),1),Me(c("input",{"onUpdate:modelValue":f[0]||(f[0]=m=>l.value=m),class:"input big",autofocus:"",spellcheck:"false",onKeydown:Dt(d,["enter"])},null,544),[[$t,l.value]]),c("label",Oh,h(i(a)("Save to")),1),c("div",Ih,[(b(!0),x(ne,null,ge(u.value,m=>(b(),x("label",{key:m.id,class:fe(["dest",{on:o.value===m.id}])},[Me(c("input",{"onUpdate:modelValue":f[1]||(f[1]=w=>o.value=w),type:"radio",name:"dest",value:m.id},null,8,Dh),[[Rs,o.value]]),c("span",Nh,[y(O,{name:m.icon,size:16},null,8,["name"])]),c("span",Bh,[c("strong",null,h(m.label),1),c("span",null,h(m.hint),1)])],2))),128))]),o.value==="region"&&i(An).length>1?(b(),x(ne,{key:0},[c("label",Fh,h(i(a)("Group")),1),Me(c("select",{id:"ls-save-group","onUpdate:modelValue":f[2]||(f[2]=m=>r.value=m),class:"input"},[(b(!0),x(ne,null,ge(i(An),m=>(b(),x("option",{key:m.id,value:m.id},h(m.name)+h(m.code?` (${m.code})`:""),9,Vh))),128))],512),[[ln,r.value]])],64)):j("",!0),i(wn)("national")?j("",!0):(b(),x("p",qh,[y(O,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),Y(" "+h(i(a)("Shared templates ({names}) are managed by administrators.",{names:i(Tp)})),1)]))])]),_:1},8,["title"]))}},Hh=Ee(Uh,[["__scopeId","data-v-c9a7ae2f"]]),Kh={class:"picker"},Wh={class:"tabs",role:"tablist"},Gh=["aria-selected","onClick"],Qh={class:"tico"},Jh={class:"ttxt"},Yh={class:"tlabel"},Xh={key:0,class:"tcount"},Zh={class:"thint"},eg={key:0,class:"search"},tg=["placeholder"],ng={key:0},sg={key:0,class:"muted"},lg={class:"grid"},og=["onClick","onKeydown"],ig={class:"preview"},ag={class:"meta"},rg={class:"nrow"},ug=["title"],cg={class:"sub"},dg=["title","onClick"],fg=["title","onClick"],pg=["title","onClick"],mg={class:"cplus"},hg={class:"name"},gg={class:"sub"},vg={key:1,class:"empty"},bg={key:0,class:"foot-hint"},yg={key:2,class:"section file"},_g=["innerHTML"],wg={key:1,class:"note warn"},xg={key:2,class:"fpreview"},kg={class:"fthumb"},Cg={class:"finfo"},Sg={class:"badge b-file"},Mg={class:"fname"},Tg={class:"sub"},Pg={class:"fbtns"},Eg={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:a("Choose")},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,s=t,l=[{id:"shared",icon:"users",label:a("Shared templates"),hint:a("Defined by administrators, for your group or for the whole institution")},{id:"personal",icon:"user",label:a("My templates"),hint:a("Your personal templates, which you can edit")},{id:"file",icon:"fileUp",label:a("Load a file"),hint:a("A template you received or exported, in .json format")}],o=Z(n.initialTab),r=Z(""),u=M=>{const T=Pn(r.value.trim());return T?M.filter(U=>Pn(U.name).includes(T)):M},d=G(()=>({shared:kt("national").length+kt("region").length,personal:kt("personal").length})),p=G(()=>(o.value==="shared"?d.value.shared:d.value.personal)>6),f=G(()=>o.value==="shared"?[...ul||kt("region").length?[{id:"region",title:Eu,sub:ys?a("Group {code}",{code:ys}):"",items:u(kt("region"))}]:[],{id:"national",title:st.all,sub:st.allHint,items:u(kt("national"))}]:o.value==="personal"?[{id:"personal",title:"",items:u(kt("personal"))}]:[]);function m(M){const T=On(M.sheet,M.label),U=M.sheet.paper==="custom"?a("Custom paper"):M.sheet.paper;return{size:`${We(M.label.width,1)} × ${We(M.label.height,1)} mm`,paper:M.sheet.orientation==="landscape"?a("{paper} landscape",{paper:U}):U,per:T.perPage}}const w=Z(null);function L(M){w.value={id:M.id,name:M.name}}async function F(){const M=w.value;try{M&&M.name.trim()&&await nm(M.id,M.name.trim()),w.value=null}catch(T){yt(T,a("The template could not be renamed."),"TemplatePicker.rename")}}async function q(M){try{const T=await Lp(M.id);if(!T)return;Be(a("“{name}” added to My templates",{name:T.name})),o.value="personal"}catch(T){yt(T,a("The template could not be duplicated."),"TemplatePicker.duplicate")}}async function K(M){if(confirm(a("Delete the template “{name}”? This cannot be undone.",{name:M.name})))try{await Wu(M.id),Be(a("Template deleted"))}catch(T){yt(T,a("The template could not be deleted."),"TemplatePicker.delete")}}const B=Z(null),E=Z(null),I=Z(""),V=Z(!1);async function H(M){I.value="",E.value=null;try{E.value=await Pi(M)}catch(T){I.value=T.message}}function C(M){V.value=!1;const T=M.dataTransfer.files?.[0];T&&H(T)}async function g(){let M;try{M=await $u(E.value)}catch(T){yt(T,a("The template could not be saved."),"TemplatePicker.saveFile");return}Be(a("“{name}” saved to My templates",{name:M.name})),E.value=null,o.value="personal"}return(M,T)=>(b(),x("div",Kh,[c("div",Wh,[(b(),x(ne,null,ge(l,U=>c("button",{key:U.id,role:"tab",class:fe(["tab",{on:o.value===U.id}]),"aria-selected":o.value===U.id,onClick:oe=>{o.value=U.id,r.value=""}},[c("span",Qh,[y(O,{name:U.icon,size:18},null,8,["name"])]),c("span",Jh,[c("span",Yh,[Y(h(U.label),1),U.id!=="file"?(b(),x("span",Xh,h(d.value[U.id]),1)):j("",!0)]),c("span",Zh,h(U.hint),1)])],10,Gh)),64))]),p.value?(b(),x("label",eg,[y(O,{name:"search",size:15}),Me(c("input",{"onUpdate:modelValue":T[0]||(T[0]=U=>r.value=U),placeholder:i(a)("Filter templates by name"),spellcheck:"false"},null,8,tg),[[$t,r.value]])])):j("",!0),o.value!=="file"?(b(),x(ne,{key:1},[(b(!0),x(ne,null,ge(f.value,U=>(b(),x("section",{key:U.id,class:"section"},[U.title?(b(),x("h3",ng,[y(O,{name:i(Zn)[U.id].icon,size:15},null,8,["name"]),Y(h(U.title),1),U.sub?(b(),x("span",sg," · "+h(U.sub),1)):j("",!0)])):j("",!0),c("div",lg,[(b(!0),x(ne,null,ge(U.items,oe=>(b(),x("article",{key:oe.id,class:fe(["card",{sel:oe.id===e.selectedId}]),tabindex:"0",onClick:J=>s("pick",oe.template),onKeydown:Dt(J=>s("pick",oe.template),["enter"])},[c("div",ig,[y(sl,{template:oe.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),c("div",ag,[c("div",rg,[c("span",{class:"name",title:oe.name},h(oe.name),9,ug),c("span",{class:fe(["badge","b-"+oe.scope])},h(oe.scope==="region"&&i(An).length>1&&oe.group?oe.group.name:i(Zn)[oe.scope].badge),3)]),c("div",cg,h(i(a)("{size} · {paper} · {per} per sheet",{size:m(oe.template).size,paper:m(oe.template).paper,per:m(oe.template).per})),1)]),c("div",{class:"actions",onClick:T[1]||(T[1]=_t(()=>{},["stop"]))},[c("button",{class:"icon-btn sm",title:i(Zn)[oe.scope].shared?i(a)("Duplicate into my templates to adapt it"):i(a)("Duplicate"),onClick:J=>q(oe)},[y(O,{name:"copy",size:14})],8,dg),i(wn)(oe.scope)?(b(),x(ne,{key:0},[c("button",{class:"icon-btn sm",title:i(a)("Rename"),onClick:J=>L(oe)},[y(O,{name:"edit",size:14})],8,fg),c("button",{class:"icon-btn sm danger",title:i(a)("Delete"),onClick:J=>K(oe)},[y(O,{name:"trash",size:14})],8,pg)],64)):j("",!0)])],42,og))),128)),U.id==="personal"&&!r.value&&e.canCreate?(b(),x("button",{key:0,class:"card create",onClick:T[2]||(T[2]=oe=>s("create"))},[c("span",mg,[y(O,{name:"plus",size:20})]),c("span",hg,h(i(a)("Create a template")),1),c("span",gg,h(i(a)("Opens the editor with a blank template")),1)])):j("",!0)]),!U.items.length&&(U.id!=="personal"||r.value)?(b(),x("p",vg,h(r.value?i(a)("No template matches this filter."):i(a)("No template in this category yet.")),1)):j("",!0)]))),128)),o.value==="shared"?(b(),x("p",bg,[y(O,{name:"info",size:13}),Y(" "+h(i(a)("Shared templates cannot be edited here: duplicate them into “My templates” to adapt them."))+" ",1),i(wn)("national")?(b(),x(ne,{key:0},[Y(h(" "+i(a)("Administrator mode is on: you can rename or delete them.")),1)],64)):j("",!0)])):j("",!0)],64)):(b(),x("section",yg,[E.value?j("",!0):(b(),x("div",{key:0,class:fe(["drop",{over:V.value}]),onDragover:T[4]||(T[4]=_t(U=>V.value=!0,["prevent"])),onDragleave:T[5]||(T[5]=U=>V.value=!1),onDrop:_t(C,["prevent"]),onClick:T[6]||(T[6]=U=>B.value.click())},[y(O,{name:"fileUp",size:30,stroke:1.5}),c("strong",null,h(i(a)("Drop a template file here")),1),c("span",{innerHTML:i(a)("or <u>choose a file</u> on your computer (.json)")},null,8,_g),c("input",{ref_key:"fileInput",ref:B,type:"file",accept:".json,application/json",hidden:"",onChange:T[3]||(T[3]=U=>{H(U.target.files[0]),U.target.value=""})},null,544)],34)),I.value?(b(),x("div",wg,[y(O,{name:"warning",size:15}),c("span",null,h(I.value),1)])):j("",!0),E.value?(b(),x("div",xg,[c("div",kg,[y(sl,{template:E.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),c("div",Cg,[c("span",Sg,h(i(a)("File")),1),c("div",Mg,h(E.value.name),1),c("div",Tg,h(i(tt)("{size} · {paper} · {per} per sheet · {n} element","{size} · {paper} · {per} per sheet · {n} elements",E.value.elements.length,{size:m(E.value).size,paper:m(E.value).paper,per:m(E.value).per})),1),c("div",Pg,[c("button",{class:"btn primary",onClick:T[7]||(T[7]=U=>s("pick",E.value))},[y(O,{name:"check",size:15}),Y(h(i(a)("{action} this template",{action:e.pickLabel})),1)]),c("button",{class:"btn",onClick:g},[y(O,{name:"save",size:15}),Y(h(i(a)("Save to My templates")),1)]),c("button",{class:"btn ghost",onClick:T[8]||(T[8]=U=>E.value=null)},h(i(a)("Choose another file")),1)])])])):j("",!0)])),w.value?(b(),Te(Kl,{key:3,title:i(a)("Rename template"),onClose:T[11]||(T[11]=U=>w.value=null)},{footer:be(()=>[c("button",{class:"btn ghost",onClick:T[10]||(T[10]=U=>w.value=null)},h(i(a)("Cancel")),1),c("button",{class:"btn primary",onClick:F},h(i(a)("Rename")),1)]),default:be(()=>[Me(c("input",{"onUpdate:modelValue":T[9]||(T[9]=U=>w.value.name=U),class:"input big",autofocus:"",onKeydown:Dt(F,["enter"])},null,544),[[$t,w.value.name]])]),_:1},8,["title"])):j("",!0)]))}},Xu=Ee(Eg,[["__scopeId","data-v-6280c26e"]]),Ag=["title"],$g={class:"tn"},Lg=["title"],zg={key:0,class:"menu",tabindex:"-1"},Rg={class:"k"},Og=["disabled"],Ig={key:0,class:"mnote"},Dg={key:0,class:"hint",style:{"margin-top":"8px"}},Ng={__name:"TemplateMenu",setup(e,{expose:t}){const n=Z(!1),s=Z(null),l=Z(""),o=Z(null),r=G(()=>k.template),u=G(()=>r.value.scope?Zn[r.value.scope]:null),d=G(()=>Ri.value);function p(){n.value=!1}function f(){return!ni.value||confirm(a("The current template has unsaved changes. Continue anyway?"))}const m=M=>M?.code==="CONFLICT";async function w(){p();try{await Zp()||(s.value="save")}catch(M){if(m(M)){Be(a("This template was changed by someone else since you opened it. Save your version under another name."),"error"),s.value="saveas";return}yt(M,a("The template could not be saved."),"TemplateMenu.save")}}function L(){p(),s.value="saveas"}async function F({name:M,scope:T,groupId:U}){s.value=null;try{await em(M,T,U)}catch(oe){yt(oe,a("The template could not be saved."),"TemplateMenu.saveAs")}}function q(){p(),l.value=r.value.name,s.value="rename"}async function K(){const M=l.value.trim();if(M)try{await tm(M),s.value=null}catch(T){m(T)?Be(a("This template was changed by someone else since you opened it: open it again before renaming it."),"error"):yt(T,a("The template could not be renamed."),"TemplateMenu.rename")}}async function B(){p();const M=JSON.parse(JSON.stringify(r.value));M.id=null,M.scope=null,M.name=tl(a("{name} (copy)",{name:r.value.name})),xs(M,{asNew:!0}),s.value="saveas"}async function E(){if(p(),!(!r.value.id||!wn(r.value.scope))&&confirm(a("Permanently delete the template “{name}”?",{name:r.value.name}))){try{await Wu(r.value.id)}catch(M){yt(M,a("The template could not be deleted."),"TemplateMenu.remove");return}Be(a("Template deleted from the library (it stays open, unsaved)"))}}function I(){p(),s.value="open"}function V(M){f()&&(xs(M,{asNew:M.scope==="file"}),s.value=null,Be(a("Template “{name}” opened",{name:M.name})))}async function H(){if(p(),s.value=null,!!f())try{await Ku()}catch(M){yt(M,a("The new template could not be created."),"TemplateMenu.new")}}async function C(M){const T=M.target.files?.[0];if(M.target.value="",!!T)try{const U=await Pi(T);f()&&Yp(U)}catch(U){Be(U.message,"error")}}function g(M){(M.ctrlKey||M.metaKey)&&M.key.toLowerCase()==="s"&&(M.preventDefault(),M.shiftKey?L():w())}return t({onKey:g}),(M,T)=>(b(),x("div",{class:"tmenu",onFocusout:T[8]||(T[8]=U=>{U.currentTarget.contains(U.relatedTarget)||(n.value=!1)})},[c("button",{class:fe(["tbtn",{on:n.value}]),title:i(a)("Template: open, save, rename…"),onClick:T[0]||(T[0]=U=>n.value=!n.value)},[y(O,{name:"folder",size:15}),c("span",$g,h(r.value.name),1),u.value?(b(),x("span",{key:0,class:fe(["sb","b-"+r.value.scope])},h(u.value.badge),3)):j("",!0),i(ni)?(b(),x("span",{key:1,class:"dot",title:i(a)("Unsaved changes")},null,8,Lg)):j("",!0),y(O,{name:"chevronDown",size:13})],10,Ag),n.value?(b(),x("div",zg,[c("button",{onClick:w},[y(O,{name:"save",size:15}),Y(h(i(a)("Save")),1),T[9]||(T[9]=c("span",{class:"k"},"Ctrl S",-1))]),c("button",{onClick:L},[y(O,{name:"copy",size:15}),Y(h(i(a)("Save as…")),1),c("span",Rg,h(i(a)("Shift Ctrl S")),1)]),c("button",{onClick:q},[y(O,{name:"edit",size:15}),Y(h(i(a)("Rename…")),1)]),c("button",{onClick:B},[y(O,{name:"copy",size:15}),Y(h(i(a)("Duplicate into my templates…")),1)]),c("button",{disabled:!d.value,onClick:E},[y(O,{name:"trash",size:15}),Y(h(i(a)("Delete from the library")),1)],8,Og),T[10]||(T[10]=c("hr",null,null,-1)),c("button",{onClick:I},[y(O,{name:"folder",size:15}),Y(h(i(a)("Open a template…")),1)]),c("button",{onClick:H},[y(O,{name:"fileNew",size:15}),Y(h(i(a)("New template")),1)]),T[11]||(T[11]=c("hr",null,null,-1)),c("button",{onClick:T[1]||(T[1]=U=>{p(),o.value.click()})},[y(O,{name:"upload",size:15}),Y(h(i(a)("Load a JSON file…")),1)]),c("button",{onClick:T[2]||(T[2]=U=>{p(),i(Jp)()})},[y(O,{name:"download",size:15}),Y(h(i(a)("Export as a JSON file")),1)]),r.value.scope&&!d.value&&r.value.scope!=="file"?(b(),x("p",Ig,h(i(a)("Read-only shared template: “Save” will create a copy in your templates.")),1)):j("",!0)])):j("",!0),c("input",{ref_key:"fileInput",ref:o,type:"file",accept:".json,application/json",hidden:"",onChange:C},null,544),s.value==="save"||s.value==="saveas"?(b(),Te(Hh,{key:1,name:s.value==="save"&&!r.value.id?r.value.name:r.value.scope&&!d.value?i(tl)(r.value.name):r.value.name,title:s.value==="save"?i(a)("Save template"):i(a)("Save as…"),onSave:F,onClose:T[3]||(T[3]=U=>s.value=null)},null,8,["name","title"])):j("",!0),s.value==="rename"?(b(),Te(Kl,{key:2,title:i(a)("Rename template"),onClose:T[6]||(T[6]=U=>s.value=null)},{footer:be(()=>[c("button",{class:"btn ghost",onClick:T[5]||(T[5]=U=>s.value=null)},h(i(a)("Cancel")),1),c("button",{class:"btn primary",onClick:K},h(i(a)("Rename")),1)]),default:be(()=>[Me(c("input",{"onUpdate:modelValue":T[4]||(T[4]=U=>l.value=U),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:Dt(K,["enter"])},null,544),[[$t,l.value]]),r.value.scope&&!d.value?(b(),x("p",Dg,h(i(a)("This shared template cannot be edited: the new name will apply to your copy when you save.")),1)):j("",!0)]),_:1},8,["title"])):j("",!0),s.value==="open"?(b(),Te(Kl,{key:3,title:i(a)("Open a template"),wide:"",onClose:T[7]||(T[7]=U=>s.value=null)},{default:be(()=>[y(Xu,{record:i(He)[0],"selected-id":r.value.id,"pick-label":i(a)("Open"),onPick:V,onCreate:H},null,8,["record","selected-id","pick-label"])]),_:1},8,["title"])):j("",!0)],32))}},Bg=Ee(Ng,[["__scopeId","data-v-9bd0bdd1"]]),Fg=["title"],Vg=["checked"],qg={class:"txt"},jg={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(b(),x("label",{class:"check",title:e.title},[c("input",{type:"checkbox",checked:e.modelValue,onChange:l[0]||(l[0]=o=>n("update:modelValue",o.target.checked))},null,40,Vg),l[1]||(l[1]=c("span",{class:"track"},[c("span",{class:"thumb"})],-1)),c("span",qg,[fs(s.$slots,"default",{},()=>[Y(h(e.label),1)])])],8,Fg))}},yn=Ee(jg,[["__scopeId","data-v-7394cc48"]]),Ug=["aria-checked","title","onClick"],Hg={key:1},Kg={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(b(),x("div",{class:fe(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(b(!0),x(ne,null,ge(e.options,o=>(b(),x("button",{key:String(o.value),type:"button",role:"radio","aria-checked":e.modelValue===o.value,class:fe({on:e.modelValue===o.value}),title:o.title||o.label,onClick:r=>n("update:modelValue",o.value)},[o.icon?(b(),Te(O,{key:0,name:o.icon,size:15},null,8,["name"])):j("",!0),o.label&&!e.iconOnly?(b(),x("span",Hg,h(o.label),1)):j("",!0)],10,Ug))),128))],2))}},jt=Ee(Kg,[["__scopeId","data-v-2f45b723"]]),Wg=["title"],Gg={key:0,class:"adm"},Qg={key:0,class:"pop",tabindex:"-1"},Jg={class:"ph"},Yg={class:"row2"},Xg={class:"hint"},Zg={__name:"DemoMenu",setup(e){const t=Z(!1),n=[{value:"set",label:a("Set")},{value:"search",label:a("Search")}];return(s,l)=>i(ie)?j("",!0):(b(),x("div",{key:0,class:"demo",onFocusout:l[2]||(l[2]=o=>{o.currentTarget.contains(o.relatedTarget)||(t.value=!1)})},[c("button",{class:fe(["dbtn",{on:t.value,admin:i(is).admin}]),title:i(a)("Demo settings"),onClick:l[0]||(l[0]=o=>t.value=!t.value)},[y(O,{name:"flask",size:14}),Y(h(i(a)("Demo")),1),i(is).admin?(b(),x("span",Gg,h(i(a)("admin")),1)):j("",!0)],10,Wg),t.value?(b(),x("div",Qg,[c("div",Jg,h(i(a)("Simulation (demo)")),1),c("div",Yg,[c("span",null,h(i(a)("Coming from")),1),y(jt,{"model-value":i(mo).from,options:n,"onUpdate:modelValue":i(am)},null,8,["model-value","onUpdate:modelValue"])]),y(yn,{modelValue:i(is).admin,"onUpdate:modelValue":l[1]||(l[1]=o=>i(is).admin=o)},{default:be(()=>[Y(h(i(a)("I am an administrator")),1)]),_:1},8,["modelValue"]),c("p",Xg,h(i(a)("The administrator can save, rename or delete shared templates (region, national).")),1)])):j("",!0)],32))}},Zu=Ee(Zg,[["__scopeId","data-v-828e5fbb"]]),ev={class:"toolbar"},tv=["title"],nv={key:1,class:"sep"},sv={class:"screens"},lv=["title"],ov=["title"],iv=["title"],av=["title"],rv=["value"],uv=["title"],cv=["disabled","title"],dv=["disabled","title"],fv=["title"],pv=["title"],mv={__name:"Toolbar",setup(e,{expose:t}){const n=Z(null),s=G(()=>ie?le.ids.length?a("Record from the selection used for the preview (the first 20)"):a("Record from the database used for the preview (the first 10)"):a("Sample record used for the preview")),l=G(()=>le.ready&&le.back&&le.back!==a("Close")?le.back:a("Back"));function o(){rl()}t({onKey:f=>n.value?.onKey(f)});const r=[{value:"label",label:a("Label"),icon:"label",title:a("Edit the label")},{value:"sheet",label:a("Sheet"),icon:"sheet",title:a("Preview of the full sheet")}],u=[{value:"filled",label:a("Filled preview"),icon:"eye",title:a("Show sample values")},{value:"fields",label:a("Fields"),icon:"braces",title:a("Show field names")}];function d(f){k.ui.view=f,f==="sheet"?k.ui.panelTab="sheet":k.ui.panelTab=k.ui.selected.length?"element":"label"}function p(f){const m=He.length;k.ui.record=(k.ui.record+f+m)%m}return(f,m)=>(b(),x("header",ev,[i(ie)?(b(),x("button",{key:0,class:"back",type:"button",title:l.value,onClick:o},[y(O,{name:"arrowLeft",size:15}),Y(h(l.value),1)],8,tv)):j("",!0),i(ie)?(b(),x("span",nv)):j("",!0),m[9]||(m[9]=Jd('<div class="brand" data-v-632a7349><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-632a7349><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-632a7349></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-632a7349></path></svg><span class="bname" data-v-632a7349>labelStudio</span></div>',1)),c("nav",sv,[c("button",{class:"scr on",title:i(a)("Template editor")},h(i(a)("Editor")),9,lv),c("button",{class:"scr",title:i(a)("Print labels from a selection"),onClick:m[0]||(m[0]=w=>i(nn)("print"))},h(i(a)("Print labels")),9,ov)]),m[10]||(m[10]=c("span",{class:"sep"},null,-1)),y(Bg,{ref_key:"menu",ref:n},null,512),m[11]||(m[11]=c("span",{class:"sep"},null,-1)),y(jt,{"model-value":i(k).ui.view,options:r,"onUpdate:modelValue":d},null,8,["model-value"]),y(jt,{modelValue:i(k).ui.mode,"onUpdate:modelValue":m[1]||(m[1]=w=>i(k).ui.mode=w),options:u},null,8,["modelValue"]),c("div",{class:"recnav",title:s.value},[c("button",{class:"icon-btn sm",title:i(a)("Previous record"),onClick:m[2]||(m[2]=w=>p(-1))},[y(O,{name:"chevronLeft",size:14})],8,av),Me(c("select",{"onUpdate:modelValue":m[3]||(m[3]=w=>i(k).ui.record=w),class:"recsel"},[(b(!0),x(ne,null,ge(i(He),(w,L)=>(b(),x("option",{key:L,value:L},h(i(ie)?i(a)("Record {i}/{n} · {title}",{i:L+1,n:i(He).length,title:i(Bl)(w)}):i(a)("Sample {i}/{n} · {title}",{i:L+1,n:i(He).length,title:i(Bl)(w)})),9,rv))),128))],512),[[ln,i(k).ui.record,void 0,{number:!0}]]),c("button",{class:"icon-btn sm",title:i(a)("Next record"),onClick:m[4]||(m[4]=w=>p(1))},[y(O,{name:"chevronRight",size:14})],8,uv)],8,iv),m[12]||(m[12]=c("span",{class:"sep"},null,-1)),c("button",{class:"icon-btn",disabled:!i(jl).canUndo,title:i(a)("Undo (Ctrl Z)"),onClick:m[5]||(m[5]=(...w)=>i(ti)&&i(ti)(...w))},[y(O,{name:"undo"})],8,cv),c("button",{class:"icon-btn",disabled:!i(jl).canRedo,title:i(a)("Redo (Shift Ctrl Z)"),onClick:m[6]||(m[6]=(...w)=>i(Ul)&&i(Ul)(...w))},[y(O,{name:"redo"})],8,dv),m[13]||(m[13]=c("span",{class:"spacer"},null,-1)),y(Zu),c("button",{class:"btn",title:i(a)("Print a test sheet with the sample records (Ctrl P)"),onClick:m[7]||(m[7]=(...w)=>i(nl)&&i(nl)(...w))},[y(O,{name:"print",size:15}),Y(h(i(a)("Test sheet")),1)],8,fv),c("button",{class:fe(["icon-btn",{on:i(k).ui.panelOpen}]),title:i(a)("Show / hide properties"),onClick:m[8]||(m[8]=w=>i(k).ui.panelOpen=!i(k).ui.panelOpen)},[y(O,{name:"panel"})],10,pv)]))}},hv=Ee(mv,[["__scopeId","data-v-632a7349"]]),gv={class:"palette"},vv={class:"head"},bv={class:"title"},yv={class:"count"},_v=["title"],wv={class:"search"},xv=["placeholder"],kv=["title"],Cv={class:"list scroll"},Sv={key:0,class:"cstate"},Mv={key:1,class:"cstate err"},Tv=["onClick"],Pv={class:"gname"},Ev={class:"gcount"},Av={class:"fields"},$v=["title","onDragstart","onDblclick","onKeydown"],Lv={class:"ficon"},zv={class:"ftext"},Rv={class:"flabel"},Ov={class:"fltxt"},Iv=["aria-label","data-tip"],Dv={class:"fsample"},Nv={class:"grip"},Bv={key:2,class:"none"},Fv={class:"images"},Vv={class:"dzh"},qv={key:0,class:"dzerr"},jv={key:1,class:"thumbs"},Uv=["title","onDragstart","onDblclick"],Hv=["src"],Kv={class:"tn"},Wv=["title","onClick"],Gv={class:"foot"},Qv={__name:"FieldPalette",setup(e){const t=Z(""),n=Z(!1),s=Z(""),l=Z(null),o=it({}),r=G(()=>He[k.ui.record]||He[0]),u={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},d=G(()=>new Set(k.template.elements.map(C=>C.source).filter(Boolean)));function p(C){const g=C.kind||"text";return g==="line"?a("Horizontal or vertical line"):g==="rect"?a("Frame, coloured background"):g==="barcode"||g==="qr"?r.value?.ct_id??"":Yf(C.key,r.value)}const f=G(()=>{const C=Pn(t.value.trim());return Pl.value.map(g=>({...g,fields:g.fields.filter(M=>!C||Pn(M.label).includes(C)||Pn(p(M)).includes(C)||Pn(M.key).includes(C))})).filter(g=>g.fields.length)}),m=G(()=>f.value.reduce((C,g)=>C+g.fields.length,0)),w=C=>!!t.value.trim()||!o[C.id];async function L(C){s.value="";for(const g of C){const M=/\.jpe?g$/i.test(g.name);if(g.type!=="image/jpeg"||!M){s.value=a("“{name}”: only the JPEG format is accepted.",{name:g.name});continue}if(g.size>Up){s.value=a("“{name}” is {kb} KB: the maximum is 200 KB.",{name:g.name,kb:Math.round(g.size/1024)});continue}const T=new Uint8Array(await g.slice(0,3).arrayBuffer());if(T[0]!==255||T[1]!==216||T[2]!==255){s.value=a("“{name}” is not a real JPEG file.",{name:g.name});continue}const U=await new Promise((J,ee)=>{const ye=new FileReader;ye.onload=()=>J(ye.result),ye.onerror=ee,ye.readAsDataURL(g)}),oe=await new Promise(J=>{const ee=new Image;ee.onload=()=>J({width:ee.naturalWidth,height:ee.naturalHeight}),ee.onerror=()=>J(null),ee.src=U});if(!oe){s.value=a("“{name}” cannot be read.",{name:g.name});continue}Hp({name:g.name,src:U,...oe})}}function F(C){L(C).catch(g=>yt(g,a("The image could not be added."),"FieldPalette.importFiles"))}function q(C){n.value=!1,F([...C.dataTransfer.files||[]])}function K(C){F([...C.target.files||[]]),C.target.value=""}function B(C,g){k.ui.mode="fields",g.dataTransfer.setData("text/x-image",C.id),g.dataTransfer.effectAllowed="copy"}function E(C){Hu(C.id)}function I(C,g){k.ui.mode="fields",g.dataTransfer.setData("text/x-field",C.key),g.dataTransfer.setData("text/plain",C.label),g.dataTransfer.effectAllowed="copy"}function V(C){k.ui.mode="fields",k.ui.view!=="label"&&(k.ui.view="label"),Uu(C.key)}function H(){const C=Pl.value.some(g=>!o[g.id]);Pl.value.forEach(g=>{o[g.id]=C})}return(C,g)=>(b(),x("aside",gv,[c("div",vv,[c("div",bv,[c("span",null,h(i(a)("Fields")),1),c("span",yv,h(m.value),1),g[8]||(g[8]=c("span",{class:"spacer"},null,-1)),c("button",{class:"icon-btn sm",title:i(a)("Collapse / expand all"),onClick:H},[y(O,{name:"layers",size:14})],8,_v)]),c("label",wv,[y(O,{name:"search",size:14}),Me(c("input",{"onUpdate:modelValue":g[0]||(g[0]=M=>t.value=M),placeholder:i(a)("Search for a field or a value"),spellcheck:"false",onKeydown:g[1]||(g[1]=Dt(M=>t.value="",["esc"]))},null,40,xv),[[$t,t.value]]),t.value?(b(),x("button",{key:0,class:"icon-btn sm",title:i(a)("Clear"),onClick:g[2]||(g[2]=M=>t.value="")},[y(O,{name:"x",size:12})],8,kv)):j("",!0)])]),c("div",Cv,[i(Ge).loading?(b(),x("div",Sv,h(i(a)("Loading the fields…")),1)):i(Ge).error?(b(),x("div",Mv,[y(O,{name:"warning",size:13}),c("span",null,[Y(h(i(a)("The fields could not be loaded: {message}",{message:i(Ge).error.message}))+" ",1),c("button",{class:"link-btn",onClick:g[3]||(g[3]=(...M)=>i(Ra)&&i(Ra)(...M))},h(i(a)("Retry")),1)])])):j("",!0),(b(!0),x(ne,null,ge(f.value,M=>(b(),x("div",{key:M.id,class:"group"},[c("button",{class:"ghead",onClick:T=>o[M.id]=!o[M.id]},[y(O,{name:w(M)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),y(O,{name:M.icon,size:14,class:"gicon"},null,8,["name"]),c("span",Pv,h(M.label),1),c("span",Ev,h(M.fields.length),1)],8,Tv),Me(c("ul",Av,[(b(!0),x(ne,null,ge(M.fields,T=>(b(),x("li",{key:T.key,class:"field",draggable:"true",tabindex:"0",title:i(a)("Drag onto the label — double-click or Enter to add at the centre"),onDragstart:U=>I(T,U),onDblclick:U=>V(T),onKeydown:Dt(U=>V(T),["enter"])},[c("span",Lv,[y(O,{name:u[T.kind||"text"],size:13},null,8,["name"])]),c("span",zv,[c("span",Rv,[c("span",Ov,h(T.label),1),d.value.has(T.key)?(b(),x("span",{key:0,class:"used","aria-label":i(a)("Field already on the label"),"data-tip":i(a)("Field already on the label")},null,8,Iv)):j("",!0)]),c("span",Dv,h(p(T)||"—"),1)]),c("span",Nv,[y(O,{name:"grip",size:14,stroke:2.6})])],40,$v))),128))],512),[[oo,w(M)]])]))),128)),f.value.length?j("",!0):(b(),x("div",Bv,h(i(a)("No field matches “{q}”.",{q:t.value})),1))]),c("div",Fv,[c("div",{class:fe(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:g[4]||(g[4]=_t(M=>n.value=M.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:g[5]||(g[5]=M=>n.value=!1),onDrop:_t(q,["prevent"]),onClick:g[6]||(g[6]=M=>l.value.click()),onKeydown:g[7]||(g[7]=Dt(M=>l.value.click(),["enter"]))},[y(O,{name:"image",size:18}),c("span",null,[c("strong",null,h(i(a)("Drop an image")),1),g[9]||(g[9]=c("br",null,null,-1)),c("span",Vv,h(i(a)("JPEG only, 200 KB maximum")),1)]),c("input",{ref_key:"fileInput",ref:l,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:K},null,544)],34),s.value?(b(),x("p",qv,h(s.value),1)):j("",!0),i(k).template.images&&i(k).template.images.length?(b(),x("ul",jv,[(b(!0),x(ne,null,ge(i(k).template.images,M=>(b(),x("li",{key:M.id,draggable:"true",title:i(a)("{name} — drag onto the label",{name:M.name}),onDragstart:T=>B(M,T),onDblclick:T=>E(M)},[c("img",{src:M.src,alt:""},null,8,Hv),c("span",Kv,h(M.name),1),c("button",{class:"icon-btn sm",title:i(a)("Remove the image (and its occurrences on the label)"),onClick:_t(T=>i(Kp)(M.id),["stop"])},[y(O,{name:"x",size:12})],8,Wv)],40,Uv))),128))])):j("",!0)]),c("div",Gv,[y(O,{name:"info",size:13}),c("span",null,h(i(a)("Drag a field onto the label, or double-click to add it at the centre.")),1)])]))}},Jv=Ee(Qv,[["__scopeId","data-v-ea96aea3"]]),ec=.1,tc=8,nc=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8];function Yv(e,t,n=nc){return(t>0?n.find(l=>l>e+.001):[...n].reverse().find(l=>l<e-.001))??e}function Xv(e){return Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0022))}function Zv(e,t,n){const s=Math.min((e.w-n.x)/(t.w*Ct),(e.h-n.y)/(t.h*Ct));return Math.round(hs(s,ec,tc)*100)/100}function sc(e){function t(f,m,w){const L=e.viewport.value;if(!L)return;const F=L.getBoundingClientRect(),q=(m??F.left+F.width/2)-F.left,K=(w??F.top+F.height/2)-F.top,B=e.anchor(L,q,K);e.zoom.value=hs(f,ec,tc),Jn(()=>{B(),e.onScroll?.()})}function n(f){t(Yv(e.zoom.value,f,e.steps||nc))}function s(){const f=e.viewport.value;if(!f)return;const m=f.getBoundingClientRect();e.zoom.value=Zv({w:m.width,h:m.height},e.content(),e.fitMargin),Jn(()=>{e.afterFit(f),e.onScroll?.()})}function l(f){(f.ctrlKey||f.metaKey)&&(f.preventDefault(),t(e.zoom.value*Xv(f),f.clientX,f.clientY))}const o=Z(!1);let r=null;function u(f){if(!e.panWhen(f))return!1;f.preventDefault(),p();const m=e.viewport.value;return r={x:f.clientX,y:f.clientY,sl:m.scrollLeft,st:m.scrollTop},o.value=!0,window.addEventListener("pointermove",d),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p),!0}function d(f){const m=e.viewport.value;!r||!m||(m.scrollLeft=r.sl-(f.clientX-r.x),m.scrollTop=r.st-(f.clientY-r.y))}function p(){window.removeEventListener("pointermove",d),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p),r=null,o.value=!1}return Lt(()=>{Object.assign(as,{fit:s,actual:()=>t(1),zoomIn:()=>n(1),zoomOut:()=>n(-1)}),Jn(s)}),At(()=>{p(),Object.assign(as,{fit:null,actual:null,zoomIn:null,zoomOut:null})}),{zoomTo:t,stepZoom:n,fit:s,onWheel:l,startPan:u,panning:o}}function Do(e,t,n){let s=null;for(const l of e)for(const o of t){const r=o-l;Math.abs(r)<=n&&(!s||Math.abs(r)<Math.abs(s.d))&&(s={d:r,t:o})}return s}const e1={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=Z(null),s=Z({w:0,h:0});let l;Lt(()=>{l=new ResizeObserver(([r])=>{s.value={w:r.contentRect.width,h:r.contentRect.height}}),l.observe(n.value)}),At(()=>l?.disconnect());const o=[1,2,5,10,20,50,100,200,500];return ed(()=>{const r=n.value,{w:u,h:d}=s.value;if(!r||!u||!d)return;const p=window.devicePixelRatio||1;r.width=Math.round(u*p),r.height=Math.round(d*p);const f=r.getContext("2d");f.setTransform(p,0,0,p,0,0);const m=t.orient==="h",w=m?u:d,L=m?d:u,F=t.scale,q=t.origin;f.fillStyle="#f7f8fa",f.fillRect(0,0,u,d);const K=q,B=q+t.length*F;if(f.fillStyle="#ffffff",m?f.fillRect(K,0,B-K,d):f.fillRect(0,K,u,B-K),t.sel){f.fillStyle="rgba(36, 86, 214, 0.14)";const g=q+t.sel[0]*F,M=q+t.sel[1]*F;m?f.fillRect(g,0,M-g,d):f.fillRect(0,g,u,M-g)}const E=o.find(g=>g*F>=46)||1e3,I=[1,10,100].includes(E)?10:[2,20,200].includes(E)?4:5;let V=E/I;V*F<4&&(V=E/2);const H=Math.floor(-q/F/V)*V,C=(w-q)/F;f.strokeStyle="#a3aab3",f.lineWidth=1,f.fillStyle="#6b737d",f.font="500 9.5px Inter, system-ui, sans-serif",f.textBaseline="top",f.beginPath();for(let g=H;g<=C+V;g+=V){const M=Math.round(g*1e6)/1e6,T=Math.round(q+M*F)+.5,U=Math.abs(M/E-Math.round(M/E))<1e-6,oe=!U&&Math.abs(M*2/E-Math.round(M*2/E))<1e-6,J=U?L:oe?L*.45:L*.25;if(m?(f.moveTo(T,d),f.lineTo(T,d-J)):(f.moveTo(u,T),f.lineTo(u-J,T)),U){const ee=String(Math.round(M));m?f.fillText(ee,T+3,2):(f.save(),f.translate(2,T+3),f.rotate(Math.PI/2),f.fillText(ee,0,-9),f.restore())}}if(f.stroke(),f.strokeStyle="#d5d9df",f.beginPath(),m?(f.moveTo(0,d-.5),f.lineTo(u,d-.5)):(f.moveTo(u-.5,0),f.lineTo(u-.5,d)),f.stroke(),t.cursor!=null){const g=Math.round(q+t.cursor*F)+.5;f.strokeStyle="#2456d6",f.beginPath(),m?(f.moveTo(g,0),f.lineTo(g,d)):(f.moveTo(0,g),f.lineTo(u,g)),f.stroke()}}),(r,u)=>(b(),x("canvas",{ref_key:"cv",ref:n,class:fe(["ruler",e.orient])},null,2))}},qa=Ee(e1,[["__scopeId","data-v-a44b84e0"]]),t1={class:"vfoot"},n1={class:"left"},s1={class:"zoom"},l1=["title"],o1=["title"],i1={key:0,class:"zmenu"},a1=["onMousedown"],r1=["title"],u1=["title"],c1=["title"],d1={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,s=t,l=Z(""),o=()=>{l.value=a("{n}%",{n:Math.round(n.zoom*100)})};Ze(()=>n.zoom,o,{immediate:!0});function r(p){const f=parseFloat(String(l.value).replace(",","."));Number.isNaN(f)?o():s("zoom",f/100),p?.target?.blur()}const u=[10,25,50,75,100,150,200,300,400,600,800],d=Z(!1);return(p,f)=>(b(),x("footer",t1,[c("div",n1,[fs(p.$slots,"default",{},void 0)]),c("div",s1,[c("button",{class:"icon-btn sm",title:i(a)("Zoom out (Ctrl −)"),onClick:f[0]||(f[0]=m=>s("step",-1))},[y(O,{name:"zoomOut",size:15})],8,l1),c("div",{class:"zbox",onFocusout:f[3]||(f[3]=m=>d.value=!1)},[Me(c("input",{"onUpdate:modelValue":f[1]||(f[1]=m=>l.value=m),class:"zin",spellcheck:"false",title:i(a)("Zoom (Ctrl + wheel)"),onFocus:f[2]||(f[2]=m=>{m.target.select(),d.value=!0}),onKeydown:Dt(r,["enter"]),onBlur:o},null,40,o1),[[$t,l.value]]),d.value?(b(),x("div",i1,[(b(),x(ne,null,ge(u,m=>c("button",{key:m,class:fe({on:Math.round(e.zoom*100)===m}),onMousedown:_t(w=>{s("zoom",m/100),d.value=!1,w.target.closest(".zbox").querySelector("input").blur()},["prevent"])},h(i(a)("{n}%",{n:m})),43,a1)),64))])):j("",!0)],32),c("button",{class:"icon-btn sm",title:i(a)("Zoom in (Ctrl +)"),onClick:f[4]||(f[4]=m=>s("step",1))},[y(O,{name:"zoomIn",size:15})],8,r1),f[7]||(f[7]=c("span",{class:"sep"},null,-1)),c("button",{class:"btn ghost sm",title:i(a)("Fit to screen (Ctrl 0)"),onClick:f[5]||(f[5]=m=>s("fit"))},[y(O,{name:"fit",size:14}),Y(h(i(a)("Fit")),1)],8,u1),c("button",{class:"btn ghost sm",title:i(a)("100% = actual size (Ctrl 1)"),onClick:f[6]||(f[6]=m=>s("actual"))},[y(O,{name:"actual",size:14}),Y(h(i(a)("Actual size")),1)],8,c1)])]))}},lc=Ee(d1,[["__scopeId","data-v-4a0e3964"]]),f1=["title"],p1={class:"ruler-h"},m1={class:"ruler-v"},h1=["title","onPointerdown","onPointerenter"],g1=["onPointerdown"],v1={class:"dim"},b1=["title"],y1=["title"],_1=["title"],w1=["value"],x1=["title"],k1={class:"coord"},C1={class:"coord sel"},S1=["title"],ja=56,M1={__name:"LabelCanvas",setup(e){const t=Z(null),n=Z(null),s=Z({w:800,h:600}),l=Z({x:0,y:0}),o=Z([]),r=Z(null),u=Z(!1),d=Z(null),p=G(()=>k.template.label),f=G(()=>k.template.elements),m=G({get:()=>k.ui.zoom,set:$=>{k.ui.zoom=$}}),w=G(()=>Ct*m.value),L=G(()=>p.value.width*w.value),F=G(()=>p.value.height*w.value),q=G(()=>Math.max(s.value.w,L.value+ja*2)),K=G(()=>Math.max(s.value.h,F.value+ja*2)),B=G(()=>Math.round((q.value-L.value)/2)),E=G(()=>Math.round((K.value-F.value)/2)),I=G(()=>He[k.ui.record]||He[0]),V=G(()=>Hl(It.value)),H=G(()=>It.value.length===1?It.value[0]:null),C=$=>({left:$.x*w.value+"px",top:$.y*w.value+"px",width:$.w*w.value+"px",height:$.h*w.value+"px"}),g=G(()=>{const $=p.value.safety,A=p.value.width,R=p.value.height;return new Set(f.value.filter(N=>!N.hidden&&$>0&&(N.x<$-.01||N.y<$-.01||N.x+N.w>A-$+.01||N.y+N.h>R-$+.01)).map(N=>N.id))}),M=G(()=>{const A=k.ui.grid.step*w.value,R=10*w.value,N=[],X=[];return R>=8&&(N.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),X.push(`${R}px ${R}px`,`${R}px ${R}px`)),A>=6&&(N.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),X.push(`${A}px ${A}px`,`${A}px ${A}px`)),{backgroundImage:N.join(","),backgroundSize:X.join(",")}});function T(){l.value={x:t.value.scrollLeft,y:t.value.scrollTop}}const{zoomTo:U,stepZoom:oe,fit:J,onWheel:ee,startPan:ye,panning:Le}=sc({viewport:t,zoom:m,anchor:($,A,R)=>{const N=(A+$.scrollLeft-B.value)/w.value,X=(R+$.scrollTop-E.value)/w.value;return()=>{$.scrollLeft=B.value+N*w.value-A,$.scrollTop=E.value+X*w.value-R}},content:()=>({w:p.value.width,h:p.value.height}),fitMargin:{x:80,y:80},afterFit:$=>{$.scrollLeft=($.scrollWidth-$.clientWidth)/2,$.scrollTop=($.scrollHeight-$.clientHeight)/2},onScroll:T,panWhen:$=>k.ui.spaceDown||$.button===1});let we;Lt(()=>{we=new ResizeObserver(([A])=>{s.value={w:A.contentRect.width,h:A.contentRect.height}}),we.observe(t.value);const $=t.value.getBoundingClientRect();s.value={w:$.width,h:$.height}});let xe;Ze(()=>[p.value.width,p.value.height],()=>{clearTimeout(xe),xe=setTimeout(J,250)}),At(()=>{we?.disconnect(),clearTimeout(xe),un()});function pe($){const A=n.value.getBoundingClientRect();return{x:($.clientX-A.left)/w.value,y:($.clientY-A.top)/w.value}}function at($){const A=p.value.width,R=p.value.height,N=p.value.safety,X=[0,A/2,A],se=[0,R/2,R];N>0&&(X.push(N,A-N),se.push(N,R-N));for(const de of f.value)$.has(de.id)||de.hidden||(X.push(de.x,de.x+de.w/2,de.x+de.w),se.push(de.y,de.y+de.h/2,de.y+de.h));return{xs:X,ys:se}}const je=$=>Math.round($/k.ui.grid.step)*k.ui.grid.step;let re=null;function Ue(){window.addEventListener("pointermove",he),window.addEventListener("pointerup",vt),window.addEventListener("pointercancel",vt)}function zt(){window.removeEventListener("pointermove",he),window.removeEventListener("pointerup",vt),window.removeEventListener("pointercancel",vt)}function Rt($,A){if(A.button!==0)return;if(A.stopPropagation(),un(),A.shiftKey||A.ctrlKey||A.metaKey){if(ju($.id),!k.ui.selected.includes($.id))return}else k.ui.selected.includes($.id)||(k.ui.selected=[$.id]);k.ui.panelTab="element";const R=It.value.filter(N=>!N.locked);R.length&&(re={kind:"move",el:$,p0:pe(A),moved:!1,shift:A.shiftKey,starts:R.map(N=>({el:N,x:N.x,y:N.y})),bb:Hl(R),targets:at(new Set(R.map(N=>N.id)))},ei(),Ue())}function Pe($,A){if(A.button!==0||!H.value)return;A.stopPropagation(),un();const R=H.value;re={kind:"resize",el:R,dir:$,p0:pe(A),r0:{x:R.x,y:R.y,w:R.w,h:R.h},targets:at(new Set([R.id]))},ei(),Ue()}function ae($){if($.button!==0)return;un();const A=pe($);$.shiftKey||$.ctrlKey||$.metaKey||(k.ui.selected=[]),re={kind:"marquee",p0:A,base:[...k.ui.selected],moved:!1},Ue()}function te($,A,R){if(R)return{v:$,g:null};const N=5/w.value;if(k.ui.smartGuides){const X=Do([$],A==="x"?re.targets.xs:re.targets.ys,N);if(X)return{v:X.t,g:X.t}}return{v:k.ui.grid.snap?je($):$,g:null}}function he($){if(!re)return;const A=pe($);if(k.ui.cursor=A,re.kind==="move"){let R=A.x-re.p0.x,N=A.y-re.p0.y;if(!re.moved&&Math.hypot(R,N)*w.value<3)return;re.moved=!0,$.shiftKey&&(Math.abs(R)>Math.abs(N)?N=0:R=0);const X=re.bb,se={x:X.x+R,y:X.y+N},de=[];if(!$.altKey){const ue=5/w.value,me=k.ui.smartGuides?Do([se.x,se.x+X.w/2,se.x+X.w],re.targets.xs,ue):null;me?(R+=me.d,de.push({axis:"x",pos:me.t})):k.ui.grid.snap&&(R+=je(se.x)-se.x);const _e=k.ui.smartGuides?Do([se.y,se.y+X.h/2,se.y+X.h],re.targets.ys,ue):null;_e?(N+=_e.d,de.push({axis:"y",pos:_e.t})):k.ui.grid.snap&&(N+=je(se.y)-se.y)}for(const ue of re.starts)ue.el.x=Ie(ue.x+R),ue.el.y=Ie(ue.y+N);o.value=de}else if(re.kind==="resize"){const{r0:R,dir:N,el:X}=re,se=A.x-re.p0.x,de=A.y-re.p0.y;let ue=R.x,me=R.y,_e=R.x+R.w,ze=R.y+R.h;const bt=[],pt=(nt,ct)=>(nt.g!=null&&bt.push({axis:ct,pos:nt.g}),nt.v);N.includes("w")&&(ue=pt(te(ue+se,"x",$.altKey),"x")),N.includes("e")&&(_e=pt(te(_e+se,"x",$.altKey),"x")),N.includes("n")&&(me=pt(te(me+de,"y",$.altKey),"y")),N.includes("s")&&(ze=pt(te(ze+de,"y",$.altKey),"y"));const wt=X.type==="line"?.2:1,ts=X.type==="line"?.2:1;_e-ue<wt&&(N.includes("w")?ue=_e-wt:_e=ue+wt),ze-me<ts&&(N.includes("n")?me=ze-ts:ze=me+ts);const rt=X.type==="qr"||(X.type==="image"?!$.shiftKey:$.shiftKey),ut=X.type==="qr"?1:R.w/R.h;if(rt&&N.length===1&&(X.type==="image"||X.type==="qr"))if(N==="e"||N==="w"){const nt=(_e-ue)/ut,ct=R.y+R.h/2;me=ct-nt/2,ze=ct+nt/2}else{const nt=(ze-me)*ut,ct=R.x+R.w/2;ue=ct-nt/2,_e=ct+nt/2}if(rt&&N.length===2){let nt=_e-ue,ct=ze-me;nt/ct>ut?ct=nt/ut:nt=ct*ut,N.includes("w")?ue=_e-nt:_e=ue+nt,N.includes("n")?me=ze-ct:ze=me+ct}X.x=Ie(ue),X.y=Ie(me),X.w=Ie(_e-ue),X.h=Ie(ze-me),o.value=bt}else if(re.kind==="marquee"){const R=Math.min(re.p0.x,A.x),N=Math.min(re.p0.y,A.y),X=Math.abs(A.x-re.p0.x),se=Math.abs(A.y-re.p0.y);if(!re.moved&&Math.hypot(X,se)*w.value<3)return;re.moved=!0,r.value={x:R,y:N,w:X,h:se};const de=f.value.filter(ue=>!ue.locked&&!ue.hidden&&ue.x<R+X&&ue.x+ue.w>R&&ue.y<N+se&&ue.y+ue.h>N).map(ue=>ue.id);k.ui.selected=[...new Set([...re.base,...de])]}}function vt(){re&&(re.kind==="move"&&!re.moved&&!re.shift&&k.ui.selected.length>1&&(k.ui.selected=[re.el.id]),un())}function un(){re&&(re.kind!=="marquee"&&Fu(),re=null,o.value=[],r.value=null,zt())}function _($){ye($)&&$.stopPropagation()}function v($){n.value&&(k.ui.cursor=pe($))}function S($){!$.dataTransfer.types.includes("text/x-field")&&!$.dataTransfer.types.includes("text/x-image")||($.preventDefault(),$.dataTransfer.dropEffect="copy",u.value=!0,k.ui.cursor=pe($))}function P($){u.value=!1;const A=pe($),R=$.dataTransfer.getData("text/x-image");if(R){$.preventDefault(),Hu(R,A.x,A.y);return}const N=$.dataTransfer.getData("text/x-field");N&&($.preventDefault(),Uu(N,A.x,A.y))}const D=["nw","n","ne","e","se","s","sw","w"],z=$=>({left:($.includes("w")?0:$.includes("e")?100:50)+"%",top:($.includes("n")?0:$.includes("s")?100:50)+"%"}),W=G(()=>{const $=k.ui.cursor;return $?`X ${We($.x,1)}  Y ${We($.y,1)} mm`:"—"}),Q=[.5,1,2,5];return($,A)=>(b(),x("div",{class:fe(["canvas",{space:i(k).ui.spaceDown,panning:i(Le)}])},[c("div",{class:"corner",title:i(a)("Units: millimetres")},"mm",8,f1),c("div",p1,[y(qa,{orient:"h",origin:B.value-l.value.x,scale:w.value,length:p.value.width,sel:V.value?[V.value.x,V.value.x+V.value.w]:null,cursor:i(k).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),c("div",m1,[y(qa,{orient:"v",origin:E.value-l.value.y,scale:w.value,length:p.value.height,sel:V.value?[V.value.y,V.value.y+V.value.h]:null,cursor:i(k).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),c("div",{ref_key:"vp",ref:t,class:"viewport scroll",onScroll:T,onWheel:A[1]||(A[1]=(...R)=>i(ee)&&i(ee)(...R)),onPointerdownCapture:_,onPointerdown:ae,onPointermove:v,onPointerleave:A[2]||(A[2]=R=>i(k).ui.cursor=null),onDragover:S,onDragleave:A[3]||(A[3]=R=>u.value=!1),onDrop:P},[c("div",{class:"stage",style:Re({width:q.value+"px",height:K.value+"px"})},[c("div",{ref_key:"layer",ref:n,class:fe(["layer",{dropping:u.value}]),style:Re({left:B.value+"px",top:E.value+"px",width:L.value+"px",height:F.value+"px"})},[c("div",{class:fe(["paper",{cut:p.value.showCut}]),style:Re({borderRadius:p.value.radius*w.value+"px"})},null,6),c("div",{class:"scaled",style:Re({transform:`scale(${m.value})`})},[y(ho,{label:p.value,elements:f.value,record:I.value,mode:i(k).ui.mode},null,8,["label","elements","record","mode"])],4),i(k).ui.grid.show?(b(),x("div",{key:0,class:"grid",style:Re([M.value,{borderRadius:p.value.radius*w.value+"px"}])},null,4)):j("",!0),p.value.showSafety&&p.value.safety>0?(b(),x("div",{key:1,class:"safety",style:Re({inset:p.value.safety*w.value+"px",borderRadius:Math.max(0,p.value.radius-p.value.safety)*w.value+"px"})},null,4)):j("",!0),(b(!0),x(ne,null,ge(f.value,R=>Me((b(),x("div",{key:R.id,class:fe(["hit",{sel:i(k).ui.selected.includes(R.id),locked:R.locked,warn:g.value.has(R.id),hover:d.value===R.id,thin:R.type==="line"}]),style:Re(C(R)),title:i(Fl)(R,i(k).template.fields),onPointerdown:N=>Rt(R,N),onPointerenter:N=>d.value=R.id,onPointerleave:A[0]||(A[0]=N=>d.value=null)},null,46,h1)),[[oo,!R.hidden]])),128)),V.value&&i(It).length>1?(b(),x("div",{key:2,class:"multi",style:Re(C(V.value))},null,4)):j("",!0),H.value&&!H.value.locked?(b(),x("div",{key:3,class:"handles",style:Re(C(H.value))},[(b(),x(ne,null,ge(D,R=>c("span",{key:R,class:fe(["hdl","hdl-"+R]),style:Re(z(R)),onPointerdown:N=>Pe(R,N)},null,46,g1)),64)),c("span",v1,h(i(We)(H.value.w,1))+" × "+h(i(We)(H.value.h,1)),1)],4)):j("",!0),(b(!0),x(ne,null,ge(o.value,(R,N)=>(b(),x("div",{key:N,class:fe(["guide",R.axis]),style:Re(R.axis==="x"?{left:R.pos*w.value+"px"}:{top:R.pos*w.value+"px"})},null,6))),128)),r.value?(b(),x("div",{key:4,class:"marquee",style:Re(C(r.value))},null,4)):j("",!0)],6),f.value.length?j("",!0):(b(),x("div",{key:0,class:"empty-hint",style:Re({top:E.value+F.value+16+"px"})},[y(O,{name:"cursor",size:14}),Y(" "+h(i(a)("Drag a field from the list on the left to place it on the label")),1)],4))],4)],544),y(lc,{class:"foot",zoom:m.value,onZoom:i(U),onStep:i(oe),onFit:i(J),onActual:A[8]||(A[8]=R=>i(U)(1))},{default:be(()=>[c("button",{class:fe(["icon-btn sm",{on:i(k).ui.grid.show}]),title:i(a)("Show the grid"),onClick:A[4]||(A[4]=R=>i(k).ui.grid.show=!i(k).ui.grid.show)},[y(O,{name:"grid",size:15})],10,b1),c("button",{class:fe(["icon-btn sm",{on:i(k).ui.grid.snap}]),title:i(a)("Snap to grid (hold Alt while moving to ignore it)"),onClick:A[5]||(A[5]=R=>i(k).ui.grid.snap=!i(k).ui.grid.snap)},[y(O,{name:"magnet",size:15})],10,y1),Me(c("select",{"onUpdate:modelValue":A[6]||(A[6]=R=>i(k).ui.grid.step=R),class:"step",title:i(a)("Grid step")},[(b(),x(ne,null,ge(Q,R=>c("option",{key:R,value:R},h(i(We)(R,1))+" mm",9,w1)),64))],8,_1),[[ln,i(k).ui.grid.step,void 0,{number:!0}]]),c("button",{class:fe(["icon-btn sm",{on:i(k).ui.smartGuides}]),title:i(a)("Alignment guides"),onClick:A[7]||(A[7]=R=>i(k).ui.smartGuides=!i(k).ui.smartGuides)},[y(O,{name:"guides",size:15})],10,x1),A[11]||(A[11]=c("span",{class:"sep"},null,-1)),c("span",k1,h(W.value),1),V.value?(b(),x(ne,{key:0},[A[9]||(A[9]=c("span",{class:"sep"},null,-1)),c("span",C1,h(i(It).length>1?i(a)("{n} elements · {w} × {h} mm",{n:i(It).length,w:i(We)(V.value.w,1),h:i(We)(V.value.h,1)}):`${i(We)(V.value.w,1)} × ${i(We)(V.value.h,1)} mm`),1)],64)):j("",!0),g.value.size?(b(),x(ne,{key:1},[A[10]||(A[10]=c("span",{class:"sep"},null,-1)),c("span",{class:"warn-chip",title:i(a)("Elements extending beyond the safety margin")},[y(O,{name:"warning",size:13}),Y(" "+h(i(a)("{n} outside the margin",{n:g.value.size})),1)],8,S1)],64)):j("",!0)]),_:1},8,["zoom","onZoom","onStep","onFit"])],2))}},T1=Ee(M1,[["__scopeId","data-v-88ac62f6"]]),P1={class:"pages"},E1={key:0,class:"empty"},A1={class:"page-head"},$1={class:"pname"},L1={class:"muted"},z1={class:"muted"},R1=["title","onClick"],O1={key:1,class:"used-tag"},I1={key:1,class:"more"},D1={class:"info"},N1={class:"info"},B1={class:"info"},F1={class:"warn-chip"},No=12,V1={__name:"SheetPreview",setup(e){const t=Z(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],s=G(()=>k.template.sheet),l=G(()=>k.template.label),o=G(()=>On(s.value,l.value)),r=G(()=>Si(o.value,s.value,He)),u=G({get:()=>k.ui.sheetZoom,set:H=>{k.ui.sheetZoom=H}}),d=G(()=>Ct*u.value),p=G(()=>o.value.paper),f=G(()=>r.value.reduce((H,C)=>H+C.count,0)),m=G(()=>r.value.slice(0,No)),{zoomTo:w,stepZoom:L,fit:F,onWheel:q,startPan:K,panning:B}=sc({viewport:t,zoom:u,steps:n,anchor:(H,C,g)=>{const M=(H.scrollLeft+C)/H.scrollWidth,T=(H.scrollTop+g)/H.scrollHeight;return()=>{H.scrollLeft=M*H.scrollWidth-C,H.scrollTop=T*H.scrollHeight-g}},content:()=>({w:p.value.w,h:p.value.h}),fitMargin:{x:96,y:110},afterFit:H=>{H.scrollTop=0,H.scrollLeft=(H.scrollWidth-H.clientWidth)/2},panWhen:H=>k.ui.spaceDown||H.button===1}),E=H=>K(H);function I(H,C){H!==0||k.ui.spaceDown||(s.value.start=s.value.start===C.index?0:C.index)}const V=H=>H+"mm";return(H,C)=>(b(),x("div",{class:fe(["sheetview",{space:i(k).ui.spaceDown,panning:i(B)}])},[c("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:C[0]||(C[0]=(...g)=>i(q)&&i(q)(...g)),onPointerdown:E},[c("div",P1,[o.value.perPage?j("",!0):(b(),x("div",E1,[y(O,{name:"warning",size:18}),c("div",null,[c("strong",null,h(i(a)("No label fits on the sheet.")),1),C[2]||(C[2]=c("br",null,null,-1)),Y(" "+h(i(a)("Reduce the margins or the spacing, choose a larger paper, or force the grid.")),1)])])),(b(!0),x(ne,null,ge(m.value,(g,M)=>(b(),x("div",{key:M,class:"page-wrap"},[c("div",A1,[c("span",$1,[Y(h(i(a)("Sheet {n}",{n:M+1})),1),c("span",L1," / "+h(r.value.length),1)]),c("span",z1,h(i(tt)("{n} label","{n} labels",g.count)),1)]),c("div",{class:"page",style:Re({width:p.value.w*d.value+"px",height:p.value.h*d.value+"px"})},[c("div",{class:"scaled",style:Re({transform:`scale(${u.value})`,width:V(p.value.w),height:V(p.value.h)})},[c("div",{class:"margins",style:Re({left:V(s.value.margins.left),top:V(s.value.margins.top),right:V(s.value.margins.right),bottom:V(s.value.margins.bottom)})},null,4),(b(!0),x(ne,null,ge(g.cells,T=>(b(),x("div",{key:T.index,class:fe(["cell",{used:T.used,blank:!T.used&&T.rec===null,out:T.out,first:M===0}]),style:Re({left:V(T.x),top:V(T.y),width:V(l.value.width),height:V(l.value.height),borderRadius:V(l.value.radius)}),title:M===0?T.used?i(a)("Cell already used — click to start here"):i(a)("Click to start printing at this cell"):"",onClick:U=>I(M,T)},[T.rec!==null?(b(),Te(ho,{key:0,label:l.value,elements:i(k).template.elements,record:i(He)[T.rec],mode:i(k).ui.mode,cut:l.value.showCut},null,8,["label","elements","record","mode","cut"])):T.used?(b(),x("span",O1,h(i(a)("used")),1)):j("",!0)],14,R1))),128))],4)],4)]))),128)),r.value.length>No?(b(),x("div",I1,h(i(tt)("+ {n} sheet not shown — it will be printed.","+ {n} sheets not shown — they will be printed.",r.value.length-No)),1)):j("",!0)])],544),y(lc,{zoom:u.value,onZoom:i(w),onStep:i(L),onFit:i(F),onActual:C[1]||(C[1]=g=>i(w)(1))},{default:be(()=>[c("span",D1,[c("strong",null,h(o.value.cols)+" × "+h(o.value.rows),1),Y(" "+h(i(a)("per sheet")),1)]),C[4]||(C[4]=c("span",{class:"sep"},null,-1)),c("span",N1,h(i(tt)("{n} label","{n} labels",f.value))+" · "+h(i(tt)("{n} sheet","{n} sheets",r.value.length)),1),C[5]||(C[5]=c("span",{class:"sep"},null,-1)),c("span",B1,h(i(a)("Paper {w} × {h} mm",{w:i(We)(p.value.w,1),h:i(We)(p.value.h,1)})),1),o.value.overflowX||o.value.overflowY||o.value.outsidePaper?(b(),x(ne,{key:0},[C[3]||(C[3]=c("span",{class:"sep"},null,-1)),c("span",F1,[y(O,{name:"warning",size:13}),Y(" "+h(i(a)("Overflow")),1)])],64)):j("",!0)]),_:1},8,["zoom","onZoom","onStep","onFit"])],2))}},q1=Ee(V1,[["__scopeId","data-v-77838780"]]),Ua=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],j1=[{value:300,label:a("300 · Light")},{value:400,label:a("400 · Regular")},{value:500,label:a("500 · Medium")},{value:600,label:a("600 · Semi-bold")},{value:700,label:a("700 · Bold")},{value:800,label:a("800 · Extra-bold")}],U1=["title"],H1=["value","disabled"],K1={key:1,class:"num-unit"},W1={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,l=B=>We(B,n.decimals),o=B=>Math.round(B*10**n.decimals)/10**n.decimals,r=B=>o(Math.min(n.max,Math.max(n.min,B))),u=B=>{const E=parseFloat(String(B).replace(/\s/g,"").replace(",","."));return Number.isNaN(E)?null:E},d=Z(l(n.modelValue)),p=Z(!1);Ze(()=>n.modelValue,B=>{p.value||(d.value=l(B))});function f(B){d.value=B.target.value;const E=u(d.value);E!==null&&E>=n.min&&E<=n.max&&s("update:modelValue",o(E))}function m(){p.value=!1;const B=u(d.value),E=B===null?n.modelValue:r(B);E!==n.modelValue&&s("update:modelValue",E),d.value=l(E)}function w(B){if(B.key==="ArrowUp"||B.key==="ArrowDown"){B.preventDefault();const E=u(d.value)??n.modelValue,I=r(E+(B.key==="ArrowUp"?1:-1)*n.step*(B.shiftKey?10:1));d.value=l(I),s("update:modelValue",I)}else B.key==="Enter"?(m(),B.target.blur()):B.key==="Escape"&&(d.value=l(n.modelValue),B.target.blur())}let L=null;function F(B){n.disabled||B.button!==0||(B.preventDefault(),K(),L={x:B.clientX,v:n.modelValue},ei(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",q),window.addEventListener("pointerup",K),window.addEventListener("pointercancel",K))}function q(B){const E=Math.round((B.clientX-L.x)/3),I=r(L.v+E*n.step*(B.shiftKey?10:1));d.value=l(I),s("update:modelValue",I)}function K(){L&&(window.removeEventListener("pointermove",q),window.removeEventListener("pointerup",K),window.removeEventListener("pointercancel",K),document.body.style.cursor="",L=null,Fu())}return At(K),(B,E)=>(b(),x("label",{class:fe(["num",{disabled:e.disabled,focused:p.value}]),title:e.title},[e.label?(b(),x("span",{key:0,class:"num-label",onPointerdown:F},h(e.label),33)):j("",!0),c("input",{value:d.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:f,onFocus:E[0]||(E[0]=I=>{p.value=!0,I.target.select()}),onBlur:m,onKeydown:w},null,40,H1),e.unit?(b(),x("span",K1,h(e.unit),1)):j("",!0)],10,U1))}},Ae=Ee(W1,[["__scopeId","data-v-27287fa7"]]),G1={class:"color"},Q1=["title"],J1=["value"],Y1=["value"],X1=["title"],Z1={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t;function l(o){let r=o.target.value.trim();if(!r||r.toLowerCase()===a("None").toLowerCase()){n.allowNone?s("update:modelValue",""):o.target.value=n.modelValue;return}r.startsWith("#")||(r="#"+r),/^#[0-9a-f]{3}$/i.test(r)&&(r="#"+[...r.slice(1)].map(u=>u+u).join("")),/^#[0-9a-f]{6}$/i.test(r)?s("update:modelValue",r.toLowerCase()):o.target.value=n.modelValue||a("None")}return(o,r)=>(b(),x("div",G1,[c("label",{class:fe(["swatch",{none:!e.modelValue}]),title:e.modelValue||i(a)("No colour")},[c("span",{class:"chip",style:Re({background:e.modelValue||"transparent"})},null,4),c("input",{type:"color",value:e.modelValue||"#ffffff",onInput:r[0]||(r[0]=u=>s("update:modelValue",u.target.value))},null,40,J1)],10,Q1),c("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():i(a)("None"),spellcheck:"false",onChange:l,onKeydown:r[1]||(r[1]=Dt(u=>u.target.blur(),["enter"]))},null,40,Y1),e.allowNone&&e.modelValue?(b(),x("button",{key:0,type:"button",class:"icon-btn sm",title:i(a)("No colour"),onClick:r[2]||(r[2]=u=>s("update:modelValue",""))},[y(O,{name:"x",size:13})],8,X1)):j("",!0)]))}},Hn=Ee(Z1,[["__scopeId","data-v-18173f9d"]]),eb={class:"sec-head"},tb={class:"sec-actions"},nb={class:"sec-body"},sb={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=Z(!e.collapsed);return(s,l)=>(b(),x("section",{class:fe(["sec",{closed:!n.value}])},[c("header",eb,[c("button",{type:"button",class:"sec-toggle",onClick:l[0]||(l[0]=o=>n.value=!n.value)},[y(O,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),c("span",null,h(e.title),1)]),c("div",tb,[fs(s.$slots,"actions",{},void 0)])]),Me(c("div",nb,[fs(s.$slots,"default",{},void 0)],512),[[oo,n.value]])],2))}},Je=Ee(sb,[["__scopeId","data-v-b8f05396"]]),lb={class:"layers"},ob=["onDragstart","onDragover","onClick"],ib={class:"nm"},ab=["title","onClick"],rb=["title","onClick"],ub={key:0,class:"hint",style:{padding:"6px 2px"}},cb={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=G(()=>k.template.elements.map((m,w)=>({el:m,i:w})).reverse());function s(m,w){w.shiftKey||w.ctrlKey||w.metaKey?ju(m.id):k.ui.selected=[m.id]}let l=null;const o=Z(null);function r(m,w){l=m,w.dataTransfer.effectAllowed="move",w.dataTransfer.setData("text/x-layer",String(m))}function u(m,w){if(l===null)return;const L=w.currentTarget.getBoundingClientRect();o.value=w.clientY<L.top+L.height/2?m:m+1}function d(){o.value=null}function p(){const m=n.value.length;if(l!==null&&o.value!==null){const w=m-1-l;let L=o.value;w<L&&(L-=1),L!==w&&Qp(l,m-1-L)}l=null,d()}function f(){l=null,d()}return(m,w)=>(b(),Te(Je,{title:i(a)("Layers ({n})",{n:n.value.length})},{default:be(()=>[c("ul",lb,[(b(!0),x(ne,null,ge(n.value,({el:L,i:F},q)=>(b(),x("li",{key:L.id,class:fe(["layer",{sel:i(k).ui.selected.includes(L.id),hidden:L.hidden,"drop-before":o.value===q,"drop-after":o.value===q+1&&q===n.value.length-1}]),draggable:"true",onDragstart:K=>r(F,K),onDragover:_t(K=>u(q,K),["prevent"]),onDrop:_t(p,["prevent"]),onDragend:f,onClick:K=>s(L,K)},[y(O,{name:t[L.type],size:13,class:"ti"},null,8,["name"]),c("span",ib,h(i(Fl)(L,i(k).template.fields)),1),c("button",{class:fe(["icon-btn sm",{act:L.locked}]),title:L.locked?i(a)("Unlock"):i(a)("Lock"),onClick:_t(K=>L.locked=!L.locked,["stop"])},[y(O,{name:L.locked?"lock":"unlock",size:13},null,8,["name"])],10,ab),c("button",{class:fe(["icon-btn sm",{act:L.hidden}]),title:L.hidden?i(a)("Show"):i(a)("Hide"),onClick:_t(K=>L.hidden=!L.hidden,["stop"])},[y(O,{name:L.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,rb)],42,ob))),128)),n.value.length?j("",!0):(b(),x("li",ub,h(i(a)("The label is empty.")),1))])]),_:1},8,["title"]))}},db=Ee(cb,[["__scopeId","data-v-ce356c78"]]),fb={class:"eprops"},pb={key:0,class:"empty"},mb={class:"empty-ico"},hb={class:"empty-t"},gb={class:"hint"},vb=["innerHTML"],bb={class:"ehead"},yb={class:"eico"},_b={class:"ename"},wb={class:"hint"},xb=["title"],kb=["title"],Cb={class:"row"},Sb={class:"btn-group"},Mb=["title","onClick"],Tb={class:"row"},Pb={class:"btn-group"},Eb=["title","disabled"],Ab=["title","disabled"],$b={class:"hint"},Lb={class:"g2"},zb={class:"ehead"},Rb={class:"eico"},Ob={class:"ename"},Ib=["title"],Db={class:"hint"},Nb=["title"],Bb=["title"],Fb={class:"quick"},Vb={class:"btn-group"},qb=["title","onClick"],jb={class:"btn-group"},Ub=["title"],Hb=["title"],Kb={class:"prow"},Wb={class:"lbl"},Gb=["label"],Qb=["value"],Jb=["placeholder"],Yb={class:"prow"},Xb={class:"lbl"},Zb=["placeholder","title"],e0={class:"g2"},t0={class:"row"},n0=["title"],s0=["value"],l0={class:"g2"},o0=["title"],i0=["value"],a0={key:0,class:"g2"},r0={class:"row"},u0={class:"row"},c0=["title"],d0=["title"],f0={class:"grow"},p0={key:1,class:"prow"},m0={class:"lbl"},h0=["value"],g0={key:0,class:"row"},v0={class:"prow"},b0={class:"lbl"},y0={class:"hint"},_0={class:"g2"},w0=["title"],x0=["value"],k0={class:"prow"},C0={class:"lbl"},S0={class:"prow"},M0={class:"lbl"},T0={class:"prow"},P0={class:"lbl"},E0={key:1,class:"hint"},A0={class:"prow"},$0={class:"lbl"},L0={class:"g2"},z0={class:"g2"},R0='<span class="kbd">Ctrl A</span>',O0={__name:"ElementProps",setup(e){const t=G(()=>It.value),n=G(()=>t.value.length===1?t.value[0]:null),s=G(()=>n.value?.style),l=G(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),o=G(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),r={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},u=[{value:"contain",label:a("Contain"),title:a("Whole image, proportions kept")},{value:"cover",label:a("Fill"),title:a("Fills the box, proportions kept (crops)")},{value:"stretch",label:a("Stretch"),title:a("Fills the box by distorting the image")}],d=G(()=>{const H=Pl.value.map(T=>({label:T.label,fields:T.fields.filter(U=>!U.kind||["text","date","free"].includes(U.kind))})).filter(T=>T.fields.length),C=new Set(H.flatMap(T=>T.fields.map(U=>U.key))),g=Object.entries(k.template.fields||{}).filter(([T])=>!C.has(T)).map(([T,U])=>({key:T,label:U&&U.label||T})),M=n.value?.source;return M&&!C.has(M)&&!g.some(T=>T.key===M)&&g.push({key:M,label:M}),g.length&&H.unshift({label:a("In this template"),fields:g}),H});function p(){const H=n.value?.source;if(!ie||!vs(H)||k.template.fields[H])return;const C=$i(H);C&&(k.template.fields[H]=C)}const f={text:a("e.g. “OA”, “Dep.”"),barcode:a("e.g. “INV-”"),qr:a("e.g. “https://…”")},m={text:a("Text placed before the value"),barcode:a("Fixed text encoded before the value, in the barcode"),qr:a("Fixed text encoded before the value, for example the start of a web address")},w=[{value:"text",label:a("Text"),icon:"text"},{value:"barcode",label:a("Barcode"),icon:"barcode"},{value:"qr",label:a("QR"),icon:"qr"}],L=[{value:"left",icon:"textLeft",title:a("Align left")},{value:"center",icon:"textCenter",title:a("Centre")},{value:"right",icon:"textRight",title:a("Align right")},{value:"justify",icon:"textJustify",title:a("Justify")}],F=[{value:"top",icon:"vTop",title:a("At the top")},{value:"middle",icon:"vMiddle",title:a("In the middle")},{value:"bottom",icon:"vBottom",title:a("At the bottom")}],q=[{value:"wrap",label:a("Wrap lines")},{value:"nowrap",label:a("One line, truncated")},{value:"shrink",label:a("Shrink to fit (multi-line)")},{value:"shrinkLine",label:a("One line, shrunk to fit")}],K=[{value:"solid",label:a("Solid")},{value:"dashed",label:a("Dashed")},{value:"dotted",label:a("Dotted")}],B=[{m:"left",icon:"alignLeft",t:a("Align left"),tl:a("Align left on the label")},{m:"hcenter",icon:"alignHCenter",t:a("Centre horizontally"),tl:a("Centre horizontally on the label")},{m:"right",icon:"alignRight",t:a("Align right"),tl:a("Align right on the label")},{m:"top",icon:"alignTop",t:a("Align top"),tl:a("Align top on the label")},{m:"vcenter",icon:"alignVCenter",t:a("Centre vertically"),tl:a("Centre vertically on the label")},{m:"bottom",icon:"alignBottom",t:a("Align bottom"),tl:a("Align bottom on the label")}];function E(H){const C=n.value;if(C.type!==H){if(H==="barcode"&&(Object.assign(C.style,{font:"plex-mono",size:Math.min(C.style.size,6),align:"center",padding:0}),C.h=Math.max(C.h,8)),H==="qr"){const g=Math.max(8,Math.min(C.w,C.h,20));C.w=g,C.h=g,C.style.padding=0}H==="text"&&C.source===null&&(C.source="free"),C.type=H}}const I=G(()=>t.value.length>1?Hl(t.value):null);function V(H,C){const g=C-I.value[H];t.value.forEach(M=>{M.locked||(M[H]=Ie(M[H]+g))})}return(H,C)=>(b(),x("div",fb,[t.value.length?n.value?(b(),x(ne,{key:2},[c("div",zb,[c("span",Rb,[y(O,{name:r[n.value.type],size:15},null,8,["name"])]),c("div",Ob,[c("strong",{title:i(Fl)(n.value,i(k).template.fields)},h(i(Fl)(n.value,i(k).template.fields)),9,Ib),c("span",Db,h({text:i(a)("Text box"),barcode:i(a)("Barcode"),qr:i(a)("QR code"),line:i(a)("Line"),rect:i(a)("Rectangle"),image:i(a)("Image")}[n.value.type]),1)]),c("button",{class:"icon-btn",title:i(a)("Duplicate (Ctrl D)"),onClick:C[6]||(C[6]=(...g)=>i(Is)&&i(Is)(...g))},[y(O,{name:"copy",size:15})],8,Nb),c("button",{class:"icon-btn danger",title:i(a)("Delete (Del)"),onClick:C[7]||(C[7]=(...g)=>i(Os)&&i(Os)(...g))},[y(O,{name:"trash",size:15})],8,Bb)]),c("div",Fb,[c("div",Vb,[(b(),x(ne,null,ge(B,g=>c("button",{key:g.m,class:"icon-btn",title:g.tl,onClick:M=>i(Ia)(g.m)},[y(O,{name:g.icon,size:15},null,8,["name"])],8,qb)),64))]),c("div",jb,[c("button",{class:"icon-btn",title:i(a)("Bring to front"),onClick:C[8]||(C[8]=g=>i(Na)("front"))},[y(O,{name:"front",size:15})],8,Ub),c("button",{class:"icon-btn",title:i(a)("Send to back"),onClick:C[9]||(C[9]=g=>i(Na)("back"))},[y(O,{name:"back",size:15})],8,Hb)])]),l.value?(b(),Te(Je,{key:0,title:i(a)("Content")},{default:be(()=>[c("div",Kb,[c("span",Wb,h(i(a)("Source")),1),Me(c("select",{"onUpdate:modelValue":C[10]||(C[10]=g=>n.value.source=g),class:"select",onChange:p},[(b(!0),x(ne,null,ge(d.value,g=>(b(),x("optgroup",{key:g.label,label:g.label},[(b(!0),x(ne,null,ge(g.fields,M=>(b(),x("option",{key:M.key,value:M.key},h(M.label),9,Qb))),128))],8,Gb))),128))],544),[[ln,n.value.source]])]),n.value.source==="free"?Me((b(),x("textarea",{key:0,"onUpdate:modelValue":C[11]||(C[11]=g=>n.value.text=g),class:"textarea",rows:"2",placeholder:i(a)("Enter the text")},null,8,Jb)),[[$t,n.value.text]]):j("",!0),c("div",Yb,[c("span",Xb,h(i(a)("Prefix")),1),Me(c("input",{"onUpdate:modelValue":C[12]||(C[12]=g=>n.value.prefix=g),class:"input",placeholder:f[n.value.type],title:m[n.value.type],spellcheck:"false"},null,8,Zb),[[$t,n.value.prefix]])]),y(jt,{"model-value":n.value.type,options:w,stretch:"",title:i(a)("Rendering"),"onUpdate:modelValue":E},null,8,["model-value","title"])]),_:1},8,["title"])):j("",!0),y(Je,{title:i(a)("Position and size")},{default:be(()=>[c("div",e0,[y(Ae,{modelValue:n.value.x,"onUpdate:modelValue":C[13]||(C[13]=g=>n.value.x=g),label:"X",unit:"mm",step:.5,title:i(a)("Horizontal position")},null,8,["modelValue","title"]),y(Ae,{modelValue:n.value.y,"onUpdate:modelValue":C[14]||(C[14]=g=>n.value.y=g),label:"Y",unit:"mm",step:.5,title:i(a)("Vertical position")},null,8,["modelValue","title"]),y(Ae,{modelValue:n.value.w,"onUpdate:modelValue":C[15]||(C[15]=g=>n.value.w=g),label:i(a)("W"),unit:"mm",step:.5,min:.2,title:i(a)("Width")},null,8,["modelValue","label","title"]),y(Ae,{modelValue:n.value.h,"onUpdate:modelValue":C[16]||(C[16]=g=>n.value.h=g),label:i(a)("H"),unit:"mm",step:.5,min:.2,title:i(a)("Height")},null,8,["modelValue","label","title"])]),c("div",t0,[y(yn,{modelValue:n.value.locked,"onUpdate:modelValue":C[17]||(C[17]=g=>n.value.locked=g)},{default:be(()=>[Y(h(i(a)("Lock")),1)]),_:1},8,["modelValue"]),C[43]||(C[43]=c("span",{class:"spacer"},null,-1)),y(yn,{modelValue:n.value.hidden,"onUpdate:modelValue":C[18]||(C[18]=g=>n.value.hidden=g)},{default:be(()=>[Y(h(i(a)("Hide")),1)]),_:1},8,["modelValue"])])]),_:1},8,["title"]),o.value?(b(),Te(Je,{key:1,title:n.value.type==="barcode"?i(a)("Text under the code"):i(a)("Typography")},{default:be(()=>[Me(c("select",{"onUpdate:modelValue":C[19]||(C[19]=g=>s.value.font=g),class:"select",title:i(a)("Font"),style:Re({fontFamily:i(Ua).find(g=>g.id===s.value.font)?.css})},[(b(!0),x(ne,null,ge(i(Ua),g=>(b(),x("option",{key:g.id,value:g.id},h(g.label),9,s0))),128))],12,n0),[[ln,s.value.font]]),c("div",l0,[y(Ae,{modelValue:s.value.size,"onUpdate:modelValue":C[20]||(C[20]=g=>s.value.size=g),label:i(a)("Size"),unit:"pt",step:.5,min:2,max:400,decimals:2,title:i(a)("Size in points")},null,8,["modelValue","label","title"]),Me(c("select",{"onUpdate:modelValue":C[21]||(C[21]=g=>s.value.weight=g),class:"select",title:i(a)("Weight")},[(b(!0),x(ne,null,ge(i(j1),g=>(b(),x("option",{key:g.value,value:g.value},h(g.label),9,i0))),128))],8,o0),[[ln,s.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(b(),x("div",a0,[y(Ae,{modelValue:s.value.lineHeight,"onUpdate:modelValue":C[22]||(C[22]=g=>s.value.lineHeight=g),label:i(a)("Lead."),step:.05,min:.6,max:3,title:i(a)("Leading (multiple of the font size)")},null,8,["modelValue","label","title"]),y(Ae,{modelValue:s.value.letterSpacing,"onUpdate:modelValue":C[23]||(C[23]=g=>s.value.letterSpacing=g),label:i(a)("Track."),unit:"pt",step:.1,min:-2,max:10,title:i(a)("Tracking (letter spacing)")},null,8,["modelValue","label","title"])])):j("",!0),c("div",r0,[y(jt,{modelValue:s.value.align,"onUpdate:modelValue":C[24]||(C[24]=g=>s.value.align=g),options:n.value.type==="text"?L:L.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(b(),Te(jt,{key:0,modelValue:s.value.valign,"onUpdate:modelValue":C[25]||(C[25]=g=>s.value.valign=g),options:F,"icon-only":""},null,8,["modelValue"])):j("",!0)]),c("div",u0,[c("button",{class:fe(["icon-btn",{on:s.value.italic}]),title:i(a)("Italic"),onClick:C[26]||(C[26]=g=>s.value.italic=!s.value.italic)},[y(O,{name:"italic",size:15})],10,c0),n.value.type==="text"?(b(),x("button",{key:0,class:fe(["icon-btn",{on:s.value.uppercase}]),title:i(a)("Uppercase"),onClick:C[27]||(C[27]=g=>s.value.uppercase=!s.value.uppercase)},[y(O,{name:"caseUpper",size:15})],10,d0)):j("",!0),c("div",f0,[y(Hn,{modelValue:s.value.color,"onUpdate:modelValue":C[28]||(C[28]=g=>s.value.color=g)},null,8,["modelValue"])])]),n.value.type==="text"?(b(),x("div",p0,[c("span",m0,h(i(a)("Overflow")),1),Me(c("select",{"onUpdate:modelValue":C[29]||(C[29]=g=>s.value.fit=g),class:"select"},[(b(),x(ne,null,ge(q,g=>c("option",{key:g.value,value:g.value},h(g.label),9,h0)),64))],512),[[ln,s.value.fit]])])):j("",!0)]),_:1},8,["title"])):j("",!0),n.value.type==="barcode"||n.value.type==="qr"?(b(),Te(Je,{key:2,title:i(a)("Code")},{default:be(()=>[n.value.type==="barcode"?(b(),x("div",g0,[y(yn,{modelValue:n.value.code.showText,"onUpdate:modelValue":C[30]||(C[30]=g=>n.value.code.showText=g)},{default:be(()=>[Y(h(i(a)("Show the value under the code")),1)]),_:1},8,["modelValue"])])):j("",!0),c("div",v0,[c("span",b0,h(i(a)("Colour")),1),y(Hn,{modelValue:s.value.color,"onUpdate:modelValue":C[31]||(C[31]=g=>s.value.color=g)},null,8,["modelValue"])]),c("p",y0,h(i(a)("Simulated rendering: stable pattern derived from the value, not readable by a scanner.")),1)]),_:1},8,["title"])):j("",!0),n.value.type==="line"||n.value.type==="rect"?(b(),Te(Je,{key:3,title:i(a)("Stroke")},{default:be(()=>[c("div",_0,[y(Ae,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":C[32]||(C[32]=g=>n.value.shape.strokeWidth=g),label:i(a)("Thick."),unit:"mm",step:.05,min:0,max:20,title:i(a)("Stroke thickness")},null,8,["modelValue","label","title"]),Me(c("select",{"onUpdate:modelValue":C[33]||(C[33]=g=>n.value.shape.dash=g),class:"select",title:i(a)("Stroke style")},[(b(),x(ne,null,ge(K,g=>c("option",{key:g.value,value:g.value},h(g.label),9,x0)),64))],8,w0),[[ln,n.value.shape.dash]])]),c("div",k0,[c("span",C0,h(i(a)("Colour")),1),y(Hn,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":C[34]||(C[34]=g=>n.value.shape.strokeColor=g)},null,8,["modelValue"])]),n.value.type==="rect"?(b(),x(ne,{key:0},[c("div",S0,[c("span",M0,h(i(a)("Background")),1),y(Hn,{modelValue:n.value.shape.fill,"onUpdate:modelValue":C[35]||(C[35]=g=>n.value.shape.fill=g),"allow-none":""},null,8,["modelValue"])]),c("div",T0,[c("span",P0,h(i(a)("Corners")),1),y(Ae,{modelValue:s.value.radius,"onUpdate:modelValue":C[36]||(C[36]=g=>s.value.radius=g),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):j("",!0),n.value.type==="line"?(b(),x("p",E0,h(i(a)("The line follows the longer side of its box: horizontal if the box is wider than it is tall.")),1)):j("",!0)]),_:1},8,["title"])):j("",!0),n.value.type==="image"?(b(),Te(Je,{key:4,title:i(a)("Image")},{default:be(()=>[y(jt,{modelValue:n.value.fit,"onUpdate:modelValue":C[37]||(C[37]=g=>n.value.fit=g),options:u,stretch:"",title:i(a)("Image fit")},null,8,["modelValue","title"])]),_:1},8,["title"])):j("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(b(),Te(Je,{key:5,title:i(a)("Box")},{default:be(()=>[c("div",A0,[c("span",$0,h(i(a)("Background")),1),y(Hn,{modelValue:s.value.bg,"onUpdate:modelValue":C[38]||(C[38]=g=>s.value.bg=g),"allow-none":""},null,8,["modelValue"])]),c("div",L0,[y(Ae,{modelValue:s.value.padding,"onUpdate:modelValue":C[39]||(C[39]=g=>s.value.padding=g),label:i(a)("Padding"),unit:"mm",step:.1,min:0,max:50,title:i(a)("Inner padding")},null,8,["modelValue","label","title"]),y(Ae,{modelValue:s.value.radius,"onUpdate:modelValue":C[40]||(C[40]=g=>s.value.radius=g),label:i(a)("Corners"),unit:"mm",step:.5,min:0,title:i(a)("Corner radius")},null,8,["modelValue","label","title"])]),c("div",z0,[y(Ae,{modelValue:s.value.borderWidth,"onUpdate:modelValue":C[41]||(C[41]=g=>s.value.borderWidth=g),label:i(a)("Border"),unit:"mm",step:.05,min:0,max:10,title:i(a)("Border thickness")},null,8,["modelValue","label","title"]),y(Hn,{modelValue:s.value.borderColor,"onUpdate:modelValue":C[42]||(C[42]=g=>s.value.borderColor=g)},null,8,["modelValue"])])]),_:1},8,["title"])):j("",!0)],64)):(b(),x(ne,{key:1},[c("div",bb,[c("span",yb,[y(O,{name:"layers",size:15})]),c("div",_b,[c("strong",null,h(i(a)("{n} elements",{n:t.value.length})),1),c("span",wb,h(i(a)("Multiple selection")),1)]),c("button",{class:"icon-btn",title:i(a)("Duplicate (Ctrl D)"),onClick:C[0]||(C[0]=(...g)=>i(Is)&&i(Is)(...g))},[y(O,{name:"copy",size:15})],8,xb),c("button",{class:"icon-btn danger",title:i(a)("Delete (Del)"),onClick:C[1]||(C[1]=(...g)=>i(Os)&&i(Os)(...g))},[y(O,{name:"trash",size:15})],8,kb)]),y(Je,{title:i(a)("Align and distribute")},{default:be(()=>[c("div",Cb,[c("div",Sb,[(b(),x(ne,null,ge(B,g=>c("button",{key:g.m,class:"icon-btn",title:g.t,onClick:M=>i(Ia)(g.m)},[y(O,{name:g.icon,size:15},null,8,["name"])],8,Mb)),64))])]),c("div",Tb,[c("div",Pb,[c("button",{class:"icon-btn",title:i(a)("Distribute horizontally (3 elements or more)"),disabled:t.value.length<3,onClick:C[2]||(C[2]=g=>i(Da)("x"))},[y(O,{name:"distributeH",size:15})],8,Eb),c("button",{class:"icon-btn",title:i(a)("Distribute vertically (3 elements or more)"),disabled:t.value.length<3,onClick:C[3]||(C[3]=g=>i(Da)("y"))},[y(O,{name:"distributeV",size:15})],8,Ab)]),c("span",$b,h(i(a)("Aligned to the bounds of the selection")),1)])]),_:1},8,["title"]),y(Je,{title:i(a)("Position")},{default:be(()=>[c("div",Lb,[y(Ae,{label:"X",unit:"mm","model-value":i(Ie)(I.value.x),"onUpdate:modelValue":C[4]||(C[4]=g=>V("x",g))},null,8,["model-value"]),y(Ae,{label:"Y",unit:"mm","model-value":i(Ie)(I.value.y),"onUpdate:modelValue":C[5]||(C[5]=g=>V("y",g))},null,8,["model-value"])])]),_:1},8,["title"])],64)):(b(),x("div",pb,[c("div",mb,[y(O,{name:"cursor",size:20})]),c("div",hb,h(i(a)("No element selected")),1),c("div",gb,[Y(h(i(a)("Click an element on the label, or draw a frame to select several."))+" ",1),c("span",{innerHTML:i(a)("{key} selects everything.",{key:R0})},null,8,vb)])])),y(db)]))}},I0=Ee(O0,[["__scopeId","data-v-1b2a5e4a"]]),D0={class:"prow"},N0={class:"lbl"},B0={class:"prow"},F0={class:"lbl"},V0=["value"],q0={value:"",disabled:""},j0=["value"],U0={class:"size-row"},H0=["title"],K0={class:"hint"},W0={class:"prow"},G0={class:"lbl"},Q0={class:"prow"},J0={class:"lbl"},Y0={class:"prow"},X0={class:"lbl"},Z0={key:0,class:"note warn"},ey={key:1,class:"hint"},ty={__name:"LabelProps",setup(e){const t=G(()=>k.template.label),n=G(()=>wl.find(u=>Math.abs(u.w-t.value.width)<.01&&Math.abs(u.h-t.value.height)<.01)?.id||""),s=G(()=>wl.find(u=>Math.abs(u.h-t.value.width)<.01&&Math.abs(u.w-t.value.height)<.01));function l(u){const d=wl.find(p=>p.id===u);d&&Ba(d.w,d.h)}function o(){Ba(t.value.height,t.value.width)}const r=G(()=>{const u=t.value.safety;return k.template.elements.filter(d=>!d.hidden&&(d.x<u-.01||d.y<u-.01||d.x+d.w>t.value.width-u+.01||d.y+d.h>t.value.height-u+.01)).length});return(u,d)=>(b(),x("div",null,[y(Je,{title:i(a)("Template")},{default:be(()=>[c("div",D0,[c("span",N0,h(i(a)("Name")),1),Me(c("input",{"onUpdate:modelValue":d[0]||(d[0]=p=>i(k).template.name=p),class:"input",spellcheck:"false"},null,512),[[$t,i(k).template.name]])])]),_:1},8,["title"]),y(Je,{title:i(a)("Label size")},{default:be(()=>[c("div",B0,[c("span",F0,h(i(a)("Preset")),1),c("select",{class:"select",value:n.value,onChange:d[1]||(d[1]=p=>l(p.target.value))},[c("option",q0,h(s.value?i(a)("{name} (rotated)",{name:s.value.label}):i(a)("Custom size")),1),(b(!0),x(ne,null,ge(i(wl),p=>(b(),x("option",{key:p.id,value:p.id},h(p.label),9,j0))),128))],40,V0)]),c("div",U0,[y(Ae,{"model-value":t.value.width,label:i(a)("W"),unit:"mm",step:1,min:i(Ro),max:i(Oo),title:i(a)("Width"),"onUpdate:modelValue":d[2]||(d[2]=p=>t.value.width=p)},null,8,["model-value","label","min","max","title"]),c("button",{class:"icon-btn",title:i(a)("Swap width and height"),onClick:o},[y(O,{name:"swap",size:15})],8,H0),y(Ae,{"model-value":t.value.height,label:i(a)("H"),unit:"mm",step:1,min:i(Ro),max:i(Oo),title:i(a)("Height"),"onUpdate:modelValue":d[3]||(d[3]=p=>t.value.height=p)},null,8,["model-value","label","min","max","title"])]),c("p",K0,h(i(a)("From {min} to {max} mm (full A3 page).",{min:i(Ro),max:i(Oo)})),1)]),_:1},8,["title"]),y(Je,{title:i(a)("Appearance")},{default:be(()=>[c("div",W0,[c("span",G0,h(i(a)("Background")),1),y(Hn,{modelValue:t.value.bg,"onUpdate:modelValue":d[4]||(d[4]=p=>t.value.bg=p)},null,8,["modelValue"])]),c("div",Q0,[c("span",J0,h(i(a)("Rounded corners")),1),y(Ae,{modelValue:t.value.radius,"onUpdate:modelValue":d[5]||(d[5]=p=>t.value.radius=p),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),y(yn,{modelValue:t.value.showCut,"onUpdate:modelValue":d[6]||(d[6]=p=>t.value.showCut=p)},{default:be(()=>[Y(h(i(a)("Show the cut border")),1)]),_:1},8,["modelValue"])]),_:1},8,["title"]),y(Je,{title:i(a)("Safety margin")},{default:be(()=>[c("div",Y0,[c("span",X0,h(i(a)("Margin")),1),y(Ae,{modelValue:t.value.safety,"onUpdate:modelValue":d[7]||(d[7]=p=>t.value.safety=p),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),y(yn,{modelValue:t.value.showSafety,"onUpdate:modelValue":d[8]||(d[8]=p=>t.value.showSafety=p)},{default:be(()=>[Y(h(i(a)("Show the margin (dotted line)")),1)]),_:1},8,["modelValue"]),r.value?(b(),x("div",Z0,[y(O,{name:"warning",size:14}),c("span",null,h(i(tt)("{n} element extends beyond the safety margin; trimming may crop it.","{n} elements extend beyond the safety margin; trimming may crop them.",r.value)),1)])):(b(),x("p",ey,h(i(a)("Inner area where content is safe from cutting tolerances.")),1))]),_:1},8,["title"])]))}},ny=Ee(ty,[["__scopeId","data-v-7f696794"]]),sy={key:0,class:"g2"},ly={class:"g2"},oy=["title"],iy={class:"g2"},ay={class:"g2"},ry={class:"summary"},uy={class:"big"},cy={class:"hint"},dy={key:0,class:"note warn"},fy={key:1,class:"note warn"},py={class:"g2"},my={class:"hint"},hy={class:"row"},gy={class:"recs"},vy={class:"rec"},by=["checked","onChange"],yy={class:"rnum"},_y=["title"],wy={key:0,class:"rid"},xy={class:"hint"},ky={class:"print-box"},Cy=["innerHTML"],Sy=["disabled"],My={class:"hint"},Ty={__name:"SheetProps",setup(e){const t=G(()=>k.template.sheet),n=G(()=>k.template.label),s=G(()=>On(t.value,n.value)),l=G(()=>Si(s.value,t.value,He)),o=G(()=>l.value.reduce((B,E)=>B+E.count,0)),r=G(()=>ro(t.value,He)),u=[...Ii.map(B=>({value:B.id,label:B.id})),{value:"custom",label:a("Custom")}],d=[{value:"portrait",label:a("Portrait"),icon:"portrait"},{value:"landscape",label:a("Landscape"),icon:"landscape"}],p=[{value:"successive",label:a("In sequence"),title:a("Records one after another, each repeated by the number of copies")},{value:"page",label:a("One sheet per record"),title:a("Each record fills a whole sheet")}];function f(B){B&&(t.value.cols=Math.max(1,s.value.cols),t.value.rows=Math.max(1,s.value.rows)),t.value.force=B}function m(){const B=s.value.paper,E=t.value.margins,I=s.value.usedW,V=s.value.usedH;E.left=E.right=Ie(Math.max(0,(B.w-I)/2)),E.top=E.bottom=Ie(Math.max(0,(B.h-V)/2))}function w(B){const E=new Set(r.value);E.has(B)?E.delete(B):E.add(B);const I=He.map((V,H)=>H).filter(V=>E.has(V));t.value.records=I.length===He.length?null:I}function L(B){t.value.records=B?null:[]}const F=G(()=>s.value.outsidePaper?a("Some labels fall outside the paper (in red in the preview)."):s.value.overflowX&&s.value.overflowY?a("The grid overflows the margins in width and in height."):s.value.overflowX?a("The grid overflows the margins in width."):a("The grid overflows the margins in height.")),q=G(()=>{const B={w:We(s.value.usedW,1),h:We(s.value.usedH,1),aw:We(s.value.availW,1),ah:We(s.value.availH,1)};return t.value.force?a("Footprint {w} × {h} mm of {aw} × {ah} mm usable",B):a("Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically",B)}),K=G(()=>a("{labels} on {sheets}",{labels:tt("<strong>{n}</strong> label","<strong>{n}</strong> labels",o.value),sheets:tt("<strong>{n}</strong> sheet","<strong>{n}</strong> sheets",l.value.length)}));return(B,E)=>(b(),x("div",null,[y(Je,{title:i(a)("Paper")},{default:be(()=>[y(jt,{modelValue:t.value.paper,"onUpdate:modelValue":E[0]||(E[0]=I=>t.value.paper=I),options:u,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(b(),x("div",sy,[y(Ae,{modelValue:t.value.custom.w,"onUpdate:modelValue":E[1]||(E[1]=I=>t.value.custom.w=I),label:i(a)("W"),unit:"mm",step:1,min:20,max:1e3,title:i(a)("Paper width")},null,8,["modelValue","label","title"]),y(Ae,{modelValue:t.value.custom.h,"onUpdate:modelValue":E[2]||(E[2]=I=>t.value.custom.h=I),label:i(a)("H"),unit:"mm",step:1,min:20,max:1e3,title:i(a)("Paper height")},null,8,["modelValue","label","title"])])):j("",!0),y(jt,{modelValue:t.value.orientation,"onUpdate:modelValue":E[3]||(E[3]=I=>t.value.orientation=I),options:d,stretch:""},null,8,["modelValue"]),y(yn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":E[4]||(E[4]=I=>t.value.allowPaperChange=I),title:i(a)("The “Print labels” screen will then offer A5, A4 or A3")},{default:be(()=>[Y(h(i(a)("Allow choosing the paper when printing")),1)]),_:1},8,["modelValue","title"])]),_:1},8,["title"]),y(Je,{title:i(a)("Sheet margins")},{default:be(()=>[c("div",ly,[y(Ae,{modelValue:t.value.margins.top,"onUpdate:modelValue":E[5]||(E[5]=I=>t.value.margins.top=I),label:i(a)("Top"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),y(Ae,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":E[6]||(E[6]=I=>t.value.margins.bottom=I),label:i(a)("Bottom"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),y(Ae,{modelValue:t.value.margins.left,"onUpdate:modelValue":E[7]||(E[7]=I=>t.value.margins.left=I),label:i(a)("Left"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),y(Ae,{modelValue:t.value.margins.right,"onUpdate:modelValue":E[8]||(E[8]=I=>t.value.margins.right=I),label:i(a)("Right"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"])]),c("button",{class:"btn ghost small",title:i(a)("Even out the margins to centre the grid of labels"),onClick:m},[y(O,{name:"center",size:14}),Y(" "+h(i(a)("Centre the grid on the page")),1)],8,oy)]),_:1},8,["title"]),y(Je,{title:i(a)("Spacing")},{default:be(()=>[c("div",iy,[y(Ae,{modelValue:t.value.gap.h,"onUpdate:modelValue":E[9]||(E[9]=I=>t.value.gap.h=I),label:i(a)("Horiz."),unit:"mm",step:.5,min:0,title:i(a)("Space between columns")},null,8,["modelValue","label","title"]),y(Ae,{modelValue:t.value.gap.v,"onUpdate:modelValue":E[10]||(E[10]=I=>t.value.gap.v=I),label:i(a)("Vert."),unit:"mm",step:.5,min:0,title:i(a)("Space between rows")},null,8,["modelValue","label","title"])])]),_:1},8,["title"]),y(Je,{title:i(a)("Grid")},{default:be(()=>[y(yn,{"model-value":t.value.force,"onUpdate:modelValue":f},{default:be(()=>[Y(h(i(a)("Force the number of columns and rows")),1)]),_:1},8,["model-value"]),c("div",ay,[y(Ae,{"model-value":t.value.force?t.value.cols:s.value.autoCols,label:i(a)("Cols"),step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":E[11]||(E[11]=I=>t.value.cols=I)},null,8,["model-value","label","disabled"]),y(Ae,{"model-value":t.value.force?t.value.rows:s.value.autoRows,label:i(a)("Rows"),step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":E[12]||(E[12]=I=>t.value.rows=I)},null,8,["model-value","label","disabled"])]),c("div",ry,[c("div",uy,[Y(h(s.value.cols)+" × "+h(s.value.rows)+" ",1),c("span",null,h(i(a)("= {n} labels per sheet",{n:s.value.perPage})),1)]),c("div",cy,h(q.value),1)]),s.value.overflowX||s.value.overflowY||s.value.outsidePaper?(b(),x("div",dy,[y(O,{name:"warning",size:14}),c("span",null,h(F.value)+" "+h(i(a)("Reduce the grid, the margins or the spacing.")),1)])):s.value.perPage?j("",!0):(b(),x("div",fy,[y(O,{name:"warning",size:14}),c("span",null,h(i(a)("No label fits in the usable area.")),1)]))]),_:1},8,["title"]),y(Je,{title:i(a)("Fill order")},{default:be(()=>[y(jt,{modelValue:t.value.fill,"onUpdate:modelValue":E[13]||(E[13]=I=>t.value.fill=I),options:p,stretch:""},null,8,["modelValue"]),c("div",py,[y(Ae,{modelValue:t.value.copies,"onUpdate:modelValue":E[14]||(E[14]=I=>t.value.copies=I),label:i(a)("Copies"),step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:i(a)("Number of labels per record")},null,8,["modelValue","label","disabled","title"]),y(Ae,{"model-value":t.value.start+1,label:i(a)("1st cell"),step:1,min:1,max:Math.max(1,s.value.perPage),decimals:0,title:i(a)("First free cell on a partly used sheet"),"onUpdate:modelValue":E[15]||(E[15]=I=>t.value.start=I-1)},null,8,["model-value","label","max","title"])]),c("p",my,h(i(a)("Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.")),1)]),_:1},8,["title"]),y(Je,{title:i(a)("Records ({n}/{total})",{n:r.value.length,total:i(He).length})},{default:be(()=>[c("div",hy,[c("button",{class:"btn ghost small",onClick:E[16]||(E[16]=I=>L(!0))},h(i(a)("Select all")),1),c("button",{class:"btn ghost small",onClick:E[17]||(E[17]=I=>L(!1))},h(i(a)("Select none")),1)]),c("ul",gy,[(b(!0),x(ne,null,ge(i(He),(I,V)=>(b(),x("li",{key:V},[c("label",vy,[c("input",{type:"checkbox",checked:r.value.includes(V),onChange:H=>w(V)},null,40,by),c("span",yy,h(V+1),1),c("span",{class:"rtxt",title:i(Bl)(I)},[I.ct_id?(b(),x("span",wy,h(I.ct_id),1)):j("",!0),c("span",xy,h(I.ct_id?`${I.op_nom} · ${I.mo_categorie}`:i(Bl)(I)),1)],8,_y)])]))),128))])]),_:1},8,["title"]),c("div",ky,[c("div",{class:"totals",innerHTML:K.value},null,8,Cy),c("button",{class:"btn primary",disabled:!o.value,onClick:E[18]||(E[18]=(...I)=>i(nl)&&i(nl)(...I))},[y(O,{name:"print",size:15}),Y(" "+h(i(a)("Print the sheet")),1)],8,Sy),c("p",My,h(i(a)("In the print dialog: 100% scale, no margins or headers.")),1)])]))}},Py=Ee(Ty,[["__scopeId","data-v-356aaba2"]]),Ey={class:"props"},Ay={class:"tabs",role:"tablist"},$y=["aria-selected","onClick"],Ly={key:0,class:"badge"},zy=["title"],Ry={class:"body scroll"},Oy={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:a("Element"),icon:"cursor"},{id:"label",label:a("Label"),icon:"label"},{id:"sheet",label:a("Sheet"),icon:"sheet"}],n=G(()=>k.ui.selected.length);return(s,l)=>(b(),x("aside",Ey,[c("nav",Ay,[(b(),x(ne,null,ge(t,o=>c("button",{key:o.id,role:"tab","aria-selected":i(k).ui.panelTab===o.id,class:fe({on:i(k).ui.panelTab===o.id}),onClick:r=>i(k).ui.panelTab=o.id},[y(O,{name:o.icon,size:14},null,8,["name"]),c("span",null,h(o.label),1),o.id==="element"&&n.value?(b(),x("span",Ly,h(n.value),1)):j("",!0)],10,$y)),64)),c("button",{class:"icon-btn sm close",title:i(a)("Collapse the panel"),onClick:l[0]||(l[0]=o=>i(k).ui.panelOpen=!1)},[y(O,{name:"chevronRight",size:14})],8,zy)]),c("div",Ry,[i(k).ui.panelTab==="element"?(b(),Te(I0,{key:0})):i(k).ui.panelTab==="label"?(b(),Te(ny,{key:1})):(b(),Te(Py,{key:2}))])]))}},Iy=Ee(Oy,[["__scopeId","data-v-2f1aa914"]]),Dy={class:"app"},Ny={key:0,class:"unknown"},By={class:"main"},Fy={class:"work"},Vy={class:"center"},qy=["title"],jy={__name:"EditorScreen",setup(e){const t=G(()=>ie?sp(k.template):[]);Sa(()=>!ni.value||window.confirm(a("The template has unsaved changes. Close anyway?"))),At(()=>Sa(null));const n=u=>{const d=u.target;return d&&(d.tagName==="INPUT"||d.tagName==="TEXTAREA"||d.tagName==="SELECT"||d.isContentEditable)},s=Z(null);function l(u){const d=u.ctrlKey||u.metaKey,p=u.key.length===1?u.key.toLowerCase():u.key;if(d&&p==="s"){s.value?.onKey(u);return}if(d&&p==="p"){u.preventDefault(),nl();return}if(n(u))return;if(d&&p==="z"){u.preventDefault(),u.shiftKey?Ul():ti();return}if(d&&p==="y"){u.preventDefault(),Ul();return}if(d&&(p==="0"||u.code==="Digit0"||u.code==="Numpad0")){u.preventDefault(),as.fit?.();return}if(d&&(p==="1"||u.code==="Digit1"||u.code==="Numpad1")){u.preventDefault(),as.actual?.();return}if(d&&(p==="="||p==="+"||u.code==="NumpadAdd")){u.preventDefault(),as.zoomIn?.();return}if(d&&(p==="-"||u.code==="NumpadSubtract")){u.preventDefault(),as.zoomOut?.();return}if(p===" "){u.preventDefault(),k.ui.spaceDown=!0;return}if(k.ui.view!=="label")return;if(d&&p==="d"){u.preventDefault(),Is();return}if(d&&p==="a"){u.preventDefault(),jp();return}if(p==="Delete"||p==="Backspace"){k.ui.selected.length&&(u.preventDefault(),Os());return}if(p==="Escape"){k.ui.selected=[];return}const f=u.shiftKey?5:.5,m={ArrowLeft:[-f,0],ArrowRight:[f,0],ArrowUp:[0,-f],ArrowDown:[0,f]};m[p]&&k.ui.selected.length&&(u.preventDefault(),Gp(...m[p]))}function o(u){u.key===" "&&(k.ui.spaceDown=!1)}function r(){k.ui.spaceDown=!1}return Lt(()=>{window.addEventListener("keydown",l),window.addEventListener("keyup",o),window.addEventListener("blur",r)}),At(()=>{window.removeEventListener("keydown",l),window.removeEventListener("keyup",o),window.removeEventListener("blur",r)}),Ze(()=>k.ui.selected.length,(u,d)=>{u&&!d&&k.ui.view==="label"&&(k.ui.panelTab="element")}),(u,d)=>(b(),x("div",Dy,[y(hv,{ref_key:"toolbar",ref:s},null,512),t.value.length?(b(),x("div",Ny,[y(O,{name:"warning",size:14}),Y(" "+h(i(a)("Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.",{list:t.value.join(", ")})),1)])):j("",!0),c("div",By,[y(Jv),c("div",Fy,[c("div",Vy,[i(k).ui.view==="label"?(b(),Te(T1,{key:0})):(b(),Te(q1,{key:1}))]),i(k).ui.panelOpen?(b(),Te(Iy,{key:0})):(b(),x("button",{key:1,class:"reopen",title:i(a)("Show properties"),onClick:d[0]||(d[0]=p=>i(k).ui.panelOpen=!0)},[y(O,{name:"chevronLeft",size:14}),c("span",null,h(i(a)("Properties")),1)],8,qy))])])]))}},Uy=Ee(jy,[["__scopeId","data-v-7dd52cf4"]]),Hy={class:"pscreen"},Ky={class:"ctxbar"},Wy=["title"],Gy={class:"ctitle"},Qy={class:"ccount"},Jy=["title"],Yy={class:"scroll"},Xy={key:0,class:"wrap"},Zy={class:"head"},e_={key:0,class:"note warn"},t_={key:1,class:"empty"},n_={key:0},s_={key:1},l_={key:1,class:"wrap step2"},o_={class:"preview"},i_={class:"side"},a_={class:"model"},r_={class:"mthumb"},u_={class:"mname"},c_={class:"msub"},d_={class:"field"},f_={class:"flabel"},p_={class:"stepper"},m_=["disabled","title"],h_=["disabled","title"],g_={key:0,class:"field col"},v_={class:"flabel"},b_={class:"field col"},y_={class:"hint"},__=["title","onClick"],w_=["innerHTML"],x_={key:1,class:"note warn"},k_={key:2,class:"note warn"},C_={class:"grow"},S_={key:3,class:"note"},M_={key:4,class:"note warn"},T_={class:"summary"},P_=["disabled"],E_=["disabled"],A_=["disabled"],$_={key:6,class:"note warn"},L_={class:"grow"},z_=["href"],R_={class:"hint center"},Ha="labelstudio.print.last",O_={__name:"PrintScreen",setup(e){const t=Z(null),n=G(()=>Ne.templateId&&Ne.templateId!=="fichier"?Ye(Ne.templateId):null),s=G(()=>(Ne.templateId==="fichier"?t.value:n.value?.template)||null),l=G(()=>Ne.templateId==="fichier"?"file":n.value?.scope),{ctx:o,recs:r,otherType:u,shownCount:d,copies:p,started:f,start:m,paper:w,blockedUrl:L,sheet:F,layout:q,totalPages:K,total:B,busy:E,busyLabel:I,run:V,canCancel:H,cancel:C,cancelling:g,goBack:M,nLabels:T,nSheets:U,nRecords:oe}=Ju({template:s,entry:n,fromFile:G(()=>l.value==="file"),device:"desktop",resetCopies:!0,failMessage:a("Printing failed"),where:"PrintScreen.print"});function J(ae){ae.id&&Ye(ae.id)?(localStorage.setItem(Ha,ae.id),nn("print",ae.id)):(t.value=ae,nn("print","fichier"))}const ee=G(()=>Ii.map(ae=>({value:ae.id,label:ae.id}))),ye=ae=>On({...s.value.sheet,paper:ae},s.value.label).perPage>0,Le=()=>V(!1),we=()=>V(!0),xe=G(()=>wu(K.value)==="browser"),pe=ae=>{(ae.ctrlKey||ae.metaKey)&&ae.key.toLowerCase()==="p"&&s.value&&(ae.preventDefault(),Le())};Lt(()=>window.addEventListener("keydown",pe)),At(()=>window.removeEventListener("keydown",pe));function at(){xs(s.value,{asNew:l.value==="file"}),nn("editor")}async function je(){await Ku(o.value.table||null),nn("editor")}const re=localStorage.getItem(Ha),Ue=G(()=>!Ve.items.some(ae=>!ie||!ae.table||!o.value.table||ae.table===o.value.table)),zt=G(()=>Object.keys(o.value.types||{}).join(", ")),Rt=G(()=>o.value.kind==="set"?tt("Choose a label template for the {n} record of the set.","Choose a label template for the {n} records of the set.",d.value):tt("Choose a label template for the {n} result of the search.","Choose a label template for the {n} results of the search.",d.value)),Pe=G(()=>tt("Printing starts at cell {cell} ({n} cell left blank).","Printing starts at cell {cell} ({n} cells left blank).",m.value,{cell:`<strong>${m.value+1}</strong>`}));return(ae,te)=>(b(),x("div",Hy,[c("div",Ky,[c("button",{class:"back",title:i(ie)?i(o).back:i(a)("{label} (simulation)",{label:i(o).back}),onClick:te[0]||(te[0]=(...he)=>i(M)&&i(M)(...he))},[y(O,{name:"arrowLeft",size:15}),Y(h(i(o).back),1)],8,Wy),te[13]||(te[13]=c("span",{class:"vsep"},null,-1)),c("span",{class:fe(["kind",i(o).kind])},[y(O,{name:i(o).kind==="set"?"layers":"search",size:13},null,8,["name"]),Y(h(i(o).kindLabel),1)],2),c("span",Gy,h(i(o).title),1),c("span",Qy,"· "+h(i(oe)(i(d))),1),te[14]||(te[14]=c("span",{class:"spacer"},null,-1)),i(ls)()?(b(),x("button",{key:0,class:"link",title:i(a)("Create or edit label templates"),onClick:te[1]||(te[1]=he=>i(nn)("editor"))},[y(O,{name:"edit",size:14}),Y(h(i(a)("Template editor")),1)],8,Jy)):j("",!0),y(Zu)]),c("main",Yy,[s.value?(b(),x("div",l_,[c("div",o_,[y(Yu,{template:s.value,sheet:i(F),records:i(r),pickable:i(f),onStart:te[2]||(te[2]=he=>m.value=he)},null,8,["template","sheet","records","pickable"])]),c("aside",i_,[c("button",{class:"change",onClick:te[3]||(te[3]=he=>i(nn)("print"))},[y(O,{name:"chevronLeft",size:14}),Y(h(i(a)("Change template")),1)]),c("div",a_,[c("div",r_,[y(sl,{template:s.value,record:i(r)[0],"max-w":250,"max-h":120},null,8,["template","record"])]),c("div",u_,[Y(h(s.value.name)+" ",1),c("span",{class:fe(["badge","b-"+l.value])},h(i(Zn)[l.value]?.badge),3)]),c("div",c_,h(i(a)("Label {w} × {h} mm · {n} per {paper} sheet",{w:i(We)(s.value.label.width,1),h:i(We)(s.value.label.height,1),n:i(q).perPage,paper:i(F).paper})),1)]),c("div",d_,[c("span",f_,h(i(a)("Copies per record")),1),c("div",p_,[c("button",{disabled:i(p)<=1,title:i(a)("Fewer copies"),onClick:te[4]||(te[4]=he=>p.value--)},[y(O,{name:"minus",size:15})],8,m_),Me(c("input",{"onUpdate:modelValue":te[5]||(te[5]=he=>Xe(p)?p.value=he:null),inputmode:"numeric",onChange:te[6]||(te[6]=he=>p.value=Math.min(99,Math.max(1,Math.round(i(p))||1)))},null,544),[[$t,i(p),void 0,{number:!0}]]),c("button",{disabled:i(p)>=99,title:i(a)("More copies"),onClick:te[7]||(te[7]=he=>p.value++)},[y(O,{name:"plus",size:15})],8,h_)])]),s.value.sheet.allowPaperChange?(b(),x("div",g_,[c("span",v_,h(i(a)("Paper")),1),y(jt,{modelValue:i(w),"onUpdate:modelValue":te[8]||(te[8]=he=>Xe(w)?w.value=he:null),options:ee.value.filter(he=>ye(he.value)),stretch:""},null,8,["modelValue","options"])])):j("",!0),c("div",b_,[y(yn,{modelValue:i(f),"onUpdate:modelValue":te[9]||(te[9]=he=>Xe(f)?f.value=he:null)},{default:be(()=>[Y(h(i(a)("My sheet is already partly used")),1)]),_:1},8,["modelValue"]),i(f)?(b(),x(ne,{key:0},[c("p",y_,h(i(a)("Click the first free cell, here or on the preview.")),1),c("div",{class:"mini",style:Re({gridTemplateColumns:`repeat(${i(q).cols}, 1fr)`,aspectRatio:`${i(q).paper.w} / ${i(q).paper.h}`})},[(b(!0),x(ne,null,ge(i(q).perPage,he=>(b(),x("button",{key:he,class:fe({used:he-1<i(m),first:he-1===i(m)}),title:i(a)("Cell {n}",{n:he}),onClick:vt=>m.value=he-1},null,10,__))),128))],4),c("p",{class:"hint",innerHTML:Pe.value},null,8,w_)],64)):j("",!0)]),i(q).perPage?j("",!0):(b(),x("div",x_,[y(O,{name:"warning",size:15}),c("span",null,h(i(a)("This template does not fit on this paper.")),1)])),i(le).recordsError?(b(),x("div",k_,[y(O,{name:"warning",size:15}),c("span",C_,[Y(h(i(a)("The records could not be read: {message}",{message:i(le).recordsError.message}))+" ",1),c("button",{class:"link small",onClick:te[10]||(te[10]=he=>i(Ei)(s.value))},h(i(a)("Retry")),1)])])):j("",!0),i(le).loading?(b(),x("div",S_,[y(O,{name:"clock",size:15}),c("span",null,h(i(a)("Reading records… {done} / {total}",{done:i(le).progress,total:i(le).ids.length})),1)])):j("",!0),i(u)?(b(),x("div",M_,[y(O,{name:"warning",size:15}),c("span",null,h(i(tt)("{n} record of another type will not be printed.","{n} records of another type will not be printed.",i(u))),1)])):j("",!0),c("div",T_,[c("strong",null,h(i(T)(i(B))),1),Y(" "+h(i(a)("on {sheets} of {paper}",{sheets:i(U)(i(K)),paper:i(F).paper})),1)]),c("button",{class:"btn primary big",disabled:!i(B)||!!i(E)||i(le).loading||!!i(le).recordsError,onClick:Le},[y(O,{name:"print",size:18}),Y(h(i(E)==="print"?i(I):i(a)("Print")),1)],8,P_),c("button",{class:"btn big2",disabled:!i(B)||!!i(E)||i(le).loading||!!i(le).recordsError,onClick:we},[y(O,{name:"download",size:16}),Y(h(i(E)==="pdf"?i(I):i(a)("Download the PDF")),1)],8,E_),i(H)?(b(),x("button",{key:5,class:"btn ghost big2",disabled:i(g),onClick:te[11]||(te[11]=(...he)=>i(C)&&i(C)(...he))},[y(O,{name:"close",size:15}),Y(h(i(g)?i(a)("Cancelling…"):i(a)("Cancel printing")),1)],8,A_)):j("",!0),i(L)?(b(),x("div",$_,[y(O,{name:"warning",size:15}),c("span",L_,[Y(h(i(a)("The browser blocked the new tab."))+" ",1),c("a",{href:i(L),target:"_blank",rel:"noopener",onClick:te[12]||(te[12]=he=>L.value=null)},h(i(a)("Open the PDF")),9,z_)])])):j("",!0),c("p",R_,h(xe.value?i(a)("When printing: 100% scale, no margins."):i(a)("The PDF opens in a new tab: print it at 100%, without fit-to-page.")),1),i(ls)()?(b(),x("button",{key:7,class:"link small",onClick:at},[y(O,{name:"edit",size:13}),Y(h(i(a)("Edit this template")),1)])):j("",!0)])])):(b(),x("div",Xy,[c("header",Zy,[c("h1",null,h(i(a)("Print labels")),1),c("p",null,h(Rt.value)+" "+h(i(a)("The preview shows the first record.")),1)]),i(Ne).templateId&&i(Ve).ready?(b(),x("div",e_,[y(O,{name:"warning",size:15}),c("span",null,h(i(a)("This template no longer exists. Choose another one.")),1)])):j("",!0),i(Ve).ready&&Ue.value?(b(),x("div",t_,[y(O,{name:"label",size:28}),c("h2",null,h(zt.value?i(a)("No label template for records of type {types}.",{types:zt.value}):i(a)("No label template for the records of this table.")),1),i(ls)()?(b(),x("p",n_,h(i(a)("Create a first template in the editor.")),1)):(b(),x("p",s_,h(i(a)("Ask a labelStudio administrator to create a template or to share one with you.")),1)),i(ls)()?(b(),x("button",{key:2,class:"btn primary",onClick:je},[y(O,{name:"plus",size:15}),Y(h(i(a)("Create a template")),1)])):j("",!0)])):j("",!0),i(Ve).ready?(b(),Te(Xu,{key:2,"can-create":i(ls)(),record:i(r)[0],"selected-id":i(re),"pick-label":i(a)("Use"),onPick:J,onCreate:je},null,8,["can-create","record","selected-id","pick-label"])):j("",!0)]))])]))}},I_=Ee(O_,[["__scopeId","data-v-b0992db4"]]),D_={class:"install"},N_={class:"bar"},B_={class:"brand"},F_={class:"title"},V_={key:0,class:"note"},q_={key:1},j_={key:0},U_={key:1},H_={class:"list"},K_=["disabled"],W_={key:0},G_={key:0,class:"hist"},Q_={class:"kv"},J_={key:0},Y_={key:0},X_={key:1},Z_={key:0},ew={key:1},tw=["innerHTML"],nw={class:"field"},sw=["disabled"],lw={key:0,class:"note ok"},ow={key:1,class:"note warn"},iw={__name:"InstallScreen",setup(e){const n=Z(ie?Ke:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),s=G(()=>n.value.schema||{}),l=G(()=>n.value.engine||{}),o=G(()=>!!(n.value.rights||{}).configure),r=G(()=>["absent","error","outdated"].includes(s.value.state)),u=Z(""),d=Z(""),p=Z(""),f=Z("");async function m(){if(!ie)return;const{data:I}=await Fe.get("Status");n.value={...Ke,...I},Object.assign(Ke,I),Nt.schema=I.schema.state,Nt.engine=I.engine.state}async function w(){u.value="migrate",p.value="",d.value="";try{ie&&await Fe.post("Migrate",{target:s.value.latest}),await m(),d.value=s.value.state==="ok"?a("Tables installed and up to date."):""}catch(I){p.value=I.message}finally{u.value=""}}async function L(){u.value="engine",p.value="",d.value="";try{if(ie){f.value.trim()&&await Fe.post("SettingsSave",{wkhtmltopdfPath:f.value.trim()});const{data:I}=await Fe.post("EngineCheck",{});n.value={...n.value,engine:I},Nt.engine=I.state,await m()}d.value=l.value.state==="ok"?a("The PDF engine works."):""}catch(I){p.value=I.message}finally{u.value=""}}const F=G(()=>!r.value&&l.value.state==="ok"),q={ok:a("in service"),missing:a("not found"),misconfigured:a("misconfigured"),unsupported:a("unsupported version"),failing:a("failing its test run")},K={setting:a("wkhtmltopdfPath setting"),providence:a("Providence external_applications.conf"),path:a("server PATH")},B=I=>I?new Date(I).toLocaleString(ru):"",E=a("labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.",{command:"<code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code>"});return(I,V)=>(b(),x("div",D_,[c("header",N_,[c("span",B_,[y(O,{name:"label",size:18}),V[3]||(V[3]=Y("labelStudio",-1))]),c("span",F_,h(i(a)("Installation")),1),V[4]||(V[4]=c("span",{class:"spacer"},null,-1)),F.value?(b(),x("button",{key:0,class:"link",onClick:V[0]||(V[0]=H=>i(nn)("print"))},[y(O,{name:"print",size:14}),Y(h(i(a)("Print labels")),1)])):j("",!0),c("button",{class:"link",onClick:V[1]||(V[1]=H=>i(rl)())},[y(O,{name:"close",size:14}),Y(h(i(a)("Close")),1)])]),c("main",null,[i(ie)?j("",!0):(b(),x("p",V_,[y(O,{name:"flask",size:15}),c("span",null,h(i(a)("Demo: simulated state, no action is sent to the server.")),1)])),o.value?(b(),x(ne,{key:2},[c("section",null,[c("h2",null,h(i(a)("labelStudio tables")),1),r.value?(b(),x(ne,{key:0},[c("h1",null,h(s.value.state==="outdated"?i(a)("Update labelStudio"):i(a)("Install labelStudio")),1),c("ul",H_,[(b(!0),x(ne,null,ge(s.value.pending||[],H=>(b(),x("li",{key:"m"+H.version},h(i(a)("Migration {n} · {name}",{n:String(H.version).padStart(3,"0"),name:H.name})),1))),128)),(b(!0),x(ne,null,ge(s.value.missingTables||[],H=>(b(),x("li",{key:"t"+H},h(i(a)("Table to create: {name}",{name:H})),1))),128))]),c("button",{class:"btn primary",disabled:!!u.value,onClick:w},[y(O,{name:"check",size:15}),Y(h(u.value==="migrate"?i(a)("Installing…"):s.value.state==="outdated"?i(a)("Update"):i(a)("Install")),1)],8,K_)],64)):(b(),x(ne,{key:1},[c("p",null,[Y(h(i(a)("Schema version:"))+" ",1),c("strong",null,h(s.value.version),1),s.value.state==="newer"?(b(),x("span",W_,h(" "+i(a)("(newer than plugin {version}: template editing disabled)",{version:n.value.pluginVersion})),1)):j("",!0),V[6]||(V[6]=Y(".",-1))]),(s.value.history||[]).length?(b(),x("table",G_,[c("tr",null,[c("th",null,h(i(a)("No.")),1),c("th",null,h(i(a)("Migration")),1),c("th",null,h(i(a)("Applied on")),1),c("th",null,h(i(a)("By")),1)]),(b(!0),x(ne,null,ge(s.value.history,H=>(b(),x("tr",{key:H.version},[c("td",null,h(String(H.version).padStart(3,"0")),1),c("td",null,h(H.name),1),c("td",null,h(B(H.appliedOn)),1),c("td",null,h(H.appliedBy),1)]))),128))])):j("",!0)],64))]),c("section",null,[c("h2",null,h(i(a)("PDF engine")),1),c("dl",Q_,[c("dt",null,h(i(a)("State")),1),c("dd",{class:fe(l.value.state==="ok"?"ok":"ko")},h(q[l.value.state]||l.value.state),3),c("dt",null,h(i(a)("Program")),1),c("dd",null,[Y(h(l.value.path||"—"),1),l.value.source?(b(),x("span",J_," ("+h(K[l.value.source])+")",1)):j("",!0)]),c("dt",null,h(i(a)("Version")),1),c("dd",null,[Y(h(l.value.version||"—"),1),l.value.patchedQt===!0?(b(),x("span",Y_,h(" "+i(a)("with patched Qt")),1)):l.value.patchedQt===!1?(b(),x("span",X_,h(" "+i(a)("without patched Qt")),1)):j("",!0)]),l.value.reason?(b(),x("dt",Z_,h(i(a)("Reason")),1)):j("",!0),l.value.reason?(b(),x("dd",ew,h(l.value.reason),1)):j("",!0)]),l.value.state!=="ok"?(b(),x(ne,{key:0},[c("p",{class:"msg",innerHTML:i(E)},null,8,tw),c("label",nw,[Y(h(i(a)("Path to wkhtmltopdf (wkhtmltopdfPath)"))+" ",1),Me(c("input",{"onUpdate:modelValue":V[2]||(V[2]=H=>f.value=H),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[$t,f.value]])])],64)):j("",!0),c("button",{class:"btn",disabled:!!u.value,onClick:L},[y(O,{name:"refresh",size:15}),Y(h(u.value==="engine"?i(a)("Checking…"):i(a)("Check again")),1)],8,sw)]),d.value?(b(),x("p",lw,[y(O,{name:"check",size:15}),c("span",null,h(d.value),1)])):j("",!0),p.value?(b(),x("p",ow,[y(O,{name:"warning",size:15}),c("span",null,h(p.value),1)])):j("",!0)],64)):(b(),x("section",q_,[V[5]||(V[5]=c("h1",null,"labelStudio",-1)),r.value?(b(),x("p",j_,h(i(a)("labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.")),1)):l.value.state!=="ok"?(b(),x("p",U_,h(i(a)("Label printing is not available on this server. Contact the CollectiveAccess administrator.")),1)):j("",!0)]))])]))}},aw=Ee(iw,[["__scopeId","data-v-7f49d864"]]),rw={class:"config"},uw={class:"bar"},cw={class:"brand"},dw={class:"title"},fw={key:0,class:"note"},pw={key:1,class:"note warn start-error"},mw={class:"filters"},hw=["value"],gw={value:""},vw=["value"],bw=["placeholder"],yw={class:"count"},_w={class:"hint"},ww={class:"hint"},xw={key:0,class:"hint"},kw={key:1,class:"note warn fields-error"},Cw=["data-group","onDragover","onDrop"],Sw={class:"ghead"},Mw=["value","title","onChange"],Tw={class:"gcount"},Pw=["onClick"],Ew=["onClick"],Aw=["title","disabled","onClick"],$w=["title","disabled","onClick"],Lw=["title","onClick"],zw=["data-field","onDragover","onDrop"],Rw=["onUpdate:modelValue","title"],Ow=["onUpdate:modelValue"],Iw=["title"],Dw={key:0,class:"src"},Nw=["title","aria-label","onDragstart","onKeydown"],Bw={key:0,class:"empty"},Fw={class:"addg"},Vw={class:"opt"},qw={class:"opt"},jw={class:"opt"},Uw={class:"opt"},Hw={class:"actions"},Kw=["disabled"],Ww={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let v=0;return io.flatMap(S=>S.fields.filter(P=>!P.kind).map(P=>({key:"t_"+P.key,label:P.label,group:S.label,kind:"template",template:"demo:"+P.key,enabled:!/poids|volume|classe/.test(P.key),rank:v++,source:"default",typeCode:null})))}const s=Z([]),l=Z(Ne.templateId||"ca_objects"),o=Z(""),r=Z([]);let u=0;const d=G(()=>r.value.flatMap(v=>v.fields));function p(v){const S=r.value.filter(D=>!D.fields.length),P=new Map;for(const D of[...v].sort((z,W)=>z.rank-W.rank)){const z=D.group||a("Record");P.has(z)||P.set(z,[]),P.get(z).push(D)}r.value=[...P.entries()].map(([D,z])=>({id:++u,name:D,fields:z}));for(const D of S)P.has(D.name)||r.value.push(D)}const f=Z(!1),m=Z(!1),w=Z(!1),L=Z(!1),F=Z(null),q=Z(!ie),K=G(()=>!f.value&&(m.value&&L.value||w.value&&q.value)),B=Z(""),E=Z({singlePageEngine:"server",openMode:"iframe"});async function I(){s.value=ie?(await Fe.get("Tables")).data:t,s.value.some(v=>v.table===l.value)||(l.value=s.value[0]?.table||"ca_objects")}let V=0;async function H(){const v=++V;f.value=!0,L.value=!1,F.value=null,r.value=[];try{const S=ie?(await Fe.get("Fields",{table:l.value,type:o.value||null,mode:"config"})).data.fields:n();if(v!==V)return;p(S),m.value=!1,L.value=!0}catch(S){if(v!==V)return;F.value=S,Be(S.message,"error")}finally{v===V&&(f.value=!1)}}async function C(){ie&&(E.value=(await Fe.get("Settings")).data,q.value=!0)}let g=!1;const M=Z(null);async function T(){M.value=null;try{g||(await I(),g=!0,await H()),q.value||await C()}catch(v){M.value=v,Be(v.message,"error")}}Lt(T);let U=!1;Ze([l,o],([v],[S,P])=>{if(U){U=!1;return}if(m.value){if(!confirm(a("The changes to the fields have not been saved. Discard them?"))){U=!0,l.value=S,o.value=P;return}m.value=!1}v!==S&&o.value&&(U=!0,o.value=""),H(),Ne.templateId!==l.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${l.value}`)});const oe=G(()=>s.value.find(v=>v.table===l.value)?.types||[]),J=v=>!B.value||Pn(v.label+" "+v.key).includes(Pn(B.value)),ee=v=>v.fields.filter(J),ye=G(()=>d.value.filter(v=>v.enabled).length);function Le(v,S){for(const P of v)P.enabled=S;m.value=!0}function we(){const v=new Set(r.value.map(P=>P.name)),S={id:++u,name:Mu(a("New group"),v,(P,D)=>`${P} ${D}`),fields:[]};r.value.push(S),Jn(()=>{const P=document.querySelector(`[data-group="${S.id}"] .gname`);P&&(P.focus(),P.select())})}function xe(v,S){const P=String(S).trim().slice(0,100);if(!P||P===v.name)return;const D=r.value.find(z=>z!==v&&z.name===P);if(D){D.fields.push(...v.fields),r.value.splice(r.value.indexOf(v),1);for(const z of D.fields)z.group=P}else{v.name=P;for(const z of v.fields)z.group=P}m.value=!0}function pe(v,S){const P=r.value.indexOf(v),D=P+S;D<0||D>=r.value.length||(r.value.splice(P,1),r.value.splice(D,0,v),m.value=!0)}function at(v){v.fields.length||r.value.splice(r.value.indexOf(v),1)}const je=Z(null),re=Z(null);function Ue(v,S,P=null,D="after"){if(P===v)return;const z=r.value.find(Q=>Q.fields.includes(v));z&&z.fields.splice(z.fields.indexOf(v),1);const W=P?S.fields.indexOf(P)+(D==="after"?1:0):S.fields.length;S.fields.splice(W,0,v),v.group=S.name,m.value=!0}function zt(v,S){je.value=S,v.dataTransfer.effectAllowed="move",v.dataTransfer.setData("text/plain",S.key);const P=v.currentTarget.closest(".row");P&&v.dataTransfer.setDragImage(P,12,12)}function Rt(){je.value=null,re.value=null}function Pe(v){const S=v.currentTarget.getBoundingClientRect();return v.clientY<S.top+S.height/2?"before":"after"}function ae(v,S){je.value&&(v.preventDefault(),v.stopPropagation(),re.value={key:S.key,pos:Pe(v)})}function te(v,S,P){je.value&&(v.preventDefault(),v.stopPropagation(),Ue(je.value,S,P,Pe(v)),Rt())}function he(v,S){je.value&&(v.preventDefault(),re.value={group:S.id})}function vt(v,S){je.value&&(v.preventDefault(),Ue(je.value,S),Rt())}function un(v,S){const P=r.value.findIndex(Q=>Q.fields.includes(v)),D=r.value[P],z=D.fields.indexOf(v),W=z+S;if(W>=0&&W<D.fields.length)D.fields.splice(z,1),D.fields.splice(W,0,v),m.value=!0;else{const Q=r.value[P+S];if(!Q)return;D.fields.splice(z,1),S<0?Q.fields.push(v):Q.fields.unshift(v),v.group=Q.name,m.value=!0}Jn(()=>{const Q=document.querySelector(`[data-field="${CSS.escape(v.key)}"] .grip`);Q&&Q.focus()})}async function _(){if(!K.value)return;const v=V,S=m.value&&L.value,P=w.value&&q.value;try{if(ie&&S){const D={table:l.value,type:o.value||null,fields:r.value.flatMap(W=>W.fields.map(Q=>({f:Q,group:W.name}))).map(({f:W,group:Q},$)=>({key:W.key,enabled:W.enabled,rank:$,label:W.label,group:Q,definition:W.source==="custom"?W.kind==="bundle"?{kind:"bundle",bundle:W.bundle}:{kind:"template",template:W.template,options:W.options}:null}))},z=(await Fe.post("FieldsSave",D)).data.fields;v===V&&p(z)}ie&&P&&await Fe.post("SettingsSave",{singlePageEngine:E.value.singlePageEngine,openMode:E.value.openMode}),S&&v===V&&(m.value=!1),P&&(w.value=!1),Be(a(ie?"Configuration saved":"Demo: nothing is saved"))}catch(D){Be(D.message,"error")}}return(v,S)=>(b(),x("div",rw,[c("header",uw,[c("span",cw,[y(O,{name:"label",size:18}),S[17]||(S[17]=Y("labelStudio",-1))]),c("span",dw,h(i(a)("Configuration")),1),S[18]||(S[18]=c("span",{class:"spacer"},null,-1)),c("button",{class:"link",onClick:S[0]||(S[0]=P=>i(nn)("install"))},[y(O,{name:"shield",size:14}),Y(h(i(a)("Installation")),1)]),c("button",{class:"link",onClick:S[1]||(S[1]=P=>i(nn)("print"))},[y(O,{name:"print",size:14}),Y(h(i(a)("Print labels")),1)]),c("button",{class:"link",onClick:S[2]||(S[2]=P=>i(rl)())},[y(O,{name:"close",size:14}),Y(h(i(a)("Close")),1)])]),c("main",null,[i(ie)?j("",!0):(b(),x("p",fw,[y(O,{name:"flask",size:15}),c("span",null,h(i(a)("Demo: simulated catalogue (the real catalogue is computed by the plugin).")),1)])),M.value?(b(),x("p",pw,[y(O,{name:"warning",size:15}),c("span",null,h(i(a)("The configuration could not be read: {message}",{message:M.value.message})),1),c("button",{class:"btn small",onClick:T},h(i(a)("Retry")),1)])):j("",!0),c("section",null,[c("h1",null,h(i(a)("Fields offered in the editor")),1),c("div",mw,[c("label",null,[Y(h(i(a)("Table"))+" ",1),Me(c("select",{"onUpdate:modelValue":S[3]||(S[3]=P=>l.value=P),class:"select"},[(b(!0),x(ne,null,ge(s.value,P=>(b(),x("option",{key:P.table,value:P.table},h(P.name),9,hw))),128))],512),[[ln,l.value]])]),c("label",null,[Y(h(i(a)("Type"))+" ",1),Me(c("select",{"onUpdate:modelValue":S[4]||(S[4]=P=>o.value=P),class:"select"},[c("option",gw,h(i(a)("All types")),1),(b(!0),x(ne,null,ge(oe.value,P=>(b(),x("option",{key:P.code,value:P.code},h(P.name),9,vw))),128))],512),[[ln,o.value]])]),Me(c("input",{"onUpdate:modelValue":S[5]||(S[5]=P=>B.value=P),class:"input search",type:"search",placeholder:i(a)("Search for a field")},null,8,bw),[[$t,B.value]]),c("span",yw,h(i(a)("{n} / {total} fields offered",{n:ye.value,total:d.value.length})),1)]),c("p",_w,h(i(a)("The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.")),1),c("p",ww,h(i(a)("The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.")),1),f.value?(b(),x("div",xw,h(i(a)("Loading…")),1)):F.value?(b(),x("p",kw,[y(O,{name:"warning",size:15}),c("span",null,h(i(a)("The fields could not be read: {message}",{message:F.value.message})),1),c("button",{class:"btn small",onClick:H},h(i(a)("Retry")),1)])):j("",!0),(b(!0),x(ne,null,ge(r.value,(P,D)=>Me((b(),x("div",{key:P.id,class:fe(["group",{target:re.value&&re.value.group===P.id}]),"data-group":P.id,onDragover:z=>he(z,P),onDrop:z=>vt(z,P)},[c("div",Sw,[c("input",{class:"input gname",type:"text",maxlength:"100",value:P.name,title:i(a)("Group name"),onChange:z=>{xe(P,z.target.value),z.target.value=P.name},onKeydown:S[6]||(S[6]=Dt(z=>z.target.blur(),["enter"]))},null,40,Mw),c("span",Tw,h(P.fields.length),1),S[19]||(S[19]=c("span",{class:"spacer"},null,-1)),c("button",{class:"link small",onClick:z=>Le(ee(P),!0)},h(i(a)("Check all")),9,Pw),c("button",{class:"link small",onClick:z=>Le(ee(P),!1)},h(i(a)("Uncheck all")),9,Ew),c("button",{class:"icon-btn sm",title:i(a)("Move group up"),disabled:D===0,onClick:z=>pe(P,-1)},[y(O,{name:"chevronUp",size:13})],8,Aw),c("button",{class:"icon-btn sm",title:i(a)("Move group down"),disabled:D===r.value.length-1,onClick:z=>pe(P,1)},[y(O,{name:"chevronDown",size:13})],8,$w),P.fields.length?j("",!0):(b(),x("button",{key:0,class:"icon-btn sm",title:i(a)("Remove this empty group"),onClick:z=>at(P)},[y(O,{name:"close",size:13})],8,Lw))]),(b(!0),x(ne,null,ge(ee(P),z=>(b(),x("div",{key:z.key,class:fe(["row",{off:!z.enabled,dragging:je.value===z,before:re.value&&re.value.key===z.key&&re.value.pos==="before",after:re.value&&re.value.key===z.key&&re.value.pos==="after"}]),"data-field":z.key,onDragover:W=>ae(W,z),onDrop:W=>te(W,P,z)},[Me(c("input",{"onUpdate:modelValue":W=>z.enabled=W,type:"checkbox",title:z.enabled?i(a)("Offered in the editor"):i(a)("Hidden in the editor"),onChange:S[7]||(S[7]=W=>m.value=!0)},null,40,Rw),[[Df,z.enabled]]),Me(c("input",{"onUpdate:modelValue":W=>z.label=W,class:"input lbl",type:"text",maxlength:"255",onInput:S[8]||(S[8]=W=>m.value=!0)},null,40,Ow),[[$t,z.label]]),c("code",{class:"key",title:z.kind==="template"?z.template:z.bundle},h(z.key),9,Iw),z.source==="custom"?(b(),x("span",Dw,h(i(a)("added")),1)):j("",!0),c("button",{class:"grip",type:"button",draggable:"true",title:i(a)("Drag to move (or up and down arrows)"),"aria-label":i(a)("Move the field"),onDragstart:W=>zt(W,z),onDragend:Rt,onKeydown:[Dt(_t(W=>un(z,-1),["prevent"]),["up"]),Dt(_t(W=>un(z,1),["prevent"]),["down"])]},[y(O,{name:"grip",size:15})],40,Nw)],42,zw))),128)),P.fields.length?j("",!0):(b(),x("p",Bw,h(i(a)("Empty group: drag fields here.")),1))],42,Cw)),[[oo,!B.value||ee(P).length]])),128)),c("div",Fw,[c("button",{class:"btn ghost small",onClick:we},[y(O,{name:"plus",size:13}),Y(h(i(a)("Add a group")),1)])])]),c("section",null,[c("h2",null,h(i(a)("Settings")),1),c("label",Vw,[Me(c("input",{"onUpdate:modelValue":S[9]||(S[9]=P=>E.value.singlePageEngine=P),type:"radio",value:"server",onChange:S[10]||(S[10]=P=>w.value=!0)},null,544),[[Rs,E.value.singlePageEngine]]),Y(" "+h(i(a)("Every print job produces a PDF on the server (recommended)")),1)]),c("label",qw,[Me(c("input",{"onUpdate:modelValue":S[11]||(S[11]=P=>E.value.singlePageEngine=P),type:"radio",value:"browser",onChange:S[12]||(S[12]=P=>w.value=!0)},null,544),[[Rs,E.value.singlePageEngine]]),Y(" "+h(i(a)("A single sheet is printed by the browser")),1)]),c("label",jw,[Me(c("input",{"onUpdate:modelValue":S[13]||(S[13]=P=>E.value.openMode=P),type:"radio",value:"iframe",onChange:S[14]||(S[14]=P=>w.value=!0)},null,544),[[Rs,E.value.openMode]]),Y(" "+h(i(a)("Open labelStudio on top of the CollectiveAccess page")),1)]),c("label",Uw,[Me(c("input",{"onUpdate:modelValue":S[15]||(S[15]=P=>E.value.openMode=P),type:"radio",value:"tab",onChange:S[16]||(S[16]=P=>w.value=!0)},null,544),[[Rs,E.value.openMode]]),Y(" "+h(i(a)("Open labelStudio in a new tab")),1)])]),c("div",Hw,[c("button",{class:"btn primary",disabled:!K.value,onClick:_},[y(O,{name:"save",size:15}),Y(h(i(a)("Save")),1)],8,Kw)])])]))}},Gw=Ee(Ww,[["__scopeId","data-v-417d5822"]]),Qw={key:0,class:"newer"},Jw={key:3,class:"boot"},Yw={key:4,class:"boot err"},Xw={key:5,class:"boot err"},Zw=["href"],e2={__name:"App",setup(e){const t=G(()=>!ie||le.ready),n=G(()=>["ok","newer"].includes(Nt.schema)&&Nt.engine==="ok"),s=Z(!1),l=Z(null);async function o(){if(l.value=null,!(ie&&(!s.value||le.error)&&(le.error=null,le.ready=!1,await Op(),le.error))){s.value=!0;try{await Xp(ie?le.table:null)}catch(u){console.error(u);const d=u instanceof Error?u.message:u?String(u):"";l.value={message:d||a("unknown error")}}}}Lt(async()=>{(!ie||n.value)&&await o(),Zs("ready",{route:Ne.name})}),Ze(n,(u,d)=>{ie&&u&&!d&&!s.value&&o()});const r={print:a("Print labels"),editor:a("Label editor"),config:a("labelStudio configuration"),install:a("labelStudio installation")};return Ze(()=>Ne.name,u=>{document.title=r[u]||a("Labels"),Zs("title",{title:document.title})},{immediate:!0}),(u,d)=>(b(),x(ne,null,[i(ie)&&i(Nt).schema==="newer"?(b(),x("div",Qw,[y(O,{name:"warning",size:14}),Y(h(i(a)("Plugin version older than the database: template editing disabled")),1)])):j("",!0),i(Ne).name==="install"?(b(),Te(aw,{key:1})):i(Ne).name==="config"?(b(),Te(Gw,{key:2})):t.value?i(le).error&&i(ie)?(b(),x("div",Yw,[y(O,{name:"warning",size:18}),Y(h(i(le).error.message)+" ",1),c("button",{class:"btn",onClick:o},h(i(a)("Retry")),1)])):l.value?(b(),x("div",Xw,[y(O,{name:"warning",size:18}),Y(h(i(a)("The template library could not be loaded: {message}",{message:l.value.message}))+" ",1),c("button",{class:"btn",onClick:o},h(i(a)("Retry")),1)])):i(ks).tablet?(b(),Te(Th,{key:6})):i(Ne).name==="print"?(b(),Te(I_,{key:7})):(b(),Te(Uy,{key:8})):(b(),x("div",Jw,[y(O,{name:"clock",size:18}),Y(h(i(a)("Preparing the selection…")),1)])),y(mf,{name:"toast"},{default:be(()=>[i(k).ui.toast?(b(),x("div",{key:0,class:fe(["toast",i(k).ui.toast.kind])},[y(O,{name:i(k).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),Y(h(i(k).ui.toast.msg)+" ",1),i(k).ui.toast.link?(b(),x("a",{key:0,href:i(k).ui.toast.link.href,target:"_blank",rel:"noopener",onClick:d[0]||(d[0]=p=>i(k).ui.toast=null)},h(i(k).ui.toast.link.label),9,Zw)):j("",!0)],2)):j("",!0)]),_:1})],64))}},t2=Ee(e2,[["__scopeId","data-v-f6949f1c"]]),oc=Uf(t2);mm(oc);oc.mount("#app");
