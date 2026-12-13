(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&l(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function l(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function li(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Be={},Yn=[],an=()=>{},Ha=()=>!1,Gs=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Js=e=>e.startsWith("onUpdate:"),st=Object.assign,si=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},nc=Object.prototype.hasOwnProperty,$e=(e,t)=>nc.call(e,t),pe=Array.isArray,Ln=e=>Cl(e)==="[object Map]",xn=e=>Cl(e)==="[object Set]",Oi=e=>Cl(e)==="[object Date]",ke=e=>typeof e=="function",Ge=e=>typeof e=="string",Gt=e=>typeof e=="symbol",Oe=e=>e!==null&&typeof e=="object",Ka=e=>(Oe(e)||ke(e))&&ke(e.then)&&ke(e.catch),Wa=Object.prototype.toString,Cl=e=>Wa.call(e),lc=e=>Cl(e).slice(8,-1),Ga=e=>Cl(e)==="[object Object]",oi=e=>Ge(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Bl=li(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),sc=1e4,Qs=e=>{let t=Object.create(null),n=0;return(l=>{const s=t[l];return s!==void 0?s:(++n>sc&&(t=Object.create(null),n=1),t[l]=e(l))})},oc=/-\w/g,Ht=Qs(e=>e.replace(oc,t=>t.slice(1).toUpperCase())),ic=/\B([A-Z])/g,Fn=Qs(e=>e.replace(ic,"-$1").toLowerCase()),Ja=Qs(e=>e.charAt(0).toUpperCase()+e.slice(1)),go=Qs(e=>e?`on${Ja(e)}`:""),sn=(e,t)=>!Object.is(e,t),xs=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Qa=(e,t,n,l=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:l,value:n})},os=e=>{const t=parseFloat(e);return isNaN(t)?e:t},ac=e=>{const t=Ge(e)?Number(e):NaN;return isNaN(t)?e:t};let Di;const Ys=()=>Di||(Di=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function De(e){if(pe(e)){const t={};for(let n=0;n<e.length;n++){const l=e[n],s=Ge(l)?dc(l):De(l);if(s)for(const o in s)t[o]=s[o]}return t}else if(Ge(e)||Oe(e))return e}const rc=/;(?![^(]*\))/g,uc=/:([^]+)/,cc=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function dc(e){const t={};return e.replace(cc,n=>n.startsWith("/*")?"":n).split(rc).forEach(n=>{if(n){const l=n.split(uc);l.length>1&&(t[l[0].trim()]=l[1].trim())}}),t}function ve(e){let t="";if(Ge(e))t=e;else if(pe(e))for(let n=0;n<e.length;n++){const l=ve(e[n]);l&&(t+=l+" ")}else if(Oe(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const fc="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",pc=li(fc);function Ya(e){return!!e||e===""}function mc(e,t,n){if(e.length!==t.length)return!1;let l=!0;for(let s=0;l&&s<e.length;s++)l=Jt(e[s],t[s],n);return l}function Ni(e,t,n){if(e.size!==t.size)return!1;const l=Array.from(t),s=new Uint8Array(l.length);for(const o of e){let a=-1;for(let u=0;u<l.length;u++)if(!s[u]&&Jt(o,l[u],n)){a=u;break}if(a<0)return!1;s[a]=1}return!0}function hc(e,t,n){let l=Ln(e),s=Ln(t);if(l||s||(l=xn(e),s=xn(t),l||s))return l&&s?Ni(e,t,n):!1;const o=Object.keys(e).length,a=Object.keys(t).length;if(o!==a)return!1;for(const u in e){const d=$e(e,u),m=$e(t,u);if(d&&!m||!d&&m||!Jt(e[u],t[u],n))return!1}return Fi(e)===Fi(t)}function Bi(e,t,n,l){n||(n=[new Map,new Map]);const[s,o]=n;if(s.has(e)||o.has(t))return s.get(e)===t&&o.get(t)===e;s.set(e,t),o.set(t,e);const a=l(e,t,n);return s.delete(e),o.delete(t),a}function Jt(e,t,n){if(e===t)return!0;let l=Oi(e),s=Oi(t);return l||s?l&&s?e.getTime()===t.getTime():!1:(l=Gt(e),s=Gt(t),l||s?e===t:(l=pe(e),s=pe(t),l||s?l&&s?Bi(e,t,n,mc):!1:(l=Oe(e),s=Oe(t),l||s?!l||!s?!1:Bi(e,t,n,hc):String(e)===String(t))))}function ii(e,t){return e.findIndex(n=>Jt(n,t))}function Fi(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?Cl(e):String(e)}const Xa=e=>!!(e&&e.__v_isRef===!0),h=e=>Ge(e)?e:e==null?"":pe(e)||Oe(e)&&(e.toString===Wa||!ke(e.toString))?Xa(e)?h(e.value):JSON.stringify(e,Za,2):String(e),Za=(e,t)=>Xa(t)?Za(e,t.value):Ln(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[l,s],o)=>(n[vo(l,o)+" =>"]=s,n),{})}:xn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>vo(n))}:Gt(t)?vo(t):Oe(t)&&!pe(t)&&!Ga(t)?String(t):t,vo=(e,t="")=>{var n;return Gt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let tt;class er{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&tt&&(tt.active?(this.parent=tt,this.index=(tt.scopes||(tt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}const l=this.effects.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}}run(t){if(this._active){const n=tt;try{return tt=this,t()}finally{tt=n}}}on(){++this._on===1&&(this.prevScope=tt,tt=this)}off(){if(this._on>0&&--this._on===0){if(tt===this)tt=this.prevScope;else{let t=tt;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,l;for(n=0,l=this.effects.length;n<l;n++)this.effects[n].stop();for(this.effects.length=0,n=0,l=this.cleanups.length;n<l;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(n=0,l=s.length;n<l;n++)s[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function tr(){return tt}function gc(e,t=!1){tt&&(tt.active?tt.cleanups.push(e):e())}let Ve;const bo=new WeakSet;class nr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,tt&&(tt.active?tt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,bo.has(this)&&(bo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||sr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Vi(this),or(this);const t=Ve,n=Kt;Ve=this,Kt=!0;try{return this.fn()}finally{ir(this),Ve=t,Kt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ui(t);this.deps=this.depsTail=void 0,Vi(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?bo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Bo(this)&&this.run()}get dirty(){return Bo(this)}}let lr=0,Fl,Vl;function sr(e,t=!1){if(e.flags|=8,t){e.next=Vl,Vl=e;return}e.next=Fl,Fl=e}function ai(){lr++}function ri(){if(--lr>0)return;if(Vl){let t=Vl;for(Vl=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Fl;){let t=Fl;for(Fl=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(l){e||(e=l)}t=n}}if(e)throw e}function or(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ir(e){let t,n=e.depsTail,l=n;for(;l;){const s=l.prevDep;l.version===-1?(l===n&&(n=s),ui(l),vc(l)):t=l,l.dep.activeLink=l.prevActiveLink,l.prevActiveLink=void 0,l=s}e.deps=t,e.depsTail=n}function Bo(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ar(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function ar(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Kl)||(e.globalVersion=Kl,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Bo(e))))return;e.flags|=2;const t=e.dep,n=Ve,l=Kt;Ve=e,Kt=!0;try{or(e);const s=e.fn(e._value);(t.version===0||sn(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{Ve=n,Kt=l,ir(e),e.flags&=-3}}function ui(e,t=!1){const{dep:n,prevSub:l,nextSub:s}=e;if(l&&(l.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=l,e.nextSub=void 0),n.subs===e&&(n.subs=l,!l&&n.computed)){n.computed.flags&=-5;for(let o=n.computed.deps;o;o=o.nextDep)ui(o,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function vc(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Kt=!0;const rr=[];function un(){rr.push(Kt),Kt=!1}function cn(){const e=rr.pop();Kt=e===void 0?!0:e}function Vi(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Ve;Ve=void 0;try{t()}finally{Ve=n}}}let Kl=0;class bc{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ci{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Ve||!Kt||Ve===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ve)n=this.activeLink=new bc(Ve,this),Ve.deps?(n.prevDep=Ve.depsTail,Ve.depsTail.nextDep=n,Ve.depsTail=n):Ve.deps=Ve.depsTail=n,ur(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const l=n.nextDep;l.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=l),n.prevDep=Ve.depsTail,n.nextDep=void 0,Ve.depsTail.nextDep=n,Ve.depsTail=n,Ve.deps===n&&(Ve.deps=l)}return n}trigger(t){this.version++,Kl++,this.notify(t)}notify(t){ai();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ri()}}}function ur(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let l=t.deps;l;l=l.nextDep)ur(l)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Fo=new WeakMap,Xn=Symbol(""),Vo=Symbol(""),dl=Symbol("");function rt(e,t,n){if(Kt&&Ve){let l=Fo.get(e);l||Fo.set(e,l=new Map);let s=l.get(n);s||(l.set(n,s=new ci),s.map=l,s.key=n),s.track()}}function gn(e,t,n,l,s,o){const a=Fo.get(e);if(!a){Kl++;return}const u=d=>{d&&d.trigger()};if(ai(),t==="clear")a.forEach(u);else{const d=pe(e),m=d&&oi(n);if(d&&n==="length"){const f=Number(l);a.forEach((p,k)=>{(k==="length"||k===dl||!Gt(k)&&k>=f)&&u(p)})}else switch((n!==void 0||a.has(void 0))&&u(a.get(n)),m&&u(a.get(dl)),t){case"add":d?m&&u(a.get("length")):(u(a.get(Xn)),Ln(e)&&u(a.get(Vo)));break;case"delete":d||(u(a.get(Xn)),Ln(e)&&u(a.get(Vo)));break;case"set":Ln(e)&&u(a.get(Xn));break}}ri()}function ll(e){const t=Ee(e);return t===e||(rt(t,"iterate",dl),At(e))?t:Qt(e)?bn(e)?t.map(n=>In($t(n))):t.map(In):t.map($t)}function Xs(e){return rt(e=Ee(e),"iterate",dl),e}const yc=e=>In($t(e));function mn(e){return Qt(e)?bn(e)?yc:In:$t}const _c={__proto__:null,[Symbol.iterator](){return yo(this,Symbol.iterator,mn(this))},concat(...e){return ll(this).concat(...e.map(t=>pe(t)?ll(t):t))},entries(){const e=mn(this);return yo(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return dn(this,"every",e,t,void 0,arguments)},filter(e,t){return dn(this,"filter",e,t,n=>n.map(mn(this)),arguments)},find(e,t){return dn(this,"find",e,t,n=>mn(this)(n),arguments)},findIndex(e,t){return dn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return dn(this,"findLast",e,t,n=>mn(this)(n),arguments)},findLastIndex(e,t){return dn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return dn(this,"forEach",e,t,void 0,arguments)},includes(...e){return _o(this,"includes",e)},indexOf(...e){return _o(this,"indexOf",e)},join(e){return ll(this).join(e)},lastIndexOf(...e){return _o(this,"lastIndexOf",e)},map(e,t){return dn(this,"map",e,t,void 0,arguments)},pop(){return Pl(this,"pop")},push(...e){return Pl(this,"push",e)},reduce(e,...t){return ji(this,"reduce",e,t)},reduceRight(e,...t){return ji(this,"reduceRight",e,t)},shift(){return Pl(this,"shift")},some(e,t){return dn(this,"some",e,t,void 0,arguments)},splice(...e){return Pl(this,"splice",e)},toReversed(){return ll(this).toReversed()},toSorted(e){return ll(this).toSorted(e)},toSpliced(...e){return ll(this).toSpliced(...e)},unshift(...e){return Pl(this,"unshift",e)},values(){return yo(this,"values",mn(this))}};function yo(e,t,n){const l=Xs(e),s=l[t],o=s.call(l);if(l!==e&&!At(e)){if(o[Symbol.toStringTag]==="Array Iterator"){const a=Object.create(Object.getPrototypeOf(o));return a.next=()=>qi(o.next(),n),s!==cr[t]&&Object.defineProperties(a,{return:{get(){const u=o.return;return typeof u=="function"?u.bind(o):u}},throw:{get(){const u=o.throw;return typeof u=="function"?u.bind(o):u}}}),a}o._next=o.next,o.next=()=>qi(o._next(),n)}return o}function qi(e,t){return e.done||(e.value=t(e.value)),e}const cr=Array.prototype;function dn(e,t,n,l,s,o){const a=Xs(e),u=a!==e&&!At(e),d=a[t];if(d!==cr[t]){const p=d.apply(e,o);return u?$t(p):p}let m=n;if(a!==e)if(u){const p=mn(e);m=function(k,T){return n.call(this,p(k),T,e)}}else n.length>2&&(m=function(p,k){return n.call(this,p,k,e)});const f=d.call(a,m,l);return u&&s?s(f):f}function ji(e,t,n,l){const s=Xs(e),o=s!==e&&!At(e);let a=n,u=!1;if(s!==e)if(o){const m=mn(e);u=l.length===0,a=function(f,p,k){return u&&(u=!1,f=m(f)),n.call(this,f,m(p),k,e)}}else n.length>3&&(a=function(m,f,p){return n.call(this,m,f,p,e)});const d=s[t](a,...l);return u?mn(e)(d):d}function _o(e,t,n){const l=Ee(e);rt(l,"iterate",dl);const s=l[t](...n);return(s===-1||s===!1)&&pi(n[0])?(n[0]=Ee(n[0]),l[t](...n)):s}function Pl(e,t,n=[]){un(),ai();const l=Ee(e)[t].apply(e,n);return ri(),cn(),l}const wc=li("__proto__,__v_isRef,__isVue"),dr=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Gt));function xc(e){Gt(e)||(e=String(e));const t=Ee(this);return rt(t,"has",e),t.hasOwnProperty(e)}class fr{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,l){if(n==="__v_skip")return t.__v_skip;const s=this._isReadonly,o=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return o;if(n==="__v_raw")return l===(s?o?Lc:gr:o?hr:mr).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(l)?t:void 0;const a=pe(t);if(!s){let d;if(a&&(d=_c[n]))return d;if(n==="hasOwnProperty")return xc}const u=Reflect.get(t,n,ct(t)?t:l);if((Gt(n)?dr.has(n):wc(n))||(s||rt(t,"get",n),o))return u;if(ct(u)){const d=a&&oi(n)?u:u.value;return s&&Oe(d)?jo(d):d}return Oe(u)?s?jo(u):dt(u):u}}class pr extends fr{constructor(t=!1){super(!1,t)}set(t,n,l,s){let o=t[n];const a=pe(t)&&oi(n);if(!this._isShallow){const m=Qt(o);if(!At(l)&&!Qt(l)&&(o=Ee(o),l=Ee(l)),!a&&ct(o)&&!ct(l))return m||(o.value=l),!0}const u=a?Number(n)<t.length:$e(t,n),d=Reflect.set(t,n,l,ct(t)?t:s);return t===Ee(s)&&d&&(u?sn(l,o)&&gn(t,"set",n,l):gn(t,"add",n,l)),d}deleteProperty(t,n){const l=$e(t,n);t[n];const s=Reflect.deleteProperty(t,n);return s&&l&&gn(t,"delete",n,void 0),s}has(t,n){const l=Reflect.has(t,n);return(!Gt(n)||!dr.has(n))&&rt(t,"has",n),l}ownKeys(t){return rt(t,"iterate",pe(t)?"length":Xn),Reflect.ownKeys(t)}}class kc extends fr{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Cc=new pr,Sc=new kc,Mc=new pr(!0);const qo=e=>e,fs=e=>Reflect.getPrototypeOf(e);function Tc(e,t,n){return function(...l){const s=this.__v_raw,o=Ee(s),a=Ln(o),u=e==="entries"||e===Symbol.iterator&&a,d=e==="keys"&&a,m=s[e](...l),f=n?qo:t?In:$t;return!t&&rt(o,"iterate",d?Vo:Xn),st(Object.create(m),{next(){const{value:p,done:k}=m.next();return k?{value:p,done:k}:{value:u?[f(p[0]),f(p[1])]:f(p),done:k}}})}}function ps(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Pc(e,t){const n={get(s){const o=this.__v_raw,a=Ee(o),u=Ee(s);e||(sn(s,u)&&rt(a,"get",s),rt(a,"get",u));const{has:d}=fs(a),m=t?qo:e?In:$t;if(d.call(a,s))return m(o.get(s));if(d.call(a,u))return m(o.get(u));o!==a&&o.get(s)},get size(){const s=this.__v_raw;return!e&&rt(Ee(s),"iterate",Xn),s.size},has(s){const o=this.__v_raw,a=Ee(o),u=Ee(s);return e||(sn(s,u)&&rt(a,"has",s),rt(a,"has",u)),s===u?o.has(s):o.has(s)||o.has(u)},forEach(s,o){const a=this,u=a.__v_raw,d=Ee(u),m=t?qo:e?In:$t;return!e&&rt(d,"iterate",Xn),u.forEach((f,p)=>s.call(o,m(f),m(p),a))}};return st(n,e?{add:ps("add"),set:ps("set"),delete:ps("delete"),clear:ps("clear")}:{add(s){const o=Ee(this),a=fs(o),u=Ee(s),d=!t&&!At(s)&&!Qt(s)?u:s;return a.has.call(o,d)||sn(s,d)&&a.has.call(o,s)||sn(u,d)&&a.has.call(o,u)||(o.add(d),gn(o,"add",d,d)),this},set(s,o){!t&&!At(o)&&!Qt(o)&&(o=Ee(o));const a=Ee(this),{has:u,get:d}=fs(a);let m=u.call(a,s);m||(s=Ee(s),m=u.call(a,s));const f=d.call(a,s);return a.set(s,o),m?sn(o,f)&&gn(a,"set",s,o):gn(a,"add",s,o),this},delete(s){const o=Ee(this),{has:a,get:u}=fs(o);let d=a.call(o,s);d||(s=Ee(s),d=a.call(o,s)),u&&u.call(o,s);const m=o.delete(s);return d&&gn(o,"delete",s,void 0),m},clear(){const s=Ee(this),o=s.size!==0,a=s.clear();return o&&gn(s,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Tc(s,e,t)}),n}function di(e,t){const n=Pc(e,t);return(l,s,o)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_isShallow"?t:s==="__v_raw"?l:Reflect.get($e(n,s)&&s in l?n:l,s,o)}const Ac={get:di(!1,!1)},Ec={get:di(!1,!0)},$c={get:di(!0,!1)};const mr=new WeakMap,hr=new WeakMap,gr=new WeakMap,Lc=new WeakMap;function zc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function dt(e){return Qt(e)?e:fi(e,!1,Cc,Ac,mr)}function Rc(e){return fi(e,!1,Mc,Ec,hr)}function jo(e){return fi(e,!0,Sc,$c,gr)}function fi(e,t,n,l,s){if(!Oe(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=s.get(e);if(o)return o;const a=zc(lc(e));if(a===0)return e;const u=new Proxy(e,a===2?l:n);return s.set(e,u),u}function bn(e){return Qt(e)?bn(e.__v_raw):!!(e&&e.__v_isReactive)}function Qt(e){return!!(e&&e.__v_isReadonly)}function At(e){return!!(e&&e.__v_isShallow)}function pi(e){return e?!!e.__v_raw:!1}function Ee(e){const t=e&&e.__v_raw;return t?Ee(t):e}function Ic(e){return!$e(e,"__v_skip")&&Object.isExtensible(e)&&Qa(e,"__v_skip",!0),e}const $t=e=>Oe(e)?dt(e):e,In=e=>Oe(e)?jo(e):e;function ct(e){return e?e.__v_isRef===!0:!1}function le(e){return Oc(e,!1)}function Oc(e,t){return ct(e)?e:new Dc(e,t)}class Dc{constructor(t,n){this.dep=new ci,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Ee(t),this._value=n?t:$t(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,l=this.__v_isShallow||At(t)||Qt(t);t=l?t:Ee(t),sn(t,n)&&(this._rawValue=t,this._value=l?t:$t(t),this.dep.trigger())}}function r(e){return ct(e)?e.value:e}const Nc={get:(e,t,n)=>t==="__v_raw"?e:r(Reflect.get(e,t,n)),set:(e,t,n,l)=>{const s=e[t];return ct(s)&&!ct(n)?(s.value=n,!0):Reflect.set(e,t,n,l)}};function vr(e){return bn(e)?e:new Proxy(e,Nc)}class Bc{constructor(t,n,l){this.fn=t,this.setter=n,this._value=void 0,this.dep=new ci(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Kl-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=l}notify(){if(this.flags|=16,!(this.flags&8)&&Ve!==this)return sr(this,!0),!0}get value(){const t=this.dep.track();return ar(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Fc(e,t,n=!1){let l,s;return ke(e)?l=e:(l=e.get,s=e.set),new Bc(l,s,n)}const ms={},As=new WeakMap;let Wn;function Vc(e,t=!1,n=Wn){if(n){let l=As.get(n);l||As.set(n,l=[]),l.push(e)}}function qc(e,t,n=Be){const{immediate:l,deep:s,once:o,scheduler:a,augmentJob:u,call:d,onStop:m}=n,f=x=>s?x:At(x)||s===!1||s===0?en(x,1):en(x);let p,k,T,L,j=!1,Y=!1;if(ct(e)?(k=()=>e.value,j=At(e)):bn(e)?(k=()=>f(e),j=!0):pe(e)?(Y=!0,j=e.some(x=>bn(x)||At(x)),k=()=>e.map(x=>{if(ct(x))return x.value;if(bn(x))return f(x);if(ke(x))return d?d(x,2):x()})):ke(e)?t?k=d?()=>d(e,2):e:k=()=>{if(T){un();try{T()}finally{cn()}}const x=Wn;Wn=p;try{return d?d(e,3,[L]):e(L)}finally{Wn=x}}:k=an,t&&s){const x=k,g=s===!0?1/0:s;k=()=>en(x(),Y?g+1:g)}const D=tr(),E=()=>{p.stop(),D&&D.active&&si(D.effects,p)};let z=!1;if(o&&t){const x=t;t=(...g)=>{z=!0;try{return x(...g)}finally{E()}}}let H=Y?new Array(e.length).fill(ms):ms;const Q=x=>{if(!(z||!(p.flags&1)||!p.dirty&&!x))if(t){const g=p.run();if(x||s||j||(Y?g.some((S,C)=>sn(S,H[C])):sn(g,H))){const S=Wn;un();try{T&&T(),Wn=p;const C=[g,H===ms?void 0:Y&&H[0]===ms?[]:H,L];H=g,d?d(t,3,C):t(...C)}finally{Wn=S,cn()}}}else p.run()};return u&&u(Q),p=new nr(k),p.scheduler=a?()=>a(Q,!1):Q,L=x=>Vc(x,!1,p),T=p.onStop=()=>{const x=As.get(p);if(x){if(d)d(x,4);else for(const g of x)g();As.delete(p)}},m&&(p.onStop=()=>{T(),m()}),t?l?Q(!0):H=p.run():a?a(Q.bind(null,!0),!0):p.run(),E.pause=p.pause.bind(p),E.resume=p.resume.bind(p),E.stop=E,E}function en(e,t=1/0,n){if(t<=0||!Oe(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,ct(e))en(e.value,t,n);else if(pe(e))if(bn(e)&&!Qt(e)&&!At(e)){const l=Ee(e);rt(l,"iterate",dl);for(let s=0;s<l.length;s++){const o=l[s];en(ct(o)?o:$t(o),t,n)}}else for(let l=0;l<e.length;l++)en(e[l],t,n);else if(xn(e)||Ln(e))e.forEach(l=>{en(l,t,n)});else if(Ga(e)){for(const s in e)en(e[s],t,n);const l=Ee(e);for(const s of Object.getOwnPropertySymbols(l))Object.prototype.propertyIsEnumerable.call(l,s)&&en(e[s],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function is(e,t,n,l){try{return l?e(...l):e()}catch(s){Zs(s,t,n)}}function Bt(e,t,n,l){if(ke(e)){const s=is(e,t,n,l);return s&&Ka(s)&&s.catch(o=>{Zs(o,t,n,void 0,!0)}),s}if(pe(e)){const s=[];for(let o=0;o<e.length;o++)s.push(Bt(e[o],t,n,l));return s}}function Zs(e,t,n,l=!0,s=!1){const o=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:u}=t&&t.appContext.config||Be;if(t){let d=t.parent;const m=t.proxy,f=`https://vuejs.org/error-reference/#runtime-${n}`;for(;d;){const p=d.ec;if(p&&!d.isUnmounted&&(!s||d.scope.active)){for(let k=0;k<p.length;k++)if(p[k](e,m,f)===!1)return}d=d.parent}if(a){un(),is(a,null,10,[e,m,f]),cn();return}}jc(e,n,o,l,u)}function jc(e,t,n,l=!0,s=!1){if(s)throw e;console.error(e)}const vt=[];let Vt=-1;const tn=[];let En=null,sl=0;const br=Promise.resolve();let Es=null;function rn(e){const t=Es||br;return e?t.then(this?e.bind(this):e):t}function Uc(e){let t=Vt+1,n=vt.length;for(;t<n;){const l=t+n>>>1,s=vt[l],o=Wl(s);o<e||o===e&&s.flags&2?t=l+1:n=l}return t}function eo(e){if(!(e.flags&1)){const t=Wl(e),n=vt[vt.length-1];!n||!(e.flags&2)&&t>=Wl(n)?vt.push(e):vt.splice(Uc(t),0,e),e.flags|=1,yr()}}function yr(){Es||(Es=br.then(xr))}function Hc(e){if(!pe(e))En&&e.id===-1?En.splice(sl+1,0,e):e.flags&1||(tn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)tn.push(e[t]);yr()}function _r(e,t,n,l=Vt+1){for(;l<vt.length;l++){const s=vt[l];if(s&&s.flags&2){if(e&&s.id!==e.uid||t!==void 0&&!(s.id>=t))continue;vt.splice(l,1),l=e?l-1:Vt,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function wr(e,t,n=0){if(tn.length){let l=tn,s=0;if(t){l=[];for(let a=0;a<tn.length;a++){const u=tn[a];(u.i!==void 0?!u.i||u.i.uid<n:t.has(u))?tn[s++]=u:l.push(u)}}const o=[...new Set(l)].sort((a,u)=>Wl(a)-Wl(u));if(tn.length=s,En){for(let a=0;a<o.length;a++)En.push(o[a]);return}for(En=o,sl=0;sl<En.length;sl++){const a=En[sl];a.flags&4&&(a.flags&=-2),a.flags&8||a(),a.flags&=-2}En=null,sl=0}}let wo=!1;function Kc(e,t){if(wo){e();return}const n=t===void 0?void 0:new Set(tn);e(),wo=!0;try{_r(void 0,t),wr(void 0,n,t)}finally{wo=!1}}const Wl=e=>e.id==null?e.flags&2?-1:1/0:e.id;function xr(e){try{for(Vt=0;Vt<vt.length;Vt++){const t=vt[Vt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),is(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Vt<vt.length;Vt++){const t=vt[Vt];t&&(t.flags&=-2)}Vt=-1,vt.length=0,wr(),Es=null,(vt.length||tn.length)&&xr()}}let pt=null,kr=null;function $s(e){const t=pt;return pt=e,kr=e&&e.type.__scopeId||null,t}function Ce(e,t=pt,n){if(!t||e._n)return e;const l=(...s)=>{l._d&&Is(-1);const o=$s(t),a=yn.length;let u;try{u=e(...s)}finally{for(let d=yn.length;d>a;d--)bi();$s(o),l._d&&Is(1)}return u};return l._n=!0,l._c=!0,l._d=!0,l}function Le(e,t){if(pt===null)return e;const n=oo(pt),l=e.dirs||(e.dirs=[]);for(let s=0;s<t.length;s++){let[o,a,u,d=Be]=t[s];o&&(ke(o)&&(o={mounted:o,updated:o}),o.deep&&en(a),l.push({dir:o,instance:n,value:a,oldValue:void 0,arg:u,modifiers:d}))}return e}function qn(e,t,n,l){let s=e;if(l==="beforeMount")e._mount=e;else if(l==="beforeUpdate"){const u=t&&t._mount;u&&(u._latest=e,e._mount=u)}else if(l==="mounted"){const u=e._latest;e._mount=e._latest=void 0,u&&(s=u,u._mount=void 0)}const o=s.dirs,a=t&&t.dirs;for(let u=0;u<o.length;u++){let d=o[u];a?d.oldValue=a[u].value:l==="mounted"&&d.oldValue!==void 0&&(d=st({},d,{oldValue:void 0}));let m=d.dir[l];m&&(un(),Bt(m,n,8,[e.el,d,s,t]),cn())}}function Wc(e,t){if(bt){let n=bt.provides;const l=bt.parent&&bt.parent.provides;l===n&&(n=bt.provides=Object.create(l)),n[e]=t}}function ks(e,t,n=!1){const l=Xr();if(l||ul){let s=ul?ul._context.provides:l?l.parent==null||l.ce?l.vnode.appContext&&l.vnode.appContext.provides:l.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return n&&ke(t)?t.call(l&&l.proxy):t}}const Gc=Symbol.for("v-scx"),Jc=()=>ks(Gc);function Qc(e,t){return mi(e,null,t)}function Qe(e,t,n){return mi(e,t,n)}function mi(e,t,n=Be){const{immediate:l,deep:s,flush:o,once:a}=n,u=st({},n),d=t&&l||!t&&o!=="post";let m;if(Xl){if(o==="sync"){const L=Jc();m=L.__watcherHandles||(L.__watcherHandles=[])}else if(!d){const L=()=>{};return L.stop=an,L.resume=an,L.pause=an,L}}let f=bt,p;if(f&&tr()!==f.scope)if(f.scope.active){const L=f.scope.run(()=>new er);L.run(()=>gc(()=>Promise.resolve().then(()=>{f=null,p&&(p.i=null)}))),u.onStop=()=>L.stop()}else f=null;u.call=(L,j,Y)=>Bt(L,f,j,Y);let k=!1;o==="post"?u.scheduler=L=>{L.i=f,ft(L,f&&f.suspense)}:o!=="sync"&&(k=!0,u.scheduler=(L,j)=>{j?L():eo(L)}),u.augmentJob=L=>{p=L,t&&(L.flags|=4),k&&(L.flags|=2,f&&(L.id=f.uid,L.i=f))};const T=qc(e,t,u);return Xl&&(m?m.push(T):d&&T()),T}function Yc(e,t,n){const l=this.proxy,s=Ge(e)?e.includes(".")?Cr(l,e):()=>l[e]:e.bind(l,l);let o;ke(t)?o=t:(o=t.handler,n=t);const a=as(this),u=mi(s,o.bind(l),n);return a(),u}function Cr(e,t){const n=t.split(".");return()=>{let l=e;for(let s=0;s<n.length&&l;s++)l=l[n[s]];return l}}const An=new WeakMap,Sr=Symbol("_vte"),to=e=>e.__isTeleport,Jn=e=>e&&(e.disabled||e.disabled===""),Xc=e=>e&&(e.defer||e.defer===""),Ui=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Hi=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Uo=(e,t)=>{const n=e&&e.to;return Ge(n)?t?t(n):null:n},Zc={name:"Teleport",__isTeleport:!0,process(e,t,n,l,s,o,a,u,d,m){const{mc:f,pc:p,pbc:k,o:{insert:T,querySelector:L,createText:j,createComment:Y,parentNode:D}}=m,E=Jn(t.props);let{dynamicChildren:z}=t;const H=(g,S,C)=>{g.shapeFlag&16&&f(g.children,S,C,s,o,a,u,d)},Q=(g=t)=>{const S=Jn(g.props),C=g.target=Uo(g.props,L),P=Ho(C,g,j,T);C&&(a!=="svg"&&Ui(C)?a="svg":a!=="mathml"&&Hi(C)&&(a="mathml"),s&&s.isCE&&(s.ce._teleportTargets||(s.ce._teleportTargets=new Set)).add(C),S||(H(g,C,P),zl(g,!1)))},x=g=>{const S=()=>{if(An.get(g)===S){if(An.delete(g),Jn(g.props)){const C=D(g.el)||n;H(g,C,g.anchor),zl(g,!0)}Q(g)}};An.set(g,S),ft(S,o)};if(e==null){const g=t.el=j(""),S=t.anchor=j("");if(T(g,n,l),T(S,n,l),Xc(t.props)||o&&o.pendingBranch){x(t);return}E&&(H(t,n,S),zl(t,!0)),Q()}else{t.el=e.el;const g=t.anchor=e.anchor,S=An.get(e);if(S){S.flags|=8,An.delete(e),x(t);return}t.targetStart=e.targetStart;const C=t.target=e.target,P=t.targetAnchor=e.targetAnchor,X=Jn(e.props),B=X?n:C,ce=X?g:P;if(a==="svg"||Ui(C)?a="svg":(a==="mathml"||Hi(C))&&(a="mathml"),z?(k(e.dynamicChildren,z,B,s,o,a,u),vi(e,t,!0)):d||p(e,t,B,ce,s,o,a,u,!1),E)X?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):hs(t,n,g,m,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const we=Uo(t.props,L);we&&(t.target=we,hs(t,we,null,m,0))}else X&&hs(t,C,P,m,1);zl(t,E)}},remove(e,t,n,{um:l,o:{remove:s}},o){const{shapeFlag:a,children:u,anchor:d,targetStart:m,targetAnchor:f,target:p,props:k}=e,T=Jn(k),L=o||!T,j=An.get(e);if(j&&(j.flags|=8,An.delete(e)),p&&(s(m),s(f)),o&&s(d),!j&&(T||p)&&a&16)for(let Y=0;Y<u.length;Y++){const D=u[Y];l(D,t,n,L,!!D.dynamicChildren)}},move:hs,hydrate:ed};function hs(e,t,n,{o:{insert:l},m:s},o=2){o===0&&(e.targetStart&&l(e.targetStart,t,n),l(e.targetAnchor,t,n),n=e.targetAnchor);const{el:a,anchor:u,shapeFlag:d,children:m,props:f}=e,p=o===2;if(p&&l(a,t,n),!An.has(e)&&(!p||Jn(f))&&d&16)for(let k=0;k<m.length;k++)s(m[k],t,n,2);p&&l(u,t,n)}function ed(e,t,n,l,s,o,{o:{nextSibling:a,parentNode:u,querySelector:d,insert:m,createText:f}},p){function k(Y,D){let E=D;for(;E;){if(E&&E.nodeType===8){if(E.data==="teleport start anchor")t.targetStart=E;else if(E.data==="teleport anchor"){t.targetAnchor=E,Y._lpa=t.targetAnchor&&a(t.targetAnchor);break}}E=a(E)}}function T(Y,D){D.anchor=p(a(Y),D,u(Y),n,l,s,o)}const L=t.target=Uo(t.props,d),j=Jn(t.props);if(L){const Y=L._lpa||L.firstChild;if(t.shapeFlag&16)if(j)k(L,Y),T(e,t),t.targetAnchor||Ho(L,t,f,m,u(e)===L?e:null);else{t.anchor=a(e),k(L,Y);const D=!!t.targetAnchor;D||Ho(L,t,f,m),p(D?Y&&a(Y):null,t,L,n,l,s,o,t.targetAnchor)}zl(t,j)}else j&&t.shapeFlag&16&&(T(e,t),t.targetStart=e,t.targetAnchor=a(e));return t.anchor&&a(t.anchor)}const td=Zc;function zl(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function Ho(e,t,n,l,s=null){const o=t.targetStart=n(""),a=t.targetAnchor=n("");return o[Sr]=a,e&&(l(o,e,s),l(a,e,s)),a}const Ct=Symbol("_leaveCb"),Al=Symbol("_enterCb");function nd(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return zt(()=>{e.isMounted=!0}),Ft(()=>{e.isUnmounting=!0}),e}const It=[Function,Array],Mr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:It,onEnter:It,onAfterEnter:It,onEnterCancelled:It,onBeforeLeave:It,onLeave:It,onAfterLeave:It,onLeaveCancelled:It,onBeforeAppear:It,onAppear:It,onAfterAppear:It,onAppearCancelled:It},ld={name:"BaseTransition",props:Mr,setup(e,{slots:t}){const n=Xr(),l=nd();return()=>{const s=t.default&&Ar(t.default(),!0),o=s&&s.length?Tr(s):n.subTree?q():void 0;if(!o)return;const a=Ee(e),{mode:u}=a;if(l.isLeaving)return xo(o);const d=Ls(o);if(!d)return xo(o);const m=Ko(d,a,l,n);d.type!==ut&&Zn(d,m);let f=n.subTree&&Ls(n.subTree);if(f&&f.type!==ut&&!Qn(f,d)&&Gl(n.subTree)){let p=Ko(f,a,l,n);if(Zn(f,p),u==="out-in"&&d.type!==ut)return l.isLeaving=!0,p.afterLeave=()=>{if(l.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const k=()=>{n.job.flags&8||n.update()};k.i=n,eo(k)}else n.update();delete p.afterLeave,f=void 0},xo(o);u==="in-out"&&d.type!==ut?p.delayLeave=(k,T,L)=>{const j=Pr(l,f);j[String(f.key)]=f,k[Ct]=()=>{T(),k[Ct]=void 0,delete m.delayedLeave,delete p.delayLeave,f=void 0},m.delayedLeave=()=>{L(),delete m.delayedLeave,delete p.delayLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return o}}};function Tr(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==ut){t=n;break}}return t}const sd=ld;function Pr(e,t){const{leavingVNodes:n}=e;let l=n.get(t.type);return l||(l=Object.create(null),n.set(t.type,l)),l}function Ko(e,t,n,l){const{appear:s,mode:o,persisted:a=!1,onBeforeEnter:u,onEnter:d,onAfterEnter:m,onEnterCancelled:f,onBeforeLeave:p,onLeave:k,onAfterLeave:T,onLeaveCancelled:L,onBeforeAppear:j,onAppear:Y,onAfterAppear:D,onAppearCancelled:E}=t,z=String(e.key),H=Pr(n,e),Q=(S,C)=>{S&&Bt(S,l,9,C)},x=(S,C)=>{const P=C[1];Q(S,C),pe(S)?S.every(X=>X.length<=1)&&P():S.length<=1&&P()},g={mode:o,persisted:a,beforeEnter(S){let C=u;if(!n.isMounted)if(s)C=j||u;else return;S[Ct]&&S[Ct](!0);const P=H[z];if(P&&Qn(e,P)){let X=P.el[Ct];if(!X){const B=Gl(P);X=B&&B.el[Ct]}X&&X()}Q(C,[S])},enter(S){if(S[Ct]){g.delayedLeave&&g.delayedLeave();return}let C=d,P=m,X=f;if(!n.isMounted)if(s)C=Y||d,P=D||m,X=E||f;else return;let B=!1;S[Al]=we=>{B||(B=!0,we?Q(X,[S]):Q(P,[S]),g.delayedLeave&&g.delayedLeave(),S[Al]=void 0)};const ce=S[Al].bind(null,!1);C?x(C,[S,ce]):ce()},leave(S,C){const P=String(e.key);if(S[Al]&&S[Al](!0),n.isUnmounting)return C();Q(p,[S]);let X=!1;S[Ct]=ce=>{X||(X=!0,C(),ce?Q(L,[S]):Q(T,[S]),S[Ct]=void 0,H[P]===e&&delete H[P])};const B=S[Ct].bind(null,!1);H[P]=e,k?x(k,[S,B]):B()},clone(S){const C=Ko(S,t,n,l);return C.afterLeave=()=>{g.afterLeave&&g.afterLeave()},C.delayLeave=(P,X,B)=>{g.delayLeave?g.delayLeave(P,X,B):B()},C.delayedLeave=()=>{g.delayedLeave&&g.delayedLeave()},C}};return g}function xo(e){if(no(e))return e=On(e),e.children=null,e}function Ls(e){if(!no(e))return to(e.type)&&e.children?Tr(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ke(n.default))return n.default()}}function Zn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Zn(to(n.type)&&Ls(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const l=n.isHydrating?n.pendingBranch:n.activeBranch;l&&Zn(l,t.clone(l))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===re&&pe(e.children)){const n=Dr(e.children,!1);n&&Zn(n,t)}}function Ar(e,t=!1,n){let l=[],s=0;for(let o=0;o<e.length;o++){let a=e[o];const u=n==null?a.key:String(n)+String(a.key!=null?a.key:o);a.type===re?(a.patchFlag&128&&s++,l=l.concat(Ar(a.children,t,u))):(t||a.type!==ut)&&l.push(u!=null?On(a,{key:u}):a)}if(s>1)for(let o=0;o<l.length;o++)l[o].patchFlag=-2;return l}function Gl(e){if(e.component)return Gl(e.component.subTree);if(e.type===re){const t=pe(e.children)&&Dr(e.children,!1);return t?Gl(t):void 0}if(e.type!==ut)return e}function Er(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ki(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const zs=new WeakMap;function ql(e,t,n,l,s=!1){if(pe(e)){e.forEach((j,Y)=>ql(j,t&&(pe(t)?t[Y]:t),n,l,s));return}if(rl(l)&&!s){l.shapeFlag&512&&l.type.__asyncResolved&&l.component.subTree.component&&ql(e,t,n,l.component.subTree);return}const o=l.shapeFlag&4?oo(l.component):l.el,a=s?null:o,{i:u,r:d}=e,m=t&&t.r,f=u.refs===Be?u.refs={}:u.refs,p=u.setupState,k=Ee(p),T=p===Be?Ha:j=>Ki(f,j)?!1:$e(k,j),L=(j,Y)=>!(Y&&Ki(f,Y));if(m!=null&&m!==d){if(Wi(t),Ge(m))f[m]=null,T(m)&&(p[m]=null);else if(ct(m)){const j=t;L(m,j.k)&&(m.value=null),j.k&&(f[j.k]=null)}}if(ke(d))is(d,u,12,[a,f]);else{const j=Ge(d),Y=ct(d);if(j||Y){const D=()=>{if(e.f){const E=j?T(d)?p[d]:f[d]:L()||!e.k?d.value:f[e.k];if(s)pe(E)&&si(E,o);else if(pe(E))E.includes(o)||E.push(o);else if(j)f[d]=[o],T(d)&&(p[d]=f[d]);else{const z=[o];L(d,e.k)&&(d.value=z),e.k&&(f[e.k]=z)}}else j?(f[d]=a,T(d)&&(p[d]=a)):Y&&(L(d,e.k)&&(d.value=a),e.k&&(f[e.k]=a))};if(a){const E=()=>{D(),zs.delete(e)};E.id=-1,zs.set(e,E),ft(E,n)}else Wi(e),D()}}}function Wi(e){const t=zs.get(e);t&&(t.flags|=8,zs.delete(e))}Ys().requestIdleCallback;Ys().cancelIdleCallback;const rl=e=>!!e.type.__asyncLoader,no=e=>e.type.__isKeepAlive;function od(e,t){$r(e,"a",t)}function id(e,t){$r(e,"da",t)}function $r(e,t,n=bt){const l=e.__wdc||(e.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(Jl(t,l,n),n){let s=n.parent;for(;s&&s.parent;)no(s.parent.vnode)&&ad(l,t,n,s),s=s.parent}}function ad(e,t,n,l){const s=Jl(t,e,l,!0),o=Jl("um",()=>si(l[t],s),n);o.flags=16}function Jl(e,t,n=bt,l=!1){if(n){const s=n[e]||(n[e]=[]),o=t.__weh||(t.__weh=(...a)=>{un();const u=as(n),d=Bt(t,n,e,a);return u(),cn(),d});return l?s.unshift(o):s.push(o),o}}const Sn=e=>(t,n=bt)=>{(!Xl||e==="sp")&&Jl(e,(...l)=>t(...l),n)},rd=Sn("bm"),zt=Sn("m"),ud=Sn("bu"),cd=Sn("u"),Ft=Sn("bum"),dd=Sn("um"),fd=Sn("sp"),pd=Sn("rtg"),md=Sn("rtc");function hd(e,t=bt){Jl("ec",e,t)}const gd=Symbol.for("v-ndc");function _e(e,t,n,l){let s;const o=n,a=pe(e);if(a||Ge(e)){const u=a&&bn(e);let d=!1,m=!1;u&&(d=!At(e),m=Qt(e),e=Xs(e)),s=new Array(e.length);for(let f=0,p=e.length;f<p;f++)s[f]=t(d?m?In($t(e[f])):$t(e[f]):e[f],f,void 0,o)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)s=[];else{s=new Array(e);for(let u=0;u<e;u++)s[u]=t(u+1,u,void 0,o)}else if(Oe(e))if(e[Symbol.iterator])s=Array.from(e,(u,d)=>t(u,d,void 0,o));else{const u=Object.keys(e);s=new Array(u.length);for(let d=0,m=u.length;d<m;d++){const f=u[d];s[d]=t(e[f],f,d,o)}}else s=[];return s}function fl(e,t,n,l,s,o){if(n==null&&(n={}),pt.ce||pt.parent&&rl(pt.parent)&&pt.parent.ce){const m=n,f=Object.keys(m).length>0;return t!=="default"&&(m.name=t),v(),ze(re,null,[b("slot",m,l&&l())],f?-2:64)}let a=e[t];a&&a._c&&(a._d=!1);const u=yn.length;v();let d;try{const m=a&&Lr(a(n)),f=n.key||o||m&&m.key;d=ze(re,{key:(f&&!Gt(f)?f:`_${t}`)+(!m&&l?"_fb":"")},m||(l?l():[]),m&&e._===1?64:-2)}catch(m){for(let f=yn.length;f>u;f--)bi();throw m}finally{a&&a._c&&(a._d=!0)}return d}function Lr(e){return e.some(t=>pl(t)?!(t.type===ut||t.type===re&&!Lr(t.children)):!0)?e:null}const Wo=e=>e?Zr(e)?oo(e):Wo(e.parent):null,jl=st(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Wo(e.parent),$root:e=>Wo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Rr(e),$forceUpdate:e=>e.f||(e.f=()=>{eo(e.update)}),$nextTick:e=>e.n||(e.n=rn.bind(e.proxy)),$watch:e=>Yc.bind(e)}),ko=(e,t)=>e!==Be&&!e.__isScriptSetup&&$e(e,t),vd={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:l,data:s,props:o,accessCache:a,type:u,appContext:d}=e;if(t[0]!=="$"){const k=a[t];if(k!==void 0)switch(k){case 1:return l[t];case 2:return s[t];case 4:return n[t];case 3:return o[t]}else{if(ko(l,t))return a[t]=1,l[t];if(s!==Be&&$e(s,t))return a[t]=2,s[t];if($e(o,t))return a[t]=3,o[t];if(n!==Be&&$e(n,t))return a[t]=4,n[t];Go&&(a[t]=0)}}const m=jl[t];let f,p;if(m)return t==="$attrs"&&rt(e.attrs,"get",""),m(e);if((f=u.__cssModules)&&(f=f[t]))return f;if(n!==Be&&$e(n,t))return a[t]=4,n[t];if(p=d.config.globalProperties,$e(p,t))return p[t]},set({_:e},t,n){const{data:l,setupState:s,ctx:o}=e;return ko(s,t)?(s[t]=n,!0):l!==Be&&$e(l,t)?(l[t]=n,!0):$e(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:l,appContext:s,props:o,type:a}},u){let d;return!!(n[u]||e!==Be&&u[0]!=="$"&&$e(e,u)||ko(t,u)||$e(o,u)||$e(l,u)||$e(jl,u)||$e(s.config.globalProperties,u)||(d=a.__cssModules)&&d[u])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:$e(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Gi(e){return pe(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Go=!0;function bd(e){const t=Rr(e),n=e.proxy,l=e.ctx;Go=!1,t.beforeCreate&&Ji(t.beforeCreate,e,"bc");const{data:s,computed:o,methods:a,watch:u,provide:d,inject:m,created:f,beforeMount:p,mounted:k,beforeUpdate:T,updated:L,activated:j,deactivated:Y,beforeDestroy:D,beforeUnmount:E,destroyed:z,unmounted:H,render:Q,renderTracked:x,renderTriggered:g,errorCaptured:S,serverPrefetch:C,expose:P,inheritAttrs:X,components:B,directives:ce,filters:we}=t;if(m&&yd(m,l,null),a)for(const Pe in a){const xe=a[Pe];ke(xe)&&(l[Pe]=xe.bind(n))}if(s){const Pe=s.call(n,n);Oe(Pe)&&(e.data=dt(Pe))}if(Go=!0,o)for(const Pe in o){const xe=o[Pe],et=ke(xe)?xe.bind(n,n):ke(xe.get)?xe.get.bind(n,n):an,mt=!ke(xe)&&ke(xe.set)?xe.set.bind(n):an,be=U({get:et,set:mt});Object.defineProperty(l,Pe,{enumerable:!0,configurable:!0,get:()=>be.value,set:ue=>be.value=ue})}if(u)for(const Pe in u)zr(u[Pe],l,n,Pe);if(d){const Pe=ke(d)?d.call(n):d;Reflect.ownKeys(Pe).forEach(xe=>{Wc(xe,Pe[xe])})}f&&Ji(f,e,"c");function Me(Pe,xe){pe(xe)?xe.forEach(et=>Pe(et.bind(n))):xe&&Pe(xe.bind(n))}if(Me(rd,p),Me(zt,k),Me(ud,T),Me(cd,L),Me(od,j),Me(id,Y),Me(hd,S),Me(md,x),Me(pd,g),Me(Ft,E),Me(dd,H),Me(fd,C),pe(P))if(P.length){const Pe=e.exposed||(e.exposed={});P.forEach(xe=>{Object.defineProperty(Pe,xe,{get:()=>n[xe],set:et=>n[xe]=et,enumerable:!0})})}else e.exposed||(e.exposed={});Q&&e.render===an&&(e.render=Q),X!=null&&(e.inheritAttrs=X),B&&(e.components=B),ce&&(e.directives=ce),C&&Er(e)}function yd(e,t,n=an){pe(e)&&(e=Jo(e));for(const l in e){const s=e[l];let o;Oe(s)?"default"in s?o=ks(s.from||l,s.default,!0):o=ks(s.from||l):o=ks(s),ct(o)?Object.defineProperty(t,l,{enumerable:!0,configurable:!0,get:()=>o.value,set:a=>o.value=a}):t[l]=o}}function Ji(e,t,n){Bt(pe(e)?e.map(l=>l.bind(t.proxy)):e.bind(t.proxy),t,n)}function zr(e,t,n,l){let s=l.includes(".")?Cr(n,l):()=>n[l];if(Ge(e)){const o=t[e];ke(o)&&Qe(s,o)}else if(ke(e))Qe(s,e.bind(n));else if(Oe(e))if(pe(e))e.forEach(o=>zr(o,t,n,l));else{const o=ke(e.handler)?e.handler.bind(n):t[e.handler];ke(o)&&Qe(s,o,e)}}function Rr(e){const t=e.type,{mixins:n,extends:l}=t,{mixins:s,optionsCache:o,config:{optionMergeStrategies:a}}=e.appContext,u=o.get(t);let d;return u?d=u:!s.length&&!n&&!l?d=t:(d={},s.length&&s.forEach(m=>Rs(d,m,a,!0)),Rs(d,t,a)),Oe(t)&&o.set(t,d),d}function Rs(e,t,n,l=!1){const{mixins:s,extends:o}=t;o&&Rs(e,o,n,!0),s&&s.forEach(a=>Rs(e,a,n,!0));for(const a in t)if(!(l&&a==="expose")){const u=_d[a]||n&&n[a];e[a]=u?u(e[a],t[a]):t[a]}return e}const _d={data:Qi,props:Yi,emits:Yi,methods:Rl,computed:Rl,beforeCreate:gt,created:gt,beforeMount:gt,mounted:gt,beforeUpdate:gt,updated:gt,beforeDestroy:gt,beforeUnmount:gt,destroyed:gt,unmounted:gt,activated:gt,deactivated:gt,errorCaptured:gt,serverPrefetch:gt,components:Rl,directives:Rl,watch:xd,provide:Qi,inject:wd};function Qi(e,t){return t?e?function(){return st(ke(e)?e.call(this,this):e,ke(t)?t.call(this,this):t)}:t:e}function wd(e,t){return Rl(Jo(e),Jo(t))}function Jo(e){if(pe(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function gt(e,t){return e?[...new Set([].concat(e,t))]:t}function Rl(e,t){return e?st(Object.create(null),e,t):t}function Yi(e,t){return e?pe(e)&&pe(t)?[...new Set([...e,...t])]:st(Object.create(null),Gi(e),Gi(t??{})):t}function xd(e,t){if(!e)return t;if(!t)return e;const n=st(Object.create(null),e);for(const l in t)n[l]=gt(e[l],t[l]);return n}function Ir(){return{app:null,config:{isNativeTag:Ha,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let kd=0;function Cd(e,t){return function(l,s=null){ke(l)||(l=st({},l)),s!=null&&!Oe(s)&&(s=null);const o=Ir(),a=new WeakSet,u=[];let d=!1;const m=o.app={_uid:kd++,_component:l,_props:s,_container:null,_context:o,_instance:null,version:lf,get config(){return o.config},set config(f){},use(f,...p){return a.has(f)||(f&&ke(f.install)?(a.add(f),f.install(m,...p)):ke(f)&&(a.add(f),f(m,...p))),m},mixin(f){return o.mixins.includes(f)||o.mixins.push(f),m},component(f,p){return p?(o.components[f]=p,m):o.components[f]},directive(f,p){return p?(o.directives[f]=p,m):o.directives[f]},mount(f,p,k){if(!d){const T=m._ceVNode||b(l,s);return T.appContext=o,k===!0?k="svg":k===!1&&(k=void 0),e(T,f,k),d=!0,m._container=f,f.__vue_app__=m,oo(T.component)}},onUnmount(f){u.push(f)},unmount(){d&&(Bt(u,m._instance,16),e(null,m._container),delete m._container.__vue_app__)},provide(f,p){return o.provides[f]=p,m},runWithContext(f){const p=ul;ul=m;try{return f()}finally{ul=p}}};return m}}let ul=null;const Sd=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Ht(t)}Modifiers`]||e[`${Fn(t)}Modifiers`];function Md(e,t,...n){if(e.isUnmounted)return;const l=e.vnode.props||Be;let s=n;const o=t.startsWith("update:"),a=o&&Sd(l,t.slice(7));a&&(a.trim&&(s=n.map(f=>Ge(f)?f.trim():f)),a.number&&(s=s.map(os)));let u,d=l[u=go(t)]||l[u=go(Ht(t))];!d&&o&&(d=l[u=go(Fn(t))]),d&&Bt(d,e,6,s);const m=l[u+"Once"];if(m){if(!e.emitted)e.emitted={};else if(e.emitted[u])return;e.emitted[u]=!0,Bt(m,e,6,s)}}const Td=new WeakMap;function Or(e,t,n=!1){const l=n?Td:t.emitsCache,s=l.get(e);if(s!==void 0)return s;const o=e.emits;let a={},u=!1;if(!ke(e)){const d=m=>{const f=Or(m,t,!0);f&&(u=!0,st(a,f))};!n&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}return!o&&!u?(Oe(e)&&l.set(e,null),null):(pe(o)?o.forEach(d=>a[d]=null):st(a,o),Oe(e)&&l.set(e,a),a)}function lo(e,t){return!e||!Gs(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),$e(e,t[0].toLowerCase()+t.slice(1))||$e(e,Fn(t))||$e(e,t))}function Xi(e){const{type:t,vnode:n,proxy:l,withProxy:s,propsOptions:[o],slots:a,attrs:u,emit:d,render:m,renderCache:f,props:p,data:k,setupState:T,ctx:L,inheritAttrs:j}=e,Y=$s(e);let D,E;try{if(n.shapeFlag&4){const H=s||l,Q=H;D=nn(m.call(Q,H,f,p,T,k,L)),E=u}else{const H=t;D=nn(H.length>1?H(p,{attrs:u,slots:a,emit:d}):H(p,null)),E=t.props?u:Pd(u)}}catch(H){yn.length=0,Zs(H,e,1),D=b(ut)}let z=D;if(E&&j!==!1){const H=Object.keys(E),{shapeFlag:Q}=z;H.length&&Q&7&&(o&&H.some(Js)&&(E=Ad(E,o)),z=On(z,E,!1,!0))}if(n.dirs&&(z=On(z,null,!1,!0),z.dirs=z.dirs?z.dirs.concat(n.dirs):n.dirs),n.transition){const H=to(z.type)&&Ls(z)||z;Zn(H,n.transition)}return D=z,$s(Y),D}function Dr(e,t=!0){let n;for(let l=0;l<e.length;l++){const s=e[l];if(pl(s)){if(s.type!==ut||s.children==="v-if"){if(n)return;n=s}}else return}return n}const Pd=e=>{let t;for(const n in e)(n==="class"||n==="style"||Gs(n))&&((t||(t={}))[n]=e[n]);return t},Ad=(e,t)=>{const n={};for(const l in e)(!Js(l)||!(l.slice(9)in t))&&(n[l]=e[l]);return n};function Ed(e,t,n){const{props:l,children:s,component:o}=e,{props:a,children:u,patchFlag:d}=t,m=o.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&d>=0){if(d&1024)return!0;if(d&16)return l?Zi(l,a,m):!!a;if(d&8){const f=t.dynamicProps;for(let p=0;p<f.length;p++){const k=f[p];if(Nr(a,l,k)&&!lo(m,k))return!0}}}else return(s||u)&&(!u||!u.$stable)?!0:l===a?!1:l?a?Zi(l,a,m):!0:!!a;return!1}function Zi(e,t,n){const l=Object.keys(t);if(l.length!==Object.keys(e).length)return!0;for(let s=0;s<l.length;s++){const o=l[s];if(!$e(e,o)||Nr(t,e,o)&&!lo(n,o))return!0}return!1}function Nr(e,t,n){const l=e[n],s=t[n];return n==="style"&&Oe(l)&&Oe(s)?!Jt(l,s):l!==s}function $d({vnode:e,parent:t,suspense:n},l){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===e&&(s.suspense.vnode.el=s.el=l,e=s),s===e)(e=t.vnode).el=l,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=l)}const Br={},Fr=()=>Object.create(Br),Vr=e=>Object.getPrototypeOf(e)===Br;function Ld(e,t,n,l=!1){const s={},o=Fr();e.propsDefaults=Object.create(null),qr(e,t,s,o);for(const a in e.propsOptions[0])a in s||(s[a]=void 0);n?e.props=l?s:Rc(s):e.type.props?e.props=s:e.props=o,e.attrs=o}function zd(e,t,n,l){const{props:s,attrs:o,vnode:{patchFlag:a}}=e,u=Ee(s),[d]=e.propsOptions;let m=!1;if((l||a>0)&&!(a&16)){if(a&8){const f=e.vnode.dynamicProps;for(let p=0;p<f.length;p++){let k=f[p];if(lo(e.emitsOptions,k))continue;const T=t[k];if(d)if($e(o,k))T!==o[k]&&(o[k]=T,m=!0);else{const L=Ht(k);s[L]=Qo(d,u,L,T,e,!1)}else T!==o[k]&&(o[k]=T,m=!0)}}}else{qr(e,t,s,o)&&(m=!0);let f;for(const p in u)(!t||!$e(t,p)&&((f=Fn(p))===p||!$e(t,f)))&&(d?n&&(n[p]!==void 0||n[f]!==void 0)&&(s[p]=Qo(d,u,p,void 0,e,!0)):delete s[p]);if(o!==u)for(const p in o)(!t||!$e(t,p))&&(delete o[p],m=!0)}m&&gn(e.attrs,"set","")}function qr(e,t,n,l){const[s,o]=e.propsOptions;let a=!1,u;if(t)for(let d in t){if(Bl(d))continue;const m=t[d];let f;s&&$e(s,f=Ht(d))?!o||!o.includes(f)?n[f]=m:(u||(u={}))[f]=m:lo(e.emitsOptions,d)||(!(d in l)||m!==l[d])&&(l[d]=m,a=!0)}if(o){const d=Ee(n),m=u||Be;for(let f=0;f<o.length;f++){const p=o[f];n[p]=Qo(s,d,p,m[p],e,!$e(m,p))}}return a}function Qo(e,t,n,l,s,o){const a=e[n];if(a!=null){const u=$e(a,"default");if(u&&l===void 0){const d=a.default;if(a.type!==Function&&!a.skipFactory&&ke(d)){const{propsDefaults:m}=s;if(n in m)l=m[n];else{const f=as(s);l=m[n]=d.call(null,t),f()}}else l=d;s.ce&&s.ce._setProp(n,l)}a[0]&&(o&&!u?l=!1:a[1]&&(l===""||l===Fn(n))&&(l=!0))}return l}const Rd=new WeakMap;function jr(e,t,n=!1){const l=n?Rd:t.propsCache,s=l.get(e);if(s)return s;const o=e.props,a={},u=[];let d=!1;if(!ke(e)){const f=p=>{d=!0;const[k,T]=jr(p,t,!0);st(a,k),T&&u.push(...T)};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!o&&!d)return Oe(e)&&l.set(e,Yn),Yn;if(pe(o))for(let f=0;f<o.length;f++){const p=Ht(o[f]);ea(p)&&(a[p]=Be)}else if(o)for(const f in o){const p=Ht(f);if(ea(p)){const k=o[f],T=a[p]=pe(k)||ke(k)?{type:k}:st({},k),L=T.type;let j=!1,Y=!0;if(pe(L))for(let D=0;D<L.length;++D){const E=L[D],z=ke(E)&&E.name;if(z==="Boolean"){j=!0;break}else z==="String"&&(Y=!1)}else j=ke(L)&&L.name==="Boolean";T[0]=j,T[1]=Y,(j||$e(T,"default"))&&u.push(p)}}const m=[a,u];return Oe(e)&&l.set(e,m),m}function ea(e){return e[0]!=="$"&&!Bl(e)}const hi=e=>e==="_"||e==="_ctx"||e==="$stable",gi=e=>pe(e)?e.map(nn):[nn(e)],Id=(e,t,n)=>{if(t._n)return t;const l=Ce((...s)=>gi(t(...s)),n);return l._c=!1,l},Ur=(e,t,n)=>{const l=e._ctx;for(const s in e){if(hi(s))continue;const o=e[s];if(ke(o))t[s]=Id(s,o,l);else if(o!=null){const a=gi(o);t[s]=()=>a}}},Hr=(e,t)=>{const n=gi(t);e.slots.default=()=>n},Kr=(e,t,n)=>{for(const l in t)(n||!hi(l))&&(e[l]=t[l])},Od=(e,t,n)=>{const l=e.slots=Fr();if(e.vnode.shapeFlag&32){const s=t._;s?(Kr(l,t,n),n&&Qa(l,"_",s,!0)):Ur(t,l)}else t&&Hr(e,t)},Dd=(e,t,n)=>{const{vnode:l,slots:s}=e;let o=!0,a=Be;if(l.shapeFlag&32){const u=t._;u?n&&u===1?o=!1:Kr(s,t,n):(o=!t.$stable,Ur(t,s)),a=t}else t&&(Hr(e,t),a={default:1});if(o)for(const u in s)!hi(u)&&a[u]==null&&delete s[u]},ft=jd;function Nd(e){return Bd(e)}function Bd(e,t){const n=Ys();n.__VUE__=!0;const{insert:l,remove:s,patchProp:o,createElement:a,createText:u,createComment:d,setText:m,setElementText:f,parentNode:p,nextSibling:k,setScopeId:T=an,insertStaticContent:L}=e,j=(y,M,N,Z=null,W=null,J=null,oe=void 0,se=null,ne=!!M.dynamicChildren)=>{if(y===M)return;y&&!Qn(y,M)&&(Z=ie(y),ue(y,W,J,!0),y=null),M.patchFlag===-2&&(ne=!1,M.dynamicChildren=null),M.dynamicChildren&&y&&y.dynamicChildren&&y.dynamicChildren.hasOnce&&(M.dynamicChildren===Yn&&(M.dynamicChildren=[]),M.dynamicChildren.hasOnce=!0);const{type:G,ref:A,shapeFlag:$}=M;switch(G){case so:Y(y,M,N,Z);break;case ut:D(y,M,N,Z);break;case Cs:y==null&&E(M,N,Z,oe);break;case re:B(y,M,N,Z,W,J,oe,se,ne);break;default:$&1?Q(y,M,N,Z,W,J,oe,se,ne):$&6?ce(y,M,N,Z,W,J,oe,se,ne):($&64||$&128)&&G.process(y,M,N,Z,W,J,oe,se,ne,Ae)}A!=null&&W?ql(A,y&&y.ref,J,M||y,!M):A==null&&y&&y.ref!=null&&ql(y.ref,null,J,y,!0)},Y=(y,M,N,Z)=>{if(y==null)l(M.el=u(M.children),N,Z);else{const W=M.el=y.el;M.children!==y.children&&m(W,M.children)}},D=(y,M,N,Z)=>{y==null?l(M.el=d(M.children||""),N,Z):M.el=y.el},E=(y,M,N,Z)=>{[y.el,y.anchor]=L(y.children,M,N,Z,y.el,y.anchor)},z=({el:y,anchor:M},N,Z)=>{let W;for(;y&&y!==M;)W=k(y),l(y,N,Z),y=W;l(M,N,Z)},H=({el:y,anchor:M})=>{let N;for(;y&&y!==M;)N=k(y),s(y),y=N;s(M)},Q=(y,M,N,Z,W,J,oe,se,ne)=>{if(M.type==="svg"?oe="svg":M.type==="math"&&(oe="mathml"),y==null)x(M,N,Z,W,J,oe,se,ne);else{const G=y.el&&y.el._isVueCE?y.el:null;try{G&&G._beginPatch(),C(y,M,W,J,oe,se,ne)}finally{G&&G._endPatch()}}},x=(y,M,N,Z,W,J,oe,se)=>{let ne,G;const{props:A,shapeFlag:$,transition:I,dirs:V}=y;if(ne=y.el=a(y.type,J,A&&A.is,A),$&8?f(ne,y.children):$&16&&S(y.children,ne,null,Z,W,Co(y,J),oe,se),V&&qn(y,null,Z,"created"),g(ne,y,y.scopeId,oe,Z),A){for(const ge in A)ge!=="value"&&!Bl(ge)&&o(ne,ge,null,A[ge],J,Z);"value"in A&&o(ne,"value",null,A.value,J),(G=A.onVnodeBeforeMount)&&Xt(G,Z,y)}V&&qn(y,null,Z,"beforeMount");const ae=Fd(W,I);ae?I.beforeEnter(ne):I&&!I.persisted&&(ne[qd]=!0),l(ne,M,N),((G=A&&A.onVnodeMounted)||ae||V)&&ft(()=>{try{G&&Xt(G,Z,y),ae&&I.enter(ne),V&&qn(y,null,Z,"mounted")}finally{}},W)},g=(y,M,N,Z,W)=>{if(N&&T(y,N),Z)for(let J=0;J<Z.length;J++)T(y,Z[J]);if(W){let J=W.subTree;if(M===J||Gr(J.type)&&(J.ssContent===M||J.ssFallback===M)){const oe=W.vnode;g(y,oe,oe.scopeId,oe.slotScopeIds,W.parent)}}},S=(y,M,N,Z,W,J,oe,se,ne=0)=>{for(let G=ne;G<y.length;G++){const A=y[G]=se?hn(y[G]):nn(y[G]);j(null,A,M,N,Z,W,J,oe,se)}},C=(y,M,N,Z,W,J,oe)=>{const se=M.el=y.el;let{patchFlag:ne,dynamicChildren:G,dirs:A}=M;ne|=y.patchFlag&16;const $=y.props||Be,I=M.props||Be;let V;if(N&&jn(N,!1),(V=I.onVnodeBeforeUpdate)&&Xt(V,N,M,y),A&&qn(M,y,N,"beforeUpdate"),N&&jn(N,!0),G&&(!y.dynamicChildren||y.dynamicChildren.length!==G.length)&&(ne=0,oe=!1,G=null),($.innerHTML&&I.innerHTML==null||$.textContent&&I.textContent==null)&&f(se,""),G?P(y.dynamicChildren,G,se,N,Z,Co(M,W),J):oe||xe(y,M,se,null,N,Z,Co(M,W),J,!1),ne>0){if(ne&16)X(se,$,I,N,W);else if(ne&2&&$.class!==I.class&&o(se,"class",null,I.class,W),ne&4&&o(se,"style",$.style,I.style,W),ne&8){const ae=M.dynamicProps;for(let ge=0;ge<ae.length;ge++){const he=ae[ge],me=$[he],Se=I[he];(Se!==me||he==="value")&&o(se,he,me,Se,W,N)}}ne&1&&y.children!==M.children&&f(se,M.children)}else!oe&&G==null&&X(se,$,I,N,W);((V=I.onVnodeUpdated)||A)&&ft(()=>{V&&Xt(V,N,M,y),A&&qn(M,y,N,"updated")},Z)},P=(y,M,N,Z,W,J,oe)=>{for(let se=0;se<M.length;se++){const ne=y[se],G=M[se],A=ne.el||Ul(ne),$=A&&(ne.type===re||!Qn(ne,G)||ne.shapeFlag&198)?p(A):N;j(ne,G,$,null,Z,W,J,oe,!0)}},X=(y,M,N,Z,W)=>{if(M!==N){if(M!==Be)for(const J in M)!Bl(J)&&!(J in N)&&o(y,J,M[J],null,W,Z);for(const J in N){if(Bl(J))continue;const oe=N[J],se=M[J];oe!==se&&J!=="value"&&o(y,J,se,oe,W,Z)}"value"in N&&o(y,"value",M.value,N.value,W)}},B=(y,M,N,Z,W,J,oe,se,ne)=>{const G=M.el=y?y.el:u(""),A=M.anchor=y?y.anchor:u("");let{patchFlag:$,dynamicChildren:I,slotScopeIds:V}=M;V&&(se=se?se.concat(V):V),y==null?(l(G,N,Z),l(A,N,Z),S(M.children||[],N,A,W,J,oe,se,ne)):$>0&&$&64&&I&&y.dynamicChildren&&y.dynamicChildren.length===I.length?(P(y.dynamicChildren,I,N,W,J,oe,se),(M.key!=null||W&&M===W.subTree)&&vi(y,M,!0)):xe(y,M,N,A,W,J,oe,se,ne)},ce=(y,M,N,Z,W,J,oe,se,ne)=>{M.slotScopeIds=se,y==null?M.shapeFlag&512?W.ctx.activate(M,N,Z,oe,ne):we(M,N,Z,W,J,oe,ne):je(y,M,ne)},we=(y,M,N,Z,W,J,oe)=>{const se=y.component=Qd(y,Z,W);if(no(y)&&(se.ctx.renderer=Ae),Yd(se,!1,oe),se.asyncDep){if(W&&W.registerDep(se,Me,oe,J),!y.el){const ne=se.subTree=b(ut);D(null,ne,M,N),y.placeholder=ne.el}}else Me(se,y,M,N,W,J,oe)},je=(y,M,N)=>{const Z=M.component=y.component;if(Ed(y,M,N))if(Z.asyncDep&&!Z.asyncResolved){M.el=y.el,M.placeholder=y.placeholder,Pe(Z,M,N);return}else Z.next=M,Z.update();else M.el=y.el,M.placeholder=y.placeholder,Z.vnode=M},Me=(y,M,N,Z,W,J,oe)=>{const se=()=>{if(y.isMounted){let{next:$,bu:I,u:V,parent:ae,vnode:ge}=y;{const Xe=Wr(y);if(Xe){$&&($.el=ge.el,Pe(y,$,oe)),Xe.asyncDep.then(()=>{const Rt=()=>{y.job.flags&8||(W&&W.pendingBranch?ft(Rt,W):G())};Rt.flags=48,ft(Rt,W)});return}}let he=$,me;jn(y,!1),$?($.el=ge.el,Pe(y,$,oe)):$=ge,I&&xs(I),(me=$.props&&$.props.onVnodeBeforeUpdate)&&Xt(me,ae,$,ge),jn(y,!0);const Se=Xi(y),Ne=y.subTree;y.subTree=Se,j(Ne,Se,p(Ne.el||Ul(Ne)),ie(Ne),y,W,J),$.el=Se.el,he===null&&$d(y,Se.el),V&&ft(V,W),(me=$.props&&$.props.onVnodeUpdated)&&ft(()=>Xt(me,ae,$,ge),W)}else{let $;const{el:I,props:V}=M,{bm:ae,m:ge,parent:he,root:me,type:Se}=y,Ne=rl(M);jn(y,!1),ae&&xs(ae),!Ne&&($=V&&V.onVnodeBeforeMount)&&Xt($,he,M),jn(y,!0);{me.ce&&me.ce._hasShadowRoot()&&me.ce._injectChildStyle(Se,y.parent?y.parent.type:void 0);const Xe=y.subTree=Xi(y);j(null,Xe,N,Z,y,W,J),M.el=Xe.el}if(ge&&ft(ge,W),!Ne&&($=V&&V.onVnodeMounted)){const Xe=M;ft(()=>Xt($,he,Xe),W)}(M.shapeFlag&256||he&&rl(he.vnode)&&he.vnode.shapeFlag&256)&&y.a&&ft(y.a,W),y.isMounted=!0,M=N=Z=null}};y.scope.on();const ne=y.effect=new nr(se);y.scope.off();const G=y.update=ne.run.bind(ne),A=y.job=ne.runIfDirty.bind(ne);A.i=y,A.id=y.uid,ne.scheduler=()=>eo(A),jn(y,!0),G()},Pe=(y,M,N)=>{M.component=y;const Z=y.vnode.props;y.vnode=M,y.next=null,zd(y,M.props,Z,N),Dd(y,M.children,N),un(),_r(y),cn()},xe=(y,M,N,Z,W,J,oe,se,ne=!1)=>{const G=y&&y.children,A=y?y.shapeFlag:0,$=M.children,{patchFlag:I,shapeFlag:V}=M;if(I>0){if(I&128){mt(G,$,N,Z,W,J,oe,se,ne);return}else if(I&256){et(G,$,N,Z,W,J,oe,se,ne);return}}V&8?(A&16&&R(G,W,J),$!==G&&f(N,$)):A&16?V&16?mt(G,$,N,Z,W,J,oe,se,ne):R(G,W,J,!0):(A&8&&f(N,""),V&16&&S($,N,Z,W,J,oe,se,ne))},et=(y,M,N,Z,W,J,oe,se,ne)=>{y=y||Yn,M=M||Yn;const G=y.length,A=M.length,$=Math.min(G,A);let I;for(I=0;I<$;I++){const V=M[I]=ne?hn(M[I]):nn(M[I]);j(y[I],V,N,null,W,J,oe,se,ne)}G>A?R(y,W,J,!0,!1,$):S(M,N,Z,W,J,oe,se,ne,$)},mt=(y,M,N,Z,W,J,oe,se,ne)=>{let G=0;const A=M.length;let $=y.length-1,I=A-1;for(;G<=$&&G<=I;){const V=y[G],ae=M[G]=ne?hn(M[G]):nn(M[G]);if(Qn(V,ae))j(V,ae,N,null,W,J,oe,se,ne);else break;G++}for(;G<=$&&G<=I;){const V=y[$],ae=M[I]=ne?hn(M[I]):nn(M[I]);if(Qn(V,ae))j(V,ae,N,null,W,J,oe,se,ne);else break;$--,I--}if(G>$){if(G<=I){const V=I+1,ae=V<A?M[V].el:Z;for(;G<=I;)j(null,M[G]=ne?hn(M[G]):nn(M[G]),N,ae,W,J,oe,se,ne),G++}}else if(G>I)for(;G<=$;)ue(y[G],W,J,!0),G++;else{const V=G,ae=G,ge=new Map;for(G=ae;G<=I;G++){const at=M[G]=ne?hn(M[G]):nn(M[G]);at.key!=null&&ge.set(at.key,G)}let he,me=0;const Se=I-ae+1;let Ne=!1,Xe=0;const Rt=new Array(Se);for(G=0;G<Se;G++)Rt[G]=0;for(G=V;G<=$;G++){const at=y[G];if(me>=Se){ue(at,W,J,!0);continue}let wt;if(at.key!=null)wt=ge.get(at.key);else for(he=ae;he<=I;he++)if(Rt[he-ae]===0&&Qn(at,M[he])){wt=he;break}wt===void 0?ue(at,W,J,!0):(Rt[wt-ae]=G+1,wt>=Xe?Xe=wt:Ne=!0,j(at,M[wt],N,null,W,J,oe,se,ne),me++)}const Vn=Ne?Vd(Rt):Yn;for(he=Vn.length-1,G=Se-1;G>=0;G--){const at=ae+G,wt=M[at],Tl=M[at+1],Mn=at+1<A?Tl.el||Ul(Tl):Z;Rt[G]===0?j(null,wt,N,Mn,W,J,oe,se,ne):Ne&&(he<0||G!==Vn[he]?be(wt,N,Mn,2):he--)}}},be=(y,M,N,Z,W=null)=>{const{el:J,type:oe,transition:se,children:ne,shapeFlag:G}=y;if(G&6){be(y.component.subTree,M,N,Z);return}if(G&128){y.suspense.move(M,N,Z);return}if(G&64){oe.move(y,M,N,Ae);return}if(oe===re){l(J,M,N);for(let $=0;$<ne.length;$++)be(ne[$],M,N,Z);l(y.anchor,M,N);return}if(oe===Cs){z(y,M,N);return}if(Z!==2&&G&1&&se)if(Z===0)se.persisted&&!J[Ct]?l(J,M,N):(se.beforeEnter(J),l(J,M,N),ft(()=>se.enter(J),W));else{const{leave:$,delayLeave:I,afterLeave:V}=se,ae=()=>{y.ctx.isUnmounted?s(J):l(J,M,N)},ge=()=>{const he=J._isLeaving||!!J[Ct];J._isLeaving&&J[Ct](!0),se.persisted&&!he?ae():$(J,()=>{ae(),V&&V()})};I?I(J,ae,ge):ge()}else l(J,M,N)},ue=(y,M,N,Z=!1,W=!1)=>{const{type:J,props:oe,ref:se,children:ne,dynamicChildren:G,shapeFlag:A,patchFlag:$,dirs:I,cacheIndex:V,memo:ae}=y;if(($===-2||G&&G.hasOnce)&&(W=!1),se!=null&&(un(),ql(se,null,N,y,!0),cn()),V!=null&&(!y.ctx||y.ctx===M)&&(M.renderCache[V]=void 0),A&256&&M.ctx.deactivate(y))return;const ge=A&1&&I,he=!rl(y);let me;if(he&&(me=oe&&oe.onVnodeBeforeUnmount)&&Xt(me,M,y),A&6)K(y.component,N,Z);else{if(A&128){y.suspense.unmount(N,Z);return}ge&&qn(y,null,M,"beforeUnmount"),A&64?y.type.remove(y,M,N,Ae,Z):G&&!G.hasOnce&&(J!==re||$>0&&$&64)?R(G,M,N,!1,!0):(J===re&&$&384||!W&&A&16)&&R(ne,M,N),Z&&ye(y)}const Se=ae!=null&&V==null;(he&&(me=oe&&oe.onVnodeUnmounted)||ge||Se)&&ft(()=>{me&&Xt(me,M,y),ge&&qn(y,null,M,"unmounted"),Se&&(y.el=null)},N)},ye=y=>{const{type:M,el:N,anchor:Z,transition:W}=y,J=M===re;if(J&&!W){F(N,Z);return}if(M===Cs){H(y),W&&!W.persisted&&W.afterLeave&&W.afterLeave();return}const oe=J?Gl(y):y,se=()=>{J?p(N)&&F(N,Z):s(N),W&&!W.persisted&&W.afterLeave&&W.afterLeave()};if(oe&&oe.shapeFlag&1&&W&&!W.persisted){const{leave:ne,delayLeave:G}=W,A=oe.el,$=()=>ne(A,se);G?G(A,se,$):$()}else se()},F=(y,M)=>{let N;for(;y!==M;)N=k(y),s(y),y=N;s(M)},K=(y,M,N)=>{const{bum:Z,scope:W,job:J,subTree:oe,um:se,m:ne,a:G}=y;ta(ne),ta(G),Z&&xs(Z),W.stop(),J?(J.flags|=8,ue(oe,y,M,N)):oe&&(oe.transition=y.vnode.transition,ue(oe,y,M,N)),se&&ft(se,M);const A=()=>{y.isUnmounted=!0};A.flags=16,ft(A,M)},R=(y,M,N,Z=!1,W=!1,J=0)=>{for(let oe=J;oe<y.length;oe++)ue(y[oe],M,N,Z,W)},ie=y=>{if(y.shapeFlag&6)return ie(y.component.subTree);if(y.shapeFlag&128)return y.suspense.next();const M=k(y.anchor||y.el),N=M&&M[Sr];return N?k(N):M},te=(y,M,N)=>{const Z=y&&M._vnode?void 0:y&&y.component?y.component.uid:Jd();Kc(()=>{y==null?M._vnode&&ue(M._vnode,null,null,!0):j(M._vnode||null,y,M,null,null,null,N),M._vnode=y},Z)},Ae={p:j,um:ue,m:be,r:ye,mt:we,mc:S,pc:xe,pbc:P,n:ie,o:e};return{render:te,hydrate:void 0,createApp:Cd(te)}}function Co({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function jn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Fd(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function vi(e,t,n=!1){const l=e.children,s=t.children;if(pe(l)&&pe(s))for(let o=0;o<l.length;o++){const a=l[o];let u=s[o];u.shapeFlag&1&&!u.dynamicChildren&&((u.patchFlag<=0||u.patchFlag===32)&&(u=s[o]=hn(s[o]),u.el=a.el),!n&&u.patchFlag!==-2&&vi(a,u)),u.type===so&&(u.patchFlag===-1&&(u=s[o]=hn(u)),u.el=a.el),u.type===ut&&!u.el&&(u.el=a.el)}}function Vd(e){const t=e.slice(),n=[0];let l,s,o,a,u;const d=e.length;for(l=0;l<d;l++){const m=e[l];if(m!==0){if(s=n[n.length-1],e[s]<m){t[l]=s,n.push(l);continue}for(o=0,a=n.length-1;o<a;)u=o+a>>1,e[n[u]]<m?o=u+1:a=u;m<e[n[o]]&&(o>0&&(t[l]=n[o-1]),n[o]=l)}}for(o=n.length,a=n[o-1];o-- >0;)n[o]=a,a=t[a];return n}function Wr(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Wr(t)}function ta(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ul(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Ul(t.subTree);const n=e.suspense;return n&&n.activeBranch?Ul(n.activeBranch):null}const Gr=e=>e.__isSuspense,qd=Symbol("_deferredEnter");function jd(e,t){t&&t.pendingBranch?pe(e)?t.effects.push(...e):t.effects.push(e):Hc(e)}const re=Symbol.for("v-fgt"),so=Symbol.for("v-txt"),ut=Symbol.for("v-cmt"),Cs=Symbol.for("v-stc"),yn=[];let Tt=null;function v(e=!1){yn.push(Tt=e?null:[])}function bi(){yn.pop(),Tt=yn[yn.length-1]||null}let Ql=1;function Is(e,t=!1){Ql+=e,e<0&&Tt&&t&&(Tt.hasOnce=!0)}function Jr(e){return e.dynamicChildren=Ql>0?Tt||Yn:null,bi(),Ql>0&&Tt&&Tt.push(e),e}function _(e,t,n,l,s,o){return Jr(c(e,t,n,l,s,o,!0))}function ze(e,t,n,l,s){return Jr(b(e,t,n,l,s,!0))}function pl(e){return e?e.__v_isVNode===!0:!1}function Qn(e,t){return e.type===t.type&&e.key===t.key}const Qr=({key:e})=>e??null,Ss=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?Ge(e)||ct(e)||ke(e)?{i:pt,r:e,k:t,f:!!n}:e:null);function c(e,t=null,n=null,l=0,s=null,o=e===re?0:1,a=!1,u=!1){const d={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Qr(t),ref:t&&Ss(t),scopeId:kr,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:l,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:pt};return u?(Os(d,n),o&128&&e.normalize(d)):n&&(d.shapeFlag|=Ge(n)?8:16),Ql>0&&!a&&Tt&&(d.patchFlag>0||o&6)&&d.patchFlag!==32&&Tt.push(d),d}const b=Ud;function Ud(e,t=null,n=null,l=0,s=null,o=!1){if((!e||e===gd)&&(e=ut),pl(e)){const u=On(e,t,!0);return n&&Os(u,n),Ql>0&&!o&&Tt&&(u.shapeFlag&6?Tt[Tt.indexOf(e)]=u:Tt.push(u)),u.patchFlag=-2,u}if(tf(e)&&(e=e.__vccOpts),t){t=Hd(t);let{class:u,style:d}=t;u&&!Ge(u)&&(t.class=ve(u)),Oe(d)&&(pi(d)&&!pe(d)&&(d=st({},d)),t.style=De(d))}const a=Ge(e)?1:Gr(e)?128:to(e)?64:Oe(e)?4:ke(e)?2:0;return c(e,t,n,l,s,a,o,!0)}function Hd(e){return e?pi(e)?st({},e):Vr(e)?st({},e[tu]||e):e:null}function On(e,t,n=!1,l=!1){const{props:s,ref:o,patchFlag:a,children:u,transition:d}=e,m=t?Wd(s||{},t):s,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:m,key:m&&Qr(m),ref:t&&t.ref?n&&o?pe(o)?o.concat(Ss(t)):[o,Ss(t)]:Ss(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:u,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==re?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:d,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&On(e.ssContent),ssFallback:e.ssFallback&&On(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return d&&l&&Zn(f,d.clone(f)),f}function ee(e=" ",t=0){return b(so,null,e,t)}function Kd(e,t){const n=b(Cs,null,e);return n.staticCount=t,n}function q(e="",t=!1){return t?(v(),ze(ut,null,e)):b(ut,null,e)}function nn(e){return e==null||typeof e=="boolean"?b(ut):pe(e)?b(re,null,e.slice()):pl(e)?hn(e):b(so,null,String(e))}function hn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:On(e)}function Os(e,t){let n=0;const{shapeFlag:l}=e;if(t==null)t=null;else if(pe(t))n=16;else if(typeof t=="object")if(l&65){const s=t.default;s&&(s._c&&(s._d=!1),Os(e,s()),s._c&&(s._d=!0));return}else{n=32;const s=t._;!s&&!Vr(t)?t._ctx=pt:s===3&&pt&&(pt.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ke(t)){if(l&65){Os(e,{default:t});return}t={default:t,_ctx:pt},n=32}else t=String(t),l&64?(n=16,t=[ee(t)]):n=8;e.children=t,e.shapeFlag|=n}function Wd(...e){const t={};for(let n=0;n<e.length;n++){const l=e[n];for(const s in l)if(s==="class")t.class!==l.class&&(t.class=ve([t.class,l.class]));else if(s==="style")t.style=De([t.style,l.style]);else if(Gs(s)){const o=t[s],a=l[s];a&&o!==a&&!(pe(o)&&o.includes(a))?t[s]=o?[].concat(o,a):a:a==null&&o==null&&!Js(s)&&(t[s]=a)}else s!==""&&(t[s]=l[s])}return t}function Xt(e,t,n,l=null){Bt(e,t,7,[n,l])}const Gd=Ir();let Yr=0;function Jd(){return Yr}function Qd(e,t,n){const l=e.type,s=(t?t.appContext:e.appContext)||Gd,o={uid:Yr++,vnode:e,type:l,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new er(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:jr(l,s),emitsOptions:Or(l,s),emit:null,emitted:null,propsDefaults:Be,inheritAttrs:l.inheritAttrs,ctx:Be,data:Be,props:Be,attrs:Be,slots:Be,refs:Be,setupState:Be,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=Md.bind(null,o),e.ce&&e.ce(o),o}let bt=null;const Xr=()=>bt||pt;let Ds,Yl;{const e=Ys(),t=(n,l)=>{let s;return(s=e[n])||(s=e[n]=[]),s.push(l),o=>{s.length>1?s.forEach(a=>a(o)):s[0](o)}};Ds=t("__VUE_INSTANCE_SETTERS__",n=>bt=n),Yl=t("__VUE_SSR_SETTERS__",n=>Xl=n)}const as=e=>{const t=bt;return Ds(e),e.scope.on(),()=>{e.scope.off(),Ds(t)}},na=()=>{bt&&bt.scope.off(),Ds(null)};function Zr(e){return e.vnode.shapeFlag&4}let Xl=!1;function Yd(e,t=!1,n=!1){t&&Yl(t);const{props:l,children:s}=e.vnode,o=Zr(e);Ld(e,l,o,t),Od(e,s,n||t);const a=o?Xd(e,t):void 0;return t&&Yl(!1),a}function Xd(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,vd);const{setup:l}=n;if(l){un();const s=e.setupContext=l.length>1?ef(e):null,o=as(e),a=is(l,e,0,[e.props,s]),u=Ka(a);if(cn(),o(),(u||e.sp)&&!rl(e)&&Er(e),u){if(a.then(na,na),t)return a.then(d=>{Yl(!0);try{la(e,d,t)}finally{Yl(!1)}}).catch(d=>{Zs(d,e,0,void 0,!0),e.ssrRender=(m,f)=>f("<!---->")});e.asyncDep=a}else la(e,a)}else eu(e)}function la(e,t,n){ke(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Oe(t)&&(e.setupState=vr(t)),eu(e)}function eu(e,t,n){const l=e.type;e.render||(e.render=l.render||an);{const s=as(e);un();try{bd(e)}finally{cn(),s()}}}const tu=Symbol(),Zd={get(e,t){return rt(e,"get",""),t===tu?e:e[t]}};function ef(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Zd),slots:e.slots,emit:e.emit,expose:t}}function oo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(vr(Ic(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in jl)return jl[n](e)},has(t,n){return n in t||n in jl}})):e.proxy}function tf(e){return ke(e)&&"__vccOpts"in e}const U=(e,t)=>Fc(e,t,Xl);function nf(e,t,n){try{Is(-1);const l=arguments.length;return l===2?Oe(t)&&!pe(t)?pl(t)?b(e,null,[t]):b(e,t):b(e,null,t):(l>3?n=Array.prototype.slice.call(arguments,2):l===3&&pl(n)&&(n=[n]),b(e,t,n))}finally{Is(1)}}const lf="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Yo;const sa=typeof window<"u"&&window.trustedTypes;if(sa)try{Yo=sa.createPolicy("vue",{createHTML:e=>e})}catch{}const nu=Yo?e=>Yo.createHTML(e):e=>e,sf="http://www.w3.org/2000/svg",of="http://www.w3.org/1998/Math/MathML",pn=typeof document<"u"?document:null,oa=pn&&pn.createElement("template"),af={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,l)=>{const s=t==="svg"?pn.createElementNS(sf,e):t==="mathml"?pn.createElementNS(of,e):n?pn.createElement(e,{is:n}):pn.createElement(e);return e==="select"&&l&&l.multiple!=null&&s.setAttribute("multiple",l.multiple),s},createText:e=>pn.createTextNode(e),createComment:e=>pn.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>pn.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,l,s,o){const a=n?n.previousSibling:t.lastChild;if(s&&(s===o||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),n),!(s===o||!(s=s.nextSibling)););else{oa.innerHTML=nu(l==="svg"?`<svg>${e}</svg>`:l==="mathml"?`<math>${e}</math>`:e);const u=oa.content;if(l==="svg"||l==="mathml"){const d=u.firstChild;for(;d.firstChild;)u.appendChild(d.firstChild);u.removeChild(d)}t.insertBefore(u,n)}return[a?a.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Tn="transition",El="animation",Zl=Symbol("_vtc"),lu={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},rf=st({},Mr,lu),uf=e=>(e.displayName="Transition",e.props=rf,e),cf=uf((e,{slots:t})=>nf(sd,df(e),t)),Un=(e,t=[])=>{pe(e)?e.forEach(n=>n(...t)):e&&e(...t)},ia=e=>e?pe(e)?e.some(t=>t.length>1):e.length>1:!1;function df(e){const t={};for(const B in e)B in lu||(t[B]=e[B]);if(e.css===!1)return t;const{name:n="v",type:l,duration:s,enterFromClass:o=`${n}-enter-from`,enterActiveClass:a=`${n}-enter-active`,enterToClass:u=`${n}-enter-to`,appearFromClass:d=o,appearActiveClass:m=a,appearToClass:f=u,leaveFromClass:p=`${n}-leave-from`,leaveActiveClass:k=`${n}-leave-active`,leaveToClass:T=`${n}-leave-to`}=e,L=ff(s),j=L&&L[0],Y=L&&L[1],{onBeforeEnter:D,onEnter:E,onEnterCancelled:z,onLeave:H,onLeaveCancelled:Q,onBeforeAppear:x=D,onAppear:g=E,onAppearCancelled:S=z}=t,C=(B,ce,we,je)=>{B._enterResolve=void 0,B._enterCancelled=je,Hn(B,ce?f:u),Hn(B,ce?m:a),we&&we()},P=(B,ce)=>{B._leaveResolve=void 0,B._isLeaving=!1,Hn(B,p),Hn(B,T),Hn(B,k),ce&&ce()},X=B=>(ce,we)=>{const je=B?g:E,Me=()=>{ce._enterResolve===Me&&C(ce,B,we)};ce._enterResolve=Me,Un(je,[ce,Me]),aa(()=>{Hn(ce,B?d:o),ce._enterResolve===Me&&(fn(ce,B?f:u),ia(je)||ra(ce,l,j,Me))})};return st(t,{onBeforeEnter(B){Un(D,[B]),fn(B,o),fn(B,a)},onBeforeAppear(B){Un(x,[B]),fn(B,d),fn(B,m)},onEnter:X(!1),onAppear:X(!0),onLeave(B,ce){B._isLeaving=!0;const we=()=>{B._leaveResolve===we&&P(B,ce)};B._leaveResolve=we,fn(B,p),B._enterCancelled?(fn(B,k),da(B)):(da(B),fn(B,k)),aa(()=>{B._leaveResolve===we&&(Hn(B,p),fn(B,T),ia(H)||ra(B,l,Y,we))}),Un(H,[B,we])},onEnterCancelled(B){C(B,!1,void 0,!0),Un(z,[B])},onAppearCancelled(B){C(B,!0,void 0,!0),Un(S,[B])},onLeaveCancelled(B){P(B),Un(Q,[B])}})}function ff(e){if(e==null)return null;if(Oe(e))return[So(e.enter),So(e.leave)];{const t=So(e);return[t,t]}}function So(e){return ac(e)}function fn(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Zl]||(e[Zl]=new Set)).add(t)}function Hn(e,t){t.split(/\s+/).forEach(l=>l&&e.classList.remove(l));const n=e[Zl];n&&(n.delete(t),n.size||(e[Zl]=void 0))}function aa(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let pf=0;function ra(e,t,n,l){const s=e._endId=++pf,o=()=>{s===e._endId&&l()};if(n!=null)return setTimeout(o,n);const{type:a,timeout:u,propCount:d}=mf(e,t);if(!a)return l();const m=a+"end";let f=0;const p=()=>{e.removeEventListener(m,k),o()},k=T=>{T.target===e&&++f>=d&&p()};setTimeout(()=>{f<d&&p()},u+1),e.addEventListener(m,k)}function mf(e,t){const n=window.getComputedStyle(e),l=L=>(n[L]||"").split(", "),s=l(`${Tn}Delay`),o=l(`${Tn}Duration`),a=ua(s,o),u=l(`${El}Delay`),d=l(`${El}Duration`),m=ua(u,d);let f=null,p=0,k=0;t===Tn?a>0&&(f=Tn,p=a,k=o.length):t===El?m>0&&(f=El,p=m,k=d.length):(p=Math.max(a,m),f=p>0?a>m?Tn:El:null,k=f?f===Tn?o.length:d.length:0);const T=f===Tn&&/\b(?:transform|all)(?:,|$)/.test(l(`${Tn}Property`).toString());return{type:f,timeout:p,propCount:k,hasTransform:T}}function ua(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,l)=>ca(n)+ca(e[l])))}function ca(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function da(e){return(e?e.ownerDocument:document).body.offsetHeight}function hf(e,t,n){const l=e[Zl];l&&(t=(t?[t,...l]:[...l]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Ns=Symbol("_vod"),su=Symbol("_vsh"),io={name:"show",beforeMount(e,{value:t},{transition:n}){e[Ns]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):$l(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:l}){!t!=!n&&(l?t?(l.beforeEnter(e),$l(e,!0),l.enter(e)):l.leave(e,()=>{$l(e,!1)}):$l(e,t))},beforeUnmount(e,{value:t}){$l(e,t)}};function $l(e,t){e.style.display=t?e[Ns]:"none",e[su]=!t}const gf=Symbol(""),vf=/(?:^|;)\s*display\s*:/;function bf(e,t,n){const l=e.style,s=Ge(n);let o=!1;if(n&&!s){if(t)if(Ge(t))for(const a of t.split(";")){const u=a.slice(0,a.indexOf(":")).trim();n[u]==null&&Il(l,u,"")}else for(const a in t)n[a]==null&&Il(l,a,"");for(const a in n){a==="display"&&(o=!0);const u=n[a];u!=null?_f(e,a,!Ge(t)&&t?t[a]:void 0,u)||Il(l,a,u):Il(l,a,"")}}else if(s){if(t!==n){const a=l[gf];a&&(n+=";"+a),l.cssText=n,o=vf.test(n)}}else t&&e.removeAttribute("style");Ns in e&&((!s||t!==n)&&(e[Ns]=o?l.display:""),e[su]&&(l.display="none"))}const gs=/\s*!important$/;function Il(e,t,n){if(pe(n))n.forEach(l=>Il(e,t,l));else if(n==null&&(n=""),t.startsWith("--"))gs.test(n)?e.setProperty(t,n.replace(gs,""),"important"):e.setProperty(t,n);else{const l=yf(e,t);gs.test(n)?e.setProperty(Fn(l),n.replace(gs,""),"important"):e[l]=n}}const fa=["Webkit","Moz","ms"],Mo={};function yf(e,t){const n=Mo[t];if(n)return n;let l=Ht(t);if(l!=="filter"&&l in e)return Mo[t]=l;l=Ja(l);for(let s=0;s<fa.length;s++){const o=fa[s]+l;if(o in e)return Mo[t]=o}return t}function _f(e,t,n,l){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&Ge(l)&&n===l}const pa="http://www.w3.org/1999/xlink";function ma(e,t,n,l,s,o=pc(t)){l&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(pa,t.slice(6,t.length)):e.setAttributeNS(pa,t,n):n==null||o&&!Ya(n)?e.removeAttribute(t):e.setAttribute(t,o?"":Gt(n)?String(n):n)}function ha(e,t,n,l,s){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?nu(n):n);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const u=o==="OPTION"?e.getAttribute("value")||"":e.value,d=n==null?e.type==="checkbox"?"on":"":String(n);(u!==d||!("_value"in e))&&(e.value=d),n==null&&e.removeAttribute(t),e._value=n;return}let a=!1;if(n===""||n==null){const u=typeof e[t];u==="boolean"?n=Ya(n):n==null&&u==="string"?(n="",a=!0):u==="number"&&(n=0,a=!0)}try{e[t]=n}catch{}a&&e.removeAttribute(s||t)}function vn(e,t,n,l){e.addEventListener(t,n,l)}function wf(e,t,n,l){e.removeEventListener(t,n,l)}const ga=Symbol("_vei");function xf(e,t,n,l,s=null){const o=e[ga]||(e[ga]={}),a=o[t];if(l&&a)a.value=l;else{const[u,d]=Sf(t);if(l){const m=o[t]=Pf(l,s);vn(e,u,m,d)}else a&&(wf(e,u,a,d),o[t]=void 0)}}const kf=/(Once|Passive|Capture)$/,Cf=/^on:?(?:Once|Passive|Capture)$/;function Sf(e){let t,n;for(;(n=e.match(kf))&&!Cf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Fn(e.slice(2)),t]}let To=0;const Mf=Promise.resolve(),Tf=()=>To||(Mf.then(()=>To=0),To=Date.now());function Pf(e,t){const n=l=>{if(!l._vts)l._vts=Date.now();else if(l._vts<=n.attached)return;const s=n.value;if(pe(s)){const o=l.stopImmediatePropagation;l.stopImmediatePropagation=()=>{o.call(l),l._stopped=!0};const a=s.slice(),u=[l];for(let d=0;d<a.length&&!l._stopped;d++){const m=a[d];m&&Bt(m,t,5,u)}}else Bt(s,t,5,[l])};return n.value=e,n.attached=Tf(),n}const va=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Af=(e,t,n,l,s,o)=>{const a=s==="svg";t==="class"?hf(e,l,a):t==="style"?bf(e,n,l):Gs(t)?Js(t)||xf(e,t,n,l,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Ef(e,t,l,a))?(ha(e,t,l),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ma(e,t,l,a,o,t!=="value")):e._isVueCE&&($f(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!Ge(l)))?ha(e,Ht(t),l,o,t):(t==="true-value"?e._trueValue=l:t==="false-value"&&(e._falseValue=l),ma(e,t,l,a))};function Ef(e,t,n,l){if(l)return!!(t==="innerHTML"||t==="textContent"||t in e&&va(t)&&ke(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return va(t)&&Ge(n)?!1:t in e}function $f(e,t){const n=e._def.props;if(!n)return!1;const l=Ht(t);return Array.isArray(n)?n.some(s=>Ht(s)===l):Object.keys(n).some(s=>Ht(s)===l)}const Dn=e=>{const t=e.props["onUpdate:modelValue"]||!1;return pe(t)?n=>xs(t,n):t};function Lf(e){e.target.composing=!0}function ba(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Pt=Symbol("_assign"),vs=Symbol("_initialValue");function Po(e,t,n){return t&&(e=e.trim()),n&&(e=os(e)),e}const Lt={created(e,{modifiers:{lazy:t,trim:n,number:l}},s){e.parentNode&&(e.type==="text"?e[vs]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[vs]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Pt]=Dn(s);const o=l||s.props&&s.props.type==="number";vn(e,t?"change":"input",a=>{a.target.composing||e[Pt](Po(e.value,n,o))}),(n||o)&&vn(e,"change",()=>{e.value=Po(e.value,n,o)}),t||(vn(e,"compositionstart",Lf),vn(e,"compositionend",ba),vn(e,"change",ba))},mounted(e,{value:t,modifiers:{trim:n,number:l}}){const s=t??"",o=e[vs];delete e[vs],o!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==o?e[Pt](Po(e.value,n,l)):e.value=s},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:l,trim:s,number:o}},a){if(e[Pt]=Dn(a),e.composing)return;const u=(o||e.type==="number")&&!/^0\d/.test(e.value)?os(e.value):e.value,d=t??"";if(u===d)return;const m=e.getRootNode();(m instanceof Document||m instanceof ShadowRoot)&&m.activeElement===e&&e.type!=="range"&&(l&&t===n||s&&e.value.trim()===d)||(e.value=d)}},zf={deep:!0,created(e,t,n){e[Pt]=Dn(n),vn(e,"change",()=>{const l=e._modelValue,s=ml(e),o=e.checked,a=e[Pt];if(pe(l)){const u=ii(l,s),d=u!==-1;if(o&&!d)a(l.concat(s));else if(!o&&d){const m=[...l];m.splice(u,1),a(m)}}else if(xn(l)){const u=new Set(l);o?u.add(s):u.delete(s),a(u)}else a(ou(e,o))})},mounted:ya,beforeUpdate(e,t,n){e[Pt]=Dn(n),ya(e,t,n)}};function ya(e,{value:t,oldValue:n},l){e._modelValue=t;let s;if(pe(t))s=ii(t,l.props.value)>-1;else if(xn(t))s=t.has(l.props.value);else{if(t===n)return;s=Jt(t,ou(e,!0))}e.checked!==s&&(e.checked=s)}const Ol={created(e,{value:t},n){e.checked=Jt(t,n.props.value),e[Pt]=Dn(n),vn(e,"change",()=>{e[Pt](ml(e))})},beforeUpdate(e,{value:t,oldValue:n},l){e[Pt]=Dn(l),t!==n&&(e.checked=Jt(t,l.props.value))}},on={deep:!0,created(e,{value:t,modifiers:{number:n}},l){e._modelValue=t,vn(e,"change",()=>{const s=Array.prototype.filter.call(e.options,d=>d.selected).map(d=>n?os(ml(d)):ml(d)),o=e.multiple,a=o?xn(e._modelValue)?new Set(s):s:s[0],u=e._pendingValue=[o,o?pe(a)?s.slice():s:a];try{e[Pt](a)}finally{rn(()=>{e._pendingValue===u&&(e._pendingValue=void 0)})}}),e[Pt]=Dn(l)},mounted(e,{value:t,modifiers:{number:n}}){_a(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Pt]=Dn(n)},updated(e,{value:t,modifiers:{number:n}}){const l=e._pendingValue;e._pendingValue=void 0,(!l||l[0]!==e.multiple||!Rf(t,l[1],l[0]))&&_a(e,t,n)}};function Rf(e,t,n){if(!n||pe(e))return Jt(e,t);if(xn(e)){if(e.size!==t.length)return!1;for(const l of t)if(!e.has(l))return!1;return!0}return!1}function _a(e,t,n=!1){const l=e.multiple,s=pe(t);if(!(l&&!s&&!xn(t))){for(let o=0,a=e.options.length;o<a;o++){const u=e.options[o],d=ml(u);if(l)if(s){const m=typeof d;m==="string"||m==="number"?u.selected=t.some(f=>String(f)===String(d)):u.selected=ii(t,d)>-1}else u.selected=t.has(d)||n&&typeof d=="string"&&t.has(os(d));else if(Jt(ml(u),t)){e.selectedIndex!==o&&(e.selectedIndex=o);return}}!l&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function ml(e){return"_value"in e?e._value:e.value}function ou(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const If=["ctrl","shift","alt","meta"],Of={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>If.some(n=>e[`${n}Key`]&&!t.includes(n))},xt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),l=t.join(".");return n[l]||(n[l]=((s,...o)=>{for(let a=0;a<t.length;a++){const u=Of[t[a]];if(u&&u(s,t))return}return e(s,...o)}))},Df={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Dt=(e,t)=>{const n=e._withKeys||(e._withKeys={}),l=t.join("."),s=n[l];if(s)return s;const o=t.some(a=>a==="left"||a==="right");return n[l]=(a=>{if(!("key"in a))return o?e(a):void 0;const u=Fn(a.key);if(t.some(d=>d===u||Df[d]===u))return e(a)})},Nf=st({patchProp:Af},af);let wa;function Bf(){return wa||(wa=Nd(Nf))}const Ff=((...e)=>{const t=Bf().createApp(...e),{mount:n}=t;return t.mount=l=>{const s=qf(l);if(!s)return;const o=t._component;!ke(o)&&!o.render&&!o.template&&(o.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const a=n(s,!1,Vf(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),a},t});function Vf(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function qf(e){return Ge(e)?document.querySelector(e):e}const jf={"The template has unsaved changes. Close anyway?":"Le modèle a des modifications non enregistrées. Fermer quand même ?","Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.":"Champs inconnus dans ce modèle, imprimés vides : {list}. Remplacez-les par des champs de la palette.","Show properties":"Afficher les propriétés",Properties:"Propriétés","Sample record used for the preview":"Enregistrement d'exemple utilisé pour l'aperçu","Record from the selection used for the preview (the first 20)":"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)","Record from the database used for the preview (the first 10)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)",Close:"Fermer",Back:"Retour",Label:"Étiquette","Edit the label":"Édition de l'étiquette",Sheet:"Planche","Preview of the full sheet":"Aperçu de la planche complète","Filled preview":"Aperçu rempli","Show sample values":"Afficher les valeurs d'exemple",Fields:"Champs","Show field names":"Afficher les noms des champs","Template editor":"Éditeur de modèles",Editor:"Éditeur","Print labels from a selection":"Imprimer des étiquettes à partir d'une sélection","Print labels":"Imprimer des étiquettes","Previous record":"Enregistrement précédent","Next record":"Enregistrement suivant","Record {i}/{n} · {title}":"Fiche {i}/{n} · {title}","Sample {i}/{n} · {title}":"Exemple {i}/{n} · {title}","Undo (Ctrl Z)":"Annuler (Ctrl Z)","Redo (Shift Ctrl Z)":"Rétablir (Maj Ctrl Z)","Print a test sheet with the sample records (Ctrl P)":"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)","Test sheet":"Planche d'essai","Show / hide properties":"Afficher / masquer les propriétés","The current template has unsaved changes. Continue anyway?":"Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?","{name} (copy)":"{name} (copie)","Permanently delete the template “{name}”?":"Supprimer définitivement le modèle « {name} » ?","Template deleted from the library (it stays open, unsaved)":"Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)","Template “{name}” opened":"Modèle « {name} » ouvert","Template: open, save, rename…":"Modèle : ouvrir, enregistrer, renommer…","Unsaved changes":"Modifications non enregistrées",Save:"Enregistrer","Save as…":"Enregistrer sous…","Shift Ctrl S":"Maj Ctrl S","Rename…":"Renommer…","Duplicate into my templates…":"Dupliquer dans mes modèles…","Delete from the library":"Supprimer de la bibliothèque","Open a template…":"Ouvrir un modèle…","New template":"Nouveau modèle","Load a JSON file…":"Charger un fichier JSON…","Export as a JSON file":"Exporter en fichier JSON","Read-only shared template: “Save” will create a copy in your templates.":"Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.","Save template":"Enregistrer le modèle","Rename template":"Renommer le modèle","This shared template cannot be edited: the new name will apply to your copy when you save.":"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.",Cancel:"Annuler",Rename:"Renommer","Open a template":"Ouvrir un modèle",Open:"Ouvrir","My templates":"Mes modèles","Visible only to you":"Visible par vous seul·e","Shared · {scope}":"Partagé · {scope}","Template name":"Nom du modèle","Save to":"Enregistrer dans",Group:"Groupe","Shared templates ({names}) are managed by administrators.":"Les modèles partagés ({names}) sont gérés par les administratrices.",Choose:"Choisir","Shared templates":"Modèles partagés","Defined by administrators, for your group or for the whole institution":"Définis par les administratrices, pour votre groupe ou pour tout l'établissement","Your personal templates, which you can edit":"Vos modèles personnels, que vous pouvez modifier","Load a file":"Charger un fichier","A template you received or exported, in .json format":"Un modèle reçu ou exporté, au format .json","Group {code}":"Groupe {code}","Custom paper":"Papier perso.","{paper} landscape":"{paper} paysage","“{name}” added to My templates":"« {name} » ajouté à Mes modèles","Delete the template “{name}”? This cannot be undone.":"Supprimer le modèle « {name} » ? Cette action est définitive.","Template deleted":"Modèle supprimé","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","Filter templates by name":"Filtrer les modèles par nom","{size} · {paper} · {per} per sheet":"{size} · {paper} · {per} par planche","Duplicate into my templates to adapt it":"Dupliquer dans mes modèles pour l'adapter",Duplicate:"Dupliquer",Delete:"Supprimer","Create a template":"Créer un modèle","Opens the editor with a blank template":"Ouvre l'éditeur avec un modèle vierge","No template matches this filter.":"Aucun modèle ne correspond à ce filtre.","No template in this category yet.":"Aucun modèle dans cette catégorie pour le moment.","Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.":"Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter.","Administrator mode is on: you can rename or delete them.":"Mode administratrice actif : vous pouvez les renommer ou les supprimer.","Drop a template file here":"Déposez un fichier de modèle ici","or <u>choose a file</u> on your computer (.json)":"ou <u>choisissez un fichier</u> sur votre ordinateur (.json)",File:"Fichier","{size} · {paper} · {per} per sheet · {n} element":"{size} · {paper} · {per} par planche · {n} éléments","{size} · {paper} · {per} per sheet · {n} elements":"{size} · {paper} · {per} par planche · {n} éléments","{action} this template":"{action} ce modèle","Save to My templates":"Enregistrer dans Mes modèles","Choose another file":"Choisir un autre fichier","Horizontal or vertical line":"Trait horizontal ou vertical","Frame, coloured background":"Cadre, fond de couleur","“{name}”: only the JPEG format is accepted.":"« {name} » : seul le format JPEG est accepté.","“{name}” is {kb} KB: the maximum is 200 KB.":"« {name} » pèse {kb} Ko : 200 Ko maximum.","“{name}” is not a real JPEG file.":"« {name} » n'est pas un vrai fichier JPEG.","“{name}” cannot be read.":"« {name} » est illisible.","Collapse / expand all":"Tout replier / déplier","Search for a field or a value":"Rechercher un champ ou une valeur",Clear:"Effacer","Drag onto the label — double-click or Enter to add at the centre":"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre","Field already on the label":"Champ déjà présent","No field matches “{q}”.":"Aucun champ ne correspond à « {q} ».","Drop an image":"Déposer une image","JPEG only, 200 KB maximum":"JPEG uniquement, 200 Ko maximum","{name} — drag onto the label":"{name} — glisser sur l'étiquette","Remove the image (and its occurrences on the label)":"Retirer l'image (et ses occurrences sur l'étiquette)","Drag a field onto the label, or double-click to add it at the centre.":"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.","Units: millimetres":"Unités : millimètres","Drag a field from the list on the left to place it on the label":"Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette","Show the grid":"Afficher la grille","Snap to grid (hold Alt while moving to ignore it)":"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)","Grid step":"Pas de la grille","Alignment guides":"Repères d'alignement","{n} elements · {w} × {h} mm":"{n} éléments · {w} × {h} mm","Elements extending beyond the safety margin":"Éléments qui dépassent la marge de sécurité","{n} outside the margin":"{n} hors marge",Element:"Élément","Collapse the panel":"Replier le panneau","Close (Esc)":"Fermer (Échap)",None:"Aucune","No colour":"Aucune couleur",Contain:"Contenir","Whole image, proportions kept":"Image entière, proportions gardées",Fill:"Remplir","Fills the box, proportions kept (crops)":"Remplit la zone, proportions gardées (rogne)",Stretch:"Étirer","Fills the box by distorting the image":"Remplit la zone en déformant","In this template":"Dans ce modèle","e.g. “OA”, “Dep.”":"ex. « OA », « Dép. »","e.g. “INV-”":"ex. « INV- »","e.g. “https://…”":"ex. « https://… »","Text placed before the value":"Texte placé avant la valeur","Fixed text encoded before the value, in the barcode":"Texte figé codé avant la valeur, dans le code-barres","Fixed text encoded before the value, for example the start of a web address":"Texte figé codé avant la valeur, par exemple le début d'une adresse web",Text:"Texte",Barcode:"Code-barres",QR:"QR","Align left":"Aligner à gauche",Centre:"Centrer","Align right":"Aligner à droite",Justify:"Justifier","At the top":"En haut","In the middle":"Au milieu","At the bottom":"En bas","Wrap lines":"Retour à la ligne","One line, truncated":"Une ligne, tronquée","Shrink to fit (multi-line)":"Réduire pour tenir (multiligne)","One line, shrunk to fit":"Une ligne, réduite pour tenir",Solid:"Plein",Dashed:"Tirets",Dotted:"Points","Centre horizontally":"Centrer horizontalement","Align top":"Aligner en haut","Centre vertically":"Centrer verticalement","Align bottom":"Aligner en bas","Align left on the label":"Aligner à gauche sur l'étiquette","Centre horizontally on the label":"Centrer horizontalement sur l'étiquette","Align right on the label":"Aligner à droite sur l'étiquette","Align top on the label":"Aligner en haut sur l'étiquette","Centre vertically on the label":"Centrer verticalement sur l'étiquette","Align bottom on the label":"Aligner en bas sur l'étiquette","No element selected":"Aucun élément sélectionné","Click an element on the label, or draw a frame to select several.":"Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.","{key} selects everything.":"{key} sélectionne tout.","{n} elements":"{n} éléments","Multiple selection":"Sélection multiple","Duplicate (Ctrl D)":"Dupliquer (Ctrl D)","Delete (Del)":"Supprimer (Suppr)","Align and distribute":"Aligner et répartir","Distribute horizontally (3 elements or more)":"Répartir horizontalement (3 éléments ou plus)","Distribute vertically (3 elements or more)":"Répartir verticalement (3 éléments ou plus)","Aligned to the bounds of the selection":"Alignement sur l'emprise de la sélection",Position:"Position","Text box":"Zone de texte","QR code":"QR code",Line:"Ligne",Rectangle:"Rectangle",Image:"Image","Bring to front":"Premier plan","Send to back":"Arrière-plan",Content:"Contenu",Source:"Source","Enter the text":"Saisissez le texte",Prefix:"Préfixe",Rendering:"Rendu","Position and size":"Position et taille","Horizontal position":"Position horizontale","Vertical position":"Position verticale",W:"L",H:"H",Width:"Largeur",Height:"Hauteur",Lock:"Verrouiller",Hide:"Masquer","Text under the code":"Texte sous le code",Typography:"Typographie",Font:"Police",Size:"Corps","Size in points":"Taille en points",Weight:"Graisse","Lead.":"Interl.","Leading (multiple of the font size)":"Interlignage (multiple du corps)","Track.":"Appr.","Tracking (letter spacing)":"Approche (espacement des lettres)",Italic:"Italique",Uppercase:"Majuscules",Overflow:"Débordement",Code:"Code","Show the value under the code":"Afficher la valeur sous le code",Colour:"Couleur","Simulated rendering: stable pattern derived from the value, not readable by a scanner.":"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",Stroke:"Trait","Thick.":"Ép.","Stroke thickness":"Épaisseur du trait","Stroke style":"Style du trait",Background:"Fond",Corners:"Coins","The line follows the longer side of its box: horizontal if the box is wider than it is tall.":"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.","Image fit":"Ajustement",Box:"Zone",Padding:"Marge","Inner padding":"Marge intérieure","Corner radius":"Rayon des coins",Border:"Bord.","Border thickness":"Épaisseur de la bordure",Template:"Modèle",Name:"Nom","Label size":"Format de l'étiquette",Preset:"Prédéfini","{name} (rotated)":"{name} (pivoté)","Custom size":"Personnalisé","Swap width and height":"Permuter largeur et hauteur","From {min} to {max} mm (full A3 page).":"De {min} à {max} mm (pleine page A3).",Appearance:"Apparence","Rounded corners":"Coins arrondis","Show the cut border":"Afficher la bordure de coupe","Safety margin":"Marge de sécurité",Margin:"Marge","Show the margin (dotted line)":"Afficher la marge (pointillés)","{n} element extends beyond the safety margin; trimming may crop it.":"{n} élément dépasse la marge de sécurité ; le massicotage risque de le rogner.","{n} elements extend beyond the safety margin; trimming may crop them.":"{n} éléments dépassent la marge de sécurité ; le massicotage risque de les rogner.","Inner area where content is safe from cutting tolerances.":"Zone intérieure où le contenu est à l'abri des tolérances de découpe.","Layers ({n})":"Calques ({n})",Unlock:"Déverrouiller",Show:"Afficher","The label is empty.":"L'étiquette est vide.",Custom:"Perso.",Portrait:"Portrait",Landscape:"Paysage","In sequence":"À la suite","Records one after another, each repeated by the number of copies":"Enregistrements successifs, chacun répété selon le nombre de copies","One sheet per record":"Une planche par enreg.","Each record fills a whole sheet":"Chaque enregistrement remplit une planche entière","Some labels fall outside the paper (in red in the preview).":"Des étiquettes sortent du papier (en rouge dans l'aperçu).","The grid overflows the margins in width and in height.":"La grille déborde des marges en largeur et en hauteur.","The grid overflows the margins in width.":"La grille déborde des marges en largeur.","The grid overflows the margins in height.":"La grille déborde des marges en hauteur.","Reduce the grid, the margins or the spacing.":"Réduisez la grille, les marges ou l'espacement.","Footprint {w} × {h} mm of {aw} × {ah} mm usable":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles","Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles · calcul automatique","{labels} on {sheets}":"{labels} sur {sheets}","<strong>{n}</strong> label":"<strong>{n}</strong> étiquette","<strong>{n}</strong> labels":"<strong>{n}</strong> étiquettes","<strong>{n}</strong> sheet":"<strong>{n}</strong> planche","<strong>{n}</strong> sheets":"<strong>{n}</strong> planches",Paper:"Papier","Paper width":"Largeur du papier","Paper height":"Hauteur du papier","The “Print labels” screen will then offer A5, A4 or A3":"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3","Allow choosing the paper when printing":"Laisser choisir le papier à l'impression","Sheet margins":"Marges de la planche",Top:"Haut",Bottom:"Bas",Left:"Gauche",Right:"Droite","Even out the margins to centre the grid of labels":"Répartir les marges pour centrer la grille d'étiquettes","Centre the grid on the page":"Centrer la grille sur la page",Spacing:"Espacements","Horiz.":"Horiz.","Vert.":"Vert.","Space between columns":"Espace entre colonnes","Space between rows":"Espace entre lignes",Grid:"Grille","Force the number of columns and rows":"Forcer le nombre de colonnes et de lignes",Cols:"Col.",Rows:"Lignes","= {n} labels per sheet":"= {n} étiquettes par planche","No label fits in the usable area.":"Aucune étiquette ne tient dans la zone utile.","Fill order":"Remplissage",Copies:"Copies","Number of labels per record":"Nombre d'étiquettes par enregistrement","1st cell":"1re case","First free cell on a partly used sheet":"Première case libre sur une planche entamée","Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.":"Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges.","Records ({n}/{total})":"Enregistrements ({n}/{total})","Select all":"Tous","Select none":"Aucun","Print the sheet":"Imprimer la planche","In the print dialog: 100% scale, no margins or headers.":"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.","The template could not be renamed.":"Le modèle n'a pas pu être renommé.","The template could not be deleted.":"Le modèle n'a pas pu être supprimé.","The template could not be duplicated.":"Le modèle n'a pas pu être dupliqué.","The new template could not be created.":"Le nouveau modèle n'a pas pu être créé.","The image could not be added.":"L'image n'a pas pu être ajoutée.","This template was changed by someone else since you opened it. Save your version under another name.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture. Enregistrez votre version sous un autre nom.","This template was changed by someone else since you opened it: open it again before renaming it.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture : rouvrez-le avant de le renommer."},Uf={"{n} label":"{n} étiquette","{n} labels":"{n} étiquettes","{n} page":"{n} page","{n} pages":"{n} pages","{n} sheet":"{n} planche","{n} sheets":"{n} planches","{n} record":"{n} fiche","{n} records":"{n} fiches","{n} result":"{n} résultat","{n} results":"{n} résultats","Print labels":"Imprimer des étiquettes","Label editor":"Éditeur d'étiquettes","labelStudio configuration":"Configuration de labelStudio","labelStudio installation":"Installation de labelStudio",Labels:"Étiquettes","Plugin version older than the database: template editing disabled":"Version du plugin antérieure à la base : modification des modèles désactivée","Preparing the selection…":"Préparation de la sélection…","PDF ready: {labels}, {pages}":"PDF prêt : {labels}, {pages}","Printing failed":"L'impression a échoué","Preparing…":"Préparation…","Queued ({n})…":"En attente ({n})…","Queued…":"En attente…","Producing the PDF… {n}%":"Production du PDF… {n} %","{label} (simulation)":"{label} (simulation)","Create or edit label templates":"Créer ou modifier des modèles d'étiquettes","Template editor":"Éditeur de modèles","Choose a label template for the {n} record of the set.":"Choisissez un modèle d'étiquette pour les {n} fiche de l'ensemble.","Choose a label template for the {n} records of the set.":"Choisissez un modèle d'étiquette pour les {n} fiches de l'ensemble.","Choose a label template for the {n} result of the search.":"Choisissez un modèle d'étiquette pour les {n} résultat de la recherche.","Choose a label template for the {n} results of the search.":"Choisissez un modèle d'étiquette pour les {n} résultats de la recherche.","The preview shows the first record.":"L'aperçu montre la première fiche.","This template no longer exists. Choose another one.":"Ce modèle n'existe plus. Choisissez-en un autre.","No label template for records of type {types}.":"Aucun modèle d'étiquette pour les fiches de type {types}.","No label template for the records of this table.":"Aucun modèle d'étiquette pour les fiches de cette table.","Create a first template in the editor.":"Créez un premier modèle dans l'éditeur.","Ask a labelStudio administrator to create a template or to share one with you.":"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.","Create a template":"Créer un modèle",Use:"Utiliser","Change template":"Changer de modèle","Label {w} × {h} mm · {n} per {paper} sheet":"Étiquette {w} × {h} mm · {n} par planche {paper}","Copies per record":"Copies par fiche","Fewer copies":"Moins","More copies":"Plus",Paper:"Papier","My sheet is already partly used":"Ma planche est déjà entamée","Click the first free cell, here or on the preview.":"Cliquez sur la première case libre, ici ou sur l'aperçu.","Cell {n}":"Case {n}","Printing starts at cell {cell} ({n} cell left blank).":"Impression à partir de la case {cell} ({n} case laissée vierge).","Printing starts at cell {cell} ({n} cells left blank).":"Impression à partir de la case {cell} ({n} cases laissées vierges).","This template does not fit on this paper.":"Ce modèle ne tient pas sur ce papier.","Reading records… {done} / {total}":"Lecture des fiches… {done} / {total}","{n} record of another type will not be printed.":"{n} fiche d'un autre type ne sera pas imprimée.","{n} records of another type will not be printed.":"{n} fiches d'un autre type ne seront pas imprimées.","on {sheets} of {paper}":"sur {sheets} {paper}",Print:"Imprimer","Download the PDF":"Télécharger le PDF","When printing: 100% scale, no margins.":"À l'impression : échelle 100 %, sans marges.","The PDF opens in a new tab: print it at 100%, without fit-to-page.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.","Edit this template":"Modifier ce modèle",Shared:"Partagés","My templates":"Mes modèles",File:"Fichier","{w} × {h} mm · {n} per {paper} sheet":"{w} × {h} mm · {n} par planche {paper}","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","PDF generation failed":"La génération du PDF a échoué","Labels to generate":"Étiquettes à générer","No personal template on this tablet.":"Aucun modèle personnel sur cette tablette.","No template.":"Aucun modèle.","Choose a template file":"Choisir un fichier de modèle",".json file exported from the editor on a computer":"Fichier .json exporté depuis l'éditeur sur ordinateur","Save to My templates":"Enregistrer dans Mes modèles","Sheet already partly used":"Planche déjà entamée","First free cell":"Première case libre","Previous cell":"Case précédente","Next cell":"Case suivante","You can also tap the cell in the preview.":"Vous pouvez aussi toucher la case dans l'aperçu.","Choose a template.":"Choisissez un modèle.","Generating…":"Génération en cours…","Generate the PDF":"Générer le PDF",Record:"Fiche","New group":"Nouveau groupe","Configuration saved":"Configuration enregistrée","Demo: nothing is saved":"Démonstration : rien n'est enregistré",Configuration:"Configuration",Installation:"Installation",Close:"Fermer","Demo: simulated catalogue (the real catalogue is computed by the plugin).":"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).","Fields offered in the editor":"Champs proposés dans l'éditeur",Table:"Table",Type:"Type","All types":"Tous les types","Search for a field":"Rechercher un champ","{n} / {total} fields offered":"{n} / {total} champs proposés","The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.":"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.","The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.":"Les groupes sont ceux de la palette de l'éditeur. Pour ranger un champ, faites-le glisser par sa poignée, dans son groupe ou vers un autre ; au clavier, flèches haut et bas sur la poignée. Un groupe vide n'est pas enregistré.","Loading…":"Chargement…","Group name":"Nom du groupe","Check all":"Tout cocher","Uncheck all":"Tout décocher","Move group up":"Monter le groupe","Move group down":"Descendre le groupe","Remove this empty group":"Retirer ce groupe vide","Offered in the editor":"Proposé dans l'éditeur","Hidden in the editor":"Masqué dans l'éditeur",added:"ajouté","Drag to move (or up and down arrows)":"Glisser pour déplacer (ou flèches haut et bas)","Move the field":"Déplacer le champ","Empty group: drag fields here.":"Groupe vide : faites glisser des champs ici.","Add a group":"Ajouter un groupe",Settings:"Réglages","Every print job produces a PDF on the server (recommended)":"Toute impression produit un PDF sur le serveur (recommandé)","A single sheet is printed by the browser":"Une planche seule s'imprime par le navigateur","Open labelStudio on top of the CollectiveAccess page":"Ouvrir labelStudio par-dessus la page de CollectiveAccess","Open labelStudio in a new tab":"Ouvrir labelStudio dans un nouvel onglet",Save:"Enregistrer","Tables installed and up to date.":"Tables installées et à jour.","The PDF engine works.":"Le moteur PDF fonctionne.","in service":"en service","not found":"introuvable",misconfigured:"mal configuré","unsupported version":"version non prise en charge","failing its test run":"en échec à l'essai","wkhtmltopdfPath setting":"réglage wkhtmltopdfPath","Providence external_applications.conf":"external_applications.conf de Providence","server PATH":"PATH du serveur","Demo: simulated state, no action is sent to the server.":"Démonstration : état simulé, aucune action n'est envoyée au serveur.","labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.":"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.","Label printing is not available on this server. Contact the CollectiveAccess administrator.":"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.","labelStudio tables":"Tables de labelStudio","Update labelStudio":"Mettre à jour labelStudio","Install labelStudio":"Installer labelStudio","Migration {n} · {name}":"Migration {n} · {name}","Table to create: {name}":"Table à créer : {name}","Installing…":"Installation en cours…",Update:"Mettre à jour",Install:"Installer","Schema version:":"Version du schéma :","(newer than plugin {version}: template editing disabled)":"(plus récente que le plugin {version} : modification des modèles désactivée)","No.":"N°",Migration:"Migration","Applied on":"Appliquée le",By:"Par","PDF engine":"Moteur PDF",State:"État",Program:"Programme",Version:"Version",Reason:"Raison","with patched Qt":"avec Qt patché","without patched Qt":"sans Qt patché","labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.":"labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple {command}), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.","Path to wkhtmltopdf (wkhtmltopdfPath)":"Chemin de wkhtmltopdf (wkhtmltopdfPath)","Checking…":"Vérification…","Check again":"Vérifier de nouveau","Sheet {i} of {total} · {n} label":"Planche {i} sur {total} · {n} étiquette","Sheet {i} of {total} · {n} labels":"Planche {i} sur {total} · {n} étiquettes","Start printing at this cell":"Commencer l'impression à cette case","+ {n} sheet not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","+ {n} sheets not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","No label fits on the sheet.":"Aucune étiquette ne tient sur la planche.","Reduce the margins or the spacing, choose a larger paper, or force the grid.":"Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille.","Sheet {n}":"Planche {n}","Cell already used — click to start here":"Case déjà utilisée — cliquer pour commencer ici","Click to start printing at this cell":"Cliquer pour commencer l'impression à cette case",used:"utilisée","+ {n} sheet not shown — it will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","+ {n} sheets not shown — they will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","per sheet":"par planche","Paper {w} × {h} mm":"Papier {w} × {h} mm",Overflow:"Débordement",Set:"Ensemble",Search:"Recherche","Demo settings":"Réglages de démonstration",Demo:"Démo",admin:"admin","Simulation (demo)":"Simulation (démonstration)","Coming from":"Arrivée depuis","I am an administrator":"Je suis administratrice","The administrator can save, rename or delete shared templates (region, national).":"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).","{n}%":"{n} %","Zoom out (Ctrl −)":"Zoom arrière (Ctrl −)","Zoom (Ctrl + wheel)":"Zoom (Ctrl + molette)","Zoom in (Ctrl +)":"Zoom avant (Ctrl +)","Fit to screen (Ctrl 0)":"Ajuster à l'écran (Ctrl 0)",Fit:"Ajuster","100% = actual size (Ctrl 1)":"100 % = taille réelle (Ctrl 1)","Actual size":"Taille réelle","The records could not be read: {message}":"Les fiches n'ont pas pu être lues : {message}","The browser blocked the new tab.":"Le navigateur a bloqué le nouvel onglet.","Open the PDF":"Ouvrir le PDF"},Hf={Number:"Numéro",Record:"Fiche","label-{slug}.json":"etiquette-{slug}.json","label-template.json":"etiquette-modele.json","Template exported":"Modèle exporté","Template “{name}” loaded from the file":"Modèle « {name} » chargé depuis le fichier","Test sheet ready: {labels} label(s), {pages} page(s)":"Planche d'essai prête : {labels} étiquette(s), {pages} page(s)","Printing the test sheet failed":"L'impression de la planche d'essai a échoué","Template “{name}” saved":"Modèle « {name} » enregistré","Configuration is reserved for labelStudio administrators":"La configuration est réservée aux administrateurs de labelStudio","Templates can only be edited on a computer":"La modification des modèles se fait sur ordinateur","You are not allowed to edit templates":"Vous n'avez pas le droit de modifier les modèles","Your CollectiveAccess session has expired: please log in again.":"Votre session CollectiveAccess a expiré : reconnectez-vous.","Plugin API unavailable (demo).":"API du plugin indisponible (démonstration).","The server is not responding.":"Le serveur ne répond pas.","Server error.":"Erreur du serveur.","My group":"Mon groupe",Group:"Groupe","all members of the group":"tous les membres du groupe","Whole database":"Toute la base","All users":"Tous les utilisateurs","My templates":"Mes modèles",Personal:"Personnel",File:"Fichier","Saving is not allowed in this space":"Enregistrement non autorisé dans cet espace","{name} (copy)":"{name} (copie)","No file.":"Aucun fichier.","“{file}” is not a JSON file. Choose a template exported from the editor (.json).":"« {file} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).","File too large (5 MB maximum).":"Fichier trop volumineux (5 Mo au maximum).","“{file}” cannot be read: its content is not valid JSON.":"« {file} » est illisible : le contenu n'est pas du JSON valide.","“{file}” is not a label template: label format or list of elements missing.":"« {file} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.","Printing cancelled.":"Impression annulée.","The PDF could not be produced.":"La production du PDF a échoué.","labels.pdf":"etiquettes.pdf",Labels:"Étiquettes","The labels could not be rendered.":"Le rendu des étiquettes a échoué.","Back to the record":"Retour à la fiche",Selection:"Sélection","Back to the results":"Retour aux résultats",Set:"Ensemble","Back to the set":"Retour à l'ensemble",Search:"Recherche",Close:"Fermer","Free text":"Texte libre",Line:"Ligne","Image · {name}":"Image · {name}","Image · untitled":"Image · sans nom",Rectangle:"Rectangle","Barcode · {source}":"Code-barres · {source}","QR · {source}":"QR · {source}","Invalid template":"Modèle invalide","Untitled template":"Modèle sans nom",Background:"Fond","Label 70 x 37":"Etiquette 70 x 37",Other:"Autres","Today’s date":"Date du jour",Barcode:"Code-barres","QR code":"QR code","no. {id}":"n° {id}","no record":"aucune fiche","Entered text":"Texte saisi","300 · Light":"300 · Léger","400 · Regular":"400 · Normal","500 · Medium":"500 · Moyen","600 · Semi-bold":"600 · Demi-gras","700 · Bold":"700 · Gras","800 · Extra-bold":"800 · Extra-gras","38 × 99.1 mm":"38 × 99,1 mm","63.5 × 38.1 mm":"63,5 × 38,1 mm","99.1 × 38.1 mm":"99,1 × 38,1 mm","Something went wrong.":"Une erreur est survenue.","An unexpected error occurred. If it happens again, reload the page.":"Une erreur inattendue est survenue. Si elle se reproduit, rechargez la page.","The template library could not be loaded: {message}":"La bibliothèque de modèles n'a pas pu être chargée : {message}",Retry:"Réessayer","The template could not be saved.":"Le modèle n'a pas pu être enregistré.","unknown error":"erreur inconnue"},Kf={...Hf,...Uf,...jf},iu={fr:Kf};function xa(){const e=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,n=(typeof location<"u"?new URLSearchParams(location.search).get("lang"):null)||e&&e.locale||typeof navigator<"u"&&navigator.language||"en";return String(n).slice(0,2).toLowerCase()}const rs=iu[xa()]?xa():"en",au={fr:"fr-FR",en:"en-GB"}[rs]||"en-GB",ka=iu[rs]||{};function i(e,t=null){let n=Object.prototype.hasOwnProperty.call(ka,e)?ka[e]:e;return t&&(n=n.replace(/\{(\w+)\}/g,(l,s)=>s in t?String(t[s]):l)),n}function Ue(e,t,n,l=null){return i(n===1||n===0&&rs==="fr"?e:t,{n,...l||{}})}typeof document<"u"&&(document.documentElement.lang=rs);const ao=[{id:"op",label:"Opération",icon:"flag",fields:[{key:"op_code_oa",label:"Code OA"},{key:"op_code_inrap",label:"Code Inrap"},{key:"op_nom",label:"Nom / lieu-dit"},{key:"op_commune",label:"Commune"},{key:"op_dept",label:"N° département"},{key:"op_region",label:"Région"},{key:"op_annee",label:"Année"},{key:"op_responsable",label:"Responsable d'opération"},{key:"op_type",label:"Type d'intervention"}]},{id:"ct",label:"Contenant",icon:"box",fields:[{key:"ct_id",label:"Identifiant contenant"},{key:"ct_type",label:"Type-taille"},{key:"ct_matiere",label:"Matière"},{key:"ct_classe",label:"Classe"},{key:"ct_poids",label:"Poids (kg)"},{key:"ct_volume",label:"Volume (m³)"},{key:"ct_numero",label:"N° contenant"}]},{id:"mo",label:"Mobilier",icon:"shard",fields:[{key:"mo_inventaire",label:"N° d'inventaire"},{key:"mo_ue",label:"UE / US"},{key:"mo_categorie",label:"Catégorie"},{key:"mo_datation",label:"Datation"},{key:"mo_quantite",label:"Nombre de restes"},{key:"mo_description",label:"Description"}]},{id:"lo",label:"Localisation",icon:"pin",fields:[{key:"lo_centre",label:"Centre de conservation"},{key:"lo_epi",label:"Épi"},{key:"lo_travee",label:"Travée"},{key:"lo_tablette",label:"Tablette"},{key:"lo_emplacement",label:"Emplacement (épi · travée · tablette)"}]},{id:"au",label:i("Other"),icon:"shapes",fields:[{key:"today",label:i("Today’s date"),kind:"date"},{key:"free",label:i("Free text"),kind:"free"},{key:"barcode",label:i("Barcode"),kind:"barcode"},{key:"qr",label:i("QR code"),kind:"qr"},{key:"line",label:i("Line"),kind:"line"},{key:"rect",label:i("Rectangle"),kind:"rect"}]}],ru=ao.flatMap(e=>e.fields.map(t=>({kind:"text",...t,group:e.id}))),yi=Object.fromEntries(ru.map(e=>[e.key,e]));ru.filter(e=>e.kind==="text");function Kn(e){const t=String(e.num);return{op_code_oa:e.oa,op_code_inrap:e.inrap,op_nom:e.nom,op_commune:e.commune,op_dept:e.dept,op_region:e.region,op_annee:e.annee,op_responsable:e.resp,op_type:e.type,ct_id:`OA${e.oa}_${e.inrap}_${e.code}_${t}`,ct_type:e.ctType,ct_matiere:e.matiere,ct_classe:e.classe,ct_poids:e.poids,ct_volume:e.volume,ct_numero:`${t}/${e.total}`,mo_inventaire:e.inv,mo_ue:e.ue,mo_categorie:e.cat,mo_datation:e.datation,mo_quantite:e.nr,mo_description:e.desc,lo_centre:e.centre,lo_epi:`Épi ${e.epi}`,lo_travee:`Travée ${e.travee}`,lo_tablette:`Tablette ${e.tablette}`,lo_emplacement:`E${String(e.epi).padStart(2,"0")} · T${e.travee} · N${e.tablette}`}}Kn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:1,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"12,4 kg",volume:"0,028 m³",inv:"186461-1042-001",ue:"US 1042",cat:"Céramique",datation:"Second âge du Fer",nr:"148 restes",desc:"Tessons de panse et bords de jattes, pâte micacée, traces de suie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),Kn({oa:"186461",inrap:"D126672",nom:"La Haute Herbretière",commune:"Carquefou",dept:"44",region:"Pays de la Loire",annee:"2024",resp:"Marie Lebreton",type:"Fouille préventive",code:"BAM",num:2,total:35,ctType:"BAC-600x400x118",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"9,8 kg",volume:"0,028 m³",inv:"186461-1077-002",ue:"US 1077",cat:"Lithique",datation:"Néolithique moyen",nr:"63 restes",desc:"Éclats et lames en silex, un fragment de hache polie.",centre:"CRA Carquefou",epi:12,travee:"C",tablette:4}),Kn({oa:"191204",inrap:"D131845",nom:"ZAC des Champs Blancs",commune:"Cesson-Sévigné",dept:"35",region:"Bretagne",annee:"2023",resp:"Yann Le Goff",type:"Diagnostic",code:"BOI",num:7,total:12,ctType:"BOITE-300x200x100",matiere:"Carton neutre",classe:"Classe 2 — sensible",poids:"2,1 kg",volume:"0,006 m³",inv:"191204-2013-007",ue:"UE 2013",cat:"Faune",datation:"Antiquité",nr:"212 restes",desc:"Restes de bovinés et caprinés, traces de découpe.",centre:"CRA Cesson-Sévigné",epi:3,travee:"A",tablette:2}),Kn({oa:"178930",inrap:"D119402",nom:"Le Clos du Moulin",commune:"Saint-Herblain",dept:"44",region:"Pays de la Loire",annee:"2022",resp:"Sophie Guérin",type:"Fouille préventive",code:"BAM",num:14,total:20,ctType:"BAC-400x300x120",matiere:"Polypropylène",classe:"Classe 3 — instable",poids:"4,7 kg",volume:"0,014 m³",inv:"178930-0315-014",ue:"US 315",cat:"Métal",datation:"Haut Moyen Âge",nr:"27 objets",desc:"Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.",centre:"CRA Carquefou",epi:8,travee:"F",tablette:1}),Kn({oa:"195577",inrap:"D134019",nom:"Rue des Halles",commune:"Angers",dept:"49",region:"Pays de la Loire",annee:"2025",resp:"Thomas Bréhier",type:"Fouille préventive",code:"BOI",num:3,total:9,ctType:"BOITE-200x150x60",matiere:"Polystyrène cristal",classe:"Classe 2 — sensible",poids:"0,6 kg",volume:"0,002 m³",inv:"195577-4402-003",ue:"US 4402",cat:"Verre",datation:"Époque moderne",nr:"41 fragments",desc:"Verre à boire et fragments de vitrage au plomb.",centre:"CRA Angers",epi:1,travee:"B",tablette:6}),Kn({oa:"183016",inrap:"D123557",nom:"Les Terres Rouges",commune:"La Roche-sur-Yon",dept:"85",region:"Pays de la Loire",annee:"2023",resp:"Claire Morvan",type:"Diagnostic",code:"PRL",num:22,total:48,ctType:"SEAU-10L",matiere:"Polyéthylène",classe:"Prélèvement",poids:"7,3 kg",volume:"0,010 m³",inv:"183016-0098-022",ue:"US 98",cat:"Prélèvement sédimentaire",datation:"Néolithique ancien",nr:"1 prélèvement",desc:"Prélèvement pour tamisage et analyses carpologiques.",centre:"CRA Carquefou",epi:15,travee:"D",tablette:3}),Kn({oa:"199842",inrap:"D138210",nom:"Bois de la Chaussée",commune:"Vannes",dept:"56",region:"Bretagne",annee:"2026",resp:"Erwan Kervella",type:"Fouille préventive",code:"BAM",num:5,total:16,ctType:"BAC-600x400x220",matiere:"Polypropylène",classe:"Classe 1 — stable",poids:"18,9 kg",volume:"0,053 m³",inv:"199842-3120-005",ue:"US 3120",cat:"Terre cuite architecturale",datation:"Antiquité tardive",nr:"96 restes",desc:"Tegulae et imbrices, une estampille partielle.",centre:"CRA Cesson-Sévigné",epi:6,travee:"E",tablette:5});const Bs=e=>e&&(e._title||e._id!=null)?e._title||i("no. {id}",{id:e._id}):e&&e.ct_id?`${e.ct_id} — ${e.mo_categorie}`:i("no record");function _i(){return new Date().toLocaleDateString(au)}function wi(e){return yi[e]?.label||e}function Wf(e,t){return e==="today"?_i():e==="free"?i("Entered text"):t?.[e]??""}const yt=3.7795,Nn=(e,t,n)=>Math.min(n,Math.max(t,e)),Fe=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Ze=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Fe(e,t)).replace(".",",");let Gf=0;const hl=()=>"e"+Date.now().toString(36)+(Gf++).toString(36),uu={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},cu={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},Sl={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},il={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function qt(e){return{id:hl(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...uu},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...cu}}}function el(e){const n=yi[e]?.kind||"text";let l;switch(n){case"barcode":l=qt("barcode"),Object.assign(l,{source:"ct_id",w:44,h:11}),l.style.size=5.5,l.style.font="plex-mono",l.style.align="center",l.style.padding=0;break;case"qr":l=qt("qr"),Object.assign(l,{source:"ct_id",w:14,h:14}),l.style.padding=0;break;case"line":l=qt("line"),Object.assign(l,{w:30,h:1});break;case"rect":l=qt("rect"),Object.assign(l,{w:24,h:12});break;case"free":l=qt("text"),Object.assign(l,{source:"free",text:i("Free text"),w:26,h:5});break;default:l=qt("text"),Object.assign(l,{source:e,w:e==="mo_description"?40:30,h:e==="mo_description"?10:5})}return l}function Fs(e,t=null){if(e.name)return e.name;if(e.type==="line")return i("Line");if(e.type==="image")return e.fileName?i("Image · {name}",{name:e.fileName}):i("Image · untitled");if(e.type==="rect")return i("Rectangle");const n=e.source==="free"?(e.text||i("Free text")).slice(0,24):t&&t[e.source]&&t[e.source].label||wi(e.source);return e.type==="barcode"?i("Barcode · {source}",{source:n}):e.type==="qr"?i("QR · {source}",{source:n}):n}function Jf(e){const t=qt(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...uu,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...cu,...e.shape||{}}}}const Qf={global:"national",group:"region",user:"personal"},du={national:"global",region:"group",personal:"user",file:"user"},Yf=Object.keys(du),xi=e=>du[e]||"user",fu=e=>Qf[e]||"personal",Xf=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,ki=["free","today","input"],gl=e=>typeof e=="string"&&Xf.test(e),pu=e=>typeof e=="string"&&!!yi[e]&&!ki.includes(e)&&!gl(e);function Yt(e){if(!e||typeof e!="object"||!e.label)throw new Error(i("Invalid template"));const t=e.schemaVersion===2,n=e.sheet||{},l=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},s=(e.elements||[]).map(Jf);for(const o of s)typeof o.source=="string"&&o.source.startsWith("t_")&&pu(o.source.slice(2))&&l[o.source]?.demo!==!1&&(!l[o.source]||l[o.source].template==="demo:"+o.source.slice(2))&&(delete l[o.source],o.source=o.source.slice(2)),[0,90,180,270].includes(o.rotation)||(o.rotation=0);return{schemaVersion:2,id:e.id||null,scope:Yf.includes(e.scope)?e.scope:t&&e.scope?fu(e.scope):null,group:e.group||null,name:e.name||i("Untitled template"),description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(o=>typeof o=="string"):[],fields:l,label:{...Sl,...e.label},elements:s,images:Array.isArray(e.images)?e.images.filter(o=>o&&o.id&&o.src):[],sheet:{...il,...n,custom:{...il.custom,...n.custom||{}},margins:{...il.margins,...n.margins||{}},gap:{...il.gap,...n.gap||{}}},origin:e.origin||null}}function Zf(e){const t=new Set;for(const n of e.elements||[])!n.source||ki.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function Ci(e){const t={},n=(e.elements||[]).map(l=>{const s=JSON.parse(JSON.stringify(l));for(const o of Object.keys(s))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(o)||delete s[o];if((s.type==="line"||s.type==="rect"||s.type==="image")&&(s.source=null),pu(s.source)){const o="t_"+s.source;t[o]={label:wi(s.source),group:"Démonstration",kind:"template",template:"demo:"+s.source},s.source=o}else s.source&&!ki.includes(s.source)&&e.fields?.[s.source]&&(t[s.source]=e.fields[s.source]);return s});return{schemaVersion:2,name:e.name||i("Untitled template"),description:e.description||"",table:e.table||"",types:e.types||[],scope:xi(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(l=>({...l})),origin:e.origin||null}}function Te(e,t,n,l,s,o={},a={}){const u=qt("text");return{...u,source:e,x:t,y:n,w:l,h:s,style:{...u.style,...o},...a}}const ep={idno:"ct_id",label:"op_nom",people:"op_responsable",place:"lo_emplacement"};function Vs({table:e="ca_objects",keys:t=ep,fields:n={}}={}){const l=[];t.idno&&l.push(Te(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&l.push(Te(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&l.push(Te(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const s=qt("rect");return Object.assign(s,{name:i("Background"),x:2,y:27.5,w:66,h:7.5}),Object.assign(s.shape,{fill:"#1b1f24",strokeWidth:0}),l.push(s),t.place&&l.push(Te(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Yt({table:e,name:i("Label 70 x 37"),label:{...Sl},fields:n,elements:l,sheet:JSON.parse(JSON.stringify(il))})}const es={set:{kind:"set",kindLabel:i("Set"),title:"",back:i("Back to the set"),records:[]},search:{kind:"search",kindLabel:i("Search"),title:"",back:i("Back to the results"),records:[]}},mu="labelstudio",hu=1,ro=typeof window<"u"&&window.parent!==window;function ts(e,t={}){if(ro)try{window.parent.postMessage({ns:mu,v:hu,type:e,...t},location.origin)}catch{}}let Xo=null;function Ca(e){Xo=e}async function Ml({refresh:e=!1,force:t=!1}={}){if(!t&&Xo&&await Xo()===!1)return!1;if(ro)return ts("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let l;try{l=!!window.opener&&window.opener.location.origin===location.origin}catch{l=!1}if(l)return window.close(),!0;const s=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=s,!0}function gu(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(ro?ts("navigate",{url:e}):location.href=e)}ro&&window.addEventListener("message",e=>{if(e.origin!==location.origin||e.source!==window.parent)return;const t=e.data;!t||t.ns!==mu||t.v!==hu||t.type==="close-request"&&Ml()});const Ye=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,fe=!!(Ye&&Ye.apiBase);class cl extends Error{constructor(t,n,l=0,s=null){super(n),this.code=t,this.status=l,this.details=s}}let Sa=!1;function Ao(){return Sa||(Sa=!0,ts("session-expired")),new cl("SESSION_EXPIRED",i("Your CollectiveAccess session has expired: please log in again."),401)}async function Ma(e,t,{query:n=null,body:l=null}={}){if(!fe)throw new cl("NOT_AVAILABLE",i("Plugin API unavailable (demo)."));let s=Ye.apiBase.replace(/\/$/,"")+"/"+t;if(n){const m=new URLSearchParams;for(const[p,k]of Object.entries(n))k!=null&&m.append(p,String(k));const f=m.toString();f&&(s+="?"+f)}const o={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(o["Content-Type"]="application/json",o["X-CSRF-Token"]=Ye.csrfToken||"");let a;try{a=await fetch(s,{method:e,headers:o,credentials:"same-origin",body:l===null?void 0:JSON.stringify(l)})}catch{throw new cl("NETWORK",i("The server is not responding."),0)}if(!(a.headers.get("Content-Type")||"").includes("application/json"))throw Ao();let d;try{d=await a.json()}catch{throw Ao()}if(!d||d.ok!==!0){const m=d&&d.error||{};throw m.code==="SESSION_EXPIRED"?Ao():new cl(m.code||"INTERNAL",m.message||i("Server error."),a.status,m.details||null)}return{data:d.data,meta:d.meta||null,status:a.status}}const He={get:(e,t)=>Ma("GET",e,{query:t}),post:(e,t)=>Ma("POST",e,{body:t||{}})};function tp(e,t={}){fe&&He.post("Log",{event:"client.error",data:{...t,message:String(e).slice(0,500)}}).catch(()=>{})}const vu=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`;function Ta(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}window.LabelStudioPrint||(window.qrcode||Ta(vu,"ls-qrcode"),Ta(bu,"ls-render"));const jt=window.LabelStudioPrint,np=le(!1),yu=le(0);let Pa=null;function _u(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function lp(e=_u()){if(Pa===e)return;Pa=e,jt.injectFontFaces(e,[]);const t=[];for(const n of Object.keys(jt.fontFaces))for(const l of Object.keys(jt.fontFaces[n].files))t.push({family:n,weight:parseInt(l,10),style:l.endsWith("i")?"italic":"normal"});jt.whenFontsReady(t,n=>{n&&console.warn("labelstudio: fonts",n.code,n.message),jt.clearCache(),np.value=!0,yu.value++},8e3)}function uo(e,t){const n=t.map((l,s)=>s);return Array.isArray(e.records)?e.records.filter(l=>l>=0&&l<t.length):n}function _n(e,t){return{...jt.layout({label:t},e),label:t}}function Si(e,t,n,l=200){const s=uo(t,n),o=jt.paginate({template:{label:e.label},sheet:t,records:s},{maxPages:l});for(const a of o)for(const u of a.cells)u.rec!==null&&(u.rec=s[u.rec]);return o}function wu(e,t,n){return jt.pageCount({template:e,sheet:t,records:uo(t,n)})}function xu(e,t,n){const l=e.perPage,s=uo(t,n).length;return!l||!s?0:t.fill==="page"?s*l-Math.min(Math.max(0,Math.round(t.start)||0),l):s*Math.max(1,Math.round(t.copies)||1)}const sp=`/*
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
`,op=e=>new Promise(t=>setTimeout(t,e));function ip(){return Ye&&Ye.settings&&Ye.settings.singlePageEngine||"server"}function ku(e){return fe?e<=1&&ip()==="browser"?"browser":"server":"browser"}async function ap(e,t=()=>{},n=null){let{data:l}=await He.post("Jobs",e);for(t(l);l.status==="queued"||l.status==="running";){if(n&&n.aborted)throw await He.post("JobCancel",{id:l.id}).catch(()=>{}),Object.assign(new Error(i("Printing cancelled.")),{code:"CANCELLED"});await op(1e3),l=(await He.get("Job",{id:l.id})).data,t(l)}if(l.status!=="done"){const s=l.error||{};throw Object.assign(new Error(s.message||i("The PDF could not be produced.")),{code:s.code||"ENGINE_FAILED",job:l})}return l}function Cu(e,t){const n=e.downloadUrl||Ye.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function rp(e,t){const n=Cu(e,t?"attachment":"inline");if(t){const s=document.createElement("a");return s.href=n,s.download=e.fileName||i("labels.pdf"),document.body.appendChild(s),s.click(),s.remove(),!0}const l=window.open(n,"_blank");if(!l||l.closed)return!1;try{l.opener=null}catch{}return!0}function up(e){return new Promise((t,n)=>{const l=document.createElement("iframe");l.setAttribute("aria-hidden","true"),l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(l);const s=l.contentWindow,o=l.contentDocument,a=new URL(_u(),location.href).href,u={v:1,inputs:{},today:_i(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:a},d=jt.paperSize(u.sheet);o.open(),o.write(`<!DOCTYPE html><html lang="${rs}"><head><meta charset="utf-8"><title></title></head><body></body></html>`),o.title=i("Labels"),o.close();const m=o.createElement("style");m.textContent=sp+`
@page { size: ${d.w}mm ${d.h}mm; margin: 0; }`,o.head.appendChild(m);for(const T of[vu,bu]){const L=o.createElement("script");L.textContent=T,o.head.appendChild(L)}const f=Date.now(),p=()=>{setTimeout(()=>l.remove(),1e3)},k=()=>{const T=s.LS_RESULT;if(!T&&Date.now()-f<3e4){setTimeout(k,50);return}if(!T||!T.ok){p(),n(Object.assign(new Error(T&&T.message||i("The labels could not be rendered.")),{code:T&&T.code||"RENDER"}));return}s.addEventListener("afterprint",p),s.focus(),s.print(),t({pages:T.pages,labels:T.labels})};s.LabelStudioPrint.run(u),k()})}async function Mi(e){const t=jt.pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?fe?"server":"browser":ku(t);if(n==="browser"){const a=Date.now(),u=await up({template:e.template,sheet:e.sheet,records:e.records.map(cp),inputs:e.inputs||{}});return fe&&He.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:u.labels,pages:u.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-a,device:e.device||"desktop"}}).catch(()=>{}),{...u,engine:n}}const l={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(a=>a._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?l.template=e.template:e.revision!=null&&(l.revision=e.revision);const s=await ap(l,e.onProgress),o=e.purpose==="preview"||rp(s,e.download);return{pages:s.pages,labels:s.labelsTotal,engine:n,job:s,blockedUrl:o?null:Cu(s,"inline")}}function cp(e){const t={};for(const[n,l]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=l);return{id:e?._id??null,type:e?._type??null,values:t}}const co=e=>({...JSON.parse(JSON.stringify(il)),...e});function ns(e,t,n,l,s,o,a={}){const u=el(e);return Object.assign(u,{source:t,x:n,y:l,w:s,h:o},a)}function Su(e,t,n,l,s,o={}){return Te("free",t,n,l,s,o,{text:e})}function dp(){const e=el("barcode");Object.assign(e,{x:2,y:25.5,w:46,h:9.5});const t=el("qr");Object.assign(t,{x:53,y:2,w:15,h:15});const n=el("line");return Object.assign(n,{x:2,y:17.6,w:66,h:.8}),n.shape.strokeWidth=.25,Yt({table:"ca_objects",name:"Contenant 70 × 37",label:{...Sl},elements:[Te("op_nom",2,2,49,4.6,{size:9,weight:700,fit:"shrinkLine"}),Te("op_commune",2,6.6,34,3.6,{size:7,fit:"nowrap"}),Te("op_dept",36,6.6,15,3.6,{size:7,align:"right"},{prefix:"Dép. "}),Te("op_code_oa",2,11.2,24,4.4,{size:8,weight:700},{prefix:"OA "}),Te("op_code_inrap",26,11.2,25,4.4,{size:8,weight:500,align:"right"}),t,n,Te("ct_type",2,19.2,46,3.6,{size:6.5,font:"plex-mono",fit:"nowrap"}),Te("ct_numero",49,19,19,6.2,{size:13,weight:800,align:"right",fit:"shrinkLine"}),e,Te("lo_centre",49,26,19,9,{size:5.5,align:"right",valign:"bottom",color:"#333333",lineHeight:1.2})],sheet:co({})})}function fp(){return Yt({name:"Sachet 21 × 38",label:{...Sl,width:21,height:38,safety:1},elements:[Te("op_code_oa",1,1,19,3.2,{size:6.5,weight:700,align:"center",fit:"shrinkLine"},{prefix:"OA "}),Te("mo_ue",1,4.3,19,3,{size:6,align:"center",fit:"shrinkLine"}),ns("qr","mo_inventaire",2.5,7.8,16,16),Te("mo_inventaire",1,24.4,19,3,{size:4.5,font:"plex-mono",align:"center",fit:"shrinkLine"}),Te("mo_categorie",1,27.8,19,3.6,{size:5.5,weight:700,align:"center",fit:"shrinkLine"}),Te("mo_datation",1,31.6,19,5.4,{size:4.5,align:"center",valign:"top",fit:"shrink",lineHeight:1.1})],sheet:co({margins:{top:15.5,bottom:15.5,left:0,right:0}})})}function Mu(){return Yt({name:"MED · Emplacement de palette 99,1 × 38,1",label:{...Sl,width:99.1,height:38.1,safety:2},elements:[Te("lo_centre",3,2.5,62,4.5,{size:7.5,weight:600,uppercase:!0,letterSpacing:.8,color:"#3a4049"}),Te("lo_emplacement",3,7.5,63,16,{size:20,weight:800,fit:"shrink",lineHeight:1.05}),ns("barcode","lo_emplacement",3,25.5,62,10),ns("qr","lo_emplacement",70,3,26,26),Su("Mettre à jour la fiche en cas de déplacement",68,30,29,6,{size:4.5,italic:!0,align:"center",color:"#555555",lineHeight:1.1})],sheet:co({margins:{top:15.15,bottom:15.15,left:4.65,right:4.65},gap:{h:2.5,v:0}})})}function pp(){const e=qt("rect");Object.assign(e,{x:0,y:0,w:105,h:23}),Object.assign(e.shape,{fill:"#1b1f24",strokeWidth:0});const t=el("line");Object.assign(t,{x:6,y:43,w:93,h:1}),t.shape.strokeWidth=.3;const n={color:"#ffffff"};return Yt({name:"MED · Palette A6 105 × 148",label:{...Sl,width:105,height:148,safety:4},elements:[e,Su("PALETTE · MOBILIER ARCHÉOLOGIQUE",6,4,93,5,{...n,size:7.5,weight:600,letterSpacing:1}),Te("op_nom",6,10,93,9,{...n,size:18,weight:700,fit:"shrinkLine"}),Te("op_commune",6,26,68,6,{size:12,fit:"shrinkLine"}),Te("op_dept",74,26,25,6,{size:12,align:"right"},{prefix:"Dép. "}),Te("op_code_oa",6,34,45,7,{size:14,weight:700},{prefix:"OA "}),Te("op_code_inrap",54,34,45,7,{size:14,weight:700,align:"right"}),t,Te("op_type",6,46,93,5,{size:9},{prefix:"Intervention : "}),Te("op_responsable",6,51.5,93,5,{size:9},{prefix:"Responsable : "}),Te("op_annee",6,57,45,5,{size:9},{prefix:"Année : "}),Te("ct_type",6,65,56,6,{size:10,font:"plex-mono",fit:"shrinkLine"}),Te("ct_poids",6,72,50,5,{size:9},{prefix:"Poids : "}),Te("ct_numero",58,62,41,16,{size:40,weight:800,align:"right",fit:"shrinkLine"}),ns("qr","ct_id",6,83,38,38),Te("lo_centre",48,85,51,6,{size:11,weight:700,fit:"shrinkLine"}),Te("lo_emplacement",48,92,51,6,{size:10}),Te("mo_categorie",48,100,51,11,{size:9,valign:"top"},{prefix:"Contenu : "}),ns("barcode","ct_id",6,126,93,17,{style:{...el("barcode").style,size:8}})],sheet:co({allowPaperChange:!0})})}function mp(){return[dp(),fp(),Mu(),pp()]}const Aa="labelstudio.library.v1",Tu="labelstudio.admin.v1",zn=fe?(Ye.user&&Ye.user.groups||[]).filter(e=>e.member!==!1):[],vl=zn.length===1?zn[0]:null,us=!fe||zn.length>0,hp=fe?vl?vl.name:i("My group"):"Méditerranée",bl=fe?vl?vl.code:"":"MED",Pu={group:i("My group"),groupBadge:i("Group"),groupHint:i("all members of the group"),all:i("Whole database"),allBadge:i("Whole database"),allHint:i("All users")},gp={group:"Ma région",groupBadge:"Région",groupHint:"tous les agents de la région",all:"National",allBadge:"National",allHint:"Toutes les régions"};function vp(){const e={},t=Ye&&Ye.scopeLabels||{};for(const n of Object.keys(Pu))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const it=fe?{...Pu,...vp()}:gp,qs=fe?vl?vl.name:"":hp,Au=qs?`${it.group} · ${qs}`:it.group,bp=qs?`${qs}${bl?` (${bl})`:""} — ${it.groupHint}`:it.groupHint.charAt(0).toUpperCase()+it.groupHint.slice(1),yp=us?`${it.groupBadge.toLowerCase()}, ${it.allBadge.toLowerCase()}`:it.allBadge.toLowerCase(),tl={national:{label:it.all,badge:it.allBadge,icon:"globe",shared:!0},region:{label:it.group,badge:it.groupBadge,icon:"pin",shared:!0},personal:{label:i("My templates"),badge:i("Personal"),icon:"user",shared:!1},file:{label:i("File"),badge:i("File"),icon:"file",shared:!1}},_p={async list(){try{const e=localStorage.getItem(Aa);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(Aa,JSON.stringify(e))}},Ms=_p,We=dt({ready:!1,items:[]}),al=dt({admin:localStorage.getItem(Tu)==="1"});Qe(()=>al.admin,e=>localStorage.setItem(Tu,e?"1":"0"));const Eo=()=>fe?Ye.rights||{}:{editTemplates:!0,manageShared:al.admin},kn=e=>e==="personal"?!!Eo().editTemplates:e==="region"?!!Eo().manageShared&&us:e==="national"?!!Eo().manageShared:!1;function fo(e){const t="s"+e.id,n=fu(e.scope),l=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},s=Yt({...l,scope:e.scope});return Object.assign(s,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:s}}function Ti(e,t=e.id){const n=We.items.findIndex(l=>l.id===t);n>=0?We.items.splice(n,1,e):We.items.push(e)}async function wp(e){const t=[];let n=0;for(;;){const{data:l,meta:s}=await He.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const o of l)try{t.push(fo(o))}catch{}if(n+=l.length,!l.length||!s||s.total==null||n>=s.total)break}return We.items=t,We.ready=!0,t}function Ts(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}const xp=["national","national","region","region"];async function kp(e=null){if(fe)return wp(e);let t=await Ms.list();if(t===null){const l=mp();t=l.map((a,u)=>(a.id="m"+hl(),Ts(a,xp[u]||"national")));const s=JSON.parse(JSON.stringify(l[0]));s.id="m"+hl(),s.name="Contenant 70 × 37 — sans QR code",s.elements=s.elements.filter(a=>a.type!=="qr");const o=s.elements.find(a=>a.source==="op_nom");o&&(o.w=66),t.push(Ts(s,"personal")),await Ms.writeAll(t)}let n=!1;return t=t.map(l=>{if(!String(l.name||"").startsWith("MED · Emplacement de tablette"))return l;n=!0;const s=Mu();return s.id=l.id,{...Ts(s,l.scope),updatedAt:Date.now()}}),n&&await Ms.writeAll(t),We.items=t.map(l=>{try{const s=l.scope||"personal";return{...l,scope:s,template:Yt({...l.template,id:l.id,name:l.name,scope:s})}}catch{return null}}).filter(Boolean),We.ready=!0,We.items}const Pi=()=>fe?Promise.resolve():Ms.writeAll(We.items),lt=e=>We.items.find(t=>t.id===e)||null,St=e=>We.items.filter(t=>t.scope===e);async function cs(e,t,n=null,l=null){if(!kn(t))throw new Error(i("Saving is not allowed in this space"));if(fe){const a=e.id?lt(e.id):null,u=a&&a.scope===t,d={id:u?a.serverId:null,scope:xi(t),template:Ci({...e,scope:t})};u&&(d.revision=l??a.revision),t==="region"&&(d.groupId=n??(u?a.group?.id:null)??zn[0]?.id??null);const{data:m}=await He.post("TemplateSave",d),f=fo(m);return Ti(f,u?a.id:f.id),e.id=f.id,e.scope=t,f}(!e.id||e.scope!==t||!lt(e.id))&&(e.id="m"+hl()),e.scope=t;const s=Ts(e,t),o=We.items.findIndex(a=>a.id===e.id);return o>=0?We.items.splice(o,1,s):We.items.push(s),await Pi(),s}async function Eu(e,t,n=null){const l=lt(e);if(!(!l||!kn(l.scope))){if(fe){const{data:s}=await He.post("TemplateSave",{id:l.serverId,revision:n??l.revision,scope:xi(l.scope),groupId:l.group?.id??null,template:Ci({...l.template,name:t})});Ti(fo(s),e);return}l.name=t,l.template.name=t,l.updatedAt=Date.now(),await Pi()}}async function Cp(e){const t=lt(e);if(!t)return null;if(fe){const{data:l}=await He.post("TemplateDuplicate",{id:t.serverId,name:yl(i("{name} (copy)",{name:t.name}))}),s=fo(l);return Ti(s),s}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=yl(i("{name} (copy)",{name:t.name})),cs(n,"personal")}async function Sp(e){const t=lt(e);!t||!kn(t.scope)||(fe&&await He.post("TemplateDelete",{id:t.serverId,revision:t.revision}),We.items=We.items.filter(n=>n.id!==e),await Pi())}function yl(e){const t=new Set(We.items.map(l=>l.name));if(!t.has(e))return e;let n=2;for(;t.has(`${e} (${n})`);)n++;return`${e} (${n})`}async function Ai(e){if(!e)throw new Error(i("No file."));if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(i("“{file}” is not a JSON file. Choose a template exported from the editor (.json).",{file:e.name}));if(e.size>5*1024*1024)throw new Error(i("File too large (5 MB maximum)."));let t;try{t=JSON.parse(await e.text())}catch{throw new Error(i("“{file}” cannot be read: its content is not valid JSON.",{file:e.name}))}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(i("“{file}” is not a label template: label format or list of elements missing.",{file:e.name}));const l=Yt(t);return l.id=null,l.scope="file",l}const Mp={record:{kindLabel:i("Record"),back:i("Back to the record")},ids:{kindLabel:i("Selection"),back:i("Back to the results")},set:{kindLabel:i("Set"),back:i("Back to the set")},find:{kindLabel:i("Search"),back:i("Back to the results")}},de=dt({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:i("Close"),title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0,recordsError:null});function Ea(e){Object.assign(de,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||Ye.returnUrl||null,...Mp[e.kind]})}async function Tp(){if(!fe)return;const e=Ye.context||{};try{if(e.sel)Ea((await He.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:Ye.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),Ea((await He.post("Selection",t)).data);const n=new URL(location.href);for(const l of["ctx","id","set_id","find_type"])n.searchParams.delete(l);n.searchParams.set("sel",de.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(de,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:i("Close")})}catch(t){de.error=t}de.ready=!0}function Pp(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function $u(e){const t=e&&e.id?lt(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([l])=>gl(l)&&!String(e.fields[l].template||"").startsWith("demo:")).map(([l,s])=>({key:l,definition:s}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function Lu(e,t,n,l){const s=Ye.limits&&Ye.limits.recordsPerRequest||1e3,o=[];let a={},u=0;for(let d=0;d<t.length;d+=s){const{data:m}=await He.post("Records",{table:e,ids:t.slice(d,d+s),...n});for(const f of m.records)o.push(Pp(f));a={...a,...m.fieldErrors||{}},u+=(m.missing||[]).length+(m.denied||[]).length,l&&l(Math.min(t.length,d+s))}return{records:o,errors:a,missing:u}}let Pn=null;async function js(e){if(!fe||!e||!de.ids.length)return;const{key:t,body:n}=$u(e);if(de.recordsKey===t)return;if(Pn&&Pn.key===t)return Pn.p;de.loading=!0,de.progress=0,de.recordsError=null;const l={key:t,p:null};return Pn=l,l.p=(async()=>{try{if(!n.templateId&&!n.fields.length)de.records=de.ids.map(s=>({_id:s,_type:null,_title:""}));else{const s=await Lu(de.table,de.ids,n,o=>{de.progress=o});if(Pn!==l)return;de.records=s.records,de.fieldErrors=s.errors,de.missing=s.missing}de.recordsKey=t}catch(s){Pn===l&&(de.records=[],de.recordsKey=null,de.recordsError=s)}finally{Pn===l&&(de.loading=!1,Pn=null)}})(),l.p}const bs=dt({});function Ap(e){if(!fe||!e||!de.ids.length)return null;const{key:t,body:n}=$u(e);return t in bs||(bs[t]=null,(n.templateId||n.fields.length)&&Lu(de.table,de.ids.slice(0,1),n).then(l=>{bs[t]=l.records[0]||null}).catch(()=>{})),bs[t]}const Ep=ao.find(e=>e.id==="au"),$a=["flag","box","shapes","pin","layers"],Mt=dt({table:null,type:null,fields:[],loading:!1,error:null});async function zu(e,t=null){if(!(!fe||!e)&&!(Mt.table===e&&Mt.type===t&&Mt.fields.length)){Mt.loading=!0;try{const{data:n}=await He.get("Fields",{table:e,type:t||null,mode:"editor"});Object.assign(Mt,{table:e,type:t,fields:n.fields.filter(l=>l.enabled!==!1),error:null})}catch(n){Mt.error=n}finally{Mt.loading=!1}}}const Ps=U(()=>{if(!fe)return ao;const e=new Map;for(const n of[...Mt.fields].sort((l,s)=>l.rank-s.rank)){const l=n.group||i("Record");e.has(l)||e.set(l,[]),e.get(l).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,l],s)=>({id:"g"+s,label:n,icon:$a[s%$a.length],fields:l})),Ep]});function Ei(e){const t=Mt.fields.find(l=>l.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const Ru="labelstudio.template.v1",Iu="labelstudio.ui.v1",Ou="labelstudio.template.origin.v1",Zo=fe?{user:Ye.user?.id??null,instance:Ye.apiBase}:{user:null,instance:"demo"},Et=dt({id:null,serverId:null,revision:null});function Du(){try{localStorage.setItem(Ou,JSON.stringify({...Zo,id:Et.id,serverId:Et.serverId,revision:Et.revision}))}catch(e){console.warn(e)}}function nl(e){Object.assign(Et,e?{id:e.id,serverId:e.serverId??null,revision:e.revision??null}:{id:null,serverId:null,revision:null}),Du()}function $p(){try{const e=JSON.parse(localStorage.getItem(Ou)||"null");return e&&typeof e=="object"?e:null}catch{return null}}function $i(e){e.id=null,e.scope!=="file"&&(e.scope=null)}let Nu=!1;function Lp(){try{const e=localStorage.getItem(Ru),t=$p(),n=t&&(t.user!==Zo.user||t.instance!==Zo.instance);if(e&&!n){const l=Yt(JSON.parse(e));return l.id&&t&&t.id===l.id?Object.assign(Et,{id:t.id,serverId:t.serverId??null,revision:t.revision??null}):$i(l),l}}catch(e){console.warn("Unreadable local template, default template loaded",e)}return Nu=!0,fe?Vs({table:de.table||"ca_objects",keys:{}}):Vs()}async function Bu(e){if(!fe)return Vs();const t=e||"ca_objects";await zu(t,null);const n=Mt.table===t?Mt.fields:[],l=u=>n.some(d=>d.key===u),s=(...u)=>u.find(l)||null,o={idno:s(t+".idno",t+".idno_stub"),label:s(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:s("t_ca_entities_preferred_labels"),place:s("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},a={};for(const u of Object.values(o))u&&(a[u]=Ei(u));return Vs({table:t,keys:o,fields:a})}function zp(){try{return JSON.parse(localStorage.getItem(Iu)||"{}")}catch{return{}}}const ys=zp(),w=dt({template:Lp(),ui:{view:ys.view==="sheet"?"sheet":"label",mode:ys.mode==="fields"?"fields":"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1,...ys.grid||{}},smartGuides:ys.smartGuides??!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null,toast:null}}),La=20,Rp=10,Je=dt(fe?[{}]:[...es.set.records,...es.search.records]);if(fe){let e=0;if(Qe(()=>JSON.stringify([de.ready,w.template.fields,w.template.table,de.table,de.ids.slice(0,La)]),async()=>{if(!de.ready)return;const t=++e,n=de.ids.slice(0,La),l=Object.entries(w.template.fields||{}).filter(([o,a])=>gl(o)&&!String(a.template||"").startsWith("demo:")).map(([o,a])=>({key:o,definition:a})),s=n.length?de.table:w.template.table||de.table||"ca_objects";try{const{data:o}=await He.post("Records",{table:s,...n.length?{ids:n}:{sample:Rp},fields:l});if(t!==e)return;const a=o.records.map(u=>({...u.values,_id:u.id,_type:u.type,_title:u.title}));Je.splice(0,Je.length,...a.length?a:[{}])}catch{t===e&&Je.splice(0,Je.length,...n.length?n.map(o=>({_id:o})):[{}])}w.ui.record>=Je.length&&(w.ui.record=0)},{immediate:!0}),Qe(()=>w.template.table||de.table,t=>zu(t,w.template.types?.[0]||null),{immediate:!0}),Nu){const t=JSON.stringify(w.template),n=Qe(()=>Mt.fields.length,async l=>{if(!l)return;n();const s=await Bu(Mt.table);JSON.stringify(w.template)===t&&xl(s,{asNew:!0})})}}const $n={fit:null,actual:null,zoomIn:null,zoomOut:null};Qe(()=>[w.ui.view,w.ui.mode,w.ui.grid,w.ui.smartGuides,w.ui.panelOpen],()=>{const{view:e,mode:t,grid:n,smartGuides:l,panelOpen:s}=w.ui;localStorage.setItem(Iu,JSON.stringify({view:e,mode:t,grid:n,smartGuides:l,panelOpen:s}))},{deep:!0});const Rn=[],_l=[],Us=dt({canUndo:!1,canRedo:!1});let Wt=JSON.stringify(w.template),Hl=0,wl=null;function po(e){try{localStorage.setItem(Ru,e),w.ui.savedAt=Date.now()}catch(t){console.warn(t)}Du()}function Li(){Us.canUndo=Rn.length>0,Us.canRedo=_l.length>0}function ds(){clearTimeout(wl),wl=null;const e=JSON.stringify(w.template);e!==Wt&&(Rn.push(Wt),Rn.length>200&&Rn.shift(),_l.length=0,Wt=e,po(e),Li())}Qe(()=>w.template,()=>{Hl||(clearTimeout(wl),wl=setTimeout(ds,300))},{deep:!0});function ei(){Hl++}function Fu(){Hl=Math.max(0,Hl-1),Hl||ds()}function Vu(){clearTimeout(wl),wl=null,Rn.length=0,_l.length=0,Wt=JSON.stringify(w.template),po(Wt),Li()}function qu(e){w.template=JSON.parse(e),po(e);const t=new Set(w.template.elements.map(n=>n.id));w.ui.selected=w.ui.selected.filter(n=>t.has(n)),Li()}function ti(){ds(),Rn.length&&(_l.push(Wt),Wt=Rn.pop(),qu(Wt))}function Hs(){ds(),_l.length&&(Rn.push(Wt),Wt=_l.pop(),qu(Wt))}const Ot=U(()=>w.template.elements.filter(e=>w.ui.selected.includes(e.id)));function ju(e){const t=w.ui.selected;w.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function Ip(){w.ui.selected=w.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Ks(e){if(!e.length)return null;const t=Math.min(...e.map(o=>o.x)),n=Math.min(...e.map(o=>o.y)),l=Math.max(...e.map(o=>o.x+o.w)),s=Math.max(...e.map(o=>o.y+o.h));return{x:t,y:n,w:l-t,h:s-n}}function Uu(e,t,n){const l=w.template.label,s=el(e);if(fe){const m=w.template.table||de.table||"ca_objects";if((s.type==="barcode"||s.type==="qr")&&!gl(s.source)&&(s.source=m+".idno"),gl(s.source)&&!w.template.fields[s.source]){const f=Ei(s.source)||(s.source===m+".idno"?{label:i("Number"),group:i("Record"),kind:"bundle",bundle:s.source}:null);f&&(w.template.fields[s.source]=f)}}s.w=Math.min(s.w,Math.max(1,l.width-2*l.safety)),s.h=Math.min(s.h,Math.max(.5,l.height-2*l.safety)),s.type==="qr"&&(s.w=s.h=Math.min(s.w,s.h));const o=t??l.width/2,a=n??l.height/2;let u=o-s.w/2,d=a-s.h/2;if(w.ui.grid.snap){const m=w.ui.grid.step;u=Math.round(u/m)*m,d=Math.round(d/m)*m}return s.x=Fe(Nn(u,0,Math.max(0,l.width-s.w))),s.y=Fe(Nn(d,0,Math.max(0,l.height-s.h))),w.template.elements.push(s),w.ui.selected=[s.id],w.ui.panelTab="element",s}const Op=200*1024;function Dp({name:e,src:t,width:n,height:l}){w.template.images||(w.template.images=[]);const s={id:hl(),name:e,src:t,width:n,height:l};return w.template.images.push(s),s}function Np(e){w.template.images=(w.template.images||[]).filter(t=>t.id!==e),w.template.elements=w.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function Bp(e){return(w.template.images||[]).find(t=>t.id===e)||null}function Hu(e,t,n){const l=Bp(e);if(!l)return null;const s=w.template.label,o=qt("image"),a=Math.max(1,s.width-2*s.safety),u=Math.max(1,s.height-2*s.safety),d=l.width&&l.height?l.width/l.height:1;let m=Math.min(25,a),f=m/d;f>u&&(f=u,m=f*d),Object.assign(o,{imageId:e,fileName:l.name,fit:"contain",w:Fe(m),h:Fe(f)}),o.style.padding=0;const p=t??s.width/2,k=n??s.height/2;return o.x=Fe(Nn(p-m/2,0,Math.max(0,s.width-m))),o.y=Fe(Nn(k-f/2,0,Math.max(0,s.height-f))),w.template.elements.push(o),w.ui.selected=[o.id],o}function Dl(){const e=new Set(w.ui.selected);w.template.elements=w.template.elements.filter(t=>!e.has(t.id)||t.locked),w.ui.selected=[]}function Nl(){const e=Ot.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=hl(),n.x=Fe(t.x+2),n.y=Fe(t.y+2),n.locked=!1,n});e.length&&(w.template.elements.push(...e),w.ui.selected=e.map(t=>t.id))}function Fp(e,t){for(const n of Ot.value)n.locked||(n.x=Fe(n.x+e),n.y=Fe(n.y+t))}function za(e){const t=Ot.value.filter(s=>!s.locked);if(!t.length)return;const n=w.template.label,l=t.length>1?Ks(t):{x:0,y:0,w:n.width,h:n.height};for(const s of t)e==="left"&&(s.x=l.x),e==="hcenter"&&(s.x=l.x+(l.w-s.w)/2),e==="right"&&(s.x=l.x+l.w-s.w),e==="top"&&(s.y=l.y),e==="vcenter"&&(s.y=l.y+(l.h-s.h)/2),e==="bottom"&&(s.y=l.y+l.h-s.h),s.x=Fe(s.x),s.y=Fe(s.y)}function Ra(e){const t=Ot.value.filter(f=>!f.locked);if(t.length<3)return;const n=e==="x"?"x":"y",l=e==="x"?"w":"h",s=[...t].sort((f,p)=>f[n]-p[n]),o=s[0],a=s[s.length-1],u=s.reduce((f,p)=>f+p[l],0),d=(a[n]+a[l]-o[n]-u)/(s.length-1);let m=o[n];for(const f of s)f[n]=Fe(m),m+=f[l]+d}function Ia(e){const t=w.template.elements,n=new Set(w.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const s=t.filter(a=>n.has(a.id)),o=t.filter(a=>!n.has(a.id));w.template.elements=e==="front"?[...o,...s]:[...s,...o];return}const l=[...t];if(e==="up")for(let s=l.length-2;s>=0;s--)n.has(l[s].id)&&!n.has(l[s+1].id)&&([l[s],l[s+1]]=[l[s+1],l[s]]);else for(let s=1;s<l.length;s++)n.has(l[s].id)&&!n.has(l[s-1].id)&&([l[s],l[s-1]]=[l[s-1],l[s]]);w.template.elements=l}function Vp(e,t){const n=[...w.template.elements],[l]=n.splice(e,1);n.splice(t,0,l),w.template.elements=n}function Ke(e,t="info",n=null){w.ui.toast={msg:e,kind:t,t:Date.now(),link:n};const l=w.ui.toast.t;setTimeout(()=>{w.ui.toast?.t===l&&(w.ui.toast=null)},n?12e3:3200)}async function Ku(e=null){const t=await Bu(e||w.template.table||de.table||"ca_objects");xl(t,{asNew:!0})}function qp(){const e=JSON.stringify(Ci(w.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),l=(w.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=l?i("label-{slug}.json",{slug:l}):i("label-template.json"),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),Ke(i("Template exported"))}function jp(e){const t=Yt(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",xl(t,{asNew:!0}),Ke(i("Template “{name}” loaded from the file",{name:t.name}))}function Oa(e,t){const n=w.template.label;n.width=Fe(e),n.height=Fe(t)}async function ls(){if(!w.ui.printing){ds(),w.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(w.template)),t=await Mi({template:e,templateId:null,sheet:e.sheet,records:Je,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.blockedUrl?Ke(i("The browser blocked the new tab."),"error",{href:t.blockedUrl,label:i("Open the PDF")}):t.engine==="server"&&Ke(i("Test sheet ready: {labels} label(s), {pages} page(s)",{labels:t.labels,pages:t.pages}))}catch(e){console.error(e),Ke(e.message||i("Printing the test sheet failed"),"error")}finally{w.ui.printing=!1}}}function Cn(e){return Array.isArray(e)?"["+e.map(Cn).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+Cn(e[t])).join(",")+"}":JSON.stringify(e??null)}const Bn=le(null),ni=U(()=>Bn.value===null||Cn(w.template)!==Bn.value),zi=U(()=>!!w.template.id&&Et.id===w.template.id&&!!lt(w.template.id)&&kn(w.template.scope));async function Up(e=null){await kp(e);const t=w.template.id?lt(w.template.id):null;t&&Et.id===t.id&&(!fe||Et.serverId===t.serverId&&Et.revision!=null)?Bn.value=Cn(t.template):w.template.id&&($i(w.template),nl(null))}function xl(e,{asNew:t=!1}={}){w.template=Yt(JSON.parse(JSON.stringify(e))),w.ui.selected=[],Bn.value=t?null:Cn(w.template),nl(!t&&w.template.id?lt(w.template.id):null),Vu()}async function Hp(){if(!zi.value)return!1;const e=await cs(w.template,w.template.scope,null,Et.revision);return Bn.value=Cn(e.template),nl(e),po(JSON.stringify(w.template)),Ke(i("Template “{name}” saved",{name:w.template.name})),!0}async function Kp(e,t,n=null){const l={...w.template,name:e,id:null},s=await cs(l,t,n);w.template.name=e,w.template.id=s.id,w.template.scope=t,Bn.value=Cn(s.template),nl(s),Vu(),Ke(i("Template “{name}” saved",{name:e}))}async function Wp(e){if(zi.value){const t=w.template.id;await Eu(t,e,Et.revision),w.template.name=e;const n=lt(t);n&&(Bn.value=Cn(n.template)),nl(n);return}w.template.name=e}async function Gp(e,t){const n=lt(e),l=!!n&&w.template.id===e&&Et.id===e&&Et.revision===(n.revision??null);await Eu(e,t);const s=lt(e);!l||!s||s.name!==t||(w.template.name=t,Bn.value=Cn(s.template),nl(s))}async function Wu(e){await Sp(e),!(w.template.id!==e||lt(e))&&($i(w.template),nl(null))}const Gu=/SM-X30\d/i;function Jp(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}const $o=new URLSearchParams(location.search).get("appareil"),Lo=Jp("comodo_appareil");function Qp(){return $o==="tablette"||$o==="ordinateur"?{tablet:$o==="tablette",source:"parameter"}:Lo==="tablette"||Lo==="ordinateur"?{tablet:Lo==="tablette",source:"cookie"}:Gu.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const kl=dt(Qp());!kl.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{Gu.test(e.model||"")&&Object.assign(kl,{tablet:!0,source:"client hint"})}).catch(()=>{});const Yp=new URLSearchParams(location.search),zo=Yp.get("from"),qe=dt({name:"editor",templateId:null}),mo=dt({from:es[zo]?zo:"set",fromUrl:!!es[zo]}),Da={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Ju={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},Zt=fe?window.LABELSTUDIO_BOOT:null,Nt=dt({schema:Zt?Zt.schema&&Zt.schema.state||"error":"ok",engine:Zt?Zt.engine&&Zt.engine.state||"missing":"ok",rights:Zt?Zt.rights||{}:{print:!0,editTemplates:!0,manageShared:!0,configure:!0}}),ol=()=>!kl.tablet&&Nt.schema!=="newer"&&!!(Nt.rights.editTemplates||Nt.rights.manageShared);function _s(e,t){qe.name=e,qe.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Ju[e]}`),t&&setTimeout(()=>Ke(t),0)}function Ri(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),l=fe?Zt.route&&Da[Zt.route]||"print":mo.fromUrl||kl.tablet?"print":"editor";if(qe.name=Da[t]||l,qe.templateId=n||null,["absent","error","outdated"].includes(Nt.schema)||qe.name!=="install"&&qe.name!=="config"&&Nt.engine!=="ok"){qe.name!=="install"&&_s("install");return}if(qe.name==="config"&&!Nt.rights.configure)return _s("print",i("Configuration is reserved for labelStudio administrators"));if(kl.tablet&&(qe.name==="editor"||qe.name==="config"))return _s("print",i("Templates can only be edited on a computer"));if(qe.name==="editor"&&!ol())return _s("print",i("You are not allowed to edit templates"))}Ri();window.addEventListener("hashchange",Ri);function ln(e,t=null){const n="#/"+(Ju[e]||"imprimer")+(t?"/"+t:"");location.hash===n?Ri():location.hash=n}const Qu=()=>fe?de:es[mo.from];function Xp(e){mo.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const ws=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:i("38 × 99.1 mm"),w:38,h:99.1},{id:"63x38",label:i("63.5 × 38.1 mm"),w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:i("99.1 × 38.1 mm"),w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],Ii=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],Ro=10,Io=420,Zp=10,Oo=new Set;function em(e,t){return(e&&(e instanceof cl||e.constructor===Error)&&typeof e.message=="string"?e.message:"")||t}function tm(e){const t=String(e.stack||"").split(`
`).map(n=>n.trim()).filter(Boolean);return t.length&&(t[0]===e.name||t[0].startsWith(e.name+":"))&&t.shift(),t.filter(n=>/^at\s|@/.test(n)).slice(0,2).join(" | ")}function nm(e){if(!(e instanceof Error))return"Non-error value: "+typeof e;const t=tm(e),n=e instanceof SyntaxError?"(message withheld)":String(e.message).slice(0,200);return`${e.name}: ${n}${t?" @ "+t:""}`}function lm(e,t){if(e instanceof cl||e?.job)return;const n=nm(e),l=t+"|"+n;Oo.has(l)||Oo.size>=Zp||(Oo.add(l),tp(n,{where:String(t||"").slice(0,200)}))}function _t(e,t=i("Something went wrong."),n=""){console.error(e),Ke(em(e,t),"error"),lm(e,n)}function sm(e){const t=i("An unexpected error occurred. If it happens again, reload the page.");e.config.errorHandler=(n,l,s)=>{const o=l?.$options?.__name||l?.$options?.name||"app";_t(n,t,`vue:${o}:${s}`)},window.addEventListener("unhandledrejection",n=>{n.preventDefault(),_t(n.reason,t,"unhandledrejection")})}const Re=(e,t)=>{const n=e.__vccOpts||e;for(const[l,s]of t)n[l]=s;return n},om=["width","height","stroke-width"],im=["d"],am={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},l=U(()=>n[t.name]||n.info);return(s,o)=>(v(),_("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(v(!0),_(re,null,_e(l.value,(a,u)=>(v(),_("path",{key:u,d:a},null,8,im))),128))],8,om))}},O=Re(am,[["__scopeId","data-v-481046cf"]]),Ll=new Map,rm={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:null},fields:{type:Object,default:null}},setup(e){const t=e;lp();const n=le(null),l=U(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||w.template?.images||[]).map(f=>f.id+":"+(f.src||"").length),yu.value]));function s(){const f=t.images||w.template?.images||[],p={label:t.label,elements:t.elements,images:f},k=t.fields||w.template?.fields||null;return jt.renderLabel(p,t.record,{mode:t.mode==="fields"?"fields":"filled",today:_i(),cut:t.cut,editor:!0,fieldLabel:T=>k&&k[T]&&k[T].label||wi(T)})}function o(f){let p=Ll.get(f);return p||(p=s(),Ll.set(f,p),Ll.size>300&&Ll.delete(Ll.keys().next().value)),p.cloneNode(!0)}let a=0,u=null;function d(){if(u=null,a=Date.now(),!n.value)return;const f=o(l.value);n.value.replaceChildren(f)}function m(){if(u)return;const f=Math.max(0,100-(Date.now()-a));f===0?d():u=setTimeout(d,f)}return Qe(l,m),zt(d),Ft(()=>clearTimeout(u)),(f,p)=>(v(),_("div",{ref_key:"host",ref:n,class:"lbl",style:De({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},ho=Re(rm,[["__scopeId","data-v-01a3c898"]]),um={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=U(()=>t.template.label),l=U(()=>fe?Ap(t.template):t.record),s=U(()=>Math.min(t.maxW/(n.value.width*yt),t.maxH/(n.value.height*yt),4));return(o,a)=>(v(),_("div",{class:"thumb",style:De({width:n.value.width*r(yt)*s.value+"px",height:n.value.height*r(yt)*s.value+"px",borderRadius:n.value.radius*r(yt)*s.value+"px"})},[c("div",{class:"inner",style:De({transform:`scale(${s.value})`})},[b(ho,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:l.value},null,8,["label","elements","images","fields","record"])],4)],4))}},ss=Re(um,[["__scopeId","data-v-2033e507"]]),cm={class:"pcap"},dm=["title","onClick"],fm={key:0,class:"more"},pm={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const l=e,s=n,o=le(null),a=le(800);let u;zt(()=>{u=new ResizeObserver(([Y])=>{a.value=Y.contentRect.width}),u.observe(o.value)}),Ft(()=>u?.disconnect());const d=U(()=>l.template.label),m=U(()=>_n(l.sheet,d.value)),f=U(()=>Si(m.value,l.sheet,l.records)),p=U(()=>m.value.paper),k=le(window.innerHeight),T=()=>{k.value=window.innerHeight};window.addEventListener("resize",T),Ft(()=>window.removeEventListener("resize",T));const L=U(()=>Math.min((a.value-8)/(p.value.w*yt),(k.value-l.reserve)/(p.value.h*yt),1.1)),j=Y=>Y+"mm";return t({pages:f,layout:m}),(Y,D)=>(v(),_("div",{ref_key:"box",ref:o,class:"pages"},[(v(!0),_(re,null,_e(f.value.slice(0,e.maxPages),(E,z)=>(v(),_("div",{key:z,class:"pwrap"},[c("div",cm,h(r(Ue)("Sheet {i} of {total} · {n} label","Sheet {i} of {total} · {n} labels",E.count,{i:z+1,total:f.value.length})),1),c("div",{class:"page",style:De({width:p.value.w*r(yt)*L.value+"px",height:p.value.h*r(yt)*L.value+"px"})},[c("div",{class:"scaled",style:De({transform:`scale(${L.value})`,width:j(p.value.w),height:j(p.value.h)})},[(v(!0),_(re,null,_e(E.cells,H=>(v(),_("div",{key:H.index,class:ve(["cell",{used:H.used,blank:!H.used&&H.rec===null,out:H.out,pick:e.pickable&&z===0}]),style:De({left:j(H.x),top:j(H.y),width:j(d.value.width),height:j(d.value.height),borderRadius:j(d.value.radius)}),title:e.pickable&&z===0?r(i)("Start printing at this cell"):"",onClick:Q=>e.pickable&&z===0&&s("start",H.index)},[H.rec!==null?(v(),ze(ho,{key:0,label:d.value,elements:e.template.elements,images:e.template.images,record:e.records[H.rec],cut:d.value.showCut},null,8,["label","elements","images","record","cut"])):q("",!0)],14,dm))),128))],4)],4)]))),128)),f.value.length>e.maxPages?(v(),_("p",fm,h(r(Ue)("+ {n} sheet not shown, included in the print job.","+ {n} sheets not shown, included in the print job.",f.value.length-e.maxPages)),1)):q("",!0)],512))}},Yu=Re(pm,[["__scopeId","data-v-3fa1a1ac"]]),mm={class:"tablet"},hm={class:"ctxbar"},gm={class:"kind"},vm={class:"ctitle"},bm={class:"ccount"},ym={class:"body"},_m={class:"choose"},wm={class:"tabs",role:"tablist"},xm=["aria-selected","onClick"],km={key:0,class:"models"},Cm={key:0,class:"gtitle"},Sm={key:0,class:"muted"},Mm=["onClick"],Tm={class:"mthumb"},Pm={class:"mtxt"},Am={class:"mname"},Em={class:"msub"},$m={class:"radio","aria-hidden":"true"},Lm={key:1,class:"empty"},zm={key:1,class:"file"},Rm={key:0,class:"err"},Im={class:"mthumb"},Om={class:"mtxt"},Dm={class:"mname"},Nm={class:"msub"},Bm={key:2,class:"fbtns"},Fm={key:2,class:"settings"},Vm={class:"set"},qm={class:"slabel"},jm={class:"stepper"},Um=["disabled","aria-label"],Hm=["disabled","aria-label"],Km={key:0,class:"set"},Wm={class:"slabel"},Gm={class:"seg"},Jm=["onClick"],Qm=["aria-checked"],Ym={class:"slabel"},Xm={key:1,class:"set"},Zm={class:"slabel"},eh={class:"stepper"},th=["disabled","aria-label"],nh=["disabled","aria-label"],lh={key:2,class:"hint"},sh={class:"preview"},oh={key:0,class:"err"},ih={class:"grow"},ah={key:1,class:"err"},rh={class:"grow"},uh=["href"],ch={class:"pinfo"},dh={key:3,class:"empty big"},fh={class:"action"},ph={key:0,class:"summary"},mh=["disabled"],Na="labelstudio.print.last",hh={__name:"TabletScreen",setup(e){const t=U(()=>Qu()),n=U(()=>t.value.records),l=ue=>Ue("{n} label","{n} labels",ue),s=ue=>Ue("{n} page","{n} pages",ue),o=ue=>Ue("{n} sheet","{n} sheets",ue),a=ue=>t.value.kind==="set"?Ue("{n} record","{n} records",ue):Ue("{n} result","{n} results",ue),u=[{id:"shared",icon:"users",label:i("Shared")},{id:"personal",icon:"user",label:i("My templates")},{id:"file",icon:"fileUp",label:i("File")}],d=le("shared"),m=le(null),f=le(null),p=le(!1),k=U(()=>(p.value?f.value:lt(m.value)?.template)||null),T=U(()=>p.value?"file":lt(m.value)?.scope);Qe(k,ue=>{ue&&js(ue)},{immediate:!0});const L=U(()=>{const ue=k.value?.types;return fe&&ue?.length?n.value.filter(ye=>ue.includes(ye._type)):n.value}),j=U(()=>d.value==="shared"?[...us||St("region").length?[{id:"region",title:Au,items:St("region")}]:[],{id:"national",title:it.all,items:St("national")}]:[{id:"personal",title:"",items:St("personal")}]);function Y(ue){m.value=ue,p.value=!1,localStorage.setItem(Na,ue)}function D(){const ye=[qe.templateId,localStorage.getItem(Na)].find(F=>F&&lt(F))||St("region")[0]?.id||St("national")[0]?.id||We.items[0]?.id;ye&&(m.value=ye,lt(ye)?.scope==="personal"&&(d.value="personal"))}zt(()=>{We.ready&&D()}),Qe(()=>We.ready,ue=>{ue&&!m.value&&D()});const E=ue=>i("{w} × {h} mm · {n} per {paper} sheet",{w:Ze(ue.label.width,1),h:Ze(ue.label.height,1),n:_n(ue.sheet,ue.label).perPage,paper:ue.sheet.paper}),z=le(null),H=le("");async function Q(ue){const ye=ue.target.files?.[0];if(ue.target.value="",H.value="",!!ye)try{f.value=await Ai(ye)}catch(F){f.value=null,H.value=F.message}}function x(){p.value=!0}async function g(){const ue=JSON.parse(JSON.stringify(f.value));ue.id=null,ue.name=yl(ue.name);let ye;try{ye=await cs(ue,"personal")}catch(F){_t(F,i("The template could not be saved."),"TabletScreen.saveFile");return}Ke(i("“{name}” saved to My templates",{name:ue.name})),f.value=null,d.value="personal",Y(ye.id)}const S=le(1),C=le(!1),P=le(0),X=le(null),B=le(null);Qe(k,ue=>{C.value=!1,P.value=0,X.value=ue?.sheet.paper||null,B.value=null});const ce=U(()=>{const ue=k.value;return ue?{...ue.sheet,paper:ue.sheet.allowPaperChange&&X.value?X.value:ue.sheet.paper,copies:S.value,start:C.value?P.value:0,fill:"successive",records:null}:null}),we=U(()=>k.value?_n(ce.value,k.value.label):null),je=U(()=>k.value?wu(k.value,ce.value,L.value):0),Me=U(()=>k.value?xu(we.value,ce.value,L.value):0),Pe=U(()=>k.value?.sheet.allowPaperChange?Ii.filter(ue=>_n({...k.value.sheet,paper:ue.id},k.value.label).perPage>0):[]),xe=ue=>Math.min(Math.max(0,ue),Math.max(0,(we.value?.perPage||1)-1)),et=le(!1);async function mt(){if(!(!Me.value||et.value||de.loading||de.recordsError)){et.value=!0,B.value=null;try{const ue=p.value?null:lt(m.value),ye=await Mi({template:k.value,templateId:ue?.serverId??null,revision:ue?.revision??null,sheet:ce.value,records:L.value,table:t.value.table,sel:t.value.sel??null,context:p.value?"file":t.value.kind,device:"tablet",download:!1});ye.blockedUrl?B.value=ye.blockedUrl:ye.engine==="server"&&Ke(i("PDF ready: {labels}, {pages}",{labels:l(ye.labels),pages:s(ye.pages)}))}catch(ue){_t(ue,i("PDF generation failed"),"TabletScreen.makePdf")}finally{et.value=!1}}}function be(){fe&&(t.value.returnUrl?gu(t.value.returnUrl):Ml())}return(ue,ye)=>(v(),_("div",mm,[c("header",hm,[c("button",{class:"back",type:"button",onClick:be},[b(O,{name:"arrowLeft",size:20}),c("span",null,h(t.value.back),1)]),c("span",gm,[b(O,{name:t.value.kind==="set"?"layers":"search",size:14},null,8,["name"]),ee(h(t.value.kindLabel),1)]),c("span",vm,h(t.value.title),1),c("span",bm,h(a(r(fe)&&!k.value?r(de).count:L.value.length)),1)]),c("div",ym,[c("section",_m,[c("h1",null,h(r(i)("Labels to generate")),1),c("div",wm,[(v(),_(re,null,_e(u,F=>c("button",{key:F.id,type:"button",role:"tab","aria-selected":d.value===F.id,class:ve({on:d.value===F.id}),onClick:K=>d.value=F.id},[b(O,{name:F.icon,size:20},null,8,["name"]),ee(h(F.label),1)],10,xm)),64))]),d.value!=="file"?(v(),_("div",km,[(v(!0),_(re,null,_e(j.value,F=>(v(),_(re,{key:F.id},[F.title?(v(),_("div",Cm,[b(O,{name:r(tl)[F.id].icon,size:15},null,8,["name"]),ee(h(F.title),1),F.id==="region"&&r(bl)?(v(),_("span",Sm," · "+h(r(bl)),1)):q("",!0)])):q("",!0),(v(!0),_(re,null,_e(F.items,K=>(v(),_("button",{key:K.id,type:"button",class:ve(["model",{sel:!p.value&&K.id===m.value}]),onClick:R=>Y(K.id)},[c("span",Tm,[b(ss,{template:K.template,record:L.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),c("span",Pm,[c("span",Am,h(K.name),1),c("span",Em,h(E(K.template)),1)]),c("span",$m,[!p.value&&K.id===m.value?(v(),ze(O,{key:0,name:"check",size:18,stroke:2.5})):q("",!0)])],10,Mm))),128)),F.items.length?q("",!0):(v(),_("p",Lm,h(F.id==="personal"?r(i)("No personal template on this tablet."):r(i)("No template.")),1))],64))),128))])):(v(),_("div",zm,[c("button",{type:"button",class:"pick-file",onClick:ye[0]||(ye[0]=F=>z.value.click())},[b(O,{name:"fileUp",size:24}),c("span",null,[c("strong",null,h(r(i)("Choose a template file")),1),c("small",null,h(r(i)(".json file exported from the editor on a computer")),1)])]),c("input",{ref_key:"fileInput",ref:z,type:"file",accept:".json,application/json",hidden:"",onChange:Q},null,544),H.value?(v(),_("div",Rm,[b(O,{name:"warning",size:18}),ee(h(H.value),1)])):q("",!0),f.value?(v(),_("div",{key:1,class:ve(["fcard",{sel:p.value}])},[c("span",Im,[b(ss,{template:f.value,record:L.value[0],"max-w":112,"max-h":64},null,8,["template","record"])]),c("span",Om,[c("span",Dm,h(f.value.name),1),c("span",Nm,h(E(f.value)),1)])],2)):q("",!0),f.value?(v(),_("div",Bm,[c("button",{type:"button",class:"tbtn primary",onClick:x},[b(O,{name:"check",size:18}),ee(h(r(i)("Use")),1)]),c("button",{type:"button",class:"tbtn",onClick:g},[b(O,{name:"save",size:18}),ee(h(r(i)("Save to My templates")),1)])])):q("",!0)])),k.value?(v(),_("div",Fm,[c("div",Vm,[c("span",qm,h(r(i)("Copies per record")),1),c("div",jm,[c("button",{type:"button",disabled:S.value<=1,"aria-label":r(i)("Fewer copies"),onClick:ye[1]||(ye[1]=F=>S.value--)},[b(O,{name:"minus",size:22})],8,Um),c("output",null,h(S.value),1),c("button",{type:"button",disabled:S.value>=99,"aria-label":r(i)("More copies"),onClick:ye[2]||(ye[2]=F=>S.value++)},[b(O,{name:"plus",size:22})],8,Hm)])]),Pe.value.length>1?(v(),_("div",Km,[c("span",Wm,h(r(i)("Paper")),1),c("div",Gm,[(v(!0),_(re,null,_e(Pe.value,F=>(v(),_("button",{key:F.id,type:"button",class:ve({on:ce.value.paper===F.id}),onClick:K=>X.value=F.id},h(F.id),11,Jm))),128))])])):q("",!0),c("button",{type:"button",class:ve(["toggle",{on:C.value}]),role:"switch","aria-checked":C.value,onClick:ye[3]||(ye[3]=F=>C.value=!C.value)},[c("span",Ym,h(r(i)("Sheet already partly used")),1),ye[9]||(ye[9]=c("span",{class:"track"},[c("span",{class:"knob"})],-1))],10,Qm),C.value?(v(),_("div",Xm,[c("span",Zm,h(r(i)("First free cell")),1),c("div",eh,[c("button",{type:"button",disabled:P.value<=0,"aria-label":r(i)("Previous cell"),onClick:ye[4]||(ye[4]=F=>P.value=xe(P.value-1))},[b(O,{name:"minus",size:22})],8,th),c("output",null,h(P.value+1),1),c("button",{type:"button",disabled:P.value>=we.value.perPage-1,"aria-label":r(i)("Next cell"),onClick:ye[5]||(ye[5]=F=>P.value=xe(P.value+1))},[b(O,{name:"plus",size:22})],8,nh)])])):q("",!0),C.value?(v(),_("p",lh,h(r(i)("You can also tap the cell in the preview.")),1)):q("",!0)])):q("",!0)]),c("section",sh,[r(de).recordsError?(v(),_("div",oh,[b(O,{name:"warning",size:18}),c("span",ih,h(r(i)("The records could not be read: {message}",{message:r(de).recordsError.message})),1),c("button",{type:"button",class:"tbtn",onClick:ye[6]||(ye[6]=F=>r(js)(k.value))},h(r(i)("Retry")),1)])):q("",!0),B.value?(v(),_("div",ah,[b(O,{name:"warning",size:18}),c("span",rh,[ee(h(r(i)("The browser blocked the new tab."))+" ",1),c("a",{href:B.value,target:"_blank",rel:"noopener",onClick:ye[7]||(ye[7]=F=>B.value=null)},h(r(i)("Open the PDF")),9,uh)])])):q("",!0),k.value?(v(),_(re,{key:2},[c("div",ch,[c("strong",null,h(k.value.name),1),c("span",{class:ve(["badge","b-"+T.value])},h(r(tl)[T.value]?.badge),3)]),b(Yu,{template:k.value,sheet:ce.value,records:L.value,"max-pages":3,reserve:260,pickable:C.value,onStart:ye[8]||(ye[8]=F=>P.value=F)},null,8,["template","sheet","records","pickable"])],64)):(v(),_("p",dh,h(r(i)("Choose a template.")),1))])]),c("footer",fh,[k.value?(v(),_("span",ph,[c("strong",null,h(l(Me.value)),1),ee(" · "+h(o(je.value))+" "+h(ce.value.paper),1)])):q("",!0),c("button",{type:"button",class:"generate",disabled:!k.value||!Me.value||et.value||r(de).loading||!!r(de).recordsError,onClick:mt},[b(O,{name:"download",size:24}),ee(h(et.value?r(i)("Generating…"):r(i)("Generate the PDF")),1)],8,mh)])]))}},gh=Re(hh,[["__scopeId","data-v-f7c6fcb7"]]),vh=["aria-label"],bh=["title"],yh={class:"mbody scroll"},_h={key:0},wh={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,l=s=>{s.key==="Escape"&&(s.stopPropagation(),n("close"))};return zt(()=>window.addEventListener("keydown",l,!0)),Ft(()=>window.removeEventListener("keydown",l,!0)),(s,o)=>(v(),ze(td,{to:"body"},[c("div",{class:"backdrop",onPointerdown:o[1]||(o[1]=xt(a=>n("close"),["self"]))},[c("div",{class:ve(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[c("header",null,[c("h2",null,h(e.title),1),c("button",{class:"icon-btn",title:r(i)("Close (Esc)"),onClick:o[0]||(o[0]=a=>n("close"))},[b(O,{name:"x"})],8,bh)]),c("div",yh,[fl(s.$slots,"default",{},void 0)]),s.$slots.footer?(v(),_("footer",_h,[fl(s.$slots,"footer",{},void 0)])):q("",!0)],10,vh)],32)]))}},Ws=Re(wh,[["__scopeId","data-v-49ea4651"]]),xh={class:"form"},kh={class:"fl"},Ch={class:"fl"},Sh={class:"dests"},Mh=["value"],Th={class:"dico"},Ph={class:"dtxt"},Ah={class:"fl",for:"ls-save-group"},Eh=["value"],$h={key:1,class:"hint"},Lh=["disabled"],zh={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:i("Save template")}},emits:["save","close"],setup(e,{emit:t}){const n=e,l=t,s=le(n.name),o=le("personal"),a=le(zn[0]?.id??null),u=U(()=>[{id:"personal",icon:"user",label:i("My templates"),hint:i("Visible only to you")},...kn("national")?[...us?[{id:"region",icon:"pin",label:i("Shared · {scope}",{scope:it.group}),hint:bp}]:[],{id:"national",icon:"globe",label:i("Shared · {scope}",{scope:it.all}),hint:it.allHint}]:[]]);function d(){s.value.trim()&&l("save",{name:s.value.trim(),scope:o.value,groupId:o.value==="region"?a.value:null})}return(m,f)=>(v(),ze(Ws,{title:e.title,onClose:f[4]||(f[4]=p=>l("close"))},{footer:Ce(()=>[c("button",{class:"btn ghost",onClick:f[3]||(f[3]=p=>l("close"))},h(r(i)("Cancel")),1),c("button",{class:"btn primary",disabled:!s.value.trim(),onClick:d},[b(O,{name:"save",size:15}),ee(h(r(i)("Save")),1)],8,Lh)]),default:Ce(()=>[c("div",xh,[c("label",kh,h(r(i)("Template name")),1),Le(c("input",{"onUpdate:modelValue":f[0]||(f[0]=p=>s.value=p),class:"input big",autofocus:"",spellcheck:"false",onKeydown:Dt(d,["enter"])},null,544),[[Lt,s.value]]),c("label",Ch,h(r(i)("Save to")),1),c("div",Sh,[(v(!0),_(re,null,_e(u.value,p=>(v(),_("label",{key:p.id,class:ve(["dest",{on:o.value===p.id}])},[Le(c("input",{"onUpdate:modelValue":f[1]||(f[1]=k=>o.value=k),type:"radio",name:"dest",value:p.id},null,8,Mh),[[Ol,o.value]]),c("span",Th,[b(O,{name:p.icon,size:16},null,8,["name"])]),c("span",Ph,[c("strong",null,h(p.label),1),c("span",null,h(p.hint),1)])],2))),128))]),o.value==="region"&&r(zn).length>1?(v(),_(re,{key:0},[c("label",Ah,h(r(i)("Group")),1),Le(c("select",{id:"ls-save-group","onUpdate:modelValue":f[2]||(f[2]=p=>a.value=p),class:"input"},[(v(!0),_(re,null,_e(r(zn),p=>(v(),_("option",{key:p.id,value:p.id},h(p.name)+h(p.code?` (${p.code})`:""),9,Eh))),128))],512),[[on,a.value]])],64)):q("",!0),r(kn)("national")?q("",!0):(v(),_("p",$h,[b(O,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),ee(" "+h(r(i)("Shared templates ({names}) are managed by administrators.",{names:r(yp)})),1)]))])]),_:1},8,["title"]))}},Rh=Re(zh,[["__scopeId","data-v-c9a7ae2f"]]),Ih={class:"picker"},Oh={class:"tabs",role:"tablist"},Dh=["aria-selected","onClick"],Nh={class:"tico"},Bh={class:"ttxt"},Fh={class:"tlabel"},Vh={key:0,class:"tcount"},qh={class:"thint"},jh={key:0,class:"search"},Uh=["placeholder"],Hh={key:0},Kh={key:0,class:"muted"},Wh={class:"grid"},Gh=["onClick","onKeydown"],Jh={class:"preview"},Qh={class:"meta"},Yh={class:"nrow"},Xh=["title"],Zh={class:"sub"},eg=["title","onClick"],tg=["title","onClick"],ng=["title","onClick"],lg={class:"cplus"},sg={class:"name"},og={class:"sub"},ig={key:1,class:"empty"},ag={key:0,class:"foot-hint"},rg={key:2,class:"section file"},ug=["innerHTML"],cg={key:1,class:"note warn"},dg={key:2,class:"fpreview"},fg={class:"fthumb"},pg={class:"finfo"},mg={class:"badge b-file"},hg={class:"fname"},gg={class:"sub"},vg={class:"fbtns"},bg={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:i("Choose")},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,l=t,s=[{id:"shared",icon:"users",label:i("Shared templates"),hint:i("Defined by administrators, for your group or for the whole institution")},{id:"personal",icon:"user",label:i("My templates"),hint:i("Your personal templates, which you can edit")},{id:"file",icon:"fileUp",label:i("Load a file"),hint:i("A template you received or exported, in .json format")}],o=le(n.initialTab),a=le(""),u=C=>String(C).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),d=C=>{const P=u(a.value.trim());return P?C.filter(X=>u(X.name).includes(P)):C},m=U(()=>({shared:St("national").length+St("region").length,personal:St("personal").length})),f=U(()=>(o.value==="shared"?m.value.shared:m.value.personal)>6),p=U(()=>o.value==="shared"?[...us||St("region").length?[{id:"region",title:Au,sub:bl?i("Group {code}",{code:bl}):"",items:d(St("region"))}]:[],{id:"national",title:it.all,sub:it.allHint,items:d(St("national"))}]:o.value==="personal"?[{id:"personal",title:"",items:d(St("personal"))}]:[]);function k(C){const P=_n(C.sheet,C.label),X=C.sheet.paper==="custom"?i("Custom paper"):C.sheet.paper;return{size:`${Ze(C.label.width,1)} × ${Ze(C.label.height,1)} mm`,paper:C.sheet.orientation==="landscape"?i("{paper} landscape",{paper:X}):X,per:P.perPage}}const T=le(null);function L(C){T.value={id:C.id,name:C.name}}async function j(){const C=T.value;try{C&&C.name.trim()&&await Gp(C.id,C.name.trim()),T.value=null}catch(P){_t(P,i("The template could not be renamed."),"TemplatePicker.rename")}}async function Y(C){try{const P=await Cp(C.id);if(!P)return;Ke(i("“{name}” added to My templates",{name:P.name})),o.value="personal"}catch(P){_t(P,i("The template could not be duplicated."),"TemplatePicker.duplicate")}}async function D(C){if(confirm(i("Delete the template “{name}”? This cannot be undone.",{name:C.name})))try{await Wu(C.id),Ke(i("Template deleted"))}catch(P){_t(P,i("The template could not be deleted."),"TemplatePicker.delete")}}const E=le(null),z=le(null),H=le(""),Q=le(!1);async function x(C){H.value="",z.value=null;try{z.value=await Ai(C)}catch(P){H.value=P.message}}function g(C){Q.value=!1;const P=C.dataTransfer.files?.[0];P&&x(P)}async function S(){const C=JSON.parse(JSON.stringify(z.value));C.id=null,C.name=yl(C.name);try{await cs(C,"personal")}catch(P){_t(P,i("The template could not be saved."),"TemplatePicker.saveFile");return}Ke(i("“{name}” saved to My templates",{name:C.name})),z.value=null,o.value="personal"}return(C,P)=>(v(),_("div",Ih,[c("div",Oh,[(v(),_(re,null,_e(s,X=>c("button",{key:X.id,role:"tab",class:ve(["tab",{on:o.value===X.id}]),"aria-selected":o.value===X.id,onClick:B=>{o.value=X.id,a.value=""}},[c("span",Nh,[b(O,{name:X.icon,size:18},null,8,["name"])]),c("span",Bh,[c("span",Fh,[ee(h(X.label),1),X.id!=="file"?(v(),_("span",Vh,h(m.value[X.id]),1)):q("",!0)]),c("span",qh,h(X.hint),1)])],10,Dh)),64))]),f.value?(v(),_("label",jh,[b(O,{name:"search",size:15}),Le(c("input",{"onUpdate:modelValue":P[0]||(P[0]=X=>a.value=X),placeholder:r(i)("Filter templates by name"),spellcheck:"false"},null,8,Uh),[[Lt,a.value]])])):q("",!0),o.value!=="file"?(v(),_(re,{key:1},[(v(!0),_(re,null,_e(p.value,X=>(v(),_("section",{key:X.id,class:"section"},[X.title?(v(),_("h3",Hh,[b(O,{name:r(tl)[X.id].icon,size:15},null,8,["name"]),ee(h(X.title),1),X.sub?(v(),_("span",Kh," · "+h(X.sub),1)):q("",!0)])):q("",!0),c("div",Wh,[(v(!0),_(re,null,_e(X.items,B=>(v(),_("article",{key:B.id,class:ve(["card",{sel:B.id===e.selectedId}]),tabindex:"0",onClick:ce=>l("pick",B.template),onKeydown:Dt(ce=>l("pick",B.template),["enter"])},[c("div",Jh,[b(ss,{template:B.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),c("div",Qh,[c("div",Yh,[c("span",{class:"name",title:B.name},h(B.name),9,Xh),c("span",{class:ve(["badge","b-"+B.scope])},h(B.scope==="region"&&r(zn).length>1&&B.group?B.group.name:r(tl)[B.scope].badge),3)]),c("div",Zh,h(r(i)("{size} · {paper} · {per} per sheet",{size:k(B.template).size,paper:k(B.template).paper,per:k(B.template).per})),1)]),c("div",{class:"actions",onClick:P[1]||(P[1]=xt(()=>{},["stop"]))},[c("button",{class:"icon-btn sm",title:r(tl)[B.scope].shared?r(i)("Duplicate into my templates to adapt it"):r(i)("Duplicate"),onClick:ce=>Y(B)},[b(O,{name:"copy",size:14})],8,eg),r(kn)(B.scope)?(v(),_(re,{key:0},[c("button",{class:"icon-btn sm",title:r(i)("Rename"),onClick:ce=>L(B)},[b(O,{name:"edit",size:14})],8,tg),c("button",{class:"icon-btn sm danger",title:r(i)("Delete"),onClick:ce=>D(B)},[b(O,{name:"trash",size:14})],8,ng)],64)):q("",!0)])],42,Gh))),128)),X.id==="personal"&&!a.value&&e.canCreate?(v(),_("button",{key:0,class:"card create",onClick:P[2]||(P[2]=B=>l("create"))},[c("span",lg,[b(O,{name:"plus",size:20})]),c("span",sg,h(r(i)("Create a template")),1),c("span",og,h(r(i)("Opens the editor with a blank template")),1)])):q("",!0)]),!X.items.length&&(X.id!=="personal"||a.value)?(v(),_("p",ig,h(a.value?r(i)("No template matches this filter."):r(i)("No template in this category yet.")),1)):q("",!0)]))),128)),o.value==="shared"?(v(),_("p",ag,[b(O,{name:"info",size:13}),ee(" "+h(r(i)("Shared templates cannot be edited here: duplicate them into “My templates” to adapt them."))+" ",1),r(kn)("national")?(v(),_(re,{key:0},[ee(h(" "+r(i)("Administrator mode is on: you can rename or delete them.")),1)],64)):q("",!0)])):q("",!0)],64)):(v(),_("section",rg,[z.value?q("",!0):(v(),_("div",{key:0,class:ve(["drop",{over:Q.value}]),onDragover:P[4]||(P[4]=xt(X=>Q.value=!0,["prevent"])),onDragleave:P[5]||(P[5]=X=>Q.value=!1),onDrop:xt(g,["prevent"]),onClick:P[6]||(P[6]=X=>E.value.click())},[b(O,{name:"fileUp",size:30,stroke:1.5}),c("strong",null,h(r(i)("Drop a template file here")),1),c("span",{innerHTML:r(i)("or <u>choose a file</u> on your computer (.json)")},null,8,ug),c("input",{ref_key:"fileInput",ref:E,type:"file",accept:".json,application/json",hidden:"",onChange:P[3]||(P[3]=X=>{x(X.target.files[0]),X.target.value=""})},null,544)],34)),H.value?(v(),_("div",cg,[b(O,{name:"warning",size:15}),c("span",null,h(H.value),1)])):q("",!0),z.value?(v(),_("div",dg,[c("div",fg,[b(ss,{template:z.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),c("div",pg,[c("span",mg,h(r(i)("File")),1),c("div",hg,h(z.value.name),1),c("div",gg,h(r(Ue)("{size} · {paper} · {per} per sheet · {n} element","{size} · {paper} · {per} per sheet · {n} elements",z.value.elements.length,{size:k(z.value).size,paper:k(z.value).paper,per:k(z.value).per})),1),c("div",vg,[c("button",{class:"btn primary",onClick:P[7]||(P[7]=X=>l("pick",z.value))},[b(O,{name:"check",size:15}),ee(h(r(i)("{action} this template",{action:e.pickLabel})),1)]),c("button",{class:"btn",onClick:S},[b(O,{name:"save",size:15}),ee(h(r(i)("Save to My templates")),1)]),c("button",{class:"btn ghost",onClick:P[8]||(P[8]=X=>z.value=null)},h(r(i)("Choose another file")),1)])])])):q("",!0)])),T.value?(v(),ze(Ws,{key:3,title:r(i)("Rename template"),onClose:P[11]||(P[11]=X=>T.value=null)},{footer:Ce(()=>[c("button",{class:"btn ghost",onClick:P[10]||(P[10]=X=>T.value=null)},h(r(i)("Cancel")),1),c("button",{class:"btn primary",onClick:j},h(r(i)("Rename")),1)]),default:Ce(()=>[Le(c("input",{"onUpdate:modelValue":P[9]||(P[9]=X=>T.value.name=X),class:"input big",autofocus:"",onKeydown:Dt(j,["enter"])},null,544),[[Lt,T.value.name]])]),_:1},8,["title"])):q("",!0)]))}},Xu=Re(bg,[["__scopeId","data-v-a7db952f"]]),yg=["title"],_g={class:"tn"},wg=["title"],xg={key:0,class:"menu",tabindex:"-1"},kg={class:"k"},Cg=["disabled"],Sg={key:0,class:"mnote"},Mg={key:0,class:"hint",style:{"margin-top":"8px"}},Tg={__name:"TemplateMenu",setup(e,{expose:t}){const n=le(!1),l=le(null),s=le(""),o=le(null),a=U(()=>w.template),u=U(()=>a.value.scope?tl[a.value.scope]:null),d=U(()=>zi.value);function m(){n.value=!1}function f(){return!ni.value||confirm(i("The current template has unsaved changes. Continue anyway?"))}const p=S=>S?.code==="CONFLICT";async function k(){m();try{await Hp()||(l.value="save")}catch(S){if(p(S)){Ke(i("This template was changed by someone else since you opened it. Save your version under another name."),"error"),l.value="saveas";return}_t(S,i("The template could not be saved."),"TemplateMenu.save")}}function T(){m(),l.value="saveas"}async function L({name:S,scope:C,groupId:P}){l.value=null;try{await Kp(S,C,P)}catch(X){_t(X,i("The template could not be saved."),"TemplateMenu.saveAs")}}function j(){m(),s.value=a.value.name,l.value="rename"}async function Y(){const S=s.value.trim();if(S)try{await Wp(S),l.value=null}catch(C){p(C)?Ke(i("This template was changed by someone else since you opened it: open it again before renaming it."),"error"):_t(C,i("The template could not be renamed."),"TemplateMenu.rename")}}async function D(){m();const S=JSON.parse(JSON.stringify(a.value));S.id=null,S.scope=null,S.name=yl(i("{name} (copy)",{name:a.value.name})),xl(S,{asNew:!0}),l.value="saveas"}async function E(){if(m(),!(!a.value.id||!kn(a.value.scope))&&confirm(i("Permanently delete the template “{name}”?",{name:a.value.name}))){try{await Wu(a.value.id)}catch(S){_t(S,i("The template could not be deleted."),"TemplateMenu.remove");return}Ke(i("Template deleted from the library (it stays open, unsaved)"))}}function z(){m(),l.value="open"}function H(S){f()&&(xl(S,{asNew:S.scope==="file"}),l.value=null,Ke(i("Template “{name}” opened",{name:S.name})))}async function Q(){if(m(),l.value=null,!!f())try{await Ku()}catch(S){_t(S,i("The new template could not be created."),"TemplateMenu.new")}}async function x(S){const C=S.target.files?.[0];if(S.target.value="",!!C)try{const P=await Ai(C);f()&&jp(P)}catch(P){Ke(P.message,"error")}}function g(S){(S.ctrlKey||S.metaKey)&&S.key.toLowerCase()==="s"&&(S.preventDefault(),S.shiftKey?T():k())}return t({onKey:g}),(S,C)=>(v(),_("div",{class:"tmenu",onFocusout:C[8]||(C[8]=P=>{P.currentTarget.contains(P.relatedTarget)||(n.value=!1)})},[c("button",{class:ve(["tbtn",{on:n.value}]),title:r(i)("Template: open, save, rename…"),onClick:C[0]||(C[0]=P=>n.value=!n.value)},[b(O,{name:"folder",size:15}),c("span",_g,h(a.value.name),1),u.value?(v(),_("span",{key:0,class:ve(["sb","b-"+a.value.scope])},h(u.value.badge),3)):q("",!0),r(ni)?(v(),_("span",{key:1,class:"dot",title:r(i)("Unsaved changes")},null,8,wg)):q("",!0),b(O,{name:"chevronDown",size:13})],10,yg),n.value?(v(),_("div",xg,[c("button",{onClick:k},[b(O,{name:"save",size:15}),ee(h(r(i)("Save")),1),C[9]||(C[9]=c("span",{class:"k"},"Ctrl S",-1))]),c("button",{onClick:T},[b(O,{name:"copy",size:15}),ee(h(r(i)("Save as…")),1),c("span",kg,h(r(i)("Shift Ctrl S")),1)]),c("button",{onClick:j},[b(O,{name:"edit",size:15}),ee(h(r(i)("Rename…")),1)]),c("button",{onClick:D},[b(O,{name:"copy",size:15}),ee(h(r(i)("Duplicate into my templates…")),1)]),c("button",{disabled:!d.value,onClick:E},[b(O,{name:"trash",size:15}),ee(h(r(i)("Delete from the library")),1)],8,Cg),C[10]||(C[10]=c("hr",null,null,-1)),c("button",{onClick:z},[b(O,{name:"folder",size:15}),ee(h(r(i)("Open a template…")),1)]),c("button",{onClick:Q},[b(O,{name:"fileNew",size:15}),ee(h(r(i)("New template")),1)]),C[11]||(C[11]=c("hr",null,null,-1)),c("button",{onClick:C[1]||(C[1]=P=>{m(),o.value.click()})},[b(O,{name:"upload",size:15}),ee(h(r(i)("Load a JSON file…")),1)]),c("button",{onClick:C[2]||(C[2]=P=>{m(),r(qp)()})},[b(O,{name:"download",size:15}),ee(h(r(i)("Export as a JSON file")),1)]),a.value.scope&&!d.value&&a.value.scope!=="file"?(v(),_("p",Sg,h(r(i)("Read-only shared template: “Save” will create a copy in your templates.")),1)):q("",!0)])):q("",!0),c("input",{ref_key:"fileInput",ref:o,type:"file",accept:".json,application/json",hidden:"",onChange:x},null,544),l.value==="save"||l.value==="saveas"?(v(),ze(Rh,{key:1,name:l.value==="save"&&!a.value.id?a.value.name:a.value.scope&&!d.value?r(yl)(a.value.name):a.value.name,title:l.value==="save"?r(i)("Save template"):r(i)("Save as…"),onSave:L,onClose:C[3]||(C[3]=P=>l.value=null)},null,8,["name","title"])):q("",!0),l.value==="rename"?(v(),ze(Ws,{key:2,title:r(i)("Rename template"),onClose:C[6]||(C[6]=P=>l.value=null)},{footer:Ce(()=>[c("button",{class:"btn ghost",onClick:C[5]||(C[5]=P=>l.value=null)},h(r(i)("Cancel")),1),c("button",{class:"btn primary",onClick:Y},h(r(i)("Rename")),1)]),default:Ce(()=>[Le(c("input",{"onUpdate:modelValue":C[4]||(C[4]=P=>s.value=P),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:Dt(Y,["enter"])},null,544),[[Lt,s.value]]),a.value.scope&&!d.value?(v(),_("p",Mg,h(r(i)("This shared template cannot be edited: the new name will apply to your copy when you save.")),1)):q("",!0)]),_:1},8,["title"])):q("",!0),l.value==="open"?(v(),ze(Ws,{key:3,title:r(i)("Open a template"),wide:"",onClose:C[7]||(C[7]=P=>l.value=null)},{default:Ce(()=>[b(Xu,{record:r(Je)[0],"selected-id":a.value.id,"pick-label":r(i)("Open"),onPick:H,onCreate:Q},null,8,["record","selected-id","pick-label"])]),_:1},8,["title"])):q("",!0)],32))}},Pg=Re(Tg,[["__scopeId","data-v-9bd0bdd1"]]),Ag=["title"],Eg=["checked"],$g={class:"txt"},Lg={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(l,s)=>(v(),_("label",{class:"check",title:e.title},[c("input",{type:"checkbox",checked:e.modelValue,onChange:s[0]||(s[0]=o=>n("update:modelValue",o.target.checked))},null,40,Eg),s[1]||(s[1]=c("span",{class:"track"},[c("span",{class:"thumb"})],-1)),c("span",$g,[fl(l.$slots,"default",{},()=>[ee(h(e.label),1)])])],8,Ag))}},wn=Re(Lg,[["__scopeId","data-v-7394cc48"]]),zg=["aria-checked","title","onClick"],Rg={key:1},Ig={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(l,s)=>(v(),_("div",{class:ve(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(v(!0),_(re,null,_e(e.options,o=>(v(),_("button",{key:String(o.value),type:"button",role:"radio","aria-checked":e.modelValue===o.value,class:ve({on:e.modelValue===o.value}),title:o.title||o.label,onClick:a=>n("update:modelValue",o.value)},[o.icon?(v(),ze(O,{key:0,name:o.icon,size:15},null,8,["name"])):q("",!0),o.label&&!e.iconOnly?(v(),_("span",Rg,h(o.label),1)):q("",!0)],10,zg))),128))],2))}},Ut=Re(Ig,[["__scopeId","data-v-2f45b723"]]),Og=["title"],Dg={key:0,class:"adm"},Ng={key:0,class:"pop",tabindex:"-1"},Bg={class:"ph"},Fg={class:"row2"},Vg={class:"hint"},qg={__name:"DemoMenu",setup(e){const t=le(!1),n=[{value:"set",label:i("Set")},{value:"search",label:i("Search")}];return(l,s)=>r(fe)?q("",!0):(v(),_("div",{key:0,class:"demo",onFocusout:s[2]||(s[2]=o=>{o.currentTarget.contains(o.relatedTarget)||(t.value=!1)})},[c("button",{class:ve(["dbtn",{on:t.value,admin:r(al).admin}]),title:r(i)("Demo settings"),onClick:s[0]||(s[0]=o=>t.value=!t.value)},[b(O,{name:"flask",size:14}),ee(h(r(i)("Demo")),1),r(al).admin?(v(),_("span",Dg,h(r(i)("admin")),1)):q("",!0)],10,Og),t.value?(v(),_("div",Ng,[c("div",Bg,h(r(i)("Simulation (demo)")),1),c("div",Fg,[c("span",null,h(r(i)("Coming from")),1),b(Ut,{"model-value":r(mo).from,options:n,"onUpdate:modelValue":r(Xp)},null,8,["model-value","onUpdate:modelValue"])]),b(wn,{modelValue:r(al).admin,"onUpdate:modelValue":s[1]||(s[1]=o=>r(al).admin=o)},{default:Ce(()=>[ee(h(r(i)("I am an administrator")),1)]),_:1},8,["modelValue"]),c("p",Vg,h(r(i)("The administrator can save, rename or delete shared templates (region, national).")),1)])):q("",!0)],32))}},Zu=Re(qg,[["__scopeId","data-v-828e5fbb"]]),jg={class:"toolbar"},Ug=["title"],Hg={key:1,class:"sep"},Kg={class:"screens"},Wg=["title"],Gg=["title"],Jg=["title"],Qg=["title"],Yg=["value"],Xg=["title"],Zg=["disabled","title"],ev=["disabled","title"],tv=["title"],nv=["title"],lv={__name:"Toolbar",setup(e,{expose:t}){const n=le(null),l=U(()=>fe?de.ids.length?i("Record from the selection used for the preview (the first 20)"):i("Record from the database used for the preview (the first 10)"):i("Sample record used for the preview")),s=U(()=>de.ready&&de.back&&de.back!==i("Close")?de.back:i("Back"));function o(){Ml()}t({onKey:f=>n.value?.onKey(f)});const a=[{value:"label",label:i("Label"),icon:"label",title:i("Edit the label")},{value:"sheet",label:i("Sheet"),icon:"sheet",title:i("Preview of the full sheet")}],u=[{value:"filled",label:i("Filled preview"),icon:"eye",title:i("Show sample values")},{value:"fields",label:i("Fields"),icon:"braces",title:i("Show field names")}];function d(f){w.ui.view=f,f==="sheet"?w.ui.panelTab="sheet":w.ui.panelTab=w.ui.selected.length?"element":"label"}function m(f){const p=Je.length;w.ui.record=(w.ui.record+f+p)%p}return(f,p)=>(v(),_("header",jg,[r(fe)?(v(),_("button",{key:0,class:"back",type:"button",title:s.value,onClick:o},[b(O,{name:"arrowLeft",size:15}),ee(h(s.value),1)],8,Ug)):q("",!0),r(fe)?(v(),_("span",Hg)):q("",!0),p[9]||(p[9]=Kd('<div class="brand" data-v-632a7349><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-632a7349><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-632a7349></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-632a7349></path></svg><span class="bname" data-v-632a7349>labelStudio</span></div>',1)),c("nav",Kg,[c("button",{class:"scr on",title:r(i)("Template editor")},h(r(i)("Editor")),9,Wg),c("button",{class:"scr",title:r(i)("Print labels from a selection"),onClick:p[0]||(p[0]=k=>r(ln)("print"))},h(r(i)("Print labels")),9,Gg)]),p[10]||(p[10]=c("span",{class:"sep"},null,-1)),b(Pg,{ref_key:"menu",ref:n},null,512),p[11]||(p[11]=c("span",{class:"sep"},null,-1)),b(Ut,{"model-value":r(w).ui.view,options:a,"onUpdate:modelValue":d},null,8,["model-value"]),b(Ut,{modelValue:r(w).ui.mode,"onUpdate:modelValue":p[1]||(p[1]=k=>r(w).ui.mode=k),options:u},null,8,["modelValue"]),c("div",{class:"recnav",title:l.value},[c("button",{class:"icon-btn sm",title:r(i)("Previous record"),onClick:p[2]||(p[2]=k=>m(-1))},[b(O,{name:"chevronLeft",size:14})],8,Qg),Le(c("select",{"onUpdate:modelValue":p[3]||(p[3]=k=>r(w).ui.record=k),class:"recsel"},[(v(!0),_(re,null,_e(r(Je),(k,T)=>(v(),_("option",{key:T,value:T},h(r(fe)?r(i)("Record {i}/{n} · {title}",{i:T+1,n:r(Je).length,title:r(Bs)(k)}):r(i)("Sample {i}/{n} · {title}",{i:T+1,n:r(Je).length,title:r(Bs)(k)})),9,Yg))),128))],512),[[on,r(w).ui.record,void 0,{number:!0}]]),c("button",{class:"icon-btn sm",title:r(i)("Next record"),onClick:p[4]||(p[4]=k=>m(1))},[b(O,{name:"chevronRight",size:14})],8,Xg)],8,Jg),p[12]||(p[12]=c("span",{class:"sep"},null,-1)),c("button",{class:"icon-btn",disabled:!r(Us).canUndo,title:r(i)("Undo (Ctrl Z)"),onClick:p[5]||(p[5]=(...k)=>r(ti)&&r(ti)(...k))},[b(O,{name:"undo"})],8,Zg),c("button",{class:"icon-btn",disabled:!r(Us).canRedo,title:r(i)("Redo (Shift Ctrl Z)"),onClick:p[6]||(p[6]=(...k)=>r(Hs)&&r(Hs)(...k))},[b(O,{name:"redo"})],8,ev),p[13]||(p[13]=c("span",{class:"spacer"},null,-1)),b(Zu),c("button",{class:"btn",title:r(i)("Print a test sheet with the sample records (Ctrl P)"),onClick:p[7]||(p[7]=(...k)=>r(ls)&&r(ls)(...k))},[b(O,{name:"print",size:15}),ee(h(r(i)("Test sheet")),1)],8,tv),c("button",{class:ve(["icon-btn",{on:r(w).ui.panelOpen}]),title:r(i)("Show / hide properties"),onClick:p[8]||(p[8]=k=>r(w).ui.panelOpen=!r(w).ui.panelOpen)},[b(O,{name:"panel"})],10,nv)]))}},sv=Re(lv,[["__scopeId","data-v-632a7349"]]),ov={class:"palette"},iv={class:"head"},av={class:"title"},rv={class:"count"},uv=["title"],cv={class:"search"},dv=["placeholder"],fv=["title"],pv={class:"list scroll"},mv=["onClick"],hv={class:"gname"},gv={class:"gcount"},vv={class:"fields"},bv=["title","onDragstart","onDblclick","onKeydown"],yv={class:"ficon"},_v={class:"ftext"},wv={class:"flabel"},xv={class:"fltxt"},kv=["aria-label","data-tip"],Cv={class:"fsample"},Sv={class:"grip"},Mv={key:0,class:"none"},Tv={class:"images"},Pv={class:"dzh"},Av={key:0,class:"dzerr"},Ev={key:1,class:"thumbs"},$v=["title","onDragstart","onDblclick"],Lv=["src"],zv={class:"tn"},Rv=["title","onClick"],Iv={class:"foot"},Ov={__name:"FieldPalette",setup(e){const t=le(""),n=le(!1),l=le(""),s=le(null),o=dt({}),a=U(()=>Je[w.ui.record]||Je[0]),u={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},d=g=>String(g).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),m=U(()=>new Set(w.template.elements.map(g=>g.source).filter(Boolean)));function f(g){const S=g.kind||"text";return S==="line"?i("Horizontal or vertical line"):S==="rect"?i("Frame, coloured background"):S==="barcode"||S==="qr"?a.value?.ct_id??"":Wf(g.key,a.value)}const p=U(()=>{const g=d(t.value.trim());return Ps.value.map(S=>({...S,fields:S.fields.filter(C=>!g||d(C.label).includes(g)||d(f(C)).includes(g)||d(C.key).includes(g))})).filter(S=>S.fields.length)}),k=U(()=>p.value.reduce((g,S)=>g+S.fields.length,0)),T=g=>!!t.value.trim()||!o[g.id];async function L(g){l.value="";for(const S of g){const C=/\.jpe?g$/i.test(S.name);if(S.type!=="image/jpeg"||!C){l.value=i("“{name}”: only the JPEG format is accepted.",{name:S.name});continue}if(S.size>Op){l.value=i("“{name}” is {kb} KB: the maximum is 200 KB.",{name:S.name,kb:Math.round(S.size/1024)});continue}const P=new Uint8Array(await S.slice(0,3).arrayBuffer());if(P[0]!==255||P[1]!==216||P[2]!==255){l.value=i("“{name}” is not a real JPEG file.",{name:S.name});continue}const X=await new Promise((ce,we)=>{const je=new FileReader;je.onload=()=>ce(je.result),je.onerror=we,je.readAsDataURL(S)}),B=await new Promise(ce=>{const we=new Image;we.onload=()=>ce({width:we.naturalWidth,height:we.naturalHeight}),we.onerror=()=>ce(null),we.src=X});if(!B){l.value=i("“{name}” cannot be read.",{name:S.name});continue}Dp({name:S.name,src:X,...B})}}function j(g){L(g).catch(S=>_t(S,i("The image could not be added."),"FieldPalette.importFiles"))}function Y(g){n.value=!1,j([...g.dataTransfer.files||[]])}function D(g){j([...g.target.files||[]]),g.target.value=""}function E(g,S){w.ui.mode="fields",S.dataTransfer.setData("text/x-image",g.id),S.dataTransfer.effectAllowed="copy"}function z(g){Hu(g.id)}function H(g,S){w.ui.mode="fields",S.dataTransfer.setData("text/x-field",g.key),S.dataTransfer.setData("text/plain",g.label),S.dataTransfer.effectAllowed="copy"}function Q(g){w.ui.mode="fields",w.ui.view!=="label"&&(w.ui.view="label"),Uu(g.key)}function x(){const g=Ps.value.some(S=>!o[S.id]);Ps.value.forEach(S=>{o[S.id]=g})}return(g,S)=>(v(),_("aside",ov,[c("div",iv,[c("div",av,[c("span",null,h(r(i)("Fields")),1),c("span",rv,h(k.value),1),S[7]||(S[7]=c("span",{class:"spacer"},null,-1)),c("button",{class:"icon-btn sm",title:r(i)("Collapse / expand all"),onClick:x},[b(O,{name:"layers",size:14})],8,uv)]),c("label",cv,[b(O,{name:"search",size:14}),Le(c("input",{"onUpdate:modelValue":S[0]||(S[0]=C=>t.value=C),placeholder:r(i)("Search for a field or a value"),spellcheck:"false",onKeydown:S[1]||(S[1]=Dt(C=>t.value="",["esc"]))},null,40,dv),[[Lt,t.value]]),t.value?(v(),_("button",{key:0,class:"icon-btn sm",title:r(i)("Clear"),onClick:S[2]||(S[2]=C=>t.value="")},[b(O,{name:"x",size:12})],8,fv)):q("",!0)])]),c("div",pv,[(v(!0),_(re,null,_e(p.value,C=>(v(),_("div",{key:C.id,class:"group"},[c("button",{class:"ghead",onClick:P=>o[C.id]=!o[C.id]},[b(O,{name:T(C)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),b(O,{name:C.icon,size:14,class:"gicon"},null,8,["name"]),c("span",hv,h(C.label),1),c("span",gv,h(C.fields.length),1)],8,mv),Le(c("ul",vv,[(v(!0),_(re,null,_e(C.fields,P=>(v(),_("li",{key:P.key,class:"field",draggable:"true",tabindex:"0",title:r(i)("Drag onto the label — double-click or Enter to add at the centre"),onDragstart:X=>H(P,X),onDblclick:X=>Q(P),onKeydown:Dt(X=>Q(P),["enter"])},[c("span",yv,[b(O,{name:u[P.kind||"text"],size:13},null,8,["name"])]),c("span",_v,[c("span",wv,[c("span",xv,h(P.label),1),m.value.has(P.key)?(v(),_("span",{key:0,class:"used","aria-label":r(i)("Field already on the label"),"data-tip":r(i)("Field already on the label")},null,8,kv)):q("",!0)]),c("span",Cv,h(f(P)||"—"),1)]),c("span",Sv,[b(O,{name:"grip",size:14,stroke:2.6})])],40,bv))),128))],512),[[io,T(C)]])]))),128)),p.value.length?q("",!0):(v(),_("div",Mv,h(r(i)("No field matches “{q}”.",{q:t.value})),1))]),c("div",Tv,[c("div",{class:ve(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:S[3]||(S[3]=xt(C=>n.value=C.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:S[4]||(S[4]=C=>n.value=!1),onDrop:xt(Y,["prevent"]),onClick:S[5]||(S[5]=C=>s.value.click()),onKeydown:S[6]||(S[6]=Dt(C=>s.value.click(),["enter"]))},[b(O,{name:"image",size:18}),c("span",null,[c("strong",null,h(r(i)("Drop an image")),1),S[8]||(S[8]=c("br",null,null,-1)),c("span",Pv,h(r(i)("JPEG only, 200 KB maximum")),1)]),c("input",{ref_key:"fileInput",ref:s,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:D},null,544)],34),l.value?(v(),_("p",Av,h(l.value),1)):q("",!0),r(w).template.images&&r(w).template.images.length?(v(),_("ul",Ev,[(v(!0),_(re,null,_e(r(w).template.images,C=>(v(),_("li",{key:C.id,draggable:"true",title:r(i)("{name} — drag onto the label",{name:C.name}),onDragstart:P=>E(C,P),onDblclick:P=>z(C)},[c("img",{src:C.src,alt:""},null,8,Lv),c("span",zv,h(C.name),1),c("button",{class:"icon-btn sm",title:r(i)("Remove the image (and its occurrences on the label)"),onClick:xt(P=>r(Np)(C.id),["stop"])},[b(O,{name:"x",size:12})],8,Rv)],40,$v))),128))])):q("",!0)]),c("div",Iv,[b(O,{name:"info",size:13}),c("span",null,h(r(i)("Drag a field onto the label, or double-click to add it at the centre.")),1)])]))}},Dv=Re(Ov,[["__scopeId","data-v-ed05dc09"]]);function Do(e,t,n){let l=null;for(const s of e)for(const o of t){const a=o-s;Math.abs(a)<=n&&(!l||Math.abs(a)<Math.abs(l.d))&&(l={d:a,t:o})}return l}const Nv={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=le(null),l=le({w:0,h:0});let s;zt(()=>{s=new ResizeObserver(([a])=>{l.value={w:a.contentRect.width,h:a.contentRect.height}}),s.observe(n.value)}),Ft(()=>s?.disconnect());const o=[1,2,5,10,20,50,100,200,500];return Qc(()=>{const a=n.value,{w:u,h:d}=l.value;if(!a||!u||!d)return;const m=window.devicePixelRatio||1;a.width=Math.round(u*m),a.height=Math.round(d*m);const f=a.getContext("2d");f.setTransform(m,0,0,m,0,0);const p=t.orient==="h",k=p?u:d,T=p?d:u,L=t.scale,j=t.origin;f.fillStyle="#f7f8fa",f.fillRect(0,0,u,d);const Y=j,D=j+t.length*L;if(f.fillStyle="#ffffff",p?f.fillRect(Y,0,D-Y,d):f.fillRect(0,Y,u,D-Y),t.sel){f.fillStyle="rgba(36, 86, 214, 0.14)";const g=j+t.sel[0]*L,S=j+t.sel[1]*L;p?f.fillRect(g,0,S-g,d):f.fillRect(0,g,u,S-g)}const E=o.find(g=>g*L>=46)||1e3,z=[1,10,100].includes(E)?10:[2,20,200].includes(E)?4:5;let H=E/z;H*L<4&&(H=E/2);const Q=Math.floor(-j/L/H)*H,x=(k-j)/L;f.strokeStyle="#a3aab3",f.lineWidth=1,f.fillStyle="#6b737d",f.font="500 9.5px Inter, system-ui, sans-serif",f.textBaseline="top",f.beginPath();for(let g=Q;g<=x+H;g+=H){const S=Math.round(g*1e6)/1e6,C=Math.round(j+S*L)+.5,P=Math.abs(S/E-Math.round(S/E))<1e-6,X=!P&&Math.abs(S*2/E-Math.round(S*2/E))<1e-6,B=P?T:X?T*.45:T*.25;if(p?(f.moveTo(C,d),f.lineTo(C,d-B)):(f.moveTo(u,C),f.lineTo(u-B,C)),P){const ce=String(Math.round(S));p?f.fillText(ce,C+3,2):(f.save(),f.translate(2,C+3),f.rotate(Math.PI/2),f.fillText(ce,0,-9),f.restore())}}if(f.stroke(),f.strokeStyle="#d5d9df",f.beginPath(),p?(f.moveTo(0,d-.5),f.lineTo(u,d-.5)):(f.moveTo(u-.5,0),f.lineTo(u-.5,d)),f.stroke(),t.cursor!=null){const g=Math.round(j+t.cursor*L)+.5;f.strokeStyle="#2456d6",f.beginPath(),p?(f.moveTo(g,0),f.lineTo(g,d)):(f.moveTo(0,g),f.lineTo(u,g)),f.stroke()}}),(a,u)=>(v(),_("canvas",{ref_key:"cv",ref:n,class:ve(["ruler",e.orient])},null,2))}},Ba=Re(Nv,[["__scopeId","data-v-a44b84e0"]]),Bv={class:"vfoot"},Fv={class:"left"},Vv={class:"zoom"},qv=["title"],jv=["title"],Uv={key:0,class:"zmenu"},Hv=["onMousedown"],Kv=["title"],Wv=["title"],Gv=["title"],Jv={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,l=t,s=le(""),o=()=>{s.value=i("{n}%",{n:Math.round(n.zoom*100)})};Qe(()=>n.zoom,o,{immediate:!0});function a(m){const f=parseFloat(String(s.value).replace(",","."));Number.isNaN(f)?o():l("zoom",f/100),m?.target?.blur()}const u=[10,25,50,75,100,150,200,300,400,600,800],d=le(!1);return(m,f)=>(v(),_("footer",Bv,[c("div",Fv,[fl(m.$slots,"default",{},void 0)]),c("div",Vv,[c("button",{class:"icon-btn sm",title:r(i)("Zoom out (Ctrl −)"),onClick:f[0]||(f[0]=p=>l("step",-1))},[b(O,{name:"zoomOut",size:15})],8,qv),c("div",{class:"zbox",onFocusout:f[3]||(f[3]=p=>d.value=!1)},[Le(c("input",{"onUpdate:modelValue":f[1]||(f[1]=p=>s.value=p),class:"zin",spellcheck:"false",title:r(i)("Zoom (Ctrl + wheel)"),onFocus:f[2]||(f[2]=p=>{p.target.select(),d.value=!0}),onKeydown:Dt(a,["enter"]),onBlur:o},null,40,jv),[[Lt,s.value]]),d.value?(v(),_("div",Uv,[(v(),_(re,null,_e(u,p=>c("button",{key:p,class:ve({on:Math.round(e.zoom*100)===p}),onMousedown:xt(k=>{l("zoom",p/100),d.value=!1,k.target.closest(".zbox").querySelector("input").blur()},["prevent"])},h(r(i)("{n}%",{n:p})),43,Hv)),64))])):q("",!0)],32),c("button",{class:"icon-btn sm",title:r(i)("Zoom in (Ctrl +)"),onClick:f[4]||(f[4]=p=>l("step",1))},[b(O,{name:"zoomIn",size:15})],8,Kv),f[7]||(f[7]=c("span",{class:"sep"},null,-1)),c("button",{class:"btn ghost sm",title:r(i)("Fit to screen (Ctrl 0)"),onClick:f[5]||(f[5]=p=>l("fit"))},[b(O,{name:"fit",size:14}),ee(h(r(i)("Fit")),1)],8,Wv),c("button",{class:"btn ghost sm",title:r(i)("100% = actual size (Ctrl 1)"),onClick:f[6]||(f[6]=p=>l("actual"))},[b(O,{name:"actual",size:14}),ee(h(r(i)("Actual size")),1)],8,Gv)])]))}},ec=Re(Jv,[["__scopeId","data-v-4a0e3964"]]),Qv=["title"],Yv={class:"ruler-h"},Xv={class:"ruler-v"},Zv=["title","onPointerdown","onPointerenter"],e1=["onPointerdown"],t1={class:"dim"},n1=["title"],l1=["title"],s1=["title"],o1=["value"],i1=["title"],a1={class:"coord"},r1={class:"coord sel"},u1=["title"],Fa=56,Va=.1,qa=8,c1={__name:"LabelCanvas",setup(e){const t=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8],n=le(null),l=le(null),s=le({w:800,h:600}),o=le({x:0,y:0}),a=le([]),u=le(null),d=le(!1),m=le(!1),f=le(null),p=U(()=>w.template.label),k=U(()=>w.template.elements),T=U(()=>w.ui.zoom),L=U(()=>yt*T.value),j=U(()=>p.value.width*L.value),Y=U(()=>p.value.height*L.value),D=U(()=>Math.max(s.value.w,j.value+Fa*2)),E=U(()=>Math.max(s.value.h,Y.value+Fa*2)),z=U(()=>Math.round((D.value-j.value)/2)),H=U(()=>Math.round((E.value-Y.value)/2)),Q=U(()=>Je[w.ui.record]||Je[0]),x=U(()=>Ks(Ot.value)),g=U(()=>Ot.value.length===1?Ot.value[0]:null),S=A=>({left:A.x*L.value+"px",top:A.y*L.value+"px",width:A.w*L.value+"px",height:A.h*L.value+"px"}),C=U(()=>{const A=p.value.safety,$=p.value.width,I=p.value.height;return new Set(k.value.filter(V=>!V.hidden&&A>0&&(V.x<A-.01||V.y<A-.01||V.x+V.w>$-A+.01||V.y+V.h>I-A+.01)).map(V=>V.id))}),P=U(()=>{const $=w.ui.grid.step*L.value,I=10*L.value,V=[],ae=[];return I>=8&&(V.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),ae.push(`${I}px ${I}px`,`${I}px ${I}px`)),$>=6&&(V.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),ae.push(`${$}px ${$}px`,`${$}px ${$}px`)),{backgroundImage:V.join(","),backgroundSize:ae.join(",")}});let X;zt(()=>{X=new ResizeObserver(([$])=>{s.value={w:$.contentRect.width,h:$.contentRect.height}}),X.observe(n.value);const A=n.value.getBoundingClientRect();s.value={w:A.width,h:A.height},Object.assign($n,{fit:je,actual:()=>ce(1),zoomIn:()=>we(1),zoomOut:()=>we(-1)}),rn(je)}),Ft(()=>{X?.disconnect(),Object.assign($n,{fit:null,actual:null,zoomIn:null,zoomOut:null})});function B(){o.value={x:n.value.scrollLeft,y:n.value.scrollTop}}function ce(A,$,I){A=Nn(A,Va,qa);const V=n.value,ae=V.getBoundingClientRect(),ge=$??ae.left+ae.width/2,he=I??ae.top+ae.height/2,me=(ge-ae.left+V.scrollLeft-z.value)/L.value,Se=(he-ae.top+V.scrollTop-H.value)/L.value;w.ui.zoom=A,rn(()=>{V.scrollLeft=z.value+me*L.value-(ge-ae.left),V.scrollTop=H.value+Se*L.value-(he-ae.top),B()})}function we(A){const $=T.value,I=A>0?t.find(V=>V>$+.001):[...t].reverse().find(V=>V<$-.001);ce(I??$)}function je(){const A=n.value;if(!A)return;const $=A.getBoundingClientRect(),I=Nn(Math.min(($.width-80)/(p.value.width*yt),($.height-80)/(p.value.height*yt)),Va,qa);w.ui.zoom=Math.round(I*100)/100,rn(()=>{A.scrollLeft=(A.scrollWidth-A.clientWidth)/2,A.scrollTop=(A.scrollHeight-A.clientHeight)/2,B()})}let Me;Qe(()=>[p.value.width,p.value.height],()=>{clearTimeout(Me),Me=setTimeout(je,250)});function Pe(A){if(!(A.ctrlKey||A.metaKey))return;A.preventDefault();const $=Math.exp(-A.deltaY*(A.deltaMode===1?.05:.0022));ce(T.value*$,A.clientX,A.clientY)}function xe(A){const $=l.value.getBoundingClientRect();return{x:(A.clientX-$.left)/L.value,y:(A.clientY-$.top)/L.value}}function et(A){const $=p.value.width,I=p.value.height,V=p.value.safety,ae=[0,$/2,$],ge=[0,I/2,I];V>0&&(ae.push(V,$-V),ge.push(V,I-V));for(const he of k.value)A.has(he.id)||he.hidden||(ae.push(he.x,he.x+he.w/2,he.x+he.w),ge.push(he.y,he.y+he.h/2,he.y+he.h));return{xs:ae,ys:ge}}const mt=A=>Math.round(A/w.ui.grid.step)*w.ui.grid.step;let be=null;function ue(){window.addEventListener("pointermove",te),window.addEventListener("pointerup",Ae),window.addEventListener("pointercancel",Ae)}function ye(){window.removeEventListener("pointermove",te),window.removeEventListener("pointerup",Ae),window.removeEventListener("pointercancel",Ae)}function F(A,$){if($.button!==0)return;if($.stopPropagation(),$.shiftKey||$.ctrlKey||$.metaKey){if(ju(A.id),!w.ui.selected.includes(A.id))return}else w.ui.selected.includes(A.id)||(w.ui.selected=[A.id]);w.ui.panelTab="element";const I=Ot.value.filter(V=>!V.locked);I.length&&(be={kind:"move",el:A,p0:xe($),moved:!1,shift:$.shiftKey,starts:I.map(V=>({el:V,x:V.x,y:V.y})),bb:Ks(I),targets:et(new Set(I.map(V=>V.id)))},ei(),ue())}function K(A,$){if($.button!==0||!g.value)return;$.stopPropagation();const I=g.value;be={kind:"resize",el:I,dir:A,p0:xe($),r0:{x:I.x,y:I.y,w:I.w,h:I.h},targets:et(new Set([I.id]))},ei(),ue()}function R(A){if(A.button!==0)return;const $=xe(A);A.shiftKey||A.ctrlKey||A.metaKey||(w.ui.selected=[]),be={kind:"marquee",p0:$,base:[...w.ui.selected],moved:!1},ue()}function ie(A,$,I){if(I)return{v:A,g:null};const V=5/L.value;if(w.ui.smartGuides){const ae=Do([A],$==="x"?be.targets.xs:be.targets.ys,V);if(ae)return{v:ae.t,g:ae.t}}return{v:w.ui.grid.snap?mt(A):A,g:null}}function te(A){if(!be)return;const $=xe(A);if(w.ui.cursor=$,be.kind==="move"){let I=$.x-be.p0.x,V=$.y-be.p0.y;if(!be.moved&&Math.hypot(I,V)*L.value<3)return;be.moved=!0,A.shiftKey&&(Math.abs(I)>Math.abs(V)?V=0:I=0);const ae=be.bb,ge={x:ae.x+I,y:ae.y+V},he=[];if(!A.altKey){const me=5/L.value,Se=w.ui.smartGuides?Do([ge.x,ge.x+ae.w/2,ge.x+ae.w],be.targets.xs,me):null;Se?(I+=Se.d,he.push({axis:"x",pos:Se.t})):w.ui.grid.snap&&(I+=mt(ge.x)-ge.x);const Ne=w.ui.smartGuides?Do([ge.y,ge.y+ae.h/2,ge.y+ae.h],be.targets.ys,me):null;Ne?(V+=Ne.d,he.push({axis:"y",pos:Ne.t})):w.ui.grid.snap&&(V+=mt(ge.y)-ge.y)}for(const me of be.starts)me.el.x=Fe(me.x+I),me.el.y=Fe(me.y+V);a.value=he}else if(be.kind==="resize"){const{r0:I,dir:V,el:ae}=be,ge=$.x-be.p0.x,he=$.y-be.p0.y;let me=I.x,Se=I.y,Ne=I.x+I.w,Xe=I.y+I.h;const Rt=[],Vn=(ht,kt)=>(ht.g!=null&&Rt.push({axis:kt,pos:ht.g}),ht.v);V.includes("w")&&(me=Vn(ie(me+ge,"x",A.altKey),"x")),V.includes("e")&&(Ne=Vn(ie(Ne+ge,"x",A.altKey),"x")),V.includes("n")&&(Se=Vn(ie(Se+he,"y",A.altKey),"y")),V.includes("s")&&(Xe=Vn(ie(Xe+he,"y",A.altKey),"y"));const at=ae.type==="line"?.2:1,wt=ae.type==="line"?.2:1;Ne-me<at&&(V.includes("w")?me=Ne-at:Ne=me+at),Xe-Se<wt&&(V.includes("n")?Se=Xe-wt:Xe=Se+wt);const Tl=ae.type==="qr"||(ae.type==="image"?!A.shiftKey:A.shiftKey),Mn=ae.type==="qr"?1:I.w/I.h;if(Tl&&V.length===1&&(ae.type==="image"||ae.type==="qr"))if(V==="e"||V==="w"){const ht=(Ne-me)/Mn,kt=I.y+I.h/2;Se=kt-ht/2,Xe=kt+ht/2}else{const ht=(Xe-Se)*Mn,kt=I.x+I.w/2;me=kt-ht/2,Ne=kt+ht/2}if(Tl&&V.length===2){let ht=Ne-me,kt=Xe-Se;ht/kt>Mn?kt=ht/Mn:ht=kt*Mn,V.includes("w")?me=Ne-ht:Ne=me+ht,V.includes("n")?Se=Xe-kt:Xe=Se+kt}ae.x=Fe(me),ae.y=Fe(Se),ae.w=Fe(Ne-me),ae.h=Fe(Xe-Se),a.value=Rt}else if(be.kind==="marquee"){const I=Math.min(be.p0.x,$.x),V=Math.min(be.p0.y,$.y),ae=Math.abs($.x-be.p0.x),ge=Math.abs($.y-be.p0.y);if(!be.moved&&Math.hypot(ae,ge)*L.value<3)return;be.moved=!0,u.value={x:I,y:V,w:ae,h:ge};const he=k.value.filter(me=>!me.locked&&!me.hidden&&me.x<I+ae&&me.x+me.w>I&&me.y<V+ge&&me.y+me.h>V).map(me=>me.id);w.ui.selected=[...new Set([...be.base,...he])]}}function Ae(){be&&(be.kind==="move"&&!be.moved&&!be.shift&&w.ui.selected.length>1&&(w.ui.selected=[be.el.id]),be.kind!=="marquee"&&Fu(),be=null,a.value=[],u.value=null,ye())}let ot=null;function y(A){(w.ui.spaceDown||A.button===1)&&(A.preventDefault(),A.stopPropagation(),ot={x:A.clientX,y:A.clientY,sl:n.value.scrollLeft,st:n.value.scrollTop},m.value=!0,window.addEventListener("pointermove",M),window.addEventListener("pointerup",N,{once:!0}))}function M(A){n.value.scrollLeft=ot.sl-(A.clientX-ot.x),n.value.scrollTop=ot.st-(A.clientY-ot.y)}function N(){window.removeEventListener("pointermove",M),m.value=!1,ot=null}function Z(A){l.value&&(w.ui.cursor=xe(A))}function W(A){!A.dataTransfer.types.includes("text/x-field")&&!A.dataTransfer.types.includes("text/x-image")||(A.preventDefault(),A.dataTransfer.dropEffect="copy",d.value=!0,w.ui.cursor=xe(A))}function J(A){d.value=!1;const $=xe(A),I=A.dataTransfer.getData("text/x-image");if(I){A.preventDefault(),Hu(I,$.x,$.y);return}const V=A.dataTransfer.getData("text/x-field");V&&(A.preventDefault(),Uu(V,$.x,$.y))}const oe=["nw","n","ne","e","se","s","sw","w"],se=A=>({left:(A.includes("w")?0:A.includes("e")?100:50)+"%",top:(A.includes("n")?0:A.includes("s")?100:50)+"%"}),ne=U(()=>{const A=w.ui.cursor;return A?`X ${Ze(A.x,1)}  Y ${Ze(A.y,1)} mm`:"—"}),G=[.5,1,2,5];return(A,$)=>(v(),_("div",{class:ve(["canvas",{space:r(w).ui.spaceDown,panning:m.value}])},[c("div",{class:"corner",title:r(i)("Units: millimetres")},"mm",8,Qv),c("div",Yv,[b(Ba,{orient:"h",origin:z.value-o.value.x,scale:L.value,length:p.value.width,sel:x.value?[x.value.x,x.value.x+x.value.w]:null,cursor:r(w).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),c("div",Xv,[b(Ba,{orient:"v",origin:H.value-o.value.y,scale:L.value,length:p.value.height,sel:x.value?[x.value.y,x.value.y+x.value.h]:null,cursor:r(w).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),c("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:B,onWheel:Pe,onPointerdownCapture:y,onPointerdown:R,onPointermove:Z,onPointerleave:$[1]||($[1]=I=>r(w).ui.cursor=null),onDragover:W,onDragleave:$[2]||($[2]=I=>d.value=!1),onDrop:J},[c("div",{class:"stage",style:De({width:D.value+"px",height:E.value+"px"})},[c("div",{ref_key:"layer",ref:l,class:ve(["layer",{dropping:d.value}]),style:De({left:z.value+"px",top:H.value+"px",width:j.value+"px",height:Y.value+"px"})},[c("div",{class:ve(["paper",{cut:p.value.showCut}]),style:De({borderRadius:p.value.radius*L.value+"px"})},null,6),c("div",{class:"scaled",style:De({transform:`scale(${T.value})`})},[b(ho,{label:p.value,elements:k.value,record:Q.value,mode:r(w).ui.mode},null,8,["label","elements","record","mode"])],4),r(w).ui.grid.show?(v(),_("div",{key:0,class:"grid",style:De([P.value,{borderRadius:p.value.radius*L.value+"px"}])},null,4)):q("",!0),p.value.showSafety&&p.value.safety>0?(v(),_("div",{key:1,class:"safety",style:De({inset:p.value.safety*L.value+"px",borderRadius:Math.max(0,p.value.radius-p.value.safety)*L.value+"px"})},null,4)):q("",!0),(v(!0),_(re,null,_e(k.value,I=>Le((v(),_("div",{key:I.id,class:ve(["hit",{sel:r(w).ui.selected.includes(I.id),locked:I.locked,warn:C.value.has(I.id),hover:f.value===I.id,thin:I.type==="line"}]),style:De(S(I)),title:r(Fs)(I,r(w).template.fields),onPointerdown:V=>F(I,V),onPointerenter:V=>f.value=I.id,onPointerleave:$[0]||($[0]=V=>f.value=null)},null,46,Zv)),[[io,!I.hidden]])),128)),x.value&&r(Ot).length>1?(v(),_("div",{key:2,class:"multi",style:De(S(x.value))},null,4)):q("",!0),g.value&&!g.value.locked?(v(),_("div",{key:3,class:"handles",style:De(S(g.value))},[(v(),_(re,null,_e(oe,I=>c("span",{key:I,class:ve(["hdl","hdl-"+I]),style:De(se(I)),onPointerdown:V=>K(I,V)},null,46,e1)),64)),c("span",t1,h(r(Ze)(g.value.w,1))+" × "+h(r(Ze)(g.value.h,1)),1)],4)):q("",!0),(v(!0),_(re,null,_e(a.value,(I,V)=>(v(),_("div",{key:V,class:ve(["guide",I.axis]),style:De(I.axis==="x"?{left:I.pos*L.value+"px"}:{top:I.pos*L.value+"px"})},null,6))),128)),u.value?(v(),_("div",{key:4,class:"marquee",style:De(S(u.value))},null,4)):q("",!0)],6),k.value.length?q("",!0):(v(),_("div",{key:0,class:"empty-hint",style:De({top:H.value+Y.value+16+"px"})},[b(O,{name:"cursor",size:14}),ee(" "+h(r(i)("Drag a field from the list on the left to place it on the label")),1)],4))],4)],544),b(ec,{class:"foot",zoom:T.value,onZoom:ce,onStep:we,onFit:je,onActual:$[7]||($[7]=I=>ce(1))},{default:Ce(()=>[c("button",{class:ve(["icon-btn sm",{on:r(w).ui.grid.show}]),title:r(i)("Show the grid"),onClick:$[3]||($[3]=I=>r(w).ui.grid.show=!r(w).ui.grid.show)},[b(O,{name:"grid",size:15})],10,n1),c("button",{class:ve(["icon-btn sm",{on:r(w).ui.grid.snap}]),title:r(i)("Snap to grid (hold Alt while moving to ignore it)"),onClick:$[4]||($[4]=I=>r(w).ui.grid.snap=!r(w).ui.grid.snap)},[b(O,{name:"magnet",size:15})],10,l1),Le(c("select",{"onUpdate:modelValue":$[5]||($[5]=I=>r(w).ui.grid.step=I),class:"step",title:r(i)("Grid step")},[(v(),_(re,null,_e(G,I=>c("option",{key:I,value:I},h(r(Ze)(I,1))+" mm",9,o1)),64))],8,s1),[[on,r(w).ui.grid.step,void 0,{number:!0}]]),c("button",{class:ve(["icon-btn sm",{on:r(w).ui.smartGuides}]),title:r(i)("Alignment guides"),onClick:$[6]||($[6]=I=>r(w).ui.smartGuides=!r(w).ui.smartGuides)},[b(O,{name:"guides",size:15})],10,i1),$[10]||($[10]=c("span",{class:"sep"},null,-1)),c("span",a1,h(ne.value),1),x.value?(v(),_(re,{key:0},[$[8]||($[8]=c("span",{class:"sep"},null,-1)),c("span",r1,h(r(Ot).length>1?r(i)("{n} elements · {w} × {h} mm",{n:r(Ot).length,w:r(Ze)(x.value.w,1),h:r(Ze)(x.value.h,1)}):`${r(Ze)(x.value.w,1)} × ${r(Ze)(x.value.h,1)} mm`),1)],64)):q("",!0),C.value.size?(v(),_(re,{key:1},[$[9]||($[9]=c("span",{class:"sep"},null,-1)),c("span",{class:"warn-chip",title:r(i)("Elements extending beyond the safety margin")},[b(O,{name:"warning",size:13}),ee(" "+h(r(i)("{n} outside the margin",{n:C.value.size})),1)],8,u1)],64)):q("",!0)]),_:1},8,["zoom"])],2))}},d1=Re(c1,[["__scopeId","data-v-a1268141"]]),f1={class:"pages"},p1={key:0,class:"empty"},m1={class:"page-head"},h1={class:"pname"},g1={class:"muted"},v1={class:"muted"},b1=["title","onClick"],y1={key:1,class:"used-tag"},_1={key:1,class:"more"},w1={class:"info"},x1={class:"info"},k1={class:"info"},C1={class:"warn-chip"},No=12,S1={__name:"SheetPreview",setup(e){const t=le(null),n=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],l=U(()=>w.template.sheet),s=U(()=>w.template.label),o=U(()=>_n(l.value,s.value)),a=U(()=>Si(o.value,l.value,Je)),u=U(()=>w.ui.sheetZoom),d=U(()=>yt*u.value),m=U(()=>o.value.paper),f=U(()=>a.value.reduce((x,g)=>x+g.count,0)),p=U(()=>a.value.slice(0,No));zt(()=>{Object.assign($n,{fit:L,actual:()=>k(1),zoomIn:()=>T(1),zoomOut:()=>T(-1)}),rn(L)}),Ft(()=>Object.assign($n,{fit:null,actual:null,zoomIn:null,zoomOut:null}));function k(x,g,S){x=Nn(x,.1,8);const C=t.value,P=C.getBoundingClientRect(),X=(g??P.left+P.width/2)-P.left,B=(S??P.top+P.height/2)-P.top,ce=(C.scrollLeft+X)/C.scrollWidth,we=(C.scrollTop+B)/C.scrollHeight;w.ui.sheetZoom=x,rn(()=>{C.scrollLeft=ce*C.scrollWidth-X,C.scrollTop=we*C.scrollHeight-B})}function T(x){const g=u.value,S=x>0?n.find(C=>C>g+.001):[...n].reverse().find(C=>C<g-.001);k(S??g)}function L(){const x=t.value;if(!x)return;const g=x.getBoundingClientRect(),S=Math.min((g.width-96)/(m.value.w*yt),(g.height-110)/(m.value.h*yt));w.ui.sheetZoom=Math.round(Nn(S,.1,8)*100)/100,rn(()=>{x.scrollTop=0,x.scrollLeft=(x.scrollWidth-x.clientWidth)/2})}function j(x){(x.ctrlKey||x.metaKey)&&(x.preventDefault(),k(u.value*Math.exp(-x.deltaY*(x.deltaMode===1?.05:.0022)),x.clientX,x.clientY))}let Y=null;const D=le(!1);function E(x){(w.ui.spaceDown||x.button===1)&&(x.preventDefault(),Y={x:x.clientX,y:x.clientY,sl:t.value.scrollLeft,st:t.value.scrollTop},D.value=!0,window.addEventListener("pointermove",z),window.addEventListener("pointerup",()=>{window.removeEventListener("pointermove",z),D.value=!1},{once:!0}))}function z(x){t.value.scrollLeft=Y.sl-(x.clientX-Y.x),t.value.scrollTop=Y.st-(x.clientY-Y.y)}function H(x,g){x!==0||w.ui.spaceDown||(l.value.start=l.value.start===g.index?0:g.index)}const Q=x=>x+"mm";return(x,g)=>(v(),_("div",{class:ve(["sheetview",{space:r(w).ui.spaceDown,panning:D.value}])},[c("div",{ref_key:"vp",ref:t,class:"viewport scroll",onWheel:j,onPointerdown:E},[c("div",f1,[o.value.perPage?q("",!0):(v(),_("div",p1,[b(O,{name:"warning",size:18}),c("div",null,[c("strong",null,h(r(i)("No label fits on the sheet.")),1),g[1]||(g[1]=c("br",null,null,-1)),ee(" "+h(r(i)("Reduce the margins or the spacing, choose a larger paper, or force the grid.")),1)])])),(v(!0),_(re,null,_e(p.value,(S,C)=>(v(),_("div",{key:C,class:"page-wrap"},[c("div",m1,[c("span",h1,[ee(h(r(i)("Sheet {n}",{n:C+1})),1),c("span",g1," / "+h(a.value.length),1)]),c("span",v1,h(r(Ue)("{n} label","{n} labels",S.count)),1)]),c("div",{class:"page",style:De({width:m.value.w*d.value+"px",height:m.value.h*d.value+"px"})},[c("div",{class:"scaled",style:De({transform:`scale(${u.value})`,width:Q(m.value.w),height:Q(m.value.h)})},[c("div",{class:"margins",style:De({left:Q(l.value.margins.left),top:Q(l.value.margins.top),right:Q(l.value.margins.right),bottom:Q(l.value.margins.bottom)})},null,4),(v(!0),_(re,null,_e(S.cells,P=>(v(),_("div",{key:P.index,class:ve(["cell",{used:P.used,blank:!P.used&&P.rec===null,out:P.out,first:C===0}]),style:De({left:Q(P.x),top:Q(P.y),width:Q(s.value.width),height:Q(s.value.height),borderRadius:Q(s.value.radius)}),title:C===0?P.used?r(i)("Cell already used — click to start here"):r(i)("Click to start printing at this cell"):"",onClick:X=>H(C,P)},[P.rec!==null?(v(),ze(ho,{key:0,label:s.value,elements:r(w).template.elements,record:r(Je)[P.rec],mode:r(w).ui.mode,cut:s.value.showCut},null,8,["label","elements","record","mode","cut"])):P.used?(v(),_("span",y1,h(r(i)("used")),1)):q("",!0)],14,b1))),128))],4)],4)]))),128)),a.value.length>No?(v(),_("div",_1,h(r(Ue)("+ {n} sheet not shown — it will be printed.","+ {n} sheets not shown — they will be printed.",a.value.length-No)),1)):q("",!0)])],544),b(ec,{zoom:u.value,onZoom:k,onStep:T,onFit:L,onActual:g[0]||(g[0]=S=>k(1))},{default:Ce(()=>[c("span",w1,[c("strong",null,h(o.value.cols)+" × "+h(o.value.rows),1),ee(" "+h(r(i)("per sheet")),1)]),g[3]||(g[3]=c("span",{class:"sep"},null,-1)),c("span",x1,h(r(Ue)("{n} label","{n} labels",f.value))+" · "+h(r(Ue)("{n} sheet","{n} sheets",a.value.length)),1),g[4]||(g[4]=c("span",{class:"sep"},null,-1)),c("span",k1,h(r(i)("Paper {w} × {h} mm",{w:r(Ze)(m.value.w,1),h:r(Ze)(m.value.h,1)})),1),o.value.overflowX||o.value.overflowY||o.value.outsidePaper?(v(),_(re,{key:0},[g[2]||(g[2]=c("span",{class:"sep"},null,-1)),c("span",C1,[b(O,{name:"warning",size:13}),ee(" "+h(r(i)("Overflow")),1)])],64)):q("",!0)]),_:1},8,["zoom"])],2))}},M1=Re(S1,[["__scopeId","data-v-fd0edfe6"]]),ja=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],T1=[{value:300,label:i("300 · Light")},{value:400,label:i("400 · Regular")},{value:500,label:i("500 · Medium")},{value:600,label:i("600 · Semi-bold")},{value:700,label:i("700 · Bold")},{value:800,label:i("800 · Extra-bold")}],P1=["title"],A1=["value","disabled"],E1={key:1,class:"num-unit"},$1={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,l=t,s=D=>D==null||Number.isNaN(D)?"":String(o(D)).replace(".",","),o=D=>Math.round(D*10**n.decimals)/10**n.decimals,a=D=>o(Math.min(n.max,Math.max(n.min,D))),u=D=>{const E=parseFloat(String(D).replace(/\s/g,"").replace(",","."));return Number.isNaN(E)?null:E},d=le(s(n.modelValue)),m=le(!1);Qe(()=>n.modelValue,D=>{m.value||(d.value=s(D))});function f(D){d.value=D.target.value;const E=u(d.value);E!==null&&E>=n.min&&E<=n.max&&l("update:modelValue",o(E))}function p(){m.value=!1;const D=u(d.value),E=D===null?n.modelValue:a(D);E!==n.modelValue&&l("update:modelValue",E),d.value=s(E)}function k(D){if(D.key==="ArrowUp"||D.key==="ArrowDown"){D.preventDefault();const E=u(d.value)??n.modelValue,z=a(E+(D.key==="ArrowUp"?1:-1)*n.step*(D.shiftKey?10:1));d.value=s(z),l("update:modelValue",z)}else D.key==="Enter"?(p(),D.target.blur()):D.key==="Escape"&&(d.value=s(n.modelValue),D.target.blur())}let T=null;function L(D){n.disabled||D.button!==0||(D.preventDefault(),T={x:D.clientX,v:n.modelValue},ei(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",j),window.addEventListener("pointerup",Y,{once:!0}))}function j(D){const E=Math.round((D.clientX-T.x)/3),z=a(T.v+E*n.step*(D.shiftKey?10:1));d.value=s(z),l("update:modelValue",z)}function Y(){window.removeEventListener("pointermove",j),document.body.style.cursor="",T=null,Fu()}return(D,E)=>(v(),_("label",{class:ve(["num",{disabled:e.disabled,focused:m.value}]),title:e.title},[e.label?(v(),_("span",{key:0,class:"num-label",onPointerdown:L},h(e.label),33)):q("",!0),c("input",{value:d.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:f,onFocus:E[0]||(E[0]=z=>{m.value=!0,z.target.select()}),onBlur:p,onKeydown:k},null,40,A1),e.unit?(v(),_("span",E1,h(e.unit),1)):q("",!0)],10,P1))}},Ie=Re($1,[["__scopeId","data-v-1f865afe"]]),L1={class:"color"},z1=["title"],R1=["value"],I1=["value"],O1=["title"],D1={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,l=t;function s(o){let a=o.target.value.trim();if(!a||a.toLowerCase()===i("None").toLowerCase()){n.allowNone?l("update:modelValue",""):o.target.value=n.modelValue;return}a.startsWith("#")||(a="#"+a),/^#[0-9a-f]{3}$/i.test(a)&&(a="#"+[...a.slice(1)].map(u=>u+u).join("")),/^#[0-9a-f]{6}$/i.test(a)?l("update:modelValue",a.toLowerCase()):o.target.value=n.modelValue||i("None")}return(o,a)=>(v(),_("div",L1,[c("label",{class:ve(["swatch",{none:!e.modelValue}]),title:e.modelValue||r(i)("No colour")},[c("span",{class:"chip",style:De({background:e.modelValue||"transparent"})},null,4),c("input",{type:"color",value:e.modelValue||"#ffffff",onInput:a[0]||(a[0]=u=>l("update:modelValue",u.target.value))},null,40,R1)],10,z1),c("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():r(i)("None"),spellcheck:"false",onChange:s,onKeydown:a[1]||(a[1]=Dt(u=>u.target.blur(),["enter"]))},null,40,I1),e.allowNone&&e.modelValue?(v(),_("button",{key:0,type:"button",class:"icon-btn sm",title:r(i)("No colour"),onClick:a[2]||(a[2]=u=>l("update:modelValue",""))},[b(O,{name:"x",size:13})],8,O1)):q("",!0)]))}},Gn=Re(D1,[["__scopeId","data-v-18173f9d"]]),N1={class:"sec-head"},B1={class:"sec-actions"},F1={class:"sec-body"},V1={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=le(!e.collapsed);return(l,s)=>(v(),_("section",{class:ve(["sec",{closed:!n.value}])},[c("header",N1,[c("button",{type:"button",class:"sec-toggle",onClick:s[0]||(s[0]=o=>n.value=!n.value)},[b(O,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),c("span",null,h(e.title),1)]),c("div",B1,[fl(l.$slots,"actions",{},void 0)])]),Le(c("div",F1,[fl(l.$slots,"default",{},void 0)],512),[[io,n.value]])],2))}},nt=Re(V1,[["__scopeId","data-v-b8f05396"]]),q1={class:"layers"},j1=["onDragstart","onDragover","onClick"],U1={class:"nm"},H1=["title","onClick"],K1=["title","onClick"],W1={key:0,class:"hint",style:{padding:"6px 2px"}},G1={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=U(()=>w.template.elements.map((p,k)=>({el:p,i:k})).reverse());function l(p,k){k.shiftKey||k.ctrlKey||k.metaKey?ju(p.id):w.ui.selected=[p.id]}let s=null;const o=le(null);function a(p,k){s=p,k.dataTransfer.effectAllowed="move",k.dataTransfer.setData("text/x-layer",String(p))}function u(p,k){if(s===null)return;const T=k.currentTarget.getBoundingClientRect();o.value=k.clientY<T.top+T.height/2?p:p+1}function d(){o.value=null}function m(){const p=n.value.length;if(s!==null&&o.value!==null){const k=p-1-s;let T=o.value;k<T&&(T-=1),T!==k&&Vp(s,p-1-T)}s=null,d()}function f(){s=null,d()}return(p,k)=>(v(),ze(nt,{title:r(i)("Layers ({n})",{n:n.value.length})},{default:Ce(()=>[c("ul",q1,[(v(!0),_(re,null,_e(n.value,({el:T,i:L},j)=>(v(),_("li",{key:T.id,class:ve(["layer",{sel:r(w).ui.selected.includes(T.id),hidden:T.hidden,"drop-before":o.value===j,"drop-after":o.value===j+1&&j===n.value.length-1}]),draggable:"true",onDragstart:Y=>a(L,Y),onDragover:xt(Y=>u(j,Y),["prevent"]),onDrop:xt(m,["prevent"]),onDragend:f,onClick:Y=>l(T,Y)},[b(O,{name:t[T.type],size:13,class:"ti"},null,8,["name"]),c("span",U1,h(r(Fs)(T,r(w).template.fields)),1),c("button",{class:ve(["icon-btn sm",{act:T.locked}]),title:T.locked?r(i)("Unlock"):r(i)("Lock"),onClick:xt(Y=>T.locked=!T.locked,["stop"])},[b(O,{name:T.locked?"lock":"unlock",size:13},null,8,["name"])],10,H1),c("button",{class:ve(["icon-btn sm",{act:T.hidden}]),title:T.hidden?r(i)("Show"):r(i)("Hide"),onClick:xt(Y=>T.hidden=!T.hidden,["stop"])},[b(O,{name:T.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,K1)],42,j1))),128)),n.value.length?q("",!0):(v(),_("li",W1,h(r(i)("The label is empty.")),1))])]),_:1},8,["title"]))}},J1=Re(G1,[["__scopeId","data-v-ce356c78"]]),Q1={class:"eprops"},Y1={key:0,class:"empty"},X1={class:"empty-ico"},Z1={class:"empty-t"},eb={class:"hint"},tb=["innerHTML"],nb={class:"ehead"},lb={class:"eico"},sb={class:"ename"},ob={class:"hint"},ib=["title"],ab=["title"],rb={class:"row"},ub={class:"btn-group"},cb=["title","onClick"],db={class:"row"},fb={class:"btn-group"},pb=["title","disabled"],mb=["title","disabled"],hb={class:"hint"},gb={class:"g2"},vb={class:"ehead"},bb={class:"eico"},yb={class:"ename"},_b=["title"],wb={class:"hint"},xb=["title"],kb=["title"],Cb={class:"quick"},Sb={class:"btn-group"},Mb=["title","onClick"],Tb={class:"btn-group"},Pb=["title"],Ab=["title"],Eb={class:"prow"},$b={class:"lbl"},Lb=["label"],zb=["value"],Rb=["placeholder"],Ib={class:"prow"},Ob={class:"lbl"},Db=["placeholder","title"],Nb={class:"g2"},Bb={class:"row"},Fb=["title"],Vb=["value"],qb={class:"g2"},jb=["title"],Ub=["value"],Hb={key:0,class:"g2"},Kb={class:"row"},Wb={class:"row"},Gb=["title"],Jb=["title"],Qb={class:"grow"},Yb={key:1,class:"prow"},Xb={class:"lbl"},Zb=["value"],e0={key:0,class:"row"},t0={class:"prow"},n0={class:"lbl"},l0={class:"hint"},s0={class:"g2"},o0=["title"],i0=["value"],a0={class:"prow"},r0={class:"lbl"},u0={class:"prow"},c0={class:"lbl"},d0={class:"prow"},f0={class:"lbl"},p0={key:1,class:"hint"},m0={class:"prow"},h0={class:"lbl"},g0={class:"g2"},v0={class:"g2"},b0='<span class="kbd">Ctrl A</span>',y0={__name:"ElementProps",setup(e){const t=U(()=>Ot.value),n=U(()=>t.value.length===1?t.value[0]:null),l=U(()=>n.value?.style),s=U(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),o=U(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),a={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},u=[{value:"contain",label:i("Contain"),title:i("Whole image, proportions kept")},{value:"cover",label:i("Fill"),title:i("Fills the box, proportions kept (crops)")},{value:"stretch",label:i("Stretch"),title:i("Fills the box by distorting the image")}],d=U(()=>{const Q=Ps.value.map(C=>({label:C.label,fields:C.fields.filter(P=>!P.kind||["text","date","free"].includes(P.kind))})).filter(C=>C.fields.length),x=new Set(Q.flatMap(C=>C.fields.map(P=>P.key))),g=Object.entries(w.template.fields||{}).filter(([C])=>!x.has(C)).map(([C,P])=>({key:C,label:P&&P.label||C})),S=n.value?.source;return S&&!x.has(S)&&!g.some(C=>C.key===S)&&g.push({key:S,label:S}),g.length&&Q.unshift({label:i("In this template"),fields:g}),Q});function m(){const Q=n.value?.source;if(!fe||!gl(Q)||w.template.fields[Q])return;const x=Ei(Q);x&&(w.template.fields[Q]=x)}const f={text:i("e.g. “OA”, “Dep.”"),barcode:i("e.g. “INV-”"),qr:i("e.g. “https://…”")},p={text:i("Text placed before the value"),barcode:i("Fixed text encoded before the value, in the barcode"),qr:i("Fixed text encoded before the value, for example the start of a web address")},k=[{value:"text",label:i("Text"),icon:"text"},{value:"barcode",label:i("Barcode"),icon:"barcode"},{value:"qr",label:i("QR"),icon:"qr"}],T=[{value:"left",icon:"textLeft",title:i("Align left")},{value:"center",icon:"textCenter",title:i("Centre")},{value:"right",icon:"textRight",title:i("Align right")},{value:"justify",icon:"textJustify",title:i("Justify")}],L=[{value:"top",icon:"vTop",title:i("At the top")},{value:"middle",icon:"vMiddle",title:i("In the middle")},{value:"bottom",icon:"vBottom",title:i("At the bottom")}],j=[{value:"wrap",label:i("Wrap lines")},{value:"nowrap",label:i("One line, truncated")},{value:"shrink",label:i("Shrink to fit (multi-line)")},{value:"shrinkLine",label:i("One line, shrunk to fit")}],Y=[{value:"solid",label:i("Solid")},{value:"dashed",label:i("Dashed")},{value:"dotted",label:i("Dotted")}],D=[{m:"left",icon:"alignLeft",t:i("Align left"),tl:i("Align left on the label")},{m:"hcenter",icon:"alignHCenter",t:i("Centre horizontally"),tl:i("Centre horizontally on the label")},{m:"right",icon:"alignRight",t:i("Align right"),tl:i("Align right on the label")},{m:"top",icon:"alignTop",t:i("Align top"),tl:i("Align top on the label")},{m:"vcenter",icon:"alignVCenter",t:i("Centre vertically"),tl:i("Centre vertically on the label")},{m:"bottom",icon:"alignBottom",t:i("Align bottom"),tl:i("Align bottom on the label")}];function E(Q){const x=n.value;if(x.type!==Q){if(Q==="barcode"&&(Object.assign(x.style,{font:"plex-mono",size:Math.min(x.style.size,6),align:"center",padding:0}),x.h=Math.max(x.h,8)),Q==="qr"){const g=Math.max(8,Math.min(x.w,x.h,20));x.w=g,x.h=g,x.style.padding=0}Q==="text"&&x.source===null&&(x.source="free"),x.type=Q}}const z=U(()=>t.value.length>1?Ks(t.value):null);function H(Q,x){const g=x-z.value[Q];t.value.forEach(S=>{S.locked||(S[Q]=Fe(S[Q]+g))})}return(Q,x)=>(v(),_("div",Q1,[t.value.length?n.value?(v(),_(re,{key:2},[c("div",vb,[c("span",bb,[b(O,{name:a[n.value.type],size:15},null,8,["name"])]),c("div",yb,[c("strong",{title:r(Fs)(n.value,r(w).template.fields)},h(r(Fs)(n.value,r(w).template.fields)),9,_b),c("span",wb,h({text:r(i)("Text box"),barcode:r(i)("Barcode"),qr:r(i)("QR code"),line:r(i)("Line"),rect:r(i)("Rectangle"),image:r(i)("Image")}[n.value.type]),1)]),c("button",{class:"icon-btn",title:r(i)("Duplicate (Ctrl D)"),onClick:x[6]||(x[6]=(...g)=>r(Nl)&&r(Nl)(...g))},[b(O,{name:"copy",size:15})],8,xb),c("button",{class:"icon-btn danger",title:r(i)("Delete (Del)"),onClick:x[7]||(x[7]=(...g)=>r(Dl)&&r(Dl)(...g))},[b(O,{name:"trash",size:15})],8,kb)]),c("div",Cb,[c("div",Sb,[(v(),_(re,null,_e(D,g=>c("button",{key:g.m,class:"icon-btn",title:g.tl,onClick:S=>r(za)(g.m)},[b(O,{name:g.icon,size:15},null,8,["name"])],8,Mb)),64))]),c("div",Tb,[c("button",{class:"icon-btn",title:r(i)("Bring to front"),onClick:x[8]||(x[8]=g=>r(Ia)("front"))},[b(O,{name:"front",size:15})],8,Pb),c("button",{class:"icon-btn",title:r(i)("Send to back"),onClick:x[9]||(x[9]=g=>r(Ia)("back"))},[b(O,{name:"back",size:15})],8,Ab)])]),s.value?(v(),ze(nt,{key:0,title:r(i)("Content")},{default:Ce(()=>[c("div",Eb,[c("span",$b,h(r(i)("Source")),1),Le(c("select",{"onUpdate:modelValue":x[10]||(x[10]=g=>n.value.source=g),class:"select",onChange:m},[(v(!0),_(re,null,_e(d.value,g=>(v(),_("optgroup",{key:g.label,label:g.label},[(v(!0),_(re,null,_e(g.fields,S=>(v(),_("option",{key:S.key,value:S.key},h(S.label),9,zb))),128))],8,Lb))),128))],544),[[on,n.value.source]])]),n.value.source==="free"?Le((v(),_("textarea",{key:0,"onUpdate:modelValue":x[11]||(x[11]=g=>n.value.text=g),class:"textarea",rows:"2",placeholder:r(i)("Enter the text")},null,8,Rb)),[[Lt,n.value.text]]):q("",!0),c("div",Ib,[c("span",Ob,h(r(i)("Prefix")),1),Le(c("input",{"onUpdate:modelValue":x[12]||(x[12]=g=>n.value.prefix=g),class:"input",placeholder:f[n.value.type],title:p[n.value.type],spellcheck:"false"},null,8,Db),[[Lt,n.value.prefix]])]),b(Ut,{"model-value":n.value.type,options:k,stretch:"",title:r(i)("Rendering"),"onUpdate:modelValue":E},null,8,["model-value","title"])]),_:1},8,["title"])):q("",!0),b(nt,{title:r(i)("Position and size")},{default:Ce(()=>[c("div",Nb,[b(Ie,{modelValue:n.value.x,"onUpdate:modelValue":x[13]||(x[13]=g=>n.value.x=g),label:"X",unit:"mm",step:.5,title:r(i)("Horizontal position")},null,8,["modelValue","title"]),b(Ie,{modelValue:n.value.y,"onUpdate:modelValue":x[14]||(x[14]=g=>n.value.y=g),label:"Y",unit:"mm",step:.5,title:r(i)("Vertical position")},null,8,["modelValue","title"]),b(Ie,{modelValue:n.value.w,"onUpdate:modelValue":x[15]||(x[15]=g=>n.value.w=g),label:r(i)("W"),unit:"mm",step:.5,min:.2,title:r(i)("Width")},null,8,["modelValue","label","title"]),b(Ie,{modelValue:n.value.h,"onUpdate:modelValue":x[16]||(x[16]=g=>n.value.h=g),label:r(i)("H"),unit:"mm",step:.5,min:.2,title:r(i)("Height")},null,8,["modelValue","label","title"])]),c("div",Bb,[b(wn,{modelValue:n.value.locked,"onUpdate:modelValue":x[17]||(x[17]=g=>n.value.locked=g)},{default:Ce(()=>[ee(h(r(i)("Lock")),1)]),_:1},8,["modelValue"]),x[43]||(x[43]=c("span",{class:"spacer"},null,-1)),b(wn,{modelValue:n.value.hidden,"onUpdate:modelValue":x[18]||(x[18]=g=>n.value.hidden=g)},{default:Ce(()=>[ee(h(r(i)("Hide")),1)]),_:1},8,["modelValue"])])]),_:1},8,["title"]),o.value?(v(),ze(nt,{key:1,title:n.value.type==="barcode"?r(i)("Text under the code"):r(i)("Typography")},{default:Ce(()=>[Le(c("select",{"onUpdate:modelValue":x[19]||(x[19]=g=>l.value.font=g),class:"select",title:r(i)("Font"),style:De({fontFamily:r(ja).find(g=>g.id===l.value.font)?.css})},[(v(!0),_(re,null,_e(r(ja),g=>(v(),_("option",{key:g.id,value:g.id},h(g.label),9,Vb))),128))],12,Fb),[[on,l.value.font]]),c("div",qb,[b(Ie,{modelValue:l.value.size,"onUpdate:modelValue":x[20]||(x[20]=g=>l.value.size=g),label:r(i)("Size"),unit:"pt",step:.5,min:2,max:400,decimals:2,title:r(i)("Size in points")},null,8,["modelValue","label","title"]),Le(c("select",{"onUpdate:modelValue":x[21]||(x[21]=g=>l.value.weight=g),class:"select",title:r(i)("Weight")},[(v(!0),_(re,null,_e(r(T1),g=>(v(),_("option",{key:g.value,value:g.value},h(g.label),9,Ub))),128))],8,jb),[[on,l.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(v(),_("div",Hb,[b(Ie,{modelValue:l.value.lineHeight,"onUpdate:modelValue":x[22]||(x[22]=g=>l.value.lineHeight=g),label:r(i)("Lead."),step:.05,min:.6,max:3,title:r(i)("Leading (multiple of the font size)")},null,8,["modelValue","label","title"]),b(Ie,{modelValue:l.value.letterSpacing,"onUpdate:modelValue":x[23]||(x[23]=g=>l.value.letterSpacing=g),label:r(i)("Track."),unit:"pt",step:.1,min:-2,max:10,title:r(i)("Tracking (letter spacing)")},null,8,["modelValue","label","title"])])):q("",!0),c("div",Kb,[b(Ut,{modelValue:l.value.align,"onUpdate:modelValue":x[24]||(x[24]=g=>l.value.align=g),options:n.value.type==="text"?T:T.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(v(),ze(Ut,{key:0,modelValue:l.value.valign,"onUpdate:modelValue":x[25]||(x[25]=g=>l.value.valign=g),options:L,"icon-only":""},null,8,["modelValue"])):q("",!0)]),c("div",Wb,[c("button",{class:ve(["icon-btn",{on:l.value.italic}]),title:r(i)("Italic"),onClick:x[26]||(x[26]=g=>l.value.italic=!l.value.italic)},[b(O,{name:"italic",size:15})],10,Gb),n.value.type==="text"?(v(),_("button",{key:0,class:ve(["icon-btn",{on:l.value.uppercase}]),title:r(i)("Uppercase"),onClick:x[27]||(x[27]=g=>l.value.uppercase=!l.value.uppercase)},[b(O,{name:"caseUpper",size:15})],10,Jb)):q("",!0),c("div",Qb,[b(Gn,{modelValue:l.value.color,"onUpdate:modelValue":x[28]||(x[28]=g=>l.value.color=g)},null,8,["modelValue"])])]),n.value.type==="text"?(v(),_("div",Yb,[c("span",Xb,h(r(i)("Overflow")),1),Le(c("select",{"onUpdate:modelValue":x[29]||(x[29]=g=>l.value.fit=g),class:"select"},[(v(),_(re,null,_e(j,g=>c("option",{key:g.value,value:g.value},h(g.label),9,Zb)),64))],512),[[on,l.value.fit]])])):q("",!0)]),_:1},8,["title"])):q("",!0),n.value.type==="barcode"||n.value.type==="qr"?(v(),ze(nt,{key:2,title:r(i)("Code")},{default:Ce(()=>[n.value.type==="barcode"?(v(),_("div",e0,[b(wn,{modelValue:n.value.code.showText,"onUpdate:modelValue":x[30]||(x[30]=g=>n.value.code.showText=g)},{default:Ce(()=>[ee(h(r(i)("Show the value under the code")),1)]),_:1},8,["modelValue"])])):q("",!0),c("div",t0,[c("span",n0,h(r(i)("Colour")),1),b(Gn,{modelValue:l.value.color,"onUpdate:modelValue":x[31]||(x[31]=g=>l.value.color=g)},null,8,["modelValue"])]),c("p",l0,h(r(i)("Simulated rendering: stable pattern derived from the value, not readable by a scanner.")),1)]),_:1},8,["title"])):q("",!0),n.value.type==="line"||n.value.type==="rect"?(v(),ze(nt,{key:3,title:r(i)("Stroke")},{default:Ce(()=>[c("div",s0,[b(Ie,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":x[32]||(x[32]=g=>n.value.shape.strokeWidth=g),label:r(i)("Thick."),unit:"mm",step:.05,min:0,max:20,title:r(i)("Stroke thickness")},null,8,["modelValue","label","title"]),Le(c("select",{"onUpdate:modelValue":x[33]||(x[33]=g=>n.value.shape.dash=g),class:"select",title:r(i)("Stroke style")},[(v(),_(re,null,_e(Y,g=>c("option",{key:g.value,value:g.value},h(g.label),9,i0)),64))],8,o0),[[on,n.value.shape.dash]])]),c("div",a0,[c("span",r0,h(r(i)("Colour")),1),b(Gn,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":x[34]||(x[34]=g=>n.value.shape.strokeColor=g)},null,8,["modelValue"])]),n.value.type==="rect"?(v(),_(re,{key:0},[c("div",u0,[c("span",c0,h(r(i)("Background")),1),b(Gn,{modelValue:n.value.shape.fill,"onUpdate:modelValue":x[35]||(x[35]=g=>n.value.shape.fill=g),"allow-none":""},null,8,["modelValue"])]),c("div",d0,[c("span",f0,h(r(i)("Corners")),1),b(Ie,{modelValue:l.value.radius,"onUpdate:modelValue":x[36]||(x[36]=g=>l.value.radius=g),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):q("",!0),n.value.type==="line"?(v(),_("p",p0,h(r(i)("The line follows the longer side of its box: horizontal if the box is wider than it is tall.")),1)):q("",!0)]),_:1},8,["title"])):q("",!0),n.value.type==="image"?(v(),ze(nt,{key:4,title:r(i)("Image")},{default:Ce(()=>[b(Ut,{modelValue:n.value.fit,"onUpdate:modelValue":x[37]||(x[37]=g=>n.value.fit=g),options:u,stretch:"",title:r(i)("Image fit")},null,8,["modelValue","title"])]),_:1},8,["title"])):q("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(v(),ze(nt,{key:5,title:r(i)("Box")},{default:Ce(()=>[c("div",m0,[c("span",h0,h(r(i)("Background")),1),b(Gn,{modelValue:l.value.bg,"onUpdate:modelValue":x[38]||(x[38]=g=>l.value.bg=g),"allow-none":""},null,8,["modelValue"])]),c("div",g0,[b(Ie,{modelValue:l.value.padding,"onUpdate:modelValue":x[39]||(x[39]=g=>l.value.padding=g),label:r(i)("Padding"),unit:"mm",step:.1,min:0,max:50,title:r(i)("Inner padding")},null,8,["modelValue","label","title"]),b(Ie,{modelValue:l.value.radius,"onUpdate:modelValue":x[40]||(x[40]=g=>l.value.radius=g),label:r(i)("Corners"),unit:"mm",step:.5,min:0,title:r(i)("Corner radius")},null,8,["modelValue","label","title"])]),c("div",v0,[b(Ie,{modelValue:l.value.borderWidth,"onUpdate:modelValue":x[41]||(x[41]=g=>l.value.borderWidth=g),label:r(i)("Border"),unit:"mm",step:.05,min:0,max:10,title:r(i)("Border thickness")},null,8,["modelValue","label","title"]),b(Gn,{modelValue:l.value.borderColor,"onUpdate:modelValue":x[42]||(x[42]=g=>l.value.borderColor=g)},null,8,["modelValue"])])]),_:1},8,["title"])):q("",!0)],64)):(v(),_(re,{key:1},[c("div",nb,[c("span",lb,[b(O,{name:"layers",size:15})]),c("div",sb,[c("strong",null,h(r(i)("{n} elements",{n:t.value.length})),1),c("span",ob,h(r(i)("Multiple selection")),1)]),c("button",{class:"icon-btn",title:r(i)("Duplicate (Ctrl D)"),onClick:x[0]||(x[0]=(...g)=>r(Nl)&&r(Nl)(...g))},[b(O,{name:"copy",size:15})],8,ib),c("button",{class:"icon-btn danger",title:r(i)("Delete (Del)"),onClick:x[1]||(x[1]=(...g)=>r(Dl)&&r(Dl)(...g))},[b(O,{name:"trash",size:15})],8,ab)]),b(nt,{title:r(i)("Align and distribute")},{default:Ce(()=>[c("div",rb,[c("div",ub,[(v(),_(re,null,_e(D,g=>c("button",{key:g.m,class:"icon-btn",title:g.t,onClick:S=>r(za)(g.m)},[b(O,{name:g.icon,size:15},null,8,["name"])],8,cb)),64))])]),c("div",db,[c("div",fb,[c("button",{class:"icon-btn",title:r(i)("Distribute horizontally (3 elements or more)"),disabled:t.value.length<3,onClick:x[2]||(x[2]=g=>r(Ra)("x"))},[b(O,{name:"distributeH",size:15})],8,pb),c("button",{class:"icon-btn",title:r(i)("Distribute vertically (3 elements or more)"),disabled:t.value.length<3,onClick:x[3]||(x[3]=g=>r(Ra)("y"))},[b(O,{name:"distributeV",size:15})],8,mb)]),c("span",hb,h(r(i)("Aligned to the bounds of the selection")),1)])]),_:1},8,["title"]),b(nt,{title:r(i)("Position")},{default:Ce(()=>[c("div",gb,[b(Ie,{label:"X",unit:"mm","model-value":r(Fe)(z.value.x),"onUpdate:modelValue":x[4]||(x[4]=g=>H("x",g))},null,8,["model-value"]),b(Ie,{label:"Y",unit:"mm","model-value":r(Fe)(z.value.y),"onUpdate:modelValue":x[5]||(x[5]=g=>H("y",g))},null,8,["model-value"])])]),_:1},8,["title"])],64)):(v(),_("div",Y1,[c("div",X1,[b(O,{name:"cursor",size:20})]),c("div",Z1,h(r(i)("No element selected")),1),c("div",eb,[ee(h(r(i)("Click an element on the label, or draw a frame to select several."))+" ",1),c("span",{innerHTML:r(i)("{key} selects everything.",{key:b0})},null,8,tb)])])),b(J1)]))}},_0=Re(y0,[["__scopeId","data-v-1b2a5e4a"]]),w0={class:"prow"},x0={class:"lbl"},k0={class:"prow"},C0={class:"lbl"},S0=["value"],M0={value:"",disabled:""},T0=["value"],P0={class:"size-row"},A0=["title"],E0={class:"hint"},$0={class:"prow"},L0={class:"lbl"},z0={class:"prow"},R0={class:"lbl"},I0={class:"prow"},O0={class:"lbl"},D0={key:0,class:"note warn"},N0={key:1,class:"hint"},B0={__name:"LabelProps",setup(e){const t=U(()=>w.template.label),n=U(()=>ws.find(u=>Math.abs(u.w-t.value.width)<.01&&Math.abs(u.h-t.value.height)<.01)?.id||""),l=U(()=>ws.find(u=>Math.abs(u.h-t.value.width)<.01&&Math.abs(u.w-t.value.height)<.01));function s(u){const d=ws.find(m=>m.id===u);d&&Oa(d.w,d.h)}function o(){Oa(t.value.height,t.value.width)}const a=U(()=>{const u=t.value.safety;return w.template.elements.filter(d=>!d.hidden&&(d.x<u-.01||d.y<u-.01||d.x+d.w>t.value.width-u+.01||d.y+d.h>t.value.height-u+.01)).length});return(u,d)=>(v(),_("div",null,[b(nt,{title:r(i)("Template")},{default:Ce(()=>[c("div",w0,[c("span",x0,h(r(i)("Name")),1),Le(c("input",{"onUpdate:modelValue":d[0]||(d[0]=m=>r(w).template.name=m),class:"input",spellcheck:"false"},null,512),[[Lt,r(w).template.name]])])]),_:1},8,["title"]),b(nt,{title:r(i)("Label size")},{default:Ce(()=>[c("div",k0,[c("span",C0,h(r(i)("Preset")),1),c("select",{class:"select",value:n.value,onChange:d[1]||(d[1]=m=>s(m.target.value))},[c("option",M0,h(l.value?r(i)("{name} (rotated)",{name:l.value.label}):r(i)("Custom size")),1),(v(!0),_(re,null,_e(r(ws),m=>(v(),_("option",{key:m.id,value:m.id},h(m.label),9,T0))),128))],40,S0)]),c("div",P0,[b(Ie,{"model-value":t.value.width,label:r(i)("W"),unit:"mm",step:1,min:r(Ro),max:r(Io),title:r(i)("Width"),"onUpdate:modelValue":d[2]||(d[2]=m=>t.value.width=m)},null,8,["model-value","label","min","max","title"]),c("button",{class:"icon-btn",title:r(i)("Swap width and height"),onClick:o},[b(O,{name:"swap",size:15})],8,A0),b(Ie,{"model-value":t.value.height,label:r(i)("H"),unit:"mm",step:1,min:r(Ro),max:r(Io),title:r(i)("Height"),"onUpdate:modelValue":d[3]||(d[3]=m=>t.value.height=m)},null,8,["model-value","label","min","max","title"])]),c("p",E0,h(r(i)("From {min} to {max} mm (full A3 page).",{min:r(Ro),max:r(Io)})),1)]),_:1},8,["title"]),b(nt,{title:r(i)("Appearance")},{default:Ce(()=>[c("div",$0,[c("span",L0,h(r(i)("Background")),1),b(Gn,{modelValue:t.value.bg,"onUpdate:modelValue":d[4]||(d[4]=m=>t.value.bg=m)},null,8,["modelValue"])]),c("div",z0,[c("span",R0,h(r(i)("Rounded corners")),1),b(Ie,{modelValue:t.value.radius,"onUpdate:modelValue":d[5]||(d[5]=m=>t.value.radius=m),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),b(wn,{modelValue:t.value.showCut,"onUpdate:modelValue":d[6]||(d[6]=m=>t.value.showCut=m)},{default:Ce(()=>[ee(h(r(i)("Show the cut border")),1)]),_:1},8,["modelValue"])]),_:1},8,["title"]),b(nt,{title:r(i)("Safety margin")},{default:Ce(()=>[c("div",I0,[c("span",O0,h(r(i)("Margin")),1),b(Ie,{modelValue:t.value.safety,"onUpdate:modelValue":d[7]||(d[7]=m=>t.value.safety=m),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),b(wn,{modelValue:t.value.showSafety,"onUpdate:modelValue":d[8]||(d[8]=m=>t.value.showSafety=m)},{default:Ce(()=>[ee(h(r(i)("Show the margin (dotted line)")),1)]),_:1},8,["modelValue"]),a.value?(v(),_("div",D0,[b(O,{name:"warning",size:14}),c("span",null,h(r(Ue)("{n} element extends beyond the safety margin; trimming may crop it.","{n} elements extend beyond the safety margin; trimming may crop them.",a.value)),1)])):(v(),_("p",N0,h(r(i)("Inner area where content is safe from cutting tolerances.")),1))]),_:1},8,["title"])]))}},F0=Re(B0,[["__scopeId","data-v-7f696794"]]),V0={key:0,class:"g2"},q0={class:"g2"},j0=["title"],U0={class:"g2"},H0={class:"g2"},K0={class:"summary"},W0={class:"big"},G0={class:"hint"},J0={key:0,class:"note warn"},Q0={key:1,class:"note warn"},Y0={class:"g2"},X0={class:"hint"},Z0={class:"row"},ey={class:"recs"},ty={class:"rec"},ny=["checked","onChange"],ly={class:"rnum"},sy=["title"],oy={key:0,class:"rid"},iy={class:"hint"},ay={class:"print-box"},ry=["innerHTML"],uy=["disabled"],cy={class:"hint"},dy={__name:"SheetProps",setup(e){const t=U(()=>w.template.sheet),n=U(()=>w.template.label),l=U(()=>_n(t.value,n.value)),s=U(()=>Si(l.value,t.value,Je)),o=U(()=>s.value.reduce((D,E)=>D+E.count,0)),a=U(()=>uo(t.value,Je)),u=[...Ii.map(D=>({value:D.id,label:D.id})),{value:"custom",label:i("Custom")}],d=[{value:"portrait",label:i("Portrait"),icon:"portrait"},{value:"landscape",label:i("Landscape"),icon:"landscape"}],m=[{value:"successive",label:i("In sequence"),title:i("Records one after another, each repeated by the number of copies")},{value:"page",label:i("One sheet per record"),title:i("Each record fills a whole sheet")}];function f(D){D&&(t.value.cols=Math.max(1,l.value.cols),t.value.rows=Math.max(1,l.value.rows)),t.value.force=D}function p(){const D=l.value.paper,E=t.value.margins,z=l.value.usedW,H=l.value.usedH;E.left=E.right=Fe(Math.max(0,(D.w-z)/2)),E.top=E.bottom=Fe(Math.max(0,(D.h-H)/2))}function k(D){const E=new Set(a.value);E.has(D)?E.delete(D):E.add(D);const z=Je.map((H,Q)=>Q).filter(H=>E.has(H));t.value.records=z.length===Je.length?null:z}function T(D){t.value.records=D?null:[]}const L=U(()=>l.value.outsidePaper?i("Some labels fall outside the paper (in red in the preview)."):l.value.overflowX&&l.value.overflowY?i("The grid overflows the margins in width and in height."):l.value.overflowX?i("The grid overflows the margins in width."):i("The grid overflows the margins in height.")),j=U(()=>{const D={w:Ze(l.value.usedW,1),h:Ze(l.value.usedH,1),aw:Ze(l.value.availW,1),ah:Ze(l.value.availH,1)};return t.value.force?i("Footprint {w} × {h} mm of {aw} × {ah} mm usable",D):i("Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically",D)}),Y=U(()=>i("{labels} on {sheets}",{labels:Ue("<strong>{n}</strong> label","<strong>{n}</strong> labels",o.value),sheets:Ue("<strong>{n}</strong> sheet","<strong>{n}</strong> sheets",s.value.length)}));return(D,E)=>(v(),_("div",null,[b(nt,{title:r(i)("Paper")},{default:Ce(()=>[b(Ut,{modelValue:t.value.paper,"onUpdate:modelValue":E[0]||(E[0]=z=>t.value.paper=z),options:u,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(v(),_("div",V0,[b(Ie,{modelValue:t.value.custom.w,"onUpdate:modelValue":E[1]||(E[1]=z=>t.value.custom.w=z),label:r(i)("W"),unit:"mm",step:1,min:20,max:1e3,title:r(i)("Paper width")},null,8,["modelValue","label","title"]),b(Ie,{modelValue:t.value.custom.h,"onUpdate:modelValue":E[2]||(E[2]=z=>t.value.custom.h=z),label:r(i)("H"),unit:"mm",step:1,min:20,max:1e3,title:r(i)("Paper height")},null,8,["modelValue","label","title"])])):q("",!0),b(Ut,{modelValue:t.value.orientation,"onUpdate:modelValue":E[3]||(E[3]=z=>t.value.orientation=z),options:d,stretch:""},null,8,["modelValue"]),b(wn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":E[4]||(E[4]=z=>t.value.allowPaperChange=z),title:r(i)("The “Print labels” screen will then offer A5, A4 or A3")},{default:Ce(()=>[ee(h(r(i)("Allow choosing the paper when printing")),1)]),_:1},8,["modelValue","title"])]),_:1},8,["title"]),b(nt,{title:r(i)("Sheet margins")},{default:Ce(()=>[c("div",q0,[b(Ie,{modelValue:t.value.margins.top,"onUpdate:modelValue":E[5]||(E[5]=z=>t.value.margins.top=z),label:r(i)("Top"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),b(Ie,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":E[6]||(E[6]=z=>t.value.margins.bottom=z),label:r(i)("Bottom"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),b(Ie,{modelValue:t.value.margins.left,"onUpdate:modelValue":E[7]||(E[7]=z=>t.value.margins.left=z),label:r(i)("Left"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),b(Ie,{modelValue:t.value.margins.right,"onUpdate:modelValue":E[8]||(E[8]=z=>t.value.margins.right=z),label:r(i)("Right"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"])]),c("button",{class:"btn ghost small",title:r(i)("Even out the margins to centre the grid of labels"),onClick:p},[b(O,{name:"center",size:14}),ee(" "+h(r(i)("Centre the grid on the page")),1)],8,j0)]),_:1},8,["title"]),b(nt,{title:r(i)("Spacing")},{default:Ce(()=>[c("div",U0,[b(Ie,{modelValue:t.value.gap.h,"onUpdate:modelValue":E[9]||(E[9]=z=>t.value.gap.h=z),label:r(i)("Horiz."),unit:"mm",step:.5,min:0,title:r(i)("Space between columns")},null,8,["modelValue","label","title"]),b(Ie,{modelValue:t.value.gap.v,"onUpdate:modelValue":E[10]||(E[10]=z=>t.value.gap.v=z),label:r(i)("Vert."),unit:"mm",step:.5,min:0,title:r(i)("Space between rows")},null,8,["modelValue","label","title"])])]),_:1},8,["title"]),b(nt,{title:r(i)("Grid")},{default:Ce(()=>[b(wn,{"model-value":t.value.force,"onUpdate:modelValue":f},{default:Ce(()=>[ee(h(r(i)("Force the number of columns and rows")),1)]),_:1},8,["model-value"]),c("div",H0,[b(Ie,{"model-value":t.value.force?t.value.cols:l.value.autoCols,label:r(i)("Cols"),step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":E[11]||(E[11]=z=>t.value.cols=z)},null,8,["model-value","label","disabled"]),b(Ie,{"model-value":t.value.force?t.value.rows:l.value.autoRows,label:r(i)("Rows"),step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":E[12]||(E[12]=z=>t.value.rows=z)},null,8,["model-value","label","disabled"])]),c("div",K0,[c("div",W0,[ee(h(l.value.cols)+" × "+h(l.value.rows)+" ",1),c("span",null,h(r(i)("= {n} labels per sheet",{n:l.value.perPage})),1)]),c("div",G0,h(j.value),1)]),l.value.overflowX||l.value.overflowY||l.value.outsidePaper?(v(),_("div",J0,[b(O,{name:"warning",size:14}),c("span",null,h(L.value)+" "+h(r(i)("Reduce the grid, the margins or the spacing.")),1)])):l.value.perPage?q("",!0):(v(),_("div",Q0,[b(O,{name:"warning",size:14}),c("span",null,h(r(i)("No label fits in the usable area.")),1)]))]),_:1},8,["title"]),b(nt,{title:r(i)("Fill order")},{default:Ce(()=>[b(Ut,{modelValue:t.value.fill,"onUpdate:modelValue":E[13]||(E[13]=z=>t.value.fill=z),options:m,stretch:""},null,8,["modelValue"]),c("div",Y0,[b(Ie,{modelValue:t.value.copies,"onUpdate:modelValue":E[14]||(E[14]=z=>t.value.copies=z),label:r(i)("Copies"),step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:r(i)("Number of labels per record")},null,8,["modelValue","label","disabled","title"]),b(Ie,{"model-value":t.value.start+1,label:r(i)("1st cell"),step:1,min:1,max:Math.max(1,l.value.perPage),decimals:0,title:r(i)("First free cell on a partly used sheet"),"onUpdate:modelValue":E[15]||(E[15]=z=>t.value.start=z-1)},null,8,["model-value","label","max","title"])]),c("p",X0,h(r(i)("Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.")),1)]),_:1},8,["title"]),b(nt,{title:r(i)("Records ({n}/{total})",{n:a.value.length,total:r(Je).length})},{default:Ce(()=>[c("div",Z0,[c("button",{class:"btn ghost small",onClick:E[16]||(E[16]=z=>T(!0))},h(r(i)("Select all")),1),c("button",{class:"btn ghost small",onClick:E[17]||(E[17]=z=>T(!1))},h(r(i)("Select none")),1)]),c("ul",ey,[(v(!0),_(re,null,_e(r(Je),(z,H)=>(v(),_("li",{key:H},[c("label",ty,[c("input",{type:"checkbox",checked:a.value.includes(H),onChange:Q=>k(H)},null,40,ny),c("span",ly,h(H+1),1),c("span",{class:"rtxt",title:r(Bs)(z)},[z.ct_id?(v(),_("span",oy,h(z.ct_id),1)):q("",!0),c("span",iy,h(z.ct_id?`${z.op_nom} · ${z.mo_categorie}`:r(Bs)(z)),1)],8,sy)])]))),128))])]),_:1},8,["title"]),c("div",ay,[c("div",{class:"totals",innerHTML:Y.value},null,8,ry),c("button",{class:"btn primary",disabled:!o.value,onClick:E[18]||(E[18]=(...z)=>r(ls)&&r(ls)(...z))},[b(O,{name:"print",size:15}),ee(" "+h(r(i)("Print the sheet")),1)],8,uy),c("p",cy,h(r(i)("In the print dialog: 100% scale, no margins or headers.")),1)])]))}},fy=Re(dy,[["__scopeId","data-v-356aaba2"]]),py={class:"props"},my={class:"tabs",role:"tablist"},hy=["aria-selected","onClick"],gy={key:0,class:"badge"},vy=["title"],by={class:"body scroll"},yy={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:i("Element"),icon:"cursor"},{id:"label",label:i("Label"),icon:"label"},{id:"sheet",label:i("Sheet"),icon:"sheet"}],n=U(()=>w.ui.selected.length);return(l,s)=>(v(),_("aside",py,[c("nav",my,[(v(),_(re,null,_e(t,o=>c("button",{key:o.id,role:"tab","aria-selected":r(w).ui.panelTab===o.id,class:ve({on:r(w).ui.panelTab===o.id}),onClick:a=>r(w).ui.panelTab=o.id},[b(O,{name:o.icon,size:14},null,8,["name"]),c("span",null,h(o.label),1),o.id==="element"&&n.value?(v(),_("span",gy,h(n.value),1)):q("",!0)],10,hy)),64)),c("button",{class:"icon-btn sm close",title:r(i)("Collapse the panel"),onClick:s[0]||(s[0]=o=>r(w).ui.panelOpen=!1)},[b(O,{name:"chevronRight",size:14})],8,vy)]),c("div",by,[r(w).ui.panelTab==="element"?(v(),ze(_0,{key:0})):r(w).ui.panelTab==="label"?(v(),ze(F0,{key:1})):(v(),ze(fy,{key:2}))])]))}},_y=Re(yy,[["__scopeId","data-v-2f1aa914"]]),wy={class:"app"},xy={key:0,class:"unknown"},ky={class:"main"},Cy={class:"work"},Sy={class:"center"},My=["title"],Ty={__name:"EditorScreen",setup(e){const t=U(()=>fe?Zf(w.template):[]);Ca(()=>!ni.value||window.confirm(i("The template has unsaved changes. Close anyway?"))),Ft(()=>Ca(null));const n=u=>{const d=u.target;return d&&(d.tagName==="INPUT"||d.tagName==="TEXTAREA"||d.tagName==="SELECT"||d.isContentEditable)},l=le(null);function s(u){const d=u.ctrlKey||u.metaKey,m=u.key.length===1?u.key.toLowerCase():u.key;if(d&&m==="s"){l.value?.onKey(u);return}if(d&&m==="p"){u.preventDefault(),ls();return}if(n(u))return;if(d&&m==="z"){u.preventDefault(),u.shiftKey?Hs():ti();return}if(d&&m==="y"){u.preventDefault(),Hs();return}if(d&&(m==="0"||u.code==="Digit0"||u.code==="Numpad0")){u.preventDefault(),$n.fit?.();return}if(d&&(m==="1"||u.code==="Digit1"||u.code==="Numpad1")){u.preventDefault(),$n.actual?.();return}if(d&&(m==="="||m==="+"||u.code==="NumpadAdd")){u.preventDefault(),$n.zoomIn?.();return}if(d&&(m==="-"||u.code==="NumpadSubtract")){u.preventDefault(),$n.zoomOut?.();return}if(m===" "){u.preventDefault(),w.ui.spaceDown=!0;return}if(w.ui.view!=="label")return;if(d&&m==="d"){u.preventDefault(),Nl();return}if(d&&m==="a"){u.preventDefault(),Ip();return}if(m==="Delete"||m==="Backspace"){w.ui.selected.length&&(u.preventDefault(),Dl());return}if(m==="Escape"){w.ui.selected=[];return}const f=u.shiftKey?5:.5,p={ArrowLeft:[-f,0],ArrowRight:[f,0],ArrowUp:[0,-f],ArrowDown:[0,f]};p[m]&&w.ui.selected.length&&(u.preventDefault(),Fp(...p[m]))}function o(u){u.key===" "&&(w.ui.spaceDown=!1)}function a(){w.ui.spaceDown=!1}return zt(()=>{window.addEventListener("keydown",s),window.addEventListener("keyup",o),window.addEventListener("blur",a)}),Ft(()=>{window.removeEventListener("keydown",s),window.removeEventListener("keyup",o),window.removeEventListener("blur",a)}),Qe(()=>w.ui.selected.length,(u,d)=>{u&&!d&&w.ui.view==="label"&&(w.ui.panelTab="element")}),(u,d)=>(v(),_("div",wy,[b(sv,{ref_key:"toolbar",ref:l},null,512),t.value.length?(v(),_("div",xy,[b(O,{name:"warning",size:14}),ee(" "+h(r(i)("Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.",{list:t.value.join(", ")})),1)])):q("",!0),c("div",ky,[b(Dv),c("div",Cy,[c("div",Sy,[r(w).ui.view==="label"?(v(),ze(d1,{key:0})):(v(),ze(M1,{key:1}))]),r(w).ui.panelOpen?(v(),ze(_y,{key:0})):(v(),_("button",{key:1,class:"reopen",title:r(i)("Show properties"),onClick:d[0]||(d[0]=m=>r(w).ui.panelOpen=!0)},[b(O,{name:"chevronLeft",size:14}),c("span",null,h(r(i)("Properties")),1)],8,My))])])]))}},Py=Re(Ty,[["__scopeId","data-v-7dd52cf4"]]),Ay={class:"pscreen"},Ey={class:"ctxbar"},$y=["title"],Ly={class:"ctitle"},zy={class:"ccount"},Ry=["title"],Iy={class:"scroll"},Oy={key:0,class:"wrap"},Dy={class:"head"},Ny={key:0,class:"note warn"},By={key:1,class:"empty"},Fy={key:0},Vy={key:1},qy={key:1,class:"wrap step2"},jy={class:"preview"},Uy={class:"side"},Hy={class:"model"},Ky={class:"mthumb"},Wy={class:"mname"},Gy={class:"msub"},Jy={class:"field"},Qy={class:"flabel"},Yy={class:"stepper"},Xy=["disabled","title"],Zy=["disabled","title"],e_={key:0,class:"field col"},t_={class:"flabel"},n_={class:"field col"},l_={class:"hint"},s_=["title","onClick"],o_=["innerHTML"],i_={key:1,class:"note warn"},a_={key:2,class:"note warn"},r_={class:"grow"},u_={key:3,class:"note"},c_={key:4,class:"note warn"},d_={class:"summary"},f_=["disabled"],p_=["disabled"],m_={key:5,class:"note warn"},h_={class:"grow"},g_=["href"],v_={class:"hint center"},Ua="labelstudio.print.last",b_={__name:"PrintScreen",setup(e){const t=U(()=>Qu()),n=U(()=>t.value.records),l=le(null),s=U(()=>qe.templateId&&qe.templateId!=="fichier"?lt(qe.templateId):null),o=U(()=>(qe.templateId==="fichier"?l.value:s.value?.template)||null),a=U(()=>qe.templateId==="fichier"?"file":s.value?.scope);Qe(o,R=>{R&&js(R)},{immediate:!0});const u=U(()=>{const R=o.value?.types;return fe&&R?.length?n.value.filter(ie=>R.includes(ie._type)):n.value}),d=U(()=>n.value.length-u.value.length),m=U(()=>fe&&!o.value?de.count:u.value.length);function f(R){R.id&&lt(R.id)?(localStorage.setItem(Ua,R.id),ln("print",R.id)):(l.value=R,ln("print","fichier"))}const p=le(1),k=le(!1),T=le(0),L=le(null),j=le(null);Qe(o,R=>{p.value=1,k.value=!1,T.value=0,L.value=R?.sheet.paper||null,j.value=null});const Y=U(()=>{const R=o.value;return R?{...R.sheet,paper:R.sheet.allowPaperChange&&L.value?L.value:R.sheet.paper,copies:p.value,start:k.value?T.value:0,fill:"successive",records:null}:null}),D=U(()=>o.value?_n(Y.value,o.value.label):null),E=U(()=>o.value?wu(o.value,Y.value,u.value):0),z=U(()=>o.value?xu(D.value,Y.value,u.value):0),H=U(()=>Ii.map(R=>({value:R.id,label:R.id}))),Q=R=>_n({...o.value.sheet,paper:R},o.value.label).perPage>0,x=le(""),g=le(null);async function S(R){if(!(!z.value||x.value||de.loading||de.recordsError)){x.value=R?"pdf":"print",g.value=null,j.value=null;try{const ie=await Mi({template:o.value,templateId:s.value?.serverId??null,revision:s.value?.revision??null,sheet:Y.value,records:u.value,table:t.value.table,sel:t.value.sel??null,context:a.value==="file"?"file":t.value.kind,device:"desktop",download:R,onProgress:te=>{g.value=te}});ie.blockedUrl?j.value=ie.blockedUrl:ie.engine==="server"&&Ke(i("PDF ready: {labels}, {pages}",{labels:mt(ie.labels),pages:be(ie.pages)}))}catch(ie){_t(ie,i("Printing failed"),"PrintScreen.print")}finally{x.value="",g.value=null}}}const C=()=>S(!1),P=()=>S(!0),X=U(()=>{const R=g.value;return R?R.status==="queued"?R.queuePosition?i("Queued ({n})…",{n:R.queuePosition}):i("Queued…"):i("Producing the PDF… {n}%",{n:R.progress||0}):i("Preparing…")}),B=U(()=>ku(E.value)==="browser"),ce=R=>{(R.ctrlKey||R.metaKey)&&R.key.toLowerCase()==="p"&&o.value&&(R.preventDefault(),C())};zt(()=>window.addEventListener("keydown",ce)),Ft(()=>window.removeEventListener("keydown",ce));function we(){xl(o.value,{asNew:a.value==="file"}),ln("editor")}async function je(){await Ku(t.value.table||null),ln("editor")}const Me=localStorage.getItem(Ua),Pe=U(()=>!We.items.some(R=>!fe||!R.table||!t.value.table||R.table===t.value.table)),xe=U(()=>Object.keys(t.value.types||{}).join(", "));function et(){fe&&(t.value.returnUrl?gu(t.value.returnUrl):Ml())}const mt=R=>Ue("{n} label","{n} labels",R),be=R=>Ue("{n} page","{n} pages",R),ue=R=>Ue("{n} sheet","{n} sheets",R),ye=R=>t.value.kind==="set"?Ue("{n} record","{n} records",R):Ue("{n} result","{n} results",R),F=U(()=>t.value.kind==="set"?Ue("Choose a label template for the {n} record of the set.","Choose a label template for the {n} records of the set.",m.value):Ue("Choose a label template for the {n} result of the search.","Choose a label template for the {n} results of the search.",m.value)),K=U(()=>Ue("Printing starts at cell {cell} ({n} cell left blank).","Printing starts at cell {cell} ({n} cells left blank).",T.value,{cell:`<strong>${T.value+1}</strong>`}));return(R,ie)=>(v(),_("div",Ay,[c("div",Ey,[c("button",{class:"back",title:r(fe)?t.value.back:r(i)("{label} (simulation)",{label:t.value.back}),onClick:et},[b(O,{name:"arrowLeft",size:15}),ee(h(t.value.back),1)],8,$y),ie[11]||(ie[11]=c("span",{class:"vsep"},null,-1)),c("span",{class:ve(["kind",t.value.kind])},[b(O,{name:t.value.kind==="set"?"layers":"search",size:13},null,8,["name"]),ee(h(t.value.kindLabel),1)],2),c("span",Ly,h(t.value.title),1),c("span",zy,"· "+h(ye(m.value)),1),ie[12]||(ie[12]=c("span",{class:"spacer"},null,-1)),r(ol)()?(v(),_("button",{key:0,class:"link",title:r(i)("Create or edit label templates"),onClick:ie[0]||(ie[0]=te=>r(ln)("editor"))},[b(O,{name:"edit",size:14}),ee(h(r(i)("Template editor")),1)],8,Ry)):q("",!0),b(Zu)]),c("main",Iy,[o.value?(v(),_("div",qy,[c("div",jy,[b(Yu,{template:o.value,sheet:Y.value,records:u.value,pickable:k.value,onStart:ie[1]||(ie[1]=te=>T.value=te)},null,8,["template","sheet","records","pickable"])]),c("aside",Uy,[c("button",{class:"change",onClick:ie[2]||(ie[2]=te=>r(ln)("print"))},[b(O,{name:"chevronLeft",size:14}),ee(h(r(i)("Change template")),1)]),c("div",Hy,[c("div",Ky,[b(ss,{template:o.value,record:u.value[0],"max-w":250,"max-h":120},null,8,["template","record"])]),c("div",Wy,[ee(h(o.value.name)+" ",1),c("span",{class:ve(["badge","b-"+a.value])},h(r(tl)[a.value]?.badge),3)]),c("div",Gy,h(r(i)("Label {w} × {h} mm · {n} per {paper} sheet",{w:r(Ze)(o.value.label.width,1),h:r(Ze)(o.value.label.height,1),n:D.value.perPage,paper:Y.value.paper})),1)]),c("div",Jy,[c("span",Qy,h(r(i)("Copies per record")),1),c("div",Yy,[c("button",{disabled:p.value<=1,title:r(i)("Fewer copies"),onClick:ie[3]||(ie[3]=te=>p.value--)},[b(O,{name:"minus",size:15})],8,Xy),Le(c("input",{"onUpdate:modelValue":ie[4]||(ie[4]=te=>p.value=te),inputmode:"numeric",onChange:ie[5]||(ie[5]=te=>p.value=Math.min(99,Math.max(1,Math.round(p.value)||1)))},null,544),[[Lt,p.value,void 0,{number:!0}]]),c("button",{disabled:p.value>=99,title:r(i)("More copies"),onClick:ie[6]||(ie[6]=te=>p.value++)},[b(O,{name:"plus",size:15})],8,Zy)])]),o.value.sheet.allowPaperChange?(v(),_("div",e_,[c("span",t_,h(r(i)("Paper")),1),b(Ut,{modelValue:L.value,"onUpdate:modelValue":ie[7]||(ie[7]=te=>L.value=te),options:H.value.filter(te=>Q(te.value)),stretch:""},null,8,["modelValue","options"])])):q("",!0),c("div",n_,[b(wn,{modelValue:k.value,"onUpdate:modelValue":ie[8]||(ie[8]=te=>k.value=te)},{default:Ce(()=>[ee(h(r(i)("My sheet is already partly used")),1)]),_:1},8,["modelValue"]),k.value?(v(),_(re,{key:0},[c("p",l_,h(r(i)("Click the first free cell, here or on the preview.")),1),c("div",{class:"mini",style:De({gridTemplateColumns:`repeat(${D.value.cols}, 1fr)`,aspectRatio:`${D.value.paper.w} / ${D.value.paper.h}`})},[(v(!0),_(re,null,_e(D.value.perPage,te=>(v(),_("button",{key:te,class:ve({used:te-1<T.value,first:te-1===T.value}),title:r(i)("Cell {n}",{n:te}),onClick:Ae=>T.value=te-1},null,10,s_))),128))],4),c("p",{class:"hint",innerHTML:K.value},null,8,o_)],64)):q("",!0)]),D.value.perPage?q("",!0):(v(),_("div",i_,[b(O,{name:"warning",size:15}),c("span",null,h(r(i)("This template does not fit on this paper.")),1)])),r(de).recordsError?(v(),_("div",a_,[b(O,{name:"warning",size:15}),c("span",r_,[ee(h(r(i)("The records could not be read: {message}",{message:r(de).recordsError.message}))+" ",1),c("button",{class:"link small",onClick:ie[9]||(ie[9]=te=>r(js)(o.value))},h(r(i)("Retry")),1)])])):q("",!0),r(de).loading?(v(),_("div",u_,[b(O,{name:"clock",size:15}),c("span",null,h(r(i)("Reading records… {done} / {total}",{done:r(de).progress,total:r(de).ids.length})),1)])):q("",!0),d.value?(v(),_("div",c_,[b(O,{name:"warning",size:15}),c("span",null,h(r(Ue)("{n} record of another type will not be printed.","{n} records of another type will not be printed.",d.value)),1)])):q("",!0),c("div",d_,[c("strong",null,h(mt(z.value)),1),ee(" "+h(r(i)("on {sheets} of {paper}",{sheets:ue(E.value),paper:Y.value.paper})),1)]),c("button",{class:"btn primary big",disabled:!z.value||!!x.value||r(de).loading||!!r(de).recordsError,onClick:C},[b(O,{name:"print",size:18}),ee(h(x.value==="print"?X.value:r(i)("Print")),1)],8,f_),c("button",{class:"btn big2",disabled:!z.value||!!x.value||r(de).loading||!!r(de).recordsError,onClick:P},[b(O,{name:"download",size:16}),ee(h(x.value==="pdf"?X.value:r(i)("Download the PDF")),1)],8,p_),j.value?(v(),_("div",m_,[b(O,{name:"warning",size:15}),c("span",h_,[ee(h(r(i)("The browser blocked the new tab."))+" ",1),c("a",{href:j.value,target:"_blank",rel:"noopener",onClick:ie[10]||(ie[10]=te=>j.value=null)},h(r(i)("Open the PDF")),9,g_)])])):q("",!0),c("p",v_,h(B.value?r(i)("When printing: 100% scale, no margins."):r(i)("The PDF opens in a new tab: print it at 100%, without fit-to-page.")),1),r(ol)()?(v(),_("button",{key:6,class:"link small",onClick:we},[b(O,{name:"edit",size:13}),ee(h(r(i)("Edit this template")),1)])):q("",!0)])])):(v(),_("div",Oy,[c("header",Dy,[c("h1",null,h(r(i)("Print labels")),1),c("p",null,h(F.value)+" "+h(r(i)("The preview shows the first record.")),1)]),r(qe).templateId&&r(We).ready?(v(),_("div",Ny,[b(O,{name:"warning",size:15}),c("span",null,h(r(i)("This template no longer exists. Choose another one.")),1)])):q("",!0),r(We).ready&&Pe.value?(v(),_("div",By,[b(O,{name:"label",size:28}),c("h2",null,h(xe.value?r(i)("No label template for records of type {types}.",{types:xe.value}):r(i)("No label template for the records of this table.")),1),r(ol)()?(v(),_("p",Fy,h(r(i)("Create a first template in the editor.")),1)):(v(),_("p",Vy,h(r(i)("Ask a labelStudio administrator to create a template or to share one with you.")),1)),r(ol)()?(v(),_("button",{key:2,class:"btn primary",onClick:je},[b(O,{name:"plus",size:15}),ee(h(r(i)("Create a template")),1)])):q("",!0)])):q("",!0),r(We).ready?(v(),ze(Xu,{key:2,"can-create":r(ol)(),record:u.value[0],"selected-id":r(Me),"pick-label":r(i)("Use"),onPick:f,onCreate:je},null,8,["can-create","record","selected-id","pick-label"])):q("",!0)]))])]))}},y_=Re(b_,[["__scopeId","data-v-4dc91efb"]]),__={class:"install"},w_={class:"bar"},x_={class:"brand"},k_={class:"title"},C_={key:0,class:"note"},S_={key:1},M_={key:0},T_={key:1},P_={class:"list"},A_=["disabled"],E_={key:0},$_={key:0,class:"hist"},L_={class:"kv"},z_={key:0},R_={key:0},I_={key:1},O_={key:0},D_={key:1},N_=["innerHTML"],B_={class:"field"},F_=["disabled"],V_={key:0,class:"note ok"},q_={key:1,class:"note warn"},j_={__name:"InstallScreen",setup(e){const n=le(fe?Ye:{schema:{state:"ok",version:1,latest:1,pending:[],missingTables:[],history:[{version:1,name:"initial",appliedOn:"2026-12-09T10:00:00+01:00",appliedBy:"administrator"}]},engine:{state:"ok",name:"wkhtmltopdf",version:"0.12.6.1",patchedQt:!0,path:"/usr/local/bin/wkhtmltopdf",source:"path",reason:null,renderVersion:"1.0.0"},rights:{configure:!0},pluginVersion:"1.0.0"}),l=U(()=>n.value.schema||{}),s=U(()=>n.value.engine||{}),o=U(()=>!!(n.value.rights||{}).configure),a=U(()=>["absent","error","outdated"].includes(l.value.state)),u=le(""),d=le(""),m=le(""),f=le("");async function p(){if(!fe)return;const{data:z}=await He.get("Status");n.value={...Ye,...z},Object.assign(Ye,z),Nt.schema=z.schema.state,Nt.engine=z.engine.state}async function k(){u.value="migrate",m.value="",d.value="";try{fe&&await He.post("Migrate",{target:l.value.latest}),await p(),d.value=l.value.state==="ok"?i("Tables installed and up to date."):""}catch(z){m.value=z.message}finally{u.value=""}}async function T(){u.value="engine",m.value="",d.value="";try{if(fe){f.value.trim()&&await He.post("SettingsSave",{wkhtmltopdfPath:f.value.trim()});const{data:z}=await He.post("EngineCheck",{});n.value={...n.value,engine:z},Nt.engine=z.state,await p()}d.value=s.value.state==="ok"?i("The PDF engine works."):""}catch(z){m.value=z.message}finally{u.value=""}}const L=U(()=>!a.value&&s.value.state==="ok"),j={ok:i("in service"),missing:i("not found"),misconfigured:i("misconfigured"),unsupported:i("unsupported version"),failing:i("failing its test run")},Y={setting:i("wkhtmltopdfPath setting"),providence:i("Providence external_applications.conf"),path:i("server PATH")},D=z=>z?new Date(z).toLocaleString(au):"",E=i("labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.",{command:"<code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code>"});return(z,H)=>(v(),_("div",__,[c("header",w_,[c("span",x_,[b(O,{name:"label",size:18}),H[3]||(H[3]=ee("labelStudio",-1))]),c("span",k_,h(r(i)("Installation")),1),H[4]||(H[4]=c("span",{class:"spacer"},null,-1)),L.value?(v(),_("button",{key:0,class:"link",onClick:H[0]||(H[0]=Q=>r(ln)("print"))},[b(O,{name:"print",size:14}),ee(h(r(i)("Print labels")),1)])):q("",!0),c("button",{class:"link",onClick:H[1]||(H[1]=Q=>r(Ml)())},[b(O,{name:"close",size:14}),ee(h(r(i)("Close")),1)])]),c("main",null,[r(fe)?q("",!0):(v(),_("p",C_,[b(O,{name:"flask",size:15}),c("span",null,h(r(i)("Demo: simulated state, no action is sent to the server.")),1)])),o.value?(v(),_(re,{key:2},[c("section",null,[c("h2",null,h(r(i)("labelStudio tables")),1),a.value?(v(),_(re,{key:0},[c("h1",null,h(l.value.state==="outdated"?r(i)("Update labelStudio"):r(i)("Install labelStudio")),1),c("ul",P_,[(v(!0),_(re,null,_e(l.value.pending||[],Q=>(v(),_("li",{key:"m"+Q.version},h(r(i)("Migration {n} · {name}",{n:String(Q.version).padStart(3,"0"),name:Q.name})),1))),128)),(v(!0),_(re,null,_e(l.value.missingTables||[],Q=>(v(),_("li",{key:"t"+Q},h(r(i)("Table to create: {name}",{name:Q})),1))),128))]),c("button",{class:"btn primary",disabled:!!u.value,onClick:k},[b(O,{name:"check",size:15}),ee(h(u.value==="migrate"?r(i)("Installing…"):l.value.state==="outdated"?r(i)("Update"):r(i)("Install")),1)],8,A_)],64)):(v(),_(re,{key:1},[c("p",null,[ee(h(r(i)("Schema version:"))+" ",1),c("strong",null,h(l.value.version),1),l.value.state==="newer"?(v(),_("span",E_,h(" "+r(i)("(newer than plugin {version}: template editing disabled)",{version:n.value.pluginVersion})),1)):q("",!0),H[6]||(H[6]=ee(".",-1))]),(l.value.history||[]).length?(v(),_("table",$_,[c("tr",null,[c("th",null,h(r(i)("No.")),1),c("th",null,h(r(i)("Migration")),1),c("th",null,h(r(i)("Applied on")),1),c("th",null,h(r(i)("By")),1)]),(v(!0),_(re,null,_e(l.value.history,Q=>(v(),_("tr",{key:Q.version},[c("td",null,h(String(Q.version).padStart(3,"0")),1),c("td",null,h(Q.name),1),c("td",null,h(D(Q.appliedOn)),1),c("td",null,h(Q.appliedBy),1)]))),128))])):q("",!0)],64))]),c("section",null,[c("h2",null,h(r(i)("PDF engine")),1),c("dl",L_,[c("dt",null,h(r(i)("State")),1),c("dd",{class:ve(s.value.state==="ok"?"ok":"ko")},h(j[s.value.state]||s.value.state),3),c("dt",null,h(r(i)("Program")),1),c("dd",null,[ee(h(s.value.path||"—"),1),s.value.source?(v(),_("span",z_," ("+h(Y[s.value.source])+")",1)):q("",!0)]),c("dt",null,h(r(i)("Version")),1),c("dd",null,[ee(h(s.value.version||"—"),1),s.value.patchedQt===!0?(v(),_("span",R_,h(" "+r(i)("with patched Qt")),1)):s.value.patchedQt===!1?(v(),_("span",I_,h(" "+r(i)("without patched Qt")),1)):q("",!0)]),s.value.reason?(v(),_("dt",O_,h(r(i)("Reason")),1)):q("",!0),s.value.reason?(v(),_("dd",D_,h(s.value.reason),1)):q("",!0)]),s.value.state!=="ok"?(v(),_(re,{key:0},[c("p",{class:"msg",innerHTML:r(E)},null,8,N_),c("label",B_,[ee(h(r(i)("Path to wkhtmltopdf (wkhtmltopdfPath)"))+" ",1),Le(c("input",{"onUpdate:modelValue":H[2]||(H[2]=Q=>f.value=Q),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[Lt,f.value]])])],64)):q("",!0),c("button",{class:"btn",disabled:!!u.value,onClick:T},[b(O,{name:"refresh",size:15}),ee(h(u.value==="engine"?r(i)("Checking…"):r(i)("Check again")),1)],8,F_)]),d.value?(v(),_("p",V_,[b(O,{name:"check",size:15}),c("span",null,h(d.value),1)])):q("",!0),m.value?(v(),_("p",q_,[b(O,{name:"warning",size:15}),c("span",null,h(m.value),1)])):q("",!0)],64)):(v(),_("section",S_,[H[5]||(H[5]=c("h1",null,"labelStudio",-1)),a.value?(v(),_("p",M_,h(r(i)("labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.")),1)):s.value.state!=="ok"?(v(),_("p",T_,h(r(i)("Label printing is not available on this server. Contact the CollectiveAccess administrator.")),1)):q("",!0)]))])]))}},U_=Re(j_,[["__scopeId","data-v-7f49d864"]]),H_={class:"config"},K_={class:"bar"},W_={class:"brand"},G_={class:"title"},J_={key:0,class:"note"},Q_={class:"filters"},Y_=["value"],X_={value:""},Z_=["value"],ew=["placeholder"],tw={class:"count"},nw={class:"hint"},lw={class:"hint"},sw={key:0,class:"hint"},ow=["data-group","onDragover","onDrop"],iw={class:"ghead"},aw=["value","title","onChange"],rw={class:"gcount"},uw=["onClick"],cw=["onClick"],dw=["title","disabled","onClick"],fw=["title","disabled","onClick"],pw=["title","onClick"],mw=["data-field","onDragover","onDrop"],hw=["onUpdate:modelValue","title"],gw=["onUpdate:modelValue"],vw=["title"],bw={key:0,class:"src"},yw=["title","aria-label","onDragstart","onKeydown"],_w={key:0,class:"empty"},ww={class:"addg"},xw={class:"opt"},kw={class:"opt"},Cw={class:"opt"},Sw={class:"opt"},Mw={class:"actions"},Tw=["disabled"],Pw={__name:"ConfigScreen",setup(e){const t=[{table:"ca_objects",name:"Objets",types:[{code:"contenant",name:"Contenant"},{code:"mobilier",name:"Mobilier"},{code:"prelevement",name:"Prélèvement"}]},{table:"ca_collections",name:"Collections",types:[{code:"operations",name:"Opération"}]},{table:"ca_storage_locations",name:"Emplacements",types:[{code:"palette",name:"Palette"},{code:"tablette",name:"Tablette"}]},{table:"ca_entities",name:"Entités",types:[{code:"ind",name:"Personne"},{code:"org",name:"Organisme"}]}];function n(){let F=0;return ao.flatMap(K=>K.fields.filter(R=>!R.kind).map(R=>({key:"t_"+R.key,label:R.label,group:K.label,kind:"template",template:"demo:"+R.key,enabled:!/poids|volume|classe/.test(R.key),rank:F++,source:"default",typeCode:null})))}const l=le([]),s=le(qe.templateId||"ca_objects"),o=le(""),a=le([]);let u=0;const d=U(()=>a.value.flatMap(F=>F.fields));function m(F){const K=a.value.filter(ie=>!ie.fields.length),R=new Map;for(const ie of[...F].sort((te,Ae)=>te.rank-Ae.rank)){const te=ie.group||i("Record");R.has(te)||R.set(te,[]),R.get(te).push(ie)}a.value=[...R.entries()].map(([ie,te])=>({id:++u,name:ie,fields:te}));for(const ie of K)R.has(ie.name)||a.value.push(ie)}const f=le(!1),p=le(!1),k=le(""),T=le({singlePageEngine:"server",openMode:"iframe"});async function L(){l.value=fe?(await He.get("Tables")).data:t,l.value.some(F=>F.table===s.value)||(s.value=l.value[0]?.table||"ca_objects")}async function j(){f.value=!0;try{a.value=[],m(fe?(await He.get("Fields",{table:s.value,type:o.value||null,mode:"config"})).data.fields:n()),p.value=!1}catch(F){Ke(F.message,"error")}finally{f.value=!1}}async function Y(){fe&&(T.value=(await He.get("Settings")).data)}zt(async()=>{try{await L(),await j(),await Y()}catch(F){Ke(F.message,"error")}}),Qe([s,o],()=>{j(),qe.templateId!==s.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${s.value}`)}),Qe(s,()=>{o.value=""});const D=U(()=>l.value.find(F=>F.table===s.value)?.types||[]),E=F=>String(F).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),z=F=>!k.value||E(F.label+" "+F.key).includes(E(k.value)),H=F=>F.fields.filter(z),Q=U(()=>d.value.filter(F=>F.enabled).length);function x(F,K){for(const R of F)R.enabled=K;p.value=!0}function g(F){let K=F;for(let R=2;a.value.some(ie=>ie.name===K);R++)K=`${F} ${R}`;return K}function S(){const F={id:++u,name:g(i("New group")),fields:[]};a.value.push(F),rn(()=>{const K=document.querySelector(`[data-group="${F.id}"] .gname`);K&&(K.focus(),K.select())})}function C(F,K){const R=String(K).trim().slice(0,100);if(!R||R===F.name)return;const ie=a.value.find(te=>te!==F&&te.name===R);if(ie){ie.fields.push(...F.fields),a.value.splice(a.value.indexOf(F),1);for(const te of ie.fields)te.group=R}else{F.name=R;for(const te of F.fields)te.group=R}p.value=!0}function P(F,K){const R=a.value.indexOf(F),ie=R+K;ie<0||ie>=a.value.length||(a.value.splice(R,1),a.value.splice(ie,0,F),p.value=!0)}function X(F){F.fields.length||a.value.splice(a.value.indexOf(F),1)}const B=le(null),ce=le(null);function we(F,K,R=null,ie="after"){if(R===F)return;const te=a.value.find(ot=>ot.fields.includes(F));te&&te.fields.splice(te.fields.indexOf(F),1);const Ae=R?K.fields.indexOf(R)+(ie==="after"?1:0):K.fields.length;K.fields.splice(Ae,0,F),F.group=K.name,p.value=!0}function je(F,K){B.value=K,F.dataTransfer.effectAllowed="move",F.dataTransfer.setData("text/plain",K.key);const R=F.currentTarget.closest(".row");R&&F.dataTransfer.setDragImage(R,12,12)}function Me(){B.value=null,ce.value=null}function Pe(F){const K=F.currentTarget.getBoundingClientRect();return F.clientY<K.top+K.height/2?"before":"after"}function xe(F,K){B.value&&(F.preventDefault(),F.stopPropagation(),ce.value={key:K.key,pos:Pe(F)})}function et(F,K,R){B.value&&(F.preventDefault(),F.stopPropagation(),we(B.value,K,R,Pe(F)),Me())}function mt(F,K){B.value&&(F.preventDefault(),ce.value={group:K.id})}function be(F,K){B.value&&(F.preventDefault(),we(B.value,K),Me())}function ue(F,K){const R=a.value.findIndex(ot=>ot.fields.includes(F)),ie=a.value[R],te=ie.fields.indexOf(F),Ae=te+K;if(Ae>=0&&Ae<ie.fields.length)ie.fields.splice(te,1),ie.fields.splice(Ae,0,F),p.value=!0;else{const ot=a.value[R+K];if(!ot)return;ie.fields.splice(te,1),K<0?ot.fields.push(F):ot.fields.unshift(F),F.group=ot.name,p.value=!0}rn(()=>{const ot=document.querySelector(`[data-field="${CSS.escape(F.key)}"] .grip`);ot&&ot.focus()})}async function ye(){try{if(fe){const F={table:s.value,type:o.value||null,fields:a.value.flatMap(K=>K.fields.map(R=>({f:R,group:K.name}))).map(({f:K,group:R},ie)=>({key:K.key,enabled:K.enabled,rank:ie,label:K.label,group:R,definition:K.source==="custom"?K.kind==="bundle"?{kind:"bundle",bundle:K.bundle}:{kind:"template",template:K.template,options:K.options}:null}))};m((await He.post("FieldsSave",F)).data.fields),await He.post("SettingsSave",{singlePageEngine:T.value.singlePageEngine,openMode:T.value.openMode})}p.value=!1,Ke(i(fe?"Configuration saved":"Demo: nothing is saved"))}catch(F){Ke(F.message,"error")}}return(F,K)=>(v(),_("div",H_,[c("header",K_,[c("span",W_,[b(O,{name:"label",size:18}),K[17]||(K[17]=ee("labelStudio",-1))]),c("span",G_,h(r(i)("Configuration")),1),K[18]||(K[18]=c("span",{class:"spacer"},null,-1)),c("button",{class:"link",onClick:K[0]||(K[0]=R=>r(ln)("install"))},[b(O,{name:"shield",size:14}),ee(h(r(i)("Installation")),1)]),c("button",{class:"link",onClick:K[1]||(K[1]=R=>r(ln)("print"))},[b(O,{name:"print",size:14}),ee(h(r(i)("Print labels")),1)]),c("button",{class:"link",onClick:K[2]||(K[2]=R=>r(Ml)())},[b(O,{name:"close",size:14}),ee(h(r(i)("Close")),1)])]),c("main",null,[r(fe)?q("",!0):(v(),_("p",J_,[b(O,{name:"flask",size:15}),c("span",null,h(r(i)("Demo: simulated catalogue (the real catalogue is computed by the plugin).")),1)])),c("section",null,[c("h1",null,h(r(i)("Fields offered in the editor")),1),c("div",Q_,[c("label",null,[ee(h(r(i)("Table"))+" ",1),Le(c("select",{"onUpdate:modelValue":K[3]||(K[3]=R=>s.value=R),class:"select"},[(v(!0),_(re,null,_e(l.value,R=>(v(),_("option",{key:R.table,value:R.table},h(R.name),9,Y_))),128))],512),[[on,s.value]])]),c("label",null,[ee(h(r(i)("Type"))+" ",1),Le(c("select",{"onUpdate:modelValue":K[4]||(K[4]=R=>o.value=R),class:"select"},[c("option",X_,h(r(i)("All types")),1),(v(!0),_(re,null,_e(D.value,R=>(v(),_("option",{key:R.code,value:R.code},h(R.name),9,Z_))),128))],512),[[on,o.value]])]),Le(c("input",{"onUpdate:modelValue":K[5]||(K[5]=R=>k.value=R),class:"input search",type:"search",placeholder:r(i)("Search for a field")},null,8,ew),[[Lt,k.value]]),c("span",tw,h(r(i)("{n} / {total} fields offered",{n:Q.value,total:d.value.length})),1)]),c("p",nw,h(r(i)("The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.")),1),c("p",lw,h(r(i)("The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.")),1),f.value?(v(),_("div",sw,h(r(i)("Loading…")),1)):q("",!0),(v(!0),_(re,null,_e(a.value,(R,ie)=>Le((v(),_("div",{key:R.id,class:ve(["group",{target:ce.value&&ce.value.group===R.id}]),"data-group":R.id,onDragover:te=>mt(te,R),onDrop:te=>be(te,R)},[c("div",iw,[c("input",{class:"input gname",type:"text",maxlength:"100",value:R.name,title:r(i)("Group name"),onChange:te=>{C(R,te.target.value),te.target.value=R.name},onKeydown:K[6]||(K[6]=Dt(te=>te.target.blur(),["enter"]))},null,40,aw),c("span",rw,h(R.fields.length),1),K[19]||(K[19]=c("span",{class:"spacer"},null,-1)),c("button",{class:"link small",onClick:te=>x(H(R),!0)},h(r(i)("Check all")),9,uw),c("button",{class:"link small",onClick:te=>x(H(R),!1)},h(r(i)("Uncheck all")),9,cw),c("button",{class:"icon-btn sm",title:r(i)("Move group up"),disabled:ie===0,onClick:te=>P(R,-1)},[b(O,{name:"chevronUp",size:13})],8,dw),c("button",{class:"icon-btn sm",title:r(i)("Move group down"),disabled:ie===a.value.length-1,onClick:te=>P(R,1)},[b(O,{name:"chevronDown",size:13})],8,fw),R.fields.length?q("",!0):(v(),_("button",{key:0,class:"icon-btn sm",title:r(i)("Remove this empty group"),onClick:te=>X(R)},[b(O,{name:"close",size:13})],8,pw))]),(v(!0),_(re,null,_e(H(R),te=>(v(),_("div",{key:te.key,class:ve(["row",{off:!te.enabled,dragging:B.value===te,before:ce.value&&ce.value.key===te.key&&ce.value.pos==="before",after:ce.value&&ce.value.key===te.key&&ce.value.pos==="after"}]),"data-field":te.key,onDragover:Ae=>xe(Ae,te),onDrop:Ae=>et(Ae,R,te)},[Le(c("input",{"onUpdate:modelValue":Ae=>te.enabled=Ae,type:"checkbox",title:te.enabled?r(i)("Offered in the editor"):r(i)("Hidden in the editor"),onChange:K[7]||(K[7]=Ae=>p.value=!0)},null,40,hw),[[zf,te.enabled]]),Le(c("input",{"onUpdate:modelValue":Ae=>te.label=Ae,class:"input lbl",type:"text",maxlength:"255",onInput:K[8]||(K[8]=Ae=>p.value=!0)},null,40,gw),[[Lt,te.label]]),c("code",{class:"key",title:te.kind==="template"?te.template:te.bundle},h(te.key),9,vw),te.source==="custom"?(v(),_("span",bw,h(r(i)("added")),1)):q("",!0),c("button",{class:"grip",type:"button",draggable:"true",title:r(i)("Drag to move (or up and down arrows)"),"aria-label":r(i)("Move the field"),onDragstart:Ae=>je(Ae,te),onDragend:Me,onKeydown:[Dt(xt(Ae=>ue(te,-1),["prevent"]),["up"]),Dt(xt(Ae=>ue(te,1),["prevent"]),["down"])]},[b(O,{name:"grip",size:15})],40,yw)],42,mw))),128)),R.fields.length?q("",!0):(v(),_("p",_w,h(r(i)("Empty group: drag fields here.")),1))],42,ow)),[[io,!k.value||H(R).length]])),128)),c("div",ww,[c("button",{class:"btn ghost small",onClick:S},[b(O,{name:"plus",size:13}),ee(h(r(i)("Add a group")),1)])])]),c("section",null,[c("h2",null,h(r(i)("Settings")),1),c("label",xw,[Le(c("input",{"onUpdate:modelValue":K[9]||(K[9]=R=>T.value.singlePageEngine=R),type:"radio",value:"server",onChange:K[10]||(K[10]=R=>p.value=!0)},null,544),[[Ol,T.value.singlePageEngine]]),ee(" "+h(r(i)("Every print job produces a PDF on the server (recommended)")),1)]),c("label",kw,[Le(c("input",{"onUpdate:modelValue":K[11]||(K[11]=R=>T.value.singlePageEngine=R),type:"radio",value:"browser",onChange:K[12]||(K[12]=R=>p.value=!0)},null,544),[[Ol,T.value.singlePageEngine]]),ee(" "+h(r(i)("A single sheet is printed by the browser")),1)]),c("label",Cw,[Le(c("input",{"onUpdate:modelValue":K[13]||(K[13]=R=>T.value.openMode=R),type:"radio",value:"iframe",onChange:K[14]||(K[14]=R=>p.value=!0)},null,544),[[Ol,T.value.openMode]]),ee(" "+h(r(i)("Open labelStudio on top of the CollectiveAccess page")),1)]),c("label",Sw,[Le(c("input",{"onUpdate:modelValue":K[15]||(K[15]=R=>T.value.openMode=R),type:"radio",value:"tab",onChange:K[16]||(K[16]=R=>p.value=!0)},null,544),[[Ol,T.value.openMode]]),ee(" "+h(r(i)("Open labelStudio in a new tab")),1)])]),c("div",Mw,[c("button",{class:"btn primary",disabled:!p.value,onClick:ye},[b(O,{name:"save",size:15}),ee(h(r(i)("Save")),1)],8,Tw)])])]))}},Aw=Re(Pw,[["__scopeId","data-v-8f4a543f"]]),Ew={key:0,class:"newer"},$w={key:3,class:"boot"},Lw={key:4,class:"boot err"},zw={key:5,class:"boot err"},Rw=["href"],Iw={__name:"App",setup(e){const t=U(()=>!fe||de.ready),n=U(()=>["ok","newer"].includes(Nt.schema)&&Nt.engine==="ok"),l=le(!1),s=le(null);async function o(){if(s.value=null,!(fe&&(!l.value||de.error)&&(de.error=null,de.ready=!1,await Tp(),de.error))){l.value=!0;try{await Up(fe?de.table:null)}catch(u){console.error(u);const d=u instanceof Error?u.message:u?String(u):"";s.value={message:d||i("unknown error")}}}}zt(async()=>{!fe||n.value?await o():de.ready=!0,ts("ready",{route:qe.name})}),Qe(n,(u,d)=>{fe&&u&&!d&&!l.value&&o()});const a={print:i("Print labels"),editor:i("Label editor"),config:i("labelStudio configuration"),install:i("labelStudio installation")};return Qe(()=>qe.name,u=>{document.title=a[u]||i("Labels"),ts("title",{title:document.title})},{immediate:!0}),(u,d)=>(v(),_(re,null,[r(fe)&&r(Nt).schema==="newer"?(v(),_("div",Ew,[b(O,{name:"warning",size:14}),ee(h(r(i)("Plugin version older than the database: template editing disabled")),1)])):q("",!0),r(qe).name==="install"?(v(),ze(U_,{key:1})):r(qe).name==="config"?(v(),ze(Aw,{key:2})):t.value?r(de).error&&r(fe)?(v(),_("div",Lw,[b(O,{name:"warning",size:18}),ee(h(r(de).error.message)+" ",1),c("button",{class:"btn",onClick:o},h(r(i)("Retry")),1)])):s.value?(v(),_("div",zw,[b(O,{name:"warning",size:18}),ee(h(r(i)("The template library could not be loaded: {message}",{message:s.value.message}))+" ",1),c("button",{class:"btn",onClick:o},h(r(i)("Retry")),1)])):r(kl).tablet?(v(),ze(gh,{key:6})):r(qe).name==="print"?(v(),ze(y_,{key:7})):(v(),ze(Py,{key:8})):(v(),_("div",$w,[b(O,{name:"clock",size:18}),ee(h(r(i)("Preparing the selection…")),1)])),b(cf,{name:"toast"},{default:Ce(()=>[r(w).ui.toast?(v(),_("div",{key:0,class:ve(["toast",r(w).ui.toast.kind])},[b(O,{name:r(w).ui.toast.kind==="error"?"warning":"check",size:14},null,8,["name"]),ee(h(r(w).ui.toast.msg)+" ",1),r(w).ui.toast.link?(v(),_("a",{key:0,href:r(w).ui.toast.link.href,target:"_blank",rel:"noopener",onClick:d[0]||(d[0]=m=>r(w).ui.toast=null)},h(r(w).ui.toast.link.label),9,Rw)):q("",!0)],2)):q("",!0)]),_:1})],64))}},Ow=Re(Iw,[["__scopeId","data-v-2d799f04"]]),tc=Ff(Ow);sm(tc);tc.mount("#app");
