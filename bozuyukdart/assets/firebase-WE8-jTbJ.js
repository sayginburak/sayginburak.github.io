const as=()=>{};var Ri={};/**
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
 */const er=function(i){const t=[];let n=0;for(let o=0;o<i.length;o++){let a=i.charCodeAt(o);a<128?t[n++]=a:a<2048?(t[n++]=a>>6|192,t[n++]=a&63|128):(a&64512)===55296&&o+1<i.length&&(i.charCodeAt(o+1)&64512)===56320?(a=65536+((a&1023)<<10)+(i.charCodeAt(++o)&1023),t[n++]=a>>18|240,t[n++]=a>>12&63|128,t[n++]=a>>6&63|128,t[n++]=a&63|128):(t[n++]=a>>12|224,t[n++]=a>>6&63|128,t[n++]=a&63|128)}return t},hs=function(i){const t=[];let n=0,o=0;for(;n<i.length;){const a=i[n++];if(a<128)t[o++]=String.fromCharCode(a);else if(a>191&&a<224){const d=i[n++];t[o++]=String.fromCharCode((a&31)<<6|d&63)}else if(a>239&&a<365){const d=i[n++],u=i[n++],I=i[n++],v=((a&7)<<18|(d&63)<<12|(u&63)<<6|I&63)-65536;t[o++]=String.fromCharCode(55296+(v>>10)),t[o++]=String.fromCharCode(56320+(v&1023))}else{const d=i[n++],u=i[n++];t[o++]=String.fromCharCode((a&15)<<12|(d&63)<<6|u&63)}}return t.join("")},tr={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(i,t){if(!Array.isArray(i))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,o=[];for(let a=0;a<i.length;a+=3){const d=i[a],u=a+1<i.length,I=u?i[a+1]:0,v=a+2<i.length,E=v?i[a+2]:0,O=d>>2,T=(d&3)<<4|I>>4;let x=(I&15)<<2|E>>6,H=E&63;v||(H=64,u||(x=64)),o.push(n[O],n[T],n[x],n[H])}return o.join("")},encodeString(i,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(i):this.encodeByteArray(er(i),t)},decodeString(i,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(i):hs(this.decodeStringToByteArray(i,t))},decodeStringToByteArray(i,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,o=[];for(let a=0;a<i.length;){const d=n[i.charAt(a++)],I=a<i.length?n[i.charAt(a)]:0;++a;const E=a<i.length?n[i.charAt(a)]:64;++a;const T=a<i.length?n[i.charAt(a)]:64;if(++a,d==null||I==null||E==null||T==null)throw new cs;const x=d<<2|I>>4;if(o.push(x),E!==64){const H=I<<4&240|E>>2;if(o.push(H),T!==64){const L=E<<6&192|T;o.push(L)}}}return o},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let i=0;i<this.ENCODED_VALS.length;i++)this.byteToCharMap_[i]=this.ENCODED_VALS.charAt(i),this.charToByteMap_[this.byteToCharMap_[i]]=i,this.byteToCharMapWebSafe_[i]=this.ENCODED_VALS_WEBSAFE.charAt(i),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]]=i,i>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)]=i,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)]=i)}}};class cs extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const ls=function(i){const t=er(i);return tr.encodeByteArray(t,!0)},bt=function(i){return ls(i).replace(/\./g,"")},nr=function(i){try{return tr.decodeString(i,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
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
 */function us(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const fs=()=>us().__FIREBASE_DEFAULTS__,ds=()=>{if(typeof process>"u"||typeof Ri>"u")return;const i=Ri.__FIREBASE_DEFAULTS__;if(i)return JSON.parse(i)},ps=()=>{if(typeof document>"u")return;let i;try{i=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=i&&nr(i[1]);return t&&JSON.parse(t)},Dt=()=>{try{return as()||fs()||ds()||ps()}catch(i){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${i}`);return}},gs=i=>{var t,n;return(n=(t=Dt())==null?void 0:t.emulatorHosts)==null?void 0:n[i]},eh=i=>{const t=gs(i);if(!t)return;const n=t.lastIndexOf(":");if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const o=parseInt(t.substring(n+1),10);return t[0]==="["?[t.substring(1,n-1),o]:[t.substring(0,n),o]},ir=()=>{var i;return(i=Dt())==null?void 0:i.config},ms=i=>{var t;return(t=Dt())==null?void 0:t[`_${i}`]};/**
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
 */class rr{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,o)=>{n?this.reject(n):this.resolve(o),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,o))}}}/**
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
 */function th(i,t){if(i.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},o=t||"demo-project",a=i.iat||0,d=i.sub||i.user_id;if(!d)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const u={iss:`https://securetoken.google.com/${o}`,aud:o,iat:a,exp:a+3600,auth_time:a,sub:d,user_id:d,firebase:{sign_in_provider:"custom",identities:{}},...i};return[bt(JSON.stringify(n)),bt(JSON.stringify(u)),""].join(".")}/**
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
 */function z(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function ys(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(z())}function _s(){var t;const i=(t=Dt())==null?void 0:t.forceEnvironment;if(i==="node")return!0;if(i==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function ws(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function vs(){const i=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof i=="object"&&i.id!==void 0}function Is(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Es(){const i=z();return i.indexOf("MSIE ")>=0||i.indexOf("Trident/")>=0}function nh(){return!_s()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ss(){try{return typeof indexedDB=="object"}catch{return!1}}function Ts(){return new Promise((i,t)=>{try{let n=!0;const o="validate-browser-context-for-indexeddb-analytics-module",a=self.indexedDB.open(o);a.onsuccess=()=>{a.result.close(),n||self.indexedDB.deleteDatabase(o),i(!0)},a.onupgradeneeded=()=>{n=!1},a.onerror=()=>{var d;t(((d=a.error)==null?void 0:d.message)||"")}}catch(n){t(n)}})}/**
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
 */const bs="FirebaseError";class fe extends Error{constructor(t,n,o){super(n),this.code=t,this.customData=o,this.name=bs,Object.setPrototypeOf(this,fe.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,rt.prototype.create)}}class rt{constructor(t,n,o){this.service=t,this.serviceName=n,this.errors=o}create(t,...n){const o=n[0]||{},a=`${this.service}/${t}`,d=this.errors[t],u=d?As(d,o):"Error",I=`${this.serviceName}: ${u} (${a}).`;return new fe(a,I,o)}}function As(i,t){try{let n=0,o="";for(;n<i.length;){const a=i.indexOf("{$",n);if(a===-1){o+=i.substring(n);break}const d=i.indexOf("}",a+2);if(d===-1){o+=i.substring(n);break}const u=i.substring(a+2,d),I=t[u];o+=i.substring(n,a)+(I!=null?String(I):`<${u}?>`),n=d+1}return o}catch{return i}}function At(i,t){if(i===t)return!0;const n=Object.keys(i),o=Object.keys(t);for(const a of n){if(!o.includes(a))return!1;const d=i[a],u=t[a];if(Oi(d)&&Oi(u)){if(!At(d,u))return!1}else if(d!==u)return!1}for(const a of o)if(!n.includes(a))return!1;return!0}function Oi(i){return i!==null&&typeof i=="object"}/**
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
 */function sr(i){const t=[];for(const[n,o]of Object.entries(i))Array.isArray(o)?o.forEach(a=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(a))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(o));return t.length?"&"+t.join("&"):""}function qe(i){const t={};return i.replace(/^\?/,"").split("&").forEach(o=>{if(o){const[a,d]=o.split("=");t[decodeURIComponent(a)]=decodeURIComponent(d)}}),t}function Qe(i){const t=i.indexOf("?");if(!t)return"";const n=i.indexOf("#",t);return i.substring(t,n>0?n:void 0)}function Cs(i,t){const n=new Ps(i,t);return n.subscribe.bind(n)}class Ps{constructor(t,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{t(this)}).catch(o=>{this.error(o)})}next(t){this.forEachObserver(n=>{n.next(t)})}error(t){this.forEachObserver(n=>{n.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,n,o){let a;if(t===void 0&&n===void 0&&o===void 0)throw new Error("Missing Observer.");Rs(t,["next","error","complete"])?a=t:a={next:t,error:n,complete:o},a.next===void 0&&(a.next=on),a.error===void 0&&(a.error=on),a.complete===void 0&&(a.complete=on);const d=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?a.error(this.finalError):a.complete()}catch{}}),this.observers.push(a),d}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,t)}sendOne(t,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{n(this.observers[t])}catch(o){typeof console<"u"&&console.error&&console.error(o)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Rs(i,t){if(typeof i!="object"||i===null)return!1;for(const n of t)if(n in i&&typeof i[n]=="function")return!0;return!1}function on(){}/**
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
 */function Se(i){return i&&i._delegate?i._delegate:i}/**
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
 */function or(i){try{return(i.startsWith("http://")||i.startsWith("https://")?new URL(i).hostname:i).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ih(i){return(await fetch(i,{credentials:"include"})).ok}class Ne{constructor(t,n,o){this.name=t,this.instanceFactory=n,this.type=o,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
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
 */const we="[DEFAULT]";/**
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
 */class Os{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const o=new rr;if(this.instancesDeferred.set(n,o),this.isInitialized(n)||this.shouldAutoInitialize())try{const a=this.getOrInitializeService({instanceIdentifier:n});a&&o.resolve(a)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){const n=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),o=(t==null?void 0:t.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(a){if(o)return null;throw a}else{if(o)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(ks(t))try{this.getOrInitializeService({instanceIdentifier:we})}catch{}for(const[n,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(n);try{const d=this.getOrInitializeService({instanceIdentifier:a});o.resolve(d)}catch{}}}}clearInstance(t=we){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=we){return this.instances.has(t)}getOptions(t=we){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,o=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(o))throw Error(`${this.name}(${o}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const a=this.getOrInitializeService({instanceIdentifier:o,options:n});for(const[d,u]of this.instancesDeferred.entries()){const I=this.normalizeInstanceIdentifier(d);o===I&&u.resolve(a)}return a}onInit(t,n){const o=this.normalizeInstanceIdentifier(n),a=this.onInitCallbacks.get(o)??new Set;a.add(t),this.onInitCallbacks.set(o,a);const d=this.instances.get(o);return d&&t(d,o),()=>{a.delete(t)}}invokeOnInitCallbacks(t,n){const o=this.onInitCallbacks.get(n);if(o)for(const a of o)try{a(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let o=this.instances.get(t);if(!o&&this.component&&(o=this.component.instanceFactory(this.container,{instanceIdentifier:Ns(t),options:n}),this.instances.set(t,o),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(o,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,o)}catch{}return o||null}normalizeInstanceIdentifier(t=we){return this.component?this.component.multipleInstances?t:we:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Ns(i){return i===we?void 0:i}function ks(i){return i.instantiationMode==="EAGER"}/**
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
 */class Ds{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new Os(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var P;(function(i){i[i.DEBUG=0]="DEBUG",i[i.VERBOSE=1]="VERBOSE",i[i.INFO=2]="INFO",i[i.WARN=3]="WARN",i[i.ERROR=4]="ERROR",i[i.SILENT=5]="SILENT"})(P||(P={}));const Ls={debug:P.DEBUG,verbose:P.VERBOSE,info:P.INFO,warn:P.WARN,error:P.ERROR,silent:P.SILENT},Ms=P.INFO,Us={[P.DEBUG]:"log",[P.VERBOSE]:"log",[P.INFO]:"info",[P.WARN]:"warn",[P.ERROR]:"error"},xs=(i,t,...n)=>{if(t<i.logLevel)return;const o=new Date().toISOString(),a=Us[t];if(a)console[a](`[${o}]  ${i.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class ar{constructor(t){this.name=t,this._logLevel=Ms,this._logHandler=xs,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in P))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Ls[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,P.DEBUG,...t),this._logHandler(this,P.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,P.VERBOSE,...t),this._logHandler(this,P.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,P.INFO,...t),this._logHandler(this,P.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,P.WARN,...t),this._logHandler(this,P.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,P.ERROR,...t),this._logHandler(this,P.ERROR,...t)}}const Fs=(i,t)=>t.some(n=>i instanceof n);let Ni,ki;function Bs(){return Ni||(Ni=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function js(){return ki||(ki=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const hr=new WeakMap,pn=new WeakMap,cr=new WeakMap,an=new WeakMap,In=new WeakMap;function Hs(i){const t=new Promise((n,o)=>{const a=()=>{i.removeEventListener("success",d),i.removeEventListener("error",u)},d=()=>{n(ue(i.result)),a()},u=()=>{o(i.error),a()};i.addEventListener("success",d),i.addEventListener("error",u)});return t.then(n=>{n instanceof IDBCursor&&hr.set(n,i)}).catch(()=>{}),In.set(t,i),t}function Vs(i){if(pn.has(i))return;const t=new Promise((n,o)=>{const a=()=>{i.removeEventListener("complete",d),i.removeEventListener("error",u),i.removeEventListener("abort",u)},d=()=>{n(),a()},u=()=>{o(i.error||new DOMException("AbortError","AbortError")),a()};i.addEventListener("complete",d),i.addEventListener("error",u),i.addEventListener("abort",u)});pn.set(i,t)}let gn={get(i,t,n){if(i instanceof IDBTransaction){if(t==="done")return pn.get(i);if(t==="objectStoreNames")return i.objectStoreNames||cr.get(i);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return ue(i[t])},set(i,t,n){return i[t]=n,!0},has(i,t){return i instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in i}};function $s(i){gn=i(gn)}function zs(i){return i===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const o=i.call(hn(this),t,...n);return cr.set(o,t.sort?t.sort():[t]),ue(o)}:js().includes(i)?function(...t){return i.apply(hn(this),t),ue(hr.get(this))}:function(...t){return ue(i.apply(hn(this),t))}}function Ws(i){return typeof i=="function"?zs(i):(i instanceof IDBTransaction&&Vs(i),Fs(i,Bs())?new Proxy(i,gn):i)}function ue(i){if(i instanceof IDBRequest)return Hs(i);if(an.has(i))return an.get(i);const t=Ws(i);return t!==i&&(an.set(i,t),In.set(t,i)),t}const hn=i=>In.get(i);function Ks(i,t,{blocked:n,upgrade:o,blocking:a,terminated:d}={}){const u=indexedDB.open(i,t),I=ue(u);return o&&u.addEventListener("upgradeneeded",v=>{o(ue(u.result),v.oldVersion,v.newVersion,ue(u.transaction),v)}),n&&u.addEventListener("blocked",v=>n(v.oldVersion,v.newVersion,v)),I.then(v=>{d&&v.addEventListener("close",()=>d()),a&&v.addEventListener("versionchange",E=>a(E.oldVersion,E.newVersion,E))}).catch(()=>{}),I}const Gs=["get","getKey","getAll","getAllKeys","count"],Js=["put","add","delete","clear"],cn=new Map;function Di(i,t){if(!(i instanceof IDBDatabase&&!(t in i)&&typeof t=="string"))return;if(cn.get(t))return cn.get(t);const n=t.replace(/FromIndex$/,""),o=t!==n,a=Js.includes(n);if(!(n in(o?IDBIndex:IDBObjectStore).prototype)||!(a||Gs.includes(n)))return;const d=async function(u,...I){const v=this.transaction(u,a?"readwrite":"readonly");let E=v.store;return o&&(E=E.index(I.shift())),(await Promise.all([E[n](...I),a&&v.done]))[0]};return cn.set(t,d),d}$s(i=>({...i,get:(t,n,o)=>Di(t,n)||i.get(t,n,o),has:(t,n)=>!!Di(t,n)||i.has(t,n)}));/**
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
 */class Xs{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Ys(n)){const o=n.getImmediate();return`${o.library}/${o.version}`}else return null}).filter(n=>n).join(" ")}}function Ys(i){const t=i.getComponent();return(t==null?void 0:t.type)==="VERSION"}const mn="@firebase/app",Li="0.16.2";/**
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
 */const Z=new ar("@firebase/app"),qs="@firebase/app-compat",Qs="@firebase/analytics-compat",Zs="@firebase/analytics",eo="@firebase/app-check-compat",to="@firebase/app-check",no="@firebase/auth",io="@firebase/auth-compat",ro="@firebase/database",so="@firebase/data-connect",oo="@firebase/database-compat",ao="@firebase/functions",ho="@firebase/functions-compat",co="@firebase/installations",lo="@firebase/installations-compat",uo="@firebase/messaging",fo="@firebase/messaging-compat",po="@firebase/performance",go="@firebase/performance-compat",mo="@firebase/remote-config",yo="@firebase/remote-config-compat",_o="@firebase/storage",wo="@firebase/storage-compat",vo="@firebase/firestore",Io="@firebase/ai",Eo="@firebase/firestore-compat",So="firebase",To="12.19.0";/**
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
 */const yn="[DEFAULT]",bo={[mn]:"fire-core",[qs]:"fire-core-compat",[Zs]:"fire-analytics",[Qs]:"fire-analytics-compat",[to]:"fire-app-check",[eo]:"fire-app-check-compat",[no]:"fire-auth",[io]:"fire-auth-compat",[ro]:"fire-rtdb",[so]:"fire-data-connect",[oo]:"fire-rtdb-compat",[ao]:"fire-fn",[ho]:"fire-fn-compat",[co]:"fire-iid",[lo]:"fire-iid-compat",[uo]:"fire-fcm",[fo]:"fire-fcm-compat",[po]:"fire-perf",[go]:"fire-perf-compat",[mo]:"fire-rc",[yo]:"fire-rc-compat",[_o]:"fire-gcs",[wo]:"fire-gcs-compat",[vo]:"fire-fst",[Eo]:"fire-fst-compat",[Io]:"fire-vertex","fire-js":"fire-js",[So]:"fire-js-all"};/**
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
 */const Ct=new Map,Ao=new Map,_n=new Map;function Mi(i,t){try{i.container.addComponent(t)}catch(n){Z.debug(`Component ${t.name} failed to register with FirebaseApp ${i.name}`,n)}}function tt(i){const t=i.name;if(_n.has(t))return Z.debug(`There were multiple attempts to register component ${t}.`),!1;_n.set(t,i);for(const n of Ct.values())Mi(n,i);for(const n of Ao.values())Mi(n,i);return!0}function Co(i,t){const n=i.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),i.container.getProvider(t)}function Y(i){return i==null?!1:i.settings!==void 0}/**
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
 */const Po={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},q=new rt("app","Firebase",Po);/**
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
 */class Ro{constructor(t,n,o){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=o,this.container.addComponent(new Ne("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw q.create("app-deleted",{appName:this._name})}}/**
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
 */const En=To;function Oo(i,t={}){let n=i;typeof t!="object"&&(t={name:t});const o={name:yn,automaticDataCollectionEnabled:!0,...t},a=o.name;if(typeof a!="string"||!a)throw q.create("bad-app-name",{appName:String(a)});if(n||(n=ir()),!n)throw q.create("no-options");const d=Ct.get(a);if(d)if(At(n,d.options)){if(At(o,d.config))return d;throw q.create("duplicate-app",{appName:a,mismatchedParam:"config",oldValue:JSON.stringify(d.config),newValue:JSON.stringify(o)})}else throw q.create("duplicate-app",{appName:a,mismatchedParam:"options",oldValue:JSON.stringify(d.options),newValue:JSON.stringify(n)});const u=new Ds(a);for(const v of _n.values())u.addComponent(v);const I=new Ro(n,o,u);return Ct.set(a,I),I}function rh(i=yn){const t=Ct.get(i);if(!t&&i===yn&&ir())return Oo();if(!t)throw q.create("no-app",{appName:i});return t}function Ze(i,t,n){let o=bo[i]??i;n&&(o+=`-${n}`);const a=o.match(/\s|\//),d=t.match(/\s|\//);if(a||d){const u=[`Unable to register library "${o}" with version "${t}":`];a&&u.push(`library name "${o}" contains illegal characters (whitespace or "/")`),a&&d&&u.push("and"),d&&u.push(`version name "${t}" contains illegal characters (whitespace or "/")`),Z.warn(u.join(" "));return}tt(new Ne(`${o}-version`,()=>({library:o,version:t}),"VERSION"))}/**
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
 */const No="firebase-heartbeat-database",ko=1,nt="firebase-heartbeat-store";let ln=null;function lr(){return ln||(ln=Ks(No,ko,{upgrade:(i,t)=>{switch(t){case 0:try{i.createObjectStore(nt)}catch(n){console.warn(n)}}}}).catch(i=>{throw q.create("idb-open",{originalErrorMessage:i.message})})),ln}async function Do(i){try{const n=(await lr()).transaction(nt),o=await n.objectStore(nt).get(ur(i));return await n.done,o}catch(t){if(t instanceof fe)Z.warn(t.message);else{const n=q.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});Z.warn(n.message)}}}async function Ui(i,t){try{const o=(await lr()).transaction(nt,"readwrite");await o.objectStore(nt).put(t,ur(i)),await o.done}catch(n){if(n instanceof fe)Z.warn(n.message);else{const o=q.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Z.warn(o.message)}}}function ur(i){return`${i.name}!${i.options.appId}`}/**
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
 */const Lo=1024,Mo=30;class Uo{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Fo(n),this._heartbeatsCachePromise=this._storage.read().then(o=>(this._heartbeatsCache=o,o))}async triggerHeartbeat(){var t,n;try{const a=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),d=xi();if(((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===d||this._heartbeatsCache.heartbeats.some(u=>u.date===d))return;if(this._heartbeatsCache.heartbeats.push({date:d,agent:a}),this._heartbeatsCache.heartbeats.length>Mo){const u=Bo(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(u,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(o){Z.warn(o)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=xi(),{heartbeatsToSend:o,unsentEntries:a}=xo(this._heartbeatsCache.heartbeats),d=bt(JSON.stringify({version:2,heartbeats:o}));return this._heartbeatsCache.lastSentHeartbeatDate=n,a.length>0?(this._heartbeatsCache.heartbeats=a,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),d}catch(n){return Z.warn(n),""}}}function xi(){return new Date().toISOString().substring(0,10)}function xo(i,t=Lo){const n=[];let o=i.slice();for(const a of i){const d=n.find(u=>u.agent===a.agent);if(d){if(d.dates.push(a.date),Fi(n)>t){d.dates.pop();break}}else if(n.push({agent:a.agent,dates:[a.date]}),Fi(n)>t){n.pop();break}o=o.slice(1)}return{heartbeatsToSend:n,unsentEntries:o}}class Fo{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ss()?Ts().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Do(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){const o=await this.read();return Ui(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??o.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){const o=await this.read();return Ui(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??o.lastSentHeartbeatDate,heartbeats:[...o.heartbeats,...t.heartbeats]})}else return}}function Fi(i){return bt(JSON.stringify({version:2,heartbeats:i})).length}function Bo(i){if(i.length===0)return-1;let t=0,n=i[0].date;for(let o=1;o<i.length;o++)i[o].date<n&&(n=i[o].date,t=o);return t}/**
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
 */function jo(i){tt(new Ne("platform-logger",t=>new Xs(t),"PRIVATE")),tt(new Ne("heartbeat",t=>new Uo(t),"PRIVATE")),Ze(mn,Li,i),Ze(mn,Li,"esm2020"),Ze("fire-js","")}/**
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
 */jo("");function fr(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Ho=fr,dr=new rt("auth","Firebase",fr());/**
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
 */const Pt=new ar("@firebase/auth");function un(i,...t){Pt.logLevel<=P.WARN&&Pt.warn(`Auth (${En}): ${i}`,...t)}function Tt(i,...t){Pt.logLevel<=P.ERROR&&Pt.error(`Auth (${En}): ${i}`,...t)}/**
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
 */function ke(i,...t){throw bn(i,...t)}function Sn(i,...t){return bn(i,...t)}function Tn(i,t,n){const o={...Ho(),[t]:n};return new rt("auth","Firebase",o).create(t,{appName:i.name})}function Ie(i){return Tn(i,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function bn(i,...t){if(typeof i!="string"){const n=t[0],o=[...t.slice(1)];return o[0]&&(o[0].appName=i.name),i._errorFactory.create(n,...o)}return dr.create(i,...t)}function A(i,t,...n){if(!i)throw bn(t,...n)}function Q(i){const t="INTERNAL ASSERTION FAILED: "+i;throw Tt(t),new Error(t)}function Rt(i,t){i||Q(t)}function Vo(){return Bi()==="http:"||Bi()==="https:"}function Bi(){var i;return typeof self<"u"&&((i=self.location)==null?void 0:i.protocol)||null}/**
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
 */function $o(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Vo()||vs()||"connection"in navigator)?navigator.onLine:!0}function zo(){if(typeof navigator>"u")return null;const i=navigator;return i.languages&&i.languages[0]||i.language||null}/**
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
 */class st{constructor(t,n){this.shortDelay=t,this.longDelay=n,Rt(n>t,"Short delay should be less than long delay!"),this.isMobile=ys()||Is()}get(){return $o()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Wo(i,t){Rt(i.emulator,"Emulator should always be set here");const{url:n}=i.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}/**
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
 */class pr{static initialize(t,n,o){this.fetchImpl=t,n&&(this.headersImpl=n),o&&(this.responseImpl=o)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Q("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Q("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Q("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Ko={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Go=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Jo=new st(3e4,6e4);function Te(i,t){return i.tenantId&&!t.tenantId?{...t,tenantId:i.tenantId}:t}async function be(i,t,n,o,a={}){return gr(i,a,async()=>{let d={},u={};o&&(t==="GET"?u=o:d={body:JSON.stringify(o)});const I=sr({...u,key:i.config.apiKey}).slice(1),v=await i._getAdditionalHeaders();v["Content-Type"]="application/json",i.languageCode&&(v["X-Firebase-Locale"]=i.languageCode);const E={method:t,headers:v,...d};return ws()||(E.referrerPolicy="strict-origin-when-cross-origin"),i.emulatorConfig&&or(i.emulatorConfig.host)&&(E.credentials="include"),pr.fetch()(await mr(i,i.config.apiHost,n,I),E)})}async function gr(i,t,n){i._canInitEmulator=!1;const o={...Ko,...t};try{const a=new Yo(i),d=await Promise.race([n(),a.promise]);a.clearNetworkTimeout();const u=await d.json();if("needConfirmation"in u)throw Et(i,"account-exists-with-different-credential",u);if(d.ok&&!("errorMessage"in u))return u;{const I=d.ok?u.errorMessage:u.error.message,[v,E]=I.split(" : ");if(v==="FEDERATED_USER_ID_ALREADY_LINKED")throw Et(i,"credential-already-in-use",u);if(v==="EMAIL_EXISTS")throw Et(i,"email-already-in-use",u);if(v==="USER_DISABLED")throw Et(i,"user-disabled",u);const O=o[v]||v.toLowerCase().replace(/[_\s]+/g,"-");if(E)throw Tn(i,O,E);ke(i,O)}}catch(a){if(a instanceof fe)throw a;ke(i,"network-request-failed",{message:String(a)})}}async function Lt(i,t,n,o,a={}){const d=await be(i,t,n,o,a);return"mfaPendingCredential"in d&&ke(i,"multi-factor-auth-required",{_serverResponse:d}),d}async function mr(i,t,n,o){const a=`${t}${n}?${o}`,d=i,u=d.config.emulator?Wo(i.config,a):`${i.config.apiScheme}://${a}`;return Go.includes(n)&&(await d._persistenceManagerAvailable,d._getPersistenceType()==="COOKIE")?d._getPersistence()._getFinalTarget(u).toString():u}function Xo(i){switch(i){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Yo{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((n,o)=>{this.timer=setTimeout(()=>o(Sn(this.auth,"network-request-failed")),Jo.get())})}}function Et(i,t,n){const o={appName:i.name};n.email&&(o.email=n.email),n.phoneNumber&&(o.phoneNumber=n.phoneNumber);const a=Sn(i,t,o);return a.customData._tokenResponse=n,a}function ji(i){return i!==void 0&&i.enterprise!==void 0}class qo{constructor(t){if(this.siteKey="",this.recaptchaEnforcementState=[],t.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}getProviderEnforcementState(t){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===t)return Xo(n.enforcementState);return null}isProviderEnabled(t){return this.getProviderEnforcementState(t)==="ENFORCE"||this.getProviderEnforcementState(t)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Qo(i,t){return be(i,"GET","/v2/recaptchaConfig",Te(i,t))}/**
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
 */async function Zo(i,t){return be(i,"POST","/v1/accounts:delete",t)}async function Ot(i,t){return be(i,"POST","/v1/accounts:lookup",t)}/**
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
 */function et(i){if(i)try{const t=new Date(Number(i));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}async function ea(i,t=!1){const n=Se(i),o=await n.getIdToken(t),a=yr(o);A(a&&a.exp&&a.auth_time&&a.iat,n.auth,"internal-error");const d=typeof a.firebase=="object"?a.firebase:void 0,u=d==null?void 0:d.sign_in_provider;return{claims:a,token:o,authTime:et(fn(a.auth_time)),issuedAtTime:et(fn(a.iat)),expirationTime:et(fn(a.exp)),signInProvider:u||null,signInSecondFactor:(d==null?void 0:d.sign_in_second_factor)||null}}function fn(i){return Number(i)*1e3}function yr(i){const[t,n,o]=i.split(".");if(t===void 0||n===void 0||o===void 0)return Tt("JWT malformed, contained fewer than 3 sections"),null;try{const a=nr(n);return a?JSON.parse(a):(Tt("Failed to decode base64 JWT payload"),null)}catch(a){return Tt("Caught error parsing JWT payload as JSON",a==null?void 0:a.toString()),null}}function Hi(i){const t=yr(i);return A(t,"internal-error"),A(typeof t.exp<"u","internal-error"),A(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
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
 */async function wn(i,t,n=!1){if(n)return t;try{return await t}catch(o){throw o instanceof fe&&ta(o)&&i.auth.currentUser===i&&await i.auth.signOut(),o}}function ta({code:i}){return i==="auth/user-disabled"||i==="auth/user-token-expired"}/**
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
 */class na{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(t){if(t){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const o=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,o)}}schedule(t=!1){if(!this.isRunning)return;const n=this.getInterval(t);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(t){(t==null?void 0:t.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class vn{constructor(t,n){this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=et(this.lastLoginAt),this.creationTime=et(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Nt(i){var T;const t=i.auth,n=await i.getIdToken(),o=await wn(i,Ot(t,{idToken:n}));A(o==null?void 0:o.users.length,t,"internal-error");const a=o.users[0];i._notifyReloadListener(a);const d=(T=a.providerUserInfo)!=null&&T.length?_r(a.providerUserInfo):[],u=ra(i.providerData,d),I=i.isAnonymous,v=!(i.email&&a.passwordHash)&&!(u!=null&&u.length),E=I?v:!1,O={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:u,metadata:new vn(a.createdAt,a.lastLoginAt),isAnonymous:E};Object.assign(i,O)}async function ia(i){const t=Se(i);await Nt(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function ra(i,t){return[...i.filter(o=>!t.some(a=>a.providerId===o.providerId)),...t]}function _r(i){return i.map(({providerId:t,...n})=>({providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function sa(i,t){const n=await gr(i,{},async()=>{const o=sr({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:a,apiKey:d}=i.config,u=await mr(i,a,"/v1/token",`key=${d}`),I=await i._getAdditionalHeaders();I["Content-Type"]="application/x-www-form-urlencoded";const v={method:"POST",headers:I,body:o};return i.emulatorConfig&&or(i.emulatorConfig.host)&&(v.credentials="include"),pr.fetch()(u,v)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function oa(i,t){return be(i,"POST","/v2/accounts:revokeToken",Te(i,t))}/**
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
 */class Oe{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(t){A(t.idToken,"internal-error"),A(typeof t.idToken<"u","internal-error"),A(typeof t.refreshToken<"u","internal-error");const n="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):Hi(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,n)}updateFromIdToken(t){A(t.length!==0,"internal-error");const n=Hi(t);this.updateTokensAndExpiration(t,null,n)}async getToken(t,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(A(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,n){const{accessToken:o,refreshToken:a,expiresIn:d}=await sa(t,n);this.updateTokensAndExpiration(o,a,Number(d))}updateTokensAndExpiration(t,n,o){this.refreshToken=n||null,this.accessToken=t||null,this.expirationTime=Date.now()+o*1e3}static fromJSON(t,n){const{refreshToken:o,accessToken:a,expirationTime:d}=n,u=new Oe;return o&&(A(typeof o=="string","internal-error",{appName:t}),u.refreshToken=o),a&&(A(typeof a=="string","internal-error",{appName:t}),u.accessToken=a),d&&(A(typeof d=="number","internal-error",{appName:t}),u.expirationTime=d),u}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new Oe,this.toJSON())}_performRefresh(){return Q("not implemented")}}/**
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
 */function ce(i,t){A(typeof i=="string"||typeof i>"u","internal-error",{appName:t})}class K{constructor({uid:t,auth:n,stsTokenManager:o,...a}){this.providerId="firebase",this.proactiveRefresh=new na(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=o,this.accessToken=o.accessToken,this.displayName=a.displayName||null,this.email=a.email||null,this.emailVerified=a.emailVerified||!1,this.phoneNumber=a.phoneNumber||null,this.photoURL=a.photoURL||null,this.isAnonymous=a.isAnonymous||!1,this.tenantId=a.tenantId||null,this.providerData=a.providerData?[...a.providerData]:[],this.metadata=new vn(a.createdAt||void 0,a.lastLoginAt||void 0)}async getIdToken(t){const n=await wn(this,this.stsTokenManager.getToken(this.auth,t));return A(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(t){return ea(this,t)}reload(){return ia(this)}_assign(t){this!==t&&(A(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(n=>({...n})),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager))}_clone(t){const n=new K({...this,auth:t,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(t){A(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,n=!1){let o=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),o=!0),n&&await Nt(this),await this.auth._persistUserIfCurrent(this),o&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Y(this.auth.app))return Promise.reject(Ie(this.auth));const t=await this.getIdToken();return await wn(this,Zo(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>({...t})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,n){const o=n.displayName??void 0,a=n.email??void 0,d=n.phoneNumber??void 0,u=n.photoURL??void 0,I=n.tenantId??void 0,v=n._redirectEventId??void 0,E=n.createdAt??void 0,O=n.lastLoginAt??void 0,{uid:T,emailVerified:x,isAnonymous:H,providerData:L,stsTokenManager:U}=n;A(T&&U,t,"internal-error");const k=Oe.fromJSON(this.name,U);A(typeof T=="string",t,"internal-error"),ce(o,t.name),ce(a,t.name),A(typeof x=="boolean",t,"internal-error"),A(typeof H=="boolean",t,"internal-error"),ce(d,t.name),ce(u,t.name),ce(I,t.name),ce(v,t.name),ce(E,t.name),ce(O,t.name);const G=new K({uid:T,auth:t,email:a,emailVerified:x,displayName:o,isAnonymous:H,photoURL:u,phoneNumber:d,tenantId:I,stsTokenManager:k,createdAt:E,lastLoginAt:O});return L&&Array.isArray(L)&&(G.providerData=L.map(ee=>({...ee}))),v&&(G._redirectEventId=v),G}static async _fromIdTokenResponse(t,n,o=!1){const a=new Oe;a.updateFromServerResponse(n);const d=new K({uid:n.localId,auth:t,stsTokenManager:a,isAnonymous:o});return await Nt(d),d}static async _fromGetAccountInfoResponse(t,n,o){const a=n.users[0];A(a.localId!==void 0,"internal-error");const d=a.providerUserInfo!==void 0?_r(a.providerUserInfo):[],u=!(a.email&&a.passwordHash)&&!(d!=null&&d.length),I=new Oe;I.updateFromIdToken(o);const v=new K({uid:a.localId,auth:t,stsTokenManager:I,isAnonymous:u}),E={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:d,metadata:new vn(a.createdAt,a.lastLoginAt),isAnonymous:!(a.email&&a.passwordHash)&&!(d!=null&&d.length)};return Object.assign(v,E),v}}/**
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
 */const Vi=new Map;function ve(i){Rt(i instanceof Function,"Expected a class definition");let t=Vi.get(i);return t?(Rt(t instanceof i,"Instance stored in cache mismatched with class"),t):(t=new i,Vi.set(i,t),t)}/**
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
 */class wr{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,n){this.storage[t]=n}async _get(t){const n=this.storage[t];return n===void 0?null:n}async _remove(t){delete this.storage[t]}_addListener(t,n){}_removeListener(t,n){}}wr.type="NONE";const $i=wr;/**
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
 */function dn(i,t,n){return`firebase:${i}:${t}:${n}`}class Ee{constructor(t,n,o){this.persistence=t,this.auth=n,this.userKey=o;const{config:a,name:d}=this.auth;this.fullUserKey=dn(this.userKey,a.apiKey,d),this.fullPersistenceKey=dn("persistence",a.apiKey,d),this.boundEventHandler=n._onStorageEvent.bind(n);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(t){return this.persistence._set(this.fullUserKey,t.toJSON())}async getCurrentUser(){const t=await this.persistence._get(this.fullUserKey);if(!t)return null;if(typeof t=="string"){const n=await Ot(this.auth,{idToken:t}).catch(()=>{});return n?K._fromGetAccountInfoResponse(this.auth,n,t):null}return K._fromJSON(this.auth,t)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,n)return this.setCurrentUser(n)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(t,n,o="authUser"){if(!n.length)return new Ee(ve($i),t,o);const a=(await Promise.all(n.map(async E=>{try{if(await E._isAvailable())return E}catch{return}}))).filter(E=>E);let d=a[0]||ve($i);const u=dn(o,t.config.apiKey,t.name);let I=null;for(const E of n)try{const O=await E._get(u);if(O){let T;if(typeof O=="string"){const x=await Ot(t,{idToken:O}).catch(()=>{});if(!x)break;T=await K._fromGetAccountInfoResponse(t,x,O)}else T=K._fromJSON(t,O);E!==d&&(I=T),d=E;break}}catch{}const v=a.filter(E=>E._shouldAllowMigration);return!d._shouldAllowMigration||!v.length?new Ee(d,t,o):(d=v[0],I&&await d._set(u,I.toJSON()),await Promise.all(n.map(async E=>{if(E!==d)try{await E._remove(u)}catch{}})),new Ee(d,t,o))}}/**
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
 */function zi(i){const t=i.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(vr(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(aa(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(Er(t))return"Blackberry";if(Sr(t))return"Webos";if(ha(t))return"Safari";if((t.includes("chrome/")||ca(t))&&!t.includes("edge/"))return"Chrome";if(Ir(t))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,o=i.match(n);if((o==null?void 0:o.length)===2)return o[1]}return"Other"}function aa(i=z()){return/firefox\//i.test(i)}function ha(i=z()){const t=i.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function ca(i=z()){return/crios\//i.test(i)}function vr(i=z()){return/iemobile/i.test(i)}function Ir(i=z()){return/android/i.test(i)}function Er(i=z()){return/blackberry/i.test(i)}function Sr(i=z()){return/webos/i.test(i)}function la(i=z()){return/iphone|ipad|ipod/i.test(i)||/macintosh/i.test(i)&&/mobile/i.test(i)}function ua(){return Es()&&document.documentMode===10}function fa(i=z()){return la(i)||Ir(i)||Sr(i)||Er(i)||/windows phone/i.test(i)||vr(i)}/**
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
 */function Tr(i,t=[]){let n;switch(i){case"Browser":n=zi(z());break;case"Worker":n=`${zi(z())}-${i}`;break;default:n=i}const o=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${En}/${o}`}/**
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
 */class da{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,n){const o=d=>new Promise((u,I)=>{try{const v=t(d);u(v)}catch(v){I(v)}});o.onAbort=n,this.queue.push(o);const a=this.queue.length-1;return()=>{this.queue[a]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;const n=[];try{for(const o of this.queue)await o(t),o.onAbort&&n.push(o.onAbort)}catch(o){n.reverse();for(const a of n)try{a()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:o==null?void 0:o.message})}}}/**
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
 */async function pa(i,t={}){return be(i,"GET","/v2/passwordPolicy",Te(i,t))}/**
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
 */const ga=6;class ma{constructor(t){var o;const n=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??ga,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((o=t.allowedNonAlphanumericCharacters)==null?void 0:o.join(""))??"",this.forceUpgradeOnSignin=t.forceUpgradeOnSignin??!1,this.schemaVersion=t.schemaVersion}validatePassword(t){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,n),this.validatePasswordCharacterOptions(t,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(t,n){const o=this.customStrengthOptions.minPasswordLength,a=this.customStrengthOptions.maxPasswordLength;o&&(n.meetsMinPasswordLength=t.length>=o),a&&(n.meetsMaxPasswordLength=t.length<=a)}validatePasswordCharacterOptions(t,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let o;for(let a=0;a<t.length;a++)o=t.charAt(a),this.updatePasswordCharacterOptionsStatuses(n,o>="a"&&o<="z",o>="A"&&o<="Z",o>="0"&&o<="9",this.allowedNonAlphanumericCharacters.includes(o))}updatePasswordCharacterOptionsStatuses(t,n,o,a,d){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=o)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=a)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=d))}}/**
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
 */class ya{constructor(t,n,o,a){this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=o,this.config=a,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Wi(this),this.idTokenSubscription=new Wi(this),this.beforeStateQueue=new da(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=dr,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=a.sdkClientVersion,this._persistenceManagerAvailable=new Promise(d=>this._resolvePersistenceManagerAvailable=d)}_initializeWithPersistence(t,n){return n&&(this._popupRedirectResolver=ve(n)),this._initializationPromise=this.queue(async()=>{var o,a,d;if(!this._deleted){try{this.persistenceManager=await Ee.create(this,t)}catch(u){un(`Failed to initialize persistence: ${u}`),this.persistenceManager=await Ee.create(this,[])}finally{(o=this._resolvePersistenceManagerAvailable)==null||o.call(this)}if(!this._deleted){if((a=this._popupRedirectResolver)!=null&&a._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(u){un(`Failed to initialize current user: ${u}`),await this.directlySetCurrentUser(null).catch(()=>{})}this.lastNotifiedUid=((d=this.currentUser)==null?void 0:d.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){this._currentUser._assign(t),await this.currentUser.getIdToken();return}await this._updateCurrentUser(t,!0)}}async initializeCurrentUserFromIdToken(t){try{const n=await Ot(this,{idToken:t}),o=await K._fromGetAccountInfoResponse(this,n,t);await this.directlySetCurrentUser(o)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){var d;if(Y(this.app)){const u=this.app.settings.authIdToken;return u?new Promise(I=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(u).then(I,I))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let o=n,a=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const u=(d=this.redirectUser)==null?void 0:d._redirectEventId,I=o==null?void 0:o._redirectEventId,v=await this.tryRedirectSignIn(t);(!u||u===I)&&(v!=null&&v.user)&&(o=v.user,a=!0)}if(!o)return this.directlySetCurrentUser(null);if(!o._redirectEventId){if(a)try{await this.beforeStateQueue.runMiddleware(o)}catch(u){o=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(u))}return o?this.reloadAndSetCurrentUserOrClear(o):this.directlySetCurrentUser(null)}return A(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===o._redirectEventId?this.directlySetCurrentUser(o):this.reloadAndSetCurrentUserOrClear(o)}async tryRedirectSignIn(t){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(t){try{await Nt(t)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(t)}useDeviceLanguage(){this.languageCode=zo()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if(Y(this.app))return Promise.reject(Ie(this));const n=t?Se(t):null;return n&&A(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(t,n=!1){if(!this._deleted)return t&&A(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{await this.directlySetCurrentUser(t),this.notifyAuthListeners()})}async signOut(){return Y(this.app)?Promise.reject(Ie(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return Y(this.app)?Promise.reject(Ie(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ve(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const t=await pa(this),n=new ma(t);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(t){this._errorFactory=new rt("auth","Firebase",t())}onAuthStateChanged(t,n,o){return this.registerStateListener(this.authStateSubscription,t,n,o)}beforeAuthStateChanged(t,n){return this.beforeStateQueue.pushCallback(t,n)}onIdTokenChanged(t,n,o){return this.registerStateListener(this.idTokenSubscription,t,n,o)}authStateReady(){return new Promise((t,n)=>{if(this.currentUser)t();else{const o=this.onAuthStateChanged(()=>{o(),t()},n)}})}async revokeAccessToken(t){if(this.currentUser){const n=await this.currentUser.getIdToken(),o={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n};this.tenantId!=null&&(o.tenantId=this.tenantId),await oa(this,o)}}toJSON(){var t;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(t=this._currentUser)==null?void 0:t.toJSON()}}async _setRedirectUser(t,n){const o=await this.getOrInitRedirectPersistenceManager(n);return t===null?o.removeCurrentUser():o.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){const n=t&&ve(t)||this._popupRedirectResolver;A(n,this,"argument-error"),this.redirectPersistenceManager=await Ee.create(this,[ve(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){var n,o;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===t?this._currentUser:((o=this.redirectUser)==null?void 0:o._redirectEventId)===t?this.redirectUser:null}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const t=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==t&&(this.lastNotifiedUid=t,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,n,o,a){if(this._deleted)return()=>{};const d=typeof n=="function"?n:n.next.bind(n);let u=!1;const I=this._isInitialized?Promise.resolve():this._initializationPromise;if(A(I,this,"internal-error"),I.then(()=>{u||d(this.currentUser)}).catch(v=>{if(!u)if(typeof n!="function"&&n.error)n.error(v);else if(o)o(v);else throw v}),typeof n=="function"){const v=t.addObserver(n,o,a);return()=>{u=!0,v()}}else{const v=t.addObserver(n);return()=>{u=!0,v()}}}async directlySetCurrentUser(t){if(this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&t._startProactiveRefresh(),this.currentUser=t,this.persistenceManager)try{t?await this.persistenceManager.setCurrentUser(t):await this.persistenceManager.removeCurrentUser()}catch(n){const o=(n==null?void 0:n.message)||String(n),a=Tn(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:n},a}}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return A(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=Tr(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var a;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const n=await((a=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:a.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);const o=await this._getAppCheckToken();return o&&(t["X-Firebase-AppCheck"]=o),t}async _getAppCheckToken(){var n;if(Y(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return t!=null&&t.error&&un(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function ot(i){return Se(i)}class Wi{constructor(t){this.auth=t,this.observer=null,this.addObserver=Cs(n=>this.observer=n)}get next(){return A(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let An={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function _a(i){An=i}function wa(i){return An.loadJS(i)}function va(){return An.recaptchaEnterpriseScript}class Ia{constructor(){this.enterprise=new Ea}ready(t){t()}execute(t,n){return Promise.resolve("token")}render(t,n){return""}}class Ea{ready(t){t()}execute(t,n){return Promise.resolve("token")}render(t,n){return""}}/**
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
 */const Sa="recaptcha-enterprise",br="NO_RECAPTCHA",Ki="onFirebaseAuthREInstanceReady";class le{constructor(t){this.type=Sa,this.auth=ot(t)}async verify(t="verify",n=!1){async function o(d){if(!n){if(d.tenantId==null&&d._agentRecaptchaConfig!=null)return d._agentRecaptchaConfig.siteKey;if(d.tenantId!=null&&d._tenantRecaptchaConfigs[d.tenantId]!==void 0)return d._tenantRecaptchaConfigs[d.tenantId].siteKey}return new Promise(async(u,I)=>{Qo(d,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(v=>{if(v.recaptchaKey===void 0)I(new Error("recaptcha Enterprise site key undefined"));else{const E=new qo(v);return d.tenantId==null?d._agentRecaptchaConfig=E:d._tenantRecaptchaConfigs[d.tenantId]=E,u(E.siteKey)}}).catch(v=>{I(v)})})}function a(d,u,I){const v=window.grecaptcha;ji(v)?v.enterprise.ready(()=>{v.enterprise.execute(d,{action:t}).then(E=>{u(E)}).catch(()=>{u(br)})}):I(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ia().execute("siteKey",{action:"verify"}):new Promise((d,u)=>{o(this.auth).then(async I=>{if(!n&&ji(window.grecaptcha)&&le.scriptInjectionDeferred)await le.scriptInjectionDeferred.promise,a(I,d,u);else{if(typeof window>"u"){u(new Error("RecaptchaVerifier is only supported in browser"));return}let v=va();v.length!==0&&(v+=I+`&onload=${Ki}`),le.scriptInjectionDeferred=new rr,window[Ki]=()=>{var E;(E=le.scriptInjectionDeferred)==null||E.resolve()},wa(v).then(()=>{var E;return(E=le.scriptInjectionDeferred)==null?void 0:E.promise}).then(()=>{a(I,d,u)}).catch(E=>{u(E)})}}).catch(I=>{u(I)})})}}le.scriptInjectionDeferred=null;async function Gi(i,t,n,o=!1,a=!1){const d=new le(i);let u;if(a)u=br;else try{u=await d.verify(n)}catch{u=await d.verify(n,!0)}const I={...t};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in I){const v=I.phoneEnrollmentInfo.phoneNumber,E=I.phoneEnrollmentInfo.recaptchaToken;Object.assign(I,{phoneEnrollmentInfo:{phoneNumber:v,recaptchaToken:E,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in I){const v=I.phoneSignInInfo.recaptchaToken;Object.assign(I,{phoneSignInInfo:{recaptchaToken:v,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return I}return o?Object.assign(I,{captchaResp:u}):Object.assign(I,{captchaResponse:u}),Object.assign(I,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(I,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),I}async function Ji(i,t,n,o,a){var d;if((d=i._getRecaptchaConfig())!=null&&d.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const u=await Gi(i,t,n,n==="getOobCode");return o(i,u)}else return o(i,t).catch(async u=>{if(u.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const I=await Gi(i,t,n,n==="getOobCode");return o(i,I)}else return Promise.reject(u)})}/**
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
 */function sh(i,t){const n=Co(i,"auth");if(n.isInitialized()){const a=n.getImmediate(),d=n.getOptions();if(At(d,t??{}))return a;ke(a,"already-initialized")}return n.initialize({options:t})}function Ta(i,t){const n=(t==null?void 0:t.persistence)||[],o=(Array.isArray(n)?n:[n]).map(ve);t!=null&&t.errorMap&&i._updateErrorMap(t.errorMap),i._initializeWithPersistence(o,t==null?void 0:t.popupRedirectResolver)}/**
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
 */class ba{constructor(t,n){this.providerId=t,this.signInMethod=n}toJSON(){return Q("not implemented")}_getIdTokenResponse(t){return Q("not implemented")}_linkToIdToken(t,n){return Q("not implemented")}_getReauthenticationResolver(t){return Q("not implemented")}}async function Aa(i,t){return be(i,"POST","/v1/accounts:signUp",t)}/**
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
 */async function Ca(i,t){return Lt(i,"POST","/v1/accounts:signInWithPassword",Te(i,t))}/**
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
 */async function Pa(i,t){return Lt(i,"POST","/v1/accounts:signInWithEmailLink",Te(i,t))}async function Ra(i,t){return Lt(i,"POST","/v1/accounts:signInWithEmailLink",Te(i,t))}/**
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
 */class it extends ba{constructor(t,n,o,a=null){super("password",o),this._email=t,this._password=n,this._tenantId=a}static _fromEmailAndPassword(t,n){return new it(t,n,"password")}static _fromEmailAndCode(t,n,o=null){return new it(t,n,"emailLink",o)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){const n=typeof t=="string"?JSON.parse(t):t;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ji(t,n,"signInWithPassword",Ca);case"emailLink":return Pa(t,{email:this._email,oobCode:this._password});default:ke(t,"internal-error")}}async _linkToIdToken(t,n){switch(this.signInMethod){case"password":const o={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ji(t,o,"signUpPassword",Aa);case"emailLink":return Ra(t,{idToken:n,email:this._email,oobCode:this._password});default:ke(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}}/**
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
 */function Oa(i){switch(i){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Na(i){const t=qe(Qe(i)).link,n=t?qe(Qe(t)).deep_link_id:null,o=qe(Qe(i)).deep_link_id;return(o?qe(Qe(o)).link:null)||o||n||t||i}class Cn{constructor(t){const n=qe(Qe(t)),o=n.apiKey??null,a=n.oobCode??null,d=Oa(n.mode??null);A(o&&a&&d,"argument-error"),this.apiKey=o,this.operation=d,this.code=a,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(t){const n=Na(t);try{return new Cn(n)}catch{return null}}}/**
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
 */class Le{constructor(){this.providerId=Le.PROVIDER_ID}static credential(t,n){return it._fromEmailAndPassword(t,n)}static credentialWithLink(t,n){const o=Cn.parseLink(n);return A(o,"argument-error"),it._fromEmailAndCode(t,o.code,o.tenantId)}}Le.PROVIDER_ID="password";Le.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Le.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */async function ka(i,t){return Lt(i,"POST","/v1/accounts:signUp",Te(i,t))}/**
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
 */class De{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,n,o,a=!1){const d=await K._fromIdTokenResponse(t,o,a),u=Xi(o);return new De({user:d,providerId:u,_tokenResponse:o,operationType:n})}static async _forOperation(t,n,o){await t._updateTokensIfNecessary(o,!0);const a=Xi(o);return new De({user:t,providerId:a,_tokenResponse:o,operationType:n})}}function Xi(i){return i.providerId?i.providerId:"phoneNumber"in i?"phone":null}/**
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
 */async function oh(i){var a;if(Y(i.app))return Promise.reject(Ie(i));const t=ot(i);if(await t._initializationPromise,(a=t.currentUser)!=null&&a.isAnonymous)return new De({user:t.currentUser,providerId:null,operationType:"signIn"});const n=await ka(t,{returnSecureToken:!0}),o=await De._fromIdTokenResponse(t,"signIn",n,!0);return await t._updateCurrentUser(o.user),o}/**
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
 */class kt extends fe{constructor(t,n,o,a){super(n.code,n.message),this.operationType=o,this.user=a,Object.setPrototypeOf(this,kt.prototype),this.customData={appName:t.name,tenantId:t.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:o}}static _fromErrorAndOperation(t,n,o,a){return new kt(t,n,o,a)}}function Da(i,t,n,o){return n._getIdTokenResponse(i).catch(d=>{throw d.code==="auth/multi-factor-auth-required"?kt._fromErrorAndOperation(i,d,t,o):d})}/**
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
 */async function La(i,t,n=!1){if(Y(i.app))return Promise.reject(Ie(i));const o="signIn",a=await Da(i,o,t),d=await De._fromIdTokenResponse(i,o,a);return n||await i._updateCurrentUser(d.user),d}async function Ma(i,t){return La(ot(i),t)}/**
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
 */async function Ua(i){const t=ot(i);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}function ah(i,t,n){return Y(i.app)?Promise.reject(Ie(i)):Ma(Se(i),Le.credential(t,n)).catch(async o=>{throw o.code==="auth/password-does-not-meet-requirements"&&Ua(i),o})}/**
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
 */function hh(i,t){return Se(i).setPersistence(t)}function ch(i){return Se(i).signOut()}const Yi="__sak";/**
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
 */class Ar{constructor(t,n){this.storageRetriever=t,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Yi,"1"),this.storage.removeItem(Yi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(t,n){return this.storage.setItem(t,JSON.stringify(n)),Promise.resolve()}_get(t){const n=this.storage.getItem(t);return Promise.resolve(n?JSON.parse(n):null)}_remove(t){return this.storage.removeItem(t),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const xa=1e3,Fa=10;class Cr extends Ar{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(t,n)=>this.onStorageEvent(t,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=fa(),this._shouldAllowMigration=!0}forAllChangedKeys(t){for(const n of Object.keys(this.listeners)){const o=this.storage.getItem(n),a=this.localCache[n];o!==a&&t(n,a,o)}}onStorageEvent(t,n=!1){if(!t.key){this.forAllChangedKeys((u,I,v)=>{this.notifyListeners(u,v)});return}const o=t.key;n?this.detachListener():this.stopPolling();const a=()=>{const u=this.storage.getItem(o);!n&&this.localCache[o]===u||this.notifyListeners(o,u)},d=this.storage.getItem(o);ua()&&d!==t.newValue&&t.newValue!==t.oldValue?setTimeout(a,Fa):a()}notifyListeners(t,n){this.localCache[t]=n;const o=this.listeners[t];if(o)for(const a of Array.from(o))a(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((t,n,o)=>{this.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:n,newValue:o}),!0)})},xa)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(t,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[t]||(this.listeners[t]=new Set,this.localCache[t]=this.storage.getItem(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(t,n){await super._set(t,n),this.localCache[t]=JSON.stringify(n)}async _get(t){const n=await super._get(t);return this.localCache[t]=JSON.stringify(n),n}async _remove(t){await super._remove(t),delete this.localCache[t]}}Cr.type="LOCAL";const lh=Cr;/**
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
 */class Pr extends Ar{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(t,n){}_removeListener(t,n){}}Pr.type="SESSION";const uh=Pr;new st(3e4,6e4);/**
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
 */new st(2e3,1e4);/**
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
 */new st(3e4,6e4);/**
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
 */new st(5e3,15e3);var qi="@firebase/auth",Qi="1.13.6";/**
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
 */class Ba{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){var t;return this.assertAuthConfigured(),((t=this.auth.currentUser)==null?void 0:t.uid)||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;const n=this.auth.onIdTokenChanged(o=>{t((o==null?void 0:o.stsTokenManager.accessToken)||null)});this.internalListeners.set(t,n),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();const n=this.internalListeners.get(t);n&&(this.internalListeners.delete(t),n(),this.updateProactiveRefresh())}assertAuthConfigured(){A(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function ja(i){switch(i){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Ha(i){tt(new Ne("auth",(t,{options:n})=>{const o=t.getProvider("app").getImmediate(),a=t.getProvider("heartbeat"),d=t.getProvider("app-check-internal"),{apiKey:u,authDomain:I}=o.options;A(u&&!u.includes(":"),"invalid-api-key",{appName:o.name});const v={apiKey:u,authDomain:I,clientPlatform:i,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Tr(i)},E=new ya(o,a,d,v);return Ta(E,n),E},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,n,o)=>{t.getProvider("auth-internal").initialize()})),tt(new Ne("auth-internal",t=>{const n=ot(t.getProvider("auth").getImmediate());return(o=>new Ba(o))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ze(qi,Qi,ja(i)),Ze(qi,Qi,"esm2020")}/**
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
 */const Va=300;ms("authIdTokenMaxAge");function $a(){var i;return((i=document.getElementsByTagName("head"))==null?void 0:i[0])??document}_a({loadJS(i){return new Promise((t,n)=>{const o=document.createElement("script");o.setAttribute("src",i),o.onload=t,o.onerror=a=>{const d=Sn("internal-error");d.customData=a,n(d)},o.type="text/javascript",o.charset="UTF-8",$a().appendChild(o)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Ha("Browser");var Zi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var za,Wa;(function(){var i;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(g,c){function f(){}f.prototype=c.prototype,g.F=c.prototype,g.prototype=new f,g.prototype.constructor=g,g.D=function(m,p,_){for(var l=Array(arguments.length-2),V=2;V<arguments.length;V++)l[V-2]=arguments[V];return c.prototype[p].apply(m,l)}}function n(){this.blockSize=-1}function o(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}t(o,n),o.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function a(g,c,f){f||(f=0);const m=Array(16);if(typeof c=="string")for(var p=0;p<16;++p)m[p]=c.charCodeAt(f++)|c.charCodeAt(f++)<<8|c.charCodeAt(f++)<<16|c.charCodeAt(f++)<<24;else for(p=0;p<16;++p)m[p]=c[f++]|c[f++]<<8|c[f++]<<16|c[f++]<<24;c=g.g[0],f=g.g[1],p=g.g[2];let _=g.g[3],l;l=c+(_^f&(p^_))+m[0]+3614090360&4294967295,c=f+(l<<7&4294967295|l>>>25),l=_+(p^c&(f^p))+m[1]+3905402710&4294967295,_=c+(l<<12&4294967295|l>>>20),l=p+(f^_&(c^f))+m[2]+606105819&4294967295,p=_+(l<<17&4294967295|l>>>15),l=f+(c^p&(_^c))+m[3]+3250441966&4294967295,f=p+(l<<22&4294967295|l>>>10),l=c+(_^f&(p^_))+m[4]+4118548399&4294967295,c=f+(l<<7&4294967295|l>>>25),l=_+(p^c&(f^p))+m[5]+1200080426&4294967295,_=c+(l<<12&4294967295|l>>>20),l=p+(f^_&(c^f))+m[6]+2821735955&4294967295,p=_+(l<<17&4294967295|l>>>15),l=f+(c^p&(_^c))+m[7]+4249261313&4294967295,f=p+(l<<22&4294967295|l>>>10),l=c+(_^f&(p^_))+m[8]+1770035416&4294967295,c=f+(l<<7&4294967295|l>>>25),l=_+(p^c&(f^p))+m[9]+2336552879&4294967295,_=c+(l<<12&4294967295|l>>>20),l=p+(f^_&(c^f))+m[10]+4294925233&4294967295,p=_+(l<<17&4294967295|l>>>15),l=f+(c^p&(_^c))+m[11]+2304563134&4294967295,f=p+(l<<22&4294967295|l>>>10),l=c+(_^f&(p^_))+m[12]+1804603682&4294967295,c=f+(l<<7&4294967295|l>>>25),l=_+(p^c&(f^p))+m[13]+4254626195&4294967295,_=c+(l<<12&4294967295|l>>>20),l=p+(f^_&(c^f))+m[14]+2792965006&4294967295,p=_+(l<<17&4294967295|l>>>15),l=f+(c^p&(_^c))+m[15]+1236535329&4294967295,f=p+(l<<22&4294967295|l>>>10),l=c+(p^_&(f^p))+m[1]+4129170786&4294967295,c=f+(l<<5&4294967295|l>>>27),l=_+(f^p&(c^f))+m[6]+3225465664&4294967295,_=c+(l<<9&4294967295|l>>>23),l=p+(c^f&(_^c))+m[11]+643717713&4294967295,p=_+(l<<14&4294967295|l>>>18),l=f+(_^c&(p^_))+m[0]+3921069994&4294967295,f=p+(l<<20&4294967295|l>>>12),l=c+(p^_&(f^p))+m[5]+3593408605&4294967295,c=f+(l<<5&4294967295|l>>>27),l=_+(f^p&(c^f))+m[10]+38016083&4294967295,_=c+(l<<9&4294967295|l>>>23),l=p+(c^f&(_^c))+m[15]+3634488961&4294967295,p=_+(l<<14&4294967295|l>>>18),l=f+(_^c&(p^_))+m[4]+3889429448&4294967295,f=p+(l<<20&4294967295|l>>>12),l=c+(p^_&(f^p))+m[9]+568446438&4294967295,c=f+(l<<5&4294967295|l>>>27),l=_+(f^p&(c^f))+m[14]+3275163606&4294967295,_=c+(l<<9&4294967295|l>>>23),l=p+(c^f&(_^c))+m[3]+4107603335&4294967295,p=_+(l<<14&4294967295|l>>>18),l=f+(_^c&(p^_))+m[8]+1163531501&4294967295,f=p+(l<<20&4294967295|l>>>12),l=c+(p^_&(f^p))+m[13]+2850285829&4294967295,c=f+(l<<5&4294967295|l>>>27),l=_+(f^p&(c^f))+m[2]+4243563512&4294967295,_=c+(l<<9&4294967295|l>>>23),l=p+(c^f&(_^c))+m[7]+1735328473&4294967295,p=_+(l<<14&4294967295|l>>>18),l=f+(_^c&(p^_))+m[12]+2368359562&4294967295,f=p+(l<<20&4294967295|l>>>12),l=c+(f^p^_)+m[5]+4294588738&4294967295,c=f+(l<<4&4294967295|l>>>28),l=_+(c^f^p)+m[8]+2272392833&4294967295,_=c+(l<<11&4294967295|l>>>21),l=p+(_^c^f)+m[11]+1839030562&4294967295,p=_+(l<<16&4294967295|l>>>16),l=f+(p^_^c)+m[14]+4259657740&4294967295,f=p+(l<<23&4294967295|l>>>9),l=c+(f^p^_)+m[1]+2763975236&4294967295,c=f+(l<<4&4294967295|l>>>28),l=_+(c^f^p)+m[4]+1272893353&4294967295,_=c+(l<<11&4294967295|l>>>21),l=p+(_^c^f)+m[7]+4139469664&4294967295,p=_+(l<<16&4294967295|l>>>16),l=f+(p^_^c)+m[10]+3200236656&4294967295,f=p+(l<<23&4294967295|l>>>9),l=c+(f^p^_)+m[13]+681279174&4294967295,c=f+(l<<4&4294967295|l>>>28),l=_+(c^f^p)+m[0]+3936430074&4294967295,_=c+(l<<11&4294967295|l>>>21),l=p+(_^c^f)+m[3]+3572445317&4294967295,p=_+(l<<16&4294967295|l>>>16),l=f+(p^_^c)+m[6]+76029189&4294967295,f=p+(l<<23&4294967295|l>>>9),l=c+(f^p^_)+m[9]+3654602809&4294967295,c=f+(l<<4&4294967295|l>>>28),l=_+(c^f^p)+m[12]+3873151461&4294967295,_=c+(l<<11&4294967295|l>>>21),l=p+(_^c^f)+m[15]+530742520&4294967295,p=_+(l<<16&4294967295|l>>>16),l=f+(p^_^c)+m[2]+3299628645&4294967295,f=p+(l<<23&4294967295|l>>>9),l=c+(p^(f|~_))+m[0]+4096336452&4294967295,c=f+(l<<6&4294967295|l>>>26),l=_+(f^(c|~p))+m[7]+1126891415&4294967295,_=c+(l<<10&4294967295|l>>>22),l=p+(c^(_|~f))+m[14]+2878612391&4294967295,p=_+(l<<15&4294967295|l>>>17),l=f+(_^(p|~c))+m[5]+4237533241&4294967295,f=p+(l<<21&4294967295|l>>>11),l=c+(p^(f|~_))+m[12]+1700485571&4294967295,c=f+(l<<6&4294967295|l>>>26),l=_+(f^(c|~p))+m[3]+2399980690&4294967295,_=c+(l<<10&4294967295|l>>>22),l=p+(c^(_|~f))+m[10]+4293915773&4294967295,p=_+(l<<15&4294967295|l>>>17),l=f+(_^(p|~c))+m[1]+2240044497&4294967295,f=p+(l<<21&4294967295|l>>>11),l=c+(p^(f|~_))+m[8]+1873313359&4294967295,c=f+(l<<6&4294967295|l>>>26),l=_+(f^(c|~p))+m[15]+4264355552&4294967295,_=c+(l<<10&4294967295|l>>>22),l=p+(c^(_|~f))+m[6]+2734768916&4294967295,p=_+(l<<15&4294967295|l>>>17),l=f+(_^(p|~c))+m[13]+1309151649&4294967295,f=p+(l<<21&4294967295|l>>>11),l=c+(p^(f|~_))+m[4]+4149444226&4294967295,c=f+(l<<6&4294967295|l>>>26),l=_+(f^(c|~p))+m[11]+3174756917&4294967295,_=c+(l<<10&4294967295|l>>>22),l=p+(c^(_|~f))+m[2]+718787259&4294967295,p=_+(l<<15&4294967295|l>>>17),l=f+(_^(p|~c))+m[9]+3951481745&4294967295,g.g[0]=g.g[0]+c&4294967295,g.g[1]=g.g[1]+(p+(l<<21&4294967295|l>>>11))&4294967295,g.g[2]=g.g[2]+p&4294967295,g.g[3]=g.g[3]+_&4294967295}o.prototype.v=function(g,c){c===void 0&&(c=g.length);const f=c-this.blockSize,m=this.C;let p=this.h,_=0;for(;_<c;){if(p==0)for(;_<=f;)a(this,g,_),_+=this.blockSize;if(typeof g=="string"){for(;_<c;)if(m[p++]=g.charCodeAt(_++),p==this.blockSize){a(this,m),p=0;break}}else for(;_<c;)if(m[p++]=g[_++],p==this.blockSize){a(this,m),p=0;break}}this.h=p,this.o+=c},o.prototype.A=function(){var g=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);g[0]=128;for(var c=1;c<g.length-8;++c)g[c]=0;c=this.o*8;for(var f=g.length-8;f<g.length;++f)g[f]=c&255,c/=256;for(this.v(g),g=Array(16),c=0,f=0;f<4;++f)for(let m=0;m<32;m+=8)g[c++]=this.g[f]>>>m&255;return g};function d(g,c){var f=I;return Object.prototype.hasOwnProperty.call(f,g)?f[g]:f[g]=c(g)}function u(g,c){this.h=c;const f=[];let m=!0;for(let p=g.length-1;p>=0;p--){const _=g[p]|0;m&&_==c||(f[p]=_,m=!1)}this.g=f}var I={};function v(g){return-128<=g&&g<128?d(g,function(c){return new u([c|0],c<0?-1:0)}):new u([g|0],g<0?-1:0)}function E(g){if(isNaN(g)||!isFinite(g))return T;if(g<0)return k(E(-g));const c=[];let f=1;for(let m=0;g>=f;m++)c[m]=g/f|0,f*=4294967296;return new u(c,0)}function O(g,c){if(g.length==0)throw Error("number format error: empty string");if(c=c||10,c<2||36<c)throw Error("radix out of range: "+c);if(g.charAt(0)=="-")return k(O(g.substring(1),c));if(g.indexOf("-")>=0)throw Error('number format error: interior "-" character');const f=E(Math.pow(c,8));let m=T;for(let _=0;_<g.length;_+=8){var p=Math.min(8,g.length-_);const l=parseInt(g.substring(_,_+p),c);p<8?(p=E(Math.pow(c,p)),m=m.j(p).add(E(l))):(m=m.j(f),m=m.add(E(l)))}return m}var T=v(0),x=v(1),H=v(16777216);i=u.prototype,i.m=function(){if(U(this))return-k(this).m();let g=0,c=1;for(let f=0;f<this.g.length;f++){const m=this.i(f);g+=(m>=0?m:4294967296+m)*c,c*=4294967296}return g},i.toString=function(g){if(g=g||10,g<2||36<g)throw Error("radix out of range: "+g);if(L(this))return"0";if(U(this))return"-"+k(this).toString(g);const c=E(Math.pow(g,6));var f=this;let m="";for(;;){const p=Ae(f,c).g;f=G(f,p.j(c));let _=((f.g.length>0?f.g[0]:f.h)>>>0).toString(g);if(f=p,L(f))return _+m;for(;_.length<6;)_="0"+_;m=_+m}},i.i=function(g){return g<0?0:g<this.g.length?this.g[g]:this.h};function L(g){if(g.h!=0)return!1;for(let c=0;c<g.g.length;c++)if(g.g[c]!=0)return!1;return!0}function U(g){return g.h==-1}i.l=function(g){return g=G(this,g),U(g)?-1:L(g)?0:1};function k(g){const c=g.g.length,f=[];for(let m=0;m<c;m++)f[m]=~g.g[m];return new u(f,~g.h).add(x)}i.abs=function(){return U(this)?k(this):this},i.add=function(g){const c=Math.max(this.g.length,g.g.length),f=[];let m=0;for(let p=0;p<=c;p++){let _=m+(this.i(p)&65535)+(g.i(p)&65535),l=(_>>>16)+(this.i(p)>>>16)+(g.i(p)>>>16);m=l>>>16,_&=65535,l&=65535,f[p]=l<<16|_}return new u(f,f[f.length-1]&-2147483648?-1:0)};function G(g,c){return g.add(k(c))}i.j=function(g){if(L(this)||L(g))return T;if(U(this))return U(g)?k(this).j(k(g)):k(k(this).j(g));if(U(g))return k(this.j(k(g)));if(this.l(H)<0&&g.l(H)<0)return E(this.m()*g.m());const c=this.g.length+g.g.length,f=[];for(var m=0;m<2*c;m++)f[m]=0;for(m=0;m<this.g.length;m++)for(let p=0;p<g.g.length;p++){const _=this.i(m)>>>16,l=this.i(m)&65535,V=g.i(p)>>>16,de=g.i(p)&65535;f[2*m+2*p]+=l*de,ee(f,2*m+2*p),f[2*m+2*p+1]+=_*de,ee(f,2*m+2*p+1),f[2*m+2*p+1]+=l*V,ee(f,2*m+2*p+1),f[2*m+2*p+2]+=_*V,ee(f,2*m+2*p+2)}for(g=0;g<c;g++)f[g]=f[2*g+1]<<16|f[2*g];for(g=c;g<2*c;g++)f[g]=0;return new u(f,0)};function ee(g,c){for(;(g[c]&65535)!=g[c];)g[c+1]+=g[c]>>>16,g[c]&=65535,c++}function te(g,c){this.g=g,this.h=c}function Ae(g,c){if(L(c))throw Error("division by zero");if(L(g))return new te(T,T);if(U(g))return c=Ae(k(g),c),new te(k(c.g),k(c.h));if(U(c))return c=Ae(g,k(c)),new te(k(c.g),c.h);if(g.g.length>30){if(U(g)||U(c))throw Error("slowDivide_ only works with positive integers.");for(var f=x,m=c;m.l(g)<=0;)f=ne(f),m=ne(m);var p=W(f,1),_=W(m,1);for(m=W(m,2),f=W(f,2);!L(m);){var l=_.add(m);l.l(g)<=0&&(p=p.add(f),_=l),m=W(m,1),f=W(f,1)}return c=G(g,p.j(c)),new te(p,c)}for(p=T;g.l(c)>=0;){for(f=Math.max(1,Math.floor(g.m()/c.m())),m=Math.ceil(Math.log(f)/Math.LN2),m=m<=48?1:Math.pow(2,m-48),_=E(f),l=_.j(c);U(l)||l.l(g)>0;)f-=m,_=E(f),l=_.j(c);L(_)&&(_=x),p=p.add(_),g=G(g,l)}return new te(p,g)}i.B=function(g){return Ae(this,g).h},i.and=function(g){const c=Math.max(this.g.length,g.g.length),f=[];for(let m=0;m<c;m++)f[m]=this.i(m)&g.i(m);return new u(f,this.h&g.h)},i.or=function(g){const c=Math.max(this.g.length,g.g.length),f=[];for(let m=0;m<c;m++)f[m]=this.i(m)|g.i(m);return new u(f,this.h|g.h)},i.xor=function(g){const c=Math.max(this.g.length,g.g.length),f=[];for(let m=0;m<c;m++)f[m]=this.i(m)^g.i(m);return new u(f,this.h^g.h)};function ne(g){const c=g.g.length+1,f=[];for(let m=0;m<c;m++)f[m]=g.i(m)<<1|g.i(m-1)>>>31;return new u(f,g.h)}function W(g,c){const f=c>>5;c%=32;const m=g.g.length-f,p=[];for(let _=0;_<m;_++)p[_]=c>0?g.i(_+f)>>>c|g.i(_+f+1)<<32-c:g.i(_+f);return new u(p,g.h)}o.prototype.digest=o.prototype.A,o.prototype.reset=o.prototype.u,o.prototype.update=o.prototype.v,Wa=o,u.prototype.add=u.prototype.add,u.prototype.multiply=u.prototype.j,u.prototype.modulo=u.prototype.B,u.prototype.compare=u.prototype.l,u.prototype.toNumber=u.prototype.m,u.prototype.toString=u.prototype.toString,u.prototype.getBits=u.prototype.i,u.fromNumber=E,u.fromString=O,za=u}).apply(typeof Zi<"u"?Zi:typeof self<"u"?self:typeof window<"u"?window:{});var St=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ka,Ga,Ja,Xa,Ya,qa,Qa,Za;(function(){var i,t=Object.defineProperty;function n(e){e=[typeof globalThis=="object"&&globalThis,e,typeof window=="object"&&window,typeof self=="object"&&self,typeof St=="object"&&St];for(var r=0;r<e.length;++r){var s=e[r];if(s&&s.Math==Math)return s}throw Error("Cannot find global object")}var o=n(this);function a(e,r){if(r)e:{var s=o;e=e.split(".");for(var h=0;h<e.length-1;h++){var y=e[h];if(!(y in s))break e;s=s[y]}e=e[e.length-1],h=s[e],r=r(h),r!=h&&r!=null&&t(s,e,{configurable:!0,writable:!0,value:r})}}a("Symbol.dispose",function(e){return e||Symbol("Symbol.dispose")}),a("Array.prototype.values",function(e){return e||function(){return this[Symbol.iterator]()}}),a("Object.entries",function(e){return e||function(r){var s=[],h;for(h in r)Object.prototype.hasOwnProperty.call(r,h)&&s.push([h,r[h]]);return s}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var d=d||{},u=this||self;function I(e){var r=typeof e;return r=="object"&&e!=null||r=="function"}function v(e,r,s){return e.call.apply(e.bind,arguments)}function E(e,r,s){return E=v,E.apply(null,arguments)}function O(e,r){var s=Array.prototype.slice.call(arguments,1);return function(){var h=s.slice();return h.push.apply(h,arguments),e.apply(this,h)}}function T(e,r){function s(){}s.prototype=r.prototype,e.Z=r.prototype,e.prototype=new s,e.prototype.constructor=e,e.Ob=function(h,y,w){for(var S=Array(arguments.length-2),b=2;b<arguments.length;b++)S[b-2]=arguments[b];return r.prototype[y].apply(h,S)}}var x=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?e=>e&&AsyncContext.Snapshot.wrap(e):e=>e;function H(e){const r=e.length;if(r>0){const s=Array(r);for(let h=0;h<r;h++)s[h]=e[h];return s}return[]}function L(e,r){for(let h=1;h<arguments.length;h++){const y=arguments[h];var s=typeof y;if(s=s!="object"?s:y?Array.isArray(y)?"array":s:"null",s=="array"||s=="object"&&typeof y.length=="number"){s=e.length||0;const w=y.length||0;e.length=s+w;for(let S=0;S<w;S++)e[s+S]=y[S]}else e.push(y)}}class U{constructor(r,s){this.i=r,this.j=s,this.h=0,this.g=null}get(){let r;return this.h>0?(this.h--,r=this.g,this.g=r.next,r.next=null):r=this.i(),r}}function k(e){u.setTimeout(()=>{throw e},0)}function G(){var e=g;let r=null;return e.g&&(r=e.g,e.g=e.g.next,e.g||(e.h=null),r.next=null),r}class ee{constructor(){this.h=this.g=null}add(r,s){const h=te.get();h.set(r,s),this.h?this.h.next=h:this.g=h,this.h=h}}var te=new U(()=>new Ae,e=>e.reset());class Ae{constructor(){this.next=this.g=this.h=null}set(r,s){this.h=r,this.g=s,this.next=null}reset(){this.next=this.g=this.h=null}}let ne,W=!1,g=new ee,c=()=>{const e=Promise.resolve(void 0);ne=()=>{e.then(f)}};function f(){for(var e;e=G();){try{e.h.call(e.g)}catch(s){k(s)}var r=te;r.j(e),r.h<100&&(r.h++,e.next=r.g,r.g=e)}W=!1}function m(){this.u=this.u,this.C=this.C}m.prototype.u=!1,m.prototype.dispose=function(){this.u||(this.u=!0,this.N())},m.prototype[Symbol.dispose]=function(){this.dispose()},m.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function p(e,r){this.type=e,this.g=this.target=r,this.defaultPrevented=!1}p.prototype.h=function(){this.defaultPrevented=!0};var _=(function(){if(!u.addEventListener||!Object.defineProperty)return!1;var e=!1,r=Object.defineProperty({},"passive",{get:function(){e=!0}});try{const s=()=>{};u.addEventListener("test",s,r),u.removeEventListener("test",s,r)}catch{}return e})();function l(e){return/^[\s\xa0]*$/.test(e)}function V(e,r){p.call(this,e?e.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,e&&this.init(e,r)}T(V,p),V.prototype.init=function(e,r){const s=this.type=e.type,h=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:null;this.target=e.target||e.srcElement,this.g=r,r=e.relatedTarget,r||(s=="mouseover"?r=e.fromElement:s=="mouseout"&&(r=e.toElement)),this.relatedTarget=r,h?(this.clientX=h.clientX!==void 0?h.clientX:h.pageX,this.clientY=h.clientY!==void 0?h.clientY:h.pageY,this.screenX=h.screenX||0,this.screenY=h.screenY||0):(this.clientX=e.clientX!==void 0?e.clientX:e.pageX,this.clientY=e.clientY!==void 0?e.clientY:e.pageY,this.screenX=e.screenX||0,this.screenY=e.screenY||0),this.button=e.button,this.key=e.key||"",this.ctrlKey=e.ctrlKey,this.altKey=e.altKey,this.shiftKey=e.shiftKey,this.metaKey=e.metaKey,this.pointerId=e.pointerId||0,this.pointerType=e.pointerType,this.state=e.state,this.i=e,e.defaultPrevented&&V.Z.h.call(this)},V.prototype.h=function(){V.Z.h.call(this);const e=this.i;e.preventDefault?e.preventDefault():e.returnValue=!1};var de="closure_listenable_"+(Math.random()*1e6|0),Rr=0;function Or(e,r,s,h,y){this.listener=e,this.proxy=null,this.src=r,this.type=s,this.capture=!!h,this.ha=y,this.key=++Rr,this.da=this.fa=!1}function at(e){e.da=!0,e.listener=null,e.proxy=null,e.src=null,e.ha=null}function ht(e,r,s){for(const h in e)r.call(s,e[h],h,e)}function Nr(e,r){for(const s in e)r.call(void 0,e[s],s,e)}function Pn(e){const r={};for(const s in e)r[s]=e[s];return r}const Rn="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function On(e,r){let s,h;for(let y=1;y<arguments.length;y++){h=arguments[y];for(s in h)e[s]=h[s];for(let w=0;w<Rn.length;w++)s=Rn[w],Object.prototype.hasOwnProperty.call(h,s)&&(e[s]=h[s])}}function ct(e){this.src=e,this.g={},this.h=0}ct.prototype.add=function(e,r,s,h,y){const w=e.toString();e=this.g[w],e||(e=this.g[w]=[],this.h++);const S=Ut(e,r,h,y);return S>-1?(r=e[S],s||(r.fa=!1)):(r=new Or(r,this.src,w,!!h,y),r.fa=s,e.push(r)),r};function Mt(e,r){const s=r.type;if(s in e.g){var h=e.g[s],y=Array.prototype.indexOf.call(h,r,void 0),w;(w=y>=0)&&Array.prototype.splice.call(h,y,1),w&&(at(r),e.g[s].length==0&&(delete e.g[s],e.h--))}}function Ut(e,r,s,h){for(let y=0;y<e.length;++y){const w=e[y];if(!w.da&&w.listener==r&&w.capture==!!s&&w.ha==h)return y}return-1}var xt="closure_lm_"+(Math.random()*1e6|0),Ft={};function Nn(e,r,s,h,y){if(Array.isArray(r)){for(let w=0;w<r.length;w++)Nn(e,r[w],s,h,y);return null}return s=Ln(s),e&&e[de]?e.J(r,s,I(h)?!!h.capture:!1,y):kr(e,r,s,!1,h,y)}function kr(e,r,s,h,y,w){if(!r)throw Error("Invalid event type");const S=I(y)?!!y.capture:!!y;let b=jt(e);if(b||(e[xt]=b=new ct(e)),s=b.add(r,s,h,S,w),s.proxy)return s;if(h=Dr(),s.proxy=h,h.src=e,h.listener=s,e.addEventListener)_||(y=S),y===void 0&&(y=!1),e.addEventListener(r.toString(),h,y);else if(e.attachEvent)e.attachEvent(Dn(r.toString()),h);else if(e.addListener&&e.removeListener)e.addListener(h);else throw Error("addEventListener and attachEvent are unavailable.");return s}function Dr(){function e(s){return r.call(e.src,e.listener,s)}const r=Lr;return e}function kn(e,r,s,h,y){if(Array.isArray(r))for(var w=0;w<r.length;w++)kn(e,r[w],s,h,y);else h=I(h)?!!h.capture:!!h,s=Ln(s),e&&e[de]?(e=e.i,w=String(r).toString(),w in e.g&&(r=e.g[w],s=Ut(r,s,h,y),s>-1&&(at(r[s]),Array.prototype.splice.call(r,s,1),r.length==0&&(delete e.g[w],e.h--)))):e&&(e=jt(e))&&(r=e.g[r.toString()],e=-1,r&&(e=Ut(r,s,h,y)),(s=e>-1?r[e]:null)&&Bt(s))}function Bt(e){if(typeof e!="number"&&e&&!e.da){var r=e.src;if(r&&r[de])Mt(r.i,e);else{var s=e.type,h=e.proxy;r.removeEventListener?r.removeEventListener(s,h,e.capture):r.detachEvent?r.detachEvent(Dn(s),h):r.addListener&&r.removeListener&&r.removeListener(h),(s=jt(r))?(Mt(s,e),s.h==0&&(s.src=null,r[xt]=null)):at(e)}}}function Dn(e){return e in Ft?Ft[e]:Ft[e]="on"+e}function Lr(e,r){if(e.da)e=!0;else{r=new V(r,this);const s=e.listener,h=e.ha||e.src;e.fa&&Bt(e),e=s.call(h,r)}return e}function jt(e){return e=e[xt],e instanceof ct?e:null}var Ht="__closure_events_fn_"+(Math.random()*1e9>>>0);function Ln(e){return typeof e=="function"?e:(e[Ht]||(e[Ht]=function(r){return e.handleEvent(r)}),e[Ht])}function F(){m.call(this),this.i=new ct(this),this.M=this,this.G=null}T(F,m),F.prototype[de]=!0,F.prototype.removeEventListener=function(e,r,s,h){kn(this,e,r,s,h)};function B(e,r){var s,h=e.G;if(h)for(s=[];h;h=h.G)s.push(h);if(e=e.M,h=r.type||r,typeof r=="string")r=new p(r,e);else if(r instanceof p)r.target=r.target||e;else{var y=r;r=new p(h,e),On(r,y)}y=!0;let w,S;if(s)for(S=s.length-1;S>=0;S--)w=r.g=s[S],y=lt(w,h,!0,r)&&y;if(w=r.g=e,y=lt(w,h,!0,r)&&y,y=lt(w,h,!1,r)&&y,s)for(S=0;S<s.length;S++)w=r.g=s[S],y=lt(w,h,!1,r)&&y}F.prototype.N=function(){if(F.Z.N.call(this),this.i){var e=this.i;for(const r in e.g){const s=e.g[r];for(let h=0;h<s.length;h++)at(s[h]);delete e.g[r],e.h--}}this.G=null},F.prototype.J=function(e,r,s,h){return this.i.add(String(e),r,!1,s,h)},F.prototype.K=function(e,r,s,h){return this.i.add(String(e),r,!0,s,h)};function lt(e,r,s,h){if(r=e.i.g[String(r)],!r)return!0;r=r.concat();let y=!0;for(let w=0;w<r.length;++w){const S=r[w];if(S&&!S.da&&S.capture==s){const b=S.listener,D=S.ha||S.src;S.fa&&Mt(e.i,S),y=b.call(D,h)!==!1&&y}}return y&&!h.defaultPrevented}function Mr(e,r){if(typeof e!="function")if(e&&typeof e.handleEvent=="function")e=E(e.handleEvent,e);else throw Error("Invalid listener argument");return Number(r)>2147483647?-1:u.setTimeout(e,r||0)}function Mn(e){e.g=Mr(()=>{e.g=null,e.i&&(e.i=!1,Mn(e))},e.l);const r=e.h;e.h=null,e.m.apply(null,r)}class Ur extends m{constructor(r,s){super(),this.m=r,this.l=s,this.h=null,this.i=!1,this.g=null}j(r){this.h=arguments,this.g?this.i=!0:Mn(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Me(e){m.call(this),this.h=e,this.g={}}T(Me,m);var Un=[];function xn(e){ht(e.g,function(r,s){this.g.hasOwnProperty(s)&&Bt(r)},e),e.g={}}Me.prototype.N=function(){Me.Z.N.call(this),xn(this)},Me.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Vt=u.JSON.stringify,xr=u.JSON.parse,Fr=class{stringify(e){return u.JSON.stringify(e,void 0)}parse(e){return u.JSON.parse(e,void 0)}};function Fn(){}function Bn(){}var Ue={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function $t(){p.call(this,"d")}T($t,p);function zt(){p.call(this,"c")}T(zt,p);var pe={},jn=null;function ut(){return jn=jn||new F}pe.Ia="serverreachability";function Hn(e){p.call(this,pe.Ia,e)}T(Hn,p);function xe(e){const r=ut();B(r,new Hn(r))}pe.STAT_EVENT="statevent";function Vn(e,r){p.call(this,pe.STAT_EVENT,e),this.stat=r}T(Vn,p);function j(e){const r=ut();B(r,new Vn(r,e))}pe.Ja="timingevent";function $n(e,r){p.call(this,pe.Ja,e),this.size=r}T($n,p);function Fe(e,r){if(typeof e!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){e()},r)}function Be(){this.g=!0}Be.prototype.ua=function(){this.g=!1};function Br(e,r,s,h,y,w){e.info(function(){if(e.g)if(w){var S="",b=w.split("&");for(let C=0;C<b.length;C++){var D=b[C].split("=");if(D.length>1){const M=D[0];D=D[1];const X=M.split("_");S=X.length>=2&&X[1]=="type"?S+(M+"="+D+"&"):S+(M+"=redacted&")}}}else S=null;else S=w;return"XMLHTTP REQ ("+h+") [attempt "+y+"]: "+r+`
`+s+`
`+S})}function jr(e,r,s,h,y,w,S){e.info(function(){return"XMLHTTP RESP ("+h+") [ attempt "+y+"]: "+r+`
`+s+`
`+w+" "+S})}function Ce(e,r,s,h){e.info(function(){return"XMLHTTP TEXT ("+r+"): "+Vr(e,s)+(h?" "+h:"")})}function Hr(e,r){e.info(function(){return"TIMEOUT: "+r})}Be.prototype.info=function(){};function Vr(e,r){if(!e.g)return r;if(!r)return null;try{const w=JSON.parse(r);if(w){for(e=0;e<w.length;e++)if(Array.isArray(w[e])){var s=w[e];if(!(s.length<2)){var h=s[1];if(Array.isArray(h)&&!(h.length<1)){var y=h[0];if(y!="noop"&&y!="stop"&&y!="close")for(let S=1;S<h.length;S++)h[S]=""}}}}return Vt(w)}catch{return r}}var ft={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},zn={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Wn;function Wt(){}T(Wt,Fn),Wt.prototype.g=function(){return new XMLHttpRequest},Wn=new Wt;function je(e){return encodeURIComponent(String(e))}function $r(e){var r=1;e=e.split(":");const s=[];for(;r>0&&e.length;)s.push(e.shift()),r--;return e.length&&s.push(e.join(":")),s}function ie(e,r,s,h){this.j=e,this.i=r,this.l=s,this.S=h||1,this.V=new Me(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Kn}function Kn(){this.i=null,this.g="",this.h=!1}var Gn={},Kt={};function Gt(e,r,s){e.M=1,e.A=pt(J(r)),e.u=s,e.R=!0,Jn(e,null)}function Jn(e,r){e.F=Date.now(),dt(e),e.B=J(e.A);var s=e.B,h=e.S;Array.isArray(h)||(h=[String(h)]),ai(s.i,"t",h),e.C=0,s=e.j.L,e.h=new Kn,e.g=bi(e.j,s?r:null,!e.u),e.P>0&&(e.O=new Ur(E(e.Y,e,e.g),e.P)),r=e.V,s=e.g,h=e.ba;var y="readystatechange";Array.isArray(y)||(y&&(Un[0]=y.toString()),y=Un);for(let w=0;w<y.length;w++){const S=Nn(s,y[w],h||r.handleEvent,!1,r.h||r);if(!S)break;r.g[S.key]=S}r=e.J?Pn(e.J):{},e.u?(e.v||(e.v="POST"),r["Content-Type"]="application/x-www-form-urlencoded",e.g.ea(e.B,e.v,e.u,r)):(e.v="GET",e.g.ea(e.B,e.v,null,r)),xe(),Br(e.i,e.v,e.B,e.l,e.S,e.u)}ie.prototype.ba=function(e){e=e.target;const r=this.O;r&&oe(e)==3?r.j():this.Y(e)},ie.prototype.Y=function(e){try{if(e==this.g)e:{const b=oe(this.g),D=this.g.ya(),C=this.g.ca();if(!(b<3)&&(b!=3||this.g&&(this.h.h||this.g.la()||pi(this.g)))){this.K||b!=4||D==7||(D==8||C<=0?xe(3):xe(2)),Jt(this);var r=this.g.ca();this.X=r;var s=zr(this);if(this.o=r==200,jr(this.i,this.v,this.B,this.l,this.S,b,r),this.o){if(this.U&&!this.L){t:{if(this.g){var h,y=this.g;if((h=y.g?y.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!l(h)){var w=h;break t}}w=null}if(e=w)Ce(this.i,this.l,e,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Xt(this,e);else{this.o=!1,this.m=3,j(12),ge(this),He(this);break e}}if(this.R){e=!0;let M;for(;!this.K&&this.C<s.length;)if(M=Wr(this,s),M==Kt){b==4&&(this.m=4,j(14),e=!1),Ce(this.i,this.l,null,"[Incomplete Response]");break}else if(M==Gn){this.m=4,j(15),Ce(this.i,this.l,s,"[Invalid Chunk]"),e=!1;break}else Ce(this.i,this.l,M,null),Xt(this,M);if(Xn(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),b!=4||s.length!=0||this.h.h||(this.m=1,j(16),e=!1),this.o=this.o&&e,!e)Ce(this.i,this.l,s,"[Invalid Chunked Response]"),ge(this),He(this);else if(s.length>0&&!this.W){this.W=!0;var S=this.j;S.g==this&&S.aa&&!S.P&&(S.j.info("Great, no buffering proxy detected. Bytes received: "+s.length),rn(S),S.P=!0,j(11))}}else Ce(this.i,this.l,s,null),Xt(this,s);b==4&&ge(this),this.o&&!this.K&&(b==4?Ii(this.j,this):(this.o=!1,dt(this)))}else ss(this.g),r==400&&s.indexOf("Unknown SID")>0?(this.m=3,j(12)):(this.m=0,j(13)),ge(this),He(this)}}}catch{}finally{}};function zr(e){if(!Xn(e))return e.g.la();const r=pi(e.g);if(r==="")return"";let s="";const h=r.length,y=oe(e.g)==4;if(!e.h.i){if(typeof TextDecoder>"u")return ge(e),He(e),"";e.h.i=new u.TextDecoder}for(let w=0;w<h;w++)e.h.h=!0,s+=e.h.i.decode(r[w],{stream:!(y&&w==h-1)});return r.length=0,e.h.g+=s,e.C=0,e.h.g}function Xn(e){return e.g?e.v=="GET"&&e.M!=2&&e.j.Aa:!1}function Wr(e,r){var s=e.C,h=r.indexOf(`
`,s);return h==-1?Kt:(s=Number(r.substring(s,h)),isNaN(s)?Gn:(h+=1,h+s>r.length?Kt:(r=r.slice(h,h+s),e.C=h+s,r)))}ie.prototype.cancel=function(){this.K=!0,ge(this)};function dt(e){e.T=Date.now()+e.H,Yn(e,e.H)}function Yn(e,r){if(e.D!=null)throw Error("WatchDog timer not null");e.D=Fe(E(e.aa,e),r)}function Jt(e){e.D&&(u.clearTimeout(e.D),e.D=null)}ie.prototype.aa=function(){this.D=null;const e=Date.now();e-this.T>=0?(Hr(this.i,this.B),this.M!=2&&(xe(),j(17)),ge(this),this.m=2,He(this)):Yn(this,this.T-e)};function He(e){e.j.I==0||e.K||Ii(e.j,e)}function ge(e){Jt(e);var r=e.O;r&&typeof r.dispose=="function"&&r.dispose(),e.O=null,xn(e.V),e.g&&(r=e.g,e.g=null,r.abort(),r.dispose())}function Xt(e,r){try{var s=e.j;if(s.I!=0&&(s.g==e||Yt(s.h,e))){if(!e.L&&Yt(s.h,e)&&s.I==3){try{var h=s.Ba.g.parse(r)}catch{h=null}if(Array.isArray(h)&&h.length==3){var y=h;if(y[0]==0){e:if(!s.v){if(s.g)if(s.g.F+3e3<e.F)wt(s),yt(s);else break e;nn(s),j(18)}}else s.xa=y[1],0<s.xa-s.K&&y[2]<37500&&s.F&&s.A==0&&!s.C&&(s.C=Fe(E(s.Va,s),6e3));Zn(s.h)<=1&&s.ta&&(s.ta=void 0)}else ye(s,11)}else if((e.L||s.g==e)&&wt(s),!l(r))for(y=s.Ba.g.parse(r),r=0;r<y.length;r++){let C=y[r];const M=C[0];if(!(M<=s.K))if(s.K=M,C=C[1],s.I==2)if(C[0]=="c"){s.M=C[1],s.ba=C[2];const X=C[3];X!=null&&(s.ka=X,s.j.info("VER="+s.ka));const _e=C[4];_e!=null&&(s.za=_e,s.j.info("SVER="+s.za));const ae=C[5];ae!=null&&typeof ae=="number"&&ae>0&&(h=1.5*ae,s.O=h,s.j.info("backChannelRequestTimeoutMs_="+h)),h=s;const he=e.g;if(he){const It=he.g?he.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(It){var w=h.h;w.g||It.indexOf("spdy")==-1&&It.indexOf("quic")==-1&&It.indexOf("h2")==-1||(w.j=w.l,w.g=new Set,w.h&&(qt(w,w.h),w.h=null))}if(h.G){const sn=he.g?he.g.getResponseHeader("X-HTTP-Session-Id"):null;sn&&(h.wa=sn,R(h.J,h.G,sn))}}s.I=3,s.l&&s.l.ra(),s.aa&&(s.T=Date.now()-e.F,s.j.info("Handshake RTT: "+s.T+"ms")),h=s;var S=e;if(h.na=Ti(h,h.L?h.ba:null,h.W),S.L){ei(h.h,S);var b=S,D=h.O;D&&(b.H=D),b.D&&(Jt(b),dt(b)),h.g=S}else wi(h);s.i.length>0&&_t(s)}else C[0]!="stop"&&C[0]!="close"||ye(s,7);else s.I==3&&(C[0]=="stop"||C[0]=="close"?C[0]=="stop"?ye(s,7):tn(s):C[0]!="noop"&&s.l&&s.l.qa(C),s.A=0)}}xe(4)}catch{}}var Kr=class{constructor(e,r){this.g=e,this.map=r}};function qn(e){this.l=e||10,u.PerformanceNavigationTiming?(e=u.performance.getEntriesByType("navigation"),e=e.length>0&&(e[0].nextHopProtocol=="hq"||e[0].nextHopProtocol=="h2")):e=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=e?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Qn(e){return e.h?!0:e.g?e.g.size>=e.j:!1}function Zn(e){return e.h?1:e.g?e.g.size:0}function Yt(e,r){return e.h?e.h==r:e.g?e.g.has(r):!1}function qt(e,r){e.g?e.g.add(r):e.h=r}function ei(e,r){e.h&&e.h==r?e.h=null:e.g&&e.g.has(r)&&e.g.delete(r)}qn.prototype.cancel=function(){if(this.i=ti(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const e of this.g.values())e.cancel();this.g.clear()}};function ti(e){if(e.h!=null)return e.i.concat(e.h.G);if(e.g!=null&&e.g.size!==0){let r=e.i;for(const s of e.g.values())r=r.concat(s.G);return r}return H(e.i)}var ni=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Gr(e,r){if(e){e=e.split("&");for(let s=0;s<e.length;s++){const h=e[s].indexOf("=");let y,w=null;h>=0?(y=e[s].substring(0,h),w=e[s].substring(h+1)):y=e[s],r(y,w?decodeURIComponent(w.replace(/\+/g," ")):"")}}}function re(e){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let r;e instanceof re?(this.l=e.l,Ve(this,e.j),this.o=e.o,this.g=e.g,$e(this,e.u),this.h=e.h,Qt(this,hi(e.i)),this.m=e.m):e&&(r=String(e).match(ni))?(this.l=!1,Ve(this,r[1]||"",!0),this.o=ze(r[2]||""),this.g=ze(r[3]||"",!0),$e(this,r[4]),this.h=ze(r[5]||"",!0),Qt(this,r[6]||"",!0),this.m=ze(r[7]||"")):(this.l=!1,this.i=new Ke(null,this.l))}re.prototype.toString=function(){const e=[];var r=this.j;r&&e.push(We(r,ii,!0),":");var s=this.g;return(s||r=="file")&&(e.push("//"),(r=this.o)&&e.push(We(r,ii,!0),"@"),e.push(je(s).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s=this.u,s!=null&&e.push(":",String(s))),(s=this.h)&&(this.g&&s.charAt(0)!="/"&&e.push("/"),e.push(We(s,s.charAt(0)=="/"?Yr:Xr,!0))),(s=this.i.toString())&&e.push("?",s),(s=this.m)&&e.push("#",We(s,Qr)),e.join("")},re.prototype.resolve=function(e){const r=J(this);let s=!!e.j;s?Ve(r,e.j):s=!!e.o,s?r.o=e.o:s=!!e.g,s?r.g=e.g:s=e.u!=null;var h=e.h;if(s)$e(r,e.u);else if(s=!!e.h){if(h.charAt(0)!="/")if(this.g&&!this.h)h="/"+h;else{var y=r.h.lastIndexOf("/");y!=-1&&(h=r.h.slice(0,y+1)+h)}if(y=h,y==".."||y==".")h="";else if(y.indexOf("./")!=-1||y.indexOf("/.")!=-1){h=y.lastIndexOf("/",0)==0,y=y.split("/");const w=[];for(let S=0;S<y.length;){const b=y[S++];b=="."?h&&S==y.length&&w.push(""):b==".."?((w.length>1||w.length==1&&w[0]!="")&&w.pop(),h&&S==y.length&&w.push("")):(w.push(b),h=!0)}h=w.join("/")}else h=y}return s?r.h=h:s=e.i.toString()!=="",s?Qt(r,hi(e.i)):s=!!e.m,s&&(r.m=e.m),r};function J(e){return new re(e)}function Ve(e,r,s){e.j=s?ze(r,!0):r,e.j&&(e.j=e.j.replace(/:$/,""))}function $e(e,r){if(r){if(r=Number(r),isNaN(r)||r<0)throw Error("Bad port number "+r);e.u=r}else e.u=null}function Qt(e,r,s){r instanceof Ke?(e.i=r,Zr(e.i,e.l)):(s||(r=We(r,qr)),e.i=new Ke(r,e.l))}function R(e,r,s){e.i.set(r,s)}function pt(e){return R(e,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),e}function ze(e,r){return e?r?decodeURI(e.replace(/%25/g,"%2525")):decodeURIComponent(e):""}function We(e,r,s){return typeof e=="string"?(e=encodeURI(e).replace(r,Jr),s&&(e=e.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),e):null}function Jr(e){return e=e.charCodeAt(0),"%"+(e>>4&15).toString(16)+(e&15).toString(16)}var ii=/[#\/\?@]/g,Xr=/[#\?:]/g,Yr=/[#\?]/g,qr=/[#\?@]/g,Qr=/#/g;function Ke(e,r){this.h=this.g=null,this.i=e||null,this.j=!!r}function me(e){e.g||(e.g=new Map,e.h=0,e.i&&Gr(e.i,function(r,s){e.add(decodeURIComponent(r.replace(/\+/g," ")),s)}))}i=Ke.prototype,i.add=function(e,r){me(this),this.i=null,e=Pe(this,e);let s=this.g.get(e);return s||this.g.set(e,s=[]),s.push(r),this.h+=1,this};function ri(e,r){me(e),r=Pe(e,r),e.g.has(r)&&(e.i=null,e.h-=e.g.get(r).length,e.g.delete(r))}function si(e,r){return me(e),r=Pe(e,r),e.g.has(r)}i.forEach=function(e,r){me(this),this.g.forEach(function(s,h){s.forEach(function(y){e.call(r,y,h,this)},this)},this)};function oi(e,r){me(e);let s=[];if(typeof r=="string")si(e,r)&&(s=s.concat(e.g.get(Pe(e,r))));else for(e=Array.from(e.g.values()),r=0;r<e.length;r++)s=s.concat(e[r]);return s}i.set=function(e,r){return me(this),this.i=null,e=Pe(this,e),si(this,e)&&(this.h-=this.g.get(e).length),this.g.set(e,[r]),this.h+=1,this},i.get=function(e,r){return e?(e=oi(this,e),e.length>0?String(e[0]):r):r};function ai(e,r,s){ri(e,r),s.length>0&&(e.i=null,e.g.set(Pe(e,r),H(s)),e.h+=s.length)}i.toString=function(){if(this.i)return this.i;if(!this.g)return"";const e=[],r=Array.from(this.g.keys());for(let h=0;h<r.length;h++){var s=r[h];const y=je(s);s=oi(this,s);for(let w=0;w<s.length;w++){let S=y;s[w]!==""&&(S+="="+je(s[w])),e.push(S)}}return this.i=e.join("&")};function hi(e){const r=new Ke;return r.i=e.i,e.g&&(r.g=new Map(e.g),r.h=e.h),r}function Pe(e,r){return r=String(r),e.j&&(r=r.toLowerCase()),r}function Zr(e,r){r&&!e.j&&(me(e),e.i=null,e.g.forEach(function(s,h){const y=h.toLowerCase();h!=y&&(ri(this,h),ai(this,y,s))},e)),e.j=r}function es(e,r){const s=new Be;if(u.Image){const h=new Image;h.onload=O(se,s,"TestLoadImage: loaded",!0,r,h),h.onerror=O(se,s,"TestLoadImage: error",!1,r,h),h.onabort=O(se,s,"TestLoadImage: abort",!1,r,h),h.ontimeout=O(se,s,"TestLoadImage: timeout",!1,r,h),u.setTimeout(function(){h.ontimeout&&h.ontimeout()},1e4),h.src=e}else r(!1)}function ts(e,r){const s=new Be,h=new AbortController,y=setTimeout(()=>{h.abort(),se(s,"TestPingServer: timeout",!1,r)},1e4);fetch(e,{signal:h.signal}).then(w=>{clearTimeout(y),w.ok?se(s,"TestPingServer: ok",!0,r):se(s,"TestPingServer: server error",!1,r)}).catch(()=>{clearTimeout(y),se(s,"TestPingServer: error",!1,r)})}function se(e,r,s,h,y){try{y&&(y.onload=null,y.onerror=null,y.onabort=null,y.ontimeout=null),h(s)}catch{}}function ns(){this.g=new Fr}function Zt(e){this.i=e.Sb||null,this.h=e.ab||!1}T(Zt,Fn),Zt.prototype.g=function(){return new gt(this.i,this.h)};function gt(e,r){F.call(this),this.H=e,this.o=r,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}T(gt,F),i=gt.prototype,i.open=function(e,r){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=e,this.D=r,this.readyState=1,Je(this)},i.send=function(e){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const r={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};e&&(r.body=e),(this.H||u).fetch(new Request(this.D,r)).then(this.Pa.bind(this),this.ga.bind(this))},i.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ge(this)),this.readyState=0},i.Pa=function(e){if(this.g&&(this.l=e,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=e.headers,this.readyState=2,Je(this)),this.g&&(this.readyState=3,Je(this),this.g)))if(this.responseType==="arraybuffer")e.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream<"u"&&"body"in e){if(this.j=e.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;ci(this)}else e.text().then(this.Oa.bind(this),this.ga.bind(this))};function ci(e){e.j.read().then(e.Ma.bind(e)).catch(e.ga.bind(e))}i.Ma=function(e){if(this.g){if(this.o&&e.value)this.response.push(e.value);else if(!this.o){var r=e.value?e.value:new Uint8Array(0);(r=this.B.decode(r,{stream:!e.done}))&&(this.response=this.responseText+=r)}e.done?Ge(this):Je(this),this.readyState==3&&ci(this)}},i.Oa=function(e){this.g&&(this.response=this.responseText=e,Ge(this))},i.Na=function(e){this.g&&(this.response=e,Ge(this))},i.ga=function(){this.g&&Ge(this)};function Ge(e){e.readyState=4,e.l=null,e.j=null,e.B=null,Je(e)}i.setRequestHeader=function(e,r){this.A.append(e,r)},i.getResponseHeader=function(e){return this.h&&this.h.get(e.toLowerCase())||""},i.getAllResponseHeaders=function(){if(!this.h)return"";const e=[],r=this.h.entries();for(var s=r.next();!s.done;)s=s.value,e.push(s[0]+": "+s[1]),s=r.next();return e.join(`\r
`)};function Je(e){e.onreadystatechange&&e.onreadystatechange.call(e)}Object.defineProperty(gt.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(e){this.m=e?"include":"same-origin"}});function li(e){let r="";return ht(e,function(s,h){r+=h,r+=":",r+=s,r+=`\r
`}),r}function en(e,r,s){e:{for(h in s){var h=!1;break e}h=!0}h||(s=li(s),typeof e=="string"?s!=null&&je(s):R(e,r,s))}function N(e){F.call(this),this.headers=new Map,this.L=e||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}T(N,F);var is=/^https?$/i,rs=["POST","PUT"];i=N.prototype,i.Fa=function(e){this.H=e},i.ea=function(e,r,s,h){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+e);r=r?r.toUpperCase():"GET",this.D=e,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Wn.g(),this.g.onreadystatechange=x(E(this.Ca,this));try{this.B=!0,this.g.open(r,String(e),!0),this.B=!1}catch(w){ui(this,w);return}if(e=s||"",s=new Map(this.headers),h)if(Object.getPrototypeOf(h)===Object.prototype)for(var y in h)s.set(y,h[y]);else if(typeof h.keys=="function"&&typeof h.get=="function")for(const w of h.keys())s.set(w,h.get(w));else throw Error("Unknown input type for opt_headers: "+String(h));h=Array.from(s.keys()).find(w=>w.toLowerCase()=="content-type"),y=u.FormData&&e instanceof u.FormData,!(Array.prototype.indexOf.call(rs,r,void 0)>=0)||h||y||s.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[w,S]of s)this.g.setRequestHeader(w,S);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(e),this.v=!1}catch(w){ui(this,w)}};function ui(e,r){e.h=!1,e.g&&(e.j=!0,e.g.abort(),e.j=!1),e.l=r,e.o=5,fi(e),mt(e)}function fi(e){e.A||(e.A=!0,B(e,"complete"),B(e,"error"))}i.abort=function(e){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=e||7,B(this,"complete"),B(this,"abort"),mt(this))},i.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),mt(this,!0)),N.Z.N.call(this)},i.Ca=function(){this.u||(this.B||this.v||this.j?di(this):this.Xa())},i.Xa=function(){di(this)};function di(e){if(e.h&&typeof d<"u"){if(e.v&&oe(e)==4)setTimeout(e.Ca.bind(e),0);else if(B(e,"readystatechange"),oe(e)==4){e.h=!1;try{const w=e.ca();e:switch(w){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var r=!0;break e;default:r=!1}var s;if(!(s=r)){var h;if(h=w===0){let S=String(e.D).match(ni)[1]||null;!S&&u.self&&u.self.location&&(S=u.self.location.protocol.slice(0,-1)),h=!is.test(S?S.toLowerCase():"")}s=h}if(s)B(e,"complete"),B(e,"success");else{e.o=6;try{var y=oe(e)>2?e.g.statusText:""}catch{y=""}e.l=y+" ["+e.ca()+"]",fi(e)}}finally{mt(e)}}}}function mt(e,r){if(e.g){e.m&&(clearTimeout(e.m),e.m=null);const s=e.g;e.g=null,r||B(e,"ready");try{s.onreadystatechange=null}catch{}}}i.isActive=function(){return!!this.g};function oe(e){return e.g?e.g.readyState:0}i.ca=function(){try{return oe(this)>2?this.g.status:-1}catch{return-1}},i.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},i.La=function(e){if(this.g){var r=this.g.responseText;return e&&r.indexOf(e)==0&&(r=r.substring(e.length)),xr(r)}};function pi(e){try{if(!e.g)return null;if("response"in e.g)return e.g.response;switch(e.F){case"":case"text":return e.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in e.g)return e.g.mozResponseArrayBuffer}return null}catch{return null}}function ss(e){const r={};e=(e.g&&oe(e)>=2&&e.g.getAllResponseHeaders()||"").split(`\r
`);for(let h=0;h<e.length;h++){if(l(e[h]))continue;var s=$r(e[h]);const y=s[0];if(s=s[1],typeof s!="string")continue;s=s.trim();const w=r[y]||[];r[y]=w,w.push(s)}Nr(r,function(h){return h.join(", ")})}i.ya=function(){return this.o},i.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Xe(e,r,s){return s&&s.internalChannelParams&&s.internalChannelParams[e]||r}function gi(e){this.za=0,this.i=[],this.j=new Be,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Xe("failFast",!1,e),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Xe("baseRetryDelayMs",5e3,e),this.Za=Xe("retryDelaySeedMs",1e4,e),this.Ta=Xe("forwardChannelMaxRetries",2,e),this.va=Xe("forwardChannelRequestTimeoutMs",2e4,e),this.ma=e&&e.xmlHttpFactory||void 0,this.Ua=e&&e.Rb||void 0,this.Aa=e&&e.useFetchStreams||!1,this.O=void 0,this.L=e&&e.supportsCrossDomainXhr||!1,this.M="",this.h=new qn(e&&e.concurrentRequestLimit),this.Ba=new ns,this.S=e&&e.fastHandshake||!1,this.R=e&&e.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=e&&e.Pb||!1,e&&e.ua&&this.j.ua(),e&&e.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&e&&e.detectBufferingProxy||!1,this.ia=void 0,e&&e.longPollingTimeout&&e.longPollingTimeout>0&&(this.ia=e.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}i=gi.prototype,i.ka=8,i.I=1,i.connect=function(e,r,s,h){j(0),this.W=e,this.H=r||{},s&&h!==void 0&&(this.H.OSID=s,this.H.OAID=h),this.F=this.X,this.J=Ti(this,null,this.W),_t(this)};function tn(e){if(mi(e),e.I==3){var r=e.V++,s=J(e.J);if(R(s,"SID",e.M),R(s,"RID",r),R(s,"TYPE","terminate"),Ye(e,s),r=new ie(e,e.j,r),r.M=2,r.A=pt(J(s)),s=!1,u.navigator&&u.navigator.sendBeacon)try{s=u.navigator.sendBeacon(r.A.toString(),"")}catch{}!s&&u.Image&&(new Image().src=r.A,s=!0),s||(r.g=bi(r.j,null),r.g.ea(r.A)),r.F=Date.now(),dt(r)}Si(e)}function yt(e){e.g&&(rn(e),e.g.cancel(),e.g=null)}function mi(e){yt(e),e.v&&(u.clearTimeout(e.v),e.v=null),wt(e),e.h.cancel(),e.m&&(typeof e.m=="number"&&u.clearTimeout(e.m),e.m=null)}function _t(e){if(!Qn(e.h)&&!e.m){e.m=!0;var r=e.Ea;ne||c(),W||(ne(),W=!0),g.add(r,e),e.D=0}}function os(e,r){return Zn(e.h)>=e.h.j-(e.m?1:0)?!1:e.m?(e.i=r.G.concat(e.i),!0):e.I==1||e.I==2||e.D>=(e.Sa?0:e.Ta)?!1:(e.m=Fe(E(e.Ea,e,r),Ei(e,e.D)),e.D++,!0)}i.Ea=function(e){if(this.m)if(this.m=null,this.I==1){if(!e){this.V=Math.floor(Math.random()*1e5),e=this.V++;const y=new ie(this,this.j,e);let w=this.o;if(this.U&&(w?(w=Pn(w),On(w,this.U)):w=this.U),this.u!==null||this.R||(y.J=w,w=null),this.S)e:{for(var r=0,s=0;s<this.i.length;s++){t:{var h=this.i[s];if("__data__"in h.map&&(h=h.map.__data__,typeof h=="string")){h=h.length;break t}h=void 0}if(h===void 0)break;if(r+=h,r>4096){r=s;break e}if(r===4096||s===this.i.length-1){r=s+1;break e}}r=1e3}else r=1e3;r=_i(this,y,r),s=J(this.J),R(s,"RID",e),R(s,"CVER",22),this.G&&R(s,"X-HTTP-Session-Id",this.G),Ye(this,s),w&&(this.R?r="headers="+je(li(w))+"&"+r:this.u&&en(s,this.u,w)),qt(this.h,y),this.Ra&&R(s,"TYPE","init"),this.S?(R(s,"$req",r),R(s,"SID","null"),y.U=!0,Gt(y,s,null)):Gt(y,s,r),this.I=2}}else this.I==3&&(e?yi(this,e):this.i.length==0||Qn(this.h)||yi(this))};function yi(e,r){var s;r?s=r.l:s=e.V++;const h=J(e.J);R(h,"SID",e.M),R(h,"RID",s),R(h,"AID",e.K),Ye(e,h),e.u&&e.o&&en(h,e.u,e.o),s=new ie(e,e.j,s,e.D+1),e.u===null&&(s.J=e.o),r&&(e.i=r.G.concat(e.i)),r=_i(e,s,1e3),s.H=Math.round(e.va*.5)+Math.round(e.va*.5*Math.random()),qt(e.h,s),Gt(s,h,r)}function Ye(e,r){e.H&&ht(e.H,function(s,h){R(r,h,s)}),e.l&&ht({},function(s,h){R(r,h,s)})}function _i(e,r,s){s=Math.min(e.i.length,s);const h=e.l?E(e.l.Ka,e.l,e):null;e:{var y=e.i;let b=-1;for(;;){const D=["count="+s];b==-1?s>0?(b=y[0].g,D.push("ofs="+b)):b=0:D.push("ofs="+b);let C=!0;for(let M=0;M<s;M++){var w=y[M].g;const X=y[M].map;if(w-=b,w<0)b=Math.max(0,y[M].g-100),C=!1;else try{w="req"+w+"_"||"";try{var S=X instanceof Map?X:Object.entries(X);for(const[_e,ae]of S){let he=ae;I(ae)&&(he=Vt(ae)),D.push(w+_e+"="+encodeURIComponent(he))}}catch(_e){throw D.push(w+"type="+encodeURIComponent("_badmap")),_e}}catch{h&&h(X)}}if(C){S=D.join("&");break e}}S=void 0}return e=e.i.splice(0,s),r.G=e,S}function wi(e){if(!e.g&&!e.v){e.Y=1;var r=e.Da;ne||c(),W||(ne(),W=!0),g.add(r,e),e.A=0}}function nn(e){return e.g||e.v||e.A>=3?!1:(e.Y++,e.v=Fe(E(e.Da,e),Ei(e,e.A)),e.A++,!0)}i.Da=function(){if(this.v=null,vi(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var e=4*this.T;this.j.info("BP detection timer enabled: "+e),this.B=Fe(E(this.Wa,this),e)}},i.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,j(10),yt(this),vi(this))};function rn(e){e.B!=null&&(u.clearTimeout(e.B),e.B=null)}function vi(e){e.g=new ie(e,e.j,"rpc",e.Y),e.u===null&&(e.g.J=e.o),e.g.P=0;var r=J(e.na);R(r,"RID","rpc"),R(r,"SID",e.M),R(r,"AID",e.K),R(r,"CI",e.F?"0":"1"),!e.F&&e.ia&&R(r,"TO",e.ia),R(r,"TYPE","xmlhttp"),Ye(e,r),e.u&&e.o&&en(r,e.u,e.o),e.O&&(e.g.H=e.O);var s=e.g;e=e.ba,s.M=1,s.A=pt(J(r)),s.u=null,s.R=!0,Jn(s,e)}i.Va=function(){this.C!=null&&(this.C=null,yt(this),nn(this),j(19))};function wt(e){e.C!=null&&(u.clearTimeout(e.C),e.C=null)}function Ii(e,r){var s=null;if(e.g==r){wt(e),rn(e),e.g=null;var h=2}else if(Yt(e.h,r))s=r.G,ei(e.h,r),h=1;else return;if(e.I!=0){if(r.o)if(h==1){s=r.u?r.u.length:0,r=Date.now()-r.F;var y=e.D;h=ut(),B(h,new $n(h,s)),_t(e)}else wi(e);else if(y=r.m,y==3||y==0&&r.X>0||!(h==1&&os(e,r)||h==2&&nn(e)))switch(s&&s.length>0&&(r=e.h,r.i=r.i.concat(s)),y){case 1:ye(e,5);break;case 4:ye(e,10);break;case 3:ye(e,6);break;default:ye(e,2)}}}function Ei(e,r){let s=e.Qa+Math.floor(Math.random()*e.Za);return e.isActive()||(s*=2),s*r}function ye(e,r){if(e.j.info("Error code "+r),r==2){var s=E(e.bb,e),h=e.Ua;const y=!h;h=new re(h||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||Ve(h,"https"),pt(h),y?es(h.toString(),s):ts(h.toString(),s)}else j(2);e.I=0,e.l&&e.l.pa(r),Si(e),mi(e)}i.bb=function(e){e?(this.j.info("Successfully pinged google.com"),j(2)):(this.j.info("Failed to ping google.com"),j(1))};function Si(e){if(e.I=0,e.ja=[],e.l){const r=ti(e.h);(r.length!=0||e.i.length!=0)&&(L(e.ja,r),L(e.ja,e.i),e.h.i.length=0,H(e.i),e.i.length=0),e.l.oa()}}function Ti(e,r,s){var h=s instanceof re?J(s):new re(s);if(h.g!="")r&&(h.g=r+"."+h.g),$e(h,h.u);else{var y=u.location;h=y.protocol,r=r?r+"."+y.hostname:y.hostname,y=+y.port;const w=new re(null);h&&Ve(w,h),r&&(w.g=r),y&&$e(w,y),s&&(w.h=s),h=w}return s=e.G,r=e.wa,s&&r&&R(h,s,r),R(h,"VER",e.ka),Ye(e,h),h}function bi(e,r,s){if(r&&!e.L)throw Error("Can't create secondary domain capable XhrIo object.");return r=e.Aa&&!e.ma?new N(new Zt({ab:s})):new N(e.ma),r.Fa(e.L),r}i.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ai(){}i=Ai.prototype,i.ra=function(){},i.qa=function(){},i.pa=function(){},i.oa=function(){},i.isActive=function(){return!0},i.Ka=function(){};function vt(){}vt.prototype.g=function(e,r){return new $(e,r)};function $(e,r){F.call(this),this.g=new gi(r),this.l=e,this.h=r&&r.messageUrlParams||null,e=r&&r.messageHeaders||null,r&&r.clientProtocolHeaderRequired&&(e?e["X-Client-Protocol"]="webchannel":e={"X-Client-Protocol":"webchannel"}),this.g.o=e,e=r&&r.initMessageHeaders||null,r&&r.messageContentType&&(e?e["X-WebChannel-Content-Type"]=r.messageContentType:e={"X-WebChannel-Content-Type":r.messageContentType}),r&&r.sa&&(e?e["X-WebChannel-Client-Profile"]=r.sa:e={"X-WebChannel-Client-Profile":r.sa}),this.g.U=e,(e=r&&r.Qb)&&!l(e)&&(this.g.u=e),this.A=r&&r.supportsCrossDomainXhr||!1,this.v=r&&r.sendRawJson||!1,(r=r&&r.httpSessionIdParam)&&!l(r)&&(this.g.G=r,e=this.h,e!==null&&r in e&&(e=this.h,r in e&&delete e[r])),this.j=new Re(this)}T($,F),$.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},$.prototype.close=function(){tn(this.g)},$.prototype.o=function(e){var r=this.g;if(typeof e=="string"){var s={};s.__data__=e,e=s}else this.v&&(s={},s.__data__=Vt(e),e=s);r.i.push(new Kr(r.Ya++,e)),r.I==3&&_t(r)},$.prototype.N=function(){this.g.l=null,delete this.j,tn(this.g),delete this.g,$.Z.N.call(this)};function Ci(e){$t.call(this),e.__headers__&&(this.headers=e.__headers__,this.statusCode=e.__status__,delete e.__headers__,delete e.__status__);var r=e.__sm__;if(r){e:{for(const s in r){e=s;break e}e=void 0}(this.i=e)&&(e=this.i,r=r!==null&&e in r?r[e]:void 0),this.data=r}else this.data=e}T(Ci,$t);function Pi(){zt.call(this),this.status=1}T(Pi,zt);function Re(e){this.g=e}T(Re,Ai),Re.prototype.ra=function(){B(this.g,"a")},Re.prototype.qa=function(e){B(this.g,new Ci(e))},Re.prototype.pa=function(e){B(this.g,new Pi)},Re.prototype.oa=function(){B(this.g,"b")},vt.prototype.createWebChannel=vt.prototype.g,$.prototype.send=$.prototype.o,$.prototype.open=$.prototype.m,$.prototype.close=$.prototype.close,Za=function(){return new vt},Qa=function(){return ut()},qa=pe,Ya={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},ft.NO_ERROR=0,ft.TIMEOUT=8,ft.HTTP_ERROR=6,Xa=ft,zn.COMPLETE="complete",Ja=zn,Bn.EventType=Ue,Ue.OPEN="a",Ue.CLOSE="b",Ue.ERROR="c",Ue.MESSAGE="d",F.prototype.listen=F.prototype.J,Ga=Bn,N.prototype.listenOnce=N.prototype.K,N.prototype.getLastError=N.prototype.Ha,N.prototype.getLastErrorCode=N.prototype.ya,N.prototype.getStatus=N.prototype.ca,N.prototype.getResponseJson=N.prototype.La,N.prototype.getResponseText=N.prototype.la,N.prototype.send=N.prototype.ea,N.prototype.setWithCredentials=N.prototype.Fa,Ka=N}).apply(typeof St<"u"?St:typeof self<"u"?self:typeof window<"u"?window:{});export{Ne as C,qa as E,fe as F,za as I,ar as L,Wa as M,Ya as S,Ga as W,Ka as X,Y as _,P as a,Co as b,eh as c,Se as d,At as e,th as f,rh as g,nh as h,or as i,z as j,Qa as k,Ja as l,Xa as m,Za as n,tt as o,ih as p,En as q,Ze as r,Oo as s,sh as t,ch as u,hh as v,oh as w,uh as x,lh as y,ah as z};
