(function(G,ce){typeof exports=="object"&&typeof module<"u"?module.exports=ce():typeof define=="function"&&define.amd?define(ce):(G=typeof globalThis<"u"?globalThis:G||self,G.ChatPilotWidget=ce())})(this,(function(){"use strict";const G="chatpilot_session";function ce(P,$){const h=P.replace(/\/$/,"");function I(){try{const w=localStorage.getItem(G);return w?JSON.parse(w):null}catch{return null}}function T(w){localStorage.setItem(G,JSON.stringify(w))}function x(){localStorage.removeItem(G)}async function c(w,g,k=null,C={}){const m=I(),b={"Content-Type":"application/json",Accept:"application/json","X-Site-Key":$};m!=null&&m.visitorToken&&(b["X-Visitor-Token"]=m.visitorToken);let v;try{const S={method:w,headers:b,body:k?JSON.stringify(k):null,...C};w==="GET"&&g==="/v1/site/config"&&(S.cache="no-store"),v=await fetch(`${h}/api${g}`,S)}catch{const S=new Error("SERVICE_UNAVAILABLE");throw S.code="SERVICE_UNAVAILABLE",S}if(v.status===429){const S=await v.json().catch(()=>({})),d=new Error("Rate limited");throw d.retryAfter=S.retry_after||3,d.code="RATE_LIMITED",d}if(v.status===401){x();const S=await v.json().catch(()=>({})),d=new Error(S.message||"Unauthorized");throw d.status=401,d.code="UNAUTHORIZED",d}if(!v.ok){const S=await v.json().catch(()=>({})),d=new Error(S.message||`HTTP ${v.status}`);throw d.status=v.status,d}return v.json()}return{getSession:I,saveSession:T,clearSession:x,async getConfig(){return c("GET","/v1/site/config")},async createConversation(w,g={}){var m,b;const k=await c("POST","/v1/conversations",{visitor_name:w,metadata:g}),C={conversationId:((m=k.data)==null?void 0:m.id)||k.id,visitorToken:((b=k.data)==null?void 0:b.visitor_token)||k.visitor_token,visitorName:w};return T(C),C},async getMessages(w,g=null,k=null){const C=new URLSearchParams;g&&C.set("after",g),k&&C.set("language",k);const m=C.toString()?`?${C.toString()}`:"";return c("GET",`/v1/conversations/${w}/messages${m}`)},async sendMessage(w,g,k=null){const C={text:g};return k&&(C.language=k),c("POST",`/v1/conversations/${w}/messages`,C)},async endConversation(w){return c("POST",`/v1/conversations/${w}/end`)},async rateConversation(w,g){return c("POST",`/v1/conversations/${w}/rating`,{rating:g})},async authorizeChannel(w,g,k){return c("POST",`/v1/conversations/${w}/broadcasting/auth`,{socket_id:g,channel_name:k})},async sendHeartbeat(w){return c("POST",`/v1/conversations/${w}/heartbeat`)},async sendOffline(w){return c("POST",`/v1/conversations/${w}/offline`,null,{keepalive:!0})}}}function Re(P){return P&&P.__esModule&&Object.prototype.hasOwnProperty.call(P,"default")?P.default:P}var fe={exports:{}};/*!
 * Pusher JavaScript Library v8.4.0
 * https://pusher.com/
 *
 * Copyright 2020, Pusher
 * Released under the MIT licence.
 */var bt;function jt(){return bt||(bt=1,(function(P,$){(function(I,T){P.exports=T()})(window,function(){return(function(h){var I={};function T(x){if(I[x])return I[x].exports;var c=I[x]={i:x,l:!1,exports:{}};return h[x].call(c.exports,c,c.exports,T),c.l=!0,c.exports}return T.m=h,T.c=I,T.d=function(x,c,w){T.o(x,c)||Object.defineProperty(x,c,{enumerable:!0,get:w})},T.r=function(x){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(x,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(x,"__esModule",{value:!0})},T.t=function(x,c){if(c&1&&(x=T(x)),c&8||c&4&&typeof x=="object"&&x&&x.__esModule)return x;var w=Object.create(null);if(T.r(w),Object.defineProperty(w,"default",{enumerable:!0,value:x}),c&2&&typeof x!="string")for(var g in x)T.d(w,g,(function(k){return x[k]}).bind(null,g));return w},T.n=function(x){var c=x&&x.__esModule?function(){return x.default}:function(){return x};return T.d(c,"a",c),c},T.o=function(x,c){return Object.prototype.hasOwnProperty.call(x,c)},T.p="",T(T.s=2)})([(function(h,I,T){var x=this&&this.__extends||(function(){var d=function(l,f){return d=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(L,z){L.__proto__=z}||function(L,z){for(var F in z)z.hasOwnProperty(F)&&(L[F]=z[F])},d(l,f)};return function(l,f){d(l,f);function L(){this.constructor=l}l.prototype=f===null?Object.create(f):(L.prototype=f.prototype,new L)}})();Object.defineProperty(I,"__esModule",{value:!0});var c=256,w=(function(){function d(l){l===void 0&&(l="="),this._paddingCharacter=l}return d.prototype.encodedLength=function(l){return this._paddingCharacter?(l+2)/3*4|0:(l*8+5)/6|0},d.prototype.encode=function(l){for(var f="",L=0;L<l.length-2;L+=3){var z=l[L]<<16|l[L+1]<<8|l[L+2];f+=this._encodeByte(z>>>18&63),f+=this._encodeByte(z>>>12&63),f+=this._encodeByte(z>>>6&63),f+=this._encodeByte(z>>>0&63)}var F=l.length-L;if(F>0){var z=l[L]<<16|(F===2?l[L+1]<<8:0);f+=this._encodeByte(z>>>18&63),f+=this._encodeByte(z>>>12&63),F===2?f+=this._encodeByte(z>>>6&63):f+=this._paddingCharacter||"",f+=this._paddingCharacter||""}return f},d.prototype.maxDecodedLength=function(l){return this._paddingCharacter?l/4*3|0:(l*6+7)/8|0},d.prototype.decodedLength=function(l){return this.maxDecodedLength(l.length-this._getPaddingLength(l))},d.prototype.decode=function(l){if(l.length===0)return new Uint8Array(0);for(var f=this._getPaddingLength(l),L=l.length-f,z=new Uint8Array(this.maxDecodedLength(L)),F=0,B=0,O=0,p=0,H=0,J=0,Q=0;B<L-4;B+=4)p=this._decodeChar(l.charCodeAt(B+0)),H=this._decodeChar(l.charCodeAt(B+1)),J=this._decodeChar(l.charCodeAt(B+2)),Q=this._decodeChar(l.charCodeAt(B+3)),z[F++]=p<<2|H>>>4,z[F++]=H<<4|J>>>2,z[F++]=J<<6|Q,O|=p&c,O|=H&c,O|=J&c,O|=Q&c;if(B<L-1&&(p=this._decodeChar(l.charCodeAt(B)),H=this._decodeChar(l.charCodeAt(B+1)),z[F++]=p<<2|H>>>4,O|=p&c,O|=H&c),B<L-2&&(J=this._decodeChar(l.charCodeAt(B+2)),z[F++]=H<<4|J>>>2,O|=J&c),B<L-3&&(Q=this._decodeChar(l.charCodeAt(B+3)),z[F++]=J<<6|Q,O|=Q&c),O!==0)throw new Error("Base64Coder: incorrect characters for decoding");return z},d.prototype._encodeByte=function(l){var f=l;return f+=65,f+=25-l>>>8&6,f+=51-l>>>8&-75,f+=61-l>>>8&-15,f+=62-l>>>8&3,String.fromCharCode(f)},d.prototype._decodeChar=function(l){var f=c;return f+=(42-l&l-44)>>>8&-c+l-43+62,f+=(46-l&l-48)>>>8&-c+l-47+63,f+=(47-l&l-58)>>>8&-c+l-48+52,f+=(64-l&l-91)>>>8&-c+l-65+0,f+=(96-l&l-123)>>>8&-c+l-97+26,f},d.prototype._getPaddingLength=function(l){var f=0;if(this._paddingCharacter){for(var L=l.length-1;L>=0&&l[L]===this._paddingCharacter;L--)f++;if(l.length<4||f>2)throw new Error("Base64Coder: incorrect padding")}return f},d})();I.Coder=w;var g=new w;function k(d){return g.encode(d)}I.encode=k;function C(d){return g.decode(d)}I.decode=C;var m=(function(d){x(l,d);function l(){return d!==null&&d.apply(this,arguments)||this}return l.prototype._encodeByte=function(f){var L=f;return L+=65,L+=25-f>>>8&6,L+=51-f>>>8&-75,L+=61-f>>>8&-13,L+=62-f>>>8&49,String.fromCharCode(L)},l.prototype._decodeChar=function(f){var L=c;return L+=(44-f&f-46)>>>8&-c+f-45+62,L+=(94-f&f-96)>>>8&-c+f-95+63,L+=(47-f&f-58)>>>8&-c+f-48+52,L+=(64-f&f-91)>>>8&-c+f-65+0,L+=(96-f&f-123)>>>8&-c+f-97+26,L},l})(w);I.URLSafeCoder=m;var b=new m;function v(d){return b.encode(d)}I.encodeURLSafe=v;function S(d){return b.decode(d)}I.decodeURLSafe=S,I.encodedLength=function(d){return g.encodedLength(d)},I.maxDecodedLength=function(d){return g.maxDecodedLength(d)},I.decodedLength=function(d){return g.decodedLength(d)}}),(function(h,I,T){Object.defineProperty(I,"__esModule",{value:!0});var x="utf8: invalid string",c="utf8: invalid source encoding";function w(C){for(var m=new Uint8Array(g(C)),b=0,v=0;v<C.length;v++){var S=C.charCodeAt(v);S<128?m[b++]=S:S<2048?(m[b++]=192|S>>6,m[b++]=128|S&63):S<55296?(m[b++]=224|S>>12,m[b++]=128|S>>6&63,m[b++]=128|S&63):(v++,S=(S&1023)<<10,S|=C.charCodeAt(v)&1023,S+=65536,m[b++]=240|S>>18,m[b++]=128|S>>12&63,m[b++]=128|S>>6&63,m[b++]=128|S&63)}return m}I.encode=w;function g(C){for(var m=0,b=0;b<C.length;b++){var v=C.charCodeAt(b);if(v<128)m+=1;else if(v<2048)m+=2;else if(v<55296)m+=3;else if(v<=57343){if(b>=C.length-1)throw new Error(x);b++,m+=4}else throw new Error(x)}return m}I.encodedLength=g;function k(C){for(var m=[],b=0;b<C.length;b++){var v=C[b];if(v&128){var S=void 0;if(v<224){if(b>=C.length)throw new Error(c);var d=C[++b];if((d&192)!==128)throw new Error(c);v=(v&31)<<6|d&63,S=128}else if(v<240){if(b>=C.length-1)throw new Error(c);var d=C[++b],l=C[++b];if((d&192)!==128||(l&192)!==128)throw new Error(c);v=(v&15)<<12|(d&63)<<6|l&63,S=2048}else if(v<248){if(b>=C.length-2)throw new Error(c);var d=C[++b],l=C[++b],f=C[++b];if((d&192)!==128||(l&192)!==128||(f&192)!==128)throw new Error(c);v=(v&15)<<18|(d&63)<<12|(l&63)<<6|f&63,S=65536}else throw new Error(c);if(v<S||v>=55296&&v<=57343)throw new Error(c);if(v>=65536){if(v>1114111)throw new Error(c);v-=65536,m.push(String.fromCharCode(55296|v>>10)),v=56320|v&1023}}m.push(String.fromCharCode(v))}return m.join("")}I.decode=k}),(function(h,I,T){h.exports=T(3).default}),(function(h,I,T){T.r(I);class x{constructor(e,t){this.lastId=0,this.prefix=e,this.name=t}create(e){this.lastId++;var t=this.lastId,r=this.prefix+t,i=this.name+"["+t+"]",a=!1,u=function(){a||(e.apply(null,arguments),a=!0)};return this[t]=u,{number:t,id:r,name:i,callback:u}}remove(e){delete this[e.number]}}var c=new x("_pusher_script_","Pusher.ScriptReceivers"),w={VERSION:"8.4.0",PROTOCOL:7,wsPort:80,wssPort:443,wsPath:"",httpHost:"sockjs.pusher.com",httpPort:80,httpsPort:443,httpPath:"/pusher",stats_host:"stats.pusher.com",authEndpoint:"/pusher/auth",authTransport:"ajax",activityTimeout:12e4,pongTimeout:3e4,unavailableTimeout:1e4,userAuthentication:{endpoint:"/pusher/user-auth",transport:"ajax"},channelAuthorization:{endpoint:"/pusher/auth",transport:"ajax"},cdn_http:"http://js.pusher.com",cdn_https:"https://js.pusher.com",dependency_suffix:""},g=w;class k{constructor(e){this.options=e,this.receivers=e.receivers||c,this.loading={}}load(e,t,r){var i=this;if(i.loading[e]&&i.loading[e].length>0)i.loading[e].push(r);else{i.loading[e]=[r];var a=A.createScriptRequest(i.getPath(e,t)),u=i.receivers.create(function(y){if(i.receivers.remove(u),i.loading[e]){var E=i.loading[e];delete i.loading[e];for(var M=function(V){V||a.cleanup()},U=0;U<E.length;U++)E[U](y,M)}});a.send(u)}}getRoot(e){var t,r=A.getDocument().location.protocol;return e&&e.useTLS||r==="https:"?t=this.options.cdn_https:t=this.options.cdn_http,t.replace(/\/*$/,"")+"/"+this.options.version}getPath(e,t){return this.getRoot(t)+"/"+e+this.options.suffix+".js"}}var C=new x("_pusher_dependencies","Pusher.DependenciesReceivers"),m=new k({cdn_http:g.cdn_http,cdn_https:g.cdn_https,version:g.VERSION,suffix:g.dependency_suffix,receivers:C});const b={baseUrl:"https://pusher.com",urls:{authenticationEndpoint:{path:"/docs/channels/server_api/authenticating_users"},authorizationEndpoint:{path:"/docs/channels/server_api/authorizing-users/"},javascriptQuickStart:{path:"/docs/javascript_quick_start"},triggeringClientEvents:{path:"/docs/client_api_guide/client_events#trigger-events"},encryptedChannelSupport:{fullUrl:"https://github.com/pusher/pusher-js/tree/cc491015371a4bde5743d1c87a0fbac0feb53195#encrypted-channel-support"}}};var S={buildLogSuffix:function(n){const e="See:",t=b.urls[n];if(!t)return"";let r;return t.fullUrl?r=t.fullUrl:t.path&&(r=b.baseUrl+t.path),r?`${e} ${r}`:""}},d;(function(n){n.UserAuthentication="user-authentication",n.ChannelAuthorization="channel-authorization"})(d||(d={}));class l extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class f extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class L extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class z extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class F extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class B extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class O extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class p extends Error{constructor(e){super(e),Object.setPrototypeOf(this,new.target.prototype)}}class H extends Error{constructor(e,t){super(t),this.status=e,Object.setPrototypeOf(this,new.target.prototype)}}var Q=function(n,e,t,r,i){const a=A.createXHR();a.open("POST",t.endpoint,!0),a.setRequestHeader("Content-Type","application/x-www-form-urlencoded");for(var u in t.headers)a.setRequestHeader(u,t.headers[u]);if(t.headersProvider!=null){let y=t.headersProvider();for(var u in y)a.setRequestHeader(u,y[u])}return a.onreadystatechange=function(){if(a.readyState===4)if(a.status===200){let y,E=!1;try{y=JSON.parse(a.responseText),E=!0}catch{i(new H(200,`JSON returned from ${r.toString()} endpoint was invalid, yet status code was 200. Data was: ${a.responseText}`),null)}E&&i(null,y)}else{let y="";switch(r){case d.UserAuthentication:y=S.buildLogSuffix("authenticationEndpoint");break;case d.ChannelAuthorization:y=`Clients must be authorized to join private or presence channels. ${S.buildLogSuffix("authorizationEndpoint")}`;break}i(new H(a.status,`Unable to retrieve auth string from ${r.toString()} endpoint - received status: ${a.status} from ${t.endpoint}. ${y}`),null)}},a.send(e),a};function _e(n){return Te(et(n))}var re=String.fromCharCode,le="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ze=function(n){var e=n.charCodeAt(0);return e<128?n:e<2048?re(192|e>>>6)+re(128|e&63):re(224|e>>>12&15)+re(128|e>>>6&63)+re(128|e&63)},et=function(n){return n.replace(/[^\x00-\x7F]/g,Ze)},me=function(n){var e=[0,2,1][n.length%3],t=n.charCodeAt(0)<<16|(n.length>1?n.charCodeAt(1):0)<<8|(n.length>2?n.charCodeAt(2):0),r=[le.charAt(t>>>18),le.charAt(t>>>12&63),e>=2?"=":le.charAt(t>>>6&63),e>=1?"=":le.charAt(t&63)];return r.join("")},Te=window.btoa||function(n){return n.replace(/[\s\S]{1,3}/g,me)};class ve{constructor(e,t,r,i){this.clear=t,this.timer=e(()=>{this.timer&&(this.timer=i(this.timer))},r)}isRunning(){return this.timer!==null}ensureAborted(){this.timer&&(this.clear(this.timer),this.timer=null)}}var Ne=ve;function Me(n){window.clearTimeout(n)}function ze(n){window.clearInterval(n)}class K extends Ne{constructor(e,t){super(setTimeout,Me,e,function(r){return t(),null})}}class be extends Ne{constructor(e,t){super(setInterval,ze,e,function(r){return t(),r})}}var ke={now(){return Date.now?Date.now():new Date().valueOf()},defer(n){return new K(0,n)},method(n,...e){var t=Array.prototype.slice.call(arguments,1);return function(r){return r[n].apply(r,t.concat(arguments))}}},X=ke;function W(n,...e){for(var t=0;t<e.length;t++){var r=e[t];for(var i in r)r[i]&&r[i].constructor&&r[i].constructor===Object?n[i]=W(n[i]||{},r[i]):n[i]=r[i]}return n}function ye(){for(var n=["Pusher"],e=0;e<arguments.length;e++)typeof arguments[e]=="string"?n.push(arguments[e]):n.push(se(arguments[e]));return n.join(" : ")}function Ue(n,e){var t=Array.prototype.indexOf;if(n===null)return-1;if(t&&n.indexOf===t)return n.indexOf(e);for(var r=0,i=n.length;r<i;r++)if(n[r]===e)return r;return-1}function ee(n,e){for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(n[t],t,n)}function Z(n){var e=[];return ee(n,function(t,r){e.push(r)}),e}function we(n){var e=[];return ee(n,function(t){e.push(t)}),e}function ue(n,e,t){for(var r=0;r<n.length;r++)e.call(t||window,n[r],r,n)}function je(n,e){for(var t=[],r=0;r<n.length;r++)t.push(e(n[r],r,n,t));return t}function tt(n,e){var t={};return ee(n,function(r,i){t[i]=e(r)}),t}function He(n,e){e=e||function(i){return!!i};for(var t=[],r=0;r<n.length;r++)e(n[r],r,n,t)&&t.push(n[r]);return t}function Ce(n,e){var t={};return ee(n,function(r,i){(e&&e(r,i,n,t)||r)&&(t[i]=r)}),t}function nt(n){var e=[];return ee(n,function(t,r){e.push([r,t])}),e}function qe(n,e){for(var t=0;t<n.length;t++)if(e(n[t],t,n))return!0;return!1}function De(n,e){for(var t=0;t<n.length;t++)if(!e(n[t],t,n))return!1;return!0}function $e(n){return tt(n,function(e){return typeof e=="object"&&(e=se(e)),encodeURIComponent(_e(e.toString()))})}function ie(n){var e=Ce(n,function(r){return r!==void 0}),t=je(nt($e(e)),X.method("join","=")).join("&");return t}function Be(n){var e=[],t=[];return(function r(i,a){var u,y,E;switch(typeof i){case"object":if(!i)return null;for(u=0;u<e.length;u+=1)if(e[u]===i)return{$ref:t[u]};if(e.push(i),t.push(a),Object.prototype.toString.apply(i)==="[object Array]")for(E=[],u=0;u<i.length;u+=1)E[u]=r(i[u],a+"["+u+"]");else{E={};for(y in i)Object.prototype.hasOwnProperty.call(i,y)&&(E[y]=r(i[y],a+"["+JSON.stringify(y)+"]"))}return E;case"number":case"string":case"boolean":return i}})(n,"$")}function se(n){try{return JSON.stringify(n)}catch{return JSON.stringify(Be(n))}}class Le{constructor(){this.globalLog=e=>{window.console&&window.console.log&&window.console.log(e)}}debug(...e){this.log(this.globalLog,e)}warn(...e){this.log(this.globalLogWarn,e)}error(...e){this.log(this.globalLogError,e)}globalLogWarn(e){window.console&&window.console.warn?window.console.warn(e):this.globalLog(e)}globalLogError(e){window.console&&window.console.error?window.console.error(e):this.globalLogWarn(e)}log(e,...t){var r=ye.apply(this,arguments);gt.log?gt.log(r):gt.logToConsole&&e.bind(this)(r)}}var N=new Le,rt=function(n,e,t,r,i){(t.headers!==void 0||t.headersProvider!=null)&&N.warn(`To send headers with the ${r.toString()} request, you must use AJAX, rather than JSONP.`);var a=n.nextAuthCallbackID.toString();n.nextAuthCallbackID++;var u=n.getDocument(),y=u.createElement("script");n.auth_callbacks[a]=function(U){i(null,U)};var E="Pusher.auth_callbacks['"+a+"']";y.src=t.endpoint+"?callback="+encodeURIComponent(E)+"&"+e;var M=u.getElementsByTagName("head")[0]||u.documentElement;M.insertBefore(y,M.firstChild)},it=rt;class st{constructor(e){this.src=e}send(e){var t=this,r="Error loading "+t.src;t.script=document.createElement("script"),t.script.id=e.id,t.script.src=t.src,t.script.type="text/javascript",t.script.charset="UTF-8",t.script.addEventListener?(t.script.onerror=function(){e.callback(r)},t.script.onload=function(){e.callback(null)}):t.script.onreadystatechange=function(){(t.script.readyState==="loaded"||t.script.readyState==="complete")&&e.callback(null)},t.script.async===void 0&&document.attachEvent&&/opera/i.test(navigator.userAgent)?(t.errorScript=document.createElement("script"),t.errorScript.id=e.id+"_error",t.errorScript.text=e.name+"('"+r+"');",t.script.async=t.errorScript.async=!1):t.script.async=!0;var i=document.getElementsByTagName("head")[0];i.insertBefore(t.script,i.firstChild),t.errorScript&&i.insertBefore(t.errorScript,t.script.nextSibling)}cleanup(){this.script&&(this.script.onload=this.script.onerror=null,this.script.onreadystatechange=null),this.script&&this.script.parentNode&&this.script.parentNode.removeChild(this.script),this.errorScript&&this.errorScript.parentNode&&this.errorScript.parentNode.removeChild(this.errorScript),this.script=null,this.errorScript=null}}class Fe{constructor(e,t){this.url=e,this.data=t}send(e){if(!this.request){var t=ie(this.data),r=this.url+"/"+e.number+"?"+t;this.request=A.createScriptRequest(r),this.request.send(e)}}cleanup(){this.request&&this.request.cleanup()}}var Ve=function(n,e){return function(t,r){var i="http"+(e?"s":"")+"://",a=i+(n.host||n.options.host)+n.options.path,u=A.createJSONPRequest(a,t),y=A.ScriptReceivers.create(function(E,M){c.remove(y),u.cleanup(),M&&M.host&&(n.host=M.host),r&&r(E,M)});u.send(y)}},Ee={name:"jsonp",getAgent:Ve},We=Ee;function Ae(n,e,t){var r=n+(e.useTLS?"s":""),i=e.useTLS?e.hostTLS:e.hostNonTLS;return r+"://"+i+t}function xe(n,e){var t="/app/"+n,r="?protocol="+g.PROTOCOL+"&client=js&version="+g.VERSION+(e?"&"+e:"");return t+r}var Je={getInitial:function(n,e){var t=(e.httpPath||"")+xe(n,"flash=false");return Ae("ws",e,t)}},s={getInitial:function(n,e){var t=(e.httpPath||"/pusher")+xe(n);return Ae("http",e,t)}},o={getInitial:function(n,e){return Ae("http",e,e.httpPath||"/pusher")},getPath:function(n,e){return xe(n)}};class _{constructor(){this._callbacks={}}get(e){return this._callbacks[j(e)]}add(e,t,r){var i=j(e);this._callbacks[i]=this._callbacks[i]||[],this._callbacks[i].push({fn:t,context:r})}remove(e,t,r){if(!e&&!t&&!r){this._callbacks={};return}var i=e?[j(e)]:Z(this._callbacks);t||r?this.removeCallback(i,t,r):this.removeAllCallbacks(i)}removeCallback(e,t,r){ue(e,function(i){this._callbacks[i]=He(this._callbacks[i]||[],function(a){return t&&t!==a.fn||r&&r!==a.context}),this._callbacks[i].length===0&&delete this._callbacks[i]},this)}removeAllCallbacks(e){ue(e,function(t){delete this._callbacks[t]},this)}}function j(n){return"_"+n}class R{constructor(e){this.callbacks=new _,this.global_callbacks=[],this.failThrough=e}bind(e,t,r){return this.callbacks.add(e,t,r),this}bind_global(e){return this.global_callbacks.push(e),this}unbind(e,t,r){return this.callbacks.remove(e,t,r),this}unbind_global(e){return e?(this.global_callbacks=He(this.global_callbacks||[],t=>t!==e),this):(this.global_callbacks=[],this)}unbind_all(){return this.unbind(),this.unbind_global(),this}emit(e,t,r){for(var i=0;i<this.global_callbacks.length;i++)this.global_callbacks[i](e,t);var a=this.callbacks.get(e),u=[];if(r?u.push(t,r):t&&u.push(t),a&&a.length>0)for(var i=0;i<a.length;i++)a[i].fn.apply(a[i].context||window,u);else this.failThrough&&this.failThrough(e,t);return this}}class D extends R{constructor(e,t,r,i,a){super(),this.initialize=A.transportConnectionInitializer,this.hooks=e,this.name=t,this.priority=r,this.key=i,this.options=a,this.state="new",this.timeline=a.timeline,this.activityTimeout=a.activityTimeout,this.id=this.timeline.generateUniqueID()}handlesActivityChecks(){return!!this.hooks.handlesActivityChecks}supportsPing(){return!!this.hooks.supportsPing}connect(){if(this.socket||this.state!=="initialized")return!1;var e=this.hooks.urls.getInitial(this.key,this.options);try{this.socket=this.hooks.getSocket(e,this.options)}catch(t){return X.defer(()=>{this.onError(t),this.changeState("closed")}),!1}return this.bindListeners(),N.debug("Connecting",{transport:this.name,url:e}),this.changeState("connecting"),!0}close(){return this.socket?(this.socket.close(),!0):!1}send(e){return this.state==="open"?(X.defer(()=>{this.socket&&this.socket.send(e)}),!0):!1}ping(){this.state==="open"&&this.supportsPing()&&this.socket.ping()}onOpen(){this.hooks.beforeOpen&&this.hooks.beforeOpen(this.socket,this.hooks.urls.getPath(this.key,this.options)),this.changeState("open"),this.socket.onopen=void 0}onError(e){this.emit("error",{type:"WebSocketError",error:e}),this.timeline.error(this.buildTimelineMessage({error:e.toString()}))}onClose(e){e?this.changeState("closed",{code:e.code,reason:e.reason,wasClean:e.wasClean}):this.changeState("closed"),this.unbindListeners(),this.socket=void 0}onMessage(e){this.emit("message",e)}onActivity(){this.emit("activity")}bindListeners(){this.socket.onopen=()=>{this.onOpen()},this.socket.onerror=e=>{this.onError(e)},this.socket.onclose=e=>{this.onClose(e)},this.socket.onmessage=e=>{this.onMessage(e)},this.supportsPing()&&(this.socket.onactivity=()=>{this.onActivity()})}unbindListeners(){this.socket&&(this.socket.onopen=void 0,this.socket.onerror=void 0,this.socket.onclose=void 0,this.socket.onmessage=void 0,this.supportsPing()&&(this.socket.onactivity=void 0))}changeState(e,t){this.state=e,this.timeline.info(this.buildTimelineMessage({state:e,params:t})),this.emit(e,t)}buildTimelineMessage(e){return W({cid:this.id},e)}}class q{constructor(e){this.hooks=e}isSupported(e){return this.hooks.isSupported(e)}createConnection(e,t,r,i){return new D(this.hooks,e,t,r,i)}}var te=new q({urls:Je,handlesActivityChecks:!1,supportsPing:!1,isInitialized:function(){return!!A.getWebSocketAPI()},isSupported:function(){return!!A.getWebSocketAPI()},getSocket:function(n){return A.createWebSocket(n)}}),ot={urls:s,handlesActivityChecks:!1,supportsPing:!0,isInitialized:function(){return!0}},oe=W({getSocket:function(n){return A.HTTPFactory.createStreamingSocket(n)}},ot),Pe=W({getSocket:function(n){return A.HTTPFactory.createPollingSocket(n)}},ot),Xe={isSupported:function(){return A.isXHRSupported()}},at=new q(W({},oe,Xe)),Jt=new q(W({},Pe,Xe)),Xt={ws:te,xhr_streaming:at,xhr_polling:Jt},Ye=Xt,Yt=new q({file:"sockjs",urls:o,handlesActivityChecks:!0,supportsPing:!1,isSupported:function(){return!0},isInitialized:function(){return window.SockJS!==void 0},getSocket:function(n,e){return new window.SockJS(n,null,{js_path:m.getPath("sockjs",{useTLS:e.useTLS}),ignore_null_origin:e.ignoreNullOrigin})},beforeOpen:function(n,e){n.send(JSON.stringify({path:e}))}}),xt={isSupported:function(n){var e=A.isXDRSupported(n.useTLS);return e}},Gt=new q(W({},oe,xt)),Qt=new q(W({},Pe,xt));Ye.xdr_streaming=Gt,Ye.xdr_polling=Qt,Ye.sockjs=Yt;var Kt=Ye;class Zt extends R{constructor(){super();var e=this;window.addEventListener!==void 0&&(window.addEventListener("online",function(){e.emit("online")},!1),window.addEventListener("offline",function(){e.emit("offline")},!1))}isOnline(){return window.navigator.onLine===void 0?!0:window.navigator.onLine}}var en=new Zt;class tn{constructor(e,t,r){this.manager=e,this.transport=t,this.minPingDelay=r.minPingDelay,this.maxPingDelay=r.maxPingDelay,this.pingDelay=void 0}createConnection(e,t,r,i){i=W({},i,{activityTimeout:this.pingDelay});var a=this.transport.createConnection(e,t,r,i),u=null,y=function(){a.unbind("open",y),a.bind("closed",E),u=X.now()},E=M=>{if(a.unbind("closed",E),M.code===1002||M.code===1003)this.manager.reportDeath();else if(!M.wasClean&&u){var U=X.now()-u;U<2*this.maxPingDelay&&(this.manager.reportDeath(),this.pingDelay=Math.max(U/2,this.minPingDelay))}};return a.bind("open",y),a}isSupported(e){return this.manager.isAlive()&&this.transport.isSupported(e)}}const St={decodeMessage:function(n){try{var e=JSON.parse(n.data),t=e.data;if(typeof t=="string")try{t=JSON.parse(e.data)}catch{}var r={event:e.event,channel:e.channel,data:t};return e.user_id&&(r.user_id=e.user_id),r}catch(i){throw{type:"MessageParseError",error:i,data:n.data}}},encodeMessage:function(n){return JSON.stringify(n)},processHandshake:function(n){var e=St.decodeMessage(n);if(e.event==="pusher:connection_established"){if(!e.data.activity_timeout)throw"No activity timeout specified in handshake";return{action:"connected",id:e.data.socket_id,activityTimeout:e.data.activity_timeout*1e3}}else{if(e.event==="pusher:error")return{action:this.getCloseAction(e.data),error:this.getCloseError(e.data)};throw"Invalid handshake"}},getCloseAction:function(n){return n.code<4e3?n.code>=1002&&n.code<=1004?"backoff":null:n.code===4e3?"tls_only":n.code<4100?"refused":n.code<4200?"backoff":n.code<4300?"retry":"refused"},getCloseError:function(n){return n.code!==1e3&&n.code!==1001?{type:"PusherError",data:{code:n.code,message:n.reason||n.message}}:null}};var de=St;class nn extends R{constructor(e,t){super(),this.id=e,this.transport=t,this.activityTimeout=t.activityTimeout,this.bindListeners()}handlesActivityChecks(){return this.transport.handlesActivityChecks()}send(e){return this.transport.send(e)}send_event(e,t,r){var i={event:e,data:t};return r&&(i.channel=r),N.debug("Event sent",i),this.send(de.encodeMessage(i))}ping(){this.transport.supportsPing()?this.transport.ping():this.send_event("pusher:ping",{})}close(){this.transport.close()}bindListeners(){var e={message:r=>{var i;try{i=de.decodeMessage(r)}catch(a){this.emit("error",{type:"MessageParseError",error:a,data:r.data})}if(i!==void 0){switch(N.debug("Event recd",i),i.event){case"pusher:error":this.emit("error",{type:"PusherError",data:i.data});break;case"pusher:ping":this.emit("ping");break;case"pusher:pong":this.emit("pong");break}this.emit("message",i)}},activity:()=>{this.emit("activity")},error:r=>{this.emit("error",r)},closed:r=>{t(),r&&r.code&&this.handleCloseEvent(r),this.transport=null,this.emit("closed")}},t=()=>{ee(e,(r,i)=>{this.transport.unbind(i,r)})};ee(e,(r,i)=>{this.transport.bind(i,r)})}handleCloseEvent(e){var t=de.getCloseAction(e),r=de.getCloseError(e);r&&this.emit("error",r),t&&this.emit(t,{action:t,error:r})}}class rn{constructor(e,t){this.transport=e,this.callback=t,this.bindListeners()}close(){this.unbindListeners(),this.transport.close()}bindListeners(){this.onMessage=e=>{this.unbindListeners();var t;try{t=de.processHandshake(e)}catch(r){this.finish("error",{error:r}),this.transport.close();return}t.action==="connected"?this.finish("connected",{connection:new nn(t.id,this.transport),activityTimeout:t.activityTimeout}):(this.finish(t.action,{error:t.error}),this.transport.close())},this.onClosed=e=>{this.unbindListeners();var t=de.getCloseAction(e)||"backoff",r=de.getCloseError(e);this.finish(t,{error:r})},this.transport.bind("message",this.onMessage),this.transport.bind("closed",this.onClosed)}unbindListeners(){this.transport.unbind("message",this.onMessage),this.transport.unbind("closed",this.onClosed)}finish(e,t){this.callback(W({transport:this.transport,action:e},t))}}class sn{constructor(e,t){this.timeline=e,this.options=t||{}}send(e,t){this.timeline.isEmpty()||this.timeline.send(A.TimelineTransport.getAgent(this,e),t)}}class ct extends R{constructor(e,t){super(function(r,i){N.debug("No callbacks on "+e+" for "+r)}),this.name=e,this.pusher=t,this.subscribed=!1,this.subscriptionPending=!1,this.subscriptionCancelled=!1}authorize(e,t){return t(null,{auth:""})}trigger(e,t){if(e.indexOf("client-")!==0)throw new l("Event '"+e+"' does not start with 'client-'");if(!this.subscribed){var r=S.buildLogSuffix("triggeringClientEvents");N.warn(`Client event triggered before channel 'subscription_succeeded' event . ${r}`)}return this.pusher.send_event(e,t,this.name)}disconnect(){this.subscribed=!1,this.subscriptionPending=!1}handleEvent(e){var t=e.event,r=e.data;if(t==="pusher_internal:subscription_succeeded")this.handleSubscriptionSucceededEvent(e);else if(t==="pusher_internal:subscription_count")this.handleSubscriptionCountEvent(e);else if(t.indexOf("pusher_internal:")!==0){var i={};this.emit(t,r,i)}}handleSubscriptionSucceededEvent(e){this.subscriptionPending=!1,this.subscribed=!0,this.subscriptionCancelled?this.pusher.unsubscribe(this.name):this.emit("pusher:subscription_succeeded",e.data)}handleSubscriptionCountEvent(e){e.data.subscription_count&&(this.subscriptionCount=e.data.subscription_count),this.emit("pusher:subscription_count",e.data)}subscribe(){this.subscribed||(this.subscriptionPending=!0,this.subscriptionCancelled=!1,this.authorize(this.pusher.connection.socket_id,(e,t)=>{e?(this.subscriptionPending=!1,N.error(e.toString()),this.emit("pusher:subscription_error",Object.assign({},{type:"AuthError",error:e.message},e instanceof H?{status:e.status}:{}))):this.pusher.send_event("pusher:subscribe",{auth:t.auth,channel_data:t.channel_data,channel:this.name})}))}unsubscribe(){this.subscribed=!1,this.pusher.send_event("pusher:unsubscribe",{channel:this.name})}cancelSubscription(){this.subscriptionCancelled=!0}reinstateSubscription(){this.subscriptionCancelled=!1}}class lt extends ct{authorize(e,t){return this.pusher.config.channelAuthorizer({channelName:this.name,socketId:e},t)}}class on{constructor(){this.reset()}get(e){return Object.prototype.hasOwnProperty.call(this.members,e)?{id:e,info:this.members[e]}:null}each(e){ee(this.members,(t,r)=>{e(this.get(r))})}setMyID(e){this.myID=e}onSubscription(e){this.members=e.presence.hash,this.count=e.presence.count,this.me=this.get(this.myID)}addMember(e){return this.get(e.user_id)===null&&this.count++,this.members[e.user_id]=e.user_info,this.get(e.user_id)}removeMember(e){var t=this.get(e.user_id);return t&&(delete this.members[e.user_id],this.count--),t}reset(){this.members={},this.count=0,this.myID=null,this.me=null}}var an=function(n,e,t,r){function i(a){return a instanceof t?a:new t(function(u){u(a)})}return new(t||(t=Promise))(function(a,u){function y(U){try{M(r.next(U))}catch(V){u(V)}}function E(U){try{M(r.throw(U))}catch(V){u(V)}}function M(U){U.done?a(U.value):i(U.value).then(y,E)}M((r=r.apply(n,e||[])).next())})};class cn extends lt{constructor(e,t){super(e,t),this.members=new on}authorize(e,t){super.authorize(e,(r,i)=>an(this,void 0,void 0,function*(){if(!r)if(i=i,i.channel_data!=null){var a=JSON.parse(i.channel_data);this.members.setMyID(a.user_id)}else if(yield this.pusher.user.signinDonePromise,this.pusher.user.user_data!=null)this.members.setMyID(this.pusher.user.user_data.id);else{let u=S.buildLogSuffix("authorizationEndpoint");N.error(`Invalid auth response for channel '${this.name}', expected 'channel_data' field. ${u}, or the user should be signed in.`),t("Invalid auth response");return}t(r,i)}))}handleEvent(e){var t=e.event;if(t.indexOf("pusher_internal:")===0)this.handleInternalEvent(e);else{var r=e.data,i={};e.user_id&&(i.user_id=e.user_id),this.emit(t,r,i)}}handleInternalEvent(e){var t=e.event,r=e.data;switch(t){case"pusher_internal:subscription_succeeded":this.handleSubscriptionSucceededEvent(e);break;case"pusher_internal:subscription_count":this.handleSubscriptionCountEvent(e);break;case"pusher_internal:member_added":var i=this.members.addMember(r);this.emit("pusher:member_added",i);break;case"pusher_internal:member_removed":var a=this.members.removeMember(r);a&&this.emit("pusher:member_removed",a);break}}handleSubscriptionSucceededEvent(e){this.subscriptionPending=!1,this.subscribed=!0,this.subscriptionCancelled?this.pusher.unsubscribe(this.name):(this.members.onSubscription(e.data),this.emit("pusher:subscription_succeeded",this.members))}disconnect(){this.members.reset(),super.disconnect()}}var ln=T(1),ut=T(0);class un extends lt{constructor(e,t,r){super(e,t),this.key=null,this.nacl=r}authorize(e,t){super.authorize(e,(r,i)=>{if(r){t(r,i);return}let a=i.shared_secret;if(!a){t(new Error(`No shared_secret key in auth payload for encrypted channel: ${this.name}`),null);return}this.key=Object(ut.decode)(a),delete i.shared_secret,t(null,i)})}trigger(e,t){throw new B("Client events are not currently supported for encrypted channels")}handleEvent(e){var t=e.event,r=e.data;if(t.indexOf("pusher_internal:")===0||t.indexOf("pusher:")===0){super.handleEvent(e);return}this.handleEncryptedEvent(t,r)}handleEncryptedEvent(e,t){if(!this.key){N.debug("Received encrypted event before key has been retrieved from the authEndpoint");return}if(!t.ciphertext||!t.nonce){N.error("Unexpected format for encrypted event, expected object with `ciphertext` and `nonce` fields, got: "+t);return}let r=Object(ut.decode)(t.ciphertext);if(r.length<this.nacl.secretbox.overheadLength){N.error(`Expected encrypted event ciphertext length to be ${this.nacl.secretbox.overheadLength}, got: ${r.length}`);return}let i=Object(ut.decode)(t.nonce);if(i.length<this.nacl.secretbox.nonceLength){N.error(`Expected encrypted event nonce length to be ${this.nacl.secretbox.nonceLength}, got: ${i.length}`);return}let a=this.nacl.secretbox.open(r,i,this.key);if(a===null){N.debug("Failed to decrypt an event, probably because it was encrypted with a different key. Fetching a new key from the authEndpoint..."),this.authorize(this.pusher.connection.socket_id,(u,y)=>{if(u){N.error(`Failed to make a request to the authEndpoint: ${y}. Unable to fetch new key, so dropping encrypted event`);return}if(a=this.nacl.secretbox.open(r,i,this.key),a===null){N.error("Failed to decrypt event with new key. Dropping encrypted event");return}this.emit(e,this.getDataToEmit(a))});return}this.emit(e,this.getDataToEmit(a))}getDataToEmit(e){let t=Object(ln.decode)(e);try{return JSON.parse(t)}catch{return t}}}class dn extends R{constructor(e,t){super(),this.state="initialized",this.connection=null,this.key=e,this.options=t,this.timeline=this.options.timeline,this.usingTLS=this.options.useTLS,this.errorCallbacks=this.buildErrorCallbacks(),this.connectionCallbacks=this.buildConnectionCallbacks(this.errorCallbacks),this.handshakeCallbacks=this.buildHandshakeCallbacks(this.errorCallbacks);var r=A.getNetwork();r.bind("online",()=>{this.timeline.info({netinfo:"online"}),(this.state==="connecting"||this.state==="unavailable")&&this.retryIn(0)}),r.bind("offline",()=>{this.timeline.info({netinfo:"offline"}),this.connection&&this.sendActivityCheck()}),this.updateStrategy()}connect(){if(!(this.connection||this.runner)){if(!this.strategy.isSupported()){this.updateState("failed");return}this.updateState("connecting"),this.startConnecting(),this.setUnavailableTimer()}}send(e){return this.connection?this.connection.send(e):!1}send_event(e,t,r){return this.connection?this.connection.send_event(e,t,r):!1}disconnect(){this.disconnectInternally(),this.updateState("disconnected")}isUsingTLS(){return this.usingTLS}startConnecting(){var e=(t,r)=>{t?this.runner=this.strategy.connect(0,e):r.action==="error"?(this.emit("error",{type:"HandshakeError",error:r.error}),this.timeline.error({handshakeError:r.error})):(this.abortConnecting(),this.handshakeCallbacks[r.action](r))};this.runner=this.strategy.connect(0,e)}abortConnecting(){this.runner&&(this.runner.abort(),this.runner=null)}disconnectInternally(){if(this.abortConnecting(),this.clearRetryTimer(),this.clearUnavailableTimer(),this.connection){var e=this.abandonConnection();e.close()}}updateStrategy(){this.strategy=this.options.getStrategy({key:this.key,timeline:this.timeline,useTLS:this.usingTLS})}retryIn(e){this.timeline.info({action:"retry",delay:e}),e>0&&this.emit("connecting_in",Math.round(e/1e3)),this.retryTimer=new K(e||0,()=>{this.disconnectInternally(),this.connect()})}clearRetryTimer(){this.retryTimer&&(this.retryTimer.ensureAborted(),this.retryTimer=null)}setUnavailableTimer(){this.unavailableTimer=new K(this.options.unavailableTimeout,()=>{this.updateState("unavailable")})}clearUnavailableTimer(){this.unavailableTimer&&this.unavailableTimer.ensureAborted()}sendActivityCheck(){this.stopActivityCheck(),this.connection.ping(),this.activityTimer=new K(this.options.pongTimeout,()=>{this.timeline.error({pong_timed_out:this.options.pongTimeout}),this.retryIn(0)})}resetActivityCheck(){this.stopActivityCheck(),this.connection&&!this.connection.handlesActivityChecks()&&(this.activityTimer=new K(this.activityTimeout,()=>{this.sendActivityCheck()}))}stopActivityCheck(){this.activityTimer&&this.activityTimer.ensureAborted()}buildConnectionCallbacks(e){return W({},e,{message:t=>{this.resetActivityCheck(),this.emit("message",t)},ping:()=>{this.send_event("pusher:pong",{})},activity:()=>{this.resetActivityCheck()},error:t=>{this.emit("error",t)},closed:()=>{this.abandonConnection(),this.shouldRetry()&&this.retryIn(1e3)}})}buildHandshakeCallbacks(e){return W({},e,{connected:t=>{this.activityTimeout=Math.min(this.options.activityTimeout,t.activityTimeout,t.connection.activityTimeout||1/0),this.clearUnavailableTimer(),this.setConnection(t.connection),this.socket_id=this.connection.id,this.updateState("connected",{socket_id:this.socket_id})}})}buildErrorCallbacks(){let e=t=>r=>{r.error&&this.emit("error",{type:"WebSocketError",error:r.error}),t(r)};return{tls_only:e(()=>{this.usingTLS=!0,this.updateStrategy(),this.retryIn(0)}),refused:e(()=>{this.disconnect()}),backoff:e(()=>{this.retryIn(1e3)}),retry:e(()=>{this.retryIn(0)})}}setConnection(e){this.connection=e;for(var t in this.connectionCallbacks)this.connection.bind(t,this.connectionCallbacks[t]);this.resetActivityCheck()}abandonConnection(){if(this.connection){this.stopActivityCheck();for(var e in this.connectionCallbacks)this.connection.unbind(e,this.connectionCallbacks[e]);var t=this.connection;return this.connection=null,t}}updateState(e,t){var r=this.state;if(this.state=e,r!==e){var i=e;i==="connected"&&(i+=" with new socket ID "+t.socket_id),N.debug("State changed",r+" -> "+i),this.timeline.info({state:e,params:t}),this.emit("state_change",{previous:r,current:e}),this.emit(e,t)}}shouldRetry(){return this.state==="connecting"||this.state==="connected"}}class hn{constructor(){this.channels={}}add(e,t){return this.channels[e]||(this.channels[e]=pn(e,t)),this.channels[e]}all(){return we(this.channels)}find(e){return this.channels[e]}remove(e){var t=this.channels[e];return delete this.channels[e],t}disconnect(){ee(this.channels,function(e){e.disconnect()})}}function pn(n,e){if(n.indexOf("private-encrypted-")===0){if(e.config.nacl)return ae.createEncryptedChannel(n,e,e.config.nacl);let t="Tried to subscribe to a private-encrypted- channel but no nacl implementation available",r=S.buildLogSuffix("encryptedChannelSupport");throw new B(`${t}. ${r}`)}else{if(n.indexOf("private-")===0)return ae.createPrivateChannel(n,e);if(n.indexOf("presence-")===0)return ae.createPresenceChannel(n,e);if(n.indexOf("#")===0)throw new f('Cannot create a channel with name "'+n+'".');return ae.createChannel(n,e)}}var fn={createChannels(){return new hn},createConnectionManager(n,e){return new dn(n,e)},createChannel(n,e){return new ct(n,e)},createPrivateChannel(n,e){return new lt(n,e)},createPresenceChannel(n,e){return new cn(n,e)},createEncryptedChannel(n,e,t){return new un(n,e,t)},createTimelineSender(n,e){return new sn(n,e)},createHandshake(n,e){return new rn(n,e)},createAssistantToTheTransportManager(n,e,t){return new tn(n,e,t)}},ae=fn;class _t{constructor(e){this.options=e||{},this.livesLeft=this.options.lives||1/0}getAssistant(e){return ae.createAssistantToTheTransportManager(this,e,{minPingDelay:this.options.minPingDelay,maxPingDelay:this.options.maxPingDelay})}isAlive(){return this.livesLeft>0}reportDeath(){this.livesLeft-=1}}class he{constructor(e,t){this.strategies=e,this.loop=!!t.loop,this.failFast=!!t.failFast,this.timeout=t.timeout,this.timeoutLimit=t.timeoutLimit}isSupported(){return qe(this.strategies,X.method("isSupported"))}connect(e,t){var r=this.strategies,i=0,a=this.timeout,u=null,y=(E,M)=>{M?t(null,M):(i=i+1,this.loop&&(i=i%r.length),i<r.length?(a&&(a=a*2,this.timeoutLimit&&(a=Math.min(a,this.timeoutLimit))),u=this.tryStrategy(r[i],e,{timeout:a,failFast:this.failFast},y)):t(!0))};return u=this.tryStrategy(r[i],e,{timeout:a,failFast:this.failFast},y),{abort:function(){u.abort()},forceMinPriority:function(E){e=E,u&&u.forceMinPriority(E)}}}tryStrategy(e,t,r,i){var a=null,u=null;return r.timeout>0&&(a=new K(r.timeout,function(){u.abort(),i(!0)})),u=e.connect(t,function(y,E){y&&a&&a.isRunning()&&!r.failFast||(a&&a.ensureAborted(),i(y,E))}),{abort:function(){a&&a.ensureAborted(),u.abort()},forceMinPriority:function(y){u.forceMinPriority(y)}}}}class dt{constructor(e){this.strategies=e}isSupported(){return qe(this.strategies,X.method("isSupported"))}connect(e,t){return gn(this.strategies,e,function(r,i){return function(a,u){if(i[r].error=a,a){mn(i)&&t(!0);return}ue(i,function(y){y.forceMinPriority(u.transport.priority)}),t(null,u)}})}}function gn(n,e,t){var r=je(n,function(i,a,u,y){return i.connect(e,t(a,y))});return{abort:function(){ue(r,vn)},forceMinPriority:function(i){ue(r,function(a){a.forceMinPriority(i)})}}}function mn(n){return De(n,function(e){return!!e.error})}function vn(n){!n.error&&!n.aborted&&(n.abort(),n.aborted=!0)}class bn{constructor(e,t,r){this.strategy=e,this.transports=t,this.ttl=r.ttl||1800*1e3,this.usingTLS=r.useTLS,this.timeline=r.timeline}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.usingTLS,i=yn(r),a=i&&i.cacheSkipCount?i.cacheSkipCount:0,u=[this.strategy];if(i&&i.timestamp+this.ttl>=X.now()){var y=this.transports[i.transport];y&&(["ws","wss"].includes(i.transport)||a>3?(this.timeline.info({cached:!0,transport:i.transport,latency:i.latency}),u.push(new he([y],{timeout:i.latency*2+1e3,failFast:!0}))):a++)}var E=X.now(),M=u.pop().connect(e,function U(V,Ke){V?(Tt(r),u.length>0?(E=X.now(),M=u.pop().connect(e,U)):t(V)):(wn(r,Ke.transport.name,X.now()-E,a),t(null,Ke))});return{abort:function(){M.abort()},forceMinPriority:function(U){e=U,M&&M.forceMinPriority(U)}}}}function ht(n){return"pusherTransport"+(n?"TLS":"NonTLS")}function yn(n){var e=A.getLocalStorage();if(e)try{var t=e[ht(n)];if(t)return JSON.parse(t)}catch{Tt(n)}return null}function wn(n,e,t,r){var i=A.getLocalStorage();if(i)try{i[ht(n)]=se({timestamp:X.now(),transport:e,latency:t,cacheSkipCount:r})}catch{}}function Tt(n){var e=A.getLocalStorage();if(e)try{delete e[ht(n)]}catch{}}class Ge{constructor(e,{delay:t}){this.strategy=e,this.options={delay:t}}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.strategy,i,a=new K(this.options.delay,function(){i=r.connect(e,t)});return{abort:function(){a.ensureAborted(),i&&i.abort()},forceMinPriority:function(u){e=u,i&&i.forceMinPriority(u)}}}}class Ie{constructor(e,t,r){this.test=e,this.trueBranch=t,this.falseBranch=r}isSupported(){var e=this.test()?this.trueBranch:this.falseBranch;return e.isSupported()}connect(e,t){var r=this.test()?this.trueBranch:this.falseBranch;return r.connect(e,t)}}class Cn{constructor(e){this.strategy=e}isSupported(){return this.strategy.isSupported()}connect(e,t){var r=this.strategy.connect(e,function(i,a){a&&r.abort(),t(i,a)});return r}}function Oe(n){return function(){return n.isSupported()}}var xn=function(n,e,t){var r={};function i(zt,Cr,xr,Sr,_r){var Ut=t(n,zt,Cr,xr,Sr,_r);return r[zt]=Ut,Ut}var a=Object.assign({},e,{hostNonTLS:n.wsHost+":"+n.wsPort,hostTLS:n.wsHost+":"+n.wssPort,httpPath:n.wsPath}),u=Object.assign({},a,{useTLS:!0}),y=Object.assign({},e,{hostNonTLS:n.httpHost+":"+n.httpPort,hostTLS:n.httpHost+":"+n.httpsPort,httpPath:n.httpPath}),E={loop:!0,timeout:15e3,timeoutLimit:6e4},M=new _t({minPingDelay:1e4,maxPingDelay:n.activityTimeout}),U=new _t({lives:2,minPingDelay:1e4,maxPingDelay:n.activityTimeout}),V=i("ws","ws",3,a,M),Ke=i("wss","ws",3,u,M),mr=i("sockjs","sockjs",1,y),Pt=i("xhr_streaming","xhr_streaming",1,y,U),vr=i("xdr_streaming","xdr_streaming",1,y,U),It=i("xhr_polling","xhr_polling",1,y),br=i("xdr_polling","xdr_polling",1,y),Ot=new he([V],E),yr=new he([Ke],E),wr=new he([mr],E),Rt=new he([new Ie(Oe(Pt),Pt,vr)],E),Nt=new he([new Ie(Oe(It),It,br)],E),Mt=new he([new Ie(Oe(Rt),new dt([Rt,new Ge(Nt,{delay:4e3})]),Nt)],E),mt=new Ie(Oe(Mt),Mt,wr),vt;return e.useTLS?vt=new dt([Ot,new Ge(mt,{delay:2e3})]):vt=new dt([Ot,new Ge(yr,{delay:2e3}),new Ge(mt,{delay:5e3})]),new bn(new Cn(new Ie(Oe(V),vt,mt)),r,{ttl:18e5,timeline:e.timeline,useTLS:e.useTLS})},Sn=xn,_n=(function(){var n=this;n.timeline.info(n.buildTimelineMessage({transport:n.name+(n.options.useTLS?"s":"")})),n.hooks.isInitialized()?n.changeState("initialized"):n.hooks.file?(n.changeState("initializing"),m.load(n.hooks.file,{useTLS:n.options.useTLS},function(e,t){n.hooks.isInitialized()?(n.changeState("initialized"),t(!0)):(e&&n.onError(e),n.onClose(),t(!1))})):n.onClose()}),Tn={getRequest:function(n){var e=new window.XDomainRequest;return e.ontimeout=function(){n.emit("error",new L),n.close()},e.onerror=function(t){n.emit("error",t),n.close()},e.onprogress=function(){e.responseText&&e.responseText.length>0&&n.onChunk(200,e.responseText)},e.onload=function(){e.responseText&&e.responseText.length>0&&n.onChunk(200,e.responseText),n.emit("finished",200),n.close()},e},abortRequest:function(n){n.ontimeout=n.onerror=n.onprogress=n.onload=null,n.abort()}},kn=Tn;const Ln=256*1024;class En extends R{constructor(e,t,r){super(),this.hooks=e,this.method=t,this.url=r}start(e){this.position=0,this.xhr=this.hooks.getRequest(this),this.unloader=()=>{this.close()},A.addUnloadListener(this.unloader),this.xhr.open(this.method,this.url,!0),this.xhr.setRequestHeader&&this.xhr.setRequestHeader("Content-Type","application/json"),this.xhr.send(e)}close(){this.unloader&&(A.removeUnloadListener(this.unloader),this.unloader=null),this.xhr&&(this.hooks.abortRequest(this.xhr),this.xhr=null)}onChunk(e,t){for(;;){var r=this.advanceBuffer(t);if(r)this.emit("chunk",{status:e,data:r});else break}this.isBufferTooLong(t)&&this.emit("buffer_too_long")}advanceBuffer(e){var t=e.slice(this.position),r=t.indexOf(`
`);return r!==-1?(this.position+=r+1,t.slice(0,r)):null}isBufferTooLong(e){return this.position===e.length&&e.length>Ln}}var pt;(function(n){n[n.CONNECTING=0]="CONNECTING",n[n.OPEN=1]="OPEN",n[n.CLOSED=3]="CLOSED"})(pt||(pt={}));var pe=pt,An=1;class Pn{constructor(e,t){this.hooks=e,this.session=Lt(1e3)+"/"+Nn(8),this.location=In(t),this.readyState=pe.CONNECTING,this.openStream()}send(e){return this.sendRaw(JSON.stringify([e]))}ping(){this.hooks.sendHeartbeat(this)}close(e,t){this.onClose(e,t,!0)}sendRaw(e){if(this.readyState===pe.OPEN)try{return A.createSocketRequest("POST",kt(On(this.location,this.session))).start(e),!0}catch{return!1}else return!1}reconnect(){this.closeStream(),this.openStream()}onClose(e,t,r){this.closeStream(),this.readyState=pe.CLOSED,this.onclose&&this.onclose({code:e,reason:t,wasClean:r})}onChunk(e){if(e.status===200){this.readyState===pe.OPEN&&this.onActivity();var t,r=e.data.slice(0,1);switch(r){case"o":t=JSON.parse(e.data.slice(1)||"{}"),this.onOpen(t);break;case"a":t=JSON.parse(e.data.slice(1)||"[]");for(var i=0;i<t.length;i++)this.onEvent(t[i]);break;case"m":t=JSON.parse(e.data.slice(1)||"null"),this.onEvent(t);break;case"h":this.hooks.onHeartbeat(this);break;case"c":t=JSON.parse(e.data.slice(1)||"[]"),this.onClose(t[0],t[1],!0);break}}}onOpen(e){this.readyState===pe.CONNECTING?(e&&e.hostname&&(this.location.base=Rn(this.location.base,e.hostname)),this.readyState=pe.OPEN,this.onopen&&this.onopen()):this.onClose(1006,"Server lost session",!0)}onEvent(e){this.readyState===pe.OPEN&&this.onmessage&&this.onmessage({data:e})}onActivity(){this.onactivity&&this.onactivity()}onError(e){this.onerror&&this.onerror(e)}openStream(){this.stream=A.createSocketRequest("POST",kt(this.hooks.getReceiveURL(this.location,this.session))),this.stream.bind("chunk",e=>{this.onChunk(e)}),this.stream.bind("finished",e=>{this.hooks.onFinished(this,e)}),this.stream.bind("buffer_too_long",()=>{this.reconnect()});try{this.stream.start()}catch(e){X.defer(()=>{this.onError(e),this.onClose(1006,"Could not start streaming",!1)})}}closeStream(){this.stream&&(this.stream.unbind_all(),this.stream.close(),this.stream=null)}}function In(n){var e=/([^\?]*)\/*(\??.*)/.exec(n);return{base:e[1],queryString:e[2]}}function On(n,e){return n.base+"/"+e+"/xhr_send"}function kt(n){var e=n.indexOf("?")===-1?"?":"&";return n+e+"t="+ +new Date+"&n="+An++}function Rn(n,e){var t=/(https?:\/\/)([^\/:]+)((\/|:)?.*)/.exec(n);return t[1]+e+t[3]}function Lt(n){return A.randomInt(n)}function Nn(n){for(var e=[],t=0;t<n;t++)e.push(Lt(32).toString(32));return e.join("")}var Mn=Pn,zn={getReceiveURL:function(n,e){return n.base+"/"+e+"/xhr_streaming"+n.queryString},onHeartbeat:function(n){n.sendRaw("[]")},sendHeartbeat:function(n){n.sendRaw("[]")},onFinished:function(n,e){n.onClose(1006,"Connection interrupted ("+e+")",!1)}},Un=zn,jn={getReceiveURL:function(n,e){return n.base+"/"+e+"/xhr"+n.queryString},onHeartbeat:function(){},sendHeartbeat:function(n){n.sendRaw("[]")},onFinished:function(n,e){e===200?n.reconnect():n.onClose(1006,"Connection interrupted ("+e+")",!1)}},Hn=jn,qn={getRequest:function(n){var e=A.getXHRAPI(),t=new e;return t.onreadystatechange=t.onprogress=function(){switch(t.readyState){case 3:t.responseText&&t.responseText.length>0&&n.onChunk(t.status,t.responseText);break;case 4:t.responseText&&t.responseText.length>0&&n.onChunk(t.status,t.responseText),n.emit("finished",t.status),n.close();break}},t},abortRequest:function(n){n.onreadystatechange=null,n.abort()}},Dn=qn,$n={createStreamingSocket(n){return this.createSocket(Un,n)},createPollingSocket(n){return this.createSocket(Hn,n)},createSocket(n,e){return new Mn(n,e)},createXHR(n,e){return this.createRequest(Dn,n,e)},createRequest(n,e,t){return new En(n,e,t)}},Et=$n;Et.createXDR=function(n,e){return this.createRequest(kn,n,e)};var Bn=Et,Fn={nextAuthCallbackID:1,auth_callbacks:{},ScriptReceivers:c,DependenciesReceivers:C,getDefaultStrategy:Sn,Transports:Kt,transportConnectionInitializer:_n,HTTPFactory:Bn,TimelineTransport:We,getXHRAPI(){return window.XMLHttpRequest},getWebSocketAPI(){return window.WebSocket||window.MozWebSocket},setup(n){window.Pusher=n;var e=()=>{this.onDocumentBody(n.ready)};window.JSON?e():m.load("json2",{},e)},getDocument(){return document},getProtocol(){return this.getDocument().location.protocol},getAuthorizers(){return{ajax:Q,jsonp:it}},onDocumentBody(n){document.body?n():setTimeout(()=>{this.onDocumentBody(n)},0)},createJSONPRequest(n,e){return new Fe(n,e)},createScriptRequest(n){return new st(n)},getLocalStorage(){try{return window.localStorage}catch{return}},createXHR(){return this.getXHRAPI()?this.createXMLHttpRequest():this.createMicrosoftXHR()},createXMLHttpRequest(){var n=this.getXHRAPI();return new n},createMicrosoftXHR(){return new ActiveXObject("Microsoft.XMLHTTP")},getNetwork(){return en},createWebSocket(n){var e=this.getWebSocketAPI();return new e(n)},createSocketRequest(n,e){if(this.isXHRSupported())return this.HTTPFactory.createXHR(n,e);if(this.isXDRSupported(e.indexOf("https:")===0))return this.HTTPFactory.createXDR(n,e);throw"Cross-origin HTTP requests are not supported"},isXHRSupported(){var n=this.getXHRAPI();return!!n&&new n().withCredentials!==void 0},isXDRSupported(n){var e=n?"https:":"http:",t=this.getProtocol();return!!window.XDomainRequest&&t===e},addUnloadListener(n){window.addEventListener!==void 0?window.addEventListener("unload",n,!1):window.attachEvent!==void 0&&window.attachEvent("onunload",n)},removeUnloadListener(n){window.addEventListener!==void 0?window.removeEventListener("unload",n,!1):window.detachEvent!==void 0&&window.detachEvent("onunload",n)},randomInt(n){return Math.floor(function(){return(window.crypto||window.msCrypto).getRandomValues(new Uint32Array(1))[0]/Math.pow(2,32)}()*n)}},A=Fn,ft;(function(n){n[n.ERROR=3]="ERROR",n[n.INFO=6]="INFO",n[n.DEBUG=7]="DEBUG"})(ft||(ft={}));var Qe=ft;class Vn{constructor(e,t,r){this.key=e,this.session=t,this.events=[],this.options=r||{},this.sent=0,this.uniqueID=0}log(e,t){e<=this.options.level&&(this.events.push(W({},t,{timestamp:X.now()})),this.options.limit&&this.events.length>this.options.limit&&this.events.shift())}error(e){this.log(Qe.ERROR,e)}info(e){this.log(Qe.INFO,e)}debug(e){this.log(Qe.DEBUG,e)}isEmpty(){return this.events.length===0}send(e,t){var r=W({session:this.session,bundle:this.sent+1,key:this.key,lib:"js",version:this.options.version,cluster:this.options.cluster,features:this.options.features,timeline:this.events},this.options.params);return this.events=[],e(r,(i,a)=>{i||this.sent++,t&&t(i,a)}),!0}generateUniqueID(){return this.uniqueID++,this.uniqueID}}class Wn{constructor(e,t,r,i){this.name=e,this.priority=t,this.transport=r,this.options=i||{}}isSupported(){return this.transport.isSupported({useTLS:this.options.useTLS})}connect(e,t){if(this.isSupported()){if(this.priority<e)return At(new z,t)}else return At(new p,t);var r=!1,i=this.transport.createConnection(this.name,this.priority,this.options.key,this.options),a=null,u=function(){i.unbind("initialized",u),i.connect()},y=function(){a=ae.createHandshake(i,function(V){r=!0,U(),t(null,V)})},E=function(V){U(),t(V)},M=function(){U();var V;V=se(i),t(new F(V))},U=function(){i.unbind("initialized",u),i.unbind("open",y),i.unbind("error",E),i.unbind("closed",M)};return i.bind("initialized",u),i.bind("open",y),i.bind("error",E),i.bind("closed",M),i.initialize(),{abort:()=>{r||(U(),a?a.close():i.close())},forceMinPriority:V=>{r||this.priority<V&&(a?a.close():i.close())}}}}function At(n,e){return X.defer(function(){e(n)}),{abort:function(){},forceMinPriority:function(){}}}const{Transports:Jn}=A;var Xn=function(n,e,t,r,i,a){var u=Jn[t];if(!u)throw new O(t);var y=(!n.enabledTransports||Ue(n.enabledTransports,e)!==-1)&&(!n.disabledTransports||Ue(n.disabledTransports,e)===-1),E;return y?(i=Object.assign({ignoreNullOrigin:n.ignoreNullOrigin},i),E=new Wn(e,r,a?a.getAssistant(u):u,i)):E=Yn,E},Yn={isSupported:function(){return!1},connect:function(n,e){var t=X.defer(function(){e(new p)});return{abort:function(){t.ensureAborted()},forceMinPriority:function(){}}}};function Gn(n){if(n==null)throw"You must pass an options object";if(n.cluster==null)throw"Options object must provide a cluster";"disableStats"in n&&N.warn("The disableStats option is deprecated in favor of enableStats")}const Qn=(n,e)=>{var t="socket_id="+encodeURIComponent(n.socketId);for(var r in e.params)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(e.params[r]);if(e.paramsProvider!=null){let i=e.paramsProvider();for(var r in i)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(i[r])}return t};var Kn=n=>{if(typeof A.getAuthorizers()[n.transport]>"u")throw`'${n.transport}' is not a recognized auth transport`;return(e,t)=>{const r=Qn(e,n);A.getAuthorizers()[n.transport](A,r,n,d.UserAuthentication,t)}};const Zn=(n,e)=>{var t="socket_id="+encodeURIComponent(n.socketId);t+="&channel_name="+encodeURIComponent(n.channelName);for(var r in e.params)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(e.params[r]);if(e.paramsProvider!=null){let i=e.paramsProvider();for(var r in i)t+="&"+encodeURIComponent(r)+"="+encodeURIComponent(i[r])}return t};var er=n=>{if(typeof A.getAuthorizers()[n.transport]>"u")throw`'${n.transport}' is not a recognized auth transport`;return(e,t)=>{const r=Zn(e,n);A.getAuthorizers()[n.transport](A,r,n,d.ChannelAuthorization,t)}};const tr=(n,e,t)=>{const r={authTransport:e.transport,authEndpoint:e.endpoint,auth:{params:e.params,headers:e.headers}};return(i,a)=>{const u=n.channel(i.channelName);t(u,r).authorize(i.socketId,a)}};function nr(n,e){let t={activityTimeout:n.activityTimeout||g.activityTimeout,cluster:n.cluster,httpPath:n.httpPath||g.httpPath,httpPort:n.httpPort||g.httpPort,httpsPort:n.httpsPort||g.httpsPort,pongTimeout:n.pongTimeout||g.pongTimeout,statsHost:n.statsHost||g.stats_host,unavailableTimeout:n.unavailableTimeout||g.unavailableTimeout,wsPath:n.wsPath||g.wsPath,wsPort:n.wsPort||g.wsPort,wssPort:n.wssPort||g.wssPort,enableStats:ar(n),httpHost:rr(n),useTLS:or(n),wsHost:ir(n),userAuthenticator:cr(n),channelAuthorizer:ur(n,e)};return"disabledTransports"in n&&(t.disabledTransports=n.disabledTransports),"enabledTransports"in n&&(t.enabledTransports=n.enabledTransports),"ignoreNullOrigin"in n&&(t.ignoreNullOrigin=n.ignoreNullOrigin),"timelineParams"in n&&(t.timelineParams=n.timelineParams),"nacl"in n&&(t.nacl=n.nacl),t}function rr(n){return n.httpHost?n.httpHost:n.cluster?`sockjs-${n.cluster}.pusher.com`:g.httpHost}function ir(n){return n.wsHost?n.wsHost:sr(n.cluster)}function sr(n){return`ws-${n}.pusher.com`}function or(n){return A.getProtocol()==="https:"?!0:n.forceTLS!==!1}function ar(n){return"enableStats"in n?n.enableStats:"disableStats"in n?!n.disableStats:!1}function cr(n){const e=Object.assign(Object.assign({},g.userAuthentication),n.userAuthentication);return"customHandler"in e&&e.customHandler!=null?e.customHandler:Kn(e)}function lr(n,e){let t;return"channelAuthorization"in n?t=Object.assign(Object.assign({},g.channelAuthorization),n.channelAuthorization):(t={transport:n.authTransport||g.authTransport,endpoint:n.authEndpoint||g.authEndpoint},"auth"in n&&("params"in n.auth&&(t.params=n.auth.params),"headers"in n.auth&&(t.headers=n.auth.headers)),"authorizer"in n&&(t.customHandler=tr(e,t,n.authorizer))),t}function ur(n,e){const t=lr(n,e);return"customHandler"in t&&t.customHandler!=null?t.customHandler:er(t)}class dr extends R{constructor(e){super(function(t,r){N.debug(`No callbacks on watchlist events for ${t}`)}),this.pusher=e,this.bindWatchlistInternalEvent()}handleEvent(e){e.data.events.forEach(t=>{this.emit(t.name,t)})}bindWatchlistInternalEvent(){this.pusher.connection.bind("message",e=>{var t=e.event;t==="pusher_internal:watchlist_events"&&this.handleEvent(e)})}}function hr(){let n,e;return{promise:new Promise((r,i)=>{n=r,e=i}),resolve:n,reject:e}}var pr=hr;class fr extends R{constructor(e){super(function(t,r){N.debug("No callbacks on user for "+t)}),this.signin_requested=!1,this.user_data=null,this.serverToUserChannel=null,this.signinDonePromise=null,this._signinDoneResolve=null,this._onAuthorize=(t,r)=>{if(t){N.warn(`Error during signin: ${t}`),this._cleanup();return}this.pusher.send_event("pusher:signin",{auth:r.auth,user_data:r.user_data})},this.pusher=e,this.pusher.connection.bind("state_change",({previous:t,current:r})=>{t!=="connected"&&r==="connected"&&this._signin(),t==="connected"&&r!=="connected"&&(this._cleanup(),this._newSigninPromiseIfNeeded())}),this.watchlist=new dr(e),this.pusher.connection.bind("message",t=>{var r=t.event;r==="pusher:signin_success"&&this._onSigninSuccess(t.data),this.serverToUserChannel&&this.serverToUserChannel.name===t.channel&&this.serverToUserChannel.handleEvent(t)})}signin(){this.signin_requested||(this.signin_requested=!0,this._signin())}_signin(){this.signin_requested&&(this._newSigninPromiseIfNeeded(),this.pusher.connection.state==="connected"&&this.pusher.config.userAuthenticator({socketId:this.pusher.connection.socket_id},this._onAuthorize))}_onSigninSuccess(e){try{this.user_data=JSON.parse(e.user_data)}catch{N.error(`Failed parsing user data after signin: ${e.user_data}`),this._cleanup();return}if(typeof this.user_data.id!="string"||this.user_data.id===""){N.error(`user_data doesn't contain an id. user_data: ${this.user_data}`),this._cleanup();return}this._signinDoneResolve(),this._subscribeChannels()}_subscribeChannels(){const e=t=>{t.subscriptionPending&&t.subscriptionCancelled?t.reinstateSubscription():!t.subscriptionPending&&this.pusher.connection.state==="connected"&&t.subscribe()};this.serverToUserChannel=new ct(`#server-to-user-${this.user_data.id}`,this.pusher),this.serverToUserChannel.bind_global((t,r)=>{t.indexOf("pusher_internal:")===0||t.indexOf("pusher:")===0||this.emit(t,r)}),e(this.serverToUserChannel)}_cleanup(){this.user_data=null,this.serverToUserChannel&&(this.serverToUserChannel.unbind_all(),this.serverToUserChannel.disconnect(),this.serverToUserChannel=null),this.signin_requested&&this._signinDoneResolve()}_newSigninPromiseIfNeeded(){if(!this.signin_requested||this.signinDonePromise&&!this.signinDonePromise.done)return;const{promise:e,resolve:t}=pr();e.done=!1;const r=()=>{e.done=!0};e.then(r).catch(r),this.signinDonePromise=e,this._signinDoneResolve=t}}class Y{static ready(){Y.isReady=!0;for(var e=0,t=Y.instances.length;e<t;e++)Y.instances[e].connect()}static getClientFeatures(){return Z(Ce({ws:A.Transports.ws},function(e){return e.isSupported({})}))}constructor(e,t){gr(e),Gn(t),this.key=e,this.config=nr(t,this),this.channels=ae.createChannels(),this.global_emitter=new R,this.sessionID=A.randomInt(1e9),this.timeline=new Vn(this.key,this.sessionID,{cluster:this.config.cluster,features:Y.getClientFeatures(),params:this.config.timelineParams||{},limit:50,level:Qe.INFO,version:g.VERSION}),this.config.enableStats&&(this.timelineSender=ae.createTimelineSender(this.timeline,{host:this.config.statsHost,path:"/timeline/v2/"+A.TimelineTransport.name}));var r=i=>A.getDefaultStrategy(this.config,i,Xn);this.connection=ae.createConnectionManager(this.key,{getStrategy:r,timeline:this.timeline,activityTimeout:this.config.activityTimeout,pongTimeout:this.config.pongTimeout,unavailableTimeout:this.config.unavailableTimeout,useTLS:!!this.config.useTLS}),this.connection.bind("connected",()=>{this.subscribeAll(),this.timelineSender&&this.timelineSender.send(this.connection.isUsingTLS())}),this.connection.bind("message",i=>{var a=i.event,u=a.indexOf("pusher_internal:")===0;if(i.channel){var y=this.channel(i.channel);y&&y.handleEvent(i)}u||this.global_emitter.emit(i.event,i.data)}),this.connection.bind("connecting",()=>{this.channels.disconnect()}),this.connection.bind("disconnected",()=>{this.channels.disconnect()}),this.connection.bind("error",i=>{N.warn(i)}),Y.instances.push(this),this.timeline.info({instances:Y.instances.length}),this.user=new fr(this),Y.isReady&&this.connect()}channel(e){return this.channels.find(e)}allChannels(){return this.channels.all()}connect(){if(this.connection.connect(),this.timelineSender&&!this.timelineSenderTimer){var e=this.connection.isUsingTLS(),t=this.timelineSender;this.timelineSenderTimer=new be(6e4,function(){t.send(e)})}}disconnect(){this.connection.disconnect(),this.timelineSenderTimer&&(this.timelineSenderTimer.ensureAborted(),this.timelineSenderTimer=null)}bind(e,t,r){return this.global_emitter.bind(e,t,r),this}unbind(e,t,r){return this.global_emitter.unbind(e,t,r),this}bind_global(e){return this.global_emitter.bind_global(e),this}unbind_global(e){return this.global_emitter.unbind_global(e),this}unbind_all(e){return this.global_emitter.unbind_all(),this}subscribeAll(){var e;for(e in this.channels.channels)this.channels.channels.hasOwnProperty(e)&&this.subscribe(e)}subscribe(e){var t=this.channels.add(e,this);return t.subscriptionPending&&t.subscriptionCancelled?t.reinstateSubscription():!t.subscriptionPending&&this.connection.state==="connected"&&t.subscribe(),t}unsubscribe(e){var t=this.channels.find(e);t&&t.subscriptionPending?t.cancelSubscription():(t=this.channels.remove(e),t&&t.subscribed&&t.unsubscribe())}send_event(e,t,r){return this.connection.send_event(e,t,r)}shouldUseTLS(){return this.config.useTLS}signin(){this.user.signin()}}Y.instances=[],Y.isReady=!1,Y.logToConsole=!1,Y.Runtime=A,Y.ScriptReceivers=A.ScriptReceivers,Y.DependenciesReceivers=A.DependenciesReceivers,Y.auth_callbacks=A.auth_callbacks;var gt=I.default=Y;function gr(n){if(n==null)throw"You must pass your app key when you instantiate Pusher."}A.setup(Y)})])})})(fe)),fe.exports}var Ht=jt();const qt=Re(Ht),ge={MessageSent:"App\\Events\\MessageSent",MessageRead:"App\\Events\\MessageRead",TypingStarted:"App\\Events\\TypingStarted",AdminStatusChanged:"App\\Events\\AdminStatusChanged",MessageTranslated:"App\\Events\\MessageTranslated",ConversationUpdated:"App\\Events\\ConversationUpdated"};function Dt(P){const{apiUrl:$,wsKey:h,wsPort:I,forceTLS:T=!1,authorizeChannel:x}=P,c=new URL($),w=c.hostname;let g=null,k=null,C=null,m=!1,b=!1;const v={};function S(O,p){v[O]||(v[O]=[]),v[O].push(p)}function d(O,p){v[O]&&v[O].forEach(H=>H(p))}function l(){return m&&b}function f(){g||(g=new qt(h,{wsHost:w,wsPort:I||(T?443:parseInt(c.port)||80),wssPort:I||443,forceTLS:T,enabledTransports:["ws"],disableStats:!0,channelAuthorization:{customHandler:({socketId:O,channelName:p},H)=>{x(p.replace("private-conversation.",""),O,p).then(J=>H(null,J)).catch(J=>H(J,null))}},cluster:"mt1"}),g.connection.bind("connected",()=>{m=!0,d("connected")}),g.connection.bind("disconnected",()=>{m=!1,d("disconnected")}),g.connection.bind("error",O=>{m=!1,d("error",O)}))}function L(){k&&(k.unbind_all(),g==null||g.unsubscribe(k.name),k=null),b=!1}function z(O){g||f(),L(),k=g.subscribe(`private-conversation.${O}`),k.bind("pusher:subscription_succeeded",()=>{b=!0}),k.bind("pusher:subscription_error",()=>{b=!1}),k.bind(ge.MessageSent,p=>d("message",p.message)),k.bind(ge.MessageRead,p=>d("read",p)),k.bind(ge.TypingStarted,p=>d("typing",p)),k.bind(ge.MessageTranslated,p=>d("translated",p)),k.bind(ge.ConversationUpdated,p=>d("conversation",p)),k.bind("MessageSent",p=>d("message",p.message)),k.bind("MessageRead",p=>d("read",p)),k.bind("TypingStarted",p=>d("typing",p)),k.bind("MessageTranslated",p=>d("translated",p)),k.bind("ConversationUpdated",p=>d("conversation",p))}function F(O){g||f(),C&&C.unbind_all(),C=g.subscribe(`site.${O}`),C.bind(ge.AdminStatusChanged,p=>d("adminStatus",p)),C.bind("AdminStatusChanged",p=>d("adminStatus",p))}function B(){L(),C&&(C.unbind_all(),C=null),g&&(g.disconnect(),g=null),m=!1}return{on:S,connect:f,subscribeConversation:z,unsubscribeConversation:L,subscribeSite:F,disconnect:B,isConnected:l}}const Se={en:{title:"Live Chat",placeholder:"Type a message...",send:"Send",online:"Customer Service",offline:"Offline",enterName:"Enter your name",startChat:"Start Chat",noMessages:"No messages yet",rateLimitCooldown:"Please wait a few seconds before sending another message.",rateLimitExceeded:"You have sent too many messages. Please try again later.",messageTooLong:"Message is too long. Maximum 1000 characters.",aiLabel:"AI",aiActive:"AI Assistant",aiTyping:"AI is thinking...",connectionError:"Connection lost. Reconnecting...",serviceUnavailable:"Chat service is currently unavailable. Please try again later.",translatedFrom:"Translated from",showOriginal:"Show original",greeting:"Hi! How can I help you today?",conversationClosed:"This conversation has been closed.",startNewChat:"Start New Chat",endChat:"End chat",endChatConfirm:"End this chat?",endChatYes:"Yes, end chat",cancel:"Cancel",youEndedChat:"You ended the chat.",chatReopened:"This conversation has been reopened.",rateQuestion:"How satisfied are you with this chat?",rateLow:"Not satisfied",rateHigh:"Very satisfied",rateThanks:"Thank you for your rating!"},nl:{title:"Live Chat",placeholder:"Typ een bericht...",send:"Verzenden",online:"Klantenservice",offline:"Offline",enterName:"Voer uw naam in",startChat:"Start Chat",noMessages:"Nog geen berichten",rateLimitCooldown:"Wacht een paar seconden voordat u nog een bericht stuurt.",rateLimitExceeded:"U heeft te veel berichten gestuurd. Probeer het later opnieuw.",messageTooLong:"Bericht is te lang. Maximaal 1000 tekens.",aiLabel:"AI",aiActive:"AI-assistent",aiTyping:"AI denkt na...",connectionError:"Verbinding verbroken. Opnieuw verbinden...",serviceUnavailable:"Chatservice is momenteel niet beschikbaar. Probeer het later opnieuw.",translatedFrom:"Vertaald uit",showOriginal:"Toon origineel",greeting:"Hallo! Hoe kan ik u vandaag helpen?",conversationClosed:"Dit gesprek is gesloten.",startNewChat:"Nieuw Gesprek",endChat:"Gesprek beëindigen",endChatConfirm:"Dit gesprek beëindigen?",endChatYes:"Ja, beëindigen",cancel:"Annuleren",youEndedChat:"Je hebt het gesprek beëindigd.",chatReopened:"Dit gesprek is heropend.",rateQuestion:"Hoe tevreden ben je over dit gesprek?",rateLow:"Niet tevreden",rateHigh:"Zeer tevreden",rateThanks:"Bedankt voor je beoordeling!"},de:{title:"Live-Chat",placeholder:"Nachricht eingeben...",send:"Senden",online:"Kundenservice",offline:"Offline",enterName:"Geben Sie Ihren Namen ein",startChat:"Chat starten",noMessages:"Noch keine Nachrichten",rateLimitCooldown:"Bitte warten Sie einige Sekunden, bevor Sie eine weitere Nachricht senden.",rateLimitExceeded:"Sie haben zu viele Nachrichten gesendet. Bitte versuchen Sie es später erneut.",messageTooLong:"Nachricht ist zu lang. Maximal 1000 Zeichen.",aiLabel:"KI",aiActive:"KI-Assistent",aiTyping:"KI denkt nach...",connectionError:"Verbindung verloren. Erneut verbinden...",serviceUnavailable:"Chat-Service ist derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.",translatedFrom:"Übersetzt aus",showOriginal:"Original anzeigen",greeting:"Hallo! Wie kann ich Ihnen heute helfen?",conversationClosed:"Dieses Gespräch wurde geschlossen.",startNewChat:"Neuen Chat starten",endChat:"Chat beenden",endChatConfirm:"Diesen Chat beenden?",endChatYes:"Ja, beenden",cancel:"Abbrechen",youEndedChat:"Sie haben den Chat beendet.",chatReopened:"Dieses Gespräch wurde wieder geöffnet.",rateQuestion:"Wie zufrieden sind Sie mit diesem Chat?",rateLow:"Nicht zufrieden",rateHigh:"Sehr zufrieden",rateThanks:"Vielen Dank für Ihre Bewertung!"},fr:{title:"Chat en direct",placeholder:"Tapez un message...",send:"Envoyer",online:"Service client",offline:"Hors ligne",enterName:"Entrez votre nom",startChat:"Démarrer le chat",noMessages:"Pas encore de messages",rateLimitCooldown:"Veuillez patienter quelques secondes avant d'envoyer un autre message.",rateLimitExceeded:"Vous avez envoyé trop de messages. Veuillez réessayer plus tard.",messageTooLong:"Le message est trop long. Maximum 1000 caractères.",aiLabel:"IA",aiActive:"Assistant IA",aiTyping:"L'IA réfléchit...",connectionError:"Connexion perdue. Reconnexion...",serviceUnavailable:"Le service de chat est actuellement indisponible. Veuillez réessayer plus tard.",translatedFrom:"Traduit de",showOriginal:"Afficher l'original",greeting:"Bonjour ! Comment puis-je vous aider aujourd'hui ?",conversationClosed:"Cette conversation est terminée.",startNewChat:"Nouvelle discussion",endChat:"Terminer la discussion",endChatConfirm:"Terminer cette discussion ?",endChatYes:"Oui, terminer",cancel:"Annuler",youEndedChat:"Vous avez terminé la discussion.",chatReopened:"Cette conversation a été rouverte.",rateQuestion:"Êtes-vous satisfait de cette discussion ?",rateLow:"Pas satisfait",rateHigh:"Très satisfait",rateThanks:"Merci pour votre évaluation !"},es:{title:"Chat en vivo",placeholder:"Escribe un mensaje...",send:"Enviar",online:"Atencion al cliente",offline:"Desconectado",enterName:"Ingresa tu nombre",startChat:"Iniciar chat",noMessages:"Aún no hay mensajes",rateLimitCooldown:"Por favor espera unos segundos antes de enviar otro mensaje.",rateLimitExceeded:"Has enviado demasiados mensajes. Por favor inténtalo más tarde.",messageTooLong:"El mensaje es demasiado largo. Máximo 1000 caracteres.",aiLabel:"IA",aiActive:"Asistente IA",aiTyping:"La IA está pensando...",connectionError:"Conexión perdida. Reconectando...",serviceUnavailable:"El servicio de chat no está disponible actualmente. Por favor inténtalo más tarde.",translatedFrom:"Traducido de",showOriginal:"Mostrar original",greeting:"¡Hola! ¿Cómo puedo ayudarte hoy?",conversationClosed:"Esta conversación se ha cerrado.",startNewChat:"Iniciar nuevo chat",endChat:"Finalizar chat",endChatConfirm:"¿Finalizar este chat?",endChatYes:"Sí, finalizar",cancel:"Cancelar",youEndedChat:"Has finalizado el chat.",chatReopened:"Esta conversación se ha reabierto.",rateQuestion:"¿Qué tan satisfecho estás con este chat?",rateLow:"Nada satisfecho",rateHigh:"Muy satisfecho",rateThanks:"¡Gracias por tu valoración!"},pt:{title:"Chat ao vivo",placeholder:"Digite uma mensagem...",send:"Enviar",online:"Atendimento ao cliente",offline:"Offline",enterName:"Digite seu nome",startChat:"Iniciar chat",noMessages:"Nenhuma mensagem ainda",rateLimitCooldown:"Por favor aguarde alguns segundos antes de enviar outra mensagem.",rateLimitExceeded:"Você enviou muitas mensagens. Por favor tente novamente mais tarde.",messageTooLong:"Mensagem muito longa. Máximo de 1000 caracteres.",aiLabel:"IA",aiActive:"Assistente IA",aiTyping:"IA está pensando...",connectionError:"Conexão perdida. Reconectando...",serviceUnavailable:"O serviço de chat está indisponível no momento. Por favor tente novamente mais tarde.",translatedFrom:"Traduzido de",showOriginal:"Mostrar original",greeting:"Olá! Como posso ajudá-lo hoje?",conversationClosed:"Esta conversa foi encerrada.",startNewChat:"Iniciar nova conversa",endChat:"Encerrar conversa",endChatConfirm:"Encerrar esta conversa?",endChatYes:"Sim, encerrar",cancel:"Cancelar",youEndedChat:"Você encerrou a conversa.",chatReopened:"Esta conversa foi reaberta.",rateQuestion:"Qual é o seu grau de satisfação com esta conversa?",rateLow:"Nada satisfeito",rateHigh:"Muito satisfeito",rateThanks:"Obrigado pela sua avaliação!"},tr:{title:"Canlı Sohbet",placeholder:"Bir mesaj yazın...",send:"Gönder",online:"Musteri Hizmetleri",offline:"Çevrimdışı",enterName:"Adınızı girin",startChat:"Sohbeti Başlat",noMessages:"Henüz mesaj yok",rateLimitCooldown:"Lütfen başka bir mesaj göndermeden önce birkaç saniye bekleyin.",rateLimitExceeded:"Çok fazla mesaj gönderdiniz. Lütfen daha sonra tekrar deneyin.",messageTooLong:"Mesaj çok uzun. Maksimum 1000 karakter.",aiLabel:"YZ",aiActive:"YZ Asistanı",aiTyping:"YZ düşünüyor...",connectionError:"Bağlantı kesildi. Yeniden bağlanılıyor...",serviceUnavailable:"Sohbet hizmeti şu anda kullanılamıyor. Lütfen daha sonra tekrar deneyin.",translatedFrom:"Şu dilden çevrildi:",showOriginal:"Orijinali göster",greeting:"Merhaba! Bugün size nasıl yardımcı olabilirim?",conversationClosed:"Bu görüşme kapatılmıştır.",startNewChat:"Yeni Sohbet",endChat:"Konuşmayı bitir",endChatConfirm:"Konuşma bitirilsin mi?",endChatYes:"Evet, bitir",cancel:"Vazgeç",youEndedChat:"Konuşmayı bitirdiniz.",chatReopened:"Bu görüşme yeniden açıldı.",rateQuestion:"Bu görüşmeden ne kadar memnun kaldınız?",rateLow:"Hiç memnun değilim",rateHigh:"Çok memnunum",rateThanks:"Değerlendirmeniz için teşekkürler!"},zh:{title:"在线聊天",placeholder:"输入消息...",send:"发送",online:"客户服务",offline:"离线",enterName:"请输入您的姓名",startChat:"开始聊天",noMessages:"暂无消息",rateLimitCooldown:"请等待几秒钟再发送下一条消息。",rateLimitExceeded:"您发送的消息过多，请稍后再试。",messageTooLong:"消息过长，最多1000个字符。",aiLabel:"AI",aiActive:"AI助手",aiTyping:"AI正在思考...",connectionError:"连接断开，正在重新连接...",serviceUnavailable:"聊天服务暂时不可用，请稍后再试。",translatedFrom:"翻译自",showOriginal:"显示原文",greeting:"您好！今天我能为您做什么？",conversationClosed:"此对话已关闭。",startNewChat:"开始新对话",endChat:"结束对话",endChatConfirm:"要结束此对话吗？",endChatYes:"是，结束",cancel:"取消",youEndedChat:"您已结束对话。",chatReopened:"此对话已重新开启。",rateQuestion:"您对本次对话满意吗？",rateLow:"不满意",rateHigh:"非常满意",rateThanks:"感谢您的评价！"},ja:{title:"ライブチャット",placeholder:"メッセージを入力...",send:"送信",online:"カスタマーサービス",offline:"オフライン",enterName:"お名前を入力してください",startChat:"チャットを開始",noMessages:"メッセージはまだありません",rateLimitCooldown:"次のメッセージを送信する前に数秒お待ちください。",rateLimitExceeded:"メッセージの送信が多すぎます。後でもう一度お試しください。",messageTooLong:"メッセージが長すぎます。最大1000文字です。",aiLabel:"AI",aiActive:"AIアシスタント",aiTyping:"AIが考えています...",connectionError:"接続が切断されました。再接続中...",serviceUnavailable:"チャットサービスは現在利用できません。後でもう一度お試しください。",translatedFrom:"翻訳元：",showOriginal:"原文を表示",greeting:"こんにちは！本日はどのようにお手伝いできますか？",conversationClosed:"この会話は終了しました。",startNewChat:"新しいチャットを開始",endChat:"チャットを終了",endChatConfirm:"このチャットを終了しますか？",endChatYes:"はい、終了する",cancel:"キャンセル",youEndedChat:"チャットを終了しました。",chatReopened:"この会話は再開されました。",rateQuestion:"このチャットにどの程度満足されましたか？",rateLow:"不満",rateHigh:"とても満足",rateThanks:"評価いただきありがとうございます！"},ko:{title:"실시간 채팅",placeholder:"메시지를 입력하세요...",send:"전송",online:"고객센터",offline:"오프라인",enterName:"이름을 입력하세요",startChat:"채팅 시작",noMessages:"아직 메시지가 없습니다",rateLimitCooldown:"다음 메시지를 보내기 전에 잠시 기다려 주세요.",rateLimitExceeded:"너무 많은 메시지를 보냈습니다. 나중에 다시 시도해 주세요.",messageTooLong:"메시지가 너무 깁니다. 최대 1000자입니다.",aiLabel:"AI",aiActive:"AI 어시스턴트",aiTyping:"AI가 생각 중...",connectionError:"연결이 끊어졌습니다. 재연결 중...",serviceUnavailable:"채팅 서비스를 현재 이용할 수 없습니다. 나중에 다시 시도해 주세요.",translatedFrom:"번역 원본:",showOriginal:"원문 보기",greeting:"안녕하세요! 오늘 무엇을 도와드릴까요?",conversationClosed:"이 대화가 종료되었습니다.",startNewChat:"새 채팅 시작",endChat:"채팅 종료",endChatConfirm:"이 채팅을 종료하시겠습니까?",endChatYes:"예, 종료",cancel:"취소",youEndedChat:"채팅을 종료했습니다.",chatReopened:"이 대화가 다시 열렸습니다.",rateQuestion:"이번 채팅에 얼마나 만족하셨나요?",rateLow:"불만족",rateHigh:"매우 만족",rateThanks:"평가해 주셔서 감사합니다!"},ar:{title:"الدردشة المباشرة",placeholder:"اكتب رسالة...",send:"إرسال",online:"خدمة العملاء",offline:"غير متصل",enterName:"أدخل اسمك",startChat:"بدء الدردشة",noMessages:"لا توجد رسائل بعد",rateLimitCooldown:"يرجى الانتظار بضع ثوانٍ قبل إرسال رسالة أخرى.",rateLimitExceeded:"لقد أرسلت رسائل كثيرة جداً. يرجى المحاولة لاحقاً.",messageTooLong:"الرسالة طويلة جداً. الحد الأقصى 1000 حرف.",aiLabel:"ذ.ا.",aiActive:"مساعد الذكاء الاصطناعي",aiTyping:"الذكاء الاصطناعي يفكر...",connectionError:"انقطع الاتصال. جارٍ إعادة الاتصال...",serviceUnavailable:"خدمة الدردشة غير متاحة حالياً. يرجى المحاولة لاحقاً.",translatedFrom:"مترجم من",showOriginal:"عرض الأصل",greeting:"مرحباً! كيف يمكنني مساعدتك اليوم؟",conversationClosed:"تم إغلاق هذه المحادثة.",startNewChat:"بدء محادثة جديدة",endChat:"إنهاء المحادثة",endChatConfirm:"هل تريد إنهاء هذه المحادثة؟",endChatYes:"نعم، إنهاء",cancel:"إلغاء",youEndedChat:"لقد أنهيت المحادثة.",chatReopened:"تمت إعادة فتح هذه المحادثة.",rateQuestion:"ما مدى رضاك عن هذه المحادثة؟",rateLow:"غير راضٍ",rateHigh:"راضٍ جدًا",rateThanks:"شكرًا على تقييمك!"},ru:{title:"Онлайн-чат",placeholder:"Введите сообщение...",send:"Отправить",online:"Служба поддержки",offline:"Офлайн",enterName:"Введите ваше имя",startChat:"Начать чат",noMessages:"Сообщений пока нет",rateLimitCooldown:"Пожалуйста, подождите несколько секунд перед отправкой следующего сообщения.",rateLimitExceeded:"Вы отправили слишком много сообщений. Пожалуйста, попробуйте позже.",messageTooLong:"Сообщение слишком длинное. Максимум 1000 символов.",aiLabel:"ИИ",aiActive:"ИИ-ассистент",aiTyping:"ИИ думает...",connectionError:"Соединение потеряно. Переподключение...",serviceUnavailable:"Чат-сервис временно недоступен. Пожалуйста, попробуйте позже.",translatedFrom:"Переведено с",showOriginal:"Показать оригинал",greeting:"Здравствуйте! Чем могу помочь?",conversationClosed:"Этот разговор закрыт.",startNewChat:"Начать новый чат",endChat:"Завершить чат",endChatConfirm:"Завершить этот чат?",endChatYes:"Да, завершить",cancel:"Отмена",youEndedChat:"Вы завершили чат.",chatReopened:"Этот разговор снова открыт.",rateQuestion:"Насколько вы довольны этим чатом?",rateLow:"Недоволен",rateHigh:"Очень доволен",rateThanks:"Спасибо за вашу оценку!"},hi:{title:"लाइव चैट",placeholder:"संदेश लिखें...",send:"भेजें",online:"ग्राहक सेवा",offline:"ऑफलाइन",enterName:"अपना नाम दर्ज करें",startChat:"चैट शुरू करें",noMessages:"अभी तक कोई संदेश नहीं",rateLimitCooldown:"कृपया अगला संदेश भेजने से पहले कुछ सेकंड प्रतीक्षा करें।",rateLimitExceeded:"आपने बहुत अधिक संदेश भेजे हैं। कृपया बाद में पुनः प्रयास करें।",messageTooLong:"संदेश बहुत लंबा है। अधिकतम 1000 अक्षर।",aiLabel:"AI",aiActive:"AI सहायक",aiTyping:"AI सोच रहा है...",connectionError:"कनेक्शन टूट गया। पुनः कनेक्ट हो रहा है...",serviceUnavailable:"चैट सेवा वर्तमान में अनुपलब्ध है। कृपया बाद में पुनः प्रयास करें।",translatedFrom:"अनुवादित भाषा:",showOriginal:"मूल दिखाएं",greeting:"नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूँ?",conversationClosed:"यह बातचीत बंद कर दी गई है।",startNewChat:"नई चैट शुरू करें",endChat:"चैट समाप्त करें",endChatConfirm:"यह चैट समाप्त करें?",endChatYes:"हाँ, समाप्त करें",cancel:"रद्द करें",youEndedChat:"आपने चैट समाप्त कर दी।",chatReopened:"यह बातचीत फिर से खोली गई है।",rateQuestion:"आप इस चैट से कितने संतुष्ट हैं?",rateLow:"संतुष्ट नहीं",rateHigh:"बहुत संतुष्ट",rateThanks:"आपकी रेटिंग के लिए धन्यवाद!"}};function $t(P="en"){let $=Se[P]?P:"en";return{t(h){var I;return((I=Se[$])==null?void 0:I[h])||Se.en[h]||h},setLanguage(h){Se[h]&&($=h)},getLanguage(){return $},getSupportedLanguages(){return Object.keys(Se)}}}const Bt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',yt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',Ft=45e3,Vt=1e4,wt={"This conversation has been closed.":"conversationClosed","This conversation has been reopened.":"chatReopened","The visitor ended the conversation.":"youEndedChat"};function Wt({api:P,ws:$,i18n:h,position:I="bottom-right"}){let T=!1,x=!1,c=[],w=0,g=!1,k=!1,C=null,m=null,b="",v="active",S="",d=!1,l=!1;const f=new Set,L="chatpilot_language",z=h.getSupportedLanguages?h.getSupportedLanguages():["en","tr","nl"];function F(){try{const s=localStorage.getItem(L);return z.includes(s)?s:h.getLanguage()}catch{return h.getLanguage()}}function B(s){if(z.includes(s)){h.setLanguage(s);try{localStorage.setItem(L,s)}catch{}}}B(F());let O,p,H,J=null,Q=null,_e=null,re=null;function le(s){const o=!!s;if(g===o||(g=o,!T))return;const _=p==null?void 0:p.querySelector(".cp-status");if(_){_.className=`cp-status ${g?"online":"ai"}`,_.textContent=g?h.t("online"):h.t("aiActive");return}N()}function Ze(s){return new Date(s).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function et(){O=document.createElement("chatpilot-widget"),p=O.attachShadow({mode:"open"});const s=document.createElement("style");s.textContent=`:host {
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

/* End chat and rating */
.cp-end-btn {
  display: block;
  margin: 0 auto 10px;
  background: none;
  border: none;
  color: var(--cp-text-secondary);
  font-size: 12px;
  text-decoration: underline;
  cursor: pointer;
}

.cp-end-btn:hover { color: var(--cp-text); }

.cp-rate-question {
  color: var(--cp-text);
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 10px;
}

.cp-end-actions,
.cp-rate-buttons {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.cp-end-yes,
.cp-end-cancel,
.cp-rate-btn {
  border: 1px solid var(--cp-border);
  border-radius: 8px;
  background: var(--cp-bg-alt);
  color: var(--cp-text);
  font-size: 13px;
  padding: 8px 16px;
  cursor: pointer;
}

.cp-end-yes {
  background: var(--cp-primary);
  border-color: var(--cp-primary);
  color: white;
}

.cp-rate-btn {
  width: 40px;
  height: 40px;
  padding: 0;
  font-size: 15px;
  font-weight: 600;
}

.cp-rate-btn:hover:not(:disabled) {
  background: var(--cp-primary);
  border-color: var(--cp-primary);
  color: white;
}

.cp-end-yes:disabled,
.cp-rate-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.cp-rate-scale {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  max-width: 260px;
  margin: 6px auto 14px;
  color: var(--cp-text-secondary);
  font-size: 11px;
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
`,p.appendChild(s),H=document.createElement("div"),H.className=`cp-container${I==="bottom-left"?" left":""}`,p.appendChild(H),document.body.appendChild(O),window.addEventListener("pagehide",be),Ue();const o=P.getSession();o!=null&&o.conversationId&&(x=!0,ke(o.conversationId),$.subscribeConversation(o.conversationId),Te(o.conversationId),ze(o.conversationId)),N()}function me(s){if(!s||s===v)return;const o=v==="closed";if(v=s,s==="closed")ve(),ye(!1);else if(o){l=!1;const _=P.getSession();_!=null&&_.conversationId&&(P.saveSession({..._,askRating:!1}),Te(_.conversationId))}d=!1,m=null,N(),Z()}function Te(s){ve(),J=setInterval(async()=>{$.isConnected()||await X(s)},3e3)}function ve(){J&&(clearInterval(J),J=null)}function Ne(){Me(),Q=setInterval(async()=>{try{const s=await P.getConfig(),o=s.data||s;le(o.admin_online)}catch{}},3e4)}function Me(){Q&&(clearInterval(Q),Q=null)}function ze(s){K(),re=s;const o=()=>P.sendHeartbeat(s).catch(()=>{});o(),_e=setInterval(o,Vt)}function K(){clearInterval(_e),_e=null,re=null}function be(){re&&P.sendOffline(re).catch(()=>{})}async function ke(s){try{const o=await P.getMessages(s,null,h.getLanguage());c=(o.messages||o.data||o||[]).map(W),me(o.conversation_status),ee(),N(),Z()}catch(o){(o.status===401||o.status===403||o.status===404)&&(K(),P.clearSession(),x=!1,c=[],v="active",N())}}async function X(s){try{const o=await P.getMessages(s,null,h.getLanguage());if(o.conversation_status&&o.conversation_status!==v){c=(o.messages||o.data||o||[]).map(W),me(o.conversation_status);return}const _=(o.messages||o.data||o||[]).map(W);if(_.length!==c.length){const j=new Set(c.map(D=>D.id)),R=_.filter(D=>!j.has(D.id));R.length>0&&(R.forEach(D=>{c.push(D),!T&&D.sender!=="visitor"&&w++}),ye(!1),ie(),Be(),Z())}}catch{}}function W(s){return{id:s.id,text:s.text,sender:s.sender_type||s.sender,timestamp:s.created_at||s.timestamp,readAt:s.read_at,language:s.language||null,translations:s.translations||null}}function ye(s){clearTimeout(C),k=s,s&&(C=setTimeout(()=>{k=!1,ie()},Ft))}function Ue(){$.on("message",s=>{const o=W(s);c.find(_=>_.id===o.id)||(c=c.filter(_=>!(_.id.startsWith("temp-")&&_.text===o.text)),c.push(o),!T&&o.sender!=="visitor"&&w++,ye(!1),ie(),Be(),Z())}),$.on("typing",s=>{s.sender_type!=="visitor"&&(ye(!0),ie(),Z())}),$.on("read",()=>{c.forEach(s=>{s.sender==="visitor"&&(s.readAt=new Date().toISOString())})}),$.on("translated",s=>{const o=c.find(_=>_.id===s.message_id);o&&(o.translations=s.translations,ie())}),$.on("conversation",s=>me(s.status)),$.on("adminStatus",s=>{le(s.online)})}function ee(){T?w=0:w=c.filter(s=>s.sender!=="visitor"&&!s.readAt).length}function Z(){requestAnimationFrame(()=>{const s=p.querySelector(".cp-messages");s&&(s.scrollTop=s.scrollHeight)})}function we(){T=!T,T&&(w=0),N(),T&&Z()}async function ue(s){var R;s.preventDefault();const o=p.querySelector(".cp-name-input"),_=(R=o==null?void 0:o.value)==null?void 0:R.trim();if(!_)return;const j=p.querySelector(".cp-name-btn");j.disabled=!0;try{const D=await P.createConversation(_,{page_url:window.location.href,language:h.getLanguage()});x=!0,$.subscribeConversation(D.conversationId),Te(D.conversationId),ze(D.conversationId),N()}catch(D){j.disabled=!1,D.code==="SERVICE_UNAVAILABLE"?m=h.t("serviceUnavailable"):D.code==="RATE_LIMITED"?m=h.t("rateLimitCooldown"):m=D.message||h.t("serviceUnavailable");let q=p.querySelector(".cp-name-form .cp-error");if(!q){q=document.createElement("div"),q.className="cp-error";const te=p.querySelector(".cp-name-form");te&&te.appendChild(q)}q.innerHTML=`<span>${m}</span>`,m=null}}async function je(s){var D;s.preventDefault();const o=p.querySelector(".cp-msg-input"),_=(D=o==null?void 0:o.value)==null?void 0:D.trim();if(!_)return;if(_.length>1e3){m=h.t("messageTooLong"),se();return}const j=P.getSession();if(!(j!=null&&j.conversationId))return;o.value="",b="",m=null,Le();const R={id:"temp-"+Date.now(),text:_,sender:"visitor",timestamp:new Date().toISOString()};c.push(R),ie(),Z();try{await P.sendMessage(j.conversationId,_,h.getLanguage())}catch(q){c=c.filter(te=>te.id!==R.id),q.code==="UNAUTHORIZED"?(K(),P.clearSession(),x=!1,c=[],v="active",m=h.t("conversationClosed"),se(),N()):q.code==="RATE_LIMITED"?(m=h.t("rateLimitCooldown"),se(),setTimeout(()=>{m===h.t("rateLimitCooldown")&&(m=null,Le())},(q.retryAfter||3)*1e3)):q.code==="SERVICE_UNAVAILABLE"?(m=h.t("serviceUnavailable"),se()):q.status===403?ke(j.conversationId):(m=q.message||h.t("serviceUnavailable"),se()),ie()}}function tt(s){b=s.target.value;const o=p.querySelector(".cp-char-counter");o&&(b.length>0?(o.textContent=`${b.length}/1000`,o.style.display="block",o.className=`cp-char-counter${b.length>900?" warning":""}`):o.style.display="none")}function He(){be(),K(),ve(),$.unsubscribeConversation(),P.clearSession(),x=!1,c=[],v="active",l=!1,b="",m=null,N()}function Ce(s){d=s,Ee()}async function nt(){const s=P.getSession();if(s!=null&&s.conversationId){p.querySelector(".cp-end-yes").disabled=!0;try{const o=await P.endConversation(s.conversationId);P.saveSession({...s,askRating:!0}),v==="closed"?Ee():me(o.conversation_status)}catch{m=h.t("serviceUnavailable"),Ce(!1)}}}async function qe(s){const o=P.getSession();if(!(o!=null&&o.conversationId))return;p.querySelectorAll(".cp-rate-btn").forEach(j=>{j.disabled=!0});try{await P.rateConversation(o.conversationId,s),P.saveSession({...o,askRating:!1}),l=!0,m=null}catch{m=h.t("serviceUnavailable")}Ee()}function De(){m=null,Le()}function $e(s){var Pe;if(s.sender==="system")return`<div class="cp-msg system"><div class="cp-msg-content"><p>${Je(wt[s.text]?h.t(wt[s.text]):s.text)}</p></div></div>`;const o=s.sender==="visitor",_=s.sender==="ai",j=h.getLanguage(),R=(Pe=s.translations)==null?void 0:Pe[j],D=!o&&R&&R!==s.text,q=f.has(s.id),te=D&&!q?s.translations[j]:s.text;let oe=`<div class="${`cp-msg ${o?"sent":"received"}${_?" ai":""}`}"><div class="cp-msg-content">`;if(_&&(oe+=`<span class="cp-ai-badge">${h.t("aiLabel")}</span>`),oe+=`<p>${Je(te)}</p>`,D){const Xe=(s.language||"en").toUpperCase(),at=q?h.t("translatedFrom"):h.t("showOriginal");oe+=`<button class="cp-translate-toggle" data-msg-id="${s.id}">${at}${q?"":` (${Xe})`}</button>`}return oe+=`<div class="cp-msg-meta"><span class="cp-msg-time">${Ze(s.timestamp)}</span></div>`,oe+="</div></div>",oe}function ie(){const s=p.querySelector(".cp-messages");if(!s)return;let o="";c.length===0?o=`<div class="cp-no-messages">${h.t("noMessages")}</div>`:c.forEach(_=>{o+=$e(_)}),k&&(o+=`<div class="cp-msg received ai"><div class="cp-msg-content">
        <span class="cp-ai-badge">${h.t("aiLabel")}</span>
        <div class="cp-typing"><span></span><span></span><span></span></div>
      </div></div>`),s.innerHTML=o,We()}function Be(){const s=p.querySelector(".cp-badge"),o=p.querySelector(".cp-button");if(o)if(!T&&w>0)if(s)s.textContent=w;else{const _=document.createElement("span");_.className="cp-badge",_.textContent=w,o.appendChild(_)}else s&&s.remove()}function se(){const s=p.querySelector(".cp-input-area");if(!s||!m)return;let o=p.querySelector(".cp-error");o||(o=document.createElement("div"),o.className="cp-error",s.insertBefore(o,s.firstChild)),o.innerHTML=`<span>${m}</span><button class="cp-error-dismiss">&times;</button>`,o.querySelector(".cp-error-dismiss").addEventListener("click",De)}function Le(){const s=p.querySelector(".cp-error");s&&s.remove()}function N(){if(H.innerHTML="",T){const o=document.createElement("div");o.className="cp-window",o.innerHTML=rt()+(x?st()+Fe():it()),H.appendChild(o),requestAnimationFrame(()=>Ae())}const s=document.createElement("button");s.className=`cp-button${T?" open":""}`,s.innerHTML=T?yt:Bt,!T&&w>0&&(s.innerHTML+=`<span class="cp-badge">${w}</span>`),s.addEventListener("click",we),H.appendChild(s)}function rt(){let s,o;v==="closed"?(s="offline",o=h.t("conversationClosed")):g?(s="online",o=h.t("online")):(s="ai",o=h.t("aiActive"));const _=h.getLanguage(),j=z.map(R=>`<option value="${R}" ${_===R?"selected":""}>${R.toUpperCase()}</option>`).join("");return`<div class="cp-header">
      <div class="cp-header-info">
        <h3>${h.t("title")}</h3>
        <div class="cp-status ${s}">${o}</div>
      </div>
      <div class="cp-header-actions">
        <select class="cp-lang-select" aria-label="Language">${j}</select>
        <button class="cp-close">${yt}</button>
      </div>
    </div>`}function it(){return`<div class="cp-name-form">
      <p>${S||h.t("enterName")}</p>
      <form>
        <input type="text" class="cp-name-input" placeholder="${h.t("enterName")}" maxlength="50" required>
        <button type="submit" class="cp-name-btn">${h.t("startChat")}</button>
      </form>
    </div>`}function st(){let s='<div class="cp-messages">';return c.length===0?s+=`<div class="cp-no-messages">${h.t("noMessages")}</div>`:c.forEach(o=>{s+=$e(o)}),k&&(s+=`<div class="cp-msg received ai"><div class="cp-msg-content">
        <span class="cp-ai-badge">${h.t("aiLabel")}</span>
        <div class="cp-typing"><span></span><span></span><span></span></div>
      </div></div>`),s+="</div>",s}function Fe(){var o;if(v==="closed"){let _=`<p class="cp-closed-msg">${h.t("conversationClosed")}</p>`;if(l)_=`<p class="cp-closed-msg" role="status">${h.t("rateThanks")}</p>`;else if((o=P.getSession())!=null&&o.askRating){const j=[1,2,3,4,5].map(R=>`<button class="cp-rate-btn" data-rating="${R}" aria-label="${R} / 5">${R}</button>`).join("");_=`<div class="cp-rating" role="group" aria-label="${h.t("rateQuestion")}">
          <p class="cp-rate-question">${h.t("rateQuestion")}</p>
          <div class="cp-rate-buttons">${j}</div>
          <div class="cp-rate-scale"><span>1 = ${h.t("rateLow")}</span><span>5 = ${h.t("rateHigh")}</span></div>
        </div>`}return`<div class="cp-input-area cp-closed-area">${Ve()}${_}
        <button class="cp-new-chat-btn">${h.t("startNewChat")}</button>
      </div>`}if(d)return`<div class="cp-input-area cp-closed-area">
        <p class="cp-rate-question">${h.t("endChatConfirm")}</p>
        <div class="cp-end-actions">
          <button class="cp-end-yes">${h.t("endChatYes")}</button>
          <button class="cp-end-cancel">${h.t("cancel")}</button>
        </div>
      </div>`;let s=`<div class="cp-input-area">${Ve()}`;return s+=`<div class="cp-char-counter" style="display:none"></div>
      <form class="cp-input-form">
        <input type="text" class="cp-msg-input" placeholder="${h.t("placeholder")}" maxlength="1000">
        <button type="submit">${h.t("send")}</button>
      </form>
      <button class="cp-end-btn">${h.t("endChat")}</button></div>`,s}function Ve(){return m?`<div class="cp-error"><span>${m}</span><button class="cp-error-dismiss">&times;</button></div>`:""}function Ee(){const s=p.querySelector(".cp-input-area");s&&(s.outerHTML=Fe(),xe(),Z())}function We(){p.querySelectorAll(".cp-translate-toggle").forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.msgId;f.has(o)?f.delete(o):f.add(o),ie(),Z()})})}function Ae(){const s=p.querySelector(".cp-close");s&&s.addEventListener("click",we);const o=p.querySelector(".cp-lang-select");o&&o.addEventListener("change",j=>{B(j.target.value);const R=P.getSession();R!=null&&R.conversationId&&ke(R.conversationId),N()});const _=p.querySelector(".cp-name-form form");_&&_.addEventListener("submit",ue),xe(),We(),Z()}function xe(){var j,R,D,q;(j=p.querySelector(".cp-new-chat-btn"))==null||j.addEventListener("click",He),(R=p.querySelector(".cp-end-btn"))==null||R.addEventListener("click",()=>Ce(!0)),(D=p.querySelector(".cp-end-cancel"))==null||D.addEventListener("click",()=>Ce(!1)),(q=p.querySelector(".cp-end-yes"))==null||q.addEventListener("click",nt),p.querySelectorAll(".cp-rate-btn").forEach(te=>{te.addEventListener("click",()=>qe(Number(te.dataset.rating)))});const s=p.querySelector(".cp-input-form");s&&s.addEventListener("submit",je);const o=p.querySelector(".cp-msg-input");o&&(o.value=b,o.addEventListener("input",tt),o.focus());const _=p.querySelector(".cp-error-dismiss");_&&_.addEventListener("click",De)}function Je(s){const o=document.createElement("div");return o.textContent=s,o.innerHTML}return{init:et,open(){T||we()},close(){T&&we()},setAdminOnline(s){le(s)},startPresencePolling:Ne,destroy(){window.removeEventListener("pagehide",be),be(),K(),clearTimeout(C),ve(),Me(),$.disconnect(),O&&O.parentNode&&O.parentNode.removeChild(O)},setTheme(s){s==="dark"?O.classList.add("dark"):O.classList.remove("dark")},applySettings(s){if(!(s!=null&&s.widget))return;const o=s.widget;o.theme&&(o.theme==="dark"?O.classList.add("dark"):O.classList.remove("dark")),o.position&&(o.position==="bottom-left"?H.classList.add("left"):H.classList.remove("left")),o.greeting&&(S=o.greeting)}}}let ne=null;const Ct={init(P={}){if(ne)return console.warn("ChatPilot: Widget already initialized"),ne;const{siteKey:$,apiUrl:h,wsKey:I,wsPort:T,language:x,position:c,theme:w,forceTLS:g}=P;if(!$||!h)return console.error("ChatPilot: siteKey and apiUrl are required"),null;const k=ce(h,$),C=$t(x),m=Dt({apiUrl:h,authorizeChannel:k.authorizeChannel,wsKey:I||"chatpilot-reverb-key",wsPort:T,forceTLS:g??h.startsWith("https")}),b=Wt({api:k,ws:m,i18n:C,position:c||"bottom-right"});return w==="dark"?(b.init(),b.setTheme("dark")):b.init(),k.getConfig().then(v=>{const S=v.data||v;b.setAdminOnline(!!S.admin_online),b.applySettings(S.settings),S.site_id&&(m.subscribeSite(S.site_id),b.startPresencePolling())}).catch(()=>{}),m.connect(),ne=b,b},destroy(){ne&&(ne.destroy(),ne=null)},open(){ne&&ne.open()},close(){ne&&ne.close()}};return typeof window<"u"&&(window.ChatPilotWidget=Ct),Ct}));(function(){if(typeof window>"u")return;var G=document.currentScript||document.querySelector("script[data-site-key]");if(!G)return;var ce=G.getAttribute("data-site-key"),Re=G.getAttribute("data-api");if(!ce||!Re)return;function fe(){window.ChatPilotWidget.init({siteKey:ce,apiUrl:Re,language:G.getAttribute("data-language")||void 0,position:G.getAttribute("data-position")||void 0,theme:G.getAttribute("data-theme")||void 0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fe):fe()})();
