var a0=Object.defineProperty;var u0=(r,e,t)=>e in r?a0(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var _e=(r,e,t)=>u0(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var yc={exports:{}},Ts={},vc={exports:{}},ce={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dm;function c0(){if(dm)return ce;dm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function w(C){return C===null||typeof C!="object"?null:(C=_&&C[_]||C["@@iterator"],typeof C=="function"?C:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},P=Object.assign,A={};function U(C,b,ie){this.props=C,this.context=b,this.refs=A,this.updater=ie||N}U.prototype.isReactComponent={},U.prototype.setState=function(C,b){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,b,"setState")},U.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function z(){}z.prototype=U.prototype;function $(C,b,ie){this.props=C,this.context=b,this.refs=A,this.updater=ie||N}var ue=$.prototype=new z;ue.constructor=$,P(ue,U.prototype),ue.isPureReactComponent=!0;var ae=Array.isArray,le=Object.prototype.hasOwnProperty,G={current:null},ne={key:!0,ref:!0,__self:!0,__source:!0};function pe(C,b,ie){var oe,ee={},ge=null,x=null;if(b!=null)for(oe in b.ref!==void 0&&(x=b.ref),b.key!==void 0&&(ge=""+b.key),b)le.call(b,oe)&&!ne.hasOwnProperty(oe)&&(ee[oe]=b[oe]);var Ce=arguments.length-2;if(Ce===1)ee.children=ie;else if(1<Ce){for(var Fe=Array(Ce),Nt=0;Nt<Ce;Nt++)Fe[Nt]=arguments[Nt+2];ee.children=Fe}if(C&&C.defaultProps)for(oe in Ce=C.defaultProps,Ce)ee[oe]===void 0&&(ee[oe]=Ce[oe]);return{$$typeof:r,type:C,key:ge,ref:x,props:ee,_owner:G.current}}function be(C,b){return{$$typeof:r,type:C.type,key:b,ref:C.ref,props:C.props,_owner:C._owner}}function Re(C){return typeof C=="object"&&C!==null&&C.$$typeof===r}function Z(C){var b={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(ie){return b[ie]})}var re=/\/+/g;function Oe(C,b){return typeof C=="object"&&C!==null&&C.key!=null?Z(""+C.key):b.toString(36)}function We(C,b,ie,oe,ee){var ge=typeof C;(ge==="undefined"||ge==="boolean")&&(C=null);var x=!1;if(C===null)x=!0;else switch(ge){case"string":case"number":x=!0;break;case"object":switch(C.$$typeof){case r:case e:x=!0}}if(x)return x=C,ee=ee(x),C=oe===""?"."+Oe(x,0):oe,ae(ee)?(ie="",C!=null&&(ie=C.replace(re,"$&/")+"/"),We(ee,b,ie,"",function(Nt){return Nt})):ee!=null&&(Re(ee)&&(ee=be(ee,ie+(!ee.key||x&&x.key===ee.key?"":(""+ee.key).replace(re,"$&/")+"/")+C)),b.push(ee)),1;if(x=0,oe=oe===""?".":oe+":",ae(C))for(var Ce=0;Ce<C.length;Ce++){ge=C[Ce];var Fe=oe+Oe(ge,Ce);x+=We(ge,b,ie,Fe,ee)}else if(Fe=w(C),typeof Fe=="function")for(C=Fe.call(C),Ce=0;!(ge=C.next()).done;)ge=ge.value,Fe=oe+Oe(ge,Ce++),x+=We(ge,b,ie,Fe,ee);else if(ge==="object")throw b=String(C),Error("Objects are not valid as a React child (found: "+(b==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return x}function Le(C,b,ie){if(C==null)return C;var oe=[],ee=0;return We(C,oe,"","",function(ge){return b.call(ie,ge,ee++)}),oe}function De(C){if(C._status===-1){var b=C._result;b=b(),b.then(function(ie){(C._status===0||C._status===-1)&&(C._status=1,C._result=ie)},function(ie){(C._status===0||C._status===-1)&&(C._status=2,C._result=ie)}),C._status===-1&&(C._status=0,C._result=b)}if(C._status===1)return C._result.default;throw C._result}var ve={current:null},B={transition:null},q={ReactCurrentDispatcher:ve,ReactCurrentBatchConfig:B,ReactCurrentOwner:G};function O(){throw Error("act(...) is not supported in production builds of React.")}return ce.Children={map:Le,forEach:function(C,b,ie){Le(C,function(){b.apply(this,arguments)},ie)},count:function(C){var b=0;return Le(C,function(){b++}),b},toArray:function(C){return Le(C,function(b){return b})||[]},only:function(C){if(!Re(C))throw Error("React.Children.only expected to receive a single React element child.");return C}},ce.Component=U,ce.Fragment=t,ce.Profiler=o,ce.PureComponent=$,ce.StrictMode=s,ce.Suspense=p,ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,ce.act=O,ce.cloneElement=function(C,b,ie){if(C==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+C+".");var oe=P({},C.props),ee=C.key,ge=C.ref,x=C._owner;if(b!=null){if(b.ref!==void 0&&(ge=b.ref,x=G.current),b.key!==void 0&&(ee=""+b.key),C.type&&C.type.defaultProps)var Ce=C.type.defaultProps;for(Fe in b)le.call(b,Fe)&&!ne.hasOwnProperty(Fe)&&(oe[Fe]=b[Fe]===void 0&&Ce!==void 0?Ce[Fe]:b[Fe])}var Fe=arguments.length-2;if(Fe===1)oe.children=ie;else if(1<Fe){Ce=Array(Fe);for(var Nt=0;Nt<Fe;Nt++)Ce[Nt]=arguments[Nt+2];oe.children=Ce}return{$$typeof:r,type:C.type,key:ee,ref:ge,props:oe,_owner:x}},ce.createContext=function(C){return C={$$typeof:c,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},C.Provider={$$typeof:a,_context:C},C.Consumer=C},ce.createElement=pe,ce.createFactory=function(C){var b=pe.bind(null,C);return b.type=C,b},ce.createRef=function(){return{current:null}},ce.forwardRef=function(C){return{$$typeof:h,render:C}},ce.isValidElement=Re,ce.lazy=function(C){return{$$typeof:y,_payload:{_status:-1,_result:C},_init:De}},ce.memo=function(C,b){return{$$typeof:m,type:C,compare:b===void 0?null:b}},ce.startTransition=function(C){var b=B.transition;B.transition={};try{C()}finally{B.transition=b}},ce.unstable_act=O,ce.useCallback=function(C,b){return ve.current.useCallback(C,b)},ce.useContext=function(C){return ve.current.useContext(C)},ce.useDebugValue=function(){},ce.useDeferredValue=function(C){return ve.current.useDeferredValue(C)},ce.useEffect=function(C,b){return ve.current.useEffect(C,b)},ce.useId=function(){return ve.current.useId()},ce.useImperativeHandle=function(C,b,ie){return ve.current.useImperativeHandle(C,b,ie)},ce.useInsertionEffect=function(C,b){return ve.current.useInsertionEffect(C,b)},ce.useLayoutEffect=function(C,b){return ve.current.useLayoutEffect(C,b)},ce.useMemo=function(C,b){return ve.current.useMemo(C,b)},ce.useReducer=function(C,b,ie){return ve.current.useReducer(C,b,ie)},ce.useRef=function(C){return ve.current.useRef(C)},ce.useState=function(C){return ve.current.useState(C)},ce.useSyncExternalStore=function(C,b,ie){return ve.current.useSyncExternalStore(C,b,ie)},ce.useTransition=function(){return ve.current.useTransition()},ce.version="18.3.1",ce}var hm;function _d(){return hm||(hm=1,vc.exports=c0()),vc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm;function d0(){if(fm)return Ts;fm=1;var r=_d(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(h,p,m){var y,_={},w=null,N=null;m!==void 0&&(w=""+m),p.key!==void 0&&(w=""+p.key),p.ref!==void 0&&(N=p.ref);for(y in p)s.call(p,y)&&!a.hasOwnProperty(y)&&(_[y]=p[y]);if(h&&h.defaultProps)for(y in p=h.defaultProps,p)_[y]===void 0&&(_[y]=p[y]);return{$$typeof:e,type:h,key:w,ref:N,props:_,_owner:o.current}}return Ts.Fragment=t,Ts.jsx=c,Ts.jsxs=c,Ts}var pm;function h0(){return pm||(pm=1,yc.exports=d0()),yc.exports}var I=h0(),Te=_d(),El={},wc={exports:{}},Ct={},Ec={exports:{}},Sc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function f0(){return mm||(mm=1,(function(r){function e(B,q){var O=B.length;B.push(q);e:for(;0<O;){var C=O-1>>>1,b=B[C];if(0<o(b,q))B[C]=q,B[O]=b,O=C;else break e}}function t(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var q=B[0],O=B.pop();if(O!==q){B[0]=O;e:for(var C=0,b=B.length,ie=b>>>1;C<ie;){var oe=2*(C+1)-1,ee=B[oe],ge=oe+1,x=B[ge];if(0>o(ee,O))ge<b&&0>o(x,ee)?(B[C]=x,B[ge]=O,C=ge):(B[C]=ee,B[oe]=O,C=oe);else if(ge<b&&0>o(x,O))B[C]=x,B[ge]=O,C=ge;else break e}}return q}function o(B,q){var O=B.sortIndex-q.sortIndex;return O!==0?O:B.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;r.unstable_now=function(){return a.now()}}else{var c=Date,h=c.now();r.unstable_now=function(){return c.now()-h}}var p=[],m=[],y=1,_=null,w=3,N=!1,P=!1,A=!1,U=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,$=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ue(B){for(var q=t(m);q!==null;){if(q.callback===null)s(m);else if(q.startTime<=B)s(m),q.sortIndex=q.expirationTime,e(p,q);else break;q=t(m)}}function ae(B){if(A=!1,ue(B),!P)if(t(p)!==null)P=!0,De(le);else{var q=t(m);q!==null&&ve(ae,q.startTime-B)}}function le(B,q){P=!1,A&&(A=!1,z(pe),pe=-1),N=!0;var O=w;try{for(ue(q),_=t(p);_!==null&&(!(_.expirationTime>q)||B&&!Z());){var C=_.callback;if(typeof C=="function"){_.callback=null,w=_.priorityLevel;var b=C(_.expirationTime<=q);q=r.unstable_now(),typeof b=="function"?_.callback=b:_===t(p)&&s(p),ue(q)}else s(p);_=t(p)}if(_!==null)var ie=!0;else{var oe=t(m);oe!==null&&ve(ae,oe.startTime-q),ie=!1}return ie}finally{_=null,w=O,N=!1}}var G=!1,ne=null,pe=-1,be=5,Re=-1;function Z(){return!(r.unstable_now()-Re<be)}function re(){if(ne!==null){var B=r.unstable_now();Re=B;var q=!0;try{q=ne(!0,B)}finally{q?Oe():(G=!1,ne=null)}}else G=!1}var Oe;if(typeof $=="function")Oe=function(){$(re)};else if(typeof MessageChannel<"u"){var We=new MessageChannel,Le=We.port2;We.port1.onmessage=re,Oe=function(){Le.postMessage(null)}}else Oe=function(){U(re,0)};function De(B){ne=B,G||(G=!0,Oe())}function ve(B,q){pe=U(function(){B(r.unstable_now())},q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_continueExecution=function(){P||N||(P=!0,De(le))},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):be=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return w},r.unstable_getFirstCallbackNode=function(){return t(p)},r.unstable_next=function(B){switch(w){case 1:case 2:case 3:var q=3;break;default:q=w}var O=w;w=q;try{return B()}finally{w=O}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(B,q){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var O=w;w=B;try{return q()}finally{w=O}},r.unstable_scheduleCallback=function(B,q,O){var C=r.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?C+O:C):O=C,B){case 1:var b=-1;break;case 2:b=250;break;case 5:b=1073741823;break;case 4:b=1e4;break;default:b=5e3}return b=O+b,B={id:y++,callback:q,priorityLevel:B,startTime:O,expirationTime:b,sortIndex:-1},O>C?(B.sortIndex=O,e(m,B),t(p)===null&&B===t(m)&&(A?(z(pe),pe=-1):A=!0,ve(ae,O-C))):(B.sortIndex=b,e(p,B),P||N||(P=!0,De(le))),B},r.unstable_shouldYield=Z,r.unstable_wrapCallback=function(B){var q=w;return function(){var O=w;w=q;try{return B.apply(this,arguments)}finally{w=O}}}})(Sc)),Sc}var gm;function p0(){return gm||(gm=1,Ec.exports=f0()),Ec.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m;function m0(){if(_m)return Ct;_m=1;var r=_d(),e=p0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function a(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},_={};function w(n){return p.call(_,n)?!0:p.call(y,n)?!1:m.test(n)?_[n]=!0:(y[n]=!0,!1)}function N(n,i,l,u){if(l!==null&&l.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function P(n,i,l,u){if(i===null||typeof i>"u"||N(n,i,l,u))return!0;if(u)return!1;if(l!==null)switch(l.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function A(n,i,l,u,d,f,g){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=d,this.mustUseProperty=l,this.propertyName=n,this.type=i,this.sanitizeURL=f,this.removeEmptyString=g}var U={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){U[n]=new A(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];U[i]=new A(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){U[n]=new A(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){U[n]=new A(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){U[n]=new A(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){U[n]=new A(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){U[n]=new A(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){U[n]=new A(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){U[n]=new A(n,5,!1,n.toLowerCase(),null,!1,!1)});var z=/[\-:]([a-z])/g;function $(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(z,$);U[i]=new A(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(z,$);U[i]=new A(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(z,$);U[i]=new A(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){U[n]=new A(n,1,!1,n.toLowerCase(),null,!1,!1)}),U.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){U[n]=new A(n,1,!1,n.toLowerCase(),null,!0,!0)});function ue(n,i,l,u){var d=U.hasOwnProperty(i)?U[i]:null;(d!==null?d.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(P(i,l,d,u)&&(l=null),u||d===null?w(i)&&(l===null?n.removeAttribute(i):n.setAttribute(i,""+l)):d.mustUseProperty?n[d.propertyName]=l===null?d.type===3?!1:"":l:(i=d.attributeName,u=d.attributeNamespace,l===null?n.removeAttribute(i):(d=d.type,l=d===3||d===4&&l===!0?"":""+l,u?n.setAttributeNS(u,i,l):n.setAttribute(i,l))))}var ae=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,le=Symbol.for("react.element"),G=Symbol.for("react.portal"),ne=Symbol.for("react.fragment"),pe=Symbol.for("react.strict_mode"),be=Symbol.for("react.profiler"),Re=Symbol.for("react.provider"),Z=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),Oe=Symbol.for("react.suspense"),We=Symbol.for("react.suspense_list"),Le=Symbol.for("react.memo"),De=Symbol.for("react.lazy"),ve=Symbol.for("react.offscreen"),B=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var O=Object.assign,C;function b(n){if(C===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);C=i&&i[1]||""}return`
`+C+n}var ie=!1;function oe(n,i){if(!n||ie)return"";ie=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(R){var u=R}Reflect.construct(n,[],i)}else{try{i.call()}catch(R){u=R}n.call(i.prototype)}else{try{throw Error()}catch(R){u=R}n()}}catch(R){if(R&&u&&typeof R.stack=="string"){for(var d=R.stack.split(`
`),f=u.stack.split(`
`),g=d.length-1,v=f.length-1;1<=g&&0<=v&&d[g]!==f[v];)v--;for(;1<=g&&0<=v;g--,v--)if(d[g]!==f[v]){if(g!==1||v!==1)do if(g--,v--,0>v||d[g]!==f[v]){var E=`
`+d[g].replace(" at new "," at ");return n.displayName&&E.includes("<anonymous>")&&(E=E.replace("<anonymous>",n.displayName)),E}while(1<=g&&0<=v);break}}}finally{ie=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?b(n):""}function ee(n){switch(n.tag){case 5:return b(n.type);case 16:return b("Lazy");case 13:return b("Suspense");case 19:return b("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ne:return"Fragment";case G:return"Portal";case be:return"Profiler";case pe:return"StrictMode";case Oe:return"Suspense";case We:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Z:return(n.displayName||"Context")+".Consumer";case Re:return(n._context.displayName||"Context")+".Provider";case re:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Le:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case De:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function x(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===pe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Fe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Nt(n){var i=Fe(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var d=l.get,f=l.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(g){u=""+g,f.call(this,g)}}),Object.defineProperty(n,i,{enumerable:l.enumerable}),{getValue:function(){return u},setValue:function(g){u=""+g},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function co(n){n._valueTracker||(n._valueTracker=Nt(n))}function gh(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var l=i.getValue(),u="";return n&&(u=Fe(n)?n.checked?"true":"false":n.value),n=u,n!==l?(i.setValue(n),!0):!1}function ho(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ta(n,i){var l=i.checked;return O({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function _h(n,i){var l=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;l=Ce(i.value!=null?i.value:l),n._wrapperState={initialChecked:u,initialValue:l,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function yh(n,i){i=i.checked,i!=null&&ue(n,"checked",i,!1)}function ka(n,i){yh(n,i);var l=Ce(i.value),u=i.type;if(l!=null)u==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Na(n,i.type,l):i.hasOwnProperty("defaultValue")&&Na(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function vh(n,i,l){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,l||i===n.value||(n.value=i),n.defaultValue=i}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function Na(n,i,l){(i!=="number"||ho(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var zi=Array.isArray;function Hr(n,i,l,u){if(n=n.options,i){i={};for(var d=0;d<l.length;d++)i["$"+l[d]]=!0;for(l=0;l<n.length;l++)d=i.hasOwnProperty("$"+n[l].value),n[l].selected!==d&&(n[l].selected=d),d&&u&&(n[l].defaultSelected=!0)}else{for(l=""+Ce(l),i=null,d=0;d<n.length;d++){if(n[d].value===l){n[d].selected=!0,u&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Ra(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return O({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function wh(n,i){var l=i.value;if(l==null){if(l=i.children,i=i.defaultValue,l!=null){if(i!=null)throw Error(t(92));if(zi(l)){if(1<l.length)throw Error(t(93));l=l[0]}i=l}i==null&&(i=""),l=i}n._wrapperState={initialValue:Ce(l)}}function Eh(n,i){var l=Ce(i.value),u=Ce(i.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),i.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),u!=null&&(n.defaultValue=""+u)}function Sh(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Ch(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Pa(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Ch(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var fo,Ih=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,l,u,d){MSApp.execUnsafeLocalFunction(function(){return n(i,l,u,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(fo=fo||document.createElement("div"),fo.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=fo.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Bi(n,i){if(i){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=i;return}}n.textContent=i}var Hi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hv=["Webkit","ms","Moz","O"];Object.keys(Hi).forEach(function(n){hv.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Hi[i]=Hi[n]})});function Th(n,i,l){return i==null||typeof i=="boolean"||i===""?"":l||typeof i!="number"||i===0||Hi.hasOwnProperty(n)&&Hi[n]?(""+i).trim():i+"px"}function kh(n,i){n=n.style;for(var l in i)if(i.hasOwnProperty(l)){var u=l.indexOf("--")===0,d=Th(l,i[l],u);l==="float"&&(l="cssFloat"),u?n.setProperty(l,d):n[l]=d}}var fv=O({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xa(n,i){if(i){if(fv[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Aa(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ba=null;function Oa(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var La=null,Wr=null,Vr=null;function Nh(n){if(n=cs(n)){if(typeof La!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Mo(i),La(n.stateNode,n.type,i))}}function Rh(n){Wr?Vr?Vr.push(n):Vr=[n]:Wr=n}function Ph(){if(Wr){var n=Wr,i=Vr;if(Vr=Wr=null,Nh(n),i)for(n=0;n<i.length;n++)Nh(i[n])}}function xh(n,i){return n(i)}function Ah(){}var Da=!1;function bh(n,i,l){if(Da)return n(i,l);Da=!0;try{return xh(n,i,l)}finally{Da=!1,(Wr!==null||Vr!==null)&&(Ah(),Ph())}}function Wi(n,i){var l=n.stateNode;if(l===null)return null;var u=Mo(l);if(u===null)return null;l=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,i,typeof l));return l}var Ma=!1;if(h)try{var Vi={};Object.defineProperty(Vi,"passive",{get:function(){Ma=!0}}),window.addEventListener("test",Vi,Vi),window.removeEventListener("test",Vi,Vi)}catch{Ma=!1}function pv(n,i,l,u,d,f,g,v,E){var R=Array.prototype.slice.call(arguments,3);try{i.apply(l,R)}catch(D){this.onError(D)}}var $i=!1,po=null,mo=!1,Ua=null,mv={onError:function(n){$i=!0,po=n}};function gv(n,i,l,u,d,f,g,v,E){$i=!1,po=null,pv.apply(mv,arguments)}function _v(n,i,l,u,d,f,g,v,E){if(gv.apply(this,arguments),$i){if($i){var R=po;$i=!1,po=null}else throw Error(t(198));mo||(mo=!0,Ua=R)}}function cr(n){var i=n,l=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(l=i.return),n=i.return;while(n)}return i.tag===3?l:null}function Oh(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Lh(n){if(cr(n)!==n)throw Error(t(188))}function yv(n){var i=n.alternate;if(!i){if(i=cr(n),i===null)throw Error(t(188));return i!==n?null:n}for(var l=n,u=i;;){var d=l.return;if(d===null)break;var f=d.alternate;if(f===null){if(u=d.return,u!==null){l=u;continue}break}if(d.child===f.child){for(f=d.child;f;){if(f===l)return Lh(d),n;if(f===u)return Lh(d),i;f=f.sibling}throw Error(t(188))}if(l.return!==u.return)l=d,u=f;else{for(var g=!1,v=d.child;v;){if(v===l){g=!0,l=d,u=f;break}if(v===u){g=!0,u=d,l=f;break}v=v.sibling}if(!g){for(v=f.child;v;){if(v===l){g=!0,l=f,u=d;break}if(v===u){g=!0,u=f,l=d;break}v=v.sibling}if(!g)throw Error(t(189))}}if(l.alternate!==u)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:i}function Dh(n){return n=yv(n),n!==null?Mh(n):null}function Mh(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Mh(n);if(i!==null)return i;n=n.sibling}return null}var Uh=e.unstable_scheduleCallback,Fh=e.unstable_cancelCallback,vv=e.unstable_shouldYield,wv=e.unstable_requestPaint,Ge=e.unstable_now,Ev=e.unstable_getCurrentPriorityLevel,Fa=e.unstable_ImmediatePriority,jh=e.unstable_UserBlockingPriority,go=e.unstable_NormalPriority,Sv=e.unstable_LowPriority,zh=e.unstable_IdlePriority,_o=null,on=null;function Cv(n){if(on&&typeof on.onCommitFiberRoot=="function")try{on.onCommitFiberRoot(_o,n,void 0,(n.current.flags&128)===128)}catch{}}var Wt=Math.clz32?Math.clz32:kv,Iv=Math.log,Tv=Math.LN2;function kv(n){return n>>>=0,n===0?32:31-(Iv(n)/Tv|0)|0}var yo=64,vo=4194304;function Gi(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wo(n,i){var l=n.pendingLanes;if(l===0)return 0;var u=0,d=n.suspendedLanes,f=n.pingedLanes,g=l&268435455;if(g!==0){var v=g&~d;v!==0?u=Gi(v):(f&=g,f!==0&&(u=Gi(f)))}else g=l&~d,g!==0?u=Gi(g):f!==0&&(u=Gi(f));if(u===0)return 0;if(i!==0&&i!==u&&(i&d)===0&&(d=u&-u,f=i&-i,d>=f||d===16&&(f&4194240)!==0))return i;if((u&4)!==0&&(u|=l&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)l=31-Wt(i),d=1<<l,u|=n[l],i&=~d;return u}function Nv(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rv(n,i){for(var l=n.suspendedLanes,u=n.pingedLanes,d=n.expirationTimes,f=n.pendingLanes;0<f;){var g=31-Wt(f),v=1<<g,E=d[g];E===-1?((v&l)===0||(v&u)!==0)&&(d[g]=Nv(v,i)):E<=i&&(n.expiredLanes|=v),f&=~v}}function ja(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Bh(){var n=yo;return yo<<=1,(yo&4194240)===0&&(yo=64),n}function za(n){for(var i=[],l=0;31>l;l++)i.push(n);return i}function Ki(n,i,l){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Wt(i),n[i]=l}function Pv(n,i){var l=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<l;){var d=31-Wt(l),f=1<<d;i[d]=0,u[d]=-1,n[d]=-1,l&=~f}}function Ba(n,i){var l=n.entangledLanes|=i;for(n=n.entanglements;l;){var u=31-Wt(l),d=1<<u;d&i|n[u]&i&&(n[u]|=i),l&=~d}}var Ie=0;function Hh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Wh,Ha,Vh,$h,Gh,Wa=!1,Eo=[],Pn=null,xn=null,An=null,qi=new Map,Yi=new Map,bn=[],xv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kh(n,i){switch(n){case"focusin":case"focusout":Pn=null;break;case"dragenter":case"dragleave":xn=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":qi.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yi.delete(i.pointerId)}}function Qi(n,i,l,u,d,f){return n===null||n.nativeEvent!==f?(n={blockedOn:i,domEventName:l,eventSystemFlags:u,nativeEvent:f,targetContainers:[d]},i!==null&&(i=cs(i),i!==null&&Ha(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Av(n,i,l,u,d){switch(i){case"focusin":return Pn=Qi(Pn,n,i,l,u,d),!0;case"dragenter":return xn=Qi(xn,n,i,l,u,d),!0;case"mouseover":return An=Qi(An,n,i,l,u,d),!0;case"pointerover":var f=d.pointerId;return qi.set(f,Qi(qi.get(f)||null,n,i,l,u,d)),!0;case"gotpointercapture":return f=d.pointerId,Yi.set(f,Qi(Yi.get(f)||null,n,i,l,u,d)),!0}return!1}function qh(n){var i=dr(n.target);if(i!==null){var l=cr(i);if(l!==null){if(i=l.tag,i===13){if(i=Oh(l),i!==null){n.blockedOn=i,Gh(n.priority,function(){Vh(l)});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function So(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var l=$a(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var u=new l.constructor(l.type,l);ba=u,l.target.dispatchEvent(u),ba=null}else return i=cs(l),i!==null&&Ha(i),n.blockedOn=l,!1;i.shift()}return!0}function Yh(n,i,l){So(n)&&l.delete(i)}function bv(){Wa=!1,Pn!==null&&So(Pn)&&(Pn=null),xn!==null&&So(xn)&&(xn=null),An!==null&&So(An)&&(An=null),qi.forEach(Yh),Yi.forEach(Yh)}function Ji(n,i){n.blockedOn===i&&(n.blockedOn=null,Wa||(Wa=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,bv)))}function Xi(n){function i(d){return Ji(d,n)}if(0<Eo.length){Ji(Eo[0],n);for(var l=1;l<Eo.length;l++){var u=Eo[l];u.blockedOn===n&&(u.blockedOn=null)}}for(Pn!==null&&Ji(Pn,n),xn!==null&&Ji(xn,n),An!==null&&Ji(An,n),qi.forEach(i),Yi.forEach(i),l=0;l<bn.length;l++)u=bn[l],u.blockedOn===n&&(u.blockedOn=null);for(;0<bn.length&&(l=bn[0],l.blockedOn===null);)qh(l),l.blockedOn===null&&bn.shift()}var $r=ae.ReactCurrentBatchConfig,Co=!0;function Ov(n,i,l,u){var d=Ie,f=$r.transition;$r.transition=null;try{Ie=1,Va(n,i,l,u)}finally{Ie=d,$r.transition=f}}function Lv(n,i,l,u){var d=Ie,f=$r.transition;$r.transition=null;try{Ie=4,Va(n,i,l,u)}finally{Ie=d,$r.transition=f}}function Va(n,i,l,u){if(Co){var d=$a(n,i,l,u);if(d===null)au(n,i,u,Io,l),Kh(n,u);else if(Av(d,n,i,l,u))u.stopPropagation();else if(Kh(n,u),i&4&&-1<xv.indexOf(n)){for(;d!==null;){var f=cs(d);if(f!==null&&Wh(f),f=$a(n,i,l,u),f===null&&au(n,i,u,Io,l),f===d)break;d=f}d!==null&&u.stopPropagation()}else au(n,i,u,null,l)}}var Io=null;function $a(n,i,l,u){if(Io=null,n=Oa(u),n=dr(n),n!==null)if(i=cr(n),i===null)n=null;else if(l=i.tag,l===13){if(n=Oh(i),n!==null)return n;n=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Io=n,null}function Qh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ev()){case Fa:return 1;case jh:return 4;case go:case Sv:return 16;case zh:return 536870912;default:return 16}default:return 16}}var On=null,Ga=null,To=null;function Jh(){if(To)return To;var n,i=Ga,l=i.length,u,d="value"in On?On.value:On.textContent,f=d.length;for(n=0;n<l&&i[n]===d[n];n++);var g=l-n;for(u=1;u<=g&&i[l-u]===d[f-u];u++);return To=d.slice(n,1<u?1-u:void 0)}function ko(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function No(){return!0}function Xh(){return!1}function Rt(n){function i(l,u,d,f,g){this._reactName=l,this._targetInst=d,this.type=u,this.nativeEvent=f,this.target=g,this.currentTarget=null;for(var v in n)n.hasOwnProperty(v)&&(l=n[v],this[v]=l?l(f):f[v]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?No:Xh,this.isPropagationStopped=Xh,this}return O(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=No)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=No)},persist:function(){},isPersistent:No}),i}var Gr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ka=Rt(Gr),Zi=O({},Gr,{view:0,detail:0}),Dv=Rt(Zi),qa,Ya,es,Ro=O({},Zi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ja,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==es&&(es&&n.type==="mousemove"?(qa=n.screenX-es.screenX,Ya=n.screenY-es.screenY):Ya=qa=0,es=n),qa)},movementY:function(n){return"movementY"in n?n.movementY:Ya}}),Zh=Rt(Ro),Mv=O({},Ro,{dataTransfer:0}),Uv=Rt(Mv),Fv=O({},Zi,{relatedTarget:0}),Qa=Rt(Fv),jv=O({},Gr,{animationName:0,elapsedTime:0,pseudoElement:0}),zv=Rt(jv),Bv=O({},Gr,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Hv=Rt(Bv),Wv=O({},Gr,{data:0}),ef=Rt(Wv),Vv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$v={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Gv[n])?!!i[n]:!1}function Ja(){return Kv}var qv=O({},Zi,{key:function(n){if(n.key){var i=Vv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ko(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?$v[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ja,charCode:function(n){return n.type==="keypress"?ko(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ko(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Yv=Rt(qv),Qv=O({},Ro,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tf=Rt(Qv),Jv=O({},Zi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ja}),Xv=Rt(Jv),Zv=O({},Gr,{propertyName:0,elapsedTime:0,pseudoElement:0}),ew=Rt(Zv),tw=O({},Ro,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),nw=Rt(tw),rw=[9,13,27,32],Xa=h&&"CompositionEvent"in window,ts=null;h&&"documentMode"in document&&(ts=document.documentMode);var iw=h&&"TextEvent"in window&&!ts,nf=h&&(!Xa||ts&&8<ts&&11>=ts),rf=" ",sf=!1;function of(n,i){switch(n){case"keyup":return rw.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Kr=!1;function sw(n,i){switch(n){case"compositionend":return lf(i);case"keypress":return i.which!==32?null:(sf=!0,rf);case"textInput":return n=i.data,n===rf&&sf?null:n;default:return null}}function ow(n,i){if(Kr)return n==="compositionend"||!Xa&&of(n,i)?(n=Jh(),To=Ga=On=null,Kr=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return nf&&i.locale!=="ko"?null:i.data;default:return null}}var lw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function af(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!lw[n.type]:i==="textarea"}function uf(n,i,l,u){Rh(u),i=Oo(i,"onChange"),0<i.length&&(l=new Ka("onChange","change",null,l,u),n.push({event:l,listeners:i}))}var ns=null,rs=null;function aw(n){Nf(n,0)}function Po(n){var i=Xr(n);if(gh(i))return n}function uw(n,i){if(n==="change")return i}var cf=!1;if(h){var Za;if(h){var eu="oninput"in document;if(!eu){var df=document.createElement("div");df.setAttribute("oninput","return;"),eu=typeof df.oninput=="function"}Za=eu}else Za=!1;cf=Za&&(!document.documentMode||9<document.documentMode)}function hf(){ns&&(ns.detachEvent("onpropertychange",ff),rs=ns=null)}function ff(n){if(n.propertyName==="value"&&Po(rs)){var i=[];uf(i,rs,n,Oa(n)),bh(aw,i)}}function cw(n,i,l){n==="focusin"?(hf(),ns=i,rs=l,ns.attachEvent("onpropertychange",ff)):n==="focusout"&&hf()}function dw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Po(rs)}function hw(n,i){if(n==="click")return Po(i)}function fw(n,i){if(n==="input"||n==="change")return Po(i)}function pw(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Vt=typeof Object.is=="function"?Object.is:pw;function is(n,i){if(Vt(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var l=Object.keys(n),u=Object.keys(i);if(l.length!==u.length)return!1;for(u=0;u<l.length;u++){var d=l[u];if(!p.call(i,d)||!Vt(n[d],i[d]))return!1}return!0}function pf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function mf(n,i){var l=pf(n);n=0;for(var u;l;){if(l.nodeType===3){if(u=n+l.textContent.length,n<=i&&u>=i)return{node:l,offset:i-n};n=u}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=pf(l)}}function gf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?gf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function _f(){for(var n=window,i=ho();i instanceof n.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)n=i.contentWindow;else break;i=ho(n.document)}return i}function tu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function mw(n){var i=_f(),l=n.focusedElem,u=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&gf(l.ownerDocument.documentElement,l)){if(u!==null&&tu(l)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in l)l.selectionStart=i,l.selectionEnd=Math.min(n,l.value.length);else if(n=(i=l.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=l.textContent.length,f=Math.min(u.start,d);u=u.end===void 0?f:Math.min(u.end,d),!n.extend&&f>u&&(d=u,u=f,f=d),d=mf(l,f);var g=mf(l,u);d&&g&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==g.node||n.focusOffset!==g.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),f>u?(n.addRange(i),n.extend(g.node,g.offset)):(i.setEnd(g.node,g.offset),n.addRange(i)))}}for(i=[],n=l;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<i.length;l++)n=i[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var gw=h&&"documentMode"in document&&11>=document.documentMode,qr=null,nu=null,ss=null,ru=!1;function yf(n,i,l){var u=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;ru||qr==null||qr!==ho(u)||(u=qr,"selectionStart"in u&&tu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),ss&&is(ss,u)||(ss=u,u=Oo(nu,"onSelect"),0<u.length&&(i=new Ka("onSelect","select",null,i,l),n.push({event:i,listeners:u}),i.target=qr)))}function xo(n,i){var l={};return l[n.toLowerCase()]=i.toLowerCase(),l["Webkit"+n]="webkit"+i,l["Moz"+n]="moz"+i,l}var Yr={animationend:xo("Animation","AnimationEnd"),animationiteration:xo("Animation","AnimationIteration"),animationstart:xo("Animation","AnimationStart"),transitionend:xo("Transition","TransitionEnd")},iu={},vf={};h&&(vf=document.createElement("div").style,"AnimationEvent"in window||(delete Yr.animationend.animation,delete Yr.animationiteration.animation,delete Yr.animationstart.animation),"TransitionEvent"in window||delete Yr.transitionend.transition);function Ao(n){if(iu[n])return iu[n];if(!Yr[n])return n;var i=Yr[n],l;for(l in i)if(i.hasOwnProperty(l)&&l in vf)return iu[n]=i[l];return n}var wf=Ao("animationend"),Ef=Ao("animationiteration"),Sf=Ao("animationstart"),Cf=Ao("transitionend"),If=new Map,Tf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ln(n,i){If.set(n,i),a(i,[n])}for(var su=0;su<Tf.length;su++){var ou=Tf[su],_w=ou.toLowerCase(),yw=ou[0].toUpperCase()+ou.slice(1);Ln(_w,"on"+yw)}Ln(wf,"onAnimationEnd"),Ln(Ef,"onAnimationIteration"),Ln(Sf,"onAnimationStart"),Ln("dblclick","onDoubleClick"),Ln("focusin","onFocus"),Ln("focusout","onBlur"),Ln(Cf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var os="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vw=new Set("cancel close invalid load scroll toggle".split(" ").concat(os));function kf(n,i,l){var u=n.type||"unknown-event";n.currentTarget=l,_v(u,i,void 0,n),n.currentTarget=null}function Nf(n,i){i=(i&4)!==0;for(var l=0;l<n.length;l++){var u=n[l],d=u.event;u=u.listeners;e:{var f=void 0;if(i)for(var g=u.length-1;0<=g;g--){var v=u[g],E=v.instance,R=v.currentTarget;if(v=v.listener,E!==f&&d.isPropagationStopped())break e;kf(d,v,R),f=E}else for(g=0;g<u.length;g++){if(v=u[g],E=v.instance,R=v.currentTarget,v=v.listener,E!==f&&d.isPropagationStopped())break e;kf(d,v,R),f=E}}}if(mo)throw n=Ua,mo=!1,Ua=null,n}function Me(n,i){var l=i[pu];l===void 0&&(l=i[pu]=new Set);var u=n+"__bubble";l.has(u)||(Rf(i,n,2,!1),l.add(u))}function lu(n,i,l){var u=0;i&&(u|=4),Rf(l,n,u,i)}var bo="_reactListening"+Math.random().toString(36).slice(2);function ls(n){if(!n[bo]){n[bo]=!0,s.forEach(function(l){l!=="selectionchange"&&(vw.has(l)||lu(l,!1,n),lu(l,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[bo]||(i[bo]=!0,lu("selectionchange",!1,i))}}function Rf(n,i,l,u){switch(Qh(i)){case 1:var d=Ov;break;case 4:d=Lv;break;default:d=Va}l=d.bind(null,i,l,n),d=void 0,!Ma||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),u?d!==void 0?n.addEventListener(i,l,{capture:!0,passive:d}):n.addEventListener(i,l,!0):d!==void 0?n.addEventListener(i,l,{passive:d}):n.addEventListener(i,l,!1)}function au(n,i,l,u,d){var f=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var g=u.tag;if(g===3||g===4){var v=u.stateNode.containerInfo;if(v===d||v.nodeType===8&&v.parentNode===d)break;if(g===4)for(g=u.return;g!==null;){var E=g.tag;if((E===3||E===4)&&(E=g.stateNode.containerInfo,E===d||E.nodeType===8&&E.parentNode===d))return;g=g.return}for(;v!==null;){if(g=dr(v),g===null)return;if(E=g.tag,E===5||E===6){u=f=g;continue e}v=v.parentNode}}u=u.return}bh(function(){var R=f,D=Oa(l),M=[];e:{var L=If.get(n);if(L!==void 0){var H=Ka,V=n;switch(n){case"keypress":if(ko(l)===0)break e;case"keydown":case"keyup":H=Yv;break;case"focusin":V="focus",H=Qa;break;case"focusout":V="blur",H=Qa;break;case"beforeblur":case"afterblur":H=Qa;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=Zh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=Uv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=Xv;break;case wf:case Ef:case Sf:H=zv;break;case Cf:H=ew;break;case"scroll":H=Dv;break;case"wheel":H=nw;break;case"copy":case"cut":case"paste":H=Hv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=tf}var K=(i&4)!==0,Ke=!K&&n==="scroll",T=K?L!==null?L+"Capture":null:L;K=[];for(var S=R,k;S!==null;){k=S;var F=k.stateNode;if(k.tag===5&&F!==null&&(k=F,T!==null&&(F=Wi(S,T),F!=null&&K.push(as(S,F,k)))),Ke)break;S=S.return}0<K.length&&(L=new H(L,V,null,l,D),M.push({event:L,listeners:K}))}}if((i&7)===0){e:{if(L=n==="mouseover"||n==="pointerover",H=n==="mouseout"||n==="pointerout",L&&l!==ba&&(V=l.relatedTarget||l.fromElement)&&(dr(V)||V[pn]))break e;if((H||L)&&(L=D.window===D?D:(L=D.ownerDocument)?L.defaultView||L.parentWindow:window,H?(V=l.relatedTarget||l.toElement,H=R,V=V?dr(V):null,V!==null&&(Ke=cr(V),V!==Ke||V.tag!==5&&V.tag!==6)&&(V=null)):(H=null,V=R),H!==V)){if(K=Zh,F="onMouseLeave",T="onMouseEnter",S="mouse",(n==="pointerout"||n==="pointerover")&&(K=tf,F="onPointerLeave",T="onPointerEnter",S="pointer"),Ke=H==null?L:Xr(H),k=V==null?L:Xr(V),L=new K(F,S+"leave",H,l,D),L.target=Ke,L.relatedTarget=k,F=null,dr(D)===R&&(K=new K(T,S+"enter",V,l,D),K.target=k,K.relatedTarget=Ke,F=K),Ke=F,H&&V)t:{for(K=H,T=V,S=0,k=K;k;k=Qr(k))S++;for(k=0,F=T;F;F=Qr(F))k++;for(;0<S-k;)K=Qr(K),S--;for(;0<k-S;)T=Qr(T),k--;for(;S--;){if(K===T||T!==null&&K===T.alternate)break t;K=Qr(K),T=Qr(T)}K=null}else K=null;H!==null&&Pf(M,L,H,K,!1),V!==null&&Ke!==null&&Pf(M,Ke,V,K,!0)}}e:{if(L=R?Xr(R):window,H=L.nodeName&&L.nodeName.toLowerCase(),H==="select"||H==="input"&&L.type==="file")var Y=uw;else if(af(L))if(cf)Y=fw;else{Y=dw;var Q=cw}else(H=L.nodeName)&&H.toLowerCase()==="input"&&(L.type==="checkbox"||L.type==="radio")&&(Y=hw);if(Y&&(Y=Y(n,R))){uf(M,Y,l,D);break e}Q&&Q(n,L,R),n==="focusout"&&(Q=L._wrapperState)&&Q.controlled&&L.type==="number"&&Na(L,"number",L.value)}switch(Q=R?Xr(R):window,n){case"focusin":(af(Q)||Q.contentEditable==="true")&&(qr=Q,nu=R,ss=null);break;case"focusout":ss=nu=qr=null;break;case"mousedown":ru=!0;break;case"contextmenu":case"mouseup":case"dragend":ru=!1,yf(M,l,D);break;case"selectionchange":if(gw)break;case"keydown":case"keyup":yf(M,l,D)}var J;if(Xa)e:{switch(n){case"compositionstart":var se="onCompositionStart";break e;case"compositionend":se="onCompositionEnd";break e;case"compositionupdate":se="onCompositionUpdate";break e}se=void 0}else Kr?of(n,l)&&(se="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(se="onCompositionStart");se&&(nf&&l.locale!=="ko"&&(Kr||se!=="onCompositionStart"?se==="onCompositionEnd"&&Kr&&(J=Jh()):(On=D,Ga="value"in On?On.value:On.textContent,Kr=!0)),Q=Oo(R,se),0<Q.length&&(se=new ef(se,n,null,l,D),M.push({event:se,listeners:Q}),J?se.data=J:(J=lf(l),J!==null&&(se.data=J)))),(J=iw?sw(n,l):ow(n,l))&&(R=Oo(R,"onBeforeInput"),0<R.length&&(D=new ef("onBeforeInput","beforeinput",null,l,D),M.push({event:D,listeners:R}),D.data=J))}Nf(M,i)})}function as(n,i,l){return{instance:n,listener:i,currentTarget:l}}function Oo(n,i){for(var l=i+"Capture",u=[];n!==null;){var d=n,f=d.stateNode;d.tag===5&&f!==null&&(d=f,f=Wi(n,l),f!=null&&u.unshift(as(n,f,d)),f=Wi(n,i),f!=null&&u.push(as(n,f,d))),n=n.return}return u}function Qr(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Pf(n,i,l,u,d){for(var f=i._reactName,g=[];l!==null&&l!==u;){var v=l,E=v.alternate,R=v.stateNode;if(E!==null&&E===u)break;v.tag===5&&R!==null&&(v=R,d?(E=Wi(l,f),E!=null&&g.unshift(as(l,E,v))):d||(E=Wi(l,f),E!=null&&g.push(as(l,E,v)))),l=l.return}g.length!==0&&n.push({event:i,listeners:g})}var ww=/\r\n?/g,Ew=/\u0000|\uFFFD/g;function xf(n){return(typeof n=="string"?n:""+n).replace(ww,`
`).replace(Ew,"")}function Lo(n,i,l){if(i=xf(i),xf(n)!==i&&l)throw Error(t(425))}function Do(){}var uu=null,cu=null;function du(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var hu=typeof setTimeout=="function"?setTimeout:void 0,Sw=typeof clearTimeout=="function"?clearTimeout:void 0,Af=typeof Promise=="function"?Promise:void 0,Cw=typeof queueMicrotask=="function"?queueMicrotask:typeof Af<"u"?function(n){return Af.resolve(null).then(n).catch(Iw)}:hu;function Iw(n){setTimeout(function(){throw n})}function fu(n,i){var l=i,u=0;do{var d=l.nextSibling;if(n.removeChild(l),d&&d.nodeType===8)if(l=d.data,l==="/$"){if(u===0){n.removeChild(d),Xi(i);return}u--}else l!=="$"&&l!=="$?"&&l!=="$!"||u++;l=d}while(l);Xi(i)}function Dn(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function bf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return n;i--}else l==="/$"&&i++}n=n.previousSibling}return null}var Jr=Math.random().toString(36).slice(2),ln="__reactFiber$"+Jr,us="__reactProps$"+Jr,pn="__reactContainer$"+Jr,pu="__reactEvents$"+Jr,Tw="__reactListeners$"+Jr,kw="__reactHandles$"+Jr;function dr(n){var i=n[ln];if(i)return i;for(var l=n.parentNode;l;){if(i=l[pn]||l[ln]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(n=bf(n);n!==null;){if(l=n[ln])return l;n=bf(n)}return i}n=l,l=n.parentNode}return null}function cs(n){return n=n[ln]||n[pn],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Xr(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Mo(n){return n[us]||null}var mu=[],Zr=-1;function Mn(n){return{current:n}}function Ue(n){0>Zr||(n.current=mu[Zr],mu[Zr]=null,Zr--)}function Pe(n,i){Zr++,mu[Zr]=n.current,n.current=i}var Un={},at=Mn(Un),yt=Mn(!1),hr=Un;function ei(n,i){var l=n.type.contextTypes;if(!l)return Un;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var d={},f;for(f in l)d[f]=i[f];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function vt(n){return n=n.childContextTypes,n!=null}function Uo(){Ue(yt),Ue(at)}function Of(n,i,l){if(at.current!==Un)throw Error(t(168));Pe(at,i),Pe(yt,l)}function Lf(n,i,l){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return l;u=u.getChildContext();for(var d in u)if(!(d in i))throw Error(t(108,x(n)||"Unknown",d));return O({},l,u)}function Fo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Un,hr=at.current,Pe(at,n),Pe(yt,yt.current),!0}function Df(n,i,l){var u=n.stateNode;if(!u)throw Error(t(169));l?(n=Lf(n,i,hr),u.__reactInternalMemoizedMergedChildContext=n,Ue(yt),Ue(at),Pe(at,n)):Ue(yt),Pe(yt,l)}var mn=null,jo=!1,gu=!1;function Mf(n){mn===null?mn=[n]:mn.push(n)}function Nw(n){jo=!0,Mf(n)}function Fn(){if(!gu&&mn!==null){gu=!0;var n=0,i=Ie;try{var l=mn;for(Ie=1;n<l.length;n++){var u=l[n];do u=u(!0);while(u!==null)}mn=null,jo=!1}catch(d){throw mn!==null&&(mn=mn.slice(n+1)),Uh(Fa,Fn),d}finally{Ie=i,gu=!1}}return null}var ti=[],ni=0,zo=null,Bo=0,Lt=[],Dt=0,fr=null,gn=1,_n="";function pr(n,i){ti[ni++]=Bo,ti[ni++]=zo,zo=n,Bo=i}function Uf(n,i,l){Lt[Dt++]=gn,Lt[Dt++]=_n,Lt[Dt++]=fr,fr=n;var u=gn;n=_n;var d=32-Wt(u)-1;u&=~(1<<d),l+=1;var f=32-Wt(i)+d;if(30<f){var g=d-d%5;f=(u&(1<<g)-1).toString(32),u>>=g,d-=g,gn=1<<32-Wt(i)+d|l<<d|u,_n=f+n}else gn=1<<f|l<<d|u,_n=n}function _u(n){n.return!==null&&(pr(n,1),Uf(n,1,0))}function yu(n){for(;n===zo;)zo=ti[--ni],ti[ni]=null,Bo=ti[--ni],ti[ni]=null;for(;n===fr;)fr=Lt[--Dt],Lt[Dt]=null,_n=Lt[--Dt],Lt[Dt]=null,gn=Lt[--Dt],Lt[Dt]=null}var Pt=null,xt=null,je=!1,$t=null;function Ff(n,i){var l=jt(5,null,null,0);l.elementType="DELETED",l.stateNode=i,l.return=n,i=n.deletions,i===null?(n.deletions=[l],n.flags|=16):i.push(l)}function jf(n,i){switch(n.tag){case 5:var l=n.type;return i=i.nodeType!==1||l.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Pt=n,xt=Dn(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Pt=n,xt=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(l=fr!==null?{id:gn,overflow:_n}:null,n.memoizedState={dehydrated:i,treeContext:l,retryLane:1073741824},l=jt(18,null,null,0),l.stateNode=i,l.return=n,n.child=l,Pt=n,xt=null,!0):!1;default:return!1}}function vu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function wu(n){if(je){var i=xt;if(i){var l=i;if(!jf(n,i)){if(vu(n))throw Error(t(418));i=Dn(l.nextSibling);var u=Pt;i&&jf(n,i)?Ff(u,l):(n.flags=n.flags&-4097|2,je=!1,Pt=n)}}else{if(vu(n))throw Error(t(418));n.flags=n.flags&-4097|2,je=!1,Pt=n}}}function zf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Pt=n}function Ho(n){if(n!==Pt)return!1;if(!je)return zf(n),je=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!du(n.type,n.memoizedProps)),i&&(i=xt)){if(vu(n))throw Bf(),Error(t(418));for(;i;)Ff(n,i),i=Dn(i.nextSibling)}if(zf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(i===0){xt=Dn(n.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++}n=n.nextSibling}xt=null}}else xt=Pt?Dn(n.stateNode.nextSibling):null;return!0}function Bf(){for(var n=xt;n;)n=Dn(n.nextSibling)}function ri(){xt=Pt=null,je=!1}function Eu(n){$t===null?$t=[n]:$t.push(n)}var Rw=ae.ReactCurrentBatchConfig;function ds(n,i,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var u=l.stateNode}if(!u)throw Error(t(147,n));var d=u,f=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===f?i.ref:(i=function(g){var v=d.refs;g===null?delete v[f]:v[f]=g},i._stringRef=f,i)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function Wo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Hf(n){var i=n._init;return i(n._payload)}function Wf(n){function i(T,S){if(n){var k=T.deletions;k===null?(T.deletions=[S],T.flags|=16):k.push(S)}}function l(T,S){if(!n)return null;for(;S!==null;)i(T,S),S=S.sibling;return null}function u(T,S){for(T=new Map;S!==null;)S.key!==null?T.set(S.key,S):T.set(S.index,S),S=S.sibling;return T}function d(T,S){return T=Gn(T,S),T.index=0,T.sibling=null,T}function f(T,S,k){return T.index=k,n?(k=T.alternate,k!==null?(k=k.index,k<S?(T.flags|=2,S):k):(T.flags|=2,S)):(T.flags|=1048576,S)}function g(T){return n&&T.alternate===null&&(T.flags|=2),T}function v(T,S,k,F){return S===null||S.tag!==6?(S=hc(k,T.mode,F),S.return=T,S):(S=d(S,k),S.return=T,S)}function E(T,S,k,F){var Y=k.type;return Y===ne?D(T,S,k.props.children,F,k.key):S!==null&&(S.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===De&&Hf(Y)===S.type)?(F=d(S,k.props),F.ref=ds(T,S,k),F.return=T,F):(F=fl(k.type,k.key,k.props,null,T.mode,F),F.ref=ds(T,S,k),F.return=T,F)}function R(T,S,k,F){return S===null||S.tag!==4||S.stateNode.containerInfo!==k.containerInfo||S.stateNode.implementation!==k.implementation?(S=fc(k,T.mode,F),S.return=T,S):(S=d(S,k.children||[]),S.return=T,S)}function D(T,S,k,F,Y){return S===null||S.tag!==7?(S=Sr(k,T.mode,F,Y),S.return=T,S):(S=d(S,k),S.return=T,S)}function M(T,S,k){if(typeof S=="string"&&S!==""||typeof S=="number")return S=hc(""+S,T.mode,k),S.return=T,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case le:return k=fl(S.type,S.key,S.props,null,T.mode,k),k.ref=ds(T,null,S),k.return=T,k;case G:return S=fc(S,T.mode,k),S.return=T,S;case De:var F=S._init;return M(T,F(S._payload),k)}if(zi(S)||q(S))return S=Sr(S,T.mode,k,null),S.return=T,S;Wo(T,S)}return null}function L(T,S,k,F){var Y=S!==null?S.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return Y!==null?null:v(T,S,""+k,F);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case le:return k.key===Y?E(T,S,k,F):null;case G:return k.key===Y?R(T,S,k,F):null;case De:return Y=k._init,L(T,S,Y(k._payload),F)}if(zi(k)||q(k))return Y!==null?null:D(T,S,k,F,null);Wo(T,k)}return null}function H(T,S,k,F,Y){if(typeof F=="string"&&F!==""||typeof F=="number")return T=T.get(k)||null,v(S,T,""+F,Y);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case le:return T=T.get(F.key===null?k:F.key)||null,E(S,T,F,Y);case G:return T=T.get(F.key===null?k:F.key)||null,R(S,T,F,Y);case De:var Q=F._init;return H(T,S,k,Q(F._payload),Y)}if(zi(F)||q(F))return T=T.get(k)||null,D(S,T,F,Y,null);Wo(S,F)}return null}function V(T,S,k,F){for(var Y=null,Q=null,J=S,se=S=0,tt=null;J!==null&&se<k.length;se++){J.index>se?(tt=J,J=null):tt=J.sibling;var Ee=L(T,J,k[se],F);if(Ee===null){J===null&&(J=tt);break}n&&J&&Ee.alternate===null&&i(T,J),S=f(Ee,S,se),Q===null?Y=Ee:Q.sibling=Ee,Q=Ee,J=tt}if(se===k.length)return l(T,J),je&&pr(T,se),Y;if(J===null){for(;se<k.length;se++)J=M(T,k[se],F),J!==null&&(S=f(J,S,se),Q===null?Y=J:Q.sibling=J,Q=J);return je&&pr(T,se),Y}for(J=u(T,J);se<k.length;se++)tt=H(J,T,se,k[se],F),tt!==null&&(n&&tt.alternate!==null&&J.delete(tt.key===null?se:tt.key),S=f(tt,S,se),Q===null?Y=tt:Q.sibling=tt,Q=tt);return n&&J.forEach(function(Kn){return i(T,Kn)}),je&&pr(T,se),Y}function K(T,S,k,F){var Y=q(k);if(typeof Y!="function")throw Error(t(150));if(k=Y.call(k),k==null)throw Error(t(151));for(var Q=Y=null,J=S,se=S=0,tt=null,Ee=k.next();J!==null&&!Ee.done;se++,Ee=k.next()){J.index>se?(tt=J,J=null):tt=J.sibling;var Kn=L(T,J,Ee.value,F);if(Kn===null){J===null&&(J=tt);break}n&&J&&Kn.alternate===null&&i(T,J),S=f(Kn,S,se),Q===null?Y=Kn:Q.sibling=Kn,Q=Kn,J=tt}if(Ee.done)return l(T,J),je&&pr(T,se),Y;if(J===null){for(;!Ee.done;se++,Ee=k.next())Ee=M(T,Ee.value,F),Ee!==null&&(S=f(Ee,S,se),Q===null?Y=Ee:Q.sibling=Ee,Q=Ee);return je&&pr(T,se),Y}for(J=u(T,J);!Ee.done;se++,Ee=k.next())Ee=H(J,T,se,Ee.value,F),Ee!==null&&(n&&Ee.alternate!==null&&J.delete(Ee.key===null?se:Ee.key),S=f(Ee,S,se),Q===null?Y=Ee:Q.sibling=Ee,Q=Ee);return n&&J.forEach(function(l0){return i(T,l0)}),je&&pr(T,se),Y}function Ke(T,S,k,F){if(typeof k=="object"&&k!==null&&k.type===ne&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case le:e:{for(var Y=k.key,Q=S;Q!==null;){if(Q.key===Y){if(Y=k.type,Y===ne){if(Q.tag===7){l(T,Q.sibling),S=d(Q,k.props.children),S.return=T,T=S;break e}}else if(Q.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===De&&Hf(Y)===Q.type){l(T,Q.sibling),S=d(Q,k.props),S.ref=ds(T,Q,k),S.return=T,T=S;break e}l(T,Q);break}else i(T,Q);Q=Q.sibling}k.type===ne?(S=Sr(k.props.children,T.mode,F,k.key),S.return=T,T=S):(F=fl(k.type,k.key,k.props,null,T.mode,F),F.ref=ds(T,S,k),F.return=T,T=F)}return g(T);case G:e:{for(Q=k.key;S!==null;){if(S.key===Q)if(S.tag===4&&S.stateNode.containerInfo===k.containerInfo&&S.stateNode.implementation===k.implementation){l(T,S.sibling),S=d(S,k.children||[]),S.return=T,T=S;break e}else{l(T,S);break}else i(T,S);S=S.sibling}S=fc(k,T.mode,F),S.return=T,T=S}return g(T);case De:return Q=k._init,Ke(T,S,Q(k._payload),F)}if(zi(k))return V(T,S,k,F);if(q(k))return K(T,S,k,F);Wo(T,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,S!==null&&S.tag===6?(l(T,S.sibling),S=d(S,k),S.return=T,T=S):(l(T,S),S=hc(k,T.mode,F),S.return=T,T=S),g(T)):l(T,S)}return Ke}var ii=Wf(!0),Vf=Wf(!1),Vo=Mn(null),$o=null,si=null,Su=null;function Cu(){Su=si=$o=null}function Iu(n){var i=Vo.current;Ue(Vo),n._currentValue=i}function Tu(n,i,l){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===l)break;n=n.return}}function oi(n,i){$o=n,Su=si=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(wt=!0),n.firstContext=null)}function Mt(n){var i=n._currentValue;if(Su!==n)if(n={context:n,memoizedValue:i,next:null},si===null){if($o===null)throw Error(t(308));si=n,$o.dependencies={lanes:0,firstContext:n}}else si=si.next=n;return i}var mr=null;function ku(n){mr===null?mr=[n]:mr.push(n)}function $f(n,i,l,u){var d=i.interleaved;return d===null?(l.next=l,ku(i)):(l.next=d.next,d.next=l),i.interleaved=l,yn(n,u)}function yn(n,i){n.lanes|=i;var l=n.alternate;for(l!==null&&(l.lanes|=i),l=n,n=n.return;n!==null;)n.childLanes|=i,l=n.alternate,l!==null&&(l.childLanes|=i),l=n,n=n.return;return l.tag===3?l.stateNode:null}var jn=!1;function Nu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function vn(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function zn(n,i,l){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(we&2)!==0){var d=u.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),u.pending=i,yn(n,l)}return d=u.interleaved,d===null?(i.next=i,ku(u)):(i.next=d.next,d.next=i),u.interleaved=i,yn(n,l)}function Go(n,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,l|=u,i.lanes=l,Ba(n,l)}}function Kf(n,i){var l=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,l===u)){var d=null,f=null;if(l=l.firstBaseUpdate,l!==null){do{var g={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};f===null?d=f=g:f=f.next=g,l=l.next}while(l!==null);f===null?d=f=i:f=f.next=i}else d=f=i;l={baseState:u.baseState,firstBaseUpdate:d,lastBaseUpdate:f,shared:u.shared,effects:u.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=i:n.next=i,l.lastBaseUpdate=i}function Ko(n,i,l,u){var d=n.updateQueue;jn=!1;var f=d.firstBaseUpdate,g=d.lastBaseUpdate,v=d.shared.pending;if(v!==null){d.shared.pending=null;var E=v,R=E.next;E.next=null,g===null?f=R:g.next=R,g=E;var D=n.alternate;D!==null&&(D=D.updateQueue,v=D.lastBaseUpdate,v!==g&&(v===null?D.firstBaseUpdate=R:v.next=R,D.lastBaseUpdate=E))}if(f!==null){var M=d.baseState;g=0,D=R=E=null,v=f;do{var L=v.lane,H=v.eventTime;if((u&L)===L){D!==null&&(D=D.next={eventTime:H,lane:0,tag:v.tag,payload:v.payload,callback:v.callback,next:null});e:{var V=n,K=v;switch(L=i,H=l,K.tag){case 1:if(V=K.payload,typeof V=="function"){M=V.call(H,M,L);break e}M=V;break e;case 3:V.flags=V.flags&-65537|128;case 0:if(V=K.payload,L=typeof V=="function"?V.call(H,M,L):V,L==null)break e;M=O({},M,L);break e;case 2:jn=!0}}v.callback!==null&&v.lane!==0&&(n.flags|=64,L=d.effects,L===null?d.effects=[v]:L.push(v))}else H={eventTime:H,lane:L,tag:v.tag,payload:v.payload,callback:v.callback,next:null},D===null?(R=D=H,E=M):D=D.next=H,g|=L;if(v=v.next,v===null){if(v=d.shared.pending,v===null)break;L=v,v=L.next,L.next=null,d.lastBaseUpdate=L,d.shared.pending=null}}while(!0);if(D===null&&(E=M),d.baseState=E,d.firstBaseUpdate=R,d.lastBaseUpdate=D,i=d.shared.interleaved,i!==null){d=i;do g|=d.lane,d=d.next;while(d!==i)}else f===null&&(d.shared.lanes=0);yr|=g,n.lanes=g,n.memoizedState=M}}function qf(n,i,l){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],d=u.callback;if(d!==null){if(u.callback=null,u=l,typeof d!="function")throw Error(t(191,d));d.call(u)}}}var hs={},an=Mn(hs),fs=Mn(hs),ps=Mn(hs);function gr(n){if(n===hs)throw Error(t(174));return n}function Ru(n,i){switch(Pe(ps,i),Pe(fs,n),Pe(an,hs),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Pa(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Pa(i,n)}Ue(an),Pe(an,i)}function li(){Ue(an),Ue(fs),Ue(ps)}function Yf(n){gr(ps.current);var i=gr(an.current),l=Pa(i,n.type);i!==l&&(Pe(fs,n),Pe(an,l))}function Pu(n){fs.current===n&&(Ue(an),Ue(fs))}var ze=Mn(0);function qo(n){for(var i=n;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var xu=[];function Au(){for(var n=0;n<xu.length;n++)xu[n]._workInProgressVersionPrimary=null;xu.length=0}var Yo=ae.ReactCurrentDispatcher,bu=ae.ReactCurrentBatchConfig,_r=0,Be=null,Qe=null,Ze=null,Qo=!1,ms=!1,gs=0,Pw=0;function ut(){throw Error(t(321))}function Ou(n,i){if(i===null)return!1;for(var l=0;l<i.length&&l<n.length;l++)if(!Vt(n[l],i[l]))return!1;return!0}function Lu(n,i,l,u,d,f){if(_r=f,Be=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Yo.current=n===null||n.memoizedState===null?Ow:Lw,n=l(u,d),ms){f=0;do{if(ms=!1,gs=0,25<=f)throw Error(t(301));f+=1,Ze=Qe=null,i.updateQueue=null,Yo.current=Dw,n=l(u,d)}while(ms)}if(Yo.current=Zo,i=Qe!==null&&Qe.next!==null,_r=0,Ze=Qe=Be=null,Qo=!1,i)throw Error(t(300));return n}function Du(){var n=gs!==0;return gs=0,n}function un(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?Be.memoizedState=Ze=n:Ze=Ze.next=n,Ze}function Ut(){if(Qe===null){var n=Be.alternate;n=n!==null?n.memoizedState:null}else n=Qe.next;var i=Ze===null?Be.memoizedState:Ze.next;if(i!==null)Ze=i,Qe=n;else{if(n===null)throw Error(t(310));Qe=n,n={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},Ze===null?Be.memoizedState=Ze=n:Ze=Ze.next=n}return Ze}function _s(n,i){return typeof i=="function"?i(n):i}function Mu(n){var i=Ut(),l=i.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var u=Qe,d=u.baseQueue,f=l.pending;if(f!==null){if(d!==null){var g=d.next;d.next=f.next,f.next=g}u.baseQueue=d=f,l.pending=null}if(d!==null){f=d.next,u=u.baseState;var v=g=null,E=null,R=f;do{var D=R.lane;if((_r&D)===D)E!==null&&(E=E.next={lane:0,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),u=R.hasEagerState?R.eagerState:n(u,R.action);else{var M={lane:D,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null};E===null?(v=E=M,g=u):E=E.next=M,Be.lanes|=D,yr|=D}R=R.next}while(R!==null&&R!==f);E===null?g=u:E.next=v,Vt(u,i.memoizedState)||(wt=!0),i.memoizedState=u,i.baseState=g,i.baseQueue=E,l.lastRenderedState=u}if(n=l.interleaved,n!==null){d=n;do f=d.lane,Be.lanes|=f,yr|=f,d=d.next;while(d!==n)}else d===null&&(l.lanes=0);return[i.memoizedState,l.dispatch]}function Uu(n){var i=Ut(),l=i.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var u=l.dispatch,d=l.pending,f=i.memoizedState;if(d!==null){l.pending=null;var g=d=d.next;do f=n(f,g.action),g=g.next;while(g!==d);Vt(f,i.memoizedState)||(wt=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),l.lastRenderedState=f}return[f,u]}function Qf(){}function Jf(n,i){var l=Be,u=Ut(),d=i(),f=!Vt(u.memoizedState,d);if(f&&(u.memoizedState=d,wt=!0),u=u.queue,Fu(ep.bind(null,l,u,n),[n]),u.getSnapshot!==i||f||Ze!==null&&Ze.memoizedState.tag&1){if(l.flags|=2048,ys(9,Zf.bind(null,l,u,d,i),void 0,null),et===null)throw Error(t(349));(_r&30)!==0||Xf(l,i,d)}return d}function Xf(n,i,l){n.flags|=16384,n={getSnapshot:i,value:l},i=Be.updateQueue,i===null?(i={lastEffect:null,stores:null},Be.updateQueue=i,i.stores=[n]):(l=i.stores,l===null?i.stores=[n]:l.push(n))}function Zf(n,i,l,u){i.value=l,i.getSnapshot=u,tp(i)&&np(n)}function ep(n,i,l){return l(function(){tp(i)&&np(n)})}function tp(n){var i=n.getSnapshot;n=n.value;try{var l=i();return!Vt(n,l)}catch{return!0}}function np(n){var i=yn(n,1);i!==null&&Yt(i,n,1,-1)}function rp(n){var i=un();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:n},i.queue=n,n=n.dispatch=bw.bind(null,Be,n),[i.memoizedState,n]}function ys(n,i,l,u){return n={tag:n,create:i,destroy:l,deps:u,next:null},i=Be.updateQueue,i===null?(i={lastEffect:null,stores:null},Be.updateQueue=i,i.lastEffect=n.next=n):(l=i.lastEffect,l===null?i.lastEffect=n.next=n:(u=l.next,l.next=n,n.next=u,i.lastEffect=n)),n}function ip(){return Ut().memoizedState}function Jo(n,i,l,u){var d=un();Be.flags|=n,d.memoizedState=ys(1|i,l,void 0,u===void 0?null:u)}function Xo(n,i,l,u){var d=Ut();u=u===void 0?null:u;var f=void 0;if(Qe!==null){var g=Qe.memoizedState;if(f=g.destroy,u!==null&&Ou(u,g.deps)){d.memoizedState=ys(i,l,f,u);return}}Be.flags|=n,d.memoizedState=ys(1|i,l,f,u)}function sp(n,i){return Jo(8390656,8,n,i)}function Fu(n,i){return Xo(2048,8,n,i)}function op(n,i){return Xo(4,2,n,i)}function lp(n,i){return Xo(4,4,n,i)}function ap(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function up(n,i,l){return l=l!=null?l.concat([n]):null,Xo(4,4,ap.bind(null,i,n),l)}function ju(){}function cp(n,i){var l=Ut();i=i===void 0?null:i;var u=l.memoizedState;return u!==null&&i!==null&&Ou(i,u[1])?u[0]:(l.memoizedState=[n,i],n)}function dp(n,i){var l=Ut();i=i===void 0?null:i;var u=l.memoizedState;return u!==null&&i!==null&&Ou(i,u[1])?u[0]:(n=n(),l.memoizedState=[n,i],n)}function hp(n,i,l){return(_r&21)===0?(n.baseState&&(n.baseState=!1,wt=!0),n.memoizedState=l):(Vt(l,i)||(l=Bh(),Be.lanes|=l,yr|=l,n.baseState=!0),i)}function xw(n,i){var l=Ie;Ie=l!==0&&4>l?l:4,n(!0);var u=bu.transition;bu.transition={};try{n(!1),i()}finally{Ie=l,bu.transition=u}}function fp(){return Ut().memoizedState}function Aw(n,i,l){var u=Vn(n);if(l={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null},pp(n))mp(i,l);else if(l=$f(n,i,l,u),l!==null){var d=pt();Yt(l,n,u,d),gp(l,i,u)}}function bw(n,i,l){var u=Vn(n),d={lane:u,action:l,hasEagerState:!1,eagerState:null,next:null};if(pp(n))mp(i,d);else{var f=n.alternate;if(n.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var g=i.lastRenderedState,v=f(g,l);if(d.hasEagerState=!0,d.eagerState=v,Vt(v,g)){var E=i.interleaved;E===null?(d.next=d,ku(i)):(d.next=E.next,E.next=d),i.interleaved=d;return}}catch{}finally{}l=$f(n,i,d,u),l!==null&&(d=pt(),Yt(l,n,u,d),gp(l,i,u))}}function pp(n){var i=n.alternate;return n===Be||i!==null&&i===Be}function mp(n,i){ms=Qo=!0;var l=n.pending;l===null?i.next=i:(i.next=l.next,l.next=i),n.pending=i}function gp(n,i,l){if((l&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,l|=u,i.lanes=l,Ba(n,l)}}var Zo={readContext:Mt,useCallback:ut,useContext:ut,useEffect:ut,useImperativeHandle:ut,useInsertionEffect:ut,useLayoutEffect:ut,useMemo:ut,useReducer:ut,useRef:ut,useState:ut,useDebugValue:ut,useDeferredValue:ut,useTransition:ut,useMutableSource:ut,useSyncExternalStore:ut,useId:ut,unstable_isNewReconciler:!1},Ow={readContext:Mt,useCallback:function(n,i){return un().memoizedState=[n,i===void 0?null:i],n},useContext:Mt,useEffect:sp,useImperativeHandle:function(n,i,l){return l=l!=null?l.concat([n]):null,Jo(4194308,4,ap.bind(null,i,n),l)},useLayoutEffect:function(n,i){return Jo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Jo(4,2,n,i)},useMemo:function(n,i){var l=un();return i=i===void 0?null:i,n=n(),l.memoizedState=[n,i],n},useReducer:function(n,i,l){var u=un();return i=l!==void 0?l(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=Aw.bind(null,Be,n),[u.memoizedState,n]},useRef:function(n){var i=un();return n={current:n},i.memoizedState=n},useState:rp,useDebugValue:ju,useDeferredValue:function(n){return un().memoizedState=n},useTransition:function(){var n=rp(!1),i=n[0];return n=xw.bind(null,n[1]),un().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,l){var u=Be,d=un();if(je){if(l===void 0)throw Error(t(407));l=l()}else{if(l=i(),et===null)throw Error(t(349));(_r&30)!==0||Xf(u,i,l)}d.memoizedState=l;var f={value:l,getSnapshot:i};return d.queue=f,sp(ep.bind(null,u,f,n),[n]),u.flags|=2048,ys(9,Zf.bind(null,u,f,l,i),void 0,null),l},useId:function(){var n=un(),i=et.identifierPrefix;if(je){var l=_n,u=gn;l=(u&~(1<<32-Wt(u)-1)).toString(32)+l,i=":"+i+"R"+l,l=gs++,0<l&&(i+="H"+l.toString(32)),i+=":"}else l=Pw++,i=":"+i+"r"+l.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Lw={readContext:Mt,useCallback:cp,useContext:Mt,useEffect:Fu,useImperativeHandle:up,useInsertionEffect:op,useLayoutEffect:lp,useMemo:dp,useReducer:Mu,useRef:ip,useState:function(){return Mu(_s)},useDebugValue:ju,useDeferredValue:function(n){var i=Ut();return hp(i,Qe.memoizedState,n)},useTransition:function(){var n=Mu(_s)[0],i=Ut().memoizedState;return[n,i]},useMutableSource:Qf,useSyncExternalStore:Jf,useId:fp,unstable_isNewReconciler:!1},Dw={readContext:Mt,useCallback:cp,useContext:Mt,useEffect:Fu,useImperativeHandle:up,useInsertionEffect:op,useLayoutEffect:lp,useMemo:dp,useReducer:Uu,useRef:ip,useState:function(){return Uu(_s)},useDebugValue:ju,useDeferredValue:function(n){var i=Ut();return Qe===null?i.memoizedState=n:hp(i,Qe.memoizedState,n)},useTransition:function(){var n=Uu(_s)[0],i=Ut().memoizedState;return[n,i]},useMutableSource:Qf,useSyncExternalStore:Jf,useId:fp,unstable_isNewReconciler:!1};function Gt(n,i){if(n&&n.defaultProps){i=O({},i),n=n.defaultProps;for(var l in n)i[l]===void 0&&(i[l]=n[l]);return i}return i}function zu(n,i,l,u){i=n.memoizedState,l=l(u,i),l=l==null?i:O({},i,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var el={isMounted:function(n){return(n=n._reactInternals)?cr(n)===n:!1},enqueueSetState:function(n,i,l){n=n._reactInternals;var u=pt(),d=Vn(n),f=vn(u,d);f.payload=i,l!=null&&(f.callback=l),i=zn(n,f,d),i!==null&&(Yt(i,n,d,u),Go(i,n,d))},enqueueReplaceState:function(n,i,l){n=n._reactInternals;var u=pt(),d=Vn(n),f=vn(u,d);f.tag=1,f.payload=i,l!=null&&(f.callback=l),i=zn(n,f,d),i!==null&&(Yt(i,n,d,u),Go(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var l=pt(),u=Vn(n),d=vn(l,u);d.tag=2,i!=null&&(d.callback=i),i=zn(n,d,u),i!==null&&(Yt(i,n,u,l),Go(i,n,u))}};function _p(n,i,l,u,d,f,g){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,f,g):i.prototype&&i.prototype.isPureReactComponent?!is(l,u)||!is(d,f):!0}function yp(n,i,l){var u=!1,d=Un,f=i.contextType;return typeof f=="object"&&f!==null?f=Mt(f):(d=vt(i)?hr:at.current,u=i.contextTypes,f=(u=u!=null)?ei(n,d):Un),i=new i(l,f),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=el,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=f),i}function vp(n,i,l,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,u),i.state!==n&&el.enqueueReplaceState(i,i.state,null)}function Bu(n,i,l,u){var d=n.stateNode;d.props=l,d.state=n.memoizedState,d.refs={},Nu(n);var f=i.contextType;typeof f=="object"&&f!==null?d.context=Mt(f):(f=vt(i)?hr:at.current,d.context=ei(n,f)),d.state=n.memoizedState,f=i.getDerivedStateFromProps,typeof f=="function"&&(zu(n,i,f,l),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&el.enqueueReplaceState(d,d.state,null),Ko(n,l,d,u),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function ai(n,i){try{var l="",u=i;do l+=ee(u),u=u.return;while(u);var d=l}catch(f){d=`
Error generating stack: `+f.message+`
`+f.stack}return{value:n,source:i,stack:d,digest:null}}function Hu(n,i,l){return{value:n,source:null,stack:l??null,digest:i??null}}function Wu(n,i){try{console.error(i.value)}catch(l){setTimeout(function(){throw l})}}var Mw=typeof WeakMap=="function"?WeakMap:Map;function wp(n,i,l){l=vn(-1,l),l.tag=3,l.payload={element:null};var u=i.value;return l.callback=function(){ll||(ll=!0,ic=u),Wu(n,i)},l}function Ep(n,i,l){l=vn(-1,l),l.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var d=i.value;l.payload=function(){return u(d)},l.callback=function(){Wu(n,i)}}var f=n.stateNode;return f!==null&&typeof f.componentDidCatch=="function"&&(l.callback=function(){Wu(n,i),typeof u!="function"&&(Hn===null?Hn=new Set([this]):Hn.add(this));var g=i.stack;this.componentDidCatch(i.value,{componentStack:g!==null?g:""})}),l}function Sp(n,i,l){var u=n.pingCache;if(u===null){u=n.pingCache=new Mw;var d=new Set;u.set(i,d)}else d=u.get(i),d===void 0&&(d=new Set,u.set(i,d));d.has(l)||(d.add(l),n=Qw.bind(null,n,i,l),i.then(n,n))}function Cp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Ip(n,i,l,u,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(i=vn(-1,1),i.tag=2,zn(l,i,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Uw=ae.ReactCurrentOwner,wt=!1;function ft(n,i,l,u){i.child=n===null?Vf(i,null,l,u):ii(i,n.child,l,u)}function Tp(n,i,l,u,d){l=l.render;var f=i.ref;return oi(i,d),u=Lu(n,i,l,u,f,d),l=Du(),n!==null&&!wt?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,wn(n,i,d)):(je&&l&&_u(i),i.flags|=1,ft(n,i,u,d),i.child)}function kp(n,i,l,u,d){if(n===null){var f=l.type;return typeof f=="function"&&!dc(f)&&f.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(i.tag=15,i.type=f,Np(n,i,f,u,d)):(n=fl(l.type,null,u,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(f=n.child,(n.lanes&d)===0){var g=f.memoizedProps;if(l=l.compare,l=l!==null?l:is,l(g,u)&&n.ref===i.ref)return wn(n,i,d)}return i.flags|=1,n=Gn(f,u),n.ref=i.ref,n.return=i,i.child=n}function Np(n,i,l,u,d){if(n!==null){var f=n.memoizedProps;if(is(f,u)&&n.ref===i.ref)if(wt=!1,i.pendingProps=u=f,(n.lanes&d)!==0)(n.flags&131072)!==0&&(wt=!0);else return i.lanes=n.lanes,wn(n,i,d)}return Vu(n,i,l,u,d)}function Rp(n,i,l){var u=i.pendingProps,d=u.children,f=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pe(ci,At),At|=l;else{if((l&1073741824)===0)return n=f!==null?f.baseLanes|l:l,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Pe(ci,At),At|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=f!==null?f.baseLanes:l,Pe(ci,At),At|=u}else f!==null?(u=f.baseLanes|l,i.memoizedState=null):u=l,Pe(ci,At),At|=u;return ft(n,i,d,l),i.child}function Pp(n,i){var l=i.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(i.flags|=512,i.flags|=2097152)}function Vu(n,i,l,u,d){var f=vt(l)?hr:at.current;return f=ei(i,f),oi(i,d),l=Lu(n,i,l,u,f,d),u=Du(),n!==null&&!wt?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,wn(n,i,d)):(je&&u&&_u(i),i.flags|=1,ft(n,i,l,d),i.child)}function xp(n,i,l,u,d){if(vt(l)){var f=!0;Fo(i)}else f=!1;if(oi(i,d),i.stateNode===null)nl(n,i),yp(i,l,u),Bu(i,l,u,d),u=!0;else if(n===null){var g=i.stateNode,v=i.memoizedProps;g.props=v;var E=g.context,R=l.contextType;typeof R=="object"&&R!==null?R=Mt(R):(R=vt(l)?hr:at.current,R=ei(i,R));var D=l.getDerivedStateFromProps,M=typeof D=="function"||typeof g.getSnapshotBeforeUpdate=="function";M||typeof g.UNSAFE_componentWillReceiveProps!="function"&&typeof g.componentWillReceiveProps!="function"||(v!==u||E!==R)&&vp(i,g,u,R),jn=!1;var L=i.memoizedState;g.state=L,Ko(i,u,g,d),E=i.memoizedState,v!==u||L!==E||yt.current||jn?(typeof D=="function"&&(zu(i,l,D,u),E=i.memoizedState),(v=jn||_p(i,l,v,u,L,E,R))?(M||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount()),typeof g.componentDidMount=="function"&&(i.flags|=4194308)):(typeof g.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=E),g.props=u,g.state=E,g.context=R,u=v):(typeof g.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{g=i.stateNode,Gf(n,i),v=i.memoizedProps,R=i.type===i.elementType?v:Gt(i.type,v),g.props=R,M=i.pendingProps,L=g.context,E=l.contextType,typeof E=="object"&&E!==null?E=Mt(E):(E=vt(l)?hr:at.current,E=ei(i,E));var H=l.getDerivedStateFromProps;(D=typeof H=="function"||typeof g.getSnapshotBeforeUpdate=="function")||typeof g.UNSAFE_componentWillReceiveProps!="function"&&typeof g.componentWillReceiveProps!="function"||(v!==M||L!==E)&&vp(i,g,u,E),jn=!1,L=i.memoizedState,g.state=L,Ko(i,u,g,d);var V=i.memoizedState;v!==M||L!==V||yt.current||jn?(typeof H=="function"&&(zu(i,l,H,u),V=i.memoizedState),(R=jn||_p(i,l,R,u,L,V,E)||!1)?(D||typeof g.UNSAFE_componentWillUpdate!="function"&&typeof g.componentWillUpdate!="function"||(typeof g.componentWillUpdate=="function"&&g.componentWillUpdate(u,V,E),typeof g.UNSAFE_componentWillUpdate=="function"&&g.UNSAFE_componentWillUpdate(u,V,E)),typeof g.componentDidUpdate=="function"&&(i.flags|=4),typeof g.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof g.componentDidUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=4),typeof g.getSnapshotBeforeUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=V),g.props=u,g.state=V,g.context=E,u=R):(typeof g.componentDidUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=4),typeof g.getSnapshotBeforeUpdate!="function"||v===n.memoizedProps&&L===n.memoizedState||(i.flags|=1024),u=!1)}return $u(n,i,l,u,f,d)}function $u(n,i,l,u,d,f){Pp(n,i);var g=(i.flags&128)!==0;if(!u&&!g)return d&&Df(i,l,!1),wn(n,i,f);u=i.stateNode,Uw.current=i;var v=g&&typeof l.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&g?(i.child=ii(i,n.child,null,f),i.child=ii(i,null,v,f)):ft(n,i,v,f),i.memoizedState=u.state,d&&Df(i,l,!0),i.child}function Ap(n){var i=n.stateNode;i.pendingContext?Of(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Of(n,i.context,!1),Ru(n,i.containerInfo)}function bp(n,i,l,u,d){return ri(),Eu(d),i.flags|=256,ft(n,i,l,u),i.child}var Gu={dehydrated:null,treeContext:null,retryLane:0};function Ku(n){return{baseLanes:n,cachePool:null,transitions:null}}function Op(n,i,l){var u=i.pendingProps,d=ze.current,f=!1,g=(i.flags&128)!==0,v;if((v=g)||(v=n!==null&&n.memoizedState===null?!1:(d&2)!==0),v?(f=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Pe(ze,d&1),n===null)return wu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(g=u.children,n=u.fallback,f?(u=i.mode,f=i.child,g={mode:"hidden",children:g},(u&1)===0&&f!==null?(f.childLanes=0,f.pendingProps=g):f=pl(g,u,0,null),n=Sr(n,u,l,null),f.return=i,n.return=i,f.sibling=n,i.child=f,i.child.memoizedState=Ku(l),i.memoizedState=Gu,n):qu(i,g));if(d=n.memoizedState,d!==null&&(v=d.dehydrated,v!==null))return Fw(n,i,g,u,v,d,l);if(f){f=u.fallback,g=i.mode,d=n.child,v=d.sibling;var E={mode:"hidden",children:u.children};return(g&1)===0&&i.child!==d?(u=i.child,u.childLanes=0,u.pendingProps=E,i.deletions=null):(u=Gn(d,E),u.subtreeFlags=d.subtreeFlags&14680064),v!==null?f=Gn(v,f):(f=Sr(f,g,l,null),f.flags|=2),f.return=i,u.return=i,u.sibling=f,i.child=u,u=f,f=i.child,g=n.child.memoizedState,g=g===null?Ku(l):{baseLanes:g.baseLanes|l,cachePool:null,transitions:g.transitions},f.memoizedState=g,f.childLanes=n.childLanes&~l,i.memoizedState=Gu,u}return f=n.child,n=f.sibling,u=Gn(f,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=l),u.return=i,u.sibling=null,n!==null&&(l=i.deletions,l===null?(i.deletions=[n],i.flags|=16):l.push(n)),i.child=u,i.memoizedState=null,u}function qu(n,i){return i=pl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function tl(n,i,l,u){return u!==null&&Eu(u),ii(i,n.child,null,l),n=qu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Fw(n,i,l,u,d,f,g){if(l)return i.flags&256?(i.flags&=-257,u=Hu(Error(t(422))),tl(n,i,g,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(f=u.fallback,d=i.mode,u=pl({mode:"visible",children:u.children},d,0,null),f=Sr(f,d,g,null),f.flags|=2,u.return=i,f.return=i,u.sibling=f,i.child=u,(i.mode&1)!==0&&ii(i,n.child,null,g),i.child.memoizedState=Ku(g),i.memoizedState=Gu,f);if((i.mode&1)===0)return tl(n,i,g,null);if(d.data==="$!"){if(u=d.nextSibling&&d.nextSibling.dataset,u)var v=u.dgst;return u=v,f=Error(t(419)),u=Hu(f,u,void 0),tl(n,i,g,u)}if(v=(g&n.childLanes)!==0,wt||v){if(u=et,u!==null){switch(g&-g){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(u.suspendedLanes|g))!==0?0:d,d!==0&&d!==f.retryLane&&(f.retryLane=d,yn(n,d),Yt(u,n,d,-1))}return cc(),u=Hu(Error(t(421))),tl(n,i,g,u)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=Jw.bind(null,n),d._reactRetry=i,null):(n=f.treeContext,xt=Dn(d.nextSibling),Pt=i,je=!0,$t=null,n!==null&&(Lt[Dt++]=gn,Lt[Dt++]=_n,Lt[Dt++]=fr,gn=n.id,_n=n.overflow,fr=i),i=qu(i,u.children),i.flags|=4096,i)}function Lp(n,i,l){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Tu(n.return,i,l)}function Yu(n,i,l,u,d){var f=n.memoizedState;f===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:l,tailMode:d}:(f.isBackwards=i,f.rendering=null,f.renderingStartTime=0,f.last=u,f.tail=l,f.tailMode=d)}function Dp(n,i,l){var u=i.pendingProps,d=u.revealOrder,f=u.tail;if(ft(n,i,u.children,l),u=ze.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Lp(n,l,i);else if(n.tag===19)Lp(n,l,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Pe(ze,u),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(l=i.child,d=null;l!==null;)n=l.alternate,n!==null&&qo(n)===null&&(d=l),l=l.sibling;l=d,l===null?(d=i.child,i.child=null):(d=l.sibling,l.sibling=null),Yu(i,!1,d,l,f);break;case"backwards":for(l=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&qo(n)===null){i.child=d;break}n=d.sibling,d.sibling=l,l=d,d=n}Yu(i,!0,l,null,f);break;case"together":Yu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function nl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function wn(n,i,l){if(n!==null&&(i.dependencies=n.dependencies),yr|=i.lanes,(l&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,l=Gn(n,n.pendingProps),i.child=l,l.return=i;n.sibling!==null;)n=n.sibling,l=l.sibling=Gn(n,n.pendingProps),l.return=i;l.sibling=null}return i.child}function jw(n,i,l){switch(i.tag){case 3:Ap(i),ri();break;case 5:Yf(i);break;case 1:vt(i.type)&&Fo(i);break;case 4:Ru(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,d=i.memoizedProps.value;Pe(Vo,u._currentValue),u._currentValue=d;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Pe(ze,ze.current&1),i.flags|=128,null):(l&i.child.childLanes)!==0?Op(n,i,l):(Pe(ze,ze.current&1),n=wn(n,i,l),n!==null?n.sibling:null);Pe(ze,ze.current&1);break;case 19:if(u=(l&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Dp(n,i,l);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Pe(ze,ze.current),u)break;return null;case 22:case 23:return i.lanes=0,Rp(n,i,l)}return wn(n,i,l)}var Mp,Qu,Up,Fp;Mp=function(n,i){for(var l=i.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===i)break;for(;l.sibling===null;){if(l.return===null||l.return===i)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Qu=function(){},Up=function(n,i,l,u){var d=n.memoizedProps;if(d!==u){n=i.stateNode,gr(an.current);var f=null;switch(l){case"input":d=Ta(n,d),u=Ta(n,u),f=[];break;case"select":d=O({},d,{value:void 0}),u=O({},u,{value:void 0}),f=[];break;case"textarea":d=Ra(n,d),u=Ra(n,u),f=[];break;default:typeof d.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Do)}xa(l,u);var g;l=null;for(R in d)if(!u.hasOwnProperty(R)&&d.hasOwnProperty(R)&&d[R]!=null)if(R==="style"){var v=d[R];for(g in v)v.hasOwnProperty(g)&&(l||(l={}),l[g]="")}else R!=="dangerouslySetInnerHTML"&&R!=="children"&&R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&R!=="autoFocus"&&(o.hasOwnProperty(R)?f||(f=[]):(f=f||[]).push(R,null));for(R in u){var E=u[R];if(v=d!=null?d[R]:void 0,u.hasOwnProperty(R)&&E!==v&&(E!=null||v!=null))if(R==="style")if(v){for(g in v)!v.hasOwnProperty(g)||E&&E.hasOwnProperty(g)||(l||(l={}),l[g]="");for(g in E)E.hasOwnProperty(g)&&v[g]!==E[g]&&(l||(l={}),l[g]=E[g])}else l||(f||(f=[]),f.push(R,l)),l=E;else R==="dangerouslySetInnerHTML"?(E=E?E.__html:void 0,v=v?v.__html:void 0,E!=null&&v!==E&&(f=f||[]).push(R,E)):R==="children"?typeof E!="string"&&typeof E!="number"||(f=f||[]).push(R,""+E):R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&(o.hasOwnProperty(R)?(E!=null&&R==="onScroll"&&Me("scroll",n),f||v===E||(f=[])):(f=f||[]).push(R,E))}l&&(f=f||[]).push("style",l);var R=f;(i.updateQueue=R)&&(i.flags|=4)}},Fp=function(n,i,l,u){l!==u&&(i.flags|=4)};function vs(n,i){if(!je)switch(n.tailMode){case"hidden":i=n.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var u=null;l!==null;)l.alternate!==null&&(u=l),l=l.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function ct(n){var i=n.alternate!==null&&n.alternate.child===n.child,l=0,u=0;if(i)for(var d=n.child;d!==null;)l|=d.lanes|d.childLanes,u|=d.subtreeFlags&14680064,u|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)l|=d.lanes|d.childLanes,u|=d.subtreeFlags,u|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=u,n.childLanes=l,i}function zw(n,i,l){var u=i.pendingProps;switch(yu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ct(i),null;case 1:return vt(i.type)&&Uo(),ct(i),null;case 3:return u=i.stateNode,li(),Ue(yt),Ue(at),Au(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Ho(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,$t!==null&&(lc($t),$t=null))),Qu(n,i),ct(i),null;case 5:Pu(i);var d=gr(ps.current);if(l=i.type,n!==null&&i.stateNode!=null)Up(n,i,l,u,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return ct(i),null}if(n=gr(an.current),Ho(i)){u=i.stateNode,l=i.type;var f=i.memoizedProps;switch(u[ln]=i,u[us]=f,n=(i.mode&1)!==0,l){case"dialog":Me("cancel",u),Me("close",u);break;case"iframe":case"object":case"embed":Me("load",u);break;case"video":case"audio":for(d=0;d<os.length;d++)Me(os[d],u);break;case"source":Me("error",u);break;case"img":case"image":case"link":Me("error",u),Me("load",u);break;case"details":Me("toggle",u);break;case"input":_h(u,f),Me("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!f.multiple},Me("invalid",u);break;case"textarea":wh(u,f),Me("invalid",u)}xa(l,f),d=null;for(var g in f)if(f.hasOwnProperty(g)){var v=f[g];g==="children"?typeof v=="string"?u.textContent!==v&&(f.suppressHydrationWarning!==!0&&Lo(u.textContent,v,n),d=["children",v]):typeof v=="number"&&u.textContent!==""+v&&(f.suppressHydrationWarning!==!0&&Lo(u.textContent,v,n),d=["children",""+v]):o.hasOwnProperty(g)&&v!=null&&g==="onScroll"&&Me("scroll",u)}switch(l){case"input":co(u),vh(u,f,!0);break;case"textarea":co(u),Sh(u);break;case"select":case"option":break;default:typeof f.onClick=="function"&&(u.onclick=Do)}u=d,i.updateQueue=u,u!==null&&(i.flags|=4)}else{g=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ch(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=g.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=g.createElement(l,{is:u.is}):(n=g.createElement(l),l==="select"&&(g=n,u.multiple?g.multiple=!0:u.size&&(g.size=u.size))):n=g.createElementNS(n,l),n[ln]=i,n[us]=u,Mp(n,i,!1,!1),i.stateNode=n;e:{switch(g=Aa(l,u),l){case"dialog":Me("cancel",n),Me("close",n),d=u;break;case"iframe":case"object":case"embed":Me("load",n),d=u;break;case"video":case"audio":for(d=0;d<os.length;d++)Me(os[d],n);d=u;break;case"source":Me("error",n),d=u;break;case"img":case"image":case"link":Me("error",n),Me("load",n),d=u;break;case"details":Me("toggle",n),d=u;break;case"input":_h(n,u),d=Ta(n,u),Me("invalid",n);break;case"option":d=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},d=O({},u,{value:void 0}),Me("invalid",n);break;case"textarea":wh(n,u),d=Ra(n,u),Me("invalid",n);break;default:d=u}xa(l,d),v=d;for(f in v)if(v.hasOwnProperty(f)){var E=v[f];f==="style"?kh(n,E):f==="dangerouslySetInnerHTML"?(E=E?E.__html:void 0,E!=null&&Ih(n,E)):f==="children"?typeof E=="string"?(l!=="textarea"||E!=="")&&Bi(n,E):typeof E=="number"&&Bi(n,""+E):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(o.hasOwnProperty(f)?E!=null&&f==="onScroll"&&Me("scroll",n):E!=null&&ue(n,f,E,g))}switch(l){case"input":co(n),vh(n,u,!1);break;case"textarea":co(n),Sh(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Ce(u.value));break;case"select":n.multiple=!!u.multiple,f=u.value,f!=null?Hr(n,!!u.multiple,f,!1):u.defaultValue!=null&&Hr(n,!!u.multiple,u.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Do)}switch(l){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return ct(i),null;case 6:if(n&&i.stateNode!=null)Fp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(l=gr(ps.current),gr(an.current),Ho(i)){if(u=i.stateNode,l=i.memoizedProps,u[ln]=i,(f=u.nodeValue!==l)&&(n=Pt,n!==null))switch(n.tag){case 3:Lo(u.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Lo(u.nodeValue,l,(n.mode&1)!==0)}f&&(i.flags|=4)}else u=(l.nodeType===9?l:l.ownerDocument).createTextNode(u),u[ln]=i,i.stateNode=u}return ct(i),null;case 13:if(Ue(ze),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(je&&xt!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Bf(),ri(),i.flags|=98560,f=!1;else if(f=Ho(i),u!==null&&u.dehydrated!==null){if(n===null){if(!f)throw Error(t(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(t(317));f[ln]=i}else ri(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ct(i),f=!1}else $t!==null&&(lc($t),$t=null),f=!0;if(!f)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=l,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(ze.current&1)!==0?Je===0&&(Je=3):cc())),i.updateQueue!==null&&(i.flags|=4),ct(i),null);case 4:return li(),Qu(n,i),n===null&&ls(i.stateNode.containerInfo),ct(i),null;case 10:return Iu(i.type._context),ct(i),null;case 17:return vt(i.type)&&Uo(),ct(i),null;case 19:if(Ue(ze),f=i.memoizedState,f===null)return ct(i),null;if(u=(i.flags&128)!==0,g=f.rendering,g===null)if(u)vs(f,!1);else{if(Je!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(g=qo(n),g!==null){for(i.flags|=128,vs(f,!1),u=g.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=l,l=i.child;l!==null;)f=l,n=u,f.flags&=14680066,g=f.alternate,g===null?(f.childLanes=0,f.lanes=n,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,f.updateQueue=g.updateQueue,f.type=g.type,n=g.dependencies,f.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Pe(ze,ze.current&1|2),i.child}n=n.sibling}f.tail!==null&&Ge()>di&&(i.flags|=128,u=!0,vs(f,!1),i.lanes=4194304)}else{if(!u)if(n=qo(g),n!==null){if(i.flags|=128,u=!0,l=n.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),vs(f,!0),f.tail===null&&f.tailMode==="hidden"&&!g.alternate&&!je)return ct(i),null}else 2*Ge()-f.renderingStartTime>di&&l!==1073741824&&(i.flags|=128,u=!0,vs(f,!1),i.lanes=4194304);f.isBackwards?(g.sibling=i.child,i.child=g):(l=f.last,l!==null?l.sibling=g:i.child=g,f.last=g)}return f.tail!==null?(i=f.tail,f.rendering=i,f.tail=i.sibling,f.renderingStartTime=Ge(),i.sibling=null,l=ze.current,Pe(ze,u?l&1|2:l&1),i):(ct(i),null);case 22:case 23:return uc(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(At&1073741824)!==0&&(ct(i),i.subtreeFlags&6&&(i.flags|=8192)):ct(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Bw(n,i){switch(yu(i),i.tag){case 1:return vt(i.type)&&Uo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return li(),Ue(yt),Ue(at),Au(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Pu(i),null;case 13:if(Ue(ze),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ri()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ue(ze),null;case 4:return li(),null;case 10:return Iu(i.type._context),null;case 22:case 23:return uc(),null;case 24:return null;default:return null}}var rl=!1,dt=!1,Hw=typeof WeakSet=="function"?WeakSet:Set,W=null;function ui(n,i){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(u){Ve(n,i,u)}else l.current=null}function Ju(n,i,l){try{l()}catch(u){Ve(n,i,u)}}var jp=!1;function Ww(n,i){if(uu=Co,n=_f(),tu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var d=u.anchorOffset,f=u.focusNode;u=u.focusOffset;try{l.nodeType,f.nodeType}catch{l=null;break e}var g=0,v=-1,E=-1,R=0,D=0,M=n,L=null;t:for(;;){for(var H;M!==l||d!==0&&M.nodeType!==3||(v=g+d),M!==f||u!==0&&M.nodeType!==3||(E=g+u),M.nodeType===3&&(g+=M.nodeValue.length),(H=M.firstChild)!==null;)L=M,M=H;for(;;){if(M===n)break t;if(L===l&&++R===d&&(v=g),L===f&&++D===u&&(E=g),(H=M.nextSibling)!==null)break;M=L,L=M.parentNode}M=H}l=v===-1||E===-1?null:{start:v,end:E}}else l=null}l=l||{start:0,end:0}}else l=null;for(cu={focusedElem:n,selectionRange:l},Co=!1,W=i;W!==null;)if(i=W,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,W=n;else for(;W!==null;){i=W;try{var V=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(V!==null){var K=V.memoizedProps,Ke=V.memoizedState,T=i.stateNode,S=T.getSnapshotBeforeUpdate(i.elementType===i.type?K:Gt(i.type,K),Ke);T.__reactInternalSnapshotBeforeUpdate=S}break;case 3:var k=i.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(F){Ve(i,i.return,F)}if(n=i.sibling,n!==null){n.return=i.return,W=n;break}W=i.return}return V=jp,jp=!1,V}function ws(n,i,l){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var d=u=u.next;do{if((d.tag&n)===n){var f=d.destroy;d.destroy=void 0,f!==void 0&&Ju(i,l,f)}d=d.next}while(d!==u)}}function il(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var l=i=i.next;do{if((l.tag&n)===n){var u=l.create;l.destroy=u()}l=l.next}while(l!==i)}}function Xu(n){var i=n.ref;if(i!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof i=="function"?i(n):i.current=n}}function zp(n){var i=n.alternate;i!==null&&(n.alternate=null,zp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[ln],delete i[us],delete i[pu],delete i[Tw],delete i[kw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Bp(n){return n.tag===5||n.tag===3||n.tag===4}function Hp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Bp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Zu(n,i,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?l.nodeType===8?l.parentNode.insertBefore(n,i):l.insertBefore(n,i):(l.nodeType===8?(i=l.parentNode,i.insertBefore(n,l)):(i=l,i.appendChild(n)),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=Do));else if(u!==4&&(n=n.child,n!==null))for(Zu(n,i,l),n=n.sibling;n!==null;)Zu(n,i,l),n=n.sibling}function ec(n,i,l){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?l.insertBefore(n,i):l.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(ec(n,i,l),n=n.sibling;n!==null;)ec(n,i,l),n=n.sibling}var it=null,Kt=!1;function Bn(n,i,l){for(l=l.child;l!==null;)Wp(n,i,l),l=l.sibling}function Wp(n,i,l){if(on&&typeof on.onCommitFiberUnmount=="function")try{on.onCommitFiberUnmount(_o,l)}catch{}switch(l.tag){case 5:dt||ui(l,i);case 6:var u=it,d=Kt;it=null,Bn(n,i,l),it=u,Kt=d,it!==null&&(Kt?(n=it,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):it.removeChild(l.stateNode));break;case 18:it!==null&&(Kt?(n=it,l=l.stateNode,n.nodeType===8?fu(n.parentNode,l):n.nodeType===1&&fu(n,l),Xi(n)):fu(it,l.stateNode));break;case 4:u=it,d=Kt,it=l.stateNode.containerInfo,Kt=!0,Bn(n,i,l),it=u,Kt=d;break;case 0:case 11:case 14:case 15:if(!dt&&(u=l.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){d=u=u.next;do{var f=d,g=f.destroy;f=f.tag,g!==void 0&&((f&2)!==0||(f&4)!==0)&&Ju(l,i,g),d=d.next}while(d!==u)}Bn(n,i,l);break;case 1:if(!dt&&(ui(l,i),u=l.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=l.memoizedProps,u.state=l.memoizedState,u.componentWillUnmount()}catch(v){Ve(l,i,v)}Bn(n,i,l);break;case 21:Bn(n,i,l);break;case 22:l.mode&1?(dt=(u=dt)||l.memoizedState!==null,Bn(n,i,l),dt=u):Bn(n,i,l);break;default:Bn(n,i,l)}}function Vp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Hw),i.forEach(function(u){var d=Xw.bind(null,n,u);l.has(u)||(l.add(u),u.then(d,d))})}}function qt(n,i){var l=i.deletions;if(l!==null)for(var u=0;u<l.length;u++){var d=l[u];try{var f=n,g=i,v=g;e:for(;v!==null;){switch(v.tag){case 5:it=v.stateNode,Kt=!1;break e;case 3:it=v.stateNode.containerInfo,Kt=!0;break e;case 4:it=v.stateNode.containerInfo,Kt=!0;break e}v=v.return}if(it===null)throw Error(t(160));Wp(f,g,d),it=null,Kt=!1;var E=d.alternate;E!==null&&(E.return=null),d.return=null}catch(R){Ve(d,i,R)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)$p(i,n),i=i.sibling}function $p(n,i){var l=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(qt(i,n),cn(n),u&4){try{ws(3,n,n.return),il(3,n)}catch(K){Ve(n,n.return,K)}try{ws(5,n,n.return)}catch(K){Ve(n,n.return,K)}}break;case 1:qt(i,n),cn(n),u&512&&l!==null&&ui(l,l.return);break;case 5:if(qt(i,n),cn(n),u&512&&l!==null&&ui(l,l.return),n.flags&32){var d=n.stateNode;try{Bi(d,"")}catch(K){Ve(n,n.return,K)}}if(u&4&&(d=n.stateNode,d!=null)){var f=n.memoizedProps,g=l!==null?l.memoizedProps:f,v=n.type,E=n.updateQueue;if(n.updateQueue=null,E!==null)try{v==="input"&&f.type==="radio"&&f.name!=null&&yh(d,f),Aa(v,g);var R=Aa(v,f);for(g=0;g<E.length;g+=2){var D=E[g],M=E[g+1];D==="style"?kh(d,M):D==="dangerouslySetInnerHTML"?Ih(d,M):D==="children"?Bi(d,M):ue(d,D,M,R)}switch(v){case"input":ka(d,f);break;case"textarea":Eh(d,f);break;case"select":var L=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!f.multiple;var H=f.value;H!=null?Hr(d,!!f.multiple,H,!1):L!==!!f.multiple&&(f.defaultValue!=null?Hr(d,!!f.multiple,f.defaultValue,!0):Hr(d,!!f.multiple,f.multiple?[]:"",!1))}d[us]=f}catch(K){Ve(n,n.return,K)}}break;case 6:if(qt(i,n),cn(n),u&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,f=n.memoizedProps;try{d.nodeValue=f}catch(K){Ve(n,n.return,K)}}break;case 3:if(qt(i,n),cn(n),u&4&&l!==null&&l.memoizedState.isDehydrated)try{Xi(i.containerInfo)}catch(K){Ve(n,n.return,K)}break;case 4:qt(i,n),cn(n);break;case 13:qt(i,n),cn(n),d=n.child,d.flags&8192&&(f=d.memoizedState!==null,d.stateNode.isHidden=f,!f||d.alternate!==null&&d.alternate.memoizedState!==null||(rc=Ge())),u&4&&Vp(n);break;case 22:if(D=l!==null&&l.memoizedState!==null,n.mode&1?(dt=(R=dt)||D,qt(i,n),dt=R):qt(i,n),cn(n),u&8192){if(R=n.memoizedState!==null,(n.stateNode.isHidden=R)&&!D&&(n.mode&1)!==0)for(W=n,D=n.child;D!==null;){for(M=W=D;W!==null;){switch(L=W,H=L.child,L.tag){case 0:case 11:case 14:case 15:ws(4,L,L.return);break;case 1:ui(L,L.return);var V=L.stateNode;if(typeof V.componentWillUnmount=="function"){u=L,l=L.return;try{i=u,V.props=i.memoizedProps,V.state=i.memoizedState,V.componentWillUnmount()}catch(K){Ve(u,l,K)}}break;case 5:ui(L,L.return);break;case 22:if(L.memoizedState!==null){qp(M);continue}}H!==null?(H.return=L,W=H):qp(M)}D=D.sibling}e:for(D=null,M=n;;){if(M.tag===5){if(D===null){D=M;try{d=M.stateNode,R?(f=d.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none"):(v=M.stateNode,E=M.memoizedProps.style,g=E!=null&&E.hasOwnProperty("display")?E.display:null,v.style.display=Th("display",g))}catch(K){Ve(n,n.return,K)}}}else if(M.tag===6){if(D===null)try{M.stateNode.nodeValue=R?"":M.memoizedProps}catch(K){Ve(n,n.return,K)}}else if((M.tag!==22&&M.tag!==23||M.memoizedState===null||M===n)&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===n)break e;for(;M.sibling===null;){if(M.return===null||M.return===n)break e;D===M&&(D=null),M=M.return}D===M&&(D=null),M.sibling.return=M.return,M=M.sibling}}break;case 19:qt(i,n),cn(n),u&4&&Vp(n);break;case 21:break;default:qt(i,n),cn(n)}}function cn(n){var i=n.flags;if(i&2){try{e:{for(var l=n.return;l!==null;){if(Bp(l)){var u=l;break e}l=l.return}throw Error(t(160))}switch(u.tag){case 5:var d=u.stateNode;u.flags&32&&(Bi(d,""),u.flags&=-33);var f=Hp(n);ec(n,f,d);break;case 3:case 4:var g=u.stateNode.containerInfo,v=Hp(n);Zu(n,v,g);break;default:throw Error(t(161))}}catch(E){Ve(n,n.return,E)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Vw(n,i,l){W=n,Gp(n)}function Gp(n,i,l){for(var u=(n.mode&1)!==0;W!==null;){var d=W,f=d.child;if(d.tag===22&&u){var g=d.memoizedState!==null||rl;if(!g){var v=d.alternate,E=v!==null&&v.memoizedState!==null||dt;v=rl;var R=dt;if(rl=g,(dt=E)&&!R)for(W=d;W!==null;)g=W,E=g.child,g.tag===22&&g.memoizedState!==null?Yp(d):E!==null?(E.return=g,W=E):Yp(d);for(;f!==null;)W=f,Gp(f),f=f.sibling;W=d,rl=v,dt=R}Kp(n)}else(d.subtreeFlags&8772)!==0&&f!==null?(f.return=d,W=f):Kp(n)}}function Kp(n){for(;W!==null;){var i=W;if((i.flags&8772)!==0){var l=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:dt||il(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!dt)if(l===null)u.componentDidMount();else{var d=i.elementType===i.type?l.memoizedProps:Gt(i.type,l.memoizedProps);u.componentDidUpdate(d,l.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var f=i.updateQueue;f!==null&&qf(i,f,u);break;case 3:var g=i.updateQueue;if(g!==null){if(l=null,i.child!==null)switch(i.child.tag){case 5:l=i.child.stateNode;break;case 1:l=i.child.stateNode}qf(i,g,l)}break;case 5:var v=i.stateNode;if(l===null&&i.flags&4){l=v;var E=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":E.autoFocus&&l.focus();break;case"img":E.src&&(l.src=E.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var R=i.alternate;if(R!==null){var D=R.memoizedState;if(D!==null){var M=D.dehydrated;M!==null&&Xi(M)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}dt||i.flags&512&&Xu(i)}catch(L){Ve(i,i.return,L)}}if(i===n){W=null;break}if(l=i.sibling,l!==null){l.return=i.return,W=l;break}W=i.return}}function qp(n){for(;W!==null;){var i=W;if(i===n){W=null;break}var l=i.sibling;if(l!==null){l.return=i.return,W=l;break}W=i.return}}function Yp(n){for(;W!==null;){var i=W;try{switch(i.tag){case 0:case 11:case 15:var l=i.return;try{il(4,i)}catch(E){Ve(i,l,E)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var d=i.return;try{u.componentDidMount()}catch(E){Ve(i,d,E)}}var f=i.return;try{Xu(i)}catch(E){Ve(i,f,E)}break;case 5:var g=i.return;try{Xu(i)}catch(E){Ve(i,g,E)}}}catch(E){Ve(i,i.return,E)}if(i===n){W=null;break}var v=i.sibling;if(v!==null){v.return=i.return,W=v;break}W=i.return}}var $w=Math.ceil,sl=ae.ReactCurrentDispatcher,tc=ae.ReactCurrentOwner,Ft=ae.ReactCurrentBatchConfig,we=0,et=null,qe=null,st=0,At=0,ci=Mn(0),Je=0,Es=null,yr=0,ol=0,nc=0,Ss=null,Et=null,rc=0,di=1/0,En=null,ll=!1,ic=null,Hn=null,al=!1,Wn=null,ul=0,Cs=0,sc=null,cl=-1,dl=0;function pt(){return(we&6)!==0?Ge():cl!==-1?cl:cl=Ge()}function Vn(n){return(n.mode&1)===0?1:(we&2)!==0&&st!==0?st&-st:Rw.transition!==null?(dl===0&&(dl=Bh()),dl):(n=Ie,n!==0||(n=window.event,n=n===void 0?16:Qh(n.type)),n)}function Yt(n,i,l,u){if(50<Cs)throw Cs=0,sc=null,Error(t(185));Ki(n,l,u),((we&2)===0||n!==et)&&(n===et&&((we&2)===0&&(ol|=l),Je===4&&$n(n,st)),St(n,u),l===1&&we===0&&(i.mode&1)===0&&(di=Ge()+500,jo&&Fn()))}function St(n,i){var l=n.callbackNode;Rv(n,i);var u=wo(n,n===et?st:0);if(u===0)l!==null&&Fh(l),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(l!=null&&Fh(l),i===1)n.tag===0?Nw(Jp.bind(null,n)):Mf(Jp.bind(null,n)),Cw(function(){(we&6)===0&&Fn()}),l=null;else{switch(Hh(u)){case 1:l=Fa;break;case 4:l=jh;break;case 16:l=go;break;case 536870912:l=zh;break;default:l=go}l=sm(l,Qp.bind(null,n))}n.callbackPriority=i,n.callbackNode=l}}function Qp(n,i){if(cl=-1,dl=0,(we&6)!==0)throw Error(t(327));var l=n.callbackNode;if(hi()&&n.callbackNode!==l)return null;var u=wo(n,n===et?st:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=hl(n,u);else{i=u;var d=we;we|=2;var f=Zp();(et!==n||st!==i)&&(En=null,di=Ge()+500,wr(n,i));do try{qw();break}catch(v){Xp(n,v)}while(!0);Cu(),sl.current=f,we=d,qe!==null?i=0:(et=null,st=0,i=Je)}if(i!==0){if(i===2&&(d=ja(n),d!==0&&(u=d,i=oc(n,d))),i===1)throw l=Es,wr(n,0),$n(n,u),St(n,Ge()),l;if(i===6)$n(n,u);else{if(d=n.current.alternate,(u&30)===0&&!Gw(d)&&(i=hl(n,u),i===2&&(f=ja(n),f!==0&&(u=f,i=oc(n,f))),i===1))throw l=Es,wr(n,0),$n(n,u),St(n,Ge()),l;switch(n.finishedWork=d,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Er(n,Et,En);break;case 3:if($n(n,u),(u&130023424)===u&&(i=rc+500-Ge(),10<i)){if(wo(n,0)!==0)break;if(d=n.suspendedLanes,(d&u)!==u){pt(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=hu(Er.bind(null,n,Et,En),i);break}Er(n,Et,En);break;case 4:if($n(n,u),(u&4194240)===u)break;for(i=n.eventTimes,d=-1;0<u;){var g=31-Wt(u);f=1<<g,g=i[g],g>d&&(d=g),u&=~f}if(u=d,u=Ge()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*$w(u/1960))-u,10<u){n.timeoutHandle=hu(Er.bind(null,n,Et,En),u);break}Er(n,Et,En);break;case 5:Er(n,Et,En);break;default:throw Error(t(329))}}}return St(n,Ge()),n.callbackNode===l?Qp.bind(null,n):null}function oc(n,i){var l=Ss;return n.current.memoizedState.isDehydrated&&(wr(n,i).flags|=256),n=hl(n,i),n!==2&&(i=Et,Et=l,i!==null&&lc(i)),n}function lc(n){Et===null?Et=n:Et.push.apply(Et,n)}function Gw(n){for(var i=n;;){if(i.flags&16384){var l=i.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var u=0;u<l.length;u++){var d=l[u],f=d.getSnapshot;d=d.value;try{if(!Vt(f(),d))return!1}catch{return!1}}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function $n(n,i){for(i&=~nc,i&=~ol,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var l=31-Wt(i),u=1<<l;n[l]=-1,i&=~u}}function Jp(n){if((we&6)!==0)throw Error(t(327));hi();var i=wo(n,0);if((i&1)===0)return St(n,Ge()),null;var l=hl(n,i);if(n.tag!==0&&l===2){var u=ja(n);u!==0&&(i=u,l=oc(n,u))}if(l===1)throw l=Es,wr(n,0),$n(n,i),St(n,Ge()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Er(n,Et,En),St(n,Ge()),null}function ac(n,i){var l=we;we|=1;try{return n(i)}finally{we=l,we===0&&(di=Ge()+500,jo&&Fn())}}function vr(n){Wn!==null&&Wn.tag===0&&(we&6)===0&&hi();var i=we;we|=1;var l=Ft.transition,u=Ie;try{if(Ft.transition=null,Ie=1,n)return n()}finally{Ie=u,Ft.transition=l,we=i,(we&6)===0&&Fn()}}function uc(){At=ci.current,Ue(ci)}function wr(n,i){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,Sw(l)),qe!==null)for(l=qe.return;l!==null;){var u=l;switch(yu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Uo();break;case 3:li(),Ue(yt),Ue(at),Au();break;case 5:Pu(u);break;case 4:li();break;case 13:Ue(ze);break;case 19:Ue(ze);break;case 10:Iu(u.type._context);break;case 22:case 23:uc()}l=l.return}if(et=n,qe=n=Gn(n.current,null),st=At=i,Je=0,Es=null,nc=ol=yr=0,Et=Ss=null,mr!==null){for(i=0;i<mr.length;i++)if(l=mr[i],u=l.interleaved,u!==null){l.interleaved=null;var d=u.next,f=l.pending;if(f!==null){var g=f.next;f.next=d,u.next=g}l.pending=u}mr=null}return n}function Xp(n,i){do{var l=qe;try{if(Cu(),Yo.current=Zo,Qo){for(var u=Be.memoizedState;u!==null;){var d=u.queue;d!==null&&(d.pending=null),u=u.next}Qo=!1}if(_r=0,Ze=Qe=Be=null,ms=!1,gs=0,tc.current=null,l===null||l.return===null){Je=1,Es=i,qe=null;break}e:{var f=n,g=l.return,v=l,E=i;if(i=st,v.flags|=32768,E!==null&&typeof E=="object"&&typeof E.then=="function"){var R=E,D=v,M=D.tag;if((D.mode&1)===0&&(M===0||M===11||M===15)){var L=D.alternate;L?(D.updateQueue=L.updateQueue,D.memoizedState=L.memoizedState,D.lanes=L.lanes):(D.updateQueue=null,D.memoizedState=null)}var H=Cp(g);if(H!==null){H.flags&=-257,Ip(H,g,v,f,i),H.mode&1&&Sp(f,R,i),i=H,E=R;var V=i.updateQueue;if(V===null){var K=new Set;K.add(E),i.updateQueue=K}else V.add(E);break e}else{if((i&1)===0){Sp(f,R,i),cc();break e}E=Error(t(426))}}else if(je&&v.mode&1){var Ke=Cp(g);if(Ke!==null){(Ke.flags&65536)===0&&(Ke.flags|=256),Ip(Ke,g,v,f,i),Eu(ai(E,v));break e}}f=E=ai(E,v),Je!==4&&(Je=2),Ss===null?Ss=[f]:Ss.push(f),f=g;do{switch(f.tag){case 3:f.flags|=65536,i&=-i,f.lanes|=i;var T=wp(f,E,i);Kf(f,T);break e;case 1:v=E;var S=f.type,k=f.stateNode;if((f.flags&128)===0&&(typeof S.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(Hn===null||!Hn.has(k)))){f.flags|=65536,i&=-i,f.lanes|=i;var F=Ep(f,v,i);Kf(f,F);break e}}f=f.return}while(f!==null)}tm(l)}catch(Y){i=Y,qe===l&&l!==null&&(qe=l=l.return);continue}break}while(!0)}function Zp(){var n=sl.current;return sl.current=Zo,n===null?Zo:n}function cc(){(Je===0||Je===3||Je===2)&&(Je=4),et===null||(yr&268435455)===0&&(ol&268435455)===0||$n(et,st)}function hl(n,i){var l=we;we|=2;var u=Zp();(et!==n||st!==i)&&(En=null,wr(n,i));do try{Kw();break}catch(d){Xp(n,d)}while(!0);if(Cu(),we=l,sl.current=u,qe!==null)throw Error(t(261));return et=null,st=0,Je}function Kw(){for(;qe!==null;)em(qe)}function qw(){for(;qe!==null&&!vv();)em(qe)}function em(n){var i=im(n.alternate,n,At);n.memoizedProps=n.pendingProps,i===null?tm(n):qe=i,tc.current=null}function tm(n){var i=n;do{var l=i.alternate;if(n=i.return,(i.flags&32768)===0){if(l=zw(l,i,At),l!==null){qe=l;return}}else{if(l=Bw(l,i),l!==null){l.flags&=32767,qe=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Je=6,qe=null;return}}if(i=i.sibling,i!==null){qe=i;return}qe=i=n}while(i!==null);Je===0&&(Je=5)}function Er(n,i,l){var u=Ie,d=Ft.transition;try{Ft.transition=null,Ie=1,Yw(n,i,l,u)}finally{Ft.transition=d,Ie=u}return null}function Yw(n,i,l,u){do hi();while(Wn!==null);if((we&6)!==0)throw Error(t(327));l=n.finishedWork;var d=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var f=l.lanes|l.childLanes;if(Pv(n,f),n===et&&(qe=et=null,st=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||al||(al=!0,sm(go,function(){return hi(),null})),f=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||f){f=Ft.transition,Ft.transition=null;var g=Ie;Ie=1;var v=we;we|=4,tc.current=null,Ww(n,l),$p(l,n),mw(cu),Co=!!uu,cu=uu=null,n.current=l,Vw(l),wv(),we=v,Ie=g,Ft.transition=f}else n.current=l;if(al&&(al=!1,Wn=n,ul=d),f=n.pendingLanes,f===0&&(Hn=null),Cv(l.stateNode),St(n,Ge()),i!==null)for(u=n.onRecoverableError,l=0;l<i.length;l++)d=i[l],u(d.value,{componentStack:d.stack,digest:d.digest});if(ll)throw ll=!1,n=ic,ic=null,n;return(ul&1)!==0&&n.tag!==0&&hi(),f=n.pendingLanes,(f&1)!==0?n===sc?Cs++:(Cs=0,sc=n):Cs=0,Fn(),null}function hi(){if(Wn!==null){var n=Hh(ul),i=Ft.transition,l=Ie;try{if(Ft.transition=null,Ie=16>n?16:n,Wn===null)var u=!1;else{if(n=Wn,Wn=null,ul=0,(we&6)!==0)throw Error(t(331));var d=we;for(we|=4,W=n.current;W!==null;){var f=W,g=f.child;if((W.flags&16)!==0){var v=f.deletions;if(v!==null){for(var E=0;E<v.length;E++){var R=v[E];for(W=R;W!==null;){var D=W;switch(D.tag){case 0:case 11:case 15:ws(8,D,f)}var M=D.child;if(M!==null)M.return=D,W=M;else for(;W!==null;){D=W;var L=D.sibling,H=D.return;if(zp(D),D===R){W=null;break}if(L!==null){L.return=H,W=L;break}W=H}}}var V=f.alternate;if(V!==null){var K=V.child;if(K!==null){V.child=null;do{var Ke=K.sibling;K.sibling=null,K=Ke}while(K!==null)}}W=f}}if((f.subtreeFlags&2064)!==0&&g!==null)g.return=f,W=g;else e:for(;W!==null;){if(f=W,(f.flags&2048)!==0)switch(f.tag){case 0:case 11:case 15:ws(9,f,f.return)}var T=f.sibling;if(T!==null){T.return=f.return,W=T;break e}W=f.return}}var S=n.current;for(W=S;W!==null;){g=W;var k=g.child;if((g.subtreeFlags&2064)!==0&&k!==null)k.return=g,W=k;else e:for(g=S;W!==null;){if(v=W,(v.flags&2048)!==0)try{switch(v.tag){case 0:case 11:case 15:il(9,v)}}catch(Y){Ve(v,v.return,Y)}if(v===g){W=null;break e}var F=v.sibling;if(F!==null){F.return=v.return,W=F;break e}W=v.return}}if(we=d,Fn(),on&&typeof on.onPostCommitFiberRoot=="function")try{on.onPostCommitFiberRoot(_o,n)}catch{}u=!0}return u}finally{Ie=l,Ft.transition=i}}return!1}function nm(n,i,l){i=ai(l,i),i=wp(n,i,1),n=zn(n,i,1),i=pt(),n!==null&&(Ki(n,1,i),St(n,i))}function Ve(n,i,l){if(n.tag===3)nm(n,n,l);else for(;i!==null;){if(i.tag===3){nm(i,n,l);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Hn===null||!Hn.has(u))){n=ai(l,n),n=Ep(i,n,1),i=zn(i,n,1),n=pt(),i!==null&&(Ki(i,1,n),St(i,n));break}}i=i.return}}function Qw(n,i,l){var u=n.pingCache;u!==null&&u.delete(i),i=pt(),n.pingedLanes|=n.suspendedLanes&l,et===n&&(st&l)===l&&(Je===4||Je===3&&(st&130023424)===st&&500>Ge()-rc?wr(n,0):nc|=l),St(n,i)}function rm(n,i){i===0&&((n.mode&1)===0?i=1:(i=vo,vo<<=1,(vo&130023424)===0&&(vo=4194304)));var l=pt();n=yn(n,i),n!==null&&(Ki(n,i,l),St(n,l))}function Jw(n){var i=n.memoizedState,l=0;i!==null&&(l=i.retryLane),rm(n,l)}function Xw(n,i){var l=0;switch(n.tag){case 13:var u=n.stateNode,d=n.memoizedState;d!==null&&(l=d.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),rm(n,l)}var im;im=function(n,i,l){if(n!==null)if(n.memoizedProps!==i.pendingProps||yt.current)wt=!0;else{if((n.lanes&l)===0&&(i.flags&128)===0)return wt=!1,jw(n,i,l);wt=(n.flags&131072)!==0}else wt=!1,je&&(i.flags&1048576)!==0&&Uf(i,Bo,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;nl(n,i),n=i.pendingProps;var d=ei(i,at.current);oi(i,l),d=Lu(null,i,u,n,d,l);var f=Du();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,vt(u)?(f=!0,Fo(i)):f=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Nu(i),d.updater=el,i.stateNode=d,d._reactInternals=i,Bu(i,u,n,l),i=$u(null,i,u,!0,f,l)):(i.tag=0,je&&f&&_u(i),ft(null,i,d,l),i=i.child),i;case 16:u=i.elementType;e:{switch(nl(n,i),n=i.pendingProps,d=u._init,u=d(u._payload),i.type=u,d=i.tag=e0(u),n=Gt(u,n),d){case 0:i=Vu(null,i,u,n,l);break e;case 1:i=xp(null,i,u,n,l);break e;case 11:i=Tp(null,i,u,n,l);break e;case 14:i=kp(null,i,u,Gt(u.type,n),l);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:Gt(u,d),Vu(n,i,u,d,l);case 1:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:Gt(u,d),xp(n,i,u,d,l);case 3:e:{if(Ap(i),n===null)throw Error(t(387));u=i.pendingProps,f=i.memoizedState,d=f.element,Gf(n,i),Ko(i,u,null,l);var g=i.memoizedState;if(u=g.element,f.isDehydrated)if(f={element:u,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){d=ai(Error(t(423)),i),i=bp(n,i,u,l,d);break e}else if(u!==d){d=ai(Error(t(424)),i),i=bp(n,i,u,l,d);break e}else for(xt=Dn(i.stateNode.containerInfo.firstChild),Pt=i,je=!0,$t=null,l=Vf(i,null,u,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ri(),u===d){i=wn(n,i,l);break e}ft(n,i,u,l)}i=i.child}return i;case 5:return Yf(i),n===null&&wu(i),u=i.type,d=i.pendingProps,f=n!==null?n.memoizedProps:null,g=d.children,du(u,d)?g=null:f!==null&&du(u,f)&&(i.flags|=32),Pp(n,i),ft(n,i,g,l),i.child;case 6:return n===null&&wu(i),null;case 13:return Op(n,i,l);case 4:return Ru(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=ii(i,null,u,l):ft(n,i,u,l),i.child;case 11:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:Gt(u,d),Tp(n,i,u,d,l);case 7:return ft(n,i,i.pendingProps,l),i.child;case 8:return ft(n,i,i.pendingProps.children,l),i.child;case 12:return ft(n,i,i.pendingProps.children,l),i.child;case 10:e:{if(u=i.type._context,d=i.pendingProps,f=i.memoizedProps,g=d.value,Pe(Vo,u._currentValue),u._currentValue=g,f!==null)if(Vt(f.value,g)){if(f.children===d.children&&!yt.current){i=wn(n,i,l);break e}}else for(f=i.child,f!==null&&(f.return=i);f!==null;){var v=f.dependencies;if(v!==null){g=f.child;for(var E=v.firstContext;E!==null;){if(E.context===u){if(f.tag===1){E=vn(-1,l&-l),E.tag=2;var R=f.updateQueue;if(R!==null){R=R.shared;var D=R.pending;D===null?E.next=E:(E.next=D.next,D.next=E),R.pending=E}}f.lanes|=l,E=f.alternate,E!==null&&(E.lanes|=l),Tu(f.return,l,i),v.lanes|=l;break}E=E.next}}else if(f.tag===10)g=f.type===i.type?null:f.child;else if(f.tag===18){if(g=f.return,g===null)throw Error(t(341));g.lanes|=l,v=g.alternate,v!==null&&(v.lanes|=l),Tu(g,l,i),g=f.sibling}else g=f.child;if(g!==null)g.return=f;else for(g=f;g!==null;){if(g===i){g=null;break}if(f=g.sibling,f!==null){f.return=g.return,g=f;break}g=g.return}f=g}ft(n,i,d.children,l),i=i.child}return i;case 9:return d=i.type,u=i.pendingProps.children,oi(i,l),d=Mt(d),u=u(d),i.flags|=1,ft(n,i,u,l),i.child;case 14:return u=i.type,d=Gt(u,i.pendingProps),d=Gt(u.type,d),kp(n,i,u,d,l);case 15:return Np(n,i,i.type,i.pendingProps,l);case 17:return u=i.type,d=i.pendingProps,d=i.elementType===u?d:Gt(u,d),nl(n,i),i.tag=1,vt(u)?(n=!0,Fo(i)):n=!1,oi(i,l),yp(i,u,d),Bu(i,u,d,l),$u(null,i,u,!0,n,l);case 19:return Dp(n,i,l);case 22:return Rp(n,i,l)}throw Error(t(156,i.tag))};function sm(n,i){return Uh(n,i)}function Zw(n,i,l,u){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(n,i,l,u){return new Zw(n,i,l,u)}function dc(n){return n=n.prototype,!(!n||!n.isReactComponent)}function e0(n){if(typeof n=="function")return dc(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===Le)return 14}return 2}function Gn(n,i){var l=n.alternate;return l===null?(l=jt(n.tag,i,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=i,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,i=n.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function fl(n,i,l,u,d,f){var g=2;if(u=n,typeof n=="function")dc(n)&&(g=1);else if(typeof n=="string")g=5;else e:switch(n){case ne:return Sr(l.children,d,f,i);case pe:g=8,d|=8;break;case be:return n=jt(12,l,i,d|2),n.elementType=be,n.lanes=f,n;case Oe:return n=jt(13,l,i,d),n.elementType=Oe,n.lanes=f,n;case We:return n=jt(19,l,i,d),n.elementType=We,n.lanes=f,n;case ve:return pl(l,d,f,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Re:g=10;break e;case Z:g=9;break e;case re:g=11;break e;case Le:g=14;break e;case De:g=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=jt(g,l,i,d),i.elementType=n,i.type=u,i.lanes=f,i}function Sr(n,i,l,u){return n=jt(7,n,u,i),n.lanes=l,n}function pl(n,i,l,u){return n=jt(22,n,u,i),n.elementType=ve,n.lanes=l,n.stateNode={isHidden:!1},n}function hc(n,i,l){return n=jt(6,n,null,i),n.lanes=l,n}function fc(n,i,l){return i=jt(4,n.children!==null?n.children:[],n.key,i),i.lanes=l,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function t0(n,i,l,u,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=za(0),this.expirationTimes=za(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=za(0),this.identifierPrefix=u,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function pc(n,i,l,u,d,f,g,v,E){return n=new t0(n,i,l,v,E),i===1?(i=1,f===!0&&(i|=8)):i=0,f=jt(3,null,null,i),n.current=f,f.stateNode=n,f.memoizedState={element:u,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nu(f),n}function n0(n,i,l){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:G,key:u==null?null:""+u,children:n,containerInfo:i,implementation:l}}function om(n){if(!n)return Un;n=n._reactInternals;e:{if(cr(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(vt(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(vt(l))return Lf(n,l,i)}return i}function lm(n,i,l,u,d,f,g,v,E){return n=pc(l,u,!0,n,d,f,g,v,E),n.context=om(null),l=n.current,u=pt(),d=Vn(l),f=vn(u,d),f.callback=i??null,zn(l,f,d),n.current.lanes=d,Ki(n,d,u),St(n,u),n}function ml(n,i,l,u){var d=i.current,f=pt(),g=Vn(d);return l=om(l),i.context===null?i.context=l:i.pendingContext=l,i=vn(f,g),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=zn(d,i,g),n!==null&&(Yt(n,d,g,f),Go(n,d,g)),g}function gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function am(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<i?l:i}}function mc(n,i){am(n,i),(n=n.alternate)&&am(n,i)}function r0(){return null}var um=typeof reportError=="function"?reportError:function(n){console.error(n)};function gc(n){this._internalRoot=n}_l.prototype.render=gc.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ml(n,i,null,null)},_l.prototype.unmount=gc.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;vr(function(){ml(null,n,null,null)}),i[pn]=null}};function _l(n){this._internalRoot=n}_l.prototype.unstable_scheduleHydration=function(n){if(n){var i=$h();n={blockedOn:null,target:n,priority:i};for(var l=0;l<bn.length&&i!==0&&i<bn[l].priority;l++);bn.splice(l,0,n),l===0&&qh(n)}};function _c(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function cm(){}function i0(n,i,l,u,d){if(d){if(typeof u=="function"){var f=u;u=function(){var R=gl(g);f.call(R)}}var g=lm(i,u,n,0,null,!1,!1,"",cm);return n._reactRootContainer=g,n[pn]=g.current,ls(n.nodeType===8?n.parentNode:n),vr(),g}for(;d=n.lastChild;)n.removeChild(d);if(typeof u=="function"){var v=u;u=function(){var R=gl(E);v.call(R)}}var E=pc(n,0,!1,null,null,!1,!1,"",cm);return n._reactRootContainer=E,n[pn]=E.current,ls(n.nodeType===8?n.parentNode:n),vr(function(){ml(i,E,l,u)}),E}function vl(n,i,l,u,d){var f=l._reactRootContainer;if(f){var g=f;if(typeof d=="function"){var v=d;d=function(){var E=gl(g);v.call(E)}}ml(i,g,n,d)}else g=i0(l,i,n,d,u);return gl(g)}Wh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var l=Gi(i.pendingLanes);l!==0&&(Ba(i,l|1),St(i,Ge()),(we&6)===0&&(di=Ge()+500,Fn()))}break;case 13:vr(function(){var u=yn(n,1);if(u!==null){var d=pt();Yt(u,n,1,d)}}),mc(n,1)}},Ha=function(n){if(n.tag===13){var i=yn(n,134217728);if(i!==null){var l=pt();Yt(i,n,134217728,l)}mc(n,134217728)}},Vh=function(n){if(n.tag===13){var i=Vn(n),l=yn(n,i);if(l!==null){var u=pt();Yt(l,n,i,u)}mc(n,i)}},$h=function(){return Ie},Gh=function(n,i){var l=Ie;try{return Ie=n,i()}finally{Ie=l}},La=function(n,i,l){switch(i){case"input":if(ka(n,l),i=l.name,l.type==="radio"&&i!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<l.length;i++){var u=l[i];if(u!==n&&u.form===n.form){var d=Mo(u);if(!d)throw Error(t(90));gh(u),ka(u,d)}}}break;case"textarea":Eh(n,l);break;case"select":i=l.value,i!=null&&Hr(n,!!l.multiple,i,!1)}},xh=ac,Ah=vr;var s0={usingClientEntryPoint:!1,Events:[cs,Xr,Mo,Rh,Ph,ac]},Is={findFiberByHostInstance:dr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},o0={bundleType:Is.bundleType,version:Is.version,rendererPackageName:Is.rendererPackageName,rendererConfig:Is.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ae.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Dh(n),n===null?null:n.stateNode},findFiberByHostInstance:Is.findFiberByHostInstance||r0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{_o=wl.inject(o0),on=wl}catch{}}return Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=s0,Ct.createPortal=function(n,i){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_c(i))throw Error(t(200));return n0(n,i,null,l)},Ct.createRoot=function(n,i){if(!_c(n))throw Error(t(299));var l=!1,u="",d=um;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=pc(n,1,!1,null,null,l,!1,u,d),n[pn]=i.current,ls(n.nodeType===8?n.parentNode:n),new gc(i)},Ct.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Dh(i),n=n===null?null:n.stateNode,n},Ct.flushSync=function(n){return vr(n)},Ct.hydrate=function(n,i,l){if(!yl(i))throw Error(t(200));return vl(null,n,i,!0,l)},Ct.hydrateRoot=function(n,i,l){if(!_c(n))throw Error(t(405));var u=l!=null&&l.hydratedSources||null,d=!1,f="",g=um;if(l!=null&&(l.unstable_strictMode===!0&&(d=!0),l.identifierPrefix!==void 0&&(f=l.identifierPrefix),l.onRecoverableError!==void 0&&(g=l.onRecoverableError)),i=lm(i,null,n,1,l??null,d,!1,f,g),n[pn]=i.current,ls(n),u)for(n=0;n<u.length;n++)l=u[n],d=l._getVersion,d=d(l._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[l,d]:i.mutableSourceEagerHydrationData.push(l,d);return new _l(i)},Ct.render=function(n,i,l){if(!yl(i))throw Error(t(200));return vl(null,n,i,!1,l)},Ct.unmountComponentAtNode=function(n){if(!yl(n))throw Error(t(40));return n._reactRootContainer?(vr(function(){vl(null,null,n,!1,function(){n._reactRootContainer=null,n[pn]=null})}),!0):!1},Ct.unstable_batchedUpdates=ac,Ct.unstable_renderSubtreeIntoContainer=function(n,i,l,u){if(!yl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return vl(n,i,l,!1,u)},Ct.version="18.3.1-next-f1338f8080-20240426",Ct}var ym;function g0(){if(ym)return wc.exports;ym=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),wc.exports=m0(),wc.exports}var vm;function _0(){if(vm)return El;vm=1;var r=g0();return El.createRoot=r.createRoot,El.hydrateRoot=r.hydrateRoot,El}var y0=_0();const v0=()=>{};var wm={};/**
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
 */const Kg={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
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
 */const j=function(r,e){if(!r)throw xi(e)},xi=function(r){return new Error("Firebase Database ("+Kg.SDK_VERSION+") INTERNAL ASSERT FAILED: "+r)};/**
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
 */const qg=function(r){const e=[];let t=0;for(let s=0;s<r.length;s++){let o=r.charCodeAt(s);o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):(o&64512)===55296&&s+1<r.length&&(r.charCodeAt(s+1)&64512)===56320?(o=65536+((o&1023)<<10)+(r.charCodeAt(++s)&1023),e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},w0=function(r){const e=[];let t=0,s=0;for(;t<r.length;){const o=r[t++];if(o<128)e[s++]=String.fromCharCode(o);else if(o>191&&o<224){const a=r[t++];e[s++]=String.fromCharCode((o&31)<<6|a&63)}else if(o>239&&o<365){const a=r[t++],c=r[t++],h=r[t++],p=((o&7)<<18|(a&63)<<12|(c&63)<<6|h&63)-65536;e[s++]=String.fromCharCode(55296+(p>>10)),e[s++]=String.fromCharCode(56320+(p&1023))}else{const a=r[t++],c=r[t++];e[s++]=String.fromCharCode((o&15)<<12|(a&63)<<6|c&63)}}return e.join("")},yd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let o=0;o<r.length;o+=3){const a=r[o],c=o+1<r.length,h=c?r[o+1]:0,p=o+2<r.length,m=p?r[o+2]:0,y=a>>2,_=(a&3)<<4|h>>4;let w=(h&15)<<2|m>>6,N=m&63;p||(N=64,c||(w=64)),s.push(t[y],t[_],t[w],t[N])}return s.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(qg(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):w0(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let o=0;o<r.length;){const a=t[r.charAt(o++)],h=o<r.length?t[r.charAt(o)]:0;++o;const m=o<r.length?t[r.charAt(o)]:64;++o;const _=o<r.length?t[r.charAt(o)]:64;if(++o,a==null||h==null||m==null||_==null)throw new E0;const w=a<<2|h>>4;if(s.push(w),m!==64){const N=h<<4&240|m>>2;if(s.push(N),_!==64){const P=m<<6&192|_;s.push(P)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class E0 extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Yg=function(r){const e=qg(r);return yd.encodeByteArray(e,!0)},Ll=function(r){return Yg(r).replace(/\./g,"")},Dl=function(r){try{return yd.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function S0(r){return Qg(void 0,r)}function Qg(r,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:r===void 0&&(r={});break;case Array:r=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!C0(t)||(r[t]=Qg(r[t],e[t]));return r}function C0(r){return r!=="__proto__"}/**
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
 */function I0(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const T0=()=>I0().__FIREBASE_DEFAULTS__,k0=()=>{if(typeof process>"u"||typeof wm>"u")return;const r=wm.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},N0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,R0=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Em=new Set;function Cc(r){Em.has(r)||(Em.add(r),console.warn(`[@firebase/util] ${r}`))}function P0(r){if(typeof r!="string")return!1;const e=R0.exec(r);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function x0(r){var t;if(!r||typeof r!="object"||Array.isArray(r))return;const e=r;if("forceEnvironment"in e&&(Cc("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(t=document.location)==null?void 0:t.hostname;if(!s||!N0.test(s))Cc(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const o of Object.keys(e.emulatorHosts)){const a=e.emulatorHosts[o];P0(a)||(Cc(`Ignoring \`emulatorHosts.${o}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(a)}' is not a loopback host, so '${o}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[o])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const A0=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&Dl(r[1]);return e?x0(JSON.parse(e)):void 0},vd=()=>{try{return v0()||T0()||k0()||A0()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},Jg=r=>{var e,t;return(t=(e=vd())==null?void 0:e.emulatorHosts)==null?void 0:t[r]},b0=r=>{const e=Jg(r);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Xg=()=>{var r;return(r=vd())==null?void 0:r.config},Zg=r=>{var e;return(e=vd())==null?void 0:e[`_${r}`]};/**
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
 */class Ai{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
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
 */function O0(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",o=r.iat||0,a=r.sub||r.user_id;if(!a)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const c={iss:`https://securetoken.google.com/${s}`,aud:s,iat:o,exp:o+3600,auth_time:o,sub:a,user_id:a,firebase:{sign_in_provider:"custom",identities:{}},...r};return[Ll(JSON.stringify(t)),Ll(JSON.stringify(c)),""].join(".")}/**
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
 */function _t(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function wd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(_t())}function L0(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function D0(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function e_(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function M0(){const r=_t();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function U0(){return Kg.NODE_ADMIN===!0}function F0(){try{return typeof indexedDB=="object"}catch{return!1}}function j0(){return new Promise((r,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(s);o.onsuccess=()=>{o.result.close(),t||self.indexedDB.deleteDatabase(s),r(!0)},o.onupgradeneeded=()=>{t=!1},o.onerror=()=>{var a;e(((a=o.error)==null?void 0:a.message)||"")}}catch(t){e(t)}})}/**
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
 */const z0="FirebaseError";class Rn extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=z0,Object.setPrototypeOf(this,Rn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Js.prototype.create)}}class Js{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},o=`${this.service}/${e}`,a=this.errors[e],c=a?B0(a,s):"Error",h=`${this.serviceName}: ${c} (${o}).`;return new Rn(o,h,s)}}function B0(r,e){try{let t=0,s="";for(;t<r.length;){const o=r.indexOf("{$",t);if(o===-1){s+=r.substring(t);break}const a=r.indexOf("}",o+2);if(a===-1){s+=r.substring(t);break}const c=r.substring(o+2,a),h=e[c];s+=r.substring(t,o)+(h!=null?String(h):`<${c}?>`),t=a+1}return s}catch{return r}}/**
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
 */function zs(r){return JSON.parse(r)}function Xe(r){return JSON.stringify(r)}/**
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
 */const t_=function(r){let e={},t={},s={},o="";try{const a=r.split(".");e=zs(Dl(a[0])||""),t=zs(Dl(a[1])||""),o=a[2],s=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:s,signature:o}},H0=function(r){const e=t_(r),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},W0=function(r){const e=t_(r).claims;return typeof e=="object"&&e.admin===!0};/**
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
 */function sn(r,e){return Object.prototype.hasOwnProperty.call(r,e)}function xr(r,e){if(Object.prototype.hasOwnProperty.call(r,e))return r[e]}function Wc(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function Ml(r,e,t){const s={};for(const o in r)Object.prototype.hasOwnProperty.call(r,o)&&(s[o]=e.call(t,r[o],o,r));return s}function Ar(r,e){if(r===e)return!0;const t=Object.keys(r),s=Object.keys(e);for(const o of t){if(!s.includes(o))return!1;const a=r[o],c=e[o];if(Sm(a)&&Sm(c)){if(!Ar(a,c))return!1}else if(a!==c)return!1}for(const o of s)if(!t.includes(o))return!1;return!0}function Sm(r){return r!==null&&typeof r=="object"}/**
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
 */function bi(r){const e=[];for(const[t,s]of Object.entries(r))Array.isArray(s)?s.forEach(o=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(o))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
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
 */class V0{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const s=this.W_;if(typeof e=="string")for(let _=0;_<16;_++)s[_]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let _=0;_<16;_++)s[_]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let _=16;_<80;_++){const w=s[_-3]^s[_-8]^s[_-14]^s[_-16];s[_]=(w<<1|w>>>31)&4294967295}let o=this.chain_[0],a=this.chain_[1],c=this.chain_[2],h=this.chain_[3],p=this.chain_[4],m,y;for(let _=0;_<80;_++){_<40?_<20?(m=h^a&(c^h),y=1518500249):(m=a^c^h,y=1859775393):_<60?(m=a&c|h&(a|c),y=2400959708):(m=a^c^h,y=3395469782);const w=(o<<5|o>>>27)+m+p+y+s[_]&4294967295;p=h,h=c,c=(a<<30|a>>>2)&4294967295,a=o,o=w}this.chain_[0]=this.chain_[0]+o&4294967295,this.chain_[1]=this.chain_[1]+a&4294967295,this.chain_[2]=this.chain_[2]+c&4294967295,this.chain_[3]=this.chain_[3]+h&4294967295,this.chain_[4]=this.chain_[4]+p&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);const s=t-this.blockSize;let o=0;const a=this.buf_;let c=this.inbuf_;for(;o<t;){if(c===0)for(;o<=s;)this.compress_(e,o),o+=this.blockSize;if(typeof e=="string"){for(;o<t;)if(a[c]=e.charCodeAt(o),++c,++o,c===this.blockSize){this.compress_(a),c=0;break}}else for(;o<t;)if(a[c]=e[o],++c,++o,c===this.blockSize){this.compress_(a),c=0;break}}this.inbuf_=c,this.total_+=t}digest(){const e=[];let t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let o=this.blockSize-1;o>=56;o--)this.buf_[o]=t&255,t/=256;this.compress_(this.buf_);let s=0;for(let o=0;o<5;o++)for(let a=24;a>=0;a-=8)e[s]=this.chain_[o]>>a&255,++s;return e}}function $0(r,e){const t=new G0(r,e);return t.subscribe.bind(t)}class G0{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let o;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");K0(e,["next","error","complete"])?o=e:o={next:e,error:t,complete:s},o.next===void 0&&(o.next=Ic),o.error===void 0&&(o.error=Ic),o.complete===void 0&&(o.complete=Ic);const a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function K0(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function Ic(){}function ia(r,e){return`${r} failed: ${e} argument `}/**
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
 */const q0=function(r){const e=[];let t=0;for(let s=0;s<r.length;s++){let o=r.charCodeAt(s);if(o>=55296&&o<=56319){const a=o-55296;s++,j(s<r.length,"Surrogate pair missing trail surrogate.");const c=r.charCodeAt(s)-56320;o=65536+(a<<10)+c}o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):o<65536?(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},sa=function(r){let e=0;for(let t=0;t<r.length;t++){const s=r.charCodeAt(t);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,t++):e+=3}return e};/**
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
 */function Ot(r){return r&&r._delegate?r._delegate:r}/**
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
 */function Xs(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function n_(r){return(await fetch(r,{credentials:"include"})).ok}class br{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Cr="[DEFAULT]";/**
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
 */class Y0{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Ai;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:t});o&&s.resolve(o)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(o){if(s)return null;throw o}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(J0(e))try{this.getOrInitializeService({instanceIdentifier:Cr})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(t);try{const a=this.getOrInitializeService({instanceIdentifier:o});s.resolve(a)}catch{}}}}clearInstance(e=Cr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Cr){return this.instances.has(e)}getOptions(e=Cr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[a,c]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(a);s===h&&c.resolve(o)}return o}onInit(e,t){const s=this.normalizeInstanceIdentifier(t),o=this.onInitCallbacks.get(s)??new Set;o.add(e),this.onInitCallbacks.set(s,o);const a=this.instances.get(s);return a&&e(a,s),()=>{o.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const o of s)try{o(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Q0(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Cr){return this.component?this.component.multipleInstances?e:Cr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Q0(r){return r===Cr?void 0:r}function J0(r){return r.instantiationMode==="EAGER"}/**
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
 */class X0{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Y0(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Cm;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(Cm||(Cm={}));var Im;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(Im||(Im={}));/**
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
 */var ke;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(ke||(ke={}));const Z0={debug:ke.DEBUG,verbose:ke.VERBOSE,info:ke.INFO,warn:ke.WARN,error:ke.ERROR,silent:ke.SILENT},eE=ke.INFO,tE={[ke.DEBUG]:"log",[ke.VERBOSE]:"log",[ke.INFO]:"info",[ke.WARN]:"warn",[ke.ERROR]:"error"},nE=(r,e,...t)=>{if(e<r.logLevel)return;const s=new Date().toISOString(),o=tE[e];if(o)console[o](`[${s}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Ed{constructor(e){this.name=e,this._logLevel=eE,this._logHandler=nE,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ke))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Z0[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ke.DEBUG,...e),this._logHandler(this,ke.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ke.VERBOSE,...e),this._logHandler(this,ke.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ke.INFO,...e),this._logHandler(this,ke.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ke.WARN,...e),this._logHandler(this,ke.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ke.ERROR,...e),this._logHandler(this,ke.ERROR,...e)}}const rE=(r,e)=>e.some(t=>r instanceof t);let Tm,km;function iE(){return Tm||(Tm=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function sE(){return km||(km=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const r_=new WeakMap,Vc=new WeakMap,i_=new WeakMap,Tc=new WeakMap,Sd=new WeakMap;function oE(r){const e=new Promise((t,s)=>{const o=()=>{r.removeEventListener("success",a),r.removeEventListener("error",c)},a=()=>{t(er(r.result)),o()},c=()=>{s(r.error),o()};r.addEventListener("success",a),r.addEventListener("error",c)});return e.then(t=>{t instanceof IDBCursor&&r_.set(t,r)}).catch(()=>{}),Sd.set(e,r),e}function lE(r){if(Vc.has(r))return;const e=new Promise((t,s)=>{const o=()=>{r.removeEventListener("complete",a),r.removeEventListener("error",c),r.removeEventListener("abort",c)},a=()=>{t(),o()},c=()=>{s(r.error||new DOMException("AbortError","AbortError")),o()};r.addEventListener("complete",a),r.addEventListener("error",c),r.addEventListener("abort",c)});Vc.set(r,e)}let $c={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Vc.get(r);if(e==="objectStoreNames")return r.objectStoreNames||i_.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return er(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function aE(r){$c=r($c)}function uE(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=r.call(kc(this),e,...t);return i_.set(s,e.sort?e.sort():[e]),er(s)}:sE().includes(r)?function(...e){return r.apply(kc(this),e),er(r_.get(this))}:function(...e){return er(r.apply(kc(this),e))}}function cE(r){return typeof r=="function"?uE(r):(r instanceof IDBTransaction&&lE(r),rE(r,iE())?new Proxy(r,$c):r)}function er(r){if(r instanceof IDBRequest)return oE(r);if(Tc.has(r))return Tc.get(r);const e=cE(r);return e!==r&&(Tc.set(r,e),Sd.set(e,r)),e}const kc=r=>Sd.get(r);function dE(r,e,{blocked:t,upgrade:s,blocking:o,terminated:a}={}){const c=indexedDB.open(r,e),h=er(c);return s&&c.addEventListener("upgradeneeded",p=>{s(er(c.result),p.oldVersion,p.newVersion,er(c.transaction),p)}),t&&c.addEventListener("blocked",p=>t(p.oldVersion,p.newVersion,p)),h.then(p=>{a&&p.addEventListener("close",()=>a()),o&&p.addEventListener("versionchange",m=>o(m.oldVersion,m.newVersion,m))}).catch(()=>{}),h}const hE=["get","getKey","getAll","getAllKeys","count"],fE=["put","add","delete","clear"],Nc=new Map;function Nm(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Nc.get(e))return Nc.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,o=fE.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(o||hE.includes(t)))return;const a=async function(c,...h){const p=this.transaction(c,o?"readwrite":"readonly");let m=p.store;return s&&(m=m.index(h.shift())),(await Promise.all([m[t](...h),o&&p.done]))[0]};return Nc.set(e,a),a}aE(r=>({...r,get:(e,t,s)=>Nm(e,t)||r.get(e,t,s),has:(e,t)=>!!Nm(e,t)||r.has(e,t)}));/**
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
 */class pE{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(mE(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function mE(r){const e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Gc="@firebase/app",Rm="0.16.8";/**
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
 */const hn=new Ed("@firebase/app"),gE="@firebase/app-compat",_E="@firebase/analytics-compat",yE="@firebase/analytics",vE="@firebase/app-check-compat",wE="@firebase/app-check",EE="@firebase/auth",SE="@firebase/auth-compat",CE="@firebase/crashlytics",IE="@firebase/database",TE="@firebase/data-connect",kE="@firebase/database-compat",NE="@firebase/functions",RE="@firebase/functions-compat",PE="@firebase/installations",xE="@firebase/installations-compat",AE="@firebase/messaging",bE="@firebase/messaging-compat",OE="@firebase/performance",LE="@firebase/performance-compat",DE="@firebase/remote-config",ME="@firebase/remote-config-compat",UE="@firebase/storage",FE="@firebase/storage-compat",jE="@firebase/firestore",zE="@firebase/ai",BE="@firebase/firestore-compat",HE="firebase",WE="13.5.0";/**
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
 */const Kc="[DEFAULT]",VE={[Gc]:"fire-core",[gE]:"fire-core-compat",[yE]:"fire-analytics",[_E]:"fire-analytics-compat",[wE]:"fire-app-check",[vE]:"fire-app-check-compat",[EE]:"fire-auth",[SE]:"fire-auth-compat",[CE]:"fire-cls",[IE]:"fire-rtdb",[TE]:"fire-data-connect",[kE]:"fire-rtdb-compat",[NE]:"fire-fn",[RE]:"fire-fn-compat",[PE]:"fire-iid",[xE]:"fire-iid-compat",[AE]:"fire-fcm",[bE]:"fire-fcm-compat",[OE]:"fire-perf",[LE]:"fire-perf-compat",[DE]:"fire-rc",[ME]:"fire-rc-compat",[UE]:"fire-gcs",[FE]:"fire-gcs-compat",[jE]:"fire-fst",[BE]:"fire-fst-compat",[zE]:"fire-vertex","fire-js":"fire-js",[HE]:"fire-js-all"};/**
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
 */const Bs=new Map,$E=new Map,qc=new Map;function Pm(r,e){try{r.container.addComponent(e)}catch(t){hn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function wi(r){const e=r.name;if(qc.has(e))return hn.debug(`There were multiple attempts to register component ${e}.`),!1;qc.set(e,r);for(const t of Bs.values())Pm(t,r);for(const t of $E.values())Pm(t,r);return!0}function Cd(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Qt(r){return r==null?!1:r.settings!==void 0}/**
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
 */const GE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Sn=new Js("app","Firebase",GE);/**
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
 */class KE{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new br("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Sn.create("app-deleted",{appName:this._name})}}/**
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
 */const Oi=WE;function s_(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const s={name:Kc,automaticDataCollectionEnabled:!0,...e},o=s.name;if(typeof o!="string"||!o)throw Sn.create("bad-app-name",{appName:String(o)});if(t||(t=Xg()),!t)throw Sn.create("no-options");const a=Bs.get(o);if(a)if(Ar(t,a.options)){if(Ar(s,a.config))return a;throw Sn.create("duplicate-app",{appName:o,mismatchedParam:"config",oldValue:JSON.stringify(a.config),newValue:JSON.stringify(s)})}else throw Sn.create("duplicate-app",{appName:o,mismatchedParam:"options",oldValue:JSON.stringify(a.options),newValue:JSON.stringify(t)});const c=new X0(o);for(const p of qc.values())c.addComponent(p);const h=new KE(t,s,c);return Bs.set(o,h),h}function o_(r=Kc){const e=Bs.get(r);if(!e&&r===Kc&&Xg())return s_();if(!e)throw Sn.create("no-app",{appName:r});return e}function qE(){return Array.from(Bs.values())}function tr(r,e,t){let s=VE[r]??r;t&&(s+=`-${t}`);const o=s.match(/\s|\//),a=e.match(/\s|\//);if(o||a){const c=[`Unable to register library "${s}" with version "${e}":`];o&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),o&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),hn.warn(c.join(" "));return}wi(new br(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const YE="firebase-heartbeat-database",QE=1,Hs="firebase-heartbeat-store";let Rc=null;function l_(){return Rc||(Rc=dE(YE,QE,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Hs)}catch(t){console.warn(t)}}}}).catch(r=>{throw Sn.create("idb-open",{originalErrorMessage:r.message})})),Rc}async function JE(r){try{const t=(await l_()).transaction(Hs),s=await t.objectStore(Hs).get(a_(r));return await t.done,s}catch(e){if(e instanceof Rn)hn.warn(e.message);else{const t=Sn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});hn.warn(t.message)}}}async function xm(r,e){try{const s=(await l_()).transaction(Hs,"readwrite");await s.objectStore(Hs).put(e,a_(r)),await s.done}catch(t){if(t instanceof Rn)hn.warn(t.message);else{const s=Sn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});hn.warn(s.message)}}}function a_(r){return`${r.name}!${r.options.appId}`}/**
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
 */const XE=1024,ZE=30;class eS{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new nS(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=Am();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(c=>c.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:o}),this._heartbeatsCache.heartbeats.length>ZE){const c=rS(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(c,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){hn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Am(),{heartbeatsToSend:s,unsentEntries:o}=tS(this._heartbeatsCache.heartbeats),a=Ll(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return hn.warn(t),""}}}function Am(){return new Date().toISOString().substring(0,10)}function tS(r,e=XE){const t=[];let s=r.slice();for(const o of r){const a=t.find(c=>c.agent===o.agent);if(a){if(a.dates.push(o.date),bm(t)>e){a.dates.pop();break}}else if(t.push({agent:o.agent,dates:[o.date]}),bm(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class nS{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return F0()?j0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await JE(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return xm(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return xm(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function bm(r){return Ll(JSON.stringify({version:2,heartbeats:r})).length}function rS(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let s=1;s<r.length;s++)r[s].date<t&&(t=r[s].date,e=s);return e}/**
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
 */function iS(r){wi(new br("platform-logger",e=>new pE(e),"PRIVATE")),wi(new br("heartbeat",e=>new eS(e),"PRIVATE")),tr(Gc,Rm,r),tr(Gc,Rm,"esm2020"),tr("fire-js","")}/**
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
 */const Yc="firebase-js-sdk-policy",sS=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Sl,u_=!1;function c_(r){if(!sS.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function oS(){if(Sl===void 0){Sl=null;const r=typeof window<"u"?window.trustedTypes:void 0;if(r!=null&&r.createPolicy)try{Sl=r.createPolicy(Yc,{createScriptURL:c_})}catch{u_=!0}}return Sl}function lS(r,e){c_(e);const t=oS();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(s){throw u_&&hn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Yc}" Trusted Types policy. To fix this, add "${Yc}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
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
 */iS("");var aS="firebase",uS="13.5.1";/**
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
 */tr(aS,uS,"app");function d_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const cS=d_,h_=new Js("auth","Firebase",d_());/**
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
 */const Ul=new Ed("@firebase/auth");function As(r,...e){Ul.logLevel<=ke.WARN&&Ul.warn(`Auth (${Oi}): ${r}`,...e)}function Rl(r,...e){Ul.logLevel<=ke.ERROR&&Ul.error(`Auth (${Oi}): ${r}`,...e)}/**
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
 */function ur(r,...e){throw Id(r,...e)}function en(r,...e){return Id(r,...e)}function Fl(r,e,t){const s={...cS(),[e]:t};return new Js("auth","Firebase",s).create(e,{appName:r.name})}function nr(r){return Fl(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Id(r,...e){if(typeof r!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=r.name),r._errorFactory.create(t,...s)}return h_.create(r,...e)}function te(r,e,...t){if(!r)throw Id(e,...t)}function Cn(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Rl(e),new Error(e)}function Or(r,e){r||Cn(e)}/**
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
 */function Qc(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.href)||""}function dS(){return Om()==="http:"||Om()==="https:"}function Om(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.protocol)||null}/**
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
 */function hS(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(dS()||D0()||"connection"in navigator)?navigator.onLine:!0}function fS(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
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
 */class Zs{constructor(e,t){this.shortDelay=e,this.longDelay=t,Or(t>e,"Short delay should be less than long delay!"),this.isMobile=wd()||e_()}get(){return hS()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Td(r,e){Or(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class f_{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Cn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Cn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Cn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const pS={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const mS=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],gS=new Zs(3e4,6e4),p_=new WeakMap;function _S(r){return r instanceof Rn?p_.get(r):void 0}function oa(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function Li(r,e,t,s,o={}){return m_(r,o,async()=>{let a={},c={};s&&(e==="GET"?c=s:a={body:JSON.stringify(s)});const h=bi({...c,key:r.config.apiKey}).slice(1),p=await r._getAdditionalHeaders();p["Content-Type"]="application/json",r.languageCode&&(p["X-Firebase-Locale"]=r.languageCode);const m={method:e,headers:p,...a};return L0()||(m.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Xs(r.emulatorConfig.host)&&(m.credentials="include"),f_.fetch()(await __(r,r.config.apiHost,t,h),m)})}async function m_(r,e,t){r._canInitEmulator=!1;const s={...pS,...e};try{const o=new yS(r),a=await Promise.race([t(),o.promise]);o.clearNetworkTimeout();const c=await a.json();if("needConfirmation"in c)throw Cl(r,"account-exists-with-different-credential",c);if(a.ok&&!("errorMessage"in c))return c;{const h=a.ok?c.errorMessage:c.error.message,[p,m]=h.split(" : ");let y;if(p==="FEDERATED_USER_ID_ALREADY_LINKED")y=Cl(r,"credential-already-in-use",c);else if(p==="EMAIL_EXISTS")y=Cl(r,"email-already-in-use",c);else if(p==="USER_DISABLED")y=Cl(r,"user-disabled",c);else{const _=s[p]||p.toLowerCase().replace(/[_\s]+/g,"-");y=m?Fl(r,_,m):en(r,_)}throw a.ok||p_.set(y,a.status),y}}catch(o){if(o instanceof Rn)throw o;ur(r,"network-request-failed",{message:String(o)})}}async function g_(r,e,t,s,o={}){const a=await Li(r,e,t,s,o);return"mfaPendingCredential"in a&&ur(r,"multi-factor-auth-required",{_serverResponse:a}),a}async function __(r,e,t,s){const o=`${e}${t}?${s}`,a=r,c=a.config.emulator?Td(r.config,o):`${r.config.apiScheme}://${o}`;return mS.includes(t)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(c).toString():c}class yS{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(en(this.auth,"network-request-failed")),gS.get())})}}function Cl(r,e,t){const s={appName:r.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const o=en(r,e,s);return o.customData._tokenResponse=t,o}/**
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
 */async function vS(r,e){return Li(r,"POST","/v1/accounts:delete",e)}async function jl(r,e){return Li(r,"POST","/v1/accounts:lookup",e)}/**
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
 */function bs(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function wS(r,e=!1){const t=Ot(r),s=await t.getIdToken(e),o=kd(s);te(o&&o.exp&&o.auth_time&&o.iat,t.auth,"internal-error");const a=typeof o.firebase=="object"?o.firebase:void 0,c=a==null?void 0:a.sign_in_provider;return{claims:o,token:s,authTime:bs(Pc(o.auth_time)),issuedAtTime:bs(Pc(o.iat)),expirationTime:bs(Pc(o.exp)),signInProvider:c||null,signInSecondFactor:(a==null?void 0:a.sign_in_second_factor)||null}}function Pc(r){return Number(r)*1e3}function kd(r){const[e,t,s]=r.split(".");if(e===void 0||t===void 0||s===void 0)return Rl("JWT malformed, contained fewer than 3 sections"),null;try{const o=Dl(t);return o?JSON.parse(o):(Rl("Failed to decode base64 JWT payload"),null)}catch(o){return Rl("Caught error parsing JWT payload as JSON",o==null?void 0:o.toString()),null}}function Lm(r){const e=kd(r);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ws(r,e,t=!1){if(t)return e;try{return await e}catch(s){throw Nd(s)&&r.auth.currentUser===r&&await r.auth.signOut(),s}}function Nd(r){return r instanceof Rn?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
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
 */class ES{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(Nd(e))return!1;const t=e==null?void 0:e.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;const s=_S(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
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
 */class Jc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=bs(this.lastLoginAt),this.creationTime=bs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function zl(r){var _;const e=r.auth,t=await r.getIdToken(),s=await Ws(r,jl(e,{idToken:t}));te(s==null?void 0:s.users.length,e,"internal-error");const o=s.users[0];r._notifyReloadListener(o);const a=(_=o.providerUserInfo)!=null&&_.length?y_(o.providerUserInfo):[],c=CS(r.providerData,a),h=r.isAnonymous,p=!(r.email&&o.passwordHash)&&!(c!=null&&c.length),m=h?p:!1,y={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:c,metadata:new Jc(o.createdAt,o.lastLoginAt),isAnonymous:m};Object.assign(r,y)}async function SS(r){const e=Ot(r);await zl(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function CS(r,e){return[...r.filter(s=>!e.some(o=>o.providerId===s.providerId)),...e]}function y_(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function IS(r,e){const t=await m_(r,{},async()=>{const s=bi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:o,apiKey:a}=r.config,c=await __(r,o,"/v1/token",`key=${a}`),h=await r._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:h,body:s};return r.emulatorConfig&&Xs(r.emulatorConfig.host)&&(p.credentials="include"),f_.fetch()(c,p)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function TS(r,e){return Li(r,"POST","/v2/accounts:revokeToken",oa(r,e))}/**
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
 */class mi{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Lm(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){te(e.length!==0,"internal-error");const t=Lm(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:o,expiresIn:a}=await IS(e,t);this.updateTokensAndExpiration(s,o,Number(a))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:o,expirationTime:a}=t,c=new mi;return s&&(te(typeof s=="string","internal-error",{appName:e}),c.refreshToken=s),o&&(te(typeof o=="string","internal-error",{appName:e}),c.accessToken=o),a&&(te(typeof a=="number","internal-error",{appName:e}),c.expirationTime=a),c}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new mi,this.toJSON())}_performRefresh(){return Cn("not implemented")}}/**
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
 */function qn(r,e){te(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class Bt{constructor({uid:e,auth:t,stsTokenManager:s,...o}){this.providerId="firebase",this.proactiveRefresh=new ES(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new Jc(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(e){const t=await Ws(this,this.stsTokenManager.getToken(this.auth,e));if(te(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(s){As(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return wS(this,e)}reload(){return SS(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const t=new Bt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await zl(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Qt(this.auth.app))return Promise.reject(nr(this.auth));const e=await this.getIdToken();return await Ws(this,vS(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const s=t.displayName??void 0,o=t.email??void 0,a=t.phoneNumber??void 0,c=t.photoURL??void 0,h=t.tenantId??void 0,p=t._redirectEventId??void 0,m=t.createdAt??void 0,y=t.lastLoginAt??void 0,{uid:_,emailVerified:w,isAnonymous:N,providerData:P,stsTokenManager:A}=t;te(_&&A,e,"internal-error");const U=mi.fromJSON(this.name,A);te(typeof _=="string",e,"internal-error"),qn(s,e.name),qn(o,e.name),te(typeof w=="boolean",e,"internal-error"),te(typeof N=="boolean",e,"internal-error"),qn(a,e.name),qn(c,e.name),qn(h,e.name),qn(p,e.name),qn(m,e.name),qn(y,e.name);const z=new Bt({uid:_,auth:e,email:o,emailVerified:w,displayName:s,isAnonymous:N,photoURL:c,phoneNumber:a,tenantId:h,stsTokenManager:U,createdAt:m,lastLoginAt:y});return P&&Array.isArray(P)&&(z.providerData=P.map($=>({...$}))),p&&(z._redirectEventId=p),z}static async _fromIdTokenResponse(e,t,s=!1){const o=new mi;o.updateFromServerResponse(t);const a=new Bt({uid:t.localId,auth:e,stsTokenManager:o,isAnonymous:s});return await zl(a),a}static async _fromGetAccountInfoResponse(e,t,s){const o=t.users[0];te(o.localId!==void 0,"internal-error");const a=o.providerUserInfo!==void 0?y_(o.providerUserInfo):[],c=!(o.email&&o.passwordHash)&&!(a!=null&&a.length),h=new mi;h.updateFromIdToken(s);const p=new Bt({uid:o.localId,auth:e,stsTokenManager:h,isAnonymous:c}),m={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:a,metadata:new Jc(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!(a!=null&&a.length)};return Object.assign(p,m),p}}/**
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
 */const Dm=new Map;function In(r){Or(r instanceof Function,"Expected a class definition");let e=Dm.get(r);return e?(Or(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,Dm.set(r,e),e)}/**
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
 */class v_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}v_.type="NONE";const Mm=v_;/**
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
 */function Pl(r,e,t){return`firebase:${r}:${e}:${t}`}class Rr{constructor(e,t,s,o=null){this.persistence=e,this.auth=t,this.userKey=s;const{config:a,name:c}=this.auth;this.fullUserKey=Pl(this.userKey,a.apiKey,c),this.fullPersistenceKey=Pl("persistence",a.apiKey,c),this.initialUser=o,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),o=>typeof o=="object"&&o!==null&&o.uid===e.uid);if(t.persisted)return{persisted:!0};const s=t.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Bt._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await jl(this.auth,{idToken:e}).catch(()=>{});return t?Bt._fromGetAccountInfoResponse(this.auth,t,e):null}return Bt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,s="authUser"){if(!t.length)return new Rr(In(Mm),e,s);const o=Pl(s,e.config.apiKey,e.name);let a=null,c=null;const h=new Set;for(const P of t){let A=null;try{A=await P._get(o)}catch{h.add(P);continue}if(A)try{let U;if(typeof A=="string"){const z=await jl(e,{idToken:A}).catch(()=>{});if(!z)break;U=await Bt._fromGetAccountInfoResponse(e,z,A)}else U=Bt._fromJSON(e,A);a=U,c=P;break}catch{}}const p=new Set,m=(await Promise.all(t.map(async P=>{try{if(P._probeAvailability){const{available:A,timedOut:U}=await P._probeAvailability();if(A)return P;U&&(h.add(P),p.add(P));return}if(await P._isAvailable())return P}catch{return}}))).filter(P=>P);let y=m[0]||In(Mm),_=null;c&&a&&(c!==y&&(_=a),y=c);const w=p.has(y)?a:null,N=m.filter(P=>P._shouldAllowMigration);return!y._shouldAllowMigration||!N.length&&!p.has(y)?new Rr(y,e,s,w):(p.has(y)||(y=N[0],_&&await y._set(o,_.toJSON())),await Promise.all(t.map(async P=>{if(P!==y&&!h.has(P))try{await P._remove(o)}catch{}})),new Rr(y,e,s,w))}}/**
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
 */function Um(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(C_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(w_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(T_(e))return"Blackberry";if(k_(e))return"Webos";if(E_(e))return"Safari";if((e.includes("chrome/")||S_(e))&&!e.includes("edge/"))return"Chrome";if(I_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=r.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function w_(r=_t()){return/firefox\//i.test(r)}function E_(r=_t()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function S_(r=_t()){return/crios\//i.test(r)}function C_(r=_t()){return/iemobile/i.test(r)}function I_(r=_t()){return/android/i.test(r)}function T_(r=_t()){return/blackberry/i.test(r)}function k_(r=_t()){return/webos/i.test(r)}function Rd(r=_t()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function kS(r=_t()){var e;return Rd(r)&&!!((e=window.navigator)!=null&&e.standalone)}function NS(){return M0()&&document.documentMode===10}function N_(r=_t()){return Rd(r)||I_(r)||k_(r)||T_(r)||/windows phone/i.test(r)||C_(r)}/**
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
 */function R_(r,e=[]){let t;switch(r){case"Browser":t=Um(_t());break;case"Worker":t=`${Um(_t())}-${r}`;break;default:t=r}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Oi}/${s}`}/**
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
 */class RS{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=a=>new Promise((c,h)=>{try{const p=e(a);c(p)}catch(p){h(p)}});s.onAbort=t,this.queue.push(s);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const o of t)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function PS(r,e={}){return Li(r,"GET","/v2/passwordPolicy",oa(r,e))}/**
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
 */const xS=6;class AS{constructor(e){var s;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??xS,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),o&&(t.meetsMaxPasswordLength=e.length<=o)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let o=0;o<e.length;o++)s=e.charAt(o),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,o,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}}/**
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
 */class bS{constructor(e,t,s,o){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Fm(this),this.idTokenSubscription=new Fm(this),this.beforeStateQueue=new RS(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=h_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=In(t)),this._initializationPromise=this.queue(async()=>{var s,o,a;if(!this._deleted){try{this.persistenceManager=await Rr.create(this,e)}catch(c){As(`Failed to initialize persistence: ${c}`),this.persistenceManager=await Rr.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((o=this._popupRedirectResolver)!=null&&o._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(c){As(`Failed to initialize current user: ${c}`)}this.lastNotifiedUid=((a=this.currentUser)==null?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&te(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const t=await jl(this,{idToken:e}),s=await Bt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var c;if(Qt(this.app)){const h=this.app.settings.authIdToken;return h?new Promise(p=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(h).then(p,p))}):this.directlySetCurrentUser(null)}const t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=t?JSON.stringify(t.toJSON()):null;let o=t,a=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const h=(c=this.redirectUser)==null?void 0:c._redirectEventId,p=o==null?void 0:o._redirectEventId,m=await this.tryRedirectSignIn(e);(!h||h===p)&&(m!=null&&m.user)&&(o=m.user,a=!0)}if(!o)return this.directlySetCurrentUser(null);if(!o._redirectEventId){if(a)try{await this.beforeStateQueue.runMiddleware(o)}catch(h){o=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(h))}return o?this.reloadAndSetCurrentUserOrClear(o,o===t?s:null):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===o._redirectEventId?this.directlySetCurrentUser(o,!1,o===t):this.reloadAndSetCurrentUserOrClear(o,o===t?s:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await zl(e)}catch(a){if(Nd(a))return this.directlySetCurrentUser(null)}const s=t!==null,o=s&&JSON.stringify(e.toJSON())===t;return!s||o?this.directlySetCurrentUser(e,!1,o):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=fS()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Qt(this.app))return Promise.reject(nr(this));const t=e?Ot(e):null;return t&&te(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Qt(this.app)?Promise.reject(nr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Qt(this.app)?Promise.reject(nr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(In(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await PS(this),t=new AS(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Js("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await TS(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&In(e)||this._popupRedirectResolver;te(t,this,"argument-error"),this.redirectPersistenceManager=await Rr.create(this,[In(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const o=(s==null?void 0:s.message)||String(s),a=Fl(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:s},a}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){const s=t.storedUser??null;s&&te(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,o){if(this._deleted)return()=>{};const a=typeof t=="function"?t:t.next.bind(t);let c=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(h,this,"internal-error"),h.then(()=>{c||a(this.currentUser)}).catch(p=>{if(!c)if(typeof t!="function"&&t.error)t.error(p);else if(s)s(p);else throw p}),typeof t=="function"){const p=e.addObserver(t,s,o);return()=>{c=!0,p()}}else{const p=e.addObserver(t);return()=>{c=!0,p()}}}async directlySetCurrentUser(e,t=!1,s=!1){const o=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||s)&&o(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(a){const c=(a==null?void 0:a.message)||String(a),h=Fl(this,"internal-error",`An internal AuthError has occurred: ${c}`);throw h.customData={originalError:a},h}if(t&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}o()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=R_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var o;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((o=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:o.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var t;if(Qt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&As(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function la(r){return Ot(r)}class Fm{constructor(e){this.auth=e,this.observer=null,this.addObserver=$0(t=>this.observer=t)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Pd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function OS(r){Pd=r}function LS(r){return Pd.loadJS(r)}function DS(){return Pd.gapiScript}function MS(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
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
 */function US(r,e){const t=Cd(r,"auth");if(t.isInitialized()){const o=t.getImmediate(),a=t.getOptions();if(Ar(a,e??{}))return o;ur(o,"already-initialized")}return t.initialize({options:e})}function FS(r,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(In);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function jS(r,e,t){const s=la(r);te(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const o=!1,a=P_(e),{host:c,port:h}=zS(e),p=h===null?"":`:${h}`,m={url:`${a}//${c}${p}/`},y=Object.freeze({host:c,port:h,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!s._canInitEmulator){te(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),te(Ar(m,s.config.emulator)&&Ar(y,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=m,s.emulatorConfig=y,s.settings.appVerificationDisabledForTesting=!0,Xs(c)?n_(`${a}//${c}${p}`):BS()}function P_(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function zS(r){const e=P_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(s);if(o){const a=o[1];return{host:a,port:jm(s.substr(a.length+1))}}else{const[a,c]=s.split(":");return{host:a,port:jm(c)}}}function jm(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function BS(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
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
 */class x_{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Cn("not implemented")}_getIdTokenResponse(e){return Cn("not implemented")}_linkToIdToken(e,t){return Cn("not implemented")}_getReauthenticationResolver(e){return Cn("not implemented")}}/**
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
 */async function gi(r,e){return g_(r,"POST","/v1/accounts:signInWithIdp",oa(r,e))}/**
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
 */const HS="http://localhost";class Lr extends x_{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Lr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):ur("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:o,...a}=t;if(!s||!o)return null;const c=new Lr(s,o);return c.idToken=a.idToken||void 0,c.accessToken=a.accessToken||void 0,c.secret=a.secret,c.nonce=a.nonce,c.pendingToken=a.pendingToken||null,c}_getIdTokenResponse(e){const t=this.buildRequest();return gi(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,gi(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,gi(e,t)}buildRequest(){const e={requestUri:HS,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=bi(t)}return e}}/**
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
 */class A_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class eo extends A_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Yn extends eo{constructor(){super("facebook.com")}static credential(e){return Lr._fromParams({providerId:Yn.PROVIDER_ID,signInMethod:Yn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Yn.credentialFromTaggedObject(e)}static credentialFromError(e){return Yn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Yn.credential(e.oauthAccessToken)}catch{return null}}}Yn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Yn.PROVIDER_ID="facebook.com";/**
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
 */class Qn extends eo{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Lr._fromParams({providerId:Qn.PROVIDER_ID,signInMethod:Qn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Qn.credentialFromTaggedObject(e)}static credentialFromError(e){return Qn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return Qn.credential(t,s)}catch{return null}}}Qn.GOOGLE_SIGN_IN_METHOD="google.com";Qn.PROVIDER_ID="google.com";/**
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
 */class Jn extends eo{constructor(){super("github.com")}static credential(e){return Lr._fromParams({providerId:Jn.PROVIDER_ID,signInMethod:Jn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Jn.credentialFromTaggedObject(e)}static credentialFromError(e){return Jn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Jn.credential(e.oauthAccessToken)}catch{return null}}}Jn.GITHUB_SIGN_IN_METHOD="github.com";Jn.PROVIDER_ID="github.com";/**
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
 */class Xn extends eo{constructor(){super("twitter.com")}static credential(e,t){return Lr._fromParams({providerId:Xn.PROVIDER_ID,signInMethod:Xn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Xn.credentialFromTaggedObject(e)}static credentialFromError(e){return Xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Xn.credential(t,s)}catch{return null}}}Xn.TWITTER_SIGN_IN_METHOD="twitter.com";Xn.PROVIDER_ID="twitter.com";/**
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
 */async function WS(r,e){return g_(r,"POST","/v1/accounts:signUp",oa(r,e))}/**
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
 */class sr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,o=!1){const a=await Bt._fromIdTokenResponse(e,s,o),c=zm(s);return new sr({user:a,providerId:c,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const o=zm(s);return new sr({user:e,providerId:o,_tokenResponse:s,operationType:t})}}function zm(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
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
 */async function VS(r){var o;if(Qt(r.app))return Promise.reject(nr(r));const e=la(r);if(await e._initializationPromise,(o=e.currentUser)!=null&&o.isAnonymous)return new sr({user:e.currentUser,providerId:null,operationType:"signIn"});const t=await WS(e,{returnSecureToken:!0}),s=await sr._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(s.user),s}/**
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
 */class Bl extends Rn{constructor(e,t,s,o){super(t.code,t.message),this.operationType=s,this.user=o,Object.setPrototypeOf(this,Bl.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,o){return new Bl(e,t,s,o)}}function b_(r,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?Bl._fromErrorAndOperation(r,a,e,s):a})}async function $S(r,e,t=!1){const s=await Ws(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return sr._forOperation(r,"link",s)}/**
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
 */async function GS(r,e,t=!1){const{auth:s}=r;if(Qt(s.app))return Promise.reject(nr(s));const o="reauthenticate";try{const a=await Ws(r,b_(s,o,e,r),t);te(a.idToken,s,"internal-error");const c=kd(a.idToken);te(c,s,"internal-error");const{sub:h}=c;return te(r.uid===h,s,"user-mismatch"),sr._forOperation(r,o,a)}catch(a){throw(a==null?void 0:a.code)==="auth/user-not-found"&&ur(s,"user-mismatch"),a}}/**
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
 */async function KS(r,e,t=!1){if(Qt(r.app))return Promise.reject(nr(r));const s="signIn",o=await b_(r,s,e),a=await sr._fromIdTokenResponse(r,s,o);return t||await r._updateCurrentUser(a.user),a}function qS(r,e,t,s){return Ot(r).onIdTokenChanged(e,t,s)}function YS(r,e,t){return Ot(r).beforeAuthStateChanged(e,t)}const Hl="__sak";/**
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
 */class O_{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Hl,"1"),this.storage.removeItem(Hl),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const QS=1e3,JS=10;class L_ extends O_{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=N_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),o=this.localCache[t];s!==o&&e(t,o,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((c,h,p)=>{this.notifyListeners(c,p)});return}const s=e.key;t?this.detachListener():this.stopPolling();const o=()=>{const c=this.storage.getItem(s);!t&&this.localCache[s]===c||this.notifyListeners(s,c)},a=this.storage.getItem(s);NS()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(o,JS):o()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const o of Array.from(s))o(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},QS)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}L_.type="LOCAL";const XS=L_;/**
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
 */class D_ extends O_{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}D_.type="SESSION";const M_=D_;/**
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
 */function ZS(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class aa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(o=>o.isListeningto(e));if(t)return t;const s=new aa(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:o,data:a}=t.data,c=this.handlersMap[o];if(!(c!=null&&c.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:o});const h=Array.from(c).map(async m=>m(t.origin,a)),p=await ZS(h);t.ports[0].postMessage({status:"done",eventId:s,eventType:o,response:p})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}aa.receivers=[];/**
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
 */function xd(r="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return r+t}/**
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
 */class eC{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let a,c;return new Promise((h,p)=>{const m=xd("",20);o.port1.start();const y=setTimeout(()=>{p(new Error("unsupported_event"))},s);c={messageChannel:o,onMessage(_){const w=_;if(w.data.eventId===m)switch(w.data.status){case"ack":clearTimeout(y),a=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),h(w.data.response);break;default:clearTimeout(y),clearTimeout(a),p(new Error("invalid_response"));break}}},this.handlers.add(c),o.port1.addEventListener("message",c.onMessage),this.target.postMessage({eventType:e,eventId:m,data:t},[o.port2])}).finally(()=>{c&&this.removeMessageHandler(c)})}}/**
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
 */function dn(){return window}function tC(r){dn().location.href=r}/**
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
 */function U_(){return typeof dn().WorkerGlobalScope<"u"&&typeof dn().importScripts=="function"}async function nC(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function rC(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)==null?void 0:r.controller)||null}function iC(){return U_()?self:null}/**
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
 */const F_="firebaseLocalStorageDb",sC=1,Ei="firebaseLocalStorage",Wl="fbase_key",Bm="firebase:auth:idb",oC=800,lC=3,Hm=800,to=2500,_i="DB_TIMEOUT";class no{constructor(e){this.request=e}toPromise(e=to){return new Promise((t,s)=>{let o=!1;const a=setTimeout(()=>{var c;if(!o){o=!0;try{(c=this.request.transaction)==null||c.abort()}catch{}s(new Error(_i))}},e);this.request.addEventListener("success",()=>{o||(o=!0,clearTimeout(a),t(this.request.result))}),this.request.addEventListener("error",()=>{o||(o=!0,clearTimeout(a),s(this.request.error))})})}}function ua(r,e){return r.transaction([Ei],e?"readwrite":"readonly").objectStore(Ei)}function aC(){const r=indexedDB.deleteDatabase(F_);return new no(r).toPromise()}function j_(){const r=indexedDB.open(F_,sC);return new Promise((e,t)=>{let s=!1;const o=setTimeout(()=>{s||(s=!0,t(new Error(_i)))},to);r.addEventListener("error",()=>{s||(s=!0,clearTimeout(o),t(r.error))}),r.addEventListener("upgradeneeded",()=>{const a=r.result;try{a.createObjectStore(Ei,{keyPath:Wl})}catch(c){s||(s=!0,clearTimeout(o),t(c))}}),r.addEventListener("success",async()=>{const a=r.result;if(s){a.close();return}if(clearTimeout(o),a.objectStoreNames.contains(Ei))s=!0,e(a);else{a.close();try{await aC();const c=await j_();s=!0,e(c)}catch(c){s||(s=!0,t(c))}}})})}async function uC(r,e,t,s=to){const o=ua(r,!0).put({[Wl]:e,value:t});return new no(o).toPromise(s)}async function cC(r,e){const t=ua(r,!1).get(e),s=await new no(t).toPromise();return s===void 0?null:s.value}function dC(r,e,t=to){const s=ua(r,!0).delete(e);return new no(s).toPromise(t)}function hC(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Wm(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function xc(r,e,t,s=to){const o=r.transaction([Ei],"readwrite"),a=o.objectStore(Ei);return new Promise((c,h)=>{let p=!1,m=!1,y={changed:!0,skipped:!1,existingValue:null};const _=setTimeout(()=>{if(!p){p=!0;try{o.abort()}catch{}h(new Error(_i))}},s),w=P=>{p||(p=!0,clearTimeout(_),c(P))},N=P=>{p||(p=!0,clearTimeout(_),h(P))};try{o.addEventListener("complete",()=>{m&&w(y)}),o.addEventListener("error",()=>N(o.error??new Error("IndexedDB transaction error"))),o.addEventListener("abort",()=>N(hC(o)));const P=a.get(e);P.addEventListener("error",()=>N(P.error)),P.addEventListener("success",()=>{if(!p)try{const A=P.result,U=(A==null?void 0:A.value)??null,{request:z,changed:$}=t(a,A);if(!z){y={changed:!1,skipped:!0,existingValue:U},m=!0;return}y={changed:$,skipped:!1,existingValue:U},z.addEventListener("error",()=>N(z.error)),z.addEventListener("success",()=>{m=!0})}catch(A){try{o.abort()}catch{}N(A)}})}catch(P){N(P)}})}class z_{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=j_();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let s=0;for(;;){if(!t())return;let o,a=null;try{const c=this._openDb();return a=this.dbPromise,o=await c,t()?await e(o):void 0}catch(c){if(o)o.close(),a&&this.dbPromise===a&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===a){const p=this.dbPromise;this.dbPromise=null;try{(await p).close()}catch{}}if(c instanceof Error&&c.message===_i||!t()||s++>lC)throw c}}}async initializeServiceWorkerMessaging(){return U_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=aa._getInstance(iC()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,s;if(this.activeServiceWorker=await nC(),!this.activeServiceWorker)return;this.sender=new eC(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||rC()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await uC(e,Hl,"1",Hm),await dC(e,Hl,Hm)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===_i}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{const o=await this._withRetries(a=>xc(a,e,(c,h)=>({changed:Wm(h,t),request:c.put({[Wl]:e,value:t})})));return this.localCache[e]=t,o})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,s){const o=await this._withPendingWrite(async()=>{const a=await this._withRetries(c=>xc(c,e,(h,p)=>{const m=(p==null?void 0:p.value)??null;return s(m)?{changed:Wm(p,t),request:h.put({[Wl]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=a.skipped?a.existingValue:t,a});return o.skipped?{persisted:!1,existingValue:o.existingValue}:(o.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const t=await this._withRetries(s=>cC(s,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===_i&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(o=>xc(o,e,(a,c)=>({changed:c!==void 0,request:a.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const t=await this._withRetries(a=>{const c=ua(a,!1).getAll();return new no(c).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],o=new Set;if(t.length!==0)for(const{fbase_key:a,value:c}of t)o.add(a),JSON.stringify(this.localCache[a])!==JSON.stringify(c)&&(this.notifyListeners(a,c),s.push(a));for(const a of Object.keys(this.localCache))this.localCache[a]&&!o.has(a)&&(this.notifyListeners(a,null),s.push(a));return s}catch(t){return!this.isClosing&&e===this.pollGeneration&&As(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const o of Array.from(s))o(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(Bm);return e.onmessage=t=>{var o;const s=(o=t.data)==null?void 0:o.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const t=new BroadcastChannel(Bm);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},oC)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}z_.type="LOCAL";const fC=z_;new Zs(3e4,6e4);/**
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
 */function pC(r,e){return e?In(e):(te(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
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
 */class Ad extends x_{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return gi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return gi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return gi(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function mC(r){return KS(r.auth,new Ad(r),r.bypassAuthState)}function gC(r){const{auth:e,user:t}=r;return te(t,e,"internal-error"),GS(t,new Ad(r),r.bypassAuthState)}async function _C(r){const{auth:e,user:t}=r;return te(t,e,"internal-error"),$S(t,new Ad(r),r.bypassAuthState)}/**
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
 */class B_{constructor(e,t,s,o,a=!1){this.auth=e,this.resolver=s,this.user=o,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:t,sessionId:s,postBody:o,tenantId:a,error:c,type:h}=e;if(c){this.reject(c);return}const p={auth:this.auth,requestUri:t,sessionId:s,tenantId:a||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let m;try{m=await this.getIdpTask(h)(p)}catch(y){this.reject(y);return}this.resolve(m)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return mC;case"linkViaPopup":case"linkViaRedirect":return _C;case"reauthViaPopup":case"reauthViaRedirect":return gC;default:ur(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const yC=new Zs(2e3,1e4);class Tr extends B_{constructor(e,t,s,o,a){super(e,t,o,a),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,Tr.currentPopupAction&&Tr.currentPopupAction.cancel(),Tr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){Or(this.filter.length===1,"Popup operations only handle one event");const e=xd();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(en(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(en(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,Tr.currentPopupAction===this&&(Tr.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var t,s;if(!this.pollStopped){if((s=(t=this.authWindow)==null?void 0:t.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(en(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,yC.get())}};e()}}Tr.currentPopupAction=null;/**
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
 */const vC="pendingRedirect",xl=new Map;class wC extends B_{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=xl.get(this.auth._key());if(!e){try{const s=await EC(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}xl.set(this.auth._key(),e)}return this.bypassAuthState||xl.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function EC(r,e){const t=IC(e),s=CC(r);if(!await s._isAvailable())return!1;const o=await s._get(t)==="true";return await s._remove(t),o}function SC(r,e){xl.set(r._key(),e)}function CC(r){return In(r._redirectPersistence)}function IC(r){return Pl(vC,r.config.apiKey,r.name)}async function TC(r,e,t=!1){if(Qt(r.app))return Promise.reject(nr(r));const s=la(r),o=pC(s,e),c=await new wC(s,o,t).execute();return c&&!t&&(delete c.user._redirectEventId,await s._persistUserIfCurrent(c.user),await s._setRedirectUser(null,e)),c}/**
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
 */const kC=600*1e3;class NC{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!RC(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!H_(e)){const o=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";t.onError(en(this.auth,o))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=kC&&this.cachedEventUids.clear(),this.cachedEventUids.has(Vm(e))}saveEventToCache(e){this.cachedEventUids.add(Vm(e)),this.lastProcessedEventTime=Date.now()}}function Vm(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function H_({type:r,error:e}){return r==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function RC(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return H_(r);default:return!1}}/**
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
 */async function PC(r,e={}){return Li(r,"GET","/v1/projects",e)}/**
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
 */const xC=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,AC=/^https?/;async function bC(r){if(r.config.emulator)return;const{authorizedDomains:e}=await PC(r);for(const t of e)try{if(OC(t))return}catch{}ur(r,"unauthorized-domain")}function OC(r){const e=Qc(),{protocol:t,hostname:s}=new URL(e);if(r.startsWith("chrome-extension://")){const c=new URL(r);return c.hostname===""&&s===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&c.hostname===s}if(!AC.test(t))return!1;if(xC.test(r))return s===r;const o=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(s)}/**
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
 */const LC=new Zs(3e4,6e4);function $m(){const r=dn().___jsl;if(r!=null&&r.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function DC(r){return new Promise((e,t)=>{var o,a,c;function s(){$m(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{$m(),t(en(r,"network-request-failed"))},timeout:LC.get()})}if((a=(o=dn().gapi)==null?void 0:o.iframes)!=null&&a.Iframe)e(gapi.iframes.getContext());else if((c=dn().gapi)!=null&&c.load)s();else{const h=MS("iframefcb");return dn()[h]=()=>{gapi.load?s():t(en(r,"network-request-failed"))},LS(`${DS()}?onload=${h}`).catch(p=>t(p))}}).catch(e=>{throw Al=null,e})}let Al=null;function MC(r){return Al=Al||DC(r),Al}/**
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
 */const UC=new Zs(5e3,15e3),FC="__/auth/iframe",jC="emulator/auth/iframe",zC={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},BC=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function HC(r){const e=r.config;te(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?Td(e,jC):`https://${r.config.authDomain}/${FC}`,s={apiKey:e.apiKey,appName:r.name,v:Oi},o=BC.get(r.config.apiHost);o&&(s.eid=o);const a=r._getFrameworks();return a.length&&(s.fw=a.join(",")),`${t}?${bi(s).slice(1)}`}async function WC(r){const e=await MC(r),t=dn().gapi;return te(t,r,"internal-error"),e.open({where:document.body,url:HC(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:zC,dontclear:!0},s=>new Promise(async(o,a)=>{await s.restyle({setHideOnLeave:!1});const c=en(r,"network-request-failed"),h=dn().setTimeout(()=>{a(c)},UC.get());function p(){dn().clearTimeout(h),o(s)}s.ping(p).then(p,()=>{a(c)})}))}/**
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
 */const VC={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},$C=500,GC=600,KC="_blank",qC="http://localhost";class Gm{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function YC(r,e,t,s=$C,o=GC){const a=Math.max((window.screen.availHeight-o)/2,0).toString(),c=Math.max((window.screen.availWidth-s)/2,0).toString();let h="";const p={...VC,width:s.toString(),height:o.toString(),top:a,left:c},m=_t().toLowerCase();t&&(h=S_(m)?KC:t),w_(m)&&(e=e||qC,p.scrollbars="yes");const y=Object.entries(p).reduce((w,[N,P])=>`${w}${N}=${P},`,"");if(kS(m)&&h!=="_self")return QC(e||"",h),new Gm(null);const _=window.open(e||"",h,y);te(_,r,"popup-blocked");try{_.focus()}catch{}return new Gm(_)}function QC(r,e){const t=document.createElement("a");t.href=r,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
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
 */const JC="__/auth/handler",XC="emulator/auth/handler",ZC=encodeURIComponent("fac");async function Km(r,e,t,s,o,a){te(r.config.authDomain,r,"auth-domain-config-required"),te(r.config.apiKey,r,"invalid-api-key");const c={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:s,v:Oi,eventId:o};if(e instanceof A_){e.setDefaultLanguage(r.languageCode),c.providerId=e.providerId||"",Wc(e.getCustomParameters())||(c.customParameters=JSON.stringify(e.getCustomParameters()));for(const[y,_]of Object.entries({}))c[y]=_}if(e instanceof eo){const y=e.getScopes().filter(_=>_!=="");y.length>0&&(c.scopes=y.join(","))}r.tenantId&&(c.tid=r.tenantId);const h=c;for(const y of Object.keys(h))h[y]===void 0&&delete h[y];const p=await r._getAppCheckToken(),m=p?`#${ZC}=${encodeURIComponent(p)}`:"";return`${eI(r)}?${bi(h).slice(1)}${m}`}function eI({config:r}){return r.emulator?Td(r,XC):`https://${r.authDomain}/${JC}`}/**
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
 */const Ac="webStorageSupport";class tI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=M_,this._completeRedirectFn=TC,this._overrideRedirectResult=SC}async _openPopup(e,t,s,o){var c;Or((c=this.eventManagers[e._key()])==null?void 0:c.manager,"_initialize() not called before _openPopup()");const a=await Km(e,t,s,Qc(),o);return YC(e,a,xd())}async _openRedirect(e,t,s,o){await this._originValidation(e);const a=await Km(e,t,s,Qc(),o);return tC(a),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:o,promise:a}=this.eventManagers[t];return o?Promise.resolve(o):(Or(a,"If manager is not set, promise should be"),a)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await WC(e),s=new NC(e);return t.register("authEvent",o=>(te(o==null?void 0:o.authEvent,e,"invalid-auth-event"),{status:s.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ac,{type:Ac},o=>{var c;const a=(c=o==null?void 0:o[0])==null?void 0:c[Ac];a!==void 0&&t(!!a),ur(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=bC(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return N_()||E_()||Rd()}}const nI=tI;var qm="@firebase/auth",Ym="1.13.13";/**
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
 */class rI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function iI(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function sI(r){wi(new br("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),o=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:c,authDomain:h}=s.options;te(c&&!c.includes(":"),"invalid-api-key",{appName:s.name});const p={apiKey:c,authDomain:h,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:R_(r)},m=new bS(s,o,a,p);return FS(m,t),m},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),wi(new br("auth-internal",e=>{const t=la(e.getProvider("auth").getImmediate());return(s=>new rI(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),tr(qm,Ym,iI(r)),tr(qm,Ym,"esm2020")}/**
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
 */function oI(){var r;return((r=document.getElementsByTagName("head"))==null?void 0:r[0])??document}function lI(r){return new Promise((e,t)=>{const s=document.createElement("script");try{lS(s,r)}catch(o){t(o);return}s.onload=e,s.onerror=o=>{const a=en("internal-error");a.customData=o,t(a)},s.type="text/javascript",s.charset="UTF-8",oI().appendChild(s)})}/**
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
 */const aI=300,uI=Zg("authIdTokenMaxAge")||aI;let Qm=null;const cI=r=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>uI)return;const o=t==null?void 0:t.token;Qm!==o&&(Qm=o,await fetch(r,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function dI(r=o_()){const e=Cd(r,"auth");if(e.isInitialized())return e.getImmediate();const t=US(r,{popupRedirectResolver:nI,persistence:[fC,XS,M_]}),s=Zg("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const a=new URL(s,location.origin);if(location.origin===a.origin){const c=cI(a.toString());YS(t,c,()=>c(t.currentUser)),qS(t,h=>c(h))}}const o=Jg("auth");return o&&jS(t,`http://${o}`),t}OS({loadJS:lI,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});sI("Browser");var Jm={};const Xm="@firebase/database",Zm="1.1.8";/**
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
 */let W_="";function hI(r){W_=r}/**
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
 */class fI{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Xe(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:zs(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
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
 */class pI{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return sn(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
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
 */const V_=function(r){try{if(typeof window<"u"&&typeof window[r]<"u"){const e=window[r];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new fI(e)}}catch{}return new pI},kr=V_("localStorage"),mI=V_("sessionStorage");/**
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
 */const yi=new Ed("@firebase/database"),$_=(function(){let r=1;return function(){return r++}})(),G_=function(r){const e=q0(r),t=new V0;t.update(e);const s=t.digest();return yd.encodeByteArray(s)},ro=function(...r){let e="";for(let t=0;t<r.length;t++){const s=r[t];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=ro.apply(null,s):typeof s=="object"?e+=Xe(s):e+=s,e+=" "}return e};let Os=null,eg=!0;const gI=function(r,e){j(!0,"Can't turn on custom loggers persistently."),yi.logLevel=ke.VERBOSE,Os=yi.log.bind(yi)},ot=function(...r){if(eg===!0&&(eg=!1,Os===null&&mI.get("logging_enabled")===!0&&gI()),Os){const e=ro.apply(null,r);Os(e)}},io=function(r){return function(...e){ot(r,...e)}},Xc=function(...r){const e="FIREBASE INTERNAL ERROR: "+ro(...r);yi.error(e)},Nn=function(...r){const e=`FIREBASE FATAL ERROR: ${ro(...r)}`;throw yi.error(e),new Error(e)},gt=function(...r){const e="FIREBASE WARNING: "+ro(...r);yi.warn(e)},_I=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&gt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},bd=function(r){return typeof r=="number"&&(r!==r||r===Number.POSITIVE_INFINITY||r===Number.NEGATIVE_INFINITY)},yI=function(r){if(document.readyState==="complete")r();else{let e=!1;const t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,r())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},Si="[MIN_NAME]",Dr="[MAX_NAME]",Fr=function(r,e){if(r===e)return 0;if(r===Si||e===Dr)return-1;if(e===Si||r===Dr)return 1;{const t=tg(r),s=tg(e);return t!==null?s!==null?t-s===0?r.length-e.length:t-s:-1:s!==null?1:r<e?-1:1}},vI=function(r,e){return r===e?0:r<e?-1:1},ks=function(r,e){if(e&&r in e)return e[r];throw new Error("Missing required key ("+r+") in object: "+Xe(e))},Od=function(r){if(typeof r!="object"||r===null)return Xe(r);const e=[];for(const s in r)e.push(s);e.sort();let t="{";for(let s=0;s<e.length;s++)s!==0&&(t+=","),t+=Xe(e[s]),t+=":",t+=Od(r[e[s]]);return t+="}",t},K_=function(r,e){const t=r.length;if(t<=e)return[r];const s=[];for(let o=0;o<t;o+=e)o+e>t?s.push(r.substring(o,t)):s.push(r.substring(o,o+e));return s};function lt(r,e){for(const t in r)r.hasOwnProperty(t)&&e(t,r[t])}const q_=function(r){j(!bd(r),"Invalid JSON number");const e=11,t=52,s=(1<<e-1)-1;let o,a,c,h,p;r===0?(a=0,c=0,o=1/r===-1/0?1:0):(o=r<0,r=Math.abs(r),r>=Math.pow(2,1-s)?(h=Math.min(Math.floor(Math.log(r)/Math.LN2),s),a=h+s,c=Math.round(r*Math.pow(2,t-h)-Math.pow(2,t))):(a=0,c=Math.round(r/Math.pow(2,1-s-t))));const m=[];for(p=t;p;p-=1)m.push(c%2?1:0),c=Math.floor(c/2);for(p=e;p;p-=1)m.push(a%2?1:0),a=Math.floor(a/2);m.push(o?1:0),m.reverse();const y=m.join("");let _="";for(p=0;p<64;p+=8){let w=parseInt(y.substr(p,8),2).toString(16);w.length===1&&(w="0"+w),_=_+w}return _.toLowerCase()},wI=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},EI=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},SI=new RegExp("^-?(0*)\\d{1,10}$"),CI=-2147483648,II=2147483647,tg=function(r){if(SI.test(r)){const e=Number(r);if(e>=CI&&e<=II)return e}return null},Di=function(r){try{r()}catch(e){setTimeout(()=>{const t=e.stack||"";throw gt("Exception was thrown by user callback.",t),e},Math.floor(0))}},TI=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Ls=function(r,e){const t=setTimeout(r,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};/**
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
 */class kI{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,Qt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t==null?void 0:t.getImmediate({optional:!0}),this.appCheck||t==null||t.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){var t;(t=this.appCheckProvider)==null||t.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){gt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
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
 */class NI{constructor(e,t,s){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(o=>this.auth_=o)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(ot("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',gt(e)}}class bl{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}bl.OWNER="owner";/**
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
 */const Ld="5",Y_="v",Q_="s",J_="r",X_="f",Z_=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,ey="ls",ty="p",Zc="ac",ny="websocket",ry="long_polling";/**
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
 */class iy{constructor(e,t,s,o,a=!1,c="",h=!1,p=!1,m=null){this.secure=t,this.namespace=s,this.webSocketOnly=o,this.nodeAdmin=a,this.persistenceKey=c,this.includeNamespaceInQueryParams=h,this.isUsingEmulator=p,this.emulatorOptions=m,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=kr.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&kr.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}}function RI(r){return r.host!==r.internalHost||r.isCustomHost()||r.includeNamespaceInQueryParams}function sy(r,e,t){j(typeof e=="string","typeof type must == string"),j(typeof t=="object","typeof params must == object");let s;if(e===ny)s=(r.secure?"wss://":"ws://")+r.internalHost+"/.ws?";else if(e===ry)s=(r.secure?"https://":"http://")+r.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);RI(r)&&(t.ns=r.namespace);const o=[];return lt(t,(a,c)=>{o.push(a+"="+c)}),s+o.join("&")}/**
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
 */class PI{constructor(){this.counters_={}}incrementCounter(e,t=1){sn(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return S0(this.counters_)}}/**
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
 */const bc={},Oc={};function Dd(r){const e=r.toString();return bc[e]||(bc[e]=new PI),bc[e]}function xI(r,e){const t=r.toString();return Oc[t]||(Oc[t]=e()),Oc[t]}/**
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
 */class AI{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let o=0;o<s.length;++o)s[o]&&Di(()=>{this.onMessage_(s[o])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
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
 */const ng="start",bI="close",OI="pLPCommand",LI="pRTLPCB",oy="id",ly="pw",ay="ser",DI="cb",MI="seg",UI="ts",FI="d",jI="dframe",uy=1870,cy=30,zI=uy-cy,BI=25e3,HI=3e4;class pi{constructor(e,t,s,o,a,c,h){this.connId=e,this.repoInfo=t,this.applicationId=s,this.appCheckToken=o,this.authToken=a,this.transportSessionId=c,this.lastSessionId=h,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=io(e),this.stats_=Dd(t),this.urlFn=p=>(this.appCheckToken&&(p[Zc]=this.appCheckToken),sy(t,ry,p))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new AI(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(HI)),yI(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Md((...a)=>{const[c,h,p,m,y]=a;if(this.incrementIncomingBytes_(a),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,c===ng)this.id=h,this.password=p;else if(c===bI)h?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(h,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+c)},(...a)=>{const[c,h]=a;this.incrementIncomingBytes_(a),this.myPacketOrderer.handleResponse(c,h)},()=>{this.onClosed_()},this.urlFn);const s={};s[ng]="t",s[ay]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[DI]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Y_]=Ld,this.transportSessionId&&(s[Q_]=this.transportSessionId),this.lastSessionId&&(s[ey]=this.lastSessionId),this.applicationId&&(s[ty]=this.applicationId),this.appCheckToken&&(s[Zc]=this.appCheckToken),typeof location<"u"&&location.hostname&&Z_.test(location.hostname)&&(s[J_]=X_);const o=this.urlFn(s);this.log_("Connecting via long-poll to "+o),this.scriptTagHolder.addTag(o,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){pi.forceAllow_=!0}static forceDisallow(){pi.forceDisallow_=!0}static isAvailable(){return pi.forceAllow_?!0:!pi.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!wI()&&!EI()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const t=Xe(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=Yg(t),o=K_(s,zI);for(let a=0;a<o.length;a++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,o.length,o[a]),this.curSegmentNum++}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const s={};s[jI]="t",s[oy]=e,s[ly]=t,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=Xe(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}}class Md{constructor(e,t,s,o){this.onDisconnect=s,this.urlFn=o,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=$_(),window[OI+this.uniqueCallbackIdentifier]=e,window[LI+this.uniqueCallbackIdentifier]=t,this.myIFrame=Md.createIFrame_();let a="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(a='<script>document.domain="'+document.domain+'";<\/script>');const c="<html><body>"+a+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(c),this.myIFrame.doc.close()}catch(h){ot("frame writing exception"),h.stack&&ot(h.stack),ot(h)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||ot("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[oy]=this.myID,e[ly]=this.myPW,e[ay]=this.currentSerial;let t=this.urlFn(e),s="",o=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+cy+s.length<=uy;){const c=this.pendingSegs.shift();s=s+"&"+MI+o+"="+c.seg+"&"+UI+o+"="+c.ts+"&"+FI+o+"="+c.d,o++}return t=t+s,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,s){this.pendingSegs.push({seg:e,ts:t,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const s=()=>{this.outstandingRequests.delete(t),this.newRequest_()},o=setTimeout(s,Math.floor(BI)),a=()=>{clearTimeout(o),s()};this.addTag(e,a)}addTag(e,t){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const o=s.readyState;(!o||o==="loaded"||o==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),t())},s.onerror=()=>{ot("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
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
 */const WI=16384,VI=45e3;let Vl=null;typeof MozWebSocket<"u"?Vl=MozWebSocket:typeof WebSocket<"u"&&(Vl=WebSocket);class Jt{constructor(e,t,s,o,a,c,h){this.connId=e,this.applicationId=s,this.appCheckToken=o,this.authToken=a,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=io(this.connId),this.stats_=Dd(t),this.connURL=Jt.connectionURL_(t,c,h,o,s),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,s,o,a){const c={};return c[Y_]=Ld,typeof location<"u"&&location.hostname&&Z_.test(location.hostname)&&(c[J_]=X_),t&&(c[Q_]=t),s&&(c[ey]=s),o&&(c[Zc]=o),a&&(c[ty]=a),sy(e,ny,c)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,kr.set("previous_websocket_failure",!0);try{let s;U0(),this.mySock=new Vl(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const o=s.message||s.data;o&&this.log_(o),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const o=s.message||s.data;o&&this.log_(o),this.onClosed_()}}start(){}static forceDisallow(){Jt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(t);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Vl!==null&&!Jt.forceDisallow_}static previouslyFailed(){return kr.isInMemoryStorage||kr.get("previous_websocket_failure")===!0}markConnectionHealthy(){kr.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const t=this.frames.join("");this.frames=null;const s=zs(t);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(j(this.frames===null,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{const s=this.extractFrameCount_(t);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const t=Xe(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=K_(t,WI);s.length>1&&this.sendString_(String(s.length));for(let o=0;o<s.length;o++)this.sendString_(s[o])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(VI))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Jt.responsesRequiredToBeHealthy=2;Jt.healthyTimeout=3e4;/**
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
 */class Vs{static get ALL_TRANSPORTS(){return[pi,Jt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=Jt&&Jt.isAvailable();let s=t&&!Jt.previouslyFailed();if(e.webSocketOnly&&(t||gt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Jt];else{const o=this.transports_=[];for(const a of Vs.ALL_TRANSPORTS)a&&a.isAvailable()&&o.push(a);Vs.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Vs.globalTransportInitialized_=!1;/**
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
 */const $I=6e4,GI=5e3,KI=10*1024,qI=100*1024,Lc="t",rg="d",YI="s",ig="r",QI="e",sg="o",og="a",lg="n",ag="p",JI="h";class XI{constructor(e,t,s,o,a,c,h,p,m,y){this.id=e,this.repoInfo_=t,this.applicationId_=s,this.appCheckToken_=o,this.authToken_=a,this.onMessage_=c,this.onReady_=h,this.onDisconnect_=p,this.onKill_=m,this.lastSessionId=y,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=io("c:"+this.id+":"),this.transportManager_=new Vs(t),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,s)},Math.floor(0));const o=e.healthyTimeout||0;o>0&&(this.healthyTimeout_=Ls(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>qI?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>KI?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(o)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Lc in e){const t=e[Lc];t===og?this.upgradeIfSecondaryHealthy_():t===ig?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===sg&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=ks("t",e),s=ks("d",e);if(t==="c")this.onSecondaryControl_(s);else if(t==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:ag,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:og,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:lg,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=ks("t",e),s=ks("d",e);t==="c"?this.onControl_(s):t==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=ks(Lc,e);if(rg in e){const s=e[rg];if(t===JI){const o={...s};this.repoInfo_.isUsingEmulator&&(o.h=this.repoInfo_.host),this.onHandshake_(o)}else if(t===lg){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let o=0;o<this.pendingDataMessages.length;++o)this.onDataMessage_(this.pendingDataMessages[o]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===YI?this.onConnectionShutdown_(s):t===ig?this.onReset_(s):t===QI?Xc("Server Error: "+s):t===sg?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Xc("Unknown control packet command: "+t)}}onHandshake_(e){const t=e.ts,s=e.v,o=e.h;this.sessionId=e.s,this.repoInfo_.host=o,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),Ld!==s&&gt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,s),Ls(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor($I))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Ls(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(GI))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:ag,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(kr.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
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
 */class dy{put(e,t,s,o){}merge(e,t,s,o){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,s){}onDisconnectMerge(e,t,s){}onDisconnectCancel(e,t){}reportStats(e){}}/**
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
 */class hy{constructor(e){this.allowedEvents_=e,this.listeners_={},j(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let o=0;o<s.length;o++)s[o].callback.apply(s[o].context,t)}}on(e,t,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:s});const o=this.getInitialEvent(e);o&&t.apply(s,o)}off(e,t,s){this.validateEventType_(e);const o=this.listeners_[e]||[];for(let a=0;a<o.length;a++)if(o[a].callback===t&&(!s||s===o[a].context)){o.splice(a,1);return}}validateEventType_(e){j(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}}/**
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
 */class $l extends hy{static getInstance(){return new $l}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!wd()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return j(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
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
 */const ug=32,cg=768;class Ne{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let s=0;for(let o=0;o<this.pieces_.length;o++)this.pieces_[o].length>0&&(this.pieces_[s]=this.pieces_[o],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}}function Se(){return new Ne("")}function de(r){return r.pieceNum_>=r.pieces_.length?null:r.pieces_[r.pieceNum_]}function or(r){return r.pieces_.length-r.pieceNum_}function Ae(r){let e=r.pieceNum_;return e<r.pieces_.length&&e++,new Ne(r.pieces_,e)}function Ud(r){return r.pieceNum_<r.pieces_.length?r.pieces_[r.pieces_.length-1]:null}function ZI(r){let e="";for(let t=r.pieceNum_;t<r.pieces_.length;t++)r.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(r.pieces_[t])));return e||"/"}function $s(r,e=0){return r.pieces_.slice(r.pieceNum_+e)}function fy(r){if(r.pieceNum_>=r.pieces_.length)return null;const e=[];for(let t=r.pieceNum_;t<r.pieces_.length-1;t++)e.push(r.pieces_[t]);return new Ne(e,0)}function $e(r,e){const t=[];for(let s=r.pieceNum_;s<r.pieces_.length;s++)t.push(r.pieces_[s]);if(e instanceof Ne)for(let s=e.pieceNum_;s<e.pieces_.length;s++)t.push(e.pieces_[s]);else{const s=e.split("/");for(let o=0;o<s.length;o++)s[o].length>0&&t.push(s[o])}return new Ne(t,0)}function me(r){return r.pieceNum_>=r.pieces_.length}function mt(r,e){const t=de(r),s=de(e);if(t===null)return e;if(t===s)return mt(Ae(r),Ae(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+r+")")}function eT(r,e){const t=$s(r,0),s=$s(e,0);for(let o=0;o<t.length&&o<s.length;o++){const a=Fr(t[o],s[o]);if(a!==0)return a}return t.length===s.length?0:t.length<s.length?-1:1}function Fd(r,e){if(or(r)!==or(e))return!1;for(let t=r.pieceNum_,s=e.pieceNum_;t<=r.pieces_.length;t++,s++)if(r.pieces_[t]!==e.pieces_[s])return!1;return!0}function Ht(r,e){let t=r.pieceNum_,s=e.pieceNum_;if(or(r)>or(e))return!1;for(;t<r.pieces_.length;){if(r.pieces_[t]!==e.pieces_[s])return!1;++t,++s}return!0}class tT{constructor(e,t){this.errorPrefix_=t,this.parts_=$s(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=sa(this.parts_[s]);py(this)}}function nT(r,e){r.parts_.length>0&&(r.byteLength_+=1),r.parts_.push(e),r.byteLength_+=sa(e),py(r)}function rT(r){const e=r.parts_.pop();r.byteLength_-=sa(e),r.parts_.length>0&&(r.byteLength_-=1)}function py(r){if(r.byteLength_>cg)throw new Error(r.errorPrefix_+"has a key path longer than "+cg+" bytes ("+r.byteLength_+").");if(r.parts_.length>ug)throw new Error(r.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+ug+") or object contains a cycle "+Ir(r))}function Ir(r){return r.parts_.length===0?"":"in property '"+r.parts_.join(".")+"'"}/**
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
 */class jd extends hy{static getInstance(){return new jd}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return j(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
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
 */const Ns=1e3,iT=300*1e3,dg=30*1e3,sT=1.3,oT=3e4,lT="server_kill",hg=3;class kn extends dy{constructor(e,t,s,o,a,c,h,p){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=s,this.onConnectStatus_=o,this.onServerInfoUpdate_=a,this.authTokenProvider_=c,this.appCheckTokenProvider_=h,this.authOverride_=p,this.id=kn.nextPersistentConnectionId_++,this.log_=io("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Ns,this.maxReconnectDelay_=iT,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,p)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");jd.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&$l.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,s){const o=++this.requestNumber_,a={r:o,a:e,b:t};this.log_(Xe(a)),j(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(a),s&&(this.requestCBHash_[o]=s)}get(e){this.initConnection_();const t=new Ai,o={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:c=>{const h=c.d;c.s==="ok"?t.resolve(h):t.reject(h)}};this.outstandingGets_.push(o),this.outstandingGetCount_++;const a=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(a),t.promise}listen(e,t,s,o){this.initConnection_();const a=e._queryIdentifier,c=e._path.toString();this.log_("Listen called for "+c+" "+a),this.listens.has(c)||this.listens.set(c,new Map),j(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),j(!this.listens.get(c).has(a),"listen() called twice for same path/queryId.");const h={onComplete:o,hashFn:t,query:e,tag:s};this.listens.get(c).set(a,h),this.connected_&&this.sendListen_(h)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(s)})}sendListen_(e){const t=e.query,s=t._path.toString(),o=t._queryIdentifier;this.log_("Listen on "+s+" for "+o);const a={p:s},c="q";e.tag&&(a.q=t._queryObject,a.t=e.tag),a.h=e.hashFn(),this.sendRequest(c,a,h=>{const p=h.d,m=h.s;kn.warnOnListenWarnings_(p,t),(this.listens.get(s)&&this.listens.get(s).get(o))===e&&(this.log_("listen response",h),m!=="ok"&&this.removeListen_(s,o),e.onComplete&&e.onComplete(m,p))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&sn(e,"w")){const s=xr(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const o='".indexOn": "'+t._queryParams.getIndex().toString()+'"',a=t._path.toString();gt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${o} at ${a} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||W0(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=dg)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=H0(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(t,s,o=>{const a=o.s,c=o.d||"error";this.authToken_===e&&(a==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(a,c))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const t=e.s,s=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,s)})}unlisten(e,t){const s=e._path.toString(),o=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+o),j(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,o)&&this.connected_&&this.sendUnlisten_(s,o,e._queryObject,t)}sendUnlisten_(e,t,s,o){this.log_("Unlisten on "+e+" for "+t);const a={p:e},c="n";o&&(a.q=s,a.t=o),this.sendRequest(c,a)}onDisconnectPut(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:s})}onDisconnectMerge(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:s})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,s,o){const a={p:t,d:s};this.log_("onDisconnect "+e,a),this.sendRequest(e,a,c=>{o&&setTimeout(()=>{o(c.s,c.d)},Math.floor(0))})}put(e,t,s,o){this.putInternal("p",e,t,s,o)}merge(e,t,s,o){this.putInternal("m",e,t,s,o)}putInternal(e,t,s,o,a){this.initConnection_();const c={p:t,d:s};a!==void 0&&(c.h=a),this.outstandingPuts_.push({action:e,request:c,onComplete:o}),this.outstandingPutCount_++;const h=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(h):this.log_("Buffering put: "+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,o=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,s,a=>{this.log_(t+" response",a),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),o&&o(a.s,a.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,s=>{if(s.s!=="ok"){const a=s.d;this.log_("reportStats","Error sending stats: "+a)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Xe(e));const t=e.r,s=this.requestCBHash_[t];s&&(delete this.requestCBHash_[t],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):Xc("Unrecognized action received from server: "+Xe(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){j(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Ns,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Ns,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>oT&&(this.reconnectDelay_=Ns),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*sT)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),o=this.id+":"+kn.nextConnectionId_++,a=this.lastSessionId;let c=!1,h=null;const p=function(){h?h.close():(c=!0,s())},m=function(_){j(h,"sendRequest call when we're not connected not allowed."),h.sendRequest(_)};this.realtime_={close:p,sendRequest:m};const y=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[_,w]=await Promise.all([this.authTokenProvider_.getToken(y),this.appCheckTokenProvider_.getToken(y)]);c?ot("getToken() completed but was canceled"):(ot("getToken() completed. Creating connection."),this.authToken_=_&&_.accessToken,this.appCheckToken_=w&&w.token,h=new XI(o,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,s,N=>{gt(N+" ("+this.repoInfo_.toString()+")"),this.interrupt(lT)},a))}catch(_){this.log_("Failed to get token: "+_),c||(this.repoInfo_.nodeAdmin&&gt(_),p())}}}interrupt(e){ot("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){ot("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Wc(this.interruptReasons_)&&(this.reconnectDelay_=Ns,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let s;t?s=t.map(a=>Od(a)).join("$"):s="default";const o=this.removeListen_(e,s);o&&o.onComplete&&o.onComplete("permission_denied")}removeListen_(e,t){const s=new Ne(e).toString();let o;if(this.listens.has(s)){const a=this.listens.get(s);o=a.get(t),a.delete(t),a.size===0&&this.listens.delete(s)}else o=void 0;return o}onAuthRevoked_(e,t){ot("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=hg&&(this.reconnectDelay_=dg,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){ot("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=hg&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let t="js";e["sdk."+t+"."+W_.replace(/\./g,"-")]=1,wd()?e["framework.cordova"]=1:e_()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=$l.getInstance().currentlyOnline();return Wc(this.interruptReasons_)&&e}}kn.nextPersistentConnectionId_=0;kn.nextConnectionId_=0;/**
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
 */class he{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new he(e,t)}}/**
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
 */class ca{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const s=new he(Si,e),o=new he(Si,t);return this.compare(s,o)!==0}minPost(){return he.MIN}}/**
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
 */let Il;class my extends ca{static get __EMPTY_NODE(){return Il}static set __EMPTY_NODE(e){Il=e}compare(e,t){return Fr(e.name,t.name)}isDefinedOn(e){throw xi("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return he.MIN}maxPost(){return new he(Dr,Il)}makePost(e,t){return j(typeof e=="string","KeyIndex indexValue must always be a string."),new he(e,Il)}toString(){return".key"}}const vi=new my;/**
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
 */class Tl{constructor(e,t,s,o,a=null){this.isReverse_=o,this.resultGenerator_=a,this.nodeStack_=[];let c=1;for(;!e.isEmpty();)if(e=e,c=t?s(e.key,t):1,o&&(c*=-1),c<0)this.isReverse_?e=e.left:e=e.right;else if(c===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class rt{constructor(e,t,s,o,a){this.key=e,this.value=t,this.color=s??rt.RED,this.left=o??Tt.EMPTY_NODE,this.right=a??Tt.EMPTY_NODE}copy(e,t,s,o,a){return new rt(e??this.key,t??this.value,s??this.color,o??this.left,a??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let o=this;const a=s(e,o.key);return a<0?o=o.copy(null,null,null,o.left.insert(e,t,s),null):a===0?o=o.copy(null,t,null,null,null):o=o.copy(null,null,null,null,o.right.insert(e,t,s)),o.fixUp_()}removeMin_(){if(this.left.isEmpty())return Tt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let s,o;if(s=this,t(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),t(e,s.key)===0){if(s.right.isEmpty())return Tt.EMPTY_NODE;o=s.right.min_(),s=s.copy(o.key,o.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,rt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,rt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}rt.RED=!0;rt.BLACK=!1;class aT{copy(e,t,s,o,a){return this}insert(e,t,s){return new rt(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class Tt{constructor(e,t=Tt.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new Tt(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,rt.BLACK,null,null))}remove(e){return new Tt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,rt.BLACK,null,null))}get(e){let t,s=this.root_;for(;!s.isEmpty();){if(t=this.comparator_(e,s.key),t===0)return s.value;t<0?s=s.left:t>0&&(s=s.right)}return null}getPredecessorKey(e){let t,s=this.root_,o=null;for(;!s.isEmpty();)if(t=this.comparator_(e,s.key),t===0){if(s.left.isEmpty())return o?o.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else t<0?s=s.left:t>0&&(o=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Tl(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new Tl(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new Tl(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new Tl(this.root_,null,this.comparator_,!0,e)}}Tt.EMPTY_NODE=new aT;/**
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
 */function uT(r,e){return Fr(r.name,e.name)}function zd(r,e){return Fr(r,e)}/**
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
 */let ed;function cT(r){ed=r}const gy=function(r){return typeof r=="number"?"number:"+q_(r):"string:"+r},_y=function(r){if(r.isLeafNode()){const e=r.val();j(typeof e=="string"||typeof e=="number"||typeof e=="object"&&sn(e,".sv"),"Priority must be a string or number.")}else j(r===ed||r.isEmpty(),"priority of unexpected type.");j(r===ed||r.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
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
 */let fg;class nt{static set __childrenNodeConstructor(e){fg=e}static get __childrenNodeConstructor(){return fg}constructor(e,t=nt.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,j(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),_y(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new nt(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:nt.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return me(e)?this:de(e)===".priority"?this.priorityNode_:nt.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:nt.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const s=de(e);return s===null?t:t.isEmpty()&&s!==".priority"?this:(j(s!==".priority"||or(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,nt.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ae(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+gy(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",t==="number"?e+=q_(this.value_):e+=this.value_,this.lazyHash_=G_(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===nt.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof nt.__childrenNodeConstructor?-1:(j(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,s=typeof this.value_,o=nt.VALUE_TYPE_ORDER.indexOf(t),a=nt.VALUE_TYPE_ORDER.indexOf(s);return j(o>=0,"Unknown leaf type: "+t),j(a>=0,"Unknown leaf type: "+s),o===a?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:a-o}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}}nt.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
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
 */let yy,vy;function dT(r){yy=r}function hT(r){vy=r}class fT extends ca{compare(e,t){const s=e.node.getPriority(),o=t.node.getPriority(),a=s.compareTo(o);return a===0?Fr(e.name,t.name):a}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return he.MIN}maxPost(){return new he(Dr,new nt("[PRIORITY-POST]",vy))}makePost(e,t){const s=yy(e);return new he(t,new nt("[PRIORITY-POST]",s))}toString(){return".priority"}}const He=new fT;/**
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
 */const pT=Math.log(2);class mT{constructor(e){const t=a=>parseInt(Math.log(a)/pT,10),s=a=>parseInt(Array(a+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;const o=s(this.count);this.bits_=e+1&o}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Gl=function(r,e,t,s){r.sort(e);const o=function(p,m){const y=m-p;let _,w;if(y===0)return null;if(y===1)return _=r[p],w=t?t(_):_,new rt(w,_.node,rt.BLACK,null,null);{const N=parseInt(y/2,10)+p,P=o(p,N),A=o(N+1,m);return _=r[N],w=t?t(_):_,new rt(w,_.node,rt.BLACK,P,A)}},a=function(p){let m=null,y=null,_=r.length;const w=function(P,A){const U=_-P,z=_;_-=P;const $=o(U+1,z),ue=r[U],ae=t?t(ue):ue;N(new rt(ae,ue.node,A,null,$))},N=function(P){m?(m.left=P,m=P):(y=P,m=P)};for(let P=0;P<p.count;++P){const A=p.nextBitIsOne(),U=Math.pow(2,p.count-(P+1));A?w(U,rt.BLACK):(w(U,rt.BLACK),w(U,rt.RED))}return y},c=new mT(r.length),h=a(c);return new Tt(s||e,h)};/**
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
 */let Dc;const fi={};class Tn{static get Default(){return j(fi&&He,"ChildrenNode.ts has not been loaded"),Dc=Dc||new Tn({".priority":fi},{".priority":He}),Dc}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=xr(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof Tt?t:null}hasIndex(e){return sn(this.indexSet_,e.toString())}addIndex(e,t){j(e!==vi,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let o=!1;const a=t.getIterator(he.Wrap);let c=a.getNext();for(;c;)o=o||e.isDefinedOn(c.node),s.push(c),c=a.getNext();let h;o?h=Gl(s,e.getCompare()):h=fi;const p=e.toString(),m={...this.indexSet_};m[p]=e;const y={...this.indexes_};return y[p]=h,new Tn(y,m)}addToIndexes(e,t){const s=Ml(this.indexes_,(o,a)=>{const c=xr(this.indexSet_,a);if(j(c,"Missing index implementation for "+a),o===fi)if(c.isDefinedOn(e.node)){const h=[],p=t.getIterator(he.Wrap);let m=p.getNext();for(;m;)m.name!==e.name&&h.push(m),m=p.getNext();return h.push(e),Gl(h,c.getCompare())}else return fi;else{const h=t.get(e.name);let p=o;return h&&(p=p.remove(new he(e.name,h))),p.insert(e,e.node)}});return new Tn(s,this.indexSet_)}removeFromIndexes(e,t){const s=Ml(this.indexes_,o=>{if(o===fi)return o;{const a=t.get(e.name);return a?o.remove(new he(e.name,a)):o}});return new Tn(s,this.indexSet_)}}/**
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
 */let Rs;class X{static get EMPTY_NODE(){return Rs||(Rs=new X(new Tt(zd),null,Tn.Default))}constructor(e,t,s){this.children_=e,this.priorityNode_=t,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&_y(this.priorityNode_),this.children_.isEmpty()&&j(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Rs}updatePriority(e){return this.children_.isEmpty()?this:new X(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const t=this.children_.get(e);return t===null?Rs:t}}getChild(e){const t=de(e);return t===null?this:this.getImmediateChild(t).getChild(Ae(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(j(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{const s=new he(e,t);let o,a;t.isEmpty()?(o=this.children_.remove(e),a=this.indexMap_.removeFromIndexes(s,this.children_)):(o=this.children_.insert(e,t),a=this.indexMap_.addToIndexes(s,this.children_));const c=o.isEmpty()?Rs:this.priorityNode_;return new X(o,c,a)}}updateChild(e,t){const s=de(e);if(s===null)return t;{j(de(e)!==".priority"||or(e)===1,".priority must be the last token in a path");const o=this.getImmediateChild(s).updateChild(Ae(e),t);return this.updateImmediateChild(s,o)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let s=0,o=0,a=!0;if(this.forEachChild(He,(c,h)=>{t[c]=h.val(e),s++,a&&X.INTEGER_REGEXP_.test(c)?o=Math.max(o,Number(c)):a=!1}),!e&&a&&o<2*s){const c=[];for(const h in t)c[h]=t[h];return c}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+gy(this.getPriority().val())+":"),this.forEachChild(He,(t,s)=>{const o=s.hash();o!==""&&(e+=":"+t+":"+o)}),this.lazyHash_=e===""?"":G_(e)}return this.lazyHash_}getPredecessorChildName(e,t,s){const o=this.resolveIndex_(s);if(o){const a=o.getPredecessorKey(new he(e,t));return a?a.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new he(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new he(t,this.children_.get(t)):null}forEachChild(e,t){const s=this.resolveIndex_(e);return s?s.inorderTraversal(o=>t(o.name,o.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getIteratorFrom(e,o=>o);{const o=this.children_.getIteratorFrom(e.name,he.Wrap);let a=o.peek();for(;a!=null&&t.compare(a,e)<0;)o.getNext(),a=o.peek();return o}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getReverseIteratorFrom(e,o=>o);{const o=this.children_.getReverseIteratorFrom(e.name,he.Wrap);let a=o.peek();for(;a!=null&&t.compare(a,e)>0;)o.getNext(),a=o.peek();return o}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===so?-1:0}withIndex(e){if(e===vi||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new X(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===vi||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){const s=this.getIterator(He),o=t.getIterator(He);let a=s.getNext(),c=o.getNext();for(;a&&c;){if(a.name!==c.name||!a.node.equals(c.node))return!1;a=s.getNext(),c=o.getNext()}return a===null&&c===null}else return!1;else return!1}}resolveIndex_(e){return e===vi?null:this.indexMap_.get(e.toString())}}X.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class gT extends X{constructor(){super(new Tt(zd),X.EMPTY_NODE,Tn.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return X.EMPTY_NODE}isEmpty(){return!1}}const so=new gT;Object.defineProperties(he,{MIN:{value:new he(Si,X.EMPTY_NODE)},MAX:{value:new he(Dr,so)}});my.__EMPTY_NODE=X.EMPTY_NODE;nt.__childrenNodeConstructor=X;cT(so);hT(so);/**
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
 */const _T=!0;function Ye(r,e=null){if(r===null)return X.EMPTY_NODE;if(typeof r=="object"&&".priority"in r&&(e=r[".priority"]),j(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof r=="object"&&".value"in r&&r[".value"]!==null&&(r=r[".value"]),typeof r!="object"||".sv"in r){const t=r;return new nt(t,Ye(e))}if(!(r instanceof Array)&&_T){const t=[];let s=!1;if(lt(r,(c,h)=>{if(c.substring(0,1)!=="."){const p=Ye(h);p.isEmpty()||(s=s||!p.getPriority().isEmpty(),t.push(new he(c,p)))}}),t.length===0)return X.EMPTY_NODE;const a=Gl(t,uT,c=>c.name,zd);if(s){const c=Gl(t,He.getCompare());return new X(a,Ye(e),new Tn({".priority":c},{".priority":He}))}else return new X(a,Ye(e),Tn.Default)}else{let t=X.EMPTY_NODE;return lt(r,(s,o)=>{if(sn(r,s)&&s.substring(0,1)!=="."){const a=Ye(o);(a.isLeafNode()||!a.isEmpty())&&(t=t.updateImmediateChild(s,a))}}),t.updatePriority(Ye(e))}}dT(Ye);/**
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
 */class yT extends ca{constructor(e){super(),this.indexPath_=e,j(!me(e)&&de(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const s=this.extractChild(e.node),o=this.extractChild(t.node),a=s.compareTo(o);return a===0?Fr(e.name,t.name):a}makePost(e,t){const s=Ye(e),o=X.EMPTY_NODE.updateChild(this.indexPath_,s);return new he(t,o)}maxPost(){const e=X.EMPTY_NODE.updateChild(this.indexPath_,so);return new he(Dr,e)}toString(){return $s(this.indexPath_,0).join("/")}}/**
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
 */class vT extends ca{compare(e,t){const s=e.node.compareTo(t.node);return s===0?Fr(e.name,t.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return he.MIN}maxPost(){return he.MAX}makePost(e,t){const s=Ye(e);return new he(t,s)}toString(){return".value"}}const wT=new vT;/**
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
 */function wy(r){return{type:"value",snapshotNode:r}}function Ci(r,e){return{type:"child_added",snapshotNode:e,childName:r}}function Gs(r,e){return{type:"child_removed",snapshotNode:e,childName:r}}function Ks(r,e,t){return{type:"child_changed",snapshotNode:e,childName:r,oldSnap:t}}function ET(r,e){return{type:"child_moved",snapshotNode:e,childName:r}}/**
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
 */class Bd{constructor(e){this.index_=e}updateChild(e,t,s,o,a,c){j(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const h=e.getImmediateChild(t);return h.getChild(o).equals(s.getChild(o))&&h.isEmpty()===s.isEmpty()||(c!=null&&(s.isEmpty()?e.hasChild(t)?c.trackChildChange(Gs(t,h)):j(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):h.isEmpty()?c.trackChildChange(Ci(t,s)):c.trackChildChange(Ks(t,s,h))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(t,s).withIndex(this.index_)}updateFullNode(e,t,s){return s!=null&&(e.isLeafNode()||e.forEachChild(He,(o,a)=>{t.hasChild(o)||s.trackChildChange(Gs(o,a))}),t.isLeafNode()||t.forEachChild(He,(o,a)=>{if(e.hasChild(o)){const c=e.getImmediateChild(o);c.equals(a)||s.trackChildChange(Ks(o,a,c))}else s.trackChildChange(Ci(o,a))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?X.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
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
 */class qs{constructor(e){this.indexedFilter_=new Bd(e.getIndex()),this.index_=e.getIndex(),this.startPost_=qs.getStartPost_(e),this.endPost_=qs.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&s}updateChild(e,t,s,o,a,c){return this.matches(new he(t,s))||(s=X.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,s,o,a,c)}updateFullNode(e,t,s){t.isLeafNode()&&(t=X.EMPTY_NODE);let o=t.withIndex(this.index_);o=o.updatePriority(X.EMPTY_NODE);const a=this;return t.forEachChild(He,(c,h)=>{a.matches(new he(c,h))||(o=o.updateImmediateChild(c,X.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,o,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}}/**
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
 */class ST{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=t=>{const s=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new qs(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,s,o,a,c){return this.rangedFilter_.matches(new he(t,s))||(s=X.EMPTY_NODE),e.getImmediateChild(t).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,s,o,a,c):this.fullLimitUpdateChild_(e,t,s,a,c)}updateFullNode(e,t,s){let o;if(t.isLeafNode()||t.isEmpty())o=X.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){o=X.EMPTY_NODE.withIndex(this.index_);let a;this.reverse_?a=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):a=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let c=0;for(;a.hasNext()&&c<this.limit_;){const h=a.getNext();if(this.withinDirectionalStart(h))if(this.withinDirectionalEnd(h))o=o.updateImmediateChild(h.name,h.node),c++;else break;else continue}}else{o=t.withIndex(this.index_),o=o.updatePriority(X.EMPTY_NODE);let a;this.reverse_?a=o.getReverseIterator(this.index_):a=o.getIterator(this.index_);let c=0;for(;a.hasNext();){const h=a.getNext();c<this.limit_&&this.withinDirectionalStart(h)&&this.withinDirectionalEnd(h)?c++:o=o.updateImmediateChild(h.name,X.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,o,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,s,o,a){let c;if(this.reverse_){const _=this.index_.getCompare();c=(w,N)=>_(N,w)}else c=this.index_.getCompare();const h=e;j(h.numChildren()===this.limit_,"");const p=new he(t,s),m=this.reverse_?h.getFirstChild(this.index_):h.getLastChild(this.index_),y=this.rangedFilter_.matches(p);if(h.hasChild(t)){const _=h.getImmediateChild(t);let w=o.getChildAfterChild(this.index_,m,this.reverse_);for(;w!=null&&(w.name===t||h.hasChild(w.name));)w=o.getChildAfterChild(this.index_,w,this.reverse_);const N=w==null?1:c(w,p);if(y&&!s.isEmpty()&&N>=0)return a!=null&&a.trackChildChange(Ks(t,s,_)),h.updateImmediateChild(t,s);{a!=null&&a.trackChildChange(Gs(t,_));const A=h.updateImmediateChild(t,X.EMPTY_NODE);return w!=null&&this.rangedFilter_.matches(w)?(a!=null&&a.trackChildChange(Ci(w.name,w.node)),A.updateImmediateChild(w.name,w.node)):A}}else return s.isEmpty()?e:y&&c(m,p)>=0?(a!=null&&(a.trackChildChange(Gs(m.name,m.node)),a.trackChildChange(Ci(t,s))),h.updateImmediateChild(t,s).updateImmediateChild(m.name,X.EMPTY_NODE)):e}}/**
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
 */class Hd{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=He}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return j(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return j(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Si}hasEnd(){return this.endSet_}getIndexEndValue(){return j(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return j(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:Dr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return j(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===He}copy(){const e=new Hd;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function CT(r){return r.loadsAllData()?new Bd(r.getIndex()):r.hasLimit()?new ST(r):new qs(r)}function pg(r){const e={};if(r.isDefault())return e;let t;if(r.index_===He?t="$priority":r.index_===wT?t="$value":r.index_===vi?t="$key":(j(r.index_ instanceof yT,"Unrecognized index type!"),t=r.index_.toString()),e.orderBy=Xe(t),r.startSet_){const s=r.startAfterSet_?"startAfter":"startAt";e[s]=Xe(r.indexStartValue_),r.startNameSet_&&(e[s]+=","+Xe(r.indexStartName_))}if(r.endSet_){const s=r.endBeforeSet_?"endBefore":"endAt";e[s]=Xe(r.indexEndValue_),r.endNameSet_&&(e[s]+=","+Xe(r.indexEndName_))}return r.limitSet_&&(r.isViewFromLeft()?e.limitToFirst=r.limit_:e.limitToLast=r.limit_),e}function mg(r){const e={};if(r.startSet_&&(e.sp=r.indexStartValue_,r.startNameSet_&&(e.sn=r.indexStartName_),e.sin=!r.startAfterSet_),r.endSet_&&(e.ep=r.indexEndValue_,r.endNameSet_&&(e.en=r.indexEndName_),e.ein=!r.endBeforeSet_),r.limitSet_){e.l=r.limit_;let t=r.viewFrom_;t===""&&(r.isViewFromLeft()?t="l":t="r"),e.vf=t}return r.index_!==He&&(e.i=r.index_.toString()),e}/**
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
 */class Kl extends dy{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(j(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,s,o){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=s,this.appCheckTokenProvider_=o,this.log_=io("p:rest:"),this.listens_={}}listen(e,t,s,o){const a=e._path.toString();this.log_("Listen called for "+a+" "+e._queryIdentifier);const c=Kl.getListenId_(e,s),h={};this.listens_[c]=h;const p=pg(e._queryParams);this.restRequest_(a+".json",p,(m,y)=>{let _=y;if(m===404&&(_=null,m=null),m===null&&this.onDataUpdate_(a,_,!1,s),xr(this.listens_,c)===h){let w;m?m===401?w="permission_denied":w="rest_error:"+m:w="ok",o(w,null)}})}unlisten(e,t){const s=Kl.getListenId_(e,t);delete this.listens_[s]}get(e){const t=pg(e._queryParams),s=e._path.toString(),o=new Ai;return this.restRequest_(s+".json",t,(a,c)=>{let h=c;a===404&&(h=null,a=null),a===null?(this.onDataUpdate_(s,h,!1,null),o.resolve(h)):o.reject(new Error(h))}),o.promise}refreshAuthToken(e){}restRequest_(e,t={},s){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([o,a])=>{o&&o.accessToken&&(t.auth=o.accessToken),a&&a.token&&(t.ac=a.token);const c=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+bi(t);this.log_("Sending REST request for "+c);const h=new XMLHttpRequest;h.onreadystatechange=()=>{if(s&&h.readyState===4){this.log_("REST Response for "+c+" received. status:",h.status,"response:",h.responseText);let p=null;if(h.status>=200&&h.status<300){try{p=zs(h.responseText)}catch{gt("Failed to parse JSON response for "+c+": "+h.responseText)}s(null,p)}else h.status!==401&&h.status!==404&&gt("Got unsuccessful REST response for "+c+" Status: "+h.status),s(h.status);s=null}},h.open("GET",c,!0),h.send()})}}/**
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
 */class IT{constructor(){this.rootNode_=X.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}/**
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
 */function ql(){return{value:null,children:new Map}}function Ey(r,e,t){if(me(e))r.value=t,r.children.clear();else if(r.value!==null)r.value=r.value.updateChild(e,t);else{const s=de(e);r.children.has(s)||r.children.set(s,ql());const o=r.children.get(s);e=Ae(e),Ey(o,e,t)}}function td(r,e,t){r.value!==null?t(e,r.value):TT(r,(s,o)=>{const a=new Ne(e.toString()+"/"+s);td(o,a,t)})}function TT(r,e){r.children.forEach((t,s)=>{e(s,t)})}/**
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
 */class kT{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t={...e};return this.last_&&lt(this.last_,(s,o)=>{t[s]=t[s]-o}),this.last_=e,t}}/**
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
 */const gg=10*1e3,NT=30*1e3,RT=300*1e3;class PT{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new kT(e);const s=gg+(NT-gg)*Math.random();Ls(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),t={};let s=!1;lt(e,(o,a)=>{a>0&&sn(this.statsToReport_,o)&&(t[o]=a,s=!0)}),s&&this.server_.reportStats(t),Ls(this.reportStats_.bind(this),Math.floor(Math.random()*2*RT))}}/**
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
 */var Xt;(function(r){r[r.OVERWRITE=0]="OVERWRITE",r[r.MERGE=1]="MERGE",r[r.ACK_USER_WRITE=2]="ACK_USER_WRITE",r[r.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Xt||(Xt={}));function Wd(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Vd(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function $d(r){return{fromUser:!1,fromServer:!0,queryId:r,tagged:!0}}/**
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
 */class Yl{constructor(e,t,s){this.path=e,this.affectedTree=t,this.revert=s,this.type=Xt.ACK_USER_WRITE,this.source=Wd()}operationForChild(e){if(me(this.path)){if(this.affectedTree.value!=null)return j(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new Ne(e));return new Yl(Se(),t,this.revert)}}else return j(de(this.path)===e,"operationForChild called for unrelated child."),new Yl(Ae(this.path),this.affectedTree,this.revert)}}/**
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
 */class Ys{constructor(e,t){this.source=e,this.path=t,this.type=Xt.LISTEN_COMPLETE}operationForChild(e){return me(this.path)?new Ys(this.source,Se()):new Ys(this.source,Ae(this.path))}}/**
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
 */class Mr{constructor(e,t,s){this.source=e,this.path=t,this.snap=s,this.type=Xt.OVERWRITE}operationForChild(e){return me(this.path)?new Mr(this.source,Se(),this.snap.getImmediateChild(e)):new Mr(this.source,Ae(this.path),this.snap)}}/**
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
 */class Ii{constructor(e,t,s){this.source=e,this.path=t,this.children=s,this.type=Xt.MERGE}operationForChild(e){if(me(this.path)){const t=this.children.subtree(new Ne(e));return t.isEmpty()?null:t.value?new Mr(this.source,Se(),t.value):new Ii(this.source,Se(),t)}else return j(de(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Ii(this.source,Ae(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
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
 */class lr{constructor(e,t,s){this.node_=e,this.fullyInitialized_=t,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(me(e))return this.isFullyInitialized()&&!this.filtered_;const t=de(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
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
 */class xT{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function AT(r,e,t,s){const o=[],a=[];return e.forEach(c=>{c.type==="child_changed"&&r.index_.indexedValueChanged(c.oldSnap,c.snapshotNode)&&a.push(ET(c.childName,c.snapshotNode))}),Ps(r,o,"child_removed",e,s,t),Ps(r,o,"child_added",e,s,t),Ps(r,o,"child_moved",a,s,t),Ps(r,o,"child_changed",e,s,t),Ps(r,o,"value",e,s,t),o}function Ps(r,e,t,s,o,a){const c=s.filter(h=>h.type===t);c.sort((h,p)=>OT(r,h,p)),c.forEach(h=>{const p=bT(r,h,a);o.forEach(m=>{m.respondsTo(h.type)&&e.push(m.createEvent(p,r.query_))})})}function bT(r,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,r.index_)),e}function OT(r,e,t){if(e.childName==null||t.childName==null)throw xi("Should only compare child_ events.");const s=new he(e.childName,e.snapshotNode),o=new he(t.childName,t.snapshotNode);return r.index_.compare(s,o)}/**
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
 */function da(r,e){return{eventCache:r,serverCache:e}}function Ds(r,e,t,s){return da(new lr(e,t,s),r.serverCache)}function Sy(r,e,t,s){return da(r.eventCache,new lr(e,t,s))}function Ql(r){return r.eventCache.isFullyInitialized()?r.eventCache.getNode():null}function Ur(r){return r.serverCache.isFullyInitialized()?r.serverCache.getNode():null}/**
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
 */let Mc;const LT=()=>(Mc||(Mc=new Tt(vI)),Mc);class xe{static fromObject(e){let t=new xe(null);return lt(e,(s,o)=>{t=t.set(new Ne(s),o)}),t}constructor(e,t=LT()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:Se(),value:this.value};if(me(e))return null;{const s=de(e),o=this.children.get(s);if(o!==null){const a=o.findRootMostMatchingPathAndValue(Ae(e),t);return a!=null?{path:$e(new Ne(s),a.path),value:a.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(me(e))return this;{const t=de(e),s=this.children.get(t);return s!==null?s.subtree(Ae(e)):new xe(null)}}set(e,t){if(me(e))return new xe(t,this.children);{const s=de(e),a=(this.children.get(s)||new xe(null)).set(Ae(e),t),c=this.children.insert(s,a);return new xe(this.value,c)}}remove(e){if(me(e))return this.children.isEmpty()?new xe(null):new xe(null,this.children);{const t=de(e),s=this.children.get(t);if(s){const o=s.remove(Ae(e));let a;return o.isEmpty()?a=this.children.remove(t):a=this.children.insert(t,o),this.value===null&&a.isEmpty()?new xe(null):new xe(this.value,a)}else return this}}get(e){if(me(e))return this.value;{const t=de(e),s=this.children.get(t);return s?s.get(Ae(e)):null}}setTree(e,t){if(me(e))return t;{const s=de(e),a=(this.children.get(s)||new xe(null)).setTree(Ae(e),t);let c;return a.isEmpty()?c=this.children.remove(s):c=this.children.insert(s,a),new xe(this.value,c)}}fold(e){return this.fold_(Se(),e)}fold_(e,t){const s={};return this.children.inorderTraversal((o,a)=>{s[o]=a.fold_($e(e,o),t)}),t(e,this.value,s)}findOnPath(e,t){return this.findOnPath_(e,Se(),t)}findOnPath_(e,t,s){const o=this.value?s(t,this.value):!1;if(o)return o;if(me(e))return null;{const a=de(e),c=this.children.get(a);return c?c.findOnPath_(Ae(e),$e(t,a),s):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,Se(),t)}foreachOnPath_(e,t,s){if(me(e))return this;{this.value&&s(t,this.value);const o=de(e),a=this.children.get(o);return a?a.foreachOnPath_(Ae(e),$e(t,o),s):new xe(null)}}foreach(e){this.foreach_(Se(),e)}foreach_(e,t){this.children.inorderTraversal((s,o)=>{o.foreach_($e(e,s),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,s)=>{s.value&&e(t,s.value)})}}/**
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
 */class tn{constructor(e){this.writeTree_=e}static empty(){return new tn(new xe(null))}}function Ms(r,e,t){if(me(e))return new tn(new xe(t));{const s=r.writeTree_.findRootMostValueAndPath(e);if(s!=null){const o=s.path;let a=s.value;const c=mt(o,e);return a=a.updateChild(c,t),new tn(r.writeTree_.set(o,a))}else{const o=new xe(t),a=r.writeTree_.setTree(e,o);return new tn(a)}}}function nd(r,e,t){let s=r;return lt(t,(o,a)=>{s=Ms(s,$e(e,o),a)}),s}function _g(r,e){if(me(e))return tn.empty();{const t=r.writeTree_.setTree(e,new xe(null));return new tn(t)}}function rd(r,e){return jr(r,e)!=null}function jr(r,e){const t=r.writeTree_.findRootMostValueAndPath(e);return t!=null?r.writeTree_.get(t.path).getChild(mt(t.path,e)):null}function yg(r){const e=[],t=r.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(He,(s,o)=>{e.push(new he(s,o))}):r.writeTree_.children.inorderTraversal((s,o)=>{o.value!=null&&e.push(new he(s,o.value))}),e}function rr(r,e){if(me(e))return r;{const t=jr(r,e);return t!=null?new tn(new xe(t)):new tn(r.writeTree_.subtree(e))}}function id(r){return r.writeTree_.isEmpty()}function Ti(r,e){return Cy(Se(),r.writeTree_,e)}function Cy(r,e,t){if(e.value!=null)return t.updateChild(r,e.value);{let s=null;return e.children.inorderTraversal((o,a)=>{o===".priority"?(j(a.value!==null,"Priority writes must always be leaf nodes"),s=a.value):t=Cy($e(r,o),a,t)}),!t.getChild(r).isEmpty()&&s!==null&&(t=t.updateChild($e(r,".priority"),s)),t}}/**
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
 */function ha(r,e){return Ny(e,r)}function DT(r,e,t,s,o){j(s>r.lastWriteId,"Stacking an older write on top of newer ones"),o===void 0&&(o=!0),r.allWrites.push({path:e,snap:t,writeId:s,visible:o}),o&&(r.visibleWrites=Ms(r.visibleWrites,e,t)),r.lastWriteId=s}function MT(r,e,t,s){j(s>r.lastWriteId,"Stacking an older merge on top of newer ones"),r.allWrites.push({path:e,children:t,writeId:s,visible:!0}),r.visibleWrites=nd(r.visibleWrites,e,t),r.lastWriteId=s}function UT(r,e){for(let t=0;t<r.allWrites.length;t++){const s=r.allWrites[t];if(s.writeId===e)return s}return null}function FT(r,e){const t=r.allWrites.findIndex(h=>h.writeId===e);j(t>=0,"removeWrite called with nonexistent writeId.");const s=r.allWrites[t];r.allWrites.splice(t,1);let o=s.visible,a=!1,c=r.allWrites.length-1;for(;o&&c>=0;){const h=r.allWrites[c];h.visible&&(c>=t&&jT(h,s.path)?o=!1:Ht(s.path,h.path)&&(a=!0)),c--}if(o){if(a)return zT(r),!0;if(s.snap)r.visibleWrites=_g(r.visibleWrites,s.path);else{const h=s.children;lt(h,p=>{r.visibleWrites=_g(r.visibleWrites,$e(s.path,p))})}return!0}else return!1}function jT(r,e){if(r.snap)return Ht(r.path,e);for(const t in r.children)if(r.children.hasOwnProperty(t)&&Ht($e(r.path,t),e))return!0;return!1}function zT(r){r.visibleWrites=Iy(r.allWrites,BT,Se()),r.allWrites.length>0?r.lastWriteId=r.allWrites[r.allWrites.length-1].writeId:r.lastWriteId=-1}function BT(r){return r.visible}function Iy(r,e,t){let s=tn.empty();for(let o=0;o<r.length;++o){const a=r[o];if(e(a)){const c=a.path;let h;if(a.snap)Ht(t,c)?(h=mt(t,c),s=Ms(s,h,a.snap)):Ht(c,t)&&(h=mt(c,t),s=Ms(s,Se(),a.snap.getChild(h)));else if(a.children){if(Ht(t,c))h=mt(t,c),s=nd(s,h,a.children);else if(Ht(c,t))if(h=mt(c,t),me(h))s=nd(s,Se(),a.children);else{const p=xr(a.children,de(h));if(p){const m=p.getChild(Ae(h));s=Ms(s,Se(),m)}}}else throw xi("WriteRecord should have .snap or .children")}}return s}function Ty(r,e,t,s,o){if(!s&&!o){const a=jr(r.visibleWrites,e);if(a!=null)return a;{const c=rr(r.visibleWrites,e);if(id(c))return t;if(t==null&&!rd(c,Se()))return null;{const h=t||X.EMPTY_NODE;return Ti(c,h)}}}else{const a=rr(r.visibleWrites,e);if(!o&&id(a))return t;if(!o&&t==null&&!rd(a,Se()))return null;{const c=function(m){return(m.visible||o)&&(!s||!~s.indexOf(m.writeId))&&(Ht(m.path,e)||Ht(e,m.path))},h=Iy(r.allWrites,c,e),p=t||X.EMPTY_NODE;return Ti(h,p)}}}function HT(r,e,t){let s=X.EMPTY_NODE;const o=jr(r.visibleWrites,e);if(o)return o.isLeafNode()||o.forEachChild(He,(a,c)=>{s=s.updateImmediateChild(a,c)}),s;if(t){const a=rr(r.visibleWrites,e);return t.forEachChild(He,(c,h)=>{const p=Ti(rr(a,new Ne(c)),h);s=s.updateImmediateChild(c,p)}),yg(a).forEach(c=>{s=s.updateImmediateChild(c.name,c.node)}),s}else{const a=rr(r.visibleWrites,e);return yg(a).forEach(c=>{s=s.updateImmediateChild(c.name,c.node)}),s}}function WT(r,e,t,s,o){j(s||o,"Either existingEventSnap or existingServerSnap must exist");const a=$e(e,t);if(rd(r.visibleWrites,a))return null;{const c=rr(r.visibleWrites,a);return id(c)?o.getChild(t):Ti(c,o.getChild(t))}}function VT(r,e,t,s){const o=$e(e,t),a=jr(r.visibleWrites,o);if(a!=null)return a;if(s.isCompleteForChild(t)){const c=rr(r.visibleWrites,o);return Ti(c,s.getNode().getImmediateChild(t))}else return null}function $T(r,e){return jr(r.visibleWrites,e)}function GT(r,e,t,s,o,a,c){let h;const p=rr(r.visibleWrites,e),m=jr(p,Se());if(m!=null)h=m;else if(t!=null)h=Ti(p,t);else return[];if(h=h.withIndex(c),!h.isEmpty()&&!h.isLeafNode()){const y=[],_=c.getCompare(),w=a?h.getReverseIteratorFrom(s,c):h.getIteratorFrom(s,c);let N=w.getNext();for(;N&&y.length<o;)_(N,s)!==0&&y.push(N),N=w.getNext();return y}else return[]}function KT(){return{visibleWrites:tn.empty(),allWrites:[],lastWriteId:-1}}function Jl(r,e,t,s){return Ty(r.writeTree,r.treePath,e,t,s)}function Gd(r,e){return HT(r.writeTree,r.treePath,e)}function vg(r,e,t,s){return WT(r.writeTree,r.treePath,e,t,s)}function Xl(r,e){return $T(r.writeTree,$e(r.treePath,e))}function qT(r,e,t,s,o,a){return GT(r.writeTree,r.treePath,e,t,s,o,a)}function Kd(r,e,t){return VT(r.writeTree,r.treePath,e,t)}function ky(r,e){return Ny($e(r.treePath,e),r.writeTree)}function Ny(r,e){return{treePath:r,writeTree:e}}/**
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
 */class YT{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,s=e.childName;j(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),j(s!==".priority","Only non-priority child changes can be tracked.");const o=this.changeMap.get(s);if(o){const a=o.type;if(t==="child_added"&&a==="child_removed")this.changeMap.set(s,Ks(s,e.snapshotNode,o.snapshotNode));else if(t==="child_removed"&&a==="child_added")this.changeMap.delete(s);else if(t==="child_removed"&&a==="child_changed")this.changeMap.set(s,Gs(s,o.oldSnap));else if(t==="child_changed"&&a==="child_added")this.changeMap.set(s,Ci(s,e.snapshotNode));else if(t==="child_changed"&&a==="child_changed")this.changeMap.set(s,Ks(s,e.snapshotNode,o.oldSnap));else throw xi("Illegal combination of changes: "+e+" occurred after "+o)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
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
 */class QT{getCompleteChild(e){return null}getChildAfterChild(e,t,s){return null}}const Ry=new QT;class qd{constructor(e,t,s=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=s}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new lr(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Kd(this.writes_,e,s)}}getChildAfterChild(e,t,s){const o=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Ur(this.viewCache_),a=qT(this.writes_,o,t,1,s,e);return a.length===0?null:a[0]}}/**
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
 */function JT(r){return{filter:r}}function XT(r,e){j(e.eventCache.getNode().isIndexed(r.filter.getIndex()),"Event snap not indexed"),j(e.serverCache.getNode().isIndexed(r.filter.getIndex()),"Server snap not indexed")}function ZT(r,e,t,s,o){const a=new YT;let c,h;if(t.type===Xt.OVERWRITE){const m=t;m.source.fromUser?c=sd(r,e,m.path,m.snap,s,o,a):(j(m.source.fromServer,"Unknown source."),h=m.source.tagged||e.serverCache.isFiltered()&&!me(m.path),c=Zl(r,e,m.path,m.snap,s,o,h,a))}else if(t.type===Xt.MERGE){const m=t;m.source.fromUser?c=tk(r,e,m.path,m.children,s,o,a):(j(m.source.fromServer,"Unknown source."),h=m.source.tagged||e.serverCache.isFiltered(),c=od(r,e,m.path,m.children,s,o,h,a))}else if(t.type===Xt.ACK_USER_WRITE){const m=t;m.revert?c=ik(r,e,m.path,s,o,a):c=nk(r,e,m.path,m.affectedTree,s,o,a)}else if(t.type===Xt.LISTEN_COMPLETE)c=rk(r,e,t.path,s,a);else throw xi("Unknown operation type: "+t.type);const p=a.getChanges();return ek(e,c,p),{viewCache:c,changes:p}}function ek(r,e,t){const s=e.eventCache;if(s.isFullyInitialized()){const o=s.getNode().isLeafNode()||s.getNode().isEmpty(),a=Ql(r);(t.length>0||!r.eventCache.isFullyInitialized()||o&&!s.getNode().equals(a)||!s.getNode().getPriority().equals(a.getPriority()))&&t.push(wy(Ql(e)))}}function Py(r,e,t,s,o,a){const c=e.eventCache;if(Xl(s,t)!=null)return e;{let h,p;if(me(t))if(j(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const m=Ur(e),y=m instanceof X?m:X.EMPTY_NODE,_=Gd(s,y);h=r.filter.updateFullNode(e.eventCache.getNode(),_,a)}else{const m=Jl(s,Ur(e));h=r.filter.updateFullNode(e.eventCache.getNode(),m,a)}else{const m=de(t);if(m===".priority"){j(or(t)===1,"Can't have a priority with additional path components");const y=c.getNode();p=e.serverCache.getNode();const _=vg(s,t,y,p);_!=null?h=r.filter.updatePriority(y,_):h=c.getNode()}else{const y=Ae(t);let _;if(c.isCompleteForChild(m)){p=e.serverCache.getNode();const w=vg(s,t,c.getNode(),p);w!=null?_=c.getNode().getImmediateChild(m).updateChild(y,w):_=c.getNode().getImmediateChild(m)}else _=Kd(s,m,e.serverCache);_!=null?h=r.filter.updateChild(c.getNode(),m,_,y,o,a):h=c.getNode()}}return Ds(e,h,c.isFullyInitialized()||me(t),r.filter.filtersNodes())}}function Zl(r,e,t,s,o,a,c,h){const p=e.serverCache;let m;const y=c?r.filter:r.filter.getIndexedFilter();if(me(t))m=y.updateFullNode(p.getNode(),s,null);else if(y.filtersNodes()&&!p.isFiltered()){const N=p.getNode().updateChild(t,s);m=y.updateFullNode(p.getNode(),N,null)}else{const N=de(t);if(!p.isCompleteForPath(t)&&or(t)>1)return e;const P=Ae(t),U=p.getNode().getImmediateChild(N).updateChild(P,s);N===".priority"?m=y.updatePriority(p.getNode(),U):m=y.updateChild(p.getNode(),N,U,P,Ry,null)}const _=Sy(e,m,p.isFullyInitialized()||me(t),y.filtersNodes()),w=new qd(o,_,a);return Py(r,_,t,o,w,h)}function sd(r,e,t,s,o,a,c){const h=e.eventCache;let p,m;const y=new qd(o,e,a);if(me(t))m=r.filter.updateFullNode(e.eventCache.getNode(),s,c),p=Ds(e,m,!0,r.filter.filtersNodes());else{const _=de(t);if(_===".priority")m=r.filter.updatePriority(e.eventCache.getNode(),s),p=Ds(e,m,h.isFullyInitialized(),h.isFiltered());else{const w=Ae(t),N=h.getNode().getImmediateChild(_);let P;if(me(w))P=s;else{const A=y.getCompleteChild(_);A!=null?Ud(w)===".priority"&&A.getChild(fy(w)).isEmpty()?P=A:P=A.updateChild(w,s):P=X.EMPTY_NODE}if(N.equals(P))p=e;else{const A=r.filter.updateChild(h.getNode(),_,P,w,y,c);p=Ds(e,A,h.isFullyInitialized(),r.filter.filtersNodes())}}}return p}function wg(r,e){return r.eventCache.isCompleteForChild(e)}function tk(r,e,t,s,o,a,c){let h=e;return s.foreach((p,m)=>{const y=$e(t,p);wg(e,de(y))&&(h=sd(r,h,y,m,o,a,c))}),s.foreach((p,m)=>{const y=$e(t,p);wg(e,de(y))||(h=sd(r,h,y,m,o,a,c))}),h}function Eg(r,e,t){return t.foreach((s,o)=>{e=e.updateChild(s,o)}),e}function od(r,e,t,s,o,a,c,h){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let p=e,m;me(t)?m=s:m=new xe(null).setTree(t,s);const y=e.serverCache.getNode();return m.children.inorderTraversal((_,w)=>{if(y.hasChild(_)){const N=e.serverCache.getNode().getImmediateChild(_),P=Eg(r,N,w);p=Zl(r,p,new Ne(_),P,o,a,c,h)}}),m.children.inorderTraversal((_,w)=>{const N=!e.serverCache.isCompleteForChild(_)&&w.value===null;if(!y.hasChild(_)&&!N){const P=e.serverCache.getNode().getImmediateChild(_),A=Eg(r,P,w);p=Zl(r,p,new Ne(_),A,o,a,c,h)}}),p}function nk(r,e,t,s,o,a,c){if(Xl(o,t)!=null)return e;const h=e.serverCache.isFiltered(),p=e.serverCache;if(s.value!=null){if(me(t)&&p.isFullyInitialized()||p.isCompleteForPath(t))return Zl(r,e,t,p.getNode().getChild(t),o,a,h,c);if(me(t)){let m=new xe(null);return p.getNode().forEachChild(vi,(y,_)=>{m=m.set(new Ne(y),_)}),od(r,e,t,m,o,a,h,c)}else return e}else{let m=new xe(null);return s.foreach((y,_)=>{const w=$e(t,y);p.isCompleteForPath(w)&&(m=m.set(y,p.getNode().getChild(w)))}),od(r,e,t,m,o,a,h,c)}}function rk(r,e,t,s,o){const a=e.serverCache,c=Sy(e,a.getNode(),a.isFullyInitialized()||me(t),a.isFiltered());return Py(r,c,t,s,Ry,o)}function ik(r,e,t,s,o,a){let c;if(Xl(s,t)!=null)return e;{const h=new qd(s,e,o),p=e.eventCache.getNode();let m;if(me(t)||de(t)===".priority"){let y;if(e.serverCache.isFullyInitialized())y=Jl(s,Ur(e));else{const _=e.serverCache.getNode();j(_ instanceof X,"serverChildren would be complete if leaf node"),y=Gd(s,_)}y=y,m=r.filter.updateFullNode(p,y,a)}else{const y=de(t);let _=Kd(s,y,e.serverCache);_==null&&e.serverCache.isCompleteForChild(y)&&(_=p.getImmediateChild(y)),_!=null?m=r.filter.updateChild(p,y,_,Ae(t),h,a):e.eventCache.getNode().hasChild(y)?m=r.filter.updateChild(p,y,X.EMPTY_NODE,Ae(t),h,a):m=p,m.isEmpty()&&e.serverCache.isFullyInitialized()&&(c=Jl(s,Ur(e)),c.isLeafNode()&&(m=r.filter.updateFullNode(m,c,a)))}return c=e.serverCache.isFullyInitialized()||Xl(s,Se())!=null,Ds(e,m,c,r.filter.filtersNodes())}}/**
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
 */class sk{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,o=new Bd(s.getIndex()),a=CT(s);this.processor_=JT(a);const c=t.serverCache,h=t.eventCache,p=o.updateFullNode(X.EMPTY_NODE,c.getNode(),null),m=a.updateFullNode(X.EMPTY_NODE,h.getNode(),null),y=new lr(p,c.isFullyInitialized(),o.filtersNodes()),_=new lr(m,h.isFullyInitialized(),a.filtersNodes());this.viewCache_=da(_,y),this.eventGenerator_=new xT(this.query_)}get query(){return this.query_}}function ok(r){return r.viewCache_.serverCache.getNode()}function lk(r){return Ql(r.viewCache_)}function ak(r,e){const t=Ur(r.viewCache_);return t&&(r.query._queryParams.loadsAllData()||!me(e)&&!t.getImmediateChild(de(e)).isEmpty())?t.getChild(e):null}function Sg(r){return r.eventRegistrations_.length===0}function uk(r,e){r.eventRegistrations_.push(e)}function Cg(r,e,t){const s=[];if(t){j(e==null,"A cancel should cancel all event registrations.");const o=r.query._path;r.eventRegistrations_.forEach(a=>{const c=a.createCancelEvent(t,o);c&&s.push(c)})}if(e){let o=[];for(let a=0;a<r.eventRegistrations_.length;++a){const c=r.eventRegistrations_[a];if(!c.matches(e))o.push(c);else if(e.hasAnyCallback()){o=o.concat(r.eventRegistrations_.slice(a+1));break}}r.eventRegistrations_=o}else r.eventRegistrations_=[];return s}function Ig(r,e,t,s){e.type===Xt.MERGE&&e.source.queryId!==null&&(j(Ur(r.viewCache_),"We should always have a full cache before handling merges"),j(Ql(r.viewCache_),"Missing event cache, even though we have a server cache"));const o=r.viewCache_,a=ZT(r.processor_,o,e,t,s);return XT(r.processor_,a.viewCache),j(a.viewCache.serverCache.isFullyInitialized()||!o.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),r.viewCache_=a.viewCache,xy(r,a.changes,a.viewCache.eventCache.getNode(),null)}function ck(r,e){const t=r.viewCache_.eventCache,s=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(He,(a,c)=>{s.push(Ci(a,c))}),t.isFullyInitialized()&&s.push(wy(t.getNode())),xy(r,s,t.getNode(),e)}function xy(r,e,t,s){const o=s?[s]:r.eventRegistrations_;return AT(r.eventGenerator_,e,t,o)}/**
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
 */let ea;class Ay{constructor(){this.views=new Map}}function dk(r){j(!ea,"__referenceConstructor has already been defined"),ea=r}function hk(){return j(ea,"Reference.ts has not been loaded"),ea}function fk(r){return r.views.size===0}function Yd(r,e,t,s){const o=e.source.queryId;if(o!==null){const a=r.views.get(o);return j(a!=null,"SyncTree gave us an op for an invalid query."),Ig(a,e,t,s)}else{let a=[];for(const c of r.views.values())a=a.concat(Ig(c,e,t,s));return a}}function by(r,e,t,s,o){const a=e._queryIdentifier,c=r.views.get(a);if(!c){let h=Jl(t,o?s:null),p=!1;h?p=!0:s instanceof X?(h=Gd(t,s),p=!1):(h=X.EMPTY_NODE,p=!1);const m=da(new lr(h,p,!1),new lr(s,o,!1));return new sk(e,m)}return c}function pk(r,e,t,s,o,a){const c=by(r,e,s,o,a);return r.views.has(e._queryIdentifier)||r.views.set(e._queryIdentifier,c),uk(c,t),ck(c,t)}function mk(r,e,t,s){const o=e._queryIdentifier,a=[];let c=[];const h=ar(r);if(o==="default")for(const[p,m]of r.views.entries())c=c.concat(Cg(m,t,s)),Sg(m)&&(r.views.delete(p),m.query._queryParams.loadsAllData()||a.push(m.query));else{const p=r.views.get(o);p&&(c=c.concat(Cg(p,t,s)),Sg(p)&&(r.views.delete(o),p.query._queryParams.loadsAllData()||a.push(p.query)))}return h&&!ar(r)&&a.push(new(hk())(e._repo,e._path)),{removed:a,events:c}}function Oy(r){const e=[];for(const t of r.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function ir(r,e){let t=null;for(const s of r.views.values())t=t||ak(s,e);return t}function Ly(r,e){if(e._queryParams.loadsAllData())return fa(r);{const s=e._queryIdentifier;return r.views.get(s)}}function Dy(r,e){return Ly(r,e)!=null}function ar(r){return fa(r)!=null}function fa(r){for(const e of r.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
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
 */let ta;function gk(r){j(!ta,"__referenceConstructor has already been defined"),ta=r}function _k(){return j(ta,"Reference.ts has not been loaded"),ta}let yk=1;class Tg{constructor(e){this.listenProvider_=e,this.syncPointTree_=new xe(null),this.pendingWriteTree_=KT(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Qd(r,e,t,s,o){return DT(r.pendingWriteTree_,e,t,s,o),o?Mi(r,new Mr(Wd(),e,t)):[]}function vk(r,e,t,s){MT(r.pendingWriteTree_,e,t,s);const o=xe.fromObject(t);return Mi(r,new Ii(Wd(),e,o))}function Zn(r,e,t=!1){const s=UT(r.pendingWriteTree_,e);if(FT(r.pendingWriteTree_,e)){let a=new xe(null);return s.snap!=null?a=a.set(Se(),!0):lt(s.children,c=>{a=a.set(new Ne(c),!0)}),Mi(r,new Yl(s.path,a,t))}else return[]}function oo(r,e,t){return Mi(r,new Mr(Vd(),e,t))}function wk(r,e,t){const s=xe.fromObject(t);return Mi(r,new Ii(Vd(),e,s))}function Ek(r,e){return Mi(r,new Ys(Vd(),e))}function Sk(r,e,t){const s=Jd(r,t);if(s){const o=Xd(s),a=o.path,c=o.queryId,h=mt(a,e),p=new Ys($d(c),h);return Zd(r,a,p)}else return[]}function na(r,e,t,s,o=!1){const a=e._path,c=r.syncPointTree_.get(a);let h=[];if(c&&(e._queryIdentifier==="default"||Dy(c,e))){const p=mk(c,e,t,s);fk(c)&&(r.syncPointTree_=r.syncPointTree_.remove(a));const m=p.removed;if(h=p.events,!o){const y=m.findIndex(w=>w._queryParams.loadsAllData())!==-1,_=r.syncPointTree_.findOnPath(a,(w,N)=>ar(N));if(y&&!_){const w=r.syncPointTree_.subtree(a);if(!w.isEmpty()){const N=Tk(w);for(let P=0;P<N.length;++P){const A=N[P],U=A.query,z=jy(r,A);r.listenProvider_.startListening(Us(U),Qs(r,U),z.hashFn,z.onComplete)}}}!_&&m.length>0&&!s&&(y?r.listenProvider_.stopListening(Us(e),null):m.forEach(w=>{const N=r.queryToTagMap.get(ma(w));r.listenProvider_.stopListening(Us(w),N)}))}kk(r,m)}return h}function My(r,e,t,s){const o=Jd(r,s);if(o!=null){const a=Xd(o),c=a.path,h=a.queryId,p=mt(c,e),m=new Mr($d(h),p,t);return Zd(r,c,m)}else return[]}function Ck(r,e,t,s){const o=Jd(r,s);if(o){const a=Xd(o),c=a.path,h=a.queryId,p=mt(c,e),m=xe.fromObject(t),y=new Ii($d(h),p,m);return Zd(r,c,y)}else return[]}function ld(r,e,t,s=!1){const o=e._path;let a=null,c=!1;r.syncPointTree_.foreachOnPath(o,(w,N)=>{const P=mt(w,o);a=a||ir(N,P),c=c||ar(N)});let h=r.syncPointTree_.get(o);h?(c=c||ar(h),a=a||ir(h,Se())):(h=new Ay,r.syncPointTree_=r.syncPointTree_.set(o,h));let p;a!=null?p=!0:(p=!1,a=X.EMPTY_NODE,r.syncPointTree_.subtree(o).foreachChild((N,P)=>{const A=ir(P,Se());A&&(a=a.updateImmediateChild(N,A))}));const m=Dy(h,e);if(!m&&!e._queryParams.loadsAllData()){const w=ma(e);j(!r.queryToTagMap.has(w),"View does not exist, but we have a tag");const N=Nk();r.queryToTagMap.set(w,N),r.tagToQueryMap.set(N,w)}const y=ha(r.pendingWriteTree_,o);let _=pk(h,e,t,y,a,p);if(!m&&!c&&!s){const w=Ly(h,e);_=_.concat(Rk(r,e,w))}return _}function pa(r,e,t){const o=r.pendingWriteTree_,a=r.syncPointTree_.findOnPath(e,(c,h)=>{const p=mt(c,e),m=ir(h,p);if(m)return m});return Ty(o,e,a,t,!0)}function Ik(r,e){const t=e._path;let s=null;r.syncPointTree_.foreachOnPath(t,(m,y)=>{const _=mt(m,t);s=s||ir(y,_)});let o=r.syncPointTree_.get(t);o?s=s||ir(o,Se()):(o=new Ay,r.syncPointTree_=r.syncPointTree_.set(t,o));const a=s!=null,c=a?new lr(s,!0,!1):null,h=ha(r.pendingWriteTree_,e._path),p=by(o,e,h,a?c.getNode():X.EMPTY_NODE,a);return lk(p)}function Mi(r,e){return Uy(e,r.syncPointTree_,null,ha(r.pendingWriteTree_,Se()))}function Uy(r,e,t,s){if(me(r.path))return Fy(r,e,t,s);{const o=e.get(Se());t==null&&o!=null&&(t=ir(o,Se()));let a=[];const c=de(r.path),h=r.operationForChild(c),p=e.children.get(c);if(p&&h){const m=t?t.getImmediateChild(c):null,y=ky(s,c);a=a.concat(Uy(h,p,m,y))}return o&&(a=a.concat(Yd(o,r,s,t))),a}}function Fy(r,e,t,s){const o=e.get(Se());t==null&&o!=null&&(t=ir(o,Se()));let a=[];return e.children.inorderTraversal((c,h)=>{const p=t?t.getImmediateChild(c):null,m=ky(s,c),y=r.operationForChild(c);y&&(a=a.concat(Fy(y,h,p,m)))}),o&&(a=a.concat(Yd(o,r,s,t))),a}function jy(r,e){const t=e.query,s=Qs(r,t);return{hashFn:()=>(ok(e)||X.EMPTY_NODE).hash(),onComplete:o=>{if(o==="ok")return s?Sk(r,t._path,s):Ek(r,t._path);{const a=Pk(o,t);return na(r,t,null,a)}}}}function Qs(r,e){const t=ma(e);return r.queryToTagMap.get(t)}function ma(r){return r._path.toString()+"$"+r._queryIdentifier}function Jd(r,e){return r.tagToQueryMap.get(e)}function Xd(r){const e=r.indexOf("$");return j(e!==-1&&e<r.length-1,"Bad queryKey."),{queryId:r.substr(e+1),path:new Ne(r.substr(0,e))}}function Zd(r,e,t){const s=r.syncPointTree_.get(e);j(s,"Missing sync point for query tag that we're tracking");const o=ha(r.pendingWriteTree_,e);return Yd(s,t,o,null)}function Tk(r){return r.fold((e,t,s)=>{if(t&&ar(t))return[fa(t)];{let o=[];return t&&(o=Oy(t)),lt(s,(a,c)=>{o=o.concat(c)}),o}})}function Us(r){return r._queryParams.loadsAllData()&&!r._queryParams.isDefault()?new(_k())(r._repo,r._path):r}function kk(r,e){for(let t=0;t<e.length;++t){const s=e[t];if(!s._queryParams.loadsAllData()){const o=ma(s),a=r.queryToTagMap.get(o);r.queryToTagMap.delete(o),r.tagToQueryMap.delete(a)}}}function Nk(){return yk++}function Rk(r,e,t){const s=e._path,o=Qs(r,e),a=jy(r,t),c=r.listenProvider_.startListening(Us(e),o,a.hashFn,a.onComplete),h=r.syncPointTree_.subtree(s);if(o)j(!ar(h.value),"If we're adding a query, it shouldn't be shadowed");else{const p=h.fold((m,y,_)=>{if(!me(m)&&y&&ar(y))return[fa(y).query];{let w=[];return y&&(w=w.concat(Oy(y).map(N=>N.query))),lt(_,(N,P)=>{w=w.concat(P)}),w}});for(let m=0;m<p.length;++m){const y=p[m];r.listenProvider_.stopListening(Us(y),Qs(r,y))}}return c}function Pk(r,e){let t="Unknown Error";r==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":r==="permission_denied"?t="Client doesn't have permission to access the desired data.":r==="unavailable"&&(t="The service is unavailable");const s=new Error(r+" at "+e._path.toString()+": "+t);return s.code=r.toUpperCase(),s}/**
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
 */class eh{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new eh(t)}node(){return this.node_}}class th{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=$e(this.path_,e);return new th(this.syncTree_,t)}node(){return pa(this.syncTree_,this.path_)}}const xk=function(r){return r=r||{},r.timestamp=r.timestamp||new Date().getTime(),r},kg=function(r,e,t){if(!r||typeof r!="object")return r;if(j(".sv"in r,"Unexpected leaf node or priority contents"),typeof r[".sv"]=="string")return Ak(r[".sv"],e,t);if(typeof r[".sv"]=="object")return bk(r[".sv"],e);j(!1,"Unexpected server value: "+JSON.stringify(r,null,2))},Ak=function(r,e,t){switch(r){case"timestamp":return t.timestamp;default:j(!1,"Unexpected server value: "+r)}},bk=function(r,e,t){r.hasOwnProperty("increment")||j(!1,"Unexpected server value: "+JSON.stringify(r,null,2));const s=r.increment;typeof s!="number"&&j(!1,"Unexpected increment value: "+s);const o=e.node();if(j(o!==null&&typeof o<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!o.isLeafNode())return s;const c=o.getValue();return typeof c!="number"?s:c+s},zy=function(r,e,t,s){return rh(e,new th(t,r),s)},nh=function(r,e,t){return rh(r,new eh(e),t)};function rh(r,e,t){const s=r.getPriority().val(),o=kg(s,e.getImmediateChild(".priority"),t);let a;if(r.isLeafNode()){const c=r,h=kg(c.getValue(),e,t);return h!==c.getValue()||o!==c.getPriority().val()?new nt(h,Ye(o)):r}else{const c=r;return a=c,o!==c.getPriority().val()&&(a=a.updatePriority(new nt(o))),c.forEachChild(He,(h,p)=>{const m=rh(p,e.getImmediateChild(h),t);m!==p&&(a=a.updateImmediateChild(h,m))}),a}}/**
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
 */class ih{constructor(e="",t=null,s={children:{},childCount:0}){this.name=e,this.parent=t,this.node=s}}function ga(r,e){let t=e instanceof Ne?e:new Ne(e),s=r,o=de(t);for(;o!==null;){const a=xr(s.node.children,o)||{children:{},childCount:0};s=new ih(o,s,a),t=Ae(t),o=de(t)}return s}function zr(r){return r.node.value}function sh(r,e){r.node.value=e,ad(r)}function By(r){return r.node.childCount>0}function Ok(r){return zr(r)===void 0&&!By(r)}function _a(r,e){lt(r.node.children,(t,s)=>{e(new ih(t,r,s))})}function Hy(r,e,t,s){t&&e(r),_a(r,o=>{Hy(o,e,!0)})}function Lk(r,e,t){let s=r.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function lo(r){return new Ne(r.parent===null?r.name:lo(r.parent)+"/"+r.name)}function ad(r){r.parent!==null&&Dk(r.parent,r.name,r)}function Dk(r,e,t){const s=Ok(t),o=sn(r.node.children,e);s&&o?(delete r.node.children[e],r.node.childCount--,ad(r)):!s&&!o&&(r.node.children[e]=t.node,r.node.childCount++,ad(r))}/**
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
 */const Mk=/[\[\].#$\/\u0000-\u001F\u007F]/,Uk=/[\[\].#$\u0000-\u001F\u007F]/,Uc=10*1024*1024,oh=function(r){return typeof r=="string"&&r.length!==0&&!Mk.test(r)},Wy=function(r){return typeof r=="string"&&r.length!==0&&!Uk.test(r)},Fk=function(r){return r&&(r=r.replace(/^\/*\.info(\/|$)/,"/")),Wy(r)},Vy=function(r){return r===null||typeof r=="string"||typeof r=="number"&&!bd(r)||r&&typeof r=="object"&&sn(r,".sv")},jk=function(r,e,t,s){ao(ia(r,"value"),e,t)},ao=function(r,e,t){const s=t instanceof Ne?new tT(t,r):t;if(e===void 0)throw new Error(r+"contains undefined "+Ir(s));if(typeof e=="function")throw new Error(r+"contains a function "+Ir(s)+" with contents = "+e.toString());if(bd(e))throw new Error(r+"contains "+e.toString()+" "+Ir(s));if(typeof e=="string"&&e.length>Uc/3&&sa(e)>Uc)throw new Error(r+"contains a string greater than "+Uc+" utf8 bytes "+Ir(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let o=!1,a=!1;if(lt(e,(c,h)=>{if(c===".value")o=!0;else if(c!==".priority"&&c!==".sv"&&(a=!0,!oh(c)))throw new Error(r+" contains an invalid key ("+c+") "+Ir(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);nT(s,c),ao(r,h,s),rT(s)}),o&&a)throw new Error(r+' contains ".value" child '+Ir(s)+" in addition to actual children.")}},zk=function(r,e){let t,s;for(t=0;t<e.length;t++){s=e[t];const a=$s(s);for(let c=0;c<a.length;c++)if(!(a[c]===".priority"&&c===a.length-1)){if(!oh(a[c]))throw new Error(r+"contains an invalid key ("+a[c]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(eT);let o=null;for(t=0;t<e.length;t++){if(s=e[t],o!==null&&Ht(o,s))throw new Error(r+"contains a path "+o.toString()+" that is ancestor of another path "+s.toString());o=s}},Bk=function(r,e,t,s){const o=ia(r,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(o+" must be an object containing the children to replace.");const a=[];lt(e,(c,h)=>{const p=new Ne(c);if(ao(o,h,$e(t,p)),Ud(p)===".priority"&&!Vy(h))throw new Error(o+"contains an invalid value for '"+p.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");a.push(p)}),zk(o,a)},$y=function(r,e,t,s){if(!Wy(t))throw new Error(ia(r,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},Hk=function(r,e,t,s){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),$y(r,e,t)},lh=function(r,e){if(de(e)===".info")throw new Error(r+" failed = Can't modify data under /.info/")},Wk=function(r,e){const t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!oh(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!Fk(t))throw new Error(ia(r,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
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
 */class Vk{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function ya(r,e){let t=null;for(let s=0;s<e.length;s++){const o=e[s],a=o.getPath();t!==null&&!Fd(a,t.path)&&(r.eventLists_.push(t),t=null),t===null&&(t={events:[],path:a}),t.events.push(o)}t&&r.eventLists_.push(t)}function Gy(r,e,t){ya(r,t),Ky(r,s=>Fd(s,e))}function bt(r,e,t){ya(r,t),Ky(r,s=>Ht(s,e)||Ht(e,s))}function Ky(r,e){r.recursionDepth_++;let t=!0;for(let s=0;s<r.eventLists_.length;s++){const o=r.eventLists_[s];if(o){const a=o.path;e(a)?($k(r.eventLists_[s]),r.eventLists_[s]=null):t=!1}}t&&(r.eventLists_=[]),r.recursionDepth_--}function $k(r){for(let e=0;e<r.events.length;e++){const t=r.events[e];if(t!==null){r.events[e]=null;const s=t.getEventRunner();Os&&ot("event: "+t.toString()),Di(s)}}}/**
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
 */const Gk="repo_interrupt",Kk=25;class qk{constructor(e,t,s,o){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=s,this.appCheckProvider_=o,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new Vk,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=ql(),this.transactionQueueTree_=new ih,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function Yk(r,e,t){if(r.stats_=Dd(r.repoInfo_),r.forceRestClient_||TI())r.server_=new Kl(r.repoInfo_,(s,o,a,c)=>{Ng(r,s,o,a,c)},r.authTokenProvider_,r.appCheckProvider_),setTimeout(()=>Rg(r,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Xe(t)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}r.persistentConnection_=new kn(r.repoInfo_,e,(s,o,a,c)=>{Ng(r,s,o,a,c)},s=>{Rg(r,s)},s=>{Jk(r,s)},r.authTokenProvider_,r.appCheckProvider_,t),r.server_=r.persistentConnection_}r.authTokenProvider_.addTokenChangeListener(s=>{r.server_.refreshAuthToken(s)}),r.appCheckProvider_.addTokenChangeListener(s=>{r.server_.refreshAppCheckToken(s.token)}),r.statsReporter_=xI(r.repoInfo_,()=>new PT(r.stats_,r.server_)),r.infoData_=new IT,r.infoSyncTree_=new Tg({startListening:(s,o,a,c)=>{let h=[];const p=r.infoData_.getNode(s._path);return p.isEmpty()||(h=oo(r.infoSyncTree_,s._path,p),setTimeout(()=>{c("ok")},0)),h},stopListening:()=>{}}),ah(r,"connected",!1),r.serverSyncTree_=new Tg({startListening:(s,o,a,c)=>(r.server_.listen(s,a,o,(h,p)=>{const m=c(h,p);bt(r.eventQueue_,s._path,m)}),[]),stopListening:(s,o)=>{r.server_.unlisten(s,o)}})}function Qk(r){const t=r.infoData_.getNode(new Ne(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function uo(r){return xk({timestamp:Qk(r)})}function Ng(r,e,t,s,o){r.dataUpdateCount++;const a=new Ne(e);t=r.interceptServerDataCallback_?r.interceptServerDataCallback_(e,t):t;let c=[];if(o)if(s){const p=Ml(t,m=>Ye(m));c=Ck(r.serverSyncTree_,a,p,o)}else{const p=Ye(t);c=My(r.serverSyncTree_,a,p,o)}else if(s){const p=Ml(t,m=>Ye(m));c=wk(r.serverSyncTree_,a,p)}else{const p=Ye(t);c=oo(r.serverSyncTree_,a,p)}let h=a;c.length>0&&(h=ki(r,a)),bt(r.eventQueue_,h,c)}function Rg(r,e){ah(r,"connected",e),e===!1&&t1(r)}function Jk(r,e){lt(e,(t,s)=>{ah(r,t,s)})}function ah(r,e,t){const s=new Ne("/.info/"+e),o=Ye(t);r.infoData_.updateSnapshot(s,o);const a=oo(r.infoSyncTree_,s,o);bt(r.eventQueue_,s,a)}function va(r){return r.nextWriteId_++}function Xk(r,e,t){const s=Ik(r.serverSyncTree_,e);return s!=null?Promise.resolve(s):r.server_.get(e).then(o=>{const a=Ye(o).withIndex(e._queryParams.getIndex());ld(r.serverSyncTree_,e,t,!0);let c;if(e._queryParams.loadsAllData())c=oo(r.serverSyncTree_,e._path,a);else{const h=Qs(r.serverSyncTree_,e);c=My(r.serverSyncTree_,e._path,a,h)}return bt(r.eventQueue_,e._path,c),na(r.serverSyncTree_,e,t,null,!0),a},o=>(Ui(r,"get for query "+Xe(e)+" failed: "+o),Promise.reject(new Error(o))))}function Zk(r,e,t,s,o){Ui(r,"set",{path:e.toString(),value:t,priority:s});const a=uo(r),c=Ye(t,s),h=pa(r.serverSyncTree_,e),p=nh(c,h,a),m=va(r),y=Qd(r.serverSyncTree_,e,p,m,!0);ya(r.eventQueue_,y),r.server_.put(e.toString(),c.val(!0),(w,N)=>{const P=w==="ok";P||gt("set at "+e+" failed: "+w);const A=Zn(r.serverSyncTree_,m,!P);bt(r.eventQueue_,e,A),ud(r,o,w,N)});const _=ch(r,e);ki(r,_),bt(r.eventQueue_,_,[])}function e1(r,e,t,s){Ui(r,"update",{path:e.toString(),value:t});let o=!0;const a=uo(r),c={};if(lt(t,(h,p)=>{o=!1,c[h]=zy($e(e,h),Ye(p),r.serverSyncTree_,a)}),o)ot("update() called with empty data.  Don't do anything."),ud(r,s,"ok",void 0);else{const h=va(r),p=vk(r.serverSyncTree_,e,c,h);ya(r.eventQueue_,p),r.server_.merge(e.toString(),t,(m,y)=>{const _=m==="ok";_||gt("update at "+e+" failed: "+m);const w=Zn(r.serverSyncTree_,h,!_),N=w.length>0?ki(r,e):e;bt(r.eventQueue_,N,w),ud(r,s,m,y)}),lt(t,m=>{const y=ch(r,$e(e,m));ki(r,y)}),bt(r.eventQueue_,e,[])}}function t1(r){Ui(r,"onDisconnectEvents");const e=uo(r),t=ql();td(r.onDisconnect_,Se(),(o,a)=>{const c=zy(o,a,r.serverSyncTree_,e);Ey(t,o,c)});let s=[];td(t,Se(),(o,a)=>{s=s.concat(oo(r.serverSyncTree_,o,a));const c=ch(r,o);ki(r,c)}),r.onDisconnect_=ql(),bt(r.eventQueue_,Se(),s)}function n1(r,e,t){let s;de(e._path)===".info"?s=ld(r.infoSyncTree_,e,t):s=ld(r.serverSyncTree_,e,t),Gy(r.eventQueue_,e._path,s)}function Pg(r,e,t){let s;de(e._path)===".info"?s=na(r.infoSyncTree_,e,t):s=na(r.serverSyncTree_,e,t),Gy(r.eventQueue_,e._path,s)}function r1(r){r.persistentConnection_&&r.persistentConnection_.interrupt(Gk)}function Ui(r,...e){let t="";r.persistentConnection_&&(t=r.persistentConnection_.id+":"),ot(t,...e)}function ud(r,e,t,s){e&&Di(()=>{if(t==="ok")e(null);else{const o=(t||"error").toUpperCase();let a=o;s&&(a+=": "+s);const c=new Error(a);c.code=o,e(c)}})}function i1(r,e,t,s,o,a){Ui(r,"transaction on "+e);const c={path:e,update:t,onComplete:s,status:null,order:$_(),applyLocally:a,retryCount:0,unwatcher:o,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},h=uh(r,e,void 0);c.currentInputSnapshot=h;const p=c.update(h.val());if(p===void 0)c.unwatcher(),c.currentOutputSnapshotRaw=null,c.currentOutputSnapshotResolved=null,c.onComplete&&c.onComplete(null,!1,c.currentInputSnapshot);else{ao("transaction failed: Data returned ",p,c.path),c.status=0;const m=ga(r.transactionQueueTree_,e),y=zr(m)||[];y.push(c),sh(m,y);let _;typeof p=="object"&&p!==null&&sn(p,".priority")?(_=xr(p,".priority"),j(Vy(_),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):_=(pa(r.serverSyncTree_,e)||X.EMPTY_NODE).getPriority().val();const w=uo(r),N=Ye(p,_),P=nh(N,h,w);c.currentOutputSnapshotRaw=N,c.currentOutputSnapshotResolved=P,c.currentWriteId=va(r);const A=Qd(r.serverSyncTree_,e,P,c.currentWriteId,c.applyLocally);bt(r.eventQueue_,e,A),wa(r,r.transactionQueueTree_)}}function uh(r,e,t){return pa(r.serverSyncTree_,e,t)||X.EMPTY_NODE}function wa(r,e=r.transactionQueueTree_){if(e||Ea(r,e),zr(e)){const t=Yy(r,e);j(t.length>0,"Sending zero length transaction queue"),t.every(o=>o.status===0)&&s1(r,lo(e),t)}else By(e)&&_a(e,t=>{wa(r,t)})}function s1(r,e,t){const s=t.map(m=>m.currentWriteId),o=uh(r,e,s);let a=o;const c=o.hash();for(let m=0;m<t.length;m++){const y=t[m];j(y.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),y.status=1,y.retryCount++;const _=mt(e,y.path);a=a.updateChild(_,y.currentOutputSnapshotRaw)}const h=a.val(!0),p=e;r.server_.put(p.toString(),h,m=>{Ui(r,"transaction put response",{path:p.toString(),status:m});let y=[];if(m==="ok"){const _=[];for(let w=0;w<t.length;w++)t[w].status=2,y=y.concat(Zn(r.serverSyncTree_,t[w].currentWriteId)),t[w].onComplete&&_.push(()=>t[w].onComplete(null,!0,t[w].currentOutputSnapshotResolved)),t[w].unwatcher();Ea(r,ga(r.transactionQueueTree_,e)),wa(r,r.transactionQueueTree_),bt(r.eventQueue_,e,y);for(let w=0;w<_.length;w++)Di(_[w])}else{if(m==="datastale")for(let _=0;_<t.length;_++)t[_].status===3?t[_].status=4:t[_].status=0;else{gt("transaction at "+p.toString()+" failed: "+m);for(let _=0;_<t.length;_++)t[_].status=4,t[_].abortReason=m}ki(r,e)}},c)}function ki(r,e){const t=qy(r,e),s=lo(t),o=Yy(r,t);return o1(r,o,s),s}function o1(r,e,t){if(e.length===0)return;const s=[];let o=[];const c=e.filter(h=>h.status===0).map(h=>h.currentWriteId);for(let h=0;h<e.length;h++){const p=e[h],m=mt(t,p.path);let y=!1,_;if(j(m!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),p.status===4)y=!0,_=p.abortReason,o=o.concat(Zn(r.serverSyncTree_,p.currentWriteId,!0));else if(p.status===0)if(p.retryCount>=Kk)y=!0,_="maxretry",o=o.concat(Zn(r.serverSyncTree_,p.currentWriteId,!0));else{const w=uh(r,p.path,c);p.currentInputSnapshot=w;const N=e[h].update(w.val());if(N!==void 0){ao("transaction failed: Data returned ",N,p.path);let P=Ye(N);typeof N=="object"&&N!=null&&sn(N,".priority")||(P=P.updatePriority(w.getPriority()));const U=p.currentWriteId,z=uo(r),$=nh(P,w,z);p.currentOutputSnapshotRaw=P,p.currentOutputSnapshotResolved=$,p.currentWriteId=va(r),c.splice(c.indexOf(U),1),o=o.concat(Qd(r.serverSyncTree_,p.path,$,p.currentWriteId,p.applyLocally)),o=o.concat(Zn(r.serverSyncTree_,U,!0))}else y=!0,_="nodata",o=o.concat(Zn(r.serverSyncTree_,p.currentWriteId,!0))}bt(r.eventQueue_,t,o),o=[],y&&(e[h].status=2,(function(w){setTimeout(w,Math.floor(0))})(e[h].unwatcher),e[h].onComplete&&(_==="nodata"?s.push(()=>e[h].onComplete(null,!1,e[h].currentInputSnapshot)):s.push(()=>e[h].onComplete(new Error(_),!1,null))))}Ea(r,r.transactionQueueTree_);for(let h=0;h<s.length;h++)Di(s[h]);wa(r,r.transactionQueueTree_)}function qy(r,e){let t,s=r.transactionQueueTree_;for(t=de(e);t!==null&&zr(s)===void 0;)s=ga(s,t),e=Ae(e),t=de(e);return s}function Yy(r,e){const t=[];return Qy(r,e,t),t.sort((s,o)=>s.order-o.order),t}function Qy(r,e,t){const s=zr(e);if(s)for(let o=0;o<s.length;o++)t.push(s[o]);_a(e,o=>{Qy(r,o,t)})}function Ea(r,e){const t=zr(e);if(t){let s=0;for(let o=0;o<t.length;o++)t[o].status!==2&&(t[s]=t[o],s++);t.length=s,sh(e,t.length>0?t:void 0)}_a(e,s=>{Ea(r,s)})}function ch(r,e){const t=lo(qy(r,e)),s=ga(r.transactionQueueTree_,e);return Lk(s,o=>{Fc(r,o)}),Fc(r,s),Hy(s,o=>{Fc(r,o)}),t}function Fc(r,e){const t=zr(e);if(t){const s=[];let o=[],a=-1;for(let c=0;c<t.length;c++)t[c].status===3?(j(a===c-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),a=c):t[c].status===1?(j(a===c-1,"All SENT items should be at beginning of queue."),a=c,t[c].status=3,t[c].abortReason="set"):(j(t[c].status===0,"Unexpected transaction status in abort"),t[c].unwatcher(),o=o.concat(Zn(r.serverSyncTree_,t[c].currentWriteId,!0)),t[c].onComplete&&s.push(t[c].onComplete.bind(null,new Error("set"),!1,null)));a===-1?sh(e,void 0):t.length=a+1,bt(r.eventQueue_,lo(e),o);for(let c=0;c<s.length;c++)Di(s[c])}}/**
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
 */function l1(r){let e="";const t=r.split("/");for(let s=0;s<t.length;s++)if(t[s].length>0){let o=t[s];try{o=decodeURIComponent(o.replace(/\+/g," "))}catch{}e+="/"+o}return e}function a1(r){const e={};r.charAt(0)==="?"&&(r=r.substring(1));for(const t of r.split("&")){if(t.length===0)continue;const s=t.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):gt(`Invalid query segment '${t}' in query '${r}'`)}return e}const xg=function(r,e){const t=u1(r),s=t.namespace;t.domain==="firebase.com"&&Nn(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&t.domain!=="localhost"&&Nn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||_I();const o=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new iy(t.host,t.secure,s,o,e,"",s!==t.subdomain),path:new Ne(t.pathString)}},u1=function(r){let e="",t="",s="",o="",a="",c=!0,h="https",p=443;if(typeof r=="string"){let m=r.indexOf("//");m>=0&&(h=r.substring(0,m-1),r=r.substring(m+2));let y=r.indexOf("/");y===-1&&(y=r.length);let _=r.indexOf("?");_===-1&&(_=r.length),e=r.substring(0,Math.min(y,_)),y<_&&(o=l1(r.substring(y,_)));const w=a1(r.substring(Math.min(r.length,_)));m=e.indexOf(":"),m>=0?(c=h==="https"||h==="wss",p=parseInt(e.substring(m+1),10)):m=e.length;const N=e.slice(0,m);if(N.toLowerCase()==="localhost")t="localhost";else if(N.split(".").length<=2)t=N;else{const P=e.indexOf(".");s=e.substring(0,P).toLowerCase(),t=e.substring(P+1),a=s}"ns"in w&&(a=w.ns)}return{host:e,port:p,domain:t,subdomain:s,secure:c,scheme:h,pathString:o,namespace:a}};/**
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
 */class c1{constructor(e,t,s,o){this.eventType=e,this.eventRegistration=t,this.snapshot=s,this.prevName=o}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Xe(this.snapshot.exportVal())}}class d1{constructor(e,t,s){this.eventRegistration=e,this.error=t,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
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
 */class Jy{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return j(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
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
 */class dh{constructor(e,t,s,o){this._repo=e,this._path=t,this._queryParams=s,this._orderByCalled=o}get key(){return me(this._path)?null:Ud(this._path)}get ref(){return new fn(this._repo,this._path)}get _queryIdentifier(){const e=mg(this._queryParams),t=Od(e);return t==="{}"?"default":t}get _queryObject(){return mg(this._queryParams)}isEqual(e){if(e=Ot(e),!(e instanceof dh))return!1;const t=this._repo===e._repo,s=Fd(this._path,e._path),o=this._queryIdentifier===e._queryIdentifier;return t&&s&&o}toJSON(){return this.toString()}toString(){return this._repo.toString()+ZI(this._path)}}class fn extends dh{constructor(e,t){super(e,t,new Hd,!1)}get parent(){const e=fy(this._path);return e===null?null:new fn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Ni{constructor(e,t,s){this._node=e,this.ref=t,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new Ne(e),s=cd(this.ref,e);return new Ni(this._node.getChild(t),s,He)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,o)=>e(new Ni(o,cd(this.ref,s),He)))}hasChild(e){const t=new Ne(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function fe(r,e){return r=Ot(r),r._checkNotDeleted("ref"),e!==void 0?cd(r._root,e):r._root}function cd(r,e){return r=Ot(r),de(r._path)===null?Hk("child","path",e):$y("child","path",e),new fn(r._repo,$e(r._path,e))}function ra(r){return lh("remove",r._path),kt(r,null)}function kt(r,e){r=Ot(r),lh("set",r._path),jk("set",e,r._path);const t=new Ai;return Zk(r._repo,r._path,e,null,t.wrapCallback(()=>{})),t.promise}function Fi(r,e){Bk("update",e,r._path);const t=new Ai;return e1(r._repo,r._path,e,t.wrapCallback(()=>{})),t.promise}function rn(r){r=Ot(r);const e=new Jy(()=>{}),t=new Sa(e);return Xk(r._repo,r,t).then(s=>new Ni(s,new fn(r._repo,r._path),r._queryParams.getIndex()))}class Sa{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){const s=t._queryParams.getIndex();return new c1("value",this,new Ni(e.snapshotNode,new fn(t._repo,t._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new d1(this,e,t):null}matches(e){return e instanceof Sa?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function h1(r,e,t,s,o){let a;if(typeof s=="object"&&(a=void 0,o=s),typeof s=="function"&&(a=s),o&&o.onlyOnce){const p=t,m=(y,_)=>{Pg(r._repo,r,h),p(y,_)};m.userCallback=t.userCallback,m.context=t.context,t=m}const c=new Jy(t,a||void 0),h=new Sa(c);return n1(r._repo,r,h),()=>Pg(r._repo,r,h)}function Nr(r,e,t,s){return h1(r,"value",e,t,s)}dk(fn);gk(fn);/**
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
 */const f1="FIREBASE_DATABASE_EMULATOR_HOST",dd={};let p1=!1;function m1(r,e,t,s){const o=e.lastIndexOf(":"),a=e.substring(0,o),c=Xs(a);r.repoInfo_=new iy(e,c,r.repoInfo_.namespace,r.repoInfo_.webSocketOnly,r.repoInfo_.nodeAdmin,r.repoInfo_.persistenceKey,r.repoInfo_.includeNamespaceInQueryParams,!0,t),s&&(r.authTokenProvider_=s)}function g1(r,e,t,s,o){let a=s||r.options.databaseURL;a===void 0&&(r.options.projectId||Nn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),ot("Using default host for project ",r.options.projectId),a=`${r.options.projectId}-default-rtdb.firebaseio.com`);let c=xg(a,o),h=c.repoInfo,p;typeof process<"u"&&Jm&&(p=Jm[f1]),p?(a=`http://${p}?ns=${h.namespace}`,c=xg(a,o),h=c.repoInfo):c.repoInfo.secure;const m=new NI(r.name,r.options,e);Wk("Invalid Firebase Database URL",c),me(c.path)||Nn("Database URL must point to the root of a Firebase Database (not including a child path).");const y=y1(h,r,m,new kI(r,t));return new v1(y,r)}function _1(r,e){const t=dd[e];(!t||t[r.key]!==r)&&Nn(`Database ${e}(${r.repoInfo_}) has already been deleted.`),r1(r),delete t[r.key]}function y1(r,e,t,s){let o=dd[e.name];o||(o={},dd[e.name]=o);let a=o[r.toURLString()];return a&&Nn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),a=new qk(r,p1,t,s),o[r.toURLString()]=a,a}class v1{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(Yk(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new fn(this._repo,Se())),this._rootInternal}_delete(){return this._rootInternal!==null&&(_1(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Nn("Cannot call "+e+" on a deleted database.")}}function Ag(r=o_(),e){const t=Cd(r,"database").getImmediate({identifier:e});if(!t._instanceStarted){const s=b0("database");s&&w1(t,...s)}return t}function w1(r,e,t,s={}){r=Ot(r),r._checkNotDeleted("useEmulator");const o=`${e}:${t}`,a=r._repoInternal;if(r._instanceStarted){if(o===r._repoInternal.repoInfo_.host&&Ar(s,a.repoInfo_.emulatorOptions))return;Nn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let c;if(a.repoInfo_.nodeAdmin)s.mockUserToken&&Nn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),c=new bl(bl.OWNER);else if(s.mockUserToken){const h=typeof s.mockUserToken=="string"?s.mockUserToken:O0(s.mockUserToken,r.app.options.projectId);c=new bl(h)}Xs(e)&&n_(e),m1(a,o,s,c)}/**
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
 */function E1(r){hI(Oi),wi(new br("database",(e,{instanceIdentifier:t})=>{const s=e.getProvider("app").getImmediate(),o=e.getProvider("auth-internal"),a=e.getProvider("app-check-internal");return g1(s,o,a,t)},"PUBLIC").setMultipleInstances(!0)),tr(Xm,Zm,r),tr(Xm,Zm,"esm2020")}/**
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
 */const S1={".sv":"timestamp"};function Fs(){return S1}/**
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
 */class C1{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function I1(r,e,t){if(r=Ot(r),lh("Reference.transaction",r._path),r.key===".length"||r.key===".keys")throw"Reference.transaction failed: "+r.key+" is a read-only object.";const s=!0,o=new Ai,a=(h,p,m)=>{let y=null;h?o.reject(h):(y=new Ni(m,new fn(r._repo,r._path),He),o.resolve(new C1(p,y)))},c=Nr(r,()=>{});return i1(r._repo,r._path,e,a,c,s),o.promise}/**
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
 */kn.prototype.simpleListen=function(r,e){this.sendRequest("q",{p:r},e)};kn.prototype.echo=function(r,e){this.sendRequest("echo",{d:r},e)};E1();function bg(r){return r instanceof Uint8Array||ArrayBuffer.isView(r)&&r.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in r&&r.BYTES_PER_ELEMENT===1}const Ri=r=>r?`"${r}" `:"",hd=(r,e)=>Object.prototype.hasOwnProperty.call(r,e);function zt(r,e=""){if(typeof r!="number")throw new TypeError(Ri(e)+"expected number, got "+typeof r);if(!Number.isSafeInteger(r)||r<0)throw new RangeError(Ri(e)+"expected integer >= 0, got "+r);return r}function Ca(r,e="outputLen"){if(zt(r,e),r>=2**29)throw new RangeError(Ri(e)+"expected fewer than 2^29 bytes");return r}function T1(r,e=""){if(typeof r!="boolean")throw new TypeError(Ri(e)+"expected boolean, got type="+typeof r);return r}function Br(r,e,t=""){if(bg(r)&&e===void 0)return r;const s=bg(r),o="",a=s?`length=${r.length}`:`type=${typeof r}`,c=Ri(t)+"expected Uint8Array"+o+", got "+a;throw s?new RangeError(c):new TypeError(c)}function k1(r){return Uint8Array.from(Br(r))}function N1(r){if(typeof r!="function"||typeof r.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(r,"tupleMode")&&r.tupleMode)throw new TypeError("expected a byte-stream hash");if(zt(r.outputLen),zt(r.blockLen),r.outputLen<1||r.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}const R1=(r,e)=>{if(r===null||typeof r!="object"||Array.isArray(r)||Object.prototype.toString.call(r)!=="[object Object]")throw new TypeError(Ri(e==="object"?"":e)+"expected object, got type="+typeof r)},Og=(r,e)=>{if(R1(r,e),ArrayBuffer.isView(r))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(hd(r,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function js(r,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(r.destroyed)throw new Error("hash was destroyed");if(e&&r.finished)throw new Error("digest() was already called")}function Xy(r,e){Br(r,void 0,"output");const t=e.outputLen;if(!(r.length>=t))throw new RangeError('"output" expected length >= '+t)}function P1(r){return new Int32Array(r.buffer,r.byteOffset,Math.floor(r.byteLength/4))}function nn(...r){for(let e=0;e<r.length;e++)r[e].fill(0)}function fd(r){return new DataView(r.buffer,r.byteOffset,r.byteLength)}const x1=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function A1(r){return r<<24&4278190080|r<<8&16711680|r>>>8&65280|r>>>24&255}function b1(r){for(let e=0;e<r.length;e++)r[e]=A1(r[e]);return r}const O1=x1?r=>r:b1,Zy=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",L1=Array.from({length:256},(r,e)=>e.toString(16).padStart(2,"0"));function ev(r){if(Br(r),Zy)return r.toHex();const e=[];let t="";for(const s of r)e.push(L1[s]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")}function Lg(r){return r>=48&&r<=57?r-48:r>=65&&r<=70?r-55:r>=97&&r<=102?r-87:void 0}function D1(r){if(typeof r!="string")throw new TypeError("hex string expected, got "+typeof r);if(Zy)try{return Uint8Array.fromHex(r)}catch(o){throw o instanceof SyntaxError?new RangeError(o.message):o}const e=r.length,t=e/2;if(e%2)throw new RangeError("hex string expected, got unpadded hex of length "+e);const s=new Uint8Array(t);for(let o=0,a=0;o<t;o++,a+=2){const c=Lg(r.charCodeAt(a)),h=Lg(r.charCodeAt(a+1));if(c===void 0||h===void 0){const p=r[a]+r[a+1];throw new RangeError('hex string expected, got non-hex character "'+p+'" at index '+a)}s[o]=c*16+h}return s}function M1(r){if(typeof r!="string")throw new TypeError("string expected");const e=new TextEncoder().encode(r);try{return new Uint8Array(e)}finally{nn(e)}}function pd(r,e=""){return typeof r=="string"?M1(r):Br(r,void 0,e)}function U1(r,e,t="opts",s=[]){Og(r,"defaults"),e!==void 0&&Og(e,t);const o=Object.assign(Object.create(null),r,e);if(e===void 0)return o;const a=Object.getPrototypeOf(e);if((a===Object.prototype||a===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return o;for(const c of s.concat(Object.keys(r)))if(hd(e,c))Object.prototype.propertyIsEnumerable.call(e,c)||(o[c]=e[c]);else if(c in e){for(let h=a;h!==null;h=Object.getPrototypeOf(h))if(hd(h,c)){if(h===Object.prototype)break;throw new TypeError(`"${c}" option must be an own property`)}}return o}function F1(r,e){try{return Ca(r.outputLen),r.update(e).digest()}catch(t){throw r.destroy(),t}}function j1(r){let e;try{return e=new Uint8Array(Ca(r.outputLen)),r.digestInto(e),e}catch(t){throw e&&nn(e),r.destroy(),t}}function z1(r,e,t){const s=e(void 0);return r.outputLen=s.outputLen,r.blockLen=s.blockLen,r.canXOF=s.canXOF,r.create=o=>e(o),t&&Object.assign(r,t),Object.freeze(r)}function B1(r,e){return z1((s,o)=>{const a=r(o);try{return a.update(s).digest()}catch(c){throw a.destroy(),c}},r,e)}class Dg{constructor(e,t){_e(this,"oHash");_e(this,"iHash");_e(this,"blockLen");_e(this,"outputLen");_e(this,"canXOF",!1);_e(this,"finished",!1);_e(this,"destroyed",!1);if(N1(e),Br(t,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const s=this.blockLen,o=new Uint8Array(s);let a,c;try{if(t.length>s){const h=e.create();try{a=new Uint8Array(Ca(h.outputLen)),h.update(t).digestInto(a)}finally{h.destroy()}}o.set(a??t);for(let h=0;h<o.length;h++)o[h]^=54;this.iHash.update(o),this.oHash=c=e.create();for(let h=0;h<o.length;h++)o[h]^=106;c.update(o)}catch(h){throw this.iHash.destroy(),c==null||c.destroy(),h}finally{nn(o),a&&nn(a)}}update(e){return js(this),this.iHash.update(e),this}digestInto(e){js(this),Xy(e,this),this.finished=!0;const t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return js(this),j1(this)}_cloneInto(e){const t=e;e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:s,iHash:o,finished:a,destroyed:c,blockLen:h,outputLen:p,canXOF:m}=this;return e=e,e.finished=a,e.destroyed=c,e.blockLen=h,e.outputLen=p,e.canXOF=m,e.oHash=s._cloneInto(t==null?void 0:t.oHash),e.iHash=o._cloneInto(t==null?void 0:t.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const H1=(()=>{const r=((e,t,s)=>F1(new Dg(e,t),s));return r.create=(e,t)=>new Dg(e,t),r})(),W1=r=>r/2**32|0,V1=r=>r>>>0;function $1(r,e,t,s){const o=W1(t),a=V1(t);r.setUint32(e,s?a:o,s),r.setUint32(e+4,s?o:a,s)}class G1{constructor(e,t,s,o){_e(this,"blockLen");_e(this,"outputLen");_e(this,"canXOF",!1);_e(this,"padOffset");_e(this,"isLE");_e(this,"buffer");_e(this,"view");_e(this,"finished",!1);_e(this,"length",0);_e(this,"pos",0);_e(this,"destroyed",!1);zt(e,"blockLen"),zt(t,"outputLen"),zt(s,"padOffset"),T1(o,"isLE"),this.blockLen=e,this.outputLen=t,this.padOffset=s,this.isLE=o,this.buffer=new Uint8Array(e),this.view=fd(this.buffer)}update(e){js(this),Br(e);const{view:t,buffer:s,blockLen:o}=this,a=e.length;let c=!1;for(let h=0;h<a;){const p=Math.min(o-this.pos,a-h);if(p===o){if(a-h<2*o&&e.byteLength-h>=o){s.set(a===o?e:e.subarray(h,h+o)),this.process(t,0),s.fill(0),h+=o,c=!0;continue}const m=fd(e);for(;o<=a-h;h+=o)this.process(m,h);c=!0;continue}s.set(h===0&&p===a?e:e.subarray(h,h+p),this.pos),this.pos+=p,h+=p,this.pos===o&&(this.process(t,0),this.pos=0,c=!0)}return this.length+=e.length,c&&this.roundClean(),this}digestInto(e){js(this),Xy(e,this),this.finished=!0;const{buffer:t,view:s,blockLen:o,isLE:a}=this;let{pos:c}=this;t[c++]=128,t.fill(0,c),this.padOffset>o-c&&(this.process(s,0),t.fill(0)),$1(s,o-8,this.length*8,a),this.process(s,0),this.roundClean();const h=this.outputLen,p=h/4,m=this.get();if(h%4||p>m.length)throw new Error("invalid outputLen");for(let y=0,_=0;y<p;y++,_+=4){const w=m[y];a?(e[_]=w,e[_+1]=w>>>8,e[_+2]=w>>>16,e[_+3]=w>>>24):(e[_]=w>>>24,e[_+1]=w>>>16,e[_+2]=w>>>8,e[_+3]=w)}}digest(){const{buffer:e,outputLen:t}=this;this.digestInto(e);const s=e.slice(0,t);return this.destroy(),s}_cloneIntoMeta(e){const{buffer:t,length:s,finished:o,destroyed:a,pos:c}=this;return e.destroyed=a,e.finished=o,e.length=s,e.pos=c,c&&e.buffer.set(t),e}clone(){return this._cloneInto()}}function tv(r,e,t){let s=0;for(let o=2,a=0;a<r.length;o++){let c=2;for(;o%c;)c++;if(c===o){const h=e(o)%1*4294967296|0;r[a++]=h,s=(s<<5)-s+h|0}}if(s!==t)throw new Error("invalid SHA2 constants");return r}const K1=tv(new Uint32Array(8),Math.sqrt,-1516613119),Mg=tv(new Int32Array(64),Math.cbrt,-366505483),jc=new Int32Array(new ArrayBuffer(64));function q1(r,e){let t=r[0],s=r[1],o=r[2],a=r[3],c=r[4],h=r[5],p=r[6],m=r[7],y=0,_=0;for(let w=0;w<64;w+=2){const N=w&15;let P=e[N];if(w>=16){const z=e[N+1&15],$=e[N+14&15];P=(P+((z>>>7|z<<25)^(z>>>18|z<<14)^z>>>3)|0)+(e[N+9&15]+(($>>>17|$<<15)^($>>>19|$<<13)^$>>>10)|0)|0,e[N]=P}y=((m+Mg[w]|0)+P|0)+(p^c&(h^p))|0,y=y+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,_=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&s^o&(t^s))|0,m=p,p=h,h=c,c=a+y|0,a=o,o=s,s=t,t=y+_|0;const A=w+1&15;let U=e[A];if(w>=16){const z=e[A+1&15],$=e[A+14&15];U=(U+((z>>>7|z<<25)^(z>>>18|z<<14)^z>>>3)|0)+(e[A+9&15]+(($>>>17|$<<15)^($>>>19|$<<13)^$>>>10)|0)|0,e[A]=U}y=((m+Mg[w+1]|0)+U|0)+(p^c&(h^p))|0,y=y+((c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7))|0,_=((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+(t&s^o&(t^s))|0,m=p,p=h,h=c,c=a+y|0,a=o,o=s,s=t,t=y+_|0}r[0]=t+r[0]|0,r[1]=s+r[1]|0,r[2]=o+r[2]|0,r[3]=a+r[3]|0,r[4]=c+r[4]|0,r[5]=h+r[5]|0,r[6]=p+r[6]|0,r[7]=m+r[7]|0}class Y1 extends G1{constructor(t,s){super(64,t,8,!1);_e(this,"S");const o=new Int32Array(8);o.set(s),this.S=o}get(){return this.S}_cloneInto(t){return(t||(t=new this.constructor)).S.set(this.S),this._cloneIntoMeta(t)}process(t,s){for(let o=0;o<16;o++,s+=4)jc[o]=t.getInt32(s,!1);q1(this.S,jc)}roundClean(){for(let t=0;t<16;t++)jc[t]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let t=0;t<8;t++)this.S[t]=0}}class Q1 extends Y1{constructor(){super(32,K1)}}const Ug=O1,J1=B1(()=>new Q1);function nv(r,e,t,s){const o=pd(r,"password");try{const a=pd(e,"salt");try{const c=s??new Uint8Array(t),{iHash:h,oHash:p,outputLen:m}=H1.create(J1,o),y=new Uint8Array(m),_=new Uint8Array(4),w=fd(_),N=h._cloneInto().update(a),P=p._cloneInto();h._cloneInto,p._cloneInto;for(let A=1,U=0;U<t;A++,U+=m){const z=c.subarray(U,U+m);w.setInt32(0,A,!1),N._cloneInto(P).update(_).digestInto(y),p._cloneInto(P).update(y).digestInto(y),z.set(y.subarray(0,z.length))}return h.destroy(),p.destroy(),N.destroy(),P.destroy(),nn(y),c}finally{typeof e=="string"&&nn(a)}}finally{typeof r=="string"&&nn(o)}}const X1=1073743872;function zc(r,e,t,s,o){let a=s,c=s+16*o;const h=e+(2*o-1)*16;let p=r[h],m=r[h+1],y=r[h+2],_=r[h+3],w=r[h+4],N=r[h+5],P=r[h+6],A=r[h+7],U=r[h+8],z=r[h+9],$=r[h+10],ue=r[h+11],ae=r[h+12],le=r[h+13],G=r[h+14],ne=r[h+15];for(let pe=0;pe<2*o;pe++){p^=r[e],m^=r[e+1],y^=r[e+2],_^=r[e+3],w^=r[e+4],N^=r[e+5],P^=r[e+6],A^=r[e+7],U^=r[e+8],z^=r[e+9],$^=r[e+10],ue^=r[e+11],ae^=r[e+12],le^=r[e+13],G^=r[e+14],ne^=r[e+15],e+=16;let be=p,Re=m,Z=y,re=_,Oe=w,We=N,Le=P,De=A,ve=U,B=z,q=$,O=ue,C=ae,b=le,ie=G,oe=ne;for(let ge=0;ge<4;ge++){{const x=be+C|0;Oe^=x<<7|x>>>25}{const x=Oe+be|0;ve^=x<<9|x>>>23}{const x=ve+Oe|0;C^=x<<13|x>>>19}{const x=C+ve|0;be^=x<<18|x>>>14}{const x=We+Re|0;B^=x<<7|x>>>25}{const x=B+We|0;b^=x<<9|x>>>23}{const x=b+B|0;Re^=x<<13|x>>>19}{const x=Re+b|0;We^=x<<18|x>>>14}{const x=q+Le|0;ie^=x<<7|x>>>25}{const x=ie+q|0;Z^=x<<9|x>>>23}{const x=Z+ie|0;Le^=x<<13|x>>>19}{const x=Le+Z|0;q^=x<<18|x>>>14}{const x=oe+O|0;re^=x<<7|x>>>25}{const x=re+oe|0;De^=x<<9|x>>>23}{const x=De+re|0;O^=x<<13|x>>>19}{const x=O+De|0;oe^=x<<18|x>>>14}{const x=be+re|0;Re^=x<<7|x>>>25}{const x=Re+be|0;Z^=x<<9|x>>>23}{const x=Z+Re|0;re^=x<<13|x>>>19}{const x=re+Z|0;be^=x<<18|x>>>14}{const x=We+Oe|0;Le^=x<<7|x>>>25}{const x=Le+We|0;De^=x<<9|x>>>23}{const x=De+Le|0;Oe^=x<<13|x>>>19}{const x=Oe+De|0;We^=x<<18|x>>>14}{const x=q+B|0;O^=x<<7|x>>>25}{const x=O+q|0;ve^=x<<9|x>>>23}{const x=ve+O|0;B^=x<<13|x>>>19}{const x=B+ve|0;q^=x<<18|x>>>14}{const x=oe+ie|0;C^=x<<7|x>>>25}{const x=C+oe|0;b^=x<<9|x>>>23}{const x=b+C|0;ie^=x<<13|x>>>19}{const x=ie+b|0;oe^=x<<18|x>>>14}}const ee=pe&1?c:a;p=p+be|0,t[ee]=p,m=m+Re|0,t[ee+1]=m,y=y+Z|0,t[ee+2]=y,_=_+re|0,t[ee+3]=_,w=w+Oe|0,t[ee+4]=w,N=N+We|0,t[ee+5]=N,P=P+Le|0,t[ee+6]=P,A=A+De|0,t[ee+7]=A,U=U+ve|0,t[ee+8]=U,z=z+B|0,t[ee+9]=z,$=$+q|0,t[ee+10]=$,ue=ue+O|0,t[ee+11]=ue,ae=ae+C|0,t[ee+12]=ae,le=le+b|0,t[ee+13]=le,G=G+ie|0,t[ee+14]=G,ne=ne+oe|0,t[ee+15]=ne,pe&1?c+=16:a+=16}}function Z1(r,e,t){const s=U1({dkLen:32,asyncTick:10,maxmem:X1},t,"opts",["N","r","p","onProgress"]),{N:o,r:a,p:c,dkLen:h,asyncTick:p,maxmem:m,onProgress:y}=s;if(zt(o,"N"),zt(a,"r"),zt(c,"p"),zt(h,"dkLen"),zt(p,"asyncTick"),zt(m,"maxmem"),y!==void 0&&typeof y!="function")throw new TypeError('"onProgress" must be a function');if(a<1)throw new Error('"r" expected integer >= 1');const _=128*a,w=_/4,N=Math.pow(2,32);if(o<=1||(o&o-1)!==0||o>N)throw new Error('"N" expected a power of 2, and 2^1 <= N <= 2^32');if(c<1||c>(N-1)*32/_)throw new Error('"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)');if(h<1||h>(N-1)*32)throw new RangeError('"dkLen" expected integer 1..(2^32 - 1) * 32');Ca(h,"dkLen");const P=_*(o+c+1);if(P>m)throw new RangeError('"maxmem" limit was hit: memUsed(128*r*(N+p+1))='+P+", maxmem="+m);if(h>m)throw new RangeError('"maxmem" limit was hit: dkLen='+h+", maxmem="+m);const A=pd(r,"password");typeof e!="string"&&Br(e,void 0,"salt");const U=typeof r=="string"?A:k1(A);let z,$,ue;try{const G=new Uint8Array(_*c);z=G,nv(U,e,G.length,G),$=new Int32Array(w*o),ue=new Int32Array(w)}catch(G){throw nn(U),z&&nn(z),G}const ae=P1(z);let le;if(y){const G=2*o*c,ne=Math.max(Math.floor(G/1e4),1);let pe=0;le=()=>{if(pe++,y&&(!(pe%ne)||pe===G))try{y(pe/G)}catch(be){throw nn(z,$,ue,U),be}}}return{N:o,r:a,p:c,dkLen:h,blockSize32:w,V:$,B32:ae,B:z,tmp:ue,pwd:U,blockMixCb:le,asyncTick:p}}function eN(r,e,t,s,o){try{return nv(r,t,e)}finally{nn(t,s,o,r)}}function tN(r,e,t){const{N:s,r:o,p:a,dkLen:c,blockSize32:h,V:p,B32:m,B:y,tmp:_,pwd:w,blockMixCb:N}=Z1(r,e,t);Ug(m);const P=s-1;for(let A=0;A<a;A++){const U=h*A;for(let le=0;le<h;le++)p[le]=m[U+le];for(let le=0,G=0;le<s-1;le++)zc(p,G,p,G+=h,o),N&&N();zc(p,(s-1)*h,m,U,o),N&&N();let z=m,$=U,ue=_,ae=0;for(let le=0;le<s;le++){const ne=((z[$+h-16]&P)>>>0)*h;for(let Re=0;Re<h;Re+=8){const Z=$+Re,re=ne+Re;z[Z]^=p[re],z[Z+1]^=p[re+1],z[Z+2]^=p[re+2],z[Z+3]^=p[re+3],z[Z+4]^=p[re+4],z[Z+5]^=p[re+5],z[Z+6]^=p[re+6],z[Z+7]^=p[re+7]}zc(z,$,ue,ae,o);const pe=z;z=ue,ue=pe;const be=$;$=ae,ae=be,N&&N()}}return Ug(m),eN(w,c,y,p,_)}const Fg=["Your oldest golf hat that you still wear","The best drink pour in your house right now","The most questionable item in your garage","Something in your house older than 1995","The worst pair of shoes you refuse to throw out","Your go-to bachelor dinner snack","The most useless gadget or tool you own","Your thermostat, flexed like a trophy","The most chaotic cord pile or junk drawer in the house","Something you definitely overpaid for","Your best patio or backyard view","Your oldest ticket stub, scorecard, or program","The oldest T-shirt you still refuse to retire","Your most beat-up remote control","The weirdest thing currently in your fridge","Your car keys next to the most random thing on your keychain","The oldest hat in your closet","Your most prized piece of man-cave decor","A receipt for something you absolutely did not need","The most dad-looking item you own","Your grill, looking its absolute best","The oldest pair of sunglasses you still wear","Your laziest couch setup, fully loaded","Something you have owned since college","The most random thing you have ever won in a raffle or bet","Your favorite coffee mug, battle scars included","The tool you have owned the longest","Your most embarrassing piece of clothing from the early 2000s","The biggest pile of stuff you swore you would organize","Your oldest pair of jeans","The best snack stash you are hiding from everyone","Something signed, framed, or collectible you are proud of","Your worst haircut photo, if you dare","The most over-engineered thing in your house"],jg=["Your oldest golf club","The scorecard from your best round ever","Your favorite golf ball marker or divot tool","Your most worn-out golf glove","A piece of gear from your favorite team","Your oldest sports jersey","The golf hat with the best story behind it","Your luckiest golf accessory","A trophy, medal, or award you won","Your ugliest golf shirt","The most clubs crammed into one golf bag","Your fantasy football trophy or punishment item","A signed sports item or autograph","Your game-day setup: TV, snacks, and seat","The oldest golf ball you still have","Your putting green, mat, or backyard practice setup","The ugliest golf headcover you own"],zg=["The best drink in your hand right now","Your fanciest bottle","The saddest leftovers in your fridge","Your go-to late-night snack","The best charcuterie or snack board you can build in 2 minutes","Your favorite hot sauce","The oldest thing in your pantry","Your coffee setup, barista-level or not","The most creative cocktail you can make","Your best BBQ or smoked meat, past or present","The weirdest snack combo you actually enjoy","Your beer fridge, cooler, or drink stash","A pizza that deserves respect","Your favorite glass, mug, or tumbler","The spiciest thing you own","Your best tailgate food"],md=[{id:"classic",label:"Classic Crew",blurb:Fg.length+" guy-at-home bounties",prompts:Fg},{id:"sports",label:"Sports & Golf",blurb:jg.length+" clubs, jerseys & trophies",prompts:jg},{id:"drinks",label:"Drinks & Eats",blurb:zg.length+" pours, snacks & grill shots",prompts:zg}];function hh(r){return md.find(e=>e.id===r)??md[0]}const nN={apiKey:"AIzaSyALDF-z2uZONruRz2EXbJAfWKHnW4FS5qA",authDomain:"thirstyfrog-e2aed.firebaseapp.com",databaseURL:"https://thirstyfrog-e2aed-default-rtdb.firebaseio.com",projectId:"thirstyfrog-e2aed",appId:"1:656084503103:web:aca5e6473fd2b920ec868a"},rN="bounty",fh="bounty-user",Pr="bounty-room",Bg=12,iN="https://torii-bounty-judge.toriipredict.workers.dev/judge",sN=["HUNT","GOLD","LOOT","CREW","GOLF","BROS","DUDE","CASH","FAST","SNAP","PIC","SHOT","POSE","CLUB","BIRD","ACE","PAR","BEER","GRUB","KING"],oN=/^[\p{L}\p{N}][\p{L}\p{N} '’-]*$/u;function lN(r){return r.trim().replace(/\s+/g," ").toLowerCase()}function Ol(r){return r.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)}let Hg=!1,kl=null,rv=0;function ht(){if(!Hg){qE().length||s_(nN);const r=Ag();Nr(fe(r,".info/serverTimeOffset"),e=>{const t=e.val();typeof t=="number"&&(rv=t)}),Hg=!0}return{auth:dI(),db:Ag()}}function Zt(){return Date.now()+rv}async function Ia(){const{auth:r}=ht();return r.currentUser?r.currentUser:(kl||(kl=VS(r).then(e=>e.user).catch(e=>{throw kl=null,e})),kl)}function aN(){try{const r=localStorage.getItem(fh);if(!r)return null;const e=JSON.parse(r);return e!=null&&e.id&&(e!=null&&e.displayName)?e:null}catch{return null}}function uN(){localStorage.removeItem(fh),localStorage.removeItem(Pr)}function Wg(r,e){return ev(tN(r,D1(e),{N:16384,r:8,p:1,dkLen:32}))}function Vg(r){const e=new Uint8Array(r);return crypto.getRandomValues(e),ev(e)}async function cN(r,e){const t=r.trim().replace(/\s+/g," "),s=lN(t);if(t.length<2||t.length>16)throw new Error("Use a name between 2 and 16 characters.");if(!oN.test(t))throw new Error("Use letters, numbers, spaces, or hyphens in your name.");if(!/^\d{4}$/.test(e.trim()))throw new Error("PIN must be 4 digits.");await Ia();const{db:o}=ht(),a=fe(o,"gamenight/users/"+s),c=await rn(a);let h;if(c.exists()){const p=c.val();if(Wg(e.trim(),p.pinSalt)!==p.pinHash)throw new Error("Wrong PIN for that name.");h={id:p.id,nameNorm:p.nameNorm,displayName:p.displayName}}else{const p=Vg(16),m=Vg(8),y={id:m,nameNorm:s,displayName:t,pinSalt:p,pinHash:Wg(e.trim(),p),createdAt:Zt()};await kt(a,y),h={id:m,nameNorm:s,displayName:t}}return localStorage.setItem(fh,JSON.stringify(h)),h}const dN=[5,8,12,0];function ye(r){return rN+"/rooms/"+r}async function ji(r,e,t){try{const{db:s}=ht();await kt(fe(s,"gamesLive/bounty/"+r),{phase:e,players:t,updatedAt:Zt()})}catch{}}async function hN(){const{db:r}=ht(),e=[...sN].sort(()=>Math.random()-.5);for(const s of e)if(!(await rn(fe(r,ye(s)+"/meta"))).exists())return s;const t="ABCDEFGHJKLMNPQRSTUVWXYZ";for(let s=0;s<20;s+=1){let o="";for(let c=0;c<4;c+=1)o+=t[Math.floor(Math.random()*t.length)];if(!(await rn(fe(r,ye(o)+"/meta"))).exists())return o}throw new Error("Could not find a free room code. Try again.")}async function iv(r){const e=await Ia(),{db:t}=ht(),s=await hN(),o=Zt(),a={code:s,hostId:r.id,phase:"lobby",round:0,totalRounds:8,scoringMode:"speed_ladder",deck:"classic",createdAt:o};return(await I1(fe(t,ye(s)+"/meta"),h=>h===null?a:void 0)).committed?(await kt(fe(t,ye(s)+"/members/"+e.uid),r.id),await kt(fe(t,ye(s)+"/players/"+r.id),{id:r.id,name:r.displayName,uid:e.uid,joinedAt:o}),await kt(fe(t,ye(s)+"/presence/"+r.id),{online:!0,at:o}),await ji(s,"lobby",1),localStorage.setItem(Pr,s),s):iv(r)}async function fN(r,e){var w;const t=Ol(r);if(t.length<3)throw new Error("Enter a room code (e.g. HUNT).");const s=await Ia(),{db:o}=ht(),a=await rn(fe(o,ye(t)+"/meta"));if(!a.exists())throw new Error("No bounty room found with code "+t+".");const c=a.val(),p=(await rn(fe(o,ye(t)+"/players"))).val()??{},m=!!p[e.id];if(!m&&Object.keys(p).length>=Bg)throw new Error("This room is full ("+Bg+" players max).");const y=Zt();await kt(fe(o,ye(t)+"/members/"+s.uid),e.id),await kt(fe(o,ye(t)+"/players/"+e.id),{id:e.id,name:e.displayName,uid:s.uid,joinedAt:((w=p[e.id])==null?void 0:w.joinedAt)??y}),await kt(fe(o,ye(t)+"/presence/"+e.id),{online:!0,at:y});const _=m?Object.keys(p).length:Object.keys(p).length+1;return await ji(t,c.phase,_),localStorage.setItem(Pr,t),t}function pN(r,e){const{db:t}=ht(),s=fe(t,ye(r)+"/presence/"+e),o=fe(t,".info/connected"),a=Nr(o,h=>{h.val()===!0&&kt(s,{online:!0,at:Fs()}).catch(()=>{})}),c=window.setInterval(()=>{document.visibilityState==="visible"&&kt(s,{online:!0,at:Fs()}).catch(()=>{})},6e4);return()=>{a(),window.clearInterval(c),kt(s,{online:!1,at:Fs()}).catch(()=>{})}}function mN(r,e){const{db:t}=ht();let s=null,o={},a={},c={},h=!1;const p=()=>{if(h){if(!s){e(null);return}e({meta:s,players:o,presence:a,rounds:c})}},m=Nr(fe(t,ye(r)+"/meta"),N=>{s=N.exists()?N.val():null,h=!0,p()},()=>{h=!0,s=null,p()}),y=Nr(fe(t,ye(r)+"/players"),N=>{o=N.val()??{},p()}),_=Nr(fe(t,ye(r)+"/presence"),N=>{a=N.val()??{},p()}),w=Nr(fe(t,ye(r)+"/rounds"),N=>{c=N.val()??{},p()});return()=>{m(),y(),_(),w()}}async function Bc(r,e){const{db:t}=ht();await Fi(fe(t,ye(r)+"/meta"),e)}function Hc(r){let e=5381;for(let t=0;t<r.length;t+=1)e=(e<<5)+e+r.charCodeAt(t)>>>0;return"p"+e.toString(36)}function gN(r){const e=hh(r.deck),t={...r.used??{}};let s=e.prompts.filter(a=>!t[Hc(a)]);if(!s.length){for(const a of e.prompts)delete t[Hc(a)];s=[...e.prompts]}const o=s[Math.floor(Math.random()*s.length)];return t[Hc(o)]=!0,{prompt:o,used:t}}async function sv(r,e,t){const{db:s}=ht(),o=await rn(fe(s,ye(r)+"/meta"));if(!o.exists())throw new Error("Room is gone.");const a=o.val(),c=(t??"").trim().replace(/\s+/g," ").slice(0,120),h=c?{prompt:c,used:{...a.used??{}}}:gN(a),p={index:e,prompt:h.prompt,deck:c?"custom":hh(a.deck).id,custom:!!c,startedAt:Fs(),closed:!1};await kt(fe(s,ye(r)+"/rounds/"+e),p);const m={round:e,phase:"play",used:h.used};(a.phase==="lobby"||a.phase==="over")&&(m.startedAt=Zt()),await Fi(fe(s,ye(r)+"/meta"),m);const y=await rn(fe(s,ye(r)+"/players"));await ji(r,"play",Object.keys(y.val()??{}).length)}async function _N(r){const{db:e}=ht();await ra(fe(e,ye(r)+"/rounds")),await Fi(fe(e,ye(r)+"/meta"),{used:null,round:0}),await sv(r,1)}async function yN(r,e,t){await sv(r,e+1,t)}async function vN(r){const{db:e}=ht();await ra(fe(e,ye(r)+"/rounds")),await Fi(fe(e,ye(r)+"/meta"),{phase:"lobby",round:0,used:null,endedAt:null});const t=await rn(fe(e,ye(r)+"/players"));await ji(r,"lobby",Object.keys(t.val()??{}).length)}async function $g(r){const{db:e}=ht();await Fi(fe(e,ye(r)+"/meta"),{phase:"over",endedAt:Zt()});const t=await rn(fe(e,ye(r)+"/players"));await ji(r,"over",Object.keys(t.val()??{}).length)}async function wN(r,e,t){const{db:s}=ht();if(!t){await ra(fe(s,ye(r)+"/players/"+e.id)).catch(()=>{}),await ra(fe(s,ye(r)+"/presence/"+e.id)).catch(()=>{});const o=await rn(fe(s,ye(r)+"/players")),a=await rn(fe(s,ye(r)+"/meta"));a.exists()&&await ji(r,a.val().phase,Object.keys(o.val()??{}).length)}localStorage.removeItem(Pr)}const EN=900,SN=.78,CN=140*1024;function Gg(r){const e=r.indexOf(","),t=e>=0?r.slice(e+1):r;return Math.floor(t.length*3/4)-(t.endsWith("==")?2:t.endsWith("=")?1:0)}async function IN(r){if(typeof createImageBitmap=="function")try{const s=await createImageBitmap(r,{imageOrientation:"from-image"});return{w:s.width,h:s.height,draw:(o,a,c)=>o.drawImage(s,0,0,a,c),close:()=>s.close()}}catch{}const e=URL.createObjectURL(r),t=new Image;return await new Promise((s,o)=>{t.onload=()=>s(),t.onerror=()=>o(new Error("Could not read that photo.")),t.src=e}),{w:t.naturalWidth,h:t.naturalHeight,draw:(s,o,a)=>s.drawImage(t,0,0,o,a),close:()=>URL.revokeObjectURL(e)}}async function TN(r){const e=await IN(r);try{let t=EN,s=SN,o="",a=0,c=0;for(let h=0;h<8;h+=1){const p=Math.min(1,t/Math.max(e.w,e.h));a=Math.max(1,Math.round(e.w*p)),c=Math.max(1,Math.round(e.h*p));const m=document.createElement("canvas");m.width=a,m.height=c;const y=m.getContext("2d");if(!y)throw new Error("Canvas not supported.");if(y.fillStyle="#ffffff",y.fillRect(0,0,a,c),e.draw(y,a,c),o=m.toDataURL("image/jpeg",s),Gg(o)<=CN)break;s>.5?s-=.1:t=Math.round(t*.82)}return{dataUrl:o,bytes:Gg(o),width:a,height:c}}finally{e.close()}}async function kN(r,e,t,s,o,a){const{db:c}=ht(),h={uid:t.id,playerName:t.displayName,caption:o.trim().slice(0,80),imageDataUrl:s,submittedAt:Fs(),status:"judging",verdict:"",points:0,speedRank:null,attempt:a};await kt(fe(c,ye(r)+"/rounds/"+e+"/submissions/"+t.id),h)}async function ov(r,e,t){try{const s=await fetch(iN,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({roomCode:r,roundIndex:e,uid:t})});let o;try{o=(await s.json()).upstreamStatus}catch{}return{ok:s.ok,status:s.status,upstreamStatus:o}}catch{return{ok:!1,status:0}}}const NN=[10,7,5,3];function Pi(r){return r&&typeof r.submittedAt=="number"?r.submittedAt:Number.MAX_SAFE_INTEGER}function lv(r){return r&&typeof r.startedAt=="number"?r.startedAt:0}function ph(r,e){const t={};return r&&Object.values(r.submissions??{}).filter(o=>o&&o.status==="approved").sort((o,a)=>Pi(o)-Pi(a)||o.uid.localeCompare(a.uid)).forEach((o,a)=>{const c=a+1,h=e==="winner_takes_all"?c===1?10:0:c<=3?NN[c-1]:3;t[o.uid]={uid:o.uid,rank:c,points:h}}),t}function RN(r,e){return r?r.closed?!0:e!=="winner_takes_all"?!1:Object.values(r.submissions??{}).some(t=>t&&t.status==="approved"):!1}async function PN(r,e,t,s){const{db:o}=ht();await Fi(fe(o,ye(r)+"/rounds/"+e+"/submissions/"+t),{status:s?"approved":"rejected",verdict:s?"Host override: approved. The host's word is law.":"Host override: rejected. Take it up with the host.",judgedBy:"host",override:!0,judgedAt:Zt()})}function av(r,e){var m,y;const t=r.meta.scoringMode??"speed_ladder",s={},o=(_,w)=>(s[_]||(s[_]={id:_,name:w,points:0,firsts:0,approved:0,avgSpeedSec:null,rank:0,speedSum:0,speedN:0}),s[_]);for(const _ of Object.values(r.players??{}))o(_.id,_.name);const a=r.meta.round;for(let _=1;_<=a;_+=1){const w=r.rounds[String(_)];if(!w)continue;const N=ph(w,t),P=lv(w);for(const A of Object.values(w.submissions??{})){if(!A)continue;const U=o(A.uid,A.playerName||((y=(m=r.players)==null?void 0:m[A.uid])==null?void 0:y.name)||"Player"),z=N[A.uid];z&&(U.points+=z.points,U.approved+=1,z.rank===1&&(U.firsts+=1));const $=Pi(A);P&&$!==Number.MAX_SAFE_INTEGER&&(U.speedSum+=Math.max(0,($-P)/1e3),U.speedN+=1)}}const c=Object.values(s).map(_=>({..._,avgSpeedSec:_.speedN?_.speedSum/_.speedN:null}));c.sort((_,w)=>w.points-_.points||w.firsts-_.firsts||w.approved-_.approved||(_.avgSpeedSec??1e9)-(w.avgSpeedSec??1e9)||_.name.localeCompare(w.name));let h=0,p=null;return c.forEach((_,w)=>{(p===null||_.points!==p)&&(h=w+1),_.rank=h,p=_.points}),c.map(({speedSum:_,speedN:w,...N})=>N)}function uv(r){const e=Math.max(0,Math.floor(r/1e3)),t=Math.floor(e/60),s=e%60;return String(t).padStart(2,"0")+":"+String(s).padStart(2,"0")}function xN(r){const e=Math.max(0,Math.floor(r/1e3)),t=Math.floor(e/60),s=e%60;return"+"+t+":"+String(s).padStart(2,"0")}const gd=new Set;function xs(){queueMicrotask(()=>{for(const r of gd)r()})}function AN(r){return gd.add(r),()=>gd.delete(r)}const bN={chime:"DING!",softBell:"DING",trombone:"WOMP WOMP",buzz:"BZZT",sting:"GOTCHA",fanfare:"TA-DA!"},ON={chime:[30,40,40,40,80],trombone:[90,50,150],sting:[24,30,24],buzz:[70],fanfare:[36,30,36,30,36,30,120]};class LN{constructor(){_e(this,"muted",!1);_e(this,"unlocked",!1);_e(this,"unlockedAt",0);_e(this,"caption","");_e(this,"log",[]);_e(this,"played",0);_e(this,"dropped",0);_e(this,"ctx",null);_e(this,"master",null);_e(this,"compressor",null);_e(this,"captionTimer",0);_e(this,"pending",[]);_e(this,"keeper",null);_e(this,"installed",!1);this.muted=!1}install(){if(this.installed||typeof window>"u")return;this.installed=!0;const e=()=>this.unlock();for(const s of["pointerdown","touchstart","touchend","mousedown","click","keydown"])window.addEventListener(s,e,{capture:!0,passive:!0});const t=()=>{document.visibilityState==="visible"&&this.unlocked&&this.unlock()};document.addEventListener("visibilitychange",t),window.addEventListener("pageshow",t),window.addEventListener("focus",t)}unlock(){try{this.setPlaybackSession();const e=this.ensure(),t=e.createBuffer(1,1,22050),s=e.createBufferSource();s.buffer=t,s.connect(e.destination),s.start(0),this.keepAliveElement(),e.state!=="running"?e.resume().then(()=>this.afterResume()).catch(()=>{}):this.afterResume(),window.__audioState=e.state}catch(e){console.warn(e)}}state(){return this.ctx?this.ctx.state:"none"}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:1),xs()}test(){this.unlock(),this.play("chime")}play(e,t=0){this.log.push(e),this.log.length>200&&this.log.shift(),window.__sfxLog=this.log.slice();const s=bN[e];s&&this.setCaption(s);const o=ON[e];if(o&&!this.muted&&typeof navigator.vibrate=="function")try{navigator.vibrate(o)}catch{}try{const a=this.ensure();if(a.state!=="running"){this.pending.push({name:e,delay:t,at:Date.now()}),this.dropped+=1,window.__sfxDropped=this.dropped,this.unlocked&&a.resume().then(()=>this.afterResume()).catch(()=>{});return}this.render(e,t)}catch(a){console.warn(a)}}afterResume(){const e=this.ctx;if(e&&(window.__audioState=e.state,e.state==="running")){this.unlocked||(this.unlocked=!0,this.unlockedAt=Date.now(),xs());const t=Date.now(),s=this.pending.splice(0);for(const o of s)t-o.at<2500&&this.render(o.name,o.delay)}}setPlaybackSession(){try{const e=navigator;e.audioSession&&e.audioSession.type!=="playback"&&(e.audioSession.type="playback")}catch{}}keepAliveElement(){try{if(!this.keeper){const e=new Audio(DN());e.loop=!0,e.setAttribute("playsinline","true"),e.playsInline=!0,e.volume=.01,this.keeper=e}this.keeper.paused&&this.keeper.play().catch(()=>{})}catch{}}render(e,t){const o=this.ensure().currentTime+t;this.played+=1,window.__sfxPlayed=this.played,e==="join"?this.join(o):e==="submit"?this.submit(o):e==="pop"?this.pop(o):e==="tick"?this.tick(o):e==="timeup"?this.timeup(o):e==="chime"?this.chime(o):e==="softBell"?this.bell(o,880,.45):e==="buzz"?this.buzz(o):e==="trombone"?this.trombone(o):e==="sting"?this.sting(o):e==="fanfare"?this.fanfare(o):e==="flip"?this.flip(o):this.whoosh(o)}setCaption(e){this.caption=e,xs(),window.clearTimeout(this.captionTimer),this.captionTimer=window.setTimeout(()=>{this.caption="",xs()},1700)}ensure(){var s;if(this.ctx&&this.master)return this.ctx;const e=window.AudioContext??window.webkitAudioContext;if(!e)throw new Error("This phone has no Web Audio.");this.ctx=new e;const t=this.ctx;return this.master=t.createGain(),this.master.gain.value=this.muted?0:1,this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-10,this.compressor.knee.value=12,this.compressor.ratio.value=4,this.compressor.attack.value=.003,this.compressor.release.value=.2,this.master.connect(this.compressor),this.compressor.connect(t.destination),(s=t.addEventListener)==null||s.call(t,"statechange",()=>{window.__audioState=t.state,t.state==="running"?this.afterResume():this.unlocked&&document.visibilityState==="visible"&&t.resume().then(()=>this.afterResume()).catch(()=>{}),xs()}),window.__audioState=t.state,window.__sfxCtx=t,t}masterNode(){if(this.ensure(),!this.master)throw new Error("Audio is not ready.");return this.master}env(e,t,s,o){const c=this.ensure().createGain();return c.connect(this.masterNode()),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(Math.max(1e-4,s),e+t),c.gain.exponentialRampToValueAtTime(1e-4,e+t+o),c}tone(e,t,s,o,a){const h=this.ensure().createOscillator();h.type=s,h.frequency.setValueAtTime(t,e),h.connect(this.env(e,.015,o,a)),h.start(e),h.stop(e+a+.05)}bell(e,t,s){const o=this.ensure(),a=this.env(e,.01,.55,s);for(const[c,h]of[[1,.7],[2,.25],[3.2,.08]]){const p=o.createOscillator();p.type="sine",p.frequency.setValueAtTime(t*c,e);const m=o.createGain();m.gain.value=h,p.connect(m),m.connect(a),p.start(e),p.stop(e+s+.05)}}noise(e,t,s,o,a){const c=this.ensure(),h=Math.max(1,Math.floor(c.sampleRate*t)),p=c.createBuffer(1,h,c.sampleRate),m=p.getChannelData(0);for(let w=0;w<h;w+=1)m[w]=Math.random()*2-1;const y=c.createBufferSource();y.buffer=p;const _=c.createBiquadFilter();_.type=a,_.frequency.setValueAtTime(s,e),y.connect(_),_.connect(this.env(e,.01,o,t)),y.start(e),y.stop(e+t+.02)}join(e){this.tone(e,523.25,"sine",.35,.09),this.tone(e+.09,783.99,"sine",.35,.12)}submit(e){this.noise(e,.09,1400,.25,"highpass"),this.tone(e+.02,988,"sine",.3,.07)}pop(e){const s=this.ensure().createOscillator();s.type="sine",s.frequency.setValueAtTime(620,e),s.frequency.exponentialRampToValueAtTime(980,e+.07),s.connect(this.env(e,.008,.4,.08)),s.start(e),s.stop(e+.12)}flip(e){this.noise(e,.06,2500,.35,"highpass"),this.tone(e+.03,330,"triangle",.3,.08)}tick(e){this.tone(e,1100,"square",.22,.05)}timeup(e){this.tone(e,392,"triangle",.4,.12),this.tone(e+.12,523.25,"triangle",.4,.16)}chime(e){[659.25,783.99,987.77,1318.51].forEach((t,s)=>{this.bell(e+s*.09,t,.7)})}buzz(e){this.tone(e,110,"square",.3,.25),this.tone(e,146,"square",.22,.25)}trombone(e){const t=this.ensure(),s=t.createOscillator();s.type="sawtooth";const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1800,e),o.frequency.exponentialRampToValueAtTime(480,e+1);const a=this.env(e,.04,.5,.95);s.connect(o),o.connect(a);const c=[349.23,311.13,277.18,233.08];s.frequency.setValueAtTime(c[0]??349,e),c.forEach((m,y)=>{s.frequency.exponentialRampToValueAtTime(m,e+.18+y*.22)});const h=t.createOscillator(),p=t.createGain();h.frequency.value=5.5,p.gain.value=10,h.connect(p),p.connect(s.frequency),s.start(e),h.start(e),s.stop(e+1.1),h.stop(e+1.1)}sting(e){const s=this.ensure().createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(170,e+.18),s.connect(this.env(e,.01,.55,.2)),s.start(e),s.stop(e+.24),this.noise(e+.16,.1,2e3,.3,"highpass")}fanfare(e){[261.63,329.63,392,523.25,659.25,783.99,1046.5].forEach((t,s)=>{this.tone(e+s*.12,t,"triangle",.4,.28),this.tone(e+s*.12,t*2,"sine",.15,.28)}),this.noise(e+.85,.35,4e3,.25,"highpass")}whoosh(e){const t=this.ensure(),s=Math.floor(t.sampleRate*.28),o=t.createBuffer(1,s,t.sampleRate),a=o.getChannelData(0);for(let p=0;p<s;p+=1)a[p]=Math.random()*2-1;const c=t.createBufferSource();c.buffer=o;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(300,e),h.frequency.exponentialRampToValueAtTime(2200,e+.25),c.connect(h),h.connect(this.env(e,.02,.3,.24)),c.start(e),c.stop(e+.3)}}let Nl=null;function DN(){if(Nl)return Nl;const r=8e3,e=800,t=new Uint8Array(44+e*2),s=new DataView(t.buffer),o=(c,h)=>{for(let p=0;p<h.length;p+=1)s.setUint8(c+p,h.charCodeAt(p))};o(0,"RIFF"),s.setUint32(4,36+e*2,!0),o(8,"WAVE"),o(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,r,!0),s.setUint32(28,r*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),o(36,"data"),s.setUint32(40,e*2,!0);let a="";for(const c of t)a+=String.fromCharCode(c);return Nl=`data:audio/wav;base64,${btoa(a)}`,Nl}const It=new LN;function MN(r){const[e,t]=Te.useState(()=>Zt());Te.useEffect(()=>{if(t(Zt()),!r)return;const o=window.setInterval(()=>t(Zt()),250);return()=>window.clearInterval(o)},[r]);const s=Zt();return r&&Math.abs(s-e)>1e3?s:e}function UN(r){return r===0?"Endless":String(r)}function mh(r){return r==="winner_takes_all"?"First-Claim Chaos":"Speed Ladder"}function FN(){var ve,B,q;const[r,e]=Te.useState(()=>aN()),[t,s]=Te.useState(()=>{const O=new URLSearchParams(window.location.search),C=Ol(O.get("room")??"");return C.length>=3?C:localStorage.getItem(Pr)}),[o,a]=Te.useState(null),[c,h]=Te.useState(!1),[p,m]=Te.useState(""),[y,_]=Te.useState(""),[w,N]=Te.useState(""),[P,A]=Te.useState(()=>Ol(new URLSearchParams(window.location.search).get("room")??"")),[,U]=Te.useState(0),[z,$]=Te.useState("play"),[ue,ae]=Te.useState(!1);Te.useEffect(()=>(It.install(),AN(()=>U(O=>O+1))),[]),Te.useEffect(()=>{if(!r||!t){a(null);return}let O=null,C=!1;return(async()=>{try{if(await Ia(),C)return;O=mN(t,b=>{if(!C){if(!b){localStorage.removeItem(Pr),s(null),a(null);return}a(b)}})}catch(b){C||m(b instanceof Error?b.message:"Could not connect.")}})(),()=>{C=!0,O&&O()}},[r,t]),Te.useEffect(()=>{var O;if(!(!r||!t||!((O=o==null?void 0:o.players)!=null&&O[r.id])))return pN(t,r.id)},[r==null?void 0:r.id,t,!!((ve=o==null?void 0:o.players)!=null&&ve[(r==null?void 0:r.id)??""])]);const le=Te.useRef(""),G=(o==null?void 0:o.meta.round)??0,ne=r&&o?(q=(B=o.rounds[String(G)])==null?void 0:B.submissions)==null?void 0:q[r.id]:void 0;Te.useEffect(()=>{const O=G+":"+((ne==null?void 0:ne.attempt)??0)+":"+((ne==null?void 0:ne.status)??"");ne&&O!==le.current&&(le.current.startsWith(G+":")&&ne.status==="approved"&&It.play("chime"),le.current.startsWith(G+":")&&ne.status==="rejected"&&It.play("buzz"),le.current=O)},[G,ne==null?void 0:ne.status,ne==null?void 0:ne.attempt,ne]);async function pe(O){h(!0),m("");try{await O()}catch(C){m(C instanceof Error?C.message:"Something went wrong.")}finally{h(!1)}}const be=O=>{O.preventDefault(),pe(async()=>{const C=await cN(y,w);It.play("join"),e(C)})},Re=()=>pe(async()=>{if(!r)return;const O=await iv(r);It.play("join"),s(O),$("play")}),Z=()=>pe(async()=>{if(!r)return;const O=await fN(P,r);It.play("join"),s(O),$("play")}),re=()=>pe(async()=>{r&&t&&o&&await wN(t,r,o.meta.hostId===r.id),localStorage.removeItem(Pr),s(null),a(null)}),Oe=()=>{uN(),e(null),s(null),a(null)},We=async()=>{if(!t)return;const O=window.location.origin+"/bounty/?room="+t;try{await navigator.clipboard.writeText(O)}catch{}ae(!0),window.setTimeout(()=>ae(!1),1600)};let Le;r?!t||!o?Le=I.jsxs("main",{className:"content center-col",children:[I.jsxs("div",{className:"poster small",children:[I.jsx("div",{className:"poster-top",children:"BOUNTY BOARD"}),I.jsx("h1",{className:"poster-title",children:"PHOTO BOUNTY"}),I.jsxs("div",{className:"poster-sub",children:["Hey ",r.displayName,". Start a hunt or join the crew."]})]}),I.jsxs("div",{className:"card",children:[I.jsx("button",{className:"btn gold","data-testid":"create-btn",type:"button",onClick:Re,disabled:c,children:"Create Room"}),I.jsx("div",{className:"divider",children:I.jsx("span",{children:"or join"})}),I.jsxs("div",{className:"join-row",children:[I.jsx("input",{className:"inp code-inp","data-testid":"join-input",value:P,onChange:O=>A(Ol(O.target.value)),placeholder:"CODE",maxLength:8,autoCapitalize:"characters"}),I.jsx("button",{className:"btn slate","data-testid":"join-btn",type:"button",onClick:Z,disabled:c||P.length<3,children:"Join Room"})]}),p&&I.jsx("div",{className:"err","data-testid":"error",children:p}),t&&!o&&I.jsxs("div",{className:"hint",children:["Loading room ",t,"…"]})]})]}):o.meta.phase==="lobby"?Le=I.jsx(jN,{snap:o,user:r,code:t,busy:c,err:p,run:pe}):o.meta.phase==="over"?Le=I.jsx(VN,{snap:o,user:r,code:t,run:pe,busy:c}):Le=I.jsx(zN,{snap:o,user:r,code:t,tab:z,setTab:$,run:pe,busy:c,err:p}):Le=I.jsxs("main",{className:"content center-col",children:[I.jsxs("div",{className:"poster",children:[I.jsx("div",{className:"poster-top",children:"WANTED"}),I.jsx("div",{className:"poster-cam","aria-hidden":"true",children:"📸"}),I.jsx("h1",{className:"poster-title",children:"PHOTO BOUNTY"}),I.jsx("div",{className:"poster-sub",children:"Snap it. Post it fast. Grok Bot judges."})]}),I.jsxs("form",{className:"card",onSubmit:be,"data-testid":"login-form",children:[I.jsx("label",{className:"lbl",htmlFor:"name",children:"Name"}),I.jsx("input",{id:"name","data-testid":"name-input",className:"inp",value:y,onChange:O=>_(O.target.value),autoComplete:"username",maxLength:16,placeholder:"Your crew name"}),I.jsx("label",{className:"lbl",htmlFor:"pin",children:"PIN"}),I.jsx("input",{id:"pin","data-testid":"pin-input",className:"inp",value:w,onChange:O=>N(O.target.value.replace(/\D/g,"").slice(0,4)),inputMode:"numeric",type:"password",autoComplete:"current-password",placeholder:"4 digits"}),p&&I.jsx("div",{className:"err","data-testid":"error",children:p}),I.jsx("button",{className:"btn gold","data-testid":"login-btn",type:"submit",disabled:c,children:c?"Checking…":"Sign in"}),I.jsx("div",{className:"hint",children:"Same name + PIN as the other Torii games."})]})]});const De=!!(r&&t&&o);return I.jsxs("div",{className:"shell",children:[I.jsxs("header",{className:"topbar",children:[I.jsxs("div",{className:"brand-wrap",children:[I.jsx("span",{className:"brand-icon","aria-hidden":"true",children:"📸"}),I.jsx("span",{className:"brand",children:"Photo Bounty"})]}),I.jsxs("div",{className:"top-actions",children:[De&&I.jsx("button",{type:"button",className:"pill-btn code-pill","data-testid":"room-code",onClick:We,title:"Copy invite link",children:ue?"Copied!":t}),I.jsx("button",{type:"button",className:"pill-btn",onClick:()=>It.setMuted(!It.muted),"aria-label":"Toggle sound",children:It.muted?"🔇":"🔊"}),I.jsx("a",{className:"pill-btn",href:"/games/",children:"Games"}),De?I.jsx("button",{type:"button",className:"pill-btn","data-testid":"leave-btn",onClick:re,children:"Leave"}):r?I.jsx("button",{type:"button",className:"pill-btn",onClick:Oe,children:"Switch"}):null]})]}),It.caption&&I.jsx("div",{className:"sfx-toast","aria-live":"polite",children:It.caption}),Le]})}function jN({snap:r,user:e,code:t,busy:s,err:o,run:a}){const c=r.meta.hostId===e.id,h=Object.values(r.players??{}).sort((_,w)=>_.joinedAt-w.joinedAt),p=r.meta.scoringMode??"speed_ladder",m=hh(r.meta.deck),y=r.meta.totalRounds??8;return I.jsxs("main",{className:"content","data-testid":"lobby",children:[I.jsxs("div",{className:"lobby-head",children:[I.jsx("div",{className:"eyebrow",children:"Room code · tap to copy link"}),I.jsx("div",{className:"code-big","data-testid":"lobby-code",children:t})]}),I.jsxs("section",{className:"panel",children:[I.jsxs("div",{className:"panel-title",children:["Crew (",h.length,")"]}),I.jsx("div",{className:"crew",children:h.map(_=>{var w,N;return I.jsxs("span",{className:"crew-chip"+(((N=(w=r.presence)==null?void 0:w[_.id])==null?void 0:N.online)===!1?" off":""),children:[_.name,_.id===r.meta.hostId?" 👑":""]},_.id)})})]}),I.jsxs("section",{className:"panel",children:[I.jsx("div",{className:"panel-title",children:"Scoring Mode"}),I.jsx("div",{className:"seg",children:["speed_ladder","winner_takes_all"].map(_=>I.jsx("button",{type:"button","data-testid":"mode-"+_,disabled:!c,className:"seg-btn"+(p===_?" on":""),onClick:()=>a(()=>Bc(t,{scoringMode:_})),children:mh(_)},_))}),I.jsx("div",{className:"hint light",children:p==="winner_takes_all"?"First approved photo takes 10 pts and closes the bounty.":"1st approved 10 pts · 2nd 7 · 3rd 5 · 4th+ 3"})]}),I.jsxs("section",{className:"panel",children:[I.jsx("div",{className:"panel-title",children:"Deck"}),I.jsx("div",{className:"deck-list",children:md.map(_=>I.jsxs("button",{type:"button","data-testid":"deck-"+_.id,disabled:!c,className:"deck-btn"+(m.id===_.id?" on":""),onClick:()=>a(()=>Bc(t,{deck:_.id})),children:[I.jsx("span",{className:"deck-name",children:_.label}),I.jsx("span",{className:"deck-blurb",children:_.blurb})]},_.id))})]}),I.jsxs("section",{className:"panel",children:[I.jsx("div",{className:"panel-title",children:"Rounds"}),I.jsx("div",{className:"seg",children:dN.map(_=>I.jsx("button",{type:"button","data-testid":"rounds-"+_,disabled:!c,className:"seg-btn"+(y===_?" on":""),onClick:()=>a(()=>Bc(t,{totalRounds:_})),children:UN(_)},_))})]}),o&&I.jsx("div",{className:"err","data-testid":"error",children:o}),c?I.jsx("button",{className:"btn gold big","data-testid":"start-btn",type:"button",disabled:s,onClick:()=>a(()=>_N(t)),children:"Start the Hunt"}):I.jsx("div",{className:"hint light center",children:"Waiting for the host to start…"})]})}function zN({snap:r,user:e,code:t,tab:s,setTab:o,run:a,busy:c,err:h}){const p=r.meta.hostId===e.id,m=r.meta.round,y=r.rounds[String(m)],_=r.meta.totalRounds??0,w=r.meta.scoringMode??"speed_ladder",N=_>0&&m>=_,[P,A]=Te.useState(!1),[U,z]=Te.useState(""),[$,ue]=Te.useState(""),ae=G=>a(async()=>{if(N&&!G){await $g(t),It.play("fanfare");return}await yN(t,m,G),It.play("whoosh"),A(!1),z(""),o("play")}),le=()=>a(async()=>{const G=Object.values((y==null?void 0:y.submissions)??{}).filter(ne=>ne.status==="judging");G.length?(await Promise.all(G.map(ne=>ov(t,m,ne.uid))),ue("Re-sent "+G.length+" to Grok Bot.")):ue("Nothing waiting on the judge."),window.setTimeout(()=>ue(""),3e3)});return I.jsxs(I.Fragment,{children:[I.jsx("nav",{className:"tabs",role:"tablist",children:["play","board","gallery"].map(G=>I.jsx("button",{type:"button",role:"tab","data-testid":"tab-"+G,"aria-selected":s===G,className:"tab"+(s===G?" on":""),onClick:()=>o(G),children:G==="play"?"📸 Play":G==="board"?"🏆 Board":"🖼️ Gallery"},G))}),I.jsxs("main",{className:"content","data-testid":"game",children:[s==="play"&&I.jsx(BN,{snap:r,user:e,code:t,round:y,r:m,mode:w,run:a}),s==="board"&&I.jsx(WN,{snap:r,user:e}),s==="gallery"&&I.jsx(dv,{snap:r}),h&&I.jsx("div",{className:"err","data-testid":"error",children:h}),p&&I.jsxs("section",{className:"host-bar","data-testid":"host-controls",children:[I.jsx("div",{className:"host-title",children:"Host controls"}),I.jsxs("div",{className:"host-row",children:[I.jsx("button",{type:"button",className:"btn gold","data-testid":"next-btn",disabled:c,onClick:()=>ae(),children:N?"Finish · Podium":"Next Bounty ›"}),I.jsx("button",{type:"button",className:"btn slate","data-testid":"custom-toggle",onClick:()=>A(G=>!G),children:"Custom"})]}),P&&I.jsxs("div",{className:"custom-row",children:[I.jsx("input",{className:"inp","data-testid":"custom-input",value:U,maxLength:120,placeholder:"Type a custom bounty…",onChange:G=>z(G.target.value)}),I.jsx("button",{type:"button",className:"btn gold","data-testid":"custom-go",disabled:c||U.trim().length<3,onClick:()=>ae(U),children:"Drop it"})]}),I.jsxs("div",{className:"host-row",children:[I.jsx("button",{type:"button",className:"btn ghost","data-testid":"rejudge-btn",disabled:c,onClick:le,children:"⚖️ Re-judge"}),I.jsx("button",{type:"button",className:"btn danger","data-testid":"end-btn",disabled:c,onClick:()=>a(()=>$g(t)),children:"End Game"})]}),$&&I.jsx("div",{className:"hint light","data-testid":"rejudge-msg",children:$})]})]})]})}function BN({snap:r,user:e,code:t,round:s,r:o,mode:a,run:c}){var Re;const h=r.meta.hostId===e.id,p=r.meta.totalRounds??0,m=RN(s,a),y=MN(!m),_=lv(s),w=_?y-_:0,N=Te.useMemo(()=>Object.values((s==null?void 0:s.submissions)??{}).sort((Z,re)=>Pi(Z)-Pi(re)),[s]),P=ph(s,a),A=(Re=s==null?void 0:s.submissions)==null?void 0:Re[e.id],U=!m&&(!A||A.status==="rejected"),z=Te.useRef(null),$=Te.useRef(null),[ue,ae]=Te.useState(""),[le,G]=Te.useState(!1),[ne,pe]=Te.useState(""),be=async Z=>{if(Z){G(!0),pe("");try{const re=await TN(Z),Oe=((A==null?void 0:A.attempt)??0)+1;await kN(t,o,e,re.dataUrl,ue,Oe),It.play("submit"),ae(""),pe("Posted · "+Math.round(re.bytes/1024)+" KB"),(await ov(t,o,e.id)).ok||pe("Posted. Judge relay pending — host can tap Re-judge.")}catch(re){pe(re instanceof Error?re.message:"Upload failed.")}finally{G(!1),z.current&&(z.current.value=""),$.current&&($.current.value="")}}};return I.jsxs(I.Fragment,{children:[I.jsxs("section",{className:"bounty-card","data-testid":"bounty-card",children:[I.jsxs("div",{className:"bounty-top",children:[I.jsxs("span",{children:["BOUNTY ",o,p>0?" / "+p:""]}),I.jsx("span",{className:"bounty-mode",children:mh(a)})]}),I.jsx("div",{className:"bounty-wanted",children:"WANTED"}),I.jsx("div",{className:"bounty-prompt","data-testid":"bounty-prompt",children:(s==null?void 0:s.prompt)??"Loading bounty…"}),I.jsxs("div",{className:"stopwatch"+(m?" stopped":""),"data-testid":"stopwatch",children:[I.jsx("span",{className:"sw-label",children:m?"CLOSED":"TIME"}),I.jsx("span",{className:"sw-time",children:uv(m&&(s!=null&&s.closedAt)&&_?s.closedAt-_:w)})]})]}),U?I.jsxs("section",{className:"upload","data-testid":"upload",children:[I.jsx("input",{ref:z,"data-testid":"camera-input",className:"hidden-file",type:"file",accept:"image/*",capture:"environment",onChange:Z=>{var re;return be((re=Z.target.files)==null?void 0:re[0])}}),I.jsx("input",{ref:$,"data-testid":"pick-input",className:"hidden-file",type:"file",accept:"image/*",onChange:Z=>{var re;return be((re=Z.target.files)==null?void 0:re[0])}}),I.jsx("input",{className:"inp caption","data-testid":"caption-input",value:ue,maxLength:80,placeholder:"Optional trash talk…",onChange:Z=>ae(Z.target.value)}),I.jsxs("div",{className:"upload-row",children:[I.jsx("button",{type:"button",className:"btn gold","data-testid":"take-photo",disabled:le,onClick:()=>{var Z;return(Z=z.current)==null?void 0:Z.click()},children:"📷 Take Photo"}),I.jsx("button",{type:"button",className:"btn slate","data-testid":"pick-photo",disabled:le,onClick:()=>{var Z;return(Z=$.current)==null?void 0:Z.click()},children:"🖼️ Pick Photo"})]}),(A==null?void 0:A.status)==="rejected"&&I.jsx("div",{className:"hint light",children:"Rejected? Post a better one. Speed counts from your new post."}),(le||ne)&&I.jsx("div",{className:"hint light","data-testid":"upload-note",children:le?"Compressing & posting…":ne})]}):I.jsx("section",{className:"upload done","data-testid":"upload-done",children:m?"🏁 This bounty is closed.":(A==null?void 0:A.status)==="approved"?"✅ You're in. Watch the crew try to catch you.":"⚖️ Your photo is with the judge."}),I.jsxs("section",{className:"feed","data-testid":"feed",children:[I.jsxs("div",{className:"feed-title",children:["Live feed · ",N.length," posted"]}),N.length===0&&I.jsx("div",{className:"empty",children:"No photos yet. Be the first to post."}),N.map(Z=>I.jsx(HN,{s:Z,start:_,scored:P[Z.uid],isMe:Z.uid===e.id,isHost:h,onTryAgain:()=>{var re;return(re=$.current)==null?void 0:re.click()},onOverride:re=>c(()=>PN(t,o,Z.uid,re))},Z.uid))]})]})}function HN({s:r,start:e,scored:t,isMe:s,isHost:o,onTryAgain:a,onOverride:c}){const h=Pi(r),p=e&&h!==Number.MAX_SAFE_INTEGER?xN(h-e):"";return I.jsxs("article",{className:"feed-item "+r.status+(s?" me":""),"data-testid":"feed-"+r.uid,"data-status":r.status,children:[I.jsxs("div",{className:"feed-head",children:[I.jsxs("span",{className:"feed-name",children:[r.playerName,s?" (you)":""]}),I.jsx("span",{className:"feed-time","data-testid":"feed-time",children:p})]}),I.jsxs("div",{className:"photo-wrap",children:[I.jsx("img",{className:"photo",src:r.imageDataUrl,alt:r.playerName+"'s bounty photo",loading:"lazy"}),r.status==="approved"&&t&&I.jsxs("span",{className:"stamp green","data-testid":"stamp-approved",children:["APPROVED · #",t.rank," · +",t.points," PTS"]}),r.status==="approved"&&!t&&I.jsx("span",{className:"stamp green",children:"APPROVED"}),r.status==="rejected"&&I.jsx("span",{className:"stamp red","data-testid":"stamp-rejected",children:"REJECTED · 0 PTS"})]}),r.caption&&I.jsxs("div",{className:"caption-text",children:["“",r.caption,"”"]}),r.status==="judging"?I.jsx("div",{className:"badge-judging","data-testid":"badge-judging",children:"⚖️ Grok Bot judging..."}):r.verdict&&I.jsxs("div",{className:"ruling "+r.status,"data-testid":"ruling",children:[I.jsx("b",{children:"Grok Bot:"})," ",r.verdict]}),I.jsxs("div",{className:"feed-actions",children:[r.status==="rejected"&&s&&I.jsx("button",{type:"button",className:"btn gold sm","data-testid":"try-again",onClick:a,children:"Try Again"}),o&&r.status!=="judging"&&I.jsxs("button",{type:"button",className:"btn ghost sm","data-testid":"override-btn",onClick:()=>c(r.status!=="approved"),children:["Override → ",r.status==="approved"?"Reject":"Approve"]}),o&&r.status==="judging"&&I.jsxs(I.Fragment,{children:[I.jsx("button",{type:"button",className:"btn ghost sm","data-testid":"override-approve",onClick:()=>c(!0),children:"Override → Approve"}),I.jsx("button",{type:"button",className:"btn ghost sm","data-testid":"override-reject",onClick:()=>c(!1),children:"Override → Reject"})]})]})]})}function cv({rows:r,meId:e}){return I.jsxs("div",{className:"board","data-testid":"board",children:[I.jsxs("div",{className:"board-row head",children:[I.jsx("span",{children:"#"}),I.jsx("span",{children:"Player"}),I.jsx("span",{children:"Pts"}),I.jsx("span",{children:"#1s"}),I.jsx("span",{children:"OK"}),I.jsx("span",{children:"Avg"})]}),r.map(t=>I.jsxs("div",{className:"board-row"+(t.id===e?" me":""),"data-testid":"board-"+t.id,children:[I.jsx("span",{className:"rk",children:t.rank}),I.jsx("span",{className:"nm",children:t.name}),I.jsx("span",{className:"pt",children:t.points}),I.jsx("span",{children:t.firsts}),I.jsx("span",{children:t.approved}),I.jsx("span",{children:t.avgSpeedSec===null?"—":uv(t.avgSpeedSec*1e3)})]},t.id))]})}function WN({snap:r,user:e}){const t=av(r);return I.jsxs("section",{className:"panel",children:[I.jsxs("div",{className:"panel-title",children:["Leaderboard · ",mh(r.meta.scoringMode??"speed_ladder")]}),I.jsx(cv,{rows:t,meId:e.id}),I.jsx("div",{className:"hint light",children:"#1s = first-to-post wins · OK = approved photos · Avg = average time to post"})]})}function dv({snap:r}){var s;const e=r.meta.scoringMode??"speed_ladder",t=[];for(let o=1;o<=r.meta.round;o+=1){const a=r.rounds[String(o)];if(!a||!(o<r.meta.round||r.meta.phase==="over"))continue;const h=ph(a,e),p=Object.values(h).find(y=>y.rank===1),m=p?(s=a.submissions)==null?void 0:s[p.uid]:void 0;p&&m&&t.push({r:o,round:a,winner:m,rank:p.rank,points:p.points})}return I.jsxs("section",{className:"gallery","data-testid":"gallery",children:[I.jsx("div",{className:"feed-title",children:"Gallery · bounty winners"}),t.length===0&&I.jsx("div",{className:"empty",children:"Winners show up here after each bounty."}),t.map(o=>I.jsxs("article",{className:"feed-item approved",children:[I.jsxs("div",{className:"feed-head",children:[I.jsxs("span",{className:"feed-name",children:["Bounty ",o.r]}),I.jsxs("span",{className:"feed-time",children:["🏆 ",o.winner.playerName]})]}),I.jsx("div",{className:"gal-prompt",children:o.round.prompt}),I.jsxs("div",{className:"photo-wrap",children:[I.jsx("img",{className:"photo",src:o.winner.imageDataUrl,alt:"Winning photo by "+o.winner.playerName,loading:"lazy"}),I.jsxs("span",{className:"stamp green",children:["WINNER · +",o.points," PTS"]})]}),o.winner.verdict&&I.jsxs("div",{className:"ruling approved",children:[I.jsx("b",{children:"Grok Bot:"})," ",o.winner.verdict]})]},o.r))]})}function VN({snap:r,user:e,code:t,run:s,busy:o}){const a=r.meta.hostId===e.id,c=av(r),h=c.slice(0,3),p=[h[1],h[0],h[2]];return I.jsxs("main",{className:"content","data-testid":"podium",children:[I.jsxs("div",{className:"lobby-head",children:[I.jsx("div",{className:"eyebrow",children:"Bounty hunt over"}),I.jsx("div",{className:"code-big podium-title",children:c[0]&&c[0].points>0?"🏆 "+c[0].name:"No winners"})]}),I.jsx("div",{className:"podium-row",children:p.map((m,y)=>m?I.jsxs("div",{className:"pod pod-"+(y===1?1:y===0?2:3),children:[I.jsx("div",{className:"pod-name",children:m.name}),I.jsxs("div",{className:"pod-pts",children:[m.points," pts"]}),I.jsx("div",{className:"pod-block",children:y===1?1:y===0?2:3})]},m.id):I.jsx("div",{className:"pod empty-pod"},"e"+y))}),I.jsx(cv,{rows:c,meId:e.id}),I.jsx(dv,{snap:r}),a?I.jsx("button",{type:"button",className:"btn gold big","data-testid":"play-again-btn",disabled:o,onClick:()=>s(()=>vN(t)),children:"Play Again"}):I.jsx("div",{className:"hint light center",children:"Host can start another hunt."})]})}y0.createRoot(document.getElementById("root")).render(I.jsx(Te.StrictMode,{children:I.jsx(FN,{})}));
