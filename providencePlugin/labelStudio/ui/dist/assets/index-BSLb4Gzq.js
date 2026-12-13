(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Qo(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Ne={},Wn=[],sn=()=>{},Fr=()=>!1,Vl=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),ql=e=>e.startsWith("onUpdate:"),lt=Object.assign,Jo=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},Xu=Object.prototype.hasOwnProperty,Se=(e,t)=>Xu.call(e,t),ce=Array.isArray,En=e=>gs(e)==="[object Map]",yn=e=>gs(e)==="[object Set]",Mi=e=>gs(e)==="[object Date]",ye=e=>typeof e=="function",We=e=>typeof e=="string",Kt=e=>typeof e=="symbol",Re=e=>e!==null&&typeof e=="object",Vr=e=>(Re(e)||ye(e))&&ye(e.then)&&ye(e.catch),qr=Object.prototype.toString,gs=e=>qr.call(e),Yu=e=>gs(e).slice(8,-1),jr=e=>gs(e)==="[object Object]",Xo=e=>We(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,As=Qo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Zu=1e4,jl=e=>{let t=Object.create(null),n=0;return(s=>{const l=t[s];return l!==void 0?l:(++n>Zu&&(t=Object.create(null),n=1),t[s]=e(s))})},ec=/-\w/g,Ut=jl(e=>e.replace(ec,t=>t.slice(1).toUpperCase())),tc=/\B([A-Z])/g,Dn=jl(e=>e.replace(tc,"-$1").toLowerCase()),Ur=jl(e=>e.charAt(0).toUpperCase()+e.slice(1)),ro=jl(e=>e?`on${Ur(e)}`:""),tn=(e,t)=>!Object.is(e,t),yl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},Hr=(e,t,n,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:n})},el=e=>{const t=parseFloat(e);return isNaN(t)?e:t},nc=e=>{const t=We(e)?Number(e):NaN;return isNaN(t)?e:t};let Ti;const Ul=()=>Ti||(Ti=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ze(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++){const s=e[n],l=We(s)?ic(s):ze(s);if(l)for(const i in l)t[i]=l[i]}return t}else if(We(e)||Re(e))return e}const sc=/;(?![^(]*\))/g,lc=/:([^]+)/,oc=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function ic(e){const t={};return e.replace(oc,n=>n.startsWith("/*")?"":n).split(sc).forEach(n=>{if(n){const s=n.split(lc);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function fe(e){let t="";if(We(e))t=e;else if(ce(e))for(let n=0;n<e.length;n++){const s=fe(e[n]);s&&(t+=s+" ")}else if(Re(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const rc="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",ac=Qo(rc);function Kr(e){return!!e||e===""}function uc(e,t,n){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=Wt(e[l],t[l],n);return s}function Pi(e,t,n){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const i of e){let a=-1;for(let c=0;c<s.length;c++)if(!l[c]&&Wt(i,s[c],n)){a=c;break}if(a<0)return!1;l[a]=1}return!0}function cc(e,t,n){let s=En(e),l=En(t);if(s||l||(s=yn(e),l=yn(t),s||l))return s&&l?Pi(e,t,n):!1;const i=Object.keys(e).length,a=Object.keys(t).length;if(i!==a)return!1;for(const c in e){const d=Se(e,c),p=Se(t,c);if(d&&!p||!d&&p||!Wt(e[c],t[c],n))return!1}return $i(e)===$i(t)}function Ei(e,t,n,s){n||(n=[new Map,new Map]);const[l,i]=n;if(l.has(e)||i.has(t))return l.get(e)===t&&i.get(t)===e;l.set(e,t),i.set(t,e);const a=s(e,t,n);return l.delete(e),i.delete(t),a}function Wt(e,t,n){if(e===t)return!0;let s=Mi(e),l=Mi(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=Kt(e),l=Kt(t),s||l?e===t:(s=ce(e),l=ce(t),s||l?s&&l?Ei(e,t,n,uc):!1:(s=Re(e),l=Re(t),s||l?!s||!l?!1:Ei(e,t,n,cc):String(e)===String(t))))}function Yo(e,t){return e.findIndex(n=>Wt(n,t))}function $i(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?gs(e):String(e)}const Wr=e=>!!(e&&e.__v_isRef===!0),g=e=>We(e)?e:e==null?"":ce(e)||Re(e)&&(e.toString===qr||!ye(e.toString))?Wr(e)?g(e.value):JSON.stringify(e,Gr,2):String(e),Gr=(e,t)=>Wr(t)?Gr(e,t.value):En(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[s,l],i)=>(n[ao(s,i)+" =>"]=l,n),{})}:yn(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>ao(n))}:Kt(t)?ao(t):Re(t)&&!ce(t)&&!jr(t)?String(t):t,ao=(e,t="")=>{var n;return Kt(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ze;class Qr{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Ze&&(Ze.active?(this.parent=Ze,this.index=(Ze.scopes||(Ze.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes){const s=this.scopes.slice();for(t=0,n=s.length;t<n;t++)s[t].pause()}for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes){const l=this.scopes.slice();for(t=0,n=l.length;t<n;t++)l[t].resume()}const s=this.effects.slice();for(t=0,n=s.length;t<n;t++)s[t].resume()}}run(t){if(this._active){const n=Ze;try{return Ze=this,t()}finally{Ze=n}}}on(){++this._on===1&&(this.prevScope=Ze,Ze=this)}off(){if(this._on>0&&--this._on===0){if(Ze===this)Ze=this.prevScope;else{let t=Ze;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(n=0,s=l.length;n<s;n++)l[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Jr(){return Ze}function dc(e,t=!1){Ze&&(Ze.active?Ze.cleanups.push(e):e())}let Fe;const uo=new WeakSet;class Xr{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ze&&(Ze.active?Ze.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,uo.has(this)&&(uo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Zr(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ai(this),ea(this);const t=Fe,n=Ht;Fe=this,Ht=!0;try{return this.fn()}finally{ta(this),Fe=t,Ht=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ti(t);this.deps=this.depsTail=void 0,Ai(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?uo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Po(this)&&this.run()}get dirty(){return Po(this)}}let Yr=0,Ls,Rs;function Zr(e,t=!1){if(e.flags|=8,t){e.next=Rs,Rs=e;return}e.next=Ls,Ls=e}function Zo(){Yr++}function ei(){if(--Yr>0)return;if(Rs){let t=Rs;for(Rs=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Ls;){let t=Ls;for(Ls=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function ea(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ta(e){let t,n=e.depsTail,s=n;for(;s;){const l=s.prevDep;s.version===-1?(s===n&&(n=l),ti(s),fc(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=n}function Po(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(na(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function na(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Bs)||(e.globalVersion=Bs,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Po(e))))return;e.flags|=2;const t=e.dep,n=Fe,s=Ht;Fe=e,Ht=!0;try{ea(e);const l=e.fn(e._value);(t.version===0||tn(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{Fe=n,Ht=s,ta(e),e.flags&=-3}}function ti(e,t=!1){const{dep:n,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)ti(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function fc(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let Ht=!0;const sa=[];function ln(){sa.push(Ht),Ht=!1}function on(){const e=sa.pop();Ht=e===void 0?!0:e}function Ai(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Fe;Fe=void 0;try{t()}finally{Fe=n}}}let Bs=0;class pc{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ni{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Fe||!Ht||Fe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Fe)n=this.activeLink=new pc(Fe,this),Fe.deps?(n.prevDep=Fe.depsTail,Fe.depsTail.nextDep=n,Fe.depsTail=n):Fe.deps=Fe.depsTail=n,la(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Fe.depsTail,n.nextDep=void 0,Fe.depsTail.nextDep=n,Fe.depsTail=n,Fe.deps===n&&(Fe.deps=s)}return n}trigger(t){this.version++,Bs++,this.notify(t)}notify(t){Zo();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ei()}}}function la(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)la(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const Eo=new WeakMap,Gn=Symbol(""),$o=Symbol(""),as=Symbol("");function at(e,t,n){if(Ht&&Fe){let s=Eo.get(e);s||Eo.set(e,s=new Map);let l=s.get(n);l||(s.set(n,l=new ni),l.map=s,l.key=n),l.track()}}function fn(e,t,n,s,l,i){const a=Eo.get(e);if(!a){Bs++;return}const c=d=>{d&&d.trigger()};if(Zo(),t==="clear")a.forEach(c);else{const d=ce(e),p=d&&Xo(n);if(d&&n==="length"){const f=Number(s);a.forEach((m,x)=>{(x==="length"||x===as||!Kt(x)&&x>=f)&&c(m)})}else switch((n!==void 0||a.has(void 0))&&c(a.get(n)),p&&c(a.get(as)),t){case"add":d?p&&c(a.get("length")):(c(a.get(Gn)),En(e)&&c(a.get($o)));break;case"delete":d||(c(a.get(Gn)),En(e)&&c(a.get($o)));break;case"set":En(e)&&c(a.get(Gn));break}}ei()}function ts(e){const t=Ce(e);return t===e||(at(t,"iterate",as),Tt(e))?t:Gt(e)?hn(e)?t.map(n=>An(Et(n))):t.map(An):t.map(Et)}function Hl(e){return at(e=Ce(e),"iterate",as),e}const mc=e=>An(Et(e));function cn(e){return Gt(e)?hn(e)?mc:An:Et}const hc={__proto__:null,[Symbol.iterator](){return co(this,Symbol.iterator,cn(this))},concat(...e){return ts(this).concat(...e.map(t=>ce(t)?ts(t):t))},entries(){const e=cn(this);return co(this,"entries",t=>(t[1]=e(t[1]),t))},every(e,t){return rn(this,"every",e,t,void 0,arguments)},filter(e,t){return rn(this,"filter",e,t,n=>n.map(cn(this)),arguments)},find(e,t){return rn(this,"find",e,t,n=>cn(this)(n),arguments)},findIndex(e,t){return rn(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return rn(this,"findLast",e,t,n=>cn(this)(n),arguments)},findLastIndex(e,t){return rn(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return rn(this,"forEach",e,t,void 0,arguments)},includes(...e){return fo(this,"includes",e)},indexOf(...e){return fo(this,"indexOf",e)},join(e){return ts(this).join(e)},lastIndexOf(...e){return fo(this,"lastIndexOf",e)},map(e,t){return rn(this,"map",e,t,void 0,arguments)},pop(){return bs(this,"pop")},push(...e){return bs(this,"push",e)},reduce(e,...t){return Ri(this,"reduce",e,t)},reduceRight(e,...t){return Ri(this,"reduceRight",e,t)},shift(){return bs(this,"shift")},some(e,t){return rn(this,"some",e,t,void 0,arguments)},splice(...e){return bs(this,"splice",e)},toReversed(){return ts(this).toReversed()},toSorted(e){return ts(this).toSorted(e)},toSpliced(...e){return ts(this).toSpliced(...e)},unshift(...e){return bs(this,"unshift",e)},values(){return co(this,"values",cn(this))}};function co(e,t,n){const s=Hl(e),l=s[t],i=l.call(s);if(s!==e&&!Tt(e)){if(i[Symbol.toStringTag]==="Array Iterator"){const a=Object.create(Object.getPrototypeOf(i));return a.next=()=>Li(i.next(),n),l!==oa[t]&&Object.defineProperties(a,{return:{get(){const c=i.return;return typeof c=="function"?c.bind(i):c}},throw:{get(){const c=i.throw;return typeof c=="function"?c.bind(i):c}}}),a}i._next=i.next,i.next=()=>Li(i._next(),n)}return i}function Li(e,t){return e.done||(e.value=t(e.value)),e}const oa=Array.prototype;function rn(e,t,n,s,l,i){const a=Hl(e),c=a!==e&&!Tt(e),d=a[t];if(d!==oa[t]){const m=d.apply(e,i);return c?Et(m):m}let p=n;if(a!==e)if(c){const m=cn(e);p=function(x,M){return n.call(this,m(x),M,e)}}else n.length>2&&(p=function(m,x){return n.call(this,m,x,e)});const f=d.call(a,p,s);return c&&l?l(f):f}function Ri(e,t,n,s){const l=Hl(e),i=l!==e&&!Tt(e);let a=n,c=!1;if(l!==e)if(i){const p=cn(e);c=s.length===0,a=function(f,m,x){return c&&(c=!1,f=p(f)),n.call(this,f,p(m),x,e)}}else n.length>3&&(a=function(p,f,m){return n.call(this,p,f,m,e)});const d=l[t](a,...s);return c?cn(e)(d):d}function fo(e,t,n){const s=Ce(e);at(s,"iterate",as);const l=s[t](...n);return(l===-1||l===!1)&&oi(n[0])?(n[0]=Ce(n[0]),s[t](...n)):l}function bs(e,t,n=[]){ln(),Zo();const s=Ce(e)[t].apply(e,n);return ei(),on(),s}const gc=Qo("__proto__,__v_isRef,__isVue"),ia=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Kt));function vc(e){Kt(e)||(e=String(e));const t=Ce(this);return at(t,"has",e),t.hasOwnProperty(e)}class ra{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,s){if(n==="__v_skip")return t.__v_skip;const l=this._isReadonly,i=this._isShallow;if(n==="__v_isReactive")return!l;if(n==="__v_isReadonly")return l;if(n==="__v_isShallow")return i;if(n==="__v_raw")return s===(l?i?Tc:da:i?ca:ua).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const a=ce(t);if(!l){let d;if(a&&(d=hc[n]))return d;if(n==="hasOwnProperty")return vc}const c=Reflect.get(t,n,nt(t)?t:s);if((Kt(n)?ia.has(n):gc(n))||(l||at(t,"get",n),i))return c;if(nt(c)){const d=a&&Xo(n)?c:c.value;return l&&Re(d)?Lo(d):d}return Re(c)?l?Lo(c):it(c):c}}class aa extends ra{constructor(t=!1){super(!1,t)}set(t,n,s,l){let i=t[n];const a=ce(t)&&Xo(n);if(!this._isShallow){const p=Gt(i);if(!Tt(s)&&!Gt(s)&&(i=Ce(i),s=Ce(s)),!a&&nt(i)&&!nt(s))return p||(i.value=s),!0}const c=a?Number(n)<t.length:Se(t,n),d=Reflect.set(t,n,s,nt(t)?t:l);return t===Ce(l)&&d&&(c?tn(s,i)&&fn(t,"set",n,s):fn(t,"add",n,s)),d}deleteProperty(t,n){const s=Se(t,n);t[n];const l=Reflect.deleteProperty(t,n);return l&&s&&fn(t,"delete",n,void 0),l}has(t,n){const s=Reflect.has(t,n);return(!Kt(n)||!ia.has(n))&&at(t,"has",n),s}ownKeys(t){return at(t,"iterate",ce(t)?"length":Gn),Reflect.ownKeys(t)}}class bc extends ra{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const yc=new aa,wc=new bc,_c=new aa(!0);const Ao=e=>e,al=e=>Reflect.getPrototypeOf(e);function xc(e,t,n){return function(...s){const l=this.__v_raw,i=Ce(l),a=En(i),c=e==="entries"||e===Symbol.iterator&&a,d=e==="keys"&&a,p=l[e](...s),f=n?Ao:t?An:Et;return!t&&at(i,"iterate",d?$o:Gn),lt(Object.create(p),{next(){const{value:m,done:x}=p.next();return x?{value:m,done:x}:{value:c?[f(m[0]),f(m[1])]:f(m),done:x}}})}}function ul(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function kc(e,t){const n={get(l){const i=this.__v_raw,a=Ce(i),c=Ce(l);e||(tn(l,c)&&at(a,"get",l),at(a,"get",c));const{has:d}=al(a),p=t?Ao:e?An:Et;if(d.call(a,l))return p(i.get(l));if(d.call(a,c))return p(i.get(c));i!==a&&i.get(l)},get size(){const l=this.__v_raw;return!e&&at(Ce(l),"iterate",Gn),l.size},has(l){const i=this.__v_raw,a=Ce(i),c=Ce(l);return e||(tn(l,c)&&at(a,"has",l),at(a,"has",c)),l===c?i.has(l):i.has(l)||i.has(c)},forEach(l,i){const a=this,c=a.__v_raw,d=Ce(c),p=t?Ao:e?An:Et;return!e&&at(d,"iterate",Gn),c.forEach((f,m)=>l.call(i,p(f),p(m),a))}};return lt(n,e?{add:ul("add"),set:ul("set"),delete:ul("delete"),clear:ul("clear")}:{add(l){const i=Ce(this),a=al(i),c=Ce(l),d=!t&&!Tt(l)&&!Gt(l)?c:l;return a.has.call(i,d)||tn(l,d)&&a.has.call(i,l)||tn(c,d)&&a.has.call(i,c)||(i.add(d),fn(i,"add",d,d)),this},set(l,i){!t&&!Tt(i)&&!Gt(i)&&(i=Ce(i));const a=Ce(this),{has:c,get:d}=al(a);let p=c.call(a,l);p||(l=Ce(l),p=c.call(a,l));const f=d.call(a,l);return a.set(l,i),p?tn(i,f)&&fn(a,"set",l,i):fn(a,"add",l,i),this},delete(l){const i=Ce(this),{has:a,get:c}=al(i);let d=a.call(i,l);d||(l=Ce(l),d=a.call(i,l)),c&&c.call(i,l);const p=i.delete(l);return d&&fn(i,"delete",l,void 0),p},clear(){const l=Ce(this),i=l.size!==0,a=l.clear();return i&&fn(l,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(l=>{n[l]=xc(l,e,t)}),n}function si(e,t){const n=kc(e,t);return(s,l,i)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(Se(n,l)&&l in s?n:s,l,i)}const Cc={get:si(!1,!1)},Sc={get:si(!1,!0)},Mc={get:si(!0,!1)};const ua=new WeakMap,ca=new WeakMap,da=new WeakMap,Tc=new WeakMap;function Pc(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function it(e){return Gt(e)?e:li(e,!1,yc,Cc,ua)}function Ec(e){return li(e,!1,_c,Sc,ca)}function Lo(e){return li(e,!0,wc,Mc,da)}function li(e,t,n,s,l){if(!Re(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=l.get(e);if(i)return i;const a=Pc(Yu(e));if(a===0)return e;const c=new Proxy(e,a===2?s:n);return l.set(e,c),c}function hn(e){return Gt(e)?hn(e.__v_raw):!!(e&&e.__v_isReactive)}function Gt(e){return!!(e&&e.__v_isReadonly)}function Tt(e){return!!(e&&e.__v_isShallow)}function oi(e){return e?!!e.__v_raw:!1}function Ce(e){const t=e&&e.__v_raw;return t?Ce(t):e}function $c(e){return!Se(e,"__v_skip")&&Object.isExtensible(e)&&Hr(e,"__v_skip",!0),e}const Et=e=>Re(e)?it(e):e,An=e=>Re(e)?Lo(e):e;function nt(e){return e?e.__v_isRef===!0:!1}function Z(e){return fa(e,!1)}function Ac(e){return fa(e,!0)}function fa(e,t){return nt(e)?e:new Lc(e,t)}class Lc{constructor(t,n){this.dep=new ni,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:Ce(t),this._value=n?t:Et(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,s=this.__v_isShallow||Tt(t)||Gt(t);t=s?t:Ce(t),tn(t,n)&&(this._rawValue=t,this._value=s?t:Et(t),this.dep.trigger())}}function o(e){return nt(e)?e.value:e}const Rc={get:(e,t,n)=>t==="__v_raw"?e:o(Reflect.get(e,t,n)),set:(e,t,n,s)=>{const l=e[t];return nt(l)&&!nt(n)?(l.value=n,!0):Reflect.set(e,t,n,s)}};function pa(e){return hn(e)?e:new Proxy(e,Rc)}class zc{constructor(t,n,s){this.fn=t,this.setter=n,this._value=void 0,this.dep=new ni(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Bs-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Fe!==this)return Zr(this,!0),!0}get value(){const t=this.dep.track();return na(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Ic(e,t,n=!1){let s,l;return ye(e)?s=e:(s=e.get,l=e.set),new zc(s,l,n)}const cl={},Sl=new WeakMap;let jn;function Dc(e,t=!1,n=jn){if(n){let s=Sl.get(n);s||Sl.set(n,s=[]),s.push(e)}}function Oc(e,t,n=Ne){const{immediate:s,deep:l,once:i,scheduler:a,augmentJob:c,call:d,onStop:p}=n,f=k=>l?k:Tt(k)||l===!1||l===0?Jt(k,1):Jt(k);let m,x,M,B,N=!1,q=!1;if(nt(e)?(x=()=>e.value,N=Tt(e)):hn(e)?(x=()=>f(e),N=!0):ce(e)?(q=!0,N=e.some(k=>hn(k)||Tt(k)),x=()=>e.map(k=>{if(nt(k))return k.value;if(hn(k))return f(k);if(ye(k))return d?d(k,2):k()})):ye(e)?t?x=d?()=>d(e,2):e:x=()=>{if(M){ln();try{M()}finally{on()}}const k=jn;jn=m;try{return d?d(e,3,[B]):e(B)}finally{jn=k}}:x=sn,t&&l){const k=x,v=l===!0?1/0:l;x=()=>Jt(k(),q?v+1:v)}const H=Jr(),P=()=>{m.stop(),H&&H.active&&Jo(H.effects,m)};let A=!1;if(i&&t){const k=t;t=(...v)=>{A=!0;try{return k(...v)}finally{P()}}}let O=q?new Array(e.length).fill(cl):cl;const G=k=>{if(!(A||!(m.flags&1)||!m.dirty&&!k))if(t){const v=m.run();if(k||l||N||(q?v.some((C,T)=>tn(C,O[T])):tn(v,O))){const C=jn;ln();try{M&&M(),jn=m;const T=[v,O===cl?void 0:q&&O[0]===cl?[]:O,B];O=v,d?d(t,3,T):t(...T)}finally{jn=C,on()}}}else m.run()};return c&&c(G),m=new Xr(x),m.scheduler=a?()=>a(G,!1):G,B=k=>Dc(k,!1,m),M=m.onStop=()=>{const k=Sl.get(m);if(k){if(d)d(k,4);else for(const v of k)v();Sl.delete(m)}},p&&(m.onStop=()=>{M(),p()}),t?s?G(!0):O=m.run():a?a(G.bind(null,!0),!0):m.run(),P.pause=m.pause.bind(m),P.resume=m.resume.bind(m),P.stop=P,P}function Jt(e,t=1/0,n){if(t<=0||!Re(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,nt(e))Jt(e.value,t,n);else if(ce(e))if(hn(e)&&!Gt(e)&&!Tt(e)){const s=Ce(e);at(s,"iterate",as);for(let l=0;l<s.length;l++){const i=s[l];Jt(nt(i)?i:Et(i),t,n)}}else for(let s=0;s<e.length;s++)Jt(e[s],t,n);else if(yn(e)||En(e))e.forEach(s=>{Jt(s,t,n)});else if(jr(e)){for(const l in e)Jt(e[l],t,n);const s=Ce(e);for(const l of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,l)&&Jt(e[l],t,n)}return e}/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function tl(e,t,n,s){try{return s?e(...s):e()}catch(l){Kl(l,t,n)}}function Bt(e,t,n,s){if(ye(e)){const l=tl(e,t,n,s);return l&&Vr(l)&&l.catch(i=>{Kl(i,t,n,void 0,!0)}),l}if(ce(e)){const l=[];for(let i=0;i<e.length;i++)l.push(Bt(e[i],t,n,s));return l}}function Kl(e,t,n,s=!0,l=!1){const i=t?t.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:c}=t&&t.appContext.config||Ne;if(t){let d=t.parent;const p=t.proxy,f=`https://vuejs.org/error-reference/#runtime-${n}`;for(;d;){const m=d.ec;if(m&&!d.isUnmounted&&(!l||d.scope.active)){for(let x=0;x<m.length;x++)if(m[x](e,p,f)===!1)return}d=d.parent}if(a){ln(),tl(a,null,10,[e,p,f]),on();return}}Nc(e,n,i,s,c)}function Nc(e,t,n,s=!0,l=!1){if(l)throw e;console.error(e)}const ht=[];let Ft=-1;const Xt=[];let Tn=null,ss=0;const ma=Promise.resolve();let Ml=null;function Qn(e){const t=Ml||ma;return e?t.then(this?e.bind(this):e):t}function Bc(e){let t=Ft+1,n=ht.length;for(;t<n;){const s=t+n>>>1,l=ht[s],i=Fs(l);i<e||i===e&&l.flags&2?t=s+1:n=s}return t}function Wl(e){if(!(e.flags&1)){const t=Fs(e),n=ht[ht.length-1];!n||!(e.flags&2)&&t>=Fs(n)?ht.push(e):ht.splice(Bc(t),0,e),e.flags|=1,ha()}}function ha(){Ml||(Ml=ma.then(ba))}function Fc(e){if(!ce(e))Tn&&e.id===-1?Tn.splice(ss+1,0,e):e.flags&1||(Xt.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)Xt.push(e[t]);ha()}function ga(e,t,n,s=Ft+1){for(;s<ht.length;s++){const l=ht[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;ht.splice(s,1),s=e?s-1:Ft,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function va(e,t,n=0){if(Xt.length){let s=Xt,l=0;if(t){s=[];for(let a=0;a<Xt.length;a++){const c=Xt[a];(c.i!==void 0?!c.i||c.i.uid<n:t.has(c))?Xt[l++]=c:s.push(c)}}const i=[...new Set(s)].sort((a,c)=>Fs(a)-Fs(c));if(Xt.length=l,Tn){for(let a=0;a<i.length;a++)Tn.push(i[a]);return}for(Tn=i,ss=0;ss<Tn.length;ss++){const a=Tn[ss];a.flags&4&&(a.flags&=-2),a.flags&8||a(),a.flags&=-2}Tn=null,ss=0}}let po=!1;function Vc(e,t){if(po){e();return}const n=t===void 0?void 0:new Set(Xt);e(),po=!0;try{ga(void 0,t),va(void 0,n,t)}finally{po=!1}}const Fs=e=>e.id==null?e.flags&2?-1:1/0:e.id;function ba(e){try{for(Ft=0;Ft<ht.length;Ft++){const t=ht[Ft];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),tl(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Ft<ht.length;Ft++){const t=ht[Ft];t&&(t.flags&=-2)}Ft=-1,ht.length=0,va(),Ml=null,(ht.length||Xt.length)&&ba()}}let ft=null,ya=null;function Tl(e){const t=ft;return ft=e,ya=e&&e.type.__scopeId||null,t}function _e(e,t=ft,n){if(!t||e._n)return e;const s=(...l)=>{s._d&&Al(-1);const i=Tl(t),a=gn.length;let c;try{c=e(...l)}finally{for(let d=gn.length;d>a;d--)ci();Tl(i),s._d&&Al(1)}return c};return s._n=!0,s._c=!0,s._d=!0,s}function Me(e,t){if(ft===null)return e;const n=Yl(ft),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[i,a,c,d=Ne]=t[l];i&&(ye(i)&&(i={mounted:i,updated:i}),i.deep&&Jt(a),s.push({dir:i,instance:n,value:a,oldValue:void 0,arg:c,modifiers:d}))}return e}function Nn(e,t,n,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const c=t&&t._mount;c&&(c._latest=e,e._mount=c)}else if(s==="mounted"){const c=e._latest;e._mount=e._latest=void 0,c&&(l=c,c._mount=void 0)}const i=l.dirs,a=t&&t.dirs;for(let c=0;c<i.length;c++){let d=i[c];a?d.oldValue=a[c].value:s==="mounted"&&d.oldValue!==void 0&&(d=lt({},d,{oldValue:void 0}));let p=d.dir[s];p&&(ln(),Bt(p,n,8,[e.el,d,l,t]),on())}}function qc(e,t){if(gt){let n=gt.provides;const s=gt.parent&&gt.parent.provides;s===n&&(n=gt.provides=Object.create(s)),n[e]=t}}function wl(e,t,n=!1){const s=Ga();if(s||is){let l=is?is._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return n&&ye(t)?t.call(s&&s.proxy):t}}const jc=Symbol.for("v-scx"),Uc=()=>wl(jc);function Hc(e,t){return ii(e,null,t)}function st(e,t,n){return ii(e,t,n)}function ii(e,t,n=Ne){const{immediate:s,deep:l,flush:i,once:a}=n,c=lt({},n),d=t&&s||!t&&i!=="post";let p;if(Hs){if(i==="sync"){const B=Uc();p=B.__watcherHandles||(B.__watcherHandles=[])}else if(!d){const B=()=>{};return B.stop=sn,B.resume=sn,B.pause=sn,B}}let f=gt,m;if(f&&Jr()!==f.scope)if(f.scope.active){const B=f.scope.run(()=>new Qr);B.run(()=>dc(()=>Promise.resolve().then(()=>{f=null,m&&(m.i=null)}))),c.onStop=()=>B.stop()}else f=null;c.call=(B,N,q)=>Bt(B,f,N,q);let x=!1;i==="post"?c.scheduler=B=>{B.i=f,dt(B,f&&f.suspense)}:i!=="sync"&&(x=!0,c.scheduler=(B,N)=>{N?B():Wl(B)}),c.augmentJob=B=>{m=B,t&&(B.flags|=4),x&&(B.flags|=2,f&&(B.id=f.uid,B.i=f))};const M=Oc(e,t,c);return Hs&&(p?p.push(M):d&&M()),M}function Kc(e,t,n){const s=this.proxy,l=We(e)?e.includes(".")?wa(s,e):()=>s[e]:e.bind(s,s);let i;ye(t)?i=t:(i=t.handler,n=t);const a=nl(this),c=ii(l,i.bind(s),n);return a(),c}function wa(e,t){const n=t.split(".");return()=>{let s=e;for(let l=0;l<n.length&&s;l++)s=s[n[l]];return s}}const Mn=new WeakMap,_a=Symbol("_vte"),Gl=e=>e.__isTeleport,Hn=e=>e&&(e.disabled||e.disabled===""),Wc=e=>e&&(e.defer||e.defer===""),zi=e=>typeof SVGElement<"u"&&e instanceof SVGElement,Ii=e=>typeof MathMLElement=="function"&&e instanceof MathMLElement,Ro=(e,t)=>{const n=e&&e.to;return We(n)?t?t(n):null:n},Gc={name:"Teleport",__isTeleport:!0,process(e,t,n,s,l,i,a,c,d,p){const{mc:f,pc:m,pbc:x,o:{insert:M,querySelector:B,createText:N,createComment:q,parentNode:H}}=p,P=Hn(t.props);let{dynamicChildren:A}=t;const O=(v,C,T)=>{v.shapeFlag&16&&f(v.children,C,T,l,i,a,c,d)},G=(v=t)=>{const C=Hn(v.props),T=v.target=Ro(v.props,B),F=zo(T,v,N,M);T&&(a!=="svg"&&zi(T)?a="svg":a!=="mathml"&&Ii(T)&&(a="mathml"),l&&l.isCE&&(l.ce._teleportTargets||(l.ce._teleportTargets=new Set)).add(T),C||(O(v,T,F),ks(v,!1)))},k=v=>{const C=()=>{if(Mn.get(v)===C){if(Mn.delete(v),Hn(v.props)){const T=H(v.el)||n;O(v,T,v.anchor),ks(v,!0)}G(v)}};Mn.set(v,C),dt(C,i)};if(e==null){const v=t.el=N(""),C=t.anchor=N("");if(M(v,n,s),M(C,n,s),Wc(t.props)||i&&i.pendingBranch){k(t);return}P&&(O(t,n,C),ks(t,!0)),G()}else{t.el=e.el;const v=t.anchor=e.anchor,C=Mn.get(e);if(C){C.flags|=8,Mn.delete(e),k(t);return}t.targetStart=e.targetStart;const T=t.target=e.target,F=t.targetAnchor=e.targetAnchor,X=Hn(e.props),Q=X?n:T,se=X?v:F;if(a==="svg"||zi(T)?a="svg":(a==="mathml"||Ii(T))&&(a="mathml"),A?(x(e.dynamicChildren,A,Q,l,i,a,c),ui(e,t,!0)):d||m(e,t,Q,se,l,i,a,c,!1),P)X?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):dl(t,n,v,p,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){const we=Ro(t.props,B);we&&(t.target=we,dl(t,we,null,p,0))}else X&&dl(t,T,F,p,1);ks(t,P)}},remove(e,t,n,{um:s,o:{remove:l}},i){const{shapeFlag:a,children:c,anchor:d,targetStart:p,targetAnchor:f,target:m,props:x}=e,M=Hn(x),B=i||!M,N=Mn.get(e);if(N&&(N.flags|=8,Mn.delete(e)),m&&(l(p),l(f)),i&&l(d),!N&&(M||m)&&a&16)for(let q=0;q<c.length;q++){const H=c[q];s(H,t,n,B,!!H.dynamicChildren)}},move:dl,hydrate:Qc};function dl(e,t,n,{o:{insert:s},m:l},i=2){i===0&&(e.targetStart&&s(e.targetStart,t,n),s(e.targetAnchor,t,n),n=e.targetAnchor);const{el:a,anchor:c,shapeFlag:d,children:p,props:f}=e,m=i===2;if(m&&s(a,t,n),!Mn.has(e)&&(!m||Hn(f))&&d&16)for(let x=0;x<p.length;x++)l(p[x],t,n,2);m&&s(c,t,n)}function Qc(e,t,n,s,l,i,{o:{nextSibling:a,parentNode:c,querySelector:d,insert:p,createText:f}},m){function x(q,H){let P=H;for(;P;){if(P&&P.nodeType===8){if(P.data==="teleport start anchor")t.targetStart=P;else if(P.data==="teleport anchor"){t.targetAnchor=P,q._lpa=t.targetAnchor&&a(t.targetAnchor);break}}P=a(P)}}function M(q,H){H.anchor=m(a(q),H,c(q),n,s,l,i)}const B=t.target=Ro(t.props,d),N=Hn(t.props);if(B){const q=B._lpa||B.firstChild;if(t.shapeFlag&16)if(N)x(B,q),M(e,t),t.targetAnchor||zo(B,t,f,p,c(e)===B?e:null);else{t.anchor=a(e),x(B,q);const H=!!t.targetAnchor;H||zo(B,t,f,p),m(H?q&&a(q):null,t,B,n,s,l,i,t.targetAnchor)}ks(t,N)}else N&&t.shapeFlag&16&&(M(e,t),t.targetStart=e,t.targetAnchor=a(e));return t.anchor&&a(t.anchor)}const Jc=Gc;function ks(e,t){const n=e.ctx;n&&n.ut&&(t?n.ut(e.el,e.anchor):n.ut(e.targetStart,e.targetAnchor))}function zo(e,t,n,s,l=null){const i=t.targetStart=n(""),a=t.targetAnchor=n("");return i[_a]=a,e&&(s(i,e,l),s(a,e,l)),a}const xt=Symbol("_leaveCb"),ys=Symbol("_enterCb");function Xc(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Lt(()=>{e.isMounted=!0}),$t(()=>{e.isUnmounting=!0}),e}const It=[Function,Array],xa={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:It,onEnter:It,onAfterEnter:It,onEnterCancelled:It,onBeforeLeave:It,onLeave:It,onAfterLeave:It,onLeaveCancelled:It,onBeforeAppear:It,onAppear:It,onAfterAppear:It,onAppearCancelled:It},Yc={name:"BaseTransition",props:xa,setup(e,{slots:t}){const n=Ga(),s=Xc();return()=>{const l=t.default&&Sa(t.default(),!0),i=l&&l.length?ka(l):n.subTree?j():void 0;if(!i)return;const a=Ce(e),{mode:c}=a;if(s.isLeaving)return mo(i);const d=Pl(i);if(!d)return mo(i);const p=Io(d,a,s,n);d.type!==ut&&Jn(d,p);let f=n.subTree&&Pl(n.subTree);if(f&&f.type!==ut&&!Kn(f,d)&&Vs(n.subTree)){let m=Io(f,a,s,n);if(Jn(f,m),c==="out-in"&&d.type!==ut)return s.isLeaving=!0,m.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const x=()=>{n.job.flags&8||n.update()};x.i=n,Wl(x)}else n.update();delete m.afterLeave,f=void 0},mo(i);c==="in-out"&&d.type!==ut?m.delayLeave=(x,M,B)=>{const N=Ca(s,f);N[String(f.key)]=f,x[xt]=()=>{M(),x[xt]=void 0,delete p.delayedLeave,delete m.delayLeave,f=void 0},p.delayedLeave=()=>{B(),delete p.delayedLeave,delete m.delayLeave,f=void 0}}:f=void 0}else f&&(f=void 0);return i}}};function ka(e){let t=e[0];if(e.length>1){for(const n of e)if(n.type!==ut){t=n;break}}return t}const Zc=Yc;function Ca(e,t){const{leavingVNodes:n}=e;let s=n.get(t.type);return s||(s=Object.create(null),n.set(t.type,s)),s}function Io(e,t,n,s){const{appear:l,mode:i,persisted:a=!1,onBeforeEnter:c,onEnter:d,onAfterEnter:p,onEnterCancelled:f,onBeforeLeave:m,onLeave:x,onAfterLeave:M,onLeaveCancelled:B,onBeforeAppear:N,onAppear:q,onAfterAppear:H,onAppearCancelled:P}=t,A=String(e.key),O=Ca(n,e),G=(C,T)=>{C&&Bt(C,s,9,T)},k=(C,T)=>{const F=T[1];G(C,T),ce(C)?C.every(X=>X.length<=1)&&F():C.length<=1&&F()},v={mode:i,persisted:a,beforeEnter(C){let T=c;if(!n.isMounted)if(l)T=N||c;else return;C[xt]&&C[xt](!0);const F=O[A];if(F&&Kn(e,F)){let X=F.el[xt];if(!X){const Q=Vs(F);X=Q&&Q.el[xt]}X&&X()}G(T,[C])},enter(C){if(C[xt]){v.delayedLeave&&v.delayedLeave();return}let T=d,F=p,X=f;if(!n.isMounted)if(l)T=q||d,F=H||p,X=P||f;else return;let Q=!1;C[ys]=we=>{Q||(Q=!0,we?G(X,[C]):G(F,[C]),v.delayedLeave&&v.delayedLeave(),C[ys]=void 0)};const se=C[ys].bind(null,!1);T?k(T,[C,se]):se()},leave(C,T){const F=String(e.key);if(C[ys]&&C[ys](!0),n.isUnmounting)return T();G(m,[C]);let X=!1;C[xt]=se=>{X||(X=!0,T(),se?G(B,[C]):G(M,[C]),C[xt]=void 0,O[F]===e&&delete O[F])};const Q=C[xt].bind(null,!1);O[F]=e,x?k(x,[C,Q]):Q()},clone(C){const T=Io(C,t,n,s);return T.afterLeave=()=>{v.afterLeave&&v.afterLeave()},T.delayLeave=(F,X,Q)=>{v.delayLeave?v.delayLeave(F,X,Q):Q()},T.delayedLeave=()=>{v.delayedLeave&&v.delayedLeave()},T}};return v}function mo(e){if(Ql(e))return e=Ln(e),e.children=null,e}function Pl(e){if(!Ql(e))return Gl(e.type)&&e.children?ka(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&ye(n.default))return n.default()}}function Jn(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const n=e.component.subTree;Jn(Gl(n.type)&&Pl(n)||n,t)}else if(e.shapeFlag&128){const n=e.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&Jn(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===oe&&ce(e.children)){const n=Ra(e.children,!1);n&&Jn(n,t)}}function Sa(e,t=!1,n){let s=[],l=0;for(let i=0;i<e.length;i++){let a=e[i];const c=n==null?a.key:String(n)+String(a.key!=null?a.key:i);a.type===oe?(a.patchFlag&128&&l++,s=s.concat(Sa(a.children,t,c))):(t||a.type!==ut)&&s.push(c!=null?Ln(a,{key:c}):a)}if(l>1)for(let i=0;i<s.length;i++)s[i].patchFlag=-2;return s}function Vs(e){if(e.component)return Vs(e.component.subTree);if(e.type===oe){const t=ce(e.children)&&Ra(e.children,!1);return t?Vs(t):void 0}if(e.type!==ut)return e}function Ma(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Di(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}const El=new WeakMap;function zs(e,t,n,s,l=!1){if(ce(e)){e.forEach((N,q)=>zs(N,t&&(ce(t)?t[q]:t),n,s,l));return}if(os(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&zs(e,t,n,s.component.subTree);return}const i=s.shapeFlag&4?Yl(s.component):s.el,a=l?null:i,{i:c,r:d}=e,p=t&&t.r,f=c.refs===Ne?c.refs={}:c.refs,m=c.setupState,x=Ce(m),M=m===Ne?Fr:N=>Di(f,N)?!1:Se(x,N),B=(N,q)=>!(q&&Di(f,q));if(p!=null&&p!==d){if(Oi(t),We(p))f[p]=null,M(p)&&(m[p]=null);else if(nt(p)){const N=t;B(p,N.k)&&(p.value=null),N.k&&(f[N.k]=null)}}if(ye(d))tl(d,c,12,[a,f]);else{const N=We(d),q=nt(d);if(N||q){const H=()=>{if(e.f){const P=N?M(d)?m[d]:f[d]:B()||!e.k?d.value:f[e.k];if(l)ce(P)&&Jo(P,i);else if(ce(P))P.includes(i)||P.push(i);else if(N)f[d]=[i],M(d)&&(m[d]=f[d]);else{const A=[i];B(d,e.k)&&(d.value=A),e.k&&(f[e.k]=A)}}else N?(f[d]=a,M(d)&&(m[d]=a)):q&&(B(d,e.k)&&(d.value=a),e.k&&(f[e.k]=a))};if(a){const P=()=>{H(),El.delete(e)};P.id=-1,El.set(e,P),dt(P,n)}else Oi(e),H()}}}function Oi(e){const t=El.get(e);t&&(t.flags|=8,El.delete(e))}Ul().requestIdleCallback;Ul().cancelIdleCallback;const os=e=>!!e.type.__asyncLoader,Ql=e=>e.type.__isKeepAlive;function ed(e,t){Ta(e,"a",t)}function td(e,t){Ta(e,"da",t)}function Ta(e,t,n=gt){const s=e.__wdc||(e.__wdc=()=>{let l=n;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(qs(t,s,n),n){let l=n.parent;for(;l&&l.parent;)Ql(l.parent.vnode)&&nd(s,t,n,l),l=l.parent}}function nd(e,t,n,s){const l=qs(t,e,s,!0),i=qs("um",()=>Jo(s[t],l),n);i.flags=16}function qs(e,t,n=gt,s=!1){if(n){const l=n[e]||(n[e]=[]),i=t.__weh||(t.__weh=(...a)=>{ln();const c=nl(n),d=Bt(t,n,e,a);return c(),on(),d});return s?l.unshift(i):l.push(i),i}}const xn=e=>(t,n=gt)=>{(!Hs||e==="sp")&&qs(e,(...s)=>t(...s),n)},sd=xn("bm"),Lt=xn("m"),ld=xn("bu"),od=xn("u"),$t=xn("bum"),id=xn("um"),rd=xn("sp"),ad=xn("rtg"),ud=xn("rtc");function cd(e,t=gt){qs("ec",e,t)}const dd=Symbol.for("v-ndc");function be(e,t,n,s){let l;const i=n,a=ce(e);if(a||We(e)){const c=a&&hn(e);let d=!1,p=!1;c&&(d=!Tt(e),p=Gt(e),e=Hl(e)),l=new Array(e.length);for(let f=0,m=e.length;f<m;f++)l[f]=t(d?p?An(Et(e[f])):Et(e[f]):e[f],f,void 0,i)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let c=0;c<e;c++)l[c]=t(c+1,c,void 0,i)}else if(Re(e))if(e[Symbol.iterator])l=Array.from(e,(c,d)=>t(c,d,void 0,i));else{const c=Object.keys(e);l=new Array(c.length);for(let d=0,p=c.length;d<p;d++){const f=c[d];l[d]=t(e[f],f,d,i)}}else l=[];return l}function us(e,t,n,s,l,i){if(n==null&&(n={}),ft.ce||ft.parent&&os(ft.parent)&&ft.parent.ce){const p=n,f=Object.keys(p).length>0;return t!=="default"&&(p.name=t),y(),Te(oe,null,[w("slot",p,s&&s())],f?-2:64)}let a=e[t];a&&a._c&&(a._d=!1);const c=gn.length;y();let d;try{const p=a&&Pa(a(n)),f=n.key||i||p&&p.key;d=Te(oe,{key:(f&&!Kt(f)?f:`_${t}`)+(!p&&s?"_fb":"")},p||(s?s():[]),p&&e._===1?64:-2)}catch(p){for(let f=gn.length;f>c;f--)ci();throw p}finally{a&&a._c&&(a._d=!0)}return d}function Pa(e){return e.some(t=>cs(t)?!(t.type===ut||t.type===oe&&!Pa(t.children)):!0)?e:null}const Do=e=>e?Qa(e)?Yl(e):Do(e.parent):null,Is=lt(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Do(e.parent),$root:e=>Do(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>$a(e),$forceUpdate:e=>e.f||(e.f=()=>{Wl(e.update)}),$nextTick:e=>e.n||(e.n=Qn.bind(e.proxy)),$watch:e=>Kc.bind(e)}),ho=(e,t)=>e!==Ne&&!e.__isScriptSetup&&Se(e,t),fd={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:s,data:l,props:i,accessCache:a,type:c,appContext:d}=e;if(t[0]!=="$"){const x=a[t];if(x!==void 0)switch(x){case 1:return s[t];case 2:return l[t];case 4:return n[t];case 3:return i[t]}else{if(ho(s,t))return a[t]=1,s[t];if(l!==Ne&&Se(l,t))return a[t]=2,l[t];if(Se(i,t))return a[t]=3,i[t];if(n!==Ne&&Se(n,t))return a[t]=4,n[t];Oo&&(a[t]=0)}}const p=Is[t];let f,m;if(p)return t==="$attrs"&&at(e.attrs,"get",""),p(e);if((f=c.__cssModules)&&(f=f[t]))return f;if(n!==Ne&&Se(n,t))return a[t]=4,n[t];if(m=d.config.globalProperties,Se(m,t))return m[t]},set({_:e},t,n){const{data:s,setupState:l,ctx:i}=e;return ho(l,t)?(l[t]=n,!0):s!==Ne&&Se(s,t)?(s[t]=n,!0):Se(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(i[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:s,appContext:l,props:i,type:a}},c){let d;return!!(n[c]||e!==Ne&&c[0]!=="$"&&Se(e,c)||ho(t,c)||Se(i,c)||Se(s,c)||Se(Is,c)||Se(l.config.globalProperties,c)||(d=a.__cssModules)&&d[c])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:Se(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Ni(e){return ce(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let Oo=!0;function pd(e){const t=$a(e),n=e.proxy,s=e.ctx;Oo=!1,t.beforeCreate&&Bi(t.beforeCreate,e,"bc");const{data:l,computed:i,methods:a,watch:c,provide:d,inject:p,created:f,beforeMount:m,mounted:x,beforeUpdate:M,updated:B,activated:N,deactivated:q,beforeDestroy:H,beforeUnmount:P,destroyed:A,unmounted:O,render:G,renderTracked:k,renderTriggered:v,errorCaptured:C,serverPrefetch:T,expose:F,inheritAttrs:X,components:Q,directives:se,filters:we}=t;if(p&&md(p,s,null),a)for(const Pe in a){const he=a[Pe];ye(he)&&(s[Pe]=he.bind(n))}if(l){const Pe=l.call(n,n);Re(Pe)&&(e.data=it(Pe))}if(Oo=!0,i)for(const Pe in i){const he=i[Pe],De=ye(he)?he.bind(n,n):ye(he.get)?he.get.bind(n,n):sn,Ye=!ye(he)&&ye(he.set)?he.set.bind(n):sn,ct=V({get:De,set:Ye});Object.defineProperty(s,Pe,{enumerable:!0,configurable:!0,get:()=>ct.value,set:je=>ct.value=je})}if(c)for(const Pe in c)Ea(c[Pe],s,n,Pe);if(d){const Pe=ye(d)?d.call(n):d;Reflect.ownKeys(Pe).forEach(he=>{qc(he,Pe[he])})}f&&Bi(f,e,"c");function ke(Pe,he){ce(he)?he.forEach(De=>Pe(De.bind(n))):he&&Pe(he.bind(n))}if(ke(sd,m),ke(Lt,x),ke(ld,M),ke(od,B),ke(ed,N),ke(td,q),ke(cd,C),ke(ud,k),ke(ad,v),ke($t,P),ke(id,O),ke(rd,T),ce(F))if(F.length){const Pe=e.exposed||(e.exposed={});F.forEach(he=>{Object.defineProperty(Pe,he,{get:()=>n[he],set:De=>n[he]=De,enumerable:!0})})}else e.exposed||(e.exposed={});G&&e.render===sn&&(e.render=G),X!=null&&(e.inheritAttrs=X),Q&&(e.components=Q),se&&(e.directives=se),T&&Ma(e)}function md(e,t,n=sn){ce(e)&&(e=No(e));for(const s in e){const l=e[s];let i;Re(l)?"default"in l?i=wl(l.from||s,l.default,!0):i=wl(l.from||s):i=wl(l),nt(i)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>i.value,set:a=>i.value=a}):t[s]=i}}function Bi(e,t,n){Bt(ce(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,n)}function Ea(e,t,n,s){let l=s.includes(".")?wa(n,s):()=>n[s];if(We(e)){const i=t[e];ye(i)&&st(l,i)}else if(ye(e))st(l,e.bind(n));else if(Re(e))if(ce(e))e.forEach(i=>Ea(i,t,n,s));else{const i=ye(e.handler)?e.handler.bind(n):t[e.handler];ye(i)&&st(l,i,e)}}function $a(e){const t=e.type,{mixins:n,extends:s}=t,{mixins:l,optionsCache:i,config:{optionMergeStrategies:a}}=e.appContext,c=i.get(t);let d;return c?d=c:!l.length&&!n&&!s?d=t:(d={},l.length&&l.forEach(p=>$l(d,p,a,!0)),$l(d,t,a)),Re(t)&&i.set(t,d),d}function $l(e,t,n,s=!1){const{mixins:l,extends:i}=t;i&&$l(e,i,n,!0),l&&l.forEach(a=>$l(e,a,n,!0));for(const a in t)if(!(s&&a==="expose")){const c=hd[a]||n&&n[a];e[a]=c?c(e[a],t[a]):t[a]}return e}const hd={data:Fi,props:Vi,emits:Vi,methods:Cs,computed:Cs,beforeCreate:mt,created:mt,beforeMount:mt,mounted:mt,beforeUpdate:mt,updated:mt,beforeDestroy:mt,beforeUnmount:mt,destroyed:mt,unmounted:mt,activated:mt,deactivated:mt,errorCaptured:mt,serverPrefetch:mt,components:Cs,directives:Cs,watch:vd,provide:Fi,inject:gd};function Fi(e,t){return t?e?function(){return lt(ye(e)?e.call(this,this):e,ye(t)?t.call(this,this):t)}:t:e}function gd(e,t){return Cs(No(e),No(t))}function No(e){if(ce(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function mt(e,t){return e?[...new Set([].concat(e,t))]:t}function Cs(e,t){return e?lt(Object.create(null),e,t):t}function Vi(e,t){return e?ce(e)&&ce(t)?[...new Set([...e,...t])]:lt(Object.create(null),Ni(e),Ni(t??{})):t}function vd(e,t){if(!e)return t;if(!t)return e;const n=lt(Object.create(null),e);for(const s in t)n[s]=mt(e[s],t[s]);return n}function Aa(){return{app:null,config:{isNativeTag:Fr,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let bd=0;function yd(e,t){return function(s,l=null){ye(s)||(s=lt({},s)),l!=null&&!Re(l)&&(l=null);const i=Aa(),a=new WeakSet,c=[];let d=!1;const p=i.app={_uid:bd++,_component:s,_props:l,_container:null,_context:i,_instance:null,version:Yd,get config(){return i.config},set config(f){},use(f,...m){return a.has(f)||(f&&ye(f.install)?(a.add(f),f.install(p,...m)):ye(f)&&(a.add(f),f(p,...m))),p},mixin(f){return i.mixins.includes(f)||i.mixins.push(f),p},component(f,m){return m?(i.components[f]=m,p):i.components[f]},directive(f,m){return m?(i.directives[f]=m,p):i.directives[f]},mount(f,m,x){if(!d){const M=p._ceVNode||w(s,l);return M.appContext=i,x===!0?x="svg":x===!1&&(x=void 0),e(M,f,x),d=!0,p._container=f,f.__vue_app__=p,Yl(M.component)}},onUnmount(f){c.push(f)},unmount(){d&&(Bt(c,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(f,m){return i.provides[f]=m,p},runWithContext(f){const m=is;is=p;try{return f()}finally{is=m}}};return p}}let is=null;const wd=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Ut(t)}Modifiers`]||e[`${Dn(t)}Modifiers`];function _d(e,t,...n){if(e.isUnmounted)return;const s=e.vnode.props||Ne;let l=n;const i=t.startsWith("update:"),a=i&&wd(s,t.slice(7));a&&(a.trim&&(l=n.map(f=>We(f)?f.trim():f)),a.number&&(l=l.map(el)));let c,d=s[c=ro(t)]||s[c=ro(Ut(t))];!d&&i&&(d=s[c=ro(Dn(t))]),d&&Bt(d,e,6,l);const p=s[c+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,Bt(p,e,6,l)}}const xd=new WeakMap;function La(e,t,n=!1){const s=n?xd:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const i=e.emits;let a={},c=!1;if(!ye(e)){const d=p=>{const f=La(p,t,!0);f&&(c=!0,lt(a,f))};!n&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}return!i&&!c?(Re(e)&&s.set(e,null),null):(ce(i)?i.forEach(d=>a[d]=null):lt(a,i),Re(e)&&s.set(e,a),a)}function Jl(e,t){return!e||!Vl(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),Se(e,t[0].toLowerCase()+t.slice(1))||Se(e,Dn(t))||Se(e,t))}function qi(e){const{type:t,vnode:n,proxy:s,withProxy:l,propsOptions:[i],slots:a,attrs:c,emit:d,render:p,renderCache:f,props:m,data:x,setupState:M,ctx:B,inheritAttrs:N}=e,q=Tl(e);let H,P;try{if(n.shapeFlag&4){const O=l||s,G=O;H=Yt(p.call(G,O,f,m,M,x,B)),P=c}else{const O=t;H=Yt(O.length>1?O(m,{attrs:c,slots:a,emit:d}):O(m,null)),P=t.props?c:kd(c)}}catch(O){gn.length=0,Kl(O,e,1),H=w(ut)}let A=H;if(P&&N!==!1){const O=Object.keys(P),{shapeFlag:G}=A;O.length&&G&7&&(i&&O.some(ql)&&(P=Cd(P,i)),A=Ln(A,P,!1,!0))}if(n.dirs&&(A=Ln(A,null,!1,!0),A.dirs=A.dirs?A.dirs.concat(n.dirs):n.dirs),n.transition){const O=Gl(A.type)&&Pl(A)||A;Jn(O,n.transition)}return H=A,Tl(q),H}function Ra(e,t=!0){let n;for(let s=0;s<e.length;s++){const l=e[s];if(cs(l)){if(l.type!==ut||l.children==="v-if"){if(n)return;n=l}}else return}return n}const kd=e=>{let t;for(const n in e)(n==="class"||n==="style"||Vl(n))&&((t||(t={}))[n]=e[n]);return t},Cd=(e,t)=>{const n={};for(const s in e)(!ql(s)||!(s.slice(9)in t))&&(n[s]=e[s]);return n};function Sd(e,t,n){const{props:s,children:l,component:i}=e,{props:a,children:c,patchFlag:d}=t,p=i.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&d>=0){if(d&1024)return!0;if(d&16)return s?ji(s,a,p):!!a;if(d&8){const f=t.dynamicProps;for(let m=0;m<f.length;m++){const x=f[m];if(za(a,s,x)&&!Jl(p,x))return!0}}}else return(l||c)&&(!c||!c.$stable)?!0:s===a?!1:s?a?ji(s,a,p):!0:!!a;return!1}function ji(e,t,n){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const i=s[l];if(!Se(e,i)||za(t,e,i)&&!Jl(n,i))return!0}return!1}function za(e,t,n){const s=e[n],l=t[n];return n==="style"&&Re(s)&&Re(l)?!Wt(s,l):s!==l}function Md({vnode:e,parent:t,suspense:n},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=s)}const Ia={},Da=()=>Object.create(Ia),Oa=e=>Object.getPrototypeOf(e)===Ia;function Td(e,t,n,s=!1){const l={},i=Da();e.propsDefaults=Object.create(null),Na(e,t,l,i);for(const a in e.propsOptions[0])a in l||(l[a]=void 0);n?e.props=s?l:Ec(l):e.type.props?e.props=l:e.props=i,e.attrs=i}function Pd(e,t,n,s){const{props:l,attrs:i,vnode:{patchFlag:a}}=e,c=Ce(l),[d]=e.propsOptions;let p=!1;if((s||a>0)&&!(a&16)){if(a&8){const f=e.vnode.dynamicProps;for(let m=0;m<f.length;m++){let x=f[m];if(Jl(e.emitsOptions,x))continue;const M=t[x];if(d)if(Se(i,x))M!==i[x]&&(i[x]=M,p=!0);else{const B=Ut(x);l[B]=Bo(d,c,B,M,e,!1)}else M!==i[x]&&(i[x]=M,p=!0)}}}else{Na(e,t,l,i)&&(p=!0);let f;for(const m in c)(!t||!Se(t,m)&&((f=Dn(m))===m||!Se(t,f)))&&(d?n&&(n[m]!==void 0||n[f]!==void 0)&&(l[m]=Bo(d,c,m,void 0,e,!0)):delete l[m]);if(i!==c)for(const m in i)(!t||!Se(t,m))&&(delete i[m],p=!0)}p&&fn(e.attrs,"set","")}function Na(e,t,n,s){const[l,i]=e.propsOptions;let a=!1,c;if(t)for(let d in t){if(As(d))continue;const p=t[d];let f;l&&Se(l,f=Ut(d))?!i||!i.includes(f)?n[f]=p:(c||(c={}))[f]=p:Jl(e.emitsOptions,d)||(!(d in s)||p!==s[d])&&(s[d]=p,a=!0)}if(i){const d=Ce(n),p=c||Ne;for(let f=0;f<i.length;f++){const m=i[f];n[m]=Bo(l,d,m,p[m],e,!Se(p,m))}}return a}function Bo(e,t,n,s,l,i){const a=e[n];if(a!=null){const c=Se(a,"default");if(c&&s===void 0){const d=a.default;if(a.type!==Function&&!a.skipFactory&&ye(d)){const{propsDefaults:p}=l;if(n in p)s=p[n];else{const f=nl(l);s=p[n]=d.call(null,t),f()}}else s=d;l.ce&&l.ce._setProp(n,s)}a[0]&&(i&&!c?s=!1:a[1]&&(s===""||s===Dn(n))&&(s=!0))}return s}const Ed=new WeakMap;function Ba(e,t,n=!1){const s=n?Ed:t.propsCache,l=s.get(e);if(l)return l;const i=e.props,a={},c=[];let d=!1;if(!ye(e)){const f=m=>{d=!0;const[x,M]=Ba(m,t,!0);lt(a,x),M&&c.push(...M)};!n&&t.mixins.length&&t.mixins.forEach(f),e.extends&&f(e.extends),e.mixins&&e.mixins.forEach(f)}if(!i&&!d)return Re(e)&&s.set(e,Wn),Wn;if(ce(i))for(let f=0;f<i.length;f++){const m=Ut(i[f]);Ui(m)&&(a[m]=Ne)}else if(i)for(const f in i){const m=Ut(f);if(Ui(m)){const x=i[f],M=a[m]=ce(x)||ye(x)?{type:x}:lt({},x),B=M.type;let N=!1,q=!0;if(ce(B))for(let H=0;H<B.length;++H){const P=B[H],A=ye(P)&&P.name;if(A==="Boolean"){N=!0;break}else A==="String"&&(q=!1)}else N=ye(B)&&B.name==="Boolean";M[0]=N,M[1]=q,(N||Se(M,"default"))&&c.push(m)}}const p=[a,c];return Re(e)&&s.set(e,p),p}function Ui(e){return e[0]!=="$"&&!As(e)}const ri=e=>e==="_"||e==="_ctx"||e==="$stable",ai=e=>ce(e)?e.map(Yt):[Yt(e)],$d=(e,t,n)=>{if(t._n)return t;const s=_e((...l)=>ai(t(...l)),n);return s._c=!1,s},Fa=(e,t,n)=>{const s=e._ctx;for(const l in e){if(ri(l))continue;const i=e[l];if(ye(i))t[l]=$d(l,i,s);else if(i!=null){const a=ai(i);t[l]=()=>a}}},Va=(e,t)=>{const n=ai(t);e.slots.default=()=>n},qa=(e,t,n)=>{for(const s in t)(n||!ri(s))&&(e[s]=t[s])},Ad=(e,t,n)=>{const s=e.slots=Da();if(e.vnode.shapeFlag&32){const l=t._;l?(qa(s,t,n),n&&Hr(s,"_",l,!0)):Fa(t,s)}else t&&Va(e,t)},Ld=(e,t,n)=>{const{vnode:s,slots:l}=e;let i=!0,a=Ne;if(s.shapeFlag&32){const c=t._;c?n&&c===1?i=!1:qa(l,t,n):(i=!t.$stable,Fa(t,l)),a=t}else t&&(Va(e,t),a={default:1});if(i)for(const c in l)!ri(c)&&a[c]==null&&delete l[c]},dt=Nd;function Rd(e){return zd(e)}function zd(e,t){const n=Ul();n.__VUE__=!0;const{insert:s,remove:l,patchProp:i,createElement:a,createText:c,createComment:d,setText:p,setElementText:f,parentNode:m,nextSibling:x,setScopeId:M=sn,insertStaticContent:B}=e,N=(h,b,E,$=null,D=null,U=null,ee=void 0,ne=null,Y=!!b.dynamicChildren)=>{if(h===b)return;h&&!Kn(h,b)&&($=le(h),je(h,D,U,!0),h=null),b.patchFlag===-2&&(Y=!1,b.dynamicChildren=null),b.dynamicChildren&&h&&h.dynamicChildren&&h.dynamicChildren.hasOnce&&(b.dynamicChildren===Wn&&(b.dynamicChildren=[]),b.dynamicChildren.hasOnce=!0);const{type:W,ref:L,shapeFlag:R}=b;switch(W){case Xl:q(h,b,E,$);break;case ut:H(h,b,E,$);break;case _l:h==null&&P(b,E,$,ee);break;case oe:Q(h,b,E,$,D,U,ee,ne,Y);break;default:R&1?G(h,b,E,$,D,U,ee,ne,Y):R&6?se(h,b,E,$,D,U,ee,ne,Y):(R&64||R&128)&&W.process(h,b,E,$,D,U,ee,ne,Y,vt)}L!=null&&D?zs(L,h&&h.ref,U,b||h,!b):L==null&&h&&h.ref!=null&&zs(h.ref,null,U,h,!0)},q=(h,b,E,$)=>{if(h==null)s(b.el=c(b.children),E,$);else{const D=b.el=h.el;b.children!==h.children&&p(D,b.children)}},H=(h,b,E,$)=>{h==null?s(b.el=d(b.children||""),E,$):b.el=h.el},P=(h,b,E,$)=>{[h.el,h.anchor]=B(h.children,b,E,$,h.el,h.anchor)},A=({el:h,anchor:b},E,$)=>{let D;for(;h&&h!==b;)D=x(h),s(h,E,$),h=D;s(b,E,$)},O=({el:h,anchor:b})=>{let E;for(;h&&h!==b;)E=x(h),l(h),h=E;l(b)},G=(h,b,E,$,D,U,ee,ne,Y)=>{if(b.type==="svg"?ee="svg":b.type==="math"&&(ee="mathml"),h==null)k(b,E,$,D,U,ee,ne,Y);else{const W=h.el&&h.el._isVueCE?h.el:null;try{W&&W._beginPatch(),T(h,b,D,U,ee,ne,Y)}finally{W&&W._endPatch()}}},k=(h,b,E,$,D,U,ee,ne)=>{let Y,W;const{props:L,shapeFlag:R,transition:I,dirs:K}=h;if(Y=h.el=a(h.type,U,L&&L.is,L),R&8?f(Y,h.children):R&16&&C(h.children,Y,null,$,D,go(h,U),ee,ne),K&&Nn(h,null,$,"created"),v(Y,h,h.scopeId,ee,$),L){for(const me in L)me!=="value"&&!As(me)&&i(Y,me,null,L[me],U,$);"value"in L&&i(Y,"value",null,L.value,U),(W=L.onVnodeBeforeMount)&&Qt(W,$,h)}K&&Nn(h,null,$,"beforeMount");const ie=Id(D,I);ie?I.beforeEnter(Y):I&&!I.persisted&&(Y[Od]=!0),s(Y,b,E),((W=L&&L.onVnodeMounted)||ie||K)&&dt(()=>{try{W&&Qt(W,$,h),ie&&I.enter(Y),K&&Nn(h,null,$,"mounted")}finally{}},D)},v=(h,b,E,$,D)=>{if(E&&M(h,E),$)for(let U=0;U<$.length;U++)M(h,$[U]);if(D){let U=D.subTree;if(b===U||Ua(U.type)&&(U.ssContent===b||U.ssFallback===b)){const ee=D.vnode;v(h,ee,ee.scopeId,ee.slotScopeIds,D.parent)}}},C=(h,b,E,$,D,U,ee,ne,Y=0)=>{for(let W=Y;W<h.length;W++){const L=h[W]=ne?dn(h[W]):Yt(h[W]);N(null,L,b,E,$,D,U,ee,ne)}},T=(h,b,E,$,D,U,ee)=>{const ne=b.el=h.el;let{patchFlag:Y,dynamicChildren:W,dirs:L}=b;Y|=h.patchFlag&16;const R=h.props||Ne,I=b.props||Ne;let K;if(E&&Bn(E,!1),(K=I.onVnodeBeforeUpdate)&&Qt(K,E,b,h),L&&Nn(b,h,E,"beforeUpdate"),E&&Bn(E,!0),W&&(!h.dynamicChildren||h.dynamicChildren.length!==W.length)&&(Y=0,ee=!1,W=null),(R.innerHTML&&I.innerHTML==null||R.textContent&&I.textContent==null)&&f(ne,""),W?F(h.dynamicChildren,W,ne,E,$,go(b,D),U):ee||he(h,b,ne,null,E,$,go(b,D),U,!1),Y>0){if(Y&16)X(ne,R,I,E,D);else if(Y&2&&R.class!==I.class&&i(ne,"class",null,I.class,D),Y&4&&i(ne,"style",R.style,I.style,D),Y&8){const ie=b.dynamicProps;for(let me=0;me<ie.length;me++){const pe=ie[me],de=R[pe],xe=I[pe];(xe!==de||pe==="value")&&i(ne,pe,de,xe,D,E)}}Y&1&&h.children!==b.children&&f(ne,b.children)}else!ee&&W==null&&X(ne,R,I,E,D);((K=I.onVnodeUpdated)||L)&&dt(()=>{K&&Qt(K,E,b,h),L&&Nn(b,h,E,"updated")},$)},F=(h,b,E,$,D,U,ee)=>{for(let ne=0;ne<b.length;ne++){const Y=h[ne],W=b[ne],L=Y.el||Ds(Y),R=L&&(Y.type===oe||!Kn(Y,W)||Y.shapeFlag&198)?m(L):E;N(Y,W,R,null,$,D,U,ee,!0)}},X=(h,b,E,$,D)=>{if(b!==E){if(b!==Ne)for(const U in b)!As(U)&&!(U in E)&&i(h,U,b[U],null,D,$);for(const U in E){if(As(U))continue;const ee=E[U],ne=b[U];ee!==ne&&U!=="value"&&i(h,U,ne,ee,D,$)}"value"in E&&i(h,"value",b.value,E.value,D)}},Q=(h,b,E,$,D,U,ee,ne,Y)=>{const W=b.el=h?h.el:c(""),L=b.anchor=h?h.anchor:c("");let{patchFlag:R,dynamicChildren:I,slotScopeIds:K}=b;K&&(ne=ne?ne.concat(K):K),h==null?(s(W,E,$),s(L,E,$),C(b.children||[],E,L,D,U,ee,ne,Y)):R>0&&R&64&&I&&h.dynamicChildren&&h.dynamicChildren.length===I.length?(F(h.dynamicChildren,I,E,D,U,ee,ne),(b.key!=null||D&&b===D.subTree)&&ui(h,b,!0)):he(h,b,E,L,D,U,ee,ne,Y)},se=(h,b,E,$,D,U,ee,ne,Y)=>{b.slotScopeIds=ne,h==null?b.shapeFlag&512?D.ctx.activate(b,E,$,ee,Y):we(b,E,$,D,U,ee,Y):Ie(h,b,Y)},we=(h,b,E,$,D,U,ee)=>{const ne=h.component=Hd(h,$,D);if(Ql(h)&&(ne.ctx.renderer=vt),Kd(ne,!1,ee),ne.asyncDep){if(D&&D.registerDep(ne,ke,ee,U),!h.el){const Y=ne.subTree=w(ut);H(null,Y,b,E),h.placeholder=Y.el}}else ke(ne,h,b,E,D,U,ee)},Ie=(h,b,E)=>{const $=b.component=h.component;if(Sd(h,b,E))if($.asyncDep&&!$.asyncResolved){b.el=h.el,b.placeholder=h.placeholder,Pe($,b,E);return}else $.next=b,$.update();else b.el=h.el,b.placeholder=h.placeholder,$.vnode=b},ke=(h,b,E,$,D,U,ee)=>{const ne=()=>{if(h.isMounted){let{next:R,bu:I,u:K,parent:ie,vnode:me}=h;{const Qe=ja(h);if(Qe){R&&(R.el=me.el,Pe(h,R,ee)),Qe.asyncDep.then(()=>{const zt=()=>{h.job.flags&8||(D&&D.pendingBranch?dt(zt,D):W())};zt.flags=48,dt(zt,D)});return}}let pe=R,de;Bn(h,!1),R?(R.el=me.el,Pe(h,R,ee)):R=me,I&&yl(I),(de=R.props&&R.props.onVnodeBeforeUpdate)&&Qt(de,ie,R,me),Bn(h,!0);const xe=qi(h),Oe=h.subTree;h.subTree=xe,N(Oe,xe,m(Oe.el||Ds(Oe)),le(Oe),h,D,U),R.el=xe.el,pe===null&&Md(h,xe.el),K&&dt(K,D),(de=R.props&&R.props.onVnodeUpdated)&&dt(()=>Qt(de,ie,R,me),D)}else{let R;const{el:I,props:K}=b,{bm:ie,m:me,parent:pe,root:de,type:xe}=h,Oe=os(b);Bn(h,!1),ie&&yl(ie),!Oe&&(R=K&&K.onVnodeBeforeMount)&&Qt(R,pe,b),Bn(h,!0);{de.ce&&de.ce._hasShadowRoot()&&de.ce._injectChildStyle(xe,h.parent?h.parent.type:void 0);const Qe=h.subTree=qi(h);N(null,Qe,E,$,h,D,U),b.el=Qe.el}if(me&&dt(me,D),!Oe&&(R=K&&K.onVnodeMounted)){const Qe=b;dt(()=>Qt(R,pe,Qe),D)}(b.shapeFlag&256||pe&&os(pe.vnode)&&pe.vnode.shapeFlag&256)&&h.a&&dt(h.a,D),h.isMounted=!0,b=E=$=null}};h.scope.on();const Y=h.effect=new Xr(ne);h.scope.off();const W=h.update=Y.run.bind(Y),L=h.job=Y.runIfDirty.bind(Y);L.i=h,L.id=h.uid,Y.scheduler=()=>Wl(L),Bn(h,!0),W()},Pe=(h,b,E)=>{b.component=h;const $=h.vnode.props;h.vnode=b,h.next=null,Pd(h,b.props,$,E),Ld(h,b.children,E),ln(),ga(h),on()},he=(h,b,E,$,D,U,ee,ne,Y=!1)=>{const W=h&&h.children,L=h?h.shapeFlag:0,R=b.children,{patchFlag:I,shapeFlag:K}=b;if(I>0){if(I&128){Ye(W,R,E,$,D,U,ee,ne,Y);return}else if(I&256){De(W,R,E,$,D,U,ee,ne,Y);return}}K&8?(L&16&&ue(W,D,U),R!==W&&f(E,R)):L&16?K&16?Ye(W,R,E,$,D,U,ee,ne,Y):ue(W,D,U,!0):(L&8&&f(E,""),K&16&&C(R,E,$,D,U,ee,ne,Y))},De=(h,b,E,$,D,U,ee,ne,Y)=>{h=h||Wn,b=b||Wn;const W=h.length,L=b.length,R=Math.min(W,L);let I;for(I=0;I<R;I++){const K=b[I]=Y?dn(b[I]):Yt(b[I]);N(h[I],K,E,null,D,U,ee,ne,Y)}W>L?ue(h,D,U,!0,!1,R):C(b,E,$,D,U,ee,ne,Y,R)},Ye=(h,b,E,$,D,U,ee,ne,Y)=>{let W=0;const L=b.length;let R=h.length-1,I=L-1;for(;W<=R&&W<=I;){const K=h[W],ie=b[W]=Y?dn(b[W]):Yt(b[W]);if(Kn(K,ie))N(K,ie,E,null,D,U,ee,ne,Y);else break;W++}for(;W<=R&&W<=I;){const K=h[R],ie=b[I]=Y?dn(b[I]):Yt(b[I]);if(Kn(K,ie))N(K,ie,E,null,D,U,ee,ne,Y);else break;R--,I--}if(W>R){if(W<=I){const K=I+1,ie=K<L?b[K].el:$;for(;W<=I;)N(null,b[W]=Y?dn(b[W]):Yt(b[W]),E,ie,D,U,ee,ne,Y),W++}}else if(W>I)for(;W<=R;)je(h[W],D,U,!0),W++;else{const K=W,ie=W,me=new Map;for(W=ie;W<=I;W++){const rt=b[W]=Y?dn(b[W]):Yt(b[W]);rt.key!=null&&me.set(rt.key,W)}let pe,de=0;const xe=I-ie+1;let Oe=!1,Qe=0;const zt=new Array(xe);for(W=0;W<xe;W++)zt[W]=0;for(W=K;W<=R;W++){const rt=h[W];if(de>=xe){je(rt,D,U,!0);continue}let bt;if(rt.key!=null)bt=me.get(rt.key);else for(pe=ie;pe<=I;pe++)if(zt[pe-ie]===0&&Kn(rt,b[pe])){bt=pe;break}bt===void 0?je(rt,D,U,!0):(zt[bt-ie]=W+1,bt>=Qe?Qe=bt:Oe=!0,N(rt,b[bt],E,null,D,U,ee,ne,Y),de++)}const On=Oe?Dd(zt):Wn;for(pe=On.length-1,W=xe-1;W>=0;W--){const rt=ie+W,bt=b[rt],vs=b[rt+1],kn=rt+1<L?vs.el||Ds(vs):$;zt[W]===0?N(null,bt,E,kn,D,U,ee,ne,Y):Oe&&(pe<0||W!==On[pe]?ct(bt,E,kn,2):pe--)}}},ct=(h,b,E,$,D=null)=>{const{el:U,type:ee,transition:ne,children:Y,shapeFlag:W}=h;if(W&6){ct(h.component.subTree,b,E,$);return}if(W&128){h.suspense.move(b,E,$);return}if(W&64){ee.move(h,b,E,vt);return}if(ee===oe){s(U,b,E);for(let R=0;R<Y.length;R++)ct(Y[R],b,E,$);s(h.anchor,b,E);return}if(ee===_l){A(h,b,E);return}if($!==2&&W&1&&ne)if($===0)ne.persisted&&!U[xt]?s(U,b,E):(ne.beforeEnter(U),s(U,b,E),dt(()=>ne.enter(U),D));else{const{leave:R,delayLeave:I,afterLeave:K}=ne,ie=()=>{h.ctx.isUnmounted?l(U):s(U,b,E)},me=()=>{const pe=U._isLeaving||!!U[xt];U._isLeaving&&U[xt](!0),ne.persisted&&!pe?ie():R(U,()=>{ie(),K&&K()})};I?I(U,ie,me):me()}else s(U,b,E)},je=(h,b,E,$=!1,D=!1)=>{const{type:U,props:ee,ref:ne,children:Y,dynamicChildren:W,shapeFlag:L,patchFlag:R,dirs:I,cacheIndex:K,memo:ie}=h;if((R===-2||W&&W.hasOnce)&&(D=!1),ne!=null&&(ln(),zs(ne,null,E,h,!0),on()),K!=null&&(!h.ctx||h.ctx===b)&&(b.renderCache[K]=void 0),L&256&&b.ctx.deactivate(h))return;const me=L&1&&I,pe=!os(h);let de;if(pe&&(de=ee&&ee.onVnodeBeforeUnmount)&&Qt(de,b,h),L&6)Ee(h.component,E,$);else{if(L&128){h.suspense.unmount(E,$);return}me&&Nn(h,null,b,"beforeUnmount"),L&64?h.type.remove(h,b,E,vt,$):W&&!W.hasOnce&&(U!==oe||R>0&&R&64)?ue(W,b,E,!1,!0):(U===oe&&R&384||!D&&L&16)&&ue(Y,b,E),$&&ge(h)}const xe=ie!=null&&K==null;(pe&&(de=ee&&ee.onVnodeUnmounted)||me||xe)&&dt(()=>{de&&Qt(de,b,h),me&&Nn(h,null,b,"unmounted"),xe&&(h.el=null)},E)},ge=h=>{const{type:b,el:E,anchor:$,transition:D}=h,U=b===oe;if(U&&!D){Rt(E,$);return}if(b===_l){O(h),D&&!D.persisted&&D.afterLeave&&D.afterLeave();return}const ee=U?Vs(h):h,ne=()=>{U?m(E)&&Rt(E,$):l(E),D&&!D.persisted&&D.afterLeave&&D.afterLeave()};if(ee&&ee.shapeFlag&1&&D&&!D.persisted){const{leave:Y,delayLeave:W}=D,L=ee.el,R=()=>Y(L,ne);W?W(L,ne,R):R()}else ne()},Rt=(h,b)=>{let E;for(;h!==b;)E=x(h),l(h),h=E;l(b)},Ee=(h,b,E)=>{const{bum:$,scope:D,job:U,subTree:ee,um:ne,m:Y,a:W}=h;Hi(Y),Hi(W),$&&yl($),D.stop(),U?(U.flags|=8,je(ee,h,b,E)):ee&&(ee.transition=h.vnode.transition,je(ee,h,b,E)),ne&&dt(ne,b);const L=()=>{h.isUnmounted=!0};L.flags=16,dt(L,b)},ue=(h,b,E,$=!1,D=!1,U=0)=>{for(let ee=U;ee<h.length;ee++)je(h[ee],b,E,$,D)},le=h=>{if(h.shapeFlag&6)return le(h.component.subTree);if(h.shapeFlag&128)return h.suspense.next();const b=x(h.anchor||h.el),E=b&&b[_a];return E?x(E):b},ve=(h,b,E)=>{const $=h&&b._vnode?void 0:h&&h.component?h.component.uid:Ud();Vc(()=>{h==null?b._vnode&&je(b._vnode,null,null,!0):N(b._vnode||null,h,b,null,null,null,E),b._vnode=h},$)},vt={p:N,um:je,m:ct,r:ge,mt:we,mc:C,pc:he,pbc:F,n:le,o:e};return{render:ve,hydrate:void 0,createApp:yd(ve)}}function go({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function Bn({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Id(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function ui(e,t,n=!1){const s=e.children,l=t.children;if(ce(s)&&ce(l))for(let i=0;i<s.length;i++){const a=s[i];let c=l[i];c.shapeFlag&1&&!c.dynamicChildren&&((c.patchFlag<=0||c.patchFlag===32)&&(c=l[i]=dn(l[i]),c.el=a.el),!n&&c.patchFlag!==-2&&ui(a,c)),c.type===Xl&&(c.patchFlag===-1&&(c=l[i]=dn(c)),c.el=a.el),c.type===ut&&!c.el&&(c.el=a.el)}}function Dd(e){const t=e.slice(),n=[0];let s,l,i,a,c;const d=e.length;for(s=0;s<d;s++){const p=e[s];if(p!==0){if(l=n[n.length-1],e[l]<p){t[s]=l,n.push(s);continue}for(i=0,a=n.length-1;i<a;)c=i+a>>1,e[n[c]]<p?i=c+1:a=c;p<e[n[i]]&&(i>0&&(t[s]=n[i-1]),n[i]=s)}}for(i=n.length,a=n[i-1];i-- >0;)n[i]=a,a=t[a];return n}function ja(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:ja(t)}function Hi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ds(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Ds(t.subTree);const n=e.suspense;return n&&n.activeBranch?Ds(n.activeBranch):null}const Ua=e=>e.__isSuspense,Od=Symbol("_deferredEnter");function Nd(e,t){t&&t.pendingBranch?ce(e)?t.effects.push(...e):t.effects.push(e):Fc(e)}const oe=Symbol.for("v-fgt"),Xl=Symbol.for("v-txt"),ut=Symbol.for("v-cmt"),_l=Symbol.for("v-stc"),gn=[];let St=null;function y(e=!1){gn.push(St=e?null:[])}function ci(){gn.pop(),St=gn[gn.length-1]||null}let js=1;function Al(e,t=!1){js+=e,e<0&&St&&t&&(St.hasOnce=!0)}function Ha(e){return e.dynamicChildren=js>0?St||Wn:null,ci(),js>0&&St&&St.push(e),e}function _(e,t,n,s,l,i){return Ha(u(e,t,n,s,l,i,!0))}function Te(e,t,n,s,l){return Ha(w(e,t,n,s,l,!0))}function cs(e){return e?e.__v_isVNode===!0:!1}function Kn(e,t){return e.type===t.type&&e.key===t.key}const Ka=({key:e})=>e??null,xl=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?We(e)||nt(e)||ye(e)?{i:ft,r:e,k:t,f:!!n}:e:null);function u(e,t=null,n=null,s=0,l=null,i=e===oe?0:1,a=!1,c=!1){const d={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ka(t),ref:t&&xl(t),scopeId:ya,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:i,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:ft};return c?(Ll(d,n),i&128&&e.normalize(d)):n&&(d.shapeFlag|=We(n)?8:16),js>0&&!a&&St&&(d.patchFlag>0||i&6)&&d.patchFlag!==32&&St.push(d),d}const w=Bd;function Bd(e,t=null,n=null,s=0,l=null,i=!1){if((!e||e===dd)&&(e=ut),cs(e)){const c=Ln(e,t,!0);return n&&Ll(c,n),js>0&&!i&&St&&(c.shapeFlag&6?St[St.indexOf(e)]=c:St.push(c)),c.patchFlag=-2,c}if(Jd(e)&&(e=e.__vccOpts),t){t=Fd(t);let{class:c,style:d}=t;c&&!We(c)&&(t.class=fe(c)),Re(d)&&(oi(d)&&!ce(d)&&(d=lt({},d)),t.style=ze(d))}const a=We(e)?1:Ua(e)?128:Gl(e)?64:Re(e)?4:ye(e)?2:0;return u(e,t,n,s,l,a,i,!0)}function Fd(e){return e?oi(e)?lt({},e):Oa(e)?lt({},e[Xa]||e):e:null}function Ln(e,t,n=!1,s=!1){const{props:l,ref:i,patchFlag:a,children:c,transition:d}=e,p=t?qd(l||{},t):l,f={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&Ka(p),ref:t&&t.ref?n&&i?ce(i)?i.concat(xl(t)):[i,xl(t)]:xl(t):i,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:c,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==oe?a===-1?16:a|16:a,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:d,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Ln(e.ssContent),ssFallback:e.ssFallback&&Ln(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return d&&s&&Jn(f,d.clone(f)),f}function J(e=" ",t=0){return w(Xl,null,e,t)}function Vd(e,t){const n=w(_l,null,e);return n.staticCount=t,n}function j(e="",t=!1){return t?(y(),Te(ut,null,e)):w(ut,null,e)}function Yt(e){return e==null||typeof e=="boolean"?w(ut):ce(e)?w(oe,null,e.slice()):cs(e)?dn(e):w(Xl,null,String(e))}function dn(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Ln(e)}function Ll(e,t){let n=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(ce(t))n=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),Ll(e,l()),l._c&&(l._d=!0));return}else{n=32;const l=t._;!l&&!Oa(t)?t._ctx=ft:l===3&&ft&&(ft.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(ye(t)){if(s&65){Ll(e,{default:t});return}t={default:t,_ctx:ft},n=32}else t=String(t),s&64?(n=16,t=[J(t)]):n=8;e.children=t,e.shapeFlag|=n}function qd(...e){const t={};for(let n=0;n<e.length;n++){const s=e[n];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=fe([t.class,s.class]));else if(l==="style")t.style=ze([t.style,s.style]);else if(Vl(l)){const i=t[l],a=s[l];a&&i!==a&&!(ce(i)&&i.includes(a))?t[l]=i?[].concat(i,a):a:a==null&&i==null&&!ql(l)&&(t[l]=a)}else l!==""&&(t[l]=s[l])}return t}function Qt(e,t,n,s=null){Bt(e,t,7,[n,s])}const jd=Aa();let Wa=0;function Ud(){return Wa}function Hd(e,t,n){const s=e.type,l=(t?t.appContext:e.appContext)||jd,i={uid:Wa++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Qr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Ba(s,l),emitsOptions:La(s,l),emit:null,emitted:null,propsDefaults:Ne,inheritAttrs:s.inheritAttrs,ctx:Ne,data:Ne,props:Ne,attrs:Ne,slots:Ne,refs:Ne,setupState:Ne,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return i.ctx={_:i},i.root=t?t.root:i,i.emit=_d.bind(null,i),e.ce&&e.ce(i),i}let gt=null;const Ga=()=>gt||ft;let Rl,Us;{const e=Ul(),t=(n,s)=>{let l;return(l=e[n])||(l=e[n]=[]),l.push(s),i=>{l.length>1?l.forEach(a=>a(i)):l[0](i)}};Rl=t("__VUE_INSTANCE_SETTERS__",n=>gt=n),Us=t("__VUE_SSR_SETTERS__",n=>Hs=n)}const nl=e=>{const t=gt;return Rl(e),e.scope.on(),()=>{e.scope.off(),Rl(t)}},Ki=()=>{gt&&gt.scope.off(),Rl(null)};function Qa(e){return e.vnode.shapeFlag&4}let Hs=!1;function Kd(e,t=!1,n=!1){t&&Us(t);const{props:s,children:l}=e.vnode,i=Qa(e);Td(e,s,i,t),Ad(e,l,n||t);const a=i?Wd(e,t):void 0;return t&&Us(!1),a}function Wd(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,fd);const{setup:s}=n;if(s){ln();const l=e.setupContext=s.length>1?Qd(e):null,i=nl(e),a=tl(s,e,0,[e.props,l]),c=Vr(a);if(on(),i(),(c||e.sp)&&!os(e)&&Ma(e),c){if(a.then(Ki,Ki),t)return a.then(d=>{Us(!0);try{Wi(e,d,t)}finally{Us(!1)}}).catch(d=>{Kl(d,e,0,void 0,!0),e.ssrRender=(p,f)=>f("<!---->")});e.asyncDep=a}else Wi(e,a)}else Ja(e)}function Wi(e,t,n){ye(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Re(t)&&(e.setupState=pa(t)),Ja(e)}function Ja(e,t,n){const s=e.type;e.render||(e.render=s.render||sn);{const l=nl(e);ln();try{pd(e)}finally{on(),l()}}}const Xa=Symbol(),Gd={get(e,t){return at(e,"get",""),t===Xa?e:e[t]}};function Qd(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,Gd),slots:e.slots,emit:e.emit,expose:t}}function Yl(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(pa($c(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Is)return Is[n](e)},has(t,n){return n in t||n in Is}})):e.proxy}function Jd(e){return ye(e)&&"__vccOpts"in e}const V=(e,t)=>Ic(e,t,Hs);function Xd(e,t,n){try{Al(-1);const s=arguments.length;return s===2?Re(t)&&!ce(t)?cs(t)?w(e,null,[t]):w(e,t):w(e,null,t):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&cs(n)&&(n=[n]),w(e,t,n))}finally{Al(1)}}const Yd="3.5.47";/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Fo;const Gi=typeof window<"u"&&window.trustedTypes;if(Gi)try{Fo=Gi.createPolicy("vue",{createHTML:e=>e})}catch{}const Ya=Fo?e=>Fo.createHTML(e):e=>e,Zd="http://www.w3.org/2000/svg",ef="http://www.w3.org/1998/Math/MathML",un=typeof document<"u"?document:null,Qi=un&&un.createElement("template"),tf={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,s)=>{const l=t==="svg"?un.createElementNS(Zd,e):t==="mathml"?un.createElementNS(ef,e):n?un.createElement(e,{is:n}):un.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>un.createTextNode(e),createComment:e=>un.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>un.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,s,l,i){const a=n?n.previousSibling:t.lastChild;if(l&&(l===i||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),n),!(l===i||!(l=l.nextSibling)););else{Qi.innerHTML=Ya(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const c=Qi.content;if(s==="svg"||s==="mathml"){const d=c.firstChild;for(;d.firstChild;)c.appendChild(d.firstChild);c.removeChild(d)}t.insertBefore(c,n)}return[a?a.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Cn="transition",ws="animation",Ks=Symbol("_vtc"),Za={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},nf=lt({},xa,Za),sf=e=>(e.displayName="Transition",e.props=nf,e),lf=sf((e,{slots:t})=>Xd(Zc,of(e),t)),Fn=(e,t=[])=>{ce(e)?e.forEach(n=>n(...t)):e&&e(...t)},Ji=e=>e?ce(e)?e.some(t=>t.length>1):e.length>1:!1;function of(e){const t={};for(const Q in e)Q in Za||(t[Q]=e[Q]);if(e.css===!1)return t;const{name:n="v",type:s,duration:l,enterFromClass:i=`${n}-enter-from`,enterActiveClass:a=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:d=i,appearActiveClass:p=a,appearToClass:f=c,leaveFromClass:m=`${n}-leave-from`,leaveActiveClass:x=`${n}-leave-active`,leaveToClass:M=`${n}-leave-to`}=e,B=rf(l),N=B&&B[0],q=B&&B[1],{onBeforeEnter:H,onEnter:P,onEnterCancelled:A,onLeave:O,onLeaveCancelled:G,onBeforeAppear:k=H,onAppear:v=P,onAppearCancelled:C=A}=t,T=(Q,se,we,Ie)=>{Q._enterResolve=void 0,Q._enterCancelled=Ie,Vn(Q,se?f:c),Vn(Q,se?p:a),we&&we()},F=(Q,se)=>{Q._leaveResolve=void 0,Q._isLeaving=!1,Vn(Q,m),Vn(Q,M),Vn(Q,x),se&&se()},X=Q=>(se,we)=>{const Ie=Q?v:P,ke=()=>{se._enterResolve===ke&&T(se,Q,we)};se._enterResolve=ke,Fn(Ie,[se,ke]),Xi(()=>{Vn(se,Q?d:i),se._enterResolve===ke&&(an(se,Q?f:c),Ji(Ie)||Yi(se,s,N,ke))})};return lt(t,{onBeforeEnter(Q){Fn(H,[Q]),an(Q,i),an(Q,a)},onBeforeAppear(Q){Fn(k,[Q]),an(Q,d),an(Q,p)},onEnter:X(!1),onAppear:X(!0),onLeave(Q,se){Q._isLeaving=!0;const we=()=>{Q._leaveResolve===we&&F(Q,se)};Q._leaveResolve=we,an(Q,m),Q._enterCancelled?(an(Q,x),tr(Q)):(tr(Q),an(Q,x)),Xi(()=>{Q._leaveResolve===we&&(Vn(Q,m),an(Q,M),Ji(O)||Yi(Q,s,q,we))}),Fn(O,[Q,we])},onEnterCancelled(Q){T(Q,!1,void 0,!0),Fn(A,[Q])},onAppearCancelled(Q){T(Q,!0,void 0,!0),Fn(C,[Q])},onLeaveCancelled(Q){F(Q),Fn(G,[Q])}})}function rf(e){if(e==null)return null;if(Re(e))return[vo(e.enter),vo(e.leave)];{const t=vo(e);return[t,t]}}function vo(e){return nc(e)}function an(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.add(n)),(e[Ks]||(e[Ks]=new Set)).add(t)}function Vn(e,t){t.split(/\s+/).forEach(s=>s&&e.classList.remove(s));const n=e[Ks];n&&(n.delete(t),n.size||(e[Ks]=void 0))}function Xi(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let af=0;function Yi(e,t,n,s){const l=e._endId=++af,i=()=>{l===e._endId&&s()};if(n!=null)return setTimeout(i,n);const{type:a,timeout:c,propCount:d}=uf(e,t);if(!a)return s();const p=a+"end";let f=0;const m=()=>{e.removeEventListener(p,x),i()},x=M=>{M.target===e&&++f>=d&&m()};setTimeout(()=>{f<d&&m()},c+1),e.addEventListener(p,x)}function uf(e,t){const n=window.getComputedStyle(e),s=B=>(n[B]||"").split(", "),l=s(`${Cn}Delay`),i=s(`${Cn}Duration`),a=Zi(l,i),c=s(`${ws}Delay`),d=s(`${ws}Duration`),p=Zi(c,d);let f=null,m=0,x=0;t===Cn?a>0&&(f=Cn,m=a,x=i.length):t===ws?p>0&&(f=ws,m=p,x=d.length):(m=Math.max(a,p),f=m>0?a>p?Cn:ws:null,x=f?f===Cn?i.length:d.length:0);const M=f===Cn&&/\b(?:transform|all)(?:,|$)/.test(s(`${Cn}Property`).toString());return{type:f,timeout:m,propCount:x,hasTransform:M}}function Zi(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((n,s)=>er(n)+er(e[s])))}function er(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function tr(e){return(e?e.ownerDocument:document).body.offsetHeight}function cf(e,t,n){const s=e[Ks];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const zl=Symbol("_vod"),eu=Symbol("_vsh"),Zl={name:"show",beforeMount(e,{value:t},{transition:n}){e[zl]=e.style.display==="none"?"":e.style.display,n&&t?n.beforeEnter(e):_s(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:s}){!t!=!n&&(s?t?(s.beforeEnter(e),_s(e,!0),s.enter(e)):s.leave(e,()=>{_s(e,!1)}):_s(e,t))},beforeUnmount(e,{value:t}){_s(e,t)}};function _s(e,t){e.style.display=t?e[zl]:"none",e[eu]=!t}const df=Symbol(""),ff=/(?:^|;)\s*display\s*:/;function pf(e,t,n){const s=e.style,l=We(n);let i=!1;if(n&&!l){if(t)if(We(t))for(const a of t.split(";")){const c=a.slice(0,a.indexOf(":")).trim();n[c]==null&&Ss(s,c,"")}else for(const a in t)n[a]==null&&Ss(s,a,"");for(const a in n){a==="display"&&(i=!0);const c=n[a];c!=null?hf(e,a,!We(t)&&t?t[a]:void 0,c)||Ss(s,a,c):Ss(s,a,"")}}else if(l){if(t!==n){const a=s[df];a&&(n+=";"+a),s.cssText=n,i=ff.test(n)}}else t&&e.removeAttribute("style");zl in e&&((!l||t!==n)&&(e[zl]=i?s.display:""),e[eu]&&(s.display="none"))}const fl=/\s*!important$/;function Ss(e,t,n){if(ce(n))n.forEach(s=>Ss(e,t,s));else if(n==null&&(n=""),t.startsWith("--"))fl.test(n)?e.setProperty(t,n.replace(fl,""),"important"):e.setProperty(t,n);else{const s=mf(e,t);fl.test(n)?e.setProperty(Dn(s),n.replace(fl,""),"important"):e[s]=n}}const nr=["Webkit","Moz","ms"],bo={};function mf(e,t){const n=bo[t];if(n)return n;let s=Ut(t);if(s!=="filter"&&s in e)return bo[t]=s;s=Ur(s);for(let l=0;l<nr.length;l++){const i=nr[l]+s;if(i in e)return bo[t]=i}return t}function hf(e,t,n,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&We(s)&&n===s}const sr="http://www.w3.org/1999/xlink";function lr(e,t,n,s,l,i=ac(t)){s&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(sr,t.slice(6,t.length)):e.setAttributeNS(sr,t,n):n==null||i&&!Kr(n)?e.removeAttribute(t):e.setAttribute(t,i?"":Kt(n)?String(n):n)}function or(e,t,n,s,l){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?Ya(n):n);return}const i=e.tagName;if(t==="value"&&i!=="PROGRESS"&&!i.includes("-")){const c=i==="OPTION"?e.getAttribute("value")||"":e.value,d=n==null?e.type==="checkbox"?"on":"":String(n);(c!==d||!("_value"in e))&&(e.value=d),n==null&&e.removeAttribute(t),e._value=n;return}let a=!1;if(n===""||n==null){const c=typeof e[t];c==="boolean"?n=Kr(n):n==null&&c==="string"?(n="",a=!0):c==="number"&&(n=0,a=!0)}try{e[t]=n}catch{}a&&e.removeAttribute(l||t)}function pn(e,t,n,s){e.addEventListener(t,n,s)}function gf(e,t,n,s){e.removeEventListener(t,n,s)}const ir=Symbol("_vei");function vf(e,t,n,s,l=null){const i=e[ir]||(e[ir]={}),a=i[t];if(s&&a)a.value=s;else{const[c,d]=wf(t);if(s){const p=i[t]=kf(s,l);pn(e,c,p,d)}else a&&(gf(e,c,a,d),i[t]=void 0)}}const bf=/(Once|Passive|Capture)$/,yf=/^on:?(?:Once|Passive|Capture)$/;function wf(e){let t,n;for(;(n=e.match(bf))&&!yf.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Dn(e.slice(2)),t]}let yo=0;const _f=Promise.resolve(),xf=()=>yo||(_f.then(()=>yo=0),yo=Date.now());function kf(e,t){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const l=n.value;if(ce(l)){const i=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{i.call(s),s._stopped=!0};const a=l.slice(),c=[s];for(let d=0;d<a.length&&!s._stopped;d++){const p=a[d];p&&Bt(p,t,5,c)}}else Bt(l,t,5,[s])};return n.value=e,n.attached=xf(),n}const rr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Cf=(e,t,n,s,l,i)=>{const a=l==="svg";t==="class"?cf(e,s,a):t==="style"?pf(e,n,s):Vl(t)?ql(t)||vf(e,t,n,s,i):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):Sf(e,t,s,a))?(or(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&lr(e,t,s,a,i,t!=="value")):e._isVueCE&&(Mf(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!We(s)))?or(e,Ut(t),s,i,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),lr(e,t,s,a))};function Sf(e,t,n,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&rr(t)&&ye(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return rr(t)&&We(n)?!1:t in e}function Mf(e,t){const n=e._def.props;if(!n)return!1;const s=Ut(t);return Array.isArray(n)?n.some(l=>Ut(l)===s):Object.keys(n).some(l=>Ut(l)===s)}const Rn=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ce(t)?n=>yl(t,n):t};function Tf(e){e.target.composing=!0}function ar(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Mt=Symbol("_assign"),pl=Symbol("_initialValue");function wo(e,t,n){return t&&(e=e.trim()),n&&(e=el(e)),e}const At={created(e,{modifiers:{lazy:t,trim:n,number:s}},l){e.parentNode&&(e.type==="text"?e[pl]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[pl]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Mt]=Rn(l);const i=s||l.props&&l.props.type==="number";pn(e,t?"change":"input",a=>{a.target.composing||e[Mt](wo(e.value,n,i))}),(n||i)&&pn(e,"change",()=>{e.value=wo(e.value,n,i)}),t||(pn(e,"compositionstart",Tf),pn(e,"compositionend",ar),pn(e,"change",ar))},mounted(e,{value:t,modifiers:{trim:n,number:s}}){const l=t??"",i=e[pl];delete e[pl],i!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==i?e[Mt](wo(e.value,n,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:s,trim:l,number:i}},a){if(e[Mt]=Rn(a),e.composing)return;const c=(i||e.type==="number")&&!/^0\d/.test(e.value)?el(e.value):e.value,d=t??"";if(c===d)return;const p=e.getRootNode();(p instanceof Document||p instanceof ShadowRoot)&&p.activeElement===e&&e.type!=="range"&&(s&&t===n||l&&e.value.trim()===d)||(e.value=d)}},Pf={deep:!0,created(e,t,n){e[Mt]=Rn(n),pn(e,"change",()=>{const s=e._modelValue,l=ds(e),i=e.checked,a=e[Mt];if(ce(s)){const c=Yo(s,l),d=c!==-1;if(i&&!d)a(s.concat(l));else if(!i&&d){const p=[...s];p.splice(c,1),a(p)}}else if(yn(s)){const c=new Set(s);i?c.add(l):c.delete(l),a(c)}else a(tu(e,i))})},mounted:ur,beforeUpdate(e,t,n){e[Mt]=Rn(n),ur(e,t,n)}};function ur(e,{value:t,oldValue:n},s){e._modelValue=t;let l;if(ce(t))l=Yo(t,s.props.value)>-1;else if(yn(t))l=t.has(s.props.value);else{if(t===n)return;l=Wt(t,tu(e,!0))}e.checked!==l&&(e.checked=l)}const Ms={created(e,{value:t},n){e.checked=Wt(t,n.props.value),e[Mt]=Rn(n),pn(e,"change",()=>{e[Mt](ds(e))})},beforeUpdate(e,{value:t,oldValue:n},s){e[Mt]=Rn(s),t!==n&&(e.checked=Wt(t,s.props.value))}},nn={deep:!0,created(e,{value:t,modifiers:{number:n}},s){e._modelValue=t,pn(e,"change",()=>{const l=Array.prototype.filter.call(e.options,d=>d.selected).map(d=>n?el(ds(d)):ds(d)),i=e.multiple,a=i?yn(e._modelValue)?new Set(l):l:l[0],c=e._pendingValue=[i,i?ce(a)?l.slice():l:a];try{e[Mt](a)}finally{Qn(()=>{e._pendingValue===c&&(e._pendingValue=void 0)})}}),e[Mt]=Rn(s)},mounted(e,{value:t,modifiers:{number:n}}){cr(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Mt]=Rn(n)},updated(e,{value:t,modifiers:{number:n}}){const s=e._pendingValue;e._pendingValue=void 0,(!s||s[0]!==e.multiple||!Ef(t,s[1],s[0]))&&cr(e,t,n)}};function Ef(e,t,n){if(!n||ce(e))return Wt(e,t);if(yn(e)){if(e.size!==t.length)return!1;for(const s of t)if(!e.has(s))return!1;return!0}return!1}function cr(e,t,n=!1){const s=e.multiple,l=ce(t);if(!(s&&!l&&!yn(t))){for(let i=0,a=e.options.length;i<a;i++){const c=e.options[i],d=ds(c);if(s)if(l){const p=typeof d;p==="string"||p==="number"?c.selected=t.some(f=>String(f)===String(d)):c.selected=Yo(t,d)>-1}else c.selected=t.has(d)||n&&typeof d=="string"&&t.has(el(d));else if(Wt(ds(c),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!s&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function ds(e){return"_value"in e?e._value:e.value}function tu(e,t){const n=t?"_trueValue":"_falseValue";return n in e?e[n]:t}const $f=["ctrl","shift","alt","meta"],Af={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>$f.some(n=>e[`${n}Key`]&&!t.includes(n))},wt=(e,t)=>{if(!e)return e;const n=e._withMods||(e._withMods={}),s=t.join(".");return n[s]||(n[s]=((l,...i)=>{for(let a=0;a<t.length;a++){const c=Af[t[a]];if(c&&c(l,t))return}return e(l,...i)}))},Lf={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ot=(e,t)=>{const n=e._withKeys||(e._withKeys={}),s=t.join("."),l=n[s];if(l)return l;const i=t.some(a=>a==="left"||a==="right");return n[s]=(a=>{if(!("key"in a))return i?e(a):void 0;const c=Dn(a.key);if(t.some(d=>d===c||Lf[d]===c))return e(a)})},Rf=lt({patchProp:Cf},tf);let dr;function zf(){return dr||(dr=Rd(Rf))}const If=((...e)=>{const t=zf().createApp(...e),{mount:n}=t;return t.mount=s=>{const l=Of(s);if(!l)return;const i=t._component;!ye(i)&&!i.render&&!i.template&&(i.template=l.innerHTML),l.nodeType===1&&(l.textContent="");const a=n(l,!1,Df(l));return l instanceof Element&&(l.removeAttribute("v-cloak"),l.setAttribute("data-v-app","")),a},t});function Df(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Of(e){return We(e)?document.querySelector(e):e}const Nf={"The template has unsaved changes. Close anyway?":"Le modèle a des modifications non enregistrées. Fermer quand même ?","Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.":"Champs inconnus dans ce modèle, imprimés vides : {list}. Remplacez-les par des champs de la palette.","Show properties":"Afficher les propriétés",Properties:"Propriétés","Sample record used for the preview":"Enregistrement d'exemple utilisé pour l'aperçu","Record from the selection used for the preview (the first 20)":"Fiche de la sélection utilisée pour l'aperçu (les 20 premières)","Record from the database used for the preview (the first 10)":"Fiche de la base utilisée pour l'aperçu (les 10 premières)",Close:"Fermer",Back:"Retour",Label:"Étiquette","Edit the label":"Édition de l'étiquette",Sheet:"Planche","Preview of the full sheet":"Aperçu de la planche complète","Filled preview":"Aperçu rempli","Show sample values":"Afficher les valeurs d'exemple",Fields:"Champs","Show field names":"Afficher les noms des champs","Template editor":"Éditeur de modèles",Editor:"Éditeur","Print labels from a selection":"Imprimer des étiquettes à partir d'une sélection","Print labels":"Imprimer des étiquettes","Previous record":"Enregistrement précédent","Next record":"Enregistrement suivant","Record {i}/{n} · {title}":"Fiche {i}/{n} · {title}","Sample {i}/{n} · {title}":"Exemple {i}/{n} · {title}","Undo (Ctrl Z)":"Annuler (Ctrl Z)","Redo (Shift Ctrl Z)":"Rétablir (Maj Ctrl Z)","Print a test sheet with the sample records (Ctrl P)":"Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)","Test sheet":"Planche d'essai","Show / hide properties":"Afficher / masquer les propriétés","The current template has unsaved changes. Continue anyway?":"Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?","{name} (copy)":"{name} (copie)","Permanently delete the template “{name}”?":"Supprimer définitivement le modèle « {name} » ?","Template deleted from the library (it stays open, unsaved)":"Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)","Template “{name}” opened":"Modèle « {name} » ouvert","Template: open, save, rename…":"Modèle : ouvrir, enregistrer, renommer…","Unsaved changes":"Modifications non enregistrées",Save:"Enregistrer","Save as…":"Enregistrer sous…","Shift Ctrl S":"Maj Ctrl S","Rename…":"Renommer…","Duplicate into my templates…":"Dupliquer dans mes modèles…","Delete from the library":"Supprimer de la bibliothèque","Open a template…":"Ouvrir un modèle…","New template":"Nouveau modèle","Load a JSON file…":"Charger un fichier JSON…","Export as a JSON file":"Exporter en fichier JSON","Read-only shared template: “Save” will create a copy in your templates.":"Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.","Save template":"Enregistrer le modèle","Rename template":"Renommer le modèle","This shared template cannot be edited: the new name will apply to your copy when you save.":"Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.",Cancel:"Annuler",Rename:"Renommer","Open a template":"Ouvrir un modèle",Open:"Ouvrir","My templates":"Mes modèles","Visible only to you":"Visible par vous seul·e","Shared · {scope}":"Partagé · {scope}","Template name":"Nom du modèle","Save to":"Enregistrer dans",Group:"Groupe","Shared templates ({names}) are managed by administrators.":"Les modèles partagés ({names}) sont gérés par les administratrices.",Choose:"Choisir","Shared templates":"Modèles partagés","Defined by administrators, for your group or for the whole institution":"Définis par les administratrices, pour votre groupe ou pour tout l'établissement","Your personal templates, which you can edit":"Vos modèles personnels, que vous pouvez modifier","Load a file":"Charger un fichier","A template you received or exported, in .json format":"Un modèle reçu ou exporté, au format .json","Group {code}":"Groupe {code}","Custom paper":"Papier perso.","{paper} landscape":"{paper} paysage","“{name}” added to My templates":"« {name} » ajouté à Mes modèles","Delete the template “{name}”? This cannot be undone.":"Supprimer le modèle « {name} » ? Cette action est définitive.","Template deleted":"Modèle supprimé","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","Filter templates by name":"Filtrer les modèles par nom","{size} · {paper} · {per} per sheet":"{size} · {paper} · {per} par planche","Duplicate into my templates to adapt it":"Dupliquer dans mes modèles pour l'adapter",Duplicate:"Dupliquer",Delete:"Supprimer","Create a template":"Créer un modèle","Opens the editor with a blank template":"Ouvre l'éditeur avec un modèle vierge","No template matches this filter.":"Aucun modèle ne correspond à ce filtre.","No template in this category yet.":"Aucun modèle dans cette catégorie pour le moment.","Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.":"Les modèles partagés ne se modifient pas ici : dupliquez-les dans « Mes modèles » pour les adapter.","Administrator mode is on: you can rename or delete them.":"Mode administratrice actif : vous pouvez les renommer ou les supprimer.","Drop a template file here":"Déposez un fichier de modèle ici","or <u>choose a file</u> on your computer (.json)":"ou <u>choisissez un fichier</u> sur votre ordinateur (.json)",File:"Fichier","{size} · {paper} · {per} per sheet · {n} element":"{size} · {paper} · {per} par planche · {n} éléments","{size} · {paper} · {per} per sheet · {n} elements":"{size} · {paper} · {per} par planche · {n} éléments","{action} this template":"{action} ce modèle","Save to My templates":"Enregistrer dans Mes modèles","Choose another file":"Choisir un autre fichier","Horizontal or vertical line":"Trait horizontal ou vertical","Frame, coloured background":"Cadre, fond de couleur","“{name}”: only the JPEG format is accepted.":"« {name} » : seul le format JPEG est accepté.","“{name}” is {kb} KB: the maximum is 200 KB.":"« {name} » pèse {kb} Ko : 200 Ko maximum.","“{name}” is not a real JPEG file.":"« {name} » n'est pas un vrai fichier JPEG.","“{name}” cannot be read.":"« {name} » est illisible.","Collapse / expand all":"Tout replier / déplier","Search for a field or a value":"Rechercher un champ ou une valeur",Clear:"Effacer","Drag onto the label — double-click or Enter to add at the centre":"Glisser sur l'étiquette — double-clic ou Entrée pour ajouter au centre","Field already on the label":"Champ déjà présent","No field matches “{q}”.":"Aucun champ ne correspond à « {q} ».","Drop an image":"Déposer une image","JPEG only, 200 KB maximum":"JPEG uniquement, 200 Ko maximum","{name} — drag onto the label":"{name} — glisser sur l'étiquette","Remove the image (and its occurrences on the label)":"Retirer l'image (et ses occurrences sur l'étiquette)","Drag a field onto the label, or double-click to add it at the centre.":"Glissez un champ sur l'étiquette, ou double-cliquez pour l'ajouter au centre.","Units: millimetres":"Unités : millimètres","Drag a field from the list on the left to place it on the label":"Glissez un champ depuis la liste de gauche pour le placer sur l'étiquette","Show the grid":"Afficher la grille","Snap to grid (hold Alt while moving to ignore it)":"Magnétisme de la grille (Alt pendant le déplacement pour l'ignorer)","Grid step":"Pas de la grille","Alignment guides":"Repères d'alignement","{n} elements · {w} × {h} mm":"{n} éléments · {w} × {h} mm","Elements extending beyond the safety margin":"Éléments qui dépassent la marge de sécurité","{n} outside the margin":"{n} hors marge",Element:"Élément","Collapse the panel":"Replier le panneau","Close (Esc)":"Fermer (Échap)",None:"Aucune","No colour":"Aucune couleur",Contain:"Contenir","Whole image, proportions kept":"Image entière, proportions gardées",Fill:"Remplir","Fills the box, proportions kept (crops)":"Remplit la zone, proportions gardées (rogne)",Stretch:"Étirer","Fills the box by distorting the image":"Remplit la zone en déformant","In this template":"Dans ce modèle","e.g. “OA”, “Dep.”":"ex. « OA », « Dép. »","e.g. “INV-”":"ex. « INV- »","e.g. “https://…”":"ex. « https://… »","Text placed before the value":"Texte placé avant la valeur","Fixed text encoded before the value, in the barcode":"Texte figé codé avant la valeur, dans le code-barres","Fixed text encoded before the value, for example the start of a web address":"Texte figé codé avant la valeur, par exemple le début d'une adresse web",Text:"Texte",Barcode:"Code-barres",QR:"QR","Align left":"Aligner à gauche",Centre:"Centrer","Align right":"Aligner à droite",Justify:"Justifier","At the top":"En haut","In the middle":"Au milieu","At the bottom":"En bas","Wrap lines":"Retour à la ligne","One line, truncated":"Une ligne, tronquée","Shrink to fit (multi-line)":"Réduire pour tenir (multiligne)","One line, shrunk to fit":"Une ligne, réduite pour tenir",Solid:"Plein",Dashed:"Tirets",Dotted:"Points","Centre horizontally":"Centrer horizontalement","Align top":"Aligner en haut","Centre vertically":"Centrer verticalement","Align bottom":"Aligner en bas","Align left on the label":"Aligner à gauche sur l'étiquette","Centre horizontally on the label":"Centrer horizontalement sur l'étiquette","Align right on the label":"Aligner à droite sur l'étiquette","Align top on the label":"Aligner en haut sur l'étiquette","Centre vertically on the label":"Centrer verticalement sur l'étiquette","Align bottom on the label":"Aligner en bas sur l'étiquette","No element selected":"Aucun élément sélectionné","Click an element on the label, or draw a frame to select several.":"Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.","{key} selects everything.":"{key} sélectionne tout.","{n} elements":"{n} éléments","Multiple selection":"Sélection multiple","Duplicate (Ctrl D)":"Dupliquer (Ctrl D)","Delete (Del)":"Supprimer (Suppr)","Align and distribute":"Aligner et répartir","Distribute horizontally (3 elements or more)":"Répartir horizontalement (3 éléments ou plus)","Distribute vertically (3 elements or more)":"Répartir verticalement (3 éléments ou plus)","Aligned to the bounds of the selection":"Alignement sur l'emprise de la sélection",Position:"Position","Text box":"Zone de texte","QR code":"QR code",Line:"Ligne",Rectangle:"Rectangle",Image:"Image","Bring to front":"Premier plan","Send to back":"Arrière-plan",Content:"Contenu",Source:"Source","Enter the text":"Saisissez le texte",Prefix:"Préfixe",Rendering:"Rendu","Position and size":"Position et taille","Horizontal position":"Position horizontale","Vertical position":"Position verticale",W:"L",H:"H",Width:"Largeur",Height:"Hauteur",Lock:"Verrouiller",Hide:"Masquer","Text under the code":"Texte sous le code",Typography:"Typographie",Font:"Police",Size:"Corps","Size in points":"Taille en points",Weight:"Graisse","Lead.":"Interl.","Leading (multiple of the font size)":"Interlignage (multiple du corps)","Track.":"Appr.","Tracking (letter spacing)":"Approche (espacement des lettres)",Italic:"Italique",Uppercase:"Majuscules",Overflow:"Débordement",Code:"Code","Show the value under the code":"Afficher la valeur sous le code",Colour:"Couleur","Simulated rendering: stable pattern derived from the value, not readable by a scanner.":"Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.",Stroke:"Trait","Thick.":"Ép.","Stroke thickness":"Épaisseur du trait","Stroke style":"Style du trait",Background:"Fond",Corners:"Coins","The line follows the longer side of its box: horizontal if the box is wider than it is tall.":"La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.","Image fit":"Ajustement",Box:"Zone",Padding:"Marge","Inner padding":"Marge intérieure","Corner radius":"Rayon des coins",Border:"Bord.","Border thickness":"Épaisseur de la bordure",Template:"Modèle",Name:"Nom","Label size":"Format de l'étiquette",Preset:"Prédéfini","{name} (rotated)":"{name} (pivoté)","Custom size":"Personnalisé","Swap width and height":"Permuter largeur et hauteur","From {min} to {max} mm (full A3 page).":"De {min} à {max} mm (pleine page A3).",Appearance:"Apparence","Rounded corners":"Coins arrondis","Show the cut border":"Afficher la bordure de coupe","Safety margin":"Marge de sécurité",Margin:"Marge","Show the margin (dotted line)":"Afficher la marge (pointillés)","{n} element extends beyond the safety margin; trimming may crop it.":"{n} élément dépasse la marge de sécurité ; le massicotage risque de le rogner.","{n} elements extend beyond the safety margin; trimming may crop them.":"{n} éléments dépassent la marge de sécurité ; le massicotage risque de les rogner.","Inner area where content is safe from cutting tolerances.":"Zone intérieure où le contenu est à l'abri des tolérances de découpe.","Layers ({n})":"Calques ({n})",Unlock:"Déverrouiller",Show:"Afficher","The label is empty.":"L'étiquette est vide.",Custom:"Perso.",Portrait:"Portrait",Landscape:"Paysage","In sequence":"À la suite","Records one after another, each repeated by the number of copies":"Enregistrements successifs, chacun répété selon le nombre de copies","One sheet per record":"Une planche par enreg.","Each record fills a whole sheet":"Chaque enregistrement remplit une planche entière","Some labels fall outside the paper (in red in the preview).":"Des étiquettes sortent du papier (en rouge dans l'aperçu).","The grid overflows the margins in width and in height.":"La grille déborde des marges en largeur et en hauteur.","The grid overflows the margins in width.":"La grille déborde des marges en largeur.","The grid overflows the margins in height.":"La grille déborde des marges en hauteur.","Reduce the grid, the margins or the spacing.":"Réduisez la grille, les marges ou l'espacement.","Footprint {w} × {h} mm of {aw} × {ah} mm usable":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles","Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically":"Emprise {w} × {h} mm sur {aw} × {ah} mm utiles · calcul automatique","{labels} on {sheets}":"{labels} sur {sheets}","<strong>{n}</strong> label":"<strong>{n}</strong> étiquette","<strong>{n}</strong> labels":"<strong>{n}</strong> étiquettes","<strong>{n}</strong> sheet":"<strong>{n}</strong> planche","<strong>{n}</strong> sheets":"<strong>{n}</strong> planches",Paper:"Papier","Paper width":"Largeur du papier","Paper height":"Hauteur du papier","The “Print labels” screen will then offer A5, A4 or A3":"L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3","Allow choosing the paper when printing":"Laisser choisir le papier à l'impression","Sheet margins":"Marges de la planche",Top:"Haut",Bottom:"Bas",Left:"Gauche",Right:"Droite","Even out the margins to centre the grid of labels":"Répartir les marges pour centrer la grille d'étiquettes","Centre the grid on the page":"Centrer la grille sur la page",Spacing:"Espacements","Horiz.":"Horiz.","Vert.":"Vert.","Space between columns":"Espace entre colonnes","Space between rows":"Espace entre lignes",Grid:"Grille","Force the number of columns and rows":"Forcer le nombre de colonnes et de lignes",Cols:"Col.",Rows:"Lignes","= {n} labels per sheet":"= {n} étiquettes par planche","No label fits in the usable area.":"Aucune étiquette ne tient dans la zone utile.","Fill order":"Remplissage",Copies:"Copies","Number of labels per record":"Nombre d'étiquettes par enregistrement","1st cell":"1re case","First free cell on a partly used sheet":"Première case libre sur une planche entamée","Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.":"Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1. Les cases précédentes sont laissées vierges.","Records ({n}/{total})":"Enregistrements ({n}/{total})","Select all":"Tous","Select none":"Aucun","Print the sheet":"Imprimer la planche","In the print dialog: 100% scale, no margins or headers.":"Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.","The template could not be renamed.":"Le modèle n'a pas pu être renommé.","The template could not be deleted.":"Le modèle n'a pas pu être supprimé.","The template could not be duplicated.":"Le modèle n'a pas pu être dupliqué.","The new template could not be created.":"Le nouveau modèle n'a pas pu être créé.","The image could not be added.":"L'image n'a pas pu être ajoutée.","This template was changed by someone else since you opened it. Save your version under another name.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture. Enregistrez votre version sous un autre nom.","This template was changed by someone else since you opened it: open it again before renaming it.":"Ce modèle a été modifié par quelqu'un d'autre depuis son ouverture : rouvrez-le avant de le renommer.","Loading the fields…":"Chargement des champs…","The fields could not be loaded: {message}":"Les champs n'ont pas pu être chargés : {message}"},Bf={"{n} label":"{n} étiquette","{n} labels":"{n} étiquettes","{n} page":"{n} page","{n} pages":"{n} pages","{n} sheet":"{n} planche","{n} sheets":"{n} planches","{n} record":"{n} fiche","{n} records":"{n} fiches","{n} result":"{n} résultat","{n} results":"{n} résultats","Print labels":"Imprimer des étiquettes","Label editor":"Éditeur d'étiquettes","labelStudio configuration":"Configuration de labelStudio","labelStudio installation":"Installation de labelStudio",Labels:"Étiquettes","Plugin version older than the database: template editing disabled":"Version du plugin antérieure à la base : modification des modèles désactivée","Preparing the selection…":"Préparation de la sélection…","PDF ready: {labels}, {pages}":"PDF prêt : {labels}, {pages}","Printing failed":"L'impression a échoué","Preparing…":"Préparation…","Queued ({n})…":"En attente ({n})…","Queued…":"En attente…","Producing the PDF… {n}%":"Production du PDF… {n} %","{label} (simulation)":"{label} (simulation)","Create or edit label templates":"Créer ou modifier des modèles d'étiquettes","Template editor":"Éditeur de modèles","Choose a label template for the {n} record of the set.":"Choisissez un modèle d'étiquette pour les {n} fiche de l'ensemble.","Choose a label template for the {n} records of the set.":"Choisissez un modèle d'étiquette pour les {n} fiches de l'ensemble.","Choose a label template for the {n} result of the search.":"Choisissez un modèle d'étiquette pour les {n} résultat de la recherche.","Choose a label template for the {n} results of the search.":"Choisissez un modèle d'étiquette pour les {n} résultats de la recherche.","The preview shows the first record.":"L'aperçu montre la première fiche.","This template no longer exists. Choose another one.":"Ce modèle n'existe plus. Choisissez-en un autre.","No label template for records of type {types}.":"Aucun modèle d'étiquette pour les fiches de type {types}.","No label template for the records of this table.":"Aucun modèle d'étiquette pour les fiches de cette table.","Create a first template in the editor.":"Créez un premier modèle dans l'éditeur.","Ask a labelStudio administrator to create a template or to share one with you.":"Demandez à un administrateur de labelStudio de créer un modèle ou de vous en partager un.","Create a template":"Créer un modèle",Use:"Utiliser","Change template":"Changer de modèle","Label {w} × {h} mm · {n} per {paper} sheet":"Étiquette {w} × {h} mm · {n} par planche {paper}","Copies per record":"Copies par fiche","Fewer copies":"Moins","More copies":"Plus",Paper:"Papier","My sheet is already partly used":"Ma planche est déjà entamée","Click the first free cell, here or on the preview.":"Cliquez sur la première case libre, ici ou sur l'aperçu.","Cell {n}":"Case {n}","Printing starts at cell {cell} ({n} cell left blank).":"Impression à partir de la case {cell} ({n} case laissée vierge).","Printing starts at cell {cell} ({n} cells left blank).":"Impression à partir de la case {cell} ({n} cases laissées vierges).","This template does not fit on this paper.":"Ce modèle ne tient pas sur ce papier.","Reading records… {done} / {total}":"Lecture des fiches… {done} / {total}","{n} record of another type will not be printed.":"{n} fiche d'un autre type ne sera pas imprimée.","{n} records of another type will not be printed.":"{n} fiches d'un autre type ne seront pas imprimées.","on {sheets} of {paper}":"sur {sheets} {paper}",Print:"Imprimer","Download the PDF":"Télécharger le PDF","When printing: 100% scale, no margins.":"À l'impression : échelle 100 %, sans marges.","The PDF opens in a new tab: print it at 100%, without fit-to-page.":"Le PDF s'ouvre dans un nouvel onglet : imprimez-le à 100 %, sans ajustement à la page.","Edit this template":"Modifier ce modèle",Shared:"Partagés","My templates":"Mes modèles",File:"Fichier","{w} × {h} mm · {n} per {paper} sheet":"{w} × {h} mm · {n} par planche {paper}","“{name}” saved to My templates":"« {name} » enregistré dans Mes modèles","PDF generation failed":"La génération du PDF a échoué","Labels to generate":"Étiquettes à générer","No personal template on this tablet.":"Aucun modèle personnel sur cette tablette.","No template.":"Aucun modèle.","Choose a template file":"Choisir un fichier de modèle",".json file exported from the editor on a computer":"Fichier .json exporté depuis l'éditeur sur ordinateur","Save to My templates":"Enregistrer dans Mes modèles","Sheet already partly used":"Planche déjà entamée","First free cell":"Première case libre","Previous cell":"Case précédente","Next cell":"Case suivante","You can also tap the cell in the preview.":"Vous pouvez aussi toucher la case dans l'aperçu.","Choose a template.":"Choisissez un modèle.","Generating…":"Génération en cours…","Generate the PDF":"Générer le PDF",Record:"Fiche","New group":"Nouveau groupe","Configuration saved":"Configuration enregistrée","Demo: nothing is saved":"Démonstration : rien n'est enregistré",Configuration:"Configuration",Installation:"Installation",Close:"Fermer","Demo: simulated catalogue (the real catalogue is computed by the plugin).":"Démonstration : catalogue simulé (le catalogue réel est calculé par le plugin).","Fields offered in the editor":"Champs proposés dans l'éditeur",Table:"Table",Type:"Type","All types":"Tous les types","Search for a field":"Rechercher un champ","{n} / {total} fields offered":"{n} / {total} champs proposés","The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.":"Les réglages d'un type complètent ceux de « Tous les types ». Un modèle enregistré garde sa copie des champs : il reste imprimable à l'identique.","The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.":"Les groupes sont ceux de la palette de l'éditeur. Pour ranger un champ, faites-le glisser par sa poignée, dans son groupe ou vers un autre ; au clavier, flèches haut et bas sur la poignée. Un groupe vide n'est pas enregistré.","Loading…":"Chargement…","Group name":"Nom du groupe","Check all":"Tout cocher","Uncheck all":"Tout décocher","Move group up":"Monter le groupe","Move group down":"Descendre le groupe","Remove this empty group":"Retirer ce groupe vide","Offered in the editor":"Proposé dans l'éditeur","Hidden in the editor":"Masqué dans l'éditeur",added:"ajouté","Drag to move (or up and down arrows)":"Glisser pour déplacer (ou flèches haut et bas)","Move the field":"Déplacer le champ","Empty group: drag fields here.":"Groupe vide : faites glisser des champs ici.","Add a group":"Ajouter un groupe",Settings:"Réglages","Every print job produces a PDF on the server (recommended)":"Toute impression produit un PDF sur le serveur (recommandé)","A single sheet is printed by the browser":"Une planche seule s'imprime par le navigateur","Open labelStudio on top of the CollectiveAccess page":"Ouvrir labelStudio par-dessus la page de CollectiveAccess","Open labelStudio in a new tab":"Ouvrir labelStudio dans un nouvel onglet",Save:"Enregistrer","Tables installed and up to date.":"Tables installées et à jour.","The PDF engine works.":"Le moteur PDF fonctionne.","in service":"en service","not found":"introuvable",misconfigured:"mal configuré","unsupported version":"version non prise en charge","failing its test run":"en échec à l'essai","wkhtmltopdfPath setting":"réglage wkhtmltopdfPath","Providence external_applications.conf":"external_applications.conf de Providence","server PATH":"PATH du serveur","Demo: simulated state, no action is sent to the server.":"Démonstration : état simulé, aucune action n'est envoyée au serveur.","labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.":"labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.","Label printing is not available on this server. Contact the CollectiveAccess administrator.":"L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.","labelStudio tables":"Tables de labelStudio","Update labelStudio":"Mettre à jour labelStudio","Install labelStudio":"Installer labelStudio","Migration {n} · {name}":"Migration {n} · {name}","Table to create: {name}":"Table à créer : {name}","Installing…":"Installation en cours…",Update:"Mettre à jour",Install:"Installer","Schema version:":"Version du schéma :","(newer than plugin {version}: template editing disabled)":"(plus récente que le plugin {version} : modification des modèles désactivée)","No.":"N°",Migration:"Migration","Applied on":"Appliquée le",By:"Par","PDF engine":"Moteur PDF",State:"État",Program:"Programme",Version:"Version",Reason:"Raison","with patched Qt":"avec Qt patché","without patched Qt":"sans Qt patché","labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.":"labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple {command}), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.","Path to wkhtmltopdf (wkhtmltopdfPath)":"Chemin de wkhtmltopdf (wkhtmltopdfPath)","Checking…":"Vérification…","Check again":"Vérifier de nouveau","Sheet {i} of {total} · {n} label":"Planche {i} sur {total} · {n} étiquette","Sheet {i} of {total} · {n} labels":"Planche {i} sur {total} · {n} étiquettes","Start printing at this cell":"Commencer l'impression à cette case","+ {n} sheet not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","+ {n} sheets not shown, included in the print job.":"+ {n} planche(s) non affichée(s), incluses dans l'impression.","No label fits on the sheet.":"Aucune étiquette ne tient sur la planche.","Reduce the margins or the spacing, choose a larger paper, or force the grid.":"Réduisez les marges ou l'espacement, choisissez un papier plus grand, ou forcez la grille.","Sheet {n}":"Planche {n}","Cell already used — click to start here":"Case déjà utilisée — cliquer pour commencer ici","Click to start printing at this cell":"Cliquer pour commencer l'impression à cette case",used:"utilisée","+ {n} sheet not shown — it will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","+ {n} sheets not shown — they will be printed.":"+ {n} planche(s) non affichée(s) — elles seront imprimées.","per sheet":"par planche","Paper {w} × {h} mm":"Papier {w} × {h} mm",Overflow:"Débordement",Set:"Ensemble",Search:"Recherche","Demo settings":"Réglages de démonstration",Demo:"Démo",admin:"admin","Simulation (demo)":"Simulation (démonstration)","Coming from":"Arrivée depuis","I am an administrator":"Je suis administratrice","The administrator can save, rename or delete shared templates (region, national).":"L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).","{n}%":"{n} %","Zoom out (Ctrl −)":"Zoom arrière (Ctrl −)","Zoom (Ctrl + wheel)":"Zoom (Ctrl + molette)","Zoom in (Ctrl +)":"Zoom avant (Ctrl +)","Fit to screen (Ctrl 0)":"Ajuster à l'écran (Ctrl 0)",Fit:"Ajuster","100% = actual size (Ctrl 1)":"100 % = taille réelle (Ctrl 1)","Actual size":"Taille réelle","The records could not be read: {message}":"Les fiches n'ont pas pu être lues : {message}","The browser blocked the new tab.":"Le navigateur a bloqué le nouvel onglet.","Open the PDF":"Ouvrir le PDF","Cancel printing":"Annuler l'impression","The changes to the fields have not been saved. Discard them?":"Les modifications des champs ne sont pas enregistrées. Les abandonner ?","Cancelling…":"Annulation…","The configuration could not be read: {message}":"La configuration n'a pas pu être lue : {message}","The fields could not be read: {message}":"Les champs n'ont pas pu être lus : {message}"},Ff={Number:"Numéro",Record:"Fiche","label-{slug}.json":"etiquette-{slug}.json","label-template.json":"etiquette-modele.json","Template exported":"Modèle exporté","Template “{name}” loaded from the file":"Modèle « {name} » chargé depuis le fichier","Test sheet ready: {labels} label(s), {pages} page(s)":"Planche d'essai prête : {labels} étiquette(s), {pages} page(s)","Printing the test sheet failed":"L'impression de la planche d'essai a échoué","Template “{name}” saved":"Modèle « {name} » enregistré","Configuration is reserved for labelStudio administrators":"La configuration est réservée aux administrateurs de labelStudio","Templates can only be edited on a computer":"La modification des modèles se fait sur ordinateur","You are not allowed to edit templates":"Vous n'avez pas le droit de modifier les modèles","Your CollectiveAccess session has expired: please log in again.":"Votre session CollectiveAccess a expiré : reconnectez-vous.","Plugin API unavailable (demo).":"API du plugin indisponible (démonstration).","The server is not responding.":"Le serveur ne répond pas.","Server error.":"Erreur du serveur.","My group":"Mon groupe",Group:"Groupe","all members of the group":"tous les membres du groupe","Whole database":"Toute la base","All users":"Tous les utilisateurs","My templates":"Mes modèles",Personal:"Personnel",File:"Fichier","Saving is not allowed in this space":"Enregistrement non autorisé dans cet espace","{name} (copy)":"{name} (copie)","No file.":"Aucun fichier.","“{file}” is not a JSON file. Choose a template exported from the editor (.json).":"« {file} » n'est pas un fichier JSON. Choisissez un modèle exporté depuis l'éditeur (.json).","File too large (5 MB maximum).":"Fichier trop volumineux (5 Mo au maximum).","“{file}” cannot be read: its content is not valid JSON.":"« {file} » est illisible : le contenu n'est pas du JSON valide.","“{file}” is not a label template: label format or list of elements missing.":"« {file} » n'est pas un modèle d'étiquette : format d'étiquette ou liste d'éléments absents.","Printing cancelled.":"Impression annulée.","The PDF could not be produced.":"La production du PDF a échoué.","labels.pdf":"etiquettes.pdf",Labels:"Étiquettes","The labels could not be rendered.":"Le rendu des étiquettes a échoué.","Back to the record":"Retour à la fiche",Selection:"Sélection","Back to the results":"Retour aux résultats",Set:"Ensemble","Back to the set":"Retour à l'ensemble",Search:"Recherche",Close:"Fermer","Free text":"Texte libre",Line:"Ligne","Image · {name}":"Image · {name}","Image · untitled":"Image · sans nom",Rectangle:"Rectangle","Barcode · {source}":"Code-barres · {source}","QR · {source}":"QR · {source}","Invalid template":"Modèle invalide","Untitled template":"Modèle sans nom",Background:"Fond","Label 70 x 37":"Etiquette 70 x 37",Other:"Autres","Today’s date":"Date du jour",Barcode:"Code-barres","QR code":"QR code","no. {id}":"n° {id}","no record":"aucune fiche","Entered text":"Texte saisi","300 · Light":"300 · Léger","400 · Regular":"400 · Normal","500 · Medium":"500 · Moyen","600 · Semi-bold":"600 · Demi-gras","700 · Bold":"700 · Gras","800 · Extra-bold":"800 · Extra-gras","38 × 99.1 mm":"38 × 99,1 mm","63.5 × 38.1 mm":"63,5 × 38,1 mm","99.1 × 38.1 mm":"99,1 × 38,1 mm","Something went wrong.":"Une erreur est survenue.","An unexpected error occurred. If it happens again, reload the page.":"Une erreur inattendue est survenue. Si elle se reproduit, rechargez la page.","The template library could not be loaded: {message}":"La bibliothèque de modèles n'a pas pu être chargée : {message}",Retry:"Réessayer","The template could not be saved.":"Le modèle n'a pas pu être enregistré.","unknown error":"erreur inconnue","The PDF took too long to produce: the job was stopped.":"La production du PDF a pris trop de temps : le travail a été arrêté.","The cancellation could not be confirmed: the PDF may still be produced on the server.":"L'annulation n'a pas pu être confirmée : le PDF est peut-être encore produit sur le serveur.","The print job has been waiting in the server queue for too long: it is no longer followed here.":"Le travail d'impression attend depuis trop longtemps dans la file du serveur : il n'est plus suivi ici."},Vf={...Ff,...Bf,...Nf},nu={fr:Vf};function fr(){const e=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,n=(typeof location<"u"?new URLSearchParams(location.search).get("lang"):null)||e&&e.locale||typeof navigator<"u"&&navigator.language||"en";return String(n).slice(0,2).toLowerCase()}const sl=nu[fr()]?fr():"en",su={fr:"fr-FR",en:"en-GB"}[sl]||"en-GB",pr=nu[sl]||{};function r(e,t=null){let n=Object.prototype.hasOwnProperty.call(pr,e)?pr[e]:e;return t&&(n=n.replace(/\{(\w+)\}/g,(s,l)=>l in t?String(t[l]):s)),n}function ot(e,t,n,s=null){return r(n===1||n===0&&sl==="fr"?e:t,{n,...s||{}})}typeof document<"u"&&(document.documentElement.lang=sl);const qf=[],jf=e=>null,Uf={},mr=null,Hf=e=>null,Kf=null,Wf={schema:{},engine:{},rights:{},pluginVersion:""},Gf=[],Qf=()=>[],Ts=it({admin:!1}),Vo={id:"au",label:r("Other"),icon:"shapes",fields:[{key:"today",label:r("Today’s date"),kind:"date"},{key:"free",label:r("Free text"),kind:"free"},{key:"barcode",label:r("Barcode"),kind:"barcode"},{key:"qr",label:r("QR code"),kind:"qr"},{key:"line",label:r("Line"),kind:"line"},{key:"rect",label:r("Rectangle"),kind:"rect"}]},Jf=Object.fromEntries(Vo.fields.map(e=>[e.key,e])),lu=e=>Jf[e]||jf();function di(e){return lu(e)?.label||e}function fi(){return new Date().toLocaleDateString(su)}function Xf(e,t){return e==="today"?fi():e==="free"?r("Entered text"):t?.[e]??""}const Il=e=>e&&(e._title||e._id!=null)?e._title||r("no. {id}",{id:e._id}):r("no record"),Ct=3.7795,fs=(e,t,n)=>Math.min(n,Math.max(t,e)),Be=(e,t=2)=>{const n=10**t;return Math.round(e*n)/n},Je=(e,t=2)=>e==null||Number.isNaN(e)?"":String(Be(e,t)).replace(".",",");let Yf=0;const ll=()=>"e"+Date.now().toString(36)+(Yf++).toString(36),ou={font:"arial",size:8,weight:400,italic:!1,color:"#000000",bg:"",padding:.3,align:"left",valign:"middle",fit:"wrap",lineHeight:1.15,letterSpacing:0,uppercase:!1,borderWidth:0,borderColor:"#000000",radius:0},iu={strokeWidth:.3,strokeColor:"#000000",dash:"solid",fill:""},ru={width:70,height:37,radius:0,bg:"#ffffff",showCut:!0,safety:2,showSafety:!0},Ps={paper:"A4",custom:{w:210,h:297},orientation:"portrait",margins:{top:.5,right:0,bottom:.5,left:0},gap:{h:0,v:0},force:!1,cols:3,rows:8,copies:1,fill:"successive",start:0,records:null,allowPaperChange:!1};function Zt(e){return{id:ll(),type:e,source:null,text:"",prefix:"",suffix:"",name:"",x:0,y:0,w:20,h:5,rotation:0,locked:!1,hidden:!1,style:{...ou},code:{showText:!0,symbology:"code128",ecc:"M"},shape:{...iu}}}function Zf(e){const t=lu(e),n=t?.kind||"text";let s;switch(n){case"barcode":s=Zt("barcode"),Object.assign(s,{source:mr,w:44,h:11}),s.style.size=5.5,s.style.font="plex-mono",s.style.align="center",s.style.padding=0;break;case"qr":s=Zt("qr"),Object.assign(s,{source:mr,w:14,h:14}),s.style.padding=0;break;case"line":s=Zt("line"),Object.assign(s,{w:30,h:1});break;case"rect":s=Zt("rect"),Object.assign(s,{w:24,h:12});break;case"free":s=Zt("text"),Object.assign(s,{source:"free",text:r("Free text"),w:26,h:5});break;default:s=Zt("text"),Object.assign(s,{source:e,w:t?.w??30,h:t?.h??5})}return s}function Dl(e,t=null){if(e.name)return e.name;if(e.type==="line")return r("Line");if(e.type==="image")return e.fileName?r("Image · {name}",{name:e.fileName}):r("Image · untitled");if(e.type==="rect")return r("Rectangle");const n=e.source==="free"?(e.text||r("Free text")).slice(0,24):t&&t[e.source]&&t[e.source].label||di(e.source);return e.type==="barcode"?r("Barcode · {source}",{source:n}):e.type==="qr"?r("QR · {source}",{source:n}):n}function ep(e){const t=Zt(e.type||"text");return{...t,...e,id:e.id||t.id,style:{...ou,...e.style||{}},code:{...t.code,...e.code||{}},shape:{...iu,...e.shape||{}}}}const tp={global:"national",group:"region",user:"personal"},au={national:"global",region:"group",personal:"user",file:"user"},np=Object.keys(au),pi=e=>au[e]||"user",uu=e=>tp[e]||"personal",sp=/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/,cu=["free","today","input"],Ws=e=>typeof e=="string"&&sp.test(e),du=e=>typeof e=="string"&&!1;function Zn(e){if(!e||typeof e!="object"||!e.label)throw new Error(r("Invalid template"));const t=e.schemaVersion===2,n=e.sheet||{},s=e.fields&&typeof e.fields=="object"&&!Array.isArray(e.fields)?{...e.fields}:{},l=(e.elements||[]).map(ep);for(const i of l){if(typeof i.source=="string"&&i.source.startsWith("t_")){const a=i.source.slice(2),c=s[i.source];c?.demo!==!1&&(c?c.template==="demo:"+a:du(a))&&(delete s[i.source],i.source=a)}[0,90,180,270].includes(i.rotation)||(i.rotation=0)}return{schemaVersion:2,id:e.id||null,scope:np.includes(e.scope)?e.scope:t&&e.scope?uu(e.scope):null,group:e.group||null,name:e.name||r("Untitled template"),description:e.description||"",table:e.table||"",types:Array.isArray(e.types)?e.types.filter(i=>typeof i=="string"):[],fields:s,label:{...ru,...e.label},elements:l,images:Array.isArray(e.images)?e.images.filter(i=>i&&i.id&&i.src):[],sheet:{...Ps,...n,custom:{...Ps.custom,...n.custom||{}},margins:{...Ps.margins,...n.margins||{}},gap:{...Ps.gap,...n.gap||{}}},origin:e.origin||null}}function lp(e){const t=new Set;for(const n of e.elements||[])!n.source||cu.includes(n.source)||e.fields?.[n.source]||t.add(n.source);return[...t]}function mi(e){const t={},n=(e.elements||[]).map(s=>{const l=JSON.parse(JSON.stringify(s));for(const i of Object.keys(l))["id","type","name","source","text","prefix","suffix","x","y","w","h","rotation","locked","hidden","style","code","shape","imageId","fit"].includes(i)||delete l[i];if((l.type==="line"||l.type==="rect"||l.type==="image")&&(l.source=null),du(l.source)){const i="t_"+l.source;t[i]={label:di(l.source),group:"Démonstration",kind:"template",template:"demo:"+l.source},l.source=i}else l.source&&!cu.includes(l.source)&&e.fields?.[l.source]&&(t[l.source]=e.fields[l.source]);return l});return{schemaVersion:2,name:e.name||r("Untitled template"),description:e.description||"",table:e.table||"",types:e.types||[],scope:pi(e.scope),group:e.group||null,label:{...e.label},sheet:{...JSON.parse(JSON.stringify(e.sheet)),records:null,start:0},fields:t,elements:n,images:(e.images||[]).map(s=>({...s})),origin:e.origin||null}}function ml(e,t,n,s,l,i={},a={}){const c=Zt("text");return{...c,source:e,x:t,y:n,w:s,h:l,style:{...c.style,...i},...a}}function Gs({table:e="ca_objects",keys:t=Uf,fields:n={}}={}){const s=[];t.idno&&s.push(ml(t.idno,2,2,66,7,{size:14,weight:800,fit:"shrinkLine"})),t.label&&s.push(ml(t.label,2,9.5,66,7.5,{size:8,weight:600,valign:"top",fit:"shrink",lineHeight:1.1})),t.people&&s.push(ml(t.people,2,17.5,66,9.5,{size:6.5,valign:"top",fit:"shrink",color:"#333333",lineHeight:1.15}));const l=Zt("rect");return Object.assign(l,{name:r("Background"),x:2,y:27.5,w:66,h:7.5}),Object.assign(l.shape,{fill:"#1b1f24",strokeWidth:0}),s.push(l),t.place&&s.push(ml(t.place,3,27.5,64,7.5,{size:6.5,weight:600,color:"#ffffff",fit:"shrink",lineHeight:1.1})),Zn({table:e,name:r("Label 70 x 37"),label:{...ru},fields:n,elements:s,sheet:JSON.parse(JSON.stringify(Ps))})}const hr="labelstudio.ui.v1",S=it({template:Gs(),ui:{view:"label",mode:"filled",zoom:3,sheetZoom:.5,grid:{show:!0,snap:!0,step:1},smartGuides:!0,panelOpen:!1,panelTab:"label",record:0,selected:[],cursor:null,spaceDown:!1,printing:!1,savedAt:null}});function op(){let e;try{e=JSON.parse(localStorage.getItem(hr)||"{}")||{}}catch{e={}}const t=S.ui;t.view=e.view==="sheet"?"sheet":"label",t.mode=e.mode==="fields"?"fields":"filled",t.grid={...t.grid,...e.grid||{}},t.smartGuides=e.smartGuides??!0,st(()=>[t.view,t.mode,t.grid,t.smartGuides,t.panelOpen],()=>{const{view:n,mode:s,grid:l,smartGuides:i,panelOpen:a}=t;localStorage.setItem(hr,JSON.stringify({view:n,mode:s,grid:l,smartGuides:i,panelOpen:a}))},{deep:!0})}const fu="labelstudio",pu=1,eo=typeof window<"u"&&window.parent!==window;function Qs(e,t={}){if(eo)try{window.parent.postMessage({ns:fu,v:pu,type:e,...t},location.origin)}catch{}}let qo=null;function gr(e){qo=e}async function ol({refresh:e=!1,force:t=!1}={}){if(!t&&qo&&await qo()===!1)return!1;if(eo)return Qs("close",{refresh:e}),!0;const n=window.LABELSTUDIO_BOOT||{};let s;try{s=!!window.opener&&window.opener.location.origin===location.origin}catch{s=!1}if(s)return window.close(),!0;const l=typeof n.returnUrl=="string"&&n.returnUrl.startsWith("/")?n.returnUrl:(n.caUrlRoot||"")+"/index.php";return location.href=l,!0}function ip(e){typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||(eo?Qs("navigate",{url:e}):location.href=e)}function rp(){if(!eo)return()=>{};const e=t=>{if(t.origin!==location.origin||t.source!==window.parent)return;const n=t.data;!n||n.ns!==fu||n.v!==pu||n.type==="close-request"&&ol()};return window.addEventListener("message",e),()=>window.removeEventListener("message",e)}const vr=typeof window<"u"&&window.LABELSTUDIO_BOOT||null,Le=vr?it({...vr}):null,ae=!!(Le&&Le.apiBase);function br(e){Le&&Object.assign(Le,e)}class rs extends Error{constructor(t,n,s=0,l=null){super(n),this.code=t,this.status=s,this.details=l}}let yr=!1;function _o(){return yr||(yr=!0,Qs("session-expired")),new rs("SESSION_EXPIRED",r("Your CollectiveAccess session has expired: please log in again."),401)}async function wr(e,t,{query:n=null,body:s=null}={}){if(!ae)throw new rs("NOT_AVAILABLE",r("Plugin API unavailable (demo)."));let l=Le.apiBase.replace(/\/$/,"")+"/"+t;if(n){const p=new URLSearchParams;for(const[m,x]of Object.entries(n))x!=null&&p.append(m,String(x));const f=p.toString();f&&(l+="?"+f)}const i={"X-Requested-With":"XMLHttpRequest",Accept:"application/json"};e==="POST"&&(i["Content-Type"]="application/json",i["X-CSRF-Token"]=Le.csrfToken||"");let a;try{a=await fetch(l,{method:e,headers:i,credentials:"same-origin",body:s===null?void 0:JSON.stringify(s)})}catch{throw new rs("NETWORK",r("The server is not responding."),0)}if(!(a.headers.get("Content-Type")||"").includes("application/json"))throw _o();let d;try{d=await a.json()}catch{throw _o()}if(!d||d.ok!==!0){const p=d&&d.error||{};throw p.code==="SESSION_EXPIRED"?_o():new rs(p.code||"INTERNAL",p.message||r("Server error."),a.status,p.details||null)}return{data:d.data,meta:d.meta||null,status:a.status}}const He={get:(e,t)=>wr("GET",e,{query:t}),post:(e,t)=>wr("POST",e,{body:t||{}})};function ap(e,t={}){ae&&He.post("Log",{event:"client.error",data:{...t,message:String(e).slice(0,500)}}).catch(()=>{})}const up=()=>[],Pn=e=>String(e).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function mu(e,t,n=(s,l)=>`${s} (${l})`){const s=typeof t=="function"?t:i=>t.has(i);if(!s(e))return e;let l=2;for(;s(n(e,l));)l++;return n(e,l)}const _r="labelstudio.library.v1",Os=V(()=>ae?(Le.user&&Le.user.groups||[]).filter(e=>e.member!==!1):[]),hl=V(()=>ae?Os.value.length===1?Os.value[0]:null:Kf),jo={group:r("My group"),groupBadge:r("Group"),groupHint:r("all members of the group"),all:r("Whole database"),allBadge:r("Whole database"),allHint:r("All users")};function cp(){const e={},t=Le&&Le.scopeLabels||{};for(const n of Object.keys(jo))typeof t[n]=="string"&&t[n].trim()&&(e[n]=t[n].trim().slice(0,80));return e}const mn=V(()=>ae?{...jo,...cp()}:jo),Ge=it({myGroups:Os,hasGroup:V(()=>!ae||Os.value.length>0),groupCode:V(()=>hl.value?.code||""),wording:mn,groupTitle:V(()=>hl.value?.name?`${mn.value.group} · ${hl.value.name}`:mn.value.group),groupDetail:V(()=>{const e=mn.value,t=hl.value;return t?.name?`${t.name}${t.code?` (${t.code})`:""} — ${e.groupHint}`:e.groupHint.charAt(0).toUpperCase()+e.groupHint.slice(1)}),sharedNames:V(()=>{const e=mn.value;return Os.value.length>0||!ae?`${e.groupBadge.toLowerCase()}, ${e.allBadge.toLowerCase()}`:e.allBadge.toLowerCase()})}),Xn=it({national:V(()=>({label:mn.value.all,badge:mn.value.allBadge,icon:"globe",shared:!0})),region:V(()=>({label:mn.value.group,badge:mn.value.groupBadge,icon:"pin",shared:!0})),personal:{label:r("My templates"),badge:r("Personal"),icon:"user",shared:!1},file:{label:r("File"),badge:r("File"),icon:"file",shared:!1}}),dp={async list(){try{const e=localStorage.getItem(_r);return e===null?null:JSON.parse(e)}catch{return[]}},async writeAll(e){localStorage.setItem(_r,JSON.stringify(e))}},Uo=dp,Ke=it({ready:!1,items:[]}),xo=()=>ae?Le.rights||{}:{editTemplates:!0,manageShared:Ts.admin},wn=e=>e==="personal"?!!xo().editTemplates:e==="region"?!!xo().manageShared&&Ge.hasGroup:e==="national"?!!xo().manageShared:!1;function to(e){const t="s"+e.id,n=uu(e.scope),s=e.template||{schemaVersion:2,name:e.name,label:{width:70,height:37},elements:[]},l=Zn({...s,scope:e.scope});return Object.assign(l,{id:t,scope:n,name:e.name}),{id:t,serverId:e.id,revision:e.revision,editable:!!e.editable,name:e.name,scope:n,group:e.group||null,types:e.types||[],table:e.table,updatedAt:Date.parse(e.updatedOn)||Date.now(),template:l}}function hi(e,t=e.id){const n=Ke.items.findIndex(s=>s.id===t);n>=0?Ke.items.splice(n,1,e):Ke.items.push(e)}async function fp(e){const t=[];let n=0;for(;;){const{data:s,meta:l}=await He.get("Templates",{table:e||null,withJson:1,offset:n,limit:200});for(const i of s)try{t.push(to(i))}catch{}if(n+=s.length,!s.length||!l||l.total==null||n>=l.total)break}return Ke.items=t,Ke.ready=!0,t}function hu(e,t){const n=JSON.parse(JSON.stringify({...e,scope:t}));return{id:e.id,name:e.name,scope:t,updatedAt:Date.now(),template:n}}async function pp(e=null){if(ae)return fp(e);let t=await Uo.list();return t===null&&(t=up().map(({template:n,scope:s})=>(n.id="m"+ll(),hu(n,s))),await Uo.writeAll(t)),t=t.map(n=>n),Ke.items=t.map(n=>{try{const s=n.scope||"personal";return{...n,scope:s,template:Zn({...n.template,id:n.id,name:n.name,scope:s})}}catch{return null}}).filter(Boolean),Ke.ready=!0,Ke.items}const gi=()=>ae?Promise.resolve():Uo.writeAll(Ke.items),tt=e=>Ke.items.find(t=>t.id===e)||null,kt=e=>Ke.items.filter(t=>t.scope===e);async function no(e,t,n=null,s=null){if(!wn(t))throw new Error(r("Saving is not allowed in this space"));if(ae){const a=e.id?tt(e.id):null,c=a&&a.scope===t,d={id:c?a.serverId:null,scope:pi(t),template:mi({...e,scope:t})};c&&(d.revision=s??a.revision),t==="region"&&(d.groupId=n??(c?a.group?.id:null)??Ge.myGroups[0]?.id??null);const{data:p}=await He.post("TemplateSave",d),f=to(p);return hi(f,c?a.id:f.id),e.id=f.id,e.scope=t,f}(!e.id||e.scope!==t||!tt(e.id))&&(e.id="m"+ll()),e.scope=t;const l=hu(e,t),i=Ke.items.findIndex(a=>a.id===e.id);return i>=0?Ke.items.splice(i,1,l):Ke.items.push(l),await gi(),l}async function gu(e,t,n=null){const s=tt(e);if(!(!s||!wn(s.scope))){if(ae){const{data:l}=await He.post("TemplateSave",{id:s.serverId,revision:n??s.revision,scope:pi(s.scope),groupId:s.group?.id??null,template:mi({...s.template,name:t})});hi(to(l),e);return}s.name=t,s.template.name=t,s.updatedAt=Date.now(),await gi()}}async function mp(e){const t=tt(e);if(!t)return null;if(ae){const{data:s}=await He.post("TemplateDuplicate",{id:t.serverId,name:Js(r("{name} (copy)",{name:t.name}))}),l=to(s);return hi(l),l}const n=JSON.parse(JSON.stringify(t.template));return n.id=null,n.name=Js(r("{name} (copy)",{name:t.name})),no(n,"personal")}async function hp(e){const t=tt(e);!t||!wn(t.scope)||(ae&&await He.post("TemplateDelete",{id:t.serverId,revision:t.revision}),Ke.items=Ke.items.filter(n=>n.id!==e),await gi())}function Js(e){return mu(e,new Set(Ke.items.map(t=>t.name)))}function vu(e){const t=JSON.parse(JSON.stringify(e));return t.id=null,t.name=Js(t.name),no(t,"personal")}async function vi(e){if(!e)throw new Error(r("No file."));if(!/\.json$/i.test(e.name)&&e.type!=="application/json")throw new Error(r("“{file}” is not a JSON file. Choose a template exported from the editor (.json).",{file:e.name}));if(e.size>5*1024*1024)throw new Error(r("File too large (5 MB maximum)."));let t;try{t=JSON.parse(await e.text())}catch{throw new Error(r("“{file}” cannot be read: its content is not valid JSON.",{file:e.name}))}if(!(t&&typeof t=="object"&&t.label&&typeof t.label.width=="number"&&typeof t.label.height=="number"&&Array.isArray(t.elements)))throw new Error(r("“{file}” is not a label template: label format or list of elements missing.",{file:e.name}));const s=Zn(t);return s.id=null,s.scope="file",s}const gp={record:{kindLabel:r("Record"),back:r("Back to the record")},ids:{kindLabel:r("Selection"),back:r("Back to the results")},set:{kindLabel:r("Set"),back:r("Back to the set")},find:{kindLabel:r("Search"),back:r("Back to the results")}},re=it({ready:!1,error:null,sel:null,kind:"record",kindLabel:"",back:r("Close"),title:"",table:null,ids:[],types:{},count:0,denied:0,returnUrl:null,records:[],recordsKey:null,loading:!1,progress:0,fieldErrors:{},missing:0,recordsError:null});function xr(e){Object.assign(re,{sel:e.sel,kind:e.kind,table:e.table,title:e.title,ids:e.ids||[],types:e.types||{},count:e.count,denied:e.denied||0,returnUrl:e.returnUrl||Le.returnUrl||null,...gp[e.kind]})}async function vp(){if(!ae)return;const e=Le.context||{};try{if(e.sel)xr((await He.get("Selection",{sel:e.sel})).data);else if(e.ctx&&e.ctx!=="none"&&e.table){const t={kind:e.ctx,table:e.table,returnUrl:Le.returnUrl||null};e.ctx==="record"&&(t.id=e.id),e.ctx==="set"&&(t.setId=e.setId),e.ctx==="find"&&(t.findType=e.findType),xr((await He.post("Selection",t)).data);const n=new URL(location.href);for(const s of["ctx","id","set_id","find_type"])n.searchParams.delete(s);n.searchParams.set("sel",re.sel),history.replaceState(history.state,"",n.toString())}else Object.assign(re,{kind:"none",kindLabel:"",title:"",table:e.table||null,back:r("Close")})}catch(t){re.error=t}re.ready=!0}function bp(e){return{...e.values,_id:e.id,_type:e.type,_title:e.title}}function bi(e){const t=e&&e.id?tt(e.id):null;if(t&&t.serverId)return{key:"s"+t.serverId+":"+t.revision,body:{templateId:t.serverId}};const n=Object.entries(e?.fields||{}).filter(([s])=>Ws(s)&&!String(e.fields[s].template||"").startsWith("demo:")).map(([s,l])=>({key:s,definition:l}));return{key:"f"+JSON.stringify(n),body:{fields:n}}}async function bu(e,t,n,s){const l=Le.limits&&Le.limits.recordsPerRequest||1e3,i=[];let a={},c=0;for(let d=0;d<t.length;d+=l){const{data:p}=await He.post("Records",{table:e,ids:t.slice(d,d+l),...n});for(const f of p.records)i.push(bp(f));a={...a,...p.fieldErrors||{}},c+=(p.missing||[]).length+(p.denied||[]).length,s&&s(Math.min(t.length,d+l))}return{records:i,errors:a,missing:c}}let Sn=null;async function yi(e){if(!ae||!e||!re.ids.length)return;const{key:t,body:n}=bi(e);if(re.recordsKey===t)return;if(Sn&&Sn.key===t)return Sn.p;re.loading=!0,re.progress=0,re.recordsError=null;const s={key:t,p:null};return Sn=s,s.p=(async()=>{try{if(!n.templateId&&!n.fields.length)re.records=re.ids.map(l=>({_id:l,_type:null,_title:""}));else{const l=await bu(re.table,re.ids,n,i=>{re.progress=i});if(Sn!==s)return;re.records=l.records,re.fieldErrors=l.errors,re.missing=l.missing}re.recordsKey=t}catch(l){Sn===s&&(re.records=[],re.recordsKey=null,re.recordsError=l)}finally{Sn===s&&(re.loading=!1,Sn=null)}})(),s.p}const yp=50,ns=new Map;function Ho(e){if(!ae||!e||!re.ids.length)return null;const{key:t,body:n}=bi(e);return n.templateId||n.fields.length?t:null}function wp(e){const t=Ho(e);if(!t)return{record:null,promise:Promise.resolve(null)};let n=ns.get(t);if(n)ns.delete(t);else{const{body:s}=bi(e);n={record:null,promise:null},n.promise=bu(re.table,re.ids.slice(0,1),s).then(l=>n.record=l.records[0]||null).catch(()=>null),ns.size>=yp&&ns.delete(ns.keys().next().value)}return ns.set(t,n),n}const yu="labelstudio.template.v1",wu="labelstudio.template.origin.v1",_u=()=>ae?{user:Le.user?.id??null,instance:Le.apiBase}:{user:null,instance:"demo"},Pt=it({id:null,serverId:null,revision:null});function xu(){try{localStorage.setItem(wu,JSON.stringify({..._u(),id:Pt.id,serverId:Pt.serverId,revision:Pt.revision}))}catch(e){console.warn(e)}}function es(e){Object.assign(Pt,e?{id:e.id,serverId:e.serverId??null,revision:e.revision??null}:{id:null,serverId:null,revision:null}),xu()}function _p(){try{const e=JSON.parse(localStorage.getItem(wu)||"null");return e&&typeof e=="object"?e:null}catch{return null}}function wi(e){e.id=null,e.scope!=="file"&&(e.scope=null)}function so(e){try{localStorage.setItem(yu,e),S.ui.savedAt=Date.now()}catch(t){console.warn(t)}xu()}function xp(){try{const e=localStorage.getItem(yu),t=_p(),n=_u(),s=t&&(t.user!==n.user||t.instance!==n.instance);if(e&&!s){const l=Zn(JSON.parse(e));return l.id&&t&&t.id===l.id?Object.assign(Pt,{id:t.id,serverId:t.serverId??null,revision:t.revision??null}):wi(l),S.template=l,!1}}catch(e){console.warn("Unreadable local template, default template loaded",e)}return S.template=ae?Gs({table:re.table||"ca_objects",keys:{}}):Gs(),!0}const kp=200,Cp=300,$n=[],ps=[],Ol=it({canUndo:!1,canRedo:!1});let Nt=JSON.stringify(S.template),Ns=0,ms=null;function lo(){Ol.canUndo=$n.length>0,Ol.canRedo=ps.length>0}function il(){clearTimeout(ms),ms=null;const e=JSON.stringify(S.template);e!==Nt&&($n.push(Nt),$n.length>kp&&$n.shift(),ps.length=0,Nt=e,so(e),lo())}function Sp(){Nt=JSON.stringify(S.template),lo(),st(()=>S.template,()=>{Ns||(clearTimeout(ms),ms=setTimeout(il,Cp))},{deep:!0})}function Ko(){Ns++}function ku(){Ns=Math.max(0,Ns-1),Ns||il()}function Cu(){clearTimeout(ms),ms=null,$n.length=0,ps.length=0,Nt=JSON.stringify(S.template),so(Nt),lo()}function Su(e){S.template=JSON.parse(e),so(e);const t=new Set(S.template.elements.map(n=>n.id));S.ui.selected=S.ui.selected.filter(n=>t.has(n)),lo()}function Wo(){il(),$n.length&&(ps.push(Nt),Nt=$n.pop(),Su(Nt))}function Nl(){il(),ps.length&&($n.push(Nt),Nt=ps.pop(),Su(Nt))}const kr=["flag","box","shapes","pin","layers"],Xe=it({table:null,type:null,fields:[],loaded:!1,loading:!1,error:null});let gl=0,qn=null;function _i(e,t=null,{force:n=!1}={}){if(!ae||!e)return Promise.resolve();if(t=t||null,qn&&qn.table===e&&qn.type===t)return qn.promise;if(!n&&!qn&&Xe.loaded&&Xe.table===e&&Xe.type===t)return Promise.resolve();const s=++gl;Xe.loading=!0,(Xe.table!==e||Xe.type!==t)&&Object.assign(Xe,{table:e,type:t,fields:[],loaded:!1,error:null});const l=(async()=>{try{const{data:i}=await He.get("Fields",{table:e,type:t,mode:"editor"});if(s!==gl)return;Object.assign(Xe,{table:e,type:t,fields:i.fields.filter(a=>a.enabled!==!1),loaded:!0,error:null})}catch(i){if(s!==gl)return;Object.assign(Xe,{table:e,type:t,fields:[],loaded:!1,error:i})}finally{s===gl&&(Xe.loading=!1,qn=null)}})();return qn={table:e,type:t,promise:l},l}function Cr(){return _i(Xe.table,Xe.type,{force:!0})}const kl=V(()=>{if(!ae)return[...qf,Vo];const e=new Map;for(const n of[...Xe.fields].sort((s,l)=>s.rank-l.rank)){const s=n.group||r("Record");e.has(s)||e.set(s,[]),e.get(s).push({key:n.key,label:n.label,kind:"text",def:n})}return[...[...e.entries()].map(([n,s],l)=>({id:"g"+l,label:n,icon:kr[l%kr.length],fields:s})),Vo]});function xi(e){const t=Xe.fields.find(s=>s.key===e);if(!t)return null;const n={label:t.label,group:t.group||"",kind:t.kind};return t.kind==="bundle"?n.bundle=t.bundle:n.template=t.template,t.options&&(n.options=t.options),n}const Vt=Ac(null),Mp=3200,Tp=12e3;function qe(e,t="info",n=null){const s={msg:e,kind:t,t:Date.now(),link:n};Vt.value=s,setTimeout(()=>{Vt.value===s&&(Vt.value=null)},n?Tp:Mp)}function Sr(){Vt.value=null}async function Mu(e){if(!ae)return Gs();const t=e||"ca_objects";await _i(t,null);const n=Xe.table===t?Xe.fields:[],s=c=>n.some(d=>d.key===c),l=(...c)=>c.find(s)||null,i={idno:l(t+".idno",t+".idno_stub"),label:l(t+".preferred_labels",t+".preferred_labels.displayname",t+".preferred_labels.name"),people:l("t_ca_entities_preferred_labels"),place:l("t_emplacement","t_ca_storage_locations_preferred_labels","t_parent_preferred_labels")},a={};for(const c of Object.values(i))c&&(a[c]=xi(c));return Gs({table:t,keys:i,fields:a})}function Pp({pristine:e}){if(ae&&(st(()=>[S.template.table||re.table,re.ready],([t,n])=>{n&&_i(t,S.template.types?.[0]||null)},{immediate:!0}),e)){const t=JSON.stringify(S.template),n=st(()=>Xe.fields.length,async s=>{if(!s)return;n();const l=await Mu(Xe.table);JSON.stringify(S.template)===t&&hs(l,{asNew:!0})})}}function _n(e){return Array.isArray(e)?"["+e.map(_n).join(",")+"]":e&&typeof e=="object"?"{"+Object.keys(e).sort().map(t=>JSON.stringify(t)+":"+_n(e[t])).join(",")+"}":JSON.stringify(e??null)}const zn=Z(null),Go=V(()=>zn.value===null||_n(S.template)!==zn.value),ki=V(()=>!!S.template.id&&Pt.id===S.template.id&&!!tt(S.template.id)&&wn(S.template.scope));async function Ep(e=null){await pp(e);const t=S.template.id?tt(S.template.id):null;t&&Pt.id===t.id&&(!ae||Pt.serverId===t.serverId&&Pt.revision!=null)?zn.value=_n(t.template):S.template.id&&(wi(S.template),es(null))}function hs(e,{asNew:t=!1}={}){S.template=Zn(JSON.parse(JSON.stringify(e))),S.ui.selected=[],zn.value=t?null:_n(S.template),es(!t&&S.template.id?tt(S.template.id):null),Cu()}async function Tu(e=null){const t=await Mu(e||S.template.table||re.table||"ca_objects");hs(t,{asNew:!0})}async function $p(){if(!ki.value)return!1;const e=await no(S.template,S.template.scope,null,Pt.revision);return zn.value=_n(e.template),es(e),so(JSON.stringify(S.template)),qe(r("Template “{name}” saved",{name:S.template.name})),!0}async function Ap(e,t,n=null){const s={...S.template,name:e,id:null},l=await no(s,t,n);S.template.name=e,S.template.id=l.id,S.template.scope=t,zn.value=_n(l.template),es(l),Cu(),qe(r("Template “{name}” saved",{name:e}))}async function Lp(e){if(ki.value){const t=S.template.id;await gu(t,e,Pt.revision),S.template.name=e;const n=tt(t);n&&(zn.value=_n(n.template)),es(n);return}S.template.name=e}async function Rp(e,t){const n=tt(e),s=!!n&&S.template.id===e&&Pt.id===e&&Pt.revision===(n.revision??null);await gu(e,t);const l=tt(e);!s||!l||l.name!==t||(S.template.name=t,zn.value=_n(l.template),es(l))}async function Pu(e){await hp(e),!(S.template.id!==e||tt(e))&&(wi(S.template),es(null))}function zp(){const e=JSON.stringify(mi(S.template),null,2),t=new Blob([e],{type:"application/json"}),n=document.createElement("a"),s=(S.template.name||"modele").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"").toLowerCase();n.href=URL.createObjectURL(t),n.download=s?r("label-{slug}.json",{slug:s}):r("label-template.json"),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),qe(r("Template exported"))}function Ip(e){const t=Zn(typeof e=="string"?JSON.parse(e):e);t.id=null,t.scope="file",hs(t,{asNew:!0}),qe(r("Template “{name}” loaded from the file",{name:t.name}))}const Xs={set:{kind:"set",kindLabel:r("Set"),title:"",back:r("Back to the set"),records:[]},search:{kind:"search",kindLabel:r("Search"),title:"",back:r("Back to the results"),records:[]}},Eu=`// qrcode-generator 2.0.4 (npm, fichier dist/qrcode.js), Kazuhiko Arase, licence MIT. Copie sans modification.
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
`,$u=`/*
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
`;function Mr(e,t){if(document.getElementById(t))return;const n=document.createElement("script");n.id=t,n.textContent=e,document.head.appendChild(n)}function Dp(){window.LabelStudioPrint||(window.qrcode||Mr(Eu,"ls-qrcode"),Mr($u,"ls-render"))}const qt=()=>window.LabelStudioPrint,Op=Z(!1),Au=Z(0);let Tr=null;function Lu(){const e=window.LABELSTUDIO_BOOT;return e&&e.fontsBase?e.fontsBase.replace(/\/?$/,"/"):"./fonts/ttf/"}function Np(e=Lu()){if(Tr===e)return;Tr=e,qt().injectFontFaces(e,[]);const t=[];for(const n of Object.keys(qt().fontFaces))for(const s of Object.keys(qt().fontFaces[n].files))t.push({family:n,weight:parseInt(s,10),style:s.endsWith("i")?"italic":"normal"});qt().whenFontsReady(t,n=>{n&&console.warn("labelstudio: fonts",n.code,n.message),qt().clearCache(),Op.value=!0,Au.value++},8e3)}function oo(e,t){const n=t.map((s,l)=>l);return Array.isArray(e.records)?e.records.filter(s=>s>=0&&s<t.length):n}function In(e,t){return{...qt().layout({label:t},e),label:t}}function Ci(e,t,n,s=200){const l=oo(t,n),i=qt().paginate({template:{label:e.label},sheet:t,records:l},{maxPages:s});for(const a of i)for(const c of a.cells)c.rec!==null&&(c.rec=l[c.rec]);return i}function Bp(e,t,n){return qt().pageCount({template:e,sheet:t,records:oo(t,n)})}function Fp(e,t,n){const s=e.perPage,l=oo(t,n).length;return!s||!l?0:t.fill==="page"?l*s-Math.min(Math.max(0,Math.round(t.start)||0),s):l*Math.max(1,Math.round(t.copies)||1)}const Vp=`/*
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
`,qp={intervalMs:1e3,maxRunMs:2400*1e3,maxQueuedMs:14400*1e3,maxNetworkErrors:5,now:()=>Date.now()};function jp(e,t){return new Promise(n=>{if(t&&t.aborted){n();return}const s=()=>{clearTimeout(l),t&&t.removeEventListener("abort",s),n()},l=setTimeout(s,e);t&&t.addEventListener("abort",s)})}const Pr=(e=null)=>Object.assign(new Error(r("Printing cancelled.")),{code:"CANCELLED",job:e});function Up(){return Le&&Le.settings&&Le.settings.singlePageEngine||"server"}function Ru(e){return ae?e<=1&&Up()==="browser"?"browser":"server":"browser"}async function Hp(e,t=()=>{},n=null,s={}){const{intervalMs:l,maxRunMs:i,maxQueuedMs:a,maxNetworkErrors:c,now:d}={...qp,...s};if(n&&n.aborted)throw Pr();let{data:p}=await He.post("Jobs",e);t(p);let f=0,m=null,x=null;const M=()=>{p.status==="running"?(m===null&&(m=d()),x=null):p.status==="queued"&&(x===null&&(x=d()),m=null)};M();const B=async()=>{try{return(await He.post("JobCancel",{id:p.id})).data||null}catch{return null}},N=(q,H)=>Object.assign(new Error(q),{code:H,job:p});for(;p.status==="queued"||p.status==="running";){if(n&&n.aborted){const q=await B();if(q&&q.status!=="queued"&&q.status!=="running"){p=q;break}throw N(r("The cancellation could not be confirmed: the PDF may still be produced on the server."),"CANCEL_UNCONFIRMED")}if(m!==null&&d()-m>=i)throw await B(),N(r("The PDF took too long to produce: the job was stopped."),"TIMEOUT");if(x!==null&&d()-x>=a)throw N(r("The print job has been waiting in the server queue for too long: it is no longer followed here."),"QUEUE_TIMEOUT");if(await jp(l*2**Math.min(f,4),n),!(n&&n.aborted)){try{p=(await He.get("Job",{id:p.id})).data,f=0,M()}catch(q){if(q?.code!=="NETWORK"||++f>c)throw q;continue}t(p)}}if(p.status==="cancelled")throw Pr(p);if(p.status!=="done"){const q=p.error||{};throw Object.assign(new Error(q.message||r("The PDF could not be produced.")),{code:q.code||"ENGINE_FAILED",job:p})}return p}function zu(e,t){const n=e.downloadUrl||Le.apiBase.replace(/\/$/,"")+"/JobFile?id="+encodeURIComponent(e.id);return n+(n.includes("?")?"&":"?")+"disposition="+t}function Kp(e,t){const n=zu(e,t?"attachment":"inline");if(t){const l=document.createElement("a");return l.href=n,l.download=e.fileName||r("labels.pdf"),document.body.appendChild(l),l.click(),l.remove(),!0}const s=window.open(n,"_blank");if(!s||s.closed)return!1;try{s.opener=null}catch{}return!0}function Wp(e){return new Promise((t,n)=>{const s=document.createElement("iframe");s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.appendChild(s);const l=s.contentWindow,i=s.contentDocument,a=new URL(Lu(),location.href).href,c={v:1,inputs:{},today:fi(),pageRange:{from:1,to:null},limits:{maxPages:2e3},...e,mode:"screen",fontBase:a},d=qt().paperSize(c.sheet);i.open(),i.write(`<!DOCTYPE html><html lang="${sl}"><head><meta charset="utf-8"><title></title></head><body></body></html>`),i.title=r("Labels"),i.close();const p=i.createElement("style");p.textContent=Vp+`
@page { size: ${d.w}mm ${d.h}mm; margin: 0; }`,i.head.appendChild(p);for(const M of[Eu,$u]){const B=i.createElement("script");B.textContent=M,i.head.appendChild(B)}const f=Date.now(),m=()=>{setTimeout(()=>s.remove(),1e3)},x=()=>{const M=l.LS_RESULT;if(!M&&Date.now()-f<3e4){setTimeout(x,50);return}if(!M||!M.ok){m(),n(Object.assign(new Error(M&&M.message||r("The labels could not be rendered.")),{code:M&&M.code||"RENDER"}));return}l.addEventListener("afterprint",m),l.focus(),l.print(),t({pages:M.pages,labels:M.labels})};l.LabelStudioPrint.run(c),x()})}async function Iu(e){const t=qt().pageCount({template:e.template,sheet:e.sheet,records:e.records}),n=e.download?ae?"server":"browser":Ru(t);if(n==="browser"){const a=Date.now(),c=await Wp({template:e.template,sheet:e.sheet,records:e.records.map(Gp),inputs:e.inputs||{}});return ae&&He.post("Log",{event:"print.browser",data:{templateId:e.templateId??null,templateName:e.template.name||"",table:e.table,sel:e.sel??null,context:e.context,records:e.records.length,labels:c.labels,pages:c.pages,copies:Math.max(1,e.sheet.copies||1),durationMs:Date.now()-a,device:e.device||"desktop"}}).catch(()=>{}),{...c,engine:n}}const s={templateId:e.templateId??null,table:e.table,sel:e.sel??null,ids:e.records.map(a=>a._id),sheet:{copies:e.sheet.copies,start:e.sheet.start,fill:e.sheet.fill,paper:e.sheet.paper,orientation:e.sheet.orientation},inputs:e.inputs||{},mode:"filled",purpose:e.purpose||"print",device:e.device||"desktop",context:e.context};e.templateId==null?s.template=e.template:e.revision!=null&&(s.revision=e.revision);const l=await Hp(s,e.onProgress,e.signal||null),i=e.purpose==="preview"||Kp(l,e.download);return{pages:l.pages,labels:l.labelsTotal,engine:n,job:l,blockedUrl:i?null:zu(l,"inline")}}function Gp(e){const t={};for(const[n,s]of Object.entries(e||{}))n[0]!=="_"&&(t[n]=s);return{id:e?._id??null,type:e?._type??null,values:t}}const Er=20,Qp=10,Ue=it(ae?[{}]:[...Xs.set.records,...Xs.search.records]);function Jp(){if(!ae)return;let e=0;st(()=>JSON.stringify([re.ready,S.template.fields,S.template.table,re.table,re.ids.slice(0,Er)]),async()=>{if(!re.ready)return;const t=++e,n=re.ids.slice(0,Er),s=Object.entries(S.template.fields||{}).filter(([i,a])=>Ws(i)&&!String(a.template||"").startsWith("demo:")).map(([i,a])=>({key:i,definition:a})),l=n.length?re.table:S.template.table||re.table||"ca_objects";try{const{data:i}=await He.post("Records",{table:l,...n.length?{ids:n}:{sample:Qp},fields:s});if(t!==e)return;const a=i.records.map(c=>({...c.values,_id:c.id,_type:c.type,_title:c.title}));Ue.splice(0,Ue.length,...a.length?a:[{}])}catch{t===e&&Ue.splice(0,Ue.length,...n.length?n.map(i=>({_id:i})):[{}])}S.ui.record>=Ue.length&&(S.ui.record=0)},{immediate:!0})}async function Ys(){if(!S.ui.printing){il(),S.ui.printing=!0;try{const e=JSON.parse(JSON.stringify(S.template)),t=await Iu({template:e,templateId:null,sheet:e.sheet,records:Ue,table:e.table||"ca_objects",sel:null,context:"editor",device:"desktop",download:!1});t.blockedUrl?qe(r("The browser blocked the new tab."),"error",{href:t.blockedUrl,label:r("Open the PDF")}):t.engine==="server"&&qe(r("Test sheet ready: {labels} label(s), {pages} page(s)",{labels:t.labels,pages:t.pages}))}catch(e){console.error(e),qe(e.message||r("Printing the test sheet failed"),"error")}finally{S.ui.printing=!1}}}const Dt=V(()=>S.template.elements.filter(e=>S.ui.selected.includes(e.id)));function Du(e){const t=S.ui.selected;S.ui.selected=t.includes(e)?t.filter(n=>n!==e):[...t,e]}function Xp(){S.ui.selected=S.template.elements.filter(e=>!e.locked&&!e.hidden).map(e=>e.id)}function Bl(e){if(!e.length)return null;const t=Math.min(...e.map(i=>i.x)),n=Math.min(...e.map(i=>i.y)),s=Math.max(...e.map(i=>i.x+i.w)),l=Math.max(...e.map(i=>i.y+i.h));return{x:t,y:n,w:s-t,h:l-n}}function Ou(e,t,n){const s=S.template.label,l=Zf(e);if(ae){const p=S.template.table||re.table||"ca_objects";if((l.type==="barcode"||l.type==="qr")&&!Ws(l.source)&&(l.source=p+".idno"),Ws(l.source)&&!S.template.fields[l.source]){const f=xi(l.source)||(l.source===p+".idno"?{label:r("Number"),group:r("Record"),kind:"bundle",bundle:l.source}:null);f&&(S.template.fields[l.source]=f)}}l.w=Math.min(l.w,Math.max(1,s.width-2*s.safety)),l.h=Math.min(l.h,Math.max(.5,s.height-2*s.safety)),l.type==="qr"&&(l.w=l.h=Math.min(l.w,l.h));const i=t??s.width/2,a=n??s.height/2;let c=i-l.w/2,d=a-l.h/2;if(S.ui.grid.snap){const p=S.ui.grid.step;c=Math.round(c/p)*p,d=Math.round(d/p)*p}return l.x=Be(fs(c,0,Math.max(0,s.width-l.w))),l.y=Be(fs(d,0,Math.max(0,s.height-l.h))),S.template.elements.push(l),S.ui.selected=[l.id],S.ui.panelTab="element",l}const Yp=200*1024;function Zp({name:e,src:t,width:n,height:s}){S.template.images||(S.template.images=[]);const l={id:ll(),name:e,src:t,width:n,height:s};return S.template.images.push(l),l}function em(e){S.template.images=(S.template.images||[]).filter(t=>t.id!==e),S.template.elements=S.template.elements.filter(t=>t.type!=="image"||t.imageId!==e)}function tm(e){return(S.template.images||[]).find(t=>t.id===e)||null}function Nu(e,t,n){const s=tm(e);if(!s)return null;const l=S.template.label,i=Zt("image"),a=Math.max(1,l.width-2*l.safety),c=Math.max(1,l.height-2*l.safety),d=s.width&&s.height?s.width/s.height:1;let p=Math.min(25,a),f=p/d;f>c&&(f=c,p=f*d),Object.assign(i,{imageId:e,fileName:s.name,fit:"contain",w:Be(p),h:Be(f)}),i.style.padding=0;const m=t??l.width/2,x=n??l.height/2;return i.x=Be(fs(m-p/2,0,Math.max(0,l.width-p))),i.y=Be(fs(x-f/2,0,Math.max(0,l.height-f))),S.template.elements.push(i),S.ui.selected=[i.id],i}function Es(){const e=new Set(S.ui.selected);S.template.elements=S.template.elements.filter(t=>!e.has(t.id)||t.locked),S.ui.selected=[]}function $s(){const e=Dt.value.map(t=>{const n=JSON.parse(JSON.stringify(t));return n.id=ll(),n.x=Be(t.x+2),n.y=Be(t.y+2),n.locked=!1,n});e.length&&(S.template.elements.push(...e),S.ui.selected=e.map(t=>t.id))}function nm(e,t){for(const n of Dt.value)n.locked||(n.x=Be(n.x+e),n.y=Be(n.y+t))}function $r(e){const t=Dt.value.filter(l=>!l.locked);if(!t.length)return;const n=S.template.label,s=t.length>1?Bl(t):{x:0,y:0,w:n.width,h:n.height};for(const l of t)e==="left"&&(l.x=s.x),e==="hcenter"&&(l.x=s.x+(s.w-l.w)/2),e==="right"&&(l.x=s.x+s.w-l.w),e==="top"&&(l.y=s.y),e==="vcenter"&&(l.y=s.y+(s.h-l.h)/2),e==="bottom"&&(l.y=s.y+s.h-l.h),l.x=Be(l.x),l.y=Be(l.y)}function Ar(e){const t=Dt.value.filter(f=>!f.locked);if(t.length<3)return;const n=e==="x"?"x":"y",s=e==="x"?"w":"h",l=[...t].sort((f,m)=>f[n]-m[n]),i=l[0],a=l[l.length-1],c=l.reduce((f,m)=>f+m[s],0),d=(a[n]+a[s]-i[n]-c)/(l.length-1);let p=i[n];for(const f of l)f[n]=Be(p),p+=f[s]+d}function Lr(e){const t=S.template.elements,n=new Set(S.ui.selected);if(!n.size)return;if(e==="front"||e==="back"){const l=t.filter(a=>n.has(a.id)),i=t.filter(a=>!n.has(a.id));S.template.elements=e==="front"?[...i,...l]:[...l,...i];return}const s=[...t];if(e==="up")for(let l=s.length-2;l>=0;l--)n.has(s[l].id)&&!n.has(s[l+1].id)&&([s[l],s[l+1]]=[s[l+1],s[l]]);else for(let l=1;l<s.length;l++)n.has(s[l].id)&&!n.has(s[l-1].id)&&([s[l],s[l-1]]=[s[l-1],s[l]]);S.template.elements=s}function sm(e,t){const n=[...S.template.elements],[s]=n.splice(e,1);n.splice(t,0,s),S.template.elements=n}function Rr(e,t){const n=S.template.label;n.width=Be(e),n.height=Be(t)}function lm(){op();const e=xp();Sp(),Jp(),Pp({pristine:e})}const Bu=/SM-X30\d/i;function om(e){const t=document.cookie.split(";").map(n=>n.trim()).find(n=>n.startsWith(e+"="));return t?decodeURIComponent(t.slice(e.length+1)):null}function im(){const e=new URLSearchParams(location.search).get("appareil");if(e==="tablette"||e==="ordinateur")return{tablet:e==="tablette",source:"parameter"};const t=om("comodo_appareil");return t==="tablette"||t==="ordinateur"?{tablet:t==="tablette",source:"cookie"}:Bu.test(navigator.userAgent)?{tablet:!0,source:"user-agent"}:{tablet:!1,source:null}}const Yn=it({tablet:!1,source:null});function rm(){Object.assign(Yn,im()),!Yn.source&&navigator.userAgentData?.getHighEntropyValues&&navigator.userAgentData.getHighEntropyValues(["model"]).then(e=>{Bu.test(e.model||"")&&Object.assign(Yn,{tablet:!0,source:"client hint"})}).catch(()=>{})}const Ve=it({name:"editor",templateId:null}),rl=it({from:"set",fromUrl:!1}),zr={imprimer:"print",editeur:"editor",configuration:"config",installation:"install"},Fu={print:"imprimer",editor:"editeur",config:"configuration",install:"installation"},am={print:!0,editTemplates:!0,manageShared:!0,configure:!0},vn=it({schema:V(()=>ae?Le.schema&&Le.schema.state||"error":"ok"),engine:V(()=>ae?Le.engine&&Le.engine.state||"missing":"ok"),rights:V(()=>ae?Le.rights||{}:am)}),ls=()=>!Yn.tablet&&vn.schema!=="newer"&&!!(vn.rights.editTemplates||vn.rights.manageShared);function vl(e,t){Ve.name=e,Ve.templateId=null,history.replaceState(null,"",`${location.pathname}${location.search}#/${Fu[e]}`),t&&setTimeout(()=>qe(t),0)}function Cl(){const e=location.hash.replace(/^#\/?/,""),[t,n]=e.split("/"),s=ae?Le.route&&zr[Le.route]||"print":rl.fromUrl||Yn.tablet?"print":"editor";if(Ve.name=zr[t]||s,Ve.templateId=n||null,["absent","error","outdated"].includes(vn.schema)||Ve.name!=="install"&&Ve.name!=="config"&&vn.engine!=="ok"){Ve.name!=="install"&&vl("install");return}if(Ve.name==="config"&&!vn.rights.configure)return vl("print",r("Configuration is reserved for labelStudio administrators"));if(Yn.tablet&&(Ve.name==="editor"||Ve.name==="config"))return vl("print",r("Templates can only be edited on a computer"));if(Ve.name==="editor"&&!ls())return vl("print",r("You are not allowed to edit templates"))}function um(){const e=new URLSearchParams(location.search).get("from");return Object.assign(rl,{from:Xs[e]?e:"set",fromUrl:!!Xs[e]}),Cl(),window.addEventListener("hashchange",Cl),()=>window.removeEventListener("hashchange",Cl)}function en(e,t=null){const n="#/"+(Fu[e]||"imprimer")+(t?"/"+t:"");location.hash===n?Cl():location.hash=n}const cm=()=>ae?re:Xs[rl.from];function dm(e){rl.from=e;const t=new URLSearchParams(location.search);t.set("from",e),history.replaceState(null,"",`${location.pathname}?${t}${location.hash}`)}const bl=[{id:"10x21",label:"10 × 21 mm",w:10,h:21},{id:"21x38",label:"21 × 38 mm",w:21,h:38},{id:"38x99",label:r("38 × 99.1 mm"),w:38,h:99.1},{id:"63x38",label:r("63.5 × 38.1 mm"),w:63.5,h:38.1},{id:"70x37",label:"70 × 37 mm",w:70,h:37},{id:"99x38",label:r("99.1 × 38.1 mm"),w:99.1,h:38.1},{id:"105x74",label:"105 × 74 mm",w:105,h:74},{id:"a6",label:"A6 · 105 × 148 mm",w:105,h:148},{id:"a5",label:"A5 · 148 × 210 mm",w:148,h:210},{id:"a4",label:"A4 · 210 × 297 mm",w:210,h:297},{id:"a3",label:"A3 · 297 × 420 mm",w:297,h:420}],Si=[{id:"A5",label:"A5",w:148,h:210},{id:"A4",label:"A4",w:210,h:297},{id:"A3",label:"A3",w:297,h:420}],ko=10,Co=420,fm=10,So=new Set;function pm(e,t){return(e&&(e instanceof rs||e.constructor===Error)&&typeof e.message=="string"?e.message:"")||t}function mm(e){const t=String(e.stack||"").split(`
`).map(n=>n.trim()).filter(Boolean);return t.length&&(t[0]===e.name||t[0].startsWith(e.name+":"))&&t.shift(),t.filter(n=>/^at\s|@/.test(n)).slice(0,2).join(" | ")}function hm(e){if(!(e instanceof Error))return"Non-error value: "+typeof e;const t=mm(e),n=e instanceof SyntaxError?"(message withheld)":String(e.message).slice(0,200);return`${e.name}: ${n}${t?" @ "+t:""}`}const gm=new Set(["TIMEOUT","QUEUE_TIMEOUT"]);function vm(e,t){if(e instanceof rs||e?.job&&!gm.has(e.code))return;const n=hm(e),s=t+"|"+n;So.has(s)||So.size>=fm||(So.add(s),ap(n,{where:String(t||"").slice(0,200)}))}function yt(e,t=r("Something went wrong."),n=""){console.error(e),qe(pm(e,t),"error"),vm(e,n)}function bm(e){const t=r("An unexpected error occurred. If it happens again, reload the page.");e.config.errorHandler=(n,s,l)=>{const i=s?.$options?.__name||s?.$options?.name||"app";yt(n,t,`vue:${i}:${l}`)},window.addEventListener("unhandledrejection",n=>{n.preventDefault(),yt(n.reason,t,"unhandledrejection")})}function Vu(e){const t=e.template,n=V(()=>cm()),s=V(()=>n.value.records);st(t,se=>{se&&yi(se)},{immediate:!0});const l=V(()=>{const se=t.value?.types;return ae&&se?.length?s.value.filter(we=>se.includes(we._type)):s.value}),i=V(()=>s.value.length-l.value.length),a=V(()=>ae&&!t.value?re.count:l.value.length),c=Z(1),d=Z(!1),p=Z(0),f=Z(null),m=Z(null);st(t,se=>{e.resetCopies&&(c.value=1),d.value=!1,p.value=0,f.value=se?.sheet.paper||null,m.value=null});const x=V(()=>{const se=t.value;return se?{...se.sheet,paper:se.sheet.allowPaperChange&&f.value?f.value:se.sheet.paper,copies:c.value,start:d.value?p.value:0,fill:"successive",records:null}:null}),M=V(()=>t.value?In(x.value,t.value.label):null),B=V(()=>t.value?Bp(t.value,x.value,l.value):0),N=V(()=>t.value?Fp(M.value,x.value,l.value):0),q=Z(""),H=Z(null),P=Z(!1);let A=null;async function O(se=!1){if(!N.value||q.value||re.loading||re.recordsError)return;q.value=se?"pdf":"print",H.value=null,m.value=null,P.value=!1,A=new AbortController;const we=e.entry.value;try{const Ie=await Iu({template:t.value,templateId:we?.serverId??null,revision:we?.revision??null,sheet:x.value,records:l.value,table:n.value.table,sel:n.value.sel??null,context:e.fromFile.value?"file":n.value.kind,device:e.device,download:se,onProgress:ke=>{H.value=ke},signal:A.signal});Ie.blockedUrl?m.value=Ie.blockedUrl:Ie.engine==="server"&&qe(r("PDF ready: {labels}, {pages}",{labels:T(Ie.labels),pages:F(Ie.pages)}))}catch(Ie){Ie?.code==="CANCELLED"?qe(r("Printing cancelled.")):Ie?.code==="CANCEL_UNCONFIRMED"?qe(Ie.message,"error"):yt(Ie,e.failMessage,e.where)}finally{q.value="",H.value=null,P.value=!1,A=null}}const G=V(()=>!!q.value&&!!H.value&&["queued","running"].includes(H.value.status));function k(){!A||P.value||(P.value=!0,A.abort())}const v=V(()=>{const se=H.value;return se?se.status==="queued"?se.queuePosition?r("Queued ({n})…",{n:se.queuePosition}):r("Queued…"):r("Producing the PDF… {n}%",{n:se.progress||0}):r("Preparing…")});function C(){ae&&(n.value.returnUrl?ip(n.value.returnUrl):ol())}const T=se=>ot("{n} label","{n} labels",se),F=se=>ot("{n} page","{n} pages",se);return{ctx:n,recs:l,otherType:i,shownCount:a,copies:c,started:d,start:p,paper:f,blockedUrl:m,sheet:x,layout:M,totalPages:B,total:N,busy:q,progress:H,busyLabel:v,run:O,canCancel:G,cancel:k,cancelling:P,goBack:C,nLabels:T,nPages:F,nSheets:se=>ot("{n} sheet","{n} sheets",se),nRecords:se=>n.value.kind==="set"?ot("{n} record","{n} records",se):ot("{n} result","{n} results",se)}}const $e=(e,t)=>{const n=e.__vccOpts||e;for(const[s,l]of t)n[s]=l;return n},ym=["width","height","stroke-width"],wm=["d"],_m={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:16},stroke:{type:[Number,String],default:1.75}},setup(e){const t=e,n={close:["M6 6l12 12","M18 6 6 18"],refresh:["M20 11a8 8 0 0 0-14.9-3.9L4 8","M4 4v4h4","M4 13a8 8 0 0 0 14.9 3.9L20 16","M20 20v-4h-4"],clock:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 7v5l3 2"],globe:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],user:["M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M4 21a8 8 0 0 1 16 0"],users:["M9 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z","M2 21a7 7 0 0 1 14 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14.5a6 6 0 0 1 4 6.5"],file:["M14 3H6v18h12V7z","M14 3v4h4","M9 13h6","M9 17h6"],fileUp:["M14 3H6v18h12V7z","M14 3v4h4","M12 18v-6","m9 14.5 3-3 3 3"],save:["M5 3h11l3 3v15H5z","M8 3v5h7V3","M8 21v-7h8v7"],folder:["M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],edit:["M4 20h4L19 9l-4-4L4 16z","m13.5 6.5 4 4"],arrowLeft:["M19 12H5","m11 18-6-6 6-6"],shield:["M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z","m9 12 2 2 4-4"],more:["M5 12h.01","M12 12h.01","M19 12h.01"],flask:["M9 3h6","M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3","M7 15h10"],undo:["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 0 11H11"],redo:["m15 14 5-5-5-5","M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],label:["M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z","M7.5 9.5h6","M7.5 13h9","M7.5 16h4"],sheet:["M5 3h14v18H5z","M5 9h14","M5 15h14","M12 3v18"],eye:["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z","M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z"],eyeOff:["M3 3l18 18","M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8","M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6","M9.9 9.9a3 3 0 0 0 4.2 4.2"],braces:["M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1","M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"],print:["M6 9V3h12v6","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v7H6z"],download:["M12 3v12","m7 10 5 5 5-5","M5 21h14"],image:["M4 5h16v14H4z","m4 16 5-5 4 4 3-3 4 4","M15.5 8.5h.01"],upload:["M12 16V4","m7 9 5-5 5 5","M5 20h14"],panel:["M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M15 3v18"],grid:["M3 3h18v18H3z","M3 9h18","M3 15h18","M9 3v18","M15 3v18"],magnet:["m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15","m5 8 4 4","m12 15 4 4"],guides:["M3 7h18","M7 3v18","M12 12h8v8h-8z"],zoomIn:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M11 8v6","M8 11h6"],zoomOut:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-5-5","M8 11h6"],fit:["M8 3H5a2 2 0 0 0-2 2v3","M21 8V5a2 2 0 0 0-2-2h-3","M3 16v3a2 2 0 0 0 2 2h3","M16 21h3a2 2 0 0 0 2-2v-3"],actual:["M3 5h18v14H3z","M8 9v6","M12 10.5v.01","M12 13.5v.01","M16 9v6"],search:["M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z","m21 21-4.3-4.3"],chevronDown:["m6 9 6 6 6-6"],chevronRight:["m9 18 6-6-6-6"],chevronLeft:["m15 18-6-6 6-6"],chevronUp:["m18 15-6-6-6 6"],text:["M4 7V4h16v3","M9 20h6","M12 4v16"],calendar:["M4 5h16v16H4z","M16 3v4","M8 3v4","M4 10h16"],barcode:["M3 5v14","M6.5 5v14","M9 5v14","M13 5v14","M15.5 5v14","M18 5v14","M21 5v14"],qr:["M3 3h7v7H3z","M14 3h7v7h-7z","M3 14h7v7H3z","M14 14h3v3h-3z","M20.5 14v.01","M14 20.5h.01","M17.5 20.5H21v-3.5"],line:["M3 12h18"],rect:["M4 6h16v12H4z"],flag:["M5 22V4","M5 4h12.5l-2.5 4.5 2.5 4.5H5"],box:["M21 8 12 3 3 8v8l9 5 9-5z","m3 8 9 5 9-5","M12 13v8"],shard:["M7 3h10l-1.5 5 2.5 13H6l2.5-13z","M8.5 8h7"],pin:["M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z","M12 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4z"],shapes:["M8.3 3 13.6 12H3z","M14 14h7v7h-7z","M6.5 14a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z"],layers:["m12 3 9 5-9 5-9-5z","m3 13 9 5 9-5"],trash:["M3 6h18","M8 6V4h8v2","M6 6l1 15h10l1-15","M10 11v6","M14 11v6"],copy:["M9 9h12v12H9z","M15 9V3H3v12h6"],alignLeft:["M4 3v18","M8 6.5h11v4H8z","M8 13.5h7v4H8z"],alignHCenter:["M12 3v18","M5.5 6.5h13v4h-13z","M8 13.5h8v4H8z"],alignRight:["M20 3v18","M5 6.5h11v4H5z","M9 13.5h7v4H9z"],alignTop:["M3 4h18","M6.5 8h4v11h-4z","M13.5 8h4v7h-4z"],alignVCenter:["M3 12h18","M6.5 5.5h4v13h-4z","M13.5 8h4v8h-4z"],alignBottom:["M3 20h18","M6.5 5h4v11h-4z","M13.5 9h4v7h-4z"],distributeH:["M4 3v18","M20 3v18","M10 7h4v10h-4z"],distributeV:["M3 4h18","M3 20h18","M7 10h10v4H7z"],textLeft:["M4 6h16","M4 10h10","M4 14h16","M4 18h10"],textCenter:["M4 6h16","M7 10h10","M4 14h16","M7 18h10"],textRight:["M4 6h16","M10 10h10","M4 14h16","M10 18h10"],textJustify:["M4 6h16","M4 10h16","M4 14h16","M4 18h16"],vTop:["M4 4h16","M8 8h8v6H8z"],vMiddle:["M4 12h3","M17 12h3","M8 9h8v6H8z"],vBottom:["M4 20h16","M8 10h8v6H8z"],italic:["M19 4h-9","M14 20H5","M15 4 9 20"],caseUpper:["M3 18 7 6l4 12","M4.4 14h5.2","M13 18l4-12 4 12","M14.4 14h5.2"],warning:["M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z","M12 9v4","M12 17h.01"],info:["M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z","M12 16v-4","M12 8h.01"],plus:["M12 5v14","M5 12h14"],minus:["M5 12h14"],x:["M18 6 6 18","M6 6l12 12"],check:["M20 6 9 17l-5-5"],grip:["M9 5h.01","M9 12h.01","M9 19h.01","M15 5h.01","M15 12h.01","M15 19h.01"],front:["M4 14V4h10","M8 8h12v12H8z"],back:["M10 20h10V10","M4 4h12v12H4z"],lock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 8 0v4"],unlock:["M5 11h14v10H5z","M8 11V7a4 4 0 0 1 7.9-.9"],fileNew:["M14 3H6v18h12V7z","M14 3v4h4","M12 11v6","M9 14h6"],portrait:["M7 3h10v18H7z"],landscape:["M3 7h18v10H3z"],swap:["M7 4v16","m3 8 4-4 4 4","M17 20V4","m13 16 4 4 4-4"],cursor:["m4 4 7 17 2.5-7.5L21 11z"],center:["M12 3v4","M12 17v4","M3 12h4","M17 12h4","M8 8h8v8H8z"],hand:["M18 11V6a2 2 0 0 0-4 0v5","M14 10V4a2 2 0 0 0-4 0v6","M10 10.5V6a2 2 0 0 0-4 0v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]},s=V(()=>n[t.name]||n.info);return(l,i)=>(y(),_("svg",{class:"icon",width:e.size,height:e.size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":e.stroke,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[(y(!0),_(oe,null,be(s.value,(a,c)=>(y(),_("path",{key:c,d:a},null,8,wm))),128))],8,ym))}},z=$e(_m,[["__scopeId","data-v-481046cf"]]),xs=new Map,xm={__name:"LabelRender",props:{label:{type:Object,required:!0},elements:{type:Array,required:!0},record:{type:Object,default:null},mode:{type:String,default:"filled"},cut:{type:Boolean,default:!1},images:{type:Array,default:()=>[]},fields:{type:Object,default:null}},setup(e){const t=e;Np();const n=Z(null),s=V(()=>Object.fromEntries(Object.entries(t.fields||{}).map(([m,x])=>[m,x&&x.label]))),l=V(()=>JSON.stringify([t.label,t.elements,t.mode,t.cut,t.record,(t.images||[]).map(m=>m.id+":"+(m.src||"").length),t.mode==="fields"?s.value:null,Au.value]));function i(){const m={label:t.label,elements:t.elements,images:t.images||[]},x=t.fields;return qt().renderLabel(m,t.record,{mode:t.mode==="fields"?"fields":"filled",today:fi(),cut:t.cut,editor:!0,fieldLabel:M=>x&&x[M]&&x[M].label||di(M)})}function a(m){let x=xs.get(m);return x||(x=i(),xs.set(m,x),xs.size>300&&xs.delete(xs.keys().next().value)),x.cloneNode(!0)}let c=0,d=null;function p(){if(d=null,c=Date.now(),!n.value)return;const m=a(l.value);n.value.replaceChildren(m)}function f(){if(d)return;const m=Math.max(0,100-(Date.now()-c));m===0?p():d=setTimeout(p,m)}return st(l,f),Lt(p),$t(()=>clearTimeout(d)),(m,x)=>(y(),_("div",{ref_key:"host",ref:n,class:"lbl",style:ze({width:e.label.width+"mm",height:e.label.height+"mm"})},null,4))}},io=$e(xm,[["__scopeId","data-v-985d87d5"]]),km={__name:"TemplateThumb",props:{template:{type:Object,required:!0},record:{type:Object,default:null},maxW:{type:Number,default:220},maxH:{type:Number,default:130}},setup(e){const t=e,n=V(()=>t.template.label),s=Z(null);st(()=>Ho(t.template),a=>{if(!a){s.value=null;return}const c=wp(t.template);s.value=c.record,c.promise.then(d=>{Ho(t.template)===a&&(s.value=d)})},{immediate:!0});const l=V(()=>ae?s.value:t.record),i=V(()=>Math.min(t.maxW/(n.value.width*Ct),t.maxH/(n.value.height*Ct),4));return(a,c)=>(y(),_("div",{class:"thumb",style:ze({width:n.value.width*o(Ct)*i.value+"px",height:n.value.height*o(Ct)*i.value+"px",borderRadius:n.value.radius*o(Ct)*i.value+"px"})},[u("div",{class:"inner",style:ze({transform:`scale(${i.value})`})},[w(io,{label:n.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:l.value},null,8,["label","elements","images","fields","record"])],4)],4))}},Zs=$e(km,[["__scopeId","data-v-f5ccab83"]]),Cm={class:"pcap"},Sm=["title","onClick"],Mm={key:0,class:"more"},Tm={__name:"SheetPages",props:{template:{type:Object,required:!0},sheet:{type:Object,required:!0},records:{type:Array,required:!0},maxPages:{type:Number,default:8},pickable:{type:Boolean,default:!1},reserve:{type:Number,default:150}},emits:["start"],setup(e,{expose:t,emit:n}){const s=e,l=n,i=Z(null),a=Z(800);let c;Lt(()=>{c=new ResizeObserver(([q])=>{a.value=q.contentRect.width}),c.observe(i.value)}),$t(()=>c?.disconnect());const d=V(()=>s.template.label),p=V(()=>In(s.sheet,d.value)),f=V(()=>Ci(p.value,s.sheet,s.records)),m=V(()=>p.value.paper),x=Z(window.innerHeight),M=()=>{x.value=window.innerHeight};window.addEventListener("resize",M),$t(()=>window.removeEventListener("resize",M));const B=V(()=>Math.min((a.value-8)/(m.value.w*Ct),(x.value-s.reserve)/(m.value.h*Ct),1.1)),N=q=>q+"mm";return t({pages:f,layout:p}),(q,H)=>(y(),_("div",{ref_key:"box",ref:i,class:"pages"},[(y(!0),_(oe,null,be(f.value.slice(0,e.maxPages),(P,A)=>(y(),_("div",{key:A,class:"pwrap"},[u("div",Cm,g(o(ot)("Sheet {i} of {total} · {n} label","Sheet {i} of {total} · {n} labels",P.count,{i:A+1,total:f.value.length})),1),u("div",{class:"page",style:ze({width:m.value.w*o(Ct)*B.value+"px",height:m.value.h*o(Ct)*B.value+"px"})},[u("div",{class:"scaled",style:ze({transform:`scale(${B.value})`,width:N(m.value.w),height:N(m.value.h)})},[(y(!0),_(oe,null,be(P.cells,O=>(y(),_("div",{key:O.index,class:fe(["cell",{used:O.used,blank:!O.used&&O.rec===null,out:O.out,pick:e.pickable&&A===0}]),style:ze({left:N(O.x),top:N(O.y),width:N(d.value.width),height:N(d.value.height),borderRadius:N(d.value.radius)}),title:e.pickable&&A===0?o(r)("Start printing at this cell"):"",onClick:G=>e.pickable&&A===0&&l("start",O.index)},[O.rec!==null?(y(),Te(io,{key:0,label:d.value,elements:e.template.elements,images:e.template.images,fields:e.template.fields,record:e.records[O.rec],cut:d.value.showCut},null,8,["label","elements","images","fields","record","cut"])):j("",!0)],14,Sm))),128))],4)],4)]))),128)),f.value.length>e.maxPages?(y(),_("p",Mm,g(o(ot)("+ {n} sheet not shown, included in the print job.","+ {n} sheets not shown, included in the print job.",f.value.length-e.maxPages)),1)):j("",!0)],512))}},qu=$e(Tm,[["__scopeId","data-v-3f11d0b3"]]),Pm={class:"tablet"},Em={class:"ctxbar"},$m={class:"kind"},Am={class:"ctitle"},Lm={class:"ccount"},Rm={class:"body"},zm={class:"choose"},Im={class:"tabs",role:"tablist"},Dm=["aria-selected","onClick"],Om={key:0,class:"models"},Nm={key:0,class:"gtitle"},Bm={key:0,class:"muted"},Fm=["onClick"],Vm={class:"mthumb"},qm={class:"mtxt"},jm={class:"mname"},Um={class:"msub"},Hm={class:"radio","aria-hidden":"true"},Km={key:1,class:"empty"},Wm={key:1,class:"file"},Gm={key:0,class:"err"},Qm={class:"mthumb"},Jm={class:"mtxt"},Xm={class:"mname"},Ym={class:"msub"},Zm={key:2,class:"fbtns"},eh={key:2,class:"settings"},th={class:"set"},nh={class:"slabel"},sh={class:"stepper"},lh=["disabled","aria-label"],oh=["disabled","aria-label"],ih={key:0,class:"set"},rh={class:"slabel"},ah={class:"seg"},uh=["onClick"],ch=["aria-checked"],dh={class:"slabel"},fh={key:1,class:"set"},ph={class:"slabel"},mh={class:"stepper"},hh=["disabled","aria-label"],gh=["disabled","aria-label"],vh={key:2,class:"hint"},bh={class:"preview"},yh={key:0,class:"err"},wh={class:"grow"},_h={key:1,class:"err"},xh={class:"grow"},kh=["href"],Ch={class:"pinfo"},Sh={key:3,class:"empty big"},Mh={class:"action"},Th={key:0,class:"summary"},Ph=["disabled"],Eh=["disabled"],Ir="labelstudio.print.last",$h={__name:"TabletScreen",setup(e){const t=[{id:"shared",icon:"users",label:r("Shared")},{id:"personal",icon:"user",label:r("My templates")},{id:"file",icon:"fileUp",label:r("File")}],n=Z("shared"),s=Z(null),l=Z(null),i=Z(!1),a=V(()=>(i.value?l.value:tt(s.value)?.template)||null),c=V(()=>i.value?"file":tt(s.value)?.scope),{ctx:d,recs:p,shownCount:f,copies:m,started:x,start:M,paper:B,blockedUrl:N,sheet:q,layout:H,totalPages:P,total:A,busy:O,run:G,canCancel:k,cancel:v,cancelling:C,goBack:T,nLabels:F,nSheets:X,nRecords:Q}=Vu({template:a,entry:V(()=>i.value?null:tt(s.value)),fromFile:i,device:"tablet",resetCopies:!1,failMessage:r("PDF generation failed"),where:"TabletScreen.makePdf"}),se=V(()=>n.value==="shared"?[...Ge.hasGroup||kt("region").length?[{id:"region",title:Ge.groupTitle,items:kt("region")}]:[],{id:"national",title:Ge.wording.all,items:kt("national")}]:[{id:"personal",title:"",items:kt("personal")}]);function we(Ee){s.value=Ee,i.value=!1,localStorage.setItem(Ir,Ee)}function Ie(){const ue=[Ve.templateId,localStorage.getItem(Ir)].find(le=>le&&tt(le))||kt("region")[0]?.id||kt("national")[0]?.id||Ke.items[0]?.id;ue&&(s.value=ue,tt(ue)?.scope==="personal"&&(n.value="personal"))}Lt(()=>{Ke.ready&&Ie()}),st(()=>Ke.ready,Ee=>{Ee&&!s.value&&Ie()});const ke=Ee=>r("{w} × {h} mm · {n} per {paper} sheet",{w:Je(Ee.label.width,1),h:Je(Ee.label.height,1),n:In(Ee.sheet,Ee.label).perPage,paper:Ee.sheet.paper}),Pe=Z(null),he=Z("");async function De(Ee){const ue=Ee.target.files?.[0];if(Ee.target.value="",he.value="",!!ue)try{l.value=await vi(ue)}catch(le){l.value=null,he.value=le.message}}function Ye(){i.value=!0}async function ct(){let Ee;try{Ee=await vu(l.value)}catch(ue){yt(ue,r("The template could not be saved."),"TabletScreen.saveFile");return}qe(r("“{name}” saved to My templates",{name:Ee.name})),l.value=null,n.value="personal",we(Ee.id)}const je=V(()=>a.value?.sheet.allowPaperChange?Si.filter(Ee=>In({...a.value.sheet,paper:Ee.id},a.value.label).perPage>0):[]),ge=Ee=>Math.min(Math.max(0,Ee),Math.max(0,(H.value?.perPage||1)-1)),Rt=()=>G(!1);return(Ee,ue)=>(y(),_("div",Pm,[u("header",Em,[u("button",{class:"back",type:"button",onClick:ue[0]||(ue[0]=(...le)=>o(T)&&o(T)(...le))},[w(z,{name:"arrowLeft",size:20}),u("span",null,g(o(d).back),1)]),u("span",$m,[w(z,{name:o(d).kind==="set"?"layers":"search",size:14},null,8,["name"]),J(g(o(d).kindLabel),1)]),u("span",Am,g(o(d).title),1),u("span",Lm,g(o(Q)(o(f))),1)]),u("div",Rm,[u("section",zm,[u("h1",null,g(o(r)("Labels to generate")),1),u("div",Im,[(y(),_(oe,null,be(t,le=>u("button",{key:le.id,type:"button",role:"tab","aria-selected":n.value===le.id,class:fe({on:n.value===le.id}),onClick:ve=>n.value=le.id},[w(z,{name:le.icon,size:20},null,8,["name"]),J(g(le.label),1)],10,Dm)),64))]),n.value!=="file"?(y(),_("div",Om,[(y(!0),_(oe,null,be(se.value,le=>(y(),_(oe,{key:le.id},[le.title?(y(),_("div",Nm,[w(z,{name:o(Xn)[le.id].icon,size:15},null,8,["name"]),J(g(le.title),1),le.id==="region"&&o(Ge).groupCode?(y(),_("span",Bm," · "+g(o(Ge).groupCode),1)):j("",!0)])):j("",!0),(y(!0),_(oe,null,be(le.items,ve=>(y(),_("button",{key:ve.id,type:"button",class:fe(["model",{sel:!i.value&&ve.id===s.value}]),onClick:vt=>we(ve.id)},[u("span",Vm,[w(Zs,{template:ve.template,record:o(p)[0],"max-w":112,"max-h":64},null,8,["template","record"])]),u("span",qm,[u("span",jm,g(ve.name),1),u("span",Um,g(ke(ve.template)),1)]),u("span",Hm,[!i.value&&ve.id===s.value?(y(),Te(z,{key:0,name:"check",size:18,stroke:2.5})):j("",!0)])],10,Fm))),128)),le.items.length?j("",!0):(y(),_("p",Km,g(le.id==="personal"?o(r)("No personal template on this tablet."):o(r)("No template.")),1))],64))),128))])):(y(),_("div",Wm,[u("button",{type:"button",class:"pick-file",onClick:ue[1]||(ue[1]=le=>Pe.value.click())},[w(z,{name:"fileUp",size:24}),u("span",null,[u("strong",null,g(o(r)("Choose a template file")),1),u("small",null,g(o(r)(".json file exported from the editor on a computer")),1)])]),u("input",{ref_key:"fileInput",ref:Pe,type:"file",accept:".json,application/json",hidden:"",onChange:De},null,544),he.value?(y(),_("div",Gm,[w(z,{name:"warning",size:18}),J(g(he.value),1)])):j("",!0),l.value?(y(),_("div",{key:1,class:fe(["fcard",{sel:i.value}])},[u("span",Qm,[w(Zs,{template:l.value,record:o(p)[0],"max-w":112,"max-h":64},null,8,["template","record"])]),u("span",Jm,[u("span",Xm,g(l.value.name),1),u("span",Ym,g(ke(l.value)),1)])],2)):j("",!0),l.value?(y(),_("div",Zm,[u("button",{type:"button",class:"tbtn primary",onClick:Ye},[w(z,{name:"check",size:18}),J(g(o(r)("Use")),1)]),u("button",{type:"button",class:"tbtn",onClick:ct},[w(z,{name:"save",size:18}),J(g(o(r)("Save to My templates")),1)])])):j("",!0)])),a.value?(y(),_("div",eh,[u("div",th,[u("span",nh,g(o(r)("Copies per record")),1),u("div",sh,[u("button",{type:"button",disabled:o(m)<=1,"aria-label":o(r)("Fewer copies"),onClick:ue[2]||(ue[2]=le=>m.value--)},[w(z,{name:"minus",size:22})],8,lh),u("output",null,g(o(m)),1),u("button",{type:"button",disabled:o(m)>=99,"aria-label":o(r)("More copies"),onClick:ue[3]||(ue[3]=le=>m.value++)},[w(z,{name:"plus",size:22})],8,oh)])]),je.value.length>1?(y(),_("div",ih,[u("span",rh,g(o(r)("Paper")),1),u("div",ah,[(y(!0),_(oe,null,be(je.value,le=>(y(),_("button",{key:le.id,type:"button",class:fe({on:o(q).paper===le.id}),onClick:ve=>B.value=le.id},g(le.id),11,uh))),128))])])):j("",!0),u("button",{type:"button",class:fe(["toggle",{on:o(x)}]),role:"switch","aria-checked":o(x),onClick:ue[4]||(ue[4]=le=>x.value=!o(x))},[u("span",dh,g(o(r)("Sheet already partly used")),1),ue[11]||(ue[11]=u("span",{class:"track"},[u("span",{class:"knob"})],-1))],10,ch),o(x)?(y(),_("div",fh,[u("span",ph,g(o(r)("First free cell")),1),u("div",mh,[u("button",{type:"button",disabled:o(M)<=0,"aria-label":o(r)("Previous cell"),onClick:ue[5]||(ue[5]=le=>M.value=ge(o(M)-1))},[w(z,{name:"minus",size:22})],8,hh),u("output",null,g(o(M)+1),1),u("button",{type:"button",disabled:o(M)>=o(H).perPage-1,"aria-label":o(r)("Next cell"),onClick:ue[6]||(ue[6]=le=>M.value=ge(o(M)+1))},[w(z,{name:"plus",size:22})],8,gh)])])):j("",!0),o(x)?(y(),_("p",vh,g(o(r)("You can also tap the cell in the preview.")),1)):j("",!0)])):j("",!0)]),u("section",bh,[o(re).recordsError?(y(),_("div",yh,[w(z,{name:"warning",size:18}),u("span",wh,g(o(r)("The records could not be read: {message}",{message:o(re).recordsError.message})),1),u("button",{type:"button",class:"tbtn",onClick:ue[7]||(ue[7]=le=>o(yi)(a.value))},g(o(r)("Retry")),1)])):j("",!0),o(N)?(y(),_("div",_h,[w(z,{name:"warning",size:18}),u("span",xh,[J(g(o(r)("The browser blocked the new tab."))+" ",1),u("a",{href:o(N),target:"_blank",rel:"noopener",onClick:ue[8]||(ue[8]=le=>N.value=null)},g(o(r)("Open the PDF")),9,kh)])])):j("",!0),a.value?(y(),_(oe,{key:2},[u("div",Ch,[u("strong",null,g(a.value.name),1),u("span",{class:fe(["badge","b-"+c.value])},g(o(Xn)[c.value]?.badge),3)]),w(qu,{template:a.value,sheet:o(q),records:o(p),"max-pages":3,reserve:260,pickable:o(x),onStart:ue[9]||(ue[9]=le=>M.value=le)},null,8,["template","sheet","records","pickable"])],64)):(y(),_("p",Sh,g(o(r)("Choose a template.")),1))])]),u("footer",Mh,[a.value?(y(),_("span",Th,[u("strong",null,g(o(F)(o(A))),1),J(" · "+g(o(X)(o(P)))+" "+g(o(q).paper),1)])):j("",!0),o(k)?(y(),_("button",{key:1,type:"button",class:"tbtn cancel",disabled:o(C),onClick:ue[10]||(ue[10]=(...le)=>o(v)&&o(v)(...le))},[w(z,{name:"close",size:20}),J(g(o(C)?o(r)("Cancelling…"):o(r)("Cancel")),1)],8,Ph)):j("",!0),u("button",{type:"button",class:"generate",disabled:!a.value||!o(A)||!!o(O)||o(re).loading||!!o(re).recordsError,onClick:Rt},[w(z,{name:"download",size:24}),J(g(o(O)?o(r)("Generating…"):o(r)("Generate the PDF")),1)],8,Eh)])]))}},Ah=$e($h,[["__scopeId","data-v-3fbe1ec9"]]),Lh=["aria-label"],Rh=["title"],zh={class:"mbody scroll"},Ih={key:0},Dh={__name:"Modal",props:{title:String,wide:Boolean},emits:["close"],setup(e,{emit:t}){const n=t,s=l=>{l.key==="Escape"&&(l.stopPropagation(),n("close"))};return Lt(()=>window.addEventListener("keydown",s,!0)),$t(()=>window.removeEventListener("keydown",s,!0)),(l,i)=>(y(),Te(Jc,{to:"body"},[u("div",{class:"backdrop",onPointerdown:i[1]||(i[1]=wt(a=>n("close"),["self"]))},[u("div",{class:fe(["modal",{wide:e.wide}]),role:"dialog","aria-label":e.title},[u("header",null,[u("h2",null,g(e.title),1),u("button",{class:"icon-btn",title:o(r)("Close (Esc)"),onClick:i[0]||(i[0]=a=>n("close"))},[w(z,{name:"x"})],8,Rh)]),u("div",zh,[us(l.$slots,"default",{},void 0)]),l.$slots.footer?(y(),_("footer",Ih,[us(l.$slots,"footer",{},void 0)])):j("",!0)],10,Lh)],32)]))}},Fl=$e(Dh,[["__scopeId","data-v-49ea4651"]]),Oh={class:"form"},Nh={class:"fl"},Bh={class:"fl"},Fh={class:"dests"},Vh=["value"],qh={class:"dico"},jh={class:"dtxt"},Uh={class:"fl",for:"ls-save-group"},Hh=["value"],Kh={key:1,class:"hint"},Wh=["disabled"],Gh={__name:"SaveDialog",props:{name:{type:String,default:""},title:{type:String,default:r("Save template")}},emits:["save","close"],setup(e,{emit:t}){const n=e,s=t,l=Z(n.name),i=Z("personal"),a=Z(Ge.myGroups[0]?.id??null),c=V(()=>[{id:"personal",icon:"user",label:r("My templates"),hint:r("Visible only to you")},...wn("national")?[...Ge.hasGroup?[{id:"region",icon:"pin",label:r("Shared · {scope}",{scope:Ge.wording.group}),hint:Ge.groupDetail}]:[],{id:"national",icon:"globe",label:r("Shared · {scope}",{scope:Ge.wording.all}),hint:Ge.wording.allHint}]:[]]);function d(){l.value.trim()&&s("save",{name:l.value.trim(),scope:i.value,groupId:i.value==="region"?a.value:null})}return(p,f)=>(y(),Te(Fl,{title:e.title,onClose:f[4]||(f[4]=m=>s("close"))},{footer:_e(()=>[u("button",{class:"btn ghost",onClick:f[3]||(f[3]=m=>s("close"))},g(o(r)("Cancel")),1),u("button",{class:"btn primary",disabled:!l.value.trim(),onClick:d},[w(z,{name:"save",size:15}),J(g(o(r)("Save")),1)],8,Wh)]),default:_e(()=>[u("div",Oh,[u("label",Nh,g(o(r)("Template name")),1),Me(u("input",{"onUpdate:modelValue":f[0]||(f[0]=m=>l.value=m),class:"input big",autofocus:"",spellcheck:"false",onKeydown:Ot(d,["enter"])},null,544),[[At,l.value]]),u("label",Bh,g(o(r)("Save to")),1),u("div",Fh,[(y(!0),_(oe,null,be(c.value,m=>(y(),_("label",{key:m.id,class:fe(["dest",{on:i.value===m.id}])},[Me(u("input",{"onUpdate:modelValue":f[1]||(f[1]=x=>i.value=x),type:"radio",name:"dest",value:m.id},null,8,Vh),[[Ms,i.value]]),u("span",qh,[w(z,{name:m.icon,size:16},null,8,["name"])]),u("span",jh,[u("strong",null,g(m.label),1),u("span",null,g(m.hint),1)])],2))),128))]),i.value==="region"&&o(Ge).myGroups.length>1?(y(),_(oe,{key:0},[u("label",Uh,g(o(r)("Group")),1),Me(u("select",{id:"ls-save-group","onUpdate:modelValue":f[2]||(f[2]=m=>a.value=m),class:"input"},[(y(!0),_(oe,null,be(o(Ge).myGroups,m=>(y(),_("option",{key:m.id,value:m.id},g(m.name)+g(m.code?` (${m.code})`:""),9,Hh))),128))],512),[[nn,a.value]])],64)):j("",!0),o(wn)("national")?j("",!0):(y(),_("p",Kh,[w(z,{name:"info",size:12,style:{display:"inline","vertical-align":"-2px"}}),J(" "+g(o(r)("Shared templates ({names}) are managed by administrators.",{names:o(Ge).sharedNames})),1)]))])]),_:1},8,["title"]))}},Qh=$e(Gh,[["__scopeId","data-v-21dea401"]]),Jh={class:"picker"},Xh={class:"tabs",role:"tablist"},Yh=["aria-selected","onClick"],Zh={class:"tico"},eg={class:"ttxt"},tg={class:"tlabel"},ng={key:0,class:"tcount"},sg={class:"thint"},lg={key:0,class:"search"},og=["placeholder"],ig={key:0},rg={key:0,class:"muted"},ag={class:"grid"},ug=["onClick","onKeydown"],cg={class:"preview"},dg={class:"meta"},fg={class:"nrow"},pg=["title"],mg={class:"sub"},hg=["title","onClick"],gg=["title","onClick"],vg=["title","onClick"],bg={class:"cplus"},yg={class:"name"},wg={class:"sub"},_g={key:1,class:"empty"},xg={key:0,class:"foot-hint"},kg={key:2,class:"section file"},Cg=["innerHTML"],Sg={key:1,class:"note warn"},Mg={key:2,class:"fpreview"},Tg={class:"fthumb"},Pg={class:"finfo"},Eg={class:"badge b-file"},$g={class:"fname"},Ag={class:"sub"},Lg={class:"fbtns"},Rg={__name:"TemplatePicker",props:{record:{type:Object,default:null},selectedId:{type:String,default:null},initialTab:{type:String,default:"shared"},pickLabel:{type:String,default:r("Choose")},canCreate:{type:Boolean,default:!0}},emits:["pick","create"],setup(e,{emit:t}){const n=e,s=t,l=[{id:"shared",icon:"users",label:r("Shared templates"),hint:r("Defined by administrators, for your group or for the whole institution")},{id:"personal",icon:"user",label:r("My templates"),hint:r("Your personal templates, which you can edit")},{id:"file",icon:"fileUp",label:r("Load a file"),hint:r("A template you received or exported, in .json format")}],i=Z(n.initialTab),a=Z(""),c=C=>{const T=Pn(a.value.trim());return T?C.filter(F=>Pn(F.name).includes(T)):C},d=V(()=>({shared:kt("national").length+kt("region").length,personal:kt("personal").length})),p=V(()=>(i.value==="shared"?d.value.shared:d.value.personal)>6),f=V(()=>i.value==="shared"?[...Ge.hasGroup||kt("region").length?[{id:"region",title:Ge.groupTitle,sub:Ge.groupCode?r("Group {code}",{code:Ge.groupCode}):"",items:c(kt("region"))}]:[],{id:"national",title:Ge.wording.all,sub:Ge.wording.allHint,items:c(kt("national"))}]:i.value==="personal"?[{id:"personal",title:"",items:c(kt("personal"))}]:[]);function m(C){const T=In(C.sheet,C.label),F=C.sheet.paper==="custom"?r("Custom paper"):C.sheet.paper;return{size:`${Je(C.label.width,1)} × ${Je(C.label.height,1)} mm`,paper:C.sheet.orientation==="landscape"?r("{paper} landscape",{paper:F}):F,per:T.perPage}}const x=Z(null);function M(C){x.value={id:C.id,name:C.name}}async function B(){const C=x.value;try{C&&C.name.trim()&&await Rp(C.id,C.name.trim()),x.value=null}catch(T){yt(T,r("The template could not be renamed."),"TemplatePicker.rename")}}async function N(C){try{const T=await mp(C.id);if(!T)return;qe(r("“{name}” added to My templates",{name:T.name})),i.value="personal"}catch(T){yt(T,r("The template could not be duplicated."),"TemplatePicker.duplicate")}}async function q(C){if(confirm(r("Delete the template “{name}”? This cannot be undone.",{name:C.name})))try{await Pu(C.id),qe(r("Template deleted"))}catch(T){yt(T,r("The template could not be deleted."),"TemplatePicker.delete")}}const H=Z(null),P=Z(null),A=Z(""),O=Z(!1);async function G(C){A.value="",P.value=null;try{P.value=await vi(C)}catch(T){A.value=T.message}}function k(C){O.value=!1;const T=C.dataTransfer.files?.[0];T&&G(T)}async function v(){let C;try{C=await vu(P.value)}catch(T){yt(T,r("The template could not be saved."),"TemplatePicker.saveFile");return}qe(r("“{name}” saved to My templates",{name:C.name})),P.value=null,i.value="personal"}return(C,T)=>(y(),_("div",Jh,[u("div",Xh,[(y(),_(oe,null,be(l,F=>u("button",{key:F.id,role:"tab",class:fe(["tab",{on:i.value===F.id}]),"aria-selected":i.value===F.id,onClick:X=>{i.value=F.id,a.value=""}},[u("span",Zh,[w(z,{name:F.icon,size:18},null,8,["name"])]),u("span",eg,[u("span",tg,[J(g(F.label),1),F.id!=="file"?(y(),_("span",ng,g(d.value[F.id]),1)):j("",!0)]),u("span",sg,g(F.hint),1)])],10,Yh)),64))]),p.value?(y(),_("label",lg,[w(z,{name:"search",size:15}),Me(u("input",{"onUpdate:modelValue":T[0]||(T[0]=F=>a.value=F),placeholder:o(r)("Filter templates by name"),spellcheck:"false"},null,8,og),[[At,a.value]])])):j("",!0),i.value!=="file"?(y(),_(oe,{key:1},[(y(!0),_(oe,null,be(f.value,F=>(y(),_("section",{key:F.id,class:"section"},[F.title?(y(),_("h3",ig,[w(z,{name:o(Xn)[F.id].icon,size:15},null,8,["name"]),J(g(F.title),1),F.sub?(y(),_("span",rg," · "+g(F.sub),1)):j("",!0)])):j("",!0),u("div",ag,[(y(!0),_(oe,null,be(F.items,X=>(y(),_("article",{key:X.id,class:fe(["card",{sel:X.id===e.selectedId}]),tabindex:"0",onClick:Q=>s("pick",X.template),onKeydown:Ot(Q=>s("pick",X.template),["enter"])},[u("div",cg,[w(Zs,{template:X.template,record:e.record,"max-w":236,"max-h":128},null,8,["template","record"])]),u("div",dg,[u("div",fg,[u("span",{class:"name",title:X.name},g(X.name),9,pg),u("span",{class:fe(["badge","b-"+X.scope])},g(X.scope==="region"&&o(Ge).myGroups.length>1&&X.group?X.group.name:o(Xn)[X.scope].badge),3)]),u("div",mg,g(o(r)("{size} · {paper} · {per} per sheet",{size:m(X.template).size,paper:m(X.template).paper,per:m(X.template).per})),1)]),u("div",{class:"actions",onClick:T[1]||(T[1]=wt(()=>{},["stop"]))},[u("button",{class:"icon-btn sm",title:o(Xn)[X.scope].shared?o(r)("Duplicate into my templates to adapt it"):o(r)("Duplicate"),onClick:Q=>N(X)},[w(z,{name:"copy",size:14})],8,hg),o(wn)(X.scope)?(y(),_(oe,{key:0},[u("button",{class:"icon-btn sm",title:o(r)("Rename"),onClick:Q=>M(X)},[w(z,{name:"edit",size:14})],8,gg),u("button",{class:"icon-btn sm danger",title:o(r)("Delete"),onClick:Q=>q(X)},[w(z,{name:"trash",size:14})],8,vg)],64)):j("",!0)])],42,ug))),128)),F.id==="personal"&&!a.value&&e.canCreate?(y(),_("button",{key:0,class:"card create",onClick:T[2]||(T[2]=X=>s("create"))},[u("span",bg,[w(z,{name:"plus",size:20})]),u("span",yg,g(o(r)("Create a template")),1),u("span",wg,g(o(r)("Opens the editor with a blank template")),1)])):j("",!0)]),!F.items.length&&(F.id!=="personal"||a.value)?(y(),_("p",_g,g(a.value?o(r)("No template matches this filter."):o(r)("No template in this category yet.")),1)):j("",!0)]))),128)),i.value==="shared"?(y(),_("p",xg,[w(z,{name:"info",size:13}),J(" "+g(o(r)("Shared templates cannot be edited here: duplicate them into “My templates” to adapt them."))+" ",1),o(wn)("national")?(y(),_(oe,{key:0},[J(g(" "+o(r)("Administrator mode is on: you can rename or delete them.")),1)],64)):j("",!0)])):j("",!0)],64)):(y(),_("section",kg,[P.value?j("",!0):(y(),_("div",{key:0,class:fe(["drop",{over:O.value}]),onDragover:T[4]||(T[4]=wt(F=>O.value=!0,["prevent"])),onDragleave:T[5]||(T[5]=F=>O.value=!1),onDrop:wt(k,["prevent"]),onClick:T[6]||(T[6]=F=>H.value.click())},[w(z,{name:"fileUp",size:30,stroke:1.5}),u("strong",null,g(o(r)("Drop a template file here")),1),u("span",{innerHTML:o(r)("or <u>choose a file</u> on your computer (.json)")},null,8,Cg),u("input",{ref_key:"fileInput",ref:H,type:"file",accept:".json,application/json",hidden:"",onChange:T[3]||(T[3]=F=>{G(F.target.files[0]),F.target.value=""})},null,544)],34)),A.value?(y(),_("div",Sg,[w(z,{name:"warning",size:15}),u("span",null,g(A.value),1)])):j("",!0),P.value?(y(),_("div",Mg,[u("div",Tg,[w(Zs,{template:P.value,record:e.record,"max-w":420,"max-h":260},null,8,["template","record"])]),u("div",Pg,[u("span",Eg,g(o(r)("File")),1),u("div",$g,g(P.value.name),1),u("div",Ag,g(o(ot)("{size} · {paper} · {per} per sheet · {n} element","{size} · {paper} · {per} per sheet · {n} elements",P.value.elements.length,{size:m(P.value).size,paper:m(P.value).paper,per:m(P.value).per})),1),u("div",Lg,[u("button",{class:"btn primary",onClick:T[7]||(T[7]=F=>s("pick",P.value))},[w(z,{name:"check",size:15}),J(g(o(r)("{action} this template",{action:e.pickLabel})),1)]),u("button",{class:"btn",onClick:v},[w(z,{name:"save",size:15}),J(g(o(r)("Save to My templates")),1)]),u("button",{class:"btn ghost",onClick:T[8]||(T[8]=F=>P.value=null)},g(o(r)("Choose another file")),1)])])])):j("",!0)])),x.value?(y(),Te(Fl,{key:3,title:o(r)("Rename template"),onClose:T[11]||(T[11]=F=>x.value=null)},{footer:_e(()=>[u("button",{class:"btn ghost",onClick:T[10]||(T[10]=F=>x.value=null)},g(o(r)("Cancel")),1),u("button",{class:"btn primary",onClick:B},g(o(r)("Rename")),1)]),default:_e(()=>[Me(u("input",{"onUpdate:modelValue":T[9]||(T[9]=F=>x.value.name=F),class:"input big",autofocus:"",onKeydown:Ot(B,["enter"])},null,544),[[At,x.value.name]])]),_:1},8,["title"])):j("",!0)]))}},ju=$e(Rg,[["__scopeId","data-v-92cc5953"]]),zg=["title"],Ig={class:"tn"},Dg=["title"],Og={key:0,class:"menu",tabindex:"-1"},Ng={class:"k"},Bg=["disabled"],Fg={key:0,class:"mnote"},Vg={key:0,class:"hint",style:{"margin-top":"8px"}},qg={__name:"TemplateMenu",setup(e,{expose:t}){const n=Z(!1),s=Z(null),l=Z(""),i=Z(null),a=V(()=>S.template),c=V(()=>a.value.scope?Xn[a.value.scope]:null),d=V(()=>ki.value);function p(){n.value=!1}function f(){return!Go.value||confirm(r("The current template has unsaved changes. Continue anyway?"))}const m=C=>C?.code==="CONFLICT";async function x(){p();try{await $p()||(s.value="save")}catch(C){if(m(C)){qe(r("This template was changed by someone else since you opened it. Save your version under another name."),"error"),s.value="saveas";return}yt(C,r("The template could not be saved."),"TemplateMenu.save")}}function M(){p(),s.value="saveas"}async function B({name:C,scope:T,groupId:F}){s.value=null;try{await Ap(C,T,F)}catch(X){yt(X,r("The template could not be saved."),"TemplateMenu.saveAs")}}function N(){p(),l.value=a.value.name,s.value="rename"}async function q(){const C=l.value.trim();if(C)try{await Lp(C),s.value=null}catch(T){m(T)?qe(r("This template was changed by someone else since you opened it: open it again before renaming it."),"error"):yt(T,r("The template could not be renamed."),"TemplateMenu.rename")}}async function H(){p();const C=JSON.parse(JSON.stringify(a.value));C.id=null,C.scope=null,C.name=Js(r("{name} (copy)",{name:a.value.name})),hs(C,{asNew:!0}),s.value="saveas"}async function P(){if(p(),!(!a.value.id||!wn(a.value.scope))&&confirm(r("Permanently delete the template “{name}”?",{name:a.value.name}))){try{await Pu(a.value.id)}catch(C){yt(C,r("The template could not be deleted."),"TemplateMenu.remove");return}qe(r("Template deleted from the library (it stays open, unsaved)"))}}function A(){p(),s.value="open"}function O(C){f()&&(hs(C,{asNew:C.scope==="file"}),s.value=null,qe(r("Template “{name}” opened",{name:C.name})))}async function G(){if(p(),s.value=null,!!f())try{await Tu()}catch(C){yt(C,r("The new template could not be created."),"TemplateMenu.new")}}async function k(C){const T=C.target.files?.[0];if(C.target.value="",!!T)try{const F=await vi(T);f()&&Ip(F)}catch(F){qe(F.message,"error")}}function v(C){(C.ctrlKey||C.metaKey)&&C.key.toLowerCase()==="s"&&(C.preventDefault(),C.shiftKey?M():x())}return t({onKey:v}),(C,T)=>(y(),_("div",{class:"tmenu",onFocusout:T[8]||(T[8]=F=>{F.currentTarget.contains(F.relatedTarget)||(n.value=!1)})},[u("button",{class:fe(["tbtn",{on:n.value}]),title:o(r)("Template: open, save, rename…"),onClick:T[0]||(T[0]=F=>n.value=!n.value)},[w(z,{name:"folder",size:15}),u("span",Ig,g(a.value.name),1),c.value?(y(),_("span",{key:0,class:fe(["sb","b-"+a.value.scope])},g(c.value.badge),3)):j("",!0),o(Go)?(y(),_("span",{key:1,class:"dot",title:o(r)("Unsaved changes")},null,8,Dg)):j("",!0),w(z,{name:"chevronDown",size:13})],10,zg),n.value?(y(),_("div",Og,[u("button",{onClick:x},[w(z,{name:"save",size:15}),J(g(o(r)("Save")),1),T[9]||(T[9]=u("span",{class:"k"},"Ctrl S",-1))]),u("button",{onClick:M},[w(z,{name:"copy",size:15}),J(g(o(r)("Save as…")),1),u("span",Ng,g(o(r)("Shift Ctrl S")),1)]),u("button",{onClick:N},[w(z,{name:"edit",size:15}),J(g(o(r)("Rename…")),1)]),u("button",{onClick:H},[w(z,{name:"copy",size:15}),J(g(o(r)("Duplicate into my templates…")),1)]),u("button",{disabled:!d.value,onClick:P},[w(z,{name:"trash",size:15}),J(g(o(r)("Delete from the library")),1)],8,Bg),T[10]||(T[10]=u("hr",null,null,-1)),u("button",{onClick:A},[w(z,{name:"folder",size:15}),J(g(o(r)("Open a template…")),1)]),u("button",{onClick:G},[w(z,{name:"fileNew",size:15}),J(g(o(r)("New template")),1)]),T[11]||(T[11]=u("hr",null,null,-1)),u("button",{onClick:T[1]||(T[1]=F=>{p(),i.value.click()})},[w(z,{name:"upload",size:15}),J(g(o(r)("Load a JSON file…")),1)]),u("button",{onClick:T[2]||(T[2]=F=>{p(),o(zp)()})},[w(z,{name:"download",size:15}),J(g(o(r)("Export as a JSON file")),1)]),a.value.scope&&!d.value&&a.value.scope!=="file"?(y(),_("p",Fg,g(o(r)("Read-only shared template: “Save” will create a copy in your templates.")),1)):j("",!0)])):j("",!0),u("input",{ref_key:"fileInput",ref:i,type:"file",accept:".json,application/json",hidden:"",onChange:k},null,544),s.value==="save"||s.value==="saveas"?(y(),Te(Qh,{key:1,name:s.value==="save"&&!a.value.id?a.value.name:a.value.scope&&!d.value?o(Js)(a.value.name):a.value.name,title:s.value==="save"?o(r)("Save template"):o(r)("Save as…"),onSave:B,onClose:T[3]||(T[3]=F=>s.value=null)},null,8,["name","title"])):j("",!0),s.value==="rename"?(y(),Te(Fl,{key:2,title:o(r)("Rename template"),onClose:T[6]||(T[6]=F=>s.value=null)},{footer:_e(()=>[u("button",{class:"btn ghost",onClick:T[5]||(T[5]=F=>s.value=null)},g(o(r)("Cancel")),1),u("button",{class:"btn primary",onClick:q},g(o(r)("Rename")),1)]),default:_e(()=>[Me(u("input",{"onUpdate:modelValue":T[4]||(T[4]=F=>l.value=F),class:"input",style:{height:"34px","font-size":"13px"},autofocus:"",onKeydown:Ot(q,["enter"])},null,544),[[At,l.value]]),a.value.scope&&!d.value?(y(),_("p",Vg,g(o(r)("This shared template cannot be edited: the new name will apply to your copy when you save.")),1)):j("",!0)]),_:1},8,["title"])):j("",!0),s.value==="open"?(y(),Te(Fl,{key:3,title:o(r)("Open a template"),wide:"",onClose:T[7]||(T[7]=F=>s.value=null)},{default:_e(()=>[w(ju,{record:o(Ue)[0],"selected-id":a.value.id,"pick-label":o(r)("Open"),onPick:O,onCreate:G},null,8,["record","selected-id","pick-label"])]),_:1},8,["title"])):j("",!0)],32))}},jg=$e(qg,[["__scopeId","data-v-221459db"]]),Ug=["title"],Hg=["checked"],Kg={class:"txt"},Wg={__name:"Check",props:{modelValue:Boolean,label:String,title:String},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(y(),_("label",{class:"check",title:e.title},[u("input",{type:"checkbox",checked:e.modelValue,onChange:l[0]||(l[0]=i=>n("update:modelValue",i.target.checked))},null,40,Hg),l[1]||(l[1]=u("span",{class:"track"},[u("span",{class:"thumb"})],-1)),u("span",Kg,[us(s.$slots,"default",{},()=>[J(g(e.label),1)])])],8,Ug))}},bn=$e(Wg,[["__scopeId","data-v-7394cc48"]]),Gg=["aria-checked","title","onClick"],Qg={key:1},Jg={__name:"Segmented",props:{modelValue:{type:[String,Number,Boolean],default:null},options:{type:Array,required:!0},iconOnly:{type:Boolean,default:!1},stretch:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=t;return(s,l)=>(y(),_("div",{class:fe(["seg",{stretch:e.stretch}]),role:"radiogroup"},[(y(!0),_(oe,null,be(e.options,i=>(y(),_("button",{key:String(i.value),type:"button",role:"radio","aria-checked":e.modelValue===i.value,class:fe({on:e.modelValue===i.value}),title:i.title||i.label,onClick:a=>n("update:modelValue",i.value)},[i.icon?(y(),Te(z,{key:0,name:i.icon,size:15},null,8,["name"])):j("",!0),i.label&&!e.iconOnly?(y(),_("span",Qg,g(i.label),1)):j("",!0)],10,Gg))),128))],2))}},jt=$e(Jg,[["__scopeId","data-v-2f45b723"]]),Xg=["title"],Yg={key:0,class:"adm"},Zg={key:0,class:"pop",tabindex:"-1"},ev={class:"ph"},tv={class:"row2"},nv={class:"hint"},sv={__name:"DemoMenu",setup(e){const t=Z(!1),n=[{value:"set",label:r("Set")},{value:"search",label:r("Search")}];return(s,l)=>o(ae)?j("",!0):(y(),_("div",{key:0,class:"demo",onFocusout:l[2]||(l[2]=i=>{i.currentTarget.contains(i.relatedTarget)||(t.value=!1)})},[u("button",{class:fe(["dbtn",{on:t.value,admin:o(Ts).admin}]),title:o(r)("Demo settings"),onClick:l[0]||(l[0]=i=>t.value=!t.value)},[w(z,{name:"flask",size:14}),J(g(o(r)("Demo")),1),o(Ts).admin?(y(),_("span",Yg,g(o(r)("admin")),1)):j("",!0)],10,Xg),t.value?(y(),_("div",Zg,[u("div",ev,g(o(r)("Simulation (demo)")),1),u("div",tv,[u("span",null,g(o(r)("Coming from")),1),w(jt,{"model-value":o(rl).from,options:n,"onUpdate:modelValue":o(dm)},null,8,["model-value","onUpdate:modelValue"])]),w(bn,{modelValue:o(Ts).admin,"onUpdate:modelValue":l[1]||(l[1]=i=>o(Ts).admin=i)},{default:_e(()=>[J(g(o(r)("I am an administrator")),1)]),_:1},8,["modelValue"]),u("p",nv,g(o(r)("The administrator can save, rename or delete shared templates (region, national).")),1)])):j("",!0)],32))}},Uu=$e(sv,[["__scopeId","data-v-c73e50b0"]]),lv={class:"toolbar"},ov=["title"],iv={key:1,class:"sep"},rv={class:"screens"},av=["title"],uv=["title"],cv=["title"],dv=["title"],fv=["value"],pv=["title"],mv=["disabled","title"],hv=["disabled","title"],gv=["title"],vv=["title"],bv={__name:"Toolbar",setup(e,{expose:t}){const n=Z(null),s=V(()=>ae?re.ids.length?r("Record from the selection used for the preview (the first 20)"):r("Record from the database used for the preview (the first 10)"):r("Sample record used for the preview")),l=V(()=>re.ready&&re.back&&re.back!==r("Close")?re.back:r("Back"));function i(){ol()}t({onKey:f=>n.value?.onKey(f)});const a=[{value:"label",label:r("Label"),icon:"label",title:r("Edit the label")},{value:"sheet",label:r("Sheet"),icon:"sheet",title:r("Preview of the full sheet")}],c=[{value:"filled",label:r("Filled preview"),icon:"eye",title:r("Show sample values")},{value:"fields",label:r("Fields"),icon:"braces",title:r("Show field names")}];function d(f){S.ui.view=f,f==="sheet"?S.ui.panelTab="sheet":S.ui.panelTab=S.ui.selected.length?"element":"label"}function p(f){const m=Ue.length;S.ui.record=(S.ui.record+f+m)%m}return(f,m)=>(y(),_("header",lv,[o(ae)?(y(),_("button",{key:0,class:"back",type:"button",title:l.value,onClick:i},[w(z,{name:"arrowLeft",size:15}),J(g(l.value),1)],8,ov)):j("",!0),o(ae)?(y(),_("span",iv)):j("",!0),m[9]||(m[9]=Vd('<div class="brand" data-v-8ae1087b><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" data-v-8ae1087b><rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" data-v-8ae1087b></rect><path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" data-v-8ae1087b></path></svg><span class="bname" data-v-8ae1087b>labelStudio</span></div>',1)),u("nav",rv,[u("button",{class:"scr on",title:o(r)("Template editor")},g(o(r)("Editor")),9,av),u("button",{class:"scr",title:o(r)("Print labels from a selection"),onClick:m[0]||(m[0]=x=>o(en)("print"))},g(o(r)("Print labels")),9,uv)]),m[10]||(m[10]=u("span",{class:"sep"},null,-1)),w(jg,{ref_key:"menu",ref:n},null,512),m[11]||(m[11]=u("span",{class:"sep"},null,-1)),w(jt,{"model-value":o(S).ui.view,options:a,"onUpdate:modelValue":d},null,8,["model-value"]),w(jt,{modelValue:o(S).ui.mode,"onUpdate:modelValue":m[1]||(m[1]=x=>o(S).ui.mode=x),options:c},null,8,["modelValue"]),u("div",{class:"recnav",title:s.value},[u("button",{class:"icon-btn sm",title:o(r)("Previous record"),onClick:m[2]||(m[2]=x=>p(-1))},[w(z,{name:"chevronLeft",size:14})],8,dv),Me(u("select",{"onUpdate:modelValue":m[3]||(m[3]=x=>o(S).ui.record=x),class:"recsel"},[(y(!0),_(oe,null,be(o(Ue),(x,M)=>(y(),_("option",{key:M,value:M},g(o(ae)?o(r)("Record {i}/{n} · {title}",{i:M+1,n:o(Ue).length,title:o(Il)(x)}):o(r)("Sample {i}/{n} · {title}",{i:M+1,n:o(Ue).length,title:o(Il)(x)})),9,fv))),128))],512),[[nn,o(S).ui.record,void 0,{number:!0}]]),u("button",{class:"icon-btn sm",title:o(r)("Next record"),onClick:m[4]||(m[4]=x=>p(1))},[w(z,{name:"chevronRight",size:14})],8,pv)],8,cv),m[12]||(m[12]=u("span",{class:"sep"},null,-1)),u("button",{class:"icon-btn",disabled:!o(Ol).canUndo,title:o(r)("Undo (Ctrl Z)"),onClick:m[5]||(m[5]=(...x)=>o(Wo)&&o(Wo)(...x))},[w(z,{name:"undo"})],8,mv),u("button",{class:"icon-btn",disabled:!o(Ol).canRedo,title:o(r)("Redo (Shift Ctrl Z)"),onClick:m[6]||(m[6]=(...x)=>o(Nl)&&o(Nl)(...x))},[w(z,{name:"redo"})],8,hv),m[13]||(m[13]=u("span",{class:"spacer"},null,-1)),w(Uu),u("button",{class:"btn",title:o(r)("Print a test sheet with the sample records (Ctrl P)"),onClick:m[7]||(m[7]=(...x)=>o(Ys)&&o(Ys)(...x))},[w(z,{name:"print",size:15}),J(g(o(r)("Test sheet")),1)],8,gv),u("button",{class:fe(["icon-btn",{on:o(S).ui.panelOpen}]),title:o(r)("Show / hide properties"),onClick:m[8]||(m[8]=x=>o(S).ui.panelOpen=!o(S).ui.panelOpen)},[w(z,{name:"panel"})],10,vv)]))}},yv=$e(bv,[["__scopeId","data-v-8ae1087b"]]),wv={class:"palette"},_v={class:"head"},xv={class:"title"},kv={class:"count"},Cv=["title"],Sv={class:"search"},Mv=["placeholder"],Tv=["title"],Pv={class:"list scroll"},Ev={key:0,class:"cstate"},$v={key:1,class:"cstate err"},Av=["onClick"],Lv={class:"gname"},Rv={class:"gcount"},zv={class:"fields"},Iv=["title","onDragstart","onDblclick","onKeydown"],Dv={class:"ficon"},Ov={class:"ftext"},Nv={class:"flabel"},Bv={class:"fltxt"},Fv=["aria-label","data-tip"],Vv={class:"fsample"},qv={class:"grip"},jv={key:2,class:"none"},Uv={class:"images"},Hv={class:"dzh"},Kv={key:0,class:"dzerr"},Wv={key:1,class:"thumbs"},Gv=["title","onDragstart","onDblclick"],Qv=["src"],Jv={class:"tn"},Xv=["title","onClick"],Yv={class:"foot"},Zv={__name:"FieldPalette",setup(e){const t=Z(""),n=Z(!1),s=Z(""),l=Z(null),i=it({}),a=V(()=>Ue[S.ui.record]||Ue[0]),c={text:"text",date:"calendar",free:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect"},d=V(()=>new Set(S.template.elements.map(k=>k.source).filter(Boolean)));function p(k){const v=k.kind||"text";return v==="line"?r("Horizontal or vertical line"):v==="rect"?r("Frame, coloured background"):v==="barcode"||v==="qr"?"":Xf(k.key,a.value)}const f=V(()=>{const k=Pn(t.value.trim());return kl.value.map(v=>({...v,fields:v.fields.filter(C=>!k||Pn(C.label).includes(k)||Pn(p(C)).includes(k)||Pn(C.key).includes(k))})).filter(v=>v.fields.length)}),m=V(()=>f.value.reduce((k,v)=>k+v.fields.length,0)),x=k=>!!t.value.trim()||!i[k.id];async function M(k){s.value="";for(const v of k){const C=/\.jpe?g$/i.test(v.name);if(v.type!=="image/jpeg"||!C){s.value=r("“{name}”: only the JPEG format is accepted.",{name:v.name});continue}if(v.size>Yp){s.value=r("“{name}” is {kb} KB: the maximum is 200 KB.",{name:v.name,kb:Math.round(v.size/1024)});continue}const T=new Uint8Array(await v.slice(0,3).arrayBuffer());if(T[0]!==255||T[1]!==216||T[2]!==255){s.value=r("“{name}” is not a real JPEG file.",{name:v.name});continue}const F=await new Promise((Q,se)=>{const we=new FileReader;we.onload=()=>Q(we.result),we.onerror=se,we.readAsDataURL(v)}),X=await new Promise(Q=>{const se=new Image;se.onload=()=>Q({width:se.naturalWidth,height:se.naturalHeight}),se.onerror=()=>Q(null),se.src=F});if(!X){s.value=r("“{name}” cannot be read.",{name:v.name});continue}Zp({name:v.name,src:F,...X})}}function B(k){M(k).catch(v=>yt(v,r("The image could not be added."),"FieldPalette.importFiles"))}function N(k){n.value=!1,B([...k.dataTransfer.files||[]])}function q(k){B([...k.target.files||[]]),k.target.value=""}function H(k,v){S.ui.mode="fields",v.dataTransfer.setData("text/x-image",k.id),v.dataTransfer.effectAllowed="copy"}function P(k){Nu(k.id)}function A(k,v){S.ui.mode="fields",v.dataTransfer.setData("text/x-field",k.key),v.dataTransfer.setData("text/plain",k.label),v.dataTransfer.effectAllowed="copy"}function O(k){S.ui.mode="fields",S.ui.view!=="label"&&(S.ui.view="label"),Ou(k.key)}function G(){const k=kl.value.some(v=>!i[v.id]);kl.value.forEach(v=>{i[v.id]=k})}return(k,v)=>(y(),_("aside",wv,[u("div",_v,[u("div",xv,[u("span",null,g(o(r)("Fields")),1),u("span",kv,g(m.value),1),v[8]||(v[8]=u("span",{class:"spacer"},null,-1)),u("button",{class:"icon-btn sm",title:o(r)("Collapse / expand all"),onClick:G},[w(z,{name:"layers",size:14})],8,Cv)]),u("label",Sv,[w(z,{name:"search",size:14}),Me(u("input",{"onUpdate:modelValue":v[0]||(v[0]=C=>t.value=C),placeholder:o(r)("Search for a field or a value"),spellcheck:"false",onKeydown:v[1]||(v[1]=Ot(C=>t.value="",["esc"]))},null,40,Mv),[[At,t.value]]),t.value?(y(),_("button",{key:0,class:"icon-btn sm",title:o(r)("Clear"),onClick:v[2]||(v[2]=C=>t.value="")},[w(z,{name:"x",size:12})],8,Tv)):j("",!0)])]),u("div",Pv,[o(Xe).loading?(y(),_("div",Ev,g(o(r)("Loading the fields…")),1)):o(Xe).error?(y(),_("div",$v,[w(z,{name:"warning",size:13}),u("span",null,[J(g(o(r)("The fields could not be loaded: {message}",{message:o(Xe).error.message}))+" ",1),u("button",{class:"link-btn",onClick:v[3]||(v[3]=(...C)=>o(Cr)&&o(Cr)(...C))},g(o(r)("Retry")),1)])])):j("",!0),(y(!0),_(oe,null,be(f.value,C=>(y(),_("div",{key:C.id,class:"group"},[u("button",{class:"ghead",onClick:T=>i[C.id]=!i[C.id]},[w(z,{name:x(C)?"chevronDown":"chevronRight",size:12,stroke:2.2,class:"chev"},null,8,["name"]),w(z,{name:C.icon,size:14,class:"gicon"},null,8,["name"]),u("span",Lv,g(C.label),1),u("span",Rv,g(C.fields.length),1)],8,Av),Me(u("ul",zv,[(y(!0),_(oe,null,be(C.fields,T=>(y(),_("li",{key:T.key,class:"field",draggable:"true",tabindex:"0",title:o(r)("Drag onto the label — double-click or Enter to add at the centre"),onDragstart:F=>A(T,F),onDblclick:F=>O(T),onKeydown:Ot(F=>O(T),["enter"])},[u("span",Dv,[w(z,{name:c[T.kind||"text"],size:13},null,8,["name"])]),u("span",Ov,[u("span",Nv,[u("span",Bv,g(T.label),1),d.value.has(T.key)?(y(),_("span",{key:0,class:"used","aria-label":o(r)("Field already on the label"),"data-tip":o(r)("Field already on the label")},null,8,Fv)):j("",!0)]),u("span",Vv,g(p(T)||"—"),1)]),u("span",qv,[w(z,{name:"grip",size:14,stroke:2.6})])],40,Iv))),128))],512),[[Zl,x(C)]])]))),128)),f.value.length?j("",!0):(y(),_("div",jv,g(o(r)("No field matches “{q}”.",{q:t.value})),1))]),u("div",Uv,[u("div",{class:fe(["dz",{over:n.value}]),role:"button",tabindex:"0",onDragover:v[4]||(v[4]=wt(C=>n.value=C.dataTransfer.types.includes("Files"),["prevent"])),onDragleave:v[5]||(v[5]=C=>n.value=!1),onDrop:wt(N,["prevent"]),onClick:v[6]||(v[6]=C=>l.value.click()),onKeydown:v[7]||(v[7]=Ot(C=>l.value.click(),["enter"]))},[w(z,{name:"image",size:18}),u("span",null,[u("strong",null,g(o(r)("Drop an image")),1),v[9]||(v[9]=u("br",null,null,-1)),u("span",Hv,g(o(r)("JPEG only, 200 KB maximum")),1)]),u("input",{ref_key:"fileInput",ref:l,type:"file",accept:".jpg,.jpeg,image/jpeg",multiple:"",hidden:"",onChange:q},null,544)],34),s.value?(y(),_("p",Kv,g(s.value),1)):j("",!0),o(S).template.images&&o(S).template.images.length?(y(),_("ul",Wv,[(y(!0),_(oe,null,be(o(S).template.images,C=>(y(),_("li",{key:C.id,draggable:"true",title:o(r)("{name} — drag onto the label",{name:C.name}),onDragstart:T=>H(C,T),onDblclick:T=>P(C)},[u("img",{src:C.src,alt:""},null,8,Qv),u("span",Jv,g(C.name),1),u("button",{class:"icon-btn sm",title:o(r)("Remove the image (and its occurrences on the label)"),onClick:wt(T=>o(em)(C.id),["stop"])},[w(z,{name:"x",size:12})],8,Xv)],40,Gv))),128))])):j("",!0)]),u("div",Yv,[w(z,{name:"info",size:13}),u("span",null,g(o(r)("Drag a field onto the label, or double-click to add it at the centre.")),1)])]))}},e1=$e(Zv,[["__scopeId","data-v-fd6058a7"]]),Hu=.1,Ku=8,Wu=[.1,.125,.167,.25,.333,.5,.667,.75,1,1.25,1.5,2,2.5,3,4,5,6,8];function t1(e,t,n=Wu){return(t>0?n.find(l=>l>e+.001):[...n].reverse().find(l=>l<e-.001))??e}function n1(e){return Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0022))}function s1(e,t,n){const s=Math.min((e.w-n.x)/(t.w*Ct),(e.h-n.y)/(t.h*Ct));return Math.round(fs(s,Hu,Ku)*100)/100}function Gu(e){function t(m,x,M){const B=e.viewport.value;if(!B)return;const N=B.getBoundingClientRect(),q=(x??N.left+N.width/2)-N.left,H=(M??N.top+N.height/2)-N.top,P=e.anchor(B,q,H);e.zoom.value=fs(m,Hu,Ku),Qn(()=>{P(),e.onScroll?.()})}function n(m){t(t1(e.zoom.value,m,e.steps||Wu))}function s(){const m=e.viewport.value;if(!m)return;const x=m.getBoundingClientRect();e.zoom.value=s1({w:x.width,h:x.height},e.content(),e.fitMargin),Qn(()=>{e.afterFit(m),e.onScroll?.()})}function l(m){(m.ctrlKey||m.metaKey)&&(m.preventDefault(),t(e.zoom.value*n1(m),m.clientX,m.clientY))}const i=Z(!1);let a=null;function c(m){if(!e.panWhen(m))return!1;m.preventDefault(),p();const x=e.viewport.value;return a={x:m.clientX,y:m.clientY,sl:x.scrollLeft,st:x.scrollTop},i.value=!0,window.addEventListener("pointermove",d),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",p),!0}function d(m){const x=e.viewport.value;!a||!x||(x.scrollLeft=a.sl-(m.clientX-a.x),x.scrollTop=a.st-(m.clientY-a.y))}function p(){window.removeEventListener("pointermove",d),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p),a=null,i.value=!1}return Lt(()=>Qn(s)),$t(p),{zoomTo:t,stepZoom:n,fit:s,onWheel:l,startPan:c,panning:i,zoomCommands:{fit:s,actual:()=>t(1),zoomIn:()=>n(1),zoomOut:()=>n(-1)}}}function Mo(e,t,n){let s=null;for(const l of e)for(const i of t){const a=i-l;Math.abs(a)<=n&&(!s||Math.abs(a)<Math.abs(s.d))&&(s={d:a,t:i})}return s}const l1={__name:"Ruler",props:{orient:{type:String,default:"h"},origin:{type:Number,default:0},scale:{type:Number,default:1},length:{type:Number,default:0},sel:{type:Array,default:null},cursor:{type:Number,default:null}},setup(e){const t=e,n=Z(null),s=Z({w:0,h:0});let l;Lt(()=>{l=new ResizeObserver(([a])=>{s.value={w:a.contentRect.width,h:a.contentRect.height}}),l.observe(n.value)}),$t(()=>l?.disconnect());const i=[1,2,5,10,20,50,100,200,500];return Hc(()=>{const a=n.value,{w:c,h:d}=s.value;if(!a||!c||!d)return;const p=window.devicePixelRatio||1;a.width=Math.round(c*p),a.height=Math.round(d*p);const f=a.getContext("2d");f.setTransform(p,0,0,p,0,0);const m=t.orient==="h",x=m?c:d,M=m?d:c,B=t.scale,N=t.origin;f.fillStyle="#f7f8fa",f.fillRect(0,0,c,d);const q=N,H=N+t.length*B;if(f.fillStyle="#ffffff",m?f.fillRect(q,0,H-q,d):f.fillRect(0,q,c,H-q),t.sel){f.fillStyle="rgba(36, 86, 214, 0.14)";const v=N+t.sel[0]*B,C=N+t.sel[1]*B;m?f.fillRect(v,0,C-v,d):f.fillRect(0,v,c,C-v)}const P=i.find(v=>v*B>=46)||1e3,A=[1,10,100].includes(P)?10:[2,20,200].includes(P)?4:5;let O=P/A;O*B<4&&(O=P/2);const G=Math.floor(-N/B/O)*O,k=(x-N)/B;f.strokeStyle="#a3aab3",f.lineWidth=1,f.fillStyle="#6b737d",f.font="500 9.5px Inter, system-ui, sans-serif",f.textBaseline="top",f.beginPath();for(let v=G;v<=k+O;v+=O){const C=Math.round(v*1e6)/1e6,T=Math.round(N+C*B)+.5,F=Math.abs(C/P-Math.round(C/P))<1e-6,X=!F&&Math.abs(C*2/P-Math.round(C*2/P))<1e-6,Q=F?M:X?M*.45:M*.25;if(m?(f.moveTo(T,d),f.lineTo(T,d-Q)):(f.moveTo(c,T),f.lineTo(c-Q,T)),F){const se=String(Math.round(C));m?f.fillText(se,T+3,2):(f.save(),f.translate(2,T+3),f.rotate(Math.PI/2),f.fillText(se,0,-9),f.restore())}}if(f.stroke(),f.strokeStyle="#d5d9df",f.beginPath(),m?(f.moveTo(0,d-.5),f.lineTo(c,d-.5)):(f.moveTo(c-.5,0),f.lineTo(c-.5,d)),f.stroke(),t.cursor!=null){const v=Math.round(N+t.cursor*B)+.5;f.strokeStyle="#2456d6",f.beginPath(),m?(f.moveTo(v,0),f.lineTo(v,d)):(f.moveTo(0,v),f.lineTo(c,v)),f.stroke()}}),(a,c)=>(y(),_("canvas",{ref_key:"cv",ref:n,class:fe(["ruler",e.orient])},null,2))}},Dr=$e(l1,[["__scopeId","data-v-a44b84e0"]]),o1={class:"vfoot"},i1={class:"left"},r1={class:"zoom"},a1=["title"],u1=["title"],c1={key:0,class:"zmenu"},d1=["onMousedown"],f1=["title"],p1=["title"],m1=["title"],h1={__name:"ViewFooter",props:{zoom:{type:Number,required:!0}},emits:["zoom","step","fit","actual"],setup(e,{emit:t}){const n=e,s=t,l=Z(""),i=()=>{l.value=r("{n}%",{n:Math.round(n.zoom*100)})};st(()=>n.zoom,i,{immediate:!0});function a(p){const f=parseFloat(String(l.value).replace(",","."));Number.isNaN(f)?i():s("zoom",f/100),p?.target?.blur()}const c=[10,25,50,75,100,150,200,300,400,600,800],d=Z(!1);return(p,f)=>(y(),_("footer",o1,[u("div",i1,[us(p.$slots,"default",{},void 0)]),u("div",r1,[u("button",{class:"icon-btn sm",title:o(r)("Zoom out (Ctrl −)"),onClick:f[0]||(f[0]=m=>s("step",-1))},[w(z,{name:"zoomOut",size:15})],8,a1),u("div",{class:"zbox",onFocusout:f[3]||(f[3]=m=>d.value=!1)},[Me(u("input",{"onUpdate:modelValue":f[1]||(f[1]=m=>l.value=m),class:"zin",spellcheck:"false",title:o(r)("Zoom (Ctrl + wheel)"),onFocus:f[2]||(f[2]=m=>{m.target.select(),d.value=!0}),onKeydown:Ot(a,["enter"]),onBlur:i},null,40,u1),[[At,l.value]]),d.value?(y(),_("div",c1,[(y(),_(oe,null,be(c,m=>u("button",{key:m,class:fe({on:Math.round(e.zoom*100)===m}),onMousedown:wt(x=>{s("zoom",m/100),d.value=!1,x.target.closest(".zbox").querySelector("input").blur()},["prevent"])},g(o(r)("{n}%",{n:m})),43,d1)),64))])):j("",!0)],32),u("button",{class:"icon-btn sm",title:o(r)("Zoom in (Ctrl +)"),onClick:f[4]||(f[4]=m=>s("step",1))},[w(z,{name:"zoomIn",size:15})],8,f1),f[7]||(f[7]=u("span",{class:"sep"},null,-1)),u("button",{class:"btn ghost sm",title:o(r)("Fit to screen (Ctrl 0)"),onClick:f[5]||(f[5]=m=>s("fit"))},[w(z,{name:"fit",size:14}),J(g(o(r)("Fit")),1)],8,p1),u("button",{class:"btn ghost sm",title:o(r)("100% = actual size (Ctrl 1)"),onClick:f[6]||(f[6]=m=>s("actual"))},[w(z,{name:"actual",size:14}),J(g(o(r)("Actual size")),1)],8,m1)])]))}},Qu=$e(h1,[["__scopeId","data-v-4a0e3964"]]),g1=["title"],v1={class:"ruler-h"},b1={class:"ruler-v"},y1=["title","onPointerdown","onPointerenter"],w1=["onPointerdown"],_1={class:"dim"},x1=["title"],k1=["title"],C1=["title"],S1=["value"],M1=["title"],T1={class:"coord"},P1={class:"coord sel"},E1=["title"],Or=56,$1={__name:"LabelCanvas",setup(e,{expose:t}){const n=Z(null),s=Z(null),l=Z({w:800,h:600}),i=Z({x:0,y:0}),a=Z([]),c=Z(null),d=Z(!1),p=Z(null),f=V(()=>S.template.label),m=V(()=>S.template.elements),x=V({get:()=>S.ui.zoom,set:L=>{S.ui.zoom=L}}),M=V(()=>Ct*x.value),B=V(()=>f.value.width*M.value),N=V(()=>f.value.height*M.value),q=V(()=>Math.max(l.value.w,B.value+Or*2)),H=V(()=>Math.max(l.value.h,N.value+Or*2)),P=V(()=>Math.round((q.value-B.value)/2)),A=V(()=>Math.round((H.value-N.value)/2)),O=V(()=>Ue[S.ui.record]||Ue[0]),G=V(()=>Bl(Dt.value)),k=V(()=>Dt.value.length===1?Dt.value[0]:null),v=L=>({left:L.x*M.value+"px",top:L.y*M.value+"px",width:L.w*M.value+"px",height:L.h*M.value+"px"}),C=V(()=>{const L=f.value.safety,R=f.value.width,I=f.value.height;return new Set(m.value.filter(K=>!K.hidden&&L>0&&(K.x<L-.01||K.y<L-.01||K.x+K.w>R-L+.01||K.y+K.h>I-L+.01)).map(K=>K.id))}),T=V(()=>{const R=S.ui.grid.step*M.value,I=10*M.value,K=[],ie=[];return I>=8&&(K.push("linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)"),ie.push(`${I}px ${I}px`,`${I}px ${I}px`)),R>=6&&(K.push("linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)","linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)"),ie.push(`${R}px ${R}px`,`${R}px ${R}px`)),{backgroundImage:K.join(","),backgroundSize:ie.join(",")}});function F(){n.value&&(i.value={x:n.value.scrollLeft,y:n.value.scrollTop})}const{zoomTo:X,stepZoom:Q,fit:se,onWheel:we,startPan:Ie,panning:ke,zoomCommands:Pe}=Gu({viewport:n,zoom:x,anchor:(L,R,I)=>{const K=(R+L.scrollLeft-P.value)/M.value,ie=(I+L.scrollTop-A.value)/M.value;return()=>{L.scrollLeft=P.value+K*M.value-R,L.scrollTop=A.value+ie*M.value-I}},content:()=>({w:f.value.width,h:f.value.height}),fitMargin:{x:80,y:80},afterFit:L=>{L.scrollLeft=(L.scrollWidth-L.clientWidth)/2,L.scrollTop=(L.scrollHeight-L.clientHeight)/2},onScroll:F,panWhen:L=>S.ui.spaceDown||L.button===1});t(Pe);let he;Lt(()=>{he=new ResizeObserver(([R])=>{l.value={w:R.contentRect.width,h:R.contentRect.height}}),he.observe(n.value);const L=n.value.getBoundingClientRect();l.value={w:L.width,h:L.height}});let De;st(()=>[f.value.width,f.value.height],()=>{clearTimeout(De),De=setTimeout(se,250)}),$t(()=>{he?.disconnect(),clearTimeout(De),b()});function Ye(L){const R=s.value.getBoundingClientRect();return{x:(L.clientX-R.left)/M.value,y:(L.clientY-R.top)/M.value}}function ct(L){const R=f.value.width,I=f.value.height,K=f.value.safety,ie=[0,R/2,R],me=[0,I/2,I];K>0&&(ie.push(K,R-K),me.push(K,I-K));for(const pe of m.value)L.has(pe.id)||pe.hidden||(ie.push(pe.x,pe.x+pe.w/2,pe.x+pe.w),me.push(pe.y,pe.y+pe.h/2,pe.y+pe.h));return{xs:ie,ys:me}}const je=L=>Math.round(L/S.ui.grid.step)*S.ui.grid.step;let ge=null;function Rt(){window.addEventListener("pointermove",te),window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h)}function Ee(){window.removeEventListener("pointermove",te),window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h)}function ue(L,R){if(R.button!==0)return;if(R.stopPropagation(),b(),R.shiftKey||R.ctrlKey||R.metaKey){if(Du(L.id),!S.ui.selected.includes(L.id))return}else S.ui.selected.includes(L.id)||(S.ui.selected=[L.id]);S.ui.panelTab="element";const I=Dt.value.filter(K=>!K.locked);I.length&&(ge={kind:"move",el:L,p0:Ye(R),moved:!1,shift:R.shiftKey,starts:I.map(K=>({el:K,x:K.x,y:K.y})),bb:Bl(I),targets:ct(new Set(I.map(K=>K.id)))},Ko(),Rt())}function le(L,R){if(R.button!==0||!k.value)return;R.stopPropagation(),b();const I=k.value;ge={kind:"resize",el:I,dir:L,p0:Ye(R),r0:{x:I.x,y:I.y,w:I.w,h:I.h},targets:ct(new Set([I.id]))},Ko(),Rt()}function ve(L){if(L.button!==0)return;b();const R=Ye(L);L.shiftKey||L.ctrlKey||L.metaKey||(S.ui.selected=[]),ge={kind:"marquee",p0:R,base:[...S.ui.selected],moved:!1},Rt()}function vt(L,R,I){if(I)return{v:L,g:null};const K=5/M.value;if(S.ui.smartGuides){const ie=Mo([L],R==="x"?ge.targets.xs:ge.targets.ys,K);if(ie)return{v:ie.t,g:ie.t}}return{v:S.ui.grid.snap?je(L):L,g:null}}function te(L){if(!ge)return;const R=Ye(L);if(S.ui.cursor=R,ge.kind==="move"){let I=R.x-ge.p0.x,K=R.y-ge.p0.y;if(!ge.moved&&Math.hypot(I,K)*M.value<3)return;ge.moved=!0,L.shiftKey&&(Math.abs(I)>Math.abs(K)?K=0:I=0);const ie=ge.bb,me={x:ie.x+I,y:ie.y+K},pe=[];if(!L.altKey){const de=5/M.value,xe=S.ui.smartGuides?Mo([me.x,me.x+ie.w/2,me.x+ie.w],ge.targets.xs,de):null;xe?(I+=xe.d,pe.push({axis:"x",pos:xe.t})):S.ui.grid.snap&&(I+=je(me.x)-me.x);const Oe=S.ui.smartGuides?Mo([me.y,me.y+ie.h/2,me.y+ie.h],ge.targets.ys,de):null;Oe?(K+=Oe.d,pe.push({axis:"y",pos:Oe.t})):S.ui.grid.snap&&(K+=je(me.y)-me.y)}for(const de of ge.starts)de.el.x=Be(de.x+I),de.el.y=Be(de.y+K);a.value=pe}else if(ge.kind==="resize"){const{r0:I,dir:K,el:ie}=ge,me=R.x-ge.p0.x,pe=R.y-ge.p0.y;let de=I.x,xe=I.y,Oe=I.x+I.w,Qe=I.y+I.h;const zt=[],On=(pt,_t)=>(pt.g!=null&&zt.push({axis:_t,pos:pt.g}),pt.v);K.includes("w")&&(de=On(vt(de+me,"x",L.altKey),"x")),K.includes("e")&&(Oe=On(vt(Oe+me,"x",L.altKey),"x")),K.includes("n")&&(xe=On(vt(xe+pe,"y",L.altKey),"y")),K.includes("s")&&(Qe=On(vt(Qe+pe,"y",L.altKey),"y"));const rt=ie.type==="line"?.2:1,bt=ie.type==="line"?.2:1;Oe-de<rt&&(K.includes("w")?de=Oe-rt:Oe=de+rt),Qe-xe<bt&&(K.includes("n")?xe=Qe-bt:Qe=xe+bt);const vs=ie.type==="qr"||(ie.type==="image"?!L.shiftKey:L.shiftKey),kn=ie.type==="qr"?1:I.w/I.h;if(vs&&K.length===1&&(ie.type==="image"||ie.type==="qr"))if(K==="e"||K==="w"){const pt=(Oe-de)/kn,_t=I.y+I.h/2;xe=_t-pt/2,Qe=_t+pt/2}else{const pt=(Qe-xe)*kn,_t=I.x+I.w/2;de=_t-pt/2,Oe=_t+pt/2}if(vs&&K.length===2){let pt=Oe-de,_t=Qe-xe;pt/_t>kn?_t=pt/kn:pt=_t*kn,K.includes("w")?de=Oe-pt:Oe=de+pt,K.includes("n")?xe=Qe-_t:Qe=xe+_t}ie.x=Be(de),ie.y=Be(xe),ie.w=Be(Oe-de),ie.h=Be(Qe-xe),a.value=zt}else if(ge.kind==="marquee"){const I=Math.min(ge.p0.x,R.x),K=Math.min(ge.p0.y,R.y),ie=Math.abs(R.x-ge.p0.x),me=Math.abs(R.y-ge.p0.y);if(!ge.moved&&Math.hypot(ie,me)*M.value<3)return;ge.moved=!0,c.value={x:I,y:K,w:ie,h:me};const pe=m.value.filter(de=>!de.locked&&!de.hidden&&de.x<I+ie&&de.x+de.w>I&&de.y<K+me&&de.y+de.h>K).map(de=>de.id);S.ui.selected=[...new Set([...ge.base,...pe])]}}function h(){ge&&(ge.kind==="move"&&!ge.moved&&!ge.shift&&S.ui.selected.length>1&&(S.ui.selected=[ge.el.id]),b())}function b(){ge&&(ge.kind!=="marquee"&&ku(),ge=null,a.value=[],c.value=null,Ee())}function E(L){Ie(L)&&L.stopPropagation()}function $(L){s.value&&(S.ui.cursor=Ye(L))}function D(L){!L.dataTransfer.types.includes("text/x-field")&&!L.dataTransfer.types.includes("text/x-image")||(L.preventDefault(),L.dataTransfer.dropEffect="copy",d.value=!0,S.ui.cursor=Ye(L))}function U(L){d.value=!1;const R=Ye(L),I=L.dataTransfer.getData("text/x-image");if(I){L.preventDefault(),Nu(I,R.x,R.y);return}const K=L.dataTransfer.getData("text/x-field");K&&(L.preventDefault(),Ou(K,R.x,R.y))}const ee=["nw","n","ne","e","se","s","sw","w"],ne=L=>({left:(L.includes("w")?0:L.includes("e")?100:50)+"%",top:(L.includes("n")?0:L.includes("s")?100:50)+"%"}),Y=V(()=>{const L=S.ui.cursor;return L?`X ${Je(L.x,1)}  Y ${Je(L.y,1)} mm`:"—"}),W=[.5,1,2,5];return(L,R)=>(y(),_("div",{class:fe(["canvas",{space:o(S).ui.spaceDown,panning:o(ke)}])},[u("div",{class:"corner",title:o(r)("Units: millimetres")},"mm",8,g1),u("div",v1,[w(Dr,{orient:"h",origin:P.value-i.value.x,scale:M.value,length:f.value.width,sel:G.value?[G.value.x,G.value.x+G.value.w]:null,cursor:o(S).ui.cursor?.x??null},null,8,["origin","scale","length","sel","cursor"])]),u("div",b1,[w(Dr,{orient:"v",origin:A.value-i.value.y,scale:M.value,length:f.value.height,sel:G.value?[G.value.y,G.value.y+G.value.h]:null,cursor:o(S).ui.cursor?.y??null},null,8,["origin","scale","length","sel","cursor"])]),u("div",{ref_key:"vp",ref:n,class:"viewport scroll",onScroll:F,onWheel:R[1]||(R[1]=(...I)=>o(we)&&o(we)(...I)),onPointerdownCapture:E,onPointerdown:ve,onPointermove:$,onPointerleave:R[2]||(R[2]=I=>o(S).ui.cursor=null),onDragover:D,onDragleave:R[3]||(R[3]=I=>d.value=!1),onDrop:U},[u("div",{class:"stage",style:ze({width:q.value+"px",height:H.value+"px"})},[u("div",{ref_key:"layer",ref:s,class:fe(["layer",{dropping:d.value}]),style:ze({left:P.value+"px",top:A.value+"px",width:B.value+"px",height:N.value+"px"})},[u("div",{class:fe(["paper",{cut:f.value.showCut}]),style:ze({borderRadius:f.value.radius*M.value+"px"})},null,6),u("div",{class:"scaled",style:ze({transform:`scale(${x.value})`})},[w(io,{label:f.value,elements:m.value,images:o(S).template.images,fields:o(S).template.fields,record:O.value,mode:o(S).ui.mode},null,8,["label","elements","images","fields","record","mode"])],4),o(S).ui.grid.show?(y(),_("div",{key:0,class:"grid",style:ze([T.value,{borderRadius:f.value.radius*M.value+"px"}])},null,4)):j("",!0),f.value.showSafety&&f.value.safety>0?(y(),_("div",{key:1,class:"safety",style:ze({inset:f.value.safety*M.value+"px",borderRadius:Math.max(0,f.value.radius-f.value.safety)*M.value+"px"})},null,4)):j("",!0),(y(!0),_(oe,null,be(m.value,I=>Me((y(),_("div",{key:I.id,class:fe(["hit",{sel:o(S).ui.selected.includes(I.id),locked:I.locked,warn:C.value.has(I.id),hover:p.value===I.id,thin:I.type==="line"}]),style:ze(v(I)),title:o(Dl)(I,o(S).template.fields),onPointerdown:K=>ue(I,K),onPointerenter:K=>p.value=I.id,onPointerleave:R[0]||(R[0]=K=>p.value=null)},null,46,y1)),[[Zl,!I.hidden]])),128)),G.value&&o(Dt).length>1?(y(),_("div",{key:2,class:"multi",style:ze(v(G.value))},null,4)):j("",!0),k.value&&!k.value.locked?(y(),_("div",{key:3,class:"handles",style:ze(v(k.value))},[(y(),_(oe,null,be(ee,I=>u("span",{key:I,class:fe(["hdl","hdl-"+I]),style:ze(ne(I)),onPointerdown:K=>le(I,K)},null,46,w1)),64)),u("span",_1,g(o(Je)(k.value.w,1))+" × "+g(o(Je)(k.value.h,1)),1)],4)):j("",!0),(y(!0),_(oe,null,be(a.value,(I,K)=>(y(),_("div",{key:K,class:fe(["guide",I.axis]),style:ze(I.axis==="x"?{left:I.pos*M.value+"px"}:{top:I.pos*M.value+"px"})},null,6))),128)),c.value?(y(),_("div",{key:4,class:"marquee",style:ze(v(c.value))},null,4)):j("",!0)],6),m.value.length?j("",!0):(y(),_("div",{key:0,class:"empty-hint",style:ze({top:A.value+N.value+16+"px"})},[w(z,{name:"cursor",size:14}),J(" "+g(o(r)("Drag a field from the list on the left to place it on the label")),1)],4))],4)],544),w(Qu,{class:"foot",zoom:x.value,onZoom:o(X),onStep:o(Q),onFit:o(se),onActual:R[8]||(R[8]=I=>o(X)(1))},{default:_e(()=>[u("button",{class:fe(["icon-btn sm",{on:o(S).ui.grid.show}]),title:o(r)("Show the grid"),onClick:R[4]||(R[4]=I=>o(S).ui.grid.show=!o(S).ui.grid.show)},[w(z,{name:"grid",size:15})],10,x1),u("button",{class:fe(["icon-btn sm",{on:o(S).ui.grid.snap}]),title:o(r)("Snap to grid (hold Alt while moving to ignore it)"),onClick:R[5]||(R[5]=I=>o(S).ui.grid.snap=!o(S).ui.grid.snap)},[w(z,{name:"magnet",size:15})],10,k1),Me(u("select",{"onUpdate:modelValue":R[6]||(R[6]=I=>o(S).ui.grid.step=I),class:"step",title:o(r)("Grid step")},[(y(),_(oe,null,be(W,I=>u("option",{key:I,value:I},g(o(Je)(I,1))+" mm",9,S1)),64))],8,C1),[[nn,o(S).ui.grid.step,void 0,{number:!0}]]),u("button",{class:fe(["icon-btn sm",{on:o(S).ui.smartGuides}]),title:o(r)("Alignment guides"),onClick:R[7]||(R[7]=I=>o(S).ui.smartGuides=!o(S).ui.smartGuides)},[w(z,{name:"guides",size:15})],10,M1),R[11]||(R[11]=u("span",{class:"sep"},null,-1)),u("span",T1,g(Y.value),1),G.value?(y(),_(oe,{key:0},[R[9]||(R[9]=u("span",{class:"sep"},null,-1)),u("span",P1,g(o(Dt).length>1?o(r)("{n} elements · {w} × {h} mm",{n:o(Dt).length,w:o(Je)(G.value.w,1),h:o(Je)(G.value.h,1)}):`${o(Je)(G.value.w,1)} × ${o(Je)(G.value.h,1)} mm`),1)],64)):j("",!0),C.value.size?(y(),_(oe,{key:1},[R[10]||(R[10]=u("span",{class:"sep"},null,-1)),u("span",{class:"warn-chip",title:o(r)("Elements extending beyond the safety margin")},[w(z,{name:"warning",size:13}),J(" "+g(o(r)("{n} outside the margin",{n:C.value.size})),1)],8,E1)],64)):j("",!0)]),_:1},8,["zoom","onZoom","onStep","onFit"])],2))}},A1=$e($1,[["__scopeId","data-v-631f28ee"]]),L1={class:"pages"},R1={key:0,class:"empty"},z1={class:"page-head"},I1={class:"pname"},D1={class:"muted"},O1={class:"muted"},N1=["title","onClick"],B1={key:1,class:"used-tag"},F1={key:1,class:"more"},V1={class:"info"},q1={class:"info"},j1={class:"info"},U1={class:"warn-chip"},To=12,H1={__name:"SheetPreview",setup(e,{expose:t}){const n=Z(null),s=[.1,.15,.2,.25,.33,.5,.67,.75,1,1.25,1.5,2,3,4,6,8],l=V(()=>S.template.sheet),i=V(()=>S.template.label),a=V(()=>In(l.value,i.value)),c=V(()=>Ci(a.value,l.value,Ue)),d=V({get:()=>S.ui.sheetZoom,set:v=>{S.ui.sheetZoom=v}}),p=V(()=>Ct*d.value),f=V(()=>a.value.paper),m=V(()=>c.value.reduce((v,C)=>v+C.count,0)),x=V(()=>c.value.slice(0,To)),{zoomTo:M,stepZoom:B,fit:N,onWheel:q,startPan:H,panning:P,zoomCommands:A}=Gu({viewport:n,zoom:d,steps:s,anchor:(v,C,T)=>{const F=(v.scrollLeft+C)/v.scrollWidth,X=(v.scrollTop+T)/v.scrollHeight;return()=>{v.scrollLeft=F*v.scrollWidth-C,v.scrollTop=X*v.scrollHeight-T}},content:()=>({w:f.value.w,h:f.value.h}),fitMargin:{x:96,y:110},afterFit:v=>{v.scrollTop=0,v.scrollLeft=(v.scrollWidth-v.clientWidth)/2},panWhen:v=>S.ui.spaceDown||v.button===1});t(A);const O=v=>H(v);function G(v,C){v!==0||S.ui.spaceDown||(l.value.start=l.value.start===C.index?0:C.index)}const k=v=>v+"mm";return(v,C)=>(y(),_("div",{class:fe(["sheetview",{space:o(S).ui.spaceDown,panning:o(P)}])},[u("div",{ref_key:"vp",ref:n,class:"viewport scroll",onWheel:C[0]||(C[0]=(...T)=>o(q)&&o(q)(...T)),onPointerdown:O},[u("div",L1,[a.value.perPage?j("",!0):(y(),_("div",R1,[w(z,{name:"warning",size:18}),u("div",null,[u("strong",null,g(o(r)("No label fits on the sheet.")),1),C[2]||(C[2]=u("br",null,null,-1)),J(" "+g(o(r)("Reduce the margins or the spacing, choose a larger paper, or force the grid.")),1)])])),(y(!0),_(oe,null,be(x.value,(T,F)=>(y(),_("div",{key:F,class:"page-wrap"},[u("div",z1,[u("span",I1,[J(g(o(r)("Sheet {n}",{n:F+1})),1),u("span",D1," / "+g(c.value.length),1)]),u("span",O1,g(o(ot)("{n} label","{n} labels",T.count)),1)]),u("div",{class:"page",style:ze({width:f.value.w*p.value+"px",height:f.value.h*p.value+"px"})},[u("div",{class:"scaled",style:ze({transform:`scale(${d.value})`,width:k(f.value.w),height:k(f.value.h)})},[u("div",{class:"margins",style:ze({left:k(l.value.margins.left),top:k(l.value.margins.top),right:k(l.value.margins.right),bottom:k(l.value.margins.bottom)})},null,4),(y(!0),_(oe,null,be(T.cells,X=>(y(),_("div",{key:X.index,class:fe(["cell",{used:X.used,blank:!X.used&&X.rec===null,out:X.out,first:F===0}]),style:ze({left:k(X.x),top:k(X.y),width:k(i.value.width),height:k(i.value.height),borderRadius:k(i.value.radius)}),title:F===0?X.used?o(r)("Cell already used — click to start here"):o(r)("Click to start printing at this cell"):"",onClick:Q=>G(F,X)},[X.rec!==null?(y(),Te(io,{key:0,label:i.value,elements:o(S).template.elements,images:o(S).template.images,fields:o(S).template.fields,record:o(Ue)[X.rec],mode:o(S).ui.mode,cut:i.value.showCut},null,8,["label","elements","images","fields","record","mode","cut"])):X.used?(y(),_("span",B1,g(o(r)("used")),1)):j("",!0)],14,N1))),128))],4)],4)]))),128)),c.value.length>To?(y(),_("div",F1,g(o(ot)("+ {n} sheet not shown — it will be printed.","+ {n} sheets not shown — they will be printed.",c.value.length-To)),1)):j("",!0)])],544),w(Qu,{zoom:d.value,onZoom:o(M),onStep:o(B),onFit:o(N),onActual:C[1]||(C[1]=T=>o(M)(1))},{default:_e(()=>[u("span",V1,[u("strong",null,g(a.value.cols)+" × "+g(a.value.rows),1),J(" "+g(o(r)("per sheet")),1)]),C[4]||(C[4]=u("span",{class:"sep"},null,-1)),u("span",q1,g(o(ot)("{n} label","{n} labels",m.value))+" · "+g(o(ot)("{n} sheet","{n} sheets",c.value.length)),1),C[5]||(C[5]=u("span",{class:"sep"},null,-1)),u("span",j1,g(o(r)("Paper {w} × {h} mm",{w:o(Je)(f.value.w,1),h:o(Je)(f.value.h,1)})),1),a.value.overflowX||a.value.overflowY||a.value.outsidePaper?(y(),_(oe,{key:0},[C[3]||(C[3]=u("span",{class:"sep"},null,-1)),u("span",U1,[w(z,{name:"warning",size:13}),J(" "+g(o(r)("Overflow")),1)])],64)):j("",!0)]),_:1},8,["zoom","onZoom","onStep","onFit"])],2))}},K1=$e(H1,[["__scopeId","data-v-7f969eaa"]]),Nr=[{id:"arial",label:"Arial / Arimo",css:"'ls-arimo', sans-serif"},{id:"liberation",label:"Liberation Sans",css:"'ls-arimo', sans-serif"},{id:"helvetica",label:"Helvetica",css:"'ls-arimo', sans-serif"},{id:"roboto",label:"Roboto",css:"'ls-roboto', sans-serif"},{id:"roboto-condensed",label:"Roboto Condensed",css:"'ls-roboto-condensed', sans-serif"},{id:"open-sans",label:"Open Sans",css:"'ls-open-sans', sans-serif"},{id:"source-sans",label:"Source Sans 3",css:"'ls-source-sans', sans-serif"},{id:"plex-sans",label:"IBM Plex Sans",css:"'ls-plex-sans', sans-serif"},{id:"plex-mono",label:"IBM Plex Mono",css:"'ls-plex-mono', monospace"},{id:"dejavu",label:"DejaVu Sans",css:"'ls-dejavu', sans-serif"},{id:"times",label:"Times New Roman",css:"'ls-tinos', serif"},{id:"courier",label:"Courier New",css:"'ls-cousine', monospace"}],W1=[{value:300,label:r("300 · Light")},{value:400,label:r("400 · Regular")},{value:500,label:r("500 · Medium")},{value:600,label:r("600 · Semi-bold")},{value:700,label:r("700 · Bold")},{value:800,label:r("800 · Extra-bold")}],G1=["title"],Q1=["value","disabled"],J1={key:1,class:"num-unit"},X1={__name:"NumField",props:{modelValue:{type:Number,default:0},step:{type:Number,default:.5},min:{type:Number,default:-1/0},max:{type:Number,default:1/0},decimals:{type:Number,default:2},unit:{type:String,default:""},label:{type:String,default:""},title:{type:String,default:""},disabled:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t,l=H=>Je(H,n.decimals),i=H=>Math.round(H*10**n.decimals)/10**n.decimals,a=H=>i(Math.min(n.max,Math.max(n.min,H))),c=H=>{const P=parseFloat(String(H).replace(/\s/g,"").replace(",","."));return Number.isNaN(P)?null:P},d=Z(l(n.modelValue)),p=Z(!1);st(()=>n.modelValue,H=>{p.value||(d.value=l(H))});function f(H){d.value=H.target.value;const P=c(d.value);P!==null&&P>=n.min&&P<=n.max&&s("update:modelValue",i(P))}function m(){p.value=!1;const H=c(d.value),P=H===null?n.modelValue:a(H);P!==n.modelValue&&s("update:modelValue",P),d.value=l(P)}function x(H){if(H.key==="ArrowUp"||H.key==="ArrowDown"){H.preventDefault();const P=c(d.value)??n.modelValue,A=a(P+(H.key==="ArrowUp"?1:-1)*n.step*(H.shiftKey?10:1));d.value=l(A),s("update:modelValue",A)}else H.key==="Enter"?(m(),H.target.blur()):H.key==="Escape"&&(d.value=l(n.modelValue),H.target.blur())}let M=null;function B(H){n.disabled||H.button!==0||(H.preventDefault(),q(),M={x:H.clientX,v:n.modelValue},Ko(),document.body.style.cursor="ew-resize",window.addEventListener("pointermove",N),window.addEventListener("pointerup",q),window.addEventListener("pointercancel",q))}function N(H){const P=Math.round((H.clientX-M.x)/3),A=a(M.v+P*n.step*(H.shiftKey?10:1));d.value=l(A),s("update:modelValue",A)}function q(){M&&(window.removeEventListener("pointermove",N),window.removeEventListener("pointerup",q),window.removeEventListener("pointercancel",q),document.body.style.cursor="",M=null,ku())}return $t(q),(H,P)=>(y(),_("label",{class:fe(["num",{disabled:e.disabled,focused:p.value}]),title:e.title},[e.label?(y(),_("span",{key:0,class:"num-label",onPointerdown:B},g(e.label),33)):j("",!0),u("input",{value:d.value,inputmode:"decimal",spellcheck:"false",disabled:e.disabled,onInput:f,onFocus:P[0]||(P[0]=A=>{p.value=!0,A.target.select()}),onBlur:m,onKeydown:x},null,40,Q1),e.unit?(y(),_("span",J1,g(e.unit),1)):j("",!0)],10,G1))}},Ae=$e(X1,[["__scopeId","data-v-27287fa7"]]),Y1={class:"color"},Z1=["title"],eb=["value"],tb=["value"],nb=["title"],sb={__name:"ColorField",props:{modelValue:{type:String,default:""},allowNone:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:t}){const n=e,s=t;function l(i){let a=i.target.value.trim();if(!a||a.toLowerCase()===r("None").toLowerCase()){n.allowNone?s("update:modelValue",""):i.target.value=n.modelValue;return}a.startsWith("#")||(a="#"+a),/^#[0-9a-f]{3}$/i.test(a)&&(a="#"+[...a.slice(1)].map(c=>c+c).join("")),/^#[0-9a-f]{6}$/i.test(a)?s("update:modelValue",a.toLowerCase()):i.target.value=n.modelValue||r("None")}return(i,a)=>(y(),_("div",Y1,[u("label",{class:fe(["swatch",{none:!e.modelValue}]),title:e.modelValue||o(r)("No colour")},[u("span",{class:"chip",style:ze({background:e.modelValue||"transparent"})},null,4),u("input",{type:"color",value:e.modelValue||"#ffffff",onInput:a[0]||(a[0]=c=>s("update:modelValue",c.target.value))},null,40,eb)],10,Z1),u("input",{class:"hex",value:e.modelValue?e.modelValue.toUpperCase():o(r)("None"),spellcheck:"false",onChange:l,onKeydown:a[1]||(a[1]=Ot(c=>c.target.blur(),["enter"]))},null,40,tb),e.allowNone&&e.modelValue?(y(),_("button",{key:0,type:"button",class:"icon-btn sm",title:o(r)("No colour"),onClick:a[2]||(a[2]=c=>s("update:modelValue",""))},[w(z,{name:"x",size:13})],8,nb)):j("",!0)]))}},Un=$e(sb,[["__scopeId","data-v-18173f9d"]]),lb={class:"sec-head"},ob={class:"sec-actions"},ib={class:"sec-body"},rb={__name:"Section",props:{title:String,collapsed:Boolean},setup(e){const n=Z(!e.collapsed);return(s,l)=>(y(),_("section",{class:fe(["sec",{closed:!n.value}])},[u("header",lb,[u("button",{type:"button",class:"sec-toggle",onClick:l[0]||(l[0]=i=>n.value=!n.value)},[w(z,{name:n.value?"chevronDown":"chevronRight",size:13,stroke:2},null,8,["name"]),u("span",null,g(e.title),1)]),u("div",ob,[us(s.$slots,"actions",{},void 0)])]),Me(u("div",ib,[us(s.$slots,"default",{},void 0)],512),[[Zl,n.value]])],2))}},et=$e(rb,[["__scopeId","data-v-b8f05396"]]),ab={class:"layers"},ub=["onDragstart","onDragover","onClick"],cb={class:"nm"},db=["title","onClick"],fb=["title","onClick"],pb={key:0,class:"hint",style:{padding:"6px 2px"}},mb={__name:"Layers",setup(e){const t={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},n=V(()=>S.template.elements.map((m,x)=>({el:m,i:x})).reverse());function s(m,x){x.shiftKey||x.ctrlKey||x.metaKey?Du(m.id):S.ui.selected=[m.id]}let l=null;const i=Z(null);function a(m,x){l=m,x.dataTransfer.effectAllowed="move",x.dataTransfer.setData("text/x-layer",String(m))}function c(m,x){if(l===null)return;const M=x.currentTarget.getBoundingClientRect();i.value=x.clientY<M.top+M.height/2?m:m+1}function d(){i.value=null}function p(){const m=n.value.length;if(l!==null&&i.value!==null){const x=m-1-l;let M=i.value;x<M&&(M-=1),M!==x&&sm(l,m-1-M)}l=null,d()}function f(){l=null,d()}return(m,x)=>(y(),Te(et,{title:o(r)("Layers ({n})",{n:n.value.length})},{default:_e(()=>[u("ul",ab,[(y(!0),_(oe,null,be(n.value,({el:M,i:B},N)=>(y(),_("li",{key:M.id,class:fe(["layer",{sel:o(S).ui.selected.includes(M.id),hidden:M.hidden,"drop-before":i.value===N,"drop-after":i.value===N+1&&N===n.value.length-1}]),draggable:"true",onDragstart:q=>a(B,q),onDragover:wt(q=>c(N,q),["prevent"]),onDrop:wt(p,["prevent"]),onDragend:f,onClick:q=>s(M,q)},[w(z,{name:t[M.type],size:13,class:"ti"},null,8,["name"]),u("span",cb,g(o(Dl)(M,o(S).template.fields)),1),u("button",{class:fe(["icon-btn sm",{act:M.locked}]),title:M.locked?o(r)("Unlock"):o(r)("Lock"),onClick:wt(q=>M.locked=!M.locked,["stop"])},[w(z,{name:M.locked?"lock":"unlock",size:13},null,8,["name"])],10,db),u("button",{class:fe(["icon-btn sm",{act:M.hidden}]),title:M.hidden?o(r)("Show"):o(r)("Hide"),onClick:wt(q=>M.hidden=!M.hidden,["stop"])},[w(z,{name:M.hidden?"eyeOff":"eye",size:13},null,8,["name"])],10,fb)],42,ub))),128)),n.value.length?j("",!0):(y(),_("li",pb,g(o(r)("The label is empty.")),1))])]),_:1},8,["title"]))}},hb=$e(mb,[["__scopeId","data-v-ce356c78"]]),gb={class:"eprops"},vb={key:0,class:"empty"},bb={class:"empty-ico"},yb={class:"empty-t"},wb={class:"hint"},_b=["innerHTML"],xb={class:"ehead"},kb={class:"eico"},Cb={class:"ename"},Sb={class:"hint"},Mb=["title"],Tb=["title"],Pb={class:"row"},Eb={class:"btn-group"},$b=["title","onClick"],Ab={class:"row"},Lb={class:"btn-group"},Rb=["title","disabled"],zb=["title","disabled"],Ib={class:"hint"},Db={class:"g2"},Ob={class:"ehead"},Nb={class:"eico"},Bb={class:"ename"},Fb=["title"],Vb={class:"hint"},qb=["title"],jb=["title"],Ub={class:"quick"},Hb={class:"btn-group"},Kb=["title","onClick"],Wb={class:"btn-group"},Gb=["title"],Qb=["title"],Jb={class:"prow"},Xb={class:"lbl"},Yb=["label"],Zb=["value"],e0=["placeholder"],t0={class:"prow"},n0={class:"lbl"},s0=["placeholder","title"],l0={class:"g2"},o0={class:"row"},i0=["title"],r0=["value"],a0={class:"g2"},u0=["title"],c0=["value"],d0={key:0,class:"g2"},f0={class:"row"},p0={class:"row"},m0=["title"],h0=["title"],g0={class:"grow"},v0={key:1,class:"prow"},b0={class:"lbl"},y0=["value"],w0={key:0,class:"row"},_0={class:"prow"},x0={class:"lbl"},k0={class:"hint"},C0={class:"g2"},S0=["title"],M0=["value"],T0={class:"prow"},P0={class:"lbl"},E0={class:"prow"},$0={class:"lbl"},A0={class:"prow"},L0={class:"lbl"},R0={key:1,class:"hint"},z0={class:"prow"},I0={class:"lbl"},D0={class:"g2"},O0={class:"g2"},N0='<span class="kbd">Ctrl A</span>',B0={__name:"ElementProps",setup(e){const t=V(()=>Dt.value),n=V(()=>t.value.length===1?t.value[0]:null),s=V(()=>n.value?.style),l=V(()=>n.value&&["text","barcode","qr"].includes(n.value.type)),i=V(()=>n.value&&(n.value.type==="text"||n.value.type==="barcode"&&n.value.code.showText)),a={text:"text",barcode:"barcode",qr:"qr",line:"line",rect:"rect",image:"image"},c=[{value:"contain",label:r("Contain"),title:r("Whole image, proportions kept")},{value:"cover",label:r("Fill"),title:r("Fills the box, proportions kept (crops)")},{value:"stretch",label:r("Stretch"),title:r("Fills the box by distorting the image")}],d=V(()=>{const G=kl.value.map(T=>({label:T.label,fields:T.fields.filter(F=>!F.kind||["text","date","free"].includes(F.kind))})).filter(T=>T.fields.length),k=new Set(G.flatMap(T=>T.fields.map(F=>F.key))),v=Object.entries(S.template.fields||{}).filter(([T])=>!k.has(T)).map(([T,F])=>({key:T,label:F&&F.label||T})),C=n.value?.source;return C&&!k.has(C)&&!v.some(T=>T.key===C)&&v.push({key:C,label:C}),v.length&&G.unshift({label:r("In this template"),fields:v}),G});function p(){const G=n.value?.source;if(!ae||!Ws(G)||S.template.fields[G])return;const k=xi(G);k&&(S.template.fields[G]=k)}const f={text:r("e.g. “OA”, “Dep.”"),barcode:r("e.g. “INV-”"),qr:r("e.g. “https://…”")},m={text:r("Text placed before the value"),barcode:r("Fixed text encoded before the value, in the barcode"),qr:r("Fixed text encoded before the value, for example the start of a web address")},x=[{value:"text",label:r("Text"),icon:"text"},{value:"barcode",label:r("Barcode"),icon:"barcode"},{value:"qr",label:r("QR"),icon:"qr"}],M=[{value:"left",icon:"textLeft",title:r("Align left")},{value:"center",icon:"textCenter",title:r("Centre")},{value:"right",icon:"textRight",title:r("Align right")},{value:"justify",icon:"textJustify",title:r("Justify")}],B=[{value:"top",icon:"vTop",title:r("At the top")},{value:"middle",icon:"vMiddle",title:r("In the middle")},{value:"bottom",icon:"vBottom",title:r("At the bottom")}],N=[{value:"wrap",label:r("Wrap lines")},{value:"nowrap",label:r("One line, truncated")},{value:"shrink",label:r("Shrink to fit (multi-line)")},{value:"shrinkLine",label:r("One line, shrunk to fit")}],q=[{value:"solid",label:r("Solid")},{value:"dashed",label:r("Dashed")},{value:"dotted",label:r("Dotted")}],H=[{m:"left",icon:"alignLeft",t:r("Align left"),tl:r("Align left on the label")},{m:"hcenter",icon:"alignHCenter",t:r("Centre horizontally"),tl:r("Centre horizontally on the label")},{m:"right",icon:"alignRight",t:r("Align right"),tl:r("Align right on the label")},{m:"top",icon:"alignTop",t:r("Align top"),tl:r("Align top on the label")},{m:"vcenter",icon:"alignVCenter",t:r("Centre vertically"),tl:r("Centre vertically on the label")},{m:"bottom",icon:"alignBottom",t:r("Align bottom"),tl:r("Align bottom on the label")}];function P(G){const k=n.value;if(k.type!==G){if(G==="barcode"&&(Object.assign(k.style,{font:"plex-mono",size:Math.min(k.style.size,6),align:"center",padding:0}),k.h=Math.max(k.h,8)),G==="qr"){const v=Math.max(8,Math.min(k.w,k.h,20));k.w=v,k.h=v,k.style.padding=0}G==="text"&&k.source===null&&(k.source="free"),k.type=G}}const A=V(()=>t.value.length>1?Bl(t.value):null);function O(G,k){const v=k-A.value[G];t.value.forEach(C=>{C.locked||(C[G]=Be(C[G]+v))})}return(G,k)=>(y(),_("div",gb,[t.value.length?n.value?(y(),_(oe,{key:2},[u("div",Ob,[u("span",Nb,[w(z,{name:a[n.value.type],size:15},null,8,["name"])]),u("div",Bb,[u("strong",{title:o(Dl)(n.value,o(S).template.fields)},g(o(Dl)(n.value,o(S).template.fields)),9,Fb),u("span",Vb,g({text:o(r)("Text box"),barcode:o(r)("Barcode"),qr:o(r)("QR code"),line:o(r)("Line"),rect:o(r)("Rectangle"),image:o(r)("Image")}[n.value.type]),1)]),u("button",{class:"icon-btn",title:o(r)("Duplicate (Ctrl D)"),onClick:k[6]||(k[6]=(...v)=>o($s)&&o($s)(...v))},[w(z,{name:"copy",size:15})],8,qb),u("button",{class:"icon-btn danger",title:o(r)("Delete (Del)"),onClick:k[7]||(k[7]=(...v)=>o(Es)&&o(Es)(...v))},[w(z,{name:"trash",size:15})],8,jb)]),u("div",Ub,[u("div",Hb,[(y(),_(oe,null,be(H,v=>u("button",{key:v.m,class:"icon-btn",title:v.tl,onClick:C=>o($r)(v.m)},[w(z,{name:v.icon,size:15},null,8,["name"])],8,Kb)),64))]),u("div",Wb,[u("button",{class:"icon-btn",title:o(r)("Bring to front"),onClick:k[8]||(k[8]=v=>o(Lr)("front"))},[w(z,{name:"front",size:15})],8,Gb),u("button",{class:"icon-btn",title:o(r)("Send to back"),onClick:k[9]||(k[9]=v=>o(Lr)("back"))},[w(z,{name:"back",size:15})],8,Qb)])]),l.value?(y(),Te(et,{key:0,title:o(r)("Content")},{default:_e(()=>[u("div",Jb,[u("span",Xb,g(o(r)("Source")),1),Me(u("select",{"onUpdate:modelValue":k[10]||(k[10]=v=>n.value.source=v),class:"select",onChange:p},[(y(!0),_(oe,null,be(d.value,v=>(y(),_("optgroup",{key:v.label,label:v.label},[(y(!0),_(oe,null,be(v.fields,C=>(y(),_("option",{key:C.key,value:C.key},g(C.label),9,Zb))),128))],8,Yb))),128))],544),[[nn,n.value.source]])]),n.value.source==="free"?Me((y(),_("textarea",{key:0,"onUpdate:modelValue":k[11]||(k[11]=v=>n.value.text=v),class:"textarea",rows:"2",placeholder:o(r)("Enter the text")},null,8,e0)),[[At,n.value.text]]):j("",!0),u("div",t0,[u("span",n0,g(o(r)("Prefix")),1),Me(u("input",{"onUpdate:modelValue":k[12]||(k[12]=v=>n.value.prefix=v),class:"input",placeholder:f[n.value.type],title:m[n.value.type],spellcheck:"false"},null,8,s0),[[At,n.value.prefix]])]),w(jt,{"model-value":n.value.type,options:x,stretch:"",title:o(r)("Rendering"),"onUpdate:modelValue":P},null,8,["model-value","title"])]),_:1},8,["title"])):j("",!0),w(et,{title:o(r)("Position and size")},{default:_e(()=>[u("div",l0,[w(Ae,{modelValue:n.value.x,"onUpdate:modelValue":k[13]||(k[13]=v=>n.value.x=v),label:"X",unit:"mm",step:.5,title:o(r)("Horizontal position")},null,8,["modelValue","title"]),w(Ae,{modelValue:n.value.y,"onUpdate:modelValue":k[14]||(k[14]=v=>n.value.y=v),label:"Y",unit:"mm",step:.5,title:o(r)("Vertical position")},null,8,["modelValue","title"]),w(Ae,{modelValue:n.value.w,"onUpdate:modelValue":k[15]||(k[15]=v=>n.value.w=v),label:o(r)("W"),unit:"mm",step:.5,min:.2,title:o(r)("Width")},null,8,["modelValue","label","title"]),w(Ae,{modelValue:n.value.h,"onUpdate:modelValue":k[16]||(k[16]=v=>n.value.h=v),label:o(r)("H"),unit:"mm",step:.5,min:.2,title:o(r)("Height")},null,8,["modelValue","label","title"])]),u("div",o0,[w(bn,{modelValue:n.value.locked,"onUpdate:modelValue":k[17]||(k[17]=v=>n.value.locked=v)},{default:_e(()=>[J(g(o(r)("Lock")),1)]),_:1},8,["modelValue"]),k[43]||(k[43]=u("span",{class:"spacer"},null,-1)),w(bn,{modelValue:n.value.hidden,"onUpdate:modelValue":k[18]||(k[18]=v=>n.value.hidden=v)},{default:_e(()=>[J(g(o(r)("Hide")),1)]),_:1},8,["modelValue"])])]),_:1},8,["title"]),i.value?(y(),Te(et,{key:1,title:n.value.type==="barcode"?o(r)("Text under the code"):o(r)("Typography")},{default:_e(()=>[Me(u("select",{"onUpdate:modelValue":k[19]||(k[19]=v=>s.value.font=v),class:"select",title:o(r)("Font"),style:ze({fontFamily:o(Nr).find(v=>v.id===s.value.font)?.css})},[(y(!0),_(oe,null,be(o(Nr),v=>(y(),_("option",{key:v.id,value:v.id},g(v.label),9,r0))),128))],12,i0),[[nn,s.value.font]]),u("div",a0,[w(Ae,{modelValue:s.value.size,"onUpdate:modelValue":k[20]||(k[20]=v=>s.value.size=v),label:o(r)("Size"),unit:"pt",step:.5,min:2,max:400,decimals:2,title:o(r)("Size in points")},null,8,["modelValue","label","title"]),Me(u("select",{"onUpdate:modelValue":k[21]||(k[21]=v=>s.value.weight=v),class:"select",title:o(r)("Weight")},[(y(!0),_(oe,null,be(o(W1),v=>(y(),_("option",{key:v.value,value:v.value},g(v.label),9,c0))),128))],8,u0),[[nn,s.value.weight,void 0,{number:!0}]])]),n.value.type==="text"?(y(),_("div",d0,[w(Ae,{modelValue:s.value.lineHeight,"onUpdate:modelValue":k[22]||(k[22]=v=>s.value.lineHeight=v),label:o(r)("Lead."),step:.05,min:.6,max:3,title:o(r)("Leading (multiple of the font size)")},null,8,["modelValue","label","title"]),w(Ae,{modelValue:s.value.letterSpacing,"onUpdate:modelValue":k[23]||(k[23]=v=>s.value.letterSpacing=v),label:o(r)("Track."),unit:"pt",step:.1,min:-2,max:10,title:o(r)("Tracking (letter spacing)")},null,8,["modelValue","label","title"])])):j("",!0),u("div",f0,[w(jt,{modelValue:s.value.align,"onUpdate:modelValue":k[24]||(k[24]=v=>s.value.align=v),options:n.value.type==="text"?M:M.slice(0,3),"icon-only":""},null,8,["modelValue","options"]),n.value.type==="text"?(y(),Te(jt,{key:0,modelValue:s.value.valign,"onUpdate:modelValue":k[25]||(k[25]=v=>s.value.valign=v),options:B,"icon-only":""},null,8,["modelValue"])):j("",!0)]),u("div",p0,[u("button",{class:fe(["icon-btn",{on:s.value.italic}]),title:o(r)("Italic"),onClick:k[26]||(k[26]=v=>s.value.italic=!s.value.italic)},[w(z,{name:"italic",size:15})],10,m0),n.value.type==="text"?(y(),_("button",{key:0,class:fe(["icon-btn",{on:s.value.uppercase}]),title:o(r)("Uppercase"),onClick:k[27]||(k[27]=v=>s.value.uppercase=!s.value.uppercase)},[w(z,{name:"caseUpper",size:15})],10,h0)):j("",!0),u("div",g0,[w(Un,{modelValue:s.value.color,"onUpdate:modelValue":k[28]||(k[28]=v=>s.value.color=v)},null,8,["modelValue"])])]),n.value.type==="text"?(y(),_("div",v0,[u("span",b0,g(o(r)("Overflow")),1),Me(u("select",{"onUpdate:modelValue":k[29]||(k[29]=v=>s.value.fit=v),class:"select"},[(y(),_(oe,null,be(N,v=>u("option",{key:v.value,value:v.value},g(v.label),9,y0)),64))],512),[[nn,s.value.fit]])])):j("",!0)]),_:1},8,["title"])):j("",!0),n.value.type==="barcode"||n.value.type==="qr"?(y(),Te(et,{key:2,title:o(r)("Code")},{default:_e(()=>[n.value.type==="barcode"?(y(),_("div",w0,[w(bn,{modelValue:n.value.code.showText,"onUpdate:modelValue":k[30]||(k[30]=v=>n.value.code.showText=v)},{default:_e(()=>[J(g(o(r)("Show the value under the code")),1)]),_:1},8,["modelValue"])])):j("",!0),u("div",_0,[u("span",x0,g(o(r)("Colour")),1),w(Un,{modelValue:s.value.color,"onUpdate:modelValue":k[31]||(k[31]=v=>s.value.color=v)},null,8,["modelValue"])]),u("p",k0,g(o(r)("Simulated rendering: stable pattern derived from the value, not readable by a scanner.")),1)]),_:1},8,["title"])):j("",!0),n.value.type==="line"||n.value.type==="rect"?(y(),Te(et,{key:3,title:o(r)("Stroke")},{default:_e(()=>[u("div",C0,[w(Ae,{modelValue:n.value.shape.strokeWidth,"onUpdate:modelValue":k[32]||(k[32]=v=>n.value.shape.strokeWidth=v),label:o(r)("Thick."),unit:"mm",step:.05,min:0,max:20,title:o(r)("Stroke thickness")},null,8,["modelValue","label","title"]),Me(u("select",{"onUpdate:modelValue":k[33]||(k[33]=v=>n.value.shape.dash=v),class:"select",title:o(r)("Stroke style")},[(y(),_(oe,null,be(q,v=>u("option",{key:v.value,value:v.value},g(v.label),9,M0)),64))],8,S0),[[nn,n.value.shape.dash]])]),u("div",T0,[u("span",P0,g(o(r)("Colour")),1),w(Un,{modelValue:n.value.shape.strokeColor,"onUpdate:modelValue":k[34]||(k[34]=v=>n.value.shape.strokeColor=v)},null,8,["modelValue"])]),n.value.type==="rect"?(y(),_(oe,{key:0},[u("div",E0,[u("span",$0,g(o(r)("Background")),1),w(Un,{modelValue:n.value.shape.fill,"onUpdate:modelValue":k[35]||(k[35]=v=>n.value.shape.fill=v),"allow-none":""},null,8,["modelValue"])]),u("div",A0,[u("span",L0,g(o(r)("Corners")),1),w(Ae,{modelValue:s.value.radius,"onUpdate:modelValue":k[36]||(k[36]=v=>s.value.radius=v),unit:"mm",step:.5,min:0},null,8,["modelValue"])])],64)):j("",!0),n.value.type==="line"?(y(),_("p",R0,g(o(r)("The line follows the longer side of its box: horizontal if the box is wider than it is tall.")),1)):j("",!0)]),_:1},8,["title"])):j("",!0),n.value.type==="image"?(y(),Te(et,{key:4,title:o(r)("Image")},{default:_e(()=>[w(jt,{modelValue:n.value.fit,"onUpdate:modelValue":k[37]||(k[37]=v=>n.value.fit=v),options:c,stretch:"",title:o(r)("Image fit")},null,8,["modelValue","title"])]),_:1},8,["title"])):j("",!0),n.value.type!=="line"&&n.value.type!=="rect"?(y(),Te(et,{key:5,title:o(r)("Box")},{default:_e(()=>[u("div",z0,[u("span",I0,g(o(r)("Background")),1),w(Un,{modelValue:s.value.bg,"onUpdate:modelValue":k[38]||(k[38]=v=>s.value.bg=v),"allow-none":""},null,8,["modelValue"])]),u("div",D0,[w(Ae,{modelValue:s.value.padding,"onUpdate:modelValue":k[39]||(k[39]=v=>s.value.padding=v),label:o(r)("Padding"),unit:"mm",step:.1,min:0,max:50,title:o(r)("Inner padding")},null,8,["modelValue","label","title"]),w(Ae,{modelValue:s.value.radius,"onUpdate:modelValue":k[40]||(k[40]=v=>s.value.radius=v),label:o(r)("Corners"),unit:"mm",step:.5,min:0,title:o(r)("Corner radius")},null,8,["modelValue","label","title"])]),u("div",O0,[w(Ae,{modelValue:s.value.borderWidth,"onUpdate:modelValue":k[41]||(k[41]=v=>s.value.borderWidth=v),label:o(r)("Border"),unit:"mm",step:.05,min:0,max:10,title:o(r)("Border thickness")},null,8,["modelValue","label","title"]),w(Un,{modelValue:s.value.borderColor,"onUpdate:modelValue":k[42]||(k[42]=v=>s.value.borderColor=v)},null,8,["modelValue"])])]),_:1},8,["title"])):j("",!0)],64)):(y(),_(oe,{key:1},[u("div",xb,[u("span",kb,[w(z,{name:"layers",size:15})]),u("div",Cb,[u("strong",null,g(o(r)("{n} elements",{n:t.value.length})),1),u("span",Sb,g(o(r)("Multiple selection")),1)]),u("button",{class:"icon-btn",title:o(r)("Duplicate (Ctrl D)"),onClick:k[0]||(k[0]=(...v)=>o($s)&&o($s)(...v))},[w(z,{name:"copy",size:15})],8,Mb),u("button",{class:"icon-btn danger",title:o(r)("Delete (Del)"),onClick:k[1]||(k[1]=(...v)=>o(Es)&&o(Es)(...v))},[w(z,{name:"trash",size:15})],8,Tb)]),w(et,{title:o(r)("Align and distribute")},{default:_e(()=>[u("div",Pb,[u("div",Eb,[(y(),_(oe,null,be(H,v=>u("button",{key:v.m,class:"icon-btn",title:v.t,onClick:C=>o($r)(v.m)},[w(z,{name:v.icon,size:15},null,8,["name"])],8,$b)),64))])]),u("div",Ab,[u("div",Lb,[u("button",{class:"icon-btn",title:o(r)("Distribute horizontally (3 elements or more)"),disabled:t.value.length<3,onClick:k[2]||(k[2]=v=>o(Ar)("x"))},[w(z,{name:"distributeH",size:15})],8,Rb),u("button",{class:"icon-btn",title:o(r)("Distribute vertically (3 elements or more)"),disabled:t.value.length<3,onClick:k[3]||(k[3]=v=>o(Ar)("y"))},[w(z,{name:"distributeV",size:15})],8,zb)]),u("span",Ib,g(o(r)("Aligned to the bounds of the selection")),1)])]),_:1},8,["title"]),w(et,{title:o(r)("Position")},{default:_e(()=>[u("div",Db,[w(Ae,{label:"X",unit:"mm","model-value":o(Be)(A.value.x),"onUpdate:modelValue":k[4]||(k[4]=v=>O("x",v))},null,8,["model-value"]),w(Ae,{label:"Y",unit:"mm","model-value":o(Be)(A.value.y),"onUpdate:modelValue":k[5]||(k[5]=v=>O("y",v))},null,8,["model-value"])])]),_:1},8,["title"])],64)):(y(),_("div",vb,[u("div",bb,[w(z,{name:"cursor",size:20})]),u("div",yb,g(o(r)("No element selected")),1),u("div",wb,[J(g(o(r)("Click an element on the label, or draw a frame to select several."))+" ",1),u("span",{innerHTML:o(r)("{key} selects everything.",{key:N0})},null,8,_b)])])),w(hb)]))}},F0=$e(B0,[["__scopeId","data-v-1b2a5e4a"]]),V0={class:"prow"},q0={class:"lbl"},j0={class:"prow"},U0={class:"lbl"},H0=["value"],K0={value:"",disabled:""},W0=["value"],G0={class:"size-row"},Q0=["title"],J0={class:"hint"},X0={class:"prow"},Y0={class:"lbl"},Z0={class:"prow"},ey={class:"lbl"},ty={class:"prow"},ny={class:"lbl"},sy={key:0,class:"note warn"},ly={key:1,class:"hint"},oy={__name:"LabelProps",setup(e){const t=V(()=>S.template.label),n=V(()=>bl.find(c=>Math.abs(c.w-t.value.width)<.01&&Math.abs(c.h-t.value.height)<.01)?.id||""),s=V(()=>bl.find(c=>Math.abs(c.h-t.value.width)<.01&&Math.abs(c.w-t.value.height)<.01));function l(c){const d=bl.find(p=>p.id===c);d&&Rr(d.w,d.h)}function i(){Rr(t.value.height,t.value.width)}const a=V(()=>{const c=t.value.safety;return S.template.elements.filter(d=>!d.hidden&&(d.x<c-.01||d.y<c-.01||d.x+d.w>t.value.width-c+.01||d.y+d.h>t.value.height-c+.01)).length});return(c,d)=>(y(),_("div",null,[w(et,{title:o(r)("Template")},{default:_e(()=>[u("div",V0,[u("span",q0,g(o(r)("Name")),1),Me(u("input",{"onUpdate:modelValue":d[0]||(d[0]=p=>o(S).template.name=p),class:"input",spellcheck:"false"},null,512),[[At,o(S).template.name]])])]),_:1},8,["title"]),w(et,{title:o(r)("Label size")},{default:_e(()=>[u("div",j0,[u("span",U0,g(o(r)("Preset")),1),u("select",{class:"select",value:n.value,onChange:d[1]||(d[1]=p=>l(p.target.value))},[u("option",K0,g(s.value?o(r)("{name} (rotated)",{name:s.value.label}):o(r)("Custom size")),1),(y(!0),_(oe,null,be(o(bl),p=>(y(),_("option",{key:p.id,value:p.id},g(p.label),9,W0))),128))],40,H0)]),u("div",G0,[w(Ae,{"model-value":t.value.width,label:o(r)("W"),unit:"mm",step:1,min:o(ko),max:o(Co),title:o(r)("Width"),"onUpdate:modelValue":d[2]||(d[2]=p=>t.value.width=p)},null,8,["model-value","label","min","max","title"]),u("button",{class:"icon-btn",title:o(r)("Swap width and height"),onClick:i},[w(z,{name:"swap",size:15})],8,Q0),w(Ae,{"model-value":t.value.height,label:o(r)("H"),unit:"mm",step:1,min:o(ko),max:o(Co),title:o(r)("Height"),"onUpdate:modelValue":d[3]||(d[3]=p=>t.value.height=p)},null,8,["model-value","label","min","max","title"])]),u("p",J0,g(o(r)("From {min} to {max} mm (full A3 page).",{min:o(ko),max:o(Co)})),1)]),_:1},8,["title"]),w(et,{title:o(r)("Appearance")},{default:_e(()=>[u("div",X0,[u("span",Y0,g(o(r)("Background")),1),w(Un,{modelValue:t.value.bg,"onUpdate:modelValue":d[4]||(d[4]=p=>t.value.bg=p)},null,8,["modelValue"])]),u("div",Z0,[u("span",ey,g(o(r)("Rounded corners")),1),w(Ae,{modelValue:t.value.radius,"onUpdate:modelValue":d[5]||(d[5]=p=>t.value.radius=p),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),w(bn,{modelValue:t.value.showCut,"onUpdate:modelValue":d[6]||(d[6]=p=>t.value.showCut=p)},{default:_e(()=>[J(g(o(r)("Show the cut border")),1)]),_:1},8,["modelValue"])]),_:1},8,["title"]),w(et,{title:o(r)("Safety margin")},{default:_e(()=>[u("div",ty,[u("span",ny,g(o(r)("Margin")),1),w(Ae,{modelValue:t.value.safety,"onUpdate:modelValue":d[7]||(d[7]=p=>t.value.safety=p),unit:"mm",step:.5,min:0,max:50},null,8,["modelValue"])]),w(bn,{modelValue:t.value.showSafety,"onUpdate:modelValue":d[8]||(d[8]=p=>t.value.showSafety=p)},{default:_e(()=>[J(g(o(r)("Show the margin (dotted line)")),1)]),_:1},8,["modelValue"]),a.value?(y(),_("div",sy,[w(z,{name:"warning",size:14}),u("span",null,g(o(ot)("{n} element extends beyond the safety margin; trimming may crop it.","{n} elements extend beyond the safety margin; trimming may crop them.",a.value)),1)])):(y(),_("p",ly,g(o(r)("Inner area where content is safe from cutting tolerances.")),1))]),_:1},8,["title"])]))}},iy=$e(oy,[["__scopeId","data-v-7f696794"]]),ry={key:0,class:"g2"},ay={class:"g2"},uy=["title"],cy={class:"g2"},dy={class:"g2"},fy={class:"summary"},py={class:"big"},my={class:"hint"},hy={key:0,class:"note warn"},gy={key:1,class:"note warn"},vy={class:"g2"},by={class:"hint"},yy={class:"row"},wy={class:"recs"},_y={class:"rec"},xy=["checked","onChange"],ky={class:"rnum"},Cy=["title"],Sy={key:0,class:"rid"},My={class:"hint"},Ty={class:"print-box"},Py=["innerHTML"],Ey=["disabled"],$y={class:"hint"},Ay={__name:"SheetProps",setup(e){const t=V(()=>S.template.sheet),n=V(()=>S.template.label),s=V(()=>In(t.value,n.value)),l=V(()=>Ci(s.value,t.value,Ue)),i=V(()=>l.value.reduce((P,A)=>P+A.count,0)),a=V(()=>oo(t.value,Ue)),c=V(()=>Ue.map(Hf)),d=[...Si.map(P=>({value:P.id,label:P.id})),{value:"custom",label:r("Custom")}],p=[{value:"portrait",label:r("Portrait"),icon:"portrait"},{value:"landscape",label:r("Landscape"),icon:"landscape"}],f=[{value:"successive",label:r("In sequence"),title:r("Records one after another, each repeated by the number of copies")},{value:"page",label:r("One sheet per record"),title:r("Each record fills a whole sheet")}];function m(P){P&&(t.value.cols=Math.max(1,s.value.cols),t.value.rows=Math.max(1,s.value.rows)),t.value.force=P}function x(){const P=s.value.paper,A=t.value.margins,O=s.value.usedW,G=s.value.usedH;A.left=A.right=Be(Math.max(0,(P.w-O)/2)),A.top=A.bottom=Be(Math.max(0,(P.h-G)/2))}function M(P){const A=new Set(a.value);A.has(P)?A.delete(P):A.add(P);const O=Ue.map((G,k)=>k).filter(G=>A.has(G));t.value.records=O.length===Ue.length?null:O}function B(P){t.value.records=P?null:[]}const N=V(()=>s.value.outsidePaper?r("Some labels fall outside the paper (in red in the preview)."):s.value.overflowX&&s.value.overflowY?r("The grid overflows the margins in width and in height."):s.value.overflowX?r("The grid overflows the margins in width."):r("The grid overflows the margins in height.")),q=V(()=>{const P={w:Je(s.value.usedW,1),h:Je(s.value.usedH,1),aw:Je(s.value.availW,1),ah:Je(s.value.availH,1)};return t.value.force?r("Footprint {w} × {h} mm of {aw} × {ah} mm usable",P):r("Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically",P)}),H=V(()=>r("{labels} on {sheets}",{labels:ot("<strong>{n}</strong> label","<strong>{n}</strong> labels",i.value),sheets:ot("<strong>{n}</strong> sheet","<strong>{n}</strong> sheets",l.value.length)}));return(P,A)=>(y(),_("div",null,[w(et,{title:o(r)("Paper")},{default:_e(()=>[w(jt,{modelValue:t.value.paper,"onUpdate:modelValue":A[0]||(A[0]=O=>t.value.paper=O),options:d,stretch:""},null,8,["modelValue"]),t.value.paper==="custom"?(y(),_("div",ry,[w(Ae,{modelValue:t.value.custom.w,"onUpdate:modelValue":A[1]||(A[1]=O=>t.value.custom.w=O),label:o(r)("W"),unit:"mm",step:1,min:20,max:1e3,title:o(r)("Paper width")},null,8,["modelValue","label","title"]),w(Ae,{modelValue:t.value.custom.h,"onUpdate:modelValue":A[2]||(A[2]=O=>t.value.custom.h=O),label:o(r)("H"),unit:"mm",step:1,min:20,max:1e3,title:o(r)("Paper height")},null,8,["modelValue","label","title"])])):j("",!0),w(jt,{modelValue:t.value.orientation,"onUpdate:modelValue":A[3]||(A[3]=O=>t.value.orientation=O),options:p,stretch:""},null,8,["modelValue"]),w(bn,{modelValue:t.value.allowPaperChange,"onUpdate:modelValue":A[4]||(A[4]=O=>t.value.allowPaperChange=O),title:o(r)("The “Print labels” screen will then offer A5, A4 or A3")},{default:_e(()=>[J(g(o(r)("Allow choosing the paper when printing")),1)]),_:1},8,["modelValue","title"])]),_:1},8,["title"]),w(et,{title:o(r)("Sheet margins")},{default:_e(()=>[u("div",ay,[w(Ae,{modelValue:t.value.margins.top,"onUpdate:modelValue":A[5]||(A[5]=O=>t.value.margins.top=O),label:o(r)("Top"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),w(Ae,{modelValue:t.value.margins.bottom,"onUpdate:modelValue":A[6]||(A[6]=O=>t.value.margins.bottom=O),label:o(r)("Bottom"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),w(Ae,{modelValue:t.value.margins.left,"onUpdate:modelValue":A[7]||(A[7]=O=>t.value.margins.left=O),label:o(r)("Left"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"]),w(Ae,{modelValue:t.value.margins.right,"onUpdate:modelValue":A[8]||(A[8]=O=>t.value.margins.right=O),label:o(r)("Right"),unit:"mm",step:.5,min:0},null,8,["modelValue","label"])]),u("button",{class:"btn ghost small",title:o(r)("Even out the margins to centre the grid of labels"),onClick:x},[w(z,{name:"center",size:14}),J(" "+g(o(r)("Centre the grid on the page")),1)],8,uy)]),_:1},8,["title"]),w(et,{title:o(r)("Spacing")},{default:_e(()=>[u("div",cy,[w(Ae,{modelValue:t.value.gap.h,"onUpdate:modelValue":A[9]||(A[9]=O=>t.value.gap.h=O),label:o(r)("Horiz."),unit:"mm",step:.5,min:0,title:o(r)("Space between columns")},null,8,["modelValue","label","title"]),w(Ae,{modelValue:t.value.gap.v,"onUpdate:modelValue":A[10]||(A[10]=O=>t.value.gap.v=O),label:o(r)("Vert."),unit:"mm",step:.5,min:0,title:o(r)("Space between rows")},null,8,["modelValue","label","title"])])]),_:1},8,["title"]),w(et,{title:o(r)("Grid")},{default:_e(()=>[w(bn,{"model-value":t.value.force,"onUpdate:modelValue":m},{default:_e(()=>[J(g(o(r)("Force the number of columns and rows")),1)]),_:1},8,["model-value"]),u("div",dy,[w(Ae,{"model-value":t.value.force?t.value.cols:s.value.autoCols,label:o(r)("Cols"),step:1,min:1,max:50,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":A[11]||(A[11]=O=>t.value.cols=O)},null,8,["model-value","label","disabled"]),w(Ae,{"model-value":t.value.force?t.value.rows:s.value.autoRows,label:o(r)("Rows"),step:1,min:1,max:100,decimals:0,disabled:!t.value.force,"onUpdate:modelValue":A[12]||(A[12]=O=>t.value.rows=O)},null,8,["model-value","label","disabled"])]),u("div",fy,[u("div",py,[J(g(s.value.cols)+" × "+g(s.value.rows)+" ",1),u("span",null,g(o(r)("= {n} labels per sheet",{n:s.value.perPage})),1)]),u("div",my,g(q.value),1)]),s.value.overflowX||s.value.overflowY||s.value.outsidePaper?(y(),_("div",hy,[w(z,{name:"warning",size:14}),u("span",null,g(N.value)+" "+g(o(r)("Reduce the grid, the margins or the spacing.")),1)])):s.value.perPage?j("",!0):(y(),_("div",gy,[w(z,{name:"warning",size:14}),u("span",null,g(o(r)("No label fits in the usable area.")),1)]))]),_:1},8,["title"]),w(et,{title:o(r)("Fill order")},{default:_e(()=>[w(jt,{modelValue:t.value.fill,"onUpdate:modelValue":A[13]||(A[13]=O=>t.value.fill=O),options:f,stretch:""},null,8,["modelValue"]),u("div",vy,[w(Ae,{modelValue:t.value.copies,"onUpdate:modelValue":A[14]||(A[14]=O=>t.value.copies=O),label:o(r)("Copies"),step:1,min:1,max:999,decimals:0,disabled:t.value.fill==="page",title:o(r)("Number of labels per record")},null,8,["modelValue","label","disabled","title"]),w(Ae,{"model-value":t.value.start+1,label:o(r)("1st cell"),step:1,min:1,max:Math.max(1,s.value.perPage),decimals:0,title:o(r)("First free cell on a partly used sheet"),"onUpdate:modelValue":A[15]||(A[15]=O=>t.value.start=O-1)},null,8,["model-value","label","max","title"])]),u("p",by,g(o(r)("Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.")),1)]),_:1},8,["title"]),w(et,{title:o(r)("Records ({n}/{total})",{n:a.value.length,total:o(Ue).length})},{default:_e(()=>[u("div",yy,[u("button",{class:"btn ghost small",onClick:A[16]||(A[16]=O=>B(!0))},g(o(r)("Select all")),1),u("button",{class:"btn ghost small",onClick:A[17]||(A[17]=O=>B(!1))},g(o(r)("Select none")),1)]),u("ul",wy,[(y(!0),_(oe,null,be(o(Ue),(O,G)=>(y(),_("li",{key:G},[u("label",_y,[u("input",{type:"checkbox",checked:a.value.includes(G),onChange:k=>M(G)},null,40,xy),u("span",ky,g(G+1),1),u("span",{class:"rtxt",title:o(Il)(O)},[c.value[G]?(y(),_("span",Sy,g(c.value[G].id),1)):j("",!0),u("span",My,g(c.value[G]?c.value[G].summary:o(Il)(O)),1)],8,Cy)])]))),128))])]),_:1},8,["title"]),u("div",Ty,[u("div",{class:"totals",innerHTML:H.value},null,8,Py),u("button",{class:"btn primary",disabled:!i.value,onClick:A[18]||(A[18]=(...O)=>o(Ys)&&o(Ys)(...O))},[w(z,{name:"print",size:15}),J(" "+g(o(r)("Print the sheet")),1)],8,Ey),u("p",$y,g(o(r)("In the print dialog: 100% scale, no margins or headers.")),1)])]))}},Ly=$e(Ay,[["__scopeId","data-v-90a1c5d0"]]),Ry={class:"props"},zy={class:"tabs",role:"tablist"},Iy=["aria-selected","onClick"],Dy={key:0,class:"badge"},Oy=["title"],Ny={class:"body scroll"},By={__name:"PropertiesPanel",setup(e){const t=[{id:"element",label:r("Element"),icon:"cursor"},{id:"label",label:r("Label"),icon:"label"},{id:"sheet",label:r("Sheet"),icon:"sheet"}],n=V(()=>S.ui.selected.length);return(s,l)=>(y(),_("aside",Ry,[u("nav",zy,[(y(),_(oe,null,be(t,i=>u("button",{key:i.id,role:"tab","aria-selected":o(S).ui.panelTab===i.id,class:fe({on:o(S).ui.panelTab===i.id}),onClick:a=>o(S).ui.panelTab=i.id},[w(z,{name:i.icon,size:14},null,8,["name"]),u("span",null,g(i.label),1),i.id==="element"&&n.value?(y(),_("span",Dy,g(n.value),1)):j("",!0)],10,Iy)),64)),u("button",{class:"icon-btn sm close",title:o(r)("Collapse the panel"),onClick:l[0]||(l[0]=i=>o(S).ui.panelOpen=!1)},[w(z,{name:"chevronRight",size:14})],8,Oy)]),u("div",Ny,[o(S).ui.panelTab==="element"?(y(),Te(F0,{key:0})):o(S).ui.panelTab==="label"?(y(),Te(iy,{key:1})):(y(),Te(Ly,{key:2}))])]))}},Fy=$e(By,[["__scopeId","data-v-2f1aa914"]]),Vy={class:"app"},qy={key:0,class:"unknown"},jy={class:"main"},Uy={class:"work"},Hy={class:"center"},Ky=["title"],Wy={__name:"EditorScreen",setup(e){const t=V(()=>ae?lp(S.template):[]);gr(()=>!Go.value||window.confirm(r("The template has unsaved changes. Close anyway?"))),$t(()=>gr(null));const n=d=>{const p=d.target;return p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA"||p.tagName==="SELECT"||p.isContentEditable)},s=Z(null),l=Z(null);function i(d){const p=d.ctrlKey||d.metaKey,f=d.key.length===1?d.key.toLowerCase():d.key;if(p&&f==="s"){s.value?.onKey(d);return}if(p&&f==="p"){d.preventDefault(),Ys();return}if(n(d))return;if(p&&f==="z"){d.preventDefault(),d.shiftKey?Nl():Wo();return}if(p&&f==="y"){d.preventDefault(),Nl();return}if(p&&(f==="0"||d.code==="Digit0"||d.code==="Numpad0")){d.preventDefault(),l.value?.fit();return}if(p&&(f==="1"||d.code==="Digit1"||d.code==="Numpad1")){d.preventDefault(),l.value?.actual();return}if(p&&(f==="="||f==="+"||d.code==="NumpadAdd")){d.preventDefault(),l.value?.zoomIn();return}if(p&&(f==="-"||d.code==="NumpadSubtract")){d.preventDefault(),l.value?.zoomOut();return}if(f===" "){d.preventDefault(),S.ui.spaceDown=!0;return}if(S.ui.view!=="label")return;if(p&&f==="d"){d.preventDefault(),$s();return}if(p&&f==="a"){d.preventDefault(),Xp();return}if(f==="Delete"||f==="Backspace"){S.ui.selected.length&&(d.preventDefault(),Es());return}if(f==="Escape"){S.ui.selected=[];return}const m=d.shiftKey?5:.5,x={ArrowLeft:[-m,0],ArrowRight:[m,0],ArrowUp:[0,-m],ArrowDown:[0,m]};x[f]&&S.ui.selected.length&&(d.preventDefault(),nm(...x[f]))}function a(d){d.key===" "&&(S.ui.spaceDown=!1)}function c(){S.ui.spaceDown=!1}return Lt(()=>{window.addEventListener("keydown",i),window.addEventListener("keyup",a),window.addEventListener("blur",c)}),$t(()=>{window.removeEventListener("keydown",i),window.removeEventListener("keyup",a),window.removeEventListener("blur",c)}),st(()=>S.ui.selected.length,(d,p)=>{d&&!p&&S.ui.view==="label"&&(S.ui.panelTab="element")}),(d,p)=>(y(),_("div",Vy,[w(yv,{ref_key:"toolbar",ref:s},null,512),t.value.length?(y(),_("div",qy,[w(z,{name:"warning",size:14}),J(" "+g(o(r)("Unknown fields in this template, printed empty: {list}. Replace them with fields from the palette.",{list:t.value.join(", ")})),1)])):j("",!0),u("div",jy,[w(e1),u("div",Uy,[u("div",Hy,[o(S).ui.view==="label"?(y(),Te(A1,{key:0,ref_key:"view",ref:l},null,512)):(y(),Te(K1,{key:1,ref_key:"view",ref:l},null,512))]),o(S).ui.panelOpen?(y(),Te(Fy,{key:0})):(y(),_("button",{key:1,class:"reopen",title:o(r)("Show properties"),onClick:p[0]||(p[0]=f=>o(S).ui.panelOpen=!0)},[w(z,{name:"chevronLeft",size:14}),u("span",null,g(o(r)("Properties")),1)],8,Ky))])])]))}},Gy=$e(Wy,[["__scopeId","data-v-8142642a"]]),Qy={class:"pscreen"},Jy={class:"ctxbar"},Xy=["title"],Yy={class:"ctitle"},Zy={class:"ccount"},ew=["title"],tw={class:"scroll"},nw={key:0,class:"wrap"},sw={class:"head"},lw={key:0,class:"note warn"},ow={key:1,class:"empty"},iw={key:0},rw={key:1},aw={key:1,class:"wrap step2"},uw={class:"preview"},cw={class:"side"},dw={class:"model"},fw={class:"mthumb"},pw={class:"mname"},mw={class:"msub"},hw={class:"field"},gw={class:"flabel"},vw={class:"stepper"},bw=["disabled","title"],yw=["disabled","title"],ww={key:0,class:"field col"},_w={class:"flabel"},xw={class:"field col"},kw={class:"hint"},Cw=["title","onClick"],Sw=["innerHTML"],Mw={key:1,class:"note warn"},Tw={key:2,class:"note warn"},Pw={class:"grow"},Ew={key:3,class:"note"},$w={key:4,class:"note warn"},Aw={class:"summary"},Lw=["disabled"],Rw=["disabled"],zw=["disabled"],Iw={key:6,class:"note warn"},Dw={class:"grow"},Ow=["href"],Nw={class:"hint center"},Br="labelstudio.print.last",Bw={__name:"PrintScreen",setup(e){const t=Z(null),n=V(()=>Ve.templateId&&Ve.templateId!=="fichier"?tt(Ve.templateId):null),s=V(()=>(Ve.templateId==="fichier"?t.value:n.value?.template)||null),l=V(()=>Ve.templateId==="fichier"?"file":n.value?.scope),{ctx:i,recs:a,otherType:c,shownCount:d,copies:p,started:f,start:m,paper:x,blockedUrl:M,sheet:B,layout:N,totalPages:q,total:H,busy:P,busyLabel:A,run:O,canCancel:G,cancel:k,cancelling:v,goBack:C,nLabels:T,nSheets:F,nRecords:X}=Vu({template:s,entry:n,fromFile:V(()=>l.value==="file"),device:"desktop",resetCopies:!0,failMessage:r("Printing failed"),where:"PrintScreen.print"});function Q(ue){ue.id&&tt(ue.id)?(localStorage.setItem(Br,ue.id),en("print",ue.id)):(t.value=ue,en("print","fichier"))}const se=V(()=>Si.map(ue=>({value:ue.id,label:ue.id}))),we=ue=>In({...s.value.sheet,paper:ue},s.value.label).perPage>0,Ie=()=>O(!1),ke=()=>O(!0),Pe=V(()=>Ru(q.value)==="browser"),he=ue=>{(ue.ctrlKey||ue.metaKey)&&ue.key.toLowerCase()==="p"&&s.value&&(ue.preventDefault(),Ie())};Lt(()=>window.addEventListener("keydown",he)),$t(()=>window.removeEventListener("keydown",he));function De(){hs(s.value,{asNew:l.value==="file"}),en("editor")}async function Ye(){await Tu(i.value.table||null),en("editor")}const ct=localStorage.getItem(Br),je=V(()=>!Ke.items.some(ue=>!ae||!ue.table||!i.value.table||ue.table===i.value.table)),ge=V(()=>Object.keys(i.value.types||{}).join(", ")),Rt=V(()=>i.value.kind==="set"?ot("Choose a label template for the {n} record of the set.","Choose a label template for the {n} records of the set.",d.value):ot("Choose a label template for the {n} result of the search.","Choose a label template for the {n} results of the search.",d.value)),Ee=V(()=>ot("Printing starts at cell {cell} ({n} cell left blank).","Printing starts at cell {cell} ({n} cells left blank).",m.value,{cell:`<strong>${m.value+1}</strong>`}));return(ue,le)=>(y(),_("div",Qy,[u("div",Jy,[u("button",{class:"back",title:o(ae)?o(i).back:o(r)("{label} (simulation)",{label:o(i).back}),onClick:le[0]||(le[0]=(...ve)=>o(C)&&o(C)(...ve))},[w(z,{name:"arrowLeft",size:15}),J(g(o(i).back),1)],8,Xy),le[13]||(le[13]=u("span",{class:"vsep"},null,-1)),u("span",{class:fe(["kind",o(i).kind])},[w(z,{name:o(i).kind==="set"?"layers":"search",size:13},null,8,["name"]),J(g(o(i).kindLabel),1)],2),u("span",Yy,g(o(i).title),1),u("span",Zy,"· "+g(o(X)(o(d))),1),le[14]||(le[14]=u("span",{class:"spacer"},null,-1)),o(ls)()?(y(),_("button",{key:0,class:"link",title:o(r)("Create or edit label templates"),onClick:le[1]||(le[1]=ve=>o(en)("editor"))},[w(z,{name:"edit",size:14}),J(g(o(r)("Template editor")),1)],8,ew)):j("",!0),w(Uu)]),u("main",tw,[s.value?(y(),_("div",aw,[u("div",uw,[w(qu,{template:s.value,sheet:o(B),records:o(a),pickable:o(f),onStart:le[2]||(le[2]=ve=>m.value=ve)},null,8,["template","sheet","records","pickable"])]),u("aside",cw,[u("button",{class:"change",onClick:le[3]||(le[3]=ve=>o(en)("print"))},[w(z,{name:"chevronLeft",size:14}),J(g(o(r)("Change template")),1)]),u("div",dw,[u("div",fw,[w(Zs,{template:s.value,record:o(a)[0],"max-w":250,"max-h":120},null,8,["template","record"])]),u("div",pw,[J(g(s.value.name)+" ",1),u("span",{class:fe(["badge","b-"+l.value])},g(o(Xn)[l.value]?.badge),3)]),u("div",mw,g(o(r)("Label {w} × {h} mm · {n} per {paper} sheet",{w:o(Je)(s.value.label.width,1),h:o(Je)(s.value.label.height,1),n:o(N).perPage,paper:o(B).paper})),1)]),u("div",hw,[u("span",gw,g(o(r)("Copies per record")),1),u("div",vw,[u("button",{disabled:o(p)<=1,title:o(r)("Fewer copies"),onClick:le[4]||(le[4]=ve=>p.value--)},[w(z,{name:"minus",size:15})],8,bw),Me(u("input",{"onUpdate:modelValue":le[5]||(le[5]=ve=>nt(p)?p.value=ve:null),inputmode:"numeric",onChange:le[6]||(le[6]=ve=>p.value=Math.min(99,Math.max(1,Math.round(o(p))||1)))},null,544),[[At,o(p),void 0,{number:!0}]]),u("button",{disabled:o(p)>=99,title:o(r)("More copies"),onClick:le[7]||(le[7]=ve=>p.value++)},[w(z,{name:"plus",size:15})],8,yw)])]),s.value.sheet.allowPaperChange?(y(),_("div",ww,[u("span",_w,g(o(r)("Paper")),1),w(jt,{modelValue:o(x),"onUpdate:modelValue":le[8]||(le[8]=ve=>nt(x)?x.value=ve:null),options:se.value.filter(ve=>we(ve.value)),stretch:""},null,8,["modelValue","options"])])):j("",!0),u("div",xw,[w(bn,{modelValue:o(f),"onUpdate:modelValue":le[9]||(le[9]=ve=>nt(f)?f.value=ve:null)},{default:_e(()=>[J(g(o(r)("My sheet is already partly used")),1)]),_:1},8,["modelValue"]),o(f)?(y(),_(oe,{key:0},[u("p",kw,g(o(r)("Click the first free cell, here or on the preview.")),1),u("div",{class:"mini",style:ze({gridTemplateColumns:`repeat(${o(N).cols}, 1fr)`,aspectRatio:`${o(N).paper.w} / ${o(N).paper.h}`})},[(y(!0),_(oe,null,be(o(N).perPage,ve=>(y(),_("button",{key:ve,class:fe({used:ve-1<o(m),first:ve-1===o(m)}),title:o(r)("Cell {n}",{n:ve}),onClick:vt=>m.value=ve-1},null,10,Cw))),128))],4),u("p",{class:"hint",innerHTML:Ee.value},null,8,Sw)],64)):j("",!0)]),o(N).perPage?j("",!0):(y(),_("div",Mw,[w(z,{name:"warning",size:15}),u("span",null,g(o(r)("This template does not fit on this paper.")),1)])),o(re).recordsError?(y(),_("div",Tw,[w(z,{name:"warning",size:15}),u("span",Pw,[J(g(o(r)("The records could not be read: {message}",{message:o(re).recordsError.message}))+" ",1),u("button",{class:"link small",onClick:le[10]||(le[10]=ve=>o(yi)(s.value))},g(o(r)("Retry")),1)])])):j("",!0),o(re).loading?(y(),_("div",Ew,[w(z,{name:"clock",size:15}),u("span",null,g(o(r)("Reading records… {done} / {total}",{done:o(re).progress,total:o(re).ids.length})),1)])):j("",!0),o(c)?(y(),_("div",$w,[w(z,{name:"warning",size:15}),u("span",null,g(o(ot)("{n} record of another type will not be printed.","{n} records of another type will not be printed.",o(c))),1)])):j("",!0),u("div",Aw,[u("strong",null,g(o(T)(o(H))),1),J(" "+g(o(r)("on {sheets} of {paper}",{sheets:o(F)(o(q)),paper:o(B).paper})),1)]),u("button",{class:"btn primary big",disabled:!o(H)||!!o(P)||o(re).loading||!!o(re).recordsError,onClick:Ie},[w(z,{name:"print",size:18}),J(g(o(P)==="print"?o(A):o(r)("Print")),1)],8,Lw),u("button",{class:"btn big2",disabled:!o(H)||!!o(P)||o(re).loading||!!o(re).recordsError,onClick:ke},[w(z,{name:"download",size:16}),J(g(o(P)==="pdf"?o(A):o(r)("Download the PDF")),1)],8,Rw),o(G)?(y(),_("button",{key:5,class:"btn ghost big2",disabled:o(v),onClick:le[11]||(le[11]=(...ve)=>o(k)&&o(k)(...ve))},[w(z,{name:"close",size:15}),J(g(o(v)?o(r)("Cancelling…"):o(r)("Cancel printing")),1)],8,zw)):j("",!0),o(M)?(y(),_("div",Iw,[w(z,{name:"warning",size:15}),u("span",Dw,[J(g(o(r)("The browser blocked the new tab."))+" ",1),u("a",{href:o(M),target:"_blank",rel:"noopener",onClick:le[12]||(le[12]=ve=>M.value=null)},g(o(r)("Open the PDF")),9,Ow)])])):j("",!0),u("p",Nw,g(Pe.value?o(r)("When printing: 100% scale, no margins."):o(r)("The PDF opens in a new tab: print it at 100%, without fit-to-page.")),1),o(ls)()?(y(),_("button",{key:7,class:"link small",onClick:De},[w(z,{name:"edit",size:13}),J(g(o(r)("Edit this template")),1)])):j("",!0)])])):(y(),_("div",nw,[u("header",sw,[u("h1",null,g(o(r)("Print labels")),1),u("p",null,g(Rt.value)+" "+g(o(r)("The preview shows the first record.")),1)]),o(Ve).templateId&&o(Ke).ready?(y(),_("div",lw,[w(z,{name:"warning",size:15}),u("span",null,g(o(r)("This template no longer exists. Choose another one.")),1)])):j("",!0),o(Ke).ready&&je.value?(y(),_("div",ow,[w(z,{name:"label",size:28}),u("h2",null,g(ge.value?o(r)("No label template for records of type {types}.",{types:ge.value}):o(r)("No label template for the records of this table.")),1),o(ls)()?(y(),_("p",iw,g(o(r)("Create a first template in the editor.")),1)):(y(),_("p",rw,g(o(r)("Ask a labelStudio administrator to create a template or to share one with you.")),1)),o(ls)()?(y(),_("button",{key:2,class:"btn primary",onClick:Ye},[w(z,{name:"plus",size:15}),J(g(o(r)("Create a template")),1)])):j("",!0)])):j("",!0),o(Ke).ready?(y(),Te(ju,{key:2,"can-create":o(ls)(),record:o(a)[0],"selected-id":o(ct),"pick-label":o(r)("Use"),onPick:Q,onCreate:Ye},null,8,["can-create","record","selected-id","pick-label"])):j("",!0)]))])]))}},Fw=$e(Bw,[["__scopeId","data-v-b0992db4"]]),Vw={class:"install"},qw={class:"bar"},jw={class:"brand"},Uw={class:"title"},Hw={key:0,class:"note"},Kw={key:1},Ww={key:0},Gw={key:1},Qw={class:"list"},Jw=["disabled"],Xw={key:0},Yw={key:0,class:"hist"},Zw={class:"kv"},e_={key:0},t_={key:0},n_={key:1},s_={key:0},l_={key:1},o_=["innerHTML"],i_={class:"field"},r_=["disabled"],a_={key:0,class:"note ok"},u_={key:1,class:"note warn"},c_={__name:"InstallScreen",setup(e){const t=V(()=>ae?Le:Wf),n=V(()=>t.value.schema||{}),s=V(()=>t.value.engine||{}),l=V(()=>!!(t.value.rights||{}).configure),i=V(()=>["absent","error","outdated"].includes(n.value.state)),a=Z(""),c=Z(""),d=Z(""),p=Z("");async function f(){if(!ae)return;const{data:P}=await He.get("Status");br(P)}async function m(){a.value="migrate",d.value="",c.value="";try{ae&&await He.post("Migrate",{target:n.value.latest}),await f(),c.value=n.value.state==="ok"?r("Tables installed and up to date."):""}catch(P){d.value=P.message}finally{a.value=""}}async function x(){a.value="engine",d.value="",c.value="";try{if(ae){p.value.trim()&&await He.post("SettingsSave",{wkhtmltopdfPath:p.value.trim()});const{data:P}=await He.post("EngineCheck",{});br({engine:P}),await f()}c.value=s.value.state==="ok"?r("The PDF engine works."):""}catch(P){d.value=P.message}finally{a.value=""}}const M=V(()=>!i.value&&s.value.state==="ok"),B={ok:r("in service"),missing:r("not found"),misconfigured:r("misconfigured"),unsupported:r("unsupported version"),failing:r("failing its test run")},N={setting:r("wkhtmltopdfPath setting"),providence:r("Providence external_applications.conf"),path:r("server PATH")},q=P=>P?new Date(P).toLocaleString(su):"",H=r("labelStudio needs wkhtmltopdf 0.12.6, the “with patched qt” build, on the web server. Install the wkhtmltox 0.12.6.1 package that matches your system, published at https://github.com/wkhtmltopdf/packaging/releases (for example {command}), then click “Check again”. The wkhtmltopdf package shipped by Debian and Ubuntu does not have the patched Qt and is not suitable. If the program is installed outside the PATH, give its path below.",{command:"<code>apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb</code>"});return(P,A)=>(y(),_("div",Vw,[u("header",qw,[u("span",jw,[w(z,{name:"label",size:18}),A[3]||(A[3]=J("labelStudio",-1))]),u("span",Uw,g(o(r)("Installation")),1),A[4]||(A[4]=u("span",{class:"spacer"},null,-1)),M.value?(y(),_("button",{key:0,class:"link",onClick:A[0]||(A[0]=O=>o(en)("print"))},[w(z,{name:"print",size:14}),J(g(o(r)("Print labels")),1)])):j("",!0),u("button",{class:"link",onClick:A[1]||(A[1]=O=>o(ol)())},[w(z,{name:"close",size:14}),J(g(o(r)("Close")),1)])]),u("main",null,[o(ae)?j("",!0):(y(),_("p",Hw,[w(z,{name:"flask",size:15}),u("span",null,g(o(r)("Demo: simulated state, no action is sent to the server.")),1)])),l.value?(y(),_(oe,{key:2},[u("section",null,[u("h2",null,g(o(r)("labelStudio tables")),1),i.value?(y(),_(oe,{key:0},[u("h1",null,g(n.value.state==="outdated"?o(r)("Update labelStudio"):o(r)("Install labelStudio")),1),u("ul",Qw,[(y(!0),_(oe,null,be(n.value.pending||[],O=>(y(),_("li",{key:"m"+O.version},g(o(r)("Migration {n} · {name}",{n:String(O.version).padStart(3,"0"),name:O.name})),1))),128)),(y(!0),_(oe,null,be(n.value.missingTables||[],O=>(y(),_("li",{key:"t"+O},g(o(r)("Table to create: {name}",{name:O})),1))),128))]),u("button",{class:"btn primary",disabled:!!a.value,onClick:m},[w(z,{name:"check",size:15}),J(g(a.value==="migrate"?o(r)("Installing…"):n.value.state==="outdated"?o(r)("Update"):o(r)("Install")),1)],8,Jw)],64)):(y(),_(oe,{key:1},[u("p",null,[J(g(o(r)("Schema version:"))+" ",1),u("strong",null,g(n.value.version),1),n.value.state==="newer"?(y(),_("span",Xw,g(" "+o(r)("(newer than plugin {version}: template editing disabled)",{version:t.value.pluginVersion})),1)):j("",!0),A[6]||(A[6]=J(".",-1))]),(n.value.history||[]).length?(y(),_("table",Yw,[u("tr",null,[u("th",null,g(o(r)("No.")),1),u("th",null,g(o(r)("Migration")),1),u("th",null,g(o(r)("Applied on")),1),u("th",null,g(o(r)("By")),1)]),(y(!0),_(oe,null,be(n.value.history,O=>(y(),_("tr",{key:O.version},[u("td",null,g(String(O.version).padStart(3,"0")),1),u("td",null,g(O.name),1),u("td",null,g(q(O.appliedOn)),1),u("td",null,g(O.appliedBy),1)]))),128))])):j("",!0)],64))]),u("section",null,[u("h2",null,g(o(r)("PDF engine")),1),u("dl",Zw,[u("dt",null,g(o(r)("State")),1),u("dd",{class:fe(s.value.state==="ok"?"ok":"ko")},g(B[s.value.state]||s.value.state),3),u("dt",null,g(o(r)("Program")),1),u("dd",null,[J(g(s.value.path||"—"),1),s.value.source?(y(),_("span",e_," ("+g(N[s.value.source])+")",1)):j("",!0)]),u("dt",null,g(o(r)("Version")),1),u("dd",null,[J(g(s.value.version||"—"),1),s.value.patchedQt===!0?(y(),_("span",t_,g(" "+o(r)("with patched Qt")),1)):s.value.patchedQt===!1?(y(),_("span",n_,g(" "+o(r)("without patched Qt")),1)):j("",!0)]),s.value.reason?(y(),_("dt",s_,g(o(r)("Reason")),1)):j("",!0),s.value.reason?(y(),_("dd",l_,g(s.value.reason),1)):j("",!0)]),s.value.state!=="ok"?(y(),_(oe,{key:0},[u("p",{class:"msg",innerHTML:o(H)},null,8,o_),u("label",i_,[J(g(o(r)("Path to wkhtmltopdf (wkhtmltopdfPath)"))+" ",1),Me(u("input",{"onUpdate:modelValue":A[2]||(A[2]=O=>p.value=O),class:"input",type:"text",placeholder:"/usr/local/bin/wkhtmltopdf",maxlength:"500"},null,512),[[At,p.value]])])],64)):j("",!0),u("button",{class:"btn",disabled:!!a.value,onClick:x},[w(z,{name:"refresh",size:15}),J(g(a.value==="engine"?o(r)("Checking…"):o(r)("Check again")),1)],8,r_)]),c.value?(y(),_("p",a_,[w(z,{name:"check",size:15}),u("span",null,g(c.value),1)])):j("",!0),d.value?(y(),_("p",u_,[w(z,{name:"warning",size:15}),u("span",null,g(d.value),1)])):j("",!0)],64)):(y(),_("section",Kw,[A[5]||(A[5]=u("h1",null,"labelStudio",-1)),i.value?(y(),_("p",Ww,g(o(r)("labelStudio is not installed yet (or is being updated). Contact the CollectiveAccess administrator.")),1)):s.value.state!=="ok"?(y(),_("p",Gw,g(o(r)("Label printing is not available on this server. Contact the CollectiveAccess administrator.")),1)):j("",!0)]))])]))}},d_=$e(c_,[["__scopeId","data-v-1a187e9a"]]),f_={class:"config"},p_={class:"bar"},m_={class:"brand"},h_={class:"title"},g_={key:0,class:"note"},v_={key:1,class:"note warn start-error"},b_={class:"filters"},y_=["value"],w_={value:""},__=["value"],x_=["placeholder"],k_={class:"count"},C_={class:"hint"},S_={class:"hint"},M_={key:0,class:"hint"},T_={key:1,class:"note warn fields-error"},P_=["data-group","onDragover","onDrop"],E_={class:"ghead"},$_=["value","title","onChange"],A_={class:"gcount"},L_=["onClick"],R_=["onClick"],z_=["title","disabled","onClick"],I_=["title","disabled","onClick"],D_=["title","onClick"],O_=["data-field","onDragover","onDrop"],N_=["onUpdate:modelValue","title"],B_=["onUpdate:modelValue"],F_=["title"],V_={key:0,class:"src"},q_=["title","aria-label","onDragstart","onKeydown"],j_={key:0,class:"empty"},U_={class:"addg"},H_={class:"opt"},K_={class:"opt"},W_={class:"opt"},G_={class:"opt"},Q_={class:"actions"},J_=["disabled"],X_={__name:"ConfigScreen",setup(e){const t=Z([]),n=Z(Ve.templateId||"ca_objects"),s=Z(""),l=Z([]);let i=0;const a=V(()=>l.value.flatMap(te=>te.fields));function c(te){const h=l.value.filter(E=>!E.fields.length),b=new Map;for(const E of[...te].sort(($,D)=>$.rank-D.rank)){const $=E.group||r("Record");b.has($)||b.set($,[]),b.get($).push(E)}l.value=[...b.entries()].map(([E,$])=>({id:++i,name:E,fields:$}));for(const E of h)b.has(E.name)||l.value.push(E)}const d=Z(!1),p=Z(!1),f=Z(!1),m=Z(!1),x=Z(null),M=Z(!ae),B=V(()=>!d.value&&(p.value&&m.value||f.value&&M.value)),N=Z(""),q=Z({singlePageEngine:"server",openMode:"iframe"});async function H(){t.value=ae?(await He.get("Tables")).data:Gf,t.value.some(te=>te.table===n.value)||(n.value=t.value[0]?.table||"ca_objects")}let P=0;async function A(){const te=++P;d.value=!0,m.value=!1,x.value=null,l.value=[];try{const h=ae?(await He.get("Fields",{table:n.value,type:s.value||null,mode:"config"})).data.fields:Qf();if(te!==P)return;c(h),p.value=!1,m.value=!0}catch(h){if(te!==P)return;x.value=h,qe(h.message,"error")}finally{te===P&&(d.value=!1)}}async function O(){ae&&(q.value=(await He.get("Settings")).data,M.value=!0)}let G=!1;const k=Z(null);async function v(){k.value=null;try{G||(await H(),G=!0,await A()),M.value||await O()}catch(te){k.value=te,qe(te.message,"error")}}Lt(v);let C=!1;st([n,s],([te],[h,b])=>{if(C){C=!1;return}if(p.value){if(!confirm(r("The changes to the fields have not been saved. Discard them?"))){C=!0,n.value=h,s.value=b;return}p.value=!1}te!==h&&s.value&&(C=!0,s.value=""),A(),Ve.templateId!==n.value&&history.replaceState(null,"",`${location.pathname}${location.search}#/configuration/${n.value}`)});const T=V(()=>t.value.find(te=>te.table===n.value)?.types||[]),F=te=>!N.value||Pn(te.label+" "+te.key).includes(Pn(N.value)),X=te=>te.fields.filter(F),Q=V(()=>a.value.filter(te=>te.enabled).length);function se(te,h){for(const b of te)b.enabled=h;p.value=!0}function we(){const te=new Set(l.value.map(b=>b.name)),h={id:++i,name:mu(r("New group"),te,(b,E)=>`${b} ${E}`),fields:[]};l.value.push(h),Qn(()=>{const b=document.querySelector(`[data-group="${h.id}"] .gname`);b&&(b.focus(),b.select())})}function Ie(te,h){const b=String(h).trim().slice(0,100);if(!b||b===te.name)return;const E=l.value.find($=>$!==te&&$.name===b);if(E){E.fields.push(...te.fields),l.value.splice(l.value.indexOf(te),1);for(const $ of E.fields)$.group=b}else{te.name=b;for(const $ of te.fields)$.group=b}p.value=!0}function ke(te,h){const b=l.value.indexOf(te),E=b+h;E<0||E>=l.value.length||(l.value.splice(b,1),l.value.splice(E,0,te),p.value=!0)}function Pe(te){te.fields.length||l.value.splice(l.value.indexOf(te),1)}const he=Z(null),De=Z(null);function Ye(te,h,b=null,E="after"){if(b===te)return;const $=l.value.find(U=>U.fields.includes(te));$&&$.fields.splice($.fields.indexOf(te),1);const D=b?h.fields.indexOf(b)+(E==="after"?1:0):h.fields.length;h.fields.splice(D,0,te),te.group=h.name,p.value=!0}function ct(te,h){he.value=h,te.dataTransfer.effectAllowed="move",te.dataTransfer.setData("text/plain",h.key);const b=te.currentTarget.closest(".row");b&&te.dataTransfer.setDragImage(b,12,12)}function je(){he.value=null,De.value=null}function ge(te){const h=te.currentTarget.getBoundingClientRect();return te.clientY<h.top+h.height/2?"before":"after"}function Rt(te,h){he.value&&(te.preventDefault(),te.stopPropagation(),De.value={key:h.key,pos:ge(te)})}function Ee(te,h,b){he.value&&(te.preventDefault(),te.stopPropagation(),Ye(he.value,h,b,ge(te)),je())}function ue(te,h){he.value&&(te.preventDefault(),De.value={group:h.id})}function le(te,h){he.value&&(te.preventDefault(),Ye(he.value,h),je())}function ve(te,h){const b=l.value.findIndex(U=>U.fields.includes(te)),E=l.value[b],$=E.fields.indexOf(te),D=$+h;if(D>=0&&D<E.fields.length)E.fields.splice($,1),E.fields.splice(D,0,te),p.value=!0;else{const U=l.value[b+h];if(!U)return;E.fields.splice($,1),h<0?U.fields.push(te):U.fields.unshift(te),te.group=U.name,p.value=!0}Qn(()=>{const U=document.querySelector(`[data-field="${CSS.escape(te.key)}"] .grip`);U&&U.focus()})}async function vt(){if(!B.value)return;const te=P,h=p.value&&m.value,b=f.value&&M.value;try{if(ae&&h){const E={table:n.value,type:s.value||null,fields:l.value.flatMap(D=>D.fields.map(U=>({f:U,group:D.name}))).map(({f:D,group:U},ee)=>({key:D.key,enabled:D.enabled,rank:ee,label:D.label,group:U,definition:D.source==="custom"?D.kind==="bundle"?{kind:"bundle",bundle:D.bundle}:{kind:"template",template:D.template,options:D.options}:null}))},$=(await He.post("FieldsSave",E)).data.fields;te===P&&c($)}ae&&b&&await He.post("SettingsSave",{singlePageEngine:q.value.singlePageEngine,openMode:q.value.openMode}),h&&te===P&&(p.value=!1),b&&(f.value=!1),qe(r(ae?"Configuration saved":"Demo: nothing is saved"))}catch(E){qe(E.message,"error")}}return(te,h)=>(y(),_("div",f_,[u("header",p_,[u("span",m_,[w(z,{name:"label",size:18}),h[17]||(h[17]=J("labelStudio",-1))]),u("span",h_,g(o(r)("Configuration")),1),h[18]||(h[18]=u("span",{class:"spacer"},null,-1)),u("button",{class:"link",onClick:h[0]||(h[0]=b=>o(en)("install"))},[w(z,{name:"shield",size:14}),J(g(o(r)("Installation")),1)]),u("button",{class:"link",onClick:h[1]||(h[1]=b=>o(en)("print"))},[w(z,{name:"print",size:14}),J(g(o(r)("Print labels")),1)]),u("button",{class:"link",onClick:h[2]||(h[2]=b=>o(ol)())},[w(z,{name:"close",size:14}),J(g(o(r)("Close")),1)])]),u("main",null,[o(ae)?j("",!0):(y(),_("p",g_,[w(z,{name:"flask",size:15}),u("span",null,g(o(r)("Demo: simulated catalogue (the real catalogue is computed by the plugin).")),1)])),k.value?(y(),_("p",v_,[w(z,{name:"warning",size:15}),u("span",null,g(o(r)("The configuration could not be read: {message}",{message:k.value.message})),1),u("button",{class:"btn small",onClick:v},g(o(r)("Retry")),1)])):j("",!0),u("section",null,[u("h1",null,g(o(r)("Fields offered in the editor")),1),u("div",b_,[u("label",null,[J(g(o(r)("Table"))+" ",1),Me(u("select",{"onUpdate:modelValue":h[3]||(h[3]=b=>n.value=b),class:"select"},[(y(!0),_(oe,null,be(t.value,b=>(y(),_("option",{key:b.table,value:b.table},g(b.name),9,y_))),128))],512),[[nn,n.value]])]),u("label",null,[J(g(o(r)("Type"))+" ",1),Me(u("select",{"onUpdate:modelValue":h[4]||(h[4]=b=>s.value=b),class:"select"},[u("option",w_,g(o(r)("All types")),1),(y(!0),_(oe,null,be(T.value,b=>(y(),_("option",{key:b.code,value:b.code},g(b.name),9,__))),128))],512),[[nn,s.value]])]),Me(u("input",{"onUpdate:modelValue":h[5]||(h[5]=b=>N.value=b),class:"input search",type:"search",placeholder:o(r)("Search for a field")},null,8,x_),[[At,N.value]]),u("span",k_,g(o(r)("{n} / {total} fields offered",{n:Q.value,total:a.value.length})),1)]),u("p",C_,g(o(r)("The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.")),1),u("p",S_,g(o(r)("The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.")),1),d.value?(y(),_("div",M_,g(o(r)("Loading…")),1)):x.value?(y(),_("p",T_,[w(z,{name:"warning",size:15}),u("span",null,g(o(r)("The fields could not be read: {message}",{message:x.value.message})),1),u("button",{class:"btn small",onClick:A},g(o(r)("Retry")),1)])):j("",!0),(y(!0),_(oe,null,be(l.value,(b,E)=>Me((y(),_("div",{key:b.id,class:fe(["group",{target:De.value&&De.value.group===b.id}]),"data-group":b.id,onDragover:$=>ue($,b),onDrop:$=>le($,b)},[u("div",E_,[u("input",{class:"input gname",type:"text",maxlength:"100",value:b.name,title:o(r)("Group name"),onChange:$=>{Ie(b,$.target.value),$.target.value=b.name},onKeydown:h[6]||(h[6]=Ot($=>$.target.blur(),["enter"]))},null,40,$_),u("span",A_,g(b.fields.length),1),h[19]||(h[19]=u("span",{class:"spacer"},null,-1)),u("button",{class:"link small",onClick:$=>se(X(b),!0)},g(o(r)("Check all")),9,L_),u("button",{class:"link small",onClick:$=>se(X(b),!1)},g(o(r)("Uncheck all")),9,R_),u("button",{class:"icon-btn sm",title:o(r)("Move group up"),disabled:E===0,onClick:$=>ke(b,-1)},[w(z,{name:"chevronUp",size:13})],8,z_),u("button",{class:"icon-btn sm",title:o(r)("Move group down"),disabled:E===l.value.length-1,onClick:$=>ke(b,1)},[w(z,{name:"chevronDown",size:13})],8,I_),b.fields.length?j("",!0):(y(),_("button",{key:0,class:"icon-btn sm",title:o(r)("Remove this empty group"),onClick:$=>Pe(b)},[w(z,{name:"close",size:13})],8,D_))]),(y(!0),_(oe,null,be(X(b),$=>(y(),_("div",{key:$.key,class:fe(["row",{off:!$.enabled,dragging:he.value===$,before:De.value&&De.value.key===$.key&&De.value.pos==="before",after:De.value&&De.value.key===$.key&&De.value.pos==="after"}]),"data-field":$.key,onDragover:D=>Rt(D,$),onDrop:D=>Ee(D,b,$)},[Me(u("input",{"onUpdate:modelValue":D=>$.enabled=D,type:"checkbox",title:$.enabled?o(r)("Offered in the editor"):o(r)("Hidden in the editor"),onChange:h[7]||(h[7]=D=>p.value=!0)},null,40,N_),[[Pf,$.enabled]]),Me(u("input",{"onUpdate:modelValue":D=>$.label=D,class:"input lbl",type:"text",maxlength:"255",onInput:h[8]||(h[8]=D=>p.value=!0)},null,40,B_),[[At,$.label]]),u("code",{class:"key",title:$.kind==="template"?$.template:$.bundle},g($.key),9,F_),$.source==="custom"?(y(),_("span",V_,g(o(r)("added")),1)):j("",!0),u("button",{class:"grip",type:"button",draggable:"true",title:o(r)("Drag to move (or up and down arrows)"),"aria-label":o(r)("Move the field"),onDragstart:D=>ct(D,$),onDragend:je,onKeydown:[Ot(wt(D=>ve($,-1),["prevent"]),["up"]),Ot(wt(D=>ve($,1),["prevent"]),["down"])]},[w(z,{name:"grip",size:15})],40,q_)],42,O_))),128)),b.fields.length?j("",!0):(y(),_("p",j_,g(o(r)("Empty group: drag fields here.")),1))],42,P_)),[[Zl,!N.value||X(b).length]])),128)),u("div",U_,[u("button",{class:"btn ghost small",onClick:we},[w(z,{name:"plus",size:13}),J(g(o(r)("Add a group")),1)])])]),u("section",null,[u("h2",null,g(o(r)("Settings")),1),u("label",H_,[Me(u("input",{"onUpdate:modelValue":h[9]||(h[9]=b=>q.value.singlePageEngine=b),type:"radio",value:"server",onChange:h[10]||(h[10]=b=>f.value=!0)},null,544),[[Ms,q.value.singlePageEngine]]),J(" "+g(o(r)("Every print job produces a PDF on the server (recommended)")),1)]),u("label",K_,[Me(u("input",{"onUpdate:modelValue":h[11]||(h[11]=b=>q.value.singlePageEngine=b),type:"radio",value:"browser",onChange:h[12]||(h[12]=b=>f.value=!0)},null,544),[[Ms,q.value.singlePageEngine]]),J(" "+g(o(r)("A single sheet is printed by the browser")),1)]),u("label",W_,[Me(u("input",{"onUpdate:modelValue":h[13]||(h[13]=b=>q.value.openMode=b),type:"radio",value:"iframe",onChange:h[14]||(h[14]=b=>f.value=!0)},null,544),[[Ms,q.value.openMode]]),J(" "+g(o(r)("Open labelStudio on top of the CollectiveAccess page")),1)]),u("label",G_,[Me(u("input",{"onUpdate:modelValue":h[15]||(h[15]=b=>q.value.openMode=b),type:"radio",value:"tab",onChange:h[16]||(h[16]=b=>f.value=!0)},null,544),[[Ms,q.value.openMode]]),J(" "+g(o(r)("Open labelStudio in a new tab")),1)])]),u("div",Q_,[u("button",{class:"btn primary",disabled:!B.value,onClick:vt},[w(z,{name:"save",size:15}),J(g(o(r)("Save")),1)],8,J_)])])]))}},Y_=$e(X_,[["__scopeId","data-v-92dd6004"]]),Z_={key:0,class:"newer"},e2={key:3,class:"boot"},t2={key:4,class:"boot err"},n2={key:5,class:"boot err"},s2=["href"],l2={__name:"App",setup(e){const t=V(()=>!ae||re.ready),n=V(()=>["ok","newer"].includes(vn.schema)&&vn.engine==="ok"),s=Z(!1),l=Z(null);async function i(){if(l.value=null,!(ae&&(!s.value||re.error)&&(re.error=null,re.ready=!1,await vp(),re.error))){s.value=!0;try{await Ep(ae?re.table:null)}catch(c){console.error(c);const d=c instanceof Error?c.message:c?String(c):"";l.value={message:d||r("unknown error")}}}}Lt(async()=>{(!ae||n.value)&&await i(),Qs("ready",{route:Ve.name})}),st(n,(c,d)=>{ae&&c&&!d&&!s.value&&i()});const a={print:r("Print labels"),editor:r("Label editor"),config:r("labelStudio configuration"),install:r("labelStudio installation")};return st(()=>Ve.name,c=>{document.title=a[c]||r("Labels"),Qs("title",{title:document.title})},{immediate:!0}),(c,d)=>(y(),_(oe,null,[o(ae)&&o(vn).schema==="newer"?(y(),_("div",Z_,[w(z,{name:"warning",size:14}),J(g(o(r)("Plugin version older than the database: template editing disabled")),1)])):j("",!0),o(Ve).name==="install"?(y(),Te(d_,{key:1})):o(Ve).name==="config"?(y(),Te(Y_,{key:2})):t.value?o(re).error&&o(ae)?(y(),_("div",t2,[w(z,{name:"warning",size:18}),J(g(o(re).error.message)+" ",1),u("button",{class:"btn",onClick:i},g(o(r)("Retry")),1)])):l.value?(y(),_("div",n2,[w(z,{name:"warning",size:18}),J(g(o(r)("The template library could not be loaded: {message}",{message:l.value.message}))+" ",1),u("button",{class:"btn",onClick:i},g(o(r)("Retry")),1)])):o(Yn).tablet?(y(),Te(Ah,{key:6})):o(Ve).name==="print"?(y(),Te(Fw,{key:7})):(y(),Te(Gy,{key:8})):(y(),_("div",e2,[w(z,{name:"clock",size:18}),J(g(o(r)("Preparing the selection…")),1)])),w(lf,{name:"toast"},{default:_e(()=>[o(Vt)?(y(),_("div",{key:0,class:fe(["toast",o(Vt).kind])},[w(z,{name:o(Vt).kind==="error"?"warning":"check",size:14},null,8,["name"]),J(g(o(Vt).msg)+" ",1),o(Vt).link?(y(),_("a",{key:0,href:o(Vt).link.href,target:"_blank",rel:"noopener",onClick:d[0]||(d[0]=(...p)=>o(Sr)&&o(Sr)(...p))},g(o(Vt).link.label),9,s2)):j("",!0)],2)):j("",!0)]),_:1})],64))}},o2=$e(l2,[["__scopeId","data-v-887ab29c"]]);function i2(){rm(),Dp();const e=rp();lm();const t=um();return()=>{e(),t()}}const Ju=If(o2);bm(Ju);i2();Ju.mount("#app");
