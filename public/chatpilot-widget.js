(function(J,ce){typeof exports=="object"&&typeof module<"u"?module.exports=ce():typeof define=="function"&&define.amd?define(ce):(J=typeof globalThis<"u"?globalThis:J||self,J.ChatPilotWidget=ce())})(this,(function(){"use strict";const J="chatpilot_session";function ce(N,H){const m=N.replace(/\/$/,"");function I(){try{const v=localStorage.getItem(J);return v?JSON.parse(v):null}catch{return null}}function _(v){localStorage.setItem(J,JSON.stringify(v))}function w(){localStorage.removeItem(J)}async function c(v,p,O=null,C={}){const f=I(),y={"Content-Type":"application/json",Accept:"application/json","X-Site-Key":H};f!=null&&f.visitorToken&&(y["X-Visitor-Token"]=f.visitorToken);let d;try{const x={method:v,headers:y,body:O?JSON.stringify(O):null,...C};v==="GET"&&p==="/v1/site/config"&&(x.cache="no-store"),d=await fetch(`${m}/api${p}`,x)}catch{const x=new Error("SERVICE_UNAVAILABLE");throw x.code="SERVICE_UNAVAILABLE",x}if(d.status===429){const x=await d.json().catch(()=>({})),g=new Error("Rate limited");throw g.retryAfter=x.retry_after||3,g.code="RATE_LIMITED",g}if(d.status===401){w();const x=await d.json().catch(()=>({})),g=new Error(x.message||"Unauthorized");throw g.status=401,g.code="UNAUTHORIZED",g}if(!d.ok){const x=await d.json().catch(()=>({})),g=new Error(x.message||`HTTP ${d.status}`);throw g.status=d.status,g}return d.json()}return{getSession:I,saveSession:_,clearSession:w,async getConfig(){return c("GET","/v1/site/config")},async createConversation(v,p={}){var f,y;const O=await c("POST","/v1/conversations",{visitor_name:v,metadata:p}),C={conversationId:((f=O.data)==null?void 0:f.id)||O.id,visitorToken:((y=O.data)==null?void 0:y.visitor_token)||O.visitor_token,visitorName:v};return _(C),C},async getMessages(v,p=null,O=null){const C=new URLSearchParams;p&&C.set("after",p),O&&C.set("language",O);const f=C.toString()?`?${C.toString()}`:"";return c("GET",`/v1/conversations/${v}/messages${f}`)},async sendMessage(v,p,O=null){const C={text:p};return O&&(C.language=O),c("POST",`/v1/conversations/${v}/messages`,C)},async sendHeartbeat(v){return c("POST",`/v1/conversations/${v}/heartbeat`)},async sendOffline(v){return c("POST",`/v1/conversations/${v}/offline`,null,{keepalive:!0})}}}function Ne(N){return N&&N.__esModule&&Object.prototype.hasOwnProperty.call(N,"default")?N.default:N}var be={exports:{}};/*!
 * Pusher JavaScript Library v8.4.0
 * https://pusher.com/
 *
 * Copyright 2020, Pusher
 * Released under the MIT licence.
 */var ut;function Rt(){return ut||(ut=1,(function(N,H){(function(I,_){N.exports=_()})(window,function(){return(function(m){var I={};function _(w){if(I[w])return I[w].exports;var c=I[w]={i:w,l:!1,exports:{}};return m[w].call(c.exports,c,c.exports,_),c.l=!0,c.exports}return _.m=m,_.c=I,_.d=function(w,c,v){_.o(w,c)||Object.defineProperty(w,c,{enumerable:!0,get:v})},_.r=function(w){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(w,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(w,"__esModule",{value:!0})},_.t=function(w,c){if(c&1&&(w=_(w)),c&8||c&4&&typeof w=="object"&&w&&w.__esModule)return w;var v=Object.create(null);if(_.r(v),Object.defineProperty(v,"default",{enumerable:!0,value:w}),c&2&&typeof w!="string")for(var p in w)_.d(v,p,(function(O){return w[O]}).bind(null,p));return v},_.n=function(w){var c=w&&w.__esModule?function(){return w.default}:function(){return w};return _.d(c,"a",c),c},_.o=function(w,c){return Object.prototype.hasOwnProperty.call(w,c)},_.p="",_(_.s=2)})([(function(m,I,_){var w=this&&this.__extends||(function(){var g=function(u,h){return g=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(k,E){k.__proto__=E}||function(k,E){for(var S in E)E.hasOwnProperty(S)&&(k[S]=E[S])},g(u,h)};return function(u,h){g(u,h);function k(){this.constructor=u}u.prototype=h===null?Object.create(h):(k.prototype=h.prototype,new k)}})();Object.defineProperty(I,"__esModule",{value:!0});var c=256,v=(function(){function g(u){u===void 0&&(u="="),this._paddingCharacter=u}return g.prototype.encodedLength=function(u){return this._paddingCharacter?(u+2)/3*4|0:(u*8+5)/6|0},g.prototype.encode=function(u){for(var h="",k=0;k<u.length-2;k+=3){var E=u[k]<<16|u[k+1]<<8|u[k+2];h+=this._encodeByte(E>>>18&63),h+=this._encodeByte(E>>>12&63),h+=this._encodeByte(E>>>6&63),h+=this._encodeByte(E>>>0&63)}var S=u.length-k;if(S>0){var E=u[k]<<16|(S===2?u[k+1]<<8:0);h+=this._encodeByte(E>>>18&63),h+=this._encodeByte(E>>>12&63),S===2?h+=this._encodeByte(E>>>6&63):h+=this._paddingCharacter||"",h+=this._paddingCharacter||""}return h},g.prototype.maxDecodedLength=function(u){return this._paddingCharacter?u/4*3|0:(u*6+7)/8|0},g.prototype.decodedLength=function(u){return this.maxDecodedLength(u.length-this._getPaddingLength(u))},g.prototype.decode=function(u){if(u.length===0)return new Uint8Array(0);for(var h=this._getPaddingLength(u),k=u.length-h,E=new Uint8Array(this.maxDecodedLength(k)),S=0,T=0,D=0,G=0,W=0,K=0,Y=0;T<k-4;T+=4)G=this._decodeChar(u.charCodeAt(T+0)),W=this._decodeChar(u.charCodeAt(T+1)),K=this._decodeChar(u.charCodeAt(T+2)),Y=this._decodeChar(u.charCodeAt(T+3)),E[S++]=G<<2|W>>>4,E[S++]=W<<4|K>>>2,E[S++]=K<<6|Y,D|=G&c,D|=W&c,D|=K&c,D|=Y&c;if(T<k-1&&(G=this._decodeChar(u.charCodeAt(T)),W=this._decodeChar(u.charCodeAt(T+1)),E[S++]=G<<2|W>>>4,D|=G&c,D|=W&c),T<k-2&&(K=this._decodeChar(u.charCodeAt(T+2)),E[S++]=W<<4|K>>>2,D|=K&c),T<k-3&&(Y=this._decodeChar(u.charCodeAt(T+3)),E[S++]=K<<6|Y,D|=Y&c),D!==0)throw new Error("Base64Coder: incorrect characters for decoding");return E},g.prototype._encodeByte=function(u){var h=u;return h+=65,h+=25-u>>>8&6,h+=51-u>>>8&-75,h+=61-u>>>8&-15,h+=62-u>>>8&3,String.fromCharCode(h)},g.prototype._decodeChar=function(u){var h=c;return h+=(42-u&u-44)>>>8&-c+u-43+62,h+=(46-u&u-48)>>>8&-c+u-47+63,h+=(47-u&u-58)>>>8&-c+u-48+52,h+=(64-u&u-91)>>>8&-c+u-65+0,h+=(96-u&u-123)>>>8&-c+u-97+26,h},g.prototype._getPaddingLength=function(u){var h=0;if(this._paddingCharacter){for(var k=u.length-1;k>=0&&u[k]===this._paddingCharacter;k--)h++;if(u.length<4||h>2)throw new Error("Base64Coder: incorrect padding")}return h},g})();I.Coder=v;var p=new v;function O(g){return p.encode(g)}I.encode=O;function C(g){return p.decode(g)}I.decode=C;var f=(function(g){w(u,g);function u(){return g!==null&&g.apply(this,arguments)||this}return u.prototype._encodeByte=function(h){var k=h;return k+=65,k+=25-h>>>8&6,k+=51-h>>>8&-75,k+=61-h>>>8&-13,k+=62-h>>>8&49,String.fromCharCode(k)},u.prototype._decodeChar=function(h){var k=c;return k+=(44-h&h-46)>>>8&-c+h-45+62,k+=(94-h&h-96)>>>8&-c+h-95+63,k+=(47-h&h-58)>>>8&-c+h-48+52,k+=(64-h&h-91)>>>8&-c+h-65+0,k+=(96-h&h-123)>>>8&-c+h-97+26,k},u})(v);I.URLSafeCoder=f;var y=new f;function d(g){return y.encode(g)}I.encodeURLSafe=d;function x(g){return y.decode(g)}I.decodeURLSafe=x,I.encodedLength=function(g){return p.encodedLength(g)},I.maxDecodedLength=function(g){return p.maxDecodedLength(g)},I.decodedLength=function(g){return p.decodedLength(g)}}),(function(m,I,_){Object.defineProperty(I,"__esModule",{value:!0});var w="utf8: invalid string",c="utf8: invalid source encoding";function v(C){for(var f=new Uint8Array(p(C)),y=0,d=0;d<C.length;d++){var x=C.charCodeAt(d);x<128?f[y++]=x:x<2048?(f[y++]=192|x>>6,f[y++]=128|x&63):x<55296?(f[y++]=224|x>>12,f[y++]=128|x>>6&63,f[y++]=128|x&63):(d++,x=(x&1023)<<10,x|=C.charCodeAt(d)&1023,x+=65536,f[y++]=240|x>>18,f[y++]=128|x>>12&63,f[y++]=128|x>>6&63,f[y++]=128|x&63)}return f}I.encode=v;function p(C){for(var f=0,y=0;y<C.length;y++){var d=C.charCodeAt(y);if(d<128)f+=1;else if(d<2048)f+=2;else if(d<55296)f+=3;else if(d<=57343){if(y>=C.length-1)throw new Error(w);y++,f+=4}else throw new Error(w)}return f}I.encodedLength=p;function O(C){for(var f=[],y=0;y<C.length;y++){var d=C[y];if(d&128){var x=void 0;if(d<224){if(y>=C.length)throw new Error(c);var g=C[++y];if((g&192)!==128)throw new Error(c);d=(d&31)<<6|g&63,x=128}else if(d<240){if(y>=C.length-1)throw new Error(c);var g=C[++y],u=C[++y];if((g&192)!==128||(u&192)!==128)throw new Error(c);d=(d&15)<<12|(g&63)<<6|u&63,x=2048}else if(d<248){if(y>=C.length-2)throw new Error(c);var g=C[++y],u=C[++y],h=C[++y];if((g&192)!==128||(u&192)!==128||(h&192)!==128)throw new Error(c);d=(d&15)<<18|(g&63)<<12|(u&63)<<6|h&63,x=65536}else throw new Error(c);if(d<x||d>=55296&&d<=57343)throw new Error(c);if(d>=65536){if(d>1114111)throw new Error(c);d-=65536,f.push(String.fromCharCode(55296|d>>10)),d=56320|d&1023}}f.push(String.fromCharCode(d))}return f.join("")}I.decode=O}),(function(m,I,_){m.exports=_(3).default}),(function(m,I,_){_.r(I);class w{constructor(e,t){this.lastId=0,this.prefix=e,this.name=t}create(e){this.lastId++;var t=this.lastId,r=this.prefix+t,i=this.name+"["+t+"]",o=!1,l=function(){o||(e.apply(null,arguments),o=!0)};return this[t]=l,{number:t,id:r,name:i,callback:l}}remove(e){delete this[e.number]}}var c=new w("_pusher_script_","Pusher.ScriptReceivers"),v={VERSION:"8.4.0",PROTOCOL:7,wsPort:80,wssPort:443,wsPath:"",httpHost:"sockjs.pusher.com",httpPort:80,httpsPort:443,httpPath:"/pusher",stats_host:"stats.pusher.com",authEndpoint:"/pusher/auth",authTransport:"ajax",activityTimeout:12e4,pongTimeout:3e4,unavailableTimeout:1e4,userAuthentication:{endpoint:"/pusher/user-auth",transport:"ajax"},channelAuthorization:{endpoint:"/pusher/auth",transport:"ajax"},cdn_http:"http://js.pusher.com",cdn_https:"https://js.pusher.com",dependency_suffix:""},p=v;class O{constructor(e){this.options=e,this.receivers=e.receivers||c,this.loading={}}load(e,t,r){var i=this;if(i.loading[e]&&i.loading[e].length>0)i.loading[e].push(r);else{i.loading[e]=[r];var o=A.createScriptRequest(i.getPath(e,t)),l=i.receivers.create(function(b){if(i.receivers.remove(l),i.loading[e]){var L=i.loading[e];delete i.loading[e];for(var R=function($){$||o.cleanup()},M=0;M<L.length;M++)L[M](b,R)}});o.send(l)}}getRoot(e){var t,r=A.getDocument().location.protocol;return e&&e.useTLS||r==="https:"?t=this.options.cdn_https:t=this.options.cdn_http,t.replace(/\/*$/,"")+"/"+this.options.version}getPath(e,t){return this.getRoot(t)+"/"+e+this.options.suffix+".js"}}var C=new w("_pusher_dependencies","Pusher.DependenciesReceivers"),f=new O({cdn_http:p.cdn_http,cdn_https:p.cdn_https,version:p.VERSION,suffix:p.dependency_suffix,receivers:C});const y={baseUrl:"https://pusher.com",urls:{authenticationEndpoint:{path:"/docs/channels/server_api/authenticating_users"},authorizationEndpoint:{path:"/docs/channels/server_api/authorizing-users/"},javascriptQuickStart:{path:"/docs/javascript_quick_start"},triggeringClientEvents:{path:"/docs/client_api_guide/client_events#trigger-events"},encryptedChannelSupport:{fullUrl:"https://github.com/pusher/pusher-js/tree/cc491015371a4bde5743d1c87a0fbac0feb53195#encrypted-channel-support"}}};var x={buildLogSuffix:function(n){const e="See:",t=y.urls[n];if(!t)return"";let r;return t.fullUrl?r=t.fullUrl:t.path&&(r=y.baseUrl+t.path),r?`${e} ${r}`:""}},g;(function(n){n.UserAuthentication="user-authentication",n.ChannelAuthorization="channel-authorization"})(g||(g={}));class u extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class h extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class k extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class E extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class S extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class T extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class D extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class G extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class W extends Error{constructor(e,t){super(t),this.status=e,Object.setPrototypeOf(this,new.target.prototype)}}var Y=function(n,e,t,r,i){const o=A.createXHR();o.open("POST",t.endpoint,!0),o.setRequestHeader("Content-Type","application/x-www-form-urlencoded");for(var l in t.headers)o.setRequestHeader(l,t.headers[l]);if(t.headersProvider!=null){let b=t.headersProvider();for(var l in b)o.setRequestHeader(l,b[l])}return o.onreadystatechange=function(){if(o.readyState===4)if(o.status===200){let b,L=!1;try{b=JSON.parse(o.responseText),L=!0}catch{i(new W(200,`JSON returned from ${r.toString()} endpoint was invalid, yet status code was 200. Data was: ${o.responseText}`),null)}L&&i(null,b)}else{let b="";switch(r){case g.UserAuthentication:b=x.buildLogSuffix("authenticationEndpoint");break;case g.ChannelAuthorization:b=`Clients must be authorized to join private or presence channels. ${x.buildLogSuffix("authorizationEndpoint")}`;break}i(new W(o.status,`Unable to retrieve auth string from ${r.toString()} endpoint - received status: ${o.status} from ${t.endpoint}. ${b}`),null)}},o.send(e),o};function Le(n){return Ae(de(n))}var ue=String.fromCharCode,ye="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Me=function(n){var e=n.charCodeAt(0);return e<128?n:e<2048?ue(192|e>>>6)+ue(128|e&63):ue(224|e>>>12&15)+ue(128|e>>>6&63)+ue(128|e&63)},de=function(n){return n.replace(/[^\x00-\x7F]/g,Me)},Xe=function(n){var e=[0,2,1][n.length%3],t=n.charCodeAt(0)<<16|(n.length>1?n.charCodeAt(1):0)<<8|(n.length>2?n.charCodeAt(2):0),r=[ye.charAt(t>>>18),ye.charAt(t>>>12&63),e>=2?"=":ye.charAt(t>>>6&63),e>=1?"=":ye.charAt(t&63)];return r.join("")},Ae=window.btoa||function(n){return n.replace(/[\s\S]{1,3}/g,Xe)};class Ue{constructor(e,t,r,i){this.clear=t,this.timer=e(()=>{this.timer&&(this.timer=i(this.timer))},r)}isRunning(){return this.timer!==null}ensureAborted(){this.timer&&(this.clear(this.timer),this.timer=null)}}var le=Ue;function we(n){window.clearTimeout(n)}function je(n){window.clearInterval(n)}class se extends le{constructor(e,t){super(setTimeout,we,e,function(r){return t(),null})}}class xe extends le{constructor(e,t){super(setInterval,je,e,function(r){return t(),r})}}var Ee={now(){return Date.now?Date.now():new Date().valueOf()},defer(n){return new se(0,n)},method(n,...e){var t=Array.prototype.slice.call(arguments,1);return function(r){return r[n].apply(r,t.concat(arguments))}}},F=Ee;function V(n,...e){for(var t=0;t<e.length;t++){var r=e[t];for(var i in r)r[i]&&r[i].constructor&&r[i].constructor===Object?n[i]=V(n[i]||{},r[i]):n[i]=r[i]}return n}function ee(){for(var n=["Pusher"],e=0;e<arguments.length;e++)typeof arguments[e]=="string"?n.push(arguments[e]):n.push(_e(arguments[e]));return n.join(" : ")}function he(n,e){var t=Array.prototype.indexOf;if(n===null)return-1;if(t&&n.indexOf===t)return n.indexOf(e);for(var r=0,i=n.length;r<i;r++)if(n[r]===e)return r;return-1}function te(n,e){for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(n[t],t,n)}function ze(n){var e=[];return te(n,function(t,r){e.push(r)}),e}function Ve(n){var e=[];return te(n,function(t){e.push(t)}),e}function pe(n,e,t){for(var r=0;r<n.length;r++)e.call(t||window,n[r],r,n)}function Pe(n,e){for(var t=[],r=0;r<n.length;r++)t.push(e(n[r],r,n,t));return t}function He(n,e){var t={};return te(n,function(r,i){t[i]=e(r)}),t}function ne(n,e){e=e||function(i){return!!i};for(var t=[],r=0;r<n.length;r++)e(n[r],r,n,t)&&t.push(n[r]);return t}function Ie(n,e){var t={};return te(n,function(r,i){(e&&e(r,i,n,t)||r)&&(t[i]=r)}),t}function fe(n){var e=[];return te(n,function(t,r){e.push([r,t])}),e}function Se(n,e){for(var t=0;t<n.length;t++)if(e(n[t],t,n))return!0;return!1}function Q(n,e){for(var t=0;t<n.length;t++)if(!e(n[t],t,n))return!1;return!0}function Je(n){return He(n,function(e){return typeof e=="object"&&(e=_e(e)),encodeURIComponent(Le(e.toString()))})}function Ge(n){var e=Ie(n,function(r){return r!==void 0}),t=Pe(fe(Je(e)),F.method("join","=")).join("&");return t}function Ke(n){var e=[],t=[];return(function r(i,o){var l,b,L;switch(typeof i){case"object":if(!i)return null;for(l=0;l<e.length;l+=1)if(e[l]===i)return{$ref:t[l]};if(e.push(i),t.push(o),Object.prototype.toString.apply(i)==="[object Array]")for(L=[],l=0;l<i.length;l+=1)L[l]=r(i[l],o+"["+l+"]");else{L={};for(b in i)Object.prototype.hasOwnProperty.call(i,b)&&(L[b]=r(i[b],o+"["+JSON.stringify(b)+"]"))}return L;case"number":case"string":case"boolean":return i}})(n,"$")}function _e(n){try{return JSON.stringify(n)}catch{return JSON.stringify(Ke(n))}}class De{constructor(){this.globalLog=e=>{window.console&&window.console.log&&window.console.log(e)}}debug(...e){this.log(this.globalLog,e)}warn(...e){this.log(this.globalLogWarn,e)}error(...e){this.log(this.globalLogError,e)}globalLogWarn(e){window.console&&window.console.warn?window.console.warn(e):this.globalLog(e)}globalLogError(e){window.console&&window.console.error?window.console.error(e):this.globalLogWarn(e)}log(e,...t){var r=ee.apply(this,arguments);at.log?at.log(r):at.logToConsole&&e.bind(this)(r)}}var z=new De,qe=function(n,e,t,r,i){(t.headers!==void 0||t.headersProvider!=null)&&z.warn(`To send headers with the ${r.toString()} request, you must use AJAX, rather than JSONP.`);var o=n.nextAuthCallbackID.toString();n.nextAuthCallbackID++;var l=n.getDocument(),b=l.createElement("script");n.auth_callbacks[o]=function(M){i(null,M)};var L="Pusher.auth_callbacks['"+o+"']";b.src=t.endpoint+"?callback="+encodeURIComponent(L)+"&"+e;var R=l.getElementsByTagName("head")[0]||l.documentElement;R.insertBefore(b,R.firstChild)},s=qe;class a{constructor(e){this.src=e}send(e){var t=this,r="Error loading "+t.src;t.script=document.createElement("script"),t.script.id=e.id,t.script.src=t.src,t.script.type="text/javascript",t.script.charset="UTF-8",t.script.addEventListener?(t.script.onerror=function(){e.callback(r)},t.script.onload=function(){e.callback(null)}):t.script.onreadystatechange=function(){(t.script.readyState==="loaded"||t.script.readyState==="complete")&&e.callback(null)},t.script.async===void 0&&document.attachEvent&&/opera/i.test(navigator.userAgent)?(t.errorScript=document.createElement("script"),t.errorScript.id=e.id+"_error",t.errorScript.text=e.name+"('"+r+"');",t.script.async=t.errorScript.async=!1):t.script.async=!0;var i=document.getElementsByTagName("head")[0];i.insertBefore(t.script,i.firstChild),t.errorScript&&i.insertBefore(t.errorScript,t.script.nextSibling)}cleanup(){this.script&&(this.script.onload=this.script.onerror=null,this.script.onreadystatechange=null),this.script&&this.script.parentNode&&this.script.parentNode.removeChild(this.script),this.errorScript&&this.errorScript.parentNode&&this.errorScript.parentNode.removeChild(this.errorScript),this.script=null,this.errorScript=null}}class P{constructor(e,t){this.url=e,this.data=t}send(e){if(!this.request){var t=Ge(this.data),r=this.url+"/"+e.number+"?"+t;this.request=A.createScriptRequest(r),this.request.send(e)}}cleanup(){this.request&&this.request.cleanup()}}var U=function(n,e){return function(t,r){var i="http"+(e?"s":"")+"://",o=i+(n.host||n.options.host)+n.options.path,l=A.createJSONPRequest(o,t),b=A.ScriptReceivers.create(function(L,R){c.remove(b),l.cleanup(),R&&R.host&&(n.host=R.host),r&&r(L,R)});l.send(b)}},q={name:"jsonp",getAgent:U},j=q;function B(n,e,t){var r=n+(e.useTLS?"s":""),i=e.useTLS?e.hostTLS:e.hostNonTLS;return r+"://"+i+t}function re(n,e){var t="/app/"+n,r="?protocol="+p.PROTOCOL+"&client=js&version="+p.VERSION+(e?"&"+e:"");return t+r}var Z={getInitial:function(n,e){var t=(e.httpPath||"")+re(n,"flash=false");return B("ws",e,t)}},Ye={getInitial:function(n,e){var t=(e.httpPath||"/pusher")+re(n);return B("http",e,t)}},Ze={getInitial:function(n,e){return B("http",e,e.httpPath||"/pusher")},getPath:function(n,e){return re(n)}};class Bt{constructor(){this._callbacks={}}get(e){return this._callbacks[Qe(e)]}add(e,t,r){var i=Qe(e);this._callbacks[i]=this._callbacks[i]||[],this._callbacks[i].push({fn:t,context:r})}remove(e,t,r){if(!e&&!t&&!r){this._callbacks={};return}var i=e?[Qe(e)]:ze(this._callbacks);t||r?this.removeCallback(i,t,r):this.removeAllCallbacks(i)}removeCallback(e,t,r){pe(e,function(i){this._callbacks[i]=ne(this._callbacks[i]||[],function(o){return t&&t!==o.fn||r&&r!==o.context}),this._callbacks[i].length===0&&delete this._callbacks[i]},this)}removeAllCallbacks(e){pe(e,function(t){delete this._callbacks[t]},this)}}function Qe(n){return"_"+n}class oe{constructor(e){this.callbacks=new Bt,this.global_callbacks=[],this.failThrough=e}bind(e,t,r){return this.callbacks.add(e,t,r),this}bind_global(e){return this.global_callbacks.push(e),this}unbind(e,t,r){return this.callbacks.remove(e,t,r),this}unbind_global(e){return e?(this.global_callbacks=ne(this.global_callbacks||[],t=>t!==e),this):(this.global_callbacks=[],this)}unbind_all(){return this.unbind(),this.unbind_global(),this}emit(e,t,r){for(var i=0;i<this.global_callbacks.length;i++)this.global_callbacks[i](e,t);var o=this.callbacks.get(e),l=[];if(r?l.push(t,r):t&&l.push(t),o&&o.length>0)for(var i=0;i<o.length;i++)o[i].fn.apply(o[i].context||window,l);else this.failThrough&&this.failThrough(e,t);return this}}class $t extends oe{constructor(e,t,r,i,o){super(),this.initialize=A.transportConnectionInitializer,this.hooks=e,this.name=t,this.priority=r,this.key=i,this.options=o,this.state="new",this.timeline=o.timeline,this.activityTimeout=o.activityTimeout,this.id=this.timeline.generateUniqueID()}handlesActivityChecks(){return!!this.hooks.handlesActivityChecks}supportsPing(){return!!this.hooks.supportsPing}connect(){if(this.socket||this.state!=="initialized")return!1;var e=this.hooks.urls.getInitial(this.key,this.options);try{this.socket=this.hooks.getSocket(e,this.options)}catch(t){return F.defer(()=>{this.onError(t),this.changeState("closed")}),!1}return this.bindListeners(),z.debug("Connecting",{transport:this.name,url:e}),this.changeState("connecting"),!0}close(){return this.socket?(this.socket.close(),!0):!1}send(e){return this.state==="open"?(F.defer(()=>{this.socket&&this.socket.send(e)}),!0):!1}ping(){this.state==="open"&&this.supportsPing()&&this.socket.ping()}onOpen(){this.hooks.beforeOpen&&this.hooks.beforeOpen(this.socket,this.hooks.urls.getPath(this.key,this.options)),this.changeState("open"),this.socket.onopen=void 0}onError(e){this.emit("error",{type:"WebSocketError",error:e}),this.timeline.error(this.buildTimelineMessage({error:e.toString()}))}onClose(e){e?this.changeState("closed",{code:e.code,reason:e.reason,wasClean:e.wasClean}):this.changeState("closed"),this.unbindListeners(),this.socket=void 0}onMessage(e){this.emit("message",e)}onActivity(){this.emit("activity")}bindListeners(){this.socket.onopen=()=>{this.onOpen()},this.socket.onerror=e=>{this.onError(e)},this.socket.onclose=e=>{this.onClose(e)},this.socket.onmessage=e=>{this.onMessage(e)},this.supportsPing()&&(this.socket.onactivity=()=>{this.onActivity()})}unbindListeners(){this.socket&&(this.socket.onopen=void 0,this.socket.onerror=void 0,this.socket.onclose=void 0,this.socket.onmessage=void 0,this.supportsPing()&&(this.socket.onactivity=void 0))}changeState(e,t){this.state=e,this.timeline.info(this.buildTimelineMessage({state:e,params:t})),this.emit(e,t)}buildTimelineMessage(e){return V({cid:this.id},e)}}class Ce{constructor(e){this.hooks=e}isSupported(e){return this.hooks.isSupported(e)}createConnection(e,t,r,i){return new $t(this.hooks,e,t,r,i)}}var Ft=new Ce({urls:Z,handlesActivityChecks:!1,supportsPing:!1,isInitialized:function(){return!!A.getWebSocketAPI()},isSupported:function(){return!!A.getWebSocketAPI()},getSocket:function(n){return A.createWebSocket(n)}}),pt={urls:Ye,handlesActivityChecks:!1,supportsPing:!0,isInitialized:function(){return!0}},ft=V({getSocket:function(n){return A.HTTPFactory.createStreamingSocket(n)}},pt),gt=V({getSocket:function(n){return A.HTTPFactory.createPollingSocket(n)}},pt),mt={isSupported:function(){return A.isXHRSupported()}},Wt=new Ce(V({},ft,mt)),Xt=new Ce(V({},gt,mt)),Vt={ws:Ft,xhr_streaming:Wt,xhr_polling:Xt},Be=Vt,Jt=new Ce({file:"sockjs",urls:Ze,handlesActivityChecks:!0,supportsPing:!1,isSupported:function(){return!0},isInitialized:function(){return window.SockJS!==void 0},getSocket:function(n,e){return new window.SockJS(n,null,{js_path:f.getPath("sockjs",{useTLS:e.useTLS}),ignore_null_origin:e.ignoreNullOrigin})},beforeOpen:function(n,e){n.send(JSON.stringify({path:e}))}}),vt={isSupported:function(n){var e=A.isXDRSupported(n.useTLS);return e}},Gt=new Ce(V({},ft,vt)),Kt=new Ce(V({},gt,vt));Be.xdr_streaming=Gt,Be.xdr_polling=Kt,Be.sockjs=Jt;var Yt=Be;class Zt extends oe{constructor(){super();var e=this;window.addEventListener!==void 0&&(window.addEventListener("online",function(){e.emit("online")},!1),window.addEventListener("offline",function(){e.emit("offline")},!1))}isOnline(){return window.navigator.onLine===void 0?!0:window.navigator.onLine}}var Qt=new Zt;class en{constructor(e,t,r){this.manager=e,this.transport=t,this.minPingDelay=r.minPingDelay,this.maxPingDelay=r.maxPingDelay,this.pingDelay=void 0}createConnection(e,t,r,i){i=V({},i,{activityTimeout:this.pingDelay});var o=this.transport.createConnection(e,t,r,i),l=null,b=function(){o.unbind("open",b),o.bind("closed",L),l=F.now()},L=R=>{if(o.unbind("closed",L),R.code===1002||R.code===1003)this.manager.reportDeath();else if(!R.wasClean&&l){var M=F.now()-l;M<2*this.maxPingDelay&&(this.manager.reportDeath(),this.pingDelay=Math.max(M/2,this.minPingDelay))}};return o.bind("open",b),o}isSupported(e){return this.manager.isAlive()&&this.transport.isSupported(e)}}const bt={decodeMessage:function(n){try{var e=JSON.parse(n.data),t=e.data;if(typeof t=="string")try{t=JSON.parse(e.data)}catch{}var r={event:e.event,channel:e.channel,data:t};return e.user_id&&(r.user_id=e.user_id),r}catch(i){throw{type:"MessageParseError",error:i,data:n.data}}},encodeMessage:function(n){return JSON.stringify(n)},processHandshake:function(n){var e=bt.decodeMessage(n);if(e.event==="pusher:connection_established"){if(!e.data.activity_timeout)throw"No activity timeout specified in handshake";return{action:"connected",id:e.data.socket_id,activityTimeout:e.data.activity_timeout*1e3}}else{if(e.event==="pusher:error")return{action:this.getCloseAction(e.data),error:this.getCloseError(e.data)};throw"Invalid handshake"}},getCloseAction:function(n){return n.code<4e3?n.code>=1002&&n.code<=1004?"backoff":null:n.code===4e3?"tls_only":n.code<4100?"refused":n.code<4200?"backoff":n.code<4300?"retry":"refused"},getCloseError:function(n){return n.code!==1e3&&n.code!==1001?{type:"PusherError",data:{code:n.code,message:n.reason||n.message}}:null}};var ge=bt;class tn extends oe{constructor(e,t){super(),this.id=e,this.transport=t,this.activityTimeout=t.activityTimeout,this.bindListeners()}handlesActivityChecks(){return this.transport.handlesActivityChecks()}send(e){return this.transport.send(e)}send_event(e,t,r){var i={event:e,data:t};return r&&(i.channel=r),z.debug("Event sent",i),this.send(ge.encodeMessage(i))}ping(){this.transport.supportsPing()?this.transport.ping():this.send_event("pusher:ping",{})}close(){this.transport.close()}bindListeners(){var e={message:r=>{var i;try{i=ge.decodeMessage(r)}catch(o){this.emit("error",{type:"MessageParseError",error:o,data:r.data})}if(i!==void 0){switch(z.debug("Event recd",i),i.event){case"pusher:error":this.emit("error",{type:"PusherError",data:i.data});break;case"pusher:ping":this.emit("ping");break;case"pusher:pong":this.emit("pong");break}this.emit("message",i)}},activity:()=>{this.emit("activity")},error:r=>{this.emit("error",r)},closed:r=>{t(),r&&r.code&&this.handleCloseEvent(r),this.transport=null,this.emit("closed")}},t=()=>{te(e,(r,i)=>{this.transport.unbind(i,r)})};te(e,(r,i)=>{this.transport.bind(i,r)})}handleCloseEvent(e){var t=ge.getCloseAction(e),r=ge.getCloseError(e);r&&this.emit("error",r),t&&this.emit(t,{action:t,error:r})}}class nn{constructor(e,t){this.transport=e,this.callback=t,this.bindListeners()}close(){this.unbindListeners(),this.transport.close()}bindListeners(){this.onMessage=e=>{this.unbindListeners();var t;try{t=ge.processHandshake(e)}catch(r){this.finish("error",{error:r}),this.transport.close();return}t.action==="connected"?this.finish("connected",{connection:new tn(t.id,this.transport),activityTimeout:t.activityTimeout}):(this.finish(t.action,{error:t.error}),this.transport.close())},this.onClosed=e=>{this.unbindListeners();var t=ge.getCloseAction(e)||"backoff",r=ge.getCloseError(e);this.finish(t,{error:r})},this.transport.bind("message",this.onMessage),this.transport.bind("closed",this.onClosed)}unbindListeners(){this.transport.unbind("message",this.onMessage),this.transport.unbind("closed",this.onClosed)}finish(e,t){this.callback(V({transport:this.transport,action:e},t))}}class rn{constructor(e,t){this.timeline=e,this.options=t||{}}send(e,t){this.timeline.isEmpty()||this.timeline.send(A.TimelineTransport.getAgent(this,e),t)}}class et extends oe{constructor(e,t){super(function(r,i){z.debug("No callbacks on "+e+" for "+r)}),this.name=e,this.pusher=t,this.subscribed=!1,this.subscriptionPending=!1,this.subscriptionCancelled=!1}authorize(e,t){return t(null,{auth:""})}trigger(e,t){if(e.indexOf("client-")!==0)throw new u("Event '"+e+"' does not start with 'client-'");if(!this.subscribed){var r=x.buildLogSuffix("triggeringClientEvents");z.warn(`Client event triggered before channel 'subscription_succeeded' event . ${r}`)}return this.pusher.send_event(e,t,this.name)}disconnect(){this.subscribed=!1,this.subscriptionPending=!1}handleEvent(e){var t=e.event,r=e.data;if(t==="pusher_internal:subscription_succeeded")this.handleSubscriptionSucceededEvent(e);else if(t==="pusher_internal:subscription_count")this.handleSubscriptionCountEvent(e);else if(t.indexOf("pusher_internal:")!==0){var i={};this.emit(t,r,i)}}handleSubscriptionSucceededEvent(e){this.subscriptionPending=!1,this.subscribed=!0,this.subscriptionCancelled?this.pusher.unsubscribe(this.name):this.emit("pusher:subscription_succeeded",e.data)}handleSubscriptionCountEvent(e){e.data.subscription_count&&(this.subscriptionCount=e.data.subscription_count),this.emit("pusher:subscription_count",e.data)}subscribe(){this.subscribed||(this.subscriptionPending=!0,this.subscriptionCancelled=!1,this.authorize(this.pusher.connection.socket_id,(e,t)=>{e?(this.subscriptionPending=!1,z.error(e.toString()),this.emit("pusher:subscription_error",Object.assign({},{type:"AuthError",error:e.message},e instanceof W?{status:e.status}:{}))):this.pusher.send_event("pusher:subscribe",{auth:t.auth,channel_data:t.channel_data,channel:this.name})}))}unsubscribe(){this.subscribed=!1,this.pusher.send_event("pusher:unsubscribe",{channel:this.name})}cancelSubscription(){this.subscriptionCancelled=!0}reinstateSubscription(){this.subscriptionCancelled=!1}}class tt extends et{authorize(e,t){return this.pusher.config.channelAuthorizer({channelName:this.name,socketId:e},t)}}class sn{constructor(){this.reset()}get(e){return Object.prototype.hasOwnProperty.call(this.members,e)?{id:e,info:this.members[e]}:null}each(e){te(this.members,(t,r)=>{e(this.get(r))})}setMyID(e){this.myID=e}onSubscription(e){this.members=e.presence.hash,this.count=e.presence.count,this.me=this.get(this.myID)}addMember(e){return this.get(e.user_id)===null&&this.count++,this.members[e.user_id]=e.user_info,this.get(e.user_id)}removeMember(e){var t=this.get(e.user_id);return t&&(delete this.members[e.user_id],this.count--),t}reset(){this.members={},this.count=0,this.myID=null,this.me=null}}var on=function(n,e,t,r){function i(o){return o instanceof t?o:new t(function(l){l(o)})}return new(t||(t=Promise))(function(o,l){function b(M){try{R(r.next(M))}catch($){l($)}}function L(M){try{R(r.throw(M))}catch($){l($)}}function R(M){M.done?o(M.value):i(M.value).then(b,L)}R((r=r.apply(n,e||[])).next())})};class an extends tt{constructor(e,t){super(e,t),this.members=new sn}authorize(e,t){super.authorize(e,(r,i)=>on(this,void 0,void 0,function*(){if(!r)if(i=i,i.channel_data!=null){var o=JSON.parse(i.channel_data);this.members.setMyID(o.user_id)}else if(yield this.pusher.user.signinDonePromise,this.pusher.user.user_data!=null)this.members.setMyID(this.pusher.user.user_data.id);else{let l=x.buildLogSuffix("authorizationEndpoint");z.error(`Invalid auth response for channel '${this.name}', expected 'channel_data' field. ${l}, or the user should be signed in.`),t("Invalid auth response");return}t(r,i)}))}handleEvent(e){var t=e.event;if(t.indexOf("pusher_internal:")===0)this.handleInternalEvent(e);else{var r=e.data,i={};e.user_id&&(i.user_id=e.user_id),this.emit(t,r,i)}}handleInternalEvent(e){var t=e.event,r=e.data;switch(t){case"pusher_internal:subscription_succeeded":this.handleSubscriptionSucceededEvent(e);break;case"pusher_internal:subscription_count":this.handleSubscriptionCountEvent(e);break;case"pusher_internal:member_added":var i=this.members.addMember(r);this.emit("pusher:member_added",i);break;case"pusher_internal:member_removed":var o=this.members.removeMember(r);o&&this.emit("pusher:member_removed",o);break}}handleSubscriptionSucceededEvent(e){this.subscriptionPending=!1,this.subscribed=!0,this.subscriptionCancelled?this.pusher.unsubscribe(this.name):(this.members.onSubscription(e.data),this.emit("pusher:subscription_succeeded",this.members))}disconnect(){this.members.reset(),super.disconnect()}}var cn=_(1),nt=_(0);class ln extends tt{constructor(e,t,r){super(e,t),this.key=null,this.nacl=r}authorize(e,t){super.authorize(e,(r,i)=>{if(r){t(r,i);return}let o=i.shared_secret;if(!o){t(new Error(`No shared_secret key in auth payload for encrypted channel: ${this.name}`),null);return}this.key=Object(nt.decode)(o),delete i.shared_secret,t(null,i)})}trigger(e,t){throw new T("Client events are not currently supported for encrypted channels")}handleEvent(e){var t=e.event,r=e.data;if(t.indexOf("pusher_internal:")===0||t.indexOf("pusher:")===0){super.handleEvent(e);return}this.handleEncryptedEvent(t,r)}handleEncryptedEvent(e,t){if(!this.key){z.debug("Received encrypted event before key has been retrieved from the authEndpoint");return}if(!t.ciphertext||!t.nonce){z.error("Unexpected format for encrypted event, expected object with `ciphertext` and `nonce` fields, got: "+t);return}let r=Object(nt.decode)(t.ciphertext);if(r.length<this.nacl.secretbox.overheadLength){z.error(`Expected encrypted event ciphertext length to be ${this.nacl.secretbox.overheadLength}, got: ${r.length}`);return}let i=Object(nt.decode)(t.nonce);if(i.length<this.nacl.secretbox.nonceLength){z.error(`Expected encrypted event nonce length to be ${this.nacl.secretbox.nonceLength}, got: ${i.length}`);return}let o=this.nacl.secretbox.open(r,i,this.key);if(o===null){z.debug("Failed to decrypt an event, probably because it was encrypted with a different key. Fetching a new key from the authEndpoint..."),this.authorize(this.pusher.connection.socket_id,(l,b)=>{if(l){z.error(`Failed to make a request to the authEndpoint: ${b}. Unable to fetch new key, so dropping encrypted event`);return}if(o=this.nacl.secretbox.open(r,i,this.key),o===null){z.error("Failed to decrypt event with new key. Dropping encrypted event");return}this.emit(e,this.getDataToEmit(o))});return}this.emit(e,this.getDataToEmit(o))}getDataToEmit(e){let t=Object(cn.decode)(e);try{return JSON.parse(t)}catch{return t}}}class un extends oe{constructor(e,t){super(),this.state="initialized",this.connection=null,this.key=e,this.options=t,this.timeline=this.options.timeline,this.usingTLS=this.options.useTLS,this.errorCallbacks=this.buildErrorCallbacks(),this.connectionCallbacks=this.buildConnectionCallbacks(this.errorCallbacks),this.handshakeCallbacks=this.buildHandshakeCallbacks(this.errorCallbacks);var r=A.getNetwork();r.bind("online",()=>{this.timeline.info({netinfo:"online"}),(this.state==="connecting"||this.state==="unavailable")&&this.retryIn(0)}),r.bind("offline",()=>{this.timeline.info({netinfo:"offline"}),this.connection&&this.sendActivityCheck()}),this.updateStrategy()}connect(){if(!(this.connection||this.runner)){if(!this.strategy.isSupported()){this.updateState("failed");return}this.updateState("connecting"),this.startConnecting(),this.setUnavailableTimer()}}send(e){return this.connection?this.connection.send(e):!1}send_event(e,t,r){return this.connection?this.connection.send_event(e,t,r):!1}disconnect(){this.disconnectInternally(),this.updateState("disconnected")}isUsingTLS(){return this.usingTLS}startConnecting(){var e=(t,r)=>{t?this.runner=this.strategy.connect(0,e):r.action==="error"?(this.emit("error",{type:"HandshakeError",error:r.error}),this.timeline.error({handshakeError:r.error})):(this.abortConnecting(),this.handshakeCallbacks[r.action](r))};this.runner=this.strategy.connect(0,e)}abortConnecting(){this.runner&&(this.runner.abort(),this.runner=null)}disconnectInternally(){if(this.abortConnecting(),this.clearRetryTimer(),this.clearUnavailableTimer(),this.connection){var e=this.abandonConnection();e.close()}}updateStrategy(){this.strategy=this.options.getStrategy({key:this.key,timeline:this.timeline,useTLS:this.usingTLS})}retryIn(e){this.timeline.info({action:"retry",delay:e}),e>0&&this.emit("connecting_in",Math.round(e/1e3)),this.retryTimer=new se(e||0,()=>{this.disconnectInternally(),this.connect()})}clearRetryTimer(){this.retryTimer&&(this.retryTimer.ensureAborted(),this.retryTimer=null)}setUnavailableTimer(){this.unavailableTimer=new se(this.options.unavailableTimeout,()=>{this.updateState("unavailable")})}clearUnavailableTimer(){this.unavailableTimer&&this.unavailableTimer.ensureAborted()}sendActivityCheck(){this.stopActivityCheck(),this.connection.ping(),this.activityTimer=new se(this.options.pongTimeout,()=>{this.timeline.error({pong_timed_out:this.options.pongTimeout}),this.retryIn(0)})}resetActivityCheck(){this.stopActivityCheck(),this.connection&&!this.connection.handlesActivityChecks()&&(this.activityTimer=new se(this.activityTimeout,()=>{this.sendActivityCheck()}))}stopActivityCheck(){this.activityTimer&&this.activityTimer.ensureAborted()}buildConnectionCallbacks(e){return V({},e,{message:t=>{this.resetActivityCheck(),this.emit("message",t)},ping:()=>{this.send_event("pusher:pong",{})},activity:()=>{this.resetActivityCheck()},error:t=>{this.emit("error",t)},closed:()=>{this.abandonConnection(),this.shouldRetry()&&this.retryIn(1e3)}})}buildHandshakeCallbacks(e){return V({},e,{connected:t=>{this.activityTimeout=Math.min(this.options.activityTimeout,t.activityTimeout,t.connection.activityTimeout||1/0),this.clearUnavailableTimer(),this.setConnection(t.connection),this.socket_id=this.connection.id,this.updateState("connected",{socket_id:this.socket_id})}})}buildErrorCallbacks(){let e=t=>r=>{r.error&&this.emit("error",{type:"WebSocketError",error:r.error}),t(r)};return{tls_only:e(()=>{this.usingTLS=!0,this.updateStrategy(),this.retryIn(0)}),refused:e(()=>{this.disconnect()}),backoff:e(()=>{this.retryIn(1e3)}),retry:e(()=>{this.retryIn(0)})}}setConnection(e){this.connection=e;for(var t in this.connectionCallbacks)this.connection.bind(t,this.connectionCallbacks[t]);this.resetActivityCheck()}abandonConnection(){if(this.connection){this.stopActivityCheck();for(var e in this.connectionCallbacks)this.connection.unbind(e,this.connectionCallbacks[e]);var t=this.connection;return this.connection=null,t}}updateState(e,t){var r=this.state;if(this.state=e,r!==e){var i=e;i==="connected"&&(i+=" with new socket ID "+t.socket_id),z.debug("State changed",r+" -> "+i),this.timeline.info({state:e,params:t}),this.emit("state_change",{previous:r,current:e}),this.emit(e,t)}}shouldRetry(){return this.state==="connecting"||this.state==="connected"}}class dn{constructor(){this.channels={}}add(e,t){return this.channels[e]||(this.channels[e]=hn(e,t)),this.channels[e]}all(){return Ve(this.channels)}find(e){return this.channels[e]}remove(e){var t=this.channels[e];return delete this.channels[e],t}disconnect(){te(this.channels,function(e){e.disconnect()})}}function hn(n,e){if(n.indexOf("private-encrypted-")===0){if(e.config.nacl)return ae.createEncryptedChannel(n,e,e.config.nacl);let t="Tried to subscribe to a private-encrypted- channel but no nacl implementation available",r=x.buildLogSuffix("encryptedChannelSupport");throw new T(`${t}. ${r}`)}else{if(n.indexOf("private-")===0)return ae.createPrivateChannel(n,e);if(n.indexOf("presence-")===0)return ae.createPresenceChannel(n,e);if(n.indexOf("#")===0)throw new h('Cannot create a channel with name "'+n+'".');return ae.createChannel(n,e)}}var pn={createChannels(){return new dn},createConnectionManager(n,e){return new un(n,e)},createChannel(n,e){return new et(n,e)},createPrivateChannel(n,e){return new tt(n,e)},createPresenceChannel(n,e){return new an(n,e)},createEncryptedChannel(n,e,t){return new ln(n,e,t)},createTimelineSender(n,e){return new rn(n,e)},createHandshake(n,e){return new nn(n,e)},createAssistantToTheTransportManager(n,e,t){return new en(n,e,t)}},ae=pn;class yt{constructor(e){this.options=e||{},this.livesLeft=this.options.lives||1/0}getAssistant(e){return ae.createAssistantToTheTransportManager(this,e,{minPingDelay:this.options.minPingDelay,maxPingDelay:this.options.maxPingDelay})}isAlive(){return this.livesLeft>0}reportDeath(){this.livesLeft-=1}}class me{constructor(e,t){this.strategies=e,this.loop=!!t.loop,this.failFast=!!t.failFast,this.timeout=t.timeout,this.timeoutLimit=t.timeoutLimit}isSupported(){return Se(this.strategies,F.method("isSupported"))}connect(e,t){var r=this.strategies,i=0,o=this.timeout,l=null,b=(L,R)=>{R?t(null,R):(i=i+1,this.loop&&(i=i%r.length),i<r.length?(o&&(o=o*2,this.timeoutLimit&&(o=Math.min(o,this.timeoutLimit))),l=this.tryStrategy(r[i],e,{timeout:o,failFast:this.failFast},b)):t(!0))};return l=this.tryStrategy(r[i],e,{timeout:o,failFast:this.failFast},b),{abort:function(){l.abort()},forceMinPriority:function(L){e=L,l&&l.forceMinPriority(L)}}}tryStrategy(e,t,r,i){var o=null,l=null;return r.timeout>0&&(o=new se(r.timeout,function(){l.abort(),i(!0)})),l=e.connect(t,function(b,L){b&&o&&o.isRunning()&&!r.failFast||(o&&o.ensureAborted(),i(b,L))}),{abort:function(){o&&o.ensureAborted(),l.abort()},forceMinPriority:function(b){l.forceMinPriority(b)}}}}class rt{constructor(e){this.strategies=e}isSupported(){return Se(this.strategies,F.method("isSupported"))}connect(e,t){return fn(this.strategies,e,function(r,i){return function(o,l){if(i[r].error=o,o){gn(i)&&t(!0);return}pe(i,function(b){b.forceMinPriority(l.transport.priority)}),t(null,l)}})}}function fn(n,e,t){var r=Pe(n,function(i,o,l,b){return i.connect(e,t(o,b))});return{abort:function(){pe(r,mn)},forceMinPriority:function(i){pe(r,function(o){o.forceMinPriority(i)})}}}function gn(n){return Q(n,function(e){return!!e.error})}function mn(n){!n.error&&!n.aborted&&(n.abort(),n.aborted=!0)}class vn{constructor(e,t,r){this.strategy=e,this.transports=t,this.ttl=r.ttl||1800*1e3,this.usingTLS=r.useTLS,this.timeline=r.timeline}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.usingTLS,i=bn(r),o=i&&i.cacheSkipCount?i.cacheSkipCount:0,l=[this.strategy];if(i&&i.timestamp+this.ttl>=F.now()){var b=this.transports[i.transport];b&&(["ws","wss"].includes(i.transport)||o>3?(this.timeline.info({cached:!0,transport:i.transport,latency:i.latency}),l.push(new me([b],{timeout:i.latency*2+1e3,failFast:!0}))):o++)}var L=F.now(),R=l.pop().connect(e,function M($,We){$?(wt(r),l.length>0?(L=F.now(),R=l.pop().connect(e,M)):t($)):(yn(r,We.transport.name,F.now()-L,o),t(null,We))});return{abort:function(){R.abort()},forceMinPriority:function(M){e=M,R&&R.forceMinPriority(M)}}}}function it(n){return"pusherTransport"+(n?"TLS":"NonTLS")}function bn(n){var e=A.getLocalStorage();if(e)try{var t=e[it(n)];if(t)return JSON.parse(t)}catch{wt(n)}return null}function yn(n,e,t,r){var i=A.getLocalStorage();if(i)try{i[it(n)]=_e({timestamp:F.now(),transport:e,latency:t,cacheSkipCount:r})}catch{}}function wt(n){var e=A.getLocalStorage();if(e)try{delete e[it(n)]}catch{}}class $e{constructor(e,{delay:t}){this.strategy=e,this.options={delay:t}}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.strategy,i,o=new se(this.options.delay,function(){i=r.connect(e,t)});return{abort:function(){o.ensureAborted(),i&&i.abort()},forceMinPriority:function(l){e=l,i&&i.forceMinPriority(l)}}}}class Oe{constructor(e,t,r){this.test=e,this.trueBranch=t,this.falseBranch=r}isSupported(){var e=this.test()?this.trueBranch:this.falseBranch;return e.isSupported()}connect(e,t){var r=this.test()?this.trueBranch:this.falseBranch;return r.connect(e,t)}}class wn{constructor(e){this.strategy=e}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.strategy.connect(e,function(i,o){o&&r.abort(),t(i,o)});return r}}function Re(n){return function(){return n.isSupported()}}var xn=function(n,e,t){var r={};function i(It,wr,xr,Sr,_r){var Ot=t(n,It,wr,xr,Sr,_r);return r[It]=Ot,Ot}var o=Object.assign({},e,{hostNonTLS:n.wsHost+":"+n.wsPort,hostTLS:n.wsHost+":"+n.wssPort,httpPath:n.wsPath}),l=Object.assign({},o,{useTLS:!0}),b=Object.assign({},e,{hostNonTLS:n.httpHost+":"+n.httpPort,hostTLS:n.httpHost+":"+n.httpsPort,httpPath:n.httpPath}),L={loop:!0,timeout:15e3,timeoutLimit:6e4},R=new yt({minPingDelay:1e4,maxPingDelay:n.activityTimeout}),M=new yt({lives:2,minPingDelay:1e4,maxPingDelay:n.activityTimeout}),$=i("ws","ws",3,o,R),We=i("wss","ws",3,l,R),gr=i("sockjs","sockjs",1,b),Tt=i("xhr_streaming","xhr_streaming",1,b,M),mr=i("xdr_streaming","xdr_streaming",1,b,M),kt=i("xhr_polling","xhr_polling",1,b),vr=i("xdr_polling","xdr_polling",1,b),Lt=new me([$],L),br=new me([We],L),yr=new me([gr],L),At=new me([new Oe(Re(Tt),Tt,mr)],L),Et=new me([new Oe(Re(kt),kt,vr)],L),Pt=new me([new Oe(Re(At),new rt([At,new $e(Et,{delay:4e3})]),Et)],L),ct=new Oe(Re(Pt),Pt,yr),lt;return e.useTLS?lt=new rt([Lt,new $e(ct,{delay:2e3})]):lt=new rt([Lt,new $e(br,{delay:2e3}),new $e(ct,{delay:5e3})]),new vn(new wn(new Oe(Re($),lt,ct)),r,{ttl:18e5,timeline:e.timeline,useTLS:e.useTLS})},Sn=xn,_n=(function(){var n=this;n.timeline.info(n.buildTimelineMessage({transport:n.name+(n.options.useTLS?"s":"")})),n.hooks.isInitialized()?n.changeState("initialized"):n.hooks.file?(n.changeState("initializing"),f.load(n.hooks.file,{useTLS:n.options.useTLS},function(e,t){n.hooks.isInitialized()?(n.changeState("initialized"),t(!0)):(e&&n.onError(e),n.onClose(),t(!1))})):n.onClose()}),Cn={getRequest:function(n){var e=new window.XDomainRequest;return e.ontimeout=function(){n.emit("error",new k),n.close()},e.onerror=function(t){n.emit("error",t),n.close()},e.onprogress=function(){e.responseText&&e.responseText.length>0&&n.onChunk(200,e.responseText)},e.onload=function(){e.responseText&&e.responseText.length>0&&n.onChunk(200,e.responseText),n.emit("finished",200),n.close()},e},abortRequest:function(n){n.ontimeout=n.onerror=n.onprogress=n.onload=null,n.abort()}},Tn=Cn;const kn=256*1024;class Ln extends oe{constructor(e,t,r){super(),this.hooks=e,this.method=t,this.url=r}start(e){this.position=0,this.xhr=this.hooks.getRequest(this),this.unloader=()=>{this.close()},A.addUnloadListener(this.unloader),this.xhr.open(this.method,this.url,!0),this.xhr.setRequestHeader&&this.xhr.setRequestHeader("Content-Type","application/json"),this.xhr.send(e)}close(){this.unloader&&(A.removeUnloadListener(this.unloader),this.unloader=null),this.xhr&&(this.hooks.abortRequest(this.xhr),this.xhr=null)}onChunk(e,t){for(;;){var r=this.advanceBuffer(t);if(r)this.emit("chunk",{status:e,data:r});else break}this.isBufferTooLong(t)&&this.emit("buffer_too_long")}advanceBuffer(e){var t=e.slice(this.position),r=t.indexOf(`
`);return r!==-1?(this.position+=r+1,t.slice(0,r)):null}isBufferTooLong(e){return this.position===e.length&&e.length>kn}}var st;(function(n){n[n.CONNECTING=0]="CONNECTING",n[n.OPEN=1]="OPEN",n[n.CLOSED=3]="CLOSED"})(st||(st={}));var ve=st,An=1;class En{constructor(e,t){this.hooks=e,this.session=St(1e3)+"/"+Rn(8),this.location=Pn(t),this.readyState=ve.CONNECTING,this.openStream()}send(e){return this.sendRaw(JSON.stringify([e]))}ping(){this.hooks.sendHeartbeat(this)}close(e,t){this.onClose(e,t,!0)}sendRaw(e){if(this.readyState===ve.OPEN)try{return A.createSocketRequest("POST",xt(In(this.location,this.session))).start(e),!0}catch{return!1}else return!1}reconnect(){this.closeStream(),this.openStream()}onClose(e,t,r){this.closeStream(),this.readyState=ve.CLOSED,this.onclose&&this.onclose({code:e,reason:t,wasClean:r})}onChunk(e){if(e.status===200){this.readyState===ve.OPEN&&this.onActivity();var t,r=e.data.slice(0,1);switch(r){case"o":t=JSON.parse(e.data.slice(1)||"{}"),this.onOpen(t);break;case"a":t=JSON.parse(e.data.slice(1)||"[]");for(var i=0;i<t.length;i++)this.onEvent(t[i]);break;case"m":t=JSON.parse(e.data.slice(1)||"null"),this.onEvent(t);break;case"h":this.hooks.onHeartbeat(this);break;case"c":t=JSON.parse(e.data.slice(1)||"[]"),this.onClose(t[0],t[1],!0);break}}}onOpen(e){this.readyState===ve.CONNECTING?(e&&e.hostname&&(this.location.base=On(this.location.base,e.hostname)),this.readyState=ve.OPEN,this.onopen&&this.onopen()):this.onClose(1006,"Server lost session",!0)}onEvent(e){this.readyState===ve.OPEN&&this.onmessage&&this.onmessage({data:e})}onActivity(){this.onactivity&&this.onactivity()}onError(e){this.onerror&&this.onerror(e)}openStream(){this.stream=A.createSocketRequest("POST",xt(this.hooks.getReceiveURL(this.location,this.session))),this.stream.bind("chunk",e=>{this.onChunk(e)}),this.stream.bind("finished",e=>{this.hooks.onFinished(this,e)}),this.stream.bind("buffer_too_long",()=>{this.reconnect()});try{this.stream.start()}catch(e){F.defer(()=>{this.onError(e),this.onClose(1006,"Could not start streaming",!1)})}}closeStream(){this.stream&&(this.stream.unbind_all(),this.stream.close(),this.stream=null)}}function Pn(n){var e=/([^\?]*)\/*(\??.*)/.exec(n);return{base:e[1],queryString:e[2]}}function In(n,e){return n.base+"/"+e+"/xhr_send"}function xt(n){var e=n.indexOf("?")===-1?"?":"&";return n+e+"t="+ +new Date+"&n="+An++}function On(n,e){var t=/(https?:\/\/)([^\/:]+)((\/|:)?.*)/.exec(n);return t[1]+e+t[3]}function St(n){return A.randomInt(n)}function Rn(n){for(var e=[],t=0;t<n;t++)e.push(St(32).toString(32));return e.join("")}var Nn=En,Mn={getReceiveURL:function(n,e){return n.base+"/"+e+"/xhr_streaming"+n.queryString},onHeartbeat:function(n){n.sendRaw("[]")},sendHeartbeat:function(n){n.sendRaw("[]")},onFinished:function(n,e){n.onClose(1006,"Connection interrupted ("+e+")",!1)}},Un=Mn,jn={getReceiveURL:function(n,e){return n.base+"/"+e+"/xhr"+n.queryString},onHeartbeat:function(){},sendHeartbeat:function(n){n.sendRaw("[]")},onFinished:function(n,e){e===200?n.reconnect():n.onClose(1006,"Connection interrupted ("+e+")",!1)}},zn=jn,Hn={getRequest:function(n){var e=A.getXHRAPI(),t=new e;return t.onreadystatechange=t.onprogress=function(){switch(t.readyState){case 3:t.responseText&&t.responseText.length>0&&n.onChunk(t.status,t.responseText);break;case 4:t.responseText&&t.responseText.length>0&&n.onChunk(t.status,t.responseText),n.emit("finished",t.status),n.close();break}},t},abortRequest:function(n){n.onreadystatechange=null,n.abort()}},Dn=Hn,qn={createStreamingSocket(n){return this.createSocket(Un,n)},createPollingSocket(n){return this.createSocket(zn,n)},createSocket(n,e){return new Nn(n,e)},createXHR(n,e){return this.createRequest(Dn,n,e)},createRequest(n,e,t){return new Ln(n,e,t)}},_t=qn;_t.createXDR=function(n,e){return this.createRequest(Tn,n,e)};var Bn=_t,$n={nextAuthCallbackID:1,auth_callbacks:{},ScriptReceivers:c,DependenciesReceivers:C,getDefaultStrategy:Sn,Transports:Yt,transportConnectionInitializer:_n,HTTPFactory:Bn,TimelineTransport:j,getXHRAPI(){return window.XMLHttpRequest},getWebSocketAPI(){return window.WebSocket||window.MozWebSocket},setup(n){window.Pusher=n;var e=()=>{this.onDocumentBody(n.ready)};window.JSON?e():f.load("json2",{},e)},getDocument(){return document},getProtocol(){return this.getDocument().location.protocol},getAuthorizers(){return{ajax:Y,jsonp:s}},onDocumentBody(n){document.body?n():setTimeout(()=>{this.onDocumentBody(n)},0)},createJSONPRequest(n,e){return new P(n,e)},createScriptRequest(n){return new a(n)},getLocalStorage(){try{return window.localStorage}catch{return}},createXHR(){return this.getXHRAPI()?this.createXMLHttpRequest():this.createMicrosoftXHR()},createXMLHttpRequest(){var n=this.getXHRAPI();return new n},createMicrosoftXHR(){return new ActiveXObject("Microsoft.XMLHTTP")},getNetwork(){return Qt},createWebSocket(n){var e=this.getWebSocketAPI();return new e(n)},createSocketRequest(n,e){if(this.isXHRSupported())return this.HTTPFactory.createXHR(n,e);if(this.isXDRSupported(e.indexOf("https:")===0))return this.HTTPFactory.createXDR(n,e);throw"Cross-origin HTTP requests are not supported"},isXHRSupported(){var n=this.getXHRAPI();return!!n&&new n().withCredentials!==void 0},isXDRSupported(n){var e=n?"https:":"http:",t=this.getProtocol();return!!window.XDomainRequest&&t===e},addUnloadListener(n){window.addEventListener!==void 0?window.addEventListener("unload",n,!1):window.attachEvent!==void 0&&window.attachEvent("onunload",n)},removeUnloadListener(n){window.addEventListener!==void 0?window.removeEventListener("unload",n,!1):window.detachEvent!==void 0&&window.detachEvent("onunload",n)},randomInt(n){return Math.floor(function(){return(window.crypto||window.msCrypto).getRandomValues(new Uint32Array(1))[0]/Math.pow(2,32)}()*n)}},A=$n,ot;(function(n){n[n.ERROR=3]="ERROR",n[n.INFO=6]="INFO",n[n.DEBUG=7]="DEBUG"})(ot||(ot={}));var Fe=ot;class Fn{constructor(e,t,r){this.key=e,this.session=t,this.events=[],this.options=r||{},this.sent=0,this.uniqueID=0}log(e,t){e<=this.options.level&&(this.events.push(V({},t,{timestamp:F.now()})),this.options.limit&&this.events.length>this.options.limit&&this.events.shift())}error(e){this.log(Fe.ERROR,e)}info(e){this.log(Fe.INFO,e)}debug(e){this.log(Fe.DEBUG,e)}isEmpty(){return this.events.length===0}send(e,t){var r=V({session:this.session,bundle:this.sent+1,key:this.key,lib:"js",version:this.options.version,cluster:this.options.cluster,features:this.options.features,timeline:this.events},this.options.params);return this.events=[],e(r,(i,o)=>{i||this.sent++,t&&t(i,o)}),!0}generateUniqueID(){return this.uniqueID++,this.uniqueID}}class Wn{constructor(e,t,r,i){this.name=e,this.priority=t,this.transport=r,this.options=i||{}}isSupported(){return this.transport.isSupported({useTLS:this.options.useTLS})}connect(e,t){if(this.isSupported()){if(this.priority<e)return Ct(new E,t)}else return Ct(new G,t);var r=!1,i=this.transport.createConnection(this.name,this.priority,this.options.key,this.options),o=null,l=function(){i.unbind("initialized",l),i.connect()},b=function(){o=ae.createHandshake(i,function($){r=!0,M(),t(null,$)})},L=function($){M(),t($)},R=function(){M();var $;$=_e(i),t(new S($))},M=function(){i.unbind("initialized",l),i.unbind("open",b),i.unbind("error",L),i.unbind("closed",R)};return i.bind("initialized",l),i.bind("open",b),i.bind("error",L),i.bind("closed",R),i.initialize(),{abort:()=>{r||(M(),o?o.close():i.close())},forceMinPriority:$=>{r||this.priority<$&&(o?o.close():i.close())}}}}function Ct(n,e){return F.defer(function(){e(n)}),{abort:function(){},forceMinPriority:function(){}}}const{Transports:Xn}=A;var Vn=function(n,e,t,r,i,o){var l=Xn[t];if(!l)throw new D(t);var b=(!n.enabledTransports||he(n.enabledTransports,e)!==-1)&&(!n.disabledTransports||he(n.disabledTransports,e)===-1),L;return b?(i=Object.assign({ignoreNullOrigin:n.ignoreNullOrigin},i),L=new Wn(e,r,o?o.getAssistant(l):l,i)):L=Jn,L},Jn={isSupported:function(){return!1},connect:function(n,e){var t=F.defer(function(){e(new G)});return{abort:function(){t.ensureAborted()},forceMinPriority:function(){}}}};function Gn(n){if(n==null)throw"You must pass an options object";if(n.cluster==null)throw"Options object must provide a cluster";"disableStats"in n&&z.warn("The disableStats option is deprecated in favor of enableStats")}const Kn=(n,e)=>{var t="socket_id="+encodeURIComponent(n.socketId);for(var r in e.params)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(e.params[r]);if(e.paramsProvider!=null){let i=e.paramsProvider();for(var r in i)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(i[r])}return t};var Yn=n=>{if(typeof A.getAuthorizers()[n.transport]>"u")throw`'${n.transport}' is not a recognized auth transport`;return(e,t)=>{const r=Kn(e,n);A.getAuthorizers()[n.transport](A,r,n,g.UserAuthentication,t)}};const Zn=(n,e)=>{var t="socket_id="+encodeURIComponent(n.socketId);t+="&channel_name="+encodeURIComponent(n.channelName);for(var r in e.params)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(e.params[r]);if(e.paramsProvider!=null){let i=e.paramsProvider();for(var r in i)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(i[r])}return t};var Qn=n=>{if(typeof A.getAuthorizers()[n.transport]>"u")throw`'${n.transport}' is not a recognized auth transport`;return(e,t)=>{const r=Zn(e,n);A.getAuthorizers()[n.transport](A,r,n,g.ChannelAuthorization,t)}};const er=(n,e,t)=>{const r={authTransport:e.transport,authEndpoint:e.endpoint,auth:{params:e.params,headers:e.headers}};return(i,o)=>{const l=n.channel(i.channelName);t(l,r).authorize(i.socketId,o)}};function tr(n,e){let t={activityTimeout:n.activityTimeout||p.activityTimeout,cluster:n.cluster,httpPath:n.httpPath||p.httpPath,httpPort:n.httpPort||p.httpPort,httpsPort:n.httpsPort||p.httpsPort,pongTimeout:n.pongTimeout||p.pongTimeout,statsHost:n.statsHost||p.stats_host,unavailableTimeout:n.unavailableTimeout||p.unavailableTimeout,wsPath:n.wsPath||p.wsPath,wsPort:n.wsPort||p.wsPort,wssPort:n.wssPort||p.wssPort,enableStats:or(n),httpHost:nr(n),useTLS:sr(n),wsHost:rr(n),userAuthenticator:ar(n),channelAuthorizer:lr(n,e)};return"disabledTransports"in n&&(t.disabledTransports=n.disabledTransports),"enabledTransports"in n&&(t.enabledTransports=n.enabledTransports),"ignoreNullOrigin"in n&&(t.ignoreNullOrigin=n.ignoreNullOrigin),"timelineParams"in n&&(t.timelineParams=n.timelineParams),"nacl"in n&&(t.nacl=n.nacl),t}function nr(n){return n.httpHost?n.httpHost:n.cluster?`sockjs-${n.cluster}.pusher.com`:p.httpHost}function rr(n){return n.wsHost?n.wsHost:ir(n.cluster)}function ir(n){return`ws-${n}.pusher.com`}function sr(n){return A.getProtocol()==="https:"?!0:n.forceTLS!==!1}function or(n){return"enableStats"in n?n.enableStats:"disableStats"in n?!n.disableStats:!1}function ar(n){const e=Object.assign(Object.assign({},p.userAuthentication),n.userAuthentication);return"customHandler"in e&&e.customHandler!=null?e.customHandler:Yn(e)}function cr(n,e){let t;return"channelAuthorization"in n?t=Object.assign(Object.assign({},p.channelAuthorization),n.channelAuthorization):(t={transport:n.authTransport||p.authTransport,endpoint:n.authEndpoint||p.authEndpoint},"auth"in n&&("params"in n.auth&&(t.params=n.auth.params),"headers"in n.auth&&(t.headers=n.auth.headers)),"authorizer"in n&&(t.customHandler=er(e,t,n.authorizer))),t}function lr(n,e){const t=cr(n,e);return"customHandler"in t&&t.customHandler!=null?t.customHandler:Qn(t)}class ur extends oe{constructor(e){super(function(t,r){z.debug(`No callbacks on watchlist events for ${t}`)}),this.pusher=e,this.bindWatchlistInternalEvent()}handleEvent(e){e.data.events.forEach(t=>{this.emit(t.name,t)})}bindWatchlistInternalEvent(){this.pusher.connection.bind("message",e=>{var t=e.event;t==="pusher_internal:watchlist_events"&&this.handleEvent(e)})}}function dr(){let n,e;return{promise:new Promise((r,i)=>{n=r,e=i}),resolve:n,reject:e}}var hr=dr;class pr extends oe{constructor(e){super(function(t,r){z.debug("No callbacks on user for "+t)}),this.signin_requested=!1,this.user_data=null,this.serverToUserChannel=null,this.signinDonePromise=null,this._signinDoneResolve=null,this._onAuthorize=(t,r)=>{if(t){z.warn(`Error during signin: ${t}`),this._cleanup();return}this.pusher.send_event("pusher:signin",{auth:r.auth,user_data:r.user_data})},this.pusher=e,this.pusher.connection.bind("state_change",({previous:t,current:r})=>{t!=="connected"&&r==="connected"&&this._signin(),t==="connected"&&r!=="connected"&&(this._cleanup(),this._newSigninPromiseIfNeeded())}),this.watchlist=new ur(e),this.pusher.connection.bind("message",t=>{var r=t.event;r==="pusher:signin_success"&&this._onSigninSuccess(t.data),this.serverToUserChannel&&this.serverToUserChannel.name===t.channel&&this.serverToUserChannel.handleEvent(t)})}signin(){this.signin_requested||(this.signin_requested=!0,this._signin())}_signin(){this.signin_requested&&(this._newSigninPromiseIfNeeded(),this.pusher.connection.state==="connected"&&this.pusher.config.userAuthenticator({socketId:this.pusher.connection.socket_id},this._onAuthorize))}_onSigninSuccess(e){try{this.user_data=JSON.parse(e.user_data)}catch{z.error(`Failed parsing user data after signin: ${e.user_data}`),this._cleanup();return}if(typeof this.user_data.id!="string"||this.user_data.id===""){z.error(`user_data doesn't contain an id. user_data: ${this.user_data}`),this._cleanup();return}this._signinDoneResolve(),this._subscribeChannels()}_subscribeChannels(){const e=t=>{t.subscriptionPending&&t.subscriptionCancelled?t.reinstateSubscription():!t.subscriptionPending&&this.pusher.connection.state==="connected"&&t.subscribe()};this.serverToUserChannel=new et(`#server-to-user-${this.user_data.id}`,this.pusher),this.serverToUserChannel.bind_global((t,r)=>{t.indexOf("pusher_internal:")===0||t.indexOf("pusher:")===0||this.emit(t,r)}),e(this.serverToUserChannel)}_cleanup(){this.user_data=null,this.serverToUserChannel&&(this.serverToUserChannel.unbind_all(),this.serverToUserChannel.disconnect(),this.serverToUserChannel=null),this.signin_requested&&this._signinDoneResolve()}_newSigninPromiseIfNeeded(){if(!this.signin_requested||this.signinDonePromise&&!this.signinDonePromise.done)return;const{promise:e,resolve:t}=hr();e.done=!1;const r=()=>{e.done=!0};e.then(r).catch(r),this.signinDonePromise=e,this._signinDoneResolve=t}}class X{static ready(){X.isReady=!0;for(var e=0,t=X.instances.length;e<t;e++)X.instances[e].connect()}static getClientFeatures(){return ze(Ie({ws:A.Transports.ws},function(e){return e.isSupported({})}))}constructor(e,t){fr(e),Gn(t),this.key=e,this.config=tr(t,this),this.channels=ae.createChannels(),this.global_emitter=new oe,this.sessionID=A.randomInt(1e9),this.timeline=new Fn(this.key,this.sessionID,{cluster:this.config.cluster,features:X.getClientFeatures(),params:this.config.timelineParams||{},limit:50,level:Fe.INFO,version:p.VERSION}),this.config.enableStats&&(this.timelineSender=ae.createTimelineSender(this.timeline,{host:this.config.statsHost,path:"/timeline/v2/"+A.TimelineTransport.name}));var r=i=>A.getDefaultStrategy(this.config,i,Vn);this.connection=ae.createConnectionManager(this.key,{getStrategy:r,timeline:this.timeline,activityTimeout:this.config.activityTimeout,pongTimeout:this.config.pongTimeout,unavailableTimeout:this.config.unavailableTimeout,useTLS:!!this.config.useTLS}),this.connection.bind("connected",()=>{this.subscribeAll(),this.timelineSender&&this.timelineSender.send(this.connection.isUsingTLS())}),this.connection.bind("message",i=>{var o=i.event,l=o.indexOf("pusher_internal:")===0;if(i.channel){var b=this.channel(i.channel);b&&b.handleEvent(i)}l||this.global_emitter.emit(i.event,i.data)}),this.connection.bind("connecting",()=>{this.channels.disconnect()}),this.connection.bind("disconnected",()=>{this.channels.disconnect()}),this.connection.bind("error",i=>{z.warn(i)}),X.instances.push(this),this.timeline.info({instances:X.instances.length}),this.user=new pr(this),X.isReady&&this.connect()}channel(e){return this.channels.find(e)}allChannels(){return this.channels.all()}connect(){if(this.connection.connect(),this.timelineSender&&!this.timelineSenderTimer){var e=this.connection.isUsingTLS(),t=this.timelineSender;this.timelineSenderTimer=new xe(6e4,function(){t.send(e)})}}disconnect(){this.connection.disconnect(),this.timelineSenderTimer&&(this.timelineSenderTimer.ensureAborted(),this.timelineSenderTimer=null)}bind(e,t,r){return this.global_emitter.bind(e,t,r),this}unbind(e,t,r){return this.global_emitter.unbind(e,t,r),this}bind_global(e){return this.global_emitter.bind_global(e),this}unbind_global(e){return this.global_emitter.unbind_global(e),this}unbind_all(e){return this.global_emitter.unbind_all(),this}subscribeAll(){var e;for(e in this.channels.channels)this.channels.channels.hasOwnProperty(e)&&this.subscribe(e)}subscribe(e){var t=this.channels.add(e,this);return t.subscriptionPending&&t.subscriptionCancelled?t.reinstateSubscription():!t.subscriptionPending&&this.connection.state==="connected"&&t.subscribe(),t}unsubscribe(e){var t=this.channels.find(e);t&&t.subscriptionPending?t.cancelSubscription():(t=this.channels.remove(e),t&&t.subscribed&&t.unsubscribe())}send_event(e,t,r){return this.connection.send_event(e,t,r)}shouldUseTLS(){return this.config.useTLS}signin(){this.user.signin()}}X.instances=[],X.isReady=!1,X.logToConsole=!1,X.Runtime=A,X.ScriptReceivers=A.ScriptReceivers,X.DependenciesReceivers=A.DependenciesReceivers,X.auth_callbacks=A.auth_callbacks;var at=I.default=X;function fr(n){if(n==null)throw"You must pass your app key when you instantiate Pusher."}A.setup(X)})])})})(be)),be.exports}var Nt=Rt();const Mt=Ne(Nt),Te={MessageSent:"App\\Events\\MessageSent",MessageRead:"App\\Events\\MessageRead",TypingStarted:"App\\Events\\TypingStarted",AdminStatusChanged:"App\\Events\\AdminStatusChanged",MessageTranslated:"App\\Events\\MessageTranslated"};function Ut(N){const{apiUrl:H,wsKey:m,wsPort:I,forceTLS:_=!1}=N,w=new URL(H),c=w.hostname;let v=null,p=null,O=null,C=!1;const f={};function y(E,S){f[E]||(f[E]=[]),f[E].push(S)}function d(E,S){f[E]&&f[E].forEach(T=>T(S))}function x(){return C}function g(){v||(v=new Mt(m,{wsHost:c,wsPort:I||(_?443:parseInt(w.port)||80),wssPort:I||443,forceTLS:_,enabledTransports:["ws"],disableStats:!0,cluster:"mt1"}),v.connection.bind("connected",()=>{C=!0,d("connected")}),v.connection.bind("disconnected",()=>{C=!1,d("disconnected")}),v.connection.bind("error",E=>{C=!1,d("error",E)}))}function u(E){v||g(),p&&p.unbind_all(),p=v.subscribe(`conversation.${E}`),p.bind(Te.MessageSent,S=>d("message",S.message)),p.bind(Te.MessageRead,S=>d("read",S)),p.bind(Te.TypingStarted,S=>d("typing",S)),p.bind(Te.MessageTranslated,S=>d("translated",S)),p.bind("MessageSent",S=>d("message",S.message)),p.bind("MessageRead",S=>d("read",S)),p.bind("TypingStarted",S=>d("typing",S)),p.bind("MessageTranslated",S=>d("translated",S))}function h(E){v||g(),O&&O.unbind_all(),O=v.subscribe(`admin.site.${E}`),O.bind(Te.AdminStatusChanged,S=>d("adminStatus",S)),O.bind("AdminStatusChanged",S=>d("adminStatus",S))}function k(){p&&(p.unbind_all(),p=null),O&&(O.unbind_all(),O=null),v&&(v.disconnect(),v=null),C=!1}return{on:y,connect:g,subscribeConversation:u,subscribeSite:h,disconnect:k,isConnected:x}}const ke={en:{title:"Live Chat",placeholder:"Type a message...",send:"Send",online:"Customer Service",offline:"Offline",enterName:"Enter your name",startChat:"Start Chat",noMessages:"No messages yet",rateLimitCooldown:"Please wait a few seconds before sending another message.",rateLimitExceeded:"You have sent too many messages. Please try again later.",messageTooLong:"Message is too long. Maximum 1000 characters.",aiLabel:"AI",aiActive:"AI Assistant",aiTyping:"AI is thinking...",connectionError:"Connection lost. Reconnecting...",serviceUnavailable:"Chat service is currently unavailable. Please try again later.",translatedFrom:"Translated from",showOriginal:"Show original",greeting:"Hi! How can I help you today?",conversationClosed:"This conversation has been closed.",startNewChat:"Start New Chat"},nl:{title:"Live Chat",placeholder:"Typ een bericht...",send:"Verzenden",online:"Klantenservice",offline:"Offline",enterName:"Voer uw naam in",startChat:"Start Chat",noMessages:"Nog geen berichten",rateLimitCooldown:"Wacht een paar seconden voordat u nog een bericht stuurt.",rateLimitExceeded:"U heeft te veel berichten gestuurd. Probeer het later opnieuw.",messageTooLong:"Bericht is te lang. Maximaal 1000 tekens.",aiLabel:"AI",aiActive:"AI-assistent",aiTyping:"AI denkt na...",connectionError:"Verbinding verbroken. Opnieuw verbinden...",serviceUnavailable:"Chatservice is momenteel niet beschikbaar. Probeer het later opnieuw.",translatedFrom:"Vertaald uit",showOriginal:"Toon origineel",greeting:"Hallo! Hoe kan ik u vandaag helpen?",conversationClosed:"Dit gesprek is gesloten.",startNewChat:"Nieuw Gesprek"},de:{title:"Live-Chat",placeholder:"Nachricht eingeben...",send:"Senden",online:"Kundenservice",offline:"Offline",enterName:"Geben Sie Ihren Namen ein",startChat:"Chat starten",noMessages:"Noch keine Nachrichten",rateLimitCooldown:"Bitte warten Sie einige Sekunden, bevor Sie eine weitere Nachricht senden.",rateLimitExceeded:"Sie haben zu viele Nachrichten gesendet. Bitte versuchen Sie es später erneut.",messageTooLong:"Nachricht ist zu lang. Maximal 1000 Zeichen.",aiLabel:"KI",aiActive:"KI-Assistent",aiTyping:"KI denkt nach...",connectionError:"Verbindung verloren. Erneut verbinden...",serviceUnavailable:"Chat-Service ist derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.",translatedFrom:"Übersetzt aus",showOriginal:"Original anzeigen",greeting:"Hallo! Wie kann ich Ihnen heute helfen?"},fr:{title:"Chat en direct",placeholder:"Tapez un message...",send:"Envoyer",online:"Service client",offline:"Hors ligne",enterName:"Entrez votre nom",startChat:"Démarrer le chat",noMessages:"Pas encore de messages",rateLimitCooldown:"Veuillez patienter quelques secondes avant d'envoyer un autre message.",rateLimitExceeded:"Vous avez envoyé trop de messages. Veuillez réessayer plus tard.",messageTooLong:"Le message est trop long. Maximum 1000 caractères.",aiLabel:"IA",aiActive:"Assistant IA",aiTyping:"L'IA réfléchit...",connectionError:"Connexion perdue. Reconnexion...",serviceUnavailable:"Le service de chat est actuellement indisponible. Veuillez réessayer plus tard.",translatedFrom:"Traduit de",showOriginal:"Afficher l'original",greeting:"Bonjour ! Comment puis-je vous aider aujourd'hui ?"},es:{title:"Chat en vivo",placeholder:"Escribe un mensaje...",send:"Enviar",online:"Atencion al cliente",offline:"Desconectado",enterName:"Ingresa tu nombre",startChat:"Iniciar chat",noMessages:"Aún no hay mensajes",rateLimitCooldown:"Por favor espera unos segundos antes de enviar otro mensaje.",rateLimitExceeded:"Has enviado demasiados mensajes. Por favor inténtalo más tarde.",messageTooLong:"El mensaje es demasiado largo. Máximo 1000 caracteres.",aiLabel:"IA",aiActive:"Asistente IA",aiTyping:"La IA está pensando...",connectionError:"Conexión perdida. Reconectando...",serviceUnavailable:"El servicio de chat no está disponible actualmente. Por favor inténtalo más tarde.",translatedFrom:"Traducido de",showOriginal:"Mostrar original",greeting:"¡Hola! ¿Cómo puedo ayudarte hoy?"},pt:{title:"Chat ao vivo",placeholder:"Digite uma mensagem...",send:"Enviar",online:"Atendimento ao cliente",offline:"Offline",enterName:"Digite seu nome",startChat:"Iniciar chat",noMessages:"Nenhuma mensagem ainda",rateLimitCooldown:"Por favor aguarde alguns segundos antes de enviar outra mensagem.",rateLimitExceeded:"Você enviou muitas mensagens. Por favor tente novamente mais tarde.",messageTooLong:"Mensagem muito longa. Máximo de 1000 caracteres.",aiLabel:"IA",aiActive:"Assistente IA",aiTyping:"IA está pensando...",connectionError:"Conexão perdida. Reconectando...",serviceUnavailable:"O serviço de chat está indisponível no momento. Por favor tente novamente mais tarde.",translatedFrom:"Traduzido de",showOriginal:"Mostrar original",greeting:"Olá! Como posso ajudá-lo hoje?"},tr:{title:"Canlı Sohbet",placeholder:"Bir mesaj yazın...",send:"Gönder",online:"Musteri Hizmetleri",offline:"Çevrimdışı",enterName:"Adınızı girin",startChat:"Sohbeti Başlat",noMessages:"Henüz mesaj yok",rateLimitCooldown:"Lütfen başka bir mesaj göndermeden önce birkaç saniye bekleyin.",rateLimitExceeded:"Çok fazla mesaj gönderdiniz. Lütfen daha sonra tekrar deneyin.",messageTooLong:"Mesaj çok uzun. Maksimum 1000 karakter.",aiLabel:"YZ",aiActive:"YZ Asistanı",aiTyping:"YZ düşünüyor...",connectionError:"Bağlantı kesildi. Yeniden bağlanılıyor...",serviceUnavailable:"Sohbet hizmeti şu anda kullanılamıyor. Lütfen daha sonra tekrar deneyin.",translatedFrom:"Şu dilden çevrildi:",showOriginal:"Orijinali göster",greeting:"Merhaba! Bugün size nasıl yardımcı olabilirim?",conversationClosed:"Bu görüşme kapatılmıştır.",startNewChat:"Yeni Sohbet"},zh:{title:"在线聊天",placeholder:"输入消息...",send:"发送",online:"客户服务",offline:"离线",enterName:"请输入您的姓名",startChat:"开始聊天",noMessages:"暂无消息",rateLimitCooldown:"请等待几秒钟再发送下一条消息。",rateLimitExceeded:"您发送的消息过多，请稍后再试。",messageTooLong:"消息过长，最多1000个字符。",aiLabel:"AI",aiActive:"AI助手",aiTyping:"AI正在思考...",connectionError:"连接断开，正在重新连接...",serviceUnavailable:"聊天服务暂时不可用，请稍后再试。",translatedFrom:"翻译自",showOriginal:"显示原文",greeting:"您好！今天我能为您做什么？"},ja:{title:"ライブチャット",placeholder:"メッセージを入力...",send:"送信",online:"カスタマーサービス",offline:"オフライン",enterName:"お名前を入力してください",startChat:"チャットを開始",noMessages:"メッセージはまだありません",rateLimitCooldown:"次のメッセージを送信する前に数秒お待ちください。",rateLimitExceeded:"メッセージの送信が多すぎます。後でもう一度お試しください。",messageTooLong:"メッセージが長すぎます。最大1000文字です。",aiLabel:"AI",aiActive:"AIアシスタント",aiTyping:"AIが考えています...",connectionError:"接続が切断されました。再接続中...",serviceUnavailable:"チャットサービスは現在利用できません。後でもう一度お試しください。",translatedFrom:"翻訳元：",showOriginal:"原文を表示",greeting:"こんにちは！本日はどのようにお手伝いできますか？"},ko:{title:"실시간 채팅",placeholder:"메시지를 입력하세요...",send:"전송",online:"고객센터",offline:"오프라인",enterName:"이름을 입력하세요",startChat:"채팅 시작",noMessages:"아직 메시지가 없습니다",rateLimitCooldown:"다음 메시지를 보내기 전에 잠시 기다려 주세요.",rateLimitExceeded:"너무 많은 메시지를 보냈습니다. 나중에 다시 시도해 주세요.",messageTooLong:"메시지가 너무 깁니다. 최대 1000자입니다.",aiLabel:"AI",aiActive:"AI 어시스턴트",aiTyping:"AI가 생각 중...",connectionError:"연결이 끊어졌습니다. 재연결 중...",serviceUnavailable:"채팅 서비스를 현재 이용할 수 없습니다. 나중에 다시 시도해 주세요.",translatedFrom:"번역 원본:",showOriginal:"원문 보기",greeting:"안녕하세요! 오늘 무엇을 도와드릴까요?"},ar:{title:"الدردشة المباشرة",placeholder:"اكتب رسالة...",send:"إرسال",online:"خدمة العملاء",offline:"غير متصل",enterName:"أدخل اسمك",startChat:"بدء الدردشة",noMessages:"لا توجد رسائل بعد",rateLimitCooldown:"يرجى الانتظار بضع ثوانٍ قبل إرسال رسالة أخرى.",rateLimitExceeded:"لقد أرسلت رسائل كثيرة جداً. يرجى المحاولة لاحقاً.",messageTooLong:"الرسالة طويلة جداً. الحد الأقصى 1000 حرف.",aiLabel:"ذ.ا.",aiActive:"مساعد الذكاء الاصطناعي",aiTyping:"الذكاء الاصطناعي يفكر...",connectionError:"انقطع الاتصال. جارٍ إعادة الاتصال...",serviceUnavailable:"خدمة الدردشة غير متاحة حالياً. يرجى المحاولة لاحقاً.",translatedFrom:"مترجم من",showOriginal:"عرض الأصل",greeting:"مرحباً! كيف يمكنني مساعدتك اليوم؟"},ru:{title:"Онлайн-чат",placeholder:"Введите сообщение...",send:"Отправить",online:"Служба поддержки",offline:"Офлайн",enterName:"Введите ваше имя",startChat:"Начать чат",noMessages:"Сообщений пока нет",rateLimitCooldown:"Пожалуйста, подождите несколько секунд перед отправкой следующего сообщения.",rateLimitExceeded:"Вы отправили слишком много сообщений. Пожалуйста, попробуйте позже.",messageTooLong:"Сообщение слишком длинное. Максимум 1000 символов.",aiLabel:"ИИ",aiActive:"ИИ-ассистент",aiTyping:"ИИ думает...",connectionError:"Соединение потеряно. Переподключение...",serviceUnavailable:"Чат-сервис временно недоступен. Пожалуйста, попробуйте позже.",translatedFrom:"Переведено с",showOriginal:"Показать оригинал",greeting:"Здравствуйте! Чем могу помочь?"},hi:{title:"लाइव चैट",placeholder:"संदेश लिखें...",send:"भेजें",online:"ग्राहक सेवा",offline:"ऑफलाइन",enterName:"अपना नाम दर्ज करें",startChat:"चैट शुरू करें",noMessages:"अभी तक कोई संदेश नहीं",rateLimitCooldown:"कृपया अगला संदेश भेजने से पहले कुछ सेकंड प्रतीक्षा करें।",rateLimitExceeded:"आपने बहुत अधिक संदेश भेजे हैं। कृपया बाद में पुनः प्रयास करें।",messageTooLong:"संदेश बहुत लंबा है। अधिकतम 1000 अक्षर।",aiLabel:"AI",aiActive:"AI सहायक",aiTyping:"AI सोच रहा है...",connectionError:"कनेक्शन टूट गया। पुनः कनेक्ट हो रहा है...",serviceUnavailable:"चैट सेवा वर्तमान में अनुपलब्ध है। कृपया बाद में पुनः प्रयास करें।",translatedFrom:"अनुवादित भाषा:",showOriginal:"मूल दिखाएं",greeting:"नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूँ?"}};function jt(N="en"){let H=ke[N]?N:"en";return{t(m){var I;return((I=ke[H])==null?void 0:I[m])||ke.en[m]||m},setLanguage(m){ke[m]&&(H=m)},getLanguage(){return H},getSupportedLanguages(){return Object.keys(ke)}}}const zt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',dt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',Ht=45e3,Dt=1e4;function qt({api:N,ws:H,i18n:m,position:I="bottom-right"}){let _=!1,w=!1,c=[],v=0,p=!1,O=!1,C=null,f=null,y="",d="active",x="";const g=new Set,u="chatpilot_language",h=m.getSupportedLanguages?m.getSupportedLanguages():["en","tr","nl"];function k(){try{const s=localStorage.getItem(u);return h.includes(s)?s:m.getLanguage()}catch{return m.getLanguage()}}function E(s){if(h.includes(s)){m.setLanguage(s);try{localStorage.setItem(u,s)}catch{}}}E(k());let S,T,D,G=null,W=null,K=null,Y=null;function Le(s){const a=!!s;if(p===a||(p=a,!_))return;const P=T==null?void 0:T.querySelector(".cp-status");if(P){P.className=`cp-status ${p?"online":"ai"}`,P.textContent=p?m.t("online"):m.t("aiActive");return}Q()}function ue(s){return new Date(s).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function ye(){S=document.createElement("chatpilot-widget"),T=S.attachShadow({mode:"open"});const s=document.createElement("style");s.textContent=`:host {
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
`,T.appendChild(s),D=document.createElement("div"),D.className=`cp-container${I==="bottom-left"?" left":""}`,T.appendChild(D),document.body.appendChild(S),window.addEventListener("pagehide",we);const a=N.getSession();a!=null&&a.conversationId&&(w=!0,je(a.conversationId),F(a.conversationId),Me(a.conversationId),Ue(a.conversationId)),Q()}function Me(s){de(),G=setInterval(async()=>{H.isConnected()||await se(s)},3e3)}function de(){G&&(clearInterval(G),G=null)}function Xe(){Ae(),W=setInterval(async()=>{try{const s=await N.getConfig(),a=s.data||s;Le(a.admin_online)}catch{}},3e4)}function Ae(){W&&(clearInterval(W),W=null)}function Ue(s){le(),Y=s;const a=()=>N.sendHeartbeat(s).catch(()=>{});a(),K=setInterval(a,Dt)}function le(){clearInterval(K),K=null,Y=null}function we(){Y&&N.sendOffline(Y).catch(()=>{})}async function je(s){try{const a=await N.getMessages(s,null,m.getLanguage());if(c=(a.messages||a.data||a||[]).map(xe),a.conversation_status){const P=d==="active";d=a.conversation_status,P&&d==="closed"&&de()}V(),Q(),ee()}catch(a){(a.status===401||a.status===403||a.status===404)&&(le(),N.clearSession(),w=!1,c=[],Q())}}async function se(s){try{const a=await N.getMessages(s,null,m.getLanguage());if(a.conversation_status&&a.conversation_status!==d){d=a.conversation_status,d==="closed"&&de(),c=(a.messages||a.data||a||[]).map(xe),Q(),ee();return}const P=(a.messages||a.data||a||[]).map(xe);if(P.length!==c.length){const U=new Set(c.map(j=>j.id)),q=P.filter(j=>!U.has(j.id));q.length>0&&(q.forEach(j=>{c.push(j),!_&&j.sender!=="visitor"&&v++}),Ee(!1),ne(),Ie(),ee())}}catch{}}function xe(s){return{id:s.id,text:s.text,sender:s.sender_type||s.sender,timestamp:s.created_at||s.timestamp,readAt:s.read_at,language:s.language||null,translations:s.translations||null}}function Ee(s){clearTimeout(C),O=s,s&&(C=setTimeout(()=>{O=!1,ne()},Ht))}function F(s){H.subscribeConversation(s),H.on("message",a=>{const P=xe(a);c.find(U=>U.id===P.id)||(c=c.filter(U=>!(U.id.startsWith("temp-")&&U.text===P.text)),c.push(P),!_&&P.sender!=="visitor"&&v++,Ee(!1),ne(),Ie(),ee())}),H.on("typing",a=>{a.sender_type!=="visitor"&&(Ee(!0),ne(),ee())}),H.on("read",()=>{c.forEach(a=>{a.sender==="visitor"&&(a.readAt=new Date().toISOString())})}),H.on("translated",a=>{const P=c.find(U=>U.id===a.message_id);P&&(P.translations=a.translations,ne())}),H.on("adminStatus",a=>{Le(a.online)})}function V(){_?v=0:v=c.filter(s=>s.sender!=="visitor"&&!s.readAt).length}function ee(){requestAnimationFrame(()=>{const s=T.querySelector(".cp-messages");s&&(s.scrollTop=s.scrollHeight)})}function he(){_=!_,_&&(v=0),Q(),_&&ee()}async function te(s){var q;s.preventDefault();const a=T.querySelector(".cp-name-input"),P=(q=a==null?void 0:a.value)==null?void 0:q.trim();if(!P)return;const U=T.querySelector(".cp-name-btn");U.disabled=!0;try{const j=await N.createConversation(P,{page_url:window.location.href,language:m.getLanguage()});w=!0,F(j.conversationId),Me(j.conversationId),Ue(j.conversationId),Q()}catch(j){U.disabled=!1,j.code==="SERVICE_UNAVAILABLE"?f=m.t("serviceUnavailable"):j.code==="RATE_LIMITED"?f=m.t("rateLimitCooldown"):f=j.message||m.t("serviceUnavailable");let B=T.querySelector(".cp-name-form .cp-error");if(!B){B=document.createElement("div"),B.className="cp-error";const re=T.querySelector(".cp-name-form");re&&re.appendChild(B)}B.innerHTML=`<span>${f}</span>`,f=null}}async function ze(s){var j;s.preventDefault();const a=T.querySelector(".cp-msg-input"),P=(j=a==null?void 0:a.value)==null?void 0:j.trim();if(!P)return;if(P.length>1e3){f=m.t("messageTooLong"),fe();return}const U=N.getSession();if(!(U!=null&&U.conversationId))return;a.value="",y="",f=null,Se();const q={id:"temp-"+Date.now(),text:P,sender:"visitor",timestamp:new Date().toISOString()};c.push(q),ne(),ee();try{await N.sendMessage(U.conversationId,P,m.getLanguage())}catch(B){c=c.filter(re=>re.id!==q.id),B.code==="UNAUTHORIZED"?(le(),N.clearSession(),w=!1,c=[],d="active",f=m.t("conversationClosed"),fe(),Q()):B.code==="RATE_LIMITED"?(f=m.t("rateLimitCooldown"),fe(),setTimeout(()=>{f===m.t("rateLimitCooldown")&&(f=null,Se())},(B.retryAfter||3)*1e3)):B.code==="SERVICE_UNAVAILABLE"?(f=m.t("serviceUnavailable"),fe()):(f=B.message||m.t("serviceUnavailable"),fe()),ne()}}function Ve(s){y=s.target.value;const a=T.querySelector(".cp-char-counter");a&&(y.length>0?(a.textContent=`${y.length}/1000`,a.style.display="block",a.className=`cp-char-counter${y.length>900?" warning":""}`):a.style.display="none")}function pe(){we(),le(),de(),Ae(),H.disconnect(),N.clearSession(),w=!1,c=[],d="active",Q()}function Pe(){f=null,Se()}function He(s){if(s.sender==="system")return`<div class="cp-msg system"><div class="cp-msg-content"><p>${qe(s.text)}</p></div></div>`;const a=s.sender==="visitor",P=s.sender==="ai",U=m.getLanguage(),q=!a&&s.translations&&s.translations[U],j=g.has(s.id),B=q&&!j?s.translations[U]:s.text;let Z=`<div class="${`cp-msg ${a?"sent":"received"}${P?" ai":""}`}"><div class="cp-msg-content">`;if(P&&(Z+=`<span class="cp-ai-badge">${m.t("aiLabel")}</span>`),Z+=`<p>${qe(B)}</p>`,q){const Ye=(s.language||"en").toUpperCase(),Ze=j?m.t("translatedFrom"):m.t("showOriginal");Z+=`<button class="cp-translate-toggle" data-msg-id="${s.id}">${Ze}${j?"":` (${Ye})`}</button>`}return Z+=`<div class="cp-msg-meta"><span class="cp-msg-time">${ue(s.timestamp)}</span></div>`,Z+="</div></div>",Z}function ne(){const s=T.querySelector(".cp-messages");if(!s)return;let a="";c.length===0?a=`<div class="cp-no-messages">${m.t("noMessages")}</div>`:c.forEach(P=>{a+=He(P)}),O&&(a+=`<div class="cp-msg received ai"><div class="cp-msg-content">
        <span class="cp-ai-badge">${m.t("aiLabel")}</span>
        <div class="cp-typing"><span></span><span></span><span></span></div>
      </div></div>`),s.innerHTML=a,De()}function Ie(){const s=T.querySelector(".cp-badge"),a=T.querySelector(".cp-button");if(a)if(!_&&v>0)if(s)s.textContent=v;else{const P=document.createElement("span");P.className="cp-badge",P.textContent=v,a.appendChild(P)}else s&&s.remove()}function fe(){const s=T.querySelector(".cp-input-area");if(!s||!f)return;let a=T.querySelector(".cp-error");a||(a=document.createElement("div"),a.className="cp-error",s.insertBefore(a,s.firstChild)),a.innerHTML=`<span>${f}</span><button class="cp-error-dismiss">&times;</button>`,a.querySelector(".cp-error-dismiss").addEventListener("click",Pe)}function Se(){const s=T.querySelector(".cp-error");s&&s.remove()}function Q(){if(D.innerHTML="",_){const a=document.createElement("div");a.className="cp-window",a.innerHTML=Je()+(w?Ke()+_e():Ge()),D.appendChild(a),requestAnimationFrame(()=>z())}const s=document.createElement("button");s.className=`cp-button${_?" open":""}`,s.innerHTML=_?dt:zt,!_&&v>0&&(s.innerHTML+=`<span class="cp-badge">${v}</span>`),s.addEventListener("click",he),D.appendChild(s)}function Je(){let s,a;d==="closed"?(s="offline",a=m.t("conversationClosed")):p?(s="online",a=m.t("online")):(s="ai",a=m.t("aiActive"));const P=m.getLanguage(),U=h.map(q=>`<option value="${q}" ${P===q?"selected":""}>${q.toUpperCase()}</option>`).join("");return`<div class="cp-header">
      <div class="cp-header-info">
        <h3>${m.t("title")}</h3>
        <div class="cp-status ${s}">${a}</div>
      </div>
      <div class="cp-header-actions">
        <select class="cp-lang-select" aria-label="Language">${U}</select>
        <button class="cp-close">${dt}</button>
      </div>
    </div>`}function Ge(){return`<div class="cp-name-form">
      <p>${x||m.t("enterName")}</p>
      <form>
        <input type="text" class="cp-name-input" placeholder="${m.t("enterName")}" maxlength="50" required>
        <button type="submit" class="cp-name-btn">${m.t("startChat")}</button>
      </form>
    </div>`}function Ke(){let s='<div class="cp-messages">';return c.length===0?s+=`<div class="cp-no-messages">${m.t("noMessages")}</div>`:c.forEach(a=>{s+=He(a)}),O&&(s+=`<div class="cp-msg received ai"><div class="cp-msg-content">
        <span class="cp-ai-badge">${m.t("aiLabel")}</span>
        <div class="cp-typing"><span></span><span></span><span></span></div>
      </div></div>`),s+="</div>",s}function _e(){if(d==="closed")return`<div class="cp-input-area cp-closed-area">
        <p class="cp-closed-msg">${m.t("conversationClosed")}</p>
        <button class="cp-new-chat-btn">${m.t("startNewChat")}</button>
      </div>`;let s='<div class="cp-input-area">';return f&&(s+=`<div class="cp-error"><span>${f}</span><button class="cp-error-dismiss">&times;</button></div>`),s+=`<div class="cp-char-counter" style="display:none"></div>
      <form class="cp-input-form">
        <input type="text" class="cp-msg-input" placeholder="${m.t("placeholder")}" maxlength="1000">
        <button type="submit">${m.t("send")}</button>
      </form></div>`,s}function De(){T.querySelectorAll(".cp-translate-toggle").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.msgId;g.has(a)?g.delete(a):g.add(a),ne(),ee()})})}function z(){const s=T.querySelector(".cp-close");s&&s.addEventListener("click",he);const a=T.querySelector(".cp-lang-select");a&&a.addEventListener("change",re=>{E(re.target.value);const Z=N.getSession();Z!=null&&Z.conversationId&&je(Z.conversationId),Q()});const P=T.querySelector(".cp-new-chat-btn");P&&P.addEventListener("click",pe);const U=T.querySelector(".cp-name-form form");U&&U.addEventListener("submit",te);const q=T.querySelector(".cp-input-form");q&&q.addEventListener("submit",ze);const j=T.querySelector(".cp-msg-input");j&&(j.addEventListener("input",Ve),j.focus());const B=T.querySelector(".cp-error-dismiss");B&&B.addEventListener("click",Pe),De(),ee()}function qe(s){const a=document.createElement("div");return a.textContent=s,a.innerHTML}return{init:ye,open(){_||he()},close(){_&&he()},setAdminOnline(s){Le(s)},startPresencePolling:Xe,destroy(){window.removeEventListener("pagehide",we),we(),le(),clearTimeout(C),de(),Ae(),H.disconnect(),S&&S.parentNode&&S.parentNode.removeChild(S)},setTheme(s){s==="dark"?S.classList.add("dark"):S.classList.remove("dark")},applySettings(s){if(!(s!=null&&s.widget))return;const a=s.widget;a.theme&&(a.theme==="dark"?S.classList.add("dark"):S.classList.remove("dark")),a.position&&(a.position==="bottom-left"?D.classList.add("left"):D.classList.remove("left")),a.greeting&&(x=a.greeting)}}}let ie=null;const ht={init(N={}){if(ie)return console.warn("ChatPilot: Widget already initialized"),ie;const{siteKey:H,apiUrl:m,wsKey:I,wsPort:_,language:w,position:c,theme:v,forceTLS:p}=N;if(!H||!m)return console.error("ChatPilot: siteKey and apiUrl are required"),null;const O=ce(m,H),C=jt(w),f=Ut({apiUrl:m,wsKey:I||"chatpilot-reverb-key",wsPort:_,forceTLS:p??m.startsWith("https")}),y=qt({api:O,ws:f,i18n:C,position:c||"bottom-right"});return v==="dark"?(y.init(),y.setTheme("dark")):y.init(),O.getConfig().then(d=>{const x=d.data||d;y.setAdminOnline(!!x.admin_online),y.applySettings(x.settings),x.site_id&&(f.subscribeSite(x.site_id),y.startPresencePolling())}).catch(()=>{}),f.connect(),ie=y,y},destroy(){ie&&(ie.destroy(),ie=null)},open(){ie&&ie.open()},close(){ie&&ie.close()}};return typeof window<"u"&&(window.ChatPilotWidget=ht),ht}));(function(){if(typeof window>"u")return;var J=document.currentScript||document.querySelector("script[data-site-key]");if(!J)return;var ce=J.getAttribute("data-site-key"),Ne=J.getAttribute("data-api");if(!ce||!Ne)return;function be(){window.ChatPilotWidget.init({siteKey:ce,apiUrl:Ne,language:J.getAttribute("data-language")||void 0,position:J.getAttribute("data-position")||void 0,theme:J.getAttribute("data-theme")||void 0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",be):be()})();
