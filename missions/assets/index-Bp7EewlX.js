var e0=Object.defineProperty;var t0=(r,e,t)=>e in r?e0(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var ye=(r,e,t)=>t0(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var Ic={exports:{}},xs={},kc={exports:{}},de={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function n0(){if(fm)return de;fm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function w(C){return C===null||typeof C!="object"?null:(C=_&&C[_]||C["@@iterator"],typeof C=="function"?C:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},I=Object.assign,O={};function U(C,A,ee){this.props=C,this.context=A,this.refs=O,this.updater=ee||R}U.prototype.isReactComponent={},U.prototype.setState=function(C,A){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,A,"setState")},U.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function B(){}B.prototype=U.prototype;function Y(C,A,ee){this.props=C,this.context=A,this.refs=O,this.updater=ee||R}var pe=Y.prototype=new B;pe.constructor=Y,I(pe,U.prototype),pe.isPureReactComponent=!0;var ue=Array.isArray,$=Object.prototype.hasOwnProperty,ae={current:null},se={key:!0,ref:!0,__self:!0,__source:!0};function oe(C,A,ee){var re,Q={},me=null,x=null;if(A!=null)for(re in A.ref!==void 0&&(x=A.ref),A.key!==void 0&&(me=""+A.key),A)$.call(A,re)&&!se.hasOwnProperty(re)&&(Q[re]=A[re]);var Se=arguments.length-2;if(Se===1)Q.children=ee;else if(1<Se){for(var Ue=Array(Se),Tt=0;Tt<Se;Tt++)Ue[Tt]=arguments[Tt+2];Q.children=Ue}if(C&&C.defaultProps)for(re in Se=C.defaultProps,Se)Q[re]===void 0&&(Q[re]=Se[re]);return{$$typeof:r,type:C,key:me,ref:x,props:Q,_owner:ae.current}}function xe(C,A){return{$$typeof:r,type:C.type,key:A,ref:C.ref,props:C.props,_owner:C._owner}}function Pe(C){return typeof C=="object"&&C!==null&&C.$$typeof===r}function ke(C){var A={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(ee){return A[ee]})}var Ee=/\/+/g;function Le(C,A){return typeof C=="object"&&C!==null&&C.key!=null?ke(""+C.key):A.toString(36)}function Be(C,A,ee,re,Q){var me=typeof C;(me==="undefined"||me==="boolean")&&(C=null);var x=!1;if(C===null)x=!0;else switch(me){case"string":case"number":x=!0;break;case"object":switch(C.$$typeof){case r:case e:x=!0}}if(x)return x=C,Q=Q(x),C=re===""?"."+Le(x,0):re,ue(Q)?(ee="",C!=null&&(ee=C.replace(Ee,"$&/")+"/"),Be(Q,A,ee,"",function(Tt){return Tt})):Q!=null&&(Pe(Q)&&(Q=xe(Q,ee+(!Q.key||x&&x.key===Q.key?"":(""+Q.key).replace(Ee,"$&/")+"/")+C)),A.push(Q)),1;if(x=0,re=re===""?".":re+":",ue(C))for(var Se=0;Se<C.length;Se++){me=C[Se];var Ue=re+Le(me,Se);x+=Be(me,A,ee,Ue,Q)}else if(Ue=w(C),typeof Ue=="function")for(C=Ue.call(C),Se=0;!(me=C.next()).done;)me=me.value,Ue=re+Le(me,Se++),x+=Be(me,A,ee,Ue,Q);else if(me==="object")throw A=String(C),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return x}function be(C,A,ee){if(C==null)return C;var re=[],Q=0;return Be(C,re,"","",function(me){return A.call(ee,me,Q++)}),re}function ge(C){if(C._status===-1){var A=C._result;A=A(),A.then(function(ee){(C._status===0||C._status===-1)&&(C._status=1,C._result=ee)},function(ee){(C._status===0||C._status===-1)&&(C._status=2,C._result=ee)}),C._status===-1&&(C._status=0,C._result=A)}if(C._status===1)return C._result.default;throw C._result}var le={current:null},M={transition:null},W={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:M,ReactCurrentOwner:ae};function F(){throw Error("act(...) is not supported in production builds of React.")}return de.Children={map:be,forEach:function(C,A,ee){be(C,function(){A.apply(this,arguments)},ee)},count:function(C){var A=0;return be(C,function(){A++}),A},toArray:function(C){return be(C,function(A){return A})||[]},only:function(C){if(!Pe(C))throw Error("React.Children.only expected to receive a single React element child.");return C}},de.Component=U,de.Fragment=t,de.Profiler=o,de.PureComponent=Y,de.StrictMode=s,de.Suspense=p,de.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W,de.act=F,de.cloneElement=function(C,A,ee){if(C==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+C+".");var re=I({},C.props),Q=C.key,me=C.ref,x=C._owner;if(A!=null){if(A.ref!==void 0&&(me=A.ref,x=ae.current),A.key!==void 0&&(Q=""+A.key),C.type&&C.type.defaultProps)var Se=C.type.defaultProps;for(Ue in A)$.call(A,Ue)&&!se.hasOwnProperty(Ue)&&(re[Ue]=A[Ue]===void 0&&Se!==void 0?Se[Ue]:A[Ue])}var Ue=arguments.length-2;if(Ue===1)re.children=ee;else if(1<Ue){Se=Array(Ue);for(var Tt=0;Tt<Ue;Tt++)Se[Tt]=arguments[Tt+2];re.children=Se}return{$$typeof:r,type:C.type,key:Q,ref:me,props:re,_owner:x}},de.createContext=function(C){return C={$$typeof:c,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},C.Provider={$$typeof:a,_context:C},C.Consumer=C},de.createElement=oe,de.createFactory=function(C){var A=oe.bind(null,C);return A.type=C,A},de.createRef=function(){return{current:null}},de.forwardRef=function(C){return{$$typeof:f,render:C}},de.isValidElement=Pe,de.lazy=function(C){return{$$typeof:y,_payload:{_status:-1,_result:C},_init:ge}},de.memo=function(C,A){return{$$typeof:g,type:C,compare:A===void 0?null:A}},de.startTransition=function(C){var A=M.transition;M.transition={};try{C()}finally{M.transition=A}},de.unstable_act=F,de.useCallback=function(C,A){return le.current.useCallback(C,A)},de.useContext=function(C){return le.current.useContext(C)},de.useDebugValue=function(){},de.useDeferredValue=function(C){return le.current.useDeferredValue(C)},de.useEffect=function(C,A){return le.current.useEffect(C,A)},de.useId=function(){return le.current.useId()},de.useImperativeHandle=function(C,A,ee){return le.current.useImperativeHandle(C,A,ee)},de.useInsertionEffect=function(C,A){return le.current.useInsertionEffect(C,A)},de.useLayoutEffect=function(C,A){return le.current.useLayoutEffect(C,A)},de.useMemo=function(C,A){return le.current.useMemo(C,A)},de.useReducer=function(C,A,ee){return le.current.useReducer(C,A,ee)},de.useRef=function(C){return le.current.useRef(C)},de.useState=function(C){return le.current.useState(C)},de.useSyncExternalStore=function(C,A,ee){return le.current.useSyncExternalStore(C,A,ee)},de.useTransition=function(){return le.current.useTransition()},de.version="18.3.1",de}var pm;function Ed(){return pm||(pm=1,kc.exports=n0()),kc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function r0(){if(mm)return xs;mm=1;var r=Ed(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(f,p,g){var y,_={},w=null,R=null;g!==void 0&&(w=""+g),p.key!==void 0&&(w=""+p.key),p.ref!==void 0&&(R=p.ref);for(y in p)s.call(p,y)&&!a.hasOwnProperty(y)&&(_[y]=p[y]);if(f&&f.defaultProps)for(y in p=f.defaultProps,p)_[y]===void 0&&(_[y]=p[y]);return{$$typeof:e,type:f,key:w,ref:R,props:_,_owner:o.current}}return xs.Fragment=t,xs.jsx=c,xs.jsxs=c,xs}var gm;function i0(){return gm||(gm=1,Ic.exports=r0()),Ic.exports}var N=i0(),ne=Ed(),Nl={},Tc={exports:{}},Ct={},Nc={exports:{}},Pc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m;function s0(){return _m||(_m=1,(function(r){function e(M,W){var F=M.length;M.push(W);e:for(;0<F;){var C=F-1>>>1,A=M[C];if(0<o(A,W))M[C]=W,M[F]=A,F=C;else break e}}function t(M){return M.length===0?null:M[0]}function s(M){if(M.length===0)return null;var W=M[0],F=M.pop();if(F!==W){M[0]=F;e:for(var C=0,A=M.length,ee=A>>>1;C<ee;){var re=2*(C+1)-1,Q=M[re],me=re+1,x=M[me];if(0>o(Q,F))me<A&&0>o(x,Q)?(M[C]=x,M[me]=F,C=me):(M[C]=Q,M[re]=F,C=re);else if(me<A&&0>o(x,F))M[C]=x,M[me]=F,C=me;else break e}}return W}function o(M,W){var F=M.sortIndex-W.sortIndex;return F!==0?F:M.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;r.unstable_now=function(){return a.now()}}else{var c=Date,f=c.now();r.unstable_now=function(){return c.now()-f}}var p=[],g=[],y=1,_=null,w=3,R=!1,I=!1,O=!1,U=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,Y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function pe(M){for(var W=t(g);W!==null;){if(W.callback===null)s(g);else if(W.startTime<=M)s(g),W.sortIndex=W.expirationTime,e(p,W);else break;W=t(g)}}function ue(M){if(O=!1,pe(M),!I)if(t(p)!==null)I=!0,ge($);else{var W=t(g);W!==null&&le(ue,W.startTime-M)}}function $(M,W){I=!1,O&&(O=!1,B(oe),oe=-1),R=!0;var F=w;try{for(pe(W),_=t(p);_!==null&&(!(_.expirationTime>W)||M&&!ke());){var C=_.callback;if(typeof C=="function"){_.callback=null,w=_.priorityLevel;var A=C(_.expirationTime<=W);W=r.unstable_now(),typeof A=="function"?_.callback=A:_===t(p)&&s(p),pe(W)}else s(p);_=t(p)}if(_!==null)var ee=!0;else{var re=t(g);re!==null&&le(ue,re.startTime-W),ee=!1}return ee}finally{_=null,w=F,R=!1}}var ae=!1,se=null,oe=-1,xe=5,Pe=-1;function ke(){return!(r.unstable_now()-Pe<xe)}function Ee(){if(se!==null){var M=r.unstable_now();Pe=M;var W=!0;try{W=se(!0,M)}finally{W?Le():(ae=!1,se=null)}}else ae=!1}var Le;if(typeof Y=="function")Le=function(){Y(Ee)};else if(typeof MessageChannel<"u"){var Be=new MessageChannel,be=Be.port2;Be.port1.onmessage=Ee,Le=function(){be.postMessage(null)}}else Le=function(){U(Ee,0)};function ge(M){se=M,ae||(ae=!0,Le())}function le(M,W){oe=U(function(){M(r.unstable_now())},W)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(M){M.callback=null},r.unstable_continueExecution=function(){I||R||(I=!0,ge($))},r.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):xe=0<M?Math.floor(1e3/M):5},r.unstable_getCurrentPriorityLevel=function(){return w},r.unstable_getFirstCallbackNode=function(){return t(p)},r.unstable_next=function(M){switch(w){case 1:case 2:case 3:var W=3;break;default:W=w}var F=w;w=W;try{return M()}finally{w=F}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(M,W){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var F=w;w=M;try{return W()}finally{w=F}},r.unstable_scheduleCallback=function(M,W,F){var C=r.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?C+F:C):F=C,M){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=F+A,M={id:y++,callback:W,priorityLevel:M,startTime:F,expirationTime:A,sortIndex:-1},F>C?(M.sortIndex=F,e(g,M),t(p)===null&&M===t(g)&&(O?(B(oe),oe=-1):O=!0,le(ue,F-C))):(M.sortIndex=A,e(p,M),I||R||(I=!0,ge($))),M},r.unstable_shouldYield=ke,r.unstable_wrapCallback=function(M){var W=w;return function(){var F=w;w=W;try{return M.apply(this,arguments)}finally{w=F}}}})(Pc)),Pc}var ym;function o0(){return ym||(ym=1,Nc.exports=s0()),Nc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function l0(){if(vm)return Ct;vm=1;var r=Ed(),e=o0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function a(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},_={};function w(n){return p.call(_,n)?!0:p.call(y,n)?!1:g.test(n)?_[n]=!0:(y[n]=!0,!1)}function R(n,i,l,u){if(l!==null&&l.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function I(n,i,l,u){if(i===null||typeof i>"u"||R(n,i,l,u))return!0;if(u)return!1;if(l!==null)switch(l.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function O(n,i,l,u,d,h,m){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=d,this.mustUseProperty=l,this.propertyName=n,this.type=i,this.sanitizeURL=h,this.removeEmptyString=m}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){U[n]=new O(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];U[i]=new O(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){U[n]=new O(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){U[n]=new O(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){U[n]=new O(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){U[n]=new O(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){U[n]=new O(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){U[n]=new O(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){U[n]=new O(n,5,!1,n.toLowerCase(),null,!1,!1)});var B=/[\-:]([a-z])/g;function Y(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(B,Y);U[i]=new O(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(B,Y);U[i]=new O(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(B,Y);U[i]=new O(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){U[n]=new O(n,1,!1,n.toLowerCase(),null,!1,!1)}),U.xlinkHref=new O("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){U[n]=new O(n,1,!1,n.toLowerCase(),null,!0,!0)});function pe(n,i,l,u){var d=U.hasOwnProperty(i)?U[i]:null;(d!==null?d.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(I(i,l,d,u)&&(l=null),u||d===null?w(i)&&(l===null?n.removeAttribute(i):n.setAttribute(i,""+l)):d.mustUseProperty?n[d.propertyName]=l===null?d.type===3?!1:"":l:(i=d.attributeName,u=d.attributeNamespace,l===null?n.removeAttribute(i):(d=d.type,l=d===3||d===4&&l===!0?"":""+l,u?n.setAttributeNS(u,i,l):n.setAttribute(i,l))))}var ue=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$=Symbol.for("react.element"),ae=Symbol.for("react.portal"),se=Symbol.for("react.fragment"),oe=Symbol.for("react.strict_mode"),xe=Symbol.for("react.profiler"),Pe=Symbol.for("react.provider"),ke=Symbol.for("react.context"),Ee=Symbol.for("react.forward_ref"),Le=Symbol.for("react.suspense"),Be=Symbol.for("react.suspense_list"),be=Symbol.for("react.memo"),ge=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),M=Symbol.iterator;function W(n){return n===null||typeof n!="object"?null:(n=M&&n[M]||n["@@iterator"],typeof n=="function"?n:null)}var F=Object.assign,C;function A(n){if(C===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);C=i&&i[1]||""}return`
`+C+n}var ee=!1;function re(n,i){if(!n||ee)return"";ee=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(P){var u=P}Reflect.construct(n,[],i)}else{try{i.call()}catch(P){u=P}n.call(i.prototype)}else{try{throw Error()}catch(P){u=P}n()}}catch(P){if(P&&u&&typeof P.stack=="string"){for(var d=P.stack.split(`
`),h=u.stack.split(`
`),m=d.length-1,v=h.length-1;1<=m&&0<=v&&d[m]!==h[v];)v--;for(;1<=m&&0<=v;m--,v--)if(d[m]!==h[v]){if(m!==1||v!==1)do if(m--,v--,0>v||d[m]!==h[v]){var E=`
`+d[m].replace(" at new "," at ");return n.displayName&&E.includes("<anonymous>")&&(E=E.replace("<anonymous>",n.displayName)),E}while(1<=m&&0<=v);break}}}finally{ee=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?A(n):""}function Q(n){switch(n.tag){case 5:return A(n.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return n=re(n.type,!1),n;case 11:return n=re(n.type.render,!1),n;case 1:return n=re(n.type,!0),n;default:return""}}function me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case se:return"Fragment";case ae:return"Portal";case xe:return"Profiler";case oe:return"StrictMode";case Le:return"Suspense";case Be:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case ke:return(n.displayName||"Context")+".Consumer";case Pe:return(n._context.displayName||"Context")+".Provider";case Ee:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case be:return i=n.displayName||null,i!==null?i:me(n.type)||"Memo";case ge:i=n._payload,n=n._init;try{return me(n(i))}catch{}}return null}function x(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(i);case 8:return i===oe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Tt(n){var i=Ue(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var d=l.get,h=l.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(m){u=""+m,h.call(this,m)}}),Object.defineProperty(n,i,{enumerable:l.enumerable}),{getValue:function(){return u},setValue:function(m){u=""+m},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function _o(n){n._valueTracker||(n._valueTracker=Tt(n))}function yh(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var l=i.getValue(),u="";return n&&(u=Ue(n)?n.checked?"true":"false":n.value),n=u,n!==l?(i.setValue(n),!0):!1}function yo(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Aa(n,i){var l=i.checked;return F({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function vh(n,i){var l=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;l=Se(i.value!=null?i.value:l),n._wrapperState={initialChecked:u,initialValue:l,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function wh(n,i){i=i.checked,i!=null&&pe(n,"checked",i,!1)}function Oa(n,i){wh(n,i);var l=Se(i.value),u=i.type;if(l!=null)u==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?La(n,i.type,l):i.hasOwnProperty("defaultValue")&&La(n,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Eh(n,i,l){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,l||i===n.value||(n.value=i),n.defaultValue=i}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function La(n,i,l){(i!=="number"||yo(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var $i=Array.isArray;function qr(n,i,l,u){if(n=n.options,i){i={};for(var d=0;d<l.length;d++)i["$"+l[d]]=!0;for(l=0;l<n.length;l++)d=i.hasOwnProperty("$"+n[l].value),n[l].selected!==d&&(n[l].selected=d),d&&u&&(n[l].defaultSelected=!0)}else{for(l=""+Se(l),i=null,d=0;d<n.length;d++){if(n[d].value===l){n[d].selected=!0,u&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function ba(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return F({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Sh(n,i){var l=i.value;if(l==null){if(l=i.children,i=i.defaultValue,l!=null){if(i!=null)throw Error(t(92));if($i(l)){if(1<l.length)throw Error(t(93));l=l[0]}i=l}i==null&&(i=""),l=i}n._wrapperState={initialValue:Se(l)}}function Ch(n,i){var l=Se(i.value),u=Se(i.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),i.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),u!=null&&(n.defaultValue=""+u)}function Ih(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function kh(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Da(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?kh(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var vo,Th=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,l,u,d){MSApp.execUnsafeLocalFunction(function(){return n(i,l,u,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(vo=vo||document.createElement("div"),vo.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=vo.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Gi(n,i){if(i){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=i;return}}n.textContent=i}var Ki={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},iv=["Webkit","ms","Moz","O"];Object.keys(Ki).forEach(function(n){iv.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ki[i]=Ki[n]})});function Nh(n,i,l){return i==null||typeof i=="boolean"||i===""?"":l||typeof i!="number"||i===0||Ki.hasOwnProperty(n)&&Ki[n]?(""+i).trim():i+"px"}function Ph(n,i){n=n.style;for(var l in i)if(i.hasOwnProperty(l)){var u=l.indexOf("--")===0,d=Nh(l,i[l],u);l==="float"&&(l="cssFloat"),u?n.setProperty(l,d):n[l]=d}}var sv=F({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ma(n,i){if(i){if(sv[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ua(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fa=null;function ja(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var za=null,Yr=null,Qr=null;function Rh(n){if(n=ms(n)){if(typeof za!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ho(i),za(n.stateNode,n.type,i))}}function xh(n){Yr?Qr?Qr.push(n):Qr=[n]:Yr=n}function Ah(){if(Yr){var n=Yr,i=Qr;if(Qr=Yr=null,Rh(n),i)for(n=0;n<i.length;n++)Rh(i[n])}}function Oh(n,i){return n(i)}function Lh(){}var Ba=!1;function bh(n,i,l){if(Ba)return n(i,l);Ba=!0;try{return Oh(n,i,l)}finally{Ba=!1,(Yr!==null||Qr!==null)&&(Lh(),Ah())}}function qi(n,i){var l=n.stateNode;if(l===null)return null;var u=Ho(l);if(u===null)return null;l=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,i,typeof l));return l}var Ha=!1;if(f)try{var Yi={};Object.defineProperty(Yi,"passive",{get:function(){Ha=!0}}),window.addEventListener("test",Yi,Yi),window.removeEventListener("test",Yi,Yi)}catch{Ha=!1}function ov(n,i,l,u,d,h,m,v,E){var P=Array.prototype.slice.call(arguments,3);try{i.apply(l,P)}catch(b){this.onError(b)}}var Qi=!1,wo=null,Eo=!1,Wa=null,lv={onError:function(n){Qi=!0,wo=n}};function av(n,i,l,u,d,h,m,v,E){Qi=!1,wo=null,ov.apply(lv,arguments)}function uv(n,i,l,u,d,h,m,v,E){if(av.apply(this,arguments),Qi){if(Qi){var P=wo;Qi=!1,wo=null}else throw Error(t(198));Eo||(Eo=!0,Wa=P)}}function mr(n){var i=n,l=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(l=i.return),n=i.return;while(n)}return i.tag===3?l:null}function Dh(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Mh(n){if(mr(n)!==n)throw Error(t(188))}function cv(n){var i=n.alternate;if(!i){if(i=mr(n),i===null)throw Error(t(188));return i!==n?null:n}for(var l=n,u=i;;){var d=l.return;if(d===null)break;var h=d.alternate;if(h===null){if(u=d.return,u!==null){l=u;continue}break}if(d.child===h.child){for(h=d.child;h;){if(h===l)return Mh(d),n;if(h===u)return Mh(d),i;h=h.sibling}throw Error(t(188))}if(l.return!==u.return)l=d,u=h;else{for(var m=!1,v=d.child;v;){if(v===l){m=!0,l=d,u=h;break}if(v===u){m=!0,u=d,l=h;break}v=v.sibling}if(!m){for(v=h.child;v;){if(v===l){m=!0,l=h,u=d;break}if(v===u){m=!0,u=h,l=d;break}v=v.sibling}if(!m)throw Error(t(189))}}if(l.alternate!==u)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:i}function Uh(n){return n=cv(n),n!==null?Fh(n):null}function Fh(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Fh(n);if(i!==null)return i;n=n.sibling}return null}var jh=e.unstable_scheduleCallback,zh=e.unstable_cancelCallback,dv=e.unstable_shouldYield,hv=e.unstable_requestPaint,Ke=e.unstable_now,fv=e.unstable_getCurrentPriorityLevel,Va=e.unstable_ImmediatePriority,Bh=e.unstable_UserBlockingPriority,So=e.unstable_NormalPriority,pv=e.unstable_LowPriority,Hh=e.unstable_IdlePriority,Co=null,sn=null;function mv(n){if(sn&&typeof sn.onCommitFiberRoot=="function")try{sn.onCommitFiberRoot(Co,n,void 0,(n.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:yv,gv=Math.log,_v=Math.LN2;function yv(n){return n>>>=0,n===0?32:31-(gv(n)/_v|0)|0}var Io=64,ko=4194304;function Ji(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function To(n,i){var l=n.pendingLanes;if(l===0)return 0;var u=0,d=n.suspendedLanes,h=n.pingedLanes,m=l&268435455;if(m!==0){var v=m&~d;v!==0?u=Ji(v):(h&=m,h!==0&&(u=Ji(h)))}else m=l&~d,m!==0?u=Ji(m):h!==0&&(u=Ji(h));if(u===0)return 0;if(i!==0&&i!==u&&(i&d)===0&&(d=u&-u,h=i&-i,d>=h||d===16&&(h&4194240)!==0))return i;if((u&4)!==0&&(u|=l&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)l=31-Ht(i),d=1<<l,u|=n[l],i&=~d;return u}function vv(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wv(n,i){for(var l=n.suspendedLanes,u=n.pingedLanes,d=n.expirationTimes,h=n.pendingLanes;0<h;){var m=31-Ht(h),v=1<<m,E=d[m];E===-1?((v&l)===0||(v&u)!==0)&&(d[m]=vv(v,i)):E<=i&&(n.expiredLanes|=v),h&=~v}}function $a(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Wh(){var n=Io;return Io<<=1,(Io&4194240)===0&&(Io=64),n}function Ga(n){for(var i=[],l=0;31>l;l++)i.push(n);return i}function Xi(n,i,l){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Ht(i),n[i]=l}function Ev(n,i){var l=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<l;){var d=31-Ht(l),h=1<<d;i[d]=0,u[d]=-1,n[d]=-1,l&=~h}}function Ka(n,i){var l=n.entangledLanes|=i;for(n=n.entanglements;l;){var u=31-Ht(l),d=1<<u;d&i|n[u]&i&&(n[u]|=i),l&=~d}}var Ce=0;function Vh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var $h,qa,Gh,Kh,qh,Ya=!1,No=[],xn=null,An=null,On=null,Zi=new Map,es=new Map,Ln=[],Sv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Yh(n,i){switch(n){case"focusin":case"focusout":xn=null;break;case"dragenter":case"dragleave":An=null;break;case"mouseover":case"mouseout":On=null;break;case"pointerover":case"pointerout":Zi.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":es.delete(i.pointerId)}}function ts(n,i,l,u,d,h){return n===null||n.nativeEvent!==h?(n={blockedOn:i,domEventName:l,eventSystemFlags:u,nativeEvent:h,targetContainers:[d]},i!==null&&(i=ms(i),i!==null&&qa(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Cv(n,i,l,u,d){switch(i){case"focusin":return xn=ts(xn,n,i,l,u,d),!0;case"dragenter":return An=ts(An,n,i,l,u,d),!0;case"mouseover":return On=ts(On,n,i,l,u,d),!0;case"pointerover":var h=d.pointerId;return Zi.set(h,ts(Zi.get(h)||null,n,i,l,u,d)),!0;case"gotpointercapture":return h=d.pointerId,es.set(h,ts(es.get(h)||null,n,i,l,u,d)),!0}return!1}function Qh(n){var i=gr(n.target);if(i!==null){var l=mr(i);if(l!==null){if(i=l.tag,i===13){if(i=Dh(l),i!==null){n.blockedOn=i,qh(n.priority,function(){Gh(l)});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Po(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var l=Ja(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var u=new l.constructor(l.type,l);Fa=u,l.target.dispatchEvent(u),Fa=null}else return i=ms(l),i!==null&&qa(i),n.blockedOn=l,!1;i.shift()}return!0}function Jh(n,i,l){Po(n)&&l.delete(i)}function Iv(){Ya=!1,xn!==null&&Po(xn)&&(xn=null),An!==null&&Po(An)&&(An=null),On!==null&&Po(On)&&(On=null),Zi.forEach(Jh),es.forEach(Jh)}function ns(n,i){n.blockedOn===i&&(n.blockedOn=null,Ya||(Ya=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Iv)))}function rs(n){function i(d){return ns(d,n)}if(0<No.length){ns(No[0],n);for(var l=1;l<No.length;l++){var u=No[l];u.blockedOn===n&&(u.blockedOn=null)}}for(xn!==null&&ns(xn,n),An!==null&&ns(An,n),On!==null&&ns(On,n),Zi.forEach(i),es.forEach(i),l=0;l<Ln.length;l++)u=Ln[l],u.blockedOn===n&&(u.blockedOn=null);for(;0<Ln.length&&(l=Ln[0],l.blockedOn===null);)Qh(l),l.blockedOn===null&&Ln.shift()}var Jr=ue.ReactCurrentBatchConfig,Ro=!0;function kv(n,i,l,u){var d=Ce,h=Jr.transition;Jr.transition=null;try{Ce=1,Qa(n,i,l,u)}finally{Ce=d,Jr.transition=h}}function Tv(n,i,l,u){var d=Ce,h=Jr.transition;Jr.transition=null;try{Ce=4,Qa(n,i,l,u)}finally{Ce=d,Jr.transition=h}}function Qa(n,i,l,u){if(Ro){var d=Ja(n,i,l,u);if(d===null)pu(n,i,u,xo,l),Yh(n,u);else if(Cv(d,n,i,l,u))u.stopPropagation();else if(Yh(n,u),i&4&&-1<Sv.indexOf(n)){for(;d!==null;){var h=ms(d);if(h!==null&&$h(h),h=Ja(n,i,l,u),h===null&&pu(n,i,u,xo,l),h===d)break;d=h}d!==null&&u.stopPropagation()}else pu(n,i,u,null,l)}}var xo=null;function Ja(n,i,l,u){if(xo=null,n=ja(u),n=gr(n),n!==null)if(i=mr(n),i===null)n=null;else if(l=i.tag,l===13){if(n=Dh(i),n!==null)return n;n=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return xo=n,null}function Xh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(fv()){case Va:return 1;case Bh:return 4;case So:case pv:return 16;case Hh:return 536870912;default:return 16}default:return 16}}var bn=null,Xa=null,Ao=null;function Zh(){if(Ao)return Ao;var n,i=Xa,l=i.length,u,d="value"in bn?bn.value:bn.textContent,h=d.length;for(n=0;n<l&&i[n]===d[n];n++);var m=l-n;for(u=1;u<=m&&i[l-u]===d[h-u];u++);return Ao=d.slice(n,1<u?1-u:void 0)}function Oo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Lo(){return!0}function ef(){return!1}function Nt(n){function i(l,u,d,h,m){this._reactName=l,this._targetInst=d,this.type=u,this.nativeEvent=h,this.target=m,this.currentTarget=null;for(var v in n)n.hasOwnProperty(v)&&(l=n[v],this[v]=l?l(h):h[v]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Lo:ef,this.isPropagationStopped=ef,this}return F(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Lo)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Lo)},persist:function(){},isPersistent:Lo}),i}var Xr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Za=Nt(Xr),is=F({},Xr,{view:0,detail:0}),Nv=Nt(is),eu,tu,ss,bo=F({},is,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ru,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ss&&(ss&&n.type==="mousemove"?(eu=n.screenX-ss.screenX,tu=n.screenY-ss.screenY):tu=eu=0,ss=n),eu)},movementY:function(n){return"movementY"in n?n.movementY:tu}}),tf=Nt(bo),Pv=F({},bo,{dataTransfer:0}),Rv=Nt(Pv),xv=F({},is,{relatedTarget:0}),nu=Nt(xv),Av=F({},Xr,{animationName:0,elapsedTime:0,pseudoElement:0}),Ov=Nt(Av),Lv=F({},Xr,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),bv=Nt(Lv),Dv=F({},Xr,{data:0}),nf=Nt(Dv),Mv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Fv[n])?!!i[n]:!1}function ru(){return jv}var zv=F({},is,{key:function(n){if(n.key){var i=Mv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Oo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Uv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ru,charCode:function(n){return n.type==="keypress"?Oo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Oo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Bv=Nt(zv),Hv=F({},bo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rf=Nt(Hv),Wv=F({},is,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ru}),Vv=Nt(Wv),$v=F({},Xr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gv=Nt($v),Kv=F({},bo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),qv=Nt(Kv),Yv=[9,13,27,32],iu=f&&"CompositionEvent"in window,os=null;f&&"documentMode"in document&&(os=document.documentMode);var Qv=f&&"TextEvent"in window&&!os,sf=f&&(!iu||os&&8<os&&11>=os),of=" ",lf=!1;function af(n,i){switch(n){case"keyup":return Yv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Zr=!1;function Jv(n,i){switch(n){case"compositionend":return uf(i);case"keypress":return i.which!==32?null:(lf=!0,of);case"textInput":return n=i.data,n===of&&lf?null:n;default:return null}}function Xv(n,i){if(Zr)return n==="compositionend"||!iu&&af(n,i)?(n=Zh(),Ao=Xa=bn=null,Zr=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return sf&&i.locale!=="ko"?null:i.data;default:return null}}var Zv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Zv[n.type]:i==="textarea"}function df(n,i,l,u){xh(u),i=jo(i,"onChange"),0<i.length&&(l=new Za("onChange","change",null,l,u),n.push({event:l,listeners:i}))}var ls=null,as=null;function ew(n){Rf(n,0)}function Do(n){var i=ii(n);if(yh(i))return n}function tw(n,i){if(n==="change")return i}var hf=!1;if(f){var su;if(f){var ou="oninput"in document;if(!ou){var ff=document.createElement("div");ff.setAttribute("oninput","return;"),ou=typeof ff.oninput=="function"}su=ou}else su=!1;hf=su&&(!document.documentMode||9<document.documentMode)}function pf(){ls&&(ls.detachEvent("onpropertychange",mf),as=ls=null)}function mf(n){if(n.propertyName==="value"&&Do(as)){var i=[];df(i,as,n,ja(n)),bh(ew,i)}}function nw(n,i,l){n==="focusin"?(pf(),ls=i,as=l,ls.attachEvent("onpropertychange",mf)):n==="focusout"&&pf()}function rw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Do(as)}function iw(n,i){if(n==="click")return Do(i)}function sw(n,i){if(n==="input"||n==="change")return Do(i)}function ow(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Wt=typeof Object.is=="function"?Object.is:ow;function us(n,i){if(Wt(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var l=Object.keys(n),u=Object.keys(i);if(l.length!==u.length)return!1;for(u=0;u<l.length;u++){var d=l[u];if(!p.call(i,d)||!Wt(n[d],i[d]))return!1}return!0}function gf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function _f(n,i){var l=gf(n);n=0;for(var u;l;){if(l.nodeType===3){if(u=n+l.textContent.length,n<=i&&u>=i)return{node:l,offset:i-n};n=u}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=gf(l)}}function yf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?yf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function vf(){for(var n=window,i=yo();i instanceof n.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)n=i.contentWindow;else break;i=yo(n.document)}return i}function lu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function lw(n){var i=vf(),l=n.focusedElem,u=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&yf(l.ownerDocument.documentElement,l)){if(u!==null&&lu(l)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in l)l.selectionStart=i,l.selectionEnd=Math.min(n,l.value.length);else if(n=(i=l.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=l.textContent.length,h=Math.min(u.start,d);u=u.end===void 0?h:Math.min(u.end,d),!n.extend&&h>u&&(d=u,u=h,h=d),d=_f(l,h);var m=_f(l,u);d&&m&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==m.node||n.focusOffset!==m.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),h>u?(n.addRange(i),n.extend(m.node,m.offset)):(i.setEnd(m.node,m.offset),n.addRange(i)))}}for(i=[],n=l;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<i.length;l++)n=i[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var aw=f&&"documentMode"in document&&11>=document.documentMode,ei=null,au=null,cs=null,uu=!1;function wf(n,i,l){var u=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;uu||ei==null||ei!==yo(u)||(u=ei,"selectionStart"in u&&lu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),cs&&us(cs,u)||(cs=u,u=jo(au,"onSelect"),0<u.length&&(i=new Za("onSelect","select",null,i,l),n.push({event:i,listeners:u}),i.target=ei)))}function Mo(n,i){var l={};return l[n.toLowerCase()]=i.toLowerCase(),l["Webkit"+n]="webkit"+i,l["Moz"+n]="moz"+i,l}var ti={animationend:Mo("Animation","AnimationEnd"),animationiteration:Mo("Animation","AnimationIteration"),animationstart:Mo("Animation","AnimationStart"),transitionend:Mo("Transition","TransitionEnd")},cu={},Ef={};f&&(Ef=document.createElement("div").style,"AnimationEvent"in window||(delete ti.animationend.animation,delete ti.animationiteration.animation,delete ti.animationstart.animation),"TransitionEvent"in window||delete ti.transitionend.transition);function Uo(n){if(cu[n])return cu[n];if(!ti[n])return n;var i=ti[n],l;for(l in i)if(i.hasOwnProperty(l)&&l in Ef)return cu[n]=i[l];return n}var Sf=Uo("animationend"),Cf=Uo("animationiteration"),If=Uo("animationstart"),kf=Uo("transitionend"),Tf=new Map,Nf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Dn(n,i){Tf.set(n,i),a(i,[n])}for(var du=0;du<Nf.length;du++){var hu=Nf[du],uw=hu.toLowerCase(),cw=hu[0].toUpperCase()+hu.slice(1);Dn(uw,"on"+cw)}Dn(Sf,"onAnimationEnd"),Dn(Cf,"onAnimationIteration"),Dn(If,"onAnimationStart"),Dn("dblclick","onDoubleClick"),Dn("focusin","onFocus"),Dn("focusout","onBlur"),Dn(kf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ds="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dw=new Set("cancel close invalid load scroll toggle".split(" ").concat(ds));function Pf(n,i,l){var u=n.type||"unknown-event";n.currentTarget=l,uv(u,i,void 0,n),n.currentTarget=null}function Rf(n,i){i=(i&4)!==0;for(var l=0;l<n.length;l++){var u=n[l],d=u.event;u=u.listeners;e:{var h=void 0;if(i)for(var m=u.length-1;0<=m;m--){var v=u[m],E=v.instance,P=v.currentTarget;if(v=v.listener,E!==h&&d.isPropagationStopped())break e;Pf(d,v,P),h=E}else for(m=0;m<u.length;m++){if(v=u[m],E=v.instance,P=v.currentTarget,v=v.listener,E!==h&&d.isPropagationStopped())break e;Pf(d,v,P),h=E}}}if(Eo)throw n=Wa,Eo=!1,Wa=null,n}function De(n,i){var l=i[wu];l===void 0&&(l=i[wu]=new Set);var u=n+"__bubble";l.has(u)||(xf(i,n,2,!1),l.add(u))}function fu(n,i,l){var u=0;i&&(u|=4),xf(l,n,u,i)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function hs(n){if(!n[Fo]){n[Fo]=!0,s.forEach(function(l){l!=="selectionchange"&&(dw.has(l)||fu(l,!1,n),fu(l,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Fo]||(i[Fo]=!0,fu("selectionchange",!1,i))}}function xf(n,i,l,u){switch(Xh(i)){case 1:var d=kv;break;case 4:d=Tv;break;default:d=Qa}l=d.bind(null,i,l,n),d=void 0,!Ha||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),u?d!==void 0?n.addEventListener(i,l,{capture:!0,passive:d}):n.addEventListener(i,l,!0):d!==void 0?n.addEventListener(i,l,{passive:d}):n.addEventListener(i,l,!1)}function pu(n,i,l,u,d){var h=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var m=u.tag;if(m===3||m===4){var v=u.stateNode.containerInfo;if(v===d||v.nodeType===8&&v.parentNode===d)break;if(m===4)for(m=u.return;m!==null;){var E=m.tag;if((E===3||E===4)&&(E=m.stateNode.containerInfo,E===d||E.nodeType===8&&E.parentNode===d))return;m=m.return}for(;v!==null;){if(m=gr(v),m===null)return;if(E=m.tag,E===5||E===6){u=h=m;continue e}v=v.parentNode}}u=u.return}bh(function(){var P=h,b=ja(l),D=[];e:{var L=Tf.get(n);if(L!==void 0){var H=Za,G=n;switch(n){case"keypress":if(Oo(l)===0)break e;case"keydown":case"keyup":H=Bv;break;case"focusin":G="focus",H=nu;break;case"focusout":G="blur",H=nu;break;case"beforeblur":case"afterblur":H=nu;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=tf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=Rv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=Vv;break;case Sf:case Cf:case If:H=Ov;break;case kf:H=Gv;break;case"scroll":H=Nv;break;case"wheel":H=qv;break;case"copy":case"cut":case"paste":H=bv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=rf}var K=(i&4)!==0,qe=!K&&n==="scroll",k=K?L!==null?L+"Capture":null:L;K=[];for(var S=P,T;S!==null;){T=S;var j=T.stateNode;if(T.tag===5&&j!==null&&(T=j,k!==null&&(j=qi(S,k),j!=null&&K.push(fs(S,j,T)))),qe)break;S=S.return}0<K.length&&(L=new H(L,G,null,l,b),D.push({event:L,listeners:K}))}}if((i&7)===0){e:{if(L=n==="mouseover"||n==="pointerover",H=n==="mouseout"||n==="pointerout",L&&l!==Fa&&(G=l.relatedTarget||l.fromElement)&&(gr(G)||G[mn]))break e;if((H||L)&&(L=b.window===b?b:(L=b.ownerDocument)?L.defaultView||L.parentWindow:window,H?(G=l.relatedTarget||l.toElement,H=P,G=G?gr(G):null,G!==null&&(qe=mr(G),G!==qe||G.tag!==5&&G.tag!==6)&&(G=null)):(H=null,G=P),H!==G)){if(K=tf,j="onMouseLeave",k="onMouseEnter",S="mouse",(n==="pointerout"||n==="pointerover")&&(K=rf,j="onPointerLeave",k="onPointerEnter",S="pointer"),qe=H==null?L:ii(H),T=G==null?L:ii(G),L=new K(j,S+"leave",H,l,b),L.target=qe,L.relatedTarget=T,j=null,gr(b)===P&&(K=new K(k,S+"enter",G,l,b),K.target=T,K.relatedTarget=qe,j=K),qe=j,H&&G)t:{for(K=H,k=G,S=0,T=K;T;T=ni(T))S++;for(T=0,j=k;j;j=ni(j))T++;for(;0<S-T;)K=ni(K),S--;for(;0<T-S;)k=ni(k),T--;for(;S--;){if(K===k||k!==null&&K===k.alternate)break t;K=ni(K),k=ni(k)}K=null}else K=null;H!==null&&Af(D,L,H,K,!1),G!==null&&qe!==null&&Af(D,qe,G,K,!0)}}e:{if(L=P?ii(P):window,H=L.nodeName&&L.nodeName.toLowerCase(),H==="select"||H==="input"&&L.type==="file")var q=tw;else if(cf(L))if(hf)q=sw;else{q=rw;var J=nw}else(H=L.nodeName)&&H.toLowerCase()==="input"&&(L.type==="checkbox"||L.type==="radio")&&(q=iw);if(q&&(q=q(n,P))){df(D,q,l,b);break e}J&&J(n,L,P),n==="focusout"&&(J=L._wrapperState)&&J.controlled&&L.type==="number"&&La(L,"number",L.value)}switch(J=P?ii(P):window,n){case"focusin":(cf(J)||J.contentEditable==="true")&&(ei=J,au=P,cs=null);break;case"focusout":cs=au=ei=null;break;case"mousedown":uu=!0;break;case"contextmenu":case"mouseup":case"dragend":uu=!1,wf(D,l,b);break;case"selectionchange":if(aw)break;case"keydown":case"keyup":wf(D,l,b)}var X;if(iu)e:{switch(n){case"compositionstart":var ie="onCompositionStart";break e;case"compositionend":ie="onCompositionEnd";break e;case"compositionupdate":ie="onCompositionUpdate";break e}ie=void 0}else Zr?af(n,l)&&(ie="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(ie="onCompositionStart");ie&&(sf&&l.locale!=="ko"&&(Zr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Zr&&(X=Zh()):(bn=b,Xa="value"in bn?bn.value:bn.textContent,Zr=!0)),J=jo(P,ie),0<J.length&&(ie=new nf(ie,n,null,l,b),D.push({event:ie,listeners:J}),X?ie.data=X:(X=uf(l),X!==null&&(ie.data=X)))),(X=Qv?Jv(n,l):Xv(n,l))&&(P=jo(P,"onBeforeInput"),0<P.length&&(b=new nf("onBeforeInput","beforeinput",null,l,b),D.push({event:b,listeners:P}),b.data=X))}Rf(D,i)})}function fs(n,i,l){return{instance:n,listener:i,currentTarget:l}}function jo(n,i){for(var l=i+"Capture",u=[];n!==null;){var d=n,h=d.stateNode;d.tag===5&&h!==null&&(d=h,h=qi(n,l),h!=null&&u.unshift(fs(n,h,d)),h=qi(n,i),h!=null&&u.push(fs(n,h,d))),n=n.return}return u}function ni(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Af(n,i,l,u,d){for(var h=i._reactName,m=[];l!==null&&l!==u;){var v=l,E=v.alternate,P=v.stateNode;if(E!==null&&E===u)break;v.tag===5&&P!==null&&(v=P,d?(E=qi(l,h),E!=null&&m.unshift(fs(l,E,v))):d||(E=qi(l,h),E!=null&&m.push(fs(l,E,v)))),l=l.return}m.length!==0&&n.push({event:i,listeners:m})}var hw=/\r\n?/g,fw=/\u0000|\uFFFD/g;function Of(n){return(typeof n=="string"?n:""+n).replace(hw,`
`).replace(fw,"")}function zo(n,i,l){if(i=Of(i),Of(n)!==i&&l)throw Error(t(425))}function Bo(){}var mu=null,gu=null;function _u(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var yu=typeof setTimeout=="function"?setTimeout:void 0,pw=typeof clearTimeout=="function"?clearTimeout:void 0,Lf=typeof Promise=="function"?Promise:void 0,mw=typeof queueMicrotask=="function"?queueMicrotask:typeof Lf<"u"?function(n){return Lf.resolve(null).then(n).catch(gw)}:yu;function gw(n){setTimeout(function(){throw n})}function vu(n,i){var l=i,u=0;do{var d=l.nextSibling;if(n.removeChild(l),d&&d.nodeType===8)if(l=d.data,l==="/$"){if(u===0){n.removeChild(d),rs(i);return}u--}else l!=="$"&&l!=="$?"&&l!=="$!"||u++;l=d}while(l);rs(i)}function Mn(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function bf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return n;i--}else l==="/$"&&i++}n=n.previousSibling}return null}var ri=Math.random().toString(36).slice(2),on="__reactFiber$"+ri,ps="__reactProps$"+ri,mn="__reactContainer$"+ri,wu="__reactEvents$"+ri,_w="__reactListeners$"+ri,yw="__reactHandles$"+ri;function gr(n){var i=n[on];if(i)return i;for(var l=n.parentNode;l;){if(i=l[mn]||l[on]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(n=bf(n);n!==null;){if(l=n[on])return l;n=bf(n)}return i}n=l,l=n.parentNode}return null}function ms(n){return n=n[on]||n[mn],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ii(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ho(n){return n[ps]||null}var Eu=[],si=-1;function Un(n){return{current:n}}function Me(n){0>si||(n.current=Eu[si],Eu[si]=null,si--)}function Ae(n,i){si++,Eu[si]=n.current,n.current=i}var Fn={},at=Un(Fn),yt=Un(!1),_r=Fn;function oi(n,i){var l=n.type.contextTypes;if(!l)return Fn;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var d={},h;for(h in l)d[h]=i[h];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function vt(n){return n=n.childContextTypes,n!=null}function Wo(){Me(yt),Me(at)}function Df(n,i,l){if(at.current!==Fn)throw Error(t(168));Ae(at,i),Ae(yt,l)}function Mf(n,i,l){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return l;u=u.getChildContext();for(var d in u)if(!(d in i))throw Error(t(108,x(n)||"Unknown",d));return F({},l,u)}function Vo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Fn,_r=at.current,Ae(at,n),Ae(yt,yt.current),!0}function Uf(n,i,l){var u=n.stateNode;if(!u)throw Error(t(169));l?(n=Mf(n,i,_r),u.__reactInternalMemoizedMergedChildContext=n,Me(yt),Me(at),Ae(at,n)):Me(yt),Ae(yt,l)}var gn=null,$o=!1,Su=!1;function Ff(n){gn===null?gn=[n]:gn.push(n)}function vw(n){$o=!0,Ff(n)}function jn(){if(!Su&&gn!==null){Su=!0;var n=0,i=Ce;try{var l=gn;for(Ce=1;n<l.length;n++){var u=l[n];do u=u(!0);while(u!==null)}gn=null,$o=!1}catch(d){throw gn!==null&&(gn=gn.slice(n+1)),jh(Va,jn),d}finally{Ce=i,Su=!1}}return null}var li=[],ai=0,Go=null,Ko=0,Ot=[],Lt=0,yr=null,_n=1,yn="";function vr(n,i){li[ai++]=Ko,li[ai++]=Go,Go=n,Ko=i}function jf(n,i,l){Ot[Lt++]=_n,Ot[Lt++]=yn,Ot[Lt++]=yr,yr=n;var u=_n;n=yn;var d=32-Ht(u)-1;u&=~(1<<d),l+=1;var h=32-Ht(i)+d;if(30<h){var m=d-d%5;h=(u&(1<<m)-1).toString(32),u>>=m,d-=m,_n=1<<32-Ht(i)+d|l<<d|u,yn=h+n}else _n=1<<h|l<<d|u,yn=n}function Cu(n){n.return!==null&&(vr(n,1),jf(n,1,0))}function Iu(n){for(;n===Go;)Go=li[--ai],li[ai]=null,Ko=li[--ai],li[ai]=null;for(;n===yr;)yr=Ot[--Lt],Ot[Lt]=null,yn=Ot[--Lt],Ot[Lt]=null,_n=Ot[--Lt],Ot[Lt]=null}var Pt=null,Rt=null,Fe=!1,Vt=null;function zf(n,i){var l=Ut(5,null,null,0);l.elementType="DELETED",l.stateNode=i,l.return=n,i=n.deletions,i===null?(n.deletions=[l],n.flags|=16):i.push(l)}function Bf(n,i){switch(n.tag){case 5:var l=n.type;return i=i.nodeType!==1||l.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Pt=n,Rt=Mn(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Pt=n,Rt=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(l=yr!==null?{id:_n,overflow:yn}:null,n.memoizedState={dehydrated:i,treeContext:l,retryLane:1073741824},l=Ut(18,null,null,0),l.stateNode=i,l.return=n,n.child=l,Pt=n,Rt=null,!0):!1;default:return!1}}function ku(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Tu(n){if(Fe){var i=Rt;if(i){var l=i;if(!Bf(n,i)){if(ku(n))throw Error(t(418));i=Mn(l.nextSibling);var u=Pt;i&&Bf(n,i)?zf(u,l):(n.flags=n.flags&-4097|2,Fe=!1,Pt=n)}}else{if(ku(n))throw Error(t(418));n.flags=n.flags&-4097|2,Fe=!1,Pt=n}}}function Hf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Pt=n}function qo(n){if(n!==Pt)return!1;if(!Fe)return Hf(n),Fe=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!_u(n.type,n.memoizedProps)),i&&(i=Rt)){if(ku(n))throw Wf(),Error(t(418));for(;i;)zf(n,i),i=Mn(i.nextSibling)}if(Hf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(i===0){Rt=Mn(n.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++}n=n.nextSibling}Rt=null}}else Rt=Pt?Mn(n.stateNode.nextSibling):null;return!0}function Wf(){for(var n=Rt;n;)n=Mn(n.nextSibling)}function ui(){Rt=Pt=null,Fe=!1}function Nu(n){Vt===null?Vt=[n]:Vt.push(n)}var ww=ue.ReactCurrentBatchConfig;function gs(n,i,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var u=l.stateNode}if(!u)throw Error(t(147,n));var d=u,h=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===h?i.ref:(i=function(m){var v=d.refs;m===null?delete v[h]:v[h]=m},i._stringRef=h,i)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function Yo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Vf(n){var i=n._init;return i(n._payload)}function $f(n){function i(k,S){if(n){var T=k.deletions;T===null?(k.deletions=[S],k.flags|=16):T.push(S)}}function l(k,S){if(!n)return null;for(;S!==null;)i(k,S),S=S.sibling;return null}function u(k,S){for(k=new Map;S!==null;)S.key!==null?k.set(S.key,S):k.set(S.index,S),S=S.sibling;return k}function d(k,S){return k=Kn(k,S),k.index=0,k.sibling=null,k}function h(k,S,T){return k.index=T,n?(T=k.alternate,T!==null?(T=T.index,T<S?(k.flags|=2,S):T):(k.flags|=2,S)):(k.flags|=1048576,S)}function m(k){return n&&k.alternate===null&&(k.flags|=2),k}function v(k,S,T,j){return S===null||S.tag!==6?(S=yc(T,k.mode,j),S.return=k,S):(S=d(S,T),S.return=k,S)}function E(k,S,T,j){var q=T.type;return q===se?b(k,S,T.props.children,j,T.key):S!==null&&(S.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===ge&&Vf(q)===S.type)?(j=d(S,T.props),j.ref=gs(k,S,T),j.return=k,j):(j=vl(T.type,T.key,T.props,null,k.mode,j),j.ref=gs(k,S,T),j.return=k,j)}function P(k,S,T,j){return S===null||S.tag!==4||S.stateNode.containerInfo!==T.containerInfo||S.stateNode.implementation!==T.implementation?(S=vc(T,k.mode,j),S.return=k,S):(S=d(S,T.children||[]),S.return=k,S)}function b(k,S,T,j,q){return S===null||S.tag!==7?(S=Nr(T,k.mode,j,q),S.return=k,S):(S=d(S,T),S.return=k,S)}function D(k,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return S=yc(""+S,k.mode,T),S.return=k,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case $:return T=vl(S.type,S.key,S.props,null,k.mode,T),T.ref=gs(k,null,S),T.return=k,T;case ae:return S=vc(S,k.mode,T),S.return=k,S;case ge:var j=S._init;return D(k,j(S._payload),T)}if($i(S)||W(S))return S=Nr(S,k.mode,T,null),S.return=k,S;Yo(k,S)}return null}function L(k,S,T,j){var q=S!==null?S.key:null;if(typeof T=="string"&&T!==""||typeof T=="number")return q!==null?null:v(k,S,""+T,j);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case $:return T.key===q?E(k,S,T,j):null;case ae:return T.key===q?P(k,S,T,j):null;case ge:return q=T._init,L(k,S,q(T._payload),j)}if($i(T)||W(T))return q!==null?null:b(k,S,T,j,null);Yo(k,T)}return null}function H(k,S,T,j,q){if(typeof j=="string"&&j!==""||typeof j=="number")return k=k.get(T)||null,v(S,k,""+j,q);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case $:return k=k.get(j.key===null?T:j.key)||null,E(S,k,j,q);case ae:return k=k.get(j.key===null?T:j.key)||null,P(S,k,j,q);case ge:var J=j._init;return H(k,S,T,J(j._payload),q)}if($i(j)||W(j))return k=k.get(T)||null,b(S,k,j,q,null);Yo(S,j)}return null}function G(k,S,T,j){for(var q=null,J=null,X=S,ie=S=0,tt=null;X!==null&&ie<T.length;ie++){X.index>ie?(tt=X,X=null):tt=X.sibling;var ve=L(k,X,T[ie],j);if(ve===null){X===null&&(X=tt);break}n&&X&&ve.alternate===null&&i(k,X),S=h(ve,S,ie),J===null?q=ve:J.sibling=ve,J=ve,X=tt}if(ie===T.length)return l(k,X),Fe&&vr(k,ie),q;if(X===null){for(;ie<T.length;ie++)X=D(k,T[ie],j),X!==null&&(S=h(X,S,ie),J===null?q=X:J.sibling=X,J=X);return Fe&&vr(k,ie),q}for(X=u(k,X);ie<T.length;ie++)tt=H(X,k,ie,T[ie],j),tt!==null&&(n&&tt.alternate!==null&&X.delete(tt.key===null?ie:tt.key),S=h(tt,S,ie),J===null?q=tt:J.sibling=tt,J=tt);return n&&X.forEach(function(qn){return i(k,qn)}),Fe&&vr(k,ie),q}function K(k,S,T,j){var q=W(T);if(typeof q!="function")throw Error(t(150));if(T=q.call(T),T==null)throw Error(t(151));for(var J=q=null,X=S,ie=S=0,tt=null,ve=T.next();X!==null&&!ve.done;ie++,ve=T.next()){X.index>ie?(tt=X,X=null):tt=X.sibling;var qn=L(k,X,ve.value,j);if(qn===null){X===null&&(X=tt);break}n&&X&&qn.alternate===null&&i(k,X),S=h(qn,S,ie),J===null?q=qn:J.sibling=qn,J=qn,X=tt}if(ve.done)return l(k,X),Fe&&vr(k,ie),q;if(X===null){for(;!ve.done;ie++,ve=T.next())ve=D(k,ve.value,j),ve!==null&&(S=h(ve,S,ie),J===null?q=ve:J.sibling=ve,J=ve);return Fe&&vr(k,ie),q}for(X=u(k,X);!ve.done;ie++,ve=T.next())ve=H(X,k,ie,ve.value,j),ve!==null&&(n&&ve.alternate!==null&&X.delete(ve.key===null?ie:ve.key),S=h(ve,S,ie),J===null?q=ve:J.sibling=ve,J=ve);return n&&X.forEach(function(Zw){return i(k,Zw)}),Fe&&vr(k,ie),q}function qe(k,S,T,j){if(typeof T=="object"&&T!==null&&T.type===se&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case $:e:{for(var q=T.key,J=S;J!==null;){if(J.key===q){if(q=T.type,q===se){if(J.tag===7){l(k,J.sibling),S=d(J,T.props.children),S.return=k,k=S;break e}}else if(J.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===ge&&Vf(q)===J.type){l(k,J.sibling),S=d(J,T.props),S.ref=gs(k,J,T),S.return=k,k=S;break e}l(k,J);break}else i(k,J);J=J.sibling}T.type===se?(S=Nr(T.props.children,k.mode,j,T.key),S.return=k,k=S):(j=vl(T.type,T.key,T.props,null,k.mode,j),j.ref=gs(k,S,T),j.return=k,k=j)}return m(k);case ae:e:{for(J=T.key;S!==null;){if(S.key===J)if(S.tag===4&&S.stateNode.containerInfo===T.containerInfo&&S.stateNode.implementation===T.implementation){l(k,S.sibling),S=d(S,T.children||[]),S.return=k,k=S;break e}else{l(k,S);break}else i(k,S);S=S.sibling}S=vc(T,k.mode,j),S.return=k,k=S}return m(k);case ge:return J=T._init,qe(k,S,J(T._payload),j)}if($i(T))return G(k,S,T,j);if(W(T))return K(k,S,T,j);Yo(k,T)}return typeof T=="string"&&T!==""||typeof T=="number"?(T=""+T,S!==null&&S.tag===6?(l(k,S.sibling),S=d(S,T),S.return=k,k=S):(l(k,S),S=yc(T,k.mode,j),S.return=k,k=S),m(k)):l(k,S)}return qe}var ci=$f(!0),Gf=$f(!1),Qo=Un(null),Jo=null,di=null,Pu=null;function Ru(){Pu=di=Jo=null}function xu(n){var i=Qo.current;Me(Qo),n._currentValue=i}function Au(n,i,l){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===l)break;n=n.return}}function hi(n,i){Jo=n,Pu=di=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(wt=!0),n.firstContext=null)}function bt(n){var i=n._currentValue;if(Pu!==n)if(n={context:n,memoizedValue:i,next:null},di===null){if(Jo===null)throw Error(t(308));di=n,Jo.dependencies={lanes:0,firstContext:n}}else di=di.next=n;return i}var wr=null;function Ou(n){wr===null?wr=[n]:wr.push(n)}function Kf(n,i,l,u){var d=i.interleaved;return d===null?(l.next=l,Ou(i)):(l.next=d.next,d.next=l),i.interleaved=l,vn(n,u)}function vn(n,i){n.lanes|=i;var l=n.alternate;for(l!==null&&(l.lanes|=i),l=n,n=n.return;n!==null;)n.childLanes|=i,l=n.alternate,l!==null&&(l.childLanes|=i),l=n,n=n.return;return l.tag===3?l.stateNode:null}var zn=!1;function Lu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function qf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function wn(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Bn(n,i,l){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(_e&2)!==0){var d=u.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),u.pending=i,vn(n,l)}return d=u.interleaved,d===null?(i.next=i,Ou(u)):(i.next=d.next,d.next=i),u.interleaved=i,vn(n,l)}function Xo(n,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,l|=u,i.lanes=l,Ka(n,l)}}function Yf(n,i){var l=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,l===u)){var d=null,h=null;if(l=l.firstBaseUpdate,l!==null){do{var m={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};h===null?d=h=m:h=h.next=m,l=l.next}while(l!==null);h===null?d=h=i:h=h.next=i}else d=h=i;l={baseState:u.baseState,firstBaseUpdate:d,lastBaseUpdate:h,shared:u.shared,effects:u.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=i:n.next=i,l.lastBaseUpdate=i}function Zo(n,i,l,u){var d=n.updateQueue;zn=!1;var h=d.firstBaseUpdate,m=d.lastBaseUpdate,v=d.shared.pending;if(v!==null){d.shared.pending=null;var E=v,P=E.next;E.next=null,m===null?h=P:m.next=P,m=E;var b=n.alternate;b!==null&&(b=b.updateQueue,v=b.lastBaseUpdate,v!==m&&(v===null?b.firstBaseUpdate=P:v.next=P,b.lastBaseUpdate=E))}if(h!==null){var D=d.baseState;m=0,b=P=E=null,v=h;do{var L=v.lane,H=v.eventTime;if((u&L)===L){b!==null&&(b=b.next={eventTime:H,lane:0,tag:v.tag,payload:v.payload,callback:v.callback,next:null});e:{var G=n,K=v;switch(L=i,H=l,K.tag){case 1:if(G=K.payload,typeof G=="function"){D=G.call(H,D,L);break e}D=G;break e;case 3:G.flags=G.flags&-65537|128;case 0:if(G=K.payload,L=typeof G=="function"?G.call(H,D,L):G,L==null)break e;D=F({},D,L);break e;case 2:zn=!0}}v.callback!==null&&v.lane!==0&&(n.flags|=64,L=d.effects,L===null?d.effects=[v]:L.push(v))}else H={eventTime:H,lane:L,tag:v.tag,payload:v.payload,callback:v.callback,next:null},b===null?(P=b=H,E=D):b=b.next=H,m|=L;if(v=v.next,v===null){if(v=d.shared.pending,v===null)break;L=v,v=L.next,L.next=null,d.lastBaseUpdate=L,d.shared.pending=null}}while(!0);if(b===null&&(E=D),d.baseState=E,d.firstBaseUpdate=P,d.lastBaseUpdate=b,i=d.shared.interleaved,i!==null){d=i;do m|=d.lane,d=d.next;while(d!==i)}else h===null&&(d.shared.lanes=0);Cr|=m,n.lanes=m,n.memoizedState=D}}function Qf(n,i,l){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],d=u.callback;if(d!==null){if(u.callback=null,u=l,typeof d!="function")throw Error(t(191,d));d.call(u)}}}var _s={},ln=Un(_s),ys=Un(_s),vs=Un(_s);function Er(n){if(n===_s)throw Error(t(174));return n}function bu(n,i){switch(Ae(vs,i),Ae(ys,n),Ae(ln,_s),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Da(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Da(i,n)}Me(ln),Ae(ln,i)}function fi(){Me(ln),Me(ys),Me(vs)}function Jf(n){Er(vs.current);var i=Er(ln.current),l=Da(i,n.type);i!==l&&(Ae(ys,n),Ae(ln,l))}function Du(n){ys.current===n&&(Me(ln),Me(ys))}var He=Un(0);function el(n){for(var i=n;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Mu=[];function Uu(){for(var n=0;n<Mu.length;n++)Mu[n]._workInProgressVersionPrimary=null;Mu.length=0}var tl=ue.ReactCurrentDispatcher,Fu=ue.ReactCurrentBatchConfig,Sr=0,We=null,Qe=null,Ze=null,nl=!1,ws=!1,Es=0,Ew=0;function ut(){throw Error(t(321))}function ju(n,i){if(i===null)return!1;for(var l=0;l<i.length&&l<n.length;l++)if(!Wt(n[l],i[l]))return!1;return!0}function zu(n,i,l,u,d,h){if(Sr=h,We=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,tl.current=n===null||n.memoizedState===null?kw:Tw,n=l(u,d),ws){h=0;do{if(ws=!1,Es=0,25<=h)throw Error(t(301));h+=1,Ze=Qe=null,i.updateQueue=null,tl.current=Nw,n=l(u,d)}while(ws)}if(tl.current=sl,i=Qe!==null&&Qe.next!==null,Sr=0,Ze=Qe=We=null,nl=!1,i)throw Error(t(300));return n}function Bu(){var n=Es!==0;return Es=0,n}function an(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?We.memoizedState=Ze=n:Ze=Ze.next=n,Ze}function Dt(){if(Qe===null){var n=We.alternate;n=n!==null?n.memoizedState:null}else n=Qe.next;var i=Ze===null?We.memoizedState:Ze.next;if(i!==null)Ze=i,Qe=n;else{if(n===null)throw Error(t(310));Qe=n,n={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},Ze===null?We.memoizedState=Ze=n:Ze=Ze.next=n}return Ze}function Ss(n,i){return typeof i=="function"?i(n):i}function Hu(n){var i=Dt(),l=i.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var u=Qe,d=u.baseQueue,h=l.pending;if(h!==null){if(d!==null){var m=d.next;d.next=h.next,h.next=m}u.baseQueue=d=h,l.pending=null}if(d!==null){h=d.next,u=u.baseState;var v=m=null,E=null,P=h;do{var b=P.lane;if((Sr&b)===b)E!==null&&(E=E.next={lane:0,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),u=P.hasEagerState?P.eagerState:n(u,P.action);else{var D={lane:b,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null};E===null?(v=E=D,m=u):E=E.next=D,We.lanes|=b,Cr|=b}P=P.next}while(P!==null&&P!==h);E===null?m=u:E.next=v,Wt(u,i.memoizedState)||(wt=!0),i.memoizedState=u,i.baseState=m,i.baseQueue=E,l.lastRenderedState=u}if(n=l.interleaved,n!==null){d=n;do h=d.lane,We.lanes|=h,Cr|=h,d=d.next;while(d!==n)}else d===null&&(l.lanes=0);return[i.memoizedState,l.dispatch]}function Wu(n){var i=Dt(),l=i.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var u=l.dispatch,d=l.pending,h=i.memoizedState;if(d!==null){l.pending=null;var m=d=d.next;do h=n(h,m.action),m=m.next;while(m!==d);Wt(h,i.memoizedState)||(wt=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),l.lastRenderedState=h}return[h,u]}function Xf(){}function Zf(n,i){var l=We,u=Dt(),d=i(),h=!Wt(u.memoizedState,d);if(h&&(u.memoizedState=d,wt=!0),u=u.queue,Vu(np.bind(null,l,u,n),[n]),u.getSnapshot!==i||h||Ze!==null&&Ze.memoizedState.tag&1){if(l.flags|=2048,Cs(9,tp.bind(null,l,u,d,i),void 0,null),et===null)throw Error(t(349));(Sr&30)!==0||ep(l,i,d)}return d}function ep(n,i,l){n.flags|=16384,n={getSnapshot:i,value:l},i=We.updateQueue,i===null?(i={lastEffect:null,stores:null},We.updateQueue=i,i.stores=[n]):(l=i.stores,l===null?i.stores=[n]:l.push(n))}function tp(n,i,l,u){i.value=l,i.getSnapshot=u,rp(i)&&ip(n)}function np(n,i,l){return l(function(){rp(i)&&ip(n)})}function rp(n){var i=n.getSnapshot;n=n.value;try{var l=i();return!Wt(n,l)}catch{return!0}}function ip(n){var i=vn(n,1);i!==null&&qt(i,n,1,-1)}function sp(n){var i=an();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ss,lastRenderedState:n},i.queue=n,n=n.dispatch=Iw.bind(null,We,n),[i.memoizedState,n]}function Cs(n,i,l,u){return n={tag:n,create:i,destroy:l,deps:u,next:null},i=We.updateQueue,i===null?(i={lastEffect:null,stores:null},We.updateQueue=i,i.lastEffect=n.next=n):(l=i.lastEffect,l===null?i.lastEffect=n.next=n:(u=l.next,l.next=n,n.next=u,i.lastEffect=n)),n}function op(){return Dt().memoizedState}function rl(n,i,l,u){var d=an();We.flags|=n,d.memoizedState=Cs(1|i,l,void 0,u===void 0?null:u)}function il(n,i,l,u){var d=Dt();u=u===void 0?null:u;var h=void 0;if(Qe!==null){var m=Qe.memoizedState;if(h=m.destroy,u!==null&&ju(u,m.deps)){d.memoizedState=Cs(i,l,h,u);return}}We.flags|=n,d.memoizedState=Cs(1|i,l,h,u)}function lp(n,i){return rl(8390656,8,n,i)}function Vu(n,i){return il(2048,8,n,i)}function ap(n,i){return il(4,2,n,i)}function up(n,i){return il(4,4,n,i)}function cp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function dp(n,i,l){return l=l!=null?l.concat([n]):null,il(4,4,cp.bind(null,i,n),l)}function $u(){}function hp(n,i){var l=Dt();i=i===void 0?null:i;var u=l.memoizedState;return u!==null&&i!==null&&ju(i,u[1])?u[0]:(l.memoizedState=[n,i],n)}function fp(n,i){var l=Dt();i=i===void 0?null:i;var u=l.memoizedState;return u!==null&&i!==null&&ju(i,u[1])?u[0]:(n=n(),l.memoizedState=[n,i],n)}function pp(n,i,l){return(Sr&21)===0?(n.baseState&&(n.baseState=!1,wt=!0),n.memoizedState=l):(Wt(l,i)||(l=Wh(),We.lanes|=l,Cr|=l,n.baseState=!0),i)}function Sw(n,i){var l=Ce;Ce=l!==0&&4>l?l:4,n(!0);var u=Fu.transition;Fu.transition={};try{n(!1),i()}finally{Ce=l,Fu.transition=u}}function mp(){return Dt().memoizedState}function Cw(n,i,l){var u=$n(n);if(l={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null},gp(n))_p(i,l);else if(l=Kf(n,i,l,u),l!==null){var d=ft();qt(l,n,u,d),yp(l,i,u)}}function Iw(n,i,l){var u=$n(n),d={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null};if(gp(n))_p(i,d);else{var h=n.alternate;if(n.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var m=i.lastRenderedState,v=h(m,l);if(d.hasEagerState=!0,d.eagerState=v,Wt(v,m)){var E=i.interleaved;E===null?(d.next=d,Ou(i)):(d.next=E.next,E.next=d),i.interleaved=d;return}}catch{}finally{}l=Kf(n,i,d,u),l!==null&&(d=ft(),qt(l,n,u,d),yp(l,i,u))}}function gp(n){var i=n.alternate;return n===We||i!==null&&i===We}function _p(n,i){ws=nl=!0;var l=n.pending;l===null?i.next=i:(i.next=l.next,l.next=i),n.pending=i}function yp(n,i,l){if((l&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,l|=u,i.lanes=l,Ka(n,l)}}var sl={readContext:bt,useCallback:ut,useContext:ut,useEffect:ut,useImperativeHandle:ut,useInsertionEffect:ut,useLayoutEffect:ut,useMemo:ut,useReducer:ut,useRef:ut,useState:ut,useDebugValue:ut,useDeferredValue:ut,useTransition:ut,useMutableSource:ut,useSyncExternalStore:ut,useId:ut,unstable_isNewReconciler:!1},kw={readContext:bt,useCallback:function(n,i){return an().memoizedState=[n,i===void 0?null:i],n},useContext:bt,useEffect:lp,useImperativeHandle:function(n,i,l){return l=l!=null?l.concat([n]):null,rl(4194308,4,cp.bind(null,i,n),l)},useLayoutEffect:function(n,i){return rl(4194308,4,n,i)},useInsertionEffect:function(n,i){return rl(4,2,n,i)},useMemo:function(n,i){var l=an();return i=i===void 0?null:i,n=n(),l.memoizedState=[n,i],n},useReducer:function(n,i,l){var u=an();return i=l!==void 0?l(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=Cw.bind(null,We,n),[u.memoizedState,n]},useRef:function(n){var i=an();return n={current:n},i.memoizedState=n},useState:sp,useDebugValue:$u,useDeferredValue:function(n){return an().memoizedState=n},useTransition:function(){var n=sp(!1),i=n[0];return n=Sw.bind(null,n[1]),an().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,l){var u=We,d=an();if(Fe){if(l===void 0)throw Error(t(407));l=l()}else{if(l=i(),et===null)throw Error(t(349));(Sr&30)!==0||ep(u,i,l)}d.memoizedState=l;var h={value:l,getSnapshot:i};return d.queue=h,lp(np.bind(null,u,h,n),[n]),u.flags|=2048,Cs(9,tp.bind(null,u,h,l,i),void 0,null),l},useId:function(){var n=an(),i=et.identifierPrefix;if(Fe){var l=yn,u=_n;l=(u&~(1<<32-Ht(u)-1)).toString(32)+l,i=":"+i+"R"+l,l=Es++,0<l&&(i+="H"+l.toString(32)),i+=":"}else l=Ew++,i=":"+i+"r"+l.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Tw={readContext:bt,useCallback:hp,useContext:bt,useEffect:Vu,useImperativeHandle:dp,useInsertionEffect:ap,useLayoutEffect:up,useMemo:fp,useReducer:Hu,useRef:op,useState:function(){return Hu(Ss)},useDebugValue:$u,useDeferredValue:function(n){var i=Dt();return pp(i,Qe.memoizedState,n)},useTransition:function(){var n=Hu(Ss)[0],i=Dt().memoizedState;return[n,i]},useMutableSource:Xf,useSyncExternalStore:Zf,useId:mp,unstable_isNewReconciler:!1},Nw={readContext:bt,useCallback:hp,useContext:bt,useEffect:Vu,useImperativeHandle:dp,useInsertionEffect:ap,useLayoutEffect:up,useMemo:fp,useReducer:Wu,useRef:op,useState:function(){return Wu(Ss)},useDebugValue:$u,useDeferredValue:function(n){var i=Dt();return Qe===null?i.memoizedState=n:pp(i,Qe.memoizedState,n)},useTransition:function(){var n=Wu(Ss)[0],i=Dt().memoizedState;return[n,i]},useMutableSource:Xf,useSyncExternalStore:Zf,useId:mp,unstable_isNewReconciler:!1};function $t(n,i){if(n&&n.defaultProps){i=F({},i),n=n.defaultProps;for(var l in n)i[l]===void 0&&(i[l]=n[l]);return i}return i}function Gu(n,i,l,u){i=n.memoizedState,l=l(u,i),l=l==null?i:F({},i,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var ol={isMounted:function(n){return(n=n._reactInternals)?mr(n)===n:!1},enqueueSetState:function(n,i,l){n=n._reactInternals;var u=ft(),d=$n(n),h=wn(u,d);h.payload=i,l!=null&&(h.callback=l),i=Bn(n,h,d),i!==null&&(qt(i,n,d,u),Xo(i,n,d))},enqueueReplaceState:function(n,i,l){n=n._reactInternals;var u=ft(),d=$n(n),h=wn(u,d);h.tag=1,h.payload=i,l!=null&&(h.callback=l),i=Bn(n,h,d),i!==null&&(qt(i,n,d,u),Xo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var l=ft(),u=$n(n),d=wn(l,u);d.tag=2,i!=null&&(d.callback=i),i=Bn(n,d,u),i!==null&&(qt(i,n,u,l),Xo(i,n,u))}};function vp(n,i,l,u,d,h,m){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,h,m):i.prototype&&i.prototype.isPureReactComponent?!us(l,u)||!us(d,h):!0}function wp(n,i,l){var u=!1,d=Fn,h=i.contextType;return typeof h=="object"&&h!==null?h=bt(h):(d=vt(i)?_r:at.current,u=i.contextTypes,h=(u=u!=null)?oi(n,d):Fn),i=new i(l,h),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ol,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=h),i}function Ep(n,i,l,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,u),i.state!==n&&ol.enqueueReplaceState(i,i.state,null)}function Ku(n,i,l,u){var d=n.stateNode;d.props=l,d.state=n.memoizedState,d.refs={},Lu(n);var h=i.contextType;typeof h=="object"&&h!==null?d.context=bt(h):(h=vt(i)?_r:at.current,d.context=oi(n,h)),d.state=n.memoizedState,h=i.getDerivedStateFromProps,typeof h=="function"&&(Gu(n,i,h,l),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&ol.enqueueReplaceState(d,d.state,null),Zo(n,l,d,u),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function pi(n,i){try{var l="",u=i;do l+=Q(u),u=u.return;while(u);var d=l}catch(h){d=`
Error generating stack: `+h.message+`
`+h.stack}return{value:n,source:i,stack:d,digest:null}}function qu(n,i,l){return{value:n,source:null,stack:l??null,digest:i??null}}function Yu(n,i){try{console.error(i.value)}catch(l){setTimeout(function(){throw l})}}var Pw=typeof WeakMap=="function"?WeakMap:Map;function Sp(n,i,l){l=wn(-1,l),l.tag=3,l.payload={element:null};var u=i.value;return l.callback=function(){fl||(fl=!0,cc=u),Yu(n,i)},l}function Cp(n,i,l){l=wn(-1,l),l.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var d=i.value;l.payload=function(){return u(d)},l.callback=function(){Yu(n,i)}}var h=n.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(l.callback=function(){Yu(n,i),typeof u!="function"&&(Wn===null?Wn=new Set([this]):Wn.add(this));var m=i.stack;this.componentDidCatch(i.value,{componentStack:m!==null?m:""})}),l}function Ip(n,i,l){var u=n.pingCache;if(u===null){u=n.pingCache=new Pw;var d=new Set;u.set(i,d)}else d=u.get(i),d===void 0&&(d=new Set,u.set(i,d));d.has(l)||(d.add(l),n=Hw.bind(null,n,i,l),i.then(n,n))}function kp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Tp(n,i,l,u,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(i=wn(-1,1),i.tag=2,Bn(l,i,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Rw=ue.ReactCurrentOwner,wt=!1;function ht(n,i,l,u){i.child=n===null?Gf(i,null,l,u):ci(i,n.child,l,u)}function Np(n,i,l,u,d){l=l.render;var h=i.ref;return hi(i,d),u=zu(n,i,l,u,h,d),l=Bu(),n!==null&&!wt?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,En(n,i,d)):(Fe&&l&&Cu(i),i.flags|=1,ht(n,i,u,d),i.child)}function Pp(n,i,l,u,d){if(n===null){var h=l.type;return typeof h=="function"&&!_c(h)&&h.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(i.tag=15,i.type=h,Rp(n,i,h,u,d)):(n=vl(l.type,null,u,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(h=n.child,(n.lanes&d)===0){var m=h.memoizedProps;if(l=l.compare,l=l!==null?l:us,l(m,u)&&n.ref===i.ref)return En(n,i,d)}return i.flags|=1,n=Kn(h,u),n.ref=i.ref,n.return=i,i.child=n}function Rp(n,i,l,u,d){if(n!==null){var h=n.memoizedProps;if(us(h,u)&&n.ref===i.ref)if(wt=!1,i.pendingProps=u=h,(n.lanes&d)!==0)(n.flags&131072)!==0&&(wt=!0);else return i.lanes=n.lanes,En(n,i,d)}return Qu(n,i,l,u,d)}function xp(n,i,l){var u=i.pendingProps,d=u.children,h=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ae(gi,xt),xt|=l;else{if((l&1073741824)===0)return n=h!==null?h.baseLanes|l:l,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ae(gi,xt),xt|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=h!==null?h.baseLanes:l,Ae(gi,xt),xt|=u}else h!==null?(u=h.baseLanes|l,i.memoizedState=null):u=l,Ae(gi,xt),xt|=u;return ht(n,i,d,l),i.child}function Ap(n,i){var l=i.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(i.flags|=512,i.flags|=2097152)}function Qu(n,i,l,u,d){var h=vt(l)?_r:at.current;return h=oi(i,h),hi(i,d),l=zu(n,i,l,u,h,d),u=Bu(),n!==null&&!wt?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,En(n,i,d)):(Fe&&u&&Cu(i),i.flags|=1,ht(n,i,l,d),i.child)}function Op(n,i,l,u,d){if(vt(l)){var h=!0;Vo(i)}else h=!1;if(hi(i,d),i.stateNode===null)al(n,i),wp(i,l,u),Ku(i,l,u,d),u=!0;else if(n===null){var m=i.stateNode,v=i.memoizedProps;m.props=v;var E=m.context,P=l.contextType;typeof P=="object"&&P!==null?P=bt(P):(P=vt(l)?_r:at.current,P=oi(i,P));var b=l.getDerivedStateFromProps,D=typeof b=="function"||typeof m.getSnapshotBeforeUpdate=="function";D||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(v!==u||E!==P)&&Ep(i,m,u,P),zn=!1;var L=i.memoizedState;m.state=L,Zo(i,u,m,d),E=i.memoizedState,v!==u||L!==E||yt.current||zn?(typeof b=="function"&&(Gu(i,l,b,u),E=i.memoizedState),(v=zn||vp(i,l,v,u,L,E,P))?(D||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=E),m.props=u,m.state=E,m.context=P,u=v):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{m=i.stateNode,qf(n,i),v=i.memoizedProps,P=i.type===i.elementType?v:$t(i.type,v),m.props=P,D=i.pendingProps,L=m.context,E=l.contextType,typeof E=="object"&&E!==null?E=bt(E):(E=vt(l)?_r:at.current,E=oi(i,E));var H=l.getDerivedStateFromProps;(b=typeof H=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(v!==D||L!==E)&&Ep(i,m,u,E),zn=!1,L=i.memoizedState,m.state=L,Zo(i,u,m,d);var G=i.memoizedState;v!==D||L!==G||yt.current||zn?(typeof H=="function"&&(Gu(i,l,H,u),G=i.memoizedState),(P=zn||vp(i,l,P,u,L,G,E)||!1)?(b||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(u,G,E),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(u,G,E)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=G),m.props=u,m.state=G,m.context=E,u=P):(typeof m.componentDidUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=1024),u=!1)}return Ju(n,i,l,u,h,d)}function Ju(n,i,l,u,d,h){Ap(n,i);var m=(i.flags&128)!==0;if(!u&&!m)return d&&Uf(i,l,!1),En(n,i,h);u=i.stateNode,Rw.current=i;var v=m&&typeof l.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&m?(i.child=ci(i,n.child,null,h),i.child=ci(i,null,v,h)):ht(n,i,v,h),i.memoizedState=u.state,d&&Uf(i,l,!0),i.child}function Lp(n){var i=n.stateNode;i.pendingContext?Df(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Df(n,i.context,!1),bu(n,i.containerInfo)}function bp(n,i,l,u,d){return ui(),Nu(d),i.flags|=256,ht(n,i,l,u),i.child}var Xu={dehydrated:null,treeContext:null,retryLane:0};function Zu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Dp(n,i,l){var u=i.pendingProps,d=He.current,h=!1,m=(i.flags&128)!==0,v;if((v=m)||(v=n!==null&&n.memoizedState===null?!1:(d&2)!==0),v?(h=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ae(He,d&1),n===null)return Tu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(m=u.children,n=u.fallback,h?(u=i.mode,h=i.child,m={mode:"hidden",children:m},(u&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=m):h=wl(m,u,0,null),n=Nr(n,u,l,null),h.return=i,n.return=i,h.sibling=n,i.child=h,i.child.memoizedState=Zu(l),i.memoizedState=Xu,n):ec(i,m));if(d=n.memoizedState,d!==null&&(v=d.dehydrated,v!==null))return xw(n,i,m,u,v,d,l);if(h){h=u.fallback,m=i.mode,d=n.child,v=d.sibling;var E={mode:"hidden",children:u.children};return(m&1)===0&&i.child!==d?(u=i.child,u.childLanes=0,u.pendingProps=E,i.deletions=null):(u=Kn(d,E),u.subtreeFlags=d.subtreeFlags&14680064),v!==null?h=Kn(v,h):(h=Nr(h,m,l,null),h.flags|=2),h.return=i,u.return=i,u.sibling=h,i.child=u,u=h,h=i.child,m=n.child.memoizedState,m=m===null?Zu(l):{baseLanes:m.baseLanes|l,cachePool:null,transitions:m.transitions},h.memoizedState=m,h.childLanes=n.childLanes&~l,i.memoizedState=Xu,u}return h=n.child,n=h.sibling,u=Kn(h,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=l),u.return=i,u.sibling=null,n!==null&&(l=i.deletions,l===null?(i.deletions=[n],i.flags|=16):l.push(n)),i.child=u,i.memoizedState=null,u}function ec(n,i){return i=wl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ll(n,i,l,u){return u!==null&&Nu(u),ci(i,n.child,null,l),n=ec(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function xw(n,i,l,u,d,h,m){if(l)return i.flags&256?(i.flags&=-257,u=qu(Error(t(422))),ll(n,i,m,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(h=u.fallback,d=i.mode,u=wl({mode:"visible",children:u.children},d,0,null),h=Nr(h,d,m,null),h.flags|=2,u.return=i,h.return=i,u.sibling=h,i.child=u,(i.mode&1)!==0&&ci(i,n.child,null,m),i.child.memoizedState=Zu(m),i.memoizedState=Xu,h);if((i.mode&1)===0)return ll(n,i,m,null);if(d.data==="$!"){if(u=d.nextSibling&&d.nextSibling.dataset,u)var v=u.dgst;return u=v,h=Error(t(419)),u=qu(h,u,void 0),ll(n,i,m,u)}if(v=(m&n.childLanes)!==0,wt||v){if(u=et,u!==null){switch(m&-m){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(u.suspendedLanes|m))!==0?0:d,d!==0&&d!==h.retryLane&&(h.retryLane=d,vn(n,d),qt(u,n,d,-1))}return gc(),u=qu(Error(t(421))),ll(n,i,m,u)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=Ww.bind(null,n),d._reactRetry=i,null):(n=h.treeContext,Rt=Mn(d.nextSibling),Pt=i,Fe=!0,Vt=null,n!==null&&(Ot[Lt++]=_n,Ot[Lt++]=yn,Ot[Lt++]=yr,_n=n.id,yn=n.overflow,yr=i),i=ec(i,u.children),i.flags|=4096,i)}function Mp(n,i,l){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Au(n.return,i,l)}function tc(n,i,l,u,d){var h=n.memoizedState;h===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:l,tailMode:d}:(h.isBackwards=i,h.rendering=null,h.renderingStartTime=0,h.last=u,h.tail=l,h.tailMode=d)}function Up(n,i,l){var u=i.pendingProps,d=u.revealOrder,h=u.tail;if(ht(n,i,u.children,l),u=He.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Mp(n,l,i);else if(n.tag===19)Mp(n,l,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ae(He,u),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(l=i.child,d=null;l!==null;)n=l.alternate,n!==null&&el(n)===null&&(d=l),l=l.sibling;l=d,l===null?(d=i.child,i.child=null):(d=l.sibling,l.sibling=null),tc(i,!1,d,l,h);break;case"backwards":for(l=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&el(n)===null){i.child=d;break}n=d.sibling,d.sibling=l,l=d,d=n}tc(i,!0,l,null,h);break;case"together":tc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function al(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function En(n,i,l){if(n!==null&&(i.dependencies=n.dependencies),Cr|=i.lanes,(l&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,l=Kn(n,n.pendingProps),i.child=l,l.return=i;n.sibling!==null;)n=n.sibling,l=l.sibling=Kn(n,n.pendingProps),l.return=i;l.sibling=null}return i.child}function Aw(n,i,l){switch(i.tag){case 3:Lp(i),ui();break;case 5:Jf(i);break;case 1:vt(i.type)&&Vo(i);break;case 4:bu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,d=i.memoizedProps.value;Ae(Qo,u._currentValue),u._currentValue=d;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ae(He,He.current&1),i.flags|=128,null):(l&i.child.childLanes)!==0?Dp(n,i,l):(Ae(He,He.current&1),n=En(n,i,l),n!==null?n.sibling:null);Ae(He,He.current&1);break;case 19:if(u=(l&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Up(n,i,l);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ae(He,He.current),u)break;return null;case 22:case 23:return i.lanes=0,xp(n,i,l)}return En(n,i,l)}var Fp,nc,jp,zp;Fp=function(n,i){for(var l=i.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===i)break;for(;l.sibling===null;){if(l.return===null||l.return===i)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},nc=function(){},jp=function(n,i,l,u){var d=n.memoizedProps;if(d!==u){n=i.stateNode,Er(ln.current);var h=null;switch(l){case"input":d=Aa(n,d),u=Aa(n,u),h=[];break;case"select":d=F({},d,{value:void 0}),u=F({},u,{value:void 0}),h=[];break;case"textarea":d=ba(n,d),u=ba(n,u),h=[];break;default:typeof d.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Bo)}Ma(l,u);var m;l=null;for(P in d)if(!u.hasOwnProperty(P)&&d.hasOwnProperty(P)&&d[P]!=null)if(P==="style"){var v=d[P];for(m in v)v.hasOwnProperty(m)&&(l||(l={}),l[m]="")}else P!=="dangerouslySetInnerHTML"&&P!=="children"&&P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&P!=="autoFocus"&&(o.hasOwnProperty(P)?h||(h=[]):(h=h||[]).push(P,null));for(P in u){var E=u[P];if(v=d!=null?d[P]:void 0,u.hasOwnProperty(P)&&E!==v&&(E!=null||v!=null))if(P==="style")if(v){for(m in v)!v.hasOwnProperty(m)||E&&E.hasOwnProperty(m)||(l||(l={}),l[m]="");for(m in E)E.hasOwnProperty(m)&&v[m]!==E[m]&&(l||(l={}),l[m]=E[m])}else l||(h||(h=[]),h.push(P,l)),l=E;else P==="dangerouslySetInnerHTML"?(E=E?E.__html:void 0,v=v?v.__html:void 0,E!=null&&v!==E&&(h=h||[]).push(P,E)):P==="children"?typeof E!="string"&&typeof E!="number"||(h=h||[]).push(P,""+E):P!=="suppressContentEditableWarning"&&P!=="suppressHydrationWarning"&&(o.hasOwnProperty(P)?(E!=null&&P==="onScroll"&&De("scroll",n),h||v===E||(h=[])):(h=h||[]).push(P,E))}l&&(h=h||[]).push("style",l);var P=h;(i.updateQueue=P)&&(i.flags|=4)}},zp=function(n,i,l,u){l!==u&&(i.flags|=4)};function Is(n,i){if(!Fe)switch(n.tailMode){case"hidden":i=n.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var u=null;l!==null;)l.alternate!==null&&(u=l),l=l.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function ct(n){var i=n.alternate!==null&&n.alternate.child===n.child,l=0,u=0;if(i)for(var d=n.child;d!==null;)l|=d.lanes|d.childLanes,u|=d.subtreeFlags&14680064,u|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)l|=d.lanes|d.childLanes,u|=d.subtreeFlags,u|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=u,n.childLanes=l,i}function Ow(n,i,l){var u=i.pendingProps;switch(Iu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ct(i),null;case 1:return vt(i.type)&&Wo(),ct(i),null;case 3:return u=i.stateNode,fi(),Me(yt),Me(at),Uu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(qo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Vt!==null&&(fc(Vt),Vt=null))),nc(n,i),ct(i),null;case 5:Du(i);var d=Er(vs.current);if(l=i.type,n!==null&&i.stateNode!=null)jp(n,i,l,u,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return ct(i),null}if(n=Er(ln.current),qo(i)){u=i.stateNode,l=i.type;var h=i.memoizedProps;switch(u[on]=i,u[ps]=h,n=(i.mode&1)!==0,l){case"dialog":De("cancel",u),De("close",u);break;case"iframe":case"object":case"embed":De("load",u);break;case"video":case"audio":for(d=0;d<ds.length;d++)De(ds[d],u);break;case"source":De("error",u);break;case"img":case"image":case"link":De("error",u),De("load",u);break;case"details":De("toggle",u);break;case"input":vh(u,h),De("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!h.multiple},De("invalid",u);break;case"textarea":Sh(u,h),De("invalid",u)}Ma(l,h),d=null;for(var m in h)if(h.hasOwnProperty(m)){var v=h[m];m==="children"?typeof v=="string"?u.textContent!==v&&(h.suppressHydrationWarning!==!0&&zo(u.textContent,v,n),d=["children",v]):typeof v=="number"&&u.textContent!==""+v&&(h.suppressHydrationWarning!==!0&&zo(u.textContent,v,n),d=["children",""+v]):o.hasOwnProperty(m)&&v!=null&&m==="onScroll"&&De("scroll",u)}switch(l){case"input":_o(u),Eh(u,h,!0);break;case"textarea":_o(u),Ih(u);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(u.onclick=Bo)}u=d,i.updateQueue=u,u!==null&&(i.flags|=4)}else{m=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=kh(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=m.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=m.createElement(l,{is:u.is}):(n=m.createElement(l),l==="select"&&(m=n,u.multiple?m.multiple=!0:u.size&&(m.size=u.size))):n=m.createElementNS(n,l),n[on]=i,n[ps]=u,Fp(n,i,!1,!1),i.stateNode=n;e:{switch(m=Ua(l,u),l){case"dialog":De("cancel",n),De("close",n),d=u;break;case"iframe":case"object":case"embed":De("load",n),d=u;break;case"video":case"audio":for(d=0;d<ds.length;d++)De(ds[d],n);d=u;break;case"source":De("error",n),d=u;break;case"img":case"image":case"link":De("error",n),De("load",n),d=u;break;case"details":De("toggle",n),d=u;break;case"input":vh(n,u),d=Aa(n,u),De("invalid",n);break;case"option":d=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},d=F({},u,{value:void 0}),De("invalid",n);break;case"textarea":Sh(n,u),d=ba(n,u),De("invalid",n);break;default:d=u}Ma(l,d),v=d;for(h in v)if(v.hasOwnProperty(h)){var E=v[h];h==="style"?Ph(n,E):h==="dangerouslySetInnerHTML"?(E=E?E.__html:void 0,E!=null&&Th(n,E)):h==="children"?typeof E=="string"?(l!=="textarea"||E!=="")&&Gi(n,E):typeof E=="number"&&Gi(n,""+E):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(o.hasOwnProperty(h)?E!=null&&h==="onScroll"&&De("scroll",n):E!=null&&pe(n,h,E,m))}switch(l){case"input":_o(n),Eh(n,u,!1);break;case"textarea":_o(n),Ih(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Se(u.value));break;case"select":n.multiple=!!u.multiple,h=u.value,h!=null?qr(n,!!u.multiple,h,!1):u.defaultValue!=null&&qr(n,!!u.multiple,u.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Bo)}switch(l){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return ct(i),null;case 6:if(n&&i.stateNode!=null)zp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(l=Er(vs.current),Er(ln.current),qo(i)){if(u=i.stateNode,l=i.memoizedProps,u[on]=i,(h=u.nodeValue!==l)&&(n=Pt,n!==null))switch(n.tag){case 3:zo(u.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&zo(u.nodeValue,l,(n.mode&1)!==0)}h&&(i.flags|=4)}else u=(l.nodeType===9?l:l.ownerDocument).createTextNode(u),u[on]=i,i.stateNode=u}return ct(i),null;case 13:if(Me(He),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Fe&&Rt!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Wf(),ui(),i.flags|=98560,h=!1;else if(h=qo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!h)throw Error(t(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(t(317));h[on]=i}else ui(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ct(i),h=!1}else Vt!==null&&(fc(Vt),Vt=null),h=!0;if(!h)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=l,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(He.current&1)!==0?Je===0&&(Je=3):gc())),i.updateQueue!==null&&(i.flags|=4),ct(i),null);case 4:return fi(),nc(n,i),n===null&&hs(i.stateNode.containerInfo),ct(i),null;case 10:return xu(i.type._context),ct(i),null;case 17:return vt(i.type)&&Wo(),ct(i),null;case 19:if(Me(He),h=i.memoizedState,h===null)return ct(i),null;if(u=(i.flags&128)!==0,m=h.rendering,m===null)if(u)Is(h,!1);else{if(Je!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(m=el(n),m!==null){for(i.flags|=128,Is(h,!1),u=m.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=l,l=i.child;l!==null;)h=l,n=u,h.flags&=14680066,m=h.alternate,m===null?(h.childLanes=0,h.lanes=n,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=m.childLanes,h.lanes=m.lanes,h.child=m.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=m.memoizedProps,h.memoizedState=m.memoizedState,h.updateQueue=m.updateQueue,h.type=m.type,n=m.dependencies,h.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ae(He,He.current&1|2),i.child}n=n.sibling}h.tail!==null&&Ke()>_i&&(i.flags|=128,u=!0,Is(h,!1),i.lanes=4194304)}else{if(!u)if(n=el(m),n!==null){if(i.flags|=128,u=!0,l=n.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),Is(h,!0),h.tail===null&&h.tailMode==="hidden"&&!m.alternate&&!Fe)return ct(i),null}else 2*Ke()-h.renderingStartTime>_i&&l!==1073741824&&(i.flags|=128,u=!0,Is(h,!1),i.lanes=4194304);h.isBackwards?(m.sibling=i.child,i.child=m):(l=h.last,l!==null?l.sibling=m:i.child=m,h.last=m)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=Ke(),i.sibling=null,l=He.current,Ae(He,u?l&1|2:l&1),i):(ct(i),null);case 22:case 23:return mc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(xt&1073741824)!==0&&(ct(i),i.subtreeFlags&6&&(i.flags|=8192)):ct(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Lw(n,i){switch(Iu(i),i.tag){case 1:return vt(i.type)&&Wo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return fi(),Me(yt),Me(at),Uu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Du(i),null;case 13:if(Me(He),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ui()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Me(He),null;case 4:return fi(),null;case 10:return xu(i.type._context),null;case 22:case 23:return mc(),null;case 24:return null;default:return null}}var ul=!1,dt=!1,bw=typeof WeakSet=="function"?WeakSet:Set,V=null;function mi(n,i){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(u){Ge(n,i,u)}else l.current=null}function rc(n,i,l){try{l()}catch(u){Ge(n,i,u)}}var Bp=!1;function Dw(n,i){if(mu=Ro,n=vf(),lu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var d=u.anchorOffset,h=u.focusNode;u=u.focusOffset;try{l.nodeType,h.nodeType}catch{l=null;break e}var m=0,v=-1,E=-1,P=0,b=0,D=n,L=null;t:for(;;){for(var H;D!==l||d!==0&&D.nodeType!==3||(v=m+d),D!==h||u!==0&&D.nodeType!==3||(E=m+u),D.nodeType===3&&(m+=D.nodeValue.length),(H=D.firstChild)!==null;)L=D,D=H;for(;;){if(D===n)break t;if(L===l&&++P===d&&(v=m),L===h&&++b===u&&(E=m),(H=D.nextSibling)!==null)break;D=L,L=D.parentNode}D=H}l=v===-1||E===-1?null:{start:v,end:E}}else l=null}l=l||{start:0,end:0}}else l=null;for(gu={focusedElem:n,selectionRange:l},Ro=!1,V=i;V!==null;)if(i=V,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,V=n;else for(;V!==null;){i=V;try{var G=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(G!==null){var K=G.memoizedProps,qe=G.memoizedState,k=i.stateNode,S=k.getSnapshotBeforeUpdate(i.elementType===i.type?K:$t(i.type,K),qe);k.__reactInternalSnapshotBeforeUpdate=S}break;case 3:var T=i.stateNode.containerInfo;T.nodeType===1?T.textContent="":T.nodeType===9&&T.documentElement&&T.removeChild(T.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(j){Ge(i,i.return,j)}if(n=i.sibling,n!==null){n.return=i.return,V=n;break}V=i.return}return G=Bp,Bp=!1,G}function ks(n,i,l){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var d=u=u.next;do{if((d.tag&n)===n){var h=d.destroy;d.destroy=void 0,h!==void 0&&rc(i,l,h)}d=d.next}while(d!==u)}}function cl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var l=i=i.next;do{if((l.tag&n)===n){var u=l.create;l.destroy=u()}l=l.next}while(l!==i)}}function ic(n){var i=n.ref;if(i!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof i=="function"?i(n):i.current=n}}function Hp(n){var i=n.alternate;i!==null&&(n.alternate=null,Hp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[on],delete i[ps],delete i[wu],delete i[_w],delete i[yw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Wp(n){return n.tag===5||n.tag===3||n.tag===4}function Vp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Wp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function sc(n,i,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?l.nodeType===8?l.parentNode.insertBefore(n,i):l.insertBefore(n,i):(l.nodeType===8?(i=l.parentNode,i.insertBefore(n,l)):(i=l,i.appendChild(n)),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=Bo));else if(u!==4&&(n=n.child,n!==null))for(sc(n,i,l),n=n.sibling;n!==null;)sc(n,i,l),n=n.sibling}function oc(n,i,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?l.insertBefore(n,i):l.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(oc(n,i,l),n=n.sibling;n!==null;)oc(n,i,l),n=n.sibling}var ot=null,Gt=!1;function Hn(n,i,l){for(l=l.child;l!==null;)$p(n,i,l),l=l.sibling}function $p(n,i,l){if(sn&&typeof sn.onCommitFiberUnmount=="function")try{sn.onCommitFiberUnmount(Co,l)}catch{}switch(l.tag){case 5:dt||mi(l,i);case 6:var u=ot,d=Gt;ot=null,Hn(n,i,l),ot=u,Gt=d,ot!==null&&(Gt?(n=ot,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):ot.removeChild(l.stateNode));break;case 18:ot!==null&&(Gt?(n=ot,l=l.stateNode,n.nodeType===8?vu(n.parentNode,l):n.nodeType===1&&vu(n,l),rs(n)):vu(ot,l.stateNode));break;case 4:u=ot,d=Gt,ot=l.stateNode.containerInfo,Gt=!0,Hn(n,i,l),ot=u,Gt=d;break;case 0:case 11:case 14:case 15:if(!dt&&(u=l.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){d=u=u.next;do{var h=d,m=h.destroy;h=h.tag,m!==void 0&&((h&2)!==0||(h&4)!==0)&&rc(l,i,m),d=d.next}while(d!==u)}Hn(n,i,l);break;case 1:if(!dt&&(mi(l,i),u=l.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=l.memoizedProps,u.state=l.memoizedState,u.componentWillUnmount()}catch(v){Ge(l,i,v)}Hn(n,i,l);break;case 21:Hn(n,i,l);break;case 22:l.mode&1?(dt=(u=dt)||l.memoizedState!==null,Hn(n,i,l),dt=u):Hn(n,i,l);break;default:Hn(n,i,l)}}function Gp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new bw),i.forEach(function(u){var d=Vw.bind(null,n,u);l.has(u)||(l.add(u),u.then(d,d))})}}function Kt(n,i){var l=i.deletions;if(l!==null)for(var u=0;u<l.length;u++){var d=l[u];try{var h=n,m=i,v=m;e:for(;v!==null;){switch(v.tag){case 5:ot=v.stateNode,Gt=!1;break e;case 3:ot=v.stateNode.containerInfo,Gt=!0;break e;case 4:ot=v.stateNode.containerInfo,Gt=!0;break e}v=v.return}if(ot===null)throw Error(t(160));$p(h,m,d),ot=null,Gt=!1;var E=d.alternate;E!==null&&(E.return=null),d.return=null}catch(P){Ge(d,i,P)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Kp(i,n),i=i.sibling}function Kp(n,i){var l=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Kt(i,n),un(n),u&4){try{ks(3,n,n.return),cl(3,n)}catch(K){Ge(n,n.return,K)}try{ks(5,n,n.return)}catch(K){Ge(n,n.return,K)}}break;case 1:Kt(i,n),un(n),u&512&&l!==null&&mi(l,l.return);break;case 5:if(Kt(i,n),un(n),u&512&&l!==null&&mi(l,l.return),n.flags&32){var d=n.stateNode;try{Gi(d,"")}catch(K){Ge(n,n.return,K)}}if(u&4&&(d=n.stateNode,d!=null)){var h=n.memoizedProps,m=l!==null?l.memoizedProps:h,v=n.type,E=n.updateQueue;if(n.updateQueue=null,E!==null)try{v==="input"&&h.type==="radio"&&h.name!=null&&wh(d,h),Ua(v,m);var P=Ua(v,h);for(m=0;m<E.length;m+=2){var b=E[m],D=E[m+1];b==="style"?Ph(d,D):b==="dangerouslySetInnerHTML"?Th(d,D):b==="children"?Gi(d,D):pe(d,b,D,P)}switch(v){case"input":Oa(d,h);break;case"textarea":Ch(d,h);break;case"select":var L=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!h.multiple;var H=h.value;H!=null?qr(d,!!h.multiple,H,!1):L!==!!h.multiple&&(h.defaultValue!=null?qr(d,!!h.multiple,h.defaultValue,!0):qr(d,!!h.multiple,h.multiple?[]:"",!1))}d[ps]=h}catch(K){Ge(n,n.return,K)}}break;case 6:if(Kt(i,n),un(n),u&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,h=n.memoizedProps;try{d.nodeValue=h}catch(K){Ge(n,n.return,K)}}break;case 3:if(Kt(i,n),un(n),u&4&&l!==null&&l.memoizedState.isDehydrated)try{rs(i.containerInfo)}catch(K){Ge(n,n.return,K)}break;case 4:Kt(i,n),un(n);break;case 13:Kt(i,n),un(n),d=n.child,d.flags&8192&&(h=d.memoizedState!==null,d.stateNode.isHidden=h,!h||d.alternate!==null&&d.alternate.memoizedState!==null||(uc=Ke())),u&4&&Gp(n);break;case 22:if(b=l!==null&&l.memoizedState!==null,n.mode&1?(dt=(P=dt)||b,Kt(i,n),dt=P):Kt(i,n),un(n),u&8192){if(P=n.memoizedState!==null,(n.stateNode.isHidden=P)&&!b&&(n.mode&1)!==0)for(V=n,b=n.child;b!==null;){for(D=V=b;V!==null;){switch(L=V,H=L.child,L.tag){case 0:case 11:case 14:case 15:ks(4,L,L.return);break;case 1:mi(L,L.return);var G=L.stateNode;if(typeof G.componentWillUnmount=="function"){u=L,l=L.return;try{i=u,G.props=i.memoizedProps,G.state=i.memoizedState,G.componentWillUnmount()}catch(K){Ge(u,l,K)}}break;case 5:mi(L,L.return);break;case 22:if(L.memoizedState!==null){Qp(D);continue}}H!==null?(H.return=L,V=H):Qp(D)}b=b.sibling}e:for(b=null,D=n;;){if(D.tag===5){if(b===null){b=D;try{d=D.stateNode,P?(h=d.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(v=D.stateNode,E=D.memoizedProps.style,m=E!=null&&E.hasOwnProperty("display")?E.display:null,v.style.display=Nh("display",m))}catch(K){Ge(n,n.return,K)}}}else if(D.tag===6){if(b===null)try{D.stateNode.nodeValue=P?"":D.memoizedProps}catch(K){Ge(n,n.return,K)}}else if((D.tag!==22&&D.tag!==23||D.memoizedState===null||D===n)&&D.child!==null){D.child.return=D,D=D.child;continue}if(D===n)break e;for(;D.sibling===null;){if(D.return===null||D.return===n)break e;b===D&&(b=null),D=D.return}b===D&&(b=null),D.sibling.return=D.return,D=D.sibling}}break;case 19:Kt(i,n),un(n),u&4&&Gp(n);break;case 21:break;default:Kt(i,n),un(n)}}function un(n){var i=n.flags;if(i&2){try{e:{for(var l=n.return;l!==null;){if(Wp(l)){var u=l;break e}l=l.return}throw Error(t(160))}switch(u.tag){case 5:var d=u.stateNode;u.flags&32&&(Gi(d,""),u.flags&=-33);var h=Vp(n);oc(n,h,d);break;case 3:case 4:var m=u.stateNode.containerInfo,v=Vp(n);sc(n,v,m);break;default:throw Error(t(161))}}catch(E){Ge(n,n.return,E)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Mw(n,i,l){V=n,qp(n)}function qp(n,i,l){for(var u=(n.mode&1)!==0;V!==null;){var d=V,h=d.child;if(d.tag===22&&u){var m=d.memoizedState!==null||ul;if(!m){var v=d.alternate,E=v!==null&&v.memoizedState!==null||dt;v=ul;var P=dt;if(ul=m,(dt=E)&&!P)for(V=d;V!==null;)m=V,E=m.child,m.tag===22&&m.memoizedState!==null?Jp(d):E!==null?(E.return=m,V=E):Jp(d);for(;h!==null;)V=h,qp(h),h=h.sibling;V=d,ul=v,dt=P}Yp(n)}else(d.subtreeFlags&8772)!==0&&h!==null?(h.return=d,V=h):Yp(n)}}function Yp(n){for(;V!==null;){var i=V;if((i.flags&8772)!==0){var l=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:dt||cl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!dt)if(l===null)u.componentDidMount();else{var d=i.elementType===i.type?l.memoizedProps:$t(i.type,l.memoizedProps);u.componentDidUpdate(d,l.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var h=i.updateQueue;h!==null&&Qf(i,h,u);break;case 3:var m=i.updateQueue;if(m!==null){if(l=null,i.child!==null)switch(i.child.tag){case 5:l=i.child.stateNode;break;case 1:l=i.child.stateNode}Qf(i,m,l)}break;case 5:var v=i.stateNode;if(l===null&&i.flags&4){l=v;var E=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":E.autoFocus&&l.focus();break;case"img":E.src&&(l.src=E.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var P=i.alternate;if(P!==null){var b=P.memoizedState;if(b!==null){var D=b.dehydrated;D!==null&&rs(D)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}dt||i.flags&512&&ic(i)}catch(L){Ge(i,i.return,L)}}if(i===n){V=null;break}if(l=i.sibling,l!==null){l.return=i.return,V=l;break}V=i.return}}function Qp(n){for(;V!==null;){var i=V;if(i===n){V=null;break}var l=i.sibling;if(l!==null){l.return=i.return,V=l;break}V=i.return}}function Jp(n){for(;V!==null;){var i=V;try{switch(i.tag){case 0:case 11:case 15:var l=i.return;try{cl(4,i)}catch(E){Ge(i,l,E)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var d=i.return;try{u.componentDidMount()}catch(E){Ge(i,d,E)}}var h=i.return;try{ic(i)}catch(E){Ge(i,h,E)}break;case 5:var m=i.return;try{ic(i)}catch(E){Ge(i,m,E)}}}catch(E){Ge(i,i.return,E)}if(i===n){V=null;break}var v=i.sibling;if(v!==null){v.return=i.return,V=v;break}V=i.return}}var Uw=Math.ceil,dl=ue.ReactCurrentDispatcher,lc=ue.ReactCurrentOwner,Mt=ue.ReactCurrentBatchConfig,_e=0,et=null,Ye=null,lt=0,xt=0,gi=Un(0),Je=0,Ts=null,Cr=0,hl=0,ac=0,Ns=null,Et=null,uc=0,_i=1/0,Sn=null,fl=!1,cc=null,Wn=null,pl=!1,Vn=null,ml=0,Ps=0,dc=null,gl=-1,_l=0;function ft(){return(_e&6)!==0?Ke():gl!==-1?gl:gl=Ke()}function $n(n){return(n.mode&1)===0?1:(_e&2)!==0&&lt!==0?lt&-lt:ww.transition!==null?(_l===0&&(_l=Wh()),_l):(n=Ce,n!==0||(n=window.event,n=n===void 0?16:Xh(n.type)),n)}function qt(n,i,l,u){if(50<Ps)throw Ps=0,dc=null,Error(t(185));Xi(n,l,u),((_e&2)===0||n!==et)&&(n===et&&((_e&2)===0&&(hl|=l),Je===4&&Gn(n,lt)),St(n,u),l===1&&_e===0&&(i.mode&1)===0&&(_i=Ke()+500,$o&&jn()))}function St(n,i){var l=n.callbackNode;wv(n,i);var u=To(n,n===et?lt:0);if(u===0)l!==null&&zh(l),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(l!=null&&zh(l),i===1)n.tag===0?vw(Zp.bind(null,n)):Ff(Zp.bind(null,n)),mw(function(){(_e&6)===0&&jn()}),l=null;else{switch(Vh(u)){case 1:l=Va;break;case 4:l=Bh;break;case 16:l=So;break;case 536870912:l=Hh;break;default:l=So}l=lm(l,Xp.bind(null,n))}n.callbackPriority=i,n.callbackNode=l}}function Xp(n,i){if(gl=-1,_l=0,(_e&6)!==0)throw Error(t(327));var l=n.callbackNode;if(yi()&&n.callbackNode!==l)return null;var u=To(n,n===et?lt:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=yl(n,u);else{i=u;var d=_e;_e|=2;var h=tm();(et!==n||lt!==i)&&(Sn=null,_i=Ke()+500,kr(n,i));do try{zw();break}catch(v){em(n,v)}while(!0);Ru(),dl.current=h,_e=d,Ye!==null?i=0:(et=null,lt=0,i=Je)}if(i!==0){if(i===2&&(d=$a(n),d!==0&&(u=d,i=hc(n,d))),i===1)throw l=Ts,kr(n,0),Gn(n,u),St(n,Ke()),l;if(i===6)Gn(n,u);else{if(d=n.current.alternate,(u&30)===0&&!Fw(d)&&(i=yl(n,u),i===2&&(h=$a(n),h!==0&&(u=h,i=hc(n,h))),i===1))throw l=Ts,kr(n,0),Gn(n,u),St(n,Ke()),l;switch(n.finishedWork=d,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Tr(n,Et,Sn);break;case 3:if(Gn(n,u),(u&130023424)===u&&(i=uc+500-Ke(),10<i)){if(To(n,0)!==0)break;if(d=n.suspendedLanes,(d&u)!==u){ft(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=yu(Tr.bind(null,n,Et,Sn),i);break}Tr(n,Et,Sn);break;case 4:if(Gn(n,u),(u&4194240)===u)break;for(i=n.eventTimes,d=-1;0<u;){var m=31-Ht(u);h=1<<m,m=i[m],m>d&&(d=m),u&=~h}if(u=d,u=Ke()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Uw(u/1960))-u,10<u){n.timeoutHandle=yu(Tr.bind(null,n,Et,Sn),u);break}Tr(n,Et,Sn);break;case 5:Tr(n,Et,Sn);break;default:throw Error(t(329))}}}return St(n,Ke()),n.callbackNode===l?Xp.bind(null,n):null}function hc(n,i){var l=Ns;return n.current.memoizedState.isDehydrated&&(kr(n,i).flags|=256),n=yl(n,i),n!==2&&(i=Et,Et=l,i!==null&&fc(i)),n}function fc(n){Et===null?Et=n:Et.push.apply(Et,n)}function Fw(n){for(var i=n;;){if(i.flags&16384){var l=i.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var u=0;u<l.length;u++){var d=l[u],h=d.getSnapshot;d=d.value;try{if(!Wt(h(),d))return!1}catch{return!1}}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Gn(n,i){for(i&=~ac,i&=~hl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var l=31-Ht(i),u=1<<l;n[l]=-1,i&=~u}}function Zp(n){if((_e&6)!==0)throw Error(t(327));yi();var i=To(n,0);if((i&1)===0)return St(n,Ke()),null;var l=yl(n,i);if(n.tag!==0&&l===2){var u=$a(n);u!==0&&(i=u,l=hc(n,u))}if(l===1)throw l=Ts,kr(n,0),Gn(n,i),St(n,Ke()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Tr(n,Et,Sn),St(n,Ke()),null}function pc(n,i){var l=_e;_e|=1;try{return n(i)}finally{_e=l,_e===0&&(_i=Ke()+500,$o&&jn())}}function Ir(n){Vn!==null&&Vn.tag===0&&(_e&6)===0&&yi();var i=_e;_e|=1;var l=Mt.transition,u=Ce;try{if(Mt.transition=null,Ce=1,n)return n()}finally{Ce=u,Mt.transition=l,_e=i,(_e&6)===0&&jn()}}function mc(){xt=gi.current,Me(gi)}function kr(n,i){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,pw(l)),Ye!==null)for(l=Ye.return;l!==null;){var u=l;switch(Iu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Wo();break;case 3:fi(),Me(yt),Me(at),Uu();break;case 5:Du(u);break;case 4:fi();break;case 13:Me(He);break;case 19:Me(He);break;case 10:xu(u.type._context);break;case 22:case 23:mc()}l=l.return}if(et=n,Ye=n=Kn(n.current,null),lt=xt=i,Je=0,Ts=null,ac=hl=Cr=0,Et=Ns=null,wr!==null){for(i=0;i<wr.length;i++)if(l=wr[i],u=l.interleaved,u!==null){l.interleaved=null;var d=u.next,h=l.pending;if(h!==null){var m=h.next;h.next=d,u.next=m}l.pending=u}wr=null}return n}function em(n,i){do{var l=Ye;try{if(Ru(),tl.current=sl,nl){for(var u=We.memoizedState;u!==null;){var d=u.queue;d!==null&&(d.pending=null),u=u.next}nl=!1}if(Sr=0,Ze=Qe=We=null,ws=!1,Es=0,lc.current=null,l===null||l.return===null){Je=1,Ts=i,Ye=null;break}e:{var h=n,m=l.return,v=l,E=i;if(i=lt,v.flags|=32768,E!==null&&typeof E=="object"&&typeof E.then=="function"){var P=E,b=v,D=b.tag;if((b.mode&1)===0&&(D===0||D===11||D===15)){var L=b.alternate;L?(b.updateQueue=L.updateQueue,b.memoizedState=L.memoizedState,b.lanes=L.lanes):(b.updateQueue=null,b.memoizedState=null)}var H=kp(m);if(H!==null){H.flags&=-257,Tp(H,m,v,h,i),H.mode&1&&Ip(h,P,i),i=H,E=P;var G=i.updateQueue;if(G===null){var K=new Set;K.add(E),i.updateQueue=K}else G.add(E);break e}else{if((i&1)===0){Ip(h,P,i),gc();break e}E=Error(t(426))}}else if(Fe&&v.mode&1){var qe=kp(m);if(qe!==null){(qe.flags&65536)===0&&(qe.flags|=256),Tp(qe,m,v,h,i),Nu(pi(E,v));break e}}h=E=pi(E,v),Je!==4&&(Je=2),Ns===null?Ns=[h]:Ns.push(h),h=m;do{switch(h.tag){case 3:h.flags|=65536,i&=-i,h.lanes|=i;var k=Sp(h,E,i);Yf(h,k);break e;case 1:v=E;var S=h.type,T=h.stateNode;if((h.flags&128)===0&&(typeof S.getDerivedStateFromError=="function"||T!==null&&typeof T.componentDidCatch=="function"&&(Wn===null||!Wn.has(T)))){h.flags|=65536,i&=-i,h.lanes|=i;var j=Cp(h,v,i);Yf(h,j);break e}}h=h.return}while(h!==null)}rm(l)}catch(q){i=q,Ye===l&&l!==null&&(Ye=l=l.return);continue}break}while(!0)}function tm(){var n=dl.current;return dl.current=sl,n===null?sl:n}function gc(){(Je===0||Je===3||Je===2)&&(Je=4),et===null||(Cr&268435455)===0&&(hl&268435455)===0||Gn(et,lt)}function yl(n,i){var l=_e;_e|=2;var u=tm();(et!==n||lt!==i)&&(Sn=null,kr(n,i));do try{jw();break}catch(d){em(n,d)}while(!0);if(Ru(),_e=l,dl.current=u,Ye!==null)throw Error(t(261));return et=null,lt=0,Je}function jw(){for(;Ye!==null;)nm(Ye)}function zw(){for(;Ye!==null&&!dv();)nm(Ye)}function nm(n){var i=om(n.alternate,n,xt);n.memoizedProps=n.pendingProps,i===null?rm(n):Ye=i,lc.current=null}function rm(n){var i=n;do{var l=i.alternate;if(n=i.return,(i.flags&32768)===0){if(l=Ow(l,i,xt),l!==null){Ye=l;return}}else{if(l=Lw(l,i),l!==null){l.flags&=32767,Ye=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Je=6,Ye=null;return}}if(i=i.sibling,i!==null){Ye=i;return}Ye=i=n}while(i!==null);Je===0&&(Je=5)}function Tr(n,i,l){var u=Ce,d=Mt.transition;try{Mt.transition=null,Ce=1,Bw(n,i,l,u)}finally{Mt.transition=d,Ce=u}return null}function Bw(n,i,l,u){do yi();while(Vn!==null);if((_e&6)!==0)throw Error(t(327));l=n.finishedWork;var d=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var h=l.lanes|l.childLanes;if(Ev(n,h),n===et&&(Ye=et=null,lt=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||pl||(pl=!0,lm(So,function(){return yi(),null})),h=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||h){h=Mt.transition,Mt.transition=null;var m=Ce;Ce=1;var v=_e;_e|=4,lc.current=null,Dw(n,l),Kp(l,n),lw(gu),Ro=!!mu,gu=mu=null,n.current=l,Mw(l),hv(),_e=v,Ce=m,Mt.transition=h}else n.current=l;if(pl&&(pl=!1,Vn=n,ml=d),h=n.pendingLanes,h===0&&(Wn=null),mv(l.stateNode),St(n,Ke()),i!==null)for(u=n.onRecoverableError,l=0;l<i.length;l++)d=i[l],u(d.value,{componentStack:d.stack,digest:d.digest});if(fl)throw fl=!1,n=cc,cc=null,n;return(ml&1)!==0&&n.tag!==0&&yi(),h=n.pendingLanes,(h&1)!==0?n===dc?Ps++:(Ps=0,dc=n):Ps=0,jn(),null}function yi(){if(Vn!==null){var n=Vh(ml),i=Mt.transition,l=Ce;try{if(Mt.transition=null,Ce=16>n?16:n,Vn===null)var u=!1;else{if(n=Vn,Vn=null,ml=0,(_e&6)!==0)throw Error(t(331));var d=_e;for(_e|=4,V=n.current;V!==null;){var h=V,m=h.child;if((V.flags&16)!==0){var v=h.deletions;if(v!==null){for(var E=0;E<v.length;E++){var P=v[E];for(V=P;V!==null;){var b=V;switch(b.tag){case 0:case 11:case 15:ks(8,b,h)}var D=b.child;if(D!==null)D.return=b,V=D;else for(;V!==null;){b=V;var L=b.sibling,H=b.return;if(Hp(b),b===P){V=null;break}if(L!==null){L.return=H,V=L;break}V=H}}}var G=h.alternate;if(G!==null){var K=G.child;if(K!==null){G.child=null;do{var qe=K.sibling;K.sibling=null,K=qe}while(K!==null)}}V=h}}if((h.subtreeFlags&2064)!==0&&m!==null)m.return=h,V=m;else e:for(;V!==null;){if(h=V,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:ks(9,h,h.return)}var k=h.sibling;if(k!==null){k.return=h.return,V=k;break e}V=h.return}}var S=n.current;for(V=S;V!==null;){m=V;var T=m.child;if((m.subtreeFlags&2064)!==0&&T!==null)T.return=m,V=T;else e:for(m=S;V!==null;){if(v=V,(v.flags&2048)!==0)try{switch(v.tag){case 0:case 11:case 15:cl(9,v)}}catch(q){Ge(v,v.return,q)}if(v===m){V=null;break e}var j=v.sibling;if(j!==null){j.return=v.return,V=j;break e}V=v.return}}if(_e=d,jn(),sn&&typeof sn.onPostCommitFiberRoot=="function")try{sn.onPostCommitFiberRoot(Co,n)}catch{}u=!0}return u}finally{Ce=l,Mt.transition=i}}return!1}function im(n,i,l){i=pi(l,i),i=Sp(n,i,1),n=Bn(n,i,1),i=ft(),n!==null&&(Xi(n,1,i),St(n,i))}function Ge(n,i,l){if(n.tag===3)im(n,n,l);else for(;i!==null;){if(i.tag===3){im(i,n,l);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Wn===null||!Wn.has(u))){n=pi(l,n),n=Cp(i,n,1),i=Bn(i,n,1),n=ft(),i!==null&&(Xi(i,1,n),St(i,n));break}}i=i.return}}function Hw(n,i,l){var u=n.pingCache;u!==null&&u.delete(i),i=ft(),n.pingedLanes|=n.suspendedLanes&l,et===n&&(lt&l)===l&&(Je===4||Je===3&&(lt&130023424)===lt&&500>Ke()-uc?kr(n,0):ac|=l),St(n,i)}function sm(n,i){i===0&&((n.mode&1)===0?i=1:(i=ko,ko<<=1,(ko&130023424)===0&&(ko=4194304)));var l=ft();n=vn(n,i),n!==null&&(Xi(n,i,l),St(n,l))}function Ww(n){var i=n.memoizedState,l=0;i!==null&&(l=i.retryLane),sm(n,l)}function Vw(n,i){var l=0;switch(n.tag){case 13:var u=n.stateNode,d=n.memoizedState;d!==null&&(l=d.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),sm(n,l)}var om;om=function(n,i,l){if(n!==null)if(n.memoizedProps!==i.pendingProps||yt.current)wt=!0;else{if((n.lanes&l)===0&&(i.flags&128)===0)return wt=!1,Aw(n,i,l);wt=(n.flags&131072)!==0}else wt=!1,Fe&&(i.flags&1048576)!==0&&jf(i,Ko,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;al(n,i),n=i.pendingProps;var d=oi(i,at.current);hi(i,l),d=zu(null,i,u,n,d,l);var h=Bu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,vt(u)?(h=!0,Vo(i)):h=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Lu(i),d.updater=ol,i.stateNode=d,d._reactInternals=i,Ku(i,u,n,l),i=Ju(null,i,u,!0,h,l)):(i.tag=0,Fe&&h&&Cu(i),ht(null,i,d,l),i=i.child),i;case 16:u=i.elementType;e:{switch(al(n,i),n=i.pendingProps,d=u._init,u=d(u._payload),i.type=u,d=i.tag=Gw(u),n=$t(u,n),d){case 0:i=Qu(null,i,u,n,l);break e;case 1:i=Op(null,i,u,n,l);break e;case 11:i=Np(null,i,u,n,l);break e;case 14:i=Pp(null,i,u,$t(u.type,n),l);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:$t(u,d),Qu(n,i,u,d,l);case 1:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:$t(u,d),Op(n,i,u,d,l);case 3:e:{if(Lp(i),n===null)throw Error(t(387));u=i.pendingProps,h=i.memoizedState,d=h.element,qf(n,i),Zo(i,u,null,l);var m=i.memoizedState;if(u=m.element,h.isDehydrated)if(h={element:u,isDehydrated:!1,cache:m.cache,pendingSuspenseBoundaries:m.pendingSuspenseBoundaries,transitions:m.transitions},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){d=pi(Error(t(423)),i),i=bp(n,i,u,l,d);break e}else if(u!==d){d=pi(Error(t(424)),i),i=bp(n,i,u,l,d);break e}else for(Rt=Mn(i.stateNode.containerInfo.firstChild),Pt=i,Fe=!0,Vt=null,l=Gf(i,null,u,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ui(),u===d){i=En(n,i,l);break e}ht(n,i,u,l)}i=i.child}return i;case 5:return Jf(i),n===null&&Tu(i),u=i.type,d=i.pendingProps,h=n!==null?n.memoizedProps:null,m=d.children,_u(u,d)?m=null:h!==null&&_u(u,h)&&(i.flags|=32),Ap(n,i),ht(n,i,m,l),i.child;case 6:return n===null&&Tu(i),null;case 13:return Dp(n,i,l);case 4:return bu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=ci(i,null,u,l):ht(n,i,u,l),i.child;case 11:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:$t(u,d),Np(n,i,u,d,l);case 7:return ht(n,i,i.pendingProps,l),i.child;case 8:return ht(n,i,i.pendingProps.children,l),i.child;case 12:return ht(n,i,i.pendingProps.children,l),i.child;case 10:e:{if(u=i.type._context,d=i.pendingProps,h=i.memoizedProps,m=d.value,Ae(Qo,u._currentValue),u._currentValue=m,h!==null)if(Wt(h.value,m)){if(h.children===d.children&&!yt.current){i=En(n,i,l);break e}}else for(h=i.child,h!==null&&(h.return=i);h!==null;){var v=h.dependencies;if(v!==null){m=h.child;for(var E=v.firstContext;E!==null;){if(E.context===u){if(h.tag===1){E=wn(-1,l&-l),E.tag=2;var P=h.updateQueue;if(P!==null){P=P.shared;var b=P.pending;b===null?E.next=E:(E.next=b.next,b.next=E),P.pending=E}}h.lanes|=l,E=h.alternate,E!==null&&(E.lanes|=l),Au(h.return,l,i),v.lanes|=l;break}E=E.next}}else if(h.tag===10)m=h.type===i.type?null:h.child;else if(h.tag===18){if(m=h.return,m===null)throw Error(t(341));m.lanes|=l,v=m.alternate,v!==null&&(v.lanes|=l),Au(m,l,i),m=h.sibling}else m=h.child;if(m!==null)m.return=h;else for(m=h;m!==null;){if(m===i){m=null;break}if(h=m.sibling,h!==null){h.return=m.return,m=h;break}m=m.return}h=m}ht(n,i,d.children,l),i=i.child}return i;case 9:return d=i.type,u=i.pendingProps.children,hi(i,l),d=bt(d),u=u(d),i.flags|=1,ht(n,i,u,l),i.child;case 14:return u=i.type,d=$t(u,i.pendingProps),d=$t(u.type,d),Pp(n,i,u,d,l);case 15:return Rp(n,i,i.type,i.pendingProps,l);case 17:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:$t(u,d),al(n,i),i.tag=1,vt(u)?(n=!0,Vo(i)):n=!1,hi(i,l),wp(i,u,d),Ku(i,u,d,l),Ju(null,i,u,!0,n,l);case 19:return Up(n,i,l);case 22:return xp(n,i,l)}throw Error(t(156,i.tag))};function lm(n,i){return jh(n,i)}function $w(n,i,l,u){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ut(n,i,l,u){return new $w(n,i,l,u)}function _c(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Gw(n){if(typeof n=="function")return _c(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Ee)return 11;if(n===be)return 14}return 2}function Kn(n,i){var l=n.alternate;return l===null?(l=Ut(n.tag,i,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=i,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,i=n.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function vl(n,i,l,u,d,h){var m=2;if(u=n,typeof n=="function")_c(n)&&(m=1);else if(typeof n=="string")m=5;else e:switch(n){case se:return Nr(l.children,d,h,i);case oe:m=8,d|=8;break;case xe:return n=Ut(12,l,i,d|2),n.elementType=xe,n.lanes=h,n;case Le:return n=Ut(13,l,i,d),n.elementType=Le,n.lanes=h,n;case Be:return n=Ut(19,l,i,d),n.elementType=Be,n.lanes=h,n;case le:return wl(l,d,h,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Pe:m=10;break e;case ke:m=9;break e;case Ee:m=11;break e;case be:m=14;break e;case ge:m=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Ut(m,l,i,d),i.elementType=n,i.type=u,i.lanes=h,i}function Nr(n,i,l,u){return n=Ut(7,n,u,i),n.lanes=l,n}function wl(n,i,l,u){return n=Ut(22,n,u,i),n.elementType=le,n.lanes=l,n.stateNode={isHidden:!1},n}function yc(n,i,l){return n=Ut(6,n,null,i),n.lanes=l,n}function vc(n,i,l){return i=Ut(4,n.children!==null?n.children:[],n.key,i),i.lanes=l,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Kw(n,i,l,u,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ga(0),this.expirationTimes=Ga(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ga(0),this.identifierPrefix=u,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function wc(n,i,l,u,d,h,m,v,E){return n=new Kw(n,i,l,v,E),i===1?(i=1,h===!0&&(i|=8)):i=0,h=Ut(3,null,null,i),n.current=h,h.stateNode=n,h.memoizedState={element:u,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lu(h),n}function qw(n,i,l){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ae,key:u==null?null:""+u,children:n,containerInfo:i,implementation:l}}function am(n){if(!n)return Fn;n=n._reactInternals;e:{if(mr(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(vt(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(vt(l))return Mf(n,l,i)}return i}function um(n,i,l,u,d,h,m,v,E){return n=wc(l,u,!0,n,d,h,m,v,E),n.context=am(null),l=n.current,u=ft(),d=$n(l),h=wn(u,d),h.callback=i??null,Bn(l,h,d),n.current.lanes=d,Xi(n,d,u),St(n,u),n}function El(n,i,l,u){var d=i.current,h=ft(),m=$n(d);return l=am(l),i.context===null?i.context=l:i.pendingContext=l,i=wn(h,m),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=Bn(d,i,m),n!==null&&(qt(n,d,m,h),Xo(n,d,m)),m}function Sl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function cm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<i?l:i}}function Ec(n,i){cm(n,i),(n=n.alternate)&&cm(n,i)}function Yw(){return null}var dm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Sc(n){this._internalRoot=n}Cl.prototype.render=Sc.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));El(n,i,null,null)},Cl.prototype.unmount=Sc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Ir(function(){El(null,n,null,null)}),i[mn]=null}};function Cl(n){this._internalRoot=n}Cl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Kh();n={blockedOn:null,target:n,priority:i};for(var l=0;l<Ln.length&&i!==0&&i<Ln[l].priority;l++);Ln.splice(l,0,n),l===0&&Qh(n)}};function Cc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Il(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hm(){}function Qw(n,i,l,u,d){if(d){if(typeof u=="function"){var h=u;u=function(){var P=Sl(m);h.call(P)}}var m=um(i,u,n,0,null,!1,!1,"",hm);return n._reactRootContainer=m,n[mn]=m.current,hs(n.nodeType===8?n.parentNode:n),Ir(),m}for(;d=n.lastChild;)n.removeChild(d);if(typeof u=="function"){var v=u;u=function(){var P=Sl(E);v.call(P)}}var E=wc(n,0,!1,null,null,!1,!1,"",hm);return n._reactRootContainer=E,n[mn]=E.current,hs(n.nodeType===8?n.parentNode:n),Ir(function(){El(i,E,l,u)}),E}function kl(n,i,l,u,d){var h=l._reactRootContainer;if(h){var m=h;if(typeof d=="function"){var v=d;d=function(){var E=Sl(m);v.call(E)}}El(i,m,n,d)}else m=Qw(l,i,n,d,u);return Sl(m)}$h=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var l=Ji(i.pendingLanes);l!==0&&(Ka(i,l|1),St(i,Ke()),(_e&6)===0&&(_i=Ke()+500,jn()))}break;case 13:Ir(function(){var u=vn(n,1);if(u!==null){var d=ft();qt(u,n,1,d)}}),Ec(n,1)}},qa=function(n){if(n.tag===13){var i=vn(n,134217728);if(i!==null){var l=ft();qt(i,n,134217728,l)}Ec(n,134217728)}},Gh=function(n){if(n.tag===13){var i=$n(n),l=vn(n,i);if(l!==null){var u=ft();qt(l,n,i,u)}Ec(n,i)}},Kh=function(){return Ce},qh=function(n,i){var l=Ce;try{return Ce=n,i()}finally{Ce=l}},za=function(n,i,l){switch(i){case"input":if(Oa(n,l),i=l.name,l.type==="radio"&&i!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<l.length;i++){var u=l[i];if(u!==n&&u.form===n.form){var d=Ho(u);if(!d)throw Error(t(90));yh(u),Oa(u,d)}}}break;case"textarea":Ch(n,l);break;case"select":i=l.value,i!=null&&qr(n,!!l.multiple,i,!1)}},Oh=pc,Lh=Ir;var Jw={usingClientEntryPoint:!1,Events:[ms,ii,Ho,xh,Ah,pc]},Rs={findFiberByHostInstance:gr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Xw={bundleType:Rs.bundleType,version:Rs.version,rendererPackageName:Rs.rendererPackageName,rendererConfig:Rs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ue.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Uh(n),n===null?null:n.stateNode},findFiberByHostInstance:Rs.findFiberByHostInstance||Yw,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tl.isDisabled&&Tl.supportsFiber)try{Co=Tl.inject(Xw),sn=Tl}catch{}}return Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jw,Ct.createPortal=function(n,i){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cc(i))throw Error(t(200));return qw(n,i,null,l)},Ct.createRoot=function(n,i){if(!Cc(n))throw Error(t(299));var l=!1,u="",d=dm;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=wc(n,1,!1,null,null,l,!1,u,d),n[mn]=i.current,hs(n.nodeType===8?n.parentNode:n),new Sc(i)},Ct.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Uh(i),n=n===null?null:n.stateNode,n},Ct.flushSync=function(n){return Ir(n)},Ct.hydrate=function(n,i,l){if(!Il(i))throw Error(t(200));return kl(null,n,i,!0,l)},Ct.hydrateRoot=function(n,i,l){if(!Cc(n))throw Error(t(405));var u=l!=null&&l.hydratedSources||null,d=!1,h="",m=dm;if(l!=null&&(l.unstable_strictMode===!0&&(d=!0),l.identifierPrefix!==void 0&&(h=l.identifierPrefix),l.onRecoverableError!==void 0&&(m=l.onRecoverableError)),i=um(i,null,n,1,l??null,d,!1,h,m),n[mn]=i.current,hs(n),u)for(n=0;n<u.length;n++)l=u[n],d=l._getVersion,d=d(l._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[l,d]:i.mutableSourceEagerHydrationData.push(l,d);return new Cl(i)},Ct.render=function(n,i,l){if(!Il(i))throw Error(t(200));return kl(null,n,i,!1,l)},Ct.unmountComponentAtNode=function(n){if(!Il(n))throw Error(t(40));return n._reactRootContainer?(Ir(function(){kl(null,null,n,!1,function(){n._reactRootContainer=null,n[mn]=null})}),!0):!1},Ct.unstable_batchedUpdates=pc,Ct.unstable_renderSubtreeIntoContainer=function(n,i,l,u){if(!Il(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return kl(n,i,l,!1,u)},Ct.version="18.3.1-next-f1338f8080-20240426",Ct}var wm;function a0(){if(wm)return Tc.exports;wm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Tc.exports=l0(),Tc.exports}var Em;function u0(){if(Em)return Nl;Em=1;var r=a0();return Nl.createRoot=r.createRoot,Nl.hydrateRoot=r.hydrateRoot,Nl}var c0=u0();const d0=()=>{};var Sm={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vg={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z=function(r,e){if(!r)throw Ui(e)},Ui=function(r){return new Error("Firebase Database ("+Vg.SDK_VERSION+") INTERNAL ASSERT FAILED: "+r)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $g=function(r){const e=[];let t=0;for(let s=0;s<r.length;s++){let o=r.charCodeAt(s);o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):(o&64512)===55296&&s+1<r.length&&(r.charCodeAt(s+1)&64512)===56320?(o=65536+((o&1023)<<10)+(r.charCodeAt(++s)&1023),e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},h0=function(r){const e=[];let t=0,s=0;for(;t<r.length;){const o=r[t++];if(o<128)e[s++]=String.fromCharCode(o);else if(o>191&&o<224){const a=r[t++];e[s++]=String.fromCharCode((o&31)<<6|a&63)}else if(o>239&&o<365){const a=r[t++],c=r[t++],f=r[t++],p=((o&7)<<18|(a&63)<<12|(c&63)<<6|f&63)-65536;e[s++]=String.fromCharCode(55296+(p>>10)),e[s++]=String.fromCharCode(56320+(p&1023))}else{const a=r[t++],c=r[t++];e[s++]=String.fromCharCode((o&15)<<12|(a&63)<<6|c&63)}}return e.join("")},Sd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let o=0;o<r.length;o+=3){const a=r[o],c=o+1<r.length,f=c?r[o+1]:0,p=o+2<r.length,g=p?r[o+2]:0,y=a>>2,_=(a&3)<<4|f>>4;let w=(f&15)<<2|g>>6,R=g&63;p||(R=64,c||(w=64)),s.push(t[y],t[_],t[w],t[R])}return s.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray($g(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):h0(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let o=0;o<r.length;){const a=t[r.charAt(o++)],f=o<r.length?t[r.charAt(o)]:0;++o;const g=o<r.length?t[r.charAt(o)]:64;++o;const _=o<r.length?t[r.charAt(o)]:64;if(++o,a==null||f==null||g==null||_==null)throw new f0;const w=a<<2|f>>4;if(s.push(w),g!==64){const R=f<<4&240|g>>2;if(s.push(R),_!==64){const I=g<<6&192|_;s.push(I)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class f0 extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Gg=function(r){const e=$g(r);return Sd.encodeByteArray(e,!0)},jl=function(r){return Gg(r).replace(/\./g,"")},zl=function(r){try{return Sd.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function p0(r){return Kg(void 0,r)}function Kg(r,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:r===void 0&&(r={});break;case Array:r=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!m0(t)||(r[t]=Kg(r[t],e[t]));return r}function m0(r){return r!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g0(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _0=()=>g0().__FIREBASE_DEFAULTS__,y0=()=>{if(typeof process>"u"||typeof Sm>"u")return;const r=Sm.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},v0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,w0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Cm=new Set;function Rc(r){Cm.has(r)||(Cm.add(r),console.warn(`[@firebase/util] ${r}`))}function E0(r){if(typeof r!="string")return!1;const e=w0.exec(r);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function S0(r){var t;if(!r||typeof r!="object"||Array.isArray(r))return;const e=r;if("forceEnvironment"in e&&(Rc("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(t=document.location)==null?void 0:t.hostname;if(!s||!v0.test(s))Rc(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const o of Object.keys(e.emulatorHosts)){const a=e.emulatorHosts[o];E0(a)||(Rc(`Ignoring \`emulatorHosts.${o}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(a)}' is not a loopback host, so '${o}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[o])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const C0=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&zl(r[1]);return e?S0(JSON.parse(e)):void 0},Cd=()=>{try{return d0()||_0()||y0()||C0()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},qg=r=>{var e,t;return(t=(e=Cd())==null?void 0:e.emulatorHosts)==null?void 0:t[r]},I0=r=>{const e=qg(r);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Yg=()=>{var r;return(r=Cd())==null?void 0:r.config},Qg=r=>{var e;return(e=Cd())==null?void 0:e[`_${r}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function k0(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",o=r.iat||0,a=r.sub||r.user_id;if(!a)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const c={iss:`https://securetoken.google.com/${s}`,aud:s,iat:o,exp:o+3600,auth_time:o,sub:a,user_id:a,firebase:{sign_in_provider:"custom",identities:{}},...r};return[jl(JSON.stringify(t)),jl(JSON.stringify(c)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _t(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Id(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(_t())}function T0(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function N0(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Jg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function P0(){const r=_t();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function R0(){return Vg.NODE_ADMIN===!0}function x0(){try{return typeof indexedDB=="object"}catch{return!1}}function A0(){return new Promise((r,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(s);o.onsuccess=()=>{o.result.close(),t||self.indexedDB.deleteDatabase(s),r(!0)},o.onupgradeneeded=()=>{t=!1},o.onerror=()=>{var a;e(((a=o.error)==null?void 0:a.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O0="FirebaseError";class Rn extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=O0,Object.setPrototypeOf(this,Rn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,no.prototype.create)}}class no{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},o=`${this.service}/${e}`,a=this.errors[e],c=a?L0(a,s):"Error",f=`${this.serviceName}: ${c} (${o}).`;return new Rn(o,f,s)}}function L0(r,e){try{let t=0,s="";for(;t<r.length;){const o=r.indexOf("{$",t);if(o===-1){s+=r.substring(t);break}const a=r.indexOf("}",o+2);if(a===-1){s+=r.substring(t);break}const c=r.substring(o+2,a),f=e[c];s+=r.substring(t,o)+(f!=null?String(f):`<${c}?>`),t=a+1}return s}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $s(r){return JSON.parse(r)}function Xe(r){return JSON.stringify(r)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xg=function(r){let e={},t={},s={},o="";try{const a=r.split(".");e=$s(zl(a[0])||""),t=$s(zl(a[1])||""),o=a[2],s=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:s,signature:o}},b0=function(r){const e=Xg(r),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},D0=function(r){const e=Xg(r).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rn(r,e){return Object.prototype.hasOwnProperty.call(r,e)}function br(r,e){if(Object.prototype.hasOwnProperty.call(r,e))return r[e]}function Bl(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function Hl(r,e,t){const s={};for(const o in r)Object.prototype.hasOwnProperty.call(r,o)&&(s[o]=e.call(t,r[o],o,r));return s}function Dr(r,e){if(r===e)return!0;const t=Object.keys(r),s=Object.keys(e);for(const o of t){if(!s.includes(o))return!1;const a=r[o],c=e[o];if(Im(a)&&Im(c)){if(!Dr(a,c))return!1}else if(a!==c)return!1}for(const o of s)if(!t.includes(o))return!1;return!0}function Im(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fi(r){const e=[];for(const[t,s]of Object.entries(r))Array.isArray(s)?s.forEach(o=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(o))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M0{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const s=this.W_;if(typeof e=="string")for(let _=0;_<16;_++)s[_]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let _=0;_<16;_++)s[_]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let _=16;_<80;_++){const w=s[_-3]^s[_-8]^s[_-14]^s[_-16];s[_]=(w<<1|w>>>31)&4294967295}let o=this.chain_[0],a=this.chain_[1],c=this.chain_[2],f=this.chain_[3],p=this.chain_[4],g,y;for(let _=0;_<80;_++){_<40?_<20?(g=f^a&(c^f),y=1518500249):(g=a^c^f,y=1859775393):_<60?(g=a&c|f&(a|c),y=2400959708):(g=a^c^f,y=3395469782);const w=(o<<5|o>>>27)+g+p+y+s[_]&4294967295;p=f,f=c,c=(a<<30|a>>>2)&4294967295,a=o,o=w}this.chain_[0]=this.chain_[0]+o&4294967295,this.chain_[1]=this.chain_[1]+a&4294967295,this.chain_[2]=this.chain_[2]+c&4294967295,this.chain_[3]=this.chain_[3]+f&4294967295,this.chain_[4]=this.chain_[4]+p&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);const s=t-this.blockSize;let o=0;const a=this.buf_;let c=this.inbuf_;for(;o<t;){if(c===0)for(;o<=s;)this.compress_(e,o),o+=this.blockSize;if(typeof e=="string"){for(;o<t;)if(a[c]=e.charCodeAt(o),++c,++o,c===this.blockSize){this.compress_(a),c=0;break}}else for(;o<t;)if(a[c]=e[o],++c,++o,c===this.blockSize){this.compress_(a),c=0;break}}this.inbuf_=c,this.total_+=t}digest(){const e=[];let t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let o=this.blockSize-1;o>=56;o--)this.buf_[o]=t&255,t/=256;this.compress_(this.buf_);let s=0;for(let o=0;o<5;o++)for(let a=24;a>=0;a-=8)e[s]=this.chain_[o]>>a&255,++s;return e}}function U0(r,e){const t=new F0(r,e);return t.subscribe.bind(t)}class F0{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let o;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");j0(e,["next","error","complete"])?o=e:o={next:e,error:t,complete:s},o.next===void 0&&(o.next=xc),o.error===void 0&&(o.error=xc),o.complete===void 0&&(o.complete=xc);const a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function j0(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function xc(){}function Ni(r,e){return`${r} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z0=function(r){const e=[];let t=0;for(let s=0;s<r.length;s++){let o=r.charCodeAt(s);if(o>=55296&&o<=56319){const a=o-55296;s++,z(s<r.length,"Surrogate pair missing trail surrogate.");const c=r.charCodeAt(s)-56320;o=65536+(a<<10)+c}o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):o<65536?(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},da=function(r){let e=0;for(let t=0;t<r.length;t++){const s=r.charCodeAt(t);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,t++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kt(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ro(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Zg(r){return(await fetch(r,{credentials:"include"})).ok}class Mr{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B0{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Qt;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:t});o&&s.resolve(o)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(o){if(s)return null;throw o}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(W0(e))try{this.getOrInitializeService({instanceIdentifier:Pr})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(t);try{const a=this.getOrInitializeService({instanceIdentifier:o});s.resolve(a)}catch{}}}}clearInstance(e=Pr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Pr){return this.instances.has(e)}getOptions(e=Pr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[a,c]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(a);s===f&&c.resolve(o)}return o}onInit(e,t){const s=this.normalizeInstanceIdentifier(t),o=this.onInitCallbacks.get(s)??new Set;o.add(e),this.onInitCallbacks.set(s,o);const a=this.instances.get(s);return a&&e(a,s),()=>{o.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const o of s)try{o(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:H0(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Pr){return this.component?this.component.multipleInstances?e:Pr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function H0(r){return r===Pr?void 0:r}function W0(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V0{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new B0(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var km;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(km||(km={}));var Tm;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(Tm||(Tm={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Te;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(Te||(Te={}));const $0={debug:Te.DEBUG,verbose:Te.VERBOSE,info:Te.INFO,warn:Te.WARN,error:Te.ERROR,silent:Te.SILENT},G0=Te.INFO,K0={[Te.DEBUG]:"log",[Te.VERBOSE]:"log",[Te.INFO]:"info",[Te.WARN]:"warn",[Te.ERROR]:"error"},q0=(r,e,...t)=>{if(e<r.logLevel)return;const s=new Date().toISOString(),o=K0[e];if(o)console[o](`[${s}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class kd{constructor(e){this.name=e,this._logLevel=G0,this._logHandler=q0,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Te))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?$0[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Te.DEBUG,...e),this._logHandler(this,Te.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Te.VERBOSE,...e),this._logHandler(this,Te.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Te.INFO,...e),this._logHandler(this,Te.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Te.WARN,...e),this._logHandler(this,Te.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Te.ERROR,...e),this._logHandler(this,Te.ERROR,...e)}}const Y0=(r,e)=>e.some(t=>r instanceof t);let Nm,Pm;function Q0(){return Nm||(Nm=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function J0(){return Pm||(Pm=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const e_=new WeakMap,Kc=new WeakMap,t_=new WeakMap,Ac=new WeakMap,Td=new WeakMap;function X0(r){const e=new Promise((t,s)=>{const o=()=>{r.removeEventListener("success",a),r.removeEventListener("error",c)},a=()=>{t(tr(r.result)),o()},c=()=>{s(r.error),o()};r.addEventListener("success",a),r.addEventListener("error",c)});return e.then(t=>{t instanceof IDBCursor&&e_.set(t,r)}).catch(()=>{}),Td.set(e,r),e}function Z0(r){if(Kc.has(r))return;const e=new Promise((t,s)=>{const o=()=>{r.removeEventListener("complete",a),r.removeEventListener("error",c),r.removeEventListener("abort",c)},a=()=>{t(),o()},c=()=>{s(r.error||new DOMException("AbortError","AbortError")),o()};r.addEventListener("complete",a),r.addEventListener("error",c),r.addEventListener("abort",c)});Kc.set(r,e)}let qc={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Kc.get(r);if(e==="objectStoreNames")return r.objectStoreNames||t_.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return tr(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function eE(r){qc=r(qc)}function tE(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=r.call(Oc(this),e,...t);return t_.set(s,e.sort?e.sort():[e]),tr(s)}:J0().includes(r)?function(...e){return r.apply(Oc(this),e),tr(e_.get(this))}:function(...e){return tr(r.apply(Oc(this),e))}}function nE(r){return typeof r=="function"?tE(r):(r instanceof IDBTransaction&&Z0(r),Y0(r,Q0())?new Proxy(r,qc):r)}function tr(r){if(r instanceof IDBRequest)return X0(r);if(Ac.has(r))return Ac.get(r);const e=nE(r);return e!==r&&(Ac.set(r,e),Td.set(e,r)),e}const Oc=r=>Td.get(r);function rE(r,e,{blocked:t,upgrade:s,blocking:o,terminated:a}={}){const c=indexedDB.open(r,e),f=tr(c);return s&&c.addEventListener("upgradeneeded",p=>{s(tr(c.result),p.oldVersion,p.newVersion,tr(c.transaction),p)}),t&&c.addEventListener("blocked",p=>t(p.oldVersion,p.newVersion,p)),f.then(p=>{a&&p.addEventListener("close",()=>a()),o&&p.addEventListener("versionchange",g=>o(g.oldVersion,g.newVersion,g))}).catch(()=>{}),f}const iE=["get","getKey","getAll","getAllKeys","count"],sE=["put","add","delete","clear"],Lc=new Map;function Rm(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Lc.get(e))return Lc.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,o=sE.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(o||iE.includes(t)))return;const a=async function(c,...f){const p=this.transaction(c,o?"readwrite":"readonly");let g=p.store;return s&&(g=g.index(f.shift())),(await Promise.all([g[t](...f),o&&p.done]))[0]};return Lc.set(e,a),a}eE(r=>({...r,get:(e,t,s)=>Rm(e,t)||r.get(e,t,s),has:(e,t)=>!!Rm(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oE{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(lE(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function lE(r){const e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Yc="@firebase/app",xm="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fn=new kd("@firebase/app"),aE="@firebase/app-compat",uE="@firebase/analytics-compat",cE="@firebase/analytics",dE="@firebase/app-check-compat",hE="@firebase/app-check",fE="@firebase/auth",pE="@firebase/auth-compat",mE="@firebase/crashlytics",gE="@firebase/database",_E="@firebase/data-connect",yE="@firebase/database-compat",vE="@firebase/functions",wE="@firebase/functions-compat",EE="@firebase/installations",SE="@firebase/installations-compat",CE="@firebase/messaging",IE="@firebase/messaging-compat",kE="@firebase/performance",TE="@firebase/performance-compat",NE="@firebase/remote-config",PE="@firebase/remote-config-compat",RE="@firebase/storage",xE="@firebase/storage-compat",AE="@firebase/firestore",OE="@firebase/ai",LE="@firebase/firestore-compat",bE="firebase",DE="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qc="[DEFAULT]",ME={[Yc]:"fire-core",[aE]:"fire-core-compat",[cE]:"fire-analytics",[uE]:"fire-analytics-compat",[hE]:"fire-app-check",[dE]:"fire-app-check-compat",[fE]:"fire-auth",[pE]:"fire-auth-compat",[mE]:"fire-cls",[gE]:"fire-rtdb",[_E]:"fire-data-connect",[yE]:"fire-rtdb-compat",[vE]:"fire-fn",[wE]:"fire-fn-compat",[EE]:"fire-iid",[SE]:"fire-iid-compat",[CE]:"fire-fcm",[IE]:"fire-fcm-compat",[kE]:"fire-perf",[TE]:"fire-perf-compat",[NE]:"fire-rc",[PE]:"fire-rc-compat",[RE]:"fire-gcs",[xE]:"fire-gcs-compat",[AE]:"fire-fst",[LE]:"fire-fst-compat",[OE]:"fire-vertex","fire-js":"fire-js",[bE]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gs=new Map,UE=new Map,Jc=new Map;function Am(r,e){try{r.container.addComponent(e)}catch(t){fn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Pi(r){const e=r.name;if(Jc.has(e))return fn.debug(`There were multiple attempts to register component ${e}.`),!1;Jc.set(e,r);for(const t of Gs.values())Am(t,r);for(const t of UE.values())Am(t,r);return!0}function Nd(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Jt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Cn=new no("app","Firebase",FE);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jE{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Mr("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Cn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ji=DE;function n_(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const s={name:Qc,automaticDataCollectionEnabled:!0,...e},o=s.name;if(typeof o!="string"||!o)throw Cn.create("bad-app-name",{appName:String(o)});if(t||(t=Yg()),!t)throw Cn.create("no-options");const a=Gs.get(o);if(a)if(Dr(t,a.options)){if(Dr(s,a.config))return a;throw Cn.create("duplicate-app",{appName:o,mismatchedParam:"config",oldValue:JSON.stringify(a.config),newValue:JSON.stringify(s)})}else throw Cn.create("duplicate-app",{appName:o,mismatchedParam:"options",oldValue:JSON.stringify(a.options),newValue:JSON.stringify(t)});const c=new V0(o);for(const p of Jc.values())c.addComponent(p);const f=new jE(t,s,c);return Gs.set(o,f),f}function r_(r=Qc){const e=Gs.get(r);if(!e&&r===Qc&&Yg())return n_();if(!e)throw Cn.create("no-app",{appName:r});return e}function zE(){return Array.from(Gs.values())}function nr(r,e,t){let s=ME[r]??r;t&&(s+=`-${t}`);const o=s.match(/\s|\//),a=e.match(/\s|\//);if(o||a){const c=[`Unable to register library "${s}" with version "${e}":`];o&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),o&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),fn.warn(c.join(" "));return}Pi(new Mr(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BE="firebase-heartbeat-database",HE=1,Ks="firebase-heartbeat-store";let bc=null;function i_(){return bc||(bc=rE(BE,HE,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Ks)}catch(t){console.warn(t)}}}}).catch(r=>{throw Cn.create("idb-open",{originalErrorMessage:r.message})})),bc}async function WE(r){try{const t=(await i_()).transaction(Ks),s=await t.objectStore(Ks).get(s_(r));return await t.done,s}catch(e){if(e instanceof Rn)fn.warn(e.message);else{const t=Cn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});fn.warn(t.message)}}}async function Om(r,e){try{const s=(await i_()).transaction(Ks,"readwrite");await s.objectStore(Ks).put(e,s_(r)),await s.done}catch(t){if(t instanceof Rn)fn.warn(t.message);else{const s=Cn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});fn.warn(s.message)}}}function s_(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VE=1024,$E=30;class GE{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new qE(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=Lm();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(c=>c.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:o}),this._heartbeatsCache.heartbeats.length>$E){const c=YE(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(c,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){fn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Lm(),{heartbeatsToSend:s,unsentEntries:o}=KE(this._heartbeatsCache.heartbeats),a=jl(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return fn.warn(t),""}}}function Lm(){return new Date().toISOString().substring(0,10)}function KE(r,e=VE){const t=[];let s=r.slice();for(const o of r){const a=t.find(c=>c.agent===o.agent);if(a){if(a.dates.push(o.date),bm(t)>e){a.dates.pop();break}}else if(t.push({agent:o.agent,dates:[o.date]}),bm(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class qE{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return x0()?A0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await WE(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Om(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Om(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function bm(r){return jl(JSON.stringify({version:2,heartbeats:r})).length}function YE(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let s=1;s<r.length;s++)r[s].date<t&&(t=r[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QE(r){Pi(new Mr("platform-logger",e=>new oE(e),"PRIVATE")),Pi(new Mr("heartbeat",e=>new GE(e),"PRIVATE")),nr(Yc,xm,r),nr(Yc,xm,"esm2020"),nr("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xc="firebase-js-sdk-policy",JE=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Pl,o_=!1;function l_(r){if(!JE.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function XE(){if(Pl===void 0){Pl=null;const r=typeof window<"u"?window.trustedTypes:void 0;if(r!=null&&r.createPolicy)try{Pl=r.createPolicy(Xc,{createScriptURL:l_})}catch{o_=!0}}return Pl}function ZE(r,e){l_(e);const t=XE();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(s){throw o_&&fn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Xc}" Trusted Types policy. To fix this, add "${Xc}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */QE("");var Dm={};const Mm="@firebase/database",Um="1.1.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let a_="";function eS(r){a_=r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tS{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Xe(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:$s(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nS{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return rn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u_=function(r){try{if(typeof window<"u"&&typeof window[r]<"u"){const e=window[r];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new tS(e)}}catch{}return new nS},Ar=u_("localStorage"),rS=u_("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Si=new kd("@firebase/database"),c_=(function(){let r=1;return function(){return r++}})(),d_=function(r){const e=z0(r),t=new M0;t.update(e);const s=t.digest();return Sd.encodeByteArray(s)},io=function(...r){let e="";for(let t=0;t<r.length;t++){const s=r[t];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=io.apply(null,s):typeof s=="object"?e+=Xe(s):e+=s,e+=" "}return e};let Ms=null,Fm=!0;const iS=function(r,e){z(!0,"Can't turn on custom loggers persistently."),Si.logLevel=Te.VERBOSE,Ms=Si.log.bind(Si)},it=function(...r){if(Fm===!0&&(Fm=!1,Ms===null&&rS.get("logging_enabled")===!0&&iS()),Ms){const e=io.apply(null,r);Ms(e)}},so=function(r){return function(...e){it(r,...e)}},Zc=function(...r){const e="FIREBASE INTERNAL ERROR: "+io(...r);Si.error(e)},Pn=function(...r){const e=`FIREBASE FATAL ERROR: ${io(...r)}`;throw Si.error(e),new Error(e)},gt=function(...r){const e="FIREBASE WARNING: "+io(...r);Si.warn(e)},sS=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&gt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},ha=function(r){return typeof r=="number"&&(r!==r||r===Number.POSITIVE_INFINITY||r===Number.NEGATIVE_INFINITY)},oS=function(r){if(document.readyState==="complete")r();else{let e=!1;const t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,r())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},Ri="[MIN_NAME]",Ur="[MAX_NAME]",Vr=function(r,e){if(r===e)return 0;if(r===Ri||e===Ur)return-1;if(e===Ri||r===Ur)return 1;{const t=jm(r),s=jm(e);return t!==null?s!==null?t-s===0?r.length-e.length:t-s:-1:s!==null?1:r<e?-1:1}},lS=function(r,e){return r===e?0:r<e?-1:1},As=function(r,e){if(e&&r in e)return e[r];throw new Error("Missing required key ("+r+") in object: "+Xe(e))},Pd=function(r){if(typeof r!="object"||r===null)return Xe(r);const e=[];for(const s in r)e.push(s);e.sort();let t="{";for(let s=0;s<e.length;s++)s!==0&&(t+=","),t+=Xe(e[s]),t+=":",t+=Pd(r[e[s]]);return t+="}",t},h_=function(r,e){const t=r.length;if(t<=e)return[r];const s=[];for(let o=0;o<t;o+=e)o+e>t?s.push(r.substring(o,t)):s.push(r.substring(o,o+e));return s};function st(r,e){for(const t in r)r.hasOwnProperty(t)&&e(t,r[t])}const f_=function(r){z(!ha(r),"Invalid JSON number");const e=11,t=52,s=(1<<e-1)-1;let o,a,c,f,p;r===0?(a=0,c=0,o=1/r===-1/0?1:0):(o=r<0,r=Math.abs(r),r>=Math.pow(2,1-s)?(f=Math.min(Math.floor(Math.log(r)/Math.LN2),s),a=f+s,c=Math.round(r*Math.pow(2,t-f)-Math.pow(2,t))):(a=0,c=Math.round(r/Math.pow(2,1-s-t))));const g=[];for(p=t;p;p-=1)g.push(c%2?1:0),c=Math.floor(c/2);for(p=e;p;p-=1)g.push(a%2?1:0),a=Math.floor(a/2);g.push(o?1:0),g.reverse();const y=g.join("");let _="";for(p=0;p<64;p+=8){let w=parseInt(y.substr(p,8),2).toString(16);w.length===1&&(w="0"+w),_=_+w}return _.toLowerCase()},aS=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},uS=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},cS=new RegExp("^-?(0*)\\d{1,10}$"),dS=-2147483648,hS=2147483647,jm=function(r){if(cS.test(r)){const e=Number(r);if(e>=dS&&e<=hS)return e}return null},zi=function(r){try{r()}catch(e){setTimeout(()=>{const t=e.stack||"";throw gt("Exception was thrown by user callback.",t),e},Math.floor(0))}},fS=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Us=function(r,e){const t=setTimeout(r,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pS{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,Jt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t==null?void 0:t.getImmediate({optional:!0}),this.appCheck||t==null||t.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){var t;(t=this.appCheckProvider)==null||t.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){gt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mS{constructor(e,t,s){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(o=>this.auth_=o)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(it("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',gt(e)}}class bl{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}bl.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rd="5",p_="v",m_="s",g_="r",__="f",y_=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,v_="ls",w_="p",ed="ac",E_="websocket",S_="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C_{constructor(e,t,s,o,a=!1,c="",f=!1,p=!1,g=null){this.secure=t,this.namespace=s,this.webSocketOnly=o,this.nodeAdmin=a,this.persistenceKey=c,this.includeNamespaceInQueryParams=f,this.isUsingEmulator=p,this.emulatorOptions=g,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=Ar.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&Ar.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}}function gS(r){return r.host!==r.internalHost||r.isCustomHost()||r.includeNamespaceInQueryParams}function I_(r,e,t){z(typeof e=="string","typeof type must == string"),z(typeof t=="object","typeof params must == object");let s;if(e===E_)s=(r.secure?"wss://":"ws://")+r.internalHost+"/.ws?";else if(e===S_)s=(r.secure?"https://":"http://")+r.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);gS(r)&&(t.ns=r.namespace);const o=[];return st(t,(a,c)=>{o.push(a+"="+c)}),s+o.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _S{constructor(){this.counters_={}}incrementCounter(e,t=1){rn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return p0(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dc={},Mc={};function xd(r){const e=r.toString();return Dc[e]||(Dc[e]=new _S),Dc[e]}function yS(r,e){const t=r.toString();return Mc[t]||(Mc[t]=e()),Mc[t]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vS{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let o=0;o<s.length;++o)s[o]&&zi(()=>{this.onMessage_(s[o])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zm="start",wS="close",ES="pLPCommand",SS="pRTLPCB",k_="id",T_="pw",N_="ser",CS="cb",IS="seg",kS="ts",TS="d",NS="dframe",P_=1870,R_=30,PS=P_-R_,RS=25e3,xS=3e4;class wi{constructor(e,t,s,o,a,c,f){this.connId=e,this.repoInfo=t,this.applicationId=s,this.appCheckToken=o,this.authToken=a,this.transportSessionId=c,this.lastSessionId=f,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=so(e),this.stats_=xd(t),this.urlFn=p=>(this.appCheckToken&&(p[ed]=this.appCheckToken),I_(t,S_,p))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new vS(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(xS)),oS(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Ad((...a)=>{const[c,f,p,g,y]=a;if(this.incrementIncomingBytes_(a),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,c===zm)this.id=f,this.password=p;else if(c===wS)f?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(f,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+c)},(...a)=>{const[c,f]=a;this.incrementIncomingBytes_(a),this.myPacketOrderer.handleResponse(c,f)},()=>{this.onClosed_()},this.urlFn);const s={};s[zm]="t",s[N_]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[CS]=this.scriptTagHolder.uniqueCallbackIdentifier),s[p_]=Rd,this.transportSessionId&&(s[m_]=this.transportSessionId),this.lastSessionId&&(s[v_]=this.lastSessionId),this.applicationId&&(s[w_]=this.applicationId),this.appCheckToken&&(s[ed]=this.appCheckToken),typeof location<"u"&&location.hostname&&y_.test(location.hostname)&&(s[g_]=__);const o=this.urlFn(s);this.log_("Connecting via long-poll to "+o),this.scriptTagHolder.addTag(o,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){wi.forceAllow_=!0}static forceDisallow(){wi.forceDisallow_=!0}static isAvailable(){return wi.forceAllow_?!0:!wi.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!aS()&&!uS()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const t=Xe(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=Gg(t),o=h_(s,PS);for(let a=0;a<o.length;a++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,o.length,o[a]),this.curSegmentNum++}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const s={};s[NS]="t",s[k_]=e,s[T_]=t,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=Xe(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}}class Ad{constructor(e,t,s,o){this.onDisconnect=s,this.urlFn=o,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=c_(),window[ES+this.uniqueCallbackIdentifier]=e,window[SS+this.uniqueCallbackIdentifier]=t,this.myIFrame=Ad.createIFrame_();let a="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(a='<script>document.domain="'+document.domain+'";<\/script>');const c="<html><body>"+a+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(c),this.myIFrame.doc.close()}catch(f){it("frame writing exception"),f.stack&&it(f.stack),it(f)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||it("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[k_]=this.myID,e[T_]=this.myPW,e[N_]=this.currentSerial;let t=this.urlFn(e),s="",o=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+R_+s.length<=P_;){const c=this.pendingSegs.shift();s=s+"&"+IS+o+"="+c.seg+"&"+kS+o+"="+c.ts+"&"+TS+o+"="+c.d,o++}return t=t+s,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,s){this.pendingSegs.push({seg:e,ts:t,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const s=()=>{this.outstandingRequests.delete(t),this.newRequest_()},o=setTimeout(s,Math.floor(RS)),a=()=>{clearTimeout(o),s()};this.addTag(e,a)}addTag(e,t){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const o=s.readyState;(!o||o==="loaded"||o==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),t())},s.onerror=()=>{it("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AS=16384,OS=45e3;let Wl=null;typeof MozWebSocket<"u"?Wl=MozWebSocket:typeof WebSocket<"u"&&(Wl=WebSocket);class Xt{constructor(e,t,s,o,a,c,f){this.connId=e,this.applicationId=s,this.appCheckToken=o,this.authToken=a,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=so(this.connId),this.stats_=xd(t),this.connURL=Xt.connectionURL_(t,c,f,o,s),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,s,o,a){const c={};return c[p_]=Rd,typeof location<"u"&&location.hostname&&y_.test(location.hostname)&&(c[g_]=__),t&&(c[m_]=t),s&&(c[v_]=s),o&&(c[ed]=o),a&&(c[w_]=a),I_(e,E_,c)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,Ar.set("previous_websocket_failure",!0);try{let s;R0(),this.mySock=new Wl(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const o=s.message||s.data;o&&this.log_(o),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const o=s.message||s.data;o&&this.log_(o),this.onClosed_()}}start(){}static forceDisallow(){Xt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(t);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Wl!==null&&!Xt.forceDisallow_}static previouslyFailed(){return Ar.isInMemoryStorage||Ar.get("previous_websocket_failure")===!0}markConnectionHealthy(){Ar.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const t=this.frames.join("");this.frames=null;const s=$s(t);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(z(this.frames===null,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{const s=this.extractFrameCount_(t);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const t=Xe(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=h_(t,AS);s.length>1&&this.sendString_(String(s.length));for(let o=0;o<s.length;o++)this.sendString_(s[o])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(OS))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Xt.responsesRequiredToBeHealthy=2;Xt.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qs{static get ALL_TRANSPORTS(){return[wi,Xt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=Xt&&Xt.isAvailable();let s=t&&!Xt.previouslyFailed();if(e.webSocketOnly&&(t||gt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Xt];else{const o=this.transports_=[];for(const a of qs.ALL_TRANSPORTS)a&&a.isAvailable()&&o.push(a);qs.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}qs.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LS=6e4,bS=5e3,DS=10*1024,MS=100*1024,Uc="t",Bm="d",US="s",Hm="r",FS="e",Wm="o",Vm="a",$m="n",Gm="p",jS="h";class zS{constructor(e,t,s,o,a,c,f,p,g,y){this.id=e,this.repoInfo_=t,this.applicationId_=s,this.appCheckToken_=o,this.authToken_=a,this.onMessage_=c,this.onReady_=f,this.onDisconnect_=p,this.onKill_=g,this.lastSessionId=y,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=so("c:"+this.id+":"),this.transportManager_=new qs(t),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,s)},Math.floor(0));const o=e.healthyTimeout||0;o>0&&(this.healthyTimeout_=Us(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>MS?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>DS?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(o)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Uc in e){const t=e[Uc];t===Vm?this.upgradeIfSecondaryHealthy_():t===Hm?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===Wm&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=As("t",e),s=As("d",e);if(t==="c")this.onSecondaryControl_(s);else if(t==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Gm,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Vm,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:$m,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=As("t",e),s=As("d",e);t==="c"?this.onControl_(s):t==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=As(Uc,e);if(Bm in e){const s=e[Bm];if(t===jS){const o={...s};this.repoInfo_.isUsingEmulator&&(o.h=this.repoInfo_.host),this.onHandshake_(o)}else if(t===$m){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let o=0;o<this.pendingDataMessages.length;++o)this.onDataMessage_(this.pendingDataMessages[o]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===US?this.onConnectionShutdown_(s):t===Hm?this.onReset_(s):t===FS?Zc("Server Error: "+s):t===Wm?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Zc("Unknown control packet command: "+t)}}onHandshake_(e){const t=e.ts,s=e.v,o=e.h;this.sessionId=e.s,this.repoInfo_.host=o,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),Rd!==s&&gt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,s),Us(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(LS))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Us(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(bS))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Gm,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(Ar.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x_{put(e,t,s,o){}merge(e,t,s,o){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,s){}onDisconnectMerge(e,t,s){}onDisconnectCancel(e,t){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A_{constructor(e){this.allowedEvents_=e,this.listeners_={},z(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let o=0;o<s.length;o++)s[o].callback.apply(s[o].context,t)}}on(e,t,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:s});const o=this.getInitialEvent(e);o&&t.apply(s,o)}off(e,t,s){this.validateEventType_(e);const o=this.listeners_[e]||[];for(let a=0;a<o.length;a++)if(o[a].callback===t&&(!s||s===o[a].context)){o.splice(a,1);return}}validateEventType_(e){z(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vl extends A_{static getInstance(){return new Vl}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Id()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return z(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Km=32,qm=768;class Ie{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let s=0;for(let o=0;o<this.pieces_.length;o++)this.pieces_[o].length>0&&(this.pieces_[s]=this.pieces_[o],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}}function we(){return new Ie("")}function ce(r){return r.pieceNum_>=r.pieces_.length?null:r.pieces_[r.pieceNum_]}function lr(r){return r.pieces_.length-r.pieceNum_}function Re(r){let e=r.pieceNum_;return e<r.pieces_.length&&e++,new Ie(r.pieces_,e)}function Od(r){return r.pieceNum_<r.pieces_.length?r.pieces_[r.pieces_.length-1]:null}function BS(r){let e="";for(let t=r.pieceNum_;t<r.pieces_.length;t++)r.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(r.pieces_[t])));return e||"/"}function Ys(r,e=0){return r.pieces_.slice(r.pieceNum_+e)}function O_(r){if(r.pieceNum_>=r.pieces_.length)return null;const e=[];for(let t=r.pieceNum_;t<r.pieces_.length-1;t++)e.push(r.pieces_[t]);return new Ie(e,0)}function $e(r,e){const t=[];for(let s=r.pieceNum_;s<r.pieces_.length;s++)t.push(r.pieces_[s]);if(e instanceof Ie)for(let s=e.pieceNum_;s<e.pieces_.length;s++)t.push(e.pieces_[s]);else{const s=e.split("/");for(let o=0;o<s.length;o++)s[o].length>0&&t.push(s[o])}return new Ie(t,0)}function he(r){return r.pieceNum_>=r.pieces_.length}function mt(r,e){const t=ce(r),s=ce(e);if(t===null)return e;if(t===s)return mt(Re(r),Re(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+r+")")}function HS(r,e){const t=Ys(r,0),s=Ys(e,0);for(let o=0;o<t.length&&o<s.length;o++){const a=Vr(t[o],s[o]);if(a!==0)return a}return t.length===s.length?0:t.length<s.length?-1:1}function Ld(r,e){if(lr(r)!==lr(e))return!1;for(let t=r.pieceNum_,s=e.pieceNum_;t<=r.pieces_.length;t++,s++)if(r.pieces_[t]!==e.pieces_[s])return!1;return!0}function zt(r,e){let t=r.pieceNum_,s=e.pieceNum_;if(lr(r)>lr(e))return!1;for(;t<r.pieces_.length;){if(r.pieces_[t]!==e.pieces_[s])return!1;++t,++s}return!0}class WS{constructor(e,t){this.errorPrefix_=t,this.parts_=Ys(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=da(this.parts_[s]);L_(this)}}function VS(r,e){r.parts_.length>0&&(r.byteLength_+=1),r.parts_.push(e),r.byteLength_+=da(e),L_(r)}function $S(r){const e=r.parts_.pop();r.byteLength_-=da(e),r.parts_.length>0&&(r.byteLength_-=1)}function L_(r){if(r.byteLength_>qm)throw new Error(r.errorPrefix_+"has a key path longer than "+qm+" bytes ("+r.byteLength_+").");if(r.parts_.length>Km)throw new Error(r.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Km+") or object contains a cycle "+Rr(r))}function Rr(r){return r.parts_.length===0?"":"in property '"+r.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bd extends A_{static getInstance(){return new bd}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return z(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Os=1e3,GS=300*1e3,Ym=30*1e3,KS=1.3,qS=3e4,YS="server_kill",Qm=3;class Nn extends x_{constructor(e,t,s,o,a,c,f,p){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=s,this.onConnectStatus_=o,this.onServerInfoUpdate_=a,this.authTokenProvider_=c,this.appCheckTokenProvider_=f,this.authOverride_=p,this.id=Nn.nextPersistentConnectionId_++,this.log_=so("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Os,this.maxReconnectDelay_=GS,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,p)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");bd.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Vl.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,s){const o=++this.requestNumber_,a={r:o,a:e,b:t};this.log_(Xe(a)),z(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(a),s&&(this.requestCBHash_[o]=s)}get(e){this.initConnection_();const t=new Qt,o={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:c=>{const f=c.d;c.s==="ok"?t.resolve(f):t.reject(f)}};this.outstandingGets_.push(o),this.outstandingGetCount_++;const a=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(a),t.promise}listen(e,t,s,o){this.initConnection_();const a=e._queryIdentifier,c=e._path.toString();this.log_("Listen called for "+c+" "+a),this.listens.has(c)||this.listens.set(c,new Map),z(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),z(!this.listens.get(c).has(a),"listen() called twice for same path/queryId.");const f={onComplete:o,hashFn:t,query:e,tag:s};this.listens.get(c).set(a,f),this.connected_&&this.sendListen_(f)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(s)})}sendListen_(e){const t=e.query,s=t._path.toString(),o=t._queryIdentifier;this.log_("Listen on "+s+" for "+o);const a={p:s},c="q";e.tag&&(a.q=t._queryObject,a.t=e.tag),a.h=e.hashFn(),this.sendRequest(c,a,f=>{const p=f.d,g=f.s;Nn.warnOnListenWarnings_(p,t),(this.listens.get(s)&&this.listens.get(s).get(o))===e&&(this.log_("listen response",f),g!=="ok"&&this.removeListen_(s,o),e.onComplete&&e.onComplete(g,p))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&rn(e,"w")){const s=br(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const o='".indexOn": "'+t._queryParams.getIndex().toString()+'"',a=t._path.toString();gt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${o} at ${a} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||D0(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Ym)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=b0(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(t,s,o=>{const a=o.s,c=o.d||"error";this.authToken_===e&&(a==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(a,c))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const t=e.s,s=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,s)})}unlisten(e,t){const s=e._path.toString(),o=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+o),z(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,o)&&this.connected_&&this.sendUnlisten_(s,o,e._queryObject,t)}sendUnlisten_(e,t,s,o){this.log_("Unlisten on "+e+" for "+t);const a={p:e},c="n";o&&(a.q=s,a.t=o),this.sendRequest(c,a)}onDisconnectPut(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:s})}onDisconnectMerge(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:s})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,s,o){const a={p:t,d:s};this.log_("onDisconnect "+e,a),this.sendRequest(e,a,c=>{o&&setTimeout(()=>{o(c.s,c.d)},Math.floor(0))})}put(e,t,s,o){this.putInternal("p",e,t,s,o)}merge(e,t,s,o){this.putInternal("m",e,t,s,o)}putInternal(e,t,s,o,a){this.initConnection_();const c={p:t,d:s};a!==void 0&&(c.h=a),this.outstandingPuts_.push({action:e,request:c,onComplete:o}),this.outstandingPutCount_++;const f=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(f):this.log_("Buffering put: "+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,o=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,s,a=>{this.log_(t+" response",a),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),o&&o(a.s,a.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,s=>{if(s.s!=="ok"){const a=s.d;this.log_("reportStats","Error sending stats: "+a)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Xe(e));const t=e.r,s=this.requestCBHash_[t];s&&(delete this.requestCBHash_[t],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):Zc("Unrecognized action received from server: "+Xe(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){z(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Os,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Os,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>qS&&(this.reconnectDelay_=Os),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*KS)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),o=this.id+":"+Nn.nextConnectionId_++,a=this.lastSessionId;let c=!1,f=null;const p=function(){f?f.close():(c=!0,s())},g=function(_){z(f,"sendRequest call when we're not connected not allowed."),f.sendRequest(_)};this.realtime_={close:p,sendRequest:g};const y=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[_,w]=await Promise.all([this.authTokenProvider_.getToken(y),this.appCheckTokenProvider_.getToken(y)]);c?it("getToken() completed but was canceled"):(it("getToken() completed. Creating connection."),this.authToken_=_&&_.accessToken,this.appCheckToken_=w&&w.token,f=new zS(o,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,s,R=>{gt(R+" ("+this.repoInfo_.toString()+")"),this.interrupt(YS)},a))}catch(_){this.log_("Failed to get token: "+_),c||(this.repoInfo_.nodeAdmin&&gt(_),p())}}}interrupt(e){it("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){it("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Bl(this.interruptReasons_)&&(this.reconnectDelay_=Os,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let s;t?s=t.map(a=>Pd(a)).join("$"):s="default";const o=this.removeListen_(e,s);o&&o.onComplete&&o.onComplete("permission_denied")}removeListen_(e,t){const s=new Ie(e).toString();let o;if(this.listens.has(s)){const a=this.listens.get(s);o=a.get(t),a.delete(t),a.size===0&&this.listens.delete(s)}else o=void 0;return o}onAuthRevoked_(e,t){it("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Qm&&(this.reconnectDelay_=Ym,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){it("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Qm&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let t="js";e["sdk."+t+"."+a_.replace(/\./g,"-")]=1,Id()?e["framework.cordova"]=1:Jg()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Vl.getInstance().currentlyOnline();return Bl(this.interruptReasons_)&&e}}Nn.nextPersistentConnectionId_=0;Nn.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fe{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new fe(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fa{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const s=new fe(Ri,e),o=new fe(Ri,t);return this.compare(s,o)!==0}minPost(){return fe.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Rl;class b_ extends fa{static get __EMPTY_NODE(){return Rl}static set __EMPTY_NODE(e){Rl=e}compare(e,t){return Vr(e.name,t.name)}isDefinedOn(e){throw Ui("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return fe.MIN}maxPost(){return new fe(Ur,Rl)}makePost(e,t){return z(typeof e=="string","KeyIndex indexValue must always be a string."),new fe(e,Rl)}toString(){return".key"}}const Ci=new b_;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xl{constructor(e,t,s,o,a=null){this.isReverse_=o,this.resultGenerator_=a,this.nodeStack_=[];let c=1;for(;!e.isEmpty();)if(e=e,c=t?s(e.key,t):1,o&&(c*=-1),c<0)this.isReverse_?e=e.left:e=e.right;else if(c===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class rt{constructor(e,t,s,o,a){this.key=e,this.value=t,this.color=s??rt.RED,this.left=o??It.EMPTY_NODE,this.right=a??It.EMPTY_NODE}copy(e,t,s,o,a){return new rt(e??this.key,t??this.value,s??this.color,o??this.left,a??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let o=this;const a=s(e,o.key);return a<0?o=o.copy(null,null,null,o.left.insert(e,t,s),null):a===0?o=o.copy(null,t,null,null,null):o=o.copy(null,null,null,null,o.right.insert(e,t,s)),o.fixUp_()}removeMin_(){if(this.left.isEmpty())return It.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let s,o;if(s=this,t(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),t(e,s.key)===0){if(s.right.isEmpty())return It.EMPTY_NODE;o=s.right.min_(),s=s.copy(o.key,o.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,rt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,rt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}rt.RED=!0;rt.BLACK=!1;class QS{copy(e,t,s,o,a){return this}insert(e,t,s){return new rt(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class It{constructor(e,t=It.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new It(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,rt.BLACK,null,null))}remove(e){return new It(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,rt.BLACK,null,null))}get(e){let t,s=this.root_;for(;!s.isEmpty();){if(t=this.comparator_(e,s.key),t===0)return s.value;t<0?s=s.left:t>0&&(s=s.right)}return null}getPredecessorKey(e){let t,s=this.root_,o=null;for(;!s.isEmpty();)if(t=this.comparator_(e,s.key),t===0){if(s.left.isEmpty())return o?o.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else t<0?s=s.left:t>0&&(o=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new xl(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new xl(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new xl(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new xl(this.root_,null,this.comparator_,!0,e)}}It.EMPTY_NODE=new QS;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JS(r,e){return Vr(r.name,e.name)}function Dd(r,e){return Vr(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let td;function XS(r){td=r}const D_=function(r){return typeof r=="number"?"number:"+f_(r):"string:"+r},M_=function(r){if(r.isLeafNode()){const e=r.val();z(typeof e=="string"||typeof e=="number"||typeof e=="object"&&rn(e,".sv"),"Priority must be a string or number.")}else z(r===td||r.isEmpty(),"priority of unexpected type.");z(r===td||r.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Jm;class nt{static set __childrenNodeConstructor(e){Jm=e}static get __childrenNodeConstructor(){return Jm}constructor(e,t=nt.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,z(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),M_(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new nt(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:nt.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return he(e)?this:ce(e)===".priority"?this.priorityNode_:nt.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:nt.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const s=ce(e);return s===null?t:t.isEmpty()&&s!==".priority"?this:(z(s!==".priority"||lr(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,nt.__childrenNodeConstructor.EMPTY_NODE.updateChild(Re(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+D_(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",t==="number"?e+=f_(this.value_):e+=this.value_,this.lazyHash_=d_(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===nt.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof nt.__childrenNodeConstructor?-1:(z(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,s=typeof this.value_,o=nt.VALUE_TYPE_ORDER.indexOf(t),a=nt.VALUE_TYPE_ORDER.indexOf(s);return z(o>=0,"Unknown leaf type: "+t),z(a>=0,"Unknown leaf type: "+s),o===a?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:a-o}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}}nt.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let U_,F_;function ZS(r){U_=r}function eC(r){F_=r}class tC extends fa{compare(e,t){const s=e.node.getPriority(),o=t.node.getPriority(),a=s.compareTo(o);return a===0?Vr(e.name,t.name):a}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return fe.MIN}maxPost(){return new fe(Ur,new nt("[PRIORITY-POST]",F_))}makePost(e,t){const s=U_(e);return new fe(t,new nt("[PRIORITY-POST]",s))}toString(){return".priority"}}const ze=new tC;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nC=Math.log(2);class rC{constructor(e){const t=a=>parseInt(Math.log(a)/nC,10),s=a=>parseInt(Array(a+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;const o=s(this.count);this.bits_=e+1&o}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const $l=function(r,e,t,s){r.sort(e);const o=function(p,g){const y=g-p;let _,w;if(y===0)return null;if(y===1)return _=r[p],w=t?t(_):_,new rt(w,_.node,rt.BLACK,null,null);{const R=parseInt(y/2,10)+p,I=o(p,R),O=o(R+1,g);return _=r[R],w=t?t(_):_,new rt(w,_.node,rt.BLACK,I,O)}},a=function(p){let g=null,y=null,_=r.length;const w=function(I,O){const U=_-I,B=_;_-=I;const Y=o(U+1,B),pe=r[U],ue=t?t(pe):pe;R(new rt(ue,pe.node,O,null,Y))},R=function(I){g?(g.left=I,g=I):(y=I,g=I)};for(let I=0;I<p.count;++I){const O=p.nextBitIsOne(),U=Math.pow(2,p.count-(I+1));O?w(U,rt.BLACK):(w(U,rt.BLACK),w(U,rt.RED))}return y},c=new rC(r.length),f=a(c);return new It(s||e,f)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fc;const vi={};class In{static get Default(){return z(vi&&ze,"ChildrenNode.ts has not been loaded"),Fc=Fc||new In({".priority":vi},{".priority":ze}),Fc}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=br(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof It?t:null}hasIndex(e){return rn(this.indexSet_,e.toString())}addIndex(e,t){z(e!==Ci,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let o=!1;const a=t.getIterator(fe.Wrap);let c=a.getNext();for(;c;)o=o||e.isDefinedOn(c.node),s.push(c),c=a.getNext();let f;o?f=$l(s,e.getCompare()):f=vi;const p=e.toString(),g={...this.indexSet_};g[p]=e;const y={...this.indexes_};return y[p]=f,new In(y,g)}addToIndexes(e,t){const s=Hl(this.indexes_,(o,a)=>{const c=br(this.indexSet_,a);if(z(c,"Missing index implementation for "+a),o===vi)if(c.isDefinedOn(e.node)){const f=[],p=t.getIterator(fe.Wrap);let g=p.getNext();for(;g;)g.name!==e.name&&f.push(g),g=p.getNext();return f.push(e),$l(f,c.getCompare())}else return vi;else{const f=t.get(e.name);let p=o;return f&&(p=p.remove(new fe(e.name,f))),p.insert(e,e.node)}});return new In(s,this.indexSet_)}removeFromIndexes(e,t){const s=Hl(this.indexes_,o=>{if(o===vi)return o;{const a=t.get(e.name);return a?o.remove(new fe(e.name,a)):o}});return new In(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ls;class Z{static get EMPTY_NODE(){return Ls||(Ls=new Z(new It(Dd),null,In.Default))}constructor(e,t,s){this.children_=e,this.priorityNode_=t,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&M_(this.priorityNode_),this.children_.isEmpty()&&z(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Ls}updatePriority(e){return this.children_.isEmpty()?this:new Z(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const t=this.children_.get(e);return t===null?Ls:t}}getChild(e){const t=ce(e);return t===null?this:this.getImmediateChild(t).getChild(Re(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(z(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{const s=new fe(e,t);let o,a;t.isEmpty()?(o=this.children_.remove(e),a=this.indexMap_.removeFromIndexes(s,this.children_)):(o=this.children_.insert(e,t),a=this.indexMap_.addToIndexes(s,this.children_));const c=o.isEmpty()?Ls:this.priorityNode_;return new Z(o,c,a)}}updateChild(e,t){const s=ce(e);if(s===null)return t;{z(ce(e)!==".priority"||lr(e)===1,".priority must be the last token in a path");const o=this.getImmediateChild(s).updateChild(Re(e),t);return this.updateImmediateChild(s,o)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let s=0,o=0,a=!0;if(this.forEachChild(ze,(c,f)=>{t[c]=f.val(e),s++,a&&Z.INTEGER_REGEXP_.test(c)?o=Math.max(o,Number(c)):a=!1}),!e&&a&&o<2*s){const c=[];for(const f in t)c[f]=t[f];return c}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+D_(this.getPriority().val())+":"),this.forEachChild(ze,(t,s)=>{const o=s.hash();o!==""&&(e+=":"+t+":"+o)}),this.lazyHash_=e===""?"":d_(e)}return this.lazyHash_}getPredecessorChildName(e,t,s){const o=this.resolveIndex_(s);if(o){const a=o.getPredecessorKey(new fe(e,t));return a?a.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new fe(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new fe(t,this.children_.get(t)):null}forEachChild(e,t){const s=this.resolveIndex_(e);return s?s.inorderTraversal(o=>t(o.name,o.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getIteratorFrom(e,o=>o);{const o=this.children_.getIteratorFrom(e.name,fe.Wrap);let a=o.peek();for(;a!=null&&t.compare(a,e)<0;)o.getNext(),a=o.peek();return o}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getReverseIteratorFrom(e,o=>o);{const o=this.children_.getReverseIteratorFrom(e.name,fe.Wrap);let a=o.peek();for(;a!=null&&t.compare(a,e)>0;)o.getNext(),a=o.peek();return o}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===oo?-1:0}withIndex(e){if(e===Ci||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new Z(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===Ci||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){const s=this.getIterator(ze),o=t.getIterator(ze);let a=s.getNext(),c=o.getNext();for(;a&&c;){if(a.name!==c.name||!a.node.equals(c.node))return!1;a=s.getNext(),c=o.getNext()}return a===null&&c===null}else return!1;else return!1}}resolveIndex_(e){return e===Ci?null:this.indexMap_.get(e.toString())}}Z.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class iC extends Z{constructor(){super(new It(Dd),Z.EMPTY_NODE,In.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return Z.EMPTY_NODE}isEmpty(){return!1}}const oo=new iC;Object.defineProperties(fe,{MIN:{value:new fe(Ri,Z.EMPTY_NODE)},MAX:{value:new fe(Ur,oo)}});b_.__EMPTY_NODE=Z.EMPTY_NODE;nt.__childrenNodeConstructor=Z;XS(oo);eC(oo);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sC=!0;function Ve(r,e=null){if(r===null)return Z.EMPTY_NODE;if(typeof r=="object"&&".priority"in r&&(e=r[".priority"]),z(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof r=="object"&&".value"in r&&r[".value"]!==null&&(r=r[".value"]),typeof r!="object"||".sv"in r){const t=r;return new nt(t,Ve(e))}if(!(r instanceof Array)&&sC){const t=[];let s=!1;if(st(r,(c,f)=>{if(c.substring(0,1)!=="."){const p=Ve(f);p.isEmpty()||(s=s||!p.getPriority().isEmpty(),t.push(new fe(c,p)))}}),t.length===0)return Z.EMPTY_NODE;const a=$l(t,JS,c=>c.name,Dd);if(s){const c=$l(t,ze.getCompare());return new Z(a,Ve(e),new In({".priority":c},{".priority":ze}))}else return new Z(a,Ve(e),In.Default)}else{let t=Z.EMPTY_NODE;return st(r,(s,o)=>{if(rn(r,s)&&s.substring(0,1)!=="."){const a=Ve(o);(a.isLeafNode()||!a.isEmpty())&&(t=t.updateImmediateChild(s,a))}}),t.updatePriority(Ve(e))}}ZS(Ve);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oC extends fa{constructor(e){super(),this.indexPath_=e,z(!he(e)&&ce(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const s=this.extractChild(e.node),o=this.extractChild(t.node),a=s.compareTo(o);return a===0?Vr(e.name,t.name):a}makePost(e,t){const s=Ve(e),o=Z.EMPTY_NODE.updateChild(this.indexPath_,s);return new fe(t,o)}maxPost(){const e=Z.EMPTY_NODE.updateChild(this.indexPath_,oo);return new fe(Ur,e)}toString(){return Ys(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lC extends fa{compare(e,t){const s=e.node.compareTo(t.node);return s===0?Vr(e.name,t.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return fe.MIN}maxPost(){return fe.MAX}makePost(e,t){const s=Ve(e);return new fe(t,s)}toString(){return".value"}}const aC=new lC;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j_(r){return{type:"value",snapshotNode:r}}function xi(r,e){return{type:"child_added",snapshotNode:e,childName:r}}function Qs(r,e){return{type:"child_removed",snapshotNode:e,childName:r}}function Js(r,e,t){return{type:"child_changed",snapshotNode:e,childName:r,oldSnap:t}}function uC(r,e){return{type:"child_moved",snapshotNode:e,childName:r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Md{constructor(e){this.index_=e}updateChild(e,t,s,o,a,c){z(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const f=e.getImmediateChild(t);return f.getChild(o).equals(s.getChild(o))&&f.isEmpty()===s.isEmpty()||(c!=null&&(s.isEmpty()?e.hasChild(t)?c.trackChildChange(Qs(t,f)):z(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):f.isEmpty()?c.trackChildChange(xi(t,s)):c.trackChildChange(Js(t,s,f))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(t,s).withIndex(this.index_)}updateFullNode(e,t,s){return s!=null&&(e.isLeafNode()||e.forEachChild(ze,(o,a)=>{t.hasChild(o)||s.trackChildChange(Qs(o,a))}),t.isLeafNode()||t.forEachChild(ze,(o,a)=>{if(e.hasChild(o)){const c=e.getImmediateChild(o);c.equals(a)||s.trackChildChange(Js(o,a,c))}else s.trackChildChange(xi(o,a))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?Z.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xs{constructor(e){this.indexedFilter_=new Md(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Xs.getStartPost_(e),this.endPost_=Xs.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&s}updateChild(e,t,s,o,a,c){return this.matches(new fe(t,s))||(s=Z.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,s,o,a,c)}updateFullNode(e,t,s){t.isLeafNode()&&(t=Z.EMPTY_NODE);let o=t.withIndex(this.index_);o=o.updatePriority(Z.EMPTY_NODE);const a=this;return t.forEachChild(ze,(c,f)=>{a.matches(new fe(c,f))||(o=o.updateImmediateChild(c,Z.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,o,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cC{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=t=>{const s=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Xs(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,s,o,a,c){return this.rangedFilter_.matches(new fe(t,s))||(s=Z.EMPTY_NODE),e.getImmediateChild(t).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,s,o,a,c):this.fullLimitUpdateChild_(e,t,s,a,c)}updateFullNode(e,t,s){let o;if(t.isLeafNode()||t.isEmpty())o=Z.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){o=Z.EMPTY_NODE.withIndex(this.index_);let a;this.reverse_?a=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):a=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let c=0;for(;a.hasNext()&&c<this.limit_;){const f=a.getNext();if(this.withinDirectionalStart(f))if(this.withinDirectionalEnd(f))o=o.updateImmediateChild(f.name,f.node),c++;else break;else continue}}else{o=t.withIndex(this.index_),o=o.updatePriority(Z.EMPTY_NODE);let a;this.reverse_?a=o.getReverseIterator(this.index_):a=o.getIterator(this.index_);let c=0;for(;a.hasNext();){const f=a.getNext();c<this.limit_&&this.withinDirectionalStart(f)&&this.withinDirectionalEnd(f)?c++:o=o.updateImmediateChild(f.name,Z.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,o,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,s,o,a){let c;if(this.reverse_){const _=this.index_.getCompare();c=(w,R)=>_(R,w)}else c=this.index_.getCompare();const f=e;z(f.numChildren()===this.limit_,"");const p=new fe(t,s),g=this.reverse_?f.getFirstChild(this.index_):f.getLastChild(this.index_),y=this.rangedFilter_.matches(p);if(f.hasChild(t)){const _=f.getImmediateChild(t);let w=o.getChildAfterChild(this.index_,g,this.reverse_);for(;w!=null&&(w.name===t||f.hasChild(w.name));)w=o.getChildAfterChild(this.index_,w,this.reverse_);const R=w==null?1:c(w,p);if(y&&!s.isEmpty()&&R>=0)return a!=null&&a.trackChildChange(Js(t,s,_)),f.updateImmediateChild(t,s);{a!=null&&a.trackChildChange(Qs(t,_));const O=f.updateImmediateChild(t,Z.EMPTY_NODE);return w!=null&&this.rangedFilter_.matches(w)?(a!=null&&a.trackChildChange(xi(w.name,w.node)),O.updateImmediateChild(w.name,w.node)):O}}else return s.isEmpty()?e:y&&c(g,p)>=0?(a!=null&&(a.trackChildChange(Qs(g.name,g.node)),a.trackChildChange(xi(t,s))),f.updateImmediateChild(t,s).updateImmediateChild(g.name,Z.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ud{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=ze}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return z(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return z(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Ri}hasEnd(){return this.endSet_}getIndexEndValue(){return z(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return z(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:Ur}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return z(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===ze}copy(){const e=new Ud;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function dC(r){return r.loadsAllData()?new Md(r.getIndex()):r.hasLimit()?new cC(r):new Xs(r)}function Xm(r){const e={};if(r.isDefault())return e;let t;if(r.index_===ze?t="$priority":r.index_===aC?t="$value":r.index_===Ci?t="$key":(z(r.index_ instanceof oC,"Unrecognized index type!"),t=r.index_.toString()),e.orderBy=Xe(t),r.startSet_){const s=r.startAfterSet_?"startAfter":"startAt";e[s]=Xe(r.indexStartValue_),r.startNameSet_&&(e[s]+=","+Xe(r.indexStartName_))}if(r.endSet_){const s=r.endBeforeSet_?"endBefore":"endAt";e[s]=Xe(r.indexEndValue_),r.endNameSet_&&(e[s]+=","+Xe(r.indexEndName_))}return r.limitSet_&&(r.isViewFromLeft()?e.limitToFirst=r.limit_:e.limitToLast=r.limit_),e}function Zm(r){const e={};if(r.startSet_&&(e.sp=r.indexStartValue_,r.startNameSet_&&(e.sn=r.indexStartName_),e.sin=!r.startAfterSet_),r.endSet_&&(e.ep=r.indexEndValue_,r.endNameSet_&&(e.en=r.indexEndName_),e.ein=!r.endBeforeSet_),r.limitSet_){e.l=r.limit_;let t=r.viewFrom_;t===""&&(r.isViewFromLeft()?t="l":t="r"),e.vf=t}return r.index_!==ze&&(e.i=r.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gl extends x_{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(z(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,s,o){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=s,this.appCheckTokenProvider_=o,this.log_=so("p:rest:"),this.listens_={}}listen(e,t,s,o){const a=e._path.toString();this.log_("Listen called for "+a+" "+e._queryIdentifier);const c=Gl.getListenId_(e,s),f={};this.listens_[c]=f;const p=Xm(e._queryParams);this.restRequest_(a+".json",p,(g,y)=>{let _=y;if(g===404&&(_=null,g=null),g===null&&this.onDataUpdate_(a,_,!1,s),br(this.listens_,c)===f){let w;g?g===401?w="permission_denied":w="rest_error:"+g:w="ok",o(w,null)}})}unlisten(e,t){const s=Gl.getListenId_(e,t);delete this.listens_[s]}get(e){const t=Xm(e._queryParams),s=e._path.toString(),o=new Qt;return this.restRequest_(s+".json",t,(a,c)=>{let f=c;a===404&&(f=null,a=null),a===null?(this.onDataUpdate_(s,f,!1,null),o.resolve(f)):o.reject(new Error(f))}),o.promise}refreshAuthToken(e){}restRequest_(e,t={},s){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([o,a])=>{o&&o.accessToken&&(t.auth=o.accessToken),a&&a.token&&(t.ac=a.token);const c=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Fi(t);this.log_("Sending REST request for "+c);const f=new XMLHttpRequest;f.onreadystatechange=()=>{if(s&&f.readyState===4){this.log_("REST Response for "+c+" received. status:",f.status,"response:",f.responseText);let p=null;if(f.status>=200&&f.status<300){try{p=$s(f.responseText)}catch{gt("Failed to parse JSON response for "+c+": "+f.responseText)}s(null,p)}else f.status!==401&&f.status!==404&&gt("Got unsuccessful REST response for "+c+" Status: "+f.status),s(f.status);s=null}},f.open("GET",c,!0),f.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hC{constructor(){this.rootNode_=Z.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kl(){return{value:null,children:new Map}}function Bi(r,e,t){if(he(e))r.value=t,r.children.clear();else if(r.value!==null)r.value=r.value.updateChild(e,t);else{const s=ce(e);r.children.has(s)||r.children.set(s,Kl());const o=r.children.get(s);e=Re(e),Bi(o,e,t)}}function nd(r,e){if(he(e))return r.value=null,r.children.clear(),!0;if(r.value!==null){if(r.value.isLeafNode())return!1;{const t=r.value;return r.value=null,t.forEachChild(ze,(s,o)=>{Bi(r,new Ie(s),o)}),nd(r,e)}}else if(r.children.size>0){const t=ce(e);return e=Re(e),r.children.has(t)&&nd(r.children.get(t),e)&&r.children.delete(t),r.children.size===0}else return!0}function rd(r,e,t){r.value!==null?t(e,r.value):fC(r,(s,o)=>{const a=new Ie(e.toString()+"/"+s);rd(o,a,t)})}function fC(r,e){r.children.forEach((t,s)=>{e(s,t)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pC{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t={...e};return this.last_&&st(this.last_,(s,o)=>{t[s]=t[s]-o}),this.last_=e,t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eg=10*1e3,mC=30*1e3,gC=300*1e3;class _C{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new pC(e);const s=eg+(mC-eg)*Math.random();Us(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),t={};let s=!1;st(e,(o,a)=>{a>0&&rn(this.statsToReport_,o)&&(t[o]=a,s=!0)}),s&&this.server_.reportStats(t),Us(this.reportStats_.bind(this),Math.floor(Math.random()*2*gC))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt;(function(r){r[r.OVERWRITE=0]="OVERWRITE",r[r.MERGE=1]="MERGE",r[r.ACK_USER_WRITE=2]="ACK_USER_WRITE",r[r.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Zt||(Zt={}));function Fd(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function jd(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function zd(r){return{fromUser:!1,fromServer:!0,queryId:r,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(e,t,s){this.path=e,this.affectedTree=t,this.revert=s,this.type=Zt.ACK_USER_WRITE,this.source=Fd()}operationForChild(e){if(he(this.path)){if(this.affectedTree.value!=null)return z(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new Ie(e));return new ql(we(),t,this.revert)}}else return z(ce(this.path)===e,"operationForChild called for unrelated child."),new ql(Re(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zs{constructor(e,t){this.source=e,this.path=t,this.type=Zt.LISTEN_COMPLETE}operationForChild(e){return he(this.path)?new Zs(this.source,we()):new Zs(this.source,Re(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fr{constructor(e,t,s){this.source=e,this.path=t,this.snap=s,this.type=Zt.OVERWRITE}operationForChild(e){return he(this.path)?new Fr(this.source,we(),this.snap.getImmediateChild(e)):new Fr(this.source,Re(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ai{constructor(e,t,s){this.source=e,this.path=t,this.children=s,this.type=Zt.MERGE}operationForChild(e){if(he(this.path)){const t=this.children.subtree(new Ie(e));return t.isEmpty()?null:t.value?new Fr(this.source,we(),t.value):new Ai(this.source,we(),t)}else return z(ce(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Ai(this.source,Re(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{constructor(e,t,s){this.node_=e,this.fullyInitialized_=t,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(he(e))return this.isFullyInitialized()&&!this.filtered_;const t=ce(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yC{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function vC(r,e,t,s){const o=[],a=[];return e.forEach(c=>{c.type==="child_changed"&&r.index_.indexedValueChanged(c.oldSnap,c.snapshotNode)&&a.push(uC(c.childName,c.snapshotNode))}),bs(r,o,"child_removed",e,s,t),bs(r,o,"child_added",e,s,t),bs(r,o,"child_moved",a,s,t),bs(r,o,"child_changed",e,s,t),bs(r,o,"value",e,s,t),o}function bs(r,e,t,s,o,a){const c=s.filter(f=>f.type===t);c.sort((f,p)=>EC(r,f,p)),c.forEach(f=>{const p=wC(r,f,a);o.forEach(g=>{g.respondsTo(f.type)&&e.push(g.createEvent(p,r.query_))})})}function wC(r,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,r.index_)),e}function EC(r,e,t){if(e.childName==null||t.childName==null)throw Ui("Should only compare child_ events.");const s=new fe(e.childName,e.snapshotNode),o=new fe(t.childName,t.snapshotNode);return r.index_.compare(s,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pa(r,e){return{eventCache:r,serverCache:e}}function Fs(r,e,t,s){return pa(new ar(e,t,s),r.serverCache)}function z_(r,e,t,s){return pa(r.eventCache,new ar(e,t,s))}function Yl(r){return r.eventCache.isFullyInitialized()?r.eventCache.getNode():null}function jr(r){return r.serverCache.isFullyInitialized()?r.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let jc;const SC=()=>(jc||(jc=new It(lS)),jc);class Oe{static fromObject(e){let t=new Oe(null);return st(e,(s,o)=>{t=t.set(new Ie(s),o)}),t}constructor(e,t=SC()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:we(),value:this.value};if(he(e))return null;{const s=ce(e),o=this.children.get(s);if(o!==null){const a=o.findRootMostMatchingPathAndValue(Re(e),t);return a!=null?{path:$e(new Ie(s),a.path),value:a.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(he(e))return this;{const t=ce(e),s=this.children.get(t);return s!==null?s.subtree(Re(e)):new Oe(null)}}set(e,t){if(he(e))return new Oe(t,this.children);{const s=ce(e),a=(this.children.get(s)||new Oe(null)).set(Re(e),t),c=this.children.insert(s,a);return new Oe(this.value,c)}}remove(e){if(he(e))return this.children.isEmpty()?new Oe(null):new Oe(null,this.children);{const t=ce(e),s=this.children.get(t);if(s){const o=s.remove(Re(e));let a;return o.isEmpty()?a=this.children.remove(t):a=this.children.insert(t,o),this.value===null&&a.isEmpty()?new Oe(null):new Oe(this.value,a)}else return this}}get(e){if(he(e))return this.value;{const t=ce(e),s=this.children.get(t);return s?s.get(Re(e)):null}}setTree(e,t){if(he(e))return t;{const s=ce(e),a=(this.children.get(s)||new Oe(null)).setTree(Re(e),t);let c;return a.isEmpty()?c=this.children.remove(s):c=this.children.insert(s,a),new Oe(this.value,c)}}fold(e){return this.fold_(we(),e)}fold_(e,t){const s={};return this.children.inorderTraversal((o,a)=>{s[o]=a.fold_($e(e,o),t)}),t(e,this.value,s)}findOnPath(e,t){return this.findOnPath_(e,we(),t)}findOnPath_(e,t,s){const o=this.value?s(t,this.value):!1;if(o)return o;if(he(e))return null;{const a=ce(e),c=this.children.get(a);return c?c.findOnPath_(Re(e),$e(t,a),s):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,we(),t)}foreachOnPath_(e,t,s){if(he(e))return this;{this.value&&s(t,this.value);const o=ce(e),a=this.children.get(o);return a?a.foreachOnPath_(Re(e),$e(t,o),s):new Oe(null)}}foreach(e){this.foreach_(we(),e)}foreach_(e,t){this.children.inorderTraversal((s,o)=>{o.foreach_($e(e,s),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,s)=>{s.value&&e(t,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(e){this.writeTree_=e}static empty(){return new en(new Oe(null))}}function js(r,e,t){if(he(e))return new en(new Oe(t));{const s=r.writeTree_.findRootMostValueAndPath(e);if(s!=null){const o=s.path;let a=s.value;const c=mt(o,e);return a=a.updateChild(c,t),new en(r.writeTree_.set(o,a))}else{const o=new Oe(t),a=r.writeTree_.setTree(e,o);return new en(a)}}}function id(r,e,t){let s=r;return st(t,(o,a)=>{s=js(s,$e(e,o),a)}),s}function tg(r,e){if(he(e))return en.empty();{const t=r.writeTree_.setTree(e,new Oe(null));return new en(t)}}function sd(r,e){return $r(r,e)!=null}function $r(r,e){const t=r.writeTree_.findRootMostValueAndPath(e);return t!=null?r.writeTree_.get(t.path).getChild(mt(t.path,e)):null}function ng(r){const e=[],t=r.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(ze,(s,o)=>{e.push(new fe(s,o))}):r.writeTree_.children.inorderTraversal((s,o)=>{o.value!=null&&e.push(new fe(s,o.value))}),e}function rr(r,e){if(he(e))return r;{const t=$r(r,e);return t!=null?new en(new Oe(t)):new en(r.writeTree_.subtree(e))}}function od(r){return r.writeTree_.isEmpty()}function Oi(r,e){return B_(we(),r.writeTree_,e)}function B_(r,e,t){if(e.value!=null)return t.updateChild(r,e.value);{let s=null;return e.children.inorderTraversal((o,a)=>{o===".priority"?(z(a.value!==null,"Priority writes must always be leaf nodes"),s=a.value):t=B_($e(r,o),a,t)}),!t.getChild(r).isEmpty()&&s!==null&&(t=t.updateChild($e(r,".priority"),s)),t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ma(r,e){return $_(e,r)}function CC(r,e,t,s,o){z(s>r.lastWriteId,"Stacking an older write on top of newer ones"),o===void 0&&(o=!0),r.allWrites.push({path:e,snap:t,writeId:s,visible:o}),o&&(r.visibleWrites=js(r.visibleWrites,e,t)),r.lastWriteId=s}function IC(r,e,t,s){z(s>r.lastWriteId,"Stacking an older merge on top of newer ones"),r.allWrites.push({path:e,children:t,writeId:s,visible:!0}),r.visibleWrites=id(r.visibleWrites,e,t),r.lastWriteId=s}function kC(r,e){for(let t=0;t<r.allWrites.length;t++){const s=r.allWrites[t];if(s.writeId===e)return s}return null}function TC(r,e){const t=r.allWrites.findIndex(f=>f.writeId===e);z(t>=0,"removeWrite called with nonexistent writeId.");const s=r.allWrites[t];r.allWrites.splice(t,1);let o=s.visible,a=!1,c=r.allWrites.length-1;for(;o&&c>=0;){const f=r.allWrites[c];f.visible&&(c>=t&&NC(f,s.path)?o=!1:zt(s.path,f.path)&&(a=!0)),c--}if(o){if(a)return PC(r),!0;if(s.snap)r.visibleWrites=tg(r.visibleWrites,s.path);else{const f=s.children;st(f,p=>{r.visibleWrites=tg(r.visibleWrites,$e(s.path,p))})}return!0}else return!1}function NC(r,e){if(r.snap)return zt(r.path,e);for(const t in r.children)if(r.children.hasOwnProperty(t)&&zt($e(r.path,t),e))return!0;return!1}function PC(r){r.visibleWrites=H_(r.allWrites,RC,we()),r.allWrites.length>0?r.lastWriteId=r.allWrites[r.allWrites.length-1].writeId:r.lastWriteId=-1}function RC(r){return r.visible}function H_(r,e,t){let s=en.empty();for(let o=0;o<r.length;++o){const a=r[o];if(e(a)){const c=a.path;let f;if(a.snap)zt(t,c)?(f=mt(t,c),s=js(s,f,a.snap)):zt(c,t)&&(f=mt(c,t),s=js(s,we(),a.snap.getChild(f)));else if(a.children){if(zt(t,c))f=mt(t,c),s=id(s,f,a.children);else if(zt(c,t))if(f=mt(c,t),he(f))s=id(s,we(),a.children);else{const p=br(a.children,ce(f));if(p){const g=p.getChild(Re(f));s=js(s,we(),g)}}}else throw Ui("WriteRecord should have .snap or .children")}}return s}function W_(r,e,t,s,o){if(!s&&!o){const a=$r(r.visibleWrites,e);if(a!=null)return a;{const c=rr(r.visibleWrites,e);if(od(c))return t;if(t==null&&!sd(c,we()))return null;{const f=t||Z.EMPTY_NODE;return Oi(c,f)}}}else{const a=rr(r.visibleWrites,e);if(!o&&od(a))return t;if(!o&&t==null&&!sd(a,we()))return null;{const c=function(g){return(g.visible||o)&&(!s||!~s.indexOf(g.writeId))&&(zt(g.path,e)||zt(e,g.path))},f=H_(r.allWrites,c,e),p=t||Z.EMPTY_NODE;return Oi(f,p)}}}function xC(r,e,t){let s=Z.EMPTY_NODE;const o=$r(r.visibleWrites,e);if(o)return o.isLeafNode()||o.forEachChild(ze,(a,c)=>{s=s.updateImmediateChild(a,c)}),s;if(t){const a=rr(r.visibleWrites,e);return t.forEachChild(ze,(c,f)=>{const p=Oi(rr(a,new Ie(c)),f);s=s.updateImmediateChild(c,p)}),ng(a).forEach(c=>{s=s.updateImmediateChild(c.name,c.node)}),s}else{const a=rr(r.visibleWrites,e);return ng(a).forEach(c=>{s=s.updateImmediateChild(c.name,c.node)}),s}}function AC(r,e,t,s,o){z(s||o,"Either existingEventSnap or existingServerSnap must exist");const a=$e(e,t);if(sd(r.visibleWrites,a))return null;{const c=rr(r.visibleWrites,a);return od(c)?o.getChild(t):Oi(c,o.getChild(t))}}function OC(r,e,t,s){const o=$e(e,t),a=$r(r.visibleWrites,o);if(a!=null)return a;if(s.isCompleteForChild(t)){const c=rr(r.visibleWrites,o);return Oi(c,s.getNode().getImmediateChild(t))}else return null}function LC(r,e){return $r(r.visibleWrites,e)}function bC(r,e,t,s,o,a,c){let f;const p=rr(r.visibleWrites,e),g=$r(p,we());if(g!=null)f=g;else if(t!=null)f=Oi(p,t);else return[];if(f=f.withIndex(c),!f.isEmpty()&&!f.isLeafNode()){const y=[],_=c.getCompare(),w=a?f.getReverseIteratorFrom(s,c):f.getIteratorFrom(s,c);let R=w.getNext();for(;R&&y.length<o;)_(R,s)!==0&&y.push(R),R=w.getNext();return y}else return[]}function DC(){return{visibleWrites:en.empty(),allWrites:[],lastWriteId:-1}}function Ql(r,e,t,s){return W_(r.writeTree,r.treePath,e,t,s)}function Bd(r,e){return xC(r.writeTree,r.treePath,e)}function rg(r,e,t,s){return AC(r.writeTree,r.treePath,e,t,s)}function Jl(r,e){return LC(r.writeTree,$e(r.treePath,e))}function MC(r,e,t,s,o,a){return bC(r.writeTree,r.treePath,e,t,s,o,a)}function Hd(r,e,t){return OC(r.writeTree,r.treePath,e,t)}function V_(r,e){return $_($e(r.treePath,e),r.writeTree)}function $_(r,e){return{treePath:r,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UC{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,s=e.childName;z(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),z(s!==".priority","Only non-priority child changes can be tracked.");const o=this.changeMap.get(s);if(o){const a=o.type;if(t==="child_added"&&a==="child_removed")this.changeMap.set(s,Js(s,e.snapshotNode,o.snapshotNode));else if(t==="child_removed"&&a==="child_added")this.changeMap.delete(s);else if(t==="child_removed"&&a==="child_changed")this.changeMap.set(s,Qs(s,o.oldSnap));else if(t==="child_changed"&&a==="child_added")this.changeMap.set(s,xi(s,e.snapshotNode));else if(t==="child_changed"&&a==="child_changed")this.changeMap.set(s,Js(s,e.snapshotNode,o.oldSnap));else throw Ui("Illegal combination of changes: "+e+" occurred after "+o)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FC{getCompleteChild(e){return null}getChildAfterChild(e,t,s){return null}}const G_=new FC;class Wd{constructor(e,t,s=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=s}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new ar(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Hd(this.writes_,e,s)}}getChildAfterChild(e,t,s){const o=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:jr(this.viewCache_),a=MC(this.writes_,o,t,1,s,e);return a.length===0?null:a[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jC(r){return{filter:r}}function zC(r,e){z(e.eventCache.getNode().isIndexed(r.filter.getIndex()),"Event snap not indexed"),z(e.serverCache.getNode().isIndexed(r.filter.getIndex()),"Server snap not indexed")}function BC(r,e,t,s,o){const a=new UC;let c,f;if(t.type===Zt.OVERWRITE){const g=t;g.source.fromUser?c=ld(r,e,g.path,g.snap,s,o,a):(z(g.source.fromServer,"Unknown source."),f=g.source.tagged||e.serverCache.isFiltered()&&!he(g.path),c=Xl(r,e,g.path,g.snap,s,o,f,a))}else if(t.type===Zt.MERGE){const g=t;g.source.fromUser?c=WC(r,e,g.path,g.children,s,o,a):(z(g.source.fromServer,"Unknown source."),f=g.source.tagged||e.serverCache.isFiltered(),c=ad(r,e,g.path,g.children,s,o,f,a))}else if(t.type===Zt.ACK_USER_WRITE){const g=t;g.revert?c=GC(r,e,g.path,s,o,a):c=VC(r,e,g.path,g.affectedTree,s,o,a)}else if(t.type===Zt.LISTEN_COMPLETE)c=$C(r,e,t.path,s,a);else throw Ui("Unknown operation type: "+t.type);const p=a.getChanges();return HC(e,c,p),{viewCache:c,changes:p}}function HC(r,e,t){const s=e.eventCache;if(s.isFullyInitialized()){const o=s.getNode().isLeafNode()||s.getNode().isEmpty(),a=Yl(r);(t.length>0||!r.eventCache.isFullyInitialized()||o&&!s.getNode().equals(a)||!s.getNode().getPriority().equals(a.getPriority()))&&t.push(j_(Yl(e)))}}function K_(r,e,t,s,o,a){const c=e.eventCache;if(Jl(s,t)!=null)return e;{let f,p;if(he(t))if(z(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const g=jr(e),y=g instanceof Z?g:Z.EMPTY_NODE,_=Bd(s,y);f=r.filter.updateFullNode(e.eventCache.getNode(),_,a)}else{const g=Ql(s,jr(e));f=r.filter.updateFullNode(e.eventCache.getNode(),g,a)}else{const g=ce(t);if(g===".priority"){z(lr(t)===1,"Can't have a priority with additional path components");const y=c.getNode();p=e.serverCache.getNode();const _=rg(s,t,y,p);_!=null?f=r.filter.updatePriority(y,_):f=c.getNode()}else{const y=Re(t);let _;if(c.isCompleteForChild(g)){p=e.serverCache.getNode();const w=rg(s,t,c.getNode(),p);w!=null?_=c.getNode().getImmediateChild(g).updateChild(y,w):_=c.getNode().getImmediateChild(g)}else _=Hd(s,g,e.serverCache);_!=null?f=r.filter.updateChild(c.getNode(),g,_,y,o,a):f=c.getNode()}}return Fs(e,f,c.isFullyInitialized()||he(t),r.filter.filtersNodes())}}function Xl(r,e,t,s,o,a,c,f){const p=e.serverCache;let g;const y=c?r.filter:r.filter.getIndexedFilter();if(he(t))g=y.updateFullNode(p.getNode(),s,null);else if(y.filtersNodes()&&!p.isFiltered()){const R=p.getNode().updateChild(t,s);g=y.updateFullNode(p.getNode(),R,null)}else{const R=ce(t);if(!p.isCompleteForPath(t)&&lr(t)>1)return e;const I=Re(t),U=p.getNode().getImmediateChild(R).updateChild(I,s);R===".priority"?g=y.updatePriority(p.getNode(),U):g=y.updateChild(p.getNode(),R,U,I,G_,null)}const _=z_(e,g,p.isFullyInitialized()||he(t),y.filtersNodes()),w=new Wd(o,_,a);return K_(r,_,t,o,w,f)}function ld(r,e,t,s,o,a,c){const f=e.eventCache;let p,g;const y=new Wd(o,e,a);if(he(t))g=r.filter.updateFullNode(e.eventCache.getNode(),s,c),p=Fs(e,g,!0,r.filter.filtersNodes());else{const _=ce(t);if(_===".priority")g=r.filter.updatePriority(e.eventCache.getNode(),s),p=Fs(e,g,f.isFullyInitialized(),f.isFiltered());else{const w=Re(t),R=f.getNode().getImmediateChild(_);let I;if(he(w))I=s;else{const O=y.getCompleteChild(_);O!=null?Od(w)===".priority"&&O.getChild(O_(w)).isEmpty()?I=O:I=O.updateChild(w,s):I=Z.EMPTY_NODE}if(R.equals(I))p=e;else{const O=r.filter.updateChild(f.getNode(),_,I,w,y,c);p=Fs(e,O,f.isFullyInitialized(),r.filter.filtersNodes())}}}return p}function ig(r,e){return r.eventCache.isCompleteForChild(e)}function WC(r,e,t,s,o,a,c){let f=e;return s.foreach((p,g)=>{const y=$e(t,p);ig(e,ce(y))&&(f=ld(r,f,y,g,o,a,c))}),s.foreach((p,g)=>{const y=$e(t,p);ig(e,ce(y))||(f=ld(r,f,y,g,o,a,c))}),f}function sg(r,e,t){return t.foreach((s,o)=>{e=e.updateChild(s,o)}),e}function ad(r,e,t,s,o,a,c,f){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let p=e,g;he(t)?g=s:g=new Oe(null).setTree(t,s);const y=e.serverCache.getNode();return g.children.inorderTraversal((_,w)=>{if(y.hasChild(_)){const R=e.serverCache.getNode().getImmediateChild(_),I=sg(r,R,w);p=Xl(r,p,new Ie(_),I,o,a,c,f)}}),g.children.inorderTraversal((_,w)=>{const R=!e.serverCache.isCompleteForChild(_)&&w.value===null;if(!y.hasChild(_)&&!R){const I=e.serverCache.getNode().getImmediateChild(_),O=sg(r,I,w);p=Xl(r,p,new Ie(_),O,o,a,c,f)}}),p}function VC(r,e,t,s,o,a,c){if(Jl(o,t)!=null)return e;const f=e.serverCache.isFiltered(),p=e.serverCache;if(s.value!=null){if(he(t)&&p.isFullyInitialized()||p.isCompleteForPath(t))return Xl(r,e,t,p.getNode().getChild(t),o,a,f,c);if(he(t)){let g=new Oe(null);return p.getNode().forEachChild(Ci,(y,_)=>{g=g.set(new Ie(y),_)}),ad(r,e,t,g,o,a,f,c)}else return e}else{let g=new Oe(null);return s.foreach((y,_)=>{const w=$e(t,y);p.isCompleteForPath(w)&&(g=g.set(y,p.getNode().getChild(w)))}),ad(r,e,t,g,o,a,f,c)}}function $C(r,e,t,s,o){const a=e.serverCache,c=z_(e,a.getNode(),a.isFullyInitialized()||he(t),a.isFiltered());return K_(r,c,t,s,G_,o)}function GC(r,e,t,s,o,a){let c;if(Jl(s,t)!=null)return e;{const f=new Wd(s,e,o),p=e.eventCache.getNode();let g;if(he(t)||ce(t)===".priority"){let y;if(e.serverCache.isFullyInitialized())y=Ql(s,jr(e));else{const _=e.serverCache.getNode();z(_ instanceof Z,"serverChildren would be complete if leaf node"),y=Bd(s,_)}y=y,g=r.filter.updateFullNode(p,y,a)}else{const y=ce(t);let _=Hd(s,y,e.serverCache);_==null&&e.serverCache.isCompleteForChild(y)&&(_=p.getImmediateChild(y)),_!=null?g=r.filter.updateChild(p,y,_,Re(t),f,a):e.eventCache.getNode().hasChild(y)?g=r.filter.updateChild(p,y,Z.EMPTY_NODE,Re(t),f,a):g=p,g.isEmpty()&&e.serverCache.isFullyInitialized()&&(c=Ql(s,jr(e)),c.isLeafNode()&&(g=r.filter.updateFullNode(g,c,a)))}return c=e.serverCache.isFullyInitialized()||Jl(s,we())!=null,Fs(e,g,c,r.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KC{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,o=new Md(s.getIndex()),a=dC(s);this.processor_=jC(a);const c=t.serverCache,f=t.eventCache,p=o.updateFullNode(Z.EMPTY_NODE,c.getNode(),null),g=a.updateFullNode(Z.EMPTY_NODE,f.getNode(),null),y=new ar(p,c.isFullyInitialized(),o.filtersNodes()),_=new ar(g,f.isFullyInitialized(),a.filtersNodes());this.viewCache_=pa(_,y),this.eventGenerator_=new yC(this.query_)}get query(){return this.query_}}function qC(r){return r.viewCache_.serverCache.getNode()}function YC(r){return Yl(r.viewCache_)}function QC(r,e){const t=jr(r.viewCache_);return t&&(r.query._queryParams.loadsAllData()||!he(e)&&!t.getImmediateChild(ce(e)).isEmpty())?t.getChild(e):null}function og(r){return r.eventRegistrations_.length===0}function JC(r,e){r.eventRegistrations_.push(e)}function lg(r,e,t){const s=[];if(t){z(e==null,"A cancel should cancel all event registrations.");const o=r.query._path;r.eventRegistrations_.forEach(a=>{const c=a.createCancelEvent(t,o);c&&s.push(c)})}if(e){let o=[];for(let a=0;a<r.eventRegistrations_.length;++a){const c=r.eventRegistrations_[a];if(!c.matches(e))o.push(c);else if(e.hasAnyCallback()){o=o.concat(r.eventRegistrations_.slice(a+1));break}}r.eventRegistrations_=o}else r.eventRegistrations_=[];return s}function ag(r,e,t,s){e.type===Zt.MERGE&&e.source.queryId!==null&&(z(jr(r.viewCache_),"We should always have a full cache before handling merges"),z(Yl(r.viewCache_),"Missing event cache, even though we have a server cache"));const o=r.viewCache_,a=BC(r.processor_,o,e,t,s);return zC(r.processor_,a.viewCache),z(a.viewCache.serverCache.isFullyInitialized()||!o.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),r.viewCache_=a.viewCache,q_(r,a.changes,a.viewCache.eventCache.getNode(),null)}function XC(r,e){const t=r.viewCache_.eventCache,s=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(ze,(a,c)=>{s.push(xi(a,c))}),t.isFullyInitialized()&&s.push(j_(t.getNode())),q_(r,s,t.getNode(),e)}function q_(r,e,t,s){const o=s?[s]:r.eventRegistrations_;return vC(r.eventGenerator_,e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Zl;class Y_{constructor(){this.views=new Map}}function ZC(r){z(!Zl,"__referenceConstructor has already been defined"),Zl=r}function eI(){return z(Zl,"Reference.ts has not been loaded"),Zl}function tI(r){return r.views.size===0}function Vd(r,e,t,s){const o=e.source.queryId;if(o!==null){const a=r.views.get(o);return z(a!=null,"SyncTree gave us an op for an invalid query."),ag(a,e,t,s)}else{let a=[];for(const c of r.views.values())a=a.concat(ag(c,e,t,s));return a}}function Q_(r,e,t,s,o){const a=e._queryIdentifier,c=r.views.get(a);if(!c){let f=Ql(t,o?s:null),p=!1;f?p=!0:s instanceof Z?(f=Bd(t,s),p=!1):(f=Z.EMPTY_NODE,p=!1);const g=pa(new ar(f,p,!1),new ar(s,o,!1));return new KC(e,g)}return c}function nI(r,e,t,s,o,a){const c=Q_(r,e,s,o,a);return r.views.has(e._queryIdentifier)||r.views.set(e._queryIdentifier,c),JC(c,t),XC(c,t)}function rI(r,e,t,s){const o=e._queryIdentifier,a=[];let c=[];const f=ur(r);if(o==="default")for(const[p,g]of r.views.entries())c=c.concat(lg(g,t,s)),og(g)&&(r.views.delete(p),g.query._queryParams.loadsAllData()||a.push(g.query));else{const p=r.views.get(o);p&&(c=c.concat(lg(p,t,s)),og(p)&&(r.views.delete(o),p.query._queryParams.loadsAllData()||a.push(p.query)))}return f&&!ur(r)&&a.push(new(eI())(e._repo,e._path)),{removed:a,events:c}}function J_(r){const e=[];for(const t of r.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function ir(r,e){let t=null;for(const s of r.views.values())t=t||QC(s,e);return t}function X_(r,e){if(e._queryParams.loadsAllData())return ga(r);{const s=e._queryIdentifier;return r.views.get(s)}}function Z_(r,e){return X_(r,e)!=null}function ur(r){return ga(r)!=null}function ga(r){for(const e of r.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ea;function iI(r){z(!ea,"__referenceConstructor has already been defined"),ea=r}function sI(){return z(ea,"Reference.ts has not been loaded"),ea}let oI=1;class ug{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Oe(null),this.pendingWriteTree_=DC(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function $d(r,e,t,s,o){return CC(r.pendingWriteTree_,e,t,s,o),o?Hi(r,new Fr(Fd(),e,t)):[]}function lI(r,e,t,s){IC(r.pendingWriteTree_,e,t,s);const o=Oe.fromObject(t);return Hi(r,new Ai(Fd(),e,o))}function er(r,e,t=!1){const s=kC(r.pendingWriteTree_,e);if(TC(r.pendingWriteTree_,e)){let a=new Oe(null);return s.snap!=null?a=a.set(we(),!0):st(s.children,c=>{a=a.set(new Ie(c),!0)}),Hi(r,new ql(s.path,a,t))}else return[]}function lo(r,e,t){return Hi(r,new Fr(jd(),e,t))}function aI(r,e,t){const s=Oe.fromObject(t);return Hi(r,new Ai(jd(),e,s))}function uI(r,e){return Hi(r,new Zs(jd(),e))}function cI(r,e,t){const s=Gd(r,t);if(s){const o=Kd(s),a=o.path,c=o.queryId,f=mt(a,e),p=new Zs(zd(c),f);return qd(r,a,p)}else return[]}function ta(r,e,t,s,o=!1){const a=e._path,c=r.syncPointTree_.get(a);let f=[];if(c&&(e._queryIdentifier==="default"||Z_(c,e))){const p=rI(c,e,t,s);tI(c)&&(r.syncPointTree_=r.syncPointTree_.remove(a));const g=p.removed;if(f=p.events,!o){const y=g.findIndex(w=>w._queryParams.loadsAllData())!==-1,_=r.syncPointTree_.findOnPath(a,(w,R)=>ur(R));if(y&&!_){const w=r.syncPointTree_.subtree(a);if(!w.isEmpty()){const R=fI(w);for(let I=0;I<R.length;++I){const O=R[I],U=O.query,B=ry(r,O);r.listenProvider_.startListening(zs(U),eo(r,U),B.hashFn,B.onComplete)}}}!_&&g.length>0&&!s&&(y?r.listenProvider_.stopListening(zs(e),null):g.forEach(w=>{const R=r.queryToTagMap.get(ya(w));r.listenProvider_.stopListening(zs(w),R)}))}pI(r,g)}return f}function ey(r,e,t,s){const o=Gd(r,s);if(o!=null){const a=Kd(o),c=a.path,f=a.queryId,p=mt(c,e),g=new Fr(zd(f),p,t);return qd(r,c,g)}else return[]}function dI(r,e,t,s){const o=Gd(r,s);if(o){const a=Kd(o),c=a.path,f=a.queryId,p=mt(c,e),g=Oe.fromObject(t),y=new Ai(zd(f),p,g);return qd(r,c,y)}else return[]}function ud(r,e,t,s=!1){const o=e._path;let a=null,c=!1;r.syncPointTree_.foreachOnPath(o,(w,R)=>{const I=mt(w,o);a=a||ir(R,I),c=c||ur(R)});let f=r.syncPointTree_.get(o);f?(c=c||ur(f),a=a||ir(f,we())):(f=new Y_,r.syncPointTree_=r.syncPointTree_.set(o,f));let p;a!=null?p=!0:(p=!1,a=Z.EMPTY_NODE,r.syncPointTree_.subtree(o).foreachChild((R,I)=>{const O=ir(I,we());O&&(a=a.updateImmediateChild(R,O))}));const g=Z_(f,e);if(!g&&!e._queryParams.loadsAllData()){const w=ya(e);z(!r.queryToTagMap.has(w),"View does not exist, but we have a tag");const R=mI();r.queryToTagMap.set(w,R),r.tagToQueryMap.set(R,w)}const y=ma(r.pendingWriteTree_,o);let _=nI(f,e,t,y,a,p);if(!g&&!c&&!s){const w=X_(f,e);_=_.concat(gI(r,e,w))}return _}function _a(r,e,t){const o=r.pendingWriteTree_,a=r.syncPointTree_.findOnPath(e,(c,f)=>{const p=mt(c,e),g=ir(f,p);if(g)return g});return W_(o,e,a,t,!0)}function hI(r,e){const t=e._path;let s=null;r.syncPointTree_.foreachOnPath(t,(g,y)=>{const _=mt(g,t);s=s||ir(y,_)});let o=r.syncPointTree_.get(t);o?s=s||ir(o,we()):(o=new Y_,r.syncPointTree_=r.syncPointTree_.set(t,o));const a=s!=null,c=a?new ar(s,!0,!1):null,f=ma(r.pendingWriteTree_,e._path),p=Q_(o,e,f,a?c.getNode():Z.EMPTY_NODE,a);return YC(p)}function Hi(r,e){return ty(e,r.syncPointTree_,null,ma(r.pendingWriteTree_,we()))}function ty(r,e,t,s){if(he(r.path))return ny(r,e,t,s);{const o=e.get(we());t==null&&o!=null&&(t=ir(o,we()));let a=[];const c=ce(r.path),f=r.operationForChild(c),p=e.children.get(c);if(p&&f){const g=t?t.getImmediateChild(c):null,y=V_(s,c);a=a.concat(ty(f,p,g,y))}return o&&(a=a.concat(Vd(o,r,s,t))),a}}function ny(r,e,t,s){const o=e.get(we());t==null&&o!=null&&(t=ir(o,we()));let a=[];return e.children.inorderTraversal((c,f)=>{const p=t?t.getImmediateChild(c):null,g=V_(s,c),y=r.operationForChild(c);y&&(a=a.concat(ny(y,f,p,g)))}),o&&(a=a.concat(Vd(o,r,s,t))),a}function ry(r,e){const t=e.query,s=eo(r,t);return{hashFn:()=>(qC(e)||Z.EMPTY_NODE).hash(),onComplete:o=>{if(o==="ok")return s?cI(r,t._path,s):uI(r,t._path);{const a=_I(o,t);return ta(r,t,null,a)}}}}function eo(r,e){const t=ya(e);return r.queryToTagMap.get(t)}function ya(r){return r._path.toString()+"$"+r._queryIdentifier}function Gd(r,e){return r.tagToQueryMap.get(e)}function Kd(r){const e=r.indexOf("$");return z(e!==-1&&e<r.length-1,"Bad queryKey."),{queryId:r.substr(e+1),path:new Ie(r.substr(0,e))}}function qd(r,e,t){const s=r.syncPointTree_.get(e);z(s,"Missing sync point for query tag that we're tracking");const o=ma(r.pendingWriteTree_,e);return Vd(s,t,o,null)}function fI(r){return r.fold((e,t,s)=>{if(t&&ur(t))return[ga(t)];{let o=[];return t&&(o=J_(t)),st(s,(a,c)=>{o=o.concat(c)}),o}})}function zs(r){return r._queryParams.loadsAllData()&&!r._queryParams.isDefault()?new(sI())(r._repo,r._path):r}function pI(r,e){for(let t=0;t<e.length;++t){const s=e[t];if(!s._queryParams.loadsAllData()){const o=ya(s),a=r.queryToTagMap.get(o);r.queryToTagMap.delete(o),r.tagToQueryMap.delete(a)}}}function mI(){return oI++}function gI(r,e,t){const s=e._path,o=eo(r,e),a=ry(r,t),c=r.listenProvider_.startListening(zs(e),o,a.hashFn,a.onComplete),f=r.syncPointTree_.subtree(s);if(o)z(!ur(f.value),"If we're adding a query, it shouldn't be shadowed");else{const p=f.fold((g,y,_)=>{if(!he(g)&&y&&ur(y))return[ga(y).query];{let w=[];return y&&(w=w.concat(J_(y).map(R=>R.query))),st(_,(R,I)=>{w=w.concat(I)}),w}});for(let g=0;g<p.length;++g){const y=p[g];r.listenProvider_.stopListening(zs(y),eo(r,y))}}return c}function _I(r,e){let t="Unknown Error";r==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":r==="permission_denied"?t="Client doesn't have permission to access the desired data.":r==="unavailable"&&(t="The service is unavailable");const s=new Error(r+" at "+e._path.toString()+": "+t);return s.code=r.toUpperCase(),s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yd{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new Yd(t)}node(){return this.node_}}class Qd{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=$e(this.path_,e);return new Qd(this.syncTree_,t)}node(){return _a(this.syncTree_,this.path_)}}const yI=function(r){return r=r||{},r.timestamp=r.timestamp||new Date().getTime(),r},cg=function(r,e,t){if(!r||typeof r!="object")return r;if(z(".sv"in r,"Unexpected leaf node or priority contents"),typeof r[".sv"]=="string")return vI(r[".sv"],e,t);if(typeof r[".sv"]=="object")return wI(r[".sv"],e);z(!1,"Unexpected server value: "+JSON.stringify(r,null,2))},vI=function(r,e,t){switch(r){case"timestamp":return t.timestamp;default:z(!1,"Unexpected server value: "+r)}},wI=function(r,e,t){r.hasOwnProperty("increment")||z(!1,"Unexpected server value: "+JSON.stringify(r,null,2));const s=r.increment;typeof s!="number"&&z(!1,"Unexpected increment value: "+s);const o=e.node();if(z(o!==null&&typeof o<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!o.isLeafNode())return s;const c=o.getValue();return typeof c!="number"?s:c+s},iy=function(r,e,t,s){return Xd(e,new Qd(t,r),s)},Jd=function(r,e,t){return Xd(r,new Yd(e),t)};function Xd(r,e,t){const s=r.getPriority().val(),o=cg(s,e.getImmediateChild(".priority"),t);let a;if(r.isLeafNode()){const c=r,f=cg(c.getValue(),e,t);return f!==c.getValue()||o!==c.getPriority().val()?new nt(f,Ve(o)):r}else{const c=r;return a=c,o!==c.getPriority().val()&&(a=a.updatePriority(new nt(o))),c.forEachChild(ze,(f,p)=>{const g=Xd(p,e.getImmediateChild(f),t);g!==p&&(a=a.updateImmediateChild(f,g))}),a}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zd{constructor(e="",t=null,s={children:{},childCount:0}){this.name=e,this.parent=t,this.node=s}}function va(r,e){let t=e instanceof Ie?e:new Ie(e),s=r,o=ce(t);for(;o!==null;){const a=br(s.node.children,o)||{children:{},childCount:0};s=new Zd(o,s,a),t=Re(t),o=ce(t)}return s}function Gr(r){return r.node.value}function eh(r,e){r.node.value=e,cd(r)}function sy(r){return r.node.childCount>0}function EI(r){return Gr(r)===void 0&&!sy(r)}function wa(r,e){st(r.node.children,(t,s)=>{e(new Zd(t,r,s))})}function oy(r,e,t,s){t&&e(r),wa(r,o=>{oy(o,e,!0)})}function SI(r,e,t){let s=r.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function ao(r){return new Ie(r.parent===null?r.name:ao(r.parent)+"/"+r.name)}function cd(r){r.parent!==null&&CI(r.parent,r.name,r)}function CI(r,e,t){const s=EI(t),o=rn(r.node.children,e);s&&o?(delete r.node.children[e],r.node.childCount--,cd(r)):!s&&!o&&(r.node.children[e]=t.node,r.node.childCount++,cd(r))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const II=/[\[\].#$\/\u0000-\u001F\u007F]/,kI=/[\[\].#$\u0000-\u001F\u007F]/,zc=10*1024*1024,th=function(r){return typeof r=="string"&&r.length!==0&&!II.test(r)},ly=function(r){return typeof r=="string"&&r.length!==0&&!kI.test(r)},TI=function(r){return r&&(r=r.replace(/^\/*\.info(\/|$)/,"/")),ly(r)},nh=function(r){return r===null||typeof r=="string"||typeof r=="number"&&!ha(r)||r&&typeof r=="object"&&rn(r,".sv")},dd=function(r,e,t,s){uo(Ni(r,"value"),e,t)},uo=function(r,e,t){const s=t instanceof Ie?new WS(t,r):t;if(e===void 0)throw new Error(r+"contains undefined "+Rr(s));if(typeof e=="function")throw new Error(r+"contains a function "+Rr(s)+" with contents = "+e.toString());if(ha(e))throw new Error(r+"contains "+e.toString()+" "+Rr(s));if(typeof e=="string"&&e.length>zc/3&&da(e)>zc)throw new Error(r+"contains a string greater than "+zc+" utf8 bytes "+Rr(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let o=!1,a=!1;if(st(e,(c,f)=>{if(c===".value")o=!0;else if(c!==".priority"&&c!==".sv"&&(a=!0,!th(c)))throw new Error(r+" contains an invalid key ("+c+") "+Rr(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);VS(s,c),uo(r,f,s),$S(s)}),o&&a)throw new Error(r+' contains ".value" child '+Rr(s)+" in addition to actual children.")}},NI=function(r,e){let t,s;for(t=0;t<e.length;t++){s=e[t];const a=Ys(s);for(let c=0;c<a.length;c++)if(!(a[c]===".priority"&&c===a.length-1)){if(!th(a[c]))throw new Error(r+"contains an invalid key ("+a[c]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(HS);let o=null;for(t=0;t<e.length;t++){if(s=e[t],o!==null&&zt(o,s))throw new Error(r+"contains a path "+o.toString()+" that is ancestor of another path "+s.toString());o=s}},ay=function(r,e,t,s){const o=Ni(r,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(o+" must be an object containing the children to replace.");const a=[];st(e,(c,f)=>{const p=new Ie(c);if(uo(o,f,$e(t,p)),Od(p)===".priority"&&!nh(f))throw new Error(o+"contains an invalid value for '"+p.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");a.push(p)}),NI(o,a)},PI=function(r,e,t){if(ha(e))throw new Error(Ni(r,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!nh(e))throw new Error(Ni(r,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},uy=function(r,e,t,s){if(!ly(t))throw new Error(Ni(r,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},RI=function(r,e,t,s){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),uy(r,e,t)},Ei=function(r,e){if(ce(e)===".info")throw new Error(r+" failed = Can't modify data under /.info/")},xI=function(r,e){const t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!th(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!TI(t))throw new Error(Ni(r,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AI{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Ea(r,e){let t=null;for(let s=0;s<e.length;s++){const o=e[s],a=o.getPath();t!==null&&!Ld(a,t.path)&&(r.eventLists_.push(t),t=null),t===null&&(t={events:[],path:a}),t.events.push(o)}t&&r.eventLists_.push(t)}function cy(r,e,t){Ea(r,t),dy(r,s=>Ld(s,e))}function At(r,e,t){Ea(r,t),dy(r,s=>zt(s,e)||zt(e,s))}function dy(r,e){r.recursionDepth_++;let t=!0;for(let s=0;s<r.eventLists_.length;s++){const o=r.eventLists_[s];if(o){const a=o.path;e(a)?(OI(r.eventLists_[s]),r.eventLists_[s]=null):t=!1}}t&&(r.eventLists_=[]),r.recursionDepth_--}function OI(r){for(let e=0;e<r.events.length;e++){const t=r.events[e];if(t!==null){r.events[e]=null;const s=t.getEventRunner();Ms&&it("event: "+t.toString()),zi(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LI="repo_interrupt",bI=25;class DI{constructor(e,t,s,o){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=s,this.appCheckProvider_=o,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new AI,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Kl(),this.transactionQueueTree_=new Zd,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function MI(r,e,t){if(r.stats_=xd(r.repoInfo_),r.forceRestClient_||fS())r.server_=new Gl(r.repoInfo_,(s,o,a,c)=>{dg(r,s,o,a,c)},r.authTokenProvider_,r.appCheckProvider_),setTimeout(()=>hg(r,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Xe(t)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}r.persistentConnection_=new Nn(r.repoInfo_,e,(s,o,a,c)=>{dg(r,s,o,a,c)},s=>{hg(r,s)},s=>{FI(r,s)},r.authTokenProvider_,r.appCheckProvider_,t),r.server_=r.persistentConnection_}r.authTokenProvider_.addTokenChangeListener(s=>{r.server_.refreshAuthToken(s)}),r.appCheckProvider_.addTokenChangeListener(s=>{r.server_.refreshAppCheckToken(s.token)}),r.statsReporter_=yS(r.repoInfo_,()=>new _C(r.stats_,r.server_)),r.infoData_=new hC,r.infoSyncTree_=new ug({startListening:(s,o,a,c)=>{let f=[];const p=r.infoData_.getNode(s._path);return p.isEmpty()||(f=lo(r.infoSyncTree_,s._path,p),setTimeout(()=>{c("ok")},0)),f},stopListening:()=>{}}),rh(r,"connected",!1),r.serverSyncTree_=new ug({startListening:(s,o,a,c)=>(r.server_.listen(s,a,o,(f,p)=>{const g=c(f,p);At(r.eventQueue_,s._path,g)}),[]),stopListening:(s,o)=>{r.server_.unlisten(s,o)}})}function UI(r){const t=r.infoData_.getNode(new Ie(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function co(r){return yI({timestamp:UI(r)})}function dg(r,e,t,s,o){r.dataUpdateCount++;const a=new Ie(e);t=r.interceptServerDataCallback_?r.interceptServerDataCallback_(e,t):t;let c=[];if(o)if(s){const p=Hl(t,g=>Ve(g));c=dI(r.serverSyncTree_,a,p,o)}else{const p=Ve(t);c=ey(r.serverSyncTree_,a,p,o)}else if(s){const p=Hl(t,g=>Ve(g));c=aI(r.serverSyncTree_,a,p)}else{const p=Ve(t);c=lo(r.serverSyncTree_,a,p)}let f=a;c.length>0&&(f=Li(r,a)),At(r.eventQueue_,f,c)}function hg(r,e){rh(r,"connected",e),e===!1&&HI(r)}function FI(r,e){st(e,(t,s)=>{rh(r,t,s)})}function rh(r,e,t){const s=new Ie("/.info/"+e),o=Ve(t);r.infoData_.updateSnapshot(s,o);const a=lo(r.infoSyncTree_,s,o);At(r.eventQueue_,s,a)}function Sa(r){return r.nextWriteId_++}function jI(r,e,t){const s=hI(r.serverSyncTree_,e);return s!=null?Promise.resolve(s):r.server_.get(e).then(o=>{const a=Ve(o).withIndex(e._queryParams.getIndex());ud(r.serverSyncTree_,e,t,!0);let c;if(e._queryParams.loadsAllData())c=lo(r.serverSyncTree_,e._path,a);else{const f=eo(r.serverSyncTree_,e);c=ey(r.serverSyncTree_,e._path,a,f)}return At(r.eventQueue_,e._path,c),ta(r.serverSyncTree_,e,t,null,!0),a},o=>(Wi(r,"get for query "+Xe(e)+" failed: "+o),Promise.reject(new Error(o))))}function zI(r,e,t,s,o){Wi(r,"set",{path:e.toString(),value:t,priority:s});const a=co(r),c=Ve(t,s),f=_a(r.serverSyncTree_,e),p=Jd(c,f,a),g=Sa(r),y=$d(r.serverSyncTree_,e,p,g,!0);Ea(r.eventQueue_,y),r.server_.put(e.toString(),c.val(!0),(w,R)=>{const I=w==="ok";I||gt("set at "+e+" failed: "+w);const O=er(r.serverSyncTree_,g,!I);At(r.eventQueue_,e,O),cr(r,o,w,R)});const _=sh(r,e);Li(r,_),At(r.eventQueue_,_,[])}function BI(r,e,t,s){Wi(r,"update",{path:e.toString(),value:t});let o=!0;const a=co(r),c={};if(st(t,(f,p)=>{o=!1,c[f]=iy($e(e,f),Ve(p),r.serverSyncTree_,a)}),o)it("update() called with empty data.  Don't do anything."),cr(r,s,"ok",void 0);else{const f=Sa(r),p=lI(r.serverSyncTree_,e,c,f);Ea(r.eventQueue_,p),r.server_.merge(e.toString(),t,(g,y)=>{const _=g==="ok";_||gt("update at "+e+" failed: "+g);const w=er(r.serverSyncTree_,f,!_),R=w.length>0?Li(r,e):e;At(r.eventQueue_,R,w),cr(r,s,g,y)}),st(t,g=>{const y=sh(r,$e(e,g));Li(r,y)}),At(r.eventQueue_,e,[])}}function HI(r){Wi(r,"onDisconnectEvents");const e=co(r),t=Kl();rd(r.onDisconnect_,we(),(o,a)=>{const c=iy(o,a,r.serverSyncTree_,e);Bi(t,o,c)});let s=[];rd(t,we(),(o,a)=>{s=s.concat(lo(r.serverSyncTree_,o,a));const c=sh(r,o);Li(r,c)}),r.onDisconnect_=Kl(),At(r.eventQueue_,we(),s)}function WI(r,e,t){r.server_.onDisconnectCancel(e.toString(),(s,o)=>{s==="ok"&&nd(r.onDisconnect_,e),cr(r,t,s,o)})}function fg(r,e,t,s){const o=Ve(t);r.server_.onDisconnectPut(e.toString(),o.val(!0),(a,c)=>{a==="ok"&&Bi(r.onDisconnect_,e,o),cr(r,s,a,c)})}function VI(r,e,t,s,o){const a=Ve(t,s);r.server_.onDisconnectPut(e.toString(),a.val(!0),(c,f)=>{c==="ok"&&Bi(r.onDisconnect_,e,a),cr(r,o,c,f)})}function $I(r,e,t,s){if(Bl(t)){it("onDisconnect().update() called with empty data.  Don't do anything."),cr(r,s,"ok",void 0);return}r.server_.onDisconnectMerge(e.toString(),t,(o,a)=>{o==="ok"&&st(t,(c,f)=>{const p=Ve(f);Bi(r.onDisconnect_,$e(e,c),p)}),cr(r,s,o,a)})}function GI(r,e,t){let s;ce(e._path)===".info"?s=ud(r.infoSyncTree_,e,t):s=ud(r.serverSyncTree_,e,t),cy(r.eventQueue_,e._path,s)}function pg(r,e,t){let s;ce(e._path)===".info"?s=ta(r.infoSyncTree_,e,t):s=ta(r.serverSyncTree_,e,t),cy(r.eventQueue_,e._path,s)}function KI(r){r.persistentConnection_&&r.persistentConnection_.interrupt(LI)}function Wi(r,...e){let t="";r.persistentConnection_&&(t=r.persistentConnection_.id+":"),it(t,...e)}function cr(r,e,t,s){e&&zi(()=>{if(t==="ok")e(null);else{const o=(t||"error").toUpperCase();let a=o;s&&(a+=": "+s);const c=new Error(a);c.code=o,e(c)}})}function qI(r,e,t,s,o,a){Wi(r,"transaction on "+e);const c={path:e,update:t,onComplete:s,status:null,order:c_(),applyLocally:a,retryCount:0,unwatcher:o,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},f=ih(r,e,void 0);c.currentInputSnapshot=f;const p=c.update(f.val());if(p===void 0)c.unwatcher(),c.currentOutputSnapshotRaw=null,c.currentOutputSnapshotResolved=null,c.onComplete&&c.onComplete(null,!1,c.currentInputSnapshot);else{uo("transaction failed: Data returned ",p,c.path),c.status=0;const g=va(r.transactionQueueTree_,e),y=Gr(g)||[];y.push(c),eh(g,y);let _;typeof p=="object"&&p!==null&&rn(p,".priority")?(_=br(p,".priority"),z(nh(_),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):_=(_a(r.serverSyncTree_,e)||Z.EMPTY_NODE).getPriority().val();const w=co(r),R=Ve(p,_),I=Jd(R,f,w);c.currentOutputSnapshotRaw=R,c.currentOutputSnapshotResolved=I,c.currentWriteId=Sa(r);const O=$d(r.serverSyncTree_,e,I,c.currentWriteId,c.applyLocally);At(r.eventQueue_,e,O),Ca(r,r.transactionQueueTree_)}}function ih(r,e,t){return _a(r.serverSyncTree_,e,t)||Z.EMPTY_NODE}function Ca(r,e=r.transactionQueueTree_){if(e||Ia(r,e),Gr(e)){const t=fy(r,e);z(t.length>0,"Sending zero length transaction queue"),t.every(o=>o.status===0)&&YI(r,ao(e),t)}else sy(e)&&wa(e,t=>{Ca(r,t)})}function YI(r,e,t){const s=t.map(g=>g.currentWriteId),o=ih(r,e,s);let a=o;const c=o.hash();for(let g=0;g<t.length;g++){const y=t[g];z(y.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),y.status=1,y.retryCount++;const _=mt(e,y.path);a=a.updateChild(_,y.currentOutputSnapshotRaw)}const f=a.val(!0),p=e;r.server_.put(p.toString(),f,g=>{Wi(r,"transaction put response",{path:p.toString(),status:g});let y=[];if(g==="ok"){const _=[];for(let w=0;w<t.length;w++)t[w].status=2,y=y.concat(er(r.serverSyncTree_,t[w].currentWriteId)),t[w].onComplete&&_.push(()=>t[w].onComplete(null,!0,t[w].currentOutputSnapshotResolved)),t[w].unwatcher();Ia(r,va(r.transactionQueueTree_,e)),Ca(r,r.transactionQueueTree_),At(r.eventQueue_,e,y);for(let w=0;w<_.length;w++)zi(_[w])}else{if(g==="datastale")for(let _=0;_<t.length;_++)t[_].status===3?t[_].status=4:t[_].status=0;else{gt("transaction at "+p.toString()+" failed: "+g);for(let _=0;_<t.length;_++)t[_].status=4,t[_].abortReason=g}Li(r,e)}},c)}function Li(r,e){const t=hy(r,e),s=ao(t),o=fy(r,t);return QI(r,o,s),s}function QI(r,e,t){if(e.length===0)return;const s=[];let o=[];const c=e.filter(f=>f.status===0).map(f=>f.currentWriteId);for(let f=0;f<e.length;f++){const p=e[f],g=mt(t,p.path);let y=!1,_;if(z(g!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),p.status===4)y=!0,_=p.abortReason,o=o.concat(er(r.serverSyncTree_,p.currentWriteId,!0));else if(p.status===0)if(p.retryCount>=bI)y=!0,_="maxretry",o=o.concat(er(r.serverSyncTree_,p.currentWriteId,!0));else{const w=ih(r,p.path,c);p.currentInputSnapshot=w;const R=e[f].update(w.val());if(R!==void 0){uo("transaction failed: Data returned ",R,p.path);let I=Ve(R);typeof R=="object"&&R!=null&&rn(R,".priority")||(I=I.updatePriority(w.getPriority()));const U=p.currentWriteId,B=co(r),Y=Jd(I,w,B);p.currentOutputSnapshotRaw=I,p.currentOutputSnapshotResolved=Y,p.currentWriteId=Sa(r),c.splice(c.indexOf(U),1),o=o.concat($d(r.serverSyncTree_,p.path,Y,p.currentWriteId,p.applyLocally)),o=o.concat(er(r.serverSyncTree_,U,!0))}else y=!0,_="nodata",o=o.concat(er(r.serverSyncTree_,p.currentWriteId,!0))}At(r.eventQueue_,t,o),o=[],y&&(e[f].status=2,(function(w){setTimeout(w,Math.floor(0))})(e[f].unwatcher),e[f].onComplete&&(_==="nodata"?s.push(()=>e[f].onComplete(null,!1,e[f].currentInputSnapshot)):s.push(()=>e[f].onComplete(new Error(_),!1,null))))}Ia(r,r.transactionQueueTree_);for(let f=0;f<s.length;f++)zi(s[f]);Ca(r,r.transactionQueueTree_)}function hy(r,e){let t,s=r.transactionQueueTree_;for(t=ce(e);t!==null&&Gr(s)===void 0;)s=va(s,t),e=Re(e),t=ce(e);return s}function fy(r,e){const t=[];return py(r,e,t),t.sort((s,o)=>s.order-o.order),t}function py(r,e,t){const s=Gr(e);if(s)for(let o=0;o<s.length;o++)t.push(s[o]);wa(e,o=>{py(r,o,t)})}function Ia(r,e){const t=Gr(e);if(t){let s=0;for(let o=0;o<t.length;o++)t[o].status!==2&&(t[s]=t[o],s++);t.length=s,eh(e,t.length>0?t:void 0)}wa(e,s=>{Ia(r,s)})}function sh(r,e){const t=ao(hy(r,e)),s=va(r.transactionQueueTree_,e);return SI(s,o=>{Bc(r,o)}),Bc(r,s),oy(s,o=>{Bc(r,o)}),t}function Bc(r,e){const t=Gr(e);if(t){const s=[];let o=[],a=-1;for(let c=0;c<t.length;c++)t[c].status===3?(z(a===c-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),a=c):t[c].status===1?(z(a===c-1,"All SENT items should be at beginning of queue."),a=c,t[c].status=3,t[c].abortReason="set"):(z(t[c].status===0,"Unexpected transaction status in abort"),t[c].unwatcher(),o=o.concat(er(r.serverSyncTree_,t[c].currentWriteId,!0)),t[c].onComplete&&s.push(t[c].onComplete.bind(null,new Error("set"),!1,null)));a===-1?eh(e,void 0):t.length=a+1,At(r.eventQueue_,ao(e),o);for(let c=0;c<s.length;c++)zi(s[c])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JI(r){let e="";const t=r.split("/");for(let s=0;s<t.length;s++)if(t[s].length>0){let o=t[s];try{o=decodeURIComponent(o.replace(/\+/g," "))}catch{}e+="/"+o}return e}function XI(r){const e={};r.charAt(0)==="?"&&(r=r.substring(1));for(const t of r.split("&")){if(t.length===0)continue;const s=t.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):gt(`Invalid query segment '${t}' in query '${r}'`)}return e}const mg=function(r,e){const t=ZI(r),s=t.namespace;t.domain==="firebase.com"&&Pn(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&t.domain!=="localhost"&&Pn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||sS();const o=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new C_(t.host,t.secure,s,o,e,"",s!==t.subdomain),path:new Ie(t.pathString)}},ZI=function(r){let e="",t="",s="",o="",a="",c=!0,f="https",p=443;if(typeof r=="string"){let g=r.indexOf("//");g>=0&&(f=r.substring(0,g-1),r=r.substring(g+2));let y=r.indexOf("/");y===-1&&(y=r.length);let _=r.indexOf("?");_===-1&&(_=r.length),e=r.substring(0,Math.min(y,_)),y<_&&(o=JI(r.substring(y,_)));const w=XI(r.substring(Math.min(r.length,_)));g=e.indexOf(":"),g>=0?(c=f==="https"||f==="wss",p=parseInt(e.substring(g+1),10)):g=e.length;const R=e.slice(0,g);if(R.toLowerCase()==="localhost")t="localhost";else if(R.split(".").length<=2)t=R;else{const I=e.indexOf(".");s=e.substring(0,I).toLowerCase(),t=e.substring(I+1),a=s}"ns"in w&&(a=w.ns)}return{host:e,port:p,domain:t,subdomain:s,secure:c,scheme:f,pathString:o,namespace:a}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ek{constructor(e,t,s,o){this.eventType=e,this.eventRegistration=t,this.snapshot=s,this.prevName=o}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Xe(this.snapshot.exportVal())}}class tk{constructor(e,t,s){this.eventRegistration=e,this.error=t,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class my{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return z(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nk{constructor(e,t){this._repo=e,this._path=t}cancel(){const e=new Qt;return WI(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){Ei("OnDisconnect.remove",this._path);const e=new Qt;return fg(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Ei("OnDisconnect.set",this._path),dd("OnDisconnect.set",e,this._path);const t=new Qt;return fg(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){Ei("OnDisconnect.setWithPriority",this._path),dd("OnDisconnect.setWithPriority",e,this._path),PI("OnDisconnect.setWithPriority",t);const s=new Qt;return VI(this._repo,this._path,e,t,s.wrapCallback(()=>{})),s.promise}update(e){Ei("OnDisconnect.update",this._path),ay("OnDisconnect.update",e,this._path);const t=new Qt;return $I(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oh{constructor(e,t,s,o){this._repo=e,this._path=t,this._queryParams=s,this._orderByCalled=o}get key(){return he(this._path)?null:Od(this._path)}get ref(){return new pn(this._repo,this._path)}get _queryIdentifier(){const e=Zm(this._queryParams),t=Pd(e);return t==="{}"?"default":t}get _queryObject(){return Zm(this._queryParams)}isEqual(e){if(e=kt(e),!(e instanceof oh))return!1;const t=this._repo===e._repo,s=Ld(this._path,e._path),o=this._queryIdentifier===e._queryIdentifier;return t&&s&&o}toJSON(){return this.toString()}toString(){return this._repo.toString()+BS(this._path)}}class pn extends oh{constructor(e,t){super(e,t,new Ud,!1)}get parent(){const e=O_(this._path);return e===null?null:new pn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class bi{constructor(e,t,s){this._node=e,this.ref=t,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new Ie(e),s=hd(this.ref,e);return new bi(this._node.getChild(t),s,ze)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,o)=>e(new bi(o,hd(this.ref,s),ze)))}hasChild(e){const t=new Ie(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Ne(r,e){return r=kt(r),r._checkNotDeleted("ref"),e!==void 0?hd(r._root,e):r._root}function hd(r,e){return r=kt(r),ce(r._path)===null?RI("child","path",e):uy("child","path",e),new pn(r._repo,$e(r._path,e))}function rk(r){return r=kt(r),new nk(r._repo,r._path)}function sr(r,e){r=kt(r),Ei("set",r._path),dd("set",e,r._path);const t=new Qt;return zI(r._repo,r._path,e,null,t.wrapCallback(()=>{})),t.promise}function lh(r,e){ay("update",e,r._path);const t=new Qt;return BI(r._repo,r._path,e,t.wrapCallback(()=>{})),t.promise}function zr(r){r=kt(r);const e=new my(()=>{}),t=new ka(e);return jI(r._repo,r,t).then(s=>new bi(s,new pn(r._repo,r._path),r._queryParams.getIndex()))}class ka{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){const s=t._queryParams.getIndex();return new ek("value",this,new bi(e.snapshotNode,new pn(t._repo,t._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new tk(this,e,t):null}matches(e){return e instanceof ka?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function ik(r,e,t,s,o){let a;if(typeof s=="object"&&(a=void 0,o=s),typeof s=="function"&&(a=s),o&&o.onlyOnce){const p=t,g=(y,_)=>{pg(r._repo,r,f),p(y,_)};g.userCallback=t.userCallback,g.context=t.context,t=g}const c=new my(t,a||void 0),f=new ka(c);return GI(r._repo,r,f),()=>pg(r._repo,r,f)}function Yt(r,e,t,s){return ik(r,"value",e,t,s)}ZC(pn);iI(pn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sk="FIREBASE_DATABASE_EMULATOR_HOST",fd={};let ok=!1;function lk(r,e,t,s){const o=e.lastIndexOf(":"),a=e.substring(0,o),c=ro(a);r.repoInfo_=new C_(e,c,r.repoInfo_.namespace,r.repoInfo_.webSocketOnly,r.repoInfo_.nodeAdmin,r.repoInfo_.persistenceKey,r.repoInfo_.includeNamespaceInQueryParams,!0,t),s&&(r.authTokenProvider_=s)}function ak(r,e,t,s,o){let a=s||r.options.databaseURL;a===void 0&&(r.options.projectId||Pn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),it("Using default host for project ",r.options.projectId),a=`${r.options.projectId}-default-rtdb.firebaseio.com`);let c=mg(a,o),f=c.repoInfo,p;typeof process<"u"&&Dm&&(p=Dm[sk]),p?(a=`http://${p}?ns=${f.namespace}`,c=mg(a,o),f=c.repoInfo):c.repoInfo.secure;const g=new mS(r.name,r.options,e);xI("Invalid Firebase Database URL",c),he(c.path)||Pn("Database URL must point to the root of a Firebase Database (not including a child path).");const y=ck(f,r,g,new pS(r,t));return new dk(y,r)}function uk(r,e){const t=fd[e];(!t||t[r.key]!==r)&&Pn(`Database ${e}(${r.repoInfo_}) has already been deleted.`),KI(r),delete t[r.key]}function ck(r,e,t,s){let o=fd[e.name];o||(o={},fd[e.name]=o);let a=o[r.toURLString()];return a&&Pn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),a=new DI(r,ok,t,s),o[r.toURLString()]=a,a}class dk{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(MI(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new pn(this._repo,we())),this._rootInternal}_delete(){return this._rootInternal!==null&&(uk(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Pn("Cannot call "+e+" on a deleted database.")}}function gg(r=r_(),e){const t=Nd(r,"database").getImmediate({identifier:e});if(!t._instanceStarted){const s=I0("database");s&&hk(t,...s)}return t}function hk(r,e,t,s={}){r=kt(r),r._checkNotDeleted("useEmulator");const o=`${e}:${t}`,a=r._repoInternal;if(r._instanceStarted){if(o===r._repoInternal.repoInfo_.host&&Dr(s,a.repoInfo_.emulatorOptions))return;Pn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let c;if(a.repoInfo_.nodeAdmin)s.mockUserToken&&Pn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),c=new bl(bl.OWNER);else if(s.mockUserToken){const f=typeof s.mockUserToken=="string"?s.mockUserToken:k0(s.mockUserToken,r.app.options.projectId);c=new bl(f)}ro(e)&&Zg(e),lk(a,o,s,c)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fk(r){eS(ji),Pi(new Mr("database",(e,{instanceIdentifier:t})=>{const s=e.getProvider("app").getImmediate(),o=e.getProvider("auth-internal"),a=e.getProvider("app-check-internal");return ak(s,o,a,t)},"PUBLIC").setMultipleInstances(!0)),nr(Mm,Um,r),nr(Mm,Um,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pk{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function mk(r,e,t){if(r=kt(r),Ei("Reference.transaction",r._path),r.key===".length"||r.key===".keys")throw"Reference.transaction failed: "+r.key+" is a read-only object.";const s=!0,o=new Qt,a=(f,p,g)=>{let y=null;f?o.reject(f):(y=new bi(g,new pn(r._repo,r._path),ze),o.resolve(new pk(p,y)))},c=Yt(r,()=>{});return qI(r._repo,r._path,e,a,c,s),o.promise}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Nn.prototype.simpleListen=function(r,e){this.sendRequest("q",{p:r},e)};Nn.prototype.echo=function(r,e){this.sendRequest("echo",{d:r},e)};fk();var gk="firebase",_k="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nr(gk,_k,"app");function gy(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const yk=gy,_y=new no("auth","Firebase",gy());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const na=new kd("@firebase/auth");function Bs(r,...e){na.logLevel<=Te.WARN&&na.warn(`Auth (${ji}): ${r}`,...e)}function Dl(r,...e){na.logLevel<=Te.ERROR&&na.error(`Auth (${ji}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hr(r,...e){throw ah(r,...e)}function tn(r,...e){return ah(r,...e)}function ra(r,e,t){const s={...yk(),[e]:t};return new no("auth","Firebase",s).create(e,{appName:r.name})}function or(r){return ra(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ah(r,...e){if(typeof r!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=r.name),r._errorFactory.create(t,...s)}return _y.create(r,...e)}function te(r,e,...t){if(!r)throw ah(e,...t)}function kn(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Dl(e),new Error(e)}function Br(r,e){r||kn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pd(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.href)||""}function vk(){return _g()==="http:"||_g()==="https:"}function _g(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wk(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(vk()||N0()||"connection"in navigator)?navigator.onLine:!0}function Ek(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ho{constructor(e,t){this.shortDelay=e,this.longDelay=t,Br(t>e,"Short delay should be less than long delay!"),this.isMobile=Id()||Jg()}get(){return wk()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uh(r,e){Br(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yy{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;kn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;kn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;kn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sk={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ck=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ik=new ho(3e4,6e4),vy=new WeakMap;function kk(r){return r instanceof Rn?vy.get(r):void 0}function Ta(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function Vi(r,e,t,s,o={}){return wy(r,o,async()=>{let a={},c={};s&&(e==="GET"?c=s:a={body:JSON.stringify(s)});const f=Fi({...c,key:r.config.apiKey}).slice(1),p=await r._getAdditionalHeaders();p["Content-Type"]="application/json",r.languageCode&&(p["X-Firebase-Locale"]=r.languageCode);const g={method:e,headers:p,...a};return T0()||(g.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&ro(r.emulatorConfig.host)&&(g.credentials="include"),yy.fetch()(await Sy(r,r.config.apiHost,t,f),g)})}async function wy(r,e,t){r._canInitEmulator=!1;const s={...Sk,...e};try{const o=new Tk(r),a=await Promise.race([t(),o.promise]);o.clearNetworkTimeout();const c=await a.json();if("needConfirmation"in c)throw Al(r,"account-exists-with-different-credential",c);if(a.ok&&!("errorMessage"in c))return c;{const f=a.ok?c.errorMessage:c.error.message,[p,g]=f.split(" : ");let y;if(p==="FEDERATED_USER_ID_ALREADY_LINKED")y=Al(r,"credential-already-in-use",c);else if(p==="EMAIL_EXISTS")y=Al(r,"email-already-in-use",c);else if(p==="USER_DISABLED")y=Al(r,"user-disabled",c);else{const _=s[p]||p.toLowerCase().replace(/[_\s]+/g,"-");y=g?ra(r,_,g):tn(r,_)}throw a.ok||vy.set(y,a.status),y}}catch(o){if(o instanceof Rn)throw o;hr(r,"network-request-failed",{message:String(o)})}}async function Ey(r,e,t,s,o={}){const a=await Vi(r,e,t,s,o);return"mfaPendingCredential"in a&&hr(r,"multi-factor-auth-required",{_serverResponse:a}),a}async function Sy(r,e,t,s){const o=`${e}${t}?${s}`,a=r,c=a.config.emulator?uh(r.config,o):`${r.config.apiScheme}://${o}`;return Ck.includes(t)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(c).toString():c}class Tk{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(tn(this.auth,"network-request-failed")),Ik.get())})}}function Al(r,e,t){const s={appName:r.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const o=tn(r,e,s);return o.customData._tokenResponse=t,o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nk(r,e){return Vi(r,"POST","/v1/accounts:delete",e)}async function ia(r,e){return Vi(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hs(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Pk(r,e=!1){const t=kt(r),s=await t.getIdToken(e),o=ch(s);te(o&&o.exp&&o.auth_time&&o.iat,t.auth,"internal-error");const a=typeof o.firebase=="object"?o.firebase:void 0,c=a==null?void 0:a.sign_in_provider;return{claims:o,token:s,authTime:Hs(Hc(o.auth_time)),issuedAtTime:Hs(Hc(o.iat)),expirationTime:Hs(Hc(o.exp)),signInProvider:c||null,signInSecondFactor:(a==null?void 0:a.sign_in_second_factor)||null}}function Hc(r){return Number(r)*1e3}function ch(r){const[e,t,s]=r.split(".");if(e===void 0||t===void 0||s===void 0)return Dl("JWT malformed, contained fewer than 3 sections"),null;try{const o=zl(t);return o?JSON.parse(o):(Dl("Failed to decode base64 JWT payload"),null)}catch(o){return Dl("Caught error parsing JWT payload as JSON",o==null?void 0:o.toString()),null}}function yg(r){const e=ch(r);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function to(r,e,t=!1){if(t)return e;try{return await e}catch(s){throw dh(s)&&r.auth.currentUser===r&&await r.auth.signOut(),s}}function dh(r){return r instanceof Rn?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rk{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(dh(e))return!1;const t=e==null?void 0:e.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;const s=kk(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class md{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Hs(this.lastLoginAt),this.creationTime=Hs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sa(r){var _;const e=r.auth,t=await r.getIdToken(),s=await to(r,ia(e,{idToken:t}));te(s==null?void 0:s.users.length,e,"internal-error");const o=s.users[0];r._notifyReloadListener(o);const a=(_=o.providerUserInfo)!=null&&_.length?Cy(o.providerUserInfo):[],c=Ak(r.providerData,a),f=r.isAnonymous,p=!(r.email&&o.passwordHash)&&!(c!=null&&c.length),g=f?p:!1,y={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:c,metadata:new md(o.createdAt,o.lastLoginAt),isAnonymous:g};Object.assign(r,y)}async function xk(r){const e=kt(r);await sa(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Ak(r,e){return[...r.filter(s=>!e.some(o=>o.providerId===s.providerId)),...e]}function Cy(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ok(r,e){const t=await wy(r,{},async()=>{const s=Fi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:o,apiKey:a}=r.config,c=await Sy(r,o,"/v1/token",`key=${a}`),f=await r._getAdditionalHeaders();f["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:f,body:s};return r.emulatorConfig&&ro(r.emulatorConfig.host)&&(p.credentials="include"),yy.fetch()(c,p)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Lk(r,e){return Vi(r,"POST","/v2/accounts:revokeToken",Ta(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ii{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):yg(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){te(e.length!==0,"internal-error");const t=yg(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:o,expiresIn:a}=await Ok(e,t);this.updateTokensAndExpiration(s,o,Number(a))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:o,expirationTime:a}=t,c=new Ii;return s&&(te(typeof s=="string","internal-error",{appName:e}),c.refreshToken=s),o&&(te(typeof o=="string","internal-error",{appName:e}),c.accessToken=o),a&&(te(typeof a=="number","internal-error",{appName:e}),c.expirationTime=a),c}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ii,this.toJSON())}_performRefresh(){return kn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yn(r,e){te(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class jt{constructor({uid:e,auth:t,stsTokenManager:s,...o}){this.providerId="firebase",this.proactiveRefresh=new Rk(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new md(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(e){const t=await to(this,this.stsTokenManager.getToken(this.auth,e));if(te(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(s){Bs(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return Pk(this,e)}reload(){return xk(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const t=new jt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await sa(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Jt(this.auth.app))return Promise.reject(or(this.auth));const e=await this.getIdToken();return await to(this,Nk(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const s=t.displayName??void 0,o=t.email??void 0,a=t.phoneNumber??void 0,c=t.photoURL??void 0,f=t.tenantId??void 0,p=t._redirectEventId??void 0,g=t.createdAt??void 0,y=t.lastLoginAt??void 0,{uid:_,emailVerified:w,isAnonymous:R,providerData:I,stsTokenManager:O}=t;te(_&&O,e,"internal-error");const U=Ii.fromJSON(this.name,O);te(typeof _=="string",e,"internal-error"),Yn(s,e.name),Yn(o,e.name),te(typeof w=="boolean",e,"internal-error"),te(typeof R=="boolean",e,"internal-error"),Yn(a,e.name),Yn(c,e.name),Yn(f,e.name),Yn(p,e.name),Yn(g,e.name),Yn(y,e.name);const B=new jt({uid:_,auth:e,email:o,emailVerified:w,displayName:s,isAnonymous:R,photoURL:c,phoneNumber:a,tenantId:f,stsTokenManager:U,createdAt:g,lastLoginAt:y});return I&&Array.isArray(I)&&(B.providerData=I.map(Y=>({...Y}))),p&&(B._redirectEventId=p),B}static async _fromIdTokenResponse(e,t,s=!1){const o=new Ii;o.updateFromServerResponse(t);const a=new jt({uid:t.localId,auth:e,stsTokenManager:o,isAnonymous:s});return await sa(a),a}static async _fromGetAccountInfoResponse(e,t,s){const o=t.users[0];te(o.localId!==void 0,"internal-error");const a=o.providerUserInfo!==void 0?Cy(o.providerUserInfo):[],c=!(o.email&&o.passwordHash)&&!(a!=null&&a.length),f=new Ii;f.updateFromIdToken(s);const p=new jt({uid:o.localId,auth:e,stsTokenManager:f,isAnonymous:c}),g={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:a,metadata:new md(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!(a!=null&&a.length)};return Object.assign(p,g),p}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vg=new Map;function Tn(r){Br(r instanceof Function,"Expected a class definition");let e=vg.get(r);return e?(Br(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,vg.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iy{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Iy.type="NONE";const wg=Iy;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ml(r,e,t){return`firebase:${r}:${e}:${t}`}class Lr{constructor(e,t,s,o=null){this.persistence=e,this.auth=t,this.userKey=s;const{config:a,name:c}=this.auth;this.fullUserKey=Ml(this.userKey,a.apiKey,c),this.fullPersistenceKey=Ml("persistence",a.apiKey,c),this.initialUser=o,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),o=>typeof o=="object"&&o!==null&&o.uid===e.uid);if(t.persisted)return{persisted:!0};const s=t.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:jt._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await ia(this.auth,{idToken:e}).catch(()=>{});return t?jt._fromGetAccountInfoResponse(this.auth,t,e):null}return jt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,s="authUser"){if(!t.length)return new Lr(Tn(wg),e,s);const o=Ml(s,e.config.apiKey,e.name);let a=null,c=null;const f=new Set;for(const I of t){let O=null;try{O=await I._get(o)}catch{f.add(I);continue}if(O)try{let U;if(typeof O=="string"){const B=await ia(e,{idToken:O}).catch(()=>{});if(!B)break;U=await jt._fromGetAccountInfoResponse(e,B,O)}else U=jt._fromJSON(e,O);a=U,c=I;break}catch{}}const p=new Set,g=(await Promise.all(t.map(async I=>{try{if(I._probeAvailability){const{available:O,timedOut:U}=await I._probeAvailability();if(O)return I;U&&(f.add(I),p.add(I));return}if(await I._isAvailable())return I}catch{return}}))).filter(I=>I);let y=g[0]||Tn(wg),_=null;c&&a&&(c!==y&&(_=a),y=c);const w=p.has(y)?a:null,R=g.filter(I=>I._shouldAllowMigration);return!y._shouldAllowMigration||!R.length&&!p.has(y)?new Lr(y,e,s,w):(p.has(y)||(y=R[0],_&&await y._set(o,_.toJSON())),await Promise.all(t.map(async I=>{if(I!==y&&!f.has(I))try{await I._remove(o)}catch{}})),new Lr(y,e,s,w))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eg(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Py(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ky(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(xy(e))return"Blackberry";if(Ay(e))return"Webos";if(Ty(e))return"Safari";if((e.includes("chrome/")||Ny(e))&&!e.includes("edge/"))return"Chrome";if(Ry(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=r.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function ky(r=_t()){return/firefox\//i.test(r)}function Ty(r=_t()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Ny(r=_t()){return/crios\//i.test(r)}function Py(r=_t()){return/iemobile/i.test(r)}function Ry(r=_t()){return/android/i.test(r)}function xy(r=_t()){return/blackberry/i.test(r)}function Ay(r=_t()){return/webos/i.test(r)}function hh(r=_t()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function bk(r=_t()){var e;return hh(r)&&!!((e=window.navigator)!=null&&e.standalone)}function Dk(){return P0()&&document.documentMode===10}function Oy(r=_t()){return hh(r)||Ry(r)||Ay(r)||xy(r)||/windows phone/i.test(r)||Py(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ly(r,e=[]){let t;switch(r){case"Browser":t=Eg(_t());break;case"Worker":t=`${Eg(_t())}-${r}`;break;default:t=r}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ji}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mk{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=a=>new Promise((c,f)=>{try{const p=e(a);c(p)}catch(p){f(p)}});s.onAbort=t,this.queue.push(s);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const o of t)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uk(r,e={}){return Vi(r,"GET","/v2/passwordPolicy",Ta(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fk=6;class jk{constructor(e){var s;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Fk,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),o&&(t.meetsMaxPasswordLength=e.length<=o)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let o=0;o<e.length;o++)s=e.charAt(o),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,o,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zk{constructor(e,t,s,o){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Sg(this),this.idTokenSubscription=new Sg(this),this.beforeStateQueue=new Mk(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=_y,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Tn(t)),this._initializationPromise=this.queue(async()=>{var s,o,a;if(!this._deleted){try{this.persistenceManager=await Lr.create(this,e)}catch(c){Bs(`Failed to initialize persistence: ${c}`),this.persistenceManager=await Lr.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((o=this._popupRedirectResolver)!=null&&o._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(c){Bs(`Failed to initialize current user: ${c}`)}this.lastNotifiedUid=((a=this.currentUser)==null?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&te(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const t=await ia(this,{idToken:e}),s=await jt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var c;if(Jt(this.app)){const f=this.app.settings.authIdToken;return f?new Promise(p=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(f).then(p,p))}):this.directlySetCurrentUser(null)}const t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=t?JSON.stringify(t.toJSON()):null;let o=t,a=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const f=(c=this.redirectUser)==null?void 0:c._redirectEventId,p=o==null?void 0:o._redirectEventId,g=await this.tryRedirectSignIn(e);(!f||f===p)&&(g!=null&&g.user)&&(o=g.user,a=!0)}if(!o)return this.directlySetCurrentUser(null);if(!o._redirectEventId){if(a)try{await this.beforeStateQueue.runMiddleware(o)}catch(f){o=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(f))}return o?this.reloadAndSetCurrentUserOrClear(o,o===t?s:null):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===o._redirectEventId?this.directlySetCurrentUser(o,!1,o===t):this.reloadAndSetCurrentUserOrClear(o,o===t?s:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await sa(e)}catch(a){if(dh(a))return this.directlySetCurrentUser(null)}const s=t!==null,o=s&&JSON.stringify(e.toJSON())===t;return!s||o?this.directlySetCurrentUser(e,!1,o):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=Ek()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Jt(this.app))return Promise.reject(or(this));const t=e?kt(e):null;return t&&te(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Jt(this.app)?Promise.reject(or(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Jt(this.app)?Promise.reject(or(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Tn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Uk(this),t=new jk(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new no("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await Lk(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Tn(e)||this._popupRedirectResolver;te(t,this,"argument-error"),this.redirectPersistenceManager=await Lr.create(this,[Tn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const o=(s==null?void 0:s.message)||String(s),a=ra(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:s},a}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){const s=t.storedUser??null;s&&te(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,o){if(this._deleted)return()=>{};const a=typeof t=="function"?t:t.next.bind(t);let c=!1;const f=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(f,this,"internal-error"),f.then(()=>{c||a(this.currentUser)}).catch(p=>{if(!c)if(typeof t!="function"&&t.error)t.error(p);else if(s)s(p);else throw p}),typeof t=="function"){const p=e.addObserver(t,s,o);return()=>{c=!0,p()}}else{const p=e.addObserver(t);return()=>{c=!0,p()}}}async directlySetCurrentUser(e,t=!1,s=!1){const o=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||s)&&o(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(a){const c=(a==null?void 0:a.message)||String(a),f=ra(this,"internal-error",`An internal AuthError has occurred: ${c}`);throw f.customData={originalError:a},f}if(t&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}o()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ly(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var o;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((o=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:o.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var t;if(Jt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&Bs(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Na(r){return kt(r)}class Sg{constructor(e){this.auth=e,this.observer=null,this.addObserver=U0(t=>this.observer=t)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let fh={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Bk(r){fh=r}function Hk(r){return fh.loadJS(r)}function Wk(){return fh.gapiScript}function Vk(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $k(r,e){const t=Nd(r,"auth");if(t.isInitialized()){const o=t.getImmediate(),a=t.getOptions();if(Dr(a,e??{}))return o;hr(o,"already-initialized")}return t.initialize({options:e})}function Gk(r,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(Tn);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function Kk(r,e,t){const s=Na(r);te(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const o=!1,a=by(e),{host:c,port:f}=qk(e),p=f===null?"":`:${f}`,g={url:`${a}//${c}${p}/`},y=Object.freeze({host:c,port:f,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!s._canInitEmulator){te(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),te(Dr(g,s.config.emulator)&&Dr(y,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=g,s.emulatorConfig=y,s.settings.appVerificationDisabledForTesting=!0,ro(c)?Zg(`${a}//${c}${p}`):Yk()}function by(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function qk(r){const e=by(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(s);if(o){const a=o[1];return{host:a,port:Cg(s.substr(a.length+1))}}else{const[a,c]=s.split(":");return{host:a,port:Cg(c)}}}function Cg(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function Yk(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dy{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return kn("not implemented")}_getIdTokenResponse(e){return kn("not implemented")}_linkToIdToken(e,t){return kn("not implemented")}_getReauthenticationResolver(e){return kn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ki(r,e){return Ey(r,"POST","/v1/accounts:signInWithIdp",Ta(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qk="http://localhost";class Hr extends Dy{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Hr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):hr("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:o,...a}=t;if(!s||!o)return null;const c=new Hr(s,o);return c.idToken=a.idToken||void 0,c.accessToken=a.accessToken||void 0,c.secret=a.secret,c.nonce=a.nonce,c.pendingToken=a.pendingToken||null,c}_getIdTokenResponse(e){const t=this.buildRequest();return ki(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,ki(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,ki(e,t)}buildRequest(){const e={requestUri:Qk,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Fi(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class My{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo extends My{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qn extends fo{constructor(){super("facebook.com")}static credential(e){return Hr._fromParams({providerId:Qn.PROVIDER_ID,signInMethod:Qn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qn.credentialFromTaggedObject(e)}static credentialFromError(e){return Qn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qn.credential(e.oauthAccessToken)}catch{return null}}}Qn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Qn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jn extends fo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Hr._fromParams({providerId:Jn.PROVIDER_ID,signInMethod:Jn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Jn.credentialFromTaggedObject(e)}static credentialFromError(e){return Jn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return Jn.credential(t,s)}catch{return null}}}Jn.GOOGLE_SIGN_IN_METHOD="google.com";Jn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xn extends fo{constructor(){super("github.com")}static credential(e){return Hr._fromParams({providerId:Xn.PROVIDER_ID,signInMethod:Xn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Xn.credentialFromTaggedObject(e)}static credentialFromError(e){return Xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Xn.credential(e.oauthAccessToken)}catch{return null}}}Xn.GITHUB_SIGN_IN_METHOD="github.com";Xn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zn extends fo{constructor(){super("twitter.com")}static credential(e,t){return Hr._fromParams({providerId:Zn.PROVIDER_ID,signInMethod:Zn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Zn.credentialFromTaggedObject(e)}static credentialFromError(e){return Zn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Zn.credential(t,s)}catch{return null}}}Zn.TWITTER_SIGN_IN_METHOD="twitter.com";Zn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jk(r,e){return Ey(r,"POST","/v1/accounts:signUp",Ta(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,o=!1){const a=await jt._fromIdTokenResponse(e,s,o),c=Ig(s);return new dr({user:a,providerId:c,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const o=Ig(s);return new dr({user:e,providerId:o,_tokenResponse:s,operationType:t})}}function Ig(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xk(r){var o;if(Jt(r.app))return Promise.reject(or(r));const e=Na(r);if(await e._initializationPromise,(o=e.currentUser)!=null&&o.isAnonymous)return new dr({user:e.currentUser,providerId:null,operationType:"signIn"});const t=await Jk(e,{returnSecureToken:!0}),s=await dr._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(s.user),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oa extends Rn{constructor(e,t,s,o){super(t.code,t.message),this.operationType=s,this.user=o,Object.setPrototypeOf(this,oa.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,o){return new oa(e,t,s,o)}}function Uy(r,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?oa._fromErrorAndOperation(r,a,e,s):a})}async function Zk(r,e,t=!1){const s=await to(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return dr._forOperation(r,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eT(r,e,t=!1){const{auth:s}=r;if(Jt(s.app))return Promise.reject(or(s));const o="reauthenticate";try{const a=await to(r,Uy(s,o,e,r),t);te(a.idToken,s,"internal-error");const c=ch(a.idToken);te(c,s,"internal-error");const{sub:f}=c;return te(r.uid===f,s,"user-mismatch"),dr._forOperation(r,o,a)}catch(a){throw(a==null?void 0:a.code)==="auth/user-not-found"&&hr(s,"user-mismatch"),a}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tT(r,e,t=!1){if(Jt(r.app))return Promise.reject(or(r));const s="signIn",o=await Uy(r,s,e),a=await dr._fromIdTokenResponse(r,s,o);return t||await r._updateCurrentUser(a.user),a}function nT(r,e,t,s){return kt(r).onIdTokenChanged(e,t,s)}function rT(r,e,t){return kt(r).beforeAuthStateChanged(e,t)}const la="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fy{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(la,"1"),this.storage.removeItem(la),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iT=1e3,sT=10;class jy extends Fy{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Oy(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),o=this.localCache[t];s!==o&&e(t,o,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((c,f,p)=>{this.notifyListeners(c,p)});return}const s=e.key;t?this.detachListener():this.stopPolling();const o=()=>{const c=this.storage.getItem(s);!t&&this.localCache[s]===c||this.notifyListeners(s,c)},a=this.storage.getItem(s);Dk()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(o,sT):o()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const o of Array.from(s))o(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},iT)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}jy.type="LOCAL";const oT=jy;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zy extends Fy{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}zy.type="SESSION";const By=zy;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lT(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(o=>o.isListeningto(e));if(t)return t;const s=new Pa(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:o,data:a}=t.data,c=this.handlersMap[o];if(!(c!=null&&c.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:o});const f=Array.from(c).map(async g=>g(t.origin,a)),p=await lT(f);t.ports[0].postMessage({status:"done",eventId:s,eventType:o,response:p})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Pa.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ph(r="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aT{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let a,c;return new Promise((f,p)=>{const g=ph("",20);o.port1.start();const y=setTimeout(()=>{p(new Error("unsupported_event"))},s);c={messageChannel:o,onMessage(_){const w=_;if(w.data.eventId===g)switch(w.data.status){case"ack":clearTimeout(y),a=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),f(w.data.response);break;default:clearTimeout(y),clearTimeout(a),p(new Error("invalid_response"));break}}},this.handlers.add(c),o.port1.addEventListener("message",c.onMessage),this.target.postMessage({eventType:e,eventId:g,data:t},[o.port2])}).finally(()=>{c&&this.removeMessageHandler(c)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dn(){return window}function uT(r){dn().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hy(){return typeof dn().WorkerGlobalScope<"u"&&typeof dn().importScripts=="function"}async function cT(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function dT(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)==null?void 0:r.controller)||null}function hT(){return Hy()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wy="firebaseLocalStorageDb",fT=1,Di="firebaseLocalStorage",aa="fbase_key",kg="firebase:auth:idb",pT=800,mT=3,Tg=800,po=2500,Ti="DB_TIMEOUT";class mo{constructor(e){this.request=e}toPromise(e=po){return new Promise((t,s)=>{let o=!1;const a=setTimeout(()=>{var c;if(!o){o=!0;try{(c=this.request.transaction)==null||c.abort()}catch{}s(new Error(Ti))}},e);this.request.addEventListener("success",()=>{o||(o=!0,clearTimeout(a),t(this.request.result))}),this.request.addEventListener("error",()=>{o||(o=!0,clearTimeout(a),s(this.request.error))})})}}function Ra(r,e){return r.transaction([Di],e?"readwrite":"readonly").objectStore(Di)}function gT(){const r=indexedDB.deleteDatabase(Wy);return new mo(r).toPromise()}function Vy(){const r=indexedDB.open(Wy,fT);return new Promise((e,t)=>{let s=!1;const o=setTimeout(()=>{s||(s=!0,t(new Error(Ti)))},po);r.addEventListener("error",()=>{s||(s=!0,clearTimeout(o),t(r.error))}),r.addEventListener("upgradeneeded",()=>{const a=r.result;try{a.createObjectStore(Di,{keyPath:aa})}catch(c){s||(s=!0,clearTimeout(o),t(c))}}),r.addEventListener("success",async()=>{const a=r.result;if(s){a.close();return}if(clearTimeout(o),a.objectStoreNames.contains(Di))s=!0,e(a);else{a.close();try{await gT();const c=await Vy();s=!0,e(c)}catch(c){s||(s=!0,t(c))}}})})}async function _T(r,e,t,s=po){const o=Ra(r,!0).put({[aa]:e,value:t});return new mo(o).toPromise(s)}async function yT(r,e){const t=Ra(r,!1).get(e),s=await new mo(t).toPromise();return s===void 0?null:s.value}function vT(r,e,t=po){const s=Ra(r,!0).delete(e);return new mo(s).toPromise(t)}function wT(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Ng(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function Wc(r,e,t,s=po){const o=r.transaction([Di],"readwrite"),a=o.objectStore(Di);return new Promise((c,f)=>{let p=!1,g=!1,y={changed:!0,skipped:!1,existingValue:null};const _=setTimeout(()=>{if(!p){p=!0;try{o.abort()}catch{}f(new Error(Ti))}},s),w=I=>{p||(p=!0,clearTimeout(_),c(I))},R=I=>{p||(p=!0,clearTimeout(_),f(I))};try{o.addEventListener("complete",()=>{g&&w(y)}),o.addEventListener("error",()=>R(o.error??new Error("IndexedDB transaction error"))),o.addEventListener("abort",()=>R(wT(o)));const I=a.get(e);I.addEventListener("error",()=>R(I.error)),I.addEventListener("success",()=>{if(!p)try{const O=I.result,U=(O==null?void 0:O.value)??null,{request:B,changed:Y}=t(a,O);if(!B){y={changed:!1,skipped:!0,existingValue:U},g=!0;return}y={changed:Y,skipped:!1,existingValue:U},B.addEventListener("error",()=>R(B.error)),B.addEventListener("success",()=>{g=!0})}catch(O){try{o.abort()}catch{}R(O)}})}catch(I){R(I)}})}class $y{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=Vy();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let s=0;for(;;){if(!t())return;let o,a=null;try{const c=this._openDb();return a=this.dbPromise,o=await c,t()?await e(o):void 0}catch(c){if(o)o.close(),a&&this.dbPromise===a&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===a){const p=this.dbPromise;this.dbPromise=null;try{(await p).close()}catch{}}if(c instanceof Error&&c.message===Ti||!t()||s++>mT)throw c}}}async initializeServiceWorkerMessaging(){return Hy()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Pa._getInstance(hT()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,s;if(this.activeServiceWorker=await cT(),!this.activeServiceWorker)return;this.sender=new aT(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||dT()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await _T(e,la,"1",Tg),await vT(e,la,Tg)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ti}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{const o=await this._withRetries(a=>Wc(a,e,(c,f)=>({changed:Ng(f,t),request:c.put({[aa]:e,value:t})})));return this.localCache[e]=t,o})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,s){const o=await this._withPendingWrite(async()=>{const a=await this._withRetries(c=>Wc(c,e,(f,p)=>{const g=(p==null?void 0:p.value)??null;return s(g)?{changed:Ng(p,t),request:f.put({[aa]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=a.skipped?a.existingValue:t,a});return o.skipped?{persisted:!1,existingValue:o.existingValue}:(o.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const t=await this._withRetries(s=>yT(s,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Ti&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(o=>Wc(o,e,(a,c)=>({changed:c!==void 0,request:a.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const t=await this._withRetries(a=>{const c=Ra(a,!1).getAll();return new mo(c).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],o=new Set;if(t.length!==0)for(const{fbase_key:a,value:c}of t)o.add(a),JSON.stringify(this.localCache[a])!==JSON.stringify(c)&&(this.notifyListeners(a,c),s.push(a));for(const a of Object.keys(this.localCache))this.localCache[a]&&!o.has(a)&&(this.notifyListeners(a,null),s.push(a));return s}catch(t){return!this.isClosing&&e===this.pollGeneration&&Bs(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const o of Array.from(s))o(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(kg);return e.onmessage=t=>{var o;const s=(o=t.data)==null?void 0:o.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const t=new BroadcastChannel(kg);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},pT)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}$y.type="LOCAL";const ET=$y;new ho(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ST(r,e){return e?Tn(e):(te(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mh extends Dy{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ki(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ki(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ki(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function CT(r){return tT(r.auth,new mh(r),r.bypassAuthState)}function IT(r){const{auth:e,user:t}=r;return te(t,e,"internal-error"),eT(t,new mh(r),r.bypassAuthState)}async function kT(r){const{auth:e,user:t}=r;return te(t,e,"internal-error"),Zk(t,new mh(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gy{constructor(e,t,s,o,a=!1){this.auth=e,this.resolver=s,this.user=o,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:t,sessionId:s,postBody:o,tenantId:a,error:c,type:f}=e;if(c){this.reject(c);return}const p={auth:this.auth,requestUri:t,sessionId:s,tenantId:a||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let g;try{g=await this.getIdpTask(f)(p)}catch(y){this.reject(y);return}this.resolve(g)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return CT;case"linkViaPopup":case"linkViaRedirect":return kT;case"reauthViaPopup":case"reauthViaRedirect":return IT;default:hr(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TT=new ho(2e3,1e4);class xr extends Gy{constructor(e,t,s,o,a){super(e,t,o,a),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,xr.currentPopupAction&&xr.currentPopupAction.cancel(),xr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){Br(this.filter.length===1,"Popup operations only handle one event");const e=ph();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(tn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(tn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,xr.currentPopupAction===this&&(xr.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var t,s;if(!this.pollStopped){if((s=(t=this.authWindow)==null?void 0:t.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(tn(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,TT.get())}};e()}}xr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NT="pendingRedirect",Ul=new Map;class PT extends Gy{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=Ul.get(this.auth._key());if(!e){try{const s=await RT(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}Ul.set(this.auth._key(),e)}return this.bypassAuthState||Ul.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function RT(r,e){const t=OT(e),s=AT(r);if(!await s._isAvailable())return!1;const o=await s._get(t)==="true";return await s._remove(t),o}function xT(r,e){Ul.set(r._key(),e)}function AT(r){return Tn(r._redirectPersistence)}function OT(r){return Ml(NT,r.config.apiKey,r.name)}async function LT(r,e,t=!1){if(Jt(r.app))return Promise.reject(or(r));const s=Na(r),o=ST(s,e),c=await new PT(s,o,t).execute();return c&&!t&&(delete c.user._redirectEventId,await s._persistUserIfCurrent(c.user),await s._setRedirectUser(null,e)),c}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bT=600*1e3;class DT{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!MT(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Ky(e)){const o=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";t.onError(tn(this.auth,o))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=bT&&this.cachedEventUids.clear(),this.cachedEventUids.has(Pg(e))}saveEventToCache(e){this.cachedEventUids.add(Pg(e)),this.lastProcessedEventTime=Date.now()}}function Pg(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function Ky({type:r,error:e}){return r==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function MT(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ky(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UT(r,e={}){return Vi(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FT=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,jT=/^https?/;async function zT(r){if(r.config.emulator)return;const{authorizedDomains:e}=await UT(r);for(const t of e)try{if(BT(t))return}catch{}hr(r,"unauthorized-domain")}function BT(r){const e=pd(),{protocol:t,hostname:s}=new URL(e);if(r.startsWith("chrome-extension://")){const c=new URL(r);return c.hostname===""&&s===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&c.hostname===s}if(!jT.test(t))return!1;if(FT.test(r))return s===r;const o=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HT=new ho(3e4,6e4);function Rg(){const r=dn().___jsl;if(r!=null&&r.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function WT(r){return new Promise((e,t)=>{var o,a,c;function s(){Rg(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Rg(),t(tn(r,"network-request-failed"))},timeout:HT.get()})}if((a=(o=dn().gapi)==null?void 0:o.iframes)!=null&&a.Iframe)e(gapi.iframes.getContext());else if((c=dn().gapi)!=null&&c.load)s();else{const f=Vk("iframefcb");return dn()[f]=()=>{gapi.load?s():t(tn(r,"network-request-failed"))},Hk(`${Wk()}?onload=${f}`).catch(p=>t(p))}}).catch(e=>{throw Fl=null,e})}let Fl=null;function VT(r){return Fl=Fl||WT(r),Fl}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $T=new ho(5e3,15e3),GT="__/auth/iframe",KT="emulator/auth/iframe",qT={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},YT=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function QT(r){const e=r.config;te(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?uh(e,KT):`https://${r.config.authDomain}/${GT}`,s={apiKey:e.apiKey,appName:r.name,v:ji},o=YT.get(r.config.apiHost);o&&(s.eid=o);const a=r._getFrameworks();return a.length&&(s.fw=a.join(",")),`${t}?${Fi(s).slice(1)}`}async function JT(r){const e=await VT(r),t=dn().gapi;return te(t,r,"internal-error"),e.open({where:document.body,url:QT(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:qT,dontclear:!0},s=>new Promise(async(o,a)=>{await s.restyle({setHideOnLeave:!1});const c=tn(r,"network-request-failed"),f=dn().setTimeout(()=>{a(c)},$T.get());function p(){dn().clearTimeout(f),o(s)}s.ping(p).then(p,()=>{a(c)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XT={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ZT=500,e1=600,t1="_blank",n1="http://localhost";class xg{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function r1(r,e,t,s=ZT,o=e1){const a=Math.max((window.screen.availHeight-o)/2,0).toString(),c=Math.max((window.screen.availWidth-s)/2,0).toString();let f="";const p={...XT,width:s.toString(),height:o.toString(),top:a,left:c},g=_t().toLowerCase();t&&(f=Ny(g)?t1:t),ky(g)&&(e=e||n1,p.scrollbars="yes");const y=Object.entries(p).reduce((w,[R,I])=>`${w}${R}=${I},`,"");if(bk(g)&&f!=="_self")return i1(e||"",f),new xg(null);const _=window.open(e||"",f,y);te(_,r,"popup-blocked");try{_.focus()}catch{}return new xg(_)}function i1(r,e){const t=document.createElement("a");t.href=r,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s1="__/auth/handler",o1="emulator/auth/handler",l1=encodeURIComponent("fac");async function Ag(r,e,t,s,o,a){te(r.config.authDomain,r,"auth-domain-config-required"),te(r.config.apiKey,r,"invalid-api-key");const c={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:s,v:ji,eventId:o};if(e instanceof My){e.setDefaultLanguage(r.languageCode),c.providerId=e.providerId||"",Bl(e.getCustomParameters())||(c.customParameters=JSON.stringify(e.getCustomParameters()));for(const[y,_]of Object.entries({}))c[y]=_}if(e instanceof fo){const y=e.getScopes().filter(_=>_!=="");y.length>0&&(c.scopes=y.join(","))}r.tenantId&&(c.tid=r.tenantId);const f=c;for(const y of Object.keys(f))f[y]===void 0&&delete f[y];const p=await r._getAppCheckToken(),g=p?`#${l1}=${encodeURIComponent(p)}`:"";return`${a1(r)}?${Fi(f).slice(1)}${g}`}function a1({config:r}){return r.emulator?uh(r,o1):`https://${r.authDomain}/${s1}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vc="webStorageSupport";class u1{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=By,this._completeRedirectFn=LT,this._overrideRedirectResult=xT}async _openPopup(e,t,s,o){var c;Br((c=this.eventManagers[e._key()])==null?void 0:c.manager,"_initialize() not called before _openPopup()");const a=await Ag(e,t,s,pd(),o);return r1(e,a,ph())}async _openRedirect(e,t,s,o){await this._originValidation(e);const a=await Ag(e,t,s,pd(),o);return uT(a),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:o,promise:a}=this.eventManagers[t];return o?Promise.resolve(o):(Br(a,"If manager is not set, promise should be"),a)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await JT(e),s=new DT(e);return t.register("authEvent",o=>(te(o==null?void 0:o.authEvent,e,"invalid-auth-event"),{status:s.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Vc,{type:Vc},o=>{var c;const a=(c=o==null?void 0:o[0])==null?void 0:c[Vc];a!==void 0&&t(!!a),hr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=zT(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Oy()||Ty()||hh()}}const c1=u1;var Og="@firebase/auth",Lg="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d1{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h1(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function f1(r){Pi(new Mr("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),o=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:c,authDomain:f}=s.options;te(c&&!c.includes(":"),"invalid-api-key",{appName:s.name});const p={apiKey:c,authDomain:f,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ly(r)},g=new zk(s,o,a,p);return Gk(g,t),g},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Pi(new Mr("auth-internal",e=>{const t=Na(e.getProvider("auth").getImmediate());return(s=>new d1(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),nr(Og,Lg,h1(r)),nr(Og,Lg,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function p1(){var r;return((r=document.getElementsByTagName("head"))==null?void 0:r[0])??document}function m1(r){return new Promise((e,t)=>{const s=document.createElement("script");try{ZE(s,r)}catch(o){t(o);return}s.onload=e,s.onerror=o=>{const a=tn("internal-error");a.customData=o,t(a)},s.type="text/javascript",s.charset="UTF-8",p1().appendChild(s)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g1=300,_1=Qg("authIdTokenMaxAge")||g1;let bg=null;const y1=r=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>_1)return;const o=t==null?void 0:t.token;bg!==o&&(bg=o,await fetch(r,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function v1(r=r_()){const e=Nd(r,"auth");if(e.isInitialized())return e.getImmediate();const t=$k(r,{popupRedirectResolver:c1,persistence:[ET,oT,By]}),s=Qg("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const a=new URL(s,location.origin);if(location.origin===a.origin){const c=y1(a.toString());rT(t,c,()=>c(t.currentUser)),nT(t,f=>c(f))}}const o=qg("auth");return o&&Kk(t,`http://${o}`),t}Bk({loadJS:m1,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});f1("Browser");function Dg(r){return r instanceof Uint8Array||ArrayBuffer.isView(r)&&r.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in r&&r.BYTES_PER_ELEMENT===1}const Mi=r=>r?`"${r}" `:"",gd=(r,e)=>Object.prototype.hasOwnProperty.call(r,e);function Ft(r,e=""){if(typeof r!="number")throw new TypeError(Mi(e)+"expected number, got "+typeof r);if(!Number.isSafeInteger(r)||r<0)throw new RangeError(Mi(e)+"expected integer >= 0, got "+r);return r}function xa(r,e="outputLen"){if(Ft(r,e),r>=2**29)throw new RangeError(Mi(e)+"expected fewer than 2^29 bytes");return r}function w1(r,e=""){if(typeof r!="boolean")throw new TypeError(Mi(e)+"expected boolean, got type="+typeof r);return r}function Kr(r,e,t=""){if(Dg(r)&&e===void 0)return r;const s=Dg(r),o="",a=s?`length=${r.length}`:`type=${typeof r}`,c=Mi(t)+"expected Uint8Array"+o+", got "+a;throw s?new RangeError(c):new TypeError(c)}function E1(r){return Uint8Array.from(Kr(r))}function S1(r){if(typeof r!="function"||typeof r.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(r,"tupleMode")&&r.tupleMode)throw new TypeError("expected a byte-stream hash");if(Ft(r.outputLen),Ft(r.blockLen),r.outputLen<1||r.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}const C1=(r,e)=>{if(r===null||typeof r!="object"||Array.isArray(r)||Object.prototype.toString.call(r)!=="[object Object]")throw new TypeError(Mi(e==="object"?"":e)+"expected object, got type="+typeof r)},Mg=(r,e)=>{if(C1(r,e),ArrayBuffer.isView(r))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(gd(r,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function Ws(r,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(r.destroyed)throw new Error("hash was destroyed");if(e&&r.finished)throw new Error("digest() was already called")}function qy(r,e){Kr(r,void 0,"output");const t=e.outputLen;if(!(r.length>=t))throw new RangeError('"output" expected length >= '+t)}function I1(r){return new Int32Array(r.buffer,r.byteOffset,Math.floor(r.byteLength/4))}function nn(...r){for(let e=0;e<r.length;e++)r[e].fill(0)}function _d(r){return new DataView(r.buffer,r.byteOffset,r.byteLength)}const k1=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function T1(r){return r<<24&4278190080|r<<8&16711680|r>>>8&65280|r>>>24&255}function N1(r){for(let e=0;e<r.length;e++)r[e]=T1(r[e]);return r}const P1=k1?r=>r:N1,Yy=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",R1=Array.from({length:256},(r,e)=>e.toString(16).padStart(2,"0"));function Qy(r){if(Kr(r),Yy)return r.toHex();const e=[];let t="";for(const s of r)e.push(R1[s]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")}function Ug(r){return r>=48&&r<=57?r-48:r>=65&&r<=70?r-55:r>=97&&r<=102?r-87:void 0}function x1(r){if(typeof r!="string")throw new TypeError("hex string expected, got "+typeof r);if(Yy)try{return Uint8Array.fromHex(r)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}const e=r.length,t=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const s=new Uint8Array(t);for(let o=0,a=0;o<t;o++,a+=2){const c=Ug(r.charCodeAt(a)),f=Ug(r.charCodeAt(a+1));if(c===void 0||f===void 0){const p=r[a]+r[a+1];throw new RangeError('hex string expected, got non-hex character "'+p+'" at index '+a)}s[o]=c*16+f}return s}function A1(r){if(typeof r!="string")throw new TypeError("string expected");const e=new TextEncoder().encode(r);try{return new Uint8Array(e)}finally{nn(e)}}function yd(r,e=""){return typeof r=="string"?A1(r):Kr(r,void 0,e)}function O1(r,e,t="opts",s=[]){Mg(r,"defaults"),e!==void 0&&Mg(e,t);const o=Object.assign(Object.create(null),r,e);if(e===void 0)return o;const a=Object.getPrototypeOf(e);if((a===Object.prototype||a===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return o;for(const c of s.concat(Object.keys(r)))if(gd(e,c))Object.prototype.propertyIsEnumerable.call(e,c)||(o[c]=e[c]);else if(c in e){for(let f=a;f!==null;f=Object.getPrototypeOf(f))if(gd(f,c)){if(f===Object.prototype)break;throw new TypeError(`"${c}" option must be an own property`)}}return o}function L1(r,e){try{return xa(r.outputLen),r.update(e).digest()}catch(t){throw r.destroy(),t}}function b1(r){let e;try{return e=new Uint8Array(xa(r.outputLen)),r.digestInto(e),e}catch(t){throw e&&nn(e),r.destroy(),t}}function D1(r,e,t){const s=e(void 0);return r.outputLen=s.outputLen,r.blockLen=s.blockLen,r.canXOF=s.canXOF,r.create=o=>e(o),t&&Object.assign(r,t),Object.freeze(r)}function M1(r,e){return D1((s,o)=>{const a=r(o);try{return a.update(s).digest()}catch(c){throw a.destroy(),c}},r,e)}class Fg{constructor(e,t){ye(this,"oHash");ye(this,"iHash");ye(this,"blockLen");ye(this,"outputLen");ye(this,"canXOF",!1);ye(this,"finished",!1);ye(this,"destroyed",!1);if(S1(e),Kr(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const s=this.blockLen,o=new Uint8Array(s);let a,c;try{if(t.length>s){const f=e.create();try{a=new Uint8Array(xa(f.outputLen)),f.update(t).digestInto(a)}finally{f.destroy()}}o.set(a??t);for(let f=0;f<o.length;f++)o[f]^=54;this.iHash.update(o),this.oHash=c=e.create();for(let f=0;f<o.length;f++)o[f]^=106;c.update(o)}catch(f){throw this.iHash.destroy(),c==null||c.destroy(),f}finally{nn(o),a&&nn(a)}}update(e){return Ws(this),this.iHash.update(e),this}digestInto(e){Ws(this),qy(e,this),this.finished=!0;const t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return Ws(this),b1(this)}_cloneInto(e){const t=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:s,iHash:o,finished:a,destroyed:c,blockLen:f,outputLen:p,canXOF:g}=this;return e=e,e.finished=a,e.destroyed=c,e.blockLen=f,e.outputLen=p,e.canXOF=g,e.oHash=s._cloneInto(t==null?void 0:t.oHash),e.iHash=o._cloneInto(t==null?void 0:t.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const U1=(()=>{const r=((e,t,s)=>L1(new Fg(e,t),s));return r.create=(e,t)=>new Fg(e,t),r})(),F1=r=>r/2**32|0,j1=r=>r>>>0;function z1(r,e,t,s){const o=F1(t),a=j1(t);r.setUint32(e,s?a:o,s),r.setUint32(e+4,s?o:a,s)}class B1{constructor(e,t,s,o){ye(this,"blockLen");ye(this,"outputLen");ye(this,"canXOF",!1);ye(this,"padOffset");ye(this,"isLE");ye(this,"buffer");ye(this,"view");ye(this,"finished",!1);ye(this,"length",0);ye(this,"pos",0);ye(this,"destroyed",!1);Ft(e,"blockLen"),Ft(t,"outputLen"),Ft(s,"padOffset"),w1(o,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=s,this.isLE=o,this.buffer=new Uint8Array(e),this.view=_d(this.buffer)}update(e){Ws(this),Kr(e);const{view:t,buffer:s,blockLen:o}=this,a=e.length;let c=!1;for(let f=0;f<a;){const p=Math.min(o-this.pos,a-f);if(p===o){if(a-f<2*o&&e.byteLength-f>=o){s.set(a===o?e:e.subarray(f,f+o)),this.process(t,0),s.fill(0),f+=o,c=!0;continue}const g=_d(e);for(;o<=a-f;f+=o)this.process(g,f);c=!0;continue}s.set(f===0&&p===a?e:e.subarray(f,f+p),this.pos),this.pos+=p,f+=p,this.pos===o&&(this.process(t,0),this.pos=0,c=!0)}return this.length+=e.length,c&&this.roundClean(),this}digestInto(e){Ws(this),qy(e,this),this.finished=!0;const{buffer:t,view:s,blockLen:o,isLE:a}=this;let{pos:c}=this;t[c++]=128,t.fill(0,c),this.padOffset>o-c&&(this.process(s,0),t.fill(0)),z1(s,o-8,this.length*8,a),this.process(s,0),this.roundClean();const f=this.outputLen,p=f/4,g=this.get();if(f%4||p>g.length)throw new Error("invalid outputLen");for(let y=0,_=0;y<p;y++,_+=4){const w=g[y];a?(e[_]=w,e[_+1]=w>>>8,e[_+2]=w>>>16,e[_+3]=w>>>24):(e[_]=w>>>24,e[_+1]=w>>>16,e[_+2]=w>>>8,e[_+3]=w)}}digest(){const{buffer:e,outputLen:t}=this;this.digestInto(e);const s=e.slice(0,t);return this.destroy(),s}_cloneIntoMeta(e){const{buffer:t,length:s,finished:o,destroyed:a,pos:c}=this;return e.destroyed=a,e.finished=o,e.length=s,e.pos=c,c&&e.buffer.set(t),e}clone(){return this._cloneInto()}}function Jy(r,e,t){let s=0;for(let o=2,a=0;a<r.length;o++){let c=2;for(;o%c;)c++;if(c===o){const f=e(o)%1*4294967296|0;r[a++]=f,s=(s<<5)-s+f|0}}if(s!==t)throw new Error("invalid SHA2 constants");return r}const H1=Jy(new Uint32Array(8),Math.sqrt,-1516613119),jg=Jy(new Int32Array(64),Math.cbrt,-366505483),$c=new Int32Array(new ArrayBuffer(64));function W1(r,e){let t=r[0],s=r[1],o=r[2],a=r[3],c=r[4],f=r[5],p=r[6],g=r[7],y=0,_=0;for(let w=0;w<64;w+=2){const R=w&15;let I=e[R];if(w>=16){const B=e[R+1&15],Y=e[R+14&15];I=(I+((B>>>7|B<<25)^(B>>>18|B<<14)^B>>>3)|0)+(e[R+9&15]+((Y>>>17|Y<<15)^(Y>>>19|Y<<13)^Y>>>10)|0)|0,e[R]=I}y=((g+jg[w]|0)+I|0)+(p^c&(f^p))|0,y=y+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,_=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&s^o&(t^s))|0,g=p,p=f,f=c,c=a+y|0,a=o,o=s,s=t,t=y+_|0;const O=w+1&15;let U=e[O];if(w>=16){const B=e[O+1&15],Y=e[O+14&15];U=(U+((B>>>7|B<<25)^(B>>>18|B<<14)^B>>>3)|0)+(e[O+9&15]+((Y>>>17|Y<<15)^(Y>>>19|Y<<13)^Y>>>10)|0)|0,e[O]=U}y=((g+jg[w+1]|0)+U|0)+(p^c&(f^p))|0,y=y+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,_=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&s^o&(t^s))|0,g=p,p=f,f=c,c=a+y|0,a=o,o=s,s=t,t=y+_|0}r[0]=t+r[0]|0,r[1]=s+r[1]|0,r[2]=o+r[2]|0,r[3]=a+r[3]|0,r[4]=c+r[4]|0,r[5]=f+r[5]|0,r[6]=p+r[6]|0,r[7]=g+r[7]|0}class V1 extends B1{constructor(t,s){super(64,t,8,!1);ye(this,"S");const o=new Int32Array(8);o.set(s),this.S=o}get(){return this.S}_cloneInto(t){return(t||(t=new this.constructor)).S.set(this.S),this._cloneIntoMeta(t)}process(t,s){for(let o=0;o<16;o++,s+=4)$c[o]=t.getInt32(s,!1);W1(this.S,$c)}roundClean(){for(let t=0;t<16;t++)$c[t]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let t=0;t<8;t++)this.S[t]=0}}class $1 extends V1{constructor(){super(32,H1)}}const zg=P1,G1=M1(()=>new $1);function Xy(r,e,t,s){const o=yd(r,"password");try{const a=yd(e,"salt");try{const c=s??new Uint8Array(t),{iHash:f,oHash:p,outputLen:g}=U1.create(G1,o),y=new Uint8Array(g),_=new Uint8Array(4),w=_d(_),R=f._cloneInto().update(a),I=p._cloneInto();f._cloneInto,p._cloneInto;for(let O=1,U=0;U<t;O++,U+=g){const B=c.subarray(U,U+g);w.setInt32(0,O,!1),R._cloneInto(I).update(_).digestInto(y),p._cloneInto(I).update(y).digestInto(y),B.set(y.subarray(0,B.length))}return f.destroy(),p.destroy(),R.destroy(),I.destroy(),nn(y),c}finally{typeof e=="string"&&nn(a)}}finally{typeof r=="string"&&nn(o)}}const K1=1073743872;function Gc(r,e,t,s,o){let a=s,c=s+16*o;const f=e+(2*o-1)*16;let p=r[f],g=r[f+1],y=r[f+2],_=r[f+3],w=r[f+4],R=r[f+5],I=r[f+6],O=r[f+7],U=r[f+8],B=r[f+9],Y=r[f+10],pe=r[f+11],ue=r[f+12],$=r[f+13],ae=r[f+14],se=r[f+15];for(let oe=0;oe<2*o;oe++){p^=r[e],g^=r[e+1],y^=r[e+2],_^=r[e+3],w^=r[e+4],R^=r[e+5],I^=r[e+6],O^=r[e+7],U^=r[e+8],B^=r[e+9],Y^=r[e+10],pe^=r[e+11],ue^=r[e+12],$^=r[e+13],ae^=r[e+14],se^=r[e+15],e+=16;let xe=p,Pe=g,ke=y,Ee=_,Le=w,Be=R,be=I,ge=O,le=U,M=B,W=Y,F=pe,C=ue,A=$,ee=ae,re=se;for(let me=0;me<4;me++){{const x=xe+C|0;Le^=x<<7|x>>>25}{const x=Le+xe|0;le^=x<<9|x>>>23}{const x=le+Le|0;C^=x<<13|x>>>19}{const x=C+le|0;xe^=x<<18|x>>>14}{const x=Be+Pe|0;M^=x<<7|x>>>25}{const x=M+Be|0;A^=x<<9|x>>>23}{const x=A+M|0;Pe^=x<<13|x>>>19}{const x=Pe+A|0;Be^=x<<18|x>>>14}{const x=W+be|0;ee^=x<<7|x>>>25}{const x=ee+W|0;ke^=x<<9|x>>>23}{const x=ke+ee|0;be^=x<<13|x>>>19}{const x=be+ke|0;W^=x<<18|x>>>14}{const x=re+F|0;Ee^=x<<7|x>>>25}{const x=Ee+re|0;ge^=x<<9|x>>>23}{const x=ge+Ee|0;F^=x<<13|x>>>19}{const x=F+ge|0;re^=x<<18|x>>>14}{const x=xe+Ee|0;Pe^=x<<7|x>>>25}{const x=Pe+xe|0;ke^=x<<9|x>>>23}{const x=ke+Pe|0;Ee^=x<<13|x>>>19}{const x=Ee+ke|0;xe^=x<<18|x>>>14}{const x=Be+Le|0;be^=x<<7|x>>>25}{const x=be+Be|0;ge^=x<<9|x>>>23}{const x=ge+be|0;Le^=x<<13|x>>>19}{const x=Le+ge|0;Be^=x<<18|x>>>14}{const x=W+M|0;F^=x<<7|x>>>25}{const x=F+W|0;le^=x<<9|x>>>23}{const x=le+F|0;M^=x<<13|x>>>19}{const x=M+le|0;W^=x<<18|x>>>14}{const x=re+ee|0;C^=x<<7|x>>>25}{const x=C+re|0;A^=x<<9|x>>>23}{const x=A+C|0;ee^=x<<13|x>>>19}{const x=ee+A|0;re^=x<<18|x>>>14}}const Q=oe&1?c:a;p=p+xe|0,t[Q]=p,g=g+Pe|0,t[Q+1]=g,y=y+ke|0,t[Q+2]=y,_=_+Ee|0,t[Q+3]=_,w=w+Le|0,t[Q+4]=w,R=R+Be|0,t[Q+5]=R,I=I+be|0,t[Q+6]=I,O=O+ge|0,t[Q+7]=O,U=U+le|0,t[Q+8]=U,B=B+M|0,t[Q+9]=B,Y=Y+W|0,t[Q+10]=Y,pe=pe+F|0,t[Q+11]=pe,ue=ue+C|0,t[Q+12]=ue,$=$+A|0,t[Q+13]=$,ae=ae+ee|0,t[Q+14]=ae,se=se+re|0,t[Q+15]=se,oe&1?c+=16:a+=16}}function q1(r,e,t){const s=O1({dkLen:32,asyncTick:10,maxmem:K1},t,"opts",["N","r","p","onProgress"]),{N:o,r:a,p:c,dkLen:f,asyncTick:p,maxmem:g,onProgress:y}=s;if(Ft(o,"N"),Ft(a,"r"),Ft(c,"p"),Ft(f,"dkLen"),Ft(p,"asyncTick"),Ft(g,"maxmem"),y!==void 0&&typeof y!="function")throw new TypeError('"onProgress" must be a function');if(a<1)throw new Error('"r" expected integer >= 1');const _=128*a,w=_/4,R=Math.pow(2,32);if(o<=1||(o&o-1)!==0||o>R)throw new Error('"N" expected a power of 2, and 2^1 <= N <= 2^32');if(c<1||c>(R-1)*32/_)throw new Error('"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)');if(f<1||f>(R-1)*32)throw new RangeError('"dkLen" expected integer 1..(2^32 - 1) * 32');xa(f,"dkLen");const I=_*(o+c+1);if(I>g)throw new RangeError('"maxmem" limit was hit: memUsed(128*r*(N+p+1))='+I+", maxmem="+g);if(f>g)throw new RangeError('"maxmem" limit was hit: dkLen='+f+", maxmem="+g);const O=yd(r,"password");typeof e!="string"&&Kr(e,void 0,"salt");const U=typeof r=="string"?O:E1(O);let B,Y,pe;try{const ae=new Uint8Array(_*c);B=ae,Xy(U,e,ae.length,ae),Y=new Int32Array(w*o),pe=new Int32Array(w)}catch(ae){throw nn(U),B&&nn(B),ae}const ue=I1(B);let $;if(y){const ae=2*o*c,se=Math.max(Math.floor(ae/1e4),1);let oe=0;$=()=>{if(oe++,y&&(!(oe%se)||oe===ae))try{y(oe/ae)}catch(xe){throw nn(B,Y,pe,U),xe}}}return{N:o,r:a,p:c,dkLen:f,blockSize32:w,V:Y,B32:ue,B,tmp:pe,pwd:U,blockMixCb:$,asyncTick:p}}function Y1(r,e,t,s,o){try{return Xy(r,t,e)}finally{nn(t,s,o,r)}}function Q1(r,e,t){const{N:s,r:o,p:a,dkLen:c,blockSize32:f,V:p,B32:g,B:y,tmp:_,pwd:w,blockMixCb:R}=q1(r,e,t);zg(g);const I=s-1;for(let O=0;O<a;O++){const U=f*O;for(let $=0;$<f;$++)p[$]=g[U+$];for(let $=0,ae=0;$<s-1;$++)Gc(p,ae,p,ae+=f,o),R&&R();Gc(p,(s-1)*f,g,U,o),R&&R();let B=g,Y=U,pe=_,ue=0;for(let $=0;$<s;$++){const se=((B[Y+f-16]&I)>>>0)*f;for(let Pe=0;Pe<f;Pe+=8){const ke=Y+Pe,Ee=se+Pe;B[ke]^=p[Ee],B[ke+1]^=p[Ee+1],B[ke+2]^=p[Ee+2],B[ke+3]^=p[Ee+3],B[ke+4]^=p[Ee+4],B[ke+5]^=p[Ee+5],B[ke+6]^=p[Ee+6],B[ke+7]^=p[Ee+7]}Gc(B,Y,pe,ue,o);const oe=B;B=pe,pe=oe;const xe=Y;Y=ue,ue=xe,R&&R()}}return zg(g),Y1(w,c,y,p,_)}const Or=[{id:"s01",kind:"say",text:`Say "My dentist says I'm basically royalty."`},{id:"s02",kind:"say",text:'Say "I dreamed I was a rotisserie chicken."'},{id:"s03",kind:"say",text:'Say "Does anyone else hear the tiny orchestra?"'},{id:"s04",kind:"say",text:'Say "The gravy has opinions, and they are strong."'},{id:"s05",kind:"say",text:'Say "My lawyer advised me not to answer that."'},{id:"s06",kind:"say",text:'Say "I only came for the rolls and the drama."'},{id:"s07",kind:"say",text:`Say "I've decided to become mysterious."`},{id:"s08",kind:"say",text:'Say "The ham and I have a complicated history."'},{id:"s09",kind:"say",text:'Say "I peaked during the cheese course."'},{id:"s10",kind:"say",text:'Say "Not to brag, but I once parallel parked a shopping cart."'},{id:"s11",kind:"say",text:'Say "I would like to formally thank the mashed potatoes."'},{id:"s12",kind:"say",text:'Say "My horoscope said trust no one at this table."'},{id:"s13",kind:"say",text:'Say "Is it weird that I named the turkey Gerald?"'},{id:"s14",kind:"say",text:`Say "Plot twist: I'm actually the favorite child."`},{id:"s15",kind:"say",text:'Say "Somewhere, a goose is thinking about me."'},{id:"s16",kind:"say",text:`Say "I'm not saying it was aliens, but it was aliens."`},{id:"s17",kind:"say",text:'Say "I have a PhD in leftover management."'},{id:"s18",kind:"say",text:'Say "Act natural, the neighbors are listening."'},{id:"s19",kind:"say",text:'Say "Honestly, I peaked at the appetizers."'},{id:"s20",kind:"say",text:'Say "I once lost an argument to a Roomba."'},{id:"d01",kind:"do",text:"Get someone to pass you the salt or pepper without asking for it by name."},{id:"d02",kind:"do",text:'Get someone to say the word "pickle."'},{id:"d03",kind:"do",text:"Get someone to laugh out loud at something you say."},{id:"d04",kind:"do",text:"Get the table to raise glasses for a toast that you start."},{id:"d05",kind:"do",text:"Get someone to compliment your outfit or hair."},{id:"d06",kind:"do",text:'Get someone to say "What did you just say?"'},{id:"d07",kind:"do",text:"Get someone to give you a high-five or fist bump."},{id:"d08",kind:"do",text:"Get someone to agree that pineapple belongs on pizza."},{id:"d09",kind:"do",text:'Get someone to say "bless you" after you fake a sneeze.'},{id:"d10",kind:"do",text:"Get someone to hand you a roll."},{id:"d11",kind:"do",text:'Get someone to ask "Are you okay?"'},{id:"d12",kind:"do",text:"Get someone to repeat a silly word right after you say it."},{id:"d13",kind:"do",text:"Get someone to stand up from the table because of something you said."},{id:"d14",kind:"do",text:"Get someone to take a photo of the food or the table."},{id:"d15",kind:"do",text:"Get someone to say your name twice in one sentence."},{id:"d16",kind:"do",text:"Get someone to defend a ridiculous opinion you bring up."},{id:"d17",kind:"do",text:"Get someone to check the time or their phone because you asked something odd."},{id:"d18",kind:"do",text:"Get two people to clink glasses."},{id:"d19",kind:"do",text:"Get someone to admit they sneak food from the fridge at night."},{id:"d20",kind:"do",text:`Get someone to say "Merry Christmas" or "Happy Holidays" when it isn't a toast.`},{id:"d21",kind:"do",text:"Get someone to tell a story about a childhood holiday disaster."},{id:"d22",kind:"do",text:"Get someone to trade seats or swap a dish with you."}],J1=Object.fromEntries(Or.map(r=>[r.id,r]));function ua(r){var e;return r?((e=J1[r])==null?void 0:e.text)??"Unknown mission":"Unknown mission"}const X1={apiKey:"AIzaSyALDF-z2uZONruRz2EXbJAfWKHnW4FS5qA",authDomain:"thirstyfrog-e2aed.firebaseapp.com",databaseURL:"https://thirstyfrog-e2aed-default-rtdb.firebaseio.com",projectId:"thirstyfrog-e2aed",appId:"1:656084503103:web:aca5e6473fd2b920ec868a"},cn="missions",gh="sauce-user",fr="sauce-room",ca=2,Vs=3,Z1=10,pt={doneUncaught:3,caught:-2,correctAccusation:2,wrongAccusation:-1},eN=["SAUCE","GRAVY","TURKY","NOEL","JOLLY","MERRY","TART","PLUM","COCOA","FEAST","YULE","SNOW","STAR","GIFT","TREE","HAM","PIE","CAKE","FIGGY","SLEIGH"],tN=/^[\p{L}\p{N}][\p{L}\p{N} '’-]*$/u;function nN(r){return r.trim().replace(/\s+/g," ").toLowerCase()}function Zy(r){return r.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)}let Bg=!1,Ol=null,ev=0;function Bt(){if(!Bg){zE().length||n_(X1);const r=gg();Yt(Ne(r,".info/serverTimeOffset"),e=>{const t=e.val();typeof t=="number"&&(ev=t)}),Bg=!0}return{auth:v1(),db:gg()}}function pr(){return Date.now()+ev}async function go(){const{auth:r}=Bt();return r.currentUser?r.currentUser:(Ol||(Ol=Xk(r).then(e=>e.user).catch(e=>{throw Ol=null,e})),Ol)}function _h(){try{const r=localStorage.getItem(gh);if(!r)return null;const e=JSON.parse(r);return e!=null&&e.id&&(e!=null&&e.displayName)?e:null}catch{return null}}function rN(){localStorage.removeItem(gh),localStorage.removeItem(fr)}function Hg(r,e){return Qy(Q1(r,x1(e),{N:16384,r:8,p:1,dkLen:32}))}function vd(r){const e=new Uint8Array(r);return crypto.getRandomValues(e),Qy(e)}async function iN(r,e){const t=r.trim().replace(/\s+/g," "),s=nN(t);if(t.length<2||t.length>16)throw new Error("Use a name between 2 and 16 characters.");if(!tN.test(t))throw new Error("Use letters, numbers, spaces, or hyphens in the name.");if(e.length<4||e.length>32)throw new Error("Use a PIN or password of at least 4 characters.");await go();const{db:o}=Bt(),a=Ne(o,"gamenight/users/"+s),c=await zr(a);let f;if(c.exists()){const p=c.val();if(Hg(e,p.pinSalt)!==p.pinHash)throw new Error("That PIN doesn't match this name. Try again.");f={id:p.id,nameNorm:p.nameNorm,displayName:p.displayName}}else{const p=vd(16),g={id:crypto.randomUUID(),nameNorm:s,displayName:t,pinSalt:p,pinHash:Hg(e,p),createdAt:pr()};await sr(a,g),f={id:g.id,nameNorm:s,displayName:t}}return localStorage.setItem(gh,JSON.stringify(f)),f}async function sN(){const{db:r}=Bt(),e=eN.slice().sort(()=>Math.random()-.5);for(const t of e.slice(0,12))if(!(await zr(Ne(r,cn+"/rooms/"+t+"/meta"))).exists())return t;for(let t=0;t<20;t+=1){const s=vd(2).toUpperCase();if(!(await zr(Ne(r,cn+"/rooms/"+s+"/meta"))).exists())return s}return vd(3).toUpperCase()}async function tv(){const r=_h();if(!r)throw new Error("Please log in again.");const e=await go(),{db:t}=Bt(),s=await sN(),o=pr();await sr(Ne(t,cn+"/rooms/"+s+"/members/"+e.uid),r.id),await sr(Ne(t,cn+"/rooms/"+s+"/players/"+r.id),{id:r.id,name:r.displayName,uid:e.uid,joinedAt:o});const a={code:s,hostId:r.id,phase:"lobby",createdAt:o,startedAt:null,endedAt:null};return await sr(Ne(t,cn+"/rooms/"+s+"/meta"),a),localStorage.setItem(fr,s),s}async function nv(r){const e=_h();if(!e)throw new Error("Please log in again.");const t=Zy(r);if(!t)throw new Error("Enter the room code.");const s=await go(),{db:o}=Bt(),[a,c]=await Promise.all([zr(Ne(o,cn+"/rooms/"+t+"/meta")),zr(Ne(o,cn+"/rooms/"+t+"/players"))]);if(!a.exists())throw new Error("No room with that code.");const f=a.val(),p=c.val()??{},g=p[e.id];if(!g&&f.phase!=="lobby")throw new Error("That game already started. Ask the host for a new room.");if(!g&&Object.keys(p).length>=Z1)throw new Error("This table is full.");return await sr(Ne(o,cn+"/rooms/"+t+"/members/"+s.uid),e.id),await sr(Ne(o,cn+"/rooms/"+t+"/players/"+e.id),{id:e.id,name:e.displayName,uid:s.uid,joinedAt:(g==null?void 0:g.joinedAt)??pr()}),localStorage.setItem(fr,t),t}function Wr(r,e=""){return cn+"/rooms/"+r+(e?"/"+e:"")}async function oN(r){const{db:e}=Bt(),t=await zr(Ne(e,Wr(r,"players")));if(Object.keys(t.val()??{}).length<Vs)throw new Error("Need at least "+Vs+" players.");await lh(Ne(e,Wr(r,"meta")),{phase:"play",startedAt:pr()})}async function lN(r){const{db:e}=Bt();await lh(Ne(e,Wr(r,"meta")),{phase:"reveal",endedAt:pr()})}async function aN(r,e){const{db:t}=Bt(),o=(await zr(Ne(t,Wr(r,"players")))).val()??{},a=Object.values(o).sort((_,w)=>_.joinedAt-w.joinedAt||_.id.localeCompare(w.id)).map(_=>_.id),c=Math.max(0,a.indexOf(e)),f=Math.max(1,Math.floor(Or.length/Math.max(a.length,1))),p=Or.slice(c*f,c*f+f),g=(p.length?p:Or)[Math.floor(Math.random()*(p.length||Or.length))],y=Ne(t,Wr(r,"secrets/"+e));await mk(y,_=>{if(!(_&&_.missionId))return{missionId:g.id,done:!1,doneAt:null,dealtAt:pr()}})}async function uN(r,e,t){const{db:s}=Bt();await lh(Ne(s,Wr(r,"secrets/"+e)),{done:t,doneAt:t?pr():null})}function cN(r){const e=String((r==null?void 0:r.message)??r),t=String((r==null?void 0:r.code)??"");return/permission/i.test(e)||/permission/i.test(t)}async function dN(r,e,t,s,o){const{db:a}=Bt(),c=["1","2","3"].find(p=>!o.includes(p)&&Number(p)<=ca);if(!c)throw new Error("You're out of accusations.");const f=Ne(a,Wr(r,"accusations/"+e+"/"+c));for(const p of[!0,!1])try{return await sr(f,{targetId:t,guessId:s,correct:p,at:pr()}),p}catch(g){if(!cN(g))throw g}throw new Error("Couldn't make that accusation. You may be out of accusations, or that player has no mission yet.")}function hN(r,e,t){const s=[];for(const[o,a]of Object.entries(t))for(const c of Object.values(a??{}))c&&s.push({...c,accuserId:o});return r.map(o=>{const a=e[o.id],c=s.filter(R=>R.targetId===o.id&&R.correct).map(R=>R.accuserId),f=!!(a!=null&&a.done),p=c.length?pt.caught:f?pt.doneUncaught:0,g=s.filter(R=>R.accuserId===o.id),y=g.filter(R=>R.correct).length,_=g.filter(R=>!R.correct).length,w=y*pt.correctAccusation+_*pt.wrongAccusation;return{id:o.id,name:o.name,missionId:(a==null?void 0:a.missionId)??null,done:f,caughtBy:c,missionPoints:p,correctAcc:y,wrongAcc:_,accusationPoints:w,total:p+w}}).sort((o,a)=>a.total-o.total||o.name.localeCompare(a.name))}const wd=new Set;function Ds(){queueMicrotask(()=>{for(const r of wd)r()})}function fN(r){return wd.add(r),()=>wd.delete(r)}const pN={chime:"DING!",softBell:"DING",trombone:"WOMP WOMP",buzz:"BZZT",sting:"GOTCHA",fanfare:"TA-DA!"},mN={chime:[30,40,40,40,80],trombone:[90,50,150],sting:[24,30,24],buzz:[70],fanfare:[36,30,36,30,36,30,120]};class gN{constructor(){ye(this,"muted",!1);ye(this,"unlocked",!1);ye(this,"caption","");ye(this,"log",[]);ye(this,"played",0);ye(this,"dropped",0);ye(this,"ctx",null);ye(this,"master",null);ye(this,"compressor",null);ye(this,"captionTimer",0);ye(this,"pending",[]);ye(this,"keeper",null);ye(this,"installed",!1);this.muted=!1}install(){if(this.installed||typeof window>"u")return;this.installed=!0;const e=()=>this.unlock();for(const s of["pointerdown","touchstart","touchend","mousedown","click","keydown"])window.addEventListener(s,e,{capture:!0,passive:!0});const t=()=>{document.visibilityState==="visible"&&this.unlocked&&this.unlock()};document.addEventListener("visibilitychange",t),window.addEventListener("pageshow",t),window.addEventListener("focus",t)}unlock(){try{this.setPlaybackSession();const e=this.ensure(),t=e.createBuffer(1,1,22050),s=e.createBufferSource();s.buffer=t,s.connect(e.destination),s.start(0),this.keepAliveElement(),e.state!=="running"?e.resume().then(()=>this.afterResume()).catch(()=>{}):this.afterResume(),window.__audioState=e.state}catch(e){console.warn(e)}}state(){return this.ctx?this.ctx.state:"none"}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:1),Ds()}test(){this.unlock(),this.play("chime")}play(e,t=0){this.log.push(e),this.log.length>200&&this.log.shift(),window.__sfxLog=this.log.slice();const s=pN[e];s&&this.setCaption(s);const o=mN[e];if(o&&!this.muted&&typeof navigator.vibrate=="function")try{navigator.vibrate(o)}catch{}try{const a=this.ensure();if(a.state!=="running"){this.pending.push({name:e,delay:t,at:Date.now()}),this.dropped+=1,window.__sfxDropped=this.dropped,this.unlocked&&a.resume().then(()=>this.afterResume()).catch(()=>{});return}this.render(e,t)}catch(a){console.warn(a)}}afterResume(){const e=this.ctx;if(e&&(window.__audioState=e.state,e.state==="running")){this.unlocked||(this.unlocked=!0,Ds());const t=Date.now(),s=this.pending.splice(0);for(const o of s)t-o.at<2500&&this.render(o.name,o.delay)}}setPlaybackSession(){try{const e=navigator;e.audioSession&&e.audioSession.type!=="playback"&&(e.audioSession.type="playback")}catch{}}keepAliveElement(){try{if(!this.keeper){const e=new Audio(_N());e.loop=!0,e.setAttribute("playsinline","true"),e.playsInline=!0,e.volume=.01,this.keeper=e}this.keeper.paused&&this.keeper.play().catch(()=>{})}catch{}}render(e,t){const o=this.ensure().currentTime+t;this.played+=1,window.__sfxPlayed=this.played,e==="join"?this.join(o):e==="submit"?this.submit(o):e==="pop"?this.pop(o):e==="tick"?this.tick(o):e==="timeup"?this.timeup(o):e==="chime"?this.chime(o):e==="softBell"?this.bell(o,880,.45):e==="buzz"?this.buzz(o):e==="trombone"?this.trombone(o):e==="sting"?this.sting(o):e==="fanfare"?this.fanfare(o):e==="flip"?this.flip(o):this.whoosh(o)}setCaption(e){this.caption=e,Ds(),window.clearTimeout(this.captionTimer),this.captionTimer=window.setTimeout(()=>{this.caption="",Ds()},1700)}ensure(){var s;if(this.ctx&&this.master)return this.ctx;const e=window.AudioContext??window.webkitAudioContext;if(!e)throw new Error("This phone has no Web Audio.");this.ctx=new e;const t=this.ctx;return this.master=t.createGain(),this.master.gain.value=this.muted?0:1,this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-10,this.compressor.knee.value=12,this.compressor.ratio.value=4,this.compressor.attack.value=.003,this.compressor.release.value=.2,this.master.connect(this.compressor),this.compressor.connect(t.destination),(s=t.addEventListener)==null||s.call(t,"statechange",()=>{window.__audioState=t.state,t.state==="running"?this.afterResume():this.unlocked&&document.visibilityState==="visible"&&t.resume().then(()=>this.afterResume()).catch(()=>{}),Ds()}),window.__audioState=t.state,window.__sfxCtx=t,t}masterNode(){if(this.ensure(),!this.master)throw new Error("Audio is not ready.");return this.master}env(e,t,s,o){const c=this.ensure().createGain();return c.connect(this.masterNode()),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(Math.max(1e-4,s),e+t),c.gain.exponentialRampToValueAtTime(1e-4,e+t+o),c}tone(e,t,s,o,a){const f=this.ensure().createOscillator();f.type=s,f.frequency.setValueAtTime(t,e),f.connect(this.env(e,.015,o,a)),f.start(e),f.stop(e+a+.05)}bell(e,t,s){const o=this.ensure(),a=this.env(e,.01,.55,s);for(const[c,f]of[[1,.7],[2,.25],[3.2,.08]]){const p=o.createOscillator();p.type="sine",p.frequency.setValueAtTime(t*c,e);const g=o.createGain();g.gain.value=f,p.connect(g),g.connect(a),p.start(e),p.stop(e+s+.05)}}noise(e,t,s,o,a){const c=this.ensure(),f=Math.max(1,Math.floor(c.sampleRate*t)),p=c.createBuffer(1,f,c.sampleRate),g=p.getChannelData(0);for(let w=0;w<f;w+=1)g[w]=Math.random()*2-1;const y=c.createBufferSource();y.buffer=p;const _=c.createBiquadFilter();_.type=a,_.frequency.setValueAtTime(s,e),y.connect(_),_.connect(this.env(e,.01,o,t)),y.start(e),y.stop(e+t+.02)}join(e){this.tone(e,523.25,"sine",.35,.09),this.tone(e+.09,783.99,"sine",.35,.12)}submit(e){this.noise(e,.09,1400,.25,"highpass"),this.tone(e+.02,988,"sine",.3,.07)}pop(e){const s=this.ensure().createOscillator();s.type="sine",s.frequency.setValueAtTime(620,e),s.frequency.exponentialRampToValueAtTime(980,e+.07),s.connect(this.env(e,.008,.4,.08)),s.start(e),s.stop(e+.12)}flip(e){this.noise(e,.06,2500,.35,"highpass"),this.tone(e+.03,330,"triangle",.3,.08)}tick(e){this.tone(e,1100,"square",.22,.05)}timeup(e){this.tone(e,392,"triangle",.4,.12),this.tone(e+.12,523.25,"triangle",.4,.16)}chime(e){[659.25,783.99,987.77,1318.51].forEach((t,s)=>{this.bell(e+s*.09,t,.7)})}buzz(e){this.tone(e,110,"square",.3,.25),this.tone(e,146,"square",.22,.25)}trombone(e){const t=this.ensure(),s=t.createOscillator();s.type="sawtooth";const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1800,e),o.frequency.exponentialRampToValueAtTime(480,e+1);const a=this.env(e,.04,.5,.95);s.connect(o),o.connect(a);const c=[349.23,311.13,277.18,233.08];s.frequency.setValueAtTime(c[0]??349,e),c.forEach((g,y)=>{s.frequency.exponentialRampToValueAtTime(g,e+.18+y*.22)});const f=t.createOscillator(),p=t.createGain();f.frequency.value=5.5,p.gain.value=10,f.connect(p),p.connect(s.frequency),s.start(e),f.start(e),s.stop(e+1.1),f.stop(e+1.1)}sting(e){const s=this.ensure().createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(170,e+.18),s.connect(this.env(e,.01,.55,.2)),s.start(e),s.stop(e+.24),this.noise(e+.16,.1,2e3,.3,"highpass")}fanfare(e){[261.63,329.63,392,523.25,659.25,783.99,1046.5].forEach((t,s)=>{this.tone(e+s*.12,t,"triangle",.4,.28),this.tone(e+s*.12,t*2,"sine",.15,.28)}),this.noise(e+.85,.35,4e3,.25,"highpass")}whoosh(e){const t=this.ensure(),s=Math.floor(t.sampleRate*.28),o=t.createBuffer(1,s,t.sampleRate),a=o.getChannelData(0);for(let p=0;p<s;p+=1)a[p]=Math.random()*2-1;const c=t.createBufferSource();c.buffer=o;const f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(300,e),f.frequency.exponentialRampToValueAtTime(2200,e+.25),c.connect(f),f.connect(this.env(e,.02,.3,.24)),c.start(e),c.stop(e+.3)}}let Ll=null;function _N(){if(Ll)return Ll;const r=8e3,e=800,t=new Uint8Array(44+e*2),s=new DataView(t.buffer),o=(c,f)=>{for(let p=0;p<f.length;p+=1)s.setUint8(c+p,f.charCodeAt(p))};o(0,"RIFF"),s.setUint32(4,36+e*2,!0),o(8,"WAVE"),o(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,r,!0),s.setUint32(28,r*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),o(36,"data"),s.setUint32(40,e*2,!0);let a="";for(const c of t)a+=String.fromCharCode(c);return Ll=`data:audio/wav;base64,${btoa(a)}`,Ll}const je=new gN,yN="Secret Sauce";function Wg(){const r=window.location.hash.replace(/^#/,"").split("/").filter(Boolean);return r[0]==="play"&&r[1]?{name:"play",code:Zy(r[1])}:{name:"home"}}function hn(r){window.location.hash=r==="/"?"":"#"+r}function vN(){const[,r]=ne.useState(0);ne.useEffect(()=>fN(()=>r(e=>e+1)),[])}function wN(){vN();const[r,e]=ne.useState(Wg),[t,s]=ne.useState(()=>_h());ne.useEffect(()=>{je.install();const a=()=>e(Wg());return window.addEventListener("hashchange",a),window.addEventListener("popstate",a),go().catch(()=>{}),()=>{window.removeEventListener("hashchange",a),window.removeEventListener("popstate",a)}},[]);let o;return t?r.name==="play"?o=N.jsx(CN,{code:r.code,user:t}):o=N.jsx(SN,{user:t,onLogout:()=>{rN(),s(null),hn("/")}}):o=N.jsx(EN,{onLogin:s}),N.jsxs("div",{className:"shell",children:[N.jsxs("header",{className:"topbar",children:[N.jsx("button",{className:"brand",type:"button","data-testid":"app-title",onClick:()=>hn("/"),children:yN}),N.jsx("button",{className:"mute "+(je.muted?"is-muted":""),type:"button","data-testid":"mute-toggle",onClick:()=>{je.muted?(je.setMuted(!1),je.test()):je.unlocked?je.setMuted(!0):je.test()},children:je.muted?"🔇 Sound off · tap for sound":"🔊 Sound on"})]}),N.jsx("p",{className:"sound-hint",children:je.muted?"Sound is muted. Tap the Sound off button to hear it.":je.unlocked?"Sounds are on for this phone.":"Tap anywhere to turn sounds on."}),je.caption&&N.jsx("div",{className:"sound-caption","data-testid":"sound-caption",children:je.caption}),o]})}function EN({onLogin:r}){const[e,t]=ne.useState(""),[s,o]=ne.useState(""),[a,c]=ne.useState(null),[f,p]=ne.useState(!1),g=async y=>{y.preventDefault(),p(!0),c(null);try{const _=await iN(e,s);je.play("join"),r(_);const w=localStorage.getItem(fr);w&&hn("/play/"+w)}catch(_){c(_.message||"Couldn't log in.")}finally{p(!1)}};return N.jsxs("main",{className:"content stack","data-testid":"login-screen",children:[N.jsx("p",{className:"kicker",children:"A secret-mission dinner game"}),N.jsx("h1",{className:"hero-title",children:"Secret Sauce"}),N.jsx("p",{className:"lede",children:"Everyone gets a secret mission to pull off at the table. Finish it without getting caught."}),N.jsxs("form",{className:"card stack",onSubmit:g,children:[N.jsxs("label",{className:"field",children:["Your name",N.jsx("input",{"data-testid":"login-name",value:e,onChange:y=>t(y.target.value),autoComplete:"username",maxLength:16})]}),N.jsxs("label",{className:"field",children:["Your PIN (4–32 characters)",N.jsx("input",{"data-testid":"login-pin",type:"password",value:s,onChange:y=>o(y.target.value),autoComplete:"current-password",maxLength:32})]}),a&&N.jsx("p",{className:"alert",role:"alert","data-testid":"login-error",children:a}),N.jsx("button",{className:"btn","data-testid":"login-submit",disabled:f,type:"submit",children:f?"Checking…":"Come on in"}),N.jsx("p",{className:"hint",children:"First time with a new name? That PIN becomes yours. Same name and PIN as Schulz Family Game Night works here."})]})]})}function SN({user:r,onLogout:e}){const[t,s]=ne.useState(""),[o,a]=ne.useState(null),[c,f]=ne.useState(!1),p=localStorage.getItem(fr),g=async()=>{f(!0),a(null);try{const _=await tv();je.play("pop"),hn("/play/"+_)}catch(_){a(_.message)}finally{f(!1)}},y=async _=>{_.preventDefault(),f(!0),a(null);try{const w=await nv(t);je.play("pop"),hn("/play/"+w)}catch(w){a(w.message)}finally{f(!1)}};return N.jsxs("main",{className:"content stack","data-testid":"home-screen",children:[N.jsx("h1",{className:"hero-title",children:"Secret Sauce"}),N.jsxs("p",{className:"lede",children:["Hi ",r.displayName,"! Start a table or join one with the room code."]}),p&&N.jsxs("button",{className:"btn","data-testid":"resume-room",onClick:()=>hn("/play/"+p),children:["Back to room ",p]}),N.jsx("button",{className:"btn","data-testid":"create-room",disabled:c,onClick:g,children:"Start a new table"}),N.jsxs("form",{className:"card stack",onSubmit:y,children:[N.jsxs("label",{className:"field",children:["Room code",N.jsx("input",{"data-testid":"join-code",value:t,onChange:_=>s(_.target.value.toUpperCase()),maxLength:6,autoCapitalize:"characters"})]}),N.jsx("button",{className:"btn","data-testid":"join-room",disabled:c||!t.trim(),type:"submit",children:"Join table"})]}),o&&N.jsx("p",{className:"alert",role:"alert","data-testid":"home-error",children:o}),N.jsx(rv,{}),N.jsx("button",{className:"linkish","data-testid":"logout",onClick:e,children:"Log out"})]})}function rv(){return N.jsxs("div",{className:"card rules","data-testid":"rules",children:[N.jsx("h3",{children:"How to play"}),N.jsxs("ul",{children:[N.jsx("li",{children:"Each player gets a secret mission: say a weird phrase, or get someone to do something."}),N.jsxs("li",{children:["Pull it off at dinner, then tap ",N.jsx("b",{children:"I did it"}),". It stays secret until the end."]}),N.jsxs("li",{children:["Suspect someone? Accuse them and guess their mission. Each player gets ",ca," accusations."]}),N.jsxs("li",{children:["Finished and never caught: ",N.jsxs("b",{children:["+",pt.doneUncaught]}),". Caught: ",N.jsx("b",{children:pt.caught}),"."]}),N.jsxs("li",{children:["Correct accusation: ",N.jsxs("b",{children:["+",pt.correctAccusation]}),". Wrong accusation: ",N.jsx("b",{children:pt.wrongAccusation}),"."]}),N.jsx("li",{children:"The host ends the game. Everyone's missions are revealed and the top score wins."})]})]})}function CN({code:r,user:e}){const[t,s]=ne.useState(null),[o,a]=ne.useState({}),[c,f]=ne.useState({}),[p,g]=ne.useState(null),[y,_]=ne.useState({}),[w,R]=ne.useState([]),[I,O]=ne.useState({}),[U,B]=ne.useState({}),[Y,pe]=ne.useState(!0),[ue,$]=ne.useState(null),[ae,se]=ne.useState(!1);ne.useEffect(()=>{let ge=!1;const le=[];return se(!1),(async()=>{try{if(await go(),await nv(r),ge)return;se(!0);const{db:M}=Bt(),W="missions/rooms/"+r;le.push(Yt(Ne(M,".info/connected"),F=>{const C=!!F.val();if(pe(C),C){const A=Ne(M,W+"/presence/"+e.id);rk(A).set(!1).then(()=>sr(A,!0)).catch(()=>{})}})),le.push(Yt(Ne(M,W+"/meta"),F=>{if(!F.exists()){s(null),$("No room with that code.");return}s(F.val()),$(null)})),le.push(Yt(Ne(M,W+"/players"),F=>a(F.val()??{}))),le.push(Yt(Ne(M,W+"/presence"),F=>f(F.val()??{}))),le.push(Yt(Ne(M,W+"/secrets/"+e.id),F=>g(F.val()??null),()=>{})),le.push(Yt(Ne(M,W+"/accusations/"+e.id),F=>_(F.val()??{}))),le.push(Yt(Ne(M,W+"/accusations"),F=>{const C=F.val()??{},A=[];for(const[ee,re]of Object.entries(C))for(const Q of Object.values(re??{}))(Q==null?void 0:Q.targetId)===e.id&&A.push({...Q,accuserId:ee});R(A)}))}catch(M){ge||$(M.message)}})(),()=>{ge=!0;for(const M of le)M()}},[r,e.id]);const oe=t==null?void 0:t.phase,xe=ne.useRef(!1);ne.useEffect(()=>{oe!=="play"||!ae||p!=null&&p.missionId||xe.current||(xe.current=!0,aN(r,e.id).catch(()=>{}).finally(()=>{xe.current=!1}))},[oe,ae,p==null?void 0:p.missionId,r,e.id]),ne.useEffect(()=>{if(oe!=="reveal")return;const{db:ge}=Bt(),le="missions/rooms/"+r,M=Yt(Ne(ge,le+"/secrets"),F=>O(F.val()??{}),()=>{}),W=Yt(Ne(ge,le+"/accusations"),F=>B(F.val()??{}));return()=>{M(),W()}},[oe,r]);const Pe=ne.useRef(void 0);ne.useEffect(()=>{oe==="play"&&Pe.current==="lobby"&&je.play("whoosh"),oe==="reveal"&&Pe.current&&Pe.current!=="reveal"&&je.play("timeup"),Pe.current=oe},[oe]);const ke=w.filter(ge=>ge.correct).length,Ee=ne.useRef(null);ne.useEffect(()=>{Ee.current!==null&&ke>Ee.current&&je.play("sting"),Ee.current=ke},[ke]);const Le=ne.useMemo(()=>Object.values(o).sort((ge,le)=>ge.joinedAt-le.joinedAt),[o]),Be=(t==null?void 0:t.hostId)===e.id;let be;return ue?be=N.jsxs("main",{className:"content stack",children:[N.jsx("p",{className:"alert",role:"alert",children:ue}),N.jsx("button",{className:"btn",onClick:()=>{localStorage.removeItem(fr),hn("/")},children:"Back"})]}):t?oe==="lobby"?be=N.jsx(IN,{meta:t,players:Le,presence:c,isHost:Be,user:e}):oe==="play"?be=N.jsx(kN,{code:r,user:e,players:Le,secret:p,myAcc:y,againstMe:w,isHost:Be}):be=N.jsx(NN,{code:r,user:e,players:Le,secrets:I,accusations:U,isHost:Be}):be=N.jsx("main",{className:"content",children:N.jsx("p",{className:"lede",children:"Finding the table…"})}),N.jsxs("div",{className:"room-root","data-phase":oe??"loading","data-testid":"room-root",children:[!Y&&N.jsx("p",{className:"reconnect","data-testid":"reconnect-banner",children:"Reconnecting… your game is saved."}),be]})}function IN({meta:r,players:e,presence:t,isHost:s,user:o}){const[a,c]=ne.useState(null),f=window.location.origin+window.location.pathname+"#/play/"+r.code;return N.jsxs("main",{className:"content stack","data-testid":"lobby-screen",children:[N.jsx("p",{className:"kicker",children:"Room code"}),N.jsx("div",{className:"code","data-testid":"room-code",children:r.code}),N.jsxs("p",{className:"hint",children:["Others open this page, log in, and join with this code.",N.jsx("br",{}),N.jsx("span",{className:"source",children:f})]}),N.jsx("button",{className:"linkish",onClick:()=>{var p;(p=navigator.clipboard)==null||p.writeText(f).catch(()=>{})},children:"Copy invite link"}),N.jsxs("h2",{className:"lobby-title",children:["At the table (",e.length,")"]}),N.jsx("ul",{className:"players",children:e.map(p=>N.jsxs("li",{className:"player","data-testid":"lobby-player",children:[N.jsx("span",{className:"avatar",children:p.name.slice(0,1).toUpperCase()}),N.jsxs("span",{className:"player-copy",children:[p.name,p.id===r.hostId?" · host":"",p.id===o.id?" (you)":"",t[p.id]===!1?" · away":""]})]},p.id))}),s?N.jsx("button",{className:"btn","data-testid":"start-game",disabled:e.length<Vs,onClick:()=>oN(r.code).catch(p=>c(p.message)),children:e.length<Vs?"Waiting for "+Vs+" players":"Deal the missions"}):N.jsx("p",{className:"status",children:"Waiting for the host to deal the missions…"}),a&&N.jsx("p",{className:"alert",children:a}),N.jsx(rv,{}),N.jsx("button",{className:"linkish",onClick:()=>{localStorage.removeItem(fr),hn("/")},children:"Leave to home"})]})}function kN({code:r,user:e,players:t,secret:s,myAcc:o,againstMe:a,isHost:c}){var ae;const[f,p]=ne.useState(!1),[g,y]=ne.useState(null),[_,w]=ne.useState(!1),[R,I]=ne.useState(!1),[O,U]=ne.useState(null),B=Object.keys(o),Y=ca-B.length,pe=a.filter(se=>se.correct),ue=se=>{var oe;return((oe=t.find(xe=>xe.id===se))==null?void 0:oe.name)??"Someone"},$=async()=>{if(!s)return;const se=!s.done;try{await uN(r,e.id,se),se?(je.play("chime"),y("done"),window.setTimeout(()=>y(null),1800)):je.play("pop")}catch(oe){U(oe.message)}};return N.jsxs("main",{className:"content stack play","data-testid":"play-screen",children:[g==="done"&&N.jsx("div",{className:"stamp big-stamp","data-testid":"done-stamp",children:"SAUCED IT! 🤫"}),N.jsxs("section",{className:"card mission-card","data-testid":"mission-card",children:[N.jsx("p",{className:"kicker",children:"Your secret mission"}),s!=null&&s.missionId?f?N.jsx("p",{className:"mission-text hidden-mission","data-testid":"mission-hidden",children:"Hidden. Tap Show to peek."}):N.jsxs(N.Fragment,{children:[N.jsx("p",{className:"tag",children:((ae=Or.find(se=>se.id===s.missionId))==null?void 0:ae.kind)==="say"?"SAY IT":"MAKE IT HAPPEN"}),N.jsx("p",{className:"mission-text","data-testid":"mission-text","data-mission-id":s.missionId,children:ua(s.missionId)})]}):N.jsx("p",{className:"lede",children:"Dealing your mission…"}),N.jsx("div",{className:"row",children:N.jsx("button",{className:"linkish","data-testid":"toggle-hide",onClick:()=>p(se=>!se),children:f?"Show mission":"Hide mission"})}),(s==null?void 0:s.missionId)&&N.jsx("button",{className:"btn "+(s.done?"btn-done":""),"data-testid":"mark-done",onClick:$,children:s.done?"✅ Marked done (secret until the end) · tap to undo":"🤫 I did it!"}),N.jsx("p",{className:"hint",children:"Nobody sees this. Keep a straight face."})]}),pe.length>0&&N.jsxs("p",{className:"alert","data-testid":"caught-notice",children:["🚨 ",pe.map(se=>ue(se.accuserId)).join(" and ")," caught you! Your mission scores ",pt.caught,". Keep playing to catch others."]}),N.jsxs("section",{className:"card stack",children:[N.jsx("h3",{children:"Accusations"}),N.jsxs("p",{className:"hint","data-testid":"accusations-left",children:["You have ",Y," of ",ca," accusations left. Right guess: +",pt.correctAccusation,". Wrong: ",pt.wrongAccusation,"."]}),N.jsx("button",{className:"btn","data-testid":"open-accuse",disabled:Y<=0,onClick:()=>w(!0),children:Y>0?"🕵️ Accuse someone":"No accusations left"}),B.length>0&&N.jsx("ul",{className:"acc-list",children:Object.entries(o).map(([se,oe])=>N.jsxs("li",{"data-testid":"my-accusation",children:[oe.correct?"✅":"❌"," You accused ",ue(oe.targetId)," of: ",ua(oe.guessId)," — ",oe.correct?"correct! +"+pt.correctAccusation:"wrong. "+pt.wrongAccusation]},se))})]}),N.jsxs("section",{className:"card",children:[N.jsx("h3",{children:"Players"}),N.jsx("p",{className:"player-copy",children:t.map(se=>se.name).join(" · ")})]}),O&&N.jsx("p",{className:"alert",children:O}),c&&(R?N.jsxs("div",{className:"card stack",children:[N.jsx("p",{children:"End the game and reveal everyone's missions?"}),N.jsx("button",{className:"btn","data-testid":"confirm-end",onClick:()=>lN(r).catch(se=>U(se.message)),children:"Yes, reveal"}),N.jsx("button",{className:"linkish",onClick:()=>I(!1),children:"Keep playing"})]}):N.jsx("button",{className:"btn btn-end","data-testid":"end-game",onClick:()=>I(!0),children:"End game & reveal"})),_&&N.jsx(TN,{code:r,user:e,players:t,usedSlots:B,onClose:()=>w(!1)})]})}function TN({code:r,user:e,players:t,usedSlots:s,onClose:o}){var ue;const[a,c]=ne.useState(null),[f,p]=ne.useState(null),[g,y]=ne.useState(null),[_,w]=ne.useState(!1),[R,I]=ne.useState(null),[O,U]=ne.useState("all"),B=t.filter($=>$.id!==e.id),Y=((ue=t.find($=>$.id===a))==null?void 0:ue.name)??"",pe=async()=>{if(!(!a||!f)){w(!0),I(null);try{const $=await dN(r,e.id,a,f,s);y($),je.play($?"fanfare":"trombone")}catch($){I($.message)}finally{w(!1)}}};return N.jsx("div",{className:"sheet-backdrop","data-testid":"accuse-sheet",children:N.jsx("div",{className:"sheet stack",children:g!==null?N.jsxs("div",{className:"stack center","data-testid":"accuse-result","data-correct":g?"1":"0",children:[N.jsx("div",{className:"stamp "+(g?"":"trombone"),children:g?"CAUGHT! +"+pt.correctAccusation:"WOMP WOMP "+pt.wrongAccusation}),N.jsx("p",{className:"lede",children:g?"You nailed "+Y+"'s mission.":"Nope. "+Y+" is off the hook, and you lose a point."}),N.jsx("button",{className:"btn","data-testid":"accuse-close",onClick:o,children:"Back to dinner"})]}):a?N.jsxs(N.Fragment,{children:[N.jsxs("h2",{children:["What's ",Y,"'s mission?"]}),N.jsx("p",{className:"hint",children:"Pick the mission you think they have. This uses one of your accusations."}),N.jsx("div",{className:"row",children:["all","say","do"].map($=>N.jsx("button",{className:"linkish "+(O===$?"on":""),onClick:()=>U($),children:$==="all"?"All":$==="say"?"Say it":"Make it happen"},$))}),N.jsx("div",{className:"mission-pick",children:Or.filter($=>O==="all"||$.kind===O).map($=>N.jsx("button",{className:"choice "+(f===$.id?"selected":""),"data-testid":"guess-option","data-mission-id":$.id,onClick:()=>p($.id),children:N.jsx("span",{className:"choice-text",children:$.text})},$.id))}),R&&N.jsx("p",{className:"alert",children:R}),N.jsx("button",{className:"btn","data-testid":"accuse-submit",disabled:!f||_,onClick:pe,children:_?"Checking…":"Accuse "+Y}),N.jsx("button",{className:"linkish",onClick:()=>{c(null),p(null)},children:"Back"})]}):N.jsxs(N.Fragment,{children:[N.jsx("h2",{children:"Who do you suspect?"}),B.map($=>N.jsx("button",{className:"choice","data-testid":"accuse-target","data-name":$.name,onClick:()=>{c($.id),je.play("pop")},children:$.name},$.id)),N.jsx("button",{className:"linkish",onClick:o,children:"Cancel"})]})})})}function NN({code:r,user:e,players:t,secrets:s,accusations:o,isHost:a}){var R;const c=ne.useMemo(()=>hN(t,s,o),[t,s,o]),f=I=>{var O;return((O=t.find(U=>U.id===I))==null?void 0:O.name)??"Someone"},p=((R=c[0])==null?void 0:R.total)??0,g=c.filter(I=>I.total===p),y=g.some(I=>I.id===e.id),_=ne.useRef(!1);ne.useEffect(()=>{_.current||c.length===0||!c.some(I=>I.missionId)||(_.current=!0,window.setTimeout(()=>je.play(y?"fanfare":"softBell"),600))},[c,y]);const w=[];for(const[I,O]of Object.entries(o))for(const U of Object.values(O??{}))U&&w.push({...U,accuserId:I});return N.jsxs("main",{className:"content stack","data-testid":"reveal-screen",children:[N.jsx("p",{className:"kicker",children:"The reveal"}),N.jsxs("h1",{className:"hero-title","data-testid":"winner-line",children:[g.map(I=>I.name).join(" & ")," ",g.length>1?"tie for":"wins"," Secret Sauce! 🏆"]}),N.jsx("div",{className:"stack",children:c.map((I,O)=>N.jsxs("div",{className:"card reveal-card","data-testid":"reveal-row","data-player":I.name,children:[N.jsxs("div",{className:"score-row",children:[N.jsxs("b",{children:[O+1,". ",I.name,I.id===e.id?" (you)":""]}),N.jsx("span",{className:"points","data-testid":"reveal-total",children:I.total})]}),N.jsxs("p",{className:"mission-small","data-testid":"reveal-mission",children:["Mission: ",ua(I.missionId)]}),N.jsxs("p",{className:"hint",children:[I.caughtBy.length?"🚨 Caught by "+I.caughtBy.map(f).join(", ")+" ("+I.missionPoints+")":I.done?"✅ Pulled it off, never caught (+"+I.missionPoints+")":"Didn't finish (0)"," · ","Accusations: ",I.correctAcc," right, ",I.wrongAcc," wrong (",I.accusationPoints>=0?"+":"",I.accusationPoints,")"]})]},I.id))}),N.jsxs("div",{className:"card",children:[N.jsx("h3",{children:"Who accused whom"}),w.length===0?N.jsx("p",{className:"hint",children:"Nobody accused anyone. Bold table."}):N.jsx("ul",{className:"acc-list",children:w.map((I,O)=>N.jsxs("li",{children:[I.correct?"✅":"❌"," ",f(I.accuserId)," accused ",f(I.targetId),": “",ua(I.guessId),"”"]},O))})]}),a&&N.jsx("button",{className:"btn","data-testid":"new-table",onClick:async()=>{const I=await tv();hn("/play/"+I)},children:"Start a new table"}),N.jsx("button",{className:"linkish",onClick:()=>{localStorage.removeItem(fr),hn("/")},children:"Home"})]})}c0.createRoot(document.getElementById("root")).render(N.jsx(ne.StrictMode,{children:N.jsx(wN,{})}));
