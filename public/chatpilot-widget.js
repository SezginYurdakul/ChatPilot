(function(G,ae){typeof exports=="object"&&typeof module<"u"?module.exports=ae():typeof define=="function"&&define.amd?define(ae):(G=typeof globalThis<"u"?globalThis:G||self,G.ChatPilotWidget=ae())})(this,(function(){"use strict";const G="chatpilot_session";function ae(R,q){const g=R.replace(/\/$/,"");function I(){try{const S=localStorage.getItem(G);return S?JSON.parse(S):null}catch{return null}}function C(S){localStorage.setItem(G,JSON.stringify(S))}function x(){localStorage.removeItem(G)}async function c(S,p,T=null,w={}){const f=I(),v={"Content-Type":"application/json",Accept:"application/json","X-Site-Key":q};f!=null&&f.visitorToken&&(v["X-Visitor-Token"]=f.visitorToken);let m;try{const _={method:S,headers:v,body:T?JSON.stringify(T):null,...w};S==="GET"&&p==="/v1/site/config"&&(_.cache="no-store"),m=await fetch(`${g}/api${p}`,_)}catch{const _=new Error("SERVICE_UNAVAILABLE");throw _.code="SERVICE_UNAVAILABLE",_}if(m.status===429){const _=await m.json().catch(()=>({})),d=new Error("Rate limited");throw d.retryAfter=_.retry_after||3,d.code="RATE_LIMITED",d}if(m.status===401){x();const _=await m.json().catch(()=>({})),d=new Error(_.message||"Unauthorized");throw d.status=401,d.code="UNAUTHORIZED",d}if(!m.ok){const _=await m.json().catch(()=>({})),d=new Error(_.message||`HTTP ${m.status}`);throw d.status=m.status,d}return m.json()}return{getSession:I,saveSession:C,clearSession:x,async getConfig(){return c("GET","/v1/site/config")},async createConversation(S,p={}){var f,v;const T=await c("POST","/v1/conversations",{visitor_name:S,metadata:p}),w={conversationId:((f=T.data)==null?void 0:f.id)||T.id,visitorToken:((v=T.data)==null?void 0:v.visitor_token)||T.visitor_token,visitorName:S};return C(w),w},async getMessages(S,p=null,T=null){const w=new URLSearchParams;p&&w.set("after",p),T&&w.set("language",T);const f=w.toString()?`?${w.toString()}`:"";return c("GET",`/v1/conversations/${S}/messages${f}`)},async sendMessage(S,p,T=null){const w={text:p};return T&&(w.language=T),c("POST",`/v1/conversations/${S}/messages`,w)},async authorizeChannel(S,p,T){return c("POST",`/v1/conversations/${S}/broadcasting/auth`,{socket_id:p,channel_name:T})},async sendHeartbeat(S){return c("POST",`/v1/conversations/${S}/heartbeat`)},async sendOffline(S){return c("POST",`/v1/conversations/${S}/offline`,null,{keepalive:!0})}}}function Ue(R){return R&&R.__esModule&&Object.prototype.hasOwnProperty.call(R,"default")?R.default:R}var ye={exports:{}};/*!
 * Pusher JavaScript Library v8.4.0
 * https://pusher.com/
 *
 * Copyright 2020, Pusher
 * Released under the MIT licence.
 */var dt;function Nt(){return dt||(dt=1,(function(R,q){(function(I,C){R.exports=C()})(window,function(){return(function(g){var I={};function C(x){if(I[x])return I[x].exports;var c=I[x]={i:x,l:!1,exports:{}};return g[x].call(c.exports,c,c.exports,C),c.l=!0,c.exports}return C.m=g,C.c=I,C.d=function(x,c,S){C.o(x,c)||Object.defineProperty(x,c,{enumerable:!0,get:S})},C.r=function(x){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(x,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(x,"__esModule",{value:!0})},C.t=function(x,c){if(c&1&&(x=C(x)),c&8||c&4&&typeof x=="object"&&x&&x.__esModule)return x;var S=Object.create(null);if(C.r(S),Object.defineProperty(S,"default",{enumerable:!0,value:x}),c&2&&typeof x!="string")for(var p in x)C.d(S,p,(function(T){return x[T]}).bind(null,p));return S},C.n=function(x){var c=x&&x.__esModule?function(){return x.default}:function(){return x};return C.d(c,"a",c),c},C.o=function(x,c){return Object.prototype.hasOwnProperty.call(x,c)},C.p="",C(C.s=2)})([(function(g,I,C){var x=this&&this.__extends||(function(){var d=function(u,h){return d=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,M){L.__proto__=M}||function(L,M){for(var N in M)M.hasOwnProperty(N)&&(L[N]=M[N])},d(u,h)};return function(u,h){d(u,h);function L(){this.constructor=u}u.prototype=h===null?Object.create(h):(L.prototype=h.prototype,new L)}})();Object.defineProperty(I,"__esModule",{value:!0});var c=256,S=(function(){function d(u){u===void 0&&(u="="),this._paddingCharacter=u}return d.prototype.encodedLength=function(u){return this._paddingCharacter?(u+2)/3*4|0:(u*8+5)/6|0},d.prototype.encode=function(u){for(var h="",L=0;L<u.length-2;L+=3){var M=u[L]<<16|u[L+1]<<8|u[L+2];h+=this._encodeByte(M>>>18&63),h+=this._encodeByte(M>>>12&63),h+=this._encodeByte(M>>>6&63),h+=this._encodeByte(M>>>0&63)}var N=u.length-L;if(N>0){var M=u[L]<<16|(N===2?u[L+1]<<8:0);h+=this._encodeByte(M>>>18&63),h+=this._encodeByte(M>>>12&63),N===2?h+=this._encodeByte(M>>>6&63):h+=this._paddingCharacter||"",h+=this._paddingCharacter||""}return h},d.prototype.maxDecodedLength=function(u){return this._paddingCharacter?u/4*3|0:(u*6+7)/8|0},d.prototype.decodedLength=function(u){return this.maxDecodedLength(u.length-this._getPaddingLength(u))},d.prototype.decode=function(u){if(u.length===0)return new Uint8Array(0);for(var h=this._getPaddingLength(u),L=u.length-h,M=new Uint8Array(this.maxDecodedLength(L)),N=0,y=0,k=0,W=0,B=0,K=0,Y=0;y<L-4;y+=4)W=this._decodeChar(u.charCodeAt(y+0)),B=this._decodeChar(u.charCodeAt(y+1)),K=this._decodeChar(u.charCodeAt(y+2)),Y=this._decodeChar(u.charCodeAt(y+3)),M[N++]=W<<2|B>>>4,M[N++]=B<<4|K>>>2,M[N++]=K<<6|Y,k|=W&c,k|=B&c,k|=K&c,k|=Y&c;if(y<L-1&&(W=this._decodeChar(u.charCodeAt(y)),B=this._decodeChar(u.charCodeAt(y+1)),M[N++]=W<<2|B>>>4,k|=W&c,k|=B&c),y<L-2&&(K=this._decodeChar(u.charCodeAt(y+2)),M[N++]=B<<4|K>>>2,k|=K&c),y<L-3&&(Y=this._decodeChar(u.charCodeAt(y+3)),M[N++]=K<<6|Y,k|=Y&c),k!==0)throw new Error("Base64Coder: incorrect characters for decoding");return M},d.prototype._encodeByte=function(u){var h=u;return h+=65,h+=25-u>>>8&6,h+=51-u>>>8&-75,h+=61-u>>>8&-15,h+=62-u>>>8&3,String.fromCharCode(h)},d.prototype._decodeChar=function(u){var h=c;return h+=(42-u&u-44)>>>8&-c+u-43+62,h+=(46-u&u-48)>>>8&-c+u-47+63,h+=(47-u&u-58)>>>8&-c+u-48+52,h+=(64-u&u-91)>>>8&-c+u-65+0,h+=(96-u&u-123)>>>8&-c+u-97+26,h},d.prototype._getPaddingLength=function(u){var h=0;if(this._paddingCharacter){for(var L=u.length-1;L>=0&&u[L]===this._paddingCharacter;L--)h++;if(u.length<4||h>2)throw new Error("Base64Coder: incorrect padding")}return h},d})();I.Coder=S;var p=new S;function T(d){return p.encode(d)}I.encode=T;function w(d){return p.decode(d)}I.decode=w;var f=(function(d){x(u,d);function u(){return d!==null&&d.apply(this,arguments)||this}return u.prototype._encodeByte=function(h){var L=h;return L+=65,L+=25-h>>>8&6,L+=51-h>>>8&-75,L+=61-h>>>8&-13,L+=62-h>>>8&49,String.fromCharCode(L)},u.prototype._decodeChar=function(h){var L=c;return L+=(44-h&h-46)>>>8&-c+h-45+62,L+=(94-h&h-96)>>>8&-c+h-95+63,L+=(47-h&h-58)>>>8&-c+h-48+52,L+=(64-h&h-91)>>>8&-c+h-65+0,L+=(96-h&h-123)>>>8&-c+h-97+26,L},u})(S);I.URLSafeCoder=f;var v=new f;function m(d){return v.encode(d)}I.encodeURLSafe=m;function _(d){return v.decode(d)}I.decodeURLSafe=_,I.encodedLength=function(d){return p.encodedLength(d)},I.maxDecodedLength=function(d){return p.maxDecodedLength(d)},I.decodedLength=function(d){return p.decodedLength(d)}}),(function(g,I,C){Object.defineProperty(I,"__esModule",{value:!0});var x="utf8: invalid string",c="utf8: invalid source encoding";function S(w){for(var f=new Uint8Array(p(w)),v=0,m=0;m<w.length;m++){var _=w.charCodeAt(m);_<128?f[v++]=_:_<2048?(f[v++]=192|_>>6,f[v++]=128|_&63):_<55296?(f[v++]=224|_>>12,f[v++]=128|_>>6&63,f[v++]=128|_&63):(m++,_=(_&1023)<<10,_|=w.charCodeAt(m)&1023,_+=65536,f[v++]=240|_>>18,f[v++]=128|_>>12&63,f[v++]=128|_>>6&63,f[v++]=128|_&63)}return f}I.encode=S;function p(w){for(var f=0,v=0;v<w.length;v++){var m=w.charCodeAt(v);if(m<128)f+=1;else if(m<2048)f+=2;else if(m<55296)f+=3;else if(m<=57343){if(v>=w.length-1)throw new Error(x);v++,f+=4}else throw new Error(x)}return f}I.encodedLength=p;function T(w){for(var f=[],v=0;v<w.length;v++){var m=w[v];if(m&128){var _=void 0;if(m<224){if(v>=w.length)throw new Error(c);var d=w[++v];if((d&192)!==128)throw new Error(c);m=(m&31)<<6|d&63,_=128}else if(m<240){if(v>=w.length-1)throw new Error(c);var d=w[++v],u=w[++v];if((d&192)!==128||(u&192)!==128)throw new Error(c);m=(m&15)<<12|(d&63)<<6|u&63,_=2048}else if(m<248){if(v>=w.length-2)throw new Error(c);var d=w[++v],u=w[++v],h=w[++v];if((d&192)!==128||(u&192)!==128||(h&192)!==128)throw new Error(c);m=(m&15)<<18|(d&63)<<12|(u&63)<<6|h&63,_=65536}else throw new Error(c);if(m<_||m>=55296&&m<=57343)throw new Error(c);if(m>=65536){if(m>1114111)throw new Error(c);m-=65536,f.push(String.fromCharCode(55296|m>>10)),m=56320|m&1023}}f.push(String.fromCharCode(m))}return f.join("")}I.decode=T}),(function(g,I,C){g.exports=C(3).default}),(function(g,I,C){C.r(I);class x{constructor(e,t){this.lastId=0,this.prefix=e,this.name=t}create(e){this.lastId++;var t=this.lastId,r=this.prefix+t,i=this.name+"["+t+"]",o=!1,l=function(){o||(e.apply(null,arguments),o=!0)};return this[t]=l,{number:t,id:r,name:i,callback:l}}remove(e){delete this[e.number]}}var c=new x("_pusher_script_","Pusher.ScriptReceivers"),S={VERSION:"8.4.0",PROTOCOL:7,wsPort:80,wssPort:443,wsPath:"",httpHost:"sockjs.pusher.com",httpPort:80,httpsPort:443,httpPath:"/pusher",stats_host:"stats.pusher.com",authEndpoint:"/pusher/auth",authTransport:"ajax",activityTimeout:12e4,pongTimeout:3e4,unavailableTimeout:1e4,userAuthentication:{endpoint:"/pusher/user-auth",transport:"ajax"},channelAuthorization:{endpoint:"/pusher/auth",transport:"ajax"},cdn_http:"http://js.pusher.com",cdn_https:"https://js.pusher.com",dependency_suffix:""},p=S;class T{constructor(e){this.options=e,this.receivers=e.receivers||c,this.loading={}}load(e,t,r){var i=this;if(i.loading[e]&&i.loading[e].length>0)i.loading[e].push(r);else{i.loading[e]=[r];var o=E.createScriptRequest(i.getPath(e,t)),l=i.receivers.create(function(b){if(i.receivers.remove(l),i.loading[e]){var A=i.loading[e];delete i.loading[e];for(var O=function(F){F||o.cleanup()},U=0;U<A.length;U++)A[U](b,O)}});o.send(l)}}getRoot(e){var t,r=E.getDocument().location.protocol;return e&&e.useTLS||r==="https:"?t=this.options.cdn_https:t=this.options.cdn_http,t.replace(/\/*$/,"")+"/"+this.options.version}getPath(e,t){return this.getRoot(t)+"/"+e+this.options.suffix+".js"}}var w=new x("_pusher_dependencies","Pusher.DependenciesReceivers"),f=new T({cdn_http:p.cdn_http,cdn_https:p.cdn_https,version:p.VERSION,suffix:p.dependency_suffix,receivers:w});const v={baseUrl:"https://pusher.com",urls:{authenticationEndpoint:{path:"/docs/channels/server_api/authenticating_users"},authorizationEndpoint:{path:"/docs/channels/server_api/authorizing-users/"},javascriptQuickStart:{path:"/docs/javascript_quick_start"},triggeringClientEvents:{path:"/docs/client_api_guide/client_events#trigger-events"},encryptedChannelSupport:{fullUrl:"https://github.com/pusher/pusher-js/tree/cc491015371a4bde5743d1c87a0fbac0feb53195#encrypted-channel-support"}}};var _={buildLogSuffix:function(n){const e="See:",t=v.urls[n];if(!t)return"";let r;return t.fullUrl?r=t.fullUrl:t.path&&(r=v.baseUrl+t.path),r?`${e} ${r}`:""}},d;(function(n){n.UserAuthentication="user-authentication",n.ChannelAuthorization="channel-authorization"})(d||(d={}));class u extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class h extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class L extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class M extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class N extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class y extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class k extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class W extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class B extends Error{constructor(e,t){super(t),this.status=e,Object.setPrototypeOf(this,new.target.prototype)}}var Y=function(n,e,t,r,i){const o=E.createXHR();o.open("POST",t.endpoint,!0),o.setRequestHeader("Content-Type","application/x-www-form-urlencoded");for(var l in t.headers)o.setRequestHeader(l,t.headers[l]);if(t.headersProvider!=null){let b=t.headersProvider();for(var l in b)o.setRequestHeader(l,b[l])}return o.onreadystatechange=function(){if(o.readyState===4)if(o.status===200){let b,A=!1;try{b=JSON.parse(o.responseText),A=!0}catch{i(new B(200,`JSON returned from ${r.toString()} endpoint was invalid, yet status code was 200. Data was: ${o.responseText}`),null)}A&&i(null,b)}else{let b="";switch(r){case d.UserAuthentication:b=_.buildLogSuffix("authenticationEndpoint");break;case d.ChannelAuthorization:b=`Clients must be authorized to join private or presence channels. ${_.buildLogSuffix("authorizationEndpoint")}`;break}i(new B(o.status,`Unable to retrieve auth string from ${r.toString()} endpoint - received status: ${o.status} from ${t.endpoint}. ${b}`),null)}},o.send(e),o};function Ae(n){return Ee(de(n))}var ue=String.fromCharCode,we="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",je=function(n){var e=n.charCodeAt(0);return e<128?n:e<2048?ue(192|e>>>6)+ue(128|e&63):ue(224|e>>>12&15)+ue(128|e>>>6&63)+ue(128|e&63)},de=function(n){return n.replace(/[^\x00-\x7F]/g,je)},Ge=function(n){var e=[0,2,1][n.length%3],t=n.charCodeAt(0)<<16|(n.length>1?n.charCodeAt(1):0)<<8|(n.length>2?n.charCodeAt(2):0),r=[we.charAt(t>>>18),we.charAt(t>>>12&63),e>=2?"=":we.charAt(t>>>6&63),e>=1?"=":we.charAt(t&63)];return r.join("")},Ee=window.btoa||function(n){return n.replace(/[\s\S]{1,3}/g,Ge)};class ze{constructor(e,t,r,i){this.clear=t,this.timer=e(()=>{this.timer&&(this.timer=i(this.timer))},r)}isRunning(){return this.timer!==null}ensureAborted(){this.timer&&(this.clear(this.timer),this.timer=null)}}var ce=ze;function xe(n){window.clearTimeout(n)}function He(n){window.clearInterval(n)}class ie extends ce{constructor(e,t){super(setTimeout,xe,e,function(r){return t(),null})}}class Se extends ce{constructor(e,t){super(setInterval,He,e,function(r){return t(),r})}}var Pe={now(){return Date.now?Date.now():new Date().valueOf()},defer(n){return new ie(0,n)},method(n,...e){var t=Array.prototype.slice.call(arguments,1);return function(r){return r[n].apply(r,t.concat(arguments))}}},X=Pe;function J(n,...e){for(var t=0;t<e.length;t++){var r=e[t];for(var i in r)r[i]&&r[i].constructor&&r[i].constructor===Object?n[i]=J(n[i]||{},r[i]):n[i]=r[i]}return n}function ee(){for(var n=["Pusher"],e=0;e<arguments.length;e++)typeof arguments[e]=="string"?n.push(arguments[e]):n.push(Ce(arguments[e]));return n.join(" : ")}function he(n,e){var t=Array.prototype.indexOf;if(n===null)return-1;if(t&&n.indexOf===t)return n.indexOf(e);for(var r=0,i=n.length;r<i;r++)if(n[r]===e)return r;return-1}function te(n,e){for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(n[t],t,n)}function De(n){var e=[];return te(n,function(t,r){e.push(r)}),e}function Ke(n){var e=[];return te(n,function(t){e.push(t)}),e}function pe(n,e,t){for(var r=0;r<n.length;r++)e.call(t||window,n[r],r,n)}function Ie(n,e){for(var t=[],r=0;r<n.length;r++)t.push(e(n[r],r,n,t));return t}function qe(n,e){var t={};return te(n,function(r,i){t[i]=e(r)}),t}function ne(n,e){e=e||function(i){return!!i};for(var t=[],r=0;r<n.length;r++)e(n[r],r,n,t)&&t.push(n[r]);return t}function Oe(n,e){var t={};return te(n,function(r,i){(e&&e(r,i,n,t)||r)&&(t[i]=r)}),t}function fe(n){var e=[];return te(n,function(t,r){e.push([r,t])}),e}function _e(n,e){for(var t=0;t<n.length;t++)if(e(n[t],t,n))return!0;return!1}function Z(n,e){for(var t=0;t<n.length;t++)if(!e(n[t],t,n))return!1;return!0}function Ye(n){return qe(n,function(e){return typeof e=="object"&&(e=Ce(e)),encodeURIComponent(Ae(e.toString()))})}function Ze(n){var e=Oe(n,function(r){return r!==void 0}),t=Ie(fe(Ye(e)),X.method("join","=")).join("&");return t}function Qe(n){var e=[],t=[];return(function r(i,o){var l,b,A;switch(typeof i){case"object":if(!i)return null;for(l=0;l<e.length;l+=1)if(e[l]===i)return{$ref:t[l]};if(e.push(i),t.push(o),Object.prototype.toString.apply(i)==="[object Array]")for(A=[],l=0;l<i.length;l+=1)A[l]=r(i[l],o+"["+l+"]");else{A={};for(b in i)Object.prototype.hasOwnProperty.call(i,b)&&(A[b]=r(i[b],o+"["+JSON.stringify(b)+"]"))}return A;case"number":case"string":case"boolean":return i}})(n,"$")}function Ce(n){try{return JSON.stringify(n)}catch{return JSON.stringify(Qe(n))}}class Be{constructor(){this.globalLog=e=>{window.console&&window.console.log&&window.console.log(e)}}debug(...e){this.log(this.globalLog,e)}warn(...e){this.log(this.globalLogWarn,e)}error(...e){this.log(this.globalLogError,e)}globalLogWarn(e){window.console&&window.console.warn?window.console.warn(e):this.globalLog(e)}globalLogError(e){window.console&&window.console.error?window.console.error(e):this.globalLogWarn(e)}log(e,...t){var r=ee.apply(this,arguments);ct.log?ct.log(r):ct.logToConsole&&e.bind(this)(r)}}var H=new Be,$e=function(n,e,t,r,i){(t.headers!==void 0||t.headersProvider!=null)&&H.warn(`To send headers with the ${r.toString()} request, you must use AJAX, rather than JSONP.`);var o=n.nextAuthCallbackID.toString();n.nextAuthCallbackID++;var l=n.getDocument(),b=l.createElement("script");n.auth_callbacks[o]=function(U){i(null,U)};var A="Pusher.auth_callbacks['"+o+"']";b.src=t.endpoint+"?callback="+encodeURIComponent(A)+"&"+e;var O=l.getElementsByTagName("head")[0]||l.documentElement;O.insertBefore(b,O.firstChild)},s=$e;class a{constructor(e){this.src=e}send(e){var t=this,r="Error loading "+t.src;t.script=document.createElement("script"),t.script.id=e.id,t.script.src=t.src,t.script.type="text/javascript",t.script.charset="UTF-8",t.script.addEventListener?(t.script.onerror=function(){e.callback(r)},t.script.onload=function(){e.callback(null)}):t.script.onreadystatechange=function(){(t.script.readyState==="loaded"||t.script.readyState==="complete")&&e.callback(null)},t.script.async===void 0&&document.attachEvent&&/opera/i.test(navigator.userAgent)?(t.errorScript=document.createElement("script"),t.errorScript.id=e.id+"_error",t.errorScript.text=e.name+"('"+r+"');",t.script.async=t.errorScript.async=!1):t.script.async=!0;var i=document.getElementsByTagName("head")[0];i.insertBefore(t.script,i.firstChild),t.errorScript&&i.insertBefore(t.errorScript,t.script.nextSibling)}cleanup(){this.script&&(this.script.onload=this.script.onerror=null,this.script.onreadystatechange=null),this.script&&this.script.parentNode&&this.script.parentNode.removeChild(this.script),this.errorScript&&this.errorScript.parentNode&&this.errorScript.parentNode.removeChild(this.errorScript),this.script=null,this.errorScript=null}}class P{constructor(e,t){this.url=e,this.data=t}send(e){if(!this.request){var t=Ze(this.data),r=this.url+"/"+e.number+"?"+t;this.request=E.createScriptRequest(r),this.request.send(e)}}cleanup(){this.request&&this.request.cleanup()}}var j=function(n,e){return function(t,r){var i="http"+(e?"s":"")+"://",o=i+(n.host||n.options.host)+n.options.path,l=E.createJSONPRequest(o,t),b=E.ScriptReceivers.create(function(A,O){c.remove(b),l.cleanup(),O&&O.host&&(n.host=O.host),r&&r(A,O)});l.send(b)}},$={name:"jsonp",getAgent:j},z=$;function D(n,e,t){var r=n+(e.useTLS?"s":""),i=e.useTLS?e.hostTLS:e.hostNonTLS;return r+"://"+i+t}function Q(n,e){var t="/app/"+n,r="?protocol="+p.PROTOCOL+"&client=js&version="+p.VERSION+(e?"&"+e:"");return t+r}var ge={getInitial:function(n,e){var t=(e.httpPath||"")+Q(n,"flash=false");return D("ws",e,t)}},le={getInitial:function(n,e){var t=(e.httpPath||"/pusher")+Q(n);return D("http",e,t)}},Fe={getInitial:function(n,e){return D("http",e,e.httpPath||"/pusher")},getPath:function(n,e){return Q(n)}};class et{constructor(){this._callbacks={}}get(e){return this._callbacks[Re(e)]}add(e,t,r){var i=Re(e);this._callbacks[i]=this._callbacks[i]||[],this._callbacks[i].push({fn:t,context:r})}remove(e,t,r){if(!e&&!t&&!r){this._callbacks={};return}var i=e?[Re(e)]:De(this._callbacks);t||r?this.removeCallback(i,t,r):this.removeAllCallbacks(i)}removeCallback(e,t,r){pe(e,function(i){this._callbacks[i]=ne(this._callbacks[i]||[],function(o){return t&&t!==o.fn||r&&r!==o.context}),this._callbacks[i].length===0&&delete this._callbacks[i]},this)}removeAllCallbacks(e){pe(e,function(t){delete this._callbacks[t]},this)}}function Re(n){return"_"+n}class se{constructor(e){this.callbacks=new et,this.global_callbacks=[],this.failThrough=e}bind(e,t,r){return this.callbacks.add(e,t,r),this}bind_global(e){return this.global_callbacks.push(e),this}unbind(e,t,r){return this.callbacks.remove(e,t,r),this}unbind_global(e){return e?(this.global_callbacks=ne(this.global_callbacks||[],t=>t!==e),this):(this.global_callbacks=[],this)}unbind_all(){return this.unbind(),this.unbind_global(),this}emit(e,t,r){for(var i=0;i<this.global_callbacks.length;i++)this.global_callbacks[i](e,t);var o=this.callbacks.get(e),l=[];if(r?l.push(t,r):t&&l.push(t),o&&o.length>0)for(var i=0;i<o.length;i++)o[i].fn.apply(o[i].context||window,l);else this.failThrough&&this.failThrough(e,t);return this}}class $t extends se{constructor(e,t,r,i,o){super(),this.initialize=E.transportConnectionInitializer,this.hooks=e,this.name=t,this.priority=r,this.key=i,this.options=o,this.state="new",this.timeline=o.timeline,this.activityTimeout=o.activityTimeout,this.id=this.timeline.generateUniqueID()}handlesActivityChecks(){return!!this.hooks.handlesActivityChecks}supportsPing(){return!!this.hooks.supportsPing}connect(){if(this.socket||this.state!=="initialized")return!1;var e=this.hooks.urls.getInitial(this.key,this.options);try{this.socket=this.hooks.getSocket(e,this.options)}catch(t){return X.defer(()=>{this.onError(t),this.changeState("closed")}),!1}return this.bindListeners(),H.debug("Connecting",{transport:this.name,url:e}),this.changeState("connecting"),!0}close(){return this.socket?(this.socket.close(),!0):!1}send(e){return this.state==="open"?(X.defer(()=>{this.socket&&this.socket.send(e)}),!0):!1}ping(){this.state==="open"&&this.supportsPing()&&this.socket.ping()}onOpen(){this.hooks.beforeOpen&&this.hooks.beforeOpen(this.socket,this.hooks.urls.getPath(this.key,this.options)),this.changeState("open"),this.socket.onopen=void 0}onError(e){this.emit("error",{type:"WebSocketError",error:e}),this.timeline.error(this.buildTimelineMessage({error:e.toString()}))}onClose(e){e?this.changeState("closed",{code:e.code,reason:e.reason,wasClean:e.wasClean}):this.changeState("closed"),this.unbindListeners(),this.socket=void 0}onMessage(e){this.emit("message",e)}onActivity(){this.emit("activity")}bindListeners(){this.socket.onopen=()=>{this.onOpen()},this.socket.onerror=e=>{this.onError(e)},this.socket.onclose=e=>{this.onClose(e)},this.socket.onmessage=e=>{this.onMessage(e)},this.supportsPing()&&(this.socket.onactivity=()=>{this.onActivity()})}unbindListeners(){this.socket&&(this.socket.onopen=void 0,this.socket.onerror=void 0,this.socket.onclose=void 0,this.socket.onmessage=void 0,this.supportsPing()&&(this.socket.onactivity=void 0))}changeState(e,t){this.state=e,this.timeline.info(this.buildTimelineMessage({state:e,params:t})),this.emit(e,t)}buildTimelineMessage(e){return J({cid:this.id},e)}}class Te{constructor(e){this.hooks=e}isSupported(e){return this.hooks.isSupported(e)}createConnection(e,t,r,i){return new $t(this.hooks,e,t,r,i)}}var Ft=new Te({urls:ge,handlesActivityChecks:!1,supportsPing:!1,isInitialized:function(){return!!E.getWebSocketAPI()},isSupported:function(){return!!E.getWebSocketAPI()},getSocket:function(n){return E.createWebSocket(n)}}),ft={urls:le,handlesActivityChecks:!1,supportsPing:!0,isInitialized:function(){return!0}},gt=J({getSocket:function(n){return E.HTTPFactory.createStreamingSocket(n)}},ft),mt=J({getSocket:function(n){return E.HTTPFactory.createPollingSocket(n)}},ft),vt={isSupported:function(){return E.isXHRSupported()}},Wt=new Te(J({},gt,vt)),Xt=new Te(J({},mt,vt)),Vt={ws:Ft,xhr_streaming:Wt,xhr_polling:Xt},We=Vt,Jt=new Te({file:"sockjs",urls:Fe,handlesActivityChecks:!0,supportsPing:!1,isSupported:function(){return!0},isInitialized:function(){return window.SockJS!==void 0},getSocket:function(n,e){return new window.SockJS(n,null,{js_path:f.getPath("sockjs",{useTLS:e.useTLS}),ignore_null_origin:e.ignoreNullOrigin})},beforeOpen:function(n,e){n.send(JSON.stringify({path:e}))}}),bt={isSupported:function(n){var e=E.isXDRSupported(n.useTLS);return e}},Gt=new Te(J({},gt,bt)),Kt=new Te(J({},mt,bt));We.xdr_streaming=Gt,We.xdr_polling=Kt,We.sockjs=Jt;var Yt=We;class Zt extends se{constructor(){super();var e=this;window.addEventListener!==void 0&&(window.addEventListener("online",function(){e.emit("online")},!1),window.addEventListener("offline",function(){e.emit("offline")},!1))}isOnline(){return window.navigator.onLine===void 0?!0:window.navigator.onLine}}var Qt=new Zt;class en{constructor(e,t,r){this.manager=e,this.transport=t,this.minPingDelay=r.minPingDelay,this.maxPingDelay=r.maxPingDelay,this.pingDelay=void 0}createConnection(e,t,r,i){i=J({},i,{activityTimeout:this.pingDelay});var o=this.transport.createConnection(e,t,r,i),l=null,b=function(){o.unbind("open",b),o.bind("closed",A),l=X.now()},A=O=>{if(o.unbind("closed",A),O.code===1002||O.code===1003)this.manager.reportDeath();else if(!O.wasClean&&l){var U=X.now()-l;U<2*this.maxPingDelay&&(this.manager.reportDeath(),this.pingDelay=Math.max(U/2,this.minPingDelay))}};return o.bind("open",b),o}isSupported(e){return this.manager.isAlive()&&this.transport.isSupported(e)}}const yt={decodeMessage:function(n){try{var e=JSON.parse(n.data),t=e.data;if(typeof t=="string")try{t=JSON.parse(e.data)}catch{}var r={event:e.event,channel:e.channel,data:t};return e.user_id&&(r.user_id=e.user_id),r}catch(i){throw{type:"MessageParseError",error:i,data:n.data}}},encodeMessage:function(n){return JSON.stringify(n)},processHandshake:function(n){var e=yt.decodeMessage(n);if(e.event==="pusher:connection_established"){if(!e.data.activity_timeout)throw"No activity timeout specified in handshake";return{action:"connected",id:e.data.socket_id,activityTimeout:e.data.activity_timeout*1e3}}else{if(e.event==="pusher:error")return{action:this.getCloseAction(e.data),error:this.getCloseError(e.data)};throw"Invalid handshake"}},getCloseAction:function(n){return n.code<4e3?n.code>=1002&&n.code<=1004?"backoff":null:n.code===4e3?"tls_only":n.code<4100?"refused":n.code<4200?"backoff":n.code<4300?"retry":"refused"},getCloseError:function(n){return n.code!==1e3&&n.code!==1001?{type:"PusherError",data:{code:n.code,message:n.reason||n.message}}:null}};var me=yt;class tn extends se{constructor(e,t){super(),this.id=e,this.transport=t,this.activityTimeout=t.activityTimeout,this.bindListeners()}handlesActivityChecks(){return this.transport.handlesActivityChecks()}send(e){return this.transport.send(e)}send_event(e,t,r){var i={event:e,data:t};return r&&(i.channel=r),H.debug("Event sent",i),this.send(me.encodeMessage(i))}ping(){this.transport.supportsPing()?this.transport.ping():this.send_event("pusher:ping",{})}close(){this.transport.close()}bindListeners(){var e={message:r=>{var i;try{i=me.decodeMessage(r)}catch(o){this.emit("error",{type:"MessageParseError",error:o,data:r.data})}if(i!==void 0){switch(H.debug("Event recd",i),i.event){case"pusher:error":this.emit("error",{type:"PusherError",data:i.data});break;case"pusher:ping":this.emit("ping");break;case"pusher:pong":this.emit("pong");break}this.emit("message",i)}},activity:()=>{this.emit("activity")},error:r=>{this.emit("error",r)},closed:r=>{t(),r&&r.code&&this.handleCloseEvent(r),this.transport=null,this.emit("closed")}},t=()=>{te(e,(r,i)=>{this.transport.unbind(i,r)})};te(e,(r,i)=>{this.transport.bind(i,r)})}handleCloseEvent(e){var t=me.getCloseAction(e),r=me.getCloseError(e);r&&this.emit("error",r),t&&this.emit(t,{action:t,error:r})}}class nn{constructor(e,t){this.transport=e,this.callback=t,this.bindListeners()}close(){this.unbindListeners(),this.transport.close()}bindListeners(){this.onMessage=e=>{this.unbindListeners();var t;try{t=me.processHandshake(e)}catch(r){this.finish("error",{error:r}),this.transport.close();return}t.action==="connected"?this.finish("connected",{connection:new tn(t.id,this.transport),activityTimeout:t.activityTimeout}):(this.finish(t.action,{error:t.error}),this.transport.close())},this.onClosed=e=>{this.unbindListeners();var t=me.getCloseAction(e)||"backoff",r=me.getCloseError(e);this.finish(t,{error:r})},this.transport.bind("message",this.onMessage),this.transport.bind("closed",this.onClosed)}unbindListeners(){this.transport.unbind("message",this.onMessage),this.transport.unbind("closed",this.onClosed)}finish(e,t){this.callback(J({transport:this.transport,action:e},t))}}class rn{constructor(e,t){this.timeline=e,this.options=t||{}}send(e,t){this.timeline.isEmpty()||this.timeline.send(E.TimelineTransport.getAgent(this,e),t)}}class tt extends se{constructor(e,t){super(function(r,i){H.debug("No callbacks on "+e+" for "+r)}),this.name=e,this.pusher=t,this.subscribed=!1,this.subscriptionPending=!1,this.subscriptionCancelled=!1}authorize(e,t){return t(null,{auth:""})}trigger(e,t){if(e.indexOf("client-")!==0)throw new u("Event '"+e+"' does not start with 'client-'");if(!this.subscribed){var r=_.buildLogSuffix("triggeringClientEvents");H.warn(`Client event triggered before channel 'subscription_succeeded' event . ${r}`)}return this.pusher.send_event(e,t,this.name)}disconnect(){this.subscribed=!1,this.subscriptionPending=!1}handleEvent(e){var t=e.event,r=e.data;if(t==="pusher_internal:subscription_succeeded")this.handleSubscriptionSucceededEvent(e);else if(t==="pusher_internal:subscription_count")this.handleSubscriptionCountEvent(e);else if(t.indexOf("pusher_internal:")!==0){var i={};this.emit(t,r,i)}}handleSubscriptionSucceededEvent(e){this.subscriptionPending=!1,this.subscribed=!0,this.subscriptionCancelled?this.pusher.unsubscribe(this.name):this.emit("pusher:subscription_succeeded",e.data)}handleSubscriptionCountEvent(e){e.data.subscription_count&&(this.subscriptionCount=e.data.subscription_count),this.emit("pusher:subscription_count",e.data)}subscribe(){this.subscribed||(this.subscriptionPending=!0,this.subscriptionCancelled=!1,this.authorize(this.pusher.connection.socket_id,(e,t)=>{e?(this.subscriptionPending=!1,H.error(e.toString()),this.emit("pusher:subscription_error",Object.assign({},{type:"AuthError",error:e.message},e instanceof B?{status:e.status}:{}))):this.pusher.send_event("pusher:subscribe",{auth:t.auth,channel_data:t.channel_data,channel:this.name})}))}unsubscribe(){this.subscribed=!1,this.pusher.send_event("pusher:unsubscribe",{channel:this.name})}cancelSubscription(){this.subscriptionCancelled=!0}reinstateSubscription(){this.subscriptionCancelled=!1}}class nt extends tt{authorize(e,t){return this.pusher.config.channelAuthorizer({channelName:this.name,socketId:e},t)}}class sn{constructor(){this.reset()}get(e){return Object.prototype.hasOwnProperty.call(this.members,e)?{id:e,info:this.members[e]}:null}each(e){te(this.members,(t,r)=>{e(this.get(r))})}setMyID(e){this.myID=e}onSubscription(e){this.members=e.presence.hash,this.count=e.presence.count,this.me=this.get(this.myID)}addMember(e){return this.get(e.user_id)===null&&this.count++,this.members[e.user_id]=e.user_info,this.get(e.user_id)}removeMember(e){var t=this.get(e.user_id);return t&&(delete this.members[e.user_id],this.count--),t}reset(){this.members={},this.count=0,this.myID=null,this.me=null}}var on=function(n,e,t,r){function i(o){return o instanceof t?o:new t(function(l){l(o)})}return new(t||(t=Promise))(function(o,l){function b(U){try{O(r.next(U))}catch(F){l(F)}}function A(U){try{O(r.throw(U))}catch(F){l(F)}}function O(U){U.done?o(U.value):i(U.value).then(b,A)}O((r=r.apply(n,e||[])).next())})};class an extends nt{constructor(e,t){super(e,t),this.members=new sn}authorize(e,t){super.authorize(e,(r,i)=>on(this,void 0,void 0,function*(){if(!r)if(i=i,i.channel_data!=null){var o=JSON.parse(i.channel_data);this.members.setMyID(o.user_id)}else if(yield this.pusher.user.signinDonePromise,this.pusher.user.user_data!=null)this.members.setMyID(this.pusher.user.user_data.id);else{let l=_.buildLogSuffix("authorizationEndpoint");H.error(`Invalid auth response for channel '${this.name}', expected 'channel_data' field. ${l}, or the user should be signed in.`),t("Invalid auth response");return}t(r,i)}))}handleEvent(e){var t=e.event;if(t.indexOf("pusher_internal:")===0)this.handleInternalEvent(e);else{var r=e.data,i={};e.user_id&&(i.user_id=e.user_id),this.emit(t,r,i)}}handleInternalEvent(e){var t=e.event,r=e.data;switch(t){case"pusher_internal:subscription_succeeded":this.handleSubscriptionSucceededEvent(e);break;case"pusher_internal:subscription_count":this.handleSubscriptionCountEvent(e);break;case"pusher_internal:member_added":var i=this.members.addMember(r);this.emit("pusher:member_added",i);break;case"pusher_internal:member_removed":var o=this.members.removeMember(r);o&&this.emit("pusher:member_removed",o);break}}handleSubscriptionSucceededEvent(e){this.subscriptionPending=!1,this.subscribed=!0,this.subscriptionCancelled?this.pusher.unsubscribe(this.name):(this.members.onSubscription(e.data),this.emit("pusher:subscription_succeeded",this.members))}disconnect(){this.members.reset(),super.disconnect()}}var cn=C(1),rt=C(0);class ln extends nt{constructor(e,t,r){super(e,t),this.key=null,this.nacl=r}authorize(e,t){super.authorize(e,(r,i)=>{if(r){t(r,i);return}let o=i.shared_secret;if(!o){t(new Error(`No shared_secret key in auth payload for encrypted channel: ${this.name}`),null);return}this.key=Object(rt.decode)(o),delete i.shared_secret,t(null,i)})}trigger(e,t){throw new y("Client events are not currently supported for encrypted channels")}handleEvent(e){var t=e.event,r=e.data;if(t.indexOf("pusher_internal:")===0||t.indexOf("pusher:")===0){super.handleEvent(e);return}this.handleEncryptedEvent(t,r)}handleEncryptedEvent(e,t){if(!this.key){H.debug("Received encrypted event before key has been retrieved from the authEndpoint");return}if(!t.ciphertext||!t.nonce){H.error("Unexpected format for encrypted event, expected object with `ciphertext` and `nonce` fields, got: "+t);return}let r=Object(rt.decode)(t.ciphertext);if(r.length<this.nacl.secretbox.overheadLength){H.error(`Expected encrypted event ciphertext length to be ${this.nacl.secretbox.overheadLength}, got: ${r.length}`);return}let i=Object(rt.decode)(t.nonce);if(i.length<this.nacl.secretbox.nonceLength){H.error(`Expected encrypted event nonce length to be ${this.nacl.secretbox.nonceLength}, got: ${i.length}`);return}let o=this.nacl.secretbox.open(r,i,this.key);if(o===null){H.debug("Failed to decrypt an event, probably because it was encrypted with a different key. Fetching a new key from the authEndpoint..."),this.authorize(this.pusher.connection.socket_id,(l,b)=>{if(l){H.error(`Failed to make a request to the authEndpoint: ${b}. Unable to fetch new key, so dropping encrypted event`);return}if(o=this.nacl.secretbox.open(r,i,this.key),o===null){H.error("Failed to decrypt event with new key. Dropping encrypted event");return}this.emit(e,this.getDataToEmit(o))});return}this.emit(e,this.getDataToEmit(o))}getDataToEmit(e){let t=Object(cn.decode)(e);try{return JSON.parse(t)}catch{return t}}}class un extends se{constructor(e,t){super(),this.state="initialized",this.connection=null,this.key=e,this.options=t,this.timeline=this.options.timeline,this.usingTLS=this.options.useTLS,this.errorCallbacks=this.buildErrorCallbacks(),this.connectionCallbacks=this.buildConnectionCallbacks(this.errorCallbacks),this.handshakeCallbacks=this.buildHandshakeCallbacks(this.errorCallbacks);var r=E.getNetwork();r.bind("online",()=>{this.timeline.info({netinfo:"online"}),(this.state==="connecting"||this.state==="unavailable")&&this.retryIn(0)}),r.bind("offline",()=>{this.timeline.info({netinfo:"offline"}),this.connection&&this.sendActivityCheck()}),this.updateStrategy()}connect(){if(!(this.connection||this.runner)){if(!this.strategy.isSupported()){this.updateState("failed");return}this.updateState("connecting"),this.startConnecting(),this.setUnavailableTimer()}}send(e){return this.connection?this.connection.send(e):!1}send_event(e,t,r){return this.connection?this.connection.send_event(e,t,r):!1}disconnect(){this.disconnectInternally(),this.updateState("disconnected")}isUsingTLS(){return this.usingTLS}startConnecting(){var e=(t,r)=>{t?this.runner=this.strategy.connect(0,e):r.action==="error"?(this.emit("error",{type:"HandshakeError",error:r.error}),this.timeline.error({handshakeError:r.error})):(this.abortConnecting(),this.handshakeCallbacks[r.action](r))};this.runner=this.strategy.connect(0,e)}abortConnecting(){this.runner&&(this.runner.abort(),this.runner=null)}disconnectInternally(){if(this.abortConnecting(),this.clearRetryTimer(),this.clearUnavailableTimer(),this.connection){var e=this.abandonConnection();e.close()}}updateStrategy(){this.strategy=this.options.getStrategy({key:this.key,timeline:this.timeline,useTLS:this.usingTLS})}retryIn(e){this.timeline.info({action:"retry",delay:e}),e>0&&this.emit("connecting_in",Math.round(e/1e3)),this.retryTimer=new ie(e||0,()=>{this.disconnectInternally(),this.connect()})}clearRetryTimer(){this.retryTimer&&(this.retryTimer.ensureAborted(),this.retryTimer=null)}setUnavailableTimer(){this.unavailableTimer=new ie(this.options.unavailableTimeout,()=>{this.updateState("unavailable")})}clearUnavailableTimer(){this.unavailableTimer&&this.unavailableTimer.ensureAborted()}sendActivityCheck(){this.stopActivityCheck(),this.connection.ping(),this.activityTimer=new ie(this.options.pongTimeout,()=>{this.timeline.error({pong_timed_out:this.options.pongTimeout}),this.retryIn(0)})}resetActivityCheck(){this.stopActivityCheck(),this.connection&&!this.connection.handlesActivityChecks()&&(this.activityTimer=new ie(this.activityTimeout,()=>{this.sendActivityCheck()}))}stopActivityCheck(){this.activityTimer&&this.activityTimer.ensureAborted()}buildConnectionCallbacks(e){return J({},e,{message:t=>{this.resetActivityCheck(),this.emit("message",t)},ping:()=>{this.send_event("pusher:pong",{})},activity:()=>{this.resetActivityCheck()},error:t=>{this.emit("error",t)},closed:()=>{this.abandonConnection(),this.shouldRetry()&&this.retryIn(1e3)}})}buildHandshakeCallbacks(e){return J({},e,{connected:t=>{this.activityTimeout=Math.min(this.options.activityTimeout,t.activityTimeout,t.connection.activityTimeout||1/0),this.clearUnavailableTimer(),this.setConnection(t.connection),this.socket_id=this.connection.id,this.updateState("connected",{socket_id:this.socket_id})}})}buildErrorCallbacks(){let e=t=>r=>{r.error&&this.emit("error",{type:"WebSocketError",error:r.error}),t(r)};return{tls_only:e(()=>{this.usingTLS=!0,this.updateStrategy(),this.retryIn(0)}),refused:e(()=>{this.disconnect()}),backoff:e(()=>{this.retryIn(1e3)}),retry:e(()=>{this.retryIn(0)})}}setConnection(e){this.connection=e;for(var t in this.connectionCallbacks)this.connection.bind(t,this.connectionCallbacks[t]);this.resetActivityCheck()}abandonConnection(){if(this.connection){this.stopActivityCheck();for(var e in this.connectionCallbacks)this.connection.unbind(e,this.connectionCallbacks[e]);var t=this.connection;return this.connection=null,t}}updateState(e,t){var r=this.state;if(this.state=e,r!==e){var i=e;i==="connected"&&(i+=" with new socket ID "+t.socket_id),H.debug("State changed",r+" -> "+i),this.timeline.info({state:e,params:t}),this.emit("state_change",{previous:r,current:e}),this.emit(e,t)}}shouldRetry(){return this.state==="connecting"||this.state==="connected"}}class dn{constructor(){this.channels={}}add(e,t){return this.channels[e]||(this.channels[e]=hn(e,t)),this.channels[e]}all(){return Ke(this.channels)}find(e){return this.channels[e]}remove(e){var t=this.channels[e];return delete this.channels[e],t}disconnect(){te(this.channels,function(e){e.disconnect()})}}function hn(n,e){if(n.indexOf("private-encrypted-")===0){if(e.config.nacl)return oe.createEncryptedChannel(n,e,e.config.nacl);let t="Tried to subscribe to a private-encrypted- channel but no nacl implementation available",r=_.buildLogSuffix("encryptedChannelSupport");throw new y(`${t}. ${r}`)}else{if(n.indexOf("private-")===0)return oe.createPrivateChannel(n,e);if(n.indexOf("presence-")===0)return oe.createPresenceChannel(n,e);if(n.indexOf("#")===0)throw new h('Cannot create a channel with name "'+n+'".');return oe.createChannel(n,e)}}var pn={createChannels(){return new dn},createConnectionManager(n,e){return new un(n,e)},createChannel(n,e){return new tt(n,e)},createPrivateChannel(n,e){return new nt(n,e)},createPresenceChannel(n,e){return new an(n,e)},createEncryptedChannel(n,e,t){return new ln(n,e,t)},createTimelineSender(n,e){return new rn(n,e)},createHandshake(n,e){return new nn(n,e)},createAssistantToTheTransportManager(n,e,t){return new en(n,e,t)}},oe=pn;class wt{constructor(e){this.options=e||{},this.livesLeft=this.options.lives||1/0}getAssistant(e){return oe.createAssistantToTheTransportManager(this,e,{minPingDelay:this.options.minPingDelay,maxPingDelay:this.options.maxPingDelay})}isAlive(){return this.livesLeft>0}reportDeath(){this.livesLeft-=1}}class ve{constructor(e,t){this.strategies=e,this.loop=!!t.loop,this.failFast=!!t.failFast,this.timeout=t.timeout,this.timeoutLimit=t.timeoutLimit}isSupported(){return _e(this.strategies,X.method("isSupported"))}connect(e,t){var r=this.strategies,i=0,o=this.timeout,l=null,b=(A,O)=>{O?t(null,O):(i=i+1,this.loop&&(i=i%r.length),i<r.length?(o&&(o=o*2,this.timeoutLimit&&(o=Math.min(o,this.timeoutLimit))),l=this.tryStrategy(r[i],e,{timeout:o,failFast:this.failFast},b)):t(!0))};return l=this.tryStrategy(r[i],e,{timeout:o,failFast:this.failFast},b),{abort:function(){l.abort()},forceMinPriority:function(A){e=A,l&&l.forceMinPriority(A)}}}tryStrategy(e,t,r,i){var o=null,l=null;return r.timeout>0&&(o=new ie(r.timeout,function(){l.abort(),i(!0)})),l=e.connect(t,function(b,A){b&&o&&o.isRunning()&&!r.failFast||(o&&o.ensureAborted(),i(b,A))}),{abort:function(){o&&o.ensureAborted(),l.abort()},forceMinPriority:function(b){l.forceMinPriority(b)}}}}class it{constructor(e){this.strategies=e}isSupported(){return _e(this.strategies,X.method("isSupported"))}connect(e,t){return fn(this.strategies,e,function(r,i){return function(o,l){if(i[r].error=o,o){gn(i)&&t(!0);return}pe(i,function(b){b.forceMinPriority(l.transport.priority)}),t(null,l)}})}}function fn(n,e,t){var r=Ie(n,function(i,o,l,b){return i.connect(e,t(o,b))});return{abort:function(){pe(r,mn)},forceMinPriority:function(i){pe(r,function(o){o.forceMinPriority(i)})}}}function gn(n){return Z(n,function(e){return!!e.error})}function mn(n){!n.error&&!n.aborted&&(n.abort(),n.aborted=!0)}class vn{constructor(e,t,r){this.strategy=e,this.transports=t,this.ttl=r.ttl||1800*1e3,this.usingTLS=r.useTLS,this.timeline=r.timeline}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.usingTLS,i=bn(r),o=i&&i.cacheSkipCount?i.cacheSkipCount:0,l=[this.strategy];if(i&&i.timestamp+this.ttl>=X.now()){var b=this.transports[i.transport];b&&(["ws","wss"].includes(i.transport)||o>3?(this.timeline.info({cached:!0,transport:i.transport,latency:i.latency}),l.push(new ve([b],{timeout:i.latency*2+1e3,failFast:!0}))):o++)}var A=X.now(),O=l.pop().connect(e,function U(F,Je){F?(xt(r),l.length>0?(A=X.now(),O=l.pop().connect(e,U)):t(F)):(yn(r,Je.transport.name,X.now()-A,o),t(null,Je))});return{abort:function(){O.abort()},forceMinPriority:function(U){e=U,O&&O.forceMinPriority(U)}}}}function st(n){return"pusherTransport"+(n?"TLS":"NonTLS")}function bn(n){var e=E.getLocalStorage();if(e)try{var t=e[st(n)];if(t)return JSON.parse(t)}catch{xt(n)}return null}function yn(n,e,t,r){var i=E.getLocalStorage();if(i)try{i[st(n)]=Ce({timestamp:X.now(),transport:e,latency:t,cacheSkipCount:r})}catch{}}function xt(n){var e=E.getLocalStorage();if(e)try{delete e[st(n)]}catch{}}class Xe{constructor(e,{delay:t}){this.strategy=e,this.options={delay:t}}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.strategy,i,o=new ie(this.options.delay,function(){i=r.connect(e,t)});return{abort:function(){o.ensureAborted(),i&&i.abort()},forceMinPriority:function(l){e=l,i&&i.forceMinPriority(l)}}}}class Ne{constructor(e,t,r){this.test=e,this.trueBranch=t,this.falseBranch=r}isSupported(){var e=this.test()?this.trueBranch:this.falseBranch;return e.isSupported()}connect(e,t){var r=this.test()?this.trueBranch:this.falseBranch;return r.connect(e,t)}}class wn{constructor(e){this.strategy=e}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.strategy.connect(e,function(i,o){o&&r.abort(),t(i,o)});return r}}function Me(n){return function(){return n.isSupported()}}var xn=function(n,e,t){var r={};function i(Ot,wr,xr,Sr,_r){var Rt=t(n,Ot,wr,xr,Sr,_r);return r[Ot]=Rt,Rt}var o=Object.assign({},e,{hostNonTLS:n.wsHost+":"+n.wsPort,hostTLS:n.wsHost+":"+n.wssPort,httpPath:n.wsPath}),l=Object.assign({},o,{useTLS:!0}),b=Object.assign({},e,{hostNonTLS:n.httpHost+":"+n.httpPort,hostTLS:n.httpHost+":"+n.httpsPort,httpPath:n.httpPath}),A={loop:!0,timeout:15e3,timeoutLimit:6e4},O=new wt({minPingDelay:1e4,maxPingDelay:n.activityTimeout}),U=new wt({lives:2,minPingDelay:1e4,maxPingDelay:n.activityTimeout}),F=i("ws","ws",3,o,O),Je=i("wss","ws",3,l,O),gr=i("sockjs","sockjs",1,b),kt=i("xhr_streaming","xhr_streaming",1,b,U),mr=i("xdr_streaming","xdr_streaming",1,b,U),Lt=i("xhr_polling","xhr_polling",1,b),vr=i("xdr_polling","xdr_polling",1,b),At=new ve([F],A),br=new ve([Je],A),yr=new ve([gr],A),Et=new ve([new Ne(Me(kt),kt,mr)],A),Pt=new ve([new Ne(Me(Lt),Lt,vr)],A),It=new ve([new Ne(Me(Et),new it([Et,new Xe(Pt,{delay:4e3})]),Pt)],A),lt=new Ne(Me(It),It,yr),ut;return e.useTLS?ut=new it([At,new Xe(lt,{delay:2e3})]):ut=new it([At,new Xe(br,{delay:2e3}),new Xe(lt,{delay:5e3})]),new vn(new wn(new Ne(Me(F),ut,lt)),r,{ttl:18e5,timeline:e.timeline,useTLS:e.useTLS})},Sn=xn,_n=(function(){var n=this;n.timeline.info(n.buildTimelineMessage({transport:n.name+(n.options.useTLS?"s":"")})),n.hooks.isInitialized()?n.changeState("initialized"):n.hooks.file?(n.changeState("initializing"),f.load(n.hooks.file,{useTLS:n.options.useTLS},function(e,t){n.hooks.isInitialized()?(n.changeState("initialized"),t(!0)):(e&&n.onError(e),n.onClose(),t(!1))})):n.onClose()}),Cn={getRequest:function(n){var e=new window.XDomainRequest;return e.ontimeout=function(){n.emit("error",new L),n.close()},e.onerror=function(t){n.emit("error",t),n.close()},e.onprogress=function(){e.responseText&&e.responseText.length>0&&n.onChunk(200,e.responseText)},e.onload=function(){e.responseText&&e.responseText.length>0&&n.onChunk(200,e.responseText),n.emit("finished",200),n.close()},e},abortRequest:function(n){n.ontimeout=n.onerror=n.onprogress=n.onload=null,n.abort()}},Tn=Cn;const kn=256*1024;class Ln extends se{constructor(e,t,r){super(),this.hooks=e,this.method=t,this.url=r}start(e){this.position=0,this.xhr=this.hooks.getRequest(this),this.unloader=()=>{this.close()},E.addUnloadListener(this.unloader),this.xhr.open(this.method,this.url,!0),this.xhr.setRequestHeader&&this.xhr.setRequestHeader("Content-Type","application/json"),this.xhr.send(e)}close(){this.unloader&&(E.removeUnloadListener(this.unloader),this.unloader=null),this.xhr&&(this.hooks.abortRequest(this.xhr),this.xhr=null)}onChunk(e,t){for(;;){var r=this.advanceBuffer(t);if(r)this.emit("chunk",{status:e,data:r});else break}this.isBufferTooLong(t)&&this.emit("buffer_too_long")}advanceBuffer(e){var t=e.slice(this.position),r=t.indexOf(`
`);return r!==-1?(this.position+=r+1,t.slice(0,r)):null}isBufferTooLong(e){return this.position===e.length&&e.length>kn}}var ot;(function(n){n[n.CONNECTING=0]="CONNECTING",n[n.OPEN=1]="OPEN",n[n.CLOSED=3]="CLOSED"})(ot||(ot={}));var be=ot,An=1;class En{constructor(e,t){this.hooks=e,this.session=_t(1e3)+"/"+Rn(8),this.location=Pn(t),this.readyState=be.CONNECTING,this.openStream()}send(e){return this.sendRaw(JSON.stringify([e]))}ping(){this.hooks.sendHeartbeat(this)}close(e,t){this.onClose(e,t,!0)}sendRaw(e){if(this.readyState===be.OPEN)try{return E.createSocketRequest("POST",St(In(this.location,this.session))).start(e),!0}catch{return!1}else return!1}reconnect(){this.closeStream(),this.openStream()}onClose(e,t,r){this.closeStream(),this.readyState=be.CLOSED,this.onclose&&this.onclose({code:e,reason:t,wasClean:r})}onChunk(e){if(e.status===200){this.readyState===be.OPEN&&this.onActivity();var t,r=e.data.slice(0,1);switch(r){case"o":t=JSON.parse(e.data.slice(1)||"{}"),this.onOpen(t);break;case"a":t=JSON.parse(e.data.slice(1)||"[]");for(var i=0;i<t.length;i++)this.onEvent(t[i]);break;case"m":t=JSON.parse(e.data.slice(1)||"null"),this.onEvent(t);break;case"h":this.hooks.onHeartbeat(this);break;case"c":t=JSON.parse(e.data.slice(1)||"[]"),this.onClose(t[0],t[1],!0);break}}}onOpen(e){this.readyState===be.CONNECTING?(e&&e.hostname&&(this.location.base=On(this.location.base,e.hostname)),this.readyState=be.OPEN,this.onopen&&this.onopen()):this.onClose(1006,"Server lost session",!0)}onEvent(e){this.readyState===be.OPEN&&this.onmessage&&this.onmessage({data:e})}onActivity(){this.onactivity&&this.onactivity()}onError(e){this.onerror&&this.onerror(e)}openStream(){this.stream=E.createSocketRequest("POST",St(this.hooks.getReceiveURL(this.location,this.session))),this.stream.bind("chunk",e=>{this.onChunk(e)}),this.stream.bind("finished",e=>{this.hooks.onFinished(this,e)}),this.stream.bind("buffer_too_long",()=>{this.reconnect()});try{this.stream.start()}catch(e){X.defer(()=>{this.onError(e),this.onClose(1006,"Could not start streaming",!1)})}}closeStream(){this.stream&&(this.stream.unbind_all(),this.stream.close(),this.stream=null)}}function Pn(n){var e=/([^\?]*)\/*(\??.*)/.exec(n);return{base:e[1],queryString:e[2]}}function In(n,e){return n.base+"/"+e+"/xhr_send"}function St(n){var e=n.indexOf("?")===-1?"?":"&";return n+e+"t="+ +new Date+"&n="+An++}function On(n,e){var t=/(https?:\/\/)([^\/:]+)((\/|:)?.*)/.exec(n);return t[1]+e+t[3]}function _t(n){return E.randomInt(n)}function Rn(n){for(var e=[],t=0;t<n;t++)e.push(_t(32).toString(32));return e.join("")}var Nn=En,Mn={getReceiveURL:function(n,e){return n.base+"/"+e+"/xhr_streaming"+n.queryString},onHeartbeat:function(n){n.sendRaw("[]")},sendHeartbeat:function(n){n.sendRaw("[]")},onFinished:function(n,e){n.onClose(1006,"Connection interrupted ("+e+")",!1)}},Un=Mn,jn={getReceiveURL:function(n,e){return n.base+"/"+e+"/xhr"+n.queryString},onHeartbeat:function(){},sendHeartbeat:function(n){n.sendRaw("[]")},onFinished:function(n,e){e===200?n.reconnect():n.onClose(1006,"Connection interrupted ("+e+")",!1)}},zn=jn,Hn={getRequest:function(n){var e=E.getXHRAPI(),t=new e;return t.onreadystatechange=t.onprogress=function(){switch(t.readyState){case 3:t.responseText&&t.responseText.length>0&&n.onChunk(t.status,t.responseText);break;case 4:t.responseText&&t.responseText.length>0&&n.onChunk(t.status,t.responseText),n.emit("finished",t.status),n.close();break}},t},abortRequest:function(n){n.onreadystatechange=null,n.abort()}},Dn=Hn,qn={createStreamingSocket(n){return this.createSocket(Un,n)},createPollingSocket(n){return this.createSocket(zn,n)},createSocket(n,e){return new Nn(n,e)},createXHR(n,e){return this.createRequest(Dn,n,e)},createRequest(n,e,t){return new Ln(n,e,t)}},Ct=qn;Ct.createXDR=function(n,e){return this.createRequest(Tn,n,e)};var Bn=Ct,$n={nextAuthCallbackID:1,auth_callbacks:{},ScriptReceivers:c,DependenciesReceivers:w,getDefaultStrategy:Sn,Transports:Yt,transportConnectionInitializer:_n,HTTPFactory:Bn,TimelineTransport:z,getXHRAPI(){return window.XMLHttpRequest},getWebSocketAPI(){return window.WebSocket||window.MozWebSocket},setup(n){window.Pusher=n;var e=()=>{this.onDocumentBody(n.ready)};window.JSON?e():f.load("json2",{},e)},getDocument(){return document},getProtocol(){return this.getDocument().location.protocol},getAuthorizers(){return{ajax:Y,jsonp:s}},onDocumentBody(n){document.body?n():setTimeout(()=>{this.onDocumentBody(n)},0)},createJSONPRequest(n,e){return new P(n,e)},createScriptRequest(n){return new a(n)},getLocalStorage(){try{return window.localStorage}catch{return}},createXHR(){return this.getXHRAPI()?this.createXMLHttpRequest():this.createMicrosoftXHR()},createXMLHttpRequest(){var n=this.getXHRAPI();return new n},createMicrosoftXHR(){return new ActiveXObject("Microsoft.XMLHTTP")},getNetwork(){return Qt},createWebSocket(n){var e=this.getWebSocketAPI();return new e(n)},createSocketRequest(n,e){if(this.isXHRSupported())return this.HTTPFactory.createXHR(n,e);if(this.isXDRSupported(e.indexOf("https:")===0))return this.HTTPFactory.createXDR(n,e);throw"Cross-origin HTTP requests are not supported"},isXHRSupported(){var n=this.getXHRAPI();return!!n&&new n().withCredentials!==void 0},isXDRSupported(n){var e=n?"https:":"http:",t=this.getProtocol();return!!window.XDomainRequest&&t===e},addUnloadListener(n){window.addEventListener!==void 0?window.addEventListener("unload",n,!1):window.attachEvent!==void 0&&window.attachEvent("onunload",n)},removeUnloadListener(n){window.addEventListener!==void 0?window.removeEventListener("unload",n,!1):window.detachEvent!==void 0&&window.detachEvent("onunload",n)},randomInt(n){return Math.floor(function(){return(window.crypto||window.msCrypto).getRandomValues(new Uint32Array(1))[0]/Math.pow(2,32)}()*n)}},E=$n,at;(function(n){n[n.ERROR=3]="ERROR",n[n.INFO=6]="INFO",n[n.DEBUG=7]="DEBUG"})(at||(at={}));var Ve=at;class Fn{constructor(e,t,r){this.key=e,this.session=t,this.events=[],this.options=r||{},this.sent=0,this.uniqueID=0}log(e,t){e<=this.options.level&&(this.events.push(J({},t,{timestamp:X.now()})),this.options.limit&&this.events.length>this.options.limit&&this.events.shift())}error(e){this.log(Ve.ERROR,e)}info(e){this.log(Ve.INFO,e)}debug(e){this.log(Ve.DEBUG,e)}isEmpty(){return this.events.length===0}send(e,t){var r=J({session:this.session,bundle:this.sent+1,key:this.key,lib:"js",version:this.options.version,cluster:this.options.cluster,features:this.options.features,timeline:this.events},this.options.params);return this.events=[],e(r,(i,o)=>{i||this.sent++,t&&t(i,o)}),!0}generateUniqueID(){return this.uniqueID++,this.uniqueID}}class Wn{constructor(e,t,r,i){this.name=e,this.priority=t,this.transport=r,this.options=i||{}}isSupported(){return this.transport.isSupported({useTLS:this.options.useTLS})}connect(e,t){if(this.isSupported()){if(this.priority<e)return Tt(new M,t)}else return Tt(new W,t);var r=!1,i=this.transport.createConnection(this.name,this.priority,this.options.key,this.options),o=null,l=function(){i.unbind("initialized",l),i.connect()},b=function(){o=oe.createHandshake(i,function(F){r=!0,U(),t(null,F)})},A=function(F){U(),t(F)},O=function(){U();var F;F=Ce(i),t(new N(F))},U=function(){i.unbind("initialized",l),i.unbind("open",b),i.unbind("error",A),i.unbind("closed",O)};return i.bind("initialized",l),i.bind("open",b),i.bind("error",A),i.bind("closed",O),i.initialize(),{abort:()=>{r||(U(),o?o.close():i.close())},forceMinPriority:F=>{r||this.priority<F&&(o?o.close():i.close())}}}}function Tt(n,e){return X.defer(function(){e(n)}),{abort:function(){},forceMinPriority:function(){}}}const{Transports:Xn}=E;var Vn=function(n,e,t,r,i,o){var l=Xn[t];if(!l)throw new k(t);var b=(!n.enabledTransports||he(n.enabledTransports,e)!==-1)&&(!n.disabledTransports||he(n.disabledTransports,e)===-1),A;return b?(i=Object.assign({ignoreNullOrigin:n.ignoreNullOrigin},i),A=new Wn(e,r,o?o.getAssistant(l):l,i)):A=Jn,A},Jn={isSupported:function(){return!1},connect:function(n,e){var t=X.defer(function(){e(new W)});return{abort:function(){t.ensureAborted()},forceMinPriority:function(){}}}};function Gn(n){if(n==null)throw"You must pass an options object";if(n.cluster==null)throw"Options object must provide a cluster";"disableStats"in n&&H.warn("The disableStats option is deprecated in favor of enableStats")}const Kn=(n,e)=>{var t="socket_id="+encodeURIComponent(n.socketId);for(var r in e.params)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(e.params[r]);if(e.paramsProvider!=null){let i=e.paramsProvider();for(var r in i)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(i[r])}return t};var Yn=n=>{if(typeof E.getAuthorizers()[n.transport]>"u")throw`'${n.transport}' is not a recognized auth transport`;return(e,t)=>{const r=Kn(e,n);E.getAuthorizers()[n.transport](E,r,n,d.UserAuthentication,t)}};const Zn=(n,e)=>{var t="socket_id="+encodeURIComponent(n.socketId);t+="&channel_name="+encodeURIComponent(n.channelName);for(var r in e.params)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(e.params[r]);if(e.paramsProvider!=null){let i=e.paramsProvider();for(var r in i)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(i[r])}return t};var Qn=n=>{if(typeof E.getAuthorizers()[n.transport]>"u")throw`'${n.transport}' is not a recognized auth transport`;return(e,t)=>{const r=Zn(e,n);E.getAuthorizers()[n.transport](E,r,n,d.ChannelAuthorization,t)}};const er=(n,e,t)=>{const r={authTransport:e.transport,authEndpoint:e.endpoint,auth:{params:e.params,headers:e.headers}};return(i,o)=>{const l=n.channel(i.channelName);t(l,r).authorize(i.socketId,o)}};function tr(n,e){let t={activityTimeout:n.activityTimeout||p.activityTimeout,cluster:n.cluster,httpPath:n.httpPath||p.httpPath,httpPort:n.httpPort||p.httpPort,httpsPort:n.httpsPort||p.httpsPort,pongTimeout:n.pongTimeout||p.pongTimeout,statsHost:n.statsHost||p.stats_host,unavailableTimeout:n.unavailableTimeout||p.unavailableTimeout,wsPath:n.wsPath||p.wsPath,wsPort:n.wsPort||p.wsPort,wssPort:n.wssPort||p.wssPort,enableStats:or(n),httpHost:nr(n),useTLS:sr(n),wsHost:rr(n),userAuthenticator:ar(n),channelAuthorizer:lr(n,e)};return"disabledTransports"in n&&(t.disabledTransports=n.disabledTransports),"enabledTransports"in n&&(t.enabledTransports=n.enabledTransports),"ignoreNullOrigin"in n&&(t.ignoreNullOrigin=n.ignoreNullOrigin),"timelineParams"in n&&(t.timelineParams=n.timelineParams),"nacl"in n&&(t.nacl=n.nacl),t}function nr(n){return n.httpHost?n.httpHost:n.cluster?`sockjs-${n.cluster}.pusher.com`:p.httpHost}function rr(n){return n.wsHost?n.wsHost:ir(n.cluster)}function ir(n){return`ws-${n}.pusher.com`}function sr(n){return E.getProtocol()==="https:"?!0:n.forceTLS!==!1}function or(n){return"enableStats"in n?n.enableStats:"disableStats"in n?!n.disableStats:!1}function ar(n){const e=Object.assign(Object.assign({},p.userAuthentication),n.userAuthentication);return"customHandler"in e&&e.customHandler!=null?e.customHandler:Yn(e)}function cr(n,e){let t;return"channelAuthorization"in n?t=Object.assign(Object.assign({},p.channelAuthorization),n.channelAuthorization):(t={transport:n.authTransport||p.authTransport,endpoint:n.authEndpoint||p.authEndpoint},"auth"in n&&("params"in n.auth&&(t.params=n.auth.params),"headers"in n.auth&&(t.headers=n.auth.headers)),"authorizer"in n&&(t.customHandler=er(e,t,n.authorizer))),t}function lr(n,e){const t=cr(n,e);return"customHandler"in t&&t.customHandler!=null?t.customHandler:Qn(t)}class ur extends se{constructor(e){super(function(t,r){H.debug(`No callbacks on watchlist events for ${t}`)}),this.pusher=e,this.bindWatchlistInternalEvent()}handleEvent(e){e.data.events.forEach(t=>{this.emit(t.name,t)})}bindWatchlistInternalEvent(){this.pusher.connection.bind("message",e=>{var t=e.event;t==="pusher_internal:watchlist_events"&&this.handleEvent(e)})}}function dr(){let n,e;return{promise:new Promise((r,i)=>{n=r,e=i}),resolve:n,reject:e}}var hr=dr;class pr extends se{constructor(e){super(function(t,r){H.debug("No callbacks on user for "+t)}),this.signin_requested=!1,this.user_data=null,this.serverToUserChannel=null,this.signinDonePromise=null,this._signinDoneResolve=null,this._onAuthorize=(t,r)=>{if(t){H.warn(`Error during signin: ${t}`),this._cleanup();return}this.pusher.send_event("pusher:signin",{auth:r.auth,user_data:r.user_data})},this.pusher=e,this.pusher.connection.bind("state_change",({previous:t,current:r})=>{t!=="connected"&&r==="connected"&&this._signin(),t==="connected"&&r!=="connected"&&(this._cleanup(),this._newSigninPromiseIfNeeded())}),this.watchlist=new ur(e),this.pusher.connection.bind("message",t=>{var r=t.event;r==="pusher:signin_success"&&this._onSigninSuccess(t.data),this.serverToUserChannel&&this.serverToUserChannel.name===t.channel&&this.serverToUserChannel.handleEvent(t)})}signin(){this.signin_requested||(this.signin_requested=!0,this._signin())}_signin(){this.signin_requested&&(this._newSigninPromiseIfNeeded(),this.pusher.connection.state==="connected"&&this.pusher.config.userAuthenticator({socketId:this.pusher.connection.socket_id},this._onAuthorize))}_onSigninSuccess(e){try{this.user_data=JSON.parse(e.user_data)}catch{H.error(`Failed parsing user data after signin: ${e.user_data}`),this._cleanup();return}if(typeof this.user_data.id!="string"||this.user_data.id===""){H.error(`user_data doesn't contain an id. user_data: ${this.user_data}`),this._cleanup();return}this._signinDoneResolve(),this._subscribeChannels()}_subscribeChannels(){const e=t=>{t.subscriptionPending&&t.subscriptionCancelled?t.reinstateSubscription():!t.subscriptionPending&&this.pusher.connection.state==="connected"&&t.subscribe()};this.serverToUserChannel=new tt(`#server-to-user-${this.user_data.id}`,this.pusher),this.serverToUserChannel.bind_global((t,r)=>{t.indexOf("pusher_internal:")===0||t.indexOf("pusher:")===0||this.emit(t,r)}),e(this.serverToUserChannel)}_cleanup(){this.user_data=null,this.serverToUserChannel&&(this.serverToUserChannel.unbind_all(),this.serverToUserChannel.disconnect(),this.serverToUserChannel=null),this.signin_requested&&this._signinDoneResolve()}_newSigninPromiseIfNeeded(){if(!this.signin_requested||this.signinDonePromise&&!this.signinDonePromise.done)return;const{promise:e,resolve:t}=hr();e.done=!1;const r=()=>{e.done=!0};e.then(r).catch(r),this.signinDonePromise=e,this._signinDoneResolve=t}}class V{static ready(){V.isReady=!0;for(var e=0,t=V.instances.length;e<t;e++)V.instances[e].connect()}static getClientFeatures(){return De(Oe({ws:E.Transports.ws},function(e){return e.isSupported({})}))}constructor(e,t){fr(e),Gn(t),this.key=e,this.config=tr(t,this),this.channels=oe.createChannels(),this.global_emitter=new se,this.sessionID=E.randomInt(1e9),this.timeline=new Fn(this.key,this.sessionID,{cluster:this.config.cluster,features:V.getClientFeatures(),params:this.config.timelineParams||{},limit:50,level:Ve.INFO,version:p.VERSION}),this.config.enableStats&&(this.timelineSender=oe.createTimelineSender(this.timeline,{host:this.config.statsHost,path:"/timeline/v2/"+E.TimelineTransport.name}));var r=i=>E.getDefaultStrategy(this.config,i,Vn);this.connection=oe.createConnectionManager(this.key,{getStrategy:r,timeline:this.timeline,activityTimeout:this.config.activityTimeout,pongTimeout:this.config.pongTimeout,unavailableTimeout:this.config.unavailableTimeout,useTLS:!!this.config.useTLS}),this.connection.bind("connected",()=>{this.subscribeAll(),this.timelineSender&&this.timelineSender.send(this.connection.isUsingTLS())}),this.connection.bind("message",i=>{var o=i.event,l=o.indexOf("pusher_internal:")===0;if(i.channel){var b=this.channel(i.channel);b&&b.handleEvent(i)}l||this.global_emitter.emit(i.event,i.data)}),this.connection.bind("connecting",()=>{this.channels.disconnect()}),this.connection.bind("disconnected",()=>{this.channels.disconnect()}),this.connection.bind("error",i=>{H.warn(i)}),V.instances.push(this),this.timeline.info({instances:V.instances.length}),this.user=new pr(this),V.isReady&&this.connect()}channel(e){return this.channels.find(e)}allChannels(){return this.channels.all()}connect(){if(this.connection.connect(),this.timelineSender&&!this.timelineSenderTimer){var e=this.connection.isUsingTLS(),t=this.timelineSender;this.timelineSenderTimer=new Se(6e4,function(){t.send(e)})}}disconnect(){this.connection.disconnect(),this.timelineSenderTimer&&(this.timelineSenderTimer.ensureAborted(),this.timelineSenderTimer=null)}bind(e,t,r){return this.global_emitter.bind(e,t,r),this}unbind(e,t,r){return this.global_emitter.unbind(e,t,r),this}bind_global(e){return this.global_emitter.bind_global(e),this}unbind_global(e){return this.global_emitter.unbind_global(e),this}unbind_all(e){return this.global_emitter.unbind_all(),this}subscribeAll(){var e;for(e in this.channels.channels)this.channels.channels.hasOwnProperty(e)&&this.subscribe(e)}subscribe(e){var t=this.channels.add(e,this);return t.subscriptionPending&&t.subscriptionCancelled?t.reinstateSubscription():!t.subscriptionPending&&this.connection.state==="connected"&&t.subscribe(),t}unsubscribe(e){var t=this.channels.find(e);t&&t.subscriptionPending?t.cancelSubscription():(t=this.channels.remove(e),t&&t.subscribed&&t.unsubscribe())}send_event(e,t,r){return this.connection.send_event(e,t,r)}shouldUseTLS(){return this.config.useTLS}signin(){this.user.signin()}}V.instances=[],V.isReady=!1,V.logToConsole=!1,V.Runtime=E,V.ScriptReceivers=E.ScriptReceivers,V.DependenciesReceivers=E.DependenciesReceivers,V.auth_callbacks=E.auth_callbacks;var ct=I.default=V;function fr(n){if(n==null)throw"You must pass your app key when you instantiate Pusher."}E.setup(V)})])})})(ye)),ye.exports}var Mt=Nt();const Ut=Ue(Mt),ke={MessageSent:"App\\Events\\MessageSent",MessageRead:"App\\Events\\MessageRead",TypingStarted:"App\\Events\\TypingStarted",AdminStatusChanged:"App\\Events\\AdminStatusChanged",MessageTranslated:"App\\Events\\MessageTranslated"};function jt(R){const{apiUrl:q,wsKey:g,wsPort:I,forceTLS:C=!1,authorizeChannel:x}=R,c=new URL(q),S=c.hostname;let p=null,T=null,w=null,f=!1,v=!1;const m={};function _(y,k){m[y]||(m[y]=[]),m[y].push(k)}function d(y,k){m[y]&&m[y].forEach(W=>W(k))}function u(){return f&&v}function h(){p||(p=new Ut(g,{wsHost:S,wsPort:I||(C?443:parseInt(c.port)||80),wssPort:I||443,forceTLS:C,enabledTransports:["ws"],disableStats:!0,channelAuthorization:{customHandler:({socketId:y,channelName:k},W)=>{x(k.replace("private-conversation.",""),y,k).then(B=>W(null,B)).catch(B=>W(B,null))}},cluster:"mt1"}),p.connection.bind("connected",()=>{f=!0,d("connected")}),p.connection.bind("disconnected",()=>{f=!1,d("disconnected")}),p.connection.bind("error",y=>{f=!1,d("error",y)}))}function L(y){p||h(),T&&T.unbind_all(),v=!1,T=p.subscribe(`private-conversation.${y}`),T.bind("pusher:subscription_succeeded",()=>{v=!0}),T.bind("pusher:subscription_error",()=>{v=!1}),T.bind(ke.MessageSent,k=>d("message",k.message)),T.bind(ke.MessageRead,k=>d("read",k)),T.bind(ke.TypingStarted,k=>d("typing",k)),T.bind(ke.MessageTranslated,k=>d("translated",k)),T.bind("MessageSent",k=>d("message",k.message)),T.bind("MessageRead",k=>d("read",k)),T.bind("TypingStarted",k=>d("typing",k)),T.bind("MessageTranslated",k=>d("translated",k))}function M(y){p||h(),w&&w.unbind_all(),w=p.subscribe(`site.${y}`),w.bind(ke.AdminStatusChanged,k=>d("adminStatus",k)),w.bind("AdminStatusChanged",k=>d("adminStatus",k))}function N(){T&&(T.unbind_all(),T=null),w&&(w.unbind_all(),w=null),p&&(p.disconnect(),p=null),f=!1,v=!1}return{on:_,connect:h,subscribeConversation:L,subscribeSite:M,disconnect:N,isConnected:u}}const Le={en:{title:"Live Chat",placeholder:"Type a message...",send:"Send",online:"Customer Service",offline:"Offline",enterName:"Enter your name",startChat:"Start Chat",noMessages:"No messages yet",rateLimitCooldown:"Please wait a few seconds before sending another message.",rateLimitExceeded:"You have sent too many messages. Please try again later.",messageTooLong:"Message is too long. Maximum 1000 characters.",aiLabel:"AI",aiActive:"AI Assistant",aiTyping:"AI is thinking...",connectionError:"Connection lost. Reconnecting...",serviceUnavailable:"Chat service is currently unavailable. Please try again later.",translatedFrom:"Translated from",showOriginal:"Show original",greeting:"Hi! How can I help you today?",conversationClosed:"This conversation has been closed.",startNewChat:"Start New Chat"},nl:{title:"Live Chat",placeholder:"Typ een bericht...",send:"Verzenden",online:"Klantenservice",offline:"Offline",enterName:"Voer uw naam in",startChat:"Start Chat",noMessages:"Nog geen berichten",rateLimitCooldown:"Wacht een paar seconden voordat u nog een bericht stuurt.",rateLimitExceeded:"U heeft te veel berichten gestuurd. Probeer het later opnieuw.",messageTooLong:"Bericht is te lang. Maximaal 1000 tekens.",aiLabel:"AI",aiActive:"AI-assistent",aiTyping:"AI denkt na...",connectionError:"Verbinding verbroken. Opnieuw verbinden...",serviceUnavailable:"Chatservice is momenteel niet beschikbaar. Probeer het later opnieuw.",translatedFrom:"Vertaald uit",showOriginal:"Toon origineel",greeting:"Hallo! Hoe kan ik u vandaag helpen?",conversationClosed:"Dit gesprek is gesloten.",startNewChat:"Nieuw Gesprek"},de:{title:"Live-Chat",placeholder:"Nachricht eingeben...",send:"Senden",online:"Kundenservice",offline:"Offline",enterName:"Geben Sie Ihren Namen ein",startChat:"Chat starten",noMessages:"Noch keine Nachrichten",rateLimitCooldown:"Bitte warten Sie einige Sekunden, bevor Sie eine weitere Nachricht senden.",rateLimitExceeded:"Sie haben zu viele Nachrichten gesendet. Bitte versuchen Sie es später erneut.",messageTooLong:"Nachricht ist zu lang. Maximal 1000 Zeichen.",aiLabel:"KI",aiActive:"KI-Assistent",aiTyping:"KI denkt nach...",connectionError:"Verbindung verloren. Erneut verbinden...",serviceUnavailable:"Chat-Service ist derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.",translatedFrom:"Übersetzt aus",showOriginal:"Original anzeigen",greeting:"Hallo! Wie kann ich Ihnen heute helfen?"},fr:{title:"Chat en direct",placeholder:"Tapez un message...",send:"Envoyer",online:"Service client",offline:"Hors ligne",enterName:"Entrez votre nom",startChat:"Démarrer le chat",noMessages:"Pas encore de messages",rateLimitCooldown:"Veuillez patienter quelques secondes avant d'envoyer un autre message.",rateLimitExceeded:"Vous avez envoyé trop de messages. Veuillez réessayer plus tard.",messageTooLong:"Le message est trop long. Maximum 1000 caractères.",aiLabel:"IA",aiActive:"Assistant IA",aiTyping:"L'IA réfléchit...",connectionError:"Connexion perdue. Reconnexion...",serviceUnavailable:"Le service de chat est actuellement indisponible. Veuillez réessayer plus tard.",translatedFrom:"Traduit de",showOriginal:"Afficher l'original",greeting:"Bonjour ! Comment puis-je vous aider aujourd'hui ?"},es:{title:"Chat en vivo",placeholder:"Escribe un mensaje...",send:"Enviar",online:"Atencion al cliente",offline:"Desconectado",enterName:"Ingresa tu nombre",startChat:"Iniciar chat",noMessages:"Aún no hay mensajes",rateLimitCooldown:"Por favor espera unos segundos antes de enviar otro mensaje.",rateLimitExceeded:"Has enviado demasiados mensajes. Por favor inténtalo más tarde.",messageTooLong:"El mensaje es demasiado largo. Máximo 1000 caracteres.",aiLabel:"IA",aiActive:"Asistente IA",aiTyping:"La IA está pensando...",connectionError:"Conexión perdida. Reconectando...",serviceUnavailable:"El servicio de chat no está disponible actualmente. Por favor inténtalo más tarde.",translatedFrom:"Traducido de",showOriginal:"Mostrar original",greeting:"¡Hola! ¿Cómo puedo ayudarte hoy?"},pt:{title:"Chat ao vivo",placeholder:"Digite uma mensagem...",send:"Enviar",online:"Atendimento ao cliente",offline:"Offline",enterName:"Digite seu nome",startChat:"Iniciar chat",noMessages:"Nenhuma mensagem ainda",rateLimitCooldown:"Por favor aguarde alguns segundos antes de enviar outra mensagem.",rateLimitExceeded:"Você enviou muitas mensagens. Por favor tente novamente mais tarde.",messageTooLong:"Mensagem muito longa. Máximo de 1000 caracteres.",aiLabel:"IA",aiActive:"Assistente IA",aiTyping:"IA está pensando...",connectionError:"Conexão perdida. Reconectando...",serviceUnavailable:"O serviço de chat está indisponível no momento. Por favor tente novamente mais tarde.",translatedFrom:"Traduzido de",showOriginal:"Mostrar original",greeting:"Olá! Como posso ajudá-lo hoje?"},tr:{title:"Canlı Sohbet",placeholder:"Bir mesaj yazın...",send:"Gönder",online:"Musteri Hizmetleri",offline:"Çevrimdışı",enterName:"Adınızı girin",startChat:"Sohbeti Başlat",noMessages:"Henüz mesaj yok",rateLimitCooldown:"Lütfen başka bir mesaj göndermeden önce birkaç saniye bekleyin.",rateLimitExceeded:"Çok fazla mesaj gönderdiniz. Lütfen daha sonra tekrar deneyin.",messageTooLong:"Mesaj çok uzun. Maksimum 1000 karakter.",aiLabel:"YZ",aiActive:"YZ Asistanı",aiTyping:"YZ düşünüyor...",connectionError:"Bağlantı kesildi. Yeniden bağlanılıyor...",serviceUnavailable:"Sohbet hizmeti şu anda kullanılamıyor. Lütfen daha sonra tekrar deneyin.",translatedFrom:"Şu dilden çevrildi:",showOriginal:"Orijinali göster",greeting:"Merhaba! Bugün size nasıl yardımcı olabilirim?",conversationClosed:"Bu görüşme kapatılmıştır.",startNewChat:"Yeni Sohbet"},zh:{title:"在线聊天",placeholder:"输入消息...",send:"发送",online:"客户服务",offline:"离线",enterName:"请输入您的姓名",startChat:"开始聊天",noMessages:"暂无消息",rateLimitCooldown:"请等待几秒钟再发送下一条消息。",rateLimitExceeded:"您发送的消息过多，请稍后再试。",messageTooLong:"消息过长，最多1000个字符。",aiLabel:"AI",aiActive:"AI助手",aiTyping:"AI正在思考...",connectionError:"连接断开，正在重新连接...",serviceUnavailable:"聊天服务暂时不可用，请稍后再试。",translatedFrom:"翻译自",showOriginal:"显示原文",greeting:"您好！今天我能为您做什么？"},ja:{title:"ライブチャット",placeholder:"メッセージを入力...",send:"送信",online:"カスタマーサービス",offline:"オフライン",enterName:"お名前を入力してください",startChat:"チャットを開始",noMessages:"メッセージはまだありません",rateLimitCooldown:"次のメッセージを送信する前に数秒お待ちください。",rateLimitExceeded:"メッセージの送信が多すぎます。後でもう一度お試しください。",messageTooLong:"メッセージが長すぎます。最大1000文字です。",aiLabel:"AI",aiActive:"AIアシスタント",aiTyping:"AIが考えています...",connectionError:"接続が切断されました。再接続中...",serviceUnavailable:"チャットサービスは現在利用できません。後でもう一度お試しください。",translatedFrom:"翻訳元：",showOriginal:"原文を表示",greeting:"こんにちは！本日はどのようにお手伝いできますか？"},ko:{title:"실시간 채팅",placeholder:"메시지를 입력하세요...",send:"전송",online:"고객센터",offline:"오프라인",enterName:"이름을 입력하세요",startChat:"채팅 시작",noMessages:"아직 메시지가 없습니다",rateLimitCooldown:"다음 메시지를 보내기 전에 잠시 기다려 주세요.",rateLimitExceeded:"너무 많은 메시지를 보냈습니다. 나중에 다시 시도해 주세요.",messageTooLong:"메시지가 너무 깁니다. 최대 1000자입니다.",aiLabel:"AI",aiActive:"AI 어시스턴트",aiTyping:"AI가 생각 중...",connectionError:"연결이 끊어졌습니다. 재연결 중...",serviceUnavailable:"채팅 서비스를 현재 이용할 수 없습니다. 나중에 다시 시도해 주세요.",translatedFrom:"번역 원본:",showOriginal:"원문 보기",greeting:"안녕하세요! 오늘 무엇을 도와드릴까요?"},ar:{title:"الدردشة المباشرة",placeholder:"اكتب رسالة...",send:"إرسال",online:"خدمة العملاء",offline:"غير متصل",enterName:"أدخل اسمك",startChat:"بدء الدردشة",noMessages:"لا توجد رسائل بعد",rateLimitCooldown:"يرجى الانتظار بضع ثوانٍ قبل إرسال رسالة أخرى.",rateLimitExceeded:"لقد أرسلت رسائل كثيرة جداً. يرجى المحاولة لاحقاً.",messageTooLong:"الرسالة طويلة جداً. الحد الأقصى 1000 حرف.",aiLabel:"ذ.ا.",aiActive:"مساعد الذكاء الاصطناعي",aiTyping:"الذكاء الاصطناعي يفكر...",connectionError:"انقطع الاتصال. جارٍ إعادة الاتصال...",serviceUnavailable:"خدمة الدردشة غير متاحة حالياً. يرجى المحاولة لاحقاً.",translatedFrom:"مترجم من",showOriginal:"عرض الأصل",greeting:"مرحباً! كيف يمكنني مساعدتك اليوم؟"},ru:{title:"Онлайн-чат",placeholder:"Введите сообщение...",send:"Отправить",online:"Служба поддержки",offline:"Офлайн",enterName:"Введите ваше имя",startChat:"Начать чат",noMessages:"Сообщений пока нет",rateLimitCooldown:"Пожалуйста, подождите несколько секунд перед отправкой следующего сообщения.",rateLimitExceeded:"Вы отправили слишком много сообщений. Пожалуйста, попробуйте позже.",messageTooLong:"Сообщение слишком длинное. Максимум 1000 символов.",aiLabel:"ИИ",aiActive:"ИИ-ассистент",aiTyping:"ИИ думает...",connectionError:"Соединение потеряно. Переподключение...",serviceUnavailable:"Чат-сервис временно недоступен. Пожалуйста, попробуйте позже.",translatedFrom:"Переведено с",showOriginal:"Показать оригинал",greeting:"Здравствуйте! Чем могу помочь?"},hi:{title:"लाइव चैट",placeholder:"संदेश लिखें...",send:"भेजें",online:"ग्राहक सेवा",offline:"ऑफलाइन",enterName:"अपना नाम दर्ज करें",startChat:"चैट शुरू करें",noMessages:"अभी तक कोई संदेश नहीं",rateLimitCooldown:"कृपया अगला संदेश भेजने से पहले कुछ सेकंड प्रतीक्षा करें।",rateLimitExceeded:"आपने बहुत अधिक संदेश भेजे हैं। कृपया बाद में पुनः प्रयास करें।",messageTooLong:"संदेश बहुत लंबा है। अधिकतम 1000 अक्षर।",aiLabel:"AI",aiActive:"AI सहायक",aiTyping:"AI सोच रहा है...",connectionError:"कनेक्शन टूट गया। पुनः कनेक्ट हो रहा है...",serviceUnavailable:"चैट सेवा वर्तमान में अनुपलब्ध है। कृपया बाद में पुनः प्रयास करें।",translatedFrom:"अनुवादित भाषा:",showOriginal:"मूल दिखाएं",greeting:"नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूँ?"}};function zt(R="en"){let q=Le[R]?R:"en";return{t(g){var I;return((I=Le[q])==null?void 0:I[g])||Le.en[g]||g},setLanguage(g){Le[g]&&(q=g)},getLanguage(){return q},getSupportedLanguages(){return Object.keys(Le)}}}const Ht='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',ht='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',Dt=45e3,qt=1e4;function Bt({api:R,ws:q,i18n:g,position:I="bottom-right"}){let C=!1,x=!1,c=[],S=0,p=!1,T=!1,w=null,f=null,v="",m="active",_="";const d=new Set,u="chatpilot_language",h=g.getSupportedLanguages?g.getSupportedLanguages():["en","tr","nl"];function L(){try{const s=localStorage.getItem(u);return h.includes(s)?s:g.getLanguage()}catch{return g.getLanguage()}}function M(s){if(h.includes(s)){g.setLanguage(s);try{localStorage.setItem(u,s)}catch{}}}M(L());let N,y,k,W=null,B=null,K=null,Y=null;function Ae(s){const a=!!s;if(p===a||(p=a,!C))return;const P=y==null?void 0:y.querySelector(".cp-status");if(P){P.className=`cp-status ${p?"online":"ai"}`,P.textContent=p?g.t("online"):g.t("aiActive");return}Z()}function ue(s){return new Date(s).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function we(){N=document.createElement("chatpilot-widget"),y=N.attachShadow({mode:"open"});const s=document.createElement("style");s.textContent=`:host {
  --cp-primary: #6366f1;
  --cp-primary-dark: #4f46e5;
  --cp-bg: #ffffff;
  --cp-bg-alt: #f9fafb;
  --cp-text: #111827;
  --cp-text-secondary: #6b7280;
  --cp-border: #e5e7eb;
  --cp-error: #dc2626;
  --cp-error-bg: #fef2f2;
  --cp-error-border: #fecaca;
  --cp-ai-color: #7c3aed;
  --cp-ai-bg: #ede9fe;
  --cp-success: #22c55e;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.4;
}

:host(.dark) {
  --cp-primary: #818cf8;
  --cp-primary-dark: #6366f1;
  --cp-bg: #1f2937;
  --cp-bg-alt: #374151;
  --cp-text: #f9fafb;
  --cp-text-secondary: #9ca3af;
  --cp-border: #4b5563;
  --cp-error: #fca5a5;
  --cp-error-bg: #450a0a;
  --cp-error-border: #7f1d1d;
  --cp-ai-color: #c4b5fd;
  --cp-ai-bg: #2e1065;
  --cp-success: #4ade80;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.cp-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 2147483647;
}

.cp-container.left {
  right: auto;
  left: 24px;
}

/* Floating Button */
.cp-button {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--cp-primary);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s, background-color 0.2s;
  position: relative;
}

.cp-button:hover {
  transform: scale(1.05);
  background: var(--cp-primary-dark);
}

.cp-button.open {
  background: var(--cp-text-secondary);
}

.cp-button svg {
  width: 28px;
  height: 28px;
}

.cp-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: #ef4444;
  color: white;
  font-size: 12px;
  font-weight: 600;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
}

/* Chat Window */
.cp-window {
  position: absolute;
  bottom: 72px;
  right: 0;
  width: 360px;
  max-width: calc(100vw - 48px);
  height: 480px;
  max-height: calc(100vh - 120px);
  background: var(--cp-bg);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--cp-border);
  animation: cp-slideUp 0.2s ease-out;
}

.cp-container.left .cp-window {
  right: auto;
  left: 0;
}

@keyframes cp-slideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Header */
.cp-header {
  padding: 16px;
  background: var(--cp-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.cp-header-info h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.cp-status {
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0.9;
}

.cp-status::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #9ca3af;
}

.cp-status.online::before { background: var(--cp-success); }
.cp-status.ai::before { background: var(--cp-success); }

.cp-close {
  background: transparent;
  border: none;
  color: white;
  cursor: pointer;
  padding: 4px;
  display: flex;
  opacity: 0.8;
  transition: opacity 0.2s;
}

.cp-close:hover { opacity: 1; }
.cp-close svg { width: 20px; height: 20px; }

.cp-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cp-lang-select {
  background: rgba(255, 255, 255, 0.18);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 6px;
  font-size: 11px;
  padding: 4px 6px;
  min-width: 56px;
  cursor: pointer;
}

.cp-lang-select option {
  color: #111827;
}

/* Name Form */
.cp-name-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
}

.cp-name-form p {
  color: var(--cp-text);
  margin-bottom: 16px;
}

.cp-name-form form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cp-name-form input {
  padding: 12px 16px;
  border: 1px solid var(--cp-border);
  border-radius: 8px;
  font-size: 14px;
  background: var(--cp-bg-alt);
  color: var(--cp-text);
  outline: none;
  transition: border-color 0.2s;
}

.cp-name-form input:focus { border-color: var(--cp-primary); }

.cp-name-form button {
  padding: 12px 24px;
  background: var(--cp-primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.cp-name-form button:hover:not(:disabled) { background: var(--cp-primary-dark); }
.cp-name-form button:disabled { opacity: 0.5; cursor: not-allowed; }

/* Messages */
.cp-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cp-no-messages {
  color: var(--cp-text-secondary);
  text-align: center;
  margin: auto;
}

.cp-msg {
  display: flex;
  max-width: 85%;
}

.cp-msg.sent { align-self: flex-end; }
.cp-msg.received { align-self: flex-start; }

.cp-msg-content {
  min-width: 0;
  padding: 10px 14px;
  border-radius: 16px;
}

.cp-msg.sent .cp-msg-content {
  background: var(--cp-primary);
  color: white;
  border-bottom-right-radius: 4px;
}

.cp-msg.received .cp-msg-content {
  background: var(--cp-bg-alt);
  color: var(--cp-text);
  border: 1px solid var(--cp-border);
  border-bottom-left-radius: 4px;
}

.cp-msg-content p {
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.cp-msg-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.cp-msg-time {
  font-size: 10px;
  opacity: 0.7;
}

.cp-msg.sent .cp-msg-meta { justify-content: flex-end; }

/* AI badge */
.cp-ai-badge {
  font-size: 10px;
  font-weight: 600;
  color: var(--cp-ai-color);
  background: var(--cp-ai-bg);
  padding: 2px 6px;
  border-radius: 4px;
  margin-bottom: 4px;
  display: inline-block;
}

.cp-msg.ai .cp-msg-content {
  border-color: #c4b5fd;
}

/* System Messages */
.cp-msg.system {
  display: flex;
  justify-content: center;
  margin: 8px 0;
}

.cp-msg.system .cp-msg-content {
  background: var(--cp-bg-alt);
  border: 1px dashed var(--cp-border);
  border-radius: 12px;
  padding: 6px 14px;
  max-width: none;
}

.cp-msg.system .cp-msg-content p {
  color: var(--cp-text-secondary);
  font-size: 12px;
  text-align: center;
  font-style: italic;
}

/* Closed Conversation */
.cp-closed-area {
  text-align: center;
  padding: 16px !important;
}

.cp-closed-msg {
  color: var(--cp-text-secondary);
  font-size: 13px;
  margin-bottom: 10px;
}

.cp-new-chat-btn {
  background: var(--cp-primary);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 20px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s;
}

.cp-new-chat-btn:hover {
  background: var(--cp-primary-dark);
}

/* Offline Status */
.cp-status.offline::before { background: var(--cp-text-secondary); }

/* Translate Toggle */
.cp-translate-toggle {
  background: none;
  border: none;
  color: var(--cp-text-secondary);
  font-size: 10px;
  cursor: pointer;
  padding: 2px 0;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.cp-translate-toggle:hover { opacity: 1; }

.cp-msg.sent .cp-translate-toggle { color: rgba(255, 255, 255, 0.7); }
.cp-msg.sent .cp-translate-toggle:hover { color: rgba(255, 255, 255, 0.9); }

/* Typing Indicator */
.cp-typing {
  display: flex;
  gap: 4px;
  padding: 4px 0;
}

.cp-typing span {
  width: 8px;
  height: 8px;
  background: var(--cp-ai-color);
  border-radius: 50%;
  animation: cp-bounce 1.4s infinite ease-in-out both;
}

.cp-typing span:nth-child(1) { animation-delay: -0.32s; }
.cp-typing span:nth-child(2) { animation-delay: -0.16s; }

@keyframes cp-bounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
}

/* Input */
.cp-input-area {
  border-top: 1px solid var(--cp-border);
  background: var(--cp-bg);
  flex-shrink: 0;
}

.cp-input-form {
  padding: 12px 16px;
  display: flex;
  gap: 8px;
}

.cp-input-form input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid var(--cp-border);
  border-radius: 20px;
  font-size: 14px;
  background: var(--cp-bg-alt);
  color: var(--cp-text);
  outline: none;
  transition: border-color 0.2s;
}

.cp-input-form input:focus { border-color: var(--cp-primary); }

.cp-input-form button {
  padding: 10px 18px;
  background: var(--cp-primary);
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.cp-input-form button:hover:not(:disabled) { background: var(--cp-primary-dark); }
.cp-input-form button:disabled { opacity: 0.5; cursor: not-allowed; }

/* Character counter */
.cp-char-counter {
  font-size: 11px;
  color: var(--cp-text-secondary);
  text-align: right;
  padding: 2px 16px 4px;
}

.cp-char-counter.warning { color: var(--cp-error); }

/* Rate limit error */
.cp-error {
  padding: 6px 12px;
  background: var(--cp-error-bg);
  color: var(--cp-error);
  font-size: 12px;
  text-align: center;
  border-top: 1px solid var(--cp-error-border);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.cp-error-dismiss {
  background: none;
  border: none;
  color: var(--cp-error);
  font-size: 16px;
  cursor: pointer;
  padding: 0 2px;
  line-height: 1;
  opacity: 0.7;
}

.cp-error-dismiss:hover { opacity: 1; }

/* Responsive */
@media (max-width: 480px) {
  .cp-container { bottom: 16px; right: 16px; }
  .cp-container.left { left: 16px; }
  .cp-button { width: 54px; height: 54px; }
  .cp-window {
    width: calc(100vw - 32px);
    height: calc(100vh - 100px);
    bottom: 66px;
  }
}
`,y.appendChild(s),k=document.createElement("div"),k.className=`cp-container${I==="bottom-left"?" left":""}`,y.appendChild(k),document.body.appendChild(N),window.addEventListener("pagehide",xe);const a=R.getSession();a!=null&&a.conversationId&&(x=!0,He(a.conversationId),X(a.conversationId),je(a.conversationId),ze(a.conversationId)),Z()}function je(s){de(),W=setInterval(async()=>{q.isConnected()||await ie(s)},3e3)}function de(){W&&(clearInterval(W),W=null)}function Ge(){Ee(),B=setInterval(async()=>{try{const s=await R.getConfig(),a=s.data||s;Ae(a.admin_online)}catch{}},3e4)}function Ee(){B&&(clearInterval(B),B=null)}function ze(s){ce(),Y=s;const a=()=>R.sendHeartbeat(s).catch(()=>{});a(),K=setInterval(a,qt)}function ce(){clearInterval(K),K=null,Y=null}function xe(){Y&&R.sendOffline(Y).catch(()=>{})}async function He(s){try{const a=await R.getMessages(s,null,g.getLanguage());if(c=(a.messages||a.data||a||[]).map(Se),a.conversation_status){const P=m==="active";m=a.conversation_status,P&&m==="closed"&&de()}J(),Z(),ee()}catch(a){(a.status===401||a.status===403||a.status===404)&&(ce(),R.clearSession(),x=!1,c=[],Z())}}async function ie(s){try{const a=await R.getMessages(s,null,g.getLanguage());if(a.conversation_status&&a.conversation_status!==m){m=a.conversation_status,m==="closed"&&de(),c=(a.messages||a.data||a||[]).map(Se),Z(),ee();return}const P=(a.messages||a.data||a||[]).map(Se);if(P.length!==c.length){const j=new Set(c.map(z=>z.id)),$=P.filter(z=>!j.has(z.id));$.length>0&&($.forEach(z=>{c.push(z),!C&&z.sender!=="visitor"&&S++}),Pe(!1),ne(),Oe(),ee())}}catch{}}function Se(s){return{id:s.id,text:s.text,sender:s.sender_type||s.sender,timestamp:s.created_at||s.timestamp,readAt:s.read_at,language:s.language||null,translations:s.translations||null}}function Pe(s){clearTimeout(w),T=s,s&&(w=setTimeout(()=>{T=!1,ne()},Dt))}function X(s){q.subscribeConversation(s),q.on("message",a=>{const P=Se(a);c.find(j=>j.id===P.id)||(c=c.filter(j=>!(j.id.startsWith("temp-")&&j.text===P.text)),c.push(P),!C&&P.sender!=="visitor"&&S++,Pe(!1),ne(),Oe(),ee())}),q.on("typing",a=>{a.sender_type!=="visitor"&&(Pe(!0),ne(),ee())}),q.on("read",()=>{c.forEach(a=>{a.sender==="visitor"&&(a.readAt=new Date().toISOString())})}),q.on("translated",a=>{const P=c.find(j=>j.id===a.message_id);P&&(P.translations=a.translations,ne())}),q.on("adminStatus",a=>{Ae(a.online)})}function J(){C?S=0:S=c.filter(s=>s.sender!=="visitor"&&!s.readAt).length}function ee(){requestAnimationFrame(()=>{const s=y.querySelector(".cp-messages");s&&(s.scrollTop=s.scrollHeight)})}function he(){C=!C,C&&(S=0),Z(),C&&ee()}async function te(s){var $;s.preventDefault();const a=y.querySelector(".cp-name-input"),P=($=a==null?void 0:a.value)==null?void 0:$.trim();if(!P)return;const j=y.querySelector(".cp-name-btn");j.disabled=!0;try{const z=await R.createConversation(P,{page_url:window.location.href,language:g.getLanguage()});x=!0,X(z.conversationId),je(z.conversationId),ze(z.conversationId),Z()}catch(z){j.disabled=!1,z.code==="SERVICE_UNAVAILABLE"?f=g.t("serviceUnavailable"):z.code==="RATE_LIMITED"?f=g.t("rateLimitCooldown"):f=z.message||g.t("serviceUnavailable");let D=y.querySelector(".cp-name-form .cp-error");if(!D){D=document.createElement("div"),D.className="cp-error";const Q=y.querySelector(".cp-name-form");Q&&Q.appendChild(D)}D.innerHTML=`<span>${f}</span>`,f=null}}async function De(s){var z;s.preventDefault();const a=y.querySelector(".cp-msg-input"),P=(z=a==null?void 0:a.value)==null?void 0:z.trim();if(!P)return;if(P.length>1e3){f=g.t("messageTooLong"),fe();return}const j=R.getSession();if(!(j!=null&&j.conversationId))return;a.value="",v="",f=null,_e();const $={id:"temp-"+Date.now(),text:P,sender:"visitor",timestamp:new Date().toISOString()};c.push($),ne(),ee();try{await R.sendMessage(j.conversationId,P,g.getLanguage())}catch(D){c=c.filter(Q=>Q.id!==$.id),D.code==="UNAUTHORIZED"?(ce(),R.clearSession(),x=!1,c=[],m="active",f=g.t("conversationClosed"),fe(),Z()):D.code==="RATE_LIMITED"?(f=g.t("rateLimitCooldown"),fe(),setTimeout(()=>{f===g.t("rateLimitCooldown")&&(f=null,_e())},(D.retryAfter||3)*1e3)):D.code==="SERVICE_UNAVAILABLE"?(f=g.t("serviceUnavailable"),fe()):(f=D.message||g.t("serviceUnavailable"),fe()),ne()}}function Ke(s){v=s.target.value;const a=y.querySelector(".cp-char-counter");a&&(v.length>0?(a.textContent=`${v.length}/1000`,a.style.display="block",a.className=`cp-char-counter${v.length>900?" warning":""}`):a.style.display="none")}function pe(){xe(),ce(),de(),Ee(),q.disconnect(),R.clearSession(),x=!1,c=[],m="active",Z()}function Ie(){f=null,_e()}function qe(s){var Fe;if(s.sender==="system")return`<div class="cp-msg system"><div class="cp-msg-content"><p>${$e(s.text)}</p></div></div>`;const a=s.sender==="visitor",P=s.sender==="ai",j=g.getLanguage(),$=(Fe=s.translations)==null?void 0:Fe[j],z=!a&&$&&$!==s.text,D=d.has(s.id),Q=z&&!D?s.translations[j]:s.text;let le=`<div class="${`cp-msg ${a?"sent":"received"}${P?" ai":""}`}"><div class="cp-msg-content">`;if(P&&(le+=`<span class="cp-ai-badge">${g.t("aiLabel")}</span>`),le+=`<p>${$e(Q)}</p>`,z){const et=(s.language||"en").toUpperCase(),Re=D?g.t("translatedFrom"):g.t("showOriginal");le+=`<button class="cp-translate-toggle" data-msg-id="${s.id}">${Re}${D?"":` (${et})`}</button>`}return le+=`<div class="cp-msg-meta"><span class="cp-msg-time">${ue(s.timestamp)}</span></div>`,le+="</div></div>",le}function ne(){const s=y.querySelector(".cp-messages");if(!s)return;let a="";c.length===0?a=`<div class="cp-no-messages">${g.t("noMessages")}</div>`:c.forEach(P=>{a+=qe(P)}),T&&(a+=`<div class="cp-msg received ai"><div class="cp-msg-content">
        <span class="cp-ai-badge">${g.t("aiLabel")}</span>
        <div class="cp-typing"><span></span><span></span><span></span></div>
      </div></div>`),s.innerHTML=a,Be()}function Oe(){const s=y.querySelector(".cp-badge"),a=y.querySelector(".cp-button");if(a)if(!C&&S>0)if(s)s.textContent=S;else{const P=document.createElement("span");P.className="cp-badge",P.textContent=S,a.appendChild(P)}else s&&s.remove()}function fe(){const s=y.querySelector(".cp-input-area");if(!s||!f)return;let a=y.querySelector(".cp-error");a||(a=document.createElement("div"),a.className="cp-error",s.insertBefore(a,s.firstChild)),a.innerHTML=`<span>${f}</span><button class="cp-error-dismiss">&times;</button>`,a.querySelector(".cp-error-dismiss").addEventListener("click",Ie)}function _e(){const s=y.querySelector(".cp-error");s&&s.remove()}function Z(){if(k.innerHTML="",C){const a=document.createElement("div");a.className="cp-window",a.innerHTML=Ye()+(x?Qe()+Ce():Ze()),k.appendChild(a),requestAnimationFrame(()=>H())}const s=document.createElement("button");s.className=`cp-button${C?" open":""}`,s.innerHTML=C?ht:Ht,!C&&S>0&&(s.innerHTML+=`<span class="cp-badge">${S}</span>`),s.addEventListener("click",he),k.appendChild(s)}function Ye(){let s,a;m==="closed"?(s="offline",a=g.t("conversationClosed")):p?(s="online",a=g.t("online")):(s="ai",a=g.t("aiActive"));const P=g.getLanguage(),j=h.map($=>`<option value="${$}" ${P===$?"selected":""}>${$.toUpperCase()}</option>`).join("");return`<div class="cp-header">
      <div class="cp-header-info">
        <h3>${g.t("title")}</h3>
        <div class="cp-status ${s}">${a}</div>
      </div>
      <div class="cp-header-actions">
        <select class="cp-lang-select" aria-label="Language">${j}</select>
        <button class="cp-close">${ht}</button>
      </div>
    </div>`}function Ze(){return`<div class="cp-name-form">
      <p>${_||g.t("enterName")}</p>
      <form>
        <input type="text" class="cp-name-input" placeholder="${g.t("enterName")}" maxlength="50" required>
        <button type="submit" class="cp-name-btn">${g.t("startChat")}</button>
      </form>
    </div>`}function Qe(){let s='<div class="cp-messages">';return c.length===0?s+=`<div class="cp-no-messages">${g.t("noMessages")}</div>`:c.forEach(a=>{s+=qe(a)}),T&&(s+=`<div class="cp-msg received ai"><div class="cp-msg-content">
        <span class="cp-ai-badge">${g.t("aiLabel")}</span>
        <div class="cp-typing"><span></span><span></span><span></span></div>
      </div></div>`),s+="</div>",s}function Ce(){if(m==="closed")return`<div class="cp-input-area cp-closed-area">
        <p class="cp-closed-msg">${g.t("conversationClosed")}</p>
        <button class="cp-new-chat-btn">${g.t("startNewChat")}</button>
      </div>`;let s='<div class="cp-input-area">';return f&&(s+=`<div class="cp-error"><span>${f}</span><button class="cp-error-dismiss">&times;</button></div>`),s+=`<div class="cp-char-counter" style="display:none"></div>
      <form class="cp-input-form">
        <input type="text" class="cp-msg-input" placeholder="${g.t("placeholder")}" maxlength="1000">
        <button type="submit">${g.t("send")}</button>
      </form></div>`,s}function Be(){y.querySelectorAll(".cp-translate-toggle").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.msgId;d.has(a)?d.delete(a):d.add(a),ne(),ee()})})}function H(){const s=y.querySelector(".cp-close");s&&s.addEventListener("click",he);const a=y.querySelector(".cp-lang-select");a&&a.addEventListener("change",Q=>{M(Q.target.value);const ge=R.getSession();ge!=null&&ge.conversationId&&He(ge.conversationId),Z()});const P=y.querySelector(".cp-new-chat-btn");P&&P.addEventListener("click",pe);const j=y.querySelector(".cp-name-form form");j&&j.addEventListener("submit",te);const $=y.querySelector(".cp-input-form");$&&$.addEventListener("submit",De);const z=y.querySelector(".cp-msg-input");z&&(z.addEventListener("input",Ke),z.focus());const D=y.querySelector(".cp-error-dismiss");D&&D.addEventListener("click",Ie),Be(),ee()}function $e(s){const a=document.createElement("div");return a.textContent=s,a.innerHTML}return{init:we,open(){C||he()},close(){C&&he()},setAdminOnline(s){Ae(s)},startPresencePolling:Ge,destroy(){window.removeEventListener("pagehide",xe),xe(),ce(),clearTimeout(w),de(),Ee(),q.disconnect(),N&&N.parentNode&&N.parentNode.removeChild(N)},setTheme(s){s==="dark"?N.classList.add("dark"):N.classList.remove("dark")},applySettings(s){if(!(s!=null&&s.widget))return;const a=s.widget;a.theme&&(a.theme==="dark"?N.classList.add("dark"):N.classList.remove("dark")),a.position&&(a.position==="bottom-left"?k.classList.add("left"):k.classList.remove("left")),a.greeting&&(_=a.greeting)}}}let re=null;const pt={init(R={}){if(re)return console.warn("ChatPilot: Widget already initialized"),re;const{siteKey:q,apiUrl:g,wsKey:I,wsPort:C,language:x,position:c,theme:S,forceTLS:p}=R;if(!q||!g)return console.error("ChatPilot: siteKey and apiUrl are required"),null;const T=ae(g,q),w=zt(x),f=jt({apiUrl:g,authorizeChannel:T.authorizeChannel,wsKey:I||"chatpilot-reverb-key",wsPort:C,forceTLS:p??g.startsWith("https")}),v=Bt({api:T,ws:f,i18n:w,position:c||"bottom-right"});return S==="dark"?(v.init(),v.setTheme("dark")):v.init(),T.getConfig().then(m=>{const _=m.data||m;v.setAdminOnline(!!_.admin_online),v.applySettings(_.settings),_.site_id&&(f.subscribeSite(_.site_id),v.startPresencePolling())}).catch(()=>{}),f.connect(),re=v,v},destroy(){re&&(re.destroy(),re=null)},open(){re&&re.open()},close(){re&&re.close()}};return typeof window<"u"&&(window.ChatPilotWidget=pt),pt}));(function(){if(typeof window>"u")return;var G=document.currentScript||document.querySelector("script[data-site-key]");if(!G)return;var ae=G.getAttribute("data-site-key"),Ue=G.getAttribute("data-api");if(!ae||!Ue)return;function ye(){window.ChatPilotWidget.init({siteKey:ae,apiUrl:Ue,language:G.getAttribute("data-language")||void 0,position:G.getAttribute("data-position")||void 0,theme:G.getAttribute("data-theme")||void 0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ye):ye()})();
