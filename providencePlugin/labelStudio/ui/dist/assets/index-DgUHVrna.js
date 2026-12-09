(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Di(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const ze={},Dn=[],jt=()=>{},Mr=()=>!1,Il=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Rl=e=>e.startsWith("onUpdate:"),Ge=Object.assign,Ni=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Su=Object.prototype.hasOwnProperty,ke=(e,t)=>Su.call(e,t),ce=Array.isArray,gn=e=>us(e)==="[object Map]",cn=e=>us(e)==="[object Set]",go=e=>us(e)==="[object Date]",ge=e=>typeof e=="function",Be=e=>typeof e=="string",Et=e=>typeof e=="symbol",Ee=e=>e!==null&&typeof e=="object",Tr=e=>(Ee(e)||ge(e))&&ge(e.then)&&ge(e.catch),$r=Object.prototype.toString,us=e=>$r.call(e),Mu=e=>us(e).slice(8,-1),Pr=e=>us(e)==="[object Object]",Bi=e=>Be(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Cs=Di(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Tu=1e4,Ol=e=>{let t=Object.create(null),n=0;return(s=>{const l=t[s];return l!==void 0?l:(++n>Tu&&(t=Object.create(null),n=1),t[s]=e(s))})},$u=/-\w/g,$t=Ol(e=>e.replace($u,t=>t.slice(1).toUpperCase())),Pu=/\B([A-Z])/g,Cn=Ol(e=>e.replace(Pu,"-$1").toLowerCase()),Er=Ol(e=>e.charAt(0).toUpperCase()+e.slice(1)),Zl=Ol(e=>e?`on${Er(e)}`:""),qt=(e,t)=>!Object.is(e,t),dl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Ar=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},Ws=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Eu=e=>{const t=Be(e)?Number(e):NaN;return isNaN(t)?e:t};let bo;const Dl=()=>bo||(bo=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Le(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],l=Be(s)?Iu(s):Le(s);if(l)for(const i in l)t[i]=l[i]}return t}else if(Be(e)||Ee(e))return e}const Au=/;(?![^(]*\))/g,Lu=/:([^]+)/,zu=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Iu(e){const t={};return e.replace(zu,n=>n.startsWith("/*")?"":n).split(Au).forEach(n=>{if(n){const s=n.split(Lu);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function fe(e){let t="";if(Be(e))t=e;else if(ce(e))for(let n=0;n<e.length;n++){const s=fe(e[n]);s&&(t+=s+" ")}else if(Ee(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const Ru="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Ou=Di(Ru);function Lr(e){return!!e||e===""}function Du(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=At(e[l],t[l],n);return s}function yo(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const i of e){let o=-1;for(let r=0;r<s.length;r++)if(!l[r]&&At(i,s[r],n)){o=r;break}if(o<0)return!1;l[o]=1}return!0}function Nu(e,t,n){let s=gn(e),l=gn(t);if(s||l||(s=cn(e),l=cn(t),s||l))return s&&l?yo(e,t,n):!1;const i=Object.keys(e).length,o=Object.keys(t).length;if(i!==o)return!1;for(const r in e){const a=ke(e,r),d=ke(t,r);if(a&&!d||!a&&d||!At(e[r],t[r],n))return!1}return _o(e)===_o(t)}function wo(e,t,n,s){n||(n=[new Map,new Map]);const[l,i]=n;if(l.has(e)||i.has(t))return l.get(e)===t&&i.get(t)===e;l.set(e,t),i.set(t,e);const o=s(e,t,n);return l.delete(e),i.delete(t),o}function At(e,t,n){if(e===t)return!0;let s=go(e),l=go(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=Et(e),l=Et(t),s||l?e===t:(s=ce(e),l=ce(t),s||l?s&&l?wo(e,t,n,Du):!1:(s=Ee(e),l=Ee(t),s||l?!s||!l?!1:wo(e,t,n,Nu):String(e)===String(t))))}function Vi(e,t){return e.findIndex(n=>At(n,t))}function _o(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?us(e):String(e)}const zr=e=>!!(e&&e.__v_isRef===!0),M=e=>Be(e)?e:e==null?"":ce(e)||Ee(e)&&(e.toString===$r||!ge(e.toString))?zr(e)?M(e.value):JSON.stringify(e,Ir,2):String(e),Ir=(e,t)=>zr(t)?Ir(e,t.value):gn(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,l],i)=>(n[ei(s,i)+" =>"]=l,n),{})}:cn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ei(n))}:Et(t)?ei(t):Ee(t)&&!ce(t)&&!Pr(t)?String(t):t,ei=(e,t="")=>{var n;return Et(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ke;class Rr{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Ke&&(Ke.active?(this.parent=Ke,this.index=(Ke.scopes||(Ke.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=Ke;try{return Ke=this,t()}finally{Ke=n}}}on(){++this._on===1&&(this.prevScope=Ke,Ke=this)}off(){if(this._on>0&&--this._on===0){if(Ke===this)Ke=this.prevScope;else{let t=Ke;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(n=0,s=l.length;n<s;n++)l[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Or(){return Ke}function Bu(e,t=!1){Ke&&(Ke.active?Ke.cleanups.push(e):e())}let Oe;const ti=new WeakSet;class Dr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ke&&(Ke.active?Ke.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ti.has(this)&&(ti.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Br(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,xo(this),Vr(this);const t=Oe,n=Pt;Oe=this,Pt=!0;try{return this.fn()}finally{qr(this),Oe=t,Pt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ji(t);this.deps=this.depsTail=void 0,xo(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ti.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){wi(this)&&this.run()}get dirty(){return wi(this)}}let Nr=0,Ss,Ms;function Br(e,t=!1){if(e.flags|=8,t){e.next=Ms,Ms=e;return}e.next=Ss,Ss=e}function qi(){Nr++}function Fi(){if(--Nr>0)return;if(Ms){let t=Ms;for(Ms=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Ss;){let t=Ss;for(Ss=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function Vr(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function qr(e){let t,n=e.depsTail,s=n;for(;s;){const l=s.prevDep;s.version===-1?(s===n&&(n=l),ji(s),Vu(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=n}function wi(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Fr(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Fr(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===As)||(e.globalVersion=As,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!wi(e))))return;e.flags|=2;const t=e.dep,n=Oe,s=Pt;Oe=e,Pt=!0;try{Vr(e);const l=e.fn(e._value);(t.version===0||qt(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{Oe=n,Pt=s,qr(e),e.flags&=-3}}function ji(e,t=!1){const{dep:n,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)ji(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Vu(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Pt=!0;const jr=[];function Ut(){jr.push(Pt),Pt=!1}function Ht(){const e=jr.pop();Pt=e===void 0?!0:e}function xo(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Oe;Oe=void 0;try{t()}finally{Oe=n}}}let As=0;class qu{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ui{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Oe||!Pt||Oe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Oe)n=this.activeLink=new qu(Oe,this),Oe.deps?(n.prevDep=Oe.depsTail,Oe.depsTail.nextDep=n,Oe.depsTail=n):Oe.deps=Oe.depsTail=n,Ur(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Oe.depsTail,n.nextDep=void 0,Oe.depsTail.nextDep=n,Oe.depsTail=n,Oe.deps===n&&(Oe.deps=s)}return n}trigger(t){this.version++,As++,this.notify(t)}notify(t){qi();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Fi()}}}function Ur(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Ur(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const _i=new WeakMap,Nn=Symbol(""),xi=Symbol(""),es=Symbol("");function Ye(e,t,n){if(Pt&&Oe){let s=_i.get(e);s||_i.set(e,s=new Map);let l=s.get(n);l||(s.set(n,l=new Ui),l.map=s,l.key=n),l.track()}}function en(e,t,n,s,l,i){const o=_i.get(e);if(!o){As++;return}const r=a=>{a&&a.trigger()};if(qi(),t==="clear")o.forEach(r);else{const a=ce(e),d=a&&Bi(n);if(a&&n==="length"){const c=Number(s);o.forEach((f,C)=>{(C==="length"||C===es||!Et(C)&&C>=c)&&r(f)})}else switch((n!==void 0||o.has(void 0))&&r(o.get(n)),d&&r(o.get(es)),t){case"add":a?d&&r(o.get("length")):(r(o.get(Nn)),gn(e)&&r(o.get(xi)));break;case"delete":a||(r(o.get(Nn)),gn(e)&&r(o.get(xi)));break;case"set":gn(e)&&r(o.get(Nn));break}}Fi()}function Wn(e){const t=xe(e);return t===e||(Ye(t,"iterate",es),mt(e))?t:Lt(e)?sn(e)?t.map(n=>yn(ht(n))):t.map(yn):t.map(ht)}function Nl(e){return Ye(e=xe(e),"iterate",es),e}const Fu=e=>yn(ht(e));function Yt(e){return Lt(e)?sn(e)?Fu:yn:ht}const ju={__proto__:null,[Symbol.iterator](){return ni(this,Symbol.iterator,Yt(this))},concat(...e){return Wn(this).concat(...e.map(t=>ce(t)?Wn(t):t))},entries(){const e=Yt(this);return ni(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return Gt(this,"every",e,t,void 0,arguments)},filter(e,t){return Gt(this,"filter",e,t,n=>n.map(Yt(this)),arguments)},find(e,t){return Gt(this,"find",e,t,n=>Yt(this)(n),arguments)},findIndex(e,t){return Gt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Gt(this,"findLast",e,t,n=>Yt(this)(n),arguments)},findLastIndex(e,t){return Gt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Gt(this,"forEach",e,t,void 0,arguments)},includes(...e){return si(this,"includes",e)},indexOf(...e){return si(this,"indexOf",e)},join(e){return Wn(this).join(e)},lastIndexOf(...e){return si(this,"lastIndexOf",e)},map(e,t){return Gt(this,"map",e,t,void 0,arguments)},pop(){return ps(this,"pop")},push(...e){return ps(this,"push",e)},reduce(e,...t){return Co(this,"reduce",e,t)},reduceRight(e,...t){return Co(this,"reduceRight",e,t)},shift(){return ps(this,"shift")},some(e,t){return Gt(this,"some",e,t,void 0,arguments)},splice(...e){return ps(this,"splice",e)},toReversed(){return Wn(this).toReversed()},toSorted(e){return Wn(this).toSorted(e)},toSpliced(...e){return Wn(this).toSpliced(...e)},unshift(...e){return ps(this,"unshift",e)},values(){return ni(this,"values",Yt(this))}};function ni(e,t,n){const s=Nl(e),l=s[t],i=l.call(s);if(s!==e&&!mt(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(i));return o.next=()=>ko(i.next(),n),l!==Hr[t]&&Object.defineProperties(o,{return:{get(){const r=i.return;return typeof r=="function"?r.bind(i):r}},throw:{get(){const r=i.throw;return typeof r=="function"?r.bind(i):r}}}),o}i._next=i.next,i.next=()=>ko(i._next(),n)}return i}function ko(e,t){return e.done||(e.value=t(e.value)),e}const Hr=Array.prototype;function Gt(e,t,n,s,l,i){const o=Nl(e),r=o!==e&&!mt(e),a=o[t];if(a!==Hr[t]){const f=a.apply(e,i);return r?ht(f):f}let d=n;if(o!==e)if(r){const f=Yt(e);d=function(C,L){return n.call(this,f(C),L,e)}}else n.length>2&&(d=function(f,C){return n.call(this,f,C,e)});const c=a.call(o,d,s);return r&&l?l(c):c}function Co(e,t,n,s){const l=Nl(e),i=l!==e&&!mt(e);let o=n,r=!1;if(l!==e)if(i){const d=Yt(e);r=s.length===0,o=function(c,f,C){return r&&(r=!1,c=d(c)),n.call(this,c,d(f),C,e)}}else n.length>3&&(o=function(d,c,f){return n.call(this,d,c,f,e)});const a=l[t](o,...s);return r?Yt(e)(a):a}function si(e,t,n){const s=xe(e);Ye(s,"iterate",es);const l=s[t](...n);return(l===-1||l===!1)&&Wi(n[0])?(n[0]=xe(n[0]),s[t](...n)):l}function ps(e,t,n=[]){Ut(),qi();const s=xe(e)[t].apply(e,n);return Fi(),Ht(),s}const Uu=Di("__proto__,__v_isRef,__isVue"),Kr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Et));function Hu(e){Et(e)||(e=String(e));const t=xe(this);return Ye(t,"has",e),t.hasOwnProperty(e)}class Wr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const l=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!l;if(n==="__v_isReadonly")return l;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(l?i?tc:Xr:i?Qr:Jr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const o=ce(t);if(!l){let a;if(o&&(a=ju[n]))return a;if(n==="hasOwnProperty")return Hu}const r=Reflect.get(t,n,et(t)?t:s);if((Et(n)?Kr.has(n):Uu(n))||(l||Ye(t,"get",n),i))return r;if(et(r)){const a=o&&Bi(n)?r:r.value;return l&&Ee(a)?Ci(a):a}return Ee(r)?l?Ci(r):lt(r):r}}class Gr extends Wr{constructor(t=!1){super(!1,t)}set(t,n,s,l){let i=t[n];const o=ce(t)&&Bi(n);if(!this._isShallow){const d=Lt(i);if(!mt(s)&&!Lt(s)&&(i=xe(i),s=xe(s)),!o&&et(i)&&!et(s))return d||(i.value=s),!0}const r=o?Number(n)<t.length:ke(t,n),a=Reflect.set(t,n,s,et(t)?t:l);return t===xe(l)&&a&&(r?qt(s,i)&&en(t,"set",n,s):en(t,"add",n,s)),a}deleteProperty(t,n){const s=ke(t,n);t[n];const l=Reflect.deleteProperty(t,n);return l&&s&&en(t,"delete",n,void 0),l}has(t,n){const s=Reflect.has(t,n);return(!Et(n)||!Kr.has(n))&&Ye(t,"has",n),s}ownKeys(t){return Ye(t,"iterate",ce(t)?"length":Nn),Reflect.ownKeys(t)}}class Ku extends Wr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Wu=new Gr,Gu=new Ku,Ju=new Gr(!0);const ki=e=>e,tl=e=>Reflect.getPrototypeOf(e);function Qu(e,t,n){return function(...s){const l=this.__v_raw,i=xe(l),o=gn(i),r=e==="entries"||e===Symbol.iterator&&o,a=e==="keys"&&o,d=l[e](...s),c=n?ki:t?yn:ht;return!t&&Ye(i,"iterate",a?xi:Nn),Ge(Object.create(d),{next(){const{value:f,done:C}=d.next();return C?{value:f,done:C}:{value:r?[c(f[0]),c(f[1])]:c(f),done:C}}})}}function nl(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Xu(e,t){const n={get(l){const i=this.__v_raw,o=xe(i),r=xe(l);e||(qt(l,r)&&Ye(o,"get",l),Ye(o,"get",r));const{has:a}=tl(o),d=t?ki:e?yn:ht;if(a.call(o,l))return d(i.get(l));if(a.call(o,r))return d(i.get(r));i!==o&&i.get(l)},get size(){const l=this.__v_raw;return!e&&Ye(xe(l),"iterate",Nn),l.size},has(l){const i=this.__v_raw,o=xe(i),r=xe(l);return e||(qt(l,r)&&Ye(o,"has",l),Ye(o,"has",r)),l===r?i.has(l):i.has(l)||i.has(r)},forEach(l,i){const o=this,r=o.__v_raw,a=xe(r),d=t?ki:e?yn:ht;return!e&&Ye(a,"iterate",Nn),r.forEach((c,f)=>l.call(i,d(c),d(f),o))}};return Ge(n,e?{add:nl("add"),set:nl("set"),delete:nl("delete"),clear:nl("clear")}:{add(l){const i=xe(this),o=tl(i),r=xe(l),a=!t&&!mt(l)&&!Lt(l)?r:l;return o.has.call(i,a)||qt(l,a)&&o.has.call(i,l)||qt(r,a)&&o.has.call(i,r)||(i.add(a),en(i,"add",a,a)),this},set(l,i){!t&&!mt(i)&&!Lt(i)&&(i=xe(i));const o=xe(this),{has:r,get:a}=tl(o);let d=r.call(o,l);d||(l=xe(l),d=r.call(o,l));const c=a.call(o,l);return o.set(l,i),d?qt(i,c)&&en(o,"set",l,i):en(o,"add",l,i),this},delete(l){const i=xe(this),{has:o,get:r}=tl(i);let a=o.call(i,l);a||(l=xe(l),a=o.call(i,l)),r&&r.call(i,l);const d=i.delete(l);return a&&en(i,"delete",l,void 0),d},clear(){const l=xe(this),i=l.size!==0,o=l.clear();return i&&en(l,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=Qu(l,e,t)}),n}function Hi(e,t){const n=Xu(e,t);return(s,l,i)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(ke(n,l)&&l in s?n:s,l,i)}const Yu={get:Hi(!1,!1)},Zu={get:Hi(!1,!0)},ec={get:Hi(!0,!1)};const Jr=new WeakMap,Qr=new WeakMap,Xr=new WeakMap,tc=new WeakMap;function nc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function lt(e){return Lt(e)?e:Ki(e,!1,Wu,Yu,Jr)}function sc(e){return Ki(e,!1,Ju,Zu,Qr)}function Ci(e){return Ki(e,!0,Gu,ec,Xr)}function Ki(e,t,n,s,l){if(!Ee(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=l.get(e);if(i)return i;const o=nc(Mu(e));if(o===0)return e;const r=new Proxy(e,o===2?s:n);return l.set(e,r),r}function sn(e){return Lt(e)?sn(e.__v_raw):!!(e&&e.__v_isReactive)}function Lt(e){return!!(e&&e.__v_isReadonly)}function mt(e){return!!(e&&e.__v_isShallow)}function Wi(e){return e?!!e.__v_raw:!1}function xe(e){const t=e&&e.__v_raw;return t?xe(t):e}function lc(e){return!ke(e,"__v_skip")&&Object.isExtensible(e)&&Ar(e,"__v_skip",!0),e}const ht=e=>Ee(e)?lt(e):e,yn=e=>Ee(e)?Ci(e):e;function et(e){return e?e.__v_isRef===!0:!1}function ie(e){return ic(e,!1)}function ic(e,t){return et(e)?e:new oc(e,t)}class oc{constructor(t,n){this.dep=new Ui,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:xe(t),this._value=n?t:ht(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||mt(t)||Lt(t);t=s?t:xe(t),qt(t,n)&&(this._rawValue=t,this._value=s?t:ht(t),this.dep.trigger())}}function $(e){return et(e)?e.value:e}const rc={get:(e,t,n)=>t==="__v_raw"?e:$(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const l=e[t];return et(l)&&!et(n)?(l.value=n,!0):Reflect.set(e,t,n,s)}};function Yr(e){return sn(e)?e:new Proxy(e,rc)}class ac{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Ui(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=As-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Oe!==this)return Br(this,!0),!0}get value(){const t=this.dep.track();return Fr(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function uc(e,t,n=!1){let s,l;return ge(e)?s=e:(s=e.get,l=e.set),new ac(s,l,n)}const sl={},bl=new WeakMap;let zn;function cc(e,t=!1,n=zn){if(n){let s=bl.get(n);s||bl.set(n,s=[]),s.push(e)}}function dc(e,t,n=ze){const{immediate:s,deep:l,once:i,scheduler:o,augmentJob:r,call:a,onStop:d}=n,c=_=>l?_:mt(_)||l===!1||l===0?Ot(_,1):Ot(_);let f,C,L,E,S=!1,R=!1;if(et(e)?(C=()=>e.value,S=mt(e)):sn(e)?(C=()=>c(e),S=!0):ce(e)?(R=!0,S=e.some(_=>sn(_)||mt(_)),C=()=>e.map(_=>{if(et(_))return _.value;if(sn(_))return c(_);if(ge(_))return a?a(_,2):_()})):ge(e)?t?C=a?()=>a(e,2):e:C=()=>{if(L){Ut();try{L()}finally{Ht()}}const _=zn;zn=f;try{return a?a(e,3,[E]):e(E)}finally{zn=_}}:C=jt,t&&l){const _=C,y=l===!0?1/0:l;C=()=>Ot(_(),R?y+1:y)}const V=Or(),D=()=>{f.stop(),V&&V.active&&Ni(V.effects,f)};let p=!1;if(i&&t){const _=t;t=(...y)=>{p=!0;try{return _(...y)}finally{D()}}}let v=R?new Array(e.length).fill(sl):sl;const A=_=>{if(!(p||!(f.flags&1)||!f.dirty&&!_))if(t){const y=f.run();if(_||l||S||(R?y.some((x,P)=>qt(x,v[P])):qt(y,v))){const x=zn;Ut();try{L&&L(),zn=f;const P=[y,v===sl?void 0:R&&v[0]===sl?[]:v,E];v=y,a?a(t,3,P):t(...P)}finally{zn=x,Ht()}}}else f.run()};return r&&r(A),f=new Dr(C),f.scheduler=o?()=>o(A,!1):A,E=_=>cc(_,!1,f),L=f.onStop=()=>{const _=bl.get(f);if(_){if(a)a(_,4);else for(const y of _)y();bl.delete(f)}},d&&(f.onStop=()=>{L(),d()}),t?s?A(!0):v=f.run():o?o(A.bind(null,!0),!0):f.run(),D.pause=f.pause.bind(f),D.resume=f.resume.bind(f),D.stop=D,D}function Ot(e,t=1/0,n){if(t<=0||!Ee(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,et(e))Ot(e.value,t,n);else if(ce(e))if(sn(e)&&!Lt(e)&&!mt(e)){const s=xe(e);Ye(s,"iterate",es);for(let l=0;l<s.length;l++){const i=s[l];Ot(et(i)?i:ht(i),t,n)}}else for(let s=0;s<e.length;s++)Ot(e[s],t,n);else if(cn(e)||gn(e))e.forEach(s=>{Ot(s,t,n)});else if(Pr(e)){for(const l in e)Ot(e[l],t,n);const s=xe(e);for(const l of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,l)&&Ot(e[l],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Gs(e,t,n,s){try{return s?e(...s):e()}catch(l){Bl(l,t,n)}}function xt(e,t,n,s){if(ge(e)){const l=Gs(e,t,n,s);return l&&Tr(l)&&l.catch(i=>{Bl(i,t,n,void 0,!0)}),l}if(ce(e)){const l=[];for(let i=0;i<e.length;i++)l.push(xt(e[i],t,n,s));return l}}function Bl(e,t,n,s=!0,l=!1){const i=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:r}=t&&t.appContext.config||ze;if(t){let a=t.parent;const d=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const f=a.ec;if(f&&!a.isUnmounted&&(!l||a.scope.active)){for(let C=0;C<f.length;C++)if(f[C](e,d,c)===!1)return}a=a.parent}if(o){Ut(),Gs(o,null,10,[e,d,c]),Ht();return}}fc(e,n,i,s,r)}function fc(e,t,n,s=!0,l=!1){if(l)throw e;console.error(e)}const ot=[];let St=-1;const Dt=[];let hn=null,Gn=0;const Zr=Promise.resolve();let yl=null;function bn(e){const t=yl||Zr;return e?t.then(this?e.bind(this):e):t}function pc(e){let t=St+1,n=ot.length;for(;t<n;){const s=t+n>>>1,l=ot[s],i=Ls(l);i<e||i===e&&l.flags&2?t=s+1:n=s}return t}function Vl(e){if(!(e.flags&1)){const t=Ls(e),n=ot[ot.length-1];!n||!(e.flags&2)&&t>=Ls(n)?ot.push(e):ot.splice(pc(t),0,e),e.flags|=1,ea()}}function ea(){yl||(yl=Zr.then(sa))}function mc(e){if(!ce(e))hn&&e.id===-1?hn.splice(Gn+1,0,e):e.flags&1||(Dt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Dt.push(e[t]);ea()}function ta(e,t,n,s=St+1){for(;s<ot.length;s++){const l=ot[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;ot.splice(s,1),s=e?s-1:St,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function na(e,t,n=0){if(Dt.length){let s=Dt,l=0;if(t){s=[];for(let o=0;o<Dt.length;o++){const r=Dt[o];(r.i!==void 0?!r.i||r.i.uid<n:t.has(r))?Dt[l++]=r:s.push(r)}}const i=[...new Set(s)].sort((o,r)=>Ls(o)-Ls(r));if(Dt.length=l,hn){for(let o=0;o<i.length;o++)hn.push(i[o]);return}for(hn=i,Gn=0;Gn<hn.length;Gn++){const o=hn[Gn];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}hn=null,Gn=0}}let li=!1;function hc(e,t){if(li){e();return}const n=t===void 0?void 0:new Set(Dt);e(),li=!0;try{ta(void 0,t),na(void 0,n,t)}finally{li=!1}}const Ls=e=>e.id==null?e.flags&2?-1:1/0:e.id;function sa(e){try{for(St=0;St<ot.length;St++){const t=ot[St];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Gs(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;St<ot.length;St++){const t=ot[St];t&&(t.flags&=-2)}St=-1,ot.length=0,na(),yl=null,(ot.length||Dt.length)&&sa()}}let st=null,la=null;function wl(e){const t=st;return st=e,la=e&&e.type.__scopeId||null,t}function be(e,t=st,n){if(!t||e._n)return e;const s=(...l)=>{s._d&&Cl(-1);const i=wl(t),o=ln.length;let r;try{r=e(...l)}finally{for(let a=ln.length;a>o;a--)Yi();wl(i),s._d&&Cl(1)}return r};return s._n=!0,s._c=!0,s._d=!0,s}function Se(e,t){if(st===null)return e;const n=Hl(st),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[i,o,r,a=ze]=t[l];i&&(ge(i)&&(i={mounted:i,updated:i}),i.deep&&Ot(o),s.push({dir:i,instance:n,value:o,oldValue:void 0,arg:r,modifiers:a}))}return e}function Tn(e,t,n,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const r=t&&t._mount;r&&(r._latest=e,e._mount=r)}else if(s==="mounted"){const r=e._latest;e._mount=e._latest=void 0,r&&(l=r,r._mount=void 0)}const i=l.dirs,o=t&&t.dirs;for(let r=0;r<i.length;r++){let a=i[r];o?a.oldValue=o[r].value:s==="mounted"&&a.oldValue!==void 0&&(a=Ge({},a,{oldValue:void 0}));let d=a.dir[s];d&&(Ut(),xt(d,n,8,[e.el,a,l,t]),Ht())}}function vc(e,t){if(rt){let n=rt.provides;const s=rt.parent&&rt.parent.provides;s===n&&(n=rt.provides=Object.create(s)),n[e]=t}}function fl(e,t,n=!1){const s=za();if(s||Zn){let l=Zn?Zn._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return n&&ge(t)?t.call(s&&s.proxy):t}}const gc=Symbol.for("v-scx"),bc=()=>fl(gc);function yc(e,t){return Gi(e,null,t)}function Ue(e,t,n){return Gi(e,t,n)}function Gi(e,t,n=ze){const{immediate:s,deep:l,flush:i,once:o}=n,r=Ge({},n),a=t&&s||!t&&i!=="post";let d;if(Ds){if(i==="sync"){const E=bc();d=E.__watcherHandles||(E.__watcherHandles=[])}else if(!a){const E=()=>{};return E.stop=jt,E.resume=jt,E.pause=jt,E}}let c=rt,f;if(c&&Or()!==c.scope)if(c.scope.active){const E=c.scope.run(()=>new Rr);E.run(()=>Bu(()=>Promise.resolve().then(()=>{c=null,f&&(f.i=null)}))),r.onStop=()=>E.stop()}else c=null;r.call=(E,S,R)=>xt(E,c,S,R);let C=!1;i==="post"?r.scheduler=E=>{E.i=c,tt(E,c&&c.suspense)}:i!=="sync"&&(C=!0,r.scheduler=(E,S)=>{S?E():Vl(E)}),r.augmentJob=E=>{f=E,t&&(E.flags|=4),C&&(E.flags|=2,c&&(E.id=c.uid,E.i=c))};const L=dc(e,t,r);return Ds&&(d?d.push(L):a&&L()),L}function wc(e,t,n){const s=this.proxy,l=Be(e)?e.includes(".")?ia(s,e):()=>s[e]:e.bind(s,s);let i;ge(t)?i=t:(i=t.handler,n=t);const o=Js(this),r=Gi(l,i.bind(s),n);return o(),r}function ia(e,t){const n=t.split(".");return()=>{let s=e;for(let l=0;l<n.length&&s;l++)s=s[n[l]];return s}}const mn=new WeakMap,oa=Symbol("_vte"),ql=e=>e.__isTeleport,Rn=e=>e&&(e.disabled||e.disabled===""),_c=e=>e&&(e.defer||e.defer===""),So=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Mo=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Si=(e,t)=>{const n=e&&e.to;return Be(n)?t?t(n):null:n},xc={name:"Teleport",__isTeleport:!0,process(e,t,n,s,l,i,o,r,a,d){const{mc:c,pc:f,pbc:C,o:{insert:L,querySelector:E,createText:S,createComment:R,parentNode:V}}=d,D=Rn(t.props);let{dynamicChildren:p}=t;const v=(y,x,P)=>{y.shapeFlag&16&&c(y.children,x,P,l,i,o,r,a)},A=(y=t)=>{const x=Rn(y.props),P=y.target=Si(y.props,E),B=Mi(P,y,S,L);P&&(o!=="svg"&&So(P)?o="svg":o!=="mathml"&&Mo(P)&&(o="mathml"),l&&l.isCE&&(l.ce._teleportTargets||(l.ce._teleportTargets=new Set)).add(P),x||(v(y,P,B),bs(y,!1)))},_=y=>{const x=()=>{if(mn.get(y)===x){if(mn.delete(y),Rn(y.props)){const P=V(y.el)||n;v(y,P,y.anchor),bs(y,!0)}A(y)}};mn.set(y,x),tt(x,i)};if(e==null){const y=t.el=S(""),x=t.anchor=S("");if(L(y,n,s),L(x,n,s),_c(t.props)||i&&i.pendingBranch){_(t);return}D&&(v(t,n,x),bs(t,!0)),A()}else{t.el=e.el;const y=t.anchor=e.anchor,x=mn.get(e);if(x){x.flags|=8,mn.delete(e),_(t);return}t.targetStart=e.targetStart;const P=t.target=e.target,B=t.targetAnchor=e.targetAnchor,Z=Rn(e.props),F=Z?n:P,ae=Z?y:B;if(o==="svg"||So(P)?o="svg":(o==="mathml"||Mo(P))&&(o="mathml"),p?(C(e.dynamicChildren,p,F,l,i,o,r),Xi(e,t,!0)):a||f(e,t,F,ae,l,i,o,r,!1),D)Z?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):ll(t,n,y,d,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const we=Si(t.props,E);we&&(t.target=we,ll(t,we,null,d,0))}else Z&&ll(t,P,B,d,1);bs(t,D)}},remove(e,t,n,{um:s,o:{remove:l}},i){const{shapeFlag:o,children:r,anchor:a,targetStart:d,targetAnchor:c,target:f,props:C}=e,L=Rn(C),E=i||!L,S=mn.get(e);if(S&&(S.flags|=8,mn.delete(e)),f&&(l(d),l(c)),i&&l(a),!S&&(L||f)&&o&16)for(let R=0;R<r.length;R++){const V=r[R];s(V,t,n,E,!!V.dynamicChildren)}},move:ll,hydrate:kc};function ll(e,t,n,{o:{insert:s},m:l},i=2){i===0&&(e.targetStart&&s(e.targetStart,t,n),s(e.targetAnchor,t,n),n=e.targetAnchor);const{el:o,anchor:r,shapeFlag:a,children:d,props:c}=e,f=i===2;if(f&&s(o,t,n),!mn.has(e)&&(!f||Rn(c))&&a&16)for(let C=0;C<d.length;C++)l(d[C],t,n,2);f&&s(r,t,n)}function kc(e,t,n,s,l,i,{o:{nextSibling:o,parentNode:r,querySelector:a,insert:d,createText:c}},f){function C(R,V){let D=V;for(;D;){if(D&&D.nodeType===8){if(D.data==="teleport start anchor")t.targetStart=D;else if(D.data==="teleport anchor"){t.targetAnchor=D,R._lpa=t.targetAnchor&&o(t.targetAnchor);break}}D=o(D)}}function L(R,V){V.anchor=f(o(R),V,r(R),n,s,l,i)}const E=t.target=Si(t.props,a),S=Rn(t.props);if(E){const R=E._lpa||E.firstChild;if(t.shapeFlag&16)if(S)C(E,R),L(e,t),t.targetAnchor||Mi(E,t,c,d,r(e)===E?e:null);else{t.anchor=o(e),C(E,R);const V=!!t.targetAnchor;V||Mi(E,t,c,d),f(V?R&&o(R):null,t,E,n,s,l,i,t.targetAnchor)}bs(t,S)}else S&&t.shapeFlag&16&&(L(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}const Cc=xc;function bs(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Mi(e,t,n,s,l=null){const i=t.targetStart=n(""),o=t.targetAnchor=n("");return i[oa]=o,e&&(s(i,e,l),s(o,e,l)),o}const dt=Symbol("_leaveCb"),ms=Symbol("_enterCb");function Sc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return gt(()=>{e.isMounted=!0}),kt(()=>{e.isUnmounting=!0}),e}const bt=[Function,Array],ra={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:bt,onEnter:bt,onAfterEnter:bt,onEnterCancelled:bt,onBeforeLeave:bt,onLeave:bt,onAfterLeave:bt,onLeaveCancelled:bt,onBeforeAppear:bt,onAppear:bt,onAfterAppear:bt,onAppearCancelled:bt},Mc={name:"BaseTransition",props:ra,setup(e,{slots:t}){const n=za(),s=Sc();return()=>{const l=t.default&&ca(t.default(),!0),i=l&&l.length?aa(l):n.subTree?j():void 0;if(!i)return;const o=xe(e),{mode:r}=o;if(s.isLeaving)return ii(i);const a=_l(i);if(!a)return ii(i);const d=Ti(a,o,s,n);a.type!==Ze&&Bn(a,d);let c=n.subTree&&_l(n.subTree);if(c&&c.type!==Ze&&!On(c,a)&&zs(n.subTree)){let f=Ti(c,o,s,n);if(Bn(c,f),r==="out-in"&&a.type!==Ze)return s.isLeaving=!0,f.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const C=()=>{n.job.flags&8||n.update()};C.i=n,Vl(C)}else n.update();delete f.afterLeave,c=void 0},ii(i);r==="in-out"&&a.type!==Ze?f.delayLeave=(C,L,E)=>{const S=ua(s,c);S[String(c.key)]=c,C[dt]=()=>{L(),C[dt]=void 0,delete d.delayedLeave,delete f.delayLeave,c=void 0},d.delayedLeave=()=>{E(),delete d.delayedLeave,delete f.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return i}}};function aa(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==Ze){t=n;break}}return t}const Tc=Mc;function ua(e,t){const{leavingVNodes:n}=e;let s=n.get(t.type);return s||(s=Object.create(null),n.set(t.type,s)),s}function Ti(e,t,n,s){const{appear:l,mode:i,persisted:o=!1,onBeforeEnter:r,onEnter:a,onAfterEnter:d,onEnterCancelled:c,onBeforeLeave:f,onLeave:C,onAfterLeave:L,onLeaveCancelled:E,onBeforeAppear:S,onAppear:R,onAfterAppear:V,onAppearCancelled:D}=t,p=String(e.key),v=ua(n,e),A=(x,P)=>{x&&xt(x,s,9,P)},_=(x,P)=>{const B=P[1];A(x,P),ce(x)?x.every(Z=>Z.length<=1)&&B():x.length<=1&&B()},y={mode:i,persisted:o,beforeEnter(x){let P=r;if(!n.isMounted)if(l)P=S||r;else return;x[dt]&&x[dt](!0);const B=v[p];if(B&&On(e,B)){let Z=B.el[dt];if(!Z){const F=zs(B);Z=F&&F.el[dt]}Z&&Z()}A(P,[x])},enter(x){if(x[dt]){y.delayedLeave&&y.delayedLeave();return}let P=a,B=d,Z=c;if(!n.isMounted)if(l)P=R||a,B=V||d,Z=D||c;else return;let F=!1;x[ms]=we=>{F||(F=!0,we?A(Z,[x]):A(B,[x]),y.delayedLeave&&y.delayedLeave(),x[ms]=void 0)};const ae=x[ms].bind(null,!1);P?_(P,[x,ae]):ae()},leave(x,P){const B=String(e.key);if(x[ms]&&x[ms](!0),n.isUnmounting)return P();A(f,[x]);let Z=!1;x[dt]=ae=>{Z||(Z=!0,P(),ae?A(E,[x]):A(L,[x]),x[dt]=void 0,v[B]===e&&delete v[B])};const F=x[dt].bind(null,!1);v[B]=e,C?_(C,[x,F]):F()},clone(x){const P=Ti(x,t,n,s);return P.afterLeave=()=>{y.afterLeave&&y.afterLeave()},P.delayLeave=(B,Z,F)=>{y.delayLeave?y.delayLeave(B,Z,F):F()},P.delayedLeave=()=>{y.delayedLeave&&y.delayedLeave()},P}};return y}function ii(e){if(Fl(e))return e=wn(e),e.children=null,e}function _l(e){if(!Fl(e))return ql(e.type)&&e.children?aa(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ge(n.default))return n.default()}}function Bn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Bn(ql(n.type)&&_l(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&Bn(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===se&&ce(e.children)){const n=ba(e.children,!1);n&&Bn(n,t)}}function ca(e,t=!1,n){let s=[],l=0;for(let i=0;i<e.length;i++){let o=e[i];const r=n==null?o.key:String(n)+String(o.key!=null?o.key:i);o.type===se?(o.patchFlag&128&&l++,s=s.concat(ca(o.children,t,r))):(t||o.type!==Ze)&&s.push(r!=null?wn(o,{key:r}):o)}if(l>1)for(let i=0;i<s.length;i++)s[i].patchFlag=-2;return s}function zs(e){if(e.component)return zs(e.component.subTree);if(e.type===se){const t=ce(e.children)&&ba(e.children,!1);return t?zs(t):void 0}if(e.type!==Ze)return e}function da(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function To(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const xl=new WeakMap;function Ts(e,t,n,s,l=!1){if(ce(e)){e.forEach((S,R)=>Ts(S,t&&(ce(t)?t[R]:t),n,s,l));return}if(Yn(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ts(e,t,n,s.component.subTree);return}const i=s.shapeFlag&4?Hl(s.component):s.el,o=l?null:i,{i:r,r:a}=e,d=t&&t.r,c=r.refs===ze?r.refs={}:r.refs,f=r.setupState,C=xe(f),L=f===ze?Mr:S=>To(c,S)?!1:ke(C,S),E=(S,R)=>!(R&&To(c,R));if(d!=null&&d!==a){if($o(t),Be(d))c[d]=null,L(d)&&(f[d]=null);else if(et(d)){const S=t;E(d,S.k)&&(d.value=null),S.k&&(c[S.k]=null)}}if(ge(a))Gs(a,r,12,[o,c]);else{const S=Be(a),R=et(a);if(S||R){const V=()=>{if(e.f){const D=S?L(a)?f[a]:c[a]:E()||!e.k?a.value:c[e.k];if(l)ce(D)&&Ni(D,i);else if(ce(D))D.includes(i)||D.push(i);else if(S)c[a]=[i],L(a)&&(f[a]=c[a]);else{const p=[i];E(a,e.k)&&(a.value=p),e.k&&(c[e.k]=p)}}else S?(c[a]=o,L(a)&&(f[a]=o)):R&&(E(a,e.k)&&(a.value=o),e.k&&(c[e.k]=o))};if(o){const D=()=>{V(),xl.delete(e)};D.id=-1,xl.set(e,D),tt(D,n)}else $o(e),V()}}}function $o(e){const t=xl.get(e);t&&(t.flags|=8,xl.delete(e))}Dl().requestIdleCallback;Dl().cancelIdleCallback;const Yn=e=>!!e.type.__asyncLoader,Fl=e=>e.type.__isKeepAlive;function $c(e,t){fa(e,"a",t)}function Pc(e,t){fa(e,"da",t)}function fa(e,t,n=rt){const s=e.__wdc||(e.__wdc=()=>{let l=n;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(Is(t,s,n),n){let l=n.parent;for(;l&&l.parent;)Fl(l.parent.vnode)&&Ec(s,t,n,l),l=l.parent}}function Ec(e,t,n,s){const l=Is(t,e,s,!0),i=Is("um",()=>Ni(s[t],l),n);i.flags=16}function Is(e,t,n=rt,s=!1){if(n){const l=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...o)=>{Ut();const r=Js(n),a=xt(t,n,e,o);return r(),Ht(),a});return s?l.unshift(i):l.push(i),i}}const dn=e=>(t,n=rt)=>{(!Ds||e==="sp")&&Is(e,(...s)=>t(...s),n)},Ac=dn("bm"),gt=dn("m"),Lc=dn("bu"),zc=dn("u"),kt=dn("bum"),Ic=dn("um"),Rc=dn("sp"),Oc=dn("rtg"),Dc=dn("rtc");function Nc(e,t=rt){Is("ec",e,t)}const Bc=Symbol.for("v-ndc");function ve(e,t,n,s){let l;const i=n,o=ce(e);if(o||Be(e)){const r=o&&sn(e);let a=!1,d=!1;r&&(a=!mt(e),d=Lt(e),e=Nl(e)),l=new Array(e.length);for(let c=0,f=e.length;c<f;c++)l[c]=t(a?d?yn(ht(e[c])):ht(e[c]):e[c],c,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let r=0;r<e;r++)l[r]=t(r+1,r,void 0,i)}else if(Ee(e))if(e[Symbol.iterator])l=Array.from(e,(r,a)=>t(r,a,void 0,i));else{const r=Object.keys(e);l=new Array(r.length);for(let a=0,d=r.length;a<d;a++){const c=r[a];l[a]=t(e[c],c,a,i)}}else l=[];return l}function ts(e,t,n,s,l,i){if(n==null&&(n={}),st.ce||st.parent&&Yn(st.parent)&&st.parent.ce){const d=n,c=Object.keys(d).length>0;return t!=="default"&&(d.name=t),m(),Ce(se,null,[g("slot",d,s&&s())],c?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);const r=ln.length;m();let a;try{const d=o&&pa(o(n)),c=n.key||i||d&&d.key;a=Ce(se,{key:(c&&!Et(c)?c:`_${t}`)+(!d&&s?"_fb":"")},d||(s?s():[]),d&&e._===1?64:-2)}catch(d){for(let c=ln.length;c>r;c--)Yi();throw d}finally{o&&o._c&&(o._d=!0)}return a}function pa(e){return e.some(t=>ns(t)?!(t.type===Ze||t.type===se&&!pa(t.children)):!0)?e:null}const $i=e=>e?Ia(e)?Hl(e):$i(e.parent):null,$s=Ge(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>$i(e.parent),$root:e=>$i(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>ha(e),$forceUpdate:e=>e.f||(e.f=()=>{Vl(e.update)}),$nextTick:e=>e.n||(e.n=bn.bind(e.proxy)),$watch:e=>wc.bind(e)}),oi=(e,t)=>e!==ze&&!e.__isScriptSetup&&ke(e,t),Vc={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:l,props:i,accessCache:o,type:r,appContext:a}=e;if(t[0]!=="$"){const C=o[t];if(C!==void 0)switch(C){case 1:return s[t];case 2:return l[t];case 4:return n[t];case 3:return i[t]}else{if(oi(s,t))return o[t]=1,s[t];if(l!==ze&&ke(l,t))return o[t]=2,l[t];if(ke(i,t))return o[t]=3,i[t];if(n!==ze&&ke(n,t))return o[t]=4,n[t];Pi&&(o[t]=0)}}const d=$s[t];let c,f;if(d)return t==="$attrs"&&Ye(e.attrs,"get",""),d(e);if((c=r.__cssModules)&&(c=c[t]))return c;if(n!==ze&&ke(n,t))return o[t]=4,n[t];if(f=a.config.globalProperties,ke(f,t))return f[t]},set({_:e},t,n){const{data:s,setupState:l,ctx:i}=e;return oi(l,t)?(l[t]=n,!0):s!==ze&&ke(s,t)?(s[t]=n,!0):ke(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:l,props:i,type:o}},r){let a;return!!(n[r]||e!==ze&&r[0]!=="$"&&ke(e,r)||oi(t,r)||ke(i,r)||ke(s,r)||ke($s,r)||ke(l.config.globalProperties,r)||(a=o.__cssModules)&&a[r])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:ke(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Po(e){return ce(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Pi=!0;function qc(e){const t=ha(e),n=e.proxy,s=e.ctx;Pi=!1,t.beforeCreate&&Eo(t.beforeCreate,e,"bc");const{data:l,computed:i,methods:o,watch:r,provide:a,inject:d,created:c,beforeMount:f,mounted:C,beforeUpdate:L,updated:E,activated:S,deactivated:R,beforeDestroy:V,beforeUnmount:D,destroyed:p,unmounted:v,render:A,renderTracked:_,renderTriggered:y,errorCaptured:x,serverPrefetch:P,expose:B,inheritAttrs:Z,components:F,directives:ae,filters:we}=t;if(d&&Fc(d,s,null),o)for(const le in o){const X=o[le];ge(X)&&(s[le]=X.bind(n))}if(l){const le=l.call(n,n);Ee(le)&&(e.data=lt(le))}if(Pi=!0,i)for(const le in i){const X=i[le],Q=ge(X)?X.bind(n,n):ge(X.get)?X.get.bind(n,n):jt,ne=!ge(X)&&ge(X.set)?X.set.bind(n):jt,_e=K({get:Q,set:ne});Object.defineProperty(s,le,{enumerable:!0,configurable:!0,get:()=>_e.value,set:he=>_e.value=he})}if(r)for(const le in r)ma(r[le],s,n,le);if(a){const le=ge(a)?a.call(n):a;Reflect.ownKeys(le).forEach(X=>{vc(X,le[X])})}c&&Eo(c,e,"c");function Ae(le,X){ce(X)?X.forEach(Q=>le(Q.bind(n))):X&&le(X.bind(n))}if(Ae(Ac,f),Ae(gt,C),Ae(Lc,L),Ae(zc,E),Ae($c,S),Ae(Pc,R),Ae(Nc,x),Ae(Dc,_),Ae(Oc,y),Ae(kt,D),Ae(Ic,v),Ae(Rc,P),ce(B))if(B.length){const le=e.exposed||(e.exposed={});B.forEach(X=>{Object.defineProperty(le,X,{get:()=>n[X],set:Q=>n[X]=Q,enumerable:!0})})}else e.exposed||(e.exposed={});A&&e.render===jt&&(e.render=A),Z!=null&&(e.inheritAttrs=Z),F&&(e.components=F),ae&&(e.directives=ae),P&&da(e)}function Fc(e,t,n=jt){ce(e)&&(e=Ei(e));for(const s in e){const l=e[s];let i;Ee(l)?"default"in l?i=fl(l.from||s,l.default,!0):i=fl(l.from||s):i=fl(l),et(i)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:o=>i.value=o}):t[s]=i}}function Eo(e,t,n){xt(ce(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function ma(e,t,n,s){let l=s.includes(".")?ia(n,s):()=>n[s];if(Be(e)){const i=t[e];ge(i)&&Ue(l,i)}else if(ge(e))Ue(l,e.bind(n));else if(Ee(e))if(ce(e))e.forEach(i=>ma(i,t,n,s));else{const i=ge(e.handler)?e.handler.bind(n):t[e.handler];ge(i)&&Ue(l,i,e)}}function ha(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:l,optionsCache:i,config:{optionMergeStrategies:o}}=e.appContext,r=i.get(t);let a;return r?a=r:!l.length&&!n&&!s?a=t:(a={},l.length&&l.forEach(d=>kl(a,d,o,!0)),kl(a,t,o)),Ee(t)&&i.set(t,a),a}function kl(e,t,n,s=!1){const{mixins:l,extends:i}=t;i&&kl(e,i,n,!0),l&&l.forEach(o=>kl(e,o,n,!0));for(const o in t)if(!(s&&o==="expose")){const r=jc[o]||n&&n[o];e[o]=r?r(e[o],t[o]):t[o]}return e}const jc={data:Ao,props:Lo,emits:Lo,methods:ys,computed:ys,beforeCreate:it,created:it,beforeMount:it,mounted:it,beforeUpdate:it,updated:it,beforeDestroy:it,beforeUnmount:it,destroyed:it,unmounted:it,activated:it,deactivated:it,errorCaptured:it,serverPrefetch:it,components:ys,directives:ys,watch:Hc,provide:Ao,inject:Uc};function Ao(e,t){return t?e?function(){return Ge(ge(e)?e.call(this,this):e,ge(t)?t.call(this,this):t)}:t:e}function Uc(e,t){return ys(Ei(e),Ei(t))}function Ei(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function it(e,t){return e?[...new Set([].concat(e,t))]:t}function ys(e,t){return e?Ge(Object.create(null),e,t):t}function Lo(e,t){return e?ce(e)&&ce(t)?[...new Set([...e,...t])]:Ge(Object.create(null),Po(e),Po(t??{})):t}function Hc(e,t){if(!e)return t;if(!t)return e;const n=Ge(Object.create(null),e);for(const s in t)n[s]=it(e[s],t[s]);return n}function va(){return{app:null,config:{isNativeTag:Mr,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Kc=0;function Wc(e,t){return function(s,l=null){ge(s)||(s=Ge({},s)),l!=null&&!Ee(l)&&(l=null);const i=va(),o=new WeakSet,r=[];let a=!1;const d=i.app={_uid:Kc++,_component:s,_props:l,_container:null,_context:i,_instance:null,version:Md,get config(){return i.config},set config(c){},use(c,...f){return o.has(c)||(c&&ge(c.install)?(o.add(c),c.install(d,...f)):ge(c)&&(o.add(c),c(d,...f))),d},mixin(c){return i.mixins.includes(c)||i.mixins.push(c),d},component(c,f){return f?(i.components[c]=f,d):i.components[c]},directive(c,f){return f?(i.directives[c]=f,d):i.directives[c]},mount(c,f,C){if(!a){const L=d._ceVNode||g(s,l);return L.appContext=i,C===!0?C="svg":C===!1&&(C=void 0),e(L,c,C),a=!0,d._container=c,c.__vue_app__=d,Hl(L.component)}},onUnmount(c){r.push(c)},unmount(){a&&(xt(r,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(c,f){return i.provides[c]=f,d},runWithContext(c){const f=Zn;Zn=d;try{return c()}finally{Zn=f}}};return d}}let Zn=null;const Gc=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${$t(t)}Modifiers`]||e[`${Cn(t)}Modifiers`];function Jc(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||ze;let l=n;const i=t.startsWith("update:"),o=i&&Gc(s,t.slice(7));o&&(o.trim&&(l=n.map(c=>Be(c)?c.trim():c)),o.number&&(l=l.map(Ws)));let r,a=s[r=Zl(t)]||s[r=Zl($t(t))];!a&&i&&(a=s[r=Zl(Cn(t))]),a&&xt(a,e,6,l);const d=s[r+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[r])return;e.emitted[r]=!0,xt(d,e,6,l)}}const Qc=new WeakMap;function ga(e,t,n=!1){const s=n?Qc:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const i=e.emits;let o={},r=!1;if(!ge(e)){const a=d=>{const c=ga(d,t,!0);c&&(r=!0,Ge(o,c))};!n&&t.mixins.length&&t.mixins.forEach(a),e.extends&&a(e.extends),e.mixins&&e.mixins.forEach(a)}return!i&&!r?(Ee(e)&&s.set(e,null),null):(ce(i)?i.forEach(a=>o[a]=null):Ge(o,i),Ee(e)&&s.set(e,o),o)}function jl(e,t){return!e||!Il(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),ke(e,t[0].toLowerCase()+t.slice(1))||ke(e,Cn(t))||ke(e,t))}function zo(e){const{type:t,vnode:n,proxy:s,withProxy:l,propsOptions:[i],slots:o,attrs:r,emit:a,render:d,renderCache:c,props:f,data:C,setupState:L,ctx:E,inheritAttrs:S}=e,R=wl(e);let V,D;try{if(n.shapeFlag&4){const v=l||s,A=v;V=Nt(d.call(A,v,c,f,L,C,E)),D=r}else{const v=t;V=Nt(v.length>1?v(f,{attrs:r,slots:o,emit:a}):v(f,null)),D=t.props?r:Xc(r)}}catch(v){ln.length=0,Bl(v,e,1),V=g(Ze)}let p=V;if(D&&S!==!1){const v=Object.keys(D),{shapeFlag:A}=p;v.length&&A&7&&(i&&v.some(Rl)&&(D=Yc(D,i)),p=wn(p,D,!1,!0))}if(n.dirs&&(p=wn(p,null,!1,!0),p.dirs=p.dirs?p.dirs.concat(n.dirs):n.dirs),n.transition){const v=ql(p.type)&&_l(p)||p;Bn(v,n.transition)}return V=p,wl(R),V}function ba(e,t=!0){let n;for(let s=0;s<e.length;s++){const l=e[s];if(ns(l)){if(l.type!==Ze||l.children==="v-if"){if(n)return;n=l}}else return}return n}const Xc=e=>{let t;for(const n in e)(n==="class"||n==="style"||Il(n))&&((t||(t={}))[n]=e[n]);return t},Yc=(e,t)=>{const n={};for(const s in e)(!Rl(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function Zc(e,t,n){const{props:s,children:l,component:i}=e,{props:o,children:r,patchFlag:a}=t,d=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&a>=0){if(a&1024)return!0;if(a&16)return s?Io(s,o,d):!!o;if(a&8){const c=t.dynamicProps;for(let f=0;f<c.length;f++){const C=c[f];if(ya(o,s,C)&&!jl(d,C))return!0}}}else return(l||r)&&(!r||!r.$stable)?!0:s===o?!1:s?o?Io(s,o,d):!0:!!o;return!1}function Io(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const i=s[l];if(!ke(e,i)||ya(t,e,i)&&!jl(n,i))return!0}return!1}function ya(e,t,n){const s=e[n],l=t[n];return n==="style"&&Ee(s)&&Ee(l)?!At(s,l):s!==l}function ed({vnode:e,parent:t,suspense:n},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const wa={},_a=()=>Object.create(wa),xa=e=>Object.getPrototypeOf(e)===wa;function td(e,t,n,s=!1){const l={},i=_a();e.propsDefaults=Object.create(null),ka(e,t,l,i);for(const o in e.propsOptions[0])o in l||(l[o]=void 0);n?e.props=s?l:sc(l):e.type.props?e.props=l:e.props=i,e.attrs=i}function nd(e,t,n,s){const{props:l,attrs:i,vnode:{patchFlag:o}}=e,r=xe(l),[a]=e.propsOptions;let d=!1;if((s||o>0)&&!(o&16)){if(o&8){const c=e.vnode.dynamicProps;for(let f=0;f<c.length;f++){let C=c[f];if(jl(e.emitsOptions,C))continue;const L=t[C];if(a)if(ke(i,C))L!==i[C]&&(i[C]=L,d=!0);else{const E=$t(C);l[E]=Ai(a,r,E,L,e,!1)}else L!==i[C]&&(i[C]=L,d=!0)}}}else{ka(e,t,l,i)&&(d=!0);let c;for(const f in r)(!t||!ke(t,f)&&((c=Cn(f))===f||!ke(t,c)))&&(a?n&&(n[f]!==void 0||n[c]!==void 0)&&(l[f]=Ai(a,r,f,void 0,e,!0)):delete l[f]);if(i!==r)for(const f in i)(!t||!ke(t,f))&&(delete i[f],d=!0)}d&&en(e.attrs,"set","")}function ka(e,t,n,s){const[l,i]=e.propsOptions;let o=!1,r;if(t)for(let a in t){if(Cs(a))continue;const d=t[a];let c;l&&ke(l,c=$t(a))?!i||!i.includes(c)?n[c]=d:(r||(r={}))[c]=d:jl(e.emitsOptions,a)||(!(a in s)||d!==s[a])&&(s[a]=d,o=!0)}if(i){const a=xe(n),d=r||ze;for(let c=0;c<i.length;c++){const f=i[c];n[f]=Ai(l,a,f,d[f],e,!ke(d,f))}}return o}function Ai(e,t,n,s,l,i){const o=e[n];if(o!=null){const r=ke(o,"default");if(r&&s===void 0){const a=o.default;if(o.type!==Function&&!o.skipFactory&&ge(a)){const{propsDefaults:d}=l;if(n in d)s=d[n];else{const c=Js(l);s=d[n]=a.call(null,t),c()}}else s=a;l.ce&&l.ce._setProp(n,s)}o[0]&&(i&&!r?s=!1:o[1]&&(s===""||s===Cn(n))&&(s=!0))}return s}const sd=new WeakMap;function Ca(e,t,n=!1){const s=n?sd:t.propsCache,l=s.get(e);if(l)return l;const i=e.props,o={},r=[];let a=!1;if(!ge(e)){const c=f=>{a=!0;const[C,L]=Ca(f,t,!0);Ge(o,C),L&&r.push(...L)};!n&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}if(!i&&!a)return Ee(e)&&s.set(e,Dn),Dn;if(ce(i))for(let c=0;c<i.length;c++){const f=$t(i[c]);Ro(f)&&(o[f]=ze)}else if(i)for(const c in i){const f=$t(c);if(Ro(f)){const C=i[c],L=o[f]=ce(C)||ge(C)?{type:C}:Ge({},C),E=L.type;let S=!1,R=!0;if(ce(E))for(let V=0;V<E.length;++V){const D=E[V],p=ge(D)&&D.name;if(p==="Boolean"){S=!0;break}else p==="String"&&(R=!1)}else S=ge(E)&&E.name==="Boolean";L[0]=S,L[1]=R,(S||ke(L,"default"))&&r.push(f)}}const d=[o,r];return Ee(e)&&s.set(e,d),d}function Ro(e){return e[0]!=="$"&&!Cs(e)}const Ji=e=>e==="_"||e==="_ctx"||e==="$stable",Qi=e=>ce(e)?e.map(Nt):[Nt(e)],ld=(e,t,n)=>{if(t._n)return t;const s=be((...l)=>Qi(t(...l)),n);return s._c=!1,s},Sa=(e,t,n)=>{const s=e._ctx;for(const l in e){if(Ji(l))continue;const i=e[l];if(ge(i))t[l]=ld(l,i,s);else if(i!=null){const o=Qi(i);t[l]=()=>o}}},Ma=(e,t)=>{const n=Qi(t);e.slots.default=()=>n},Ta=(e,t,n)=>{for(const s in t)(n||!Ji(s))&&(e[s]=t[s])},id=(e,t,n)=>{const s=e.slots=_a();if(e.vnode.shapeFlag&32){const l=t._;l?(Ta(s,t,n),n&&Ar(s,"_",l,!0)):Sa(t,s)}else t&&Ma(e,t)},od=(e,t,n)=>{const{vnode:s,slots:l}=e;let i=!0,o=ze;if(s.shapeFlag&32){const r=t._;r?n&&r===1?i=!1:Ta(l,t,n):(i=!t.$stable,Sa(t,l)),o=t}else t&&(Ma(e,t),o={default:1});if(i)for(const r in l)!Ji(r)&&o[r]==null&&delete l[r]},tt=fd;function rd(e){return ad(e)}function ad(e,t){const n=Dl();n.__VUE__=!0;const{insert:s,remove:l,patchProp:i,createElement:o,createText:r,createComment:a,setText:d,setElementText:c,parentNode:f,nextSibling:C,setScopeId:L=jt,insertStaticContent:E}=e,S=(h,k,N,J=null,U=null,W=null,te=void 0,ee=null,Y=!!k.dynamicChildren)=>{if(h===k)return;h&&!On(h,k)&&(J=Hn(h),he(h,U,W,!0),h=null),k.patchFlag===-2&&(Y=!1,k.dynamicChildren=null),k.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(k.dynamicChildren===Dn&&(k.dynamicChildren=[]),k.dynamicChildren.hasOnce=!0);const{type:H,ref:re,shapeFlag:T}=k;switch(H){case Ul:R(h,k,N,J);break;case Ze:V(h,k,N,J);break;case pl:h==null&&D(k,N,J,te);break;case se:F(h,k,N,J,U,W,te,ee,Y);break;default:T&1?A(h,k,N,J,U,W,te,ee,Y):T&6?ae(h,k,N,J,U,W,te,ee,Y):(T&64||T&128)&&H.process(h,k,N,J,U,W,te,ee,Y,fn)}re!=null&&U?Ts(re,h&&h.ref,W,k||h,!k):re==null&&h&&h.ref!=null&&Ts(h.ref,null,W,h,!0)},R=(h,k,N,J)=>{if(h==null)s(k.el=r(k.children),N,J);else{const U=k.el=h.el;k.children!==h.children&&d(U,k.children)}},V=(h,k,N,J)=>{h==null?s(k.el=a(k.children||""),N,J):k.el=h.el},D=(h,k,N,J)=>{[h.el,h.anchor]=E(h.children,k,N,J,h.el,h.anchor)},p=({el:h,anchor:k},N,J)=>{let U;for(;h&&h!==k;)U=C(h),s(h,N,J),h=U;s(k,N,J)},v=({el:h,anchor:k})=>{let N;for(;h&&h!==k;)N=C(h),l(h),h=N;l(k)},A=(h,k,N,J,U,W,te,ee,Y)=>{if(k.type==="svg"?te="svg":k.type==="math"&&(te="mathml"),h==null)_(k,N,J,U,W,te,ee,Y);else{const H=h.el&&h.el._isVueCE?h.el:null;try{H&&H._beginPatch(),P(h,k,U,W,te,ee,Y)}finally{H&&H._endPatch()}}},_=(h,k,N,J,U,W,te,ee)=>{let Y,H;const{props:re,shapeFlag:T,transition:z,dirs:I}=h;if(Y=h.el=o(h.type,W,re&&re.is,re),T&8?c(Y,h.children):T&16&&x(h.children,Y,null,J,U,ri(h,W),te,ee),I&&Tn(h,null,J,"created"),y(Y,h,h.scopeId,te,J),re){for(const oe in re)oe!=="value"&&!Cs(oe)&&i(Y,oe,null,re[oe],W,J);"value"in re&&i(Y,"value",null,re.value,W),(H=re.onVnodeBeforeMount)&&It(H,J,h)}I&&Tn(h,null,J,"beforeMount");const q=ud(U,z);q?z.beforeEnter(Y):z&&!z.persisted&&(Y[dd]=!0),s(Y,k,N),((H=re&&re.onVnodeMounted)||q||I)&&tt(()=>{try{H&&It(H,J,h),q&&z.enter(Y),I&&Tn(h,null,J,"mounted")}finally{}},U)},y=(h,k,N,J,U)=>{if(N&&L(h,N),J)for(let W=0;W<J.length;W++)L(h,J[W]);if(U){let W=U.subTree;if(k===W||Pa(W.type)&&(W.ssContent===k||W.ssFallback===k)){const te=U.vnode;y(h,te,te.scopeId,te.slotScopeIds,U.parent)}}},x=(h,k,N,J,U,W,te,ee,Y=0)=>{for(let H=Y;H<h.length;H++){const re=h[H]=ee?Zt(h[H]):Nt(h[H]);S(null,re,k,N,J,U,W,te,ee)}},P=(h,k,N,J,U,W,te)=>{const ee=k.el=h.el;let{patchFlag:Y,dynamicChildren:H,dirs:re}=k;Y|=h.patchFlag&16;const T=h.props||ze,z=k.props||ze;let I;if(N&&$n(N,!1),(I=z.onVnodeBeforeUpdate)&&It(I,N,k,h),re&&Tn(k,h,N,"beforeUpdate"),N&&$n(N,!0),H&&(!h.dynamicChildren||h.dynamicChildren.length!==H.length)&&(Y=0,te=!1,H=null),(T.innerHTML&&z.innerHTML==null||T.textContent&&z.textContent==null)&&c(ee,""),H?B(h.dynamicChildren,H,ee,N,J,ri(k,U),W):te||X(h,k,ee,null,N,J,ri(k,U),W,!1),Y>0){if(Y&16)Z(ee,T,z,N,U);else if(Y&2&&T.class!==z.class&&i(ee,"class",null,z.class,U),Y&4&&i(ee,"style",T.style,z.style,U),Y&8){const q=k.dynamicProps;for(let oe=0;oe<q.length;oe++){const ue=q[oe],pe=T[ue],de=z[ue];(de!==pe||ue==="value")&&i(ee,ue,pe,de,U,N)}}Y&1&&h.children!==k.children&&c(ee,k.children)}else!te&&H==null&&Z(ee,T,z,N,U);((I=z.onVnodeUpdated)||re)&&tt(()=>{I&&It(I,N,k,h),re&&Tn(k,h,N,"updated")},J)},B=(h,k,N,J,U,W,te)=>{for(let ee=0;ee<k.length;ee++){const Y=h[ee],H=k[ee],re=Y.el||Ps(Y),T=re&&(Y.type===se||!On(Y,H)||Y.shapeFlag&198)?f(re):N;S(Y,H,T,null,J,U,W,te,!0)}},Z=(h,k,N,J,U)=>{if(k!==N){if(k!==ze)for(const W in k)!Cs(W)&&!(W in N)&&i(h,W,k[W],null,U,J);for(const W in N){if(Cs(W))continue;const te=N[W],ee=k[W];te!==ee&&W!=="value"&&i(h,W,ee,te,U,J)}"value"in N&&i(h,"value",k.value,N.value,U)}},F=(h,k,N,J,U,W,te,ee,Y)=>{const H=k.el=h?h.el:r(""),re=k.anchor=h?h.anchor:r("");let{patchFlag:T,dynamicChildren:z,slotScopeIds:I}=k;I&&(ee=ee?ee.concat(I):I),h==null?(s(H,N,J),s(re,N,J),x(k.children||[],N,re,U,W,te,ee,Y)):T>0&&T&64&&z&&h.dynamicChildren&&h.dynamicChildren.length===z.length?(B(h.dynamicChildren,z,N,U,W,te,ee),(k.key!=null||U&&k===U.subTree)&&Xi(h,k,!0)):X(h,k,N,re,U,W,te,ee,Y)},ae=(h,k,N,J,U,W,te,ee,Y)=>{k.slotScopeIds=ee,h==null?k.shapeFlag&512?U.ctx.activate(k,N,J,te,Y):we(k,N,J,U,W,te,Y):He(h,k,Y)},we=(h,k,N,J,U,W,te)=>{const ee=h.component=yd(h,J,U);if(Fl(h)&&(ee.ctx.renderer=fn),wd(ee,!1,te),ee.asyncDep){if(U&&U.registerDep(ee,Ae,te,W),!h.el){const Y=ee.subTree=g(Ze);V(null,Y,k,N),h.placeholder=Y.el}}else Ae(ee,h,k,N,U,W,te)},He=(h,k,N)=>{const J=k.component=h.component;if(Zc(h,k,N))if(J.asyncDep&&!J.asyncResolved){k.el=h.el,k.placeholder=h.placeholder,le(J,k,N);return}else J.next=k,J.update();else k.el=h.el,k.placeholder=h.placeholder,J.vnode=k},Ae=(h,k,N,J,U,W,te)=>{const ee=()=>{if(h.isMounted){let{next:T,bu:z,u:I,parent:q,vnode:oe}=h;{const Re=$a(h);if(Re){T&&(T.el=oe.el,le(h,T,te)),Re.asyncDep.then(()=>{const Fe=()=>{h.job.flags&8||(U&&U.pendingBranch?tt(Fe,U):H())};Fe.flags=48,tt(Fe,U)});return}}let ue=T,pe;$n(h,!1),T?(T.el=oe.el,le(h,T,te)):T=oe,z&&dl(z),(pe=T.props&&T.props.onVnodeBeforeUpdate)&&It(pe,q,T,oe),$n(h,!0);const de=zo(h),Te=h.subTree;h.subTree=de,S(Te,de,f(Te.el||Ps(Te)),Hn(Te),h,U,W),T.el=de.el,ue===null&&ed(h,de.el),I&&tt(I,U),(pe=T.props&&T.props.onVnodeUpdated)&&tt(()=>It(pe,q,T,oe),U)}else{let T;const{el:z,props:I}=k,{bm:q,m:oe,parent:ue,root:pe,type:de}=h,Te=Yn(k);$n(h,!1),q&&dl(q),!Te&&(T=I&&I.onVnodeBeforeMount)&&It(T,ue,k),$n(h,!0);{pe.ce&&pe.ce._hasShadowRoot()&&pe.ce._injectChildStyle(de,h.parent?h.parent.type:void 0);const Re=h.subTree=zo(h);S(null,Re,N,J,h,U,W),k.el=Re.el}if(oe&&tt(oe,U),!Te&&(T=I&&I.onVnodeMounted)){const Re=k;tt(()=>It(T,ue,Re),U)}(k.shapeFlag&256||ue&&Yn(ue.vnode)&&ue.vnode.shapeFlag&256)&&h.a&&tt(h.a,U),h.isMounted=!0,k=N=J=null}};h.scope.on();const Y=h.effect=new Dr(ee);h.scope.off();const H=h.update=Y.run.bind(Y),re=h.job=Y.runIfDirty.bind(Y);re.i=h,re.id=h.uid,Y.scheduler=()=>Vl(re),$n(h,!0),H()},le=(h,k,N)=>{k.component=h;const J=h.vnode.props;h.vnode=k,h.next=null,nd(h,k.props,J,N),od(h,k.children,N),Ut(),ta(h),Ht()},X=(h,k,N,J,U,W,te,ee,Y=!1)=>{const H=h&&h.children,re=h?h.shapeFlag:0,T=k.children,{patchFlag:z,shapeFlag:I}=k;if(z>0){if(z&128){ne(H,T,N,J,U,W,te,ee,Y);return}else if(z&256){Q(H,T,N,J,U,W,te,ee,Y);return}}I&8?(re&16&&Sn(H,U,W),T!==H&&c(N,T)):re&16?I&16?ne(H,T,N,J,U,W,te,ee,Y):Sn(H,U,W,!0):(re&8&&c(N,""),I&16&&x(T,N,J,U,W,te,ee,Y))},Q=(h,k,N,J,U,W,te,ee,Y)=>{h=h||Dn,k=k||Dn;const H=h.length,re=k.length,T=Math.min(H,re);let z;for(z=0;z<T;z++){const I=k[z]=Y?Zt(k[z]):Nt(k[z]);S(h[z],I,N,null,U,W,te,ee,Y)}H>re?Sn(h,U,W,!0,!1,T):x(k,N,J,U,W,te,ee,Y,T)},ne=(h,k,N,J,U,W,te,ee,Y)=>{let H=0;const re=k.length;let T=h.length-1,z=re-1;for(;H<=T&&H<=z;){const I=h[H],q=k[H]=Y?Zt(k[H]):Nt(k[H]);if(On(I,q))S(I,q,N,null,U,W,te,ee,Y);else break;H++}for(;H<=T&&H<=z;){const I=h[T],q=k[z]=Y?Zt(k[z]):Nt(k[z]);if(On(I,q))S(I,q,N,null,U,W,te,ee,Y);else break;T--,z--}if(H>T){if(H<=z){const I=z+1,q=I<re?k[I].el:J;for(;H<=z;)S(null,k[H]=Y?Zt(k[H]):Nt(k[H]),N,q,U,W,te,ee,Y),H++}}else if(H>z)for(;H<=T;)he(h[H],U,W,!0),H++;else{const I=H,q=H,oe=new Map;for(H=q;H<=z;H++){const Xe=k[H]=Y?Zt(k[H]):Nt(k[H]);Xe.key!=null&&oe.set(Xe.key,H)}let ue,pe=0;const de=z-q+1;let Te=!1,Re=0;const Fe=new Array(de);for(H=0;H<de;H++)Fe[H]=0;for(H=I;H<=T;H++){const Xe=h[H];if(pe>=de){he(Xe,U,W,!0);continue}let ut;if(Xe.key!=null)ut=oe.get(Xe.key);else for(ue=q;ue<=z;ue++)if(Fe[ue-q]===0&&On(Xe,k[ue])){ut=ue;break}ut===void 0?he(Xe,U,W,!0):(Fe[ut-q]=H+1,ut>=Re?Re=ut:Te=!0,S(Xe,k[ut],N,null,U,W,te,ee,Y),pe++)}const ds=Te?cd(Fe):Dn;for(ue=ds.length-1,H=de-1;H>=0;H--){const Xe=q+H,ut=k[Xe],Kn=k[Xe+1],fs=Xe+1<re?Kn.el||Ps(Kn):J;Fe[H]===0?S(null,ut,N,fs,U,W,te,ee,Y):Te&&(ue<0||H!==ds[ue]?_e(ut,N,fs,2):ue--)}}},_e=(h,k,N,J,U=null)=>{const{el:W,type:te,transition:ee,children:Y,shapeFlag:H}=h;if(H&6){_e(h.component.subTree,k,N,J);return}if(H&128){h.suspense.move(k,N,J);return}if(H&64){te.move(h,k,N,fn);return}if(te===se){s(W,k,N);for(let T=0;T<Y.length;T++)_e(Y[T],k,N,J);s(h.anchor,k,N);return}if(te===pl){p(h,k,N);return}if(J!==2&&H&1&&ee)if(J===0)ee.persisted&&!W[dt]?s(W,k,N):(ee.beforeEnter(W),s(W,k,N),tt(()=>ee.enter(W),U));else{const{leave:T,delayLeave:z,afterLeave:I}=ee,q=()=>{h.ctx.isUnmounted?l(W):s(W,k,N)},oe=()=>{const ue=W._isLeaving||!!W[dt];W._isLeaving&&W[dt](!0),ee.persisted&&!ue?q():T(W,()=>{q(),I&&I()})};z?z(W,q,oe):oe()}else s(W,k,N)},he=(h,k,N,J=!1,U=!1)=>{const{type:W,props:te,ref:ee,children:Y,dynamicChildren:H,shapeFlag:re,patchFlag:T,dirs:z,cacheIndex:I,memo:q}=h;if((T===-2||H&&H.hasOnce)&&(U=!1),ee!=null&&(Ut(),Ts(ee,null,N,h,!0),Ht()),I!=null&&(!h.ctx||h.ctx===k)&&(k.renderCache[I]=void 0),re&256&&k.ctx.deactivate(h))return;const oe=re&1&&z,ue=!Yn(h);let pe;if(ue&&(pe=te&&te.onVnodeBeforeUnmount)&&It(pe,k,h),re&6)Yl(h.component,N,J);else{if(re&128){h.suspense.unmount(N,J);return}oe&&Tn(h,null,k,"beforeUnmount"),re&64?h.type.remove(h,k,N,fn,J):H&&!H.hasOnce&&(W!==se||T>0&&T&64)?Sn(H,k,N,!1,!0):(W===se&&T&384||!U&&re&16)&&Sn(Y,k,N),J&&Un(h)}const de=q!=null&&I==null;(ue&&(pe=te&&te.onVnodeUnmounted)||oe||de)&&tt(()=>{pe&&It(pe,k,h),oe&&Tn(h,null,k,"unmounted"),de&&(h.el=null)},N)},Un=h=>{const{type:k,el:N,anchor:J,transition:U}=h,W=k===se;if(W&&!U){el(N,J);return}if(k===pl){v(h),U&&!U.persisted&&U.afterLeave&&U.afterLeave();return}const te=W?zs(h):h,ee=()=>{W?f(N)&&el(N,J):l(N),U&&!U.persisted&&U.afterLeave&&U.afterLeave()};if(te&&te.shapeFlag&1&&U&&!U.persisted){const{leave:Y,delayLeave:H}=U,re=te.el,T=()=>Y(re,ee);H?H(re,ee,T):T()}else ee()},el=(h,k)=>{let N;for(;h!==k;)N=C(h),l(h),h=N;l(k)},Yl=(h,k,N)=>{const{bum:J,scope:U,job:W,subTree:te,um:ee,m:Y,a:H}=h;Oo(Y),Oo(H),J&&dl(J),U.stop(),W?(W.flags|=8,he(te,h,k,N)):te&&(te.transition=h.vnode.transition,he(te,h,k,N)),ee&&tt(ee,k);const re=()=>{h.isUnmounted=!0};re.flags=16,tt(re,k)},Sn=(h,k,N,J=!1,U=!1,W=0)=>{for(let te=W;te<h.length;te++)he(h[te],k,N,J,U)},Hn=h=>{if(h.shapeFlag&6)return Hn(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const k=C(h.anchor||h.el),N=k&&k[oa];return N?C(N):k},Mn=(h,k,N)=>{const J=h&&k._vnode?void 0:h&&h.component?h.component.uid:bd();hc(()=>{h==null?k._vnode&&he(k._vnode,null,null,!0):S(k._vnode||null,h,k,null,null,null,N),k._vnode=h},J)},fn={p:S,um:he,m:_e,r:Un,mt:we,mc:x,pc:X,pbc:B,n:Hn,o:e};return{render:Mn,hydrate:void 0,createApp:Wc(Mn)}}function ri({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function $n({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ud(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Xi(e,t,n=!1){const s=e.children,l=t.children;if(ce(s)&&ce(l))for(let i=0;i<s.length;i++){const o=s[i];let r=l[i];r.shapeFlag&1&&!r.dynamicChildren&&((r.patchFlag<=0||r.patchFlag===32)&&(r=l[i]=Zt(l[i]),r.el=o.el),!n&&r.patchFlag!==-2&&Xi(o,r)),r.type===Ul&&(r.patchFlag===-1&&(r=l[i]=Zt(r)),r.el=o.el),r.type===Ze&&!r.el&&(r.el=o.el)}}function cd(e){const t=e.slice(),n=[0];let s,l,i,o,r;const a=e.length;for(s=0;s<a;s++){const d=e[s];if(d!==0){if(l=n[n.length-1],e[l]<d){t[s]=l,n.push(s);continue}for(i=0,o=n.length-1;i<o;)r=i+o>>1,e[n[r]]<d?i=r+1:o=r;d<e[n[i]]&&(i>0&&(t[s]=n[i-1]),n[i]=s)}}for(i=n.length,o=n[i-1];i-- >0;)n[i]=o,o=t[o];return n}function $a(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:$a(t)}function Oo(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ps(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Ps(t.subTree);const n=e.suspense;return n&&n.activeBranch?Ps(n.activeBranch):null}const Pa=e=>e.__isSuspense,dd=Symbol("_deferredEnter");function fd(e,t){t&&t.pendingBranch?ce(e)?t.effects.push(...e):t.effects.push(e):mc(e)}const se=Symbol.for("v-fgt"),Ul=Symbol.for("v-txt"),Ze=Symbol.for("v-cmt"),pl=Symbol.for("v-stc"),ln=[];let ft=null;function m(e=!1){ln.push(ft=e?null:[])}function Yi(){ln.pop(),ft=ln[ln.length-1]||null}let Rs=1;function Cl(e,t=!1){Rs+=e,e<0&&ft&&t&&(ft.hasOnce=!0)}function Ea(e){return e.dynamicChildren=Rs>0?ft||Dn:null,Yi(),Rs>0&&ft&&ft.push(e),e}function b(e,t,n,s,l,i){return Ea(u(e,t,n,s,l,i,!0))}function Ce(e,t,n,s,l){return Ea(g(e,t,n,s,l,!0))}function ns(e){return e?e.__v_isVNode===!0:!1}function On(e,t){return e.type===t.type&&e.key===t.key}const Aa=({key:e})=>e??null,ml=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Be(e)||et(e)||ge(e)?{i:st,r:e,k:t,f:!!n}:e:null);function u(e,t=null,n=null,s=0,l=null,i=e===se?0:1,o=!1,r=!1){const a={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Aa(t),ref:t&&ml(t),scopeId:la,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:st};return r?(Sl(a,n),i&128&&e.normalize(a)):n&&(a.shapeFlag|=Be(n)?8:16),Rs>0&&!o&&ft&&(a.patchFlag>0||i&6)&&a.patchFlag!==32&&ft.push(a),a}const g=pd;function pd(e,t=null,n=null,s=0,l=null,i=!1){if((!e||e===Bc)&&(e=Ze),ns(e)){const r=wn(e,t,!0);return n&&Sl(r,n),Rs>0&&!i&&ft&&(r.shapeFlag&6?ft[ft.indexOf(e)]=r:ft.push(r)),r.patchFlag=-2,r}if(Cd(e)&&(e=e.__vccOpts),t){t=md(t);let{class:r,style:a}=t;r&&!Be(r)&&(t.class=fe(r)),Ee(a)&&(Wi(a)&&!ce(a)&&(a=Ge({},a)),t.style=Le(a))}const o=Be(e)?1:Pa(e)?128:ql(e)?64:Ee(e)?4:ge(e)?2:0;return u(e,t,n,s,l,o,i,!0)}function md(e){return e?Wi(e)?Ge({},e):xa(e)?Ge({},e[Oa]||e):e:null}function wn(e,t,n=!1,s=!1){const{props:l,ref:i,patchFlag:o,children:r,transition:a}=e,d=t?vd(l||{},t):l,c={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&Aa(d),ref:t&&t.ref?n&&i?ce(i)?i.concat(ml(t)):[i,ml(t)]:ml(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:r,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==se?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:a,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&wn(e.ssContent),ssFallback:e.ssFallback&&wn(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return a&&s&&Bn(c,a.clone(c)),c}function G(e=" ",t=0){return g(Ul,null,e,t)}function hd(e,t){const n=g(pl,null,e);return n.staticCount=t,n}function j(e="",t=!1){return t?(m(),Ce(Ze,null,e)):g(Ze,null,e)}function Nt(e){return e==null||typeof e=="boolean"?g(Ze):ce(e)?g(se,null,e.slice()):ns(e)?Zt(e):g(Ul,null,String(e))}function Zt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:wn(e)}function Sl(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(ce(t))n=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),Sl(e,l()),l._c&&(l._d=!0));return}else{n=32;const l=t._;!l&&!xa(t)?t._ctx=st:l===3&&st&&(st.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ge(t)){if(s&65){Sl(e,{default:t});return}t={default:t,_ctx:st},n=32}else t=String(t),s&64?(n=16,t=[G(t)]):n=8;e.children=t,e.shapeFlag|=n}function vd(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=fe([t.class,s.class]));else if(l==="style")t.style=Le([t.style,s.style]);else if(Il(l)){const i=t[l],o=s[l];o&&i!==o&&!(ce(i)&&i.includes(o))?t[l]=i?[].concat(i,o):o:o==null&&i==null&&!Rl(l)&&(t[l]=o)}else l!==""&&(t[l]=s[l])}return t}function It(e,t,n,s=null){xt(e,t,7,[n,s])}const gd=va();let La=0;function bd(){return La}function yd(e,t,n){const s=e.type,l=(t?t.appContext:e.appContext)||gd,i={uid:La++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Rr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ca(s,l),emitsOptions:ga(s,l),emit:null,emitted:null,propsDefaults:ze,inheritAttrs:s.inheritAttrs,ctx:ze,data:ze,props:ze,attrs:ze,slots:ze,refs:ze,setupState:ze,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=Jc.bind(null,i),e.ce&&e.ce(i),i}let rt=null;const za=()=>rt||st;let Ml,Os;{const e=Dl(),t=(n,s)=>{let l;return(l=e[n])||(l=e[n]=[]),l.push(s),i=>{l.length>1?l.forEach(o=>o(i)):l[0](i)}};Ml=t("__VUE_INSTANCE_SETTERS__",n=>rt=n),Os=t("__VUE_SSR_SETTERS__",n=>Ds=n)}const Js=e=>{const t=rt;return Ml(e),e.scope.on(),()=>{e.scope.off(),Ml(t)}},Do=()=>{rt&&rt.scope.off(),Ml(null)};function Ia(e){return e.vnode.shapeFlag&4}let Ds=!1;function wd(e,t=!1,n=!1){t&&Os(t);const{props:s,children:l}=e.vnode,i=Ia(e);td(e,s,i,t),id(e,l,n||t);const o=i?_d(e,t):void 0;return t&&Os(!1),o}function _d(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Vc);const{setup:s}=n;if(s){Ut();const l=e.setupContext=s.length>1?kd(e):null,i=Js(e),o=Gs(s,e,0,[e.props,l]),r=Tr(o);if(Ht(),i(),(r||e.sp)&&!Yn(e)&&da(e),r){if(o.then(Do,Do),t)return o.then(a=>{Os(!0);try{No(e,a,t)}finally{Os(!1)}}).catch(a=>{Bl(a,e,0,void 0,!0),e.ssrRender=(d,c)=>c("<!---->")});e.asyncDep=o}else No(e,o)}else Ra(e)}function No(e,t,n){ge(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Ee(t)&&(e.setupState=Yr(t)),Ra(e)}function Ra(e,t,n){const s=e.type;e.render||(e.render=s.render||jt);{const l=Js(e);Ut();try{qc(e)}finally{Ht(),l()}}}const Oa=Symbol(),xd={get(e,t){return Ye(e,"get",""),t===Oa?e:e[t]}};function kd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,xd),slots:e.slots,emit:e.emit,expose:t}}function Hl(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Yr(lc(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in $s)return $s[n](e)},has(t,n){return n in t||n in $s}})):e.proxy}function Cd(e){return ge(e)&&"__vccOpts"in e}const K=(e,t)=>uc(e,t,Ds);function Sd(e,t,n){try{Cl(-1);const s=arguments.length;return s===2?Ee(t)&&!ce(t)?ns(t)?g(e,null,[t]):g(e,t):g(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&ns(n)&&(n=[n]),g(e,t,n))}finally{Cl(1)}}const Md="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Li;const Bo=typeof window<"u"&&window.trustedTypes;if(Bo)try{Li=Bo.createPolicy("vue",{createHTML:e=>e})}catch{}const Da=Li?e=>Li.createHTML(e):e=>e,Td="http://www.w3.org/2000/svg",$d="http://www.w3.org/1998/Math/MathML",Qt=typeof document<"u"?document:null,Vo=Qt&&Qt.createElement("template"),Pd={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const l=t==="svg"?Qt.createElementNS(Td,e):t==="mathml"?Qt.createElementNS($d,e):n?Qt.createElement(e,{is:n}):Qt.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>Qt.createTextNode(e),createComment:e=>Qt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Qt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,l,i){const o=n?n.previousSibling:t.lastChild;if(l&&(l===i||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),n),!(l===i||!(l=l.nextSibling)););else{Vo.innerHTML=Da(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const r=Vo.content;if(s==="svg"||s==="mathml"){const a=r.firstChild;for(;a.firstChild;)r.appendChild(a.firstChild);r.removeChild(a)}t.insertBefore(r,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},pn="transition",hs="animation",Ns=Symbol("_vtc"),Na={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Ed=Ge({},ra,Na),Ad=e=>(e.displayName="Transition",e.props=Ed,e),Ld=Ad((e,{slots:t})=>Sd(Tc,zd(e),t)),Pn=(e,t=[])=>{ce(e)?e.forEach(n=>n(...t)):e&&e(...t)},qo=e=>e?ce(e)?e.some(t=>t.length>1):e.length>1:!1;function zd(e){const t={};for(const F in e)F in Na||(t[F]=e[F]);if(e.css===!1)return t;const{name:n="v",type:s,duration:l,enterFromClass:i=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:r=`${n}-enter-to`,appearFromClass:a=i,appearActiveClass:d=o,appearToClass:c=r,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:C=`${n}-leave-active`,leaveToClass:L=`${n}-leave-to`}=e,E=Id(l),S=E&&E[0],R=E&&E[1],{onBeforeEnter:V,onEnter:D,onEnterCancelled:p,onLeave:v,onLeaveCancelled:A,onBeforeAppear:_=V,onAppear:y=D,onAppearCancelled:x=p}=t,P=(F,ae,we,He)=>{F._enterResolve=void 0,F._enterCancelled=He,En(F,ae?c:r),En(F,ae?d:o),we&&we()},B=(F,ae)=>{F._leaveResolve=void 0,F._isLeaving=!1,En(F,f),En(F,L),En(F,C),ae&&ae()},Z=F=>(ae,we)=>{const He=F?y:D,Ae=()=>{ae._enterResolve===Ae&&P(ae,F,we)};ae._enterResolve=Ae,Pn(He,[ae,Ae]),Fo(()=>{En(ae,F?a:i),ae._enterResolve===Ae&&(Jt(ae,F?c:r),qo(He)||jo(ae,s,S,Ae))})};return Ge(t,{onBeforeEnter(F){Pn(V,[F]),Jt(F,i),Jt(F,o)},onBeforeAppear(F){Pn(_,[F]),Jt(F,a),Jt(F,d)},onEnter:Z(!1),onAppear:Z(!0),onLeave(F,ae){F._isLeaving=!0;const we=()=>{F._leaveResolve===we&&B(F,ae)};F._leaveResolve=we,Jt(F,f),F._enterCancelled?(Jt(F,C),Ko(F)):(Ko(F),Jt(F,C)),Fo(()=>{F._leaveResolve===we&&(En(F,f),Jt(F,L),qo(v)||jo(F,s,R,we))}),Pn(v,[F,we])},onEnterCancelled(F){P(F,!1,void 0,!0),Pn(p,[F])},onAppearCancelled(F){P(F,!0,void 0,!0),Pn(x,[F])},onLeaveCancelled(F){B(F),Pn(A,[F])}})}function Id(e){if(e==null)return null;if(Ee(e))return[ai(e.enter),ai(e.leave)];{const t=ai(e);return[t,t]}}function ai(e){return Eu(e)}function Jt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Ns]||(e[Ns]=new Set)).add(t)}function En(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[Ns];n&&(n.delete(t),n.size||(e[Ns]=void 0))}function Fo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let Rd=0;function jo(e,t,n,s){const l=e._endId=++Rd,i=()=>{l===e._endId&&s()};if(n!=null)return setTimeout(i,n);const{type:o,timeout:r,propCount:a}=Od(e,t);if(!o)return s();const d=o+"end";let c=0;const f=()=>{e.removeEventListener(d,C),i()},C=L=>{L.target===e&&++c>=a&&f()};setTimeout(()=>{c<a&&f()},r+1),e.addEventListener(d,C)}function Od(e,t){const n=window.getComputedStyle(e),s=E=>(n[E]||"").split(", "),l=s(`${pn}Delay`),i=s(`${pn}Duration`),o=Uo(l,i),r=s(`${hs}Delay`),a=s(`${hs}Duration`),d=Uo(r,a);let c=null,f=0,C=0;t===pn?o>0&&(c=pn,f=o,C=i.length):t===hs?d>0&&(c=hs,f=d,C=a.length):(f=Math.max(o,d),c=f>0?o>d?pn:hs:null,C=c?c===pn?i.length:a.length:0);const L=c===pn&&/\b(?:transform|all)(?:,|$)/.test(s(`${pn}Property`).toString());return{type:c,timeout:f,propCount:C,hasTransform:L}}function Uo(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,s)=>Ho(n)+Ho(e[s])))}function Ho(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function Ko(e){return(e?e.ownerDocument:document).body.offsetHeight}function Dd(e,t,n){const s=e[Ns];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Tl=Symbol("_vod"),Ba=Symbol("_vsh"),Zi={name:"show",beforeMount(e,{value:t},{transition:n}){e[Tl]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):vs(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:s}){!t!=!n&&(s?t?(s.beforeEnter(e),vs(e,!0),s.enter(e)):s.leave(e,()=>{vs(e,!1)}):vs(e,t))},beforeUnmount(e,{value:t}){vs(e,t)}};function vs(e,t){e.style.display=t?e[Tl]:"none",e[Ba]=!t}const Nd=Symbol(""),Bd=/(?:^|;)\s*display\s*:/;function Vd(e,t,n){const s=e.style,l=Be(n);let i=!1;if(n&&!l){if(t)if(Be(t))for(const o of t.split(";")){const r=o.slice(0,o.indexOf(":")).trim();n[r]==null&&ws(s,r,"")}else for(const o in t)n[o]==null&&ws(s,o,"");for(const o in n){o==="display"&&(i=!0);const r=n[o];r!=null?Fd(e,o,!Be(t)&&t?t[o]:void 0,r)||ws(s,o,r):ws(s,o,"")}}else if(l){if(t!==n){const o=s[Nd];o&&(n+=";"+o),s.cssText=n,i=Bd.test(n)}}else t&&e.removeAttribute("style");Tl in e&&((!l||t!==n)&&(e[Tl]=i?s.display:""),e[Ba]&&(s.display="none"))}const il=/\s*!important$/;function ws(e,t,n){if(ce(n))n.forEach(s=>ws(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))il.test(n)?e.setProperty(t,n.replace(il,""),"important"):e.setProperty(t,n);else{const s=qd(e,t);il.test(n)?e.setProperty(Cn(s),n.replace(il,""),"important"):e[s]=n}}const Wo=["Webkit","Moz","ms"],ui={};function qd(e,t){const n=ui[t];if(n)return n;let s=$t(t);if(s!=="filter"&&s in e)return ui[t]=s;s=Er(s);for(let l=0;l<Wo.length;l++){const i=Wo[l]+s;if(i in e)return ui[t]=i}return t}function Fd(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Be(s)&&n===s}const Go="http://www.w3.org/1999/xlink";function Jo(e,t,n,s,l,i=Ou(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Go,t.slice(6,t.length)):e.setAttributeNS(Go,t,n):n==null||i&&!Lr(n)?e.removeAttribute(t):e.setAttribute(t,i?"":Et(n)?String(n):n)}function Qo(e,t,n,s,l){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Da(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const r=i==="OPTION"?e.getAttribute("value")||"":e.value,a=n==null?e.type==="checkbox"?"on":"":String(n);(r!==a||!("_value"in e))&&(e.value=a),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const r=typeof e[t];r==="boolean"?n=Lr(n):n==null&&r==="string"?(n="",o=!0):r==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(l||t)}function tn(e,t,n,s){e.addEventListener(t,n,s)}function jd(e,t,n,s){e.removeEventListener(t,n,s)}const Xo=Symbol("_vei");function Ud(e,t,n,s,l=null){const i=e[Xo]||(e[Xo]={}),o=i[t];if(s&&o)o.value=s;else{const[r,a]=Wd(t);if(s){const d=i[t]=Qd(s,l);tn(e,r,d,a)}else o&&(jd(e,r,o,a),i[t]=void 0)}}const Hd=/(Once|Passive|Capture)$/,Kd=/^on:?(?:Once|Passive|Capture)$/;function Wd(e){let t,n;for(;(n=e.match(Hd))&&!Kd.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Cn(e.slice(2)),t]}let ci=0;const Gd=Promise.resolve(),Jd=()=>ci||(Gd.then(()=>ci=0),ci=Date.now());function Qd(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const l=n.value;if(ce(l)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const o=l.slice(),r=[s];for(let a=0;a<o.length&&!s._stopped;a++){const d=o[a];d&&xt(d,t,5,r)}}else xt(l,t,5,[s])};return n.value=e,n.attached=Jd(),n}const Yo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Xd=(e,t,n,s,l,i)=>{const o=l==="svg";t==="class"?Dd(e,s,o):t==="style"?Vd(e,n,s):Il(t)?Rl(t)||Ud(e,t,n,s,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Yd(e,t,s,o))?(Qo(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Jo(e,t,s,o,i,t!=="value")):e._isVueCE&&(Zd(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Be(s)))?Qo(e,$t(t),s,i,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),Jo(e,t,s,o))};function Yd(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&Yo(t)&&ge(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return Yo(t)&&Be(n)?!1:t in e}function Zd(e,t){const n=e._def.props;if(!n)return!1;const s=$t(t);return Array.isArray(n)?n.some(l=>$t(l)===s):Object.keys(n).some(l=>$t(l)===s)}const _n=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ce(t)?n=>dl(t,n):t};function ef(e){e.target.composing=!0}function Zo(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const pt=Symbol("_assign"),ol=Symbol("_initialValue");function di(e,t,n){return t&&(e=e.trim()),n&&(e=Ws(e)),e}const vt={created(e,{modifiers:{lazy:t,trim:n,number:s}},l){e.parentNode&&(e.type==="text"?e[ol]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[ol]=e.defaultValue.replace(/\r\n?/g,`
`))),e[pt]=_n(l);const i=s||l.props&&l.props.type==="number";tn(e,t?"change":"input",o=>{o.target.composing||e[pt](di(e.value,n,i))}),(n||i)&&tn(e,"change",()=>{e.value=di(e.value,n,i)}),t||(tn(e,"compositionstart",ef),tn(e,"compositionend",Zo),tn(e,"change",Zo))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const l=t??"",i=e[ol];delete e[ol],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[pt](di(e.value,n,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:l,number:i}},o){if(e[pt]=_n(o),e.composing)return;const r=(i||e.type==="number")&&!/^0\d/.test(e.value)?Ws(e.value):e.value,a=t??"";if(r===a)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===n||l&&e.value.trim()===a)||(e.value=a)}},tf={deep:!0,created(e,t,n){e[pt]=_n(n),tn(e,"change",()=>{const s=e._modelValue,l=ss(e),i=e.checked,o=e[pt];if(ce(s)){const r=Vi(s,l),a=r!==-1;if(i&&!a)o(s.concat(l));else if(!i&&a){const d=[...s];d.splice(r,1),o(d)}}else if(cn(s)){const r=new Set(s);i?r.add(l):r.delete(l),o(r)}else o(Va(e,i))})},mounted:er,beforeUpdate(e,t,n){e[pt]=_n(n),er(e,t,n)}};function er(e,{value:t,oldValue:n},s){e._modelValue=t;let l;if(ce(t))l=Vi(t,s.props.value)>-1;else if(cn(t))l=t.has(s.props.value);else{if(t===n)return;l=At(t,Va(e,!0))}e.checked!==l&&(e.checked=l)}const _s={created(e,{value:t},n){e.checked=At(t,n.props.value),e[pt]=_n(n),tn(e,"change",()=>{e[pt](ss(e))})},beforeUpdate(e,{value:t,oldValue:n},s){e[pt]=_n(s),t!==n&&(e.checked=At(t,s.props.value))}},nn={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,tn(e,"change",()=>{const l=Array.prototype.filter.call(e.options,a=>a.selected).map(a=>n?Ws(ss(a)):ss(a)),i=e.multiple,o=i?cn(e._modelValue)?new Set(l):l:l[0],r=e._pendingValue=[i,i?ce(o)?l.slice():l:o];try{e[pt](o)}finally{bn(()=>{e._pendingValue===r&&(e._pendingValue=void 0)})}}),e[pt]=_n(s)},mounted(e,{value:t,modifiers:{number:n}}){tr(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[pt]=_n(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!nf(t,s[1],s[0]))&&tr(e,t,n)}};function nf(e,t,n){if(!n||ce(e))return At(e,t);if(cn(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function tr(e,t,n=!1){const s=e.multiple,l=ce(t);if(!(s&&!l&&!cn(t))){for(let i=0,o=e.options.length;i<o;i++){const r=e.options[i],a=ss(r);if(s)if(l){const d=typeof a;d==="string"||d==="number"?r.selected=t.some(c=>String(c)===String(a)):r.selected=Vi(t,a)>-1}else r.selected=t.has(a)||n&&typeof a=="string"&&t.has(Ws(a));else if(At(ss(r),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function ss(e){return"_value"in e?e._value:e.value}function Va(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const sf=["ctrl","shift","alt","meta"],lf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>sf.some(n=>e[`${n}Key`]&&!t.includes(n))},wt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((l,...i)=>{for(let o=0;o<t.length;o++){const r=lf[t[o]];if(r&&r(l,t))return}return e(l,...i)}))},of={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},on=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join("."),l=n[s];if(l)return l;const i=t.some(o=>o==="left"||o==="right");return n[s]=(o=>{if(!("key"in o))return i?e(o):void 0;const r=Cn(o.key);if(t.some(a=>a===r||of[a]===r))return e(o)})},rf=Ge({patchProp:Xd},Pd);let nr;function af(){return nr||(nr=rd(rf))}const uf=((...e)=>{const t=af().createApp(...e),{mount:n}=t;return t.mount=s=>{const l=df(s);if(!l)return;const i=t._component;!ge(i)&&!i.render&&!i.template&&(i.template=l.innerHTML),l.nodeType===1&&(l.textContent="");const o=n(l,!1,cf(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),o},t});function cf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function df(e){return Be(e)?document.querySelector(e):e}const Qs=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:"Autres",icon:"shapes",fields:[{key:"today",label:"Date du jour",kind:"date"},{key:"free",label:"Texte libre",kind:"free"},{key:"barcode",label:"Code-barres",kind:"barcode"},{key:"qr",label:"QR code",kind:"qr"},{key:"line",label:"Ligne",kind:"line"},{key:"rect",label:"Rectangle",kind:"rect"}]}],qa=Qs.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),eo=Object.fromEntries(qa.map(e=>[e.key,e]));qa.filter(e=>e.kind==="text");function An(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}An({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),An({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),An({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),An({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),An({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),An({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),An({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Fa=e=>`${e.ct_id} — ${e.mo_categorie}`;function to(){return new Date().toLocaleDateString("fr-FR")}function no(e){return eo[e]?.label||e}function ff(e,t){return e==="today"?to():e==="free"?"Texte saisi":t?.[e]??""}const at=3.7795,xn=(e,t,n)=>Math.min(n,Math.max(t,e)),Ie=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Je=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Ie(e,t)).replace(".",",");let pf=0;const ls=()=>"e"+Date.now().toString(36)+(pf++).toString(36),ja={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},Ua={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},Xs={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},Qn={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Bt(e){return{id:ls(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...ja},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...Ua}}}function Vn(e){const n=eo[e]?.kind||"text";let s;switch(n){case"barcode":s=Bt("barcode"),Object.assign(s,{source:"ct_id",w:44,h:11}),s.style.size=5.5,s.style.font="plex-mono",s.style.align="center",s.style.padding=0;break;case"qr":s=Bt("qr"),Object.assign(s,{source:"ct_id",w:14,h:14}),s.style.padding=0;break;case"line":s=Bt("line"),Object.assign(s,{w:30,h:1});break;case"rect":s=Bt("rect"),Object.assign(s,{w:24,h:12});break;case"free":s=Bt("text"),Object.assign(s,{source:"free",text:"Texte libre",w:26,h:5});break;default:s=Bt("text"),Object.assign(s,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return s}function $l(e){if(e.name)return e.name;if(e.type==="line")return"Ligne";if(e.type==="image")return`Image · ${e.fileName||"sans nom"}`;if(e.type==="rect")return"Rectangle";const t=e.source==="free"?(e.text||"Texte libre").slice(0,24):no(e.source);return e.type==="barcode"?`Code-barres · ${t}`:e.type==="qr"?`QR · ${t}`:t}function mf(e){const t=Bt(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...ja,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...Ua,...e.shape||{}}}}const hf={global:"national",group:"region",user:"personal"},vf={national:"global",region:"group",personal:"user",file:"user"},so=e=>vf[e]||"user",Ha=e=>hf[e]||"personal",gf=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,lo=["free","today","input"],Bs=e=>typeof e=="string"&&gf.test(e),Ka=e=>typeof e=="string"&&!!eo[e]&&!lo.includes(e)&&!Bs(e);function Wt(e){if(!e||typeof e!="object"||!e.label)throw new Error("Modèle invalide");const t=e.schemaVersion===2,n=e.sheet||{},s=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},l=(e.elements||[]).map(mf);for(const i of l)typeof i.source=="string"&&i.source.startsWith("t_")&&Ka(i.source.slice(2))&&s[i.source]?.demo!==!1&&(!s[i.source]||s[i.source].template==="demo:"+i.source.slice(2))&&(delete s[i.source],i.source=i.source.slice(2)),[0,90,180,270].includes(i.rotation)||(i.rotation=0);return{schemaVersion:2,id:t?null:e.id||null,scope:t?e.scope?Ha(e.scope):null:e.scope||null,group:e.group||null,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(i=>typeof i=="string"):[],fields:s,label:{...Xs,...e.label},elements:l,images:Array.isArray(e.images)?e.images.filter(i=>i&&i.id&&i.src):[],sheet:{...Qn,...n,custom:{...Qn.custom,...n.custom||{}},margins:{...Qn.margins,...n.margins||{}},gap:{...Qn.gap,...n.gap||{}}},origin:e.origin||null}}function bf(e){const t=new Set;for(const n of e.elements||[])!n.source||lo.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function io(e){const t={},n=(e.elements||[]).map(s=>{const l=JSON.parse(JSON.stringify(s));for(const i of Object.keys(l))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(i)||delete l[i];if((l.type==="line"||l.type==="rect"||l.type==="image")&&(l.source=null),Ka(l.source)){const i="t_"+l.source;t[i]={label:no(l.source),group:"Démonstration",kind:"template",template:"demo:"+l.source},l.source=i}else l.source&&!lo.includes(l.source)&&e.fields?.[l.source]&&(t[l.source]=e.fields[l.source]);return l});return{schemaVersion:2,name:e.name||"Modèle sans nom",description:e.description||"",table:e.table||"",types:e.types||[],scope:so(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(s=>({...s})),origin:e.origin||null}}function $e(e,t,n,s,l,i={},o={}){const r=Bt("text");return{...r,source:e,x:t,y:n,w:s,h:l,style:{...r.style,...i},...o}}function Kl(){const e=Vn("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=Vn("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=Vn("line");Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25;const s=[$e("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),$e("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),$e("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),$e("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),$e("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,$e("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),$e("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,$e("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})];return Wt({table:"ca_objects",name:"Contenant 70 × 37",label:{...Xs},elements:s,sheet:JSON.parse(JSON.stringify(Qn))})}const Vs={set:{kind:"set",kindLabel:"Ensemble",title:"",back:"Retour à l'ensemble",records:[]},search:{kind:"search",kindLabel:"Recherche",title:"",back:"Retour aux résultats",records:[]}},Wa="labelstudio",Ga=1,Wl=typeof window<"u"&&window.parent!==window;function qs(e,t={}){if(Wl)try{window.parent.postMessage({ns:Wa,v:Ga,type:e,...t},location.origin)}catch{}}let zi=null;function sr(e){zi=e}async function Gl({refresh:e=!1,force:t=!1}={}){if(!t&&zi&&await zi()===!1)return!1;if(Wl)return qs("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let s=!1;try{s=!!window.opener&&window.opener.location.origin===location.origin}catch{s=!1}if(s)return window.close(),!0;const l=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=l,!0}function yf(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(Wl?qs("navigate",{url:e}):location.href=e)}Wl&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==Wa||t.v!==Ga||t.type==="close-request"&&Gl()});const Qe=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,me=!!(Qe&&Qe.apiBase);class hl extends Error{constructor(t,n,s=0,l=null){super(n),this.code=t,this.status=s,this.details=l}}let lr=!1;function fi(){return lr||(lr=!0,qs("session-expired")),new hl("SESSION_EXPIRED","Votre session CollectiveAccess a expiré : reconnectez-vous.",401)}async function ir(e,t,{query:n=null,body:s=null}={}){if(!me)throw new hl("NOT_AVAILABLE","API du plugin indisponible (démonstration).");let l=Qe.apiBase.replace(/\/$/,"")+"/"+t;if(n){const d=new URLSearchParams;for(const[f,C]of Object.entries(n))C!=null&&d.append(f,String(C));const c=d.toString();c&&(l+="?"+c)}const i={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(i["Content-Type"]="application/json",i["X-CSRF-Token"]=Qe.csrfToken||"");let o;try{o=await fetch(l,{method:e,headers:i,credentials:"same-origin",body:s===null?void 0:JSON.stringify(s)})}catch{throw new hl("NETWORK","Le serveur ne répond pas.",0)}if(!(o.headers.get("Content-Type")||"").includes("application/json"))throw fi();let a;try{a=await o.json()}catch{throw fi()}if(!a||a.ok!==!0){const d=a&&a.error||{};throw d.code==="SESSION_EXPIRED"?fi():new hl(d.code||"INTERNAL",d.message||"Erreur du serveur.",o.status,d.details||null)}return{data:a.data,meta:a.meta||null,status:o.status}}const Ve={get:(e,t)=>ir("GET",e,{query:t}),post:(e,t)=>ir("POST",e,{body:t||{}})},Ja=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,Qa=`/*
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
`;function or(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||or(Ja,"ls-qrcode"),or(Qa,"ls-render"));const Ft=window.LabelStudioPrint,wf=ie(!1),Xa=ie(0);let rr=null;function Ya(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function _f(e=Ya()){if(rr===e)return;rr=e,Ft.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(Ft.fontFaces))for(const s of Object.keys(Ft.fontFaces[n].files))t.push({family:n,weight:parseInt(s,10),style:s.endsWith("i")?"italic":"normal"});Ft.whenFontsReady(t,n=>{n&&console.warn("labelstudio : polices",n.code,n.message),Ft.clearCache(),wf.value=!0,Xa.value++},8e3)}function Za(e,t){const n=t.map((s,l)=>l);return Array.isArray(e.records)?e.records.filter(s=>s>=0&&s<t.length):n}function rn(e,t){return{...Ft.layout({label:t},e),label:t}}function Ys(e,t,n,s=200){const l=Za(t,n),i=Ft.paginate({template:{label:e.label},sheet:t,records:l},{maxPages:s});for(const o of i)for(const r of o.cells)r.rec!==null&&(r.rec=l[r.rec]);return i}const xf=`/*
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
`,kf=e=>new Promise(t=>setTimeout(t,e));function Cf(){return Qe&&Qe.settings&&Qe.settings.singlePageEngine||"server"}function eu(e){return me?e<=1&&Cf()==="browser"?"browser":"server":"browser"}async function Sf(e,t=()=>{},n=null){let{data:s}=await Ve.post("Jobs",e);for(t(s);s.status==="queued"||s.status==="running";){if(n&&n.aborted)throw await Ve.post("JobCancel",{id:s.id}).catch(()=>{}),Object.assign(new Error("Impression annulée."),{code:"CANCELLED"});await kf(1e3),s=(await Ve.get("Job",{id:s.id})).data,t(s)}if(s.status!=="done"){const l=s.error||{};throw Object.assign(new Error(l.message||"La production du PDF a échoué."),{code:l.code||"ENGINE_FAILED",job:s})}return s}function Mf(e,t){const n=e.downloadUrl||Qe.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Tf(e,t){const n=Mf(e,t?"attachment":"inline");if(t){const s=document.createElement("a");s.href=n,s.download=e.fileName||"etiquettes.pdf",document.body.appendChild(s),s.click(),s.remove()}else window.open(n,"_blank","noopener")}function $f(e){return new Promise((t,n)=>{const s=document.createElement("iframe");s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(s);const l=s.contentWindow,i=s.contentDocument,o=new URL(Ya(),location.href).href,r={v:1,inputs:{},today:to(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:o},a=Ft.paperSize(r.sheet);i.open(),i.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Étiquettes</title></head><body></body></html>'),i.close();const d=i.createElement("style");d.textContent=xf+`
@page { size: ${a.w}mm ${a.h}mm; margin: 0; }`,i.head.appendChild(d);for(const L of[Ja,Qa]){const E=i.createElement("script");E.textContent=L,i.head.appendChild(E)}const c=Date.now(),f=()=>{setTimeout(()=>s.remove(),1e3)},C=()=>{const L=l.LS_RESULT;if(!L&&Date.now()-c<3e4){setTimeout(C,50);return}if(!L||!L.ok){f(),n(Object.assign(new Error(L&&L.message||"Le rendu des étiquettes a échoué."),{code:L&&L.code||"RENDER"}));return}l.addEventListener("afterprint",f),l.focus(),l.print(),t({pages:L.pages,labels:L.labels})};l.LabelStudioPrint.run(r),C()})}async function oo(e){const t=Ft.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?me?"server":"browser":eu(t);if(n==="browser"){const i=Date.now(),o=await $f({template:e.template,sheet:e.sheet,records:e.records.map(Pf),inputs:e.inputs||{}});return me&&Ve.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:o.labels,pages:o.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-i,device:e.device||"desktop"}}).catch(()=>{}),{...o,engine:n}}const s={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(i=>i._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?s.template=e.template:e.revision!=null&&(s.revision=e.revision);const l=await Sf(s,e.onProgress);return e.purpose!=="preview"&&Tf(l,e.download),{pages:l.pages,labels:l.labelsTotal,engine:n,job:l}}function Pf(e){const t={};for(const[n,s]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=s);return{id:e?._id??null,type:e?._type??null,values:t}}const ro=e=>({...JSON.parse(JSON.stringify(Qn)),...e});function Fs(e,t,n,s,l,i,o={}){const r=Vn(e);return Object.assign(r,{source:t,x:n,y:s,w:l,h:i},o)}function tu(e,t,n,s,l,i={}){return $e("free",t,n,s,l,i,{text:e})}function Ef(){const e=Kl();return e.name="Contenant 70 × 37",e}function Af(){return Wt({name:"Sachet 21 × 38",label:{...Xs,width:21,height:38,safety:1},elements:[$e("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),$e("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),Fs("qr","mo_inventaire",2.5,7.8,16,16),$e("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),$e("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),$e("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:ro({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function nu(){return Wt({name:"MED · Emplacement de palette 99,1 × 38,1",label:{...Xs,width:99.1,height:38.1,safety:2},elements:[$e("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),$e("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),Fs("barcode","lo_emplacement",3,25.5,62,10),Fs("qr","lo_emplacement",70,3,26,26),tu("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:ro({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function Lf(){const e=Bt("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=Vn("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Wt({name:"MED · Palette A6 105 × 148",label:{...Xs,width:105,height:148,safety:4},elements:[e,tu("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),$e("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),$e("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),$e("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),$e("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),$e("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,$e("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),$e("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),$e("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),$e("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),$e("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),$e("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),Fs("qr","ct_id",6,83,38,38),$e("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),$e("lo_emplacement",48,92,51,6,{size:10}),$e("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),Fs("barcode","ct_id",6,126,93,17,{style:{...Vn("barcode").style,size:8}})],sheet:ro({allowPaperChange:!0})})}function zf(){return[Ef(),Af(),nu(),Lf()]}const ar="labelstudio.library.v1",su="labelstudio.admin.v1",js=me&&(Qe.user&&Qe.user.groups||[]).find(e=>e.member!==!1)||null,ao=me?js?js.name:"Mon groupe":"Méditerranée",uo=me?js?js.code:"":"MED",qn={national:{label:"National",badge:"National",icon:"globe",shared:!0},region:{label:"Ma région",badge:"Région",icon:"pin",shared:!0},personal:{label:"Mes modèles",badge:"Personnel",icon:"user",shared:!1},file:{label:"Fichier",badge:"Fichier",icon:"file",shared:!1}},If={async list(){try{const e=localStorage.getItem(ar);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(ar,JSON.stringify(e))}},vl=If,Ne=lt({ready:!1,items:[]}),Xn=lt({admin:localStorage.getItem(su)==="1"});Ue(()=>Xn.admin,e=>localStorage.setItem(su,e?"1":"0"));const ur=()=>me?Qe.rights||{}:{editTemplates:!0,manageShared:Xn.admin},Kt=e=>e==="personal"?!!ur().editTemplates:e==="national"||e==="region"?!!ur().manageShared:!1;function Jl(e){const t="s"+e.id,n=Ha(e.scope),s=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},l=Wt({...s,scope:e.scope});return Object.assign(l,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:l}}function co(e,t=e.id){const n=Ne.items.findIndex(s=>s.id===t);n>=0?Ne.items.splice(n,1,e):Ne.items.push(e)}async function Rf(e){const t=[];let n=0;for(;;){const{data:s,meta:l}=await Ve.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const i of s)try{t.push(Jl(i))}catch{}if(n+=s.length,!s.length||!l||l.total==null||n>=l.total)break}return Ne.items=t,Ne.ready=!0,t}function gl(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const Of=["national","national","region","region"];async function Df(e=null){if(me)return Rf(e);let t=await vl.list();if(t===null){const s=zf();t=s.map((o,r)=>(o.id="m"+ls(),gl(o,Of[r]||"national")));const l=JSON.parse(JSON.stringify(s[0]));l.id="m"+ls(),l.name="Contenant 70 × 37 — sans QR code",l.elements=l.elements.filter(o=>o.type!=="qr");const i=l.elements.find(o=>o.source==="op_nom");i&&(i.w=66),t.push(gl(l,"personal")),await vl.writeAll(t)}let n=!1;return t=t.map(s=>{if(!String(s.name||"").startsWith("MED · Emplacement de tablette"))return s;n=!0;const l=nu();return l.id=s.id,{...gl(l,s.scope),updatedAt:Date.now()}}),n&&await vl.writeAll(t),Ne.items=t.map(s=>{try{const l=s.scope||"personal";return{...s,scope:l,template:Wt({...s.template,id:s.id,name:s.name,scope:l})}}catch{return null}}).filter(Boolean),Ne.ready=!0,Ne.items}const fo=()=>vl.writeAll(Ne.items),nt=e=>Ne.items.find(t=>t.id===e)||null,Mt=e=>Ne.items.filter(t=>t.scope===e);async function Zs(e,t){if(!Kt(t))throw new Error("Enregistrement non autorisé dans cet espace");if(me){const l=e.id?nt(e.id):null,i=l&&l.scope===t,o={id:i?l.serverId:null,scope:so(t),template:io({...e,scope:t})};i&&(o.revision=l.revision),t==="region"&&(o.groupId=l?.group?.id??js?.id??null);const{data:r}=await Ve.post("TemplateSave",o),a=Jl(r);return co(a,i?l.id:a.id),e.id=a.id,e.scope=t,a}(!e.id||e.scope!==t||!nt(e.id))&&(e.id="m"+ls()),e.scope=t;const n=gl(e,t),s=Ne.items.findIndex(l=>l.id===e.id);return s>=0?Ne.items.splice(s,1,n):Ne.items.push(n),await fo(),n}async function lu(e,t){const n=nt(e);if(!(!n||!Kt(n.scope))){if(me){const{data:s}=await Ve.post("TemplateSave",{id:n.serverId,revision:n.revision,scope:so(n.scope),groupId:n.group?.id??null,template:io({...n.template,name:t})});co(Jl(s),e);return}n.name=t,n.template.name=t,n.updatedAt=Date.now(),await fo()}}async function Nf(e){const t=nt(e);if(!t)return null;if(me){const{data:s}=await Ve.post("TemplateDuplicate",{id:t.serverId,name:is(`${t.name} (copie)`)}),l=Jl(s);return co(l),l}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=is(`${t.name} (copie)`),Zs(n,"personal")}async function iu(e){const t=nt(e);!t||!Kt(t.scope)||(me&&await Ve.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Ne.items=Ne.items.filter(n=>n.id!==e),await fo())}function is(e){const t=new Set(Ne.items.map(s=>s.name));if(!t.has(e))return e;let n=2;for(;t.has(`${e} (${n})`);)n++;return`${e} (${n})`}async function po(e){if(!e)throw new Error("Aucun fichier.");if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(`« ${e.name} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).`);if(e.size>5*1024*1024)throw new Error("Fichier trop volumineux (5 Mo au maximum).");let t;try{t=JSON.parse(await e.text())}catch{throw new Error(`« ${e.name} » est illisible : le contenu n'est pas du JSON valide.`)}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(`« ${e.name} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.`);const s=Wt(t);return s.id=null,s.scope="file",s}const Bf={record:{kindLabel:"Fiche",back:"Retour à la fiche"},ids:{kindLabel:"Sélection",back:"Retour aux résultats"},set:{kindLabel:"Ensemble",back:"Retour à l'ensemble"},find:{kindLabel:"Recherche",back:"Retour aux résultats"}},ye=lt({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:"Fermer",title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0});function cr(e){Object.assign(ye,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||Qe.returnUrl||null,...Bf[e.kind]})}async function Vf(){if(!me)return;const e=Qe.context||{};try{if(e.sel)cr((await Ve.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:Qe.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),cr((await Ve.post("Selection",t)).data);const n=new URL(location.href);for(const s of["ctx","id","set_id","find_type"])n.searchParams.delete(s);n.searchParams.set("sel",ye.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(ye,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:"Fermer"})}catch(t){ye.error=t}ye.ready=!0}function qf(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function ou(e){const t=e&&e.id?nt(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([s])=>Bs(s)&&!String(e.fields[s].template||"").startsWith("demo:")).map(([s,l])=>({key:s,definition:l}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function ru(e,t,n,s){const l=Qe.limits&&Qe.limits.recordsPerRequest||1e3,i=[];let o={},r=0;for(let a=0;a<t.length;a+=l){const{data:d}=await Ve.post("Records",{table:e,ids:t.slice(a,a+l),...n});for(const c of d.records)i.push(qf(c));o={...o,...d.fieldErrors||{}},r+=(d.missing||[]).length+(d.denied||[]).length,s&&s(Math.min(t.length,a+l))}return{records:i,errors:o,missing:r}}let Ln=null;async function au(e){if(!me||!e||!ye.ids.length)return;const{key:t,body:n}=ou(e);if(ye.recordsKey===t)return;if(Ln&&Ln.key===t)return Ln.p;ye.loading=!0,ye.progress=0;const s=(async()=>{try{if(!n.templateId&&!n.fields.length)ye.records=ye.ids.map(l=>({_id:l,_type:null,_title:""}));else{const l=await ru(ye.table,ye.ids,n,i=>{ye.progress=i});if(Ln?.key!==t)return;ye.records=l.records,ye.fieldErrors=l.errors,ye.missing=l.missing}ye.recordsKey=t}catch(l){ye.error=l}finally{Ln?.key===t&&(ye.loading=!1,Ln=null)}})();return Ln={key:t,p:s},s}const rl=lt({});function Ff(e){if(!me||!e||!ye.ids.length)return null;const{key:t,body:n}=ou(e);return t in rl||(rl[t]=null,(n.templateId||n.fields.length)&&ru(ye.table,ye.ids.slice(0,1),n).then(s=>{rl[t]=s.records[0]||null}).catch(()=>{})),rl[t]}const jf=Qs.find(e=>e.id==="au"),dr=["flag","box","shapes","pin","layers"],Xt=lt({table:null,type:null,fields:[],loading:!1,error:null});async function Uf(e,t=null){if(!(!me||!e)&&!(Xt.table===e&&Xt.type===t&&Xt.fields.length)){Xt.loading=!0;try{const{data:n}=await Ve.get("Fields",{table:e,type:t||null,mode:"editor"});Object.assign(Xt,{table:e,type:t,fields:n.fields.filter(s=>s.enabled!==!1),error:null})}catch(n){Xt.error=n}finally{Xt.loading=!1}}}const pi=K(()=>{if(!me)return Qs;const e=new Map;for(const n of[...Xt.fields].sort((s,l)=>s.rank-l.rank)){const s=n.group||"Fiche";e.has(s)||e.set(s,[]),e.get(s).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,s],l)=>({id:"g"+l,label:n,icon:dr[l%dr.length],fields:s})),jf]});function Hf(e){const t=Xt.fields.find(s=>s.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const uu="labelstudio.template.v1",cu="labelstudio.ui.v1";function Kf(){try{const e=localStorage.getItem(uu);if(e)return Wt(JSON.parse(e))}catch(e){console.warn("Modèle local illisible, modèle par défaut chargé",e)}return Kl()}function Wf(){try{return JSON.parse(localStorage.getItem(cu)||"{}")}catch{return{}}}const al=Wf(),w=lt({template:Kf(),ui:{view:al.view==="sheet"?"sheet":"label",mode:al.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...al.grid||{}},smartGuides:al.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),je=lt(me?[{}]:[...Vs.set.records,...Vs.search.records]);if(me){let e=0;Ue(()=>JSON.stringify([w.template.fields,w.template.table,ye.ids.length]),async()=>{const t=++e,n=ye.ids.slice(0,50),s=Object.entries(w.template.fields||{}).filter(([l,i])=>Bs(l)&&!String(i.template||"").startsWith("demo:")).map(([l,i])=>({key:l,definition:i}));if(!n.length||!s.length){je.splice(0,je.length,...n.length?n.map(l=>({_id:l})):[{}]);return}try{const{data:l}=await Ve.post("Records",{table:ye.table,ids:n,fields:s});if(t!==e)return;const i=l.records.map(o=>({...o.values,_id:o.id,_type:o.type,_title:o.title}));je.splice(0,je.length,...i.length?i:[{}])}catch{}}),Ue(()=>w.template.table||ye.table,t=>Uf(t,w.template.types?.[0]||null),{immediate:!0})}const vn={fit:null,actual:null,zoomIn:null,zoomOut:null};Ue(()=>[w.ui.view,w.ui.mode,w.ui.grid,w.ui.smartGuides,w.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}=w.ui;localStorage.setItem(cu,JSON.stringify({view:e,mode:t,grid:n,smartGuides:s,panelOpen:l}))},{deep:!0});const Fn=[],Us=[],Pl=lt({canUndo:!1,canRedo:!1});let an=JSON.stringify(w.template),Es=0,El=null;function mo(e){try{localStorage.setItem(uu,e),w.ui.savedAt=Date.now()}catch(t){console.warn(t)}}function du(){Pl.canUndo=Fn.length>0,Pl.canRedo=Us.length>0}function kn(){clearTimeout(El),El=null;const e=JSON.stringify(w.template);e!==an&&(Fn.push(an),Fn.length>200&&Fn.shift(),Us.length=0,an=e,mo(e),du())}Ue(()=>w.template,()=>{Es||(clearTimeout(El),El=setTimeout(kn,300))},{deep:!0});function Ii(){Es++}function fu(){Es=Math.max(0,Es-1),Es||kn()}function pu(e){w.template=JSON.parse(e),mo(e);const t=new Set(w.template.elements.map(n=>n.id));w.ui.selected=w.ui.selected.filter(n=>t.has(n)),du()}function Ri(){kn(),Fn.length&&(Us.push(an),an=Fn.pop(),pu(an))}function Al(){kn(),Us.length&&(Fn.push(an),an=Us.pop(),pu(an))}const yt=K(()=>w.template.elements.filter(e=>w.ui.selected.includes(e.id)));function mu(e){const t=w.ui.selected;w.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function Gf(){w.ui.selected=w.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Ll(e){if(!e.length)return null;const t=Math.min(...e.map(i=>i.x)),n=Math.min(...e.map(i=>i.y)),s=Math.max(...e.map(i=>i.x+i.w)),l=Math.max(...e.map(i=>i.y+i.h));return{x:t,y:n,w:s-t,h:l-n}}function hu(e,t,n){const s=w.template.label,l=Vn(e);if(me){const d=w.template.table||ye.table||"ca_objects";if((l.type==="barcode"||l.type==="qr")&&!Bs(l.source)&&(l.source=d+".idno"),Bs(l.source)&&!w.template.fields[l.source]){const c=Hf(l.source)||(l.source===d+".idno"?{label:"Numéro",group:"Fiche",kind:"bundle",bundle:l.source}:null);c&&(w.template.fields[l.source]=c)}}l.w=Math.min(l.w,Math.max(1,s.width-2*s.safety)),l.h=Math.min(l.h,Math.max(.5,s.height-2*s.safety)),l.type==="qr"&&(l.w=l.h=Math.min(l.w,l.h));const i=t??s.width/2,o=n??s.height/2;let r=i-l.w/2,a=o-l.h/2;if(w.ui.grid.snap){const d=w.ui.grid.step;r=Math.round(r/d)*d,a=Math.round(a/d)*d}return l.x=Ie(xn(r,0,Math.max(0,s.width-l.w))),l.y=Ie(xn(a,0,Math.max(0,s.height-l.h))),w.template.elements.push(l),w.ui.selected=[l.id],w.ui.panelTab="element",l}const Jf=200*1024;function Qf({name:e,src:t,width:n,height:s}){w.template.images||(w.template.images=[]);const l={id:ls(),name:e,src:t,width:n,height:s};return w.template.images.push(l),l}function Xf(e){w.template.images=(w.template.images||[]).filter(t=>t.id!==e),w.template.elements=w.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function Yf(e){return(w.template.images||[]).find(t=>t.id===e)||null}function vu(e,t,n){const s=Yf(e);if(!s)return null;const l=w.template.label,i=Bt("image"),o=Math.max(1,l.width-2*l.safety),r=Math.max(1,l.height-2*l.safety),a=s.width&&s.height?s.width/s.height:1;let d=Math.min(25,o),c=d/a;c>r&&(c=r,d=c*a),Object.assign(i,{imageId:e,fileName:s.name,fit:"contain",w:Ie(d),h:Ie(c)}),i.style.padding=0;const f=t??l.width/2,C=n??l.height/2;return i.x=Ie(xn(f-d/2,0,Math.max(0,l.width-d))),i.y=Ie(xn(C-c/2,0,Math.max(0,l.height-c))),w.template.elements.push(i),w.ui.selected=[i.id],i}function xs(){const e=new Set(w.ui.selected);w.template.elements=w.template.elements.filter(t=>!e.has(t.id)||t.locked),w.ui.selected=[]}function ks(){const e=yt.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=ls(),n.x=Ie(t.x+2),n.y=Ie(t.y+2),n.locked=!1,n});e.length&&(w.template.elements.push(...e),w.ui.selected=e.map(t=>t.id))}function Zf(e,t){for(const n of yt.value)n.locked||(n.x=Ie(n.x+e),n.y=Ie(n.y+t))}function fr(e){const t=yt.value.filter(l=>!l.locked);if(!t.length)return;const n=w.template.label,s=t.length>1?Ll(t):{x:0,y:0,w:n.width,h:n.height};for(const l of t)e==="left"&&(l.x=s.x),e==="hcenter"&&(l.x=s.x+(s.w-l.w)/2),e==="right"&&(l.x=s.x+s.w-l.w),e==="top"&&(l.y=s.y),e==="vcenter"&&(l.y=s.y+(s.h-l.h)/2),e==="bottom"&&(l.y=s.y+s.h-l.h),l.x=Ie(l.x),l.y=Ie(l.y)}function pr(e){const t=yt.value.filter(c=>!c.locked);if(t.length<3)return;const n=e==="x"?"x":"y",s=e==="x"?"w":"h",l=[...t].sort((c,f)=>c[n]-f[n]),i=l[0],o=l[l.length-1],r=l.reduce((c,f)=>c+f[s],0),a=(o[n]+o[s]-i[n]-r)/(l.length-1);let d=i[n];for(const c of l)c[n]=Ie(d),d+=c[s]+a}function mr(e){const t=w.template.elements,n=new Set(w.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const l=t.filter(o=>n.has(o.id)),i=t.filter(o=>!n.has(o.id));w.template.elements=e==="front"?[...i,...l]:[...l,...i];return}const s=[...t];if(e==="up")for(let l=s.length-2;l>=0;l--)n.has(s[l].id)&&!n.has(s[l+1].id)&&([s[l],s[l+1]]=[s[l+1],s[l]]);else for(let l=1;l<s.length;l++)n.has(s[l].id)&&!n.has(s[l-1].id)&&([s[l],s[l-1]]=[s[l-1],s[l]]);w.template.elements=s}function ep(e,t){const n=[...w.template.elements],[s]=n.splice(e,1);n.splice(t,0,s),w.template.elements=n}function qe(e,t="info"){w.ui.toast={msg:e,kind:t,t:Date.now()};const n=w.ui.toast.t;setTimeout(()=>{w.ui.toast?.t===n&&(w.ui.toast=null)},3200)}function tp(){const e=Kl();e.name="Nouveau modèle",rs(e,{asNew:!0})}function np(){const e=JSON.stringify(io(w.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),s=(w.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=`etiquette-${s||"modele"}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),qe("Modèle exporté")}function sp(e){const t=Wt(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",rs(t,{asNew:!0}),qe(`Modèle « ${t.name} » chargé depuis le fichier`)}function hr(e,t){const n=w.template.label;n.width=Ie(e),n.height=Ie(t)}async function Hs(){if(!w.ui.printing){kn(),w.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(w.template)),t=await oo({template:e,templateId:null,sheet:e.sheet,records:je,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.engine==="server"&&qe(`Planche d'essai prête : ${t.labels} étiquette(s), ${t.pages} page(s)`)}catch(e){console.error(e),qe(e.message||"L'impression de la planche d'essai a échoué","error")}finally{w.ui.printing=!1}}}function jn(e){return Array.isArray(e)?"["+e.map(jn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+jn(e[t])).join(",")+"}":JSON.stringify(e??null)}const os=ie(null),Oi=K(()=>os.value===null||jn(w.template)!==os.value),gu=K(()=>!!w.template.id&&!!nt(w.template.id)&&Kt(w.template.scope));async function vr(e=null){await Df(e);const t=w.template.id?nt(w.template.id):null;t?os.value=jn(t.template):w.template.id&&(w.template.id=null,w.template.scope!=="file"&&(w.template.scope=null))}function rs(e,{asNew:t=!1}={}){kn(),w.template=Wt(JSON.parse(JSON.stringify(e))),w.ui.selected=[],os.value=t?null:jn(w.template),kn()}async function gr(){if(!gu.value)return!1;const e=await Zs(w.template,w.template.scope);return os.value=jn(e.template),mo(JSON.stringify(w.template)),qe(`Modèle « ${w.template.name} » enregistré`),!0}async function lp(e,t){w.template.name=e,w.template.id=null;const n=await Zs(w.template,t);w.template.id=n.id,w.template.scope=t,os.value=jn(n.template),kn(),qe(`Modèle « ${e} » enregistré`)}const bu=/SM-X30\d/i;function ip(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const mi=new URLSearchParams(location.search).get("appareil"),hi=ip("comodo_appareil");function op(){return mi==="tablette"||mi==="ordinateur"?{tablet:mi==="tablette",source:"paramètre"}:hi==="tablette"||hi==="ordinateur"?{tablet:hi==="tablette",source:"cookie"}:bu.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const as=lt(op());!as.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{bu.test(e.model||"")&&Object.assign(as,{tablet:!0,source:"client hint"})}).catch(()=>{});const rp=new URLSearchParams(location.search),vi=rp.get("from"),De=lt({name:"editor",templateId:null}),Ql=lt({from:Vs[vi]?vi:"set",fromUrl:!!Vs[vi]}),br={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},yu={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Rt=me?window.LABELSTUDIO_BOOT:null,_t=lt({schema:Rt?Rt.schema&&Rt.schema.state||"error":"ok",engine:Rt?Rt.engine&&Rt.engine.state||"missing":"ok",rights:Rt?Rt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),Jn=()=>!as.tablet&&_t.schema!=="newer"&&!!(_t.rights.editTemplates||_t.rights.manageShared);function ul(e,t){De.name=e,De.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${yu[e]}`),t&&setTimeout(()=>qe(t),0)}function ho(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),s=me?Rt.route&&br[Rt.route]||"print":Ql.fromUrl||as.tablet?"print":"editor";if(De.name=br[t]||s,De.templateId=n||null,["absent","error","outdated"].includes(_t.schema)||De.name!=="install"&&De.name!=="config"&&_t.engine!=="ok"){De.name!=="install"&&ul("install");return}if(De.name==="config"&&!_t.rights.configure)return ul("print","La configuration est réservée aux administrateurs de labelStudio");if(as.tablet&&(De.name==="editor"||De.name==="config"))return ul("print","La modification des modèles se fait sur ordinateur");if(De.name==="editor"&&!Jn())return ul("print","Vous n'avez pas le droit de modifier les modèles")}ho();window.addEventListener("hashchange",ho);function Vt(e,t=null){const n="#/"+(yu[e]||"imprimer")+(t?"/"+t:"");location.hash===n?ho():location.hash=n}const wu=()=>me?ye:Vs[Ql.from];function ap(e){Ql.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const cl=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:"38 × 99,1 mm",w:38,h:99.1},{id:"63x38",label:"63,5 × 38,1 mm",w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:"99,1 × 38,1 mm",w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],vo=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],gi=10,bi=420,Me=(e,t)=>{const n=e.__vccOpts||e;for(const[s,l]of t)n[s]=l;return n},up=["width","height","stroke-width"],cp=["d"],dp={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},s=K(()=>n[t.name]||n.info);return(l,i)=>(m(),b("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(m(!0),b(se,null,ve(s.value,(o,r)=>(m(),b("path",{key:r,d:o},null,8,cp))),128))],8,up))}},O=Me(dp,[["__scopeId","data-v-481046cf"]]),gs=new Map,fp={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;_f();const n=ie(null),s=K(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||w.template?.images||[]).map(c=>c.id+":"+(c.src||"").length),Xa.value]));function l(){const c=t.images||w.template?.images||[],f={label:t.label,elements:t.elements,images:c},C=t.fields||w.template?.fields||null;return Ft.renderLabel(f,t.record,{mode:t.mode==="fields"?"fields":"filled",today:to(),cut:t.cut,editor:!0,fieldLabel:L=>C&&C[L]&&C[L].label||no(L)})}function i(c){let f=gs.get(c);return f||(f=l(),gs.set(c,f),gs.size>300&&gs.delete(gs.keys().next().value)),f.cloneNode(!0)}let o=0,r=null;function a(){if(r=null,o=Date.now(),!n.value)return;const c=i(s.value);n.value.replaceChildren(c)}function d(){if(r)return;const c=Math.max(0,100-(Date.now()-o));c===0?a():r=setTimeout(a,c)}return Ue(s,d),gt(a),kt(()=>clearTimeout(r)),(c,f)=>(m(),b("div",{ref_key:"host",ref:n,class:"lbl",style:Le({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},Xl=Me(fp,[["__scopeId","data-v-bd5a7a9d"]]),pp={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=K(()=>t.template.label),s=K(()=>me?Ff(t.template):t.record),l=K(()=>Math.min(t.maxW/(n.value.width*at),t.maxH/(n.value.height*at),4));return(i,o)=>(m(),b("div",{class:"thumb",style:Le({width:n.value.width*$(at)*l.value+"px",height:n.value.height*$(at)*l.value+"px",borderRadius:n.value.radius*$(at)*l.value+"px"})},[u("div",{class:"inner",style:Le({transform:`scale(${l.value})`})},[g(Xl,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:s.value},null,8,["label","elements","images","fields","record"])],4)],4))}},Ks=Me(pp,[["__scopeId","data-v-cd9e6531"]]),mp={class:"pcap"},hp=["title","onClick"],vp={key:0,class:"more"},gp={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const s=e,l=n,i=ie(null),o=ie(800);let r;gt(()=>{r=new ResizeObserver(([R])=>{o.value=R.contentRect.width}),r.observe(i.value)}),kt(()=>r?.disconnect());const a=K(()=>s.template.label),d=K(()=>rn(s.sheet,a.value)),c=K(()=>Ys(d.value,s.sheet,s.records)),f=K(()=>d.value.paper),C=ie(window.innerHeight),L=()=>{C.value=window.innerHeight};window.addEventListener("resize",L),kt(()=>window.removeEventListener("resize",L));const E=K(()=>Math.min((o.value-8)/(f.value.w*at),(C.value-s.reserve)/(f.value.h*at),1.1)),S=R=>R+"mm";return t({pages:c,layout:d}),(R,V)=>(m(),b("div",{ref_key:"box",ref:i,class:"pages"},[(m(!0),b(se,null,ve(c.value.slice(0,e.maxPages),(D,p)=>(m(),b("div",{key:p,class:"pwrap"},[u("div",mp,"Planche "+M(p+1)+" sur "+M(c.value.length)+" · "+M(D.count)+" étiquette"+M(D.count>1?"s":""),1),u("div",{class:"page",style:Le({width:f.value.w*$(at)*E.value+"px",height:f.value.h*$(at)*E.value+"px"})},[u("div",{class:"scaled",style:Le({transform:`scale(${E.value})`,width:S(f.value.w),height:S(f.value.h)})},[(m(!0),b(se,null,ve(D.cells,v=>(m(),b("div",{key:v.index,class:fe(["cell",{used:v.used,blank:!v.used&&v.rec===null,out:v.out,pick:e.pickable&&p===0}]),style:Le({left:S(v.x),top:S(v.y),width:S(a.value.width),height:S(a.value.height),borderRadius:S(a.value.radius)}),title:e.pickable&&p===0?"Commencer l'impression à cette case":"",onClick:A=>e.pickable&&p===0&&l("start",v.index)},[v.rec!==null?(m(),Ce(Xl,{key:0,label:a.value,elements:e.template.elements,images:e.template.images,record:e.records[v.rec],cut:a.value.showCut},null,8,["label","elements","images","record","cut"])):j("",!0)],14,hp))),128))],4)],4)]))),128)),c.value.length>e.maxPages?(m(),b("p",vp,"+ "+M(c.value.length-e.maxPages)+" planche(s) non affichée(s), incluses dans l'impression.",1)):j("",!0)],512))}},_u=Me(gp,[["__scopeId","data-v-b4093ca9"]]),bp={class:"tablet"},yp={class:"ctxbar"},wp={class:"back",type:"button"},_p={class:"kind"},xp={class:"ctitle"},kp={class:"ccount"},Cp={class:"body"},Sp={class:"choose"},Mp={class:"tabs",role:"tablist"},Tp=["aria-selected","onClick"],$p={key:0,class:"models"},Pp={key:0,class:"gtitle"},Ep={key:0,class:"muted"},Ap=["onClick"],Lp={class:"mthumb"},zp={class:"mtxt"},Ip={class:"mname"},Rp={class:"msub"},Op={class:"radio","aria-hidden":"true"},Dp={key:1,class:"empty"},Np={key:1,class:"file"},Bp={key:0,class:"err"},Vp={class:"mthumb"},qp={class:"mtxt"},Fp={class:"mname"},jp={class:"msub"},Up={key:2,class:"fbtns"},Hp={key:2,class:"settings"},Kp={class:"set"},Wp={class:"stepper"},Gp=["disabled"],Jp=["disabled"],Qp={key:0,class:"set"},Xp={class:"seg"},Yp=["onClick"],Zp=["aria-checked"],em={key:1,class:"set"},tm={class:"stepper"},nm=["disabled"],sm=["disabled"],lm={key:2,class:"hint"},im={class:"preview"},om={class:"pinfo"},rm={key:1,class:"empty big"},am={class:"action"},um={key:0,class:"summary"},cm=["disabled"],yr="labelstudio.print.last",dm={__name:"TabletScreen",setup(e){const t=K(()=>wu()),n=K(()=>t.value.records),s=(le,X)=>`${le} ${X}${le>1?"s":""}`,l=[{id:"shared",icon:"users",label:"Partagés"},{id:"personal",icon:"user",label:"Mes modèles"},{id:"file",icon:"fileUp",label:"Fichier"}],i=ie("shared"),o=ie(null),r=ie(null),a=ie(!1),d=K(()=>(a.value?r.value:nt(o.value)?.template)||null),c=K(()=>a.value?"file":nt(o.value)?.scope);Ue(d,le=>{le&&au(le)},{immediate:!0});const f=K(()=>{const le=d.value?.types;return me&&le?.length?n.value.filter(X=>le.includes(X._type)):n.value}),C=K(()=>i.value==="shared"?[{id:"region",title:`Ma région · ${ao}`,items:Mt("region")},{id:"national",title:"National",items:Mt("national")}]:[{id:"personal",title:"",items:Mt("personal")}]);function L(le){o.value=le,a.value=!1,localStorage.setItem(yr,le)}function E(){const X=[De.templateId,localStorage.getItem(yr)].find(Q=>Q&&nt(Q))||Mt("region")[0]?.id||Mt("national")[0]?.id||Ne.items[0]?.id;X&&(o.value=X,nt(X)?.scope==="personal"&&(i.value="personal"))}gt(()=>{Ne.ready&&E()}),Ue(()=>Ne.ready,le=>{le&&!o.value&&E()});const S=le=>`${Je(le.label.width,1)} × ${Je(le.label.height,1)} mm · ${rn(le.sheet,le.label).perPage} par planche ${le.sheet.paper}`,R=ie(null),V=ie("");async function D(le){const X=le.target.files?.[0];if(le.target.value="",V.value="",!!X)try{r.value=await po(X)}catch(Q){r.value=null,V.value=Q.message}}function p(){a.value=!0}async function v(){const le=JSON.parse(JSON.stringify(r.value));le.id=null,le.name=is(le.name);const X=await Zs(le,"personal");qe(`« ${le.name} » enregistré dans Mes modèles`),r.value=null,i.value="personal",L(X.id)}const A=ie(1),_=ie(!1),y=ie(0),x=ie(null);Ue(d,le=>{_.value=!1,y.value=0,x.value=le?.sheet.paper||null});const P=K(()=>{const le=d.value;return le?{...le.sheet,paper:le.sheet.allowPaperChange&&x.value?x.value:le.sheet.paper,copies:A.value,start:_.value?y.value:0,fill:"successive",records:null}:null}),B=K(()=>d.value?rn(P.value,d.value.label):null),Z=K(()=>d.value?Ys(B.value,P.value,f.value):[]),F=K(()=>Z.value.reduce((le,X)=>le+X.count,0)),ae=K(()=>d.value?.sheet.allowPaperChange?vo.filter(le=>rn({...d.value.sheet,paper:le.id},d.value.label).perPage>0):[]),we=le=>Math.min(Math.max(0,le),Math.max(0,(B.value?.perPage||1)-1)),He=ie(!1);async function Ae(){if(!(!F.value||He.value)){He.value=!0;try{const le=a.value?null:nt(o.value),X=await oo({template:d.value,templateId:le?.serverId??null,revision:le?.revision??null,sheet:P.value,records:f.value,table:t.value.table,sel:t.value.sel??null,context:a.value?"file":t.value.kind,device:"tablet",download:!1});X.engine==="server"&&qe(`PDF prêt : ${s(X.labels,"étiquette")}, ${s(X.pages,"page")}`)}catch(le){console.error(le),qe(le.message||"La génération du PDF a échoué","error")}finally{He.value=!1}}}return(le,X)=>(m(),b("div",bp,[u("header",yp,[u("button",wp,[g(O,{name:"arrowLeft",size:20}),u("span",null,M(t.value.back),1)]),u("span",_p,[g(O,{name:t.value.kind==="set"?"layers":"search",size:14},null,8,["name"]),G(M(t.value.kindLabel),1)]),u("span",xp,M(t.value.title),1),u("span",kp,M(s(f.value.length,t.value.kind==="set"?"fiche":"résultat")),1)]),u("div",Cp,[u("section",Sp,[X[14]||(X[14]=u("h1",null,"Étiquettes à générer",-1)),u("div",Mp,[(m(),b(se,null,ve(l,Q=>u("button",{key:Q.id,type:"button",role:"tab","aria-selected":i.value===Q.id,class:fe({on:i.value===Q.id}),onClick:ne=>i.value=Q.id},[g(O,{name:Q.icon,size:20},null,8,["name"]),G(M(Q.label),1)],10,Tp)),64))]),i.value!=="file"?(m(),b("div",$p,[(m(!0),b(se,null,ve(C.value,Q=>(m(),b(se,{key:Q.id},[Q.title?(m(),b("div",Pp,[g(O,{name:$(qn)[Q.id].icon,size:15},null,8,["name"]),G(M(Q.title),1),Q.id==="region"?(m(),b("span",Ep," · "+M($(uo)),1)):j("",!0)])):j("",!0),(m(!0),b(se,null,ve(Q.items,ne=>(m(),b("button",{key:ne.id,type:"button",class:fe(["model",{sel:!a.value&&ne.id===o.value}]),onClick:_e=>L(ne.id)},[u("span",Lp,[g(Ks,{template:ne.template,record:f.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),u("span",zp,[u("span",Ip,M(ne.name),1),u("span",Rp,M(S(ne.template)),1)]),u("span",Op,[!a.value&&ne.id===o.value?(m(),Ce(O,{key:0,name:"check",size:18,stroke:2.5})):j("",!0)])],10,Ap))),128)),Q.items.length?j("",!0):(m(),b("p",Dp,"Aucun modèle"+M(Q.id==="personal"?" personnel sur cette tablette":"")+".",1))],64))),128))])):(m(),b("div",Np,[u("button",{type:"button",class:"pick-file",onClick:X[0]||(X[0]=Q=>R.value.click())},[g(O,{name:"fileUp",size:24}),X[7]||(X[7]=u("span",null,[u("strong",null,"Choisir un fichier de modèle"),u("small",null,"Fichier .json exporté depuis l'éditeur sur ordinateur")],-1))]),u("input",{ref_key:"fileInput",ref:R,type:"file",accept:".json,application/json",hidden:"",onChange:D},null,544),V.value?(m(),b("div",Bp,[g(O,{name:"warning",size:18}),G(M(V.value),1)])):j("",!0),r.value?(m(),b("div",{key:1,class:fe(["fcard",{sel:a.value}])},[u("span",Vp,[g(Ks,{template:r.value,record:f.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),u("span",qp,[u("span",Fp,M(r.value.name),1),u("span",jp,M(S(r.value)),1)])],2)):j("",!0),r.value?(m(),b("div",Up,[u("button",{type:"button",class:"tbtn primary",onClick:p},[g(O,{name:"check",size:18}),X[8]||(X[8]=G("Utiliser",-1))]),u("button",{type:"button",class:"tbtn",onClick:v},[g(O,{name:"save",size:18}),X[9]||(X[9]=G("Enregistrer dans Mes modèles",-1))])])):j("",!0)])),d.value?(m(),b("div",Hp,[u("div",Kp,[X[10]||(X[10]=u("span",{class:"slabel"},"Copies par fiche",-1)),u("div",Wp,[u("button",{type:"button",disabled:A.value<=1,"aria-label":"Moins",onClick:X[1]||(X[1]=Q=>A.value--)},[g(O,{name:"minus",size:22})],8,Gp),u("output",null,M(A.value),1),u("button",{type:"button",disabled:A.value>=99,"aria-label":"Plus",onClick:X[2]||(X[2]=Q=>A.value++)},[g(O,{name:"plus",size:22})],8,Jp)])]),ae.value.length>1?(m(),b("div",Qp,[X[11]||(X[11]=u("span",{class:"slabel"},"Papier",-1)),u("div",Xp,[(m(!0),b(se,null,ve(ae.value,Q=>(m(),b("button",{key:Q.id,type:"button",class:fe({on:P.value.paper===Q.id}),onClick:ne=>x.value=Q.id},M(Q.id),11,Yp))),128))])])):j("",!0),u("button",{type:"button",class:fe(["toggle",{on:_.value}]),role:"switch","aria-checked":_.value,onClick:X[3]||(X[3]=Q=>_.value=!_.value)},[...X[12]||(X[12]=[u("span",{class:"slabel"},"Planche déjà entamée",-1),u("span",{class:"track"},[u("span",{class:"knob"})],-1)])],10,Zp),_.value?(m(),b("div",em,[X[13]||(X[13]=u("span",{class:"slabel"},"Première case libre",-1)),u("div",tm,[u("button",{type:"button",disabled:y.value<=0,"aria-label":"Case précédente",onClick:X[4]||(X[4]=Q=>y.value=we(y.value-1))},[g(O,{name:"minus",size:22})],8,nm),u("output",null,M(y.value+1),1),u("button",{type:"button",disabled:y.value>=B.value.perPage-1,"aria-label":"Case suivante",onClick:X[5]||(X[5]=Q=>y.value=we(y.value+1))},[g(O,{name:"plus",size:22})],8,sm)])])):j("",!0),_.value?(m(),b("p",lm,"Vous pouvez aussi toucher la case dans l'aperçu.")):j("",!0)])):j("",!0)]),u("section",im,[d.value?(m(),b(se,{key:0},[u("div",om,[u("strong",null,M(d.value.name),1),u("span",{class:fe(["badge","b-"+c.value])},M($(qn)[c.value]?.badge),3)]),g(_u,{template:d.value,sheet:P.value,records:f.value,"max-pages":3,reserve:260,pickable:_.value,onStart:X[6]||(X[6]=Q=>y.value=Q)},null,8,["template","sheet","records","pickable"])],64)):(m(),b("p",rm,"Choisissez un modèle."))])]),u("footer",am,[d.value?(m(),b("span",um,[u("strong",null,M(s(F.value,"étiquette")),1),G(" · "+M(s(Z.value.length,"planche"))+" "+M(P.value.paper),1)])):j("",!0),u("button",{type:"button",class:"generate",disabled:!d.value||!F.value||He.value,onClick:Ae},[g(O,{name:"download",size:24}),G(M(He.value?"Génération en cours…":"Générer le PDF"),1)],8,cm)])]))}},fm=Me(dm,[["__scopeId","data-v-541d5e41"]]),pm=["aria-label"],mm={class:"mbody scroll"},hm={key:0},vm={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,s=l=>{l.key==="Escape"&&(l.stopPropagation(),n("close"))};return gt(()=>window.addEventListener("keydown",s,!0)),kt(()=>window.removeEventListener("keydown",s,!0)),(l,i)=>(m(),Ce(Cc,{to:"body"},[u("div",{class:"backdrop",onPointerdown:i[1]||(i[1]=wt(o=>n("close"),["self"]))},[u("div",{class:fe(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[u("header",null,[u("h2",null,M(e.title),1),u("button",{class:"icon-btn",title:"Fermer (Échap)",onClick:i[0]||(i[0]=o=>n("close"))},[g(O,{name:"x"})])]),u("div",mm,[ts(l.$slots,"default",{},void 0)]),l.$slots.footer?(m(),b("footer",hm,[ts(l.$slots,"footer",{},void 0)])):j("",!0)],10,pm)],32)]))}},zl=Me(vm,[["__scopeId","data-v-c41d62b4"]]),gm={class:"form"},bm={class:"dests"},ym=["value"],wm={class:"dico"},_m={class:"dtxt"},xm={key:0,class:"hint"},km=["disabled"],Cm={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:"Enregistrer le modèle"}},emits:["save","close"],setup(e,{emit:t}){const n=e,s=t,l=ie(n.name),i=ie("personal"),o=K(()=>[{id:"personal",icon:"user",label:"Mes modèles",hint:"Visible par vous seul·e"},...Kt("national")?[{id:"region",icon:"pin",label:"Partagé · Ma région",hint:`${ao} (${uo}) — tous les agents de la région`},{id:"national",icon:"globe",label:"Partagé · National",hint:"Toutes les régions"}]:[]]);function r(){l.value.trim()&&s("save",{name:l.value.trim(),scope:i.value})}return(a,d)=>(m(),Ce(zl,{title:e.title,onClose:d[3]||(d[3]=c=>s("close"))},{footer:be(()=>[u("button",{class:"btn ghost",onClick:d[2]||(d[2]=c=>s("close"))},"Annuler"),u("button",{class:"btn primary",disabled:!l.value.trim(),onClick:r},[g(O,{name:"save",size:15}),d[7]||(d[7]=G("Enregistrer",-1))],8,km)]),default:be(()=>[u("div",gm,[d[5]||(d[5]=u("label",{class:"fl"},"Nom du modèle",-1)),Se(u("input",{"onUpdate:modelValue":d[0]||(d[0]=c=>l.value=c),class:"input big",autofocus:"",spellcheck:"false",onKeydown:on(r,["enter"])},null,544),[[vt,l.value]]),d[6]||(d[6]=u("label",{class:"fl"},"Enregistrer dans",-1)),u("div",bm,[(m(!0),b(se,null,ve(o.value,c=>(m(),b("label",{key:c.id,class:fe(["dest",{on:i.value===c.id}])},[Se(u("input",{"onUpdate:modelValue":d[1]||(d[1]=f=>i.value=f),type:"radio",name:"dest",value:c.id},null,8,ym),[[_s,i.value]]),u("span",wm,[g(O,{name:c.icon,size:16},null,8,["name"])]),u("span",_m,[u("strong",null,M(c.label),1),u("span",null,M(c.hint),1)])],2))),128))]),$(Kt)("national")?j("",!0):(m(),b("p",xm,[g(O,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),d[4]||(d[4]=G(" Les modèles partagés (région, national) sont gérés par les administratrices. ",-1))]))])]),_:1},8,["title"]))}},Sm=Me(Cm,[["__scopeId","data-v-c4759280"]]),Mm={class:"picker"},Tm={class:"tabs",role:"tablist"},$m=["aria-selected","onClick"],Pm={class:"tico"},Em={class:"ttxt"},Am={class:"tlabel"},Lm={key:0,class:"tcount"},zm={class:"thint"},Im={key:0,class:"search"},Rm={key:0},Om={class:"muted"},Dm={class:"grid"},Nm=["onClick","onKeydown"],Bm={class:"preview"},Vm={class:"meta"},qm={class:"nrow"},Fm=["title"],jm={class:"sub"},Um=["title","onClick"],Hm=["onClick"],Km=["onClick"],Wm={class:"cplus"},Gm={key:1,class:"empty"},Jm={key:0,class:"foot-hint"},Qm={key:2,class:"section file"},Xm={key:1,class:"note warn"},Ym={key:2,class:"fpreview"},Zm={class:"fthumb"},eh={class:"finfo"},th={class:"fname"},nh={class:"sub"},sh={class:"fbtns"},lh={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:"Choisir"},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,s=t,l=[{id:"shared",icon:"users",label:"Modèles partagés",hint:"Définis par les administratrices, pour votre groupe ou pour tout l'établissement"},{id:"personal",icon:"user",label:"Mes modèles",hint:"Vos modèles personnels, que vous pouvez modifier"},{id:"file",icon:"fileUp",label:"Charger un fichier",hint:"Un modèle reçu ou exporté, au format .json"}],i=ie(n.initialTab),o=ie(""),r=P=>String(P).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),a=P=>{const B=r(o.value.trim());return B?P.filter(Z=>r(Z.name).includes(B)):P},d=K(()=>({shared:Mt("national").length+Mt("region").length,personal:Mt("personal").length})),c=K(()=>(i.value==="shared"?d.value.shared:d.value.personal)>6),f=K(()=>i.value==="shared"?[{id:"region",title:`Ma région · ${ao}`,sub:`Groupe ${uo}`,items:a(Mt("region"))},{id:"national",title:"National",sub:"Communs à toutes les régions",items:a(Mt("national"))}]:i.value==="personal"?[{id:"personal",title:"",items:a(Mt("personal"))}]:[]);function C(P){const B=rn(P.sheet,P.label);return{size:`${Je(P.label.width,1)} × ${Je(P.label.height,1)} mm`,paper:`${P.sheet.paper==="custom"?"Papier perso.":P.sheet.paper}${P.sheet.orientation==="landscape"?" paysage":""}`,per:B.perPage}}const L=ie(null);function E(P){L.value={id:P.id,name:P.name}}async function S(){const P=L.value;P&&P.name.trim()&&await lu(P.id,P.name.trim()),L.value=null}async function R(P){const B=await Nf(P.id);qe(`« ${B.name} » ajouté à Mes modèles`),i.value="personal"}async function V(P){confirm(`Supprimer le modèle « ${P.name} » ? Cette action est définitive.`)&&(await iu(P.id),qe("Modèle supprimé"))}const D=ie(null),p=ie(null),v=ie(""),A=ie(!1);async function _(P){v.value="",p.value=null;try{p.value=await po(P)}catch(B){v.value=B.message}}function y(P){A.value=!1;const B=P.dataTransfer.files?.[0];B&&_(B)}async function x(){const P=JSON.parse(JSON.stringify(p.value));P.id=null,P.name=is(P.name),await Zs(P,"personal"),qe(`« ${P.name} » enregistré dans Mes modèles`),p.value=null,i.value="personal"}return(P,B)=>(m(),b("div",Mm,[u("div",Tm,[(m(),b(se,null,ve(l,Z=>u("button",{key:Z.id,role:"tab",class:fe(["tab",{on:i.value===Z.id}]),"aria-selected":i.value===Z.id,onClick:F=>{i.value=Z.id,o.value=""}},[u("span",Pm,[g(O,{name:Z.icon,size:18},null,8,["name"])]),u("span",Em,[u("span",Am,[G(M(Z.label),1),Z.id!=="file"?(m(),b("span",Lm,M(d.value[Z.id]),1)):j("",!0)]),u("span",zm,M(Z.hint),1)])],10,$m)),64))]),c.value?(m(),b("label",Im,[g(O,{name:"search",size:15}),Se(u("input",{"onUpdate:modelValue":B[0]||(B[0]=Z=>o.value=Z),placeholder:"Filtrer les modèles par nom",spellcheck:"false"},null,512),[[vt,o.value]])])):j("",!0),i.value!=="file"?(m(),b(se,{key:1},[(m(!0),b(se,null,ve(f.value,Z=>(m(),b("section",{key:Z.id,class:"section"},[Z.title?(m(),b("h3",Rm,[g(O,{name:$(qn)[Z.id].icon,size:15},null,8,["name"]),G(M(Z.title),1),u("span",Om," · "+M(Z.sub),1)])):j("",!0),u("div",Dm,[(m(!0),b(se,null,ve(Z.items,F=>(m(),b("article",{key:F.id,class:fe(["card",{sel:F.id===e.selectedId}]),tabindex:"0",onClick:ae=>s("pick",F.template),onKeydown:on(ae=>s("pick",F.template),["enter"])},[u("div",Bm,[g(Ks,{template:F.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),u("div",Vm,[u("div",qm,[u("span",{class:"name",title:F.name},M(F.name),9,Fm),u("span",{class:fe(["badge","b-"+F.scope])},M($(qn)[F.scope].badge),3)]),u("div",jm,M(C(F.template).size)+" · "+M(C(F.template).paper)+" · "+M(C(F.template).per)+" par planche",1)]),u("div",{class:"actions",onClick:B[1]||(B[1]=wt(()=>{},["stop"]))},[u("button",{class:"icon-btn sm",title:$(qn)[F.scope].shared?"Dupliquer dans mes modèles pour l'adapter":"Dupliquer",onClick:ae=>R(F)},[g(O,{name:"copy",size:14})],8,Um),$(Kt)(F.scope)?(m(),b(se,{key:0},[u("button",{class:"icon-btn sm",title:"Renommer",onClick:ae=>E(F)},[g(O,{name:"edit",size:14})],8,Hm),u("button",{class:"icon-btn sm danger",title:"Supprimer",onClick:ae=>V(F)},[g(O,{name:"trash",size:14})],8,Km)],64)):j("",!0)])],42,Nm))),128)),Z.id==="personal"&&!o.value&&e.canCreate?(m(),b("button",{key:0,class:"card create",onClick:B[2]||(B[2]=F=>s("create"))},[u("span",Wm,[g(O,{name:"plus",size:20})]),B[12]||(B[12]=u("span",{class:"name"},"Créer un modèle",-1)),B[13]||(B[13]=u("span",{class:"sub"},"Ouvre l'éditeur avec un modèle vierge",-1))])):j("",!0)]),!Z.items.length&&(Z.id!=="personal"||o.value)?(m(),b("p",Gm,M(o.value?"Aucun modèle ne correspond à ce filtre.":"Aucun modèle dans cette catégorie pour le moment."),1)):j("",!0)]))),128)),i.value==="shared"?(m(),b("p",Jm,[g(O,{name:"info",size:13}),B[14]||(B[14]=G(" Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter. ",-1)),$(Kt)("national")?(m(),b(se,{key:0},[G(" Mode administratrice actif : vous pouvez les renommer ou les supprimer.")],64)):j("",!0)])):j("",!0)],64)):(m(),b("section",Qm,[p.value?j("",!0):(m(),b("div",{key:0,class:fe(["drop",{over:A.value}]),onDragover:B[4]||(B[4]=wt(Z=>A.value=!0,["prevent"])),onDragleave:B[5]||(B[5]=Z=>A.value=!1),onDrop:wt(y,["prevent"]),onClick:B[6]||(B[6]=Z=>D.value.click())},[g(O,{name:"fileUp",size:30,stroke:1.5}),B[15]||(B[15]=u("strong",null,"Déposez un fichier de modèle ici",-1)),B[16]||(B[16]=u("span",null,[G("ou "),u("u",null,"choisissez un fichier"),G(" sur votre ordinateur (.json)")],-1)),u("input",{ref_key:"fileInput",ref:D,type:"file",accept:".json,application/json",hidden:"",onChange:B[3]||(B[3]=Z=>{_(Z.target.files[0]),Z.target.value=""})},null,544)],34)),v.value?(m(),b("div",Xm,[g(O,{name:"warning",size:15}),u("span",null,M(v.value),1)])):j("",!0),p.value?(m(),b("div",Ym,[u("div",Zm,[g(Ks,{template:p.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),u("div",eh,[B[18]||(B[18]=u("span",{class:"badge b-file"},"Fichier",-1)),u("div",th,M(p.value.name),1),u("div",nh,M(C(p.value).size)+" · "+M(C(p.value).paper)+" · "+M(C(p.value).per)+" par planche · "+M(p.value.elements.length)+" éléments",1),u("div",sh,[u("button",{class:"btn primary",onClick:B[7]||(B[7]=Z=>s("pick",p.value))},[g(O,{name:"check",size:15}),G(M(e.pickLabel)+" ce modèle",1)]),u("button",{class:"btn",onClick:x},[g(O,{name:"save",size:15}),B[17]||(B[17]=G("Enregistrer dans Mes modèles",-1))]),u("button",{class:"btn ghost",onClick:B[8]||(B[8]=Z=>p.value=null)},"Choisir un autre fichier")])])])):j("",!0)])),L.value?(m(),Ce(zl,{key:3,title:"Renommer le modèle",onClose:B[11]||(B[11]=Z=>L.value=null)},{footer:be(()=>[u("button",{class:"btn ghost",onClick:B[10]||(B[10]=Z=>L.value=null)},"Annuler"),u("button",{class:"btn primary",onClick:S},"Renommer")]),default:be(()=>[Se(u("input",{"onUpdate:modelValue":B[9]||(B[9]=Z=>L.value.name=Z),class:"input big",autofocus:"",onKeydown:on(S,["enter"])},null,544),[[vt,L.value.name]])]),_:1})):j("",!0)]))}},xu=Me(lh,[["__scopeId","data-v-4243a4b3"]]),ih={class:"tn"},oh={key:1,class:"dot",title:"Modifications non enregistrées"},rh={key:0,class:"menu",tabindex:"-1"},ah=["disabled"],uh={key:0,class:"mnote"},ch={key:0,class:"hint",style:{"margin-top":"8px"}},dh={__name:"TemplateMenu",setup(e,{expose:t}){const n=ie(!1),s=ie(null),l=ie(""),i=ie(null),o=K(()=>w.template),r=K(()=>o.value.scope?qn[o.value.scope]:null),a=K(()=>gu.value);function d(){n.value=!1}function c(){return!Oi.value||confirm("Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?")}async function f(){d(),await gr()||(s.value="save")}function C(){d(),s.value="saveas"}async function L({name:y,scope:x}){s.value=null,await lp(y,x)}function E(){d(),l.value=o.value.name,s.value="rename"}async function S(){const y=l.value.trim();y&&(o.value.name=y,o.value.id&&nt(o.value.id)&&Kt(o.value.scope)&&(await lu(o.value.id,y),await gr()),s.value=null)}async function R(){d();const y=JSON.parse(JSON.stringify(o.value));y.id=null,y.scope=null,y.name=is(`${o.value.name} (copie)`),rs(y,{asNew:!0}),s.value="saveas"}async function V(){d(),!(!o.value.id||!Kt(o.value.scope))&&confirm(`Supprimer définitivement le modèle « ${o.value.name} » ?`)&&(await iu(o.value.id),o.value.id=null,o.value.scope=null,qe("Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)"))}function D(){d(),s.value="open"}function p(y){c()&&(rs(y,{asNew:y.scope==="file"}),s.value=null,qe(`Modèle « ${y.name} » ouvert`))}function v(){d(),s.value=null,c()&&tp()}async function A(y){const x=y.target.files?.[0];if(y.target.value="",!!x)try{const P=await po(x);c()&&sp(P)}catch(P){qe(P.message,"error")}}function _(y){(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),y.shiftKey?C():f())}return t({onKey:_}),(y,x)=>(m(),b("div",{class:"tmenu",onFocusout:x[8]||(x[8]=P=>{P.currentTarget.contains(P.relatedTarget)||(n.value=!1)})},[u("button",{class:fe(["tbtn",{on:n.value}]),title:"Modèle : ouvrir, enregistrer, renommer…",onClick:x[0]||(x[0]=P=>n.value=!n.value)},[g(O,{name:"folder",size:15}),u("span",ih,M(o.value.name),1),r.value?(m(),b("span",{key:0,class:fe(["sb","b-"+o.value.scope])},M(r.value.badge),3)):j("",!0),$(Oi)?(m(),b("span",oh)):j("",!0),g(O,{name:"chevronDown",size:13})],2),n.value?(m(),b("div",rh,[u("button",{onClick:f},[g(O,{name:"save",size:15}),x[9]||(x[9]=G("Enregistrer",-1)),x[10]||(x[10]=u("span",{class:"k"},"Ctrl S",-1))]),u("button",{onClick:C},[g(O,{name:"copy",size:15}),x[11]||(x[11]=G("Enregistrer sous…",-1)),x[12]||(x[12]=u("span",{class:"k"},"Maj Ctrl S",-1))]),u("button",{onClick:E},[g(O,{name:"edit",size:15}),x[13]||(x[13]=G("Renommer…",-1))]),u("button",{onClick:R},[g(O,{name:"copy",size:15}),x[14]||(x[14]=G("Dupliquer dans mes modèles…",-1))]),u("button",{disabled:!a.value,onClick:V},[g(O,{name:"trash",size:15}),x[15]||(x[15]=G("Supprimer de la bibliothèque",-1))],8,ah),x[20]||(x[20]=u("hr",null,null,-1)),u("button",{onClick:D},[g(O,{name:"folder",size:15}),x[16]||(x[16]=G("Ouvrir un modèle…",-1))]),u("button",{onClick:v},[g(O,{name:"fileNew",size:15}),x[17]||(x[17]=G("Nouveau modèle",-1))]),x[21]||(x[21]=u("hr",null,null,-1)),u("button",{onClick:x[1]||(x[1]=P=>{d(),i.value.click()})},[g(O,{name:"upload",size:15}),x[18]||(x[18]=G("Charger un fichier JSON…",-1))]),u("button",{onClick:x[2]||(x[2]=P=>{d(),$(np)()})},[g(O,{name:"download",size:15}),x[19]||(x[19]=G("Exporter en fichier JSON",-1))]),o.value.scope&&!a.value&&o.value.scope!=="file"?(m(),b("p",uh," Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles. ")):j("",!0)])):j("",!0),u("input",{ref_key:"fileInput",ref:i,type:"file",accept:".json,application/json",hidden:"",onChange:A},null,544),s.value==="save"||s.value==="saveas"?(m(),Ce(Sm,{key:1,name:s.value==="save"&&!o.value.id?o.value.name:o.value.scope&&!a.value?$(is)(o.value.name):o.value.name,title:s.value==="save"?"Enregistrer le modèle":"Enregistrer sous…",onSave:L,onClose:x[3]||(x[3]=P=>s.value=null)},null,8,["name","title"])):j("",!0),s.value==="rename"?(m(),Ce(zl,{key:2,title:"Renommer le modèle",onClose:x[6]||(x[6]=P=>s.value=null)},{footer:be(()=>[u("button",{class:"btn ghost",onClick:x[5]||(x[5]=P=>s.value=null)},"Annuler"),u("button",{class:"btn primary",onClick:S},"Renommer")]),default:be(()=>[Se(u("input",{"onUpdate:modelValue":x[4]||(x[4]=P=>l.value=P),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:on(S,["enter"])},null,544),[[vt,l.value]]),o.value.scope&&!a.value?(m(),b("p",ch,"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.")):j("",!0)]),_:1})):j("",!0),s.value==="open"?(m(),Ce(zl,{key:3,title:"Ouvrir un modèle",wide:"",onClose:x[7]||(x[7]=P=>s.value=null)},{default:be(()=>[g(xu,{record:$(je)[0],"selected-id":o.value.id,"pick-label":"Ouvrir",onPick:p,onCreate:v},null,8,["record","selected-id"])]),_:1})):j("",!0)],32))}},fh=Me(dh,[["__scopeId","data-v-eaf94354"]]),ph=["title"],mh=["checked"],hh={class:"txt"},vh={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(m(),b("label",{class:"check",title:e.title},[u("input",{type:"checkbox",checked:e.modelValue,onChange:l[0]||(l[0]=i=>n("update:modelValue",i.target.checked))},null,40,mh),l[1]||(l[1]=u("span",{class:"track"},[u("span",{class:"thumb"})],-1)),u("span",hh,[ts(s.$slots,"default",{},()=>[G(M(e.label),1)])])],8,ph))}},un=Me(vh,[["__scopeId","data-v-7394cc48"]]),gh=["aria-checked","title","onClick"],bh={key:1},yh={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(m(),b("div",{class:fe(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(m(!0),b(se,null,ve(e.options,i=>(m(),b("button",{key:String(i.value),type:"button",role:"radio","aria-checked":e.modelValue===i.value,class:fe({on:e.modelValue===i.value}),title:i.title||i.label,onClick:o=>n("update:modelValue",i.value)},[i.icon?(m(),Ce(O,{key:0,name:i.icon,size:15},null,8,["name"])):j("",!0),i.label&&!e.iconOnly?(m(),b("span",bh,M(i.label),1)):j("",!0)],10,gh))),128))],2))}},Tt=Me(yh,[["__scopeId","data-v-2f45b723"]]),wh={key:0,class:"adm"},_h={key:0,class:"pop",tabindex:"-1"},xh={class:"row2"},kh={__name:"DemoMenu",setup(e){const t=ie(!1),n=[{value:"set",label:"Ensemble"},{value:"search",label:"Recherche"}];return(s,l)=>$(me)?j("",!0):(m(),b("div",{key:0,class:"demo",onFocusout:l[2]||(l[2]=i=>{i.currentTarget.contains(i.relatedTarget)||(t.value=!1)})},[u("button",{class:fe(["dbtn",{on:t.value,admin:$(Xn).admin}]),title:"Réglages de démonstration",onClick:l[0]||(l[0]=i=>t.value=!t.value)},[g(O,{name:"flask",size:14}),l[3]||(l[3]=G("Démo",-1)),$(Xn).admin?(m(),b("span",wh,"admin")):j("",!0)],2),t.value?(m(),b("div",_h,[l[6]||(l[6]=u("div",{class:"ph"},"Simulation (démonstration)",-1)),u("div",xh,[l[4]||(l[4]=u("span",null,"Arrivée depuis",-1)),g(Tt,{"model-value":$(Ql).from,options:n,"onUpdate:modelValue":$(ap)},null,8,["model-value","onUpdate:modelValue"])]),g(un,{modelValue:$(Xn).admin,"onUpdate:modelValue":l[1]||(l[1]=i=>$(Xn).admin=i)},{default:be(()=>[...l[5]||(l[5]=[G("Je suis administratrice",-1)])]),_:1},8,["modelValue"]),l[7]||(l[7]=u("p",{class:"hint"},"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).",-1))])):j("",!0)],32))}},ku=Me(kh,[["__scopeId","data-v-9b7addbc"]]),Ch={class:"toolbar"},Sh={class:"screens"},Mh={class:"recnav",title:"Enregistrement d'exemple utilisé pour l'aperçu"},Th=["value"],$h=["disabled"],Ph=["disabled"],Eh={__name:"Toolbar",setup(e,{expose:t}){const n=ie(null);t({onKey:r=>n.value?.onKey(r)});const s=[{value:"label",label:"Étiquette",icon:"label",title:"Édition de l'étiquette"},{value:"sheet",label:"Planche",icon:"sheet",title:"Aperçu de la planche complète"}],l=[{value:"filled",label:"Aperçu rempli",icon:"eye",title:"Afficher les valeurs d'exemple"},{value:"fields",label:"Champs",icon:"braces",title:"Afficher les noms des champs"}];function i(r){w.ui.view=r,r==="sheet"?w.ui.panelTab="sheet":w.ui.panelTab=w.ui.selected.length?"element":"label"}function o(r){const a=je.length;w.ui.record=(w.ui.record+r+a)%a}return(r,a)=>(m(),b("header",Ch,[a[11]||(a[11]=hd('<div class="brand" data-v-1efe4d1f><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-1efe4d1f><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-1efe4d1f></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-1efe4d1f></path></svg><span class="bname" data-v-1efe4d1f>labelStudio</span></div>',1)),u("nav",Sh,[a[9]||(a[9]=u("button",{class:"scr on",title:"Éditeur de modèles"},"Éditeur",-1)),u("button",{class:"scr",title:"Imprimer des étiquettes à partir d'une sélection",onClick:a[0]||(a[0]=d=>$(Vt)("print"))},"Imprimer des étiquettes")]),a[12]||(a[12]=u("span",{class:"sep"},null,-1)),g(fh,{ref_key:"menu",ref:n},null,512),a[13]||(a[13]=u("span",{class:"sep"},null,-1)),g(Tt,{"model-value":$(w).ui.view,options:s,"onUpdate:modelValue":i},null,8,["model-value"]),g(Tt,{modelValue:$(w).ui.mode,"onUpdate:modelValue":a[1]||(a[1]=d=>$(w).ui.mode=d),options:l},null,8,["modelValue"]),u("div",Mh,[u("button",{class:"icon-btn sm",title:"Enregistrement précédent",onClick:a[2]||(a[2]=d=>o(-1))},[g(O,{name:"chevronLeft",size:14})]),Se(u("select",{"onUpdate:modelValue":a[3]||(a[3]=d=>$(w).ui.record=d),class:"recsel"},[(m(!0),b(se,null,ve($(je),(d,c)=>(m(),b("option",{key:c,value:c},"Exemple "+M(c+1)+"/"+M($(je).length)+" · "+M($(Fa)(d)),9,Th))),128))],512),[[nn,$(w).ui.record,void 0,{number:!0}]]),u("button",{class:"icon-btn sm",title:"Enregistrement suivant",onClick:a[4]||(a[4]=d=>o(1))},[g(O,{name:"chevronRight",size:14})])]),a[14]||(a[14]=u("span",{class:"sep"},null,-1)),u("button",{class:"icon-btn",disabled:!$(Pl).canUndo,title:"Annuler (Ctrl Z)",onClick:a[5]||(a[5]=(...d)=>$(Ri)&&$(Ri)(...d))},[g(O,{name:"undo"})],8,$h),u("button",{class:"icon-btn",disabled:!$(Pl).canRedo,title:"Rétablir (Maj Ctrl Z)",onClick:a[6]||(a[6]=(...d)=>$(Al)&&$(Al)(...d))},[g(O,{name:"redo"})],8,Ph),a[15]||(a[15]=u("span",{class:"spacer"},null,-1)),g(ku),u("button",{class:"btn",title:"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)",onClick:a[7]||(a[7]=(...d)=>$(Hs)&&$(Hs)(...d))},[g(O,{name:"print",size:15}),a[10]||(a[10]=G("Planche d'essai",-1))]),u("button",{class:fe(["icon-btn",{on:$(w).ui.panelOpen}]),title:"Afficher / masquer les propriétés",onClick:a[8]||(a[8]=d=>$(w).ui.panelOpen=!$(w).ui.panelOpen)},[g(O,{name:"panel"})],2)]))}},Ah=Me(Eh,[["__scopeId","data-v-1efe4d1f"]]),Lh={class:"palette"},zh={class:"head"},Ih={class:"title"},Rh={class:"count"},Oh={class:"search"},Dh={class:"list scroll"},Nh=["onClick"],Bh={class:"gname"},Vh={class:"gcount"},qh={class:"fields"},Fh=["onDragstart","onDblclick","onKeydown"],jh={class:"ficon"},Uh={class:"ftext"},Hh={class:"flabel"},Kh={class:"fltxt"},Wh={key:0,class:"used","aria-label":"Champ déjà présent","data-tip":"Champ déjà présent"},Gh={class:"fsample"},Jh={class:"grip"},Qh={key:0,class:"none"},Xh={class:"images"},Yh={key:0,class:"dzerr"},Zh={key:1,class:"thumbs"},e1=["title","onDragstart","onDblclick"],t1=["src"],n1={class:"tn"},s1=["onClick"],l1={class:"foot"},i1={__name:"FieldPalette",setup(e){const t=ie(""),n=ie(!1),s=ie(""),l=ie(null),i=lt({}),o=K(()=>je[w.ui.record]||je[0]),r={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},a=_=>String(_).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),d=K(()=>new Set(w.template.elements.map(_=>_.source).filter(Boolean)));function c(_){const y=_.kind||"text";return y==="line"?"Trait horizontal ou vertical":y==="rect"?"Cadre, fond de couleur":y==="barcode"||y==="qr"?o.value?.ct_id??"":ff(_.key,o.value)}const f=K(()=>{const _=a(t.value.trim());return pi.value.map(y=>({...y,fields:y.fields.filter(x=>!_||a(x.label).includes(_)||a(c(x)).includes(_)||a(x.key).includes(_))})).filter(y=>y.fields.length)}),C=K(()=>f.value.reduce((_,y)=>_+y.fields.length,0)),L=_=>!!t.value.trim()||!i[_.id];async function E(_){s.value="";for(const y of _){const x=/\.jpe?g$/i.test(y.name);if(y.type!=="image/jpeg"||!x){s.value=`« ${y.name} » : seul le format JPEG est accepté.`;continue}if(y.size>Jf){s.value=`« ${y.name} » pèse ${Math.round(y.size/1024)} Ko : 200 Ko maximum.`;continue}const P=new Uint8Array(await y.slice(0,3).arrayBuffer());if(P[0]!==255||P[1]!==216||P[2]!==255){s.value=`« ${y.name} » n'est pas un vrai fichier JPEG.`;continue}const B=await new Promise((F,ae)=>{const we=new FileReader;we.onload=()=>F(we.result),we.onerror=ae,we.readAsDataURL(y)}),Z=await new Promise(F=>{const ae=new Image;ae.onload=()=>F({width:ae.naturalWidth,height:ae.naturalHeight}),ae.onerror=()=>F(null),ae.src=B});if(!Z){s.value=`« ${y.name} » est illisible.`;continue}Qf({name:y.name,src:B,...Z})}}function S(_){n.value=!1,E([..._.dataTransfer.files||[]])}function R(_){E([..._.target.files||[]]),_.target.value=""}function V(_,y){w.ui.mode="fields",y.dataTransfer.setData("text/x-image",_.id),y.dataTransfer.effectAllowed="copy"}function D(_){vu(_.id)}function p(_,y){w.ui.mode="fields",y.dataTransfer.setData("text/x-field",_.key),y.dataTransfer.setData("text/plain",_.label),y.dataTransfer.effectAllowed="copy"}function v(_){w.ui.mode="fields",w.ui.view!=="label"&&(w.ui.view="label"),hu(_.key)}function A(){const _=pi.value.some(y=>!i[y.id]);pi.value.forEach(y=>{i[y.id]=_})}return(_,y)=>(m(),b("aside",Lh,[u("div",zh,[u("div",Ih,[y[7]||(y[7]=u("span",null,"Champs",-1)),u("span",Rh,M(C.value),1),y[8]||(y[8]=u("span",{class:"spacer"},null,-1)),u("button",{class:"icon-btn sm",title:"Tout replier / déplier",onClick:A},[g(O,{name:"layers",size:14})])]),u("label",Oh,[g(O,{name:"search",size:14}),Se(u("input",{"onUpdate:modelValue":y[0]||(y[0]=x=>t.value=x),placeholder:"Rechercher un champ ou une valeur",spellcheck:"false",onKeydown:y[1]||(y[1]=on(x=>t.value="",["esc"]))},null,544),[[vt,t.value]]),t.value?(m(),b("button",{key:0,class:"icon-btn sm",title:"Effacer",onClick:y[2]||(y[2]=x=>t.value="")},[g(O,{name:"x",size:12})])):j("",!0)])]),u("div",Dh,[(m(!0),b(se,null,ve(f.value,x=>(m(),b("div",{key:x.id,class:"group"},[u("button",{class:"ghead",onClick:P=>i[x.id]=!i[x.id]},[g(O,{name:L(x)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),g(O,{name:x.icon,size:14,class:"gicon"},null,8,["name"]),u("span",Bh,M(x.label),1),u("span",Vh,M(x.fields.length),1)],8,Nh),Se(u("ul",qh,[(m(!0),b(se,null,ve(x.fields,P=>(m(),b("li",{key:P.key,class:"field",draggable:"true",tabindex:"0",title:"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre",onDragstart:B=>p(P,B),onDblclick:B=>v(P),onKeydown:on(B=>v(P),["enter"])},[u("span",jh,[g(O,{name:r[P.kind||"text"],size:13},null,8,["name"])]),u("span",Uh,[u("span",Hh,[u("span",Kh,M(P.label),1),d.value.has(P.key)?(m(),b("span",Wh)):j("",!0)]),u("span",Gh,M(c(P)||"—"),1)]),u("span",Jh,[g(O,{name:"grip",size:14,stroke:2.6})])],40,Fh))),128))],512),[[Zi,L(x)]])]))),128)),f.value.length?j("",!0):(m(),b("div",Qh,"Aucun champ ne correspond à « "+M(t.value)+" ».",1))]),u("div",Xh,[u("div",{class:fe(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:y[3]||(y[3]=wt(x=>n.value=x.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:y[4]||(y[4]=x=>n.value=!1),onDrop:wt(S,["prevent"]),onClick:y[5]||(y[5]=x=>l.value.click()),onKeydown:y[6]||(y[6]=on(x=>l.value.click(),["enter"]))},[g(O,{name:"image",size:18}),y[9]||(y[9]=u("span",null,[u("strong",null,"Déposer une image"),u("br"),u("span",{class:"dzh"},"JPEG uniquement, 200 Ko maximum")],-1)),u("input",{ref_key:"fileInput",ref:l,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:R},null,544)],34),s.value?(m(),b("p",Yh,M(s.value),1)):j("",!0),$(w).template.images&&$(w).template.images.length?(m(),b("ul",Zh,[(m(!0),b(se,null,ve($(w).template.images,x=>(m(),b("li",{key:x.id,draggable:"true",title:`${x.name} — glisser sur l'étiquette`,onDragstart:P=>V(x,P),onDblclick:P=>D(x)},[u("img",{src:x.src,alt:""},null,8,t1),u("span",n1,M(x.name),1),u("button",{class:"icon-btn sm",title:"Retirer l'image (et ses occurrences sur l'étiquette)",onClick:wt(P=>$(Xf)(x.id),["stop"])},[g(O,{name:"x",size:12})],8,s1)],40,e1))),128))])):j("",!0)]),u("div",l1,[g(O,{name:"info",size:13}),y[10]||(y[10]=u("span",null,"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.",-1))])]))}},o1=Me(i1,[["__scopeId","data-v-2fb808ae"]]),r1={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=ie(null),s=ie({w:0,h:0});let l;gt(()=>{l=new ResizeObserver(([o])=>{s.value={w:o.contentRect.width,h:o.contentRect.height}}),l.observe(n.value)}),kt(()=>l?.disconnect());const i=[1,2,5,10,20,50,100,200,500];return yc(()=>{const o=n.value,{w:r,h:a}=s.value;if(!o||!r||!a)return;const d=window.devicePixelRatio||1;o.width=Math.round(r*d),o.height=Math.round(a*d);const c=o.getContext("2d");c.setTransform(d,0,0,d,0,0);const f=t.orient==="h",C=f?r:a,L=f?a:r,E=t.scale,S=t.origin;c.fillStyle="#f7f8fa",c.fillRect(0,0,r,a);const R=S,V=S+t.length*E;if(c.fillStyle="#ffffff",f?c.fillRect(R,0,V-R,a):c.fillRect(0,R,r,V-R),t.sel){c.fillStyle="rgba(36, 86, 214, 0.14)";const y=S+t.sel[0]*E,x=S+t.sel[1]*E;f?c.fillRect(y,0,x-y,a):c.fillRect(0,y,r,x-y)}const D=i.find(y=>y*E>=46)||1e3,p=[1,10,100].includes(D)?10:[2,20,200].includes(D)?4:5;let v=D/p;v*E<4&&(v=D/2);const A=Math.floor(-S/E/v)*v,_=(C-S)/E;c.strokeStyle="#a3aab3",c.lineWidth=1,c.fillStyle="#6b737d",c.font="500 9.5px Inter, system-ui, sans-serif",c.textBaseline="top",c.beginPath();for(let y=A;y<=_+v;y+=v){const x=Math.round(y*1e6)/1e6,P=Math.round(S+x*E)+.5,B=Math.abs(x/D-Math.round(x/D))<1e-6,Z=!B&&Math.abs(x*2/D-Math.round(x*2/D))<1e-6,F=B?L:Z?L*.45:L*.25;if(f?(c.moveTo(P,a),c.lineTo(P,a-F)):(c.moveTo(r,P),c.lineTo(r-F,P)),B){const ae=String(Math.round(x));f?c.fillText(ae,P+3,2):(c.save(),c.translate(2,P+3),c.rotate(Math.PI/2),c.fillText(ae,0,-9),c.restore())}}if(c.stroke(),c.strokeStyle="#d5d9df",c.beginPath(),f?(c.moveTo(0,a-.5),c.lineTo(r,a-.5)):(c.moveTo(r-.5,0),c.lineTo(r-.5,a)),c.stroke(),t.cursor!=null){const y=Math.round(S+t.cursor*E)+.5;c.strokeStyle="#2456d6",c.beginPath(),f?(c.moveTo(y,0),c.lineTo(y,a)):(c.moveTo(0,y),c.lineTo(r,y)),c.stroke()}}),(o,r)=>(m(),b("canvas",{ref_key:"cv",ref:n,class:fe(["ruler",e.orient])},null,2))}},wr=Me(r1,[["__scopeId","data-v-a44b84e0"]]),a1={class:"vfoot"},u1={class:"left"},c1={class:"zoom"},d1={key:0,class:"zmenu"},f1=["onMousedown"],p1={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,s=t,l=ie(""),i=()=>{l.value=Math.round(n.zoom*100)+" %"};Ue(()=>n.zoom,i,{immediate:!0});function o(d){const c=parseFloat(String(l.value).replace(",","."));Number.isNaN(c)?i():s("zoom",c/100),d?.target?.blur()}const r=[10,25,50,75,100,150,200,300,400,600,800],a=ie(!1);return(d,c)=>(m(),b("footer",a1,[u("div",u1,[ts(d.$slots,"default",{},void 0)]),u("div",c1,[u("button",{class:"icon-btn sm",title:"Zoom arrière (Ctrl −)",onClick:c[0]||(c[0]=f=>s("step",-1))},[g(O,{name:"zoomOut",size:15})]),u("div",{class:"zbox",onFocusout:c[3]||(c[3]=f=>a.value=!1)},[Se(u("input",{"onUpdate:modelValue":c[1]||(c[1]=f=>l.value=f),class:"zin",spellcheck:"false",title:"Zoom (Ctrl + molette)",onFocus:c[2]||(c[2]=f=>{f.target.select(),a.value=!0}),onKeydown:on(o,["enter"]),onBlur:i},null,544),[[vt,l.value]]),a.value?(m(),b("div",d1,[(m(),b(se,null,ve(r,f=>u("button",{key:f,class:fe({on:Math.round(e.zoom*100)===f}),onMousedown:wt(C=>{s("zoom",f/100),a.value=!1,C.target.closest(".zbox").querySelector("input").blur()},["prevent"])},M(f)+" %",43,f1)),64))])):j("",!0)],32),u("button",{class:"icon-btn sm",title:"Zoom avant (Ctrl +)",onClick:c[4]||(c[4]=f=>s("step",1))},[g(O,{name:"zoomIn",size:15})]),c[9]||(c[9]=u("span",{class:"sep"},null,-1)),u("button",{class:"btn ghost sm",title:"Ajuster à l'écran (Ctrl 0)",onClick:c[5]||(c[5]=f=>s("fit"))},[g(O,{name:"fit",size:14}),c[7]||(c[7]=G("Ajuster",-1))]),u("button",{class:"btn ghost sm",title:"100 % = taille réelle (Ctrl 1)",onClick:c[6]||(c[6]=f=>s("actual"))},[g(O,{name:"actual",size:14}),c[8]||(c[8]=G("Taille réelle",-1))])])]))}},Cu=Me(p1,[["__scopeId","data-v-f7e334fa"]]),m1={class:"ruler-h"},h1={class:"ruler-v"},v1=["title","onPointerdown","onPointerenter"],g1=["onPointerdown"],b1={class:"dim"},y1=["value"],w1={class:"coord"},_1={class:"coord sel"},x1={class:"warn-chip",title:"Éléments qui dépassent la marge de sécurité"},_r=56,xr=.1,kr=8,k1={__name:"LabelCanvas",setup(e){const t=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],n=ie(null),s=ie(null),l=ie({w:800,h:600}),i=ie({x:0,y:0}),o=ie([]),r=ie(null),a=ie(!1),d=ie(!1),c=ie(null),f=K(()=>w.template.label),C=K(()=>w.template.elements),L=K(()=>w.ui.zoom),E=K(()=>at*L.value),S=K(()=>f.value.width*E.value),R=K(()=>f.value.height*E.value),V=K(()=>Math.max(l.value.w,S.value+_r*2)),D=K(()=>Math.max(l.value.h,R.value+_r*2)),p=K(()=>Math.round((V.value-S.value)/2)),v=K(()=>Math.round((D.value-R.value)/2)),A=K(()=>je[w.ui.record]||je[0]),_=K(()=>Ll(yt.value)),y=K(()=>yt.value.length===1?yt.value[0]:null),x=T=>({left:T.x*E.value+"px",top:T.y*E.value+"px",width:T.w*E.value+"px",height:T.h*E.value+"px"}),P=K(()=>{const T=f.value.safety,z=f.value.width,I=f.value.height;return new Set(C.value.filter(q=>!q.hidden&&T>0&&(q.x<T-.01||q.y<T-.01||q.x+q.w>z-T+.01||q.y+q.h>I-T+.01)).map(q=>q.id))}),B=K(()=>{const z=w.ui.grid.step*E.value,I=10*E.value,q=[],oe=[];return I>=8&&(q.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),oe.push(`${I}px ${I}px`,`${I}px ${I}px`)),z>=6&&(q.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),oe.push(`${z}px ${z}px`,`${z}px ${z}px`)),{backgroundImage:q.join(","),backgroundSize:oe.join(",")}});let Z;gt(()=>{Z=new ResizeObserver(([z])=>{l.value={w:z.contentRect.width,h:z.contentRect.height}}),Z.observe(n.value);const T=n.value.getBoundingClientRect();l.value={w:T.width,h:T.height},Object.assign(vn,{fit:He,actual:()=>ae(1),zoomIn:()=>we(1),zoomOut:()=>we(-1)}),bn(He)}),kt(()=>{Z?.disconnect(),Object.assign(vn,{fit:null,actual:null,zoomIn:null,zoomOut:null})});function F(){i.value={x:n.value.scrollLeft,y:n.value.scrollTop}}function ae(T,z,I){T=xn(T,xr,kr);const q=n.value,oe=q.getBoundingClientRect(),ue=z??oe.left+oe.width/2,pe=I??oe.top+oe.height/2,de=(ue-oe.left+q.scrollLeft-p.value)/E.value,Te=(pe-oe.top+q.scrollTop-v.value)/E.value;w.ui.zoom=T,bn(()=>{q.scrollLeft=p.value+de*E.value-(ue-oe.left),q.scrollTop=v.value+Te*E.value-(pe-oe.top),F()})}function we(T){const z=L.value,I=T>0?t.find(q=>q>z+.001):[...t].reverse().find(q=>q<z-.001);ae(I??z)}function He(){const T=n.value;if(!T)return;const z=T.getBoundingClientRect(),I=xn(Math.min((z.width-80)/(f.value.width*at),(z.height-80)/(f.value.height*at)),xr,kr);w.ui.zoom=Math.round(I*100)/100,bn(()=>{T.scrollLeft=(T.scrollWidth-T.clientWidth)/2,T.scrollTop=(T.scrollHeight-T.clientHeight)/2,F()})}let Ae;Ue(()=>[f.value.width,f.value.height],()=>{clearTimeout(Ae),Ae=setTimeout(He,250)});function le(T){if(!(T.ctrlKey||T.metaKey))return;T.preventDefault();const z=Math.exp(-T.deltaY*(T.deltaMode===1?.05:.0022));ae(L.value*z,T.clientX,T.clientY)}function X(T){const z=s.value.getBoundingClientRect();return{x:(T.clientX-z.left)/E.value,y:(T.clientY-z.top)/E.value}}function Q(T){const z=f.value.width,I=f.value.height,q=f.value.safety,oe=[0,z/2,z],ue=[0,I/2,I];q>0&&(oe.push(q,z-q),ue.push(q,I-q));for(const pe of C.value)T.has(pe.id)||pe.hidden||(oe.push(pe.x,pe.x+pe.w/2,pe.x+pe.w),ue.push(pe.y,pe.y+pe.h/2,pe.y+pe.h));return{xs:oe,ys:ue}}function ne(T,z,I){let q=null;for(const oe of T)for(const ue of z){const pe=ue-oe;Math.abs(pe)<=I&&(!q||Math.abs(pe)<Math.abs(q.d))&&(q={d:pe,t:ue})}return q}const _e=T=>Math.round(T/w.ui.grid.step)*w.ui.grid.step;let he=null;function Un(){window.addEventListener("pointermove",fn),window.addEventListener("pointerup",cs),window.addEventListener("pointercancel",cs)}function el(){window.removeEventListener("pointermove",fn),window.removeEventListener("pointerup",cs),window.removeEventListener("pointercancel",cs)}function Yl(T,z){if(z.button!==0)return;if(z.stopPropagation(),z.shiftKey||z.ctrlKey||z.metaKey){if(mu(T.id),!w.ui.selected.includes(T.id))return}else w.ui.selected.includes(T.id)||(w.ui.selected=[T.id]);w.ui.panelTab="element";const I=yt.value.filter(q=>!q.locked);I.length&&(he={kind:"move",el:T,p0:X(z),moved:!1,shift:z.shiftKey,starts:I.map(q=>({el:q,x:q.x,y:q.y})),bb:Ll(I),targets:Q(new Set(I.map(q=>q.id)))},Ii(),Un())}function Sn(T,z){if(z.button!==0||!y.value)return;z.stopPropagation();const I=y.value;he={kind:"resize",el:I,dir:T,p0:X(z),r0:{x:I.x,y:I.y,w:I.w,h:I.h},targets:Q(new Set([I.id]))},Ii(),Un()}function Hn(T){if(T.button!==0)return;const z=X(T);T.shiftKey||T.ctrlKey||T.metaKey||(w.ui.selected=[]),he={kind:"marquee",p0:z,base:[...w.ui.selected],moved:!1},Un()}function Mn(T,z,I){if(I)return{v:T,g:null};const q=5/E.value;if(w.ui.smartGuides){const oe=ne([T],z==="x"?he.targets.xs:he.targets.ys,q);if(oe)return{v:oe.t,g:oe.t}}return{v:w.ui.grid.snap?_e(T):T,g:null}}function fn(T){if(!he)return;const z=X(T);if(w.ui.cursor=z,he.kind==="move"){let I=z.x-he.p0.x,q=z.y-he.p0.y;if(!he.moved&&Math.hypot(I,q)*E.value<3)return;he.moved=!0,T.shiftKey&&(Math.abs(I)>Math.abs(q)?q=0:I=0);const oe=he.bb,ue={x:oe.x+I,y:oe.y+q},pe=[];if(!T.altKey){const de=5/E.value,Te=w.ui.smartGuides?ne([ue.x,ue.x+oe.w/2,ue.x+oe.w],he.targets.xs,de):null;Te?(I+=Te.d,pe.push({axis:"x",pos:Te.t})):w.ui.grid.snap&&(I+=_e(ue.x)-ue.x);const Re=w.ui.smartGuides?ne([ue.y,ue.y+oe.h/2,ue.y+oe.h],he.targets.ys,de):null;Re?(q+=Re.d,pe.push({axis:"y",pos:Re.t})):w.ui.grid.snap&&(q+=_e(ue.y)-ue.y)}for(const de of he.starts)de.el.x=Ie(de.x+I),de.el.y=Ie(de.y+q);o.value=pe}else if(he.kind==="resize"){const{r0:I,dir:q,el:oe}=he,ue=z.x-he.p0.x,pe=z.y-he.p0.y;let de=I.x,Te=I.y,Re=I.x+I.w,Fe=I.y+I.h;const ds=[],Xe=(zt,ct)=>(zt.g!=null&&ds.push({axis:ct,pos:zt.g}),zt.v);q.includes("w")&&(de=Xe(Mn(de+ue,"x",T.altKey),"x")),q.includes("e")&&(Re=Xe(Mn(Re+ue,"x",T.altKey),"x")),q.includes("n")&&(Te=Xe(Mn(Te+pe,"y",T.altKey),"y")),q.includes("s")&&(Fe=Xe(Mn(Fe+pe,"y",T.altKey),"y"));const ut=oe.type==="line"?.2:1,Kn=oe.type==="line"?.2:1;Re-de<ut&&(q.includes("w")?de=Re-ut:Re=de+ut),Fe-Te<Kn&&(q.includes("n")?Te=Fe-Kn:Fe=Te+Kn);const fs=oe.type==="qr"||(oe.type==="image"?!T.shiftKey:T.shiftKey);if(fs&&q.length===1&&oe.type==="image"){const zt=I.w/I.h;if(q==="e"||q==="w"){const ct=(Re-de)/zt,Ct=I.y+I.h/2;Te=Ct-ct/2,Fe=Ct+ct/2}else{const ct=(Fe-Te)*zt,Ct=I.x+I.w/2;de=Ct-ct/2,Re=Ct+ct/2}}if(fs&&q.length===2){const zt=I.w/I.h;let ct=Re-de,Ct=Fe-Te;ct/Ct>zt?Ct=ct/zt:ct=Ct*zt,q.includes("w")?de=Re-ct:Re=de+ct,q.includes("n")?Te=Fe-Ct:Fe=Te+Ct}oe.x=Ie(de),oe.y=Ie(Te),oe.w=Ie(Re-de),oe.h=Ie(Fe-Te),o.value=ds}else if(he.kind==="marquee"){const I=Math.min(he.p0.x,z.x),q=Math.min(he.p0.y,z.y),oe=Math.abs(z.x-he.p0.x),ue=Math.abs(z.y-he.p0.y);if(!he.moved&&Math.hypot(oe,ue)*E.value<3)return;he.moved=!0,r.value={x:I,y:q,w:oe,h:ue};const pe=C.value.filter(de=>!de.locked&&!de.hidden&&de.x<I+oe&&de.x+de.w>I&&de.y<q+ue&&de.y+de.h>q).map(de=>de.id);w.ui.selected=[...new Set([...he.base,...pe])]}}function cs(){he&&(he.kind==="move"&&!he.moved&&!he.shift&&w.ui.selected.length>1&&(w.ui.selected=[he.el.id]),he.kind!=="marquee"&&fu(),he=null,o.value=[],r.value=null,el())}let h=null;function k(T){(w.ui.spaceDown||T.button===1)&&(T.preventDefault(),T.stopPropagation(),h={x:T.clientX,y:T.clientY,sl:n.value.scrollLeft,st:n.value.scrollTop},d.value=!0,window.addEventListener("pointermove",N),window.addEventListener("pointerup",J,{once:!0}))}function N(T){n.value.scrollLeft=h.sl-(T.clientX-h.x),n.value.scrollTop=h.st-(T.clientY-h.y)}function J(){window.removeEventListener("pointermove",N),d.value=!1,h=null}function U(T){s.value&&(w.ui.cursor=X(T))}function W(T){!T.dataTransfer.types.includes("text/x-field")&&!T.dataTransfer.types.includes("text/x-image")||(T.preventDefault(),T.dataTransfer.dropEffect="copy",a.value=!0,w.ui.cursor=X(T))}function te(T){a.value=!1;const z=X(T),I=T.dataTransfer.getData("text/x-image");if(I){T.preventDefault(),vu(I,z.x,z.y);return}const q=T.dataTransfer.getData("text/x-field");q&&(T.preventDefault(),hu(q,z.x,z.y))}const ee=["nw","n","ne","e","se","s","sw","w"],Y=T=>({left:(T.includes("w")?0:T.includes("e")?100:50)+"%",top:(T.includes("n")?0:T.includes("s")?100:50)+"%"}),H=K(()=>{const T=w.ui.cursor;return T?`X ${Je(T.x,1)}  Y ${Je(T.y,1)} mm`:"—"}),re=[.5,1,2,5];return(T,z)=>(m(),b("div",{class:fe(["canvas",{space:$(w).ui.spaceDown,panning:d.value}])},[z[12]||(z[12]=u("div",{class:"corner",title:"Unités : millimètres"},"mm",-1)),u("div",m1,[g(wr,{orient:"h",origin:p.value-i.value.x,scale:E.value,length:f.value.width,sel:_.value?[_.value.x,_.value.x+_.value.w]:null,cursor:$(w).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),u("div",h1,[g(wr,{orient:"v",origin:v.value-i.value.y,scale:E.value,length:f.value.height,sel:_.value?[_.value.y,_.value.y+_.value.h]:null,cursor:$(w).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),u("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:F,onWheel:le,onPointerdownCapture:k,onPointerdown:Hn,onPointermove:U,onPointerleave:z[1]||(z[1]=I=>$(w).ui.cursor=null),onDragover:W,onDragleave:z[2]||(z[2]=I=>a.value=!1),onDrop:te},[u("div",{class:"stage",style:Le({width:V.value+"px",height:D.value+"px"})},[u("div",{ref_key:"layer",ref:s,class:fe(["layer",{dropping:a.value}]),style:Le({left:p.value+"px",top:v.value+"px",width:S.value+"px",height:R.value+"px"})},[u("div",{class:fe(["paper",{cut:f.value.showCut}]),style:Le({borderRadius:f.value.radius*E.value+"px"})},null,6),u("div",{class:"scaled",style:Le({transform:`scale(${L.value})`})},[g(Xl,{label:f.value,elements:C.value,record:A.value,mode:$(w).ui.mode},null,8,["label","elements","record","mode"])],4),$(w).ui.grid.show?(m(),b("div",{key:0,class:"grid",style:Le([B.value,{borderRadius:f.value.radius*E.value+"px"}])},null,4)):j("",!0),f.value.showSafety&&f.value.safety>0?(m(),b("div",{key:1,class:"safety",style:Le({inset:f.value.safety*E.value+"px",borderRadius:Math.max(0,f.value.radius-f.value.safety)*E.value+"px"})},null,4)):j("",!0),(m(!0),b(se,null,ve(C.value,I=>Se((m(),b("div",{key:I.id,class:fe(["hit",{sel:$(w).ui.selected.includes(I.id),locked:I.locked,warn:P.value.has(I.id),hover:c.value===I.id,thin:I.type==="line"}]),style:Le(x(I)),title:$($l)(I),onPointerdown:q=>Yl(I,q),onPointerenter:q=>c.value=I.id,onPointerleave:z[0]||(z[0]=q=>c.value=null)},null,46,v1)),[[Zi,!I.hidden]])),128)),_.value&&$(yt).length>1?(m(),b("div",{key:2,class:"multi",style:Le(x(_.value))},null,4)):j("",!0),y.value&&!y.value.locked?(m(),b("div",{key:3,class:"handles",style:Le(x(y.value))},[(m(),b(se,null,ve(ee,I=>u("span",{key:I,class:fe(["hdl","hdl-"+I]),style:Le(Y(I)),onPointerdown:q=>Sn(I,q)},null,46,g1)),64)),u("span",b1,M($(Je)(y.value.w,1))+" × "+M($(Je)(y.value.h,1)),1)],4)):j("",!0),(m(!0),b(se,null,ve(o.value,(I,q)=>(m(),b("div",{key:q,class:fe(["guide",I.axis]),style:Le(I.axis==="x"?{left:I.pos*E.value+"px"}:{top:I.pos*E.value+"px"})},null,6))),128)),r.value?(m(),b("div",{key:4,class:"marquee",style:Le(x(r.value))},null,4)):j("",!0)],6),C.value.length?j("",!0):(m(),b("div",{key:0,class:"empty-hint",style:Le({top:v.value+R.value+16+"px"})},[g(O,{name:"cursor",size:14}),z[8]||(z[8]=G(" Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette ",-1))],4))],4)],544),g(Cu,{class:"foot",zoom:L.value,onZoom:ae,onStep:we,onFit:He,onActual:z[7]||(z[7]=I=>ae(1))},{default:be(()=>[u("button",{class:fe(["icon-btn sm",{on:$(w).ui.grid.show}]),title:"Afficher la grille",onClick:z[3]||(z[3]=I=>$(w).ui.grid.show=!$(w).ui.grid.show)},[g(O,{name:"grid",size:15})],2),u("button",{class:fe(["icon-btn sm",{on:$(w).ui.grid.snap}]),title:"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)",onClick:z[4]||(z[4]=I=>$(w).ui.grid.snap=!$(w).ui.grid.snap)},[g(O,{name:"magnet",size:15})],2),Se(u("select",{"onUpdate:modelValue":z[5]||(z[5]=I=>$(w).ui.grid.step=I),class:"step",title:"Pas de la grille"},[(m(),b(se,null,ve(re,I=>u("option",{key:I,value:I},M($(Je)(I,1))+" mm",9,y1)),64))],512),[[nn,$(w).ui.grid.step,void 0,{number:!0}]]),u("button",{class:fe(["icon-btn sm",{on:$(w).ui.smartGuides}]),title:"Repères d'alignement",onClick:z[6]||(z[6]=I=>$(w).ui.smartGuides=!$(w).ui.smartGuides)},[g(O,{name:"guides",size:15})],2),z[11]||(z[11]=u("span",{class:"sep"},null,-1)),u("span",w1,M(H.value),1),_.value?(m(),b(se,{key:0},[z[9]||(z[9]=u("span",{class:"sep"},null,-1)),u("span",_1,M($(yt).length>1?$(yt).length+" éléments · ":"")+M($(Je)(_.value.w,1))+" × "+M($(Je)(_.value.h,1))+" mm ",1)],64)):j("",!0),P.value.size?(m(),b(se,{key:1},[z[10]||(z[10]=u("span",{class:"sep"},null,-1)),u("span",x1,[g(O,{name:"warning",size:13}),G(" "+M(P.value.size)+" hors marge ",1)])],64)):j("",!0)]),_:1},8,["zoom"])],2))}},C1=Me(k1,[["__scopeId","data-v-7d1b279e"]]),S1={class:"pages"},M1={key:0,class:"empty"},T1={class:"page-head"},$1={class:"pname"},P1={class:"muted"},E1={class:"muted"},A1=["title","onClick"],L1={key:1,class:"used-tag"},z1={key:1,class:"more"},I1={class:"info"},R1={class:"info"},O1={class:"info"},D1={class:"warn-chip"},yi=12,N1={__name:"SheetPreview",setup(e){const t=ie(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],s=K(()=>w.template.sheet),l=K(()=>w.template.label),i=K(()=>rn(s.value,l.value)),o=K(()=>Ys(i.value,s.value,je)),r=K(()=>w.ui.sheetZoom),a=K(()=>at*r.value),d=K(()=>i.value.paper),c=K(()=>o.value.reduce((_,y)=>_+y.count,0)),f=K(()=>o.value.slice(0,yi));gt(()=>{Object.assign(vn,{fit:E,actual:()=>C(1),zoomIn:()=>L(1),zoomOut:()=>L(-1)}),bn(E)}),kt(()=>Object.assign(vn,{fit:null,actual:null,zoomIn:null,zoomOut:null}));function C(_,y,x){_=xn(_,.1,8);const P=t.value,B=P.getBoundingClientRect(),Z=(y??B.left+B.width/2)-B.left,F=(x??B.top+B.height/2)-B.top,ae=(P.scrollLeft+Z)/P.scrollWidth,we=(P.scrollTop+F)/P.scrollHeight;w.ui.sheetZoom=_,bn(()=>{P.scrollLeft=ae*P.scrollWidth-Z,P.scrollTop=we*P.scrollHeight-F})}function L(_){const y=r.value,x=_>0?n.find(P=>P>y+.001):[...n].reverse().find(P=>P<y-.001);C(x??y)}function E(){const _=t.value;if(!_)return;const y=_.getBoundingClientRect(),x=Math.min((y.width-96)/(d.value.w*at),(y.height-110)/(d.value.h*at));w.ui.sheetZoom=Math.round(xn(x,.1,8)*100)/100,bn(()=>{_.scrollTop=0,_.scrollLeft=(_.scrollWidth-_.clientWidth)/2})}function S(_){(_.ctrlKey||_.metaKey)&&(_.preventDefault(),C(r.value*Math.exp(-_.deltaY*(_.deltaMode===1?.05:.0022)),_.clientX,_.clientY))}let R=null;const V=ie(!1);function D(_){(w.ui.spaceDown||_.button===1)&&(_.preventDefault(),R={x:_.clientX,y:_.clientY,sl:t.value.scrollLeft,st:t.value.scrollTop},V.value=!0,window.addEventListener("pointermove",p),window.addEventListener("pointerup",()=>{window.removeEventListener("pointermove",p),V.value=!1},{once:!0}))}function p(_){t.value.scrollLeft=R.sl-(_.clientX-R.x),t.value.scrollTop=R.st-(_.clientY-R.y)}function v(_,y){_!==0||w.ui.spaceDown||(s.value.start=s.value.start===y.index?0:y.index)}const A=_=>_+"mm";return(_,y)=>(m(),b("div",{class:fe(["sheetview",{space:$(w).ui.spaceDown,panning:V.value}])},[u("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:S,onPointerdown:D},[u("div",S1,[i.value.perPage?j("",!0):(m(),b("div",M1,[g(O,{name:"warning",size:18}),y[1]||(y[1]=u("div",null,[u("strong",null,"Aucune étiquette ne tient sur la planche."),u("br"),G(" Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille. ")],-1))])),(m(!0),b(se,null,ve(f.value,(x,P)=>(m(),b("div",{key:P,class:"page-wrap"},[u("div",T1,[u("span",$1,[G("Planche "+M(P+1),1),u("span",P1," / "+M(o.value.length),1)]),u("span",E1,M(x.count)+" étiquette"+M(x.count>1?"s":""),1)]),u("div",{class:"page",style:Le({width:d.value.w*a.value+"px",height:d.value.h*a.value+"px"})},[u("div",{class:"scaled",style:Le({transform:`scale(${r.value})`,width:A(d.value.w),height:A(d.value.h)})},[u("div",{class:"margins",style:Le({left:A(s.value.margins.left),top:A(s.value.margins.top),right:A(s.value.margins.right),bottom:A(s.value.margins.bottom)})},null,4),(m(!0),b(se,null,ve(x.cells,B=>(m(),b("div",{key:B.index,class:fe(["cell",{used:B.used,blank:!B.used&&B.rec===null,out:B.out,first:P===0}]),style:Le({left:A(B.x),top:A(B.y),width:A(l.value.width),height:A(l.value.height),borderRadius:A(l.value.radius)}),title:P===0?B.used?"Case déjà utilisée — cliquer pour commencer ici":"Cliquer pour commencer l'impression à cette case":"",onClick:Z=>v(P,B)},[B.rec!==null?(m(),Ce(Xl,{key:0,label:l.value,elements:$(w).template.elements,record:$(je)[B.rec],mode:$(w).ui.mode,cut:l.value.showCut},null,8,["label","elements","record","mode","cut"])):B.used?(m(),b("span",L1,"utilisée")):j("",!0)],14,A1))),128))],4)],4)]))),128)),o.value.length>yi?(m(),b("div",z1," + "+M(o.value.length-yi)+" planche(s) non affichée(s) — elles seront imprimées. ",1)):j("",!0)])],544),g(Cu,{zoom:r.value,onZoom:C,onStep:L,onFit:E,onActual:y[0]||(y[0]=x=>C(1))},{default:be(()=>[u("span",I1,[u("strong",null,M(i.value.cols)+" × "+M(i.value.rows),1),y[2]||(y[2]=G(" par planche",-1))]),y[5]||(y[5]=u("span",{class:"sep"},null,-1)),u("span",R1,M(c.value)+" étiquette"+M(c.value>1?"s":"")+" · "+M(o.value.length)+" planche"+M(o.value.length>1?"s":""),1),y[6]||(y[6]=u("span",{class:"sep"},null,-1)),u("span",O1,"Papier "+M($(Je)(d.value.w,1))+" × "+M($(Je)(d.value.h,1))+" mm",1),i.value.overflowX||i.value.overflowY||i.value.outsidePaper?(m(),b(se,{key:0},[y[4]||(y[4]=u("span",{class:"sep"},null,-1)),u("span",D1,[g(O,{name:"warning",size:13}),y[3]||(y[3]=G(" Débordement",-1))])],64)):j("",!0)]),_:1},8,["zoom"])],2))}},B1=Me(N1,[["__scopeId","data-v-962acf5b"]]),Cr=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],V1=[{value:300,label:"300 · Léger"},{value:400,label:"400 · Normal"},{value:500,label:"500 · Moyen"},{value:600,label:"600 · Demi-gras"},{value:700,label:"700 · Gras"},{value:800,label:"800 · Extra-gras"}],q1=["title"],F1=["value","disabled"],j1={key:1,class:"num-unit"},U1={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,l=V=>V==null||Number.isNaN(V)?"":String(i(V)).replace(".",","),i=V=>Math.round(V*10**n.decimals)/10**n.decimals,o=V=>i(Math.min(n.max,Math.max(n.min,V))),r=V=>{const D=parseFloat(String(V).replace(/\s/g,"").replace(",","."));return Number.isNaN(D)?null:D},a=ie(l(n.modelValue)),d=ie(!1);Ue(()=>n.modelValue,V=>{d.value||(a.value=l(V))});function c(V){a.value=V.target.value;const D=r(a.value);D!==null&&D>=n.min&&D<=n.max&&s("update:modelValue",i(D))}function f(){d.value=!1;const V=r(a.value),D=V===null?n.modelValue:o(V);D!==n.modelValue&&s("update:modelValue",D),a.value=l(D)}function C(V){if(V.key==="ArrowUp"||V.key==="ArrowDown"){V.preventDefault();const D=r(a.value)??n.modelValue,p=o(D+(V.key==="ArrowUp"?1:-1)*n.step*(V.shiftKey?10:1));a.value=l(p),s("update:modelValue",p)}else V.key==="Enter"?(f(),V.target.blur()):V.key==="Escape"&&(a.value=l(n.modelValue),V.target.blur())}let L=null;function E(V){n.disabled||V.button!==0||(V.preventDefault(),L={x:V.clientX,v:n.modelValue},Ii(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",S),window.addEventListener("pointerup",R,{once:!0}))}function S(V){const D=Math.round((V.clientX-L.x)/3),p=o(L.v+D*n.step*(V.shiftKey?10:1));a.value=l(p),s("update:modelValue",p)}function R(){window.removeEventListener("pointermove",S),document.body.style.cursor="",L=null,fu()}return(V,D)=>(m(),b("label",{class:fe(["num",{disabled:e.disabled,focused:d.value}]),title:e.title},[e.label?(m(),b("span",{key:0,class:"num-label",onPointerdown:E},M(e.label),33)):j("",!0),u("input",{value:a.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:c,onFocus:D[0]||(D[0]=p=>{d.value=!0,p.target.select()}),onBlur:f,onKeydown:C},null,40,F1),e.unit?(m(),b("span",j1,M(e.unit),1)):j("",!0)],10,q1))}},Pe=Me(U1,[["__scopeId","data-v-1f865afe"]]),H1={class:"color"},K1=["title"],W1=["value"],G1=["value"],J1={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t;function l(i){let o=i.target.value.trim();if(!o||/^aucune$/i.test(o)){n.allowNone?s("update:modelValue",""):i.target.value=n.modelValue;return}o.startsWith("#")||(o="#"+o),/^#[0-9a-f]{3}$/i.test(o)&&(o="#"+[...o.slice(1)].map(r=>r+r).join("")),/^#[0-9a-f]{6}$/i.test(o)?s("update:modelValue",o.toLowerCase()):i.target.value=n.modelValue||"Aucune"}return(i,o)=>(m(),b("div",H1,[u("label",{class:fe(["swatch",{none:!e.modelValue}]),title:e.modelValue||"Aucune couleur"},[u("span",{class:"chip",style:Le({background:e.modelValue||"transparent"})},null,4),u("input",{type:"color",value:e.modelValue||"#ffffff",onInput:o[0]||(o[0]=r=>s("update:modelValue",r.target.value))},null,40,W1)],10,K1),u("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():"Aucune",spellcheck:"false",onChange:l,onKeydown:o[1]||(o[1]=on(r=>r.target.blur(),["enter"]))},null,40,G1),e.allowNone&&e.modelValue?(m(),b("button",{key:0,type:"button",class:"icon-btn sm",title:"Aucune couleur",onClick:o[2]||(o[2]=r=>s("update:modelValue",""))},[g(O,{name:"x",size:13})])):j("",!0)]))}},In=Me(J1,[["__scopeId","data-v-b039492c"]]),Q1={class:"sec-head"},X1={class:"sec-actions"},Y1={class:"sec-body"},Z1={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=ie(!e.collapsed);return(s,l)=>(m(),b("section",{class:fe(["sec",{closed:!n.value}])},[u("header",Q1,[u("button",{type:"button",class:"sec-toggle",onClick:l[0]||(l[0]=i=>n.value=!n.value)},[g(O,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),u("span",null,M(e.title),1)]),u("div",X1,[ts(s.$slots,"actions",{},void 0)])]),Se(u("div",Y1,[ts(s.$slots,"default",{},void 0)],512),[[Zi,n.value]])],2))}},We=Me(Z1,[["__scopeId","data-v-b8f05396"]]),ev={class:"layers"},tv=["onDragstart","onDragover","onClick"],nv={class:"nm"},sv=["title","onClick"],lv=["title","onClick"],iv={key:0,class:"hint",style:{padding:"6px 2px"}},ov={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=K(()=>w.template.elements.map((f,C)=>({el:f,i:C})).reverse());function s(f,C){C.shiftKey||C.ctrlKey||C.metaKey?mu(f.id):w.ui.selected=[f.id]}let l=null;const i=ie(null);function o(f,C){l=f,C.dataTransfer.effectAllowed="move",C.dataTransfer.setData("text/x-layer",String(f))}function r(f,C){if(l===null)return;const L=C.currentTarget.getBoundingClientRect();i.value=C.clientY<L.top+L.height/2?f:f+1}function a(){i.value=null}function d(){const f=n.value.length;if(l!==null&&i.value!==null){const C=f-1-l;let L=i.value;C<L&&(L-=1),L!==C&&ep(l,f-1-L)}l=null,a()}function c(){l=null,a()}return(f,C)=>(m(),Ce(We,{title:`Calques (${n.value.length})`},{default:be(()=>[u("ul",ev,[(m(!0),b(se,null,ve(n.value,({el:L,i:E},S)=>(m(),b("li",{key:L.id,class:fe(["layer",{sel:$(w).ui.selected.includes(L.id),hidden:L.hidden,"drop-before":i.value===S,"drop-after":i.value===S+1&&S===n.value.length-1}]),draggable:"true",onDragstart:R=>o(E,R),onDragover:wt(R=>r(S,R),["prevent"]),onDrop:wt(d,["prevent"]),onDragend:c,onClick:R=>s(L,R)},[g(O,{name:t[L.type],size:13,class:"ti"},null,8,["name"]),u("span",nv,M($($l)(L)),1),u("button",{class:fe(["icon-btn sm",{act:L.locked}]),title:L.locked?"Déverrouiller":"Verrouiller",onClick:wt(R=>L.locked=!L.locked,["stop"])},[g(O,{name:L.locked?"lock":"unlock",size:13},null,8,["name"])],10,sv),u("button",{class:fe(["icon-btn sm",{act:L.hidden}]),title:L.hidden?"Afficher":"Masquer",onClick:wt(R=>L.hidden=!L.hidden,["stop"])},[g(O,{name:L.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,lv)],42,tv))),128)),n.value.length?j("",!0):(m(),b("li",iv,"L'étiquette est vide."))])]),_:1},8,["title"]))}},rv=Me(ov,[["__scopeId","data-v-bdfc0843"]]),av={class:"eprops"},uv={key:0,class:"empty"},cv={class:"empty-ico"},dv={class:"ehead"},fv={class:"eico"},pv={class:"ename"},mv={class:"row"},hv={class:"btn-group"},vv=["title","onClick"],gv={class:"row"},bv={class:"btn-group"},yv=["disabled"],wv=["disabled"],_v={class:"g2"},xv={class:"ehead"},kv={class:"eico"},Cv={class:"ename"},Sv=["title"],Mv={class:"hint"},Tv={class:"quick"},$v={class:"btn-group"},Pv=["title","onClick"],Ev={class:"btn-group"},Av={class:"prow"},Lv=["label"],zv=["value"],Iv={key:1,class:"prow"},Rv={class:"g2"},Ov={class:"row"},Dv=["value"],Nv={class:"g2"},Bv=["value"],Vv={key:0,class:"g2"},qv={class:"row"},Fv={class:"row"},jv={class:"grow"},Uv={key:1,class:"prow"},Hv=["value"],Kv={key:0,class:"row"},Wv={class:"prow"},Gv={class:"g2"},Jv=["value"],Qv={class:"prow"},Xv={class:"prow"},Yv={class:"prow"},Zv={key:1,class:"hint"},eg={class:"prow"},tg={class:"g2"},ng={class:"g2"},sg={__name:"ElementProps",setup(e){const t=K(()=>yt.value),n=K(()=>t.value.length===1?t.value[0]:null),s=K(()=>n.value?.style),l=K(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),i=K(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),o={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},r=[{value:"contain",label:"Contenir",title:"Image entière, proportions gardées"},{value:"cover",label:"Remplir",title:"Remplit la zone, proportions gardées (rogne)"},{value:"stretch",label:"Étirer",title:"Remplit la zone en déformant"}],a=Qs.map(D=>({label:D.label,fields:D.fields.filter(p=>!p.kind||p.kind==="date"||p.kind==="free")})),d=[{value:"text",label:"Texte",icon:"text"},{value:"barcode",label:"Code-barres",icon:"barcode"},{value:"qr",label:"QR",icon:"qr"}],c=[{value:"left",icon:"textLeft",title:"Aligner à gauche"},{value:"center",icon:"textCenter",title:"Centrer"},{value:"right",icon:"textRight",title:"Aligner à droite"},{value:"justify",icon:"textJustify",title:"Justifier"}],f=[{value:"top",icon:"vTop",title:"En haut"},{value:"middle",icon:"vMiddle",title:"Au milieu"},{value:"bottom",icon:"vBottom",title:"En bas"}],C=[{value:"wrap",label:"Retour à la ligne"},{value:"nowrap",label:"Une ligne, tronquée"},{value:"shrink",label:"Réduire pour tenir (multiligne)"},{value:"shrinkLine",label:"Une ligne, réduite pour tenir"}],L=[{value:"solid",label:"Plein"},{value:"dashed",label:"Tirets"},{value:"dotted",label:"Points"}],E=[{m:"left",icon:"alignLeft",t:"Aligner à gauche"},{m:"hcenter",icon:"alignHCenter",t:"Centrer horizontalement"},{m:"right",icon:"alignRight",t:"Aligner à droite"},{m:"top",icon:"alignTop",t:"Aligner en haut"},{m:"vcenter",icon:"alignVCenter",t:"Centrer verticalement"},{m:"bottom",icon:"alignBottom",t:"Aligner en bas"}];function S(D){const p=n.value;if(p.type!==D){if(D==="barcode"&&(Object.assign(p.style,{font:"plex-mono",size:Math.min(p.style.size,6),align:"center",padding:0}),p.h=Math.max(p.h,8)),D==="qr"){const v=Math.max(8,Math.min(p.w,p.h,20));p.w=v,p.h=v,p.style.padding=0}D==="text"&&p.source===null&&(p.source="free"),p.type=D}}const R=K(()=>t.value.length>1?Ll(t.value):null);function V(D,p){const v=p-R.value[D];t.value.forEach(A=>{A.locked||(A[D]=Ie(A[D]+v))})}return(D,p)=>(m(),b("div",av,[t.value.length?n.value?(m(),b(se,{key:2},[u("div",xv,[u("span",kv,[g(O,{name:o[n.value.type],size:15},null,8,["name"])]),u("div",Cv,[u("strong",{title:$($l)(n.value)},M($($l)(n.value)),9,Sv),u("span",Mv,M({text:"Zone de texte",barcode:"Code-barres",qr:"QR code",line:"Ligne",rect:"Rectangle",image:"Image"}[n.value.type]),1)]),u("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:p[6]||(p[6]=(...v)=>$(ks)&&$(ks)(...v))},[g(O,{name:"copy",size:15})]),u("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:p[7]||(p[7]=(...v)=>$(xs)&&$(xs)(...v))},[g(O,{name:"trash",size:15})])]),u("div",Tv,[u("div",$v,[(m(),b(se,null,ve(E,v=>u("button",{key:v.m,class:"icon-btn",title:v.t+" sur l'étiquette",onClick:A=>$(fr)(v.m)},[g(O,{name:v.icon,size:15},null,8,["name"])],8,Pv)),64))]),u("div",Ev,[u("button",{class:"icon-btn",title:"Premier plan",onClick:p[8]||(p[8]=v=>$(mr)("front"))},[g(O,{name:"front",size:15})]),u("button",{class:"icon-btn",title:"Arrière-plan",onClick:p[9]||(p[9]=v=>$(mr)("back"))},[g(O,{name:"back",size:15})])])]),l.value?(m(),Ce(We,{key:0,title:"Contenu"},{default:be(()=>[u("div",Av,[p[47]||(p[47]=u("span",{class:"lbl"},"Source",-1)),Se(u("select",{"onUpdate:modelValue":p[10]||(p[10]=v=>n.value.source=v),class:"select"},[(m(!0),b(se,null,ve($(a),v=>(m(),b("optgroup",{key:v.label,label:v.label},[(m(!0),b(se,null,ve(v.fields,A=>(m(),b("option",{key:A.key,value:A.key},M(A.label),9,zv))),128))],8,Lv))),128))],512),[[nn,n.value.source]])]),n.value.source==="free"?Se((m(),b("textarea",{key:0,"onUpdate:modelValue":p[11]||(p[11]=v=>n.value.text=v),class:"textarea",rows:"2",placeholder:"Saisissez le texte"},null,512)),[[vt,n.value.text]]):j("",!0),n.value.type==="text"?(m(),b("div",Iv,[p[48]||(p[48]=u("span",{class:"lbl"},"Préfixe",-1)),Se(u("input",{"onUpdate:modelValue":p[12]||(p[12]=v=>n.value.prefix=v),class:"input",placeholder:"ex. « OA », « Dép. »",spellcheck:"false"},null,512),[[vt,n.value.prefix]])])):j("",!0),g(Tt,{"model-value":n.value.type,options:d,stretch:"",title:"Rendu","onUpdate:modelValue":S},null,8,["model-value"])]),_:1})):j("",!0),g(We,{title:"Position et taille"},{default:be(()=>[u("div",Rv,[g(Pe,{modelValue:n.value.x,"onUpdate:modelValue":p[13]||(p[13]=v=>n.value.x=v),label:"X",unit:"mm",step:.5,title:"Position horizontale"},null,8,["modelValue"]),g(Pe,{modelValue:n.value.y,"onUpdate:modelValue":p[14]||(p[14]=v=>n.value.y=v),label:"Y",unit:"mm",step:.5,title:"Position verticale"},null,8,["modelValue"]),g(Pe,{modelValue:n.value.w,"onUpdate:modelValue":p[15]||(p[15]=v=>n.value.w=v),label:"L",unit:"mm",step:.5,min:.2,title:"Largeur"},null,8,["modelValue"]),g(Pe,{modelValue:n.value.h,"onUpdate:modelValue":p[16]||(p[16]=v=>n.value.h=v),label:"H",unit:"mm",step:.5,min:.2,title:"Hauteur"},null,8,["modelValue"])]),u("div",Ov,[g(un,{modelValue:n.value.locked,"onUpdate:modelValue":p[17]||(p[17]=v=>n.value.locked=v)},{default:be(()=>[...p[49]||(p[49]=[G("Verrouiller",-1)])]),_:1},8,["modelValue"]),p[51]||(p[51]=u("span",{class:"spacer"},null,-1)),g(un,{modelValue:n.value.hidden,"onUpdate:modelValue":p[18]||(p[18]=v=>n.value.hidden=v)},{default:be(()=>[...p[50]||(p[50]=[G("Masquer",-1)])]),_:1},8,["modelValue"])])]),_:1}),i.value?(m(),Ce(We,{key:1,title:n.value.type==="barcode"?"Texte sous le code":"Typographie"},{default:be(()=>[Se(u("select",{"onUpdate:modelValue":p[19]||(p[19]=v=>s.value.font=v),class:"select",title:"Police",style:Le({fontFamily:$(Cr).find(v=>v.id===s.value.font)?.css})},[(m(!0),b(se,null,ve($(Cr),v=>(m(),b("option",{key:v.id,value:v.id},M(v.label),9,Dv))),128))],4),[[nn,s.value.font]]),u("div",Nv,[g(Pe,{modelValue:s.value.size,"onUpdate:modelValue":p[20]||(p[20]=v=>s.value.size=v),label:"Corps",unit:"pt",step:.5,min:2,max:400,decimals:2,title:"Taille en points"},null,8,["modelValue"]),Se(u("select",{"onUpdate:modelValue":p[21]||(p[21]=v=>s.value.weight=v),class:"select",title:"Graisse"},[(m(!0),b(se,null,ve($(V1),v=>(m(),b("option",{key:v.value,value:v.value},M(v.label),9,Bv))),128))],512),[[nn,s.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(m(),b("div",Vv,[g(Pe,{modelValue:s.value.lineHeight,"onUpdate:modelValue":p[22]||(p[22]=v=>s.value.lineHeight=v),label:"Interl.",step:.05,min:.6,max:3,title:"Interlignage (multiple du corps)"},null,8,["modelValue"]),g(Pe,{modelValue:s.value.letterSpacing,"onUpdate:modelValue":p[23]||(p[23]=v=>s.value.letterSpacing=v),label:"Appr.",unit:"pt",step:.1,min:-2,max:10,title:"Approche (espacement des lettres)"},null,8,["modelValue"])])):j("",!0),u("div",qv,[g(Tt,{modelValue:s.value.align,"onUpdate:modelValue":p[24]||(p[24]=v=>s.value.align=v),options:n.value.type==="text"?c:c.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(m(),Ce(Tt,{key:0,modelValue:s.value.valign,"onUpdate:modelValue":p[25]||(p[25]=v=>s.value.valign=v),options:f,"icon-only":""},null,8,["modelValue"])):j("",!0)]),u("div",Fv,[u("button",{class:fe(["icon-btn",{on:s.value.italic}]),title:"Italique",onClick:p[26]||(p[26]=v=>s.value.italic=!s.value.italic)},[g(O,{name:"italic",size:15})],2),n.value.type==="text"?(m(),b("button",{key:0,class:fe(["icon-btn",{on:s.value.uppercase}]),title:"Majuscules",onClick:p[27]||(p[27]=v=>s.value.uppercase=!s.value.uppercase)},[g(O,{name:"caseUpper",size:15})],2)):j("",!0),u("div",jv,[g(In,{modelValue:s.value.color,"onUpdate:modelValue":p[28]||(p[28]=v=>s.value.color=v)},null,8,["modelValue"])])]),n.value.type==="text"?(m(),b("div",Uv,[p[52]||(p[52]=u("span",{class:"lbl"},"Débordement",-1)),Se(u("select",{"onUpdate:modelValue":p[29]||(p[29]=v=>s.value.fit=v),class:"select"},[(m(),b(se,null,ve(C,v=>u("option",{key:v.value,value:v.value},M(v.label),9,Hv)),64))],512),[[nn,s.value.fit]])])):j("",!0)]),_:1},8,["title"])):j("",!0),n.value.type==="barcode"||n.value.type==="qr"?(m(),Ce(We,{key:2,title:"Code"},{default:be(()=>[n.value.type==="barcode"?(m(),b("div",Kv,[g(un,{modelValue:n.value.code.showText,"onUpdate:modelValue":p[30]||(p[30]=v=>n.value.code.showText=v)},{default:be(()=>[...p[53]||(p[53]=[G("Afficher la valeur sous le code",-1)])]),_:1},8,["modelValue"])])):j("",!0),u("div",Wv,[p[54]||(p[54]=u("span",{class:"lbl"},"Couleur",-1)),g(In,{modelValue:s.value.color,"onUpdate:modelValue":p[31]||(p[31]=v=>s.value.color=v)},null,8,["modelValue"])]),p[55]||(p[55]=u("p",{class:"hint"},"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",-1))]),_:1})):j("",!0),n.value.type==="line"||n.value.type==="rect"?(m(),Ce(We,{key:3,title:"Trait"},{default:be(()=>[u("div",Gv,[g(Pe,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":p[32]||(p[32]=v=>n.value.shape.strokeWidth=v),label:"Ép.",unit:"mm",step:.05,min:0,max:20,title:"Épaisseur du trait"},null,8,["modelValue"]),Se(u("select",{"onUpdate:modelValue":p[33]||(p[33]=v=>n.value.shape.dash=v),class:"select",title:"Style du trait"},[(m(),b(se,null,ve(L,v=>u("option",{key:v.value,value:v.value},M(v.label),9,Jv)),64))],512),[[nn,n.value.shape.dash]])]),u("div",Qv,[p[56]||(p[56]=u("span",{class:"lbl"},"Couleur",-1)),g(In,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":p[34]||(p[34]=v=>n.value.shape.strokeColor=v)},null,8,["modelValue"])]),n.value.type==="rect"?(m(),b(se,{key:0},[u("div",Xv,[p[57]||(p[57]=u("span",{class:"lbl"},"Fond",-1)),g(In,{modelValue:n.value.shape.fill,"onUpdate:modelValue":p[35]||(p[35]=v=>n.value.shape.fill=v),"allow-none":""},null,8,["modelValue"])]),u("div",Yv,[p[58]||(p[58]=u("span",{class:"lbl"},"Coins",-1)),g(Pe,{modelValue:s.value.radius,"onUpdate:modelValue":p[36]||(p[36]=v=>s.value.radius=v),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):j("",!0),n.value.type==="line"?(m(),b("p",Zv,"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.")):j("",!0)]),_:1})):j("",!0),n.value.type==="image"?(m(),Ce(We,{key:4,title:"Image"},{default:be(()=>[g(Tt,{modelValue:n.value.fit,"onUpdate:modelValue":p[37]||(p[37]=v=>n.value.fit=v),options:r,stretch:"",title:"Ajustement"},null,8,["modelValue"])]),_:1})):j("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(m(),Ce(We,{key:5,title:"Zone"},{default:be(()=>[u("div",eg,[p[59]||(p[59]=u("span",{class:"lbl"},"Fond",-1)),g(In,{modelValue:s.value.bg,"onUpdate:modelValue":p[38]||(p[38]=v=>s.value.bg=v),"allow-none":""},null,8,["modelValue"])]),u("div",tg,[g(Pe,{modelValue:s.value.padding,"onUpdate:modelValue":p[39]||(p[39]=v=>s.value.padding=v),label:"Marge",unit:"mm",step:.1,min:0,max:50,title:"Marge intérieure"},null,8,["modelValue"]),g(Pe,{modelValue:s.value.radius,"onUpdate:modelValue":p[40]||(p[40]=v=>s.value.radius=v),label:"Coins",unit:"mm",step:.5,min:0,title:"Rayon des coins"},null,8,["modelValue"])]),u("div",ng,[g(Pe,{modelValue:s.value.borderWidth,"onUpdate:modelValue":p[41]||(p[41]=v=>s.value.borderWidth=v),label:"Bord.",unit:"mm",step:.05,min:0,max:10,title:"Épaisseur de la bordure"},null,8,["modelValue"]),g(In,{modelValue:s.value.borderColor,"onUpdate:modelValue":p[42]||(p[42]=v=>s.value.borderColor=v)},null,8,["modelValue"])])]),_:1})):j("",!0)],64)):(m(),b(se,{key:1},[u("div",dv,[u("span",fv,[g(O,{name:"layers",size:15})]),u("div",pv,[u("strong",null,M(t.value.length)+" éléments",1),p[45]||(p[45]=u("span",{class:"hint"},"Sélection multiple",-1))]),u("button",{class:"icon-btn",title:"Dupliquer (Ctrl D)",onClick:p[0]||(p[0]=(...v)=>$(ks)&&$(ks)(...v))},[g(O,{name:"copy",size:15})]),u("button",{class:"icon-btn danger",title:"Supprimer (Suppr)",onClick:p[1]||(p[1]=(...v)=>$(xs)&&$(xs)(...v))},[g(O,{name:"trash",size:15})])]),g(We,{title:"Aligner et répartir"},{default:be(()=>[u("div",mv,[u("div",hv,[(m(),b(se,null,ve(E,v=>u("button",{key:v.m,class:"icon-btn",title:v.t,onClick:A=>$(fr)(v.m)},[g(O,{name:v.icon,size:15},null,8,["name"])],8,vv)),64))])]),u("div",gv,[u("div",bv,[u("button",{class:"icon-btn",title:"Répartir horizontalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:p[2]||(p[2]=v=>$(pr)("x"))},[g(O,{name:"distributeH",size:15})],8,yv),u("button",{class:"icon-btn",title:"Répartir verticalement (3 éléments ou plus)",disabled:t.value.length<3,onClick:p[3]||(p[3]=v=>$(pr)("y"))},[g(O,{name:"distributeV",size:15})],8,wv)]),p[46]||(p[46]=u("span",{class:"hint"},"Alignement sur l'emprise de la sélection",-1))])]),_:1}),g(We,{title:"Position"},{default:be(()=>[u("div",_v,[g(Pe,{label:"X",unit:"mm","model-value":$(Ie)(R.value.x),"onUpdate:modelValue":p[4]||(p[4]=v=>V("x",v))},null,8,["model-value"]),g(Pe,{label:"Y",unit:"mm","model-value":$(Ie)(R.value.y),"onUpdate:modelValue":p[5]||(p[5]=v=>V("y",v))},null,8,["model-value"])])]),_:1})],64)):(m(),b("div",uv,[u("div",cv,[g(O,{name:"cursor",size:20})]),p[43]||(p[43]=u("div",{class:"empty-t"},"Aucun élément sélectionné",-1)),p[44]||(p[44]=u("div",{class:"hint"},[G("Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs. "),u("span",{class:"kbd"},"Ctrl A"),G(" sélectionne tout.")],-1))])),g(rv)]))}},lg=Me(sg,[["__scopeId","data-v-cef2c58f"]]),ig={class:"prow"},og={class:"prow"},rg=["value"],ag={value:"",disabled:""},ug=["value"],cg={class:"size-row"},dg={class:"hint"},fg={class:"prow"},pg={class:"prow"},mg={class:"prow"},hg={key:0,class:"note warn"},vg={key:1,class:"hint"},gg={__name:"LabelProps",setup(e){const t=K(()=>w.template.label),n=K(()=>cl.find(r=>Math.abs(r.w-t.value.width)<.01&&Math.abs(r.h-t.value.height)<.01)?.id||""),s=K(()=>cl.find(r=>Math.abs(r.h-t.value.width)<.01&&Math.abs(r.w-t.value.height)<.01));function l(r){const a=cl.find(d=>d.id===r);a&&hr(a.w,a.h)}function i(){hr(t.value.height,t.value.width)}const o=K(()=>{const r=t.value.safety;return w.template.elements.filter(a=>!a.hidden&&(a.x<r-.01||a.y<r-.01||a.x+a.w>t.value.width-r+.01||a.y+a.h>t.value.height-r+.01)).length});return(r,a)=>(m(),b("div",null,[g(We,{title:"Modèle"},{default:be(()=>[u("div",ig,[a[9]||(a[9]=u("span",{class:"lbl"},"Nom",-1)),Se(u("input",{"onUpdate:modelValue":a[0]||(a[0]=d=>$(w).template.name=d),class:"input",spellcheck:"false"},null,512),[[vt,$(w).template.name]])])]),_:1}),g(We,{title:"Format de l'étiquette"},{default:be(()=>[u("div",og,[a[10]||(a[10]=u("span",{class:"lbl"},"Prédéfini",-1)),u("select",{class:"select",value:n.value,onChange:a[1]||(a[1]=d=>l(d.target.value))},[u("option",ag,M(s.value?s.value.label+" (pivoté)":"Personnalisé"),1),(m(!0),b(se,null,ve($(cl),d=>(m(),b("option",{key:d.id,value:d.id},M(d.label),9,ug))),128))],40,rg)]),u("div",cg,[g(Pe,{"model-value":t.value.width,label:"L",unit:"mm",step:1,min:$(gi),max:$(bi),title:"Largeur","onUpdate:modelValue":a[2]||(a[2]=d=>t.value.width=d)},null,8,["model-value","min","max"]),u("button",{class:"icon-btn",title:"Permuter largeur et hauteur",onClick:i},[g(O,{name:"swap",size:15})]),g(Pe,{"model-value":t.value.height,label:"H",unit:"mm",step:1,min:$(gi),max:$(bi),title:"Hauteur","onUpdate:modelValue":a[3]||(a[3]=d=>t.value.height=d)},null,8,["model-value","min","max"])]),u("p",dg,"De "+M($(gi))+" à "+M($(bi))+" mm (pleine page A3).",1)]),_:1}),g(We,{title:"Apparence"},{default:be(()=>[u("div",fg,[a[11]||(a[11]=u("span",{class:"lbl"},"Fond",-1)),g(In,{modelValue:t.value.bg,"onUpdate:modelValue":a[4]||(a[4]=d=>t.value.bg=d)},null,8,["modelValue"])]),u("div",pg,[a[12]||(a[12]=u("span",{class:"lbl"},"Coins arrondis",-1)),g(Pe,{modelValue:t.value.radius,"onUpdate:modelValue":a[5]||(a[5]=d=>t.value.radius=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(un,{modelValue:t.value.showCut,"onUpdate:modelValue":a[6]||(a[6]=d=>t.value.showCut=d)},{default:be(()=>[...a[13]||(a[13]=[G("Afficher la bordure de coupe",-1)])]),_:1},8,["modelValue"])]),_:1}),g(We,{title:"Marge de sécurité"},{default:be(()=>[u("div",mg,[a[14]||(a[14]=u("span",{class:"lbl"},"Marge",-1)),g(Pe,{modelValue:t.value.safety,"onUpdate:modelValue":a[7]||(a[7]=d=>t.value.safety=d),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),g(un,{modelValue:t.value.showSafety,"onUpdate:modelValue":a[8]||(a[8]=d=>t.value.showSafety=d)},{default:be(()=>[...a[15]||(a[15]=[G("Afficher la marge (pointillés)",-1)])]),_:1},8,["modelValue"]),o.value?(m(),b("div",hg,[g(O,{name:"warning",size:14}),u("span",null,M(o.value)+" élément"+M(o.value>1?"s dépassent":" dépasse")+" la marge de sécurité ; le massicotage risque de "+M(o.value>1?"les":"le")+" rogner.",1)])):(m(),b("p",vg,"Zone intérieure où le contenu est à l'abri des tolérances de découpe."))]),_:1})]))}},bg=Me(gg,[["__scopeId","data-v-af31527d"]]),yg={key:0,class:"g2"},wg={class:"g2"},_g={class:"g2"},xg={class:"g2"},kg={class:"summary"},Cg={class:"big"},Sg={class:"hint"},Mg={key:0,class:"note warn"},Tg={key:1,class:"note warn"},$g={class:"g2"},Pg={class:"row"},Eg={class:"recs"},Ag={class:"rec"},Lg=["checked","onChange"],zg={class:"rnum"},Ig=["title"],Rg={class:"rid"},Og={class:"hint"},Dg={class:"print-box"},Ng={class:"totals"},Bg=["disabled"],Vg={__name:"SheetProps",setup(e){const t=K(()=>w.template.sheet),n=K(()=>w.template.label),s=K(()=>rn(t.value,n.value)),l=K(()=>Ys(s.value,t.value,je)),i=K(()=>l.value.reduce((E,S)=>E+S.count,0)),o=K(()=>Za(t.value,je)),r=[...vo.map(E=>({value:E.id,label:E.id})),{value:"custom",label:"Perso."}],a=[{value:"portrait",label:"Portrait",icon:"portrait"},{value:"landscape",label:"Paysage",icon:"landscape"}],d=[{value:"successive",label:"À la suite",title:"Enregistrements successifs, chacun répété selon le nombre de copies"},{value:"page",label:"Une planche par enreg.",title:"Chaque enregistrement remplit une planche entière"}];function c(E){E&&(t.value.cols=Math.max(1,s.value.cols),t.value.rows=Math.max(1,s.value.rows)),t.value.force=E}function f(){const E=s.value.paper,S=t.value.margins,R=s.value.usedW,V=s.value.usedH;S.left=S.right=Ie(Math.max(0,(E.w-R)/2)),S.top=S.bottom=Ie(Math.max(0,(E.h-V)/2))}function C(E){const S=new Set(o.value);S.has(E)?S.delete(E):S.add(E);const R=je.map((V,D)=>D).filter(V=>S.has(V));t.value.records=R.length===je.length?null:R}function L(E){t.value.records=E?null:[]}return(E,S)=>(m(),b("div",null,[g(We,{title:"Papier"},{default:be(()=>[g(Tt,{modelValue:t.value.paper,"onUpdate:modelValue":S[0]||(S[0]=R=>t.value.paper=R),options:r,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(m(),b("div",yg,[g(Pe,{modelValue:t.value.custom.w,"onUpdate:modelValue":S[1]||(S[1]=R=>t.value.custom.w=R),label:"L",unit:"mm",step:1,min:20,max:1e3,title:"Largeur du papier"},null,8,["modelValue"]),g(Pe,{modelValue:t.value.custom.h,"onUpdate:modelValue":S[2]||(S[2]=R=>t.value.custom.h=R),label:"H",unit:"mm",step:1,min:20,max:1e3,title:"Hauteur du papier"},null,8,["modelValue"])])):j("",!0),g(Tt,{modelValue:t.value.orientation,"onUpdate:modelValue":S[3]||(S[3]=R=>t.value.orientation=R),options:a,stretch:""},null,8,["modelValue"]),g(un,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":S[4]||(S[4]=R=>t.value.allowPaperChange=R),title:"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3"},{default:be(()=>[...S[19]||(S[19]=[G("Laisser choisir le papier à l'impression",-1)])]),_:1},8,["modelValue"])]),_:1}),g(We,{title:"Marges de la planche"},{default:be(()=>[u("div",wg,[g(Pe,{modelValue:t.value.margins.top,"onUpdate:modelValue":S[5]||(S[5]=R=>t.value.margins.top=R),label:"Haut",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Pe,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":S[6]||(S[6]=R=>t.value.margins.bottom=R),label:"Bas",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Pe,{modelValue:t.value.margins.left,"onUpdate:modelValue":S[7]||(S[7]=R=>t.value.margins.left=R),label:"Gauche",unit:"mm",step:.5,min:0},null,8,["modelValue"]),g(Pe,{modelValue:t.value.margins.right,"onUpdate:modelValue":S[8]||(S[8]=R=>t.value.margins.right=R),label:"Droite",unit:"mm",step:.5,min:0},null,8,["modelValue"])]),u("button",{class:"btn ghost small",title:"Répartir les marges pour centrer la grille d'étiquettes",onClick:f},[g(O,{name:"center",size:14}),S[20]||(S[20]=G(" Centrer la grille sur la page ",-1))])]),_:1}),g(We,{title:"Espacements"},{default:be(()=>[u("div",_g,[g(Pe,{modelValue:t.value.gap.h,"onUpdate:modelValue":S[9]||(S[9]=R=>t.value.gap.h=R),label:"Horiz.",unit:"mm",step:.5,min:0,title:"Espace entre colonnes"},null,8,["modelValue"]),g(Pe,{modelValue:t.value.gap.v,"onUpdate:modelValue":S[10]||(S[10]=R=>t.value.gap.v=R),label:"Vert.",unit:"mm",step:.5,min:0,title:"Espace entre lignes"},null,8,["modelValue"])])]),_:1}),g(We,{title:"Grille"},{default:be(()=>[g(un,{"model-value":t.value.force,"onUpdate:modelValue":c},{default:be(()=>[...S[21]||(S[21]=[G("Forcer le nombre de colonnes et de lignes",-1)])]),_:1},8,["model-value"]),u("div",xg,[g(Pe,{"model-value":t.value.force?t.value.cols:s.value.autoCols,label:"Col.",step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":S[11]||(S[11]=R=>t.value.cols=R)},null,8,["model-value","disabled"]),g(Pe,{"model-value":t.value.force?t.value.rows:s.value.autoRows,label:"Lignes",step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":S[12]||(S[12]=R=>t.value.rows=R)},null,8,["model-value","disabled"])]),u("div",kg,[u("div",Cg,[G(M(s.value.cols)+" × "+M(s.value.rows)+" ",1),u("span",null,"= "+M(s.value.perPage)+" étiquettes par planche",1)]),u("div",Sg,[G(" Emprise "+M($(Je)(s.value.usedW,1))+" × "+M($(Je)(s.value.usedH,1))+" mm sur "+M($(Je)(s.value.availW,1))+" × "+M($(Je)(s.value.availH,1))+" mm utiles ",1),t.value.force?j("",!0):(m(),b(se,{key:0},[G(" · calcul automatique")],64))])]),s.value.overflowX||s.value.overflowY||s.value.outsidePaper?(m(),b("div",Mg,[g(O,{name:"warning",size:14}),u("span",null,[s.value.outsidePaper?(m(),b(se,{key:0},[G("Des étiquettes sortent du papier (en rouge dans l'aperçu).")],64)):(m(),b(se,{key:1},[G("La grille déborde des marges"+M(s.value.overflowX?" en largeur":"")+M(s.value.overflowX&&s.value.overflowY?" et":"")+M(s.value.overflowY?" en hauteur":"")+".",1)],64)),S[22]||(S[22]=G(" Réduisez la grille, les marges ou l'espacement. ",-1))])])):s.value.perPage?j("",!0):(m(),b("div",Tg,[g(O,{name:"warning",size:14}),S[23]||(S[23]=u("span",null,"Aucune étiquette ne tient dans la zone utile.",-1))]))]),_:1}),g(We,{title:"Remplissage"},{default:be(()=>[g(Tt,{modelValue:t.value.fill,"onUpdate:modelValue":S[13]||(S[13]=R=>t.value.fill=R),options:d,stretch:""},null,8,["modelValue"]),u("div",$g,[g(Pe,{modelValue:t.value.copies,"onUpdate:modelValue":S[14]||(S[14]=R=>t.value.copies=R),label:"Copies",step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:"Nombre d'étiquettes par enregistrement"},null,8,["modelValue","disabled"]),g(Pe,{"model-value":t.value.start+1,label:"1re case",step:1,min:1,max:Math.max(1,s.value.perPage),decimals:0,title:"Première case libre sur une planche entamée","onUpdate:modelValue":S[15]||(S[15]=R=>t.value.start=R-1)},null,8,["model-value","max"])]),S[24]||(S[24]=u("p",{class:"hint"}," Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges. ",-1))]),_:1}),g(We,{title:`Enregistrements (${o.value.length}/${$(je).length})`},{default:be(()=>[u("div",Pg,[u("button",{class:"btn ghost small",onClick:S[16]||(S[16]=R=>L(!0))},"Tous"),u("button",{class:"btn ghost small",onClick:S[17]||(S[17]=R=>L(!1))},"Aucun")]),u("ul",Eg,[(m(!0),b(se,null,ve($(je),(R,V)=>(m(),b("li",{key:V},[u("label",Ag,[u("input",{type:"checkbox",checked:o.value.includes(V),onChange:D=>C(V)},null,40,Lg),u("span",zg,M(V+1),1),u("span",{class:"rtxt",title:$(Fa)(R)},[u("span",Rg,M(R.ct_id),1),u("span",Og,M(R.op_nom)+" · "+M(R.mo_categorie),1)],8,Ig)])]))),128))])]),_:1},8,["title"]),u("div",Dg,[u("div",Ng,[u("strong",null,M(i.value),1),G(" étiquette"+M(i.value>1?"s":"")+" sur ",1),u("strong",null,M(l.value.length),1),G(" planche"+M(l.value.length>1?"s":""),1)]),u("button",{class:"btn primary",disabled:!i.value,onClick:S[18]||(S[18]=(...R)=>$(Hs)&&$(Hs)(...R))},[g(O,{name:"print",size:15}),S[25]||(S[25]=G(" Imprimer la planche",-1))],8,Bg),S[26]||(S[26]=u("p",{class:"hint"},"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.",-1))])]))}},qg=Me(Vg,[["__scopeId","data-v-50d64bff"]]),Fg={class:"props"},jg={class:"tabs",role:"tablist"},Ug=["aria-selected","onClick"],Hg={key:0,class:"badge"},Kg={class:"body scroll"},Wg={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:"Élément",icon:"cursor"},{id:"label",label:"Étiquette",icon:"label"},{id:"sheet",label:"Planche",icon:"sheet"}],n=K(()=>w.ui.selected.length);return(s,l)=>(m(),b("aside",Fg,[u("nav",jg,[(m(),b(se,null,ve(t,i=>u("button",{key:i.id,role:"tab","aria-selected":$(w).ui.panelTab===i.id,class:fe({on:$(w).ui.panelTab===i.id}),onClick:o=>$(w).ui.panelTab=i.id},[g(O,{name:i.icon,size:14},null,8,["name"]),u("span",null,M(i.label),1),i.id==="element"&&n.value?(m(),b("span",Hg,M(n.value),1)):j("",!0)],10,Ug)),64)),u("button",{class:"icon-btn sm close",title:"Replier le panneau",onClick:l[0]||(l[0]=i=>$(w).ui.panelOpen=!1)},[g(O,{name:"chevronRight",size:14})])]),u("div",Kg,[$(w).ui.panelTab==="element"?(m(),Ce(lg,{key:0})):$(w).ui.panelTab==="label"?(m(),Ce(bg,{key:1})):(m(),Ce(qg,{key:2}))])]))}},Gg=Me(Wg,[["__scopeId","data-v-fba69c15"]]),Jg={class:"app"},Qg={key:0,class:"unknown"},Xg={class:"main"},Yg={class:"work"},Zg={class:"center"},e0={__name:"EditorScreen",setup(e){const t=K(()=>me?bf(w.template):[]);sr(()=>!Oi.value||window.confirm("Le modèle a des modifications non enregistrées. Fermer quand même ?")),kt(()=>sr(null));const n=r=>{const a=r.target;return a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"||a.isContentEditable)},s=ie(null);function l(r){const a=r.ctrlKey||r.metaKey,d=r.key.length===1?r.key.toLowerCase():r.key;if(a&&d==="s"){s.value?.onKey(r);return}if(a&&d==="p"){r.preventDefault(),Hs();return}if(n(r))return;if(a&&d==="z"){r.preventDefault(),r.shiftKey?Al():Ri();return}if(a&&d==="y"){r.preventDefault(),Al();return}if(a&&(d==="0"||r.code==="Digit0"||r.code==="Numpad0")){r.preventDefault(),vn.fit?.();return}if(a&&(d==="1"||r.code==="Digit1"||r.code==="Numpad1")){r.preventDefault(),vn.actual?.();return}if(a&&(d==="="||d==="+"||r.code==="NumpadAdd")){r.preventDefault(),vn.zoomIn?.();return}if(a&&(d==="-"||r.code==="NumpadSubtract")){r.preventDefault(),vn.zoomOut?.();return}if(d===" "){r.preventDefault(),w.ui.spaceDown=!0;return}if(w.ui.view!=="label")return;if(a&&d==="d"){r.preventDefault(),ks();return}if(a&&d==="a"){r.preventDefault(),Gf();return}if(d==="Delete"||d==="Backspace"){w.ui.selected.length&&(r.preventDefault(),xs());return}if(d==="Escape"){w.ui.selected=[];return}const c=r.shiftKey?5:.5,f={ArrowLeft:[-c,0],ArrowRight:[c,0],ArrowUp:[0,-c],ArrowDown:[0,c]};f[d]&&w.ui.selected.length&&(r.preventDefault(),Zf(...f[d]))}function i(r){r.key===" "&&(w.ui.spaceDown=!1)}function o(){w.ui.spaceDown=!1}return gt(()=>{window.addEventListener("keydown",l),window.addEventListener("keyup",i),window.addEventListener("blur",o)}),kt(()=>{window.removeEventListener("keydown",l),window.removeEventListener("keyup",i),window.removeEventListener("blur",o)}),Ue(()=>w.ui.selected.length,(r,a)=>{r&&!a&&w.ui.view==="label"&&(w.ui.panelTab="element")}),(r,a)=>(m(),b("div",Jg,[g(Ah,{ref_key:"toolbar",ref:s},null,512),t.value.length?(m(),b("div",Qg,[g(O,{name:"warning",size:14}),G(" Champs inconnus dans ce modèle, imprimés vides : "+M(t.value.join(", "))+". Remplacez-les par des champs de la palette.",1)])):j("",!0),u("div",Xg,[g(o1),u("div",Yg,[u("div",Zg,[$(w).ui.view==="label"?(m(),Ce(C1,{key:0})):(m(),Ce(B1,{key:1}))]),$(w).ui.panelOpen?(m(),Ce(Gg,{key:0})):(m(),b("button",{key:1,class:"reopen",title:"Afficher les propriétés",onClick:a[0]||(a[0]=d=>$(w).ui.panelOpen=!0)},[g(O,{name:"chevronLeft",size:14}),a[1]||(a[1]=u("span",null,"Propriétés",-1))]))])])]))}},t0=Me(e0,[["__scopeId","data-v-4ded1741"]]),n0={class:"pscreen"},s0={class:"ctxbar"},l0=["title"],i0={class:"ctitle"},o0={class:"ccount"},r0={class:"scroll"},a0={key:0,class:"wrap"},u0={class:"head"},c0={key:0,class:"note warn"},d0={key:1,class:"empty"},f0={key:0},p0={key:1},m0={key:1,class:"wrap step2"},h0={class:"preview"},v0={class:"side"},g0={class:"model"},b0={class:"mthumb"},y0={class:"mname"},w0={class:"msub"},_0={class:"field"},x0={class:"stepper"},k0=["disabled"],C0=["disabled"],S0={key:0,class:"field col"},M0={class:"field col"},T0=["title","onClick"],$0={class:"hint"},P0={key:1,class:"note warn"},E0={key:2,class:"note"},A0={key:3,class:"note warn"},L0={class:"summary"},z0=["disabled"],I0=["disabled"],R0={class:"hint center"},Sr="labelstudio.print.last",O0={__name:"PrintScreen",setup(e){const t=K(()=>wu()),n=K(()=>t.value.records),s=ie(null),l=K(()=>De.templateId&&De.templateId!=="fichier"?nt(De.templateId):null),i=K(()=>(De.templateId==="fichier"?s.value:l.value?.template)||null),o=K(()=>De.templateId==="fichier"?"file":l.value?.scope);Ue(i,Q=>{Q&&au(Q)},{immediate:!0});const r=K(()=>{const Q=i.value?.types;return me&&Q?.length?n.value.filter(ne=>Q.includes(ne._type)):n.value}),a=K(()=>n.value.length-r.value.length);function d(Q){Q.id&&nt(Q.id)?(localStorage.setItem(Sr,Q.id),Vt("print",Q.id)):(s.value=Q,Vt("print","fichier"))}const c=ie(1),f=ie(!1),C=ie(0),L=ie(null);Ue(i,Q=>{c.value=1,f.value=!1,C.value=0,L.value=Q?.sheet.paper||null});const E=K(()=>{const Q=i.value;return Q?{...Q.sheet,paper:Q.sheet.allowPaperChange&&L.value?L.value:Q.sheet.paper,copies:c.value,start:f.value?C.value:0,fill:"successive",records:null}:null}),S=K(()=>i.value?rn(E.value,i.value.label):null),R=K(()=>i.value?Ys(S.value,E.value,r.value):[]),V=K(()=>R.value.reduce((Q,ne)=>Q+ne.count,0)),D=K(()=>vo.map(Q=>({value:Q.id,label:Q.id}))),p=Q=>rn({...i.value.sheet,paper:Q},i.value.label).perPage>0,v=ie(""),A=ie(null);async function _(Q){if(!(!V.value||v.value)){v.value=Q?"pdf":"print",A.value=null;try{const ne=await oo({template:i.value,templateId:l.value?.serverId??null,revision:l.value?.revision??null,sheet:E.value,records:r.value,table:t.value.table,sel:t.value.sel??null,context:o.value==="file"?"file":t.value.kind,device:"desktop",download:Q,onProgress:_e=>{A.value=_e}});ne.engine==="server"&&qe(`PDF prêt : ${X(ne.labels,"étiquette")}, ${X(ne.pages,"page")}`)}catch(ne){console.error(ne),qe(ne.message||"L'impression a échoué","error")}finally{v.value="",A.value=null}}}const y=()=>_(!1),x=()=>_(!0),P=K(()=>{const Q=A.value;return Q?Q.status==="queued"?Q.queuePosition?`En attente (${Q.queuePosition})…`:"En attente…":`Production du PDF… ${Q.progress||0} %`:"Préparation…"}),B=K(()=>eu(R.value.length)==="browser"),Z=Q=>{(Q.ctrlKey||Q.metaKey)&&Q.key.toLowerCase()==="p"&&i.value&&(Q.preventDefault(),y())};gt(()=>window.addEventListener("keydown",Z)),kt(()=>window.removeEventListener("keydown",Z));function F(){rs(i.value,{asNew:o.value==="file"}),Vt("editor")}function ae(){const Q=Kl();Q.name="Nouveau modèle",rs(Q,{asNew:!0}),Vt("editor")}const we=localStorage.getItem(Sr),He=K(()=>!Ne.items.some(Q=>!me||!Q.table||!t.value.table||Q.table===t.value.table)),Ae=K(()=>Object.keys(t.value.types||{}).join(", "));function le(){me&&(t.value.returnUrl?yf(t.value.returnUrl):Gl())}const X=(Q,ne)=>`${Q} ${ne}${Q>1?"s":""}`;return(Q,ne)=>(m(),b("div",n0,[u("div",s0,[u("button",{class:"back",title:$(me)?t.value.back:t.value.back+" (simulation)",onClick:le},[g(O,{name:"arrowLeft",size:15}),G(M(t.value.back),1)],8,l0),ne[10]||(ne[10]=u("span",{class:"vsep"},null,-1)),u("span",{class:fe(["kind",t.value.kind])},[g(O,{name:t.value.kind==="set"?"layers":"search",size:13},null,8,["name"]),G(M(t.value.kindLabel),1)],2),u("span",i0,M(t.value.title),1),u("span",o0,"· "+M(X(r.value.length,t.value.kind==="set"?"fiche":"résultat")),1),ne[11]||(ne[11]=u("span",{class:"spacer"},null,-1)),$(Jn)()?(m(),b("button",{key:0,class:"link",title:"Créer ou modifier des modèles d'étiquettes",onClick:ne[0]||(ne[0]=_e=>$(Vt)("editor"))},[g(O,{name:"edit",size:14}),ne[9]||(ne[9]=G("Éditeur de modèles",-1))])):j("",!0),g(ku)]),u("main",r0,[i.value?(m(),b("div",m0,[u("div",h0,[g(_u,{template:i.value,sheet:E.value,records:r.value,pickable:f.value,onStart:ne[1]||(ne[1]=_e=>C.value=_e)},null,8,["template","sheet","records","pickable"])]),u("aside",v0,[u("button",{class:"change",onClick:ne[2]||(ne[2]=_e=>$(Vt)("print"))},[g(O,{name:"chevronLeft",size:14}),ne[15]||(ne[15]=G("Changer de modèle",-1))]),u("div",g0,[u("div",b0,[g(Ks,{template:i.value,record:r.value[0],"max-w":250,"max-h":120},null,8,["template","record"])]),u("div",y0,[G(M(i.value.name)+" ",1),u("span",{class:fe(["badge","b-"+o.value])},M($(qn)[o.value]?.badge),3)]),u("div",w0,"Étiquette "+M($(Je)(i.value.label.width,1))+" × "+M($(Je)(i.value.label.height,1))+" mm · "+M(S.value.perPage)+" par planche "+M(E.value.paper),1)]),u("div",_0,[ne[16]||(ne[16]=u("span",{class:"flabel"},"Copies par fiche",-1)),u("div",x0,[u("button",{disabled:c.value<=1,title:"Moins",onClick:ne[3]||(ne[3]=_e=>c.value--)},[g(O,{name:"minus",size:15})],8,k0),Se(u("input",{"onUpdate:modelValue":ne[4]||(ne[4]=_e=>c.value=_e),inputmode:"numeric",onChange:ne[5]||(ne[5]=_e=>c.value=Math.min(99,Math.max(1,Math.round(c.value)||1)))},null,544),[[vt,c.value,void 0,{number:!0}]]),u("button",{disabled:c.value>=99,title:"Plus",onClick:ne[6]||(ne[6]=_e=>c.value++)},[g(O,{name:"plus",size:15})],8,C0)])]),i.value.sheet.allowPaperChange?(m(),b("div",S0,[ne[17]||(ne[17]=u("span",{class:"flabel"},"Papier",-1)),g(Tt,{modelValue:L.value,"onUpdate:modelValue":ne[7]||(ne[7]=_e=>L.value=_e),options:D.value.filter(_e=>p(_e.value)),stretch:""},null,8,["modelValue","options"])])):j("",!0),u("div",M0,[g(un,{modelValue:f.value,"onUpdate:modelValue":ne[8]||(ne[8]=_e=>f.value=_e)},{default:be(()=>[...ne[18]||(ne[18]=[G("Ma planche est déjà entamée",-1)])]),_:1},8,["modelValue"]),f.value?(m(),b(se,{key:0},[ne[20]||(ne[20]=u("p",{class:"hint"},"Cliquez sur la première case libre, ici ou sur l'aperçu.",-1)),u("div",{class:"mini",style:Le({gridTemplateColumns:`repeat(${S.value.cols}, 1fr)`,aspectRatio:`${S.value.paper.w} / ${S.value.paper.h}`})},[(m(!0),b(se,null,ve(S.value.perPage,_e=>(m(),b("button",{key:_e,class:fe({used:_e-1<C.value,first:_e-1===C.value}),title:`Case ${_e}`,onClick:he=>C.value=_e-1},null,10,T0))),128))],4),u("p",$0,[ne[19]||(ne[19]=G("Impression à partir de la case ",-1)),u("strong",null,M(C.value+1),1),G(" ("+M(C.value)+" case"+M(C.value>1?"s":"")+" laissée"+M(C.value>1?"s":"")+" vierge"+M(C.value>1?"s":"")+").",1)])],64)):j("",!0)]),S.value.perPage?j("",!0):(m(),b("div",P0,[g(O,{name:"warning",size:15}),ne[21]||(ne[21]=u("span",null,"Ce modèle ne tient pas sur ce papier.",-1))])),$(ye).loading?(m(),b("div",E0,[g(O,{name:"clock",size:15}),u("span",null,"Lecture des fiches… "+M($(ye).progress)+" / "+M($(ye).ids.length),1)])):j("",!0),a.value?(m(),b("div",A0,[g(O,{name:"warning",size:15}),u("span",null,M(a.value)+" fiche"+M(a.value>1?"s":"")+" d'un autre type ne "+M(a.value>1?"seront":"sera")+" pas imprimée"+M(a.value>1?"s":"")+".",1)])):j("",!0),u("div",L0,[u("strong",null,M(X(V.value,"étiquette")),1),G(" sur "+M(X(R.value.length,"planche"))+" "+M(E.value.paper),1)]),u("button",{class:"btn primary big",disabled:!V.value||!!v.value||$(ye).loading,onClick:y},[g(O,{name:"print",size:18}),G(M(v.value==="print"?P.value:"Imprimer"),1)],8,z0),u("button",{class:"btn big2",disabled:!V.value||!!v.value||$(ye).loading,onClick:x},[g(O,{name:"download",size:16}),G(M(v.value==="pdf"?P.value:"Télécharger le PDF"),1)],8,I0),u("p",R0,M(B.value?"À l'impression : échelle 100 %, sans marges.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page."),1),$(Jn)()?(m(),b("button",{key:4,class:"link small",onClick:F},[g(O,{name:"edit",size:13}),ne[22]||(ne[22]=G("Modifier ce modèle",-1))])):j("",!0)])])):(m(),b("div",a0,[u("header",u0,[ne[12]||(ne[12]=u("h1",null,"Imprimer des étiquettes",-1)),u("p",null,"Choisissez un modèle d'étiquette pour les "+M(X(r.value.length,t.value.kind==="set"?"fiche":"résultat"))+" "+M(t.value.kind==="set"?"de l'ensemble":"de la recherche")+". L'aperçu montre la première fiche.",1)]),$(De).templateId&&$(Ne).ready?(m(),b("div",c0,[g(O,{name:"warning",size:15}),ne[13]||(ne[13]=u("span",null,"Ce modèle n'existe plus. Choisissez-en un autre.",-1))])):j("",!0),$(Ne).ready&&He.value?(m(),b("div",d0,[g(O,{name:"label",size:28}),u("h2",null,"Aucun modèle d'étiquette pour les fiches "+M(Ae.value?"de type "+Ae.value:"de cette table")+".",1),$(Jn)()?(m(),b("p",f0,"Créez un premier modèle dans l'éditeur.")):(m(),b("p",p0,"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.")),$(Jn)()?(m(),b("button",{key:2,class:"btn primary",onClick:ae},[g(O,{name:"plus",size:15}),ne[14]||(ne[14]=G("Créer un modèle",-1))])):j("",!0)])):j("",!0),$(Ne).ready?(m(),Ce(xu,{key:2,"can-create":$(Jn)(),record:r.value[0],"selected-id":$(we),"pick-label":"Utiliser",onPick:d,onCreate:ae},null,8,["can-create","record","selected-id"])):j("",!0)]))])]))}},D0=Me(O0,[["__scopeId","data-v-09afcae2"]]),N0={class:"install"},B0={class:"bar"},V0={class:"brand"},q0={key:0,class:"note"},F0={key:1},j0={key:0},U0={key:1},H0={class:"list"},K0=["disabled"],W0={key:0},G0={key:0,class:"hist"},J0={class:"kv"},Q0={key:0},X0={key:0},Y0={key:1},Z0={key:0},eb={key:1},tb={class:"field"},nb=["disabled"],sb={key:0,class:"note ok"},lb={key:1,class:"note warn"},ib={__name:"InstallScreen",setup(e){const n=ie(me?Qe:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),s=K(()=>n.value.schema||{}),l=K(()=>n.value.engine||{}),i=K(()=>!!(n.value.rights||{}).configure),o=K(()=>["absent","error","outdated"].includes(s.value.state)),r=ie(""),a=ie(""),d=ie(""),c=ie("");async function f(){if(!me)return;const{data:D}=await Ve.get("Status");n.value={...Qe,...D},Object.assign(Qe,D),_t.schema=D.schema.state,_t.engine=D.engine.state}async function C(){r.value="migrate",d.value="",a.value="";try{me&&await Ve.post("Migrate",{target:s.value.latest}),await f(),a.value=s.value.state==="ok"?"Tables installées et à jour.":""}catch(D){d.value=D.message}finally{r.value=""}}async function L(){r.value="engine",d.value="",a.value="";try{if(me){c.value.trim()&&await Ve.post("SettingsSave",{wkhtmltopdfPath:c.value.trim()});const{data:D}=await Ve.post("EngineCheck",{});n.value={...n.value,engine:D},_t.engine=D.state,await f()}a.value=l.value.state==="ok"?"Le moteur PDF fonctionne.":""}catch(D){d.value=D.message}finally{r.value=""}}const E=K(()=>!o.value&&l.value.state==="ok"),S={ok:"en service",missing:"introuvable",misconfigured:"mal configuré",unsupported:"version non prise en charge",failing:"en échec à l'essai"},R={setting:"réglage wkhtmltopdfPath",providence:"external_applications.conf de Providence",path:"PATH du serveur"},V=D=>D?new Date(D).toLocaleString("fr-FR"):"";return(D,p)=>(m(),b("div",N0,[u("header",B0,[u("span",V0,[g(O,{name:"label",size:18}),p[3]||(p[3]=G("labelStudio",-1))]),p[6]||(p[6]=u("span",{class:"title"},"Installation",-1)),p[7]||(p[7]=u("span",{class:"spacer"},null,-1)),E.value?(m(),b("button",{key:0,class:"link",onClick:p[0]||(p[0]=v=>$(Vt)("print"))},[g(O,{name:"print",size:14}),p[4]||(p[4]=G("Imprimer des étiquettes",-1))])):j("",!0),u("button",{class:"link",onClick:p[1]||(p[1]=v=>$(Gl)())},[g(O,{name:"close",size:14}),p[5]||(p[5]=G("Fermer",-1))])]),u("main",null,[$(me)?j("",!0):(m(),b("p",q0,[g(O,{name:"flask",size:15}),p[8]||(p[8]=u("span",null,"Démonstration : état simulé, aucune action n'est envoyée au serveur.",-1))])),i.value?(m(),b(se,{key:2},[u("section",null,[p[13]||(p[13]=u("h2",null,"Tables de labelStudio",-1)),o.value?(m(),b(se,{key:0},[u("h1",null,M(s.value.state==="outdated"?"Mettre à jour labelStudio":"Installer labelStudio"),1),u("ul",H0,[(m(!0),b(se,null,ve(s.value.pending||[],v=>(m(),b("li",{key:"m"+v.version},"Migration "+M(String(v.version).padStart(3,"0"))+" · "+M(v.name),1))),128)),(m(!0),b(se,null,ve(s.value.missingTables||[],v=>(m(),b("li",{key:"t"+v},"Table à créer : "+M(v),1))),128))]),u("button",{class:"btn primary",disabled:!!r.value,onClick:C},[g(O,{name:"check",size:15}),G(M(r.value==="migrate"?"Installation en cours…":s.value.state==="outdated"?"Mettre à jour":"Installer"),1)],8,K0)],64)):(m(),b(se,{key:1},[u("p",null,[p[10]||(p[10]=G("Version du schéma : ",-1)),u("strong",null,M(s.value.version),1),s.value.state==="newer"?(m(),b("span",W0," (plus récente que le plugin "+M(n.value.pluginVersion)+" : modification des modèles désactivée)",1)):j("",!0),p[11]||(p[11]=G(".",-1))]),(s.value.history||[]).length?(m(),b("table",G0,[p[12]||(p[12]=u("tr",null,[u("th",null,"N°"),u("th",null,"Migration"),u("th",null,"Appliquée le"),u("th",null,"Par")],-1)),(m(!0),b(se,null,ve(s.value.history,v=>(m(),b("tr",{key:v.version},[u("td",null,M(String(v.version).padStart(3,"0")),1),u("td",null,M(v.name),1),u("td",null,M(V(v.appliedOn)),1),u("td",null,M(v.appliedBy),1)]))),128))])):j("",!0)],64))]),u("section",null,[p[19]||(p[19]=u("h2",null,"Moteur PDF",-1)),u("dl",J0,[p[14]||(p[14]=u("dt",null,"État",-1)),u("dd",{class:fe(l.value.state==="ok"?"ok":"ko")},M(S[l.value.state]||l.value.state),3),p[15]||(p[15]=u("dt",null,"Programme",-1)),u("dd",null,[G(M(l.value.path||"—"),1),l.value.source?(m(),b("span",Q0," ("+M(R[l.value.source])+")",1)):j("",!0)]),p[16]||(p[16]=u("dt",null,"Version",-1)),u("dd",null,[G(M(l.value.version||"—"),1),l.value.patchedQt===!0?(m(),b("span",X0," avec Qt patché")):l.value.patchedQt===!1?(m(),b("span",Y0," sans Qt patché")):j("",!0)]),l.value.reason?(m(),b("dt",Z0,"Raison")):j("",!0),l.value.reason?(m(),b("dd",eb,M(l.value.reason),1)):j("",!0)]),l.value.state!=="ok"?(m(),b(se,{key:0},[p[18]||(p[18]=u("p",{class:"msg"},[G("labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple "),u("code",null,"apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb"),G("), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.")],-1)),u("label",tb,[p[17]||(p[17]=G("Chemin de wkhtmltopdf (wkhtmltopdfPath) ",-1)),Se(u("input",{"onUpdate:modelValue":p[2]||(p[2]=v=>c.value=v),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[vt,c.value]])])],64)):j("",!0),u("button",{class:"btn",disabled:!!r.value,onClick:L},[g(O,{name:"refresh",size:15}),G(M(r.value==="engine"?"Vérification…":"Vérifier de nouveau"),1)],8,nb)]),a.value?(m(),b("p",sb,[g(O,{name:"check",size:15}),u("span",null,M(a.value),1)])):j("",!0),d.value?(m(),b("p",lb,[g(O,{name:"warning",size:15}),u("span",null,M(d.value),1)])):j("",!0)],64)):(m(),b("section",F0,[p[9]||(p[9]=u("h1",null,"labelStudio",-1)),o.value?(m(),b("p",j0,"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.")):l.value.state!=="ok"?(m(),b("p",U0,"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.")):j("",!0)]))])]))}},ob=Me(ib,[["__scopeId","data-v-214efc02"]]),rb={class:"config"},ab={class:"bar"},ub={class:"brand"},cb={key:0,class:"note"},db={class:"filters"},fb=["value"],pb=["value"],mb={class:"count"},hb={key:0,class:"hint"},vb={class:"ghead"},gb=["onClick"],bb=["onClick"],yb=["onUpdate:modelValue","title"],wb=["onUpdate:modelValue"],_b=["title"],xb={class:"src"},kb=["onClick"],Cb=["onClick"],Sb={class:"opt"},Mb={class:"opt"},Tb={class:"opt"},$b={class:"opt"},Pb={class:"actions"},Eb=["disabled"],Ab={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let v=0;return Qs.flatMap(A=>A.fields.filter(_=>!_.kind).map(_=>({key:"t_"+_.key,label:_.label,group:A.label,kind:"template",template:"demo:"+_.key,enabled:!/poids|volume|classe/.test(_.key),rank:v++,source:"default",typeCode:null})))}const s=ie([]),l=ie(De.templateId||"ca_objects"),i=ie(""),o=ie([]),r=ie(!1),a=ie(!1),d=ie(""),c=ie({singlePageEngine:"server",openMode:"iframe"});async function f(){s.value=me?(await Ve.get("Tables")).data:t,s.value.some(v=>v.table===l.value)||(l.value=s.value[0]?.table||"ca_objects")}async function C(){r.value=!0;try{o.value=me?(await Ve.get("Fields",{table:l.value,type:i.value||null,mode:"config"})).data.fields:n(),o.value.sort((v,A)=>v.rank-A.rank),a.value=!1}catch(v){qe(v.message,"error")}finally{r.value=!1}}async function L(){me&&(c.value=(await Ve.get("Settings")).data)}gt(async()=>{try{await f(),await C(),await L()}catch(v){qe(v.message,"error")}}),Ue([l,i],()=>{C(),De.templateId!==l.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${l.value}`)}),Ue(l,()=>{i.value=""});const E=K(()=>s.value.find(v=>v.table===l.value)?.types||[]),S=K(()=>{const v=_=>String(_).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),A=new Map;for(const _ of o.value)d.value&&!v(_.label+" "+_.key).includes(v(d.value))||(A.has(_.group)||A.set(_.group,[]),A.get(_.group).push(_));return[...A.entries()]}),R=K(()=>o.value.filter(v=>v.enabled).length);function V(v,A){for(const _ of v)_.enabled=A;a.value=!0}function D(v,A){const _=o.value.indexOf(v),y=_+A;y<0||y>=o.value.length||(o.value.splice(_,1),o.value.splice(y,0,v),o.value.forEach((x,P)=>{x.rank=P}),a.value=!0)}async function p(){try{if(me){const v={table:l.value,type:i.value||null,fields:o.value.map((A,_)=>({key:A.key,enabled:A.enabled,rank:_,label:A.label,group:A.group,definition:A.source==="custom"?A.kind==="bundle"?{kind:"bundle",bundle:A.bundle}:{kind:"template",template:A.template,options:A.options}:null}))};o.value=(await Ve.post("FieldsSave",v)).data.fields,await Ve.post("SettingsSave",{singlePageEngine:c.value.singlePageEngine,openMode:c.value.openMode})}a.value=!1,qe(me?"Configuration enregistrée":"Démonstration : rien n'est enregistré")}catch(v){qe(v.message,"error")}}return(v,A)=>(m(),b("div",rb,[u("header",ab,[u("span",ub,[g(O,{name:"label",size:18}),A[16]||(A[16]=G("labelStudio",-1))]),A[20]||(A[20]=u("span",{class:"title"},"Configuration",-1)),A[21]||(A[21]=u("span",{class:"spacer"},null,-1)),u("button",{class:"link",onClick:A[0]||(A[0]=_=>$(Vt)("install"))},[g(O,{name:"shield",size:14}),A[17]||(A[17]=G("Installation",-1))]),u("button",{class:"link",onClick:A[1]||(A[1]=_=>$(Vt)("print"))},[g(O,{name:"print",size:14}),A[18]||(A[18]=G("Imprimer des étiquettes",-1))]),u("button",{class:"link",onClick:A[2]||(A[2]=_=>$(Gl)())},[g(O,{name:"close",size:14}),A[19]||(A[19]=G("Fermer",-1))])]),u("main",null,[$(me)?j("",!0):(m(),b("p",cb,[g(O,{name:"flask",size:15}),A[22]||(A[22]=u("span",null,"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).",-1))])),u("section",null,[A[26]||(A[26]=u("h1",null,"Champs proposés dans l'éditeur",-1)),u("div",db,[u("label",null,[A[23]||(A[23]=G("Table ",-1)),Se(u("select",{"onUpdate:modelValue":A[3]||(A[3]=_=>l.value=_),class:"select"},[(m(!0),b(se,null,ve(s.value,_=>(m(),b("option",{key:_.table,value:_.table},M(_.name),9,fb))),128))],512),[[nn,l.value]])]),u("label",null,[A[25]||(A[25]=G("Type ",-1)),Se(u("select",{"onUpdate:modelValue":A[4]||(A[4]=_=>i.value=_),class:"select"},[A[24]||(A[24]=u("option",{value:""},"Tous les types",-1)),(m(!0),b(se,null,ve(E.value,_=>(m(),b("option",{key:_.code,value:_.code},M(_.name),9,pb))),128))],512),[[nn,i.value]])]),Se(u("input",{"onUpdate:modelValue":A[5]||(A[5]=_=>d.value=_),class:"input search",type:"search",placeholder:"Rechercher un champ"},null,512),[[vt,d.value]]),u("span",mb,M(R.value)+" / "+M(o.value.length)+" champs proposés",1)]),A[27]||(A[27]=u("p",{class:"hint"},"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.",-1)),r.value?(m(),b("div",hb,"Chargement…")):j("",!0),(m(!0),b(se,null,ve(S.value,([_,y])=>(m(),b("div",{key:_,class:"group"},[u("div",vb,[u("strong",null,M(_),1),u("button",{class:"link small",onClick:x=>V(y,!0)},"Tout cocher",8,gb),u("button",{class:"link small",onClick:x=>V(y,!1)},"Tout décocher",8,bb)]),(m(!0),b(se,null,ve(y,x=>(m(),b("div",{key:x.key,class:fe(["row",{off:!x.enabled}])},[Se(u("input",{"onUpdate:modelValue":P=>x.enabled=P,type:"checkbox",title:x.enabled?"Proposé dans l'éditeur":"Masqué dans l'éditeur",onChange:A[6]||(A[6]=P=>a.value=!0)},null,40,yb),[[tf,x.enabled]]),Se(u("input",{"onUpdate:modelValue":P=>x.label=P,class:"input lbl",type:"text",maxlength:"255",onInput:A[7]||(A[7]=P=>a.value=!0)},null,40,wb),[[vt,x.label]]),u("code",{class:"key",title:x.kind==="template"?x.template:x.bundle},M(x.key),9,_b),u("span",xb,M(x.source==="custom"?"ajouté":"catalogue"),1),u("button",{class:"icon-btn sm",title:"Monter",onClick:P=>D(x,-1)},[g(O,{name:"chevronUp",size:13})],8,kb),u("button",{class:"icon-btn sm",title:"Descendre",onClick:P=>D(x,1)},[g(O,{name:"chevronDown",size:13})],8,Cb)],2))),128))]))),128))]),u("section",null,[A[32]||(A[32]=u("h2",null,"Réglages",-1)),u("label",Sb,[Se(u("input",{"onUpdate:modelValue":A[8]||(A[8]=_=>c.value.singlePageEngine=_),type:"radio",value:"server",onChange:A[9]||(A[9]=_=>a.value=!0)},null,544),[[_s,c.value.singlePageEngine]]),A[28]||(A[28]=G(" Toute impression produit un PDF sur le serveur (recommandé)",-1))]),u("label",Mb,[Se(u("input",{"onUpdate:modelValue":A[10]||(A[10]=_=>c.value.singlePageEngine=_),type:"radio",value:"browser",onChange:A[11]||(A[11]=_=>a.value=!0)},null,544),[[_s,c.value.singlePageEngine]]),A[29]||(A[29]=G(" Une planche seule s'imprime par le navigateur",-1))]),u("label",Tb,[Se(u("input",{"onUpdate:modelValue":A[12]||(A[12]=_=>c.value.openMode=_),type:"radio",value:"iframe",onChange:A[13]||(A[13]=_=>a.value=!0)},null,544),[[_s,c.value.openMode]]),A[30]||(A[30]=G(" Ouvrir labelStudio par-dessus la page de CollectiveAccess",-1))]),u("label",$b,[Se(u("input",{"onUpdate:modelValue":A[14]||(A[14]=_=>c.value.openMode=_),type:"radio",value:"tab",onChange:A[15]||(A[15]=_=>a.value=!0)},null,544),[[_s,c.value.openMode]]),A[31]||(A[31]=G(" Ouvrir labelStudio dans un nouvel onglet",-1))])]),u("div",Pb,[u("button",{class:"btn primary",disabled:!a.value,onClick:p},[g(O,{name:"save",size:15}),A[33]||(A[33]=G("Enregistrer",-1))],8,Eb)])])]))}},Lb=Me(Ab,[["__scopeId","data-v-c37a06f3"]]),zb={key:0,class:"newer"},Ib={key:3,class:"boot"},Rb={key:4,class:"boot err"},Ob={__name:"App",setup(e){const t=K(()=>!me||ye.ready),n=K(()=>["ok","newer"].includes(_t.schema)&&_t.engine==="ok");gt(async()=>{me&&n.value?(await Vf(),await vr(ye.table)):me?ye.ready=!0:await vr(),qs("ready",{route:De.name})});const s={print:"Imprimer des étiquettes",editor:"Éditeur d'étiquettes",config:"Configuration de labelStudio",install:"Installation de labelStudio"};return Ue(()=>De.name,l=>{document.title=s[l]||"Étiquettes",qs("title",{title:document.title})},{immediate:!0}),(l,i)=>(m(),b(se,null,[$(me)&&$(_t).schema==="newer"?(m(),b("div",zb,[g(O,{name:"warning",size:14}),i[0]||(i[0]=G("Version du plugin antérieure à la base : modification des modèles désactivée ",-1))])):j("",!0),$(De).name==="install"?(m(),Ce(ob,{key:1})):$(De).name==="config"?(m(),Ce(Lb,{key:2})):t.value?$(ye).error&&$(me)?(m(),b("div",Rb,[g(O,{name:"warning",size:18}),G(M($(ye).error.message),1)])):$(as).tablet?(m(),Ce(fm,{key:5})):$(De).name==="print"?(m(),Ce(D0,{key:6})):(m(),Ce(t0,{key:7})):(m(),b("div",Ib,[g(O,{name:"clock",size:18}),i[1]||(i[1]=G("Préparation de la sélection…",-1))])),g(Ld,{name:"toast"},{default:be(()=>[$(w).ui.toast?(m(),b("div",{key:0,class:fe(["toast",$(w).ui.toast.kind])},[g(O,{name:$(w).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),G(M($(w).ui.toast.msg),1)],2)):j("",!0)]),_:1})],64))}},Db=Me(Ob,[["__scopeId","data-v-7d491408"]]);uf(Db).mount("#app");
