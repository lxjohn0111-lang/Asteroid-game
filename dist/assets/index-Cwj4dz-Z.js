var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,M=35899,N=1021,P=1022,F=1023,I=1026,ee=1027,te=1028,ne=1029,re=1030,ie=1031,ae=1033,oe=33776,L=33777,se=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37488,_e=37489,ve=37490,ye=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,De=37815,Oe=37816,ke=37817,Ae=37818,je=37819,R=37820,Me=37821,Ne=36492,Pe=36494,z=36495,Fe=36283,Ie=36284,Le=36285,Re=36286,ze=2300,Be=2301,Ve=2302,He=2303,Ue=2400,We=2401,Ge=2402,Ke=3200,qe=`srgb`,Je=`srgb-linear`,Ye=`linear`,Xe=`srgb`,Ze=7680,Qe=35044,$e=35048,et=2e3;function tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function it(){let e=rt(`canvas`);return e.style.display=`block`,e}var at={};function ot(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function st(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ct(...e){let t=e.join(` `);t in at||(at[t]=!0,B(...e))}function lt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=Math.PI/180,mt=180/Math.PI;function ht(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function gt(e,t,n){return Math.max(t,Math.min(n,e))}function _t(e,t){return(e%t+t)%t}function vt(e,t,n){return(1-n)*e+n*t}function yt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function bt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xt(e,t){if(t.constructor===Float32Array)return e;let n=bt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function St(e,t){if(t.constructor===Float32Array)return e;let n=bt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}c=Symbol.iterator;var H=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[c](){yield this.x,yield this.y}};n=H,n.prototype.isVector2=!0;var Ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};l=Symbol.iterator;var U=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wt.copy(this).projectOnVector(e),this.sub(wt)}reflect(e){return this.sub(wt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[l](){yield this.x,yield this.y,yield this.z}};r=U,r.prototype.isVector3=!0;var wt=new U,Tt=new Ct,Et=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Dt.makeScale(e,t)),this}rotate(e){return ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Dt.makeRotation(-e)),this}translate(e,t){return ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Dt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};i=Et,i.prototype.isMatrix3=!0;var Dt=new Et,Ot=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kt=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function At(){let e={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Mt(e.r),e.g=Mt(e.g),e.b=Mt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Nt(e.r),e.g=Nt(e.g),e.b=Nt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ye:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Je]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Ot,fromXYZ:kt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Ot,fromXYZ:kt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),e}var jt=At();function Mt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Nt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Pt,Ft=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pt===void 0&&(Pt=rt(`canvas`)),Pt.width=e.width,Pt.height=e.height;let t=Pt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Pt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Mt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Mt(t[e]/255)*255):t[e]=Mt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},It=0,Lt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:It++}),this.uuid=ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Rt(r[t].image)):e.push(Rt(r[t]))}else e=Rt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ft.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var zt=0,Bt=new U,Vt=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=F,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zt++}),this.uuid=ht(),this.name=``,this.source=new Lt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bt).x}get height(){return this.source.getSize(Bt).y}get depth(){return this.source.getSize(Bt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1,u=Symbol.iterator;var Ht=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[u](){yield this.x,yield this.y,yield this.z,yield this.w}};a=Ht,a.prototype.isVector4=!0;var Ut=class extends dt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Vt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Lt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Wt=class extends Ut{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gt=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Kt=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},qt=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Jt.setFromMatrixColumn(e,0).length(),i=1/Jt.setFromMatrixColumn(e,1).length(),a=1/Jt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xt,e,Zt)}lookAt(e,t,n){let r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Qt.crossVectors(n,en),Qt.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qt.crossVectors(n,en)),Qt.normalize(),$t.crossVectors(en,Qt),r[0]=Qt.x,r[4]=$t.x,r[8]=en.x,r[1]=Qt.y,r[5]=$t.y,r[9]=en.y,r[2]=Qt.z,r[6]=$t.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Jt.set(r[0],r[1],r[2]).length(),o=Jt.set(r[4],r[5],r[6]).length(),s=Jt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Yt.copy(this);let c=1/a,l=1/o,u=1/s;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=l,Yt.elements[5]*=l,Yt.elements[6]*=l,Yt.elements[8]*=u,Yt.elements[9]*=u,Yt.elements[10]*=u,t.setFromRotationMatrix(Yt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};o=qt,o.prototype.isMatrix4=!0;var Jt=new U,Yt=new qt,Xt=new U(0,0,0),Zt=new U(1,1,1),Qt=new U,$t=new U,en=new U,tn=new qt,nn=new Ct,rn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nn.setFromEuler(this),this.setFromQuaternion(nn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER=`XYZ`;var an=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},on=0,sn=new U,cn=new Ct,ln=new qt,un=new U,dn=new U,fn=new U,pn=new Ct,mn=new U(1,0,0),hn=new U(0,1,0),gn=new U(0,0,1),_n={type:`added`},vn={type:`removed`},yn={type:`childadded`,child:null},bn={type:`childremoved`,child:null},xn=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:on++}),this.uuid=ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new rn,r=new Ct,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Et}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new an,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.multiply(cn),this}rotateOnWorldAxis(e,t){return cn.setFromAxisAngle(e,t),this.quaternion.premultiply(cn),this}rotateX(e){return this.rotateOnAxis(mn,e)}rotateY(e){return this.rotateOnAxis(hn,e)}rotateZ(e){return this.rotateOnAxis(gn,e)}translateOnAxis(e,t){return sn.copy(e).applyQuaternion(this.quaternion),this.position.add(sn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mn,e)}translateY(e){return this.translateOnAxis(hn,e)}translateZ(e){return this.translateOnAxis(gn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?un.copy(e):un.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(dn,un,this.up):ln.lookAt(un,dn,this.up),this.quaternion.setFromRotationMatrix(ln),r&&(ln.extractRotation(r.matrixWorld),cn.setFromRotationMatrix(ln),this.quaternion.premultiply(cn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vn),bn.child=e,this.dispatchEvent(bn),bn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,e,fn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,pn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};xn.DEFAULT_UP=new U(0,1,0),xn.DEFAULT_MATRIX_AUTO_UPDATE=!0,xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var W=class extends xn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sn={type:`move`},Cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new W;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Tn={h:0,s:0,l:0},En={h:0,s:0,l:0};function Dn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=jt.workingColorSpace){if(e=_t(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Dn(i,r,e+1/3),this.g=Dn(i,r,e),this.b=Dn(i,r,e-1/3)}return jt.colorSpaceToWorking(this,r),this}setStyle(e,t=qe){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qe){let n=wn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mt(e.r),this.g=Mt(e.g),this.b=Mt(e.b),this}copyLinearToSRGB(e){return this.r=Nt(e.r),this.g=Nt(e.g),this.b=Nt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qe){return jt.workingToColorSpace(On.copy(this),e),Math.round(gt(On.r*255,0,255))*65536+Math.round(gt(On.g*255,0,255))*256+Math.round(gt(On.b*255,0,255))}getHexString(e=qe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(On.copy(this),t);let n=On.r,r=On.g,i=On.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=qe){jt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,r=On.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(En);let n=vt(Tn.h,En.h,t),r=vt(Tn.s,En.s,t),i=vt(Tn.l,En.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new G;G.NAMES=wn;var kn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},An=class extends xn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new U,Mn=new U,Nn=new U,Pn=new U,Fn=new U,In=new U,Ln=new U,Rn=new U,zn=new U,Bn=new U,Vn=new Ht,Hn=new Ht,Un=new Ht,Wn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){jn.subVectors(r,t),Mn.subVectors(n,t),Nn.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Mn),s=jn.dot(Nn),c=Mn.dot(Mn),l=Mn.dot(Nn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Pn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Pn.x),s.addScaledVector(a,Pn.y),s.addScaledVector(o,Pn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Vn.setScalar(0),Hn.setScalar(0),Un.setScalar(0),Vn.fromBufferAttribute(e,t),Hn.fromBufferAttribute(e,n),Un.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vn,i.x),a.addScaledVector(Hn,i.y),a.addScaledVector(Un,i.z),a}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),Mn.subVectors(e,t),jn.cross(Mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),jn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Fn.subVectors(r,n),In.subVectors(i,n),Rn.subVectors(e,n);let s=Fn.dot(Rn),c=In.dot(Rn);if(s<=0&&c<=0)return t.copy(n);zn.subVectors(e,r);let l=Fn.dot(zn),u=In.dot(zn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Fn,a);Bn.subVectors(e,i);let f=Fn.dot(Bn),p=In.dot(Bn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(In,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ln.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ln,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Fn,a).addScaledVector(In,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,qn):qn.fromBufferAttribute(r,t),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Jn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Jn.copy(e.boundingBox)),Jn.applyMatrix4(e.matrixWorld),this.union(Jn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),nr.subVectors(this.max,tr),Yn.subVectors(e.a,tr),Xn.subVectors(e.b,tr),Zn.subVectors(e.c,tr),Qn.subVectors(Xn,Yn),$n.subVectors(Zn,Xn),er.subVectors(Yn,Zn);let t=[0,-Qn.z,Qn.y,0,-$n.z,$n.y,0,-er.z,er.y,Qn.z,0,-Qn.x,$n.z,0,-$n.x,er.z,0,-er.x,-Qn.y,Qn.x,0,-$n.y,$n.x,0,-er.y,er.x,0];return!ar(t,Yn,Xn,Zn,nr)||(t=[1,0,0,0,1,0,0,0,1],!ar(t,Yn,Xn,Zn,nr))?!1:(rr.crossVectors(Qn,$n),t=[rr.x,rr.y,rr.z],ar(t,Yn,Xn,Zn,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,Jn=new Gn,Yn=new U,Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U,tr=new U,nr=new U,rr=new U,ir=new U;function ar(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ir.fromArray(e,a);let o=i.x*Math.abs(ir.x)+i.y*Math.abs(ir.y)+i.z*Math.abs(ir.z),s=t.dot(ir),c=n.dot(ir),l=r.dot(ir);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var or=new U,sr=new H,cr=0,lr=class extends dt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Qe,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:bt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix4(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyNormalMatrix(e),this.setXYZ(t,or.x,or.y,or.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.transformDirection(e),this.setXYZ(t,or.x,or.y,or.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.array):Math.round(e*t)}},ur=class extends lr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},dr=class extends lr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fr=class extends lr{constructor(e,t,n){super(new Float32Array(e),t,n)}},pr=new Gn,mr=new U,hr=new U,gr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?pr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(hr)),this.expandByPoint(mr.copy(e.center).sub(hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_r=0,vr=new qt,yr=new xn,br=new U,xr=new Gn,Sr=new Gn,Cr=new U,wr=class e extends dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=ht(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tt(e)?dr:ur)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Et().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vr.makeRotationFromQuaternion(e),this.applyMatrix4(vr),this}rotateX(e){return vr.makeRotationX(e),this.applyMatrix4(vr),this}rotateY(e){return vr.makeRotationY(e),this.applyMatrix4(vr),this}rotateZ(e){return vr.makeRotationZ(e),this.applyMatrix4(vr),this}translate(e,t,n){return vr.makeTranslation(e,t,n),this.applyMatrix4(vr),this}scale(e,t,n){return vr.makeScale(e,t,n),this.applyMatrix4(vr),this}lookAt(e){return yr.lookAt(e),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xr.setFromBufferAttribute(n),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,xr.min),this.boundingBox.expandByPoint(Cr),Cr.addVectors(this.boundingBox.max,xr.max),this.boundingBox.expandByPoint(Cr)):(this.boundingBox.expandByPoint(xr.min),this.boundingBox.expandByPoint(xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(xr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sr.setFromBufferAttribute(n),this.morphTargetsRelative?(Cr.addVectors(xr.min,Sr.min),xr.expandByPoint(Cr),Cr.addVectors(xr.max,Sr.max),xr.expandByPoint(Cr)):(xr.expandByPoint(Sr.min),xr.expandByPoint(Sr.max))}xr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Cr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Cr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Cr.fromBufferAttribute(a,t),o&&(br.fromBufferAttribute(e,t),Cr.add(br)),r=Math.max(r,n.distanceToSquared(Cr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cr.fromBufferAttribute(e,t),Cr.normalize(),e.setXYZ(t,Cr.x,Cr.y,Cr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Qe,this.updateRanges=[],this.version=0,this.uuid=ht()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Er(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Er(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Er(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ht()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Dr=new U,Or=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:bt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix4(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyNormalMatrix(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.transformDirection(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ot(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ot(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?xt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.data.array):Math.round(e*t)}},kr=new U,Ar=new U,jr=new Et,Mr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kr.subVectors(n,t).cross(Ar.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(kr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jr.getNormalMatrix(e),r=this.coplanarPoint(kr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nr=0,Pr=class extends dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=ht(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ze,this.stencilZFail=Ze,this.stencilZPass=Ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Mr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Fr=class extends Pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ir,Lr=new U,Rr=new U,zr=new U,Br=new H,Vr=new H,Hr=new qt,Ur=new U,Wr=new U,Gr=new U,Kr=new H,qr=new H,Jr=new H,Yr=class extends xn{constructor(e=new Fr){if(super(),this.isSprite=!0,this.type=`Sprite`,Ir===void 0){Ir=new wr;let e=new Tr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute(`position`,new Or(e,3,0,!1)),Ir.setAttribute(`uv`,new Or(e,2,3,!1))}this.geometry=Ir,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Rr.setFromMatrixScale(this.matrixWorld),Hr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-zr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Xr(Ur.set(-.5,-.5,0),zr,a,Rr,r,i),Xr(Wr.set(.5,-.5,0),zr,a,Rr,r,i),Xr(Gr.set(.5,.5,0),zr,a,Rr,r,i),Kr.set(0,0),qr.set(1,0),Jr.set(1,1);let o=e.ray.intersectTriangle(Ur,Wr,Gr,!1,Lr);if(o===null&&(Xr(Wr.set(-.5,.5,0),zr,a,Rr,r,i),qr.set(0,1),o=e.ray.intersectTriangle(Ur,Gr,Wr,!1,Lr),o===null))return;let s=e.ray.origin.distanceTo(Lr);s<e.near||s>e.far||t.push({distance:s,point:Lr.clone(),uv:Wn.getInterpolation(Lr,Ur,Wr,Gr,Kr,qr,Jr,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Xr(e,t,n,r,i,a){Br.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Vr.copy(Br):(Vr.x=a*Br.x-i*Br.y,Vr.y=i*Br.x+a*Br.y),e.copy(t),e.x+=Vr.x,e.y+=Vr.y,e.applyMatrix4(Hr)}var Zr=new U,Qr=new U,$r=new U,ei=new U,ti=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zr.copy(this.origin).addScaledVector(this.direction,t),Zr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qr.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Qr);let i=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=ei.dot(this.direction),s=-ei.dot($r),c=ei.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Qr).addScaledVector($r,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zr.subVectors(e.center,this.origin);let n=Zr.dot(this.direction),r=Zr.dot(Zr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,L=ee*ae-te*ie,se=ne*te-re*ee;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=I*(oe*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ri=new qt,ii=new ti,ai=new gr,oi=new U,si=new U,ci=new U,li=new U,ui=new U,di=new U,fi=new U,pi=new U,mi=class extends xn{constructor(e=new wr,t=new ni){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){di.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ui.fromBufferAttribute(s,e),a?di.addScaledVector(ui,r):di.addScaledVector(ui.sub(t),r))}t.add(di)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ai.copy(n.boundingSphere),ai.applyMatrix4(i),ii.copy(e.ray).recast(e.near),ai.containsPoint(ii.origin)===!1&&(ii.intersectSphere(ai,oi)===null||ii.origin.distanceToSquared(oi)>(e.far-e.near)**2)||(ri.copy(i).invert(),ii.copy(e.ray).applyMatrix4(ri),(n.boundingBox===null||ii.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=gi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=gi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=gi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=gi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;pi.copy(s),pi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(pi);return l<n.near||l>n.far?null:{distance:l,point:pi.clone(),object:e}}function gi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,si),e.getVertexPosition(c,ci),e.getVertexPosition(l,li);let u=hi(e,t,n,r,si,ci,li,fi);if(u){let e=new U;Wn.getBarycoord(fi,si,ci,li,e),i&&(u.uv=Wn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Wn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Wn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Wn.getNormal(si,ci,li,t.normal),u.face=t,u.barycoord=e}return u}var _i=class extends Vt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vi=class extends lr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yi=new qt,bi=new qt,xi=[],Si=new Gn,Ci=new qt,wi=new mi,Ti=new gr,Ei=class extends mi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yi),Si.copy(e.boundingBox).applyMatrix4(yi),this.boundingBox.union(Si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yi),Ti.copy(e.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(Ti)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wi.geometry=this.geometry,wi.material=this.material,wi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ti.copy(this.boundingSphere),Ti.applyMatrix4(n),e.ray.intersectsSphere(Ti)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yi),bi.multiplyMatrices(n,yi),wi.matrixWorld=bi,wi.raycast(e,xi);for(let e=0,n=xi.length;e<n;e++){let n=xi[e];n.instanceId=i,n.object=this,t.push(n)}xi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(r*this.count),r,this.count,te,E));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Di=new gr,Oi=new H(.5,.5),ki=new U,Ai=class{constructor(e=new Mr,t=new Mr,n=new Mr,r=new Mr,i=new Mr,a=new Mr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476+Oi.distanceTo(e.center),Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ki.x=r.normal.x>0?e.max.x:e.min.x,ki.y=r.normal.y>0?e.max.y:e.min.y,ki.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ki)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ji=new qt,Mi=class e{constructor(){this.coordinateSystem=et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ai),n[e].setFromProjectionMatrix(ji,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ai),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ni=class extends Pr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pi=new qt,Fi=new ti,Ii=new gr,Li=new U,Ri=class extends xn{constructor(e=new wr,t=new Ni){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=i,e.ray.intersectsSphere(Ii)===!1)return;Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Li.fromBufferAttribute(l,n),zi(Li,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Li.fromBufferAttribute(l,a),zi(Li,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function zi(e,t,n,r,i,a,o){let s=Fi.distanceSqToPoint(e);if(s<n){let n=new U;Fi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bi=class extends Vt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends Vt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends Vt{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=I,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ui=class extends Hi{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=I){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wi=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class e extends wr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fr(c,3)),this.setAttribute(`normal`,new fr(l,3)),this.setAttribute(`uv`,new fr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ki=class e extends wr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new fr(o,3)),this.setAttribute(`normal`,new fr(s,3)),this.setAttribute(`uv`,new fr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class e extends wr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new fr(a,3)),this.setAttribute(`normal`,new fr(o,3)),this.setAttribute(`uv`,new fr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class e extends wr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new fr(u,3)),this.setAttribute(`normal`,new fr(d,3)),this.setAttribute(`uv`,new fr(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends Ji{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class e extends wr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new fr(i,3)),this.setAttribute(`normal`,new fr(i.slice(),3)),this.setAttribute(`uv`,new fr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Zi=class e extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new qt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$i=class extends Qi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ea=class extends $i{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ta(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var na=new U,ra=new U,ia=new ta,aa=new ta,oa=new ta,sa=class extends Qi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ra.subVectors(r[0],r[1]).add(r[0]),c=ra);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(na.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=na),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ia.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),aa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),oa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ia.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),aa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),oa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ia.calc(s),aa.calc(s),oa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ca(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function la(e,t){let n=1-e;return n*n*t}function ua(e,t){return 2*(1-e)*e*t}function da(e,t){return e*e*t}function fa(e,t,n,r){return la(e,t)+ua(e,n)+da(e,r)}function pa(e,t){let n=1-e;return n*n*n*t}function ma(e,t){let n=1-e;return 3*n*n*e*t}function ha(e,t){return 3*(1-e)*e*e*t}function ga(e,t){return e*e*e*t}function _a(e,t,n,r,i){return pa(e,t)+ma(e,n)+ha(e,r)+ga(e,i)}var va=class extends Qi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,r.x,i.x,a.x,o.x),_a(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Qi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,r.x,i.x,a.x,o.x),_a(e,r.y,i.y,a.y,o.y),_a(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Qi{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Qi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Qi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fa(e,r.x,i.x,a.x),fa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Qi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fa(e,r.x,i.x,a.x),fa(e,r.y,i.y,a.y),fa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ca(o,s.x,c.x,l.x,u.x),ca(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:ea,CatmullRomCurve3:sa,CubicBezierCurve:va,CubicBezierCurve3:ya,EllipseCurve:$i,LineCurve:ba,LineCurve3:xa,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ca,SplineCurve:wa}),Ea=class extends Qi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ta[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Da=class extends Ea{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sa(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new va(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new $i(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oa=class extends Da{constructor(e){super(e),this.uuid=ht(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Da().fromJSON(n))}return this}};function ka(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Aa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=La(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ma(a,o,n,s,c,l,0),o}function Aa(e,t,n,r,i){let a;if(i===so(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=io(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=io(i/r|0,e[i],e[i+1],a);return a&&Xa(a,a.next)&&(ao(a),a=a.next),a}function ja(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Xa(n,n.next)||Ya(n.prev,n,n.next)===0)){if(ao(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ma(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ha(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Pa(e,r,i,a):Na(e))t.push(c.i,e.i,l.i),ao(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Fa(ja(e),t),Ma(e,t,n,r,i,a,2)):o===2&&Ia(e,t,n,r,i,a):Ma(ja(e),t,n,r,i,a,1);break}}}function Na(e){let t=e.prev,n=e,r=e.next;if(Ya(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&qa(i,s,a,c,o,l,m.x,m.y)&&Ya(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ya(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Wa(p,m,t,n,r),v=Wa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&qa(s,u,c,d,l,f,y.x,y.y)&&Ya(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&qa(s,u,c,d,l,f,b.x,b.y)&&Ya(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&qa(s,u,c,d,l,f,y.x,y.y)&&Ya(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&qa(s,u,c,d,l,f,b.x,b.y)&&Ya(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Fa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Xa(r,i)&&Za(r,n,n.next,i)&&to(r,i)&&to(i,r)&&(t.push(r.i,n.i,i.i),ao(n),ao(n.next),n=e=i),n=n.next}while(n!==e);return ja(n)}function Ia(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ja(o,e)){let s=ro(o,e);o=ja(o,o.next),s=ja(s,s.next),Ma(o,t,n,r,i,a,0),Ma(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function La(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Aa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ga(o))}i.sort(Ra);for(let e=0;e<i.length;e++)n=za(i[e],n);return n}function Ra(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function za(e,t){let n=Ba(e,t);if(!n)return t;let r=ro(n,e);return ja(r,r.next),ja(n,n.next)}function Ba(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Xa(e,n))return n;do{if(Xa(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ka(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);to(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Va(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Va(e,t){return Ya(e.prev,e,t.prev)<0&&Ya(t.next,e,e.next)<0}function Ha(e,t,n,r){let i=e;do i.z===0&&(i.z=Wa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ua(i)}function Ua(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Wa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ga(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ka(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function qa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ka(e,t,n,r,i,a,o,s)}function Ja(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!eo(e,t)&&(to(e,t)&&to(t,e)&&no(e,t)&&(Ya(e.prev,e,t.prev)||Ya(e,t.prev,t))||Xa(e,t)&&Ya(e.prev,e,e.next)>0&&Ya(t.prev,t,t.next)>0)}function Ya(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Xa(e,t){return e.x===t.x&&e.y===t.y}function Za(e,t,n,r){let i=$a(Ya(e,t,n)),a=$a(Ya(e,t,r)),o=$a(Ya(n,r,e)),s=$a(Ya(n,r,t));return!!(i!==a&&o!==s||i===0&&Qa(e,n,t)||a===0&&Qa(e,r,t)||o===0&&Qa(n,e,r)||s===0&&Qa(n,t,r))}function Qa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function $a(e){return e>0?1:e<0?-1:0}function eo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Za(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function to(e,t){return Ya(e.prev,e,e.next)<0?Ya(e,t,e.next)>=0&&Ya(e,e.prev,t)>=0:Ya(e,t,e.prev)<0||Ya(e,e.next,t)<0}function no(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ro(e,t){let n=oo(e.i,e.x,e.y),r=oo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function io(e,t,n,r){let i=oo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ao(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function oo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function so(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var co=class{static triangulate(e,t,n=2){return ka(e,t,n)}},lo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];uo(e),fo(n,e);let a=e.length;t.forEach(uo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fo(n,t[e]);let o=co.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function uo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var po=class e extends wr{constructor(e=new Oa([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new fr(r,3)),this.setAttribute(`uv`,new fr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!lo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];lo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=lo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=lo.triangulateShape(e,t)}let I=F.length,ee=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ee):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ee):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}te(),ne();function te(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ae(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ne(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function oe(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ho(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ta[i.type]().fromJSON(i)),new e(r,t.options)}},mo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function ho(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var go=class e extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_o=class e extends wr{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new fr(a,3)),this.setAttribute(`uv`,new fr(o,2)),this.setAttribute(`normal`,new fr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vo=class e extends Xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yo=class e extends wr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fr(p,3)),this.setAttribute(`normal`,new fr(m,3)),this.setAttribute(`uv`,new fr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bo=class e extends wr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new fr(s,3)),this.setAttribute(`normal`,new fr(c,3)),this.setAttribute(`uv`,new fr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class e extends wr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new fr(p,3)),this.setAttribute(`normal`,new fr(m,3)),this.setAttribute(`uv`,new fr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},So=class e extends wr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new fr(c,3)),this.setAttribute(`normal`,new fr(l,3)),this.setAttribute(`uv`,new fr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Co=class e extends wr{constructor(e=new Ca(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new fr(u,3)),this.setAttribute(`normal`,new fr(d,3)),this.setAttribute(`uv`,new fr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ta[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Eo(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Eo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function To(e){let t={};for(let n=0;n<e.length;n++){let r=wo(e[n]);for(let e in r)t[e]=r[e]}return t}function Eo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Do(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Oo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var ko={clone:wo,merge:To},Ao=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mo=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ao,this.fragmentShader=jo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=Do(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ht().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Et().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new qt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends Mo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Po=class extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends Po{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Io=class extends Pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lo=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ke,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Bo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Vo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ho=class extends Vo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ue,endingEnd:Ue}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case We:i=e,o=2*t-n;break;case Ge:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case We:a=e,s=2*n-t;break;case Ge:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Uo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Wo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends Vo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Jo(n,t,g,y,r);i[p]=Ko(x,o,_,b,m)}return i}};function Ko(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function qo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Jo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ko(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=qo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Yo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Bo(e.settings)&&(n.settings={inTangents:zo(e.settings.inTangents,Array),outTangents:zo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ze:t=this.InterpolantFactoryMethodDiscrete;break;case Be:t=this.InterpolantFactoryMethodLinear;break;case Ve:t=this.InterpolantFactoryMethodSmooth;break;case He:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ze;case this.InterpolantFactoryMethodLinear:return Be;case this.InterpolantFactoryMethodSmooth:return Ve;case this.InterpolantFactoryMethodBezier:return He}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Bo(this.settings)&&(Xo(this.settings.inTangents,e),Xo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Bo(this.settings)&&(Zo(this.settings.inTangents,e),Zo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ve,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Bo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Xo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Zo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Yo.prototype.ValueTypeName=``,Yo.prototype.TimeBufferType=Float32Array,Yo.prototype.ValueBufferType=Float32Array,Yo.prototype.DefaultInterpolation=Be;var Qo=class extends Yo{constructor(e,t,n){super(e,t,n)}};Qo.prototype.ValueTypeName=`bool`,Qo.prototype.ValueBufferType=Array,Qo.prototype.DefaultInterpolation=ze,Qo.prototype.InterpolantFactoryMethodLinear=void 0,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName=`color`;var es=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`number`;var ts=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},ns=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ts(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName=`quaternion`,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Yo{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName=`string`,rs.prototype.ValueBufferType=Array,rs.prototype.DefaultInterpolation=ze,rs.prototype.InterpolantFactoryMethodLinear=void 0,rs.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Yo{constructor(e,t,n,r){super(e,t,n,r)}};is.prototype.ValueTypeName=`vector`;var as=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},os=class extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ss=new qt,cs=new U,ls=new U,us=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cs.setFromMatrixPosition(e.matrixWorld),t.position.copy(cs),ls.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ls),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ss.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ss,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ss)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ds=new U,fs=new Ct,ps=new U,ms=class extends xn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ds,fs,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ds,fs,ps.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ds,fs,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ds,fs,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new U,gs=new H,_s=new H,vs=class extends ms{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mt*2*Math.atan(Math.tan(pt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,gs,_s),t.subVectors(_s,gs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=class extends us{constructor(){super(new vs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bs=class extends as{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ys}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xs=class extends us{constructor(){super(new vs(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends as{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new xs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cs=class extends ms{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ws=class extends us{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new ws}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Es=class extends as{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Ds=-90,Os=1,ks=class extends xn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vs(Ds,Os,e,t);r.layers=this.layers,this.add(r);let i=new vs(Ds,Os,e,t);i.layers=this.layers,this.add(i);let a=new vs(Ds,Os,e,t);a.layers=this.layers,this.add(a);let o=new vs(Ds,Os,e,t);o.layers=this.layers,this.add(o);let s=new vs(Ds,Os,e,t);s.layers=this.layers,this.add(s);let c=new vs(Ds,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},As=class extends vs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},js=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ms.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ms(){this._document.hidden===!1&&this.reset()}var Ns=`\\[\\]\\.:\\/`,Ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),Fs=`[^\\[\\]\\.:\\/]`,Is=`[^`+Ns.replace(`\\.`,``)+`]`,Ls=`((?:WC+[\\/:])*)`.replace(`WC`,Fs),Rs=`(WCOD+)?`.replace(`WCOD`,Is),zs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Fs),Bs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Fs),Vs=RegExp(`^`+Ls+Rs+zs+Bs+`$`),Hs=[`material`,`materials`,`bones`,`map`],Us=class{constructor(e,t,n){let r=n||Ws.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ws=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ps,``)}static parseTrackName(e){let t=Vs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Hs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ws.Composite=Us,Ws.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ws.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ws.prototype.GetterByBindingType=[Ws.prototype._getValue_direct,Ws.prototype._getValue_array,Ws.prototype._getValue_arrayElement,Ws.prototype._getValue_toArray],Ws.prototype.SetterByBindingTypeAndVersioning=[[Ws.prototype._setValue_direct,Ws.prototype._setValue_direct_setNeedsUpdate,Ws.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_array,Ws.prototype._setValue_array_setNeedsUpdate,Ws.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_arrayElement,Ws.prototype._setValue_arrayElement_setNeedsUpdate,Ws.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ws.prototype._setValue_fromArray,Ws.prototype._setValue_fromArray_setNeedsUpdate,Ws.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],s=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},s.prototype.isMatrix2=!0;function Gs(e,t,n,r){let i=Ks(r);switch(n){case N:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case re:case ie:return e*t*2/i.components*i.byteLength;case P:return e*t*3/i.components*i.byteLength;case F:case ae:return e*t*4/i.components*i.byteLength;case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ve:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Oe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case R:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Me:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ne:case Pe:case z:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Le:case Re:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ks(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function qs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Js(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ys={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Xs={basic:{uniforms:To([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Ys.meshbasic_vert,fragmentShader:Ys.meshbasic_frag},lambert:{uniforms:To([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Ys.meshlambert_vert,fragmentShader:Ys.meshlambert_frag},phong:{uniforms:To([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ys.meshphong_vert,fragmentShader:Ys.meshphong_frag},standard:{uniforms:To([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ys.meshphysical_vert,fragmentShader:Ys.meshphysical_frag},toon:{uniforms:To([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new G(0)}}]),vertexShader:Ys.meshtoon_vert,fragmentShader:Ys.meshtoon_frag},matcap:{uniforms:To([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Ys.meshmatcap_vert,fragmentShader:Ys.meshmatcap_frag},points:{uniforms:To([K.points,K.fog]),vertexShader:Ys.points_vert,fragmentShader:Ys.points_frag},dashed:{uniforms:To([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ys.linedashed_vert,fragmentShader:Ys.linedashed_frag},depth:{uniforms:To([K.common,K.displacementmap]),vertexShader:Ys.depth_vert,fragmentShader:Ys.depth_frag},normal:{uniforms:To([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Ys.meshnormal_vert,fragmentShader:Ys.meshnormal_frag},sprite:{uniforms:To([K.sprite,K.fog]),vertexShader:Ys.sprite_vert,fragmentShader:Ys.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ys.background_vert,fragmentShader:Ys.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Ys.backgroundCube_vert,fragmentShader:Ys.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ys.cube_vert,fragmentShader:Ys.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ys.equirect_vert,fragmentShader:Ys.equirect_frag},distance:{uniforms:To([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ys.distance_vert,fragmentShader:Ys.distance_frag},shadow:{uniforms:To([K.lights,K.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Ys.shadow_vert,fragmentShader:Ys.shadow_frag}};Xs.physical={uniforms:To([Xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Ys.meshphysical_vert,fragmentShader:Ys.meshphysical_frag};var Zs={r:0,b:0,g:0},Qs=new qt,$s=new Et;$s.set(-1,0,0,0,1,0,0,0,1);function ec(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new mi(new Gi(1,1,1),new Mo({name:`BackgroundCubeMaterial`,uniforms:wo(Xs.backgroundCube.uniforms),vertexShader:Xs.backgroundCube.vertexShader,fragmentShader:Xs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($s),l.material.toneMapped=jt.getTransfer(i.colorSpace)!==Xe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new mi(new yo(2,2),new Mo({name:`BackgroundMaterial`,uniforms:wo(Xs.background.uniforms),vertexShader:Xs.background.vertexShader,fragmentShader:Xs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=jt.getTransfer(i.colorSpace)!==Xe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Zs,Oo(e)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function tc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function nc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ic(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Mr,s=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ac=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Gi(5,5,5),i=new Mo({name:`CubemapFromEquirect`,uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new mi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},oc=256,sc=3,cc=20,lc=256,uc=16,dc=3,fc=new U,pc=new G,mc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new mi(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pc));let h=new ks(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(oc,yt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?oc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hc(e,!1,!1),n=Math.log2(e)-sc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_c(),this._integrationMaterial=vc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/uc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hc(e,t,n){return new ac(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Je,depthBuffer:n})}function gc(e,t,n){return new Mo({name:e,uniforms:t,vertexShader:Ys.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _c(){return gc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vc(){return gc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yc(){return gc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bc(){return gc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xc(){return gc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ac(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new mc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new mc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Cc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?dr:ur)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Tc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ec(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Dc(e,t,n){let r=new WeakMap,i=new Ht;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Gt(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Oc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var kc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ac(e,t,n,r,i,a){let o=new Wt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new wr;u.setAttribute(`position`,new fr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fr([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new mi(u,d),p=new Cs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Wt(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new Wt(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Hi(t,n),a===!0&&(l.format=ee,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},jt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=kc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var jc=new Vt,Mc=new Hi(1,1),Nc=new Ui(1),Pc=new Gt,Fc=new Kt,Ic=new Bi,Lc=[],Rc=[],zc=new Float32Array(16),Bc=new Float32Array(9),Vc=new Float32Array(4);function Hc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Lc[i];if(a===void 0&&(a=new Float32Array(i),Lc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Uc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Wc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Gc(e,t){let n=Rc[t];n===void 0&&(n=new Int32Array(t),Rc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Uc(n,t))return;e.uniform2fv(this.addr,t),Wc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Uc(n,t))return;e.uniform3fv(this.addr,t),Wc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Uc(n,t))return;e.uniform4fv(this.addr,t),Wc(n,t)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Uc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wc(n,t)}else{if(Uc(n,r))return;Vc.set(r),e.uniformMatrix2fv(this.addr,!1,Vc),Wc(n,r)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Uc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wc(n,t)}else{if(Uc(n,r))return;Bc.set(r),e.uniformMatrix3fv(this.addr,!1,Bc),Wc(n,r)}}function Qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Uc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wc(n,t)}else{if(Uc(n,r))return;zc.set(r),e.uniformMatrix4fv(this.addr,!1,zc),Wc(n,r)}}function $c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Uc(n,t))return;e.uniform2iv(this.addr,t),Wc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Uc(n,t))return;e.uniform3iv(this.addr,t),Wc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Uc(n,t))return;e.uniform4iv(this.addr,t),Wc(n,t)}}function rl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Uc(n,t))return;e.uniform2uiv(this.addr,t),Wc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Uc(n,t))return;e.uniform3uiv(this.addr,t),Wc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Uc(n,t))return;e.uniform4uiv(this.addr,t),Wc(n,t)}}function sl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?sl(Mc):jc,n.setTexture2D(t||a,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Fc,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?sl(Nc):Ic,n.setTextureCube(t||a,i)}function dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Pc,i)}function fl(e){switch(e){case 5126:return Kc;case 35664:return qc;case 35665:return Jc;case 35666:return Yc;case 35674:return Xc;case 35675:return Zc;case 35676:return Qc;case 5124:case 35670:return $c;case 35667:case 35671:return el;case 35668:case 35672:return tl;case 35669:case 35673:return nl;case 5125:return rl;case 36294:return il;case 36295:return al;case 36296:return ol;case 35678:case 36198:case 36298:case 36306:case 35682:return cl;case 35679:case 36299:case 36307:return ll;case 35680:case 36300:case 36308:case 36293:return ul;case 36289:case 36303:case 36311:case 36292:return dl}}function pl(e,t){e.uniform1fv(this.addr,t)}function ml(e,t){let n=Hc(t,this.size,2);e.uniform2fv(this.addr,n)}function hl(e,t){let n=Hc(t,this.size,3);e.uniform3fv(this.addr,n)}function gl(e,t){let n=Hc(t,this.size,4);e.uniform4fv(this.addr,n)}function _l(e,t){let n=Hc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vl(e,t){let n=Hc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yl(e,t){let n=Hc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bl(e,t){e.uniform1iv(this.addr,t)}function xl(e,t){e.uniform2iv(this.addr,t)}function Sl(e,t){e.uniform3iv(this.addr,t)}function Cl(e,t){e.uniform4iv(this.addr,t)}function wl(e,t){e.uniform1uiv(this.addr,t)}function Tl(e,t){e.uniform2uiv(this.addr,t)}function El(e,t){e.uniform3uiv(this.addr,t)}function Dl(e,t){e.uniform4uiv(this.addr,t)}function Ol(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?sl(Mc):jc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Fc,a[e])}function Al(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?sl(Nc):Ic;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function jl(e,t,n){let r=this.cache,i=t.length,a=Gc(n,i);Uc(r,a)||(e.uniform1iv(this.addr,a),Wc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Pc,a[e])}function Ml(e){switch(e){case 5126:return pl;case 35664:return ml;case 35665:return hl;case 35666:return gl;case 35674:return _l;case 35675:return vl;case 35676:return yl;case 5124:case 35670:return bl;case 35667:case 35671:return xl;case 35668:case 35672:return Sl;case 35669:case 35673:return Cl;case 5125:return wl;case 36294:return Tl;case 36295:return El;case 36296:return Dl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ol;case 35679:case 36299:case 36307:return kl;case 35680:case 36300:case 36308:case 36293:return Al;case 36289:case 36303:case 36311:case 36292:return jl}}var Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fl(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ml(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Ll(e,t){e.seq.push(t),e.map[t.id]=t}function Rl(e,t,n){let r=e.name,i=r.length;for(Il.lastIndex=0;;){let a=Il.exec(r),o=Il.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ll(n,l===void 0?new Nl(s,e,t):new Pl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Fl(s),Ll(n,e)),n=e}}}var zl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Rl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vl=37297,Hl=0;function Ul(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wl=new Et;function Gl(e){jt._getMatrix(Wl,jt.workingColorSpace,e);let t=`mat3( ${Wl.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(e)){case Ye:return[t,`LinearTransferOETF`];case Xe:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Kl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ul(e.getShaderSource(t),r)}return i}function ql(e,t){let n=Gl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Jl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Yl(e,t){let n=Jl[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Xl=new U;function Zl(){return jt.getLuminanceCoefficients(Xl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Xl.x.toFixed(4)}, ${Xl.y.toFixed(4)}, ${Xl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ql(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tu).join(`
`)}function $l(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function eu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function tu(e){return e!==``}function nu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ru(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iu=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(e){return e.replace(iu,ou)}function ou(e,t){let n=Ys[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return au(n)}var su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(e){return e.replace(su,lu)}function lu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var du={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function fu(e){return du[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var pu={302:`ENVMAP_MODE_REFRACTION`};function mu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:pu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var hu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:hu[e.combine]||`ENVMAP_BLENDING_NONE`}function _u(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=mu(n),d=gu(n),f=Ql(n),p=$l(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tu).join(`
`),g.length>0&&(g+=`
`)):(h=[uu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tu).join(`
`),g=[uu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ys.tonemapping_pars_fragment,n.toneMapping===0?``:Yl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ys.colorspace_pars_fragment,ql(`linearToOutputTexel`,n.outputColorSpace),Zl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tu).join(`
`)),o=au(o),o=nu(o,n),o=ru(o,n),s=au(s),s=nu(s,n),s=ru(s,n),o=cu(o),s=cu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Bl(i,i.VERTEX_SHADER,v),x=Bl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Kl(i,b,`vertex`),n=Kl(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new zl(i,m),w=eu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Vl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vu=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=vu++,this.code=e,this.usedTimes=0}};function xu(e){return e===1030||e===37490||e===36285}function Su(e,t,n,r,i,a){let o=new an,s=new yu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Xs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?z.length-1:null,envMapSize:ee?z[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&xu(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&jt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&jt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Xs[t];n=ko.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new _u(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Cu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function wu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Eu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||wu),r.length>1&&r.sort(t||Tu),i.length>1&&i.sort(t||Tu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Du(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Eu,e.set(t,[i])):n>=r.length?(i=new Eu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ou(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function ku(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Au=0;function ju(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Mu(e){let t=new Ou,n=ku(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new qt,o=new qt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ju);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Au++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Nu(e){let t=new Mu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Pu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Nu(e),t.set(n,[a])):r>=i.length?(a=new Nu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lu=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ru=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zu=new qt,Bu=new U,Vu=new U;function Hu(e,t,n){let r=new Ai,i=new H,a=new H,o=new Ht,s=new Lo,c=new Ro,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Mo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Fu,fragmentShader:Iu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new wr;h.setAttribute(`position`,new lr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mi(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Wt(i.x,i.y,{format:re,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Hi(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=I,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new ac(i.x),d.map.depthTexture=new Ui(i.x,T)):(d.map=new Wt(i.x,i.y),d.map.depthTexture=new Hi(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=I,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Bu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Bu),Vu.copy(e.position),Vu.add(Lu[t]),e.up.copy(Ru[t]),e.lookAt(Vu),e.updateMatrixWorld(),n.makeTranslation(-Bu.x,-Bu.y,-Bu.z),zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(zu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Wt(i.x,i.y,{format:re,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Uu(e,t){function n(){let t=!1,n=new Ht,r=null,i=new Ht(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ht().fromArray(te),ie=new Ht().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function xe(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function z(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:R,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:z,reset:Le}}function Wu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rt(`canvas`)}function D(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ye:jt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,I),F(e),ie(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),F(e),oe(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&Ee(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},de={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=jt.getPrimaries(jt.workingColorSpace),r=o.colorSpace===``?null:jt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=De(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===ee,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ge(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Gs(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Gs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Oe(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Oe(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=jt.getPrimaries(jt.workingColorSpace),r=o.colorSpace===``?null:jt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=De(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);pe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Oe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(jt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function Gu(e,t){function n(n,r=``){let i,a=jt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mo({vertexShader:Ku,fragmentShader:qu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mi(new yo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends dt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ju,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new H,w=null,E=null,D=new vs;D.viewport=new Ht;let O=new vs;O.viewport=new Ht;let k=[D,O],j=new As,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Cn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Cn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Cn,x[e]=t),t.getHandSpace()};function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:I,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wt(d.textureWidth,d.textureHeight,{format:F,type:b,depthTexture:new Hi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Wt(f.framebufferWidth,f.framebufferHeight,{format:F,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,j,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new vs,o.layers.enable(n),o.viewport=new Ht,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Wi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let L=new qs;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Xu=new qt,Zu=new Et;Zu.set(-1,0,0,0,1,0,0,0,1);function Qu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Oo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Xu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Zu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function $u(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),td=null;function nd(){return td===null&&(td=new _i(ed,16,16,re,D),td.name=`DFG_LUT`,td.minFilter=_,td.magFilter=_,td.wrapS=f,td.wrapT=f,td.generateMipmaps=!1,td.needsUpdate=!0),td}var rd=class{constructor(e={}){let{canvas:t=it(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ae,ie,ne]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,I=null,ee=null,te=null;this._outputColorSpace=qe;let re=0,oe=0,L=null,se=-1,ce=null,le=new Ht,ue=new Ht,de=null,fe=new G(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new Ht(0,0,me,he),be=new Ht(0,0,me,he),xe=!1,Se=new Ai,Ce=new Mi,we=!1,Te=!1,Ee=new qt,De=new U,Oe=new Ht,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return L===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,Je,Ye,Xe,Ze,Qe,$e,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),V(`WebGLRenderer: `+e.message),e}function rt(){Ne=new Cc(R),Ne.init(),$e=new Gu(R,Ne),Pe=new rc(R,Ne,e,$e),z=new Uu(R,Ne),Pe.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),I=R.createFramebuffer(),ee=R.createFramebuffer(),te=R.createFramebuffer(),Fe=new Ec(R),Ie=new Cu,Le=new Wu(R,Ne,z,Ie,Pe,$e,Fe),Re=new Sc(N),ze=new Js(R),tt=new tc(R,ze),Be=new wc(R,ze,Fe,tt),Ve=new Oc(R,Be,ze,tt,Fe),Xe=new Dc(R,Pe,Le),Ke=new ic(Ie),He=new Su(N,Re,Ne,Pe,tt,Ke),Ue=new Qu(N,Ie),We=new Du,Ge=new Pu(Ne),Ye=new ec(N,Re,z,Ve,p,s),Je=new Hu(N,Ve,Pe),nt=new $u(R,Fe,Pe,z),Ze=new nc(R,Ne,Fe),Qe=new Tc(R,Ne,Fe),Fe.programs=He.programs,N.capabilities=Pe,N.extensions=Ne,N.properties=Ie,N.renderLists=We,N.shadowMap=Je,N.state=z,N.info=Fe}m!==1009&&(M=new Ac(m,t.width,t.height,o,r,i));let at=new Yu(N,R);this.xr=at,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){at.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=g.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),Ye.dispose(),We.dispose(),Ge.dispose(),Le.dispose(),Ie.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),tt.dispose(),nt.dispose(),He.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,_t),at.removeEventListener(`sessionend`,vt),yt.stop()};function st(e){e.preventDefault(),ot(`WebGLRenderer: Context Lost.`),P=!0}function ct(){ot(`WebGLRenderer: Context Restored.`),P=!1;let e=Fe.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;rt(),Fe.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function ut(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),Ie.remove(e)}function pt(e){let t=Ie.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Ze;if(c!==null&&(h=ze.get(c),g=Qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=Ie.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),we===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),w=Ge.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Te=this.localClippingEnabled,we=Ke.init(this.clippingPlanes,Te),we===!0&&Ke.setGlobalState(this.clippingPlanes,t),F!==null&&Je.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),w=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ie.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new qs;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,at.setAnimationLoop(e),e===null?yt.stop():yt.start()},at.addEventListener(`sessionstart`,_t),at.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),w=Ge.get(e,j.length),w.init(t),w.state.textureUnits=Le.getTextureUnits(),j.push(w),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,et,t.reversedDepth),Te=this.localClippingEnabled,we=Ke.init(this.clippingPlanes,Te),S=We.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,N.sortObjects)}bt(e,t,0,N.sortObjects),S.finish(),F!==null&&F.updateLights(w.state.lightsArray),N.sortObjects===!0&&S.sort(_e,ve),Ae=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ae&&Ye.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ke.beginShadows();let i=w.state.shadowsArray;if(Je.render(i,e,t),we===!0&&Ke.endShadows(),(r&&M.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Ae&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(S,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Ae&&Ye.render(e),xt(S,e,t)}L!==null&&oe===0&&(Le.updateMultisampleRenderTarget(L),Le.updateRenderTargetMipmap(L)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),tt.resetDefaultState(),se=-1,ce=null,j.pop(),j.length>0?(w=j[j.length-1],Le.setTextureUnits(w.state.textureUnits),we===!0&&Ke.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,F!==null&&F.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Ve.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&S.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),we===!0&&Ke.setGlobalState(N.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&H(i,t,n),a.length>0&&H(a,t,n),o.length>0&&H(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new Wt(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(fe),pe=N.getClearAlpha(),pe<1&&N.setClearColor(0xffffff,.5),N.clear(),Ae&&Ye.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),we===!0&&Ke.setGlobalState(N.clippingPlanes,r),H(e,n,r),Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function H(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=ke);let r=Ie.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=He.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Ot(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=Ie.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=Ie.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=ke),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:jt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ie.get(r),y=w.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Ke.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?Et(r,t,i,s,h):Tt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(z.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==se&&(se=r.id,E=!0),T||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,y.state.sunShadowMap,Le),y.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,Le),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,Le),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,Le));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=nd()),E){if(O.setValue(R,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(k,D),a&&r.fog===!0&&Ue.refreshFogUniforms(k,a),Ue.refreshMaterialUniforms(k,r,ge,he,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}zl.upload(R,Dt(v),k,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zl.upload(R,Dt(v),k,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,C),nt.bind(n,C)}}return C}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=Ie.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ie.get(e.texture).__webglTexture=t,Ie.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ie.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,re=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=Ie.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,Ie.get(e.texture).__webglTexture,Ie.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ie.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ie.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?Ie.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=I),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=Ie.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ie.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ie.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Nt(e){let t=Ie.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ie.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=L===null?null:Ie.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ie.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:Ie.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await lt(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ie.get(e),r=Ie.get(t),h=Ie.get(n.__renderTarget),g=Ie.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ie.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ie.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ie.has(e)){let n=Ie.get(e),r=Ie.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ee),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){Ie.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){re=0,oe=0,L=null,z.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}},id=`jellynauts_save_v1`,ad=new class{constructor(){this.sdk=null,this.env=`none`,this.ready=!1,this.inGameplay=!1,this.inLoading=!1,this.adPlaying=!1,this.onMuteChange=null,this.onAdState=null,this.settingsMuted=!1}async init(){let e=window;for(let t=0;t<20&&!(e.CrazyGames&&e.CrazyGames.SDK);t++)await new Promise(e=>setTimeout(e,50));if(!(e.CrazyGames&&e.CrazyGames.SDK))this.ready=!0;else{try{let t=e.CrazyGames.SDK;await Promise.race([t.init(),new Promise((e,t)=>setTimeout(()=>t(Error(`sdk init timeout`)),6e3))]),this.sdk=t,this.env=t.environment||`unknown`,this.env===`disabled`&&(this.sdk=null)}catch(e){console.warn(`[CrazyGames SDK] init failed, continuing without it`,e),this.sdk=null}if(this.sdk)try{let e=this.sdk.game&&this.sdk.game.settings;this.settingsMuted=!!(e&&e.muteAudio),this.sdk.game&&this.sdk.game.addSettingsChangeListener&&this.sdk.game.addSettingsChangeListener(e=>{this.settingsMuted=!!(e&&e.muteAudio),this.onMuteChange&&this.onMuteChange(this.settingsMuted)})}catch{}this.ready=!0}}get available(){return!!this.sdk}_call(e,...t){if(this.sdk)try{let n=e.split(`.`),r=this.sdk;for(let e=0;e<n.length-1;e++)if(r=r[n[e]],!r)return;let i=r[n[n.length-1]];if(typeof i==`function`)return i.apply(r,t)}catch(t){console.warn(`[CrazyGames SDK]`,e,t)}}loadingStart(){this.inLoading||(this.inLoading=!0,this._call(`game.loadingStart`))}loadingStop(){this.inLoading&&(this.inLoading=!1,this._call(`game.loadingStop`))}gameplayStart(){this.inGameplay||(this.inGameplay=!0,this._call(`game.gameplayStart`))}gameplayStop(){this.inGameplay&&(this.inGameplay=!1,this._call(`game.gameplayStop`))}happytime(){this._call(`game.happytime`)}_ad(e){return new Promise(t=>{if(!this.sdk||!this.sdk.ad||this.adPlaying){t(e!==`rewarded`);return}let n=!1,r=e=>{n||(n=!0,this.adPlaying=!1,this.onAdState&&this.onAdState(!1),t(e))};try{this.sdk.ad.requestAd(e,{adStarted:()=>{this.adPlaying=!0,this.onAdState&&this.onAdState(!0)},adFinished:()=>r(!0),adError:t=>{console.info(`[CrazyGames SDK] ad error/no-fill`,t),r(e!==`rewarded`)}})}catch{r(e!==`rewarded`)}setTimeout(()=>{this.adPlaying||r(e!==`rewarded`)},15e3)})}midgameAd(){return this._ad(`midgame`)}rewardedAd(){return this._ad(`rewarded`)}save(e){let t=JSON.stringify(e),n=!1;if(this.sdk&&this.sdk.data&&typeof this.sdk.data.setItem==`function`)try{this.sdk.data.setItem(id,t),n=!0}catch{}try{localStorage.setItem(id,t),n=!0}catch{}return n}load(){let e=null;if(this.sdk&&this.sdk.data&&typeof this.sdk.data.getItem==`function`)try{e=this.sdk.data.getItem(id)}catch{e=null}if(!e)try{e=localStorage.getItem(id)}catch{e=null}if(!e)return null;try{return JSON.parse(e)}catch{return null}}wipe(){if(this.sdk&&this.sdk.data&&typeof this.sdk.data.removeItem==`function`)try{this.sdk.data.removeItem(id)}catch{}try{localStorage.removeItem(id)}catch{}}},od=e=>440*2**((e-69)/12),sd=new class{constructor(){this.ctx=null,this.muted=!1,this.externalMute=!1,this.sfxVol=.8,this.musicVol=.55,this._last={},this.music={track:null,step:0,nextTime:0,intensity:0,timer:null,bar:0},this.loops={}}unlock(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=10,this.comp.ratio.value=4,this.comp.attack.value=.004,this.comp.release.value=.2,this.master.connect(this.comp),this.comp.connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(this.master),this.mus=t.createGain(),this.mus.connect(this.master),this.musFilter=t.createBiquadFilter(),this.musFilter.type=`lowpass`,this.musFilter.frequency.value=18e3,this.musFilter.connect(this.mus),this.verb=this._makeReverb(),this.verb.out.connect(this.master);let n=t.sampleRate*2;this.noiseBuf=t.createBuffer(1,n,t.sampleRate);let r=this.noiseBuf.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;this.brownBuf=t.createBuffer(1,n,t.sampleRate);let i=this.brownBuf.getChannelData(0),a=0;for(let e=0;e<n;e++)a=(a+.02*(Math.random()*2-1))/1.02,i[e]=a*3.5;if(this._applyVolumes(),this._pendingTrack){let e=this._pendingTrack;this._pendingTrack=null,this.playMusic(e)}}_makeReverb(){let e=this.ctx,t=e.createGain();t.gain.value=1;let n=e.createGain();n.gain.value=.22;for(let r of[.0297,.0371,.0411,.0437]){let i=e.createDelay(1);i.delayTime.value=r*2.2;let a=e.createGain();a.gain.value=.62;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=3200,t.connect(i),i.connect(o),o.connect(a),a.connect(i),o.connect(n)}return{input:t,out:n}}_applyVolumes(){if(!this.ctx)return;let e=this.muted||this.externalMute?0:1,t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e,t,.05),this.sfx.gain.value=this.sfxVol,this.mus.gain.value=this.musicVol*.55}setMuted(e){this.muted=e,this._applyVolumes()}setExternalMute(e){this.externalMute=e,this._applyVolumes()}setSfxVolume(e){this.sfxVol=e,this._applyVolumes()}setMusicVolume(e){this.musicVol=e,this._applyVolumes()}_throttle(e,t){let n=performance.now();return this._last[e]&&n-this._last[e]<t?!0:(this._last[e]=n,!1)}_env(e,t,n,r,i,a=1e-4){e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(r,2e-4),t+n),e.gain.exponentialRampToValueAtTime(Math.max(a,1e-4),t+n+i)}tone({type:e=`sine`,f:t=440,f2:n=null,t:r=0,a:i=.005,d:a=.2,vol:o=.3,dest:s=null,verb:c=0,detune:l=0,q:u=null,lp:d=null}){if(!this.ctx)return;let f=this.ctx,p=f.currentTime+r,m=f.createOscillator();m.type=e,m.frequency.setValueAtTime(t,p),l&&(m.detune.value=l),n&&m.frequency.exponentialRampToValueAtTime(Math.max(20,n),p+i+a);let h=f.createGain();this._env(h,p,i,o,a);let g=m;if(d){let e=f.createBiquadFilter();e.type=`lowpass`,e.frequency.value=d,u&&(e.Q.value=u),m.connect(e),g=e}if(g.connect(h),h.connect(s||this.sfx),c){let e=f.createGain();e.gain.value=c,h.connect(e),e.connect(this.verb.input)}m.start(p),m.stop(p+i+a+.05),m.onended=()=>{m.disconnect(),h.disconnect()}}noise({t:e=0,a:t=.002,d:n=.15,vol:r=.3,type:i=`bandpass`,f:a=1e3,f2:o=null,q:s=1,brown:c=!1,dest:l=null,verb:u=0,rate:d=1}){if(!this.ctx)return;let f=this.ctx,p=f.currentTime+e,m=f.createBufferSource();m.buffer=c?this.brownBuf:this.noiseBuf,m.playbackRate.value=d;let h=f.createBiquadFilter();h.type=i,h.frequency.setValueAtTime(a,p),h.Q.value=s,o&&h.frequency.exponentialRampToValueAtTime(Math.max(20,o),p+t+n);let g=f.createGain();if(this._env(g,p,t,r,n),m.connect(h),h.connect(g),g.connect(l||this.sfx),u){let e=f.createGain();e.gain.value=u,g.connect(e),e.connect(this.verb.input)}let _=Math.random()*1.5;m.start(p,_),m.stop(p+t+n+.05),m.onended=()=>{m.disconnect(),h.disconnect(),g.disconnect()}}dig(e,t=1){if(!this.ctx||this._throttle(`dig`,55))return;let n={regolith:[500,.6,.12],stone:[900,.8,.1],basalt:[1100,1.2,.09],ironstone:[1800,3,.08],obsidian:[2600,4,.07],crystal:[3400,6,.09],neutronium:[2200,8,.1],ice:[3e3,3,.08],magma:[700,1,.12],scrap:[2e3,6,.08],goldstone:[1500,2,.09]}[e]||[900,1,.1],r=.16+Math.random()*.06;this.noise({f:n[0]*(.8+Math.random()*.4),q:n[1],d:n[2],vol:r*t}),this.noise({f:220,type:`lowpass`,d:.07,vol:.12*t,brown:!0}),(e===`crystal`||e===`ice`||e===`obsidian`)&&this.tone({type:`sine`,f:2e3+Math.random()*1800,d:.15,vol:.03})}hitStone(e=1){this.ctx&&!this._throttle(`hit`,60)&&(this.noise({f:700+Math.random()*400,q:.9,d:.16,vol:.28*e}),this.tone({type:`sine`,f:140,f2:60,d:.12,vol:.25*e}))}clink(){if(!this.ctx||this._throttle(`clink`,110))return;let e=1800+Math.random()*600;[1,2.76,5.4].forEach((t,n)=>this.tone({type:`sine`,f:e*t,d:.25-n*.06,vol:.06/(n+1),verb:.2})),this.noise({f:5e3,q:2,d:.03,vol:.12})}pickup(e=0,t=!1){if(!this.ctx||this._throttle(`pick`,28))return;let n=[0,2,4,7,9,12,14,16,19,21,24],r=od(76+n[Math.min(n.length-1,Math.floor(e/3))]);this.tone({type:`sine`,f:r,d:.18,vol:t?.16:.1,verb:.25}),this.tone({type:`triangle`,f:r*2,d:.1,vol:.04}),t&&(this.tone({type:`sine`,f:r*1.5,t:.06,d:.25,vol:.1,verb:.4}),this.tone({type:`sine`,f:r*2,t:.12,d:.35,vol:.08,verb:.5}))}coin(){this.ctx&&!this._throttle(`coin`,40)&&(this.tone({type:`square`,f:od(83),d:.06,vol:.05,lp:4e3}),this.tone({type:`square`,f:od(88),t:.06,d:.18,vol:.05,lp:4e3}))}artifact(){if(this.ctx){[72,76,79,84,88].forEach((e,t)=>this.tone({type:`triangle`,f:od(e),t:t*.07,d:.5,vol:.13,verb:.5}));for(let e=0;e<10;e++)this.tone({type:`sine`,f:od(96+e%5*2),t:.35+e*.04,d:.2,vol:.03,verb:.6});this.noise({f:8e3,type:`highpass`,a:.2,d:.8,vol:.05,verb:.5})}}explosion(e=1){this.ctx&&(this.noise({type:`lowpass`,f:2500,f2:120,a:.003,d:.9*e,vol:.55*Math.min(1.4,e),brown:!1,verb:.3}),this.noise({type:`lowpass`,f:400,f2:60,a:.01,d:1.4*e,vol:.6,brown:!0}),this.tone({type:`sine`,f:90,f2:28,a:.005,d:.8*e,vol:.6}),this.noise({f:3e3,q:.7,a:.001,d:.06,vol:.4}))}thud(e=.4){this.ctx&&(this.tone({type:`sine`,f:110,f2:40,d:.18,vol:e}),this.noise({type:`lowpass`,f:500,d:.12,vol:e*.5}))}jump(){if(!this.ctx||this._throttle(`jump`,80))return;let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.currentTime;e.type=`sine`,e.frequency.setValueAtTime(220,n),e.frequency.exponentialRampToValueAtTime(620,n+.16);let r=this.ctx.createOscillator(),i=this.ctx.createGain();r.frequency.value=28,i.gain.value=40,r.connect(i),i.connect(e.frequency),this._env(t,n,.005,.16,.2),e.connect(t),t.connect(this.sfx),e.start(n),r.start(n),e.stop(n+.25),r.stop(n+.25),e.onended=()=>{e.disconnect(),t.disconnect(),r.disconnect(),i.disconnect()}}land(e=1){this.ctx&&!this._throttle(`land`,120)&&(this.noise({type:`lowpass`,f:900,f2:200,d:.12,vol:.18*e,brown:!0}),this.tone({type:`sine`,f:180,f2:90,d:.1,vol:.12*e}))}squish(){this.ctx&&!this._throttle(`squish`,90)&&(this.tone({type:`sine`,f:300,f2:120,d:.12,vol:.12}),this.noise({f:600,q:3,d:.08,vol:.08}))}squeak(e=1){this.ctx&&!this._throttle(`squeak`,70)&&(this.tone({type:`square`,f:900*e,f2:1500*e,d:.08,vol:.05,lp:3e3}),this.tone({type:`square`,f:1300*e,f2:800*e,t:.08,d:.08,vol:.05,lp:3e3}))}pop(){if(this.ctx){this.tone({type:`sine`,f:600,f2:1800,d:.06,vol:.2}),this.noise({f:2e3,q:1,d:.12,vol:.2});for(let e=0;e<6;e++)this.tone({type:`triangle`,f:od(84+e*2),t:.05+e*.03,d:.15,vol:.05,verb:.3})}}click(){this.ctx&&this.tone({type:`triangle`,f:1400,d:.04,vol:.08})}hover(){this.ctx&&!this._throttle(`hover`,50)&&this.tone({type:`sine`,f:2200,d:.03,vol:.03})}buy(){this.ctx&&(this.noise({f:6e3,q:1,d:.08,vol:.15}),[88,91,96].forEach((e,t)=>this.tone({type:`triangle`,f:od(e),t:.05+t*.06,d:.4,vol:.1,verb:.4})),this.tone({type:`sine`,f:120,f2:60,d:.15,vol:.2}))}error(){this.ctx&&(this.tone({type:`square`,f:160,d:.18,vol:.06,lp:900}),this.tone({type:`square`,f:120,t:.12,d:.2,vol:.06,lp:900}))}alarm(){this.ctx&&!this._throttle(`alarm`,900)&&(this.tone({type:`sawtooth`,f:660,f2:880,a:.02,d:.35,vol:.06,lp:2400}),this.tone({type:`sawtooth`,f:880,f2:660,t:.38,a:.02,d:.35,vol:.06,lp:2400}))}tick(){this.ctx&&this.tone({type:`square`,f:1800,d:.025,vol:.04,lp:5e3})}coreHit(){this.ctx&&!this._throttle(`core`,90)&&(this.tone({type:`sawtooth`,f:70,f2:45,d:.25,vol:.18,lp:600}),this.tone({type:`sine`,f:900+Math.random()*300,d:.2,vol:.05,verb:.4}),this.noise({f:3500,q:4,d:.06,vol:.1}))}shatter(){if(this.ctx){this.explosion(2.2);for(let e=0;e<18;e++)this.tone({type:`sine`,f:1500+Math.random()*4e3,t:.05+Math.random()*.8,d:.3,vol:.04,verb:.6});this.noise({type:`highpass`,f:3e3,a:.01,d:1.8,vol:.18,verb:.6})}}whoosh(e=1){this.ctx&&this.noise({type:`bandpass`,f:400,f2:3e3,q:1.2,a:.15,d:.45,vol:.2*e})}beep(){this.ctx&&(this.tone({type:`square`,f:1200,d:.05,vol:.04,lp:4e3}),this.tone({type:`square`,f:1600,t:.07,d:.05,vol:.04,lp:4e3}))}fuse(){this.ctx&&!this._throttle(`fuse`,70)&&this.noise({f:5e3,q:2,d:.06,vol:.06})}laserPew(){this.ctx&&!this._throttle(`pew`,60)&&this.tone({type:`square`,f:1800,f2:300,d:.14,vol:.05,lp:3500})}meteorFall(){this.ctx&&this.noise({type:`bandpass`,f:3e3,f2:300,q:2,a:.3,d:.6,vol:.12})}fanfareWin(){this.ctx&&([[67,0],[72,.12],[76,.24],[79,.36],[84,.55],[79,.75],[84,.88]].forEach(([e,t])=>{this.tone({type:`sawtooth`,f:od(e),t,d:.45,vol:.07,lp:2800,verb:.4}),this.tone({type:`square`,f:od(e-12),t,d:.4,vol:.04,lp:1500})}),[60,64,67,72].forEach(e=>this.tone({type:`triangle`,f:od(e),t:.88,a:.05,d:1.6,vol:.06,verb:.6})))}sadTrombone(){if(this.ctx)for(let[e,t,n]of[[62,0,.35],[61,.42,.35],[60,.84,.35],[59,1.26,1.3]]){let r=this.ctx,i=r.currentTime+t,a=r.createOscillator();a.type=`sawtooth`,a.frequency.value=od(e-12);let o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=900,o.Q.value=3;let s=r.createGain();if(this._env(s,i,.04,.12,n),n>1){let e=r.createOscillator(),t=r.createGain();e.frequency.value=6,t.gain.value=6,e.connect(t),t.connect(a.frequency),e.start(i),e.stop(i+n+.1)}a.connect(o),o.connect(s),s.connect(this.sfx),a.start(i),a.stop(i+n+.1)}}voice(e){if(!this.ctx||this._throttle(`voice`,62))return;let t=({cmd:150,doc:260,barry:190,gus:380}[e]||220)*2**((Math.random()*7-3)/12),n=this.ctx,r=n.currentTime,i=n.createOscillator();i.type=e===`doc`?`triangle`:`square`,i.frequency.setValueAtTime(t,r),i.frequency.linearRampToValueAtTime(t*(.9+Math.random()*.25),r+.07);let a=n.createBiquadFilter();a.type=`bandpass`,a.frequency.value=700+Math.random()*1400,a.Q.value=2.5;let o=n.createGain();this._env(o,r,.008,.11,.07),i.connect(a),a.connect(o),o.connect(this.sfx),i.start(r),i.stop(r+.1),i.onended=()=>{i.disconnect(),a.disconnect(),o.disconnect()}}whaleSong(){if(!this.ctx)return;let e=this.ctx,t=e.currentTime;for(let[n,r,i,a]of[[0,220,160,1.6],[1.5,180,260,1.4],[3,260,140,2]]){let o=e.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(r,t+n),o.frequency.exponentialRampToValueAtTime(i,t+n+a);let s=e.createOscillator();s.frequency.value=5;let c=e.createGain();c.gain.value=8,s.connect(c),c.connect(o.frequency);let l=e.createGain();this._env(l,t+n,.3,.14,a),o.connect(l),l.connect(this.sfx),this.verb&&l.connect(this.verb.input),o.start(t+n),s.start(t+n),o.stop(t+n+a+.2),s.stop(t+n+a+.2)}}loop(e,t,n=1){if(!this.ctx)return;let r=this.loops[e];if(!r&&t){let t=this.ctx,n=t.createGain();if(n.gain.value=0,n.connect(this.sfx),r={g:n,nodes:[]},e===`jet`){let e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let i=t.createBiquadFilter();i.type=`bandpass`,i.frequency.value=700,i.Q.value=.7;let a=t.createBiquadFilter();a.type=`lowpass`,a.frequency.value=2200,e.connect(i),i.connect(a),a.connect(n),e.start();let o=t.createOscillator();o.type=`sawtooth`,o.frequency.value=55;let s=t.createGain();s.gain.value=.15;let c=t.createBiquadFilter();c.type=`lowpass`,c.frequency.value=200,o.connect(c),c.connect(s),s.connect(n),o.start(),r.nodes.push(e,o),r.filter=i,r.vol=.32}else if(e===`beam`){let e=t.createOscillator();e.type=`sawtooth`,e.frequency.value=110;let i=t.createOscillator();i.type=`sawtooth`,i.frequency.value=221.4;let a=t.createOscillator();a.frequency.value=9;let o=t.createGain();o.gain.value=300;let s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=1400,s.Q.value=6,a.connect(o),o.connect(s.frequency),e.connect(s),i.connect(s),s.connect(n),e.start(),i.start(),a.start();let c=t.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;let l=t.createBiquadFilter();l.type=`highpass`,l.frequency.value=4e3;let u=t.createGain();u.gain.value=.35,c.connect(l),l.connect(u),u.connect(n),c.start(),r.nodes.push(e,i,a,c),r.filter=s,r.vol=.12,r.osc=[e,i]}else if(e===`drill`){let e=t.createOscillator();e.type=`sawtooth`,e.frequency.value=95;let i=t.createOscillator();i.type=`square`,i.frequency.value=24;let a=t.createGain();a.gain.value=.5;let o=t.createGain();o.gain.value=.5,i.connect(a),a.connect(o.gain);let s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=1200,e.connect(s),s.connect(o),o.connect(n),e.start(),i.start();let c=t.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;let l=t.createBiquadFilter();l.type=`bandpass`,l.frequency.value=1800,l.Q.value=1;let u=t.createGain();u.gain.value=.6,c.connect(l),l.connect(u),u.connect(o),c.start(),r.nodes.push(e,i,c),r.filter=s,r.vol=.16,r.osc=[e],r.lfo=i}else if(e===`hole`){let e=t.createOscillator();e.type=`sine`,e.frequency.value=48;let i=t.createOscillator();i.type=`triangle`,i.frequency.value=96.5;let a=t.createBiquadFilter();a.type=`lowpass`,a.frequency.value=600,e.connect(a),i.connect(a),a.connect(n),e.start(),i.start();let o=t.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0,o.playbackRate.value=.4;let s=t.createBiquadFilter();s.type=`bandpass`,s.frequency.value=500,s.Q.value=2,o.connect(s),s.connect(n),o.start(),r.nodes.push(e,i,o),r.filter=a,r.vol=.3}else if(e===`alarm`){let e=t.createOscillator();e.type=`square`,e.frequency.value=600;let i=t.createOscillator();i.frequency.value=2.2;let a=t.createGain();a.gain.value=180,i.connect(a),a.connect(e.frequency);let o=t.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1500,e.connect(o),o.connect(n),e.start(),i.start(),r.nodes.push(e,i),r.vol=.025}this.loops[e]=r}if(!r)return;let i=this.ctx.currentTime,a=t?r.vol*n:0;r.g.gain.setTargetAtTime(a,i,t?.03:.08),r.filter&&e===`jet`&&r.filter.frequency.setTargetAtTime(500+900*n,i,.05),r.osc&&e===`drill`&&r.osc[0].frequency.setTargetAtTime(80+n*40,i,.05)}stopAllLoops(){for(let e in this.loops)this.loop(e,!1)}playMusic(e){this.ctx?this.music.track!==e&&(this.music.track=e,this.music.step=0,this.music.bar=0,this.music.nextTime=this.ctx.currentTime+.1,this.music.timer||(this.music.timer=setInterval(()=>this._schedule(),25))):this._pendingTrack=e}stopMusic(){this.music.track=null}setIntensity(e){this.music.intensity=Math.max(0,Math.min(1,e))}setMusicFilter(e){this.ctx&&this.musFilter.frequency.setTargetAtTime(e?18e3:700,this.ctx.currentTime,.3)}_schedule(){if(!this.ctx||!this.music.track)return;let e=this.music,t=e.track,n=60/(t===`shop`?92:t===`menu`?84:112+e.intensity*22)/4;for(;e.nextTime<this.ctx.currentTime+.12;)t===`shop`?this._stepShop(e.step,e.nextTime,n):this._stepPlay(e.step,e.nextTime,n,t===`menu`?.05:e.intensity),e.step++,e.step%16==0&&e.bar++,e.nextTime+=n}_mtone(e,t,n,r,i,a=0,o=.005,s=null,c=0){let l=this.ctx,u=l.createOscillator();u.type=e,u.frequency.value=t;let d=l.createGain();d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(i,n+o),d.gain.exponentialRampToValueAtTime(1e-4,n+r);let f=u;if(a){let e=l.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a,u.connect(e),f=e}if(f.connect(d),d.connect(s||this.musFilter),c){let e=l.createGain();e.gain.value=c,d.connect(e),e.connect(this.verb.input)}u.start(n),u.stop(n+r+.02),u.onended=()=>{u.disconnect(),d.disconnect()}}_mkick(e,t=.5){let n=this.ctx,r=n.createOscillator(),i=n.createGain();r.frequency.setValueAtTime(150,e),r.frequency.exponentialRampToValueAtTime(42,e+.12),i.gain.setValueAtTime(t,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.3),r.connect(i),i.connect(this.musFilter),r.start(e),r.stop(e+.32),r.onended=()=>{r.disconnect(),i.disconnect()}}_mnoise(e,t,n,r,i=`highpass`,a=.8){let o=this.ctx,s=o.createBufferSource();s.buffer=this.noiseBuf;let c=o.createBiquadFilter();c.type=i,c.frequency.value=r,c.Q.value=a;let l=o.createGain();l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c),c.connect(l),l.connect(this.musFilter),s.start(e,Math.random()),s.stop(e+t+.02),s.onended=()=>{s.disconnect(),c.disconnect(),l.disconnect()}}_stepPlay(e,t,n,r){let i=[[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],a=i[this.music.bar%i.length],o=e%16;if(o===0)for(let e of a)this._mtone(`sawtooth`,od(e),t,n*16,.022,900+r*1400,.35,null,.3),this._mtone(`sawtooth`,od(e)*1.005,t,n*16,.018,900+r*1400,.35);let s=a[0]-24;if((r>.55?[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1]:[1,0,0,0,1,0,0,0,1,0,0,1,0,0,1,0])[o]){let e=o%4==2&&r>.4?12:0;this._mtone(`sawtooth`,od(s+e),t,n*1.6,.1,300+r*900,.004),this._mtone(`sine`,od(s),t,n*1.8,.12)}if(r>.18){let i=[a[0]+12,a[1]+12,a[2]+12,a[1]+12,a[0]+24,a[2]+12,a[1]+12,a[2]+12];o%(r>.6?1:2)==0&&this._mtone(`square`,od(i[(e>>(r>.6?0:1))%8]),t,n*1.4,.022,2200+r*2500,.003,null,.25)}r>.1&&o%4==0&&(r>.3||o%8==0)&&this._mkick(t,.45),r>.4&&o%4==2&&this._mnoise(t,.05,.05,7e3),r>.75&&o%2==1&&this._mnoise(t,.03,.03,9e3),r>.5&&(o===4||o===12)&&(this._mnoise(t,.16,.12,1800,`bandpass`,.9),this._mtone(`triangle`,190,t,.08,.06)),r>.85&&o===0&&this.music.bar%2==0&&this._mtone(`sawtooth`,od(a[0]+24),t,n*6,.03,3e3,.01,null,.4)}_stepShop(e,t,n){let r=[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,61,64,67]][this.music.bar%4],i=e%16;if(i===0||i===10)for(let e of r)this._mtone(`sine`,od(e),t,n*7,.035,0,.01,null,.35),this._mtone(`triangle`,od(e+12),t,n*3,.008);i%4==0&&this._mtone(`triangle`,od(r[0]-24+[0,4,7,9][i/4]),t,n*3.5,.13,900),i%4==2&&this._mnoise(t,.06,.03,6e3),(i===0||i===8)&&this._mkick(t,.18),i%8==4&&this._mnoise(t,.2,.035,2500,`bandpass`,.6);let a=[0,-1,2,-1,1,-1,3,2,-1,1,-1,0,-1,2,-1,-1];a[i]>=0&&this.music.bar%2==1&&this._mtone(`sine`,od(r[a[i]]+12),t,n*2.5,.05,0,.004,null,.4)}},cd=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
float fbm3(vec3 p, int oct) {
  float a = 0.5, s = 0.0, n = 0.0;
  for (int i = 0; i < 9; i++) { if (i >= oct) break; s += a * snoise(p); n += a; p *= 2.03; a *= 0.5; }
  return s / n;
}
float ridge3(vec3 p, int oct) {
  float a = 0.5, s = 0.0, n = 0.0;
  for (int i = 0; i < 8; i++) { if (i >= oct) break; s += a * (1.0 - abs(snoise(p))); n += a; p *= 2.07; a *= 0.5; }
  return s / n;
}
`,ld=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ud=`
vec3 equirectDir(vec2 uv) {
  float a = (uv.x - 0.5) * 6.28318530718;
  float lat = (uv.y - 0.5) * 3.14159265359;
  return vec3(cos(lat) * cos(a), sin(lat), cos(lat) * sin(a));
}
// Matches THREE.SphereGeometry uv layout
vec3 sphereDir(vec2 uv) {
  float ph = uv.x * 6.28318530718;
  float th = (1.0 - uv.y) * 3.14159265359;
  return vec3(-cos(ph) * sin(th), cos(th), sin(ph) * sin(th));
}
`;function dd(e){let t=e>>>0;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var fd=class{constructor(e=1){this.r=dd(e)}next(){return this.r()}range(e,t){return e+(t-e)*this.r()}int(e,t){return Math.floor(e+(t-e+1)*this.r())}pick(e){return e[Math.floor(this.r()*e.length)]}chance(e){return this.r()<e}weighted(e){let t=0;for(let n of e)t+=n[1];let n=this.r()*t;for(let t of e)if(n-=t[1],n<=0)return t[0];return e[e.length-1][0]}};function pd(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}function md(e,t,n){let r=e*374761393+t*668265263+n*0x7fffffff|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}var hd=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),gd=class{constructor(e=1){let t=dd(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let e=0;e<512;e++)this.perm[e]=n[e&255],this.permMod12[e]=this.perm[e]%12}noise2(e,t){let n=this.perm,r=this.permMod12,i=.5*(Math.sqrt(3)-1),a=(3-Math.sqrt(3))/6,o=0,s=0,c=0,l=(e+t)*i,u=Math.floor(e+l),d=Math.floor(t+l),f=(u+d)*a,p=e-(u-f),m=t-(d-f),h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+a,v=m-g+a,y=p-1+2*a,b=m-1+2*a,x=u&255,S=d&255,C=.5-p*p-m*m;if(C>=0){let e=r[x+n[S]]*3;C*=C,o=C*C*(hd[e]*p+hd[e+1]*m)}let w=.5-_*_-v*v;if(w>=0){let e=r[x+h+n[S+g]]*3;w*=w,s=w*w*(hd[e]*_+hd[e+1]*v)}let T=.5-y*y-b*b;if(T>=0){let e=r[x+1+n[S+1]]*3;T*=T,c=T*T*(hd[e]*y+hd[e+1]*b)}return 70*(o+s+c)}noise3(e,t,n){let r=this.perm,i=this.permMod12,a=1/6,o,s,c,l,u=(e+t+n)*.3333333333333333,d=Math.floor(e+u),f=Math.floor(t+u),p=Math.floor(n+u),m=(d+f+p)*a,h=e-(d-m),g=t-(f-m),_=n-(p-m),v,y,b,x,S,C;h>=g?g>=_?(v=1,y=0,b=0,x=1,S=1,C=0):h>=_?(v=1,y=0,b=0,x=1,S=0,C=1):(v=0,y=0,b=1,x=1,S=0,C=1):g<_?(v=0,y=0,b=1,x=0,S=1,C=1):h<_?(v=0,y=1,b=0,x=0,S=1,C=1):(v=0,y=1,b=0,x=1,S=1,C=0);let w=h-v+a,T=g-y+a,E=_-b+a,D=h-x+2*a,O=g-S+2*a,k=_-C+2*a,A=h-1+3*a,j=g-1+3*a,M=_-1+3*a,N=d&255,P=f&255,F=p&255,I=.6-h*h-g*g-_*_;if(I<0)o=0;else{let e=i[N+r[P+r[F]]]*3;I*=I,o=I*I*(hd[e]*h+hd[e+1]*g+hd[e+2]*_)}let ee=.6-w*w-T*T-E*E;if(ee<0)s=0;else{let e=i[N+v+r[P+y+r[F+b]]]*3;ee*=ee,s=ee*ee*(hd[e]*w+hd[e+1]*T+hd[e+2]*E)}let te=.6-D*D-O*O-k*k;if(te<0)c=0;else{let e=i[N+x+r[P+S+r[F+C]]]*3;te*=te,c=te*te*(hd[e]*D+hd[e+1]*O+hd[e+2]*k)}let ne=.6-A*A-j*j-M*M;if(ne<0)l=0;else{let e=i[N+1+r[P+1+r[F+1]]]*3;ne*=ne,l=ne*ne*(hd[e]*A+hd[e+1]*j+hd[e+2]*M)}return 32*(o+s+c+l)}fbm2(e,t,n=4,r=2,i=.5){let a=1,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=a*this.noise2(e*o,t*o),c+=a,a*=i,o*=r;return s/c}fbm3(e,t,n,r=4,i=2,a=.5){let o=1,s=1,c=0,l=0;for(let u=0;u<r;u++)c+=o*this.noise3(e*s,t*s,n*s),l+=o,o*=a,s*=i;return c/l}ridged2(e,t,n=4){let r=1,i=1,a=0,o=0;for(let s=0;s<n;s++)a+=r*(1-Math.abs(this.noise2(e*i,t*i))),o+=r,r*=.5,i*=2;return a/o}},_d=class{constructor(e=7){let t=dd(e);this.gx=new Float32Array(4096),this.gy=new Float32Array(4096);for(let e=0;e<4096;e++){let n=t()*Math.PI*2;this.gx[e]=Math.cos(n),this.gy[e]=Math.sin(n)}this.seed=e}_g(e,t,n){return e=(e%n+n)%n,t=(t%n+n)%n,(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(this.seed,83492791))&4095}noise(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=this._g(r,i,n),u=this._g(r+1,i,n),d=this._g(r,i+1,n),f=this._g(r+1,i+1,n),p=this.gx[l]*a+this.gy[l]*o,m=this.gx[u]*(a-1)+this.gy[u]*o,h=this.gx[d]*a+this.gy[d]*(o-1),g=this.gx[f]*(a-1)+this.gy[f]*(o-1),_=p+(m-p)*s;return(_+(h+(g-h)*s-_)*c)*1.414}fbm(e,t,n,r=5,i=.5){let a=1,o=0,s=0,c=n;for(let n=0;n<r;n++)o+=a*this.noise(e*c,t*c,c),s+=a,a*=i,c*=2;return o/s}worley(e,t,n){let r=e*n,i=t*n,a=Math.floor(r),o=Math.floor(i),s=9,c=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let l=a+t,u=o+e,d=(l%n+n)%n,f=(u%n+n)%n,p=l+md(d,f,this.seed),m=u+md(f,d,this.seed+17),h=Math.hypot(p-r,m-i);h<s?(c=s,s=h):h<c&&(c=h)}return[s,c]}};function vd(e=512){let t=new _d(1337),n=new Uint8Array(e*e*4),r=[];for(let e=0;e<26;e++)r.push([pd(e,3),pd(e,9),.015+pd(e,17)*.06]);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=a/e,s=i/e,c=t.fbm(o,s,4,5,.55),l=t.fbm(o+.37,s+.11,32,3,.5),[u,d]=t.worley(o,s,7),[f,p]=t.worley(o+.5,s+.25,19),m=Math.max(1-Math.min(1,(d-u)*14),.7*(1-Math.min(1,(p-f)*18))),h=Math.max(0,m)**3,g=0;for(let e of r){let t=Math.abs(o-e[0]);t=Math.min(t,1-t);let n=Math.abs(s-e[1]);n=Math.min(n,1-n);let r=Math.hypot(t,n)/e[2];r<1.4&&(r<1&&(g-=(1-r*r)*.6),g+=Math.exp(-(((r-1)*5)**2))*.35)}let _=+(pd(a*7+3,i*13+1)>.985),v=.5+c*.35+l*.18-h*.14+_*.18+g*.08,y=.5+l*.3-_*.3,b=.5+c*.25+l*.12-h*.22+g*.25,x=(i*e+a)*4;n[x]=Math.max(0,Math.min(255,v*255)),n[x+1]=Math.max(0,Math.min(255,y*255)),n[x+2]=Math.max(0,Math.min(255,h*255)),n[x+3]=Math.max(0,Math.min(255,b*255))}let i=new _i(n,e,e,F);return i.wrapS=i.wrapT=d,i.magFilter=_,i.minFilter=y,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function yd(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new Vi(i);return a.colorSpace=r.linear?``:qe,a.anisotropy=4,r.repeat&&(a.wrapS=a.wrapT=d),a.needsUpdate=!0,a}var bd=new Map;function xd(e,t){return bd.has(e)||bd.set(e,t()),bd.get(e)}var q={label:(e,t=`#c22`,n=`#fff`,r=256,i=128,a=`bold 84px Impact, Arial Black, sans-serif`)=>xd(`label:`+e+t+n+r+i,()=>yd(r,i,o=>{o.fillStyle=t,o.fillRect(0,0,r,i);for(let e=0;e<300;e++)o.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,o.fillRect(Math.random()*r,Math.random()*i,2+Math.random()*6,2+Math.random()*6);o.fillStyle=n,o.font=a,o.textAlign=`center`,o.textBaseline=`middle`,o.strokeStyle=`rgba(0,0,0,0.35)`,o.lineWidth=6,o.strokeText(e,r/2,i/2+4),o.fillText(e,r/2,i/2+4)})),stripes:()=>xd(`stripes`,()=>yd(128,128,e=>{e.fillStyle=`#f5c400`,e.fillRect(0,0,128,128),e.fillStyle=`#151515`;for(let t=-4;t<8;t++)e.beginPath(),e.moveTo(t*32,0),e.lineTo(t*32+16,0),e.lineTo(t*32+16+128,128),e.lineTo(t*32+128,128),e.closePath(),e.fill();for(let t=0;t<200;t++)e.fillStyle=`rgba(80,60,40,${Math.random()*.15})`,e.fillRect(Math.random()*128,Math.random()*128,3,3)},{repeat:!0})),solar:()=>xd(`solar`,()=>yd(256,256,e=>{let t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,`#0d2a6b`),t.addColorStop(.5,`#1b47a8`),t.addColorStop(1,`#0b1f52`),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle=`#b9c7e6`,e.lineWidth=3;for(let t=0;t<=8;t++)e.beginPath(),e.moveTo(t*32,0),e.lineTo(t*32,256),e.stroke(),e.beginPath(),e.moveTo(0,t*32),e.lineTo(256,t*32),e.stroke();e.strokeStyle=`rgba(160,190,255,0.25)`,e.lineWidth=1;for(let t=0;t<64;t++)e.beginPath(),e.moveTo(t*4,0),e.lineTo(t*4,256),e.stroke()})),foil:()=>xd(`foil`,()=>yd(256,256,e=>{e.fillStyle=`#c89b2c`,e.fillRect(0,0,256,256);for(let t=0;t<140;t++){let t=Math.random()*256,n=Math.random()*256,r=10+Math.random()*40,i=e.createLinearGradient(t-r,n-r,t+r,n+r),a=Math.random();i.addColorStop(0,`rgba(255,230,140,${.4*a})`),i.addColorStop(1,`rgba(90,60,10,${.4*(1-a)})`),e.fillStyle=i,e.beginPath(),e.moveTo(t,n-r),e.lineTo(t+r,n),e.lineTo(t,n+r*.7),e.lineTo(t-r*.8,n),e.fill()}})),wood:()=>xd(`wood`,()=>yd(256,256,e=>{e.fillStyle=`#7a4a25`,e.fillRect(0,0,256,256);for(let t=0;t<4;t++){let n=t*64;e.fillStyle=[`#8a5530`,`#6e4020`,`#80502a`,`#744523`][t],e.fillRect(0,n,256,62);for(let t=0;t<30;t++){e.strokeStyle=`rgba(40,20,5,${.1+Math.random()*.2})`,e.lineWidth=1+Math.random()*2,e.beginPath();let r=n+Math.random()*62;e.moveTo(0,r);for(let n=0;n<=256;n+=16)e.lineTo(n,r+Math.sin(n*.03+t)*3);e.stroke()}if(e.fillStyle=`rgba(20,10,0,0.7)`,e.fillRect(0,n+62,256,2),Math.random()<.8){let t=Math.random()*256,r=n+15+Math.random()*30;e.strokeStyle=`rgba(40,20,5,0.6)`;for(let n=2;n<12;n+=3)e.beginPath(),e.ellipse(t,r,n*1.8,n,0,0,7),e.stroke()}}},{repeat:!0})),question:()=>xd(`question`,()=>yd(256,256,e=>{let t=e.createRadialGradient(128,128,10,128,128,180);t.addColorStop(0,`#ffe36e`),t.addColorStop(1,`#ff8a00`),e.fillStyle=t,e.fillRect(0,0,256,256),e.strokeStyle=`#7a3a00`,e.lineWidth=14,e.strokeRect(7,7,242,242),e.font=`bold 190px Arial Black, Impact, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#7a3a00`,e.fillText(`?`,134,142),e.fillStyle=`#fff`,e.fillText(`?`,128,134)})),bandage:()=>xd(`bandage`,()=>yd(256,96,e=>{e.fillStyle=`#e9b38f`,e.beginPath(),e.roundRect(2,2,252,92,46),e.fill(),e.fillStyle=`#f6d7c0`,e.fillRect(88,14,80,68),e.fillStyle=`rgba(150,90,60,0.5)`;for(let t=20;t<240;t+=14)for(let n=18;n<86;n+=14)t>84&&t<172||(e.beginPath(),e.arc(t,n,2.2,0,7),e.fill())})),screen:(e=`#39ff9c`)=>xd(`screen`+e,()=>yd(128,96,t=>{t.fillStyle=`#031b10`,t.fillRect(0,0,128,96),t.strokeStyle=e,t.lineWidth=2,t.beginPath();for(let e=0;e<128;e++)t.lineTo(e,48+Math.sin(e*.2)*18*Math.sin(e*.03));t.stroke(),t.fillStyle=`rgba(0,0,0,0.25)`;for(let e=0;e<96;e+=3)t.fillRect(0,e,128,1)})),newspaper:()=>xd(`news`,()=>yd(256,256,e=>{e.fillStyle=`#efe7d2`,e.fillRect(0,0,256,256),e.fillStyle=`#222`;for(let t=20;t<250;t+=9)e.fillRect(10+Math.random()*4,t,100+Math.random()*130,4)})),glow:()=>xd(`glow`,()=>yd(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.25,`rgba(255,255,255,0.55)`),t.addColorStop(.6,`rgba(255,255,255,0.12)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})),ring:()=>xd(`ring`,()=>yd(256,256,e=>{let t=e.createRadialGradient(128,128,60,128,128,128);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.75,`rgba(255,255,255,0.9)`),t.addColorStop(.85,`rgba(255,255,255,0.5)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,256,256)})),flareHex:()=>xd(`hex`,()=>yd(128,128,e=>{e.fillStyle=`rgba(255,255,255,0.35)`,e.beginPath();for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.lineTo(64+Math.cos(n)*58,64+Math.sin(n)*58)}e.closePath(),e.fill(),e.strokeStyle=`rgba(255,255,255,0.5)`,e.lineWidth=3,e.stroke()})),star4:()=>xd(`star4`,()=>yd(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.15,`rgba(255,255,255,0.4)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation=`lighter`;for(let[t,n]of[[128,6],[6,128]]){let r=e.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,255,255,0.9)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(64-t/2,64-n/2,t,n)}})),smoke:()=>xd(`smoke`,()=>yd(128,128,e=>{for(let t=0;t<18;t++){let t=64+(Math.random()-.5)*50,n=64+(Math.random()-.5)*50,r=18+Math.random()*26,i=e.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,`rgba(255,255,255,0.22)`),i.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=i,e.fillRect(0,0,128,128)}})),fabric:(e=`#e8e3d9`,t=`#cfc8bb`)=>xd(`fabric`+e,()=>yd(64,64,n=>{n.fillStyle=e,n.fillRect(0,0,64,64),n.fillStyle=t;for(let e=0;e<64;e+=4)for(let t=e/4%2*2;t<64;t+=4)n.fillRect(t,e,2,2)},{repeat:!0})),sockStripes:()=>xd(`sockstripes`,()=>yd(64,128,e=>{let t=[`#ff4d6d`,`#ffffff`,`#3a86ff`,`#ffffff`];for(let n=0;n<8;n++)e.fillStyle=t[n%4],e.fillRect(0,n*16,64,16)},{repeat:!0})),pizza:()=>xd(`pizza`,()=>yd(256,256,e=>{e.fillStyle=`#f2b636`,e.fillRect(0,0,256,256);for(let t=0;t<60;t++)e.fillStyle=`rgba(255,${200+Math.random()*55},${80+Math.random()*60},0.6)`,e.beginPath(),e.arc(Math.random()*256,Math.random()*256,6+Math.random()*18,0,7),e.fill();for(let t=0;t<10;t++){e.fillStyle=`#b3242a`,e.beginPath();let t=Math.random()*256,n=Math.random()*256;e.arc(t,n,18,0,7),e.fill(),e.fillStyle=`rgba(80,10,10,0.5)`,e.beginPath(),e.arc(t+4,n+4,6,0,7),e.fill()}for(let t=0;t<8;t++)e.fillStyle=`#ffe14d`,e.fillRect(Math.random()*240,Math.random()*240,14,10)})),cassette:()=>xd(`cassette`,()=>yd(256,160,e=>{e.fillStyle=`#f4efe2`,e.fillRect(0,0,256,160);let t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,`#ff5fa2`),t.addColorStop(.5,`#ffb347`),t.addColorStop(1,`#5fd3ff`),e.fillStyle=t,e.fillRect(0,0,256,40),e.fillStyle=`#222`,e.font=`bold 26px Arial`,e.fillText(`COSMIC MIX '87`,20,76),e.font=`italic 18px Arial`,e.fillText(`side A: bangers`,20,104),e.fillStyle=`#333`,e.fillRect(60,116,136,34)}))},Sd=(e,t,n)=>e<t?t:e>n?n:e,Cd=(e,t,n)=>e+(t-e)*n,wd=(e,t,n)=>{let r=Sd((n-e)/(t-e),0,1);return r*r*(3-2*r)},J=(e=0,t=1)=>e+Math.random()*(t-e),Td=e=>e[Math.floor(Math.random()*e.length)],Ed=Math.PI*2,Dd=e=>e*e*e,Od=e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2;function kd(e,t){let n=(t-e)%Ed;return n>Math.PI&&(n-=Ed),n<-Math.PI&&(n+=Ed),n}var Ad=[``,`K`,`M`,`B`,`T`,`Qa`,`Qi`];function jd(e){if(e=Math.floor(e),e<1e4)return`$`+e.toLocaleString(`en-US`);let t=0,n=e;for(;n>=1e3&&t<Ad.length-1;)n/=1e3,t++;return`$`+(n>=100?n.toFixed(0):n>=10?n.toFixed(1):n.toFixed(2))+Ad[t]}function Md(e){e=Math.max(0,e);let t=Math.floor(e/60),n=Math.floor(e%60),r=Math.floor(e*10%10);return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}.${r}`}var Nd=new U(-.55,.58,.6).normalize(),Pd=new U(.5,.25,-.83).normalize(),Fd=new U(-.72,.5,-.48).normalize(),Id=new U(.36,.22,-.9).normalize();function Ld(e,t,n,r,i={},a=b,o=!0){let s=new Wt(n,r,{type:a,format:F,depthBuffer:!1,generateMipmaps:o,minFilter:o?y:_,magFilter:_,wrapS:d,wrapT:f}),c=new Mo({vertexShader:ld,fragmentShader:t,uniforms:i,depthTest:!1,depthWrite:!1}),l=new An,u=new Cs(-1,1,1,-1,0,1),p=new mi(new yo(2,2),c);l.add(p);let m=e.getRenderTarget();return e.setRenderTarget(s),e.render(l,u),e.setRenderTarget(m),c.dispose(),p.geometry.dispose(),s.texture.anisotropy=8,s}var Rd=`
varying vec2 vUv;
${cd}
${ud}
void main() {
  vec3 d = equirectDir(vUv);
  vec3 bandN = normalize(vec3(0.32, 0.86, 0.39));
  float bd = dot(d, bandN);
  float band = exp(-bd * bd * 11.0);
  float n1 = fbm3(d * 2.2 + 4.0, 6) * 0.5 + 0.5;
  float n2 = fbm3(d * 5.0 + 3.1, 5) * 0.5 + 0.5;
  float dust = smoothstep(0.45, 0.8, fbm3(d * 6.0 + 9.0, 5) * 0.5 + 0.5);
  vec3 mw = vec3(0.85, 0.85, 1.0) * band * (0.25 + 0.75 * n1) * (1.0 - dust * 0.85 * band);
  mw += vec3(1.0, 0.72, 0.5) * pow(band, 4.0) * 0.6 * n2 * (1.0 - dust * 0.7);
  float neb = smoothstep(0.45, 0.95, fbm3(d * 1.25 + 7.0, 6) * 0.5 + 0.5);
  float neb2 = smoothstep(0.5, 0.95, fbm3(d * 1.6 + 17.0, 6) * 0.5 + 0.5);
  float neb3 = smoothstep(0.55, 1.0, fbm3(d * 2.4 + 27.0, 5) * 0.5 + 0.5);
  vec3 col = vec3(0.004, 0.006, 0.014);
  col += vec3(0.5, 0.12, 0.65) * neb * 0.11;
  col += vec3(0.05, 0.35, 0.6) * neb2 * 0.09;
  col += vec3(0.7, 0.2, 0.25) * neb3 * neb * 0.08;
  col += mw * 0.085;
  float st = pow(max(snoise(d * 260.0), 0.0), 14.0);
  col += vec3(0.85, 0.9, 1.0) * st * (0.6 + band * 1.5);
  gl_FragColor = vec4(col, 1.0);
}`,zd=`
varying vec2 vUv;
uniform vec3 uSun; uniform vec3 uEarth;
${cd}
${ud}
void main() {
  vec3 d = equirectDir(vUv);
  vec3 col = vec3(0.016, 0.018, 0.036);
  float s = max(dot(d, uSun), 0.0);
  col += vec3(1.0, 0.93, 0.82) * (pow(s, 90.0) * 60.0 + pow(s, 10.0) * 1.6 + pow(s, 2.0) * 0.18);
  float e = max(dot(d, uEarth), 0.0);
  col += vec3(0.22, 0.5, 1.0) * (pow(e, 8.0) * 1.3 + pow(e, 2.0) * 0.2);
  col += vec3(0.38, 0.12, 0.55) * pow(max(-d.y, 0.0), 2.0) * 0.18;
  // soft "studio" panels make glossy jelly + metal pop
  col += vec3(0.85, 0.92, 1.0) * smoothstep(0.93, 0.975, dot(d, normalize(vec3(0.7, 0.6, 0.4)))) * 1.4;
  col += vec3(1.0, 0.85, 0.7) * smoothstep(0.95, 0.985, dot(d, normalize(vec3(-0.2, 0.9, 0.3)))) * 1.0;
  col += vec3(0.6, 0.75, 1.0) * smoothstep(0.96, 0.99, dot(d, normalize(vec3(-0.8, -0.1, 0.55)))) * 0.6;
  col *= 0.85 + 0.15 * (fbm3(d * 3.0, 3) * 0.5 + 0.5);
  gl_FragColor = vec4(col, 1.0);
}`,Bd=`
varying vec2 vUv;
${cd}
${ud}
void main() {
  vec3 d = sphereDir(vUv);
  float h = fbm3(d * 1.45 + vec3(3.1, 1.7, 9.2), 7) * 0.95 + fbm3(d * 4.5 + 2.0, 4) * 0.18;
  float land = smoothstep(0.035, 0.055, h);
  float lat = abs(d.y);
  vec3 deep = vec3(0.004, 0.02, 0.07), mid = vec3(0.01, 0.06, 0.16), shallow = vec3(0.03, 0.2, 0.3);
  vec3 ocean = mix(deep, mid, smoothstep(-0.35, -0.05, h));
  ocean = mix(ocean, shallow, smoothstep(0.0, 0.045, h));
  float moist = fbm3(d * 2.6 + 10.0, 5) * 0.5 + 0.5;
  float detail = fbm3(d * 18.0, 4) * 0.5 + 0.5;
  vec3 desert = vec3(0.62, 0.46, 0.27), steppe = vec3(0.42, 0.38, 0.2), grass = vec3(0.13, 0.26, 0.06), forest = vec3(0.03, 0.13, 0.035);
  vec3 tundra = vec3(0.32, 0.3, 0.24), mountain = vec3(0.33, 0.28, 0.22);
  float desertBand = smoothstep(0.18, 0.0, abs(lat - 0.33)) * smoothstep(0.65, 0.35, moist);
  vec3 lc = mix(grass, forest, smoothstep(0.4, 0.75, moist));
  lc = mix(lc, steppe, smoothstep(0.45, 0.25, moist) * 0.7);
  lc = mix(lc, desert, desertBand);
  lc = mix(lc, tundra, smoothstep(0.55, 0.7, lat));
  float mtn = smoothstep(0.2, 0.42, h + (detail - 0.5) * 0.15);
  lc = mix(lc, mountain, mtn);
  lc *= 0.8 + detail * 0.4;
  vec3 col = mix(ocean, lc, land);
  float ice = smoothstep(0.80, 0.86, lat + fbm3(d * 5.0, 4) * 0.06);
  col = mix(col, vec3(0.88, 0.92, 0.96), ice);
  col = mix(col, vec3(0.9, 0.92, 0.95), mtn * smoothstep(0.35, 0.5, h) * land * 0.7);
  gl_FragColor = vec4(col, (1.0 - land) * (1.0 - ice));
}`,Vd=`
varying vec2 vUv;
${cd}
${ud}
void main() {
  vec3 d = sphereDir(vUv);
  float h = fbm3(d * 1.45 + vec3(3.1, 1.7, 9.2), 7) * 0.95 + fbm3(d * 4.5 + 2.0, 4) * 0.18;
  float land = smoothstep(0.04, 0.07, h);
  float lat = abs(d.y);
  float region = smoothstep(0.1, 0.5, fbm3(d * 3.5 + 40.0, 4) * 0.5 + 0.5 + 0.15);
  float cities = pow(max(snoise(d * 55.0) * 0.5 + 0.5, 0.0), 7.0) * 2.5 + pow(max(snoise(d * 140.0) * 0.5 + 0.5, 0.0), 10.0) * 2.0;
  float roads = pow(1.0 - abs(snoise(d * 22.0)), 18.0) * 0.6;
  float v = (cities + roads) * region * land * smoothstep(0.82, 0.6, lat);
  gl_FragColor = vec4(vec3(1.0, 0.66, 0.3) * v, 1.0);
}`,Hd=`
varying vec2 vUv;
${cd}
${ud}
void main() {
  vec3 d = sphereDir(vUv);
  vec3 q = vec3(fbm3(d * 2.0, 4), fbm3(d * 2.0 + 5.2, 4), fbm3(d * 2.0 + 9.7, 4));
  float c = fbm3(d * 3.2 + q * 1.6, 7) * 0.5 + 0.5;
  float lat = abs(d.y);
  float bands = 0.75 + 0.25 * sin(lat * 14.0);
  c = smoothstep(0.48, 0.78, c * bands + 0.06);
  float wisps = smoothstep(0.55, 0.9, fbm3(vec3(d.x * 9.0, d.y * 30.0, d.z * 9.0), 4) * 0.5 + 0.5) * 0.4;
  gl_FragColor = vec4(vec3(clamp(c + wisps, 0.0, 1.0)), 1.0);
}`,Ud=`
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,Wd=`
uniform sampler2D tDay; uniform sampler2D tNight; uniform sampler2D tCloud;
uniform vec3 uSun; uniform float uCloudShift; uniform float uFlash; uniform vec3 uFlashPos; uniform float uDamage;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN); vec3 v = normalize(vV); vec3 L = normalize(uSun);
  vec4 day = texture2D(tDay, vUv);
  vec3 night = texture2D(tNight, vUv).rgb;
  vec2 cuv = vUv + vec2(uCloudShift, 0.0);
  float cl = texture2D(tCloud, cuv).r;
  float ndl = dot(n, L);
  float lit = smoothstep(-0.1, 0.2, ndl);
  vec3 col = day.rgb * (max(ndl, 0.0) * 1.9 + 0.012);
  vec3 hv = normalize(L + v);
  float spec = pow(max(dot(n, hv), 0.0), 70.0) * day.a * 2.2 * lit + pow(max(dot(n, hv), 0.0), 8.0) * day.a * 0.08 * lit;
  col += vec3(1.0, 0.88, 0.7) * spec;
  float cs = texture2D(tCloud, cuv + vec2(0.003, 0.004)).r;
  col *= 1.0 - cs * 0.45 * lit;
  col = mix(col, vec3(1.0) * (max(ndl, 0.0) * 1.7 + 0.015), cl * 0.9);
  col += night * (1.0 - lit) * (1.0 - cl * 0.85) * 2.6;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.6);
  vec3 atm = vec3(0.22, 0.5, 1.0);
  col = mix(col, atm * (smoothstep(-0.3, 0.6, ndl) * 1.4 + 0.03), fres * 0.7);
  col += vec3(1.0, 0.35, 0.1) * exp(-pow(ndl * 5.0, 2.0)) * 0.25 * fres;
  float fd = distance(normalize(vV * -1.0), normalize(uFlashPos));
  col += vec3(1.0, 0.6, 0.25) * uFlash * 3.0;
  gl_FragColor = vec4(col, 1.0);
}`,Gd=`
uniform vec3 uSun; uniform float uBoost;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN); vec3 v = normalize(vV);
  float k = clamp(-dot(n, v) / 0.34, 0.0, 1.0);
  float glow = pow(k, 1.6) * (1.0 - smoothstep(0.92, 1.0, k));
  float sunSide = smoothstep(-0.5, 0.7, dot(n, normalize(uSun)));
  vec3 col = mix(vec3(0.1, 0.3, 1.0), vec3(0.45, 0.75, 1.0), sunSide) * glow * (0.25 + sunSide * 1.6) * uBoost;
  gl_FragColor = vec4(col, 1.0);
}`,Kd=`
attribute float aSize; attribute vec3 aColor; attribute float aPhase;
uniform float uTime; uniform float uPR;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.7 + 0.3 * sin(uTime * (1.0 + aPhase * 3.0) + aPhase * 40.0);
  gl_PointSize = aSize * uPR * (0.8 + 0.35 * tw);
  vColor = aColor * tw;
}`,qd=`
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = exp(-d * d * 5.0) + exp(-d * d * 60.0) * 1.5;
  gl_FragColor = vec4(vColor * a, 1.0);
}`,Jd=class{constructor(e,t=`high`){this.renderer=e,this.scene=new An,this.camera=new vs(46,16/9,.5,4e3),this.time=0;let n=t!==`low`,r=Ld(e,Rd,n?2048:1024,n?1024:512,{},D,!1);r.texture.mapping=303,r.texture.colorSpace=Je,this.scene.background=r.texture,this.scene.backgroundIntensity=1,this.skyTexture=r.texture;let i=Ld(e,zd,512,256,{uSun:{value:Nd},uEarth:{value:Pd}},D,!1);i.texture.mapping=303;let a=new mc(e);this.envMap=a.fromEquirectangular(i.texture).texture,a.dispose(),i.dispose(),this.sunLight=new Ts(0xfff1e0,3),this.sunLight.position.copy(Fd).multiplyScalar(100),this.scene.add(this.sunLight),this.scene.add(new Es(2241365,.25)),this.scene.environment=this.envMap,this._buildStars(n?7e3:3500),this._buildSun(),this._buildEarth(n),this._buildMoon(),this._buildDebris(),this.shooting=[],this._shootTimer=2,this.flybys=[],this.approach=0,this.earthAngular=0,this.roll=0}_buildStars(e){let t=new Float32Array(e*3),n=new Float32Array(e*3),r=new Float32Array(e),i=new Float32Array(e),a=new U,o=new G;for(let s=0;s<e;s++){if(a.set(J(-1,1),J(-1,1),J(-1,1)),a.lengthSq()>1||a.lengthSq()<.01){s--;continue}a.normalize().multiplyScalar(1500),t.set([a.x,a.y,a.z],s*3);let e=Math.random(),c=Math.random()**6;r[s]=1.2+c*7;let l=e<.15?[1,.75,.55]:e<.3?[1,.92,.8]:e<.8?[.92,.95,1]:[.7,.8,1],u=.35+c*4.5;o.setRGB(l[0]*u,l[1]*u,l[2]*u),n.set([o.r,o.g,o.b],s*3),i[s]=Math.random()}let s=new wr;s.setAttribute(`position`,new lr(t,3)),s.setAttribute(`aColor`,new lr(n,3)),s.setAttribute(`aSize`,new lr(r,1)),s.setAttribute(`aPhase`,new lr(i,1)),this.starUniforms={uTime:{value:0},uPR:{value:Math.min(window.devicePixelRatio||1,2)}};let c=new Mo({vertexShader:Kd,fragmentShader:qd,uniforms:this.starUniforms,blending:2,depthWrite:!1,transparent:!0});this.stars=new Ri(s,c),this.stars.frustumCulled=!1,this.scene.add(this.stars)}_buildSun(){let e=new W;e.position.copy(Fd).multiplyScalar(1200);let t=q.glow(),n=new Yr(new Fr({map:t,color:new G(14,12,9),blending:2,depthWrite:!1,transparent:!0}));n.scale.setScalar(60);let r=new Yr(new Fr({map:t,color:new G(1.6,1.1,.6),blending:2,depthWrite:!1,transparent:!0,opacity:.9}));r.scale.setScalar(380);let i=new Yr(new Fr({map:q.star4(),color:new G(3,2.6,2),blending:2,depthWrite:!1,transparent:!0}));i.scale.setScalar(520),e.add(r,n,i),this.sunGroup=e,this.sunRays=i,this.scene.add(e),this.flares=[];for(let[e,t,n,r]of[[.25,.08,0x99bbff,`hex`],[.45,.05,0xffcc88,`glow`],[.7,.12,8978380,`hex`],[1.1,.05,0xff88cc,`glow`],[1.35,.18,8952319,`ring`],[1.7,.07,0xffeeaa,`hex`]]){let i=new Yr(new Fr({map:r===`hex`?q.flareHex():r===`ring`?q.ring():q.glow(),color:n,blending:2,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.22}));i.userData={t:e,s:t},i.renderOrder=10,this.flares.push(i),this.scene.add(i)}}_buildEarth(e){let t=e?2048:1024,n=t/2,r=Ld(this.renderer,Bd,t,n),i=Ld(this.renderer,Vd,t,n),a=Ld(this.renderer,Hd,t,n);this.earthUniforms={tDay:{value:r.texture},tNight:{value:i.texture},tCloud:{value:a.texture},uSun:{value:new U},uCloudShift:{value:0},uFlash:{value:0},uFlashPos:{value:new U},uDamage:{value:0}};let o=new mi(new xo(1,128,96),new Mo({vertexShader:Ud,fragmentShader:Wd,uniforms:this.earthUniforms}));this.atmoUniforms={uSun:this.earthUniforms.uSun,uBoost:{value:1}};let s=new mi(new xo(1.07,96,64),new Mo({vertexShader:Ud,fragmentShader:Gd,uniforms:this.atmoUniforms,side:1,blending:2,transparent:!0,depthWrite:!1})),c=new W;c.add(o,s),o.rotation.z=.41,this.earth=o,this.earthPivot=c,this.bandages=new W,c.add(this.bandages),this.scene.add(c)}_buildMoon(){let e=new go(1,24),t=e.attributes.position,n=new U,r=[];for(let e=0;e<40;e++)r.push([new U(J(-1,1),J(-1,1),J(-1,1)).normalize(),J(.05,.25)]);let i=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e).normalize();let a=0,o=0;for(let[e,t]of r){let r=n.distanceTo(e)/t;r<1?a-=(1-r*r)*t*.25:r<1.3&&(a+=(1.3-r)*t*.15),r<1&&(o+=.15)}let s=Math.max(0,Math.sin(n.x*3.1+n.y*2.3)*Math.cos(n.z*2.7))*.35;n.multiplyScalar(1+a),t.setXYZ(e,n.x,n.y,n.z);let c=.55-s-o*.3+Math.random()*.04;i.set([c,c*.98,c*.95],e*3)}e.setAttribute(`color`,new lr(i,3)),e.computeVertexNormals(),this.moon=new mi(e,new Po({vertexColors:!0,roughness:.95,metalness:0})),this.scene.add(this.moon)}_buildDebris(){let e=new go(1,1),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setXYZ(e,t.getX(e)*J(.7,1.2),t.getY(e)*J(.7,1.1),t.getZ(e)*J(.7,1.2));e.computeVertexNormals(),this.debris=new Ei(e,new Po({color:6051408,roughness:.95,flatShading:!0}),46),this.debrisData=[];let n=new qt,r=new Ct,i=new U,a=new U;for(let e=0;e<46;e++){let t={pos:new U(J(-220,220),J(-140,140),J(-160,-420)),rot:new rn(J(0,6),J(0,6),J(0,6)),spin:new U(J(-.3,.3),J(-.3,.3),J(-.3,.3)),s:J(.6,3.2),vel:new U(J(-1,1),J(-.5,.5),0)};this.debrisData.push(t),r.setFromEuler(t.rot),i.setScalar(t.s),a.copy(t.pos),n.compose(a,r,i),this.debris.setMatrixAt(e,n)}this.debris.frustumCulled=!1,this.scene.add(this.debris)}setApproach(e){this.approach=Sd(e,0,1)}setDamage(e){for(;this.bandages.children.length;)this.bandages.children.pop().geometry.dispose();let t=Math.min(e,12),n=new Po({map:q.bandage(),roughness:.7,transparent:!0}),r=new Po({color:3811871,roughness:1,transparent:!0,opacity:.85});for(let e=0;e<t;e++){let t=e*2.399%(Math.PI*2),i=.15+e*.37%.55,a=new U(Math.cos(t)*i,Math.sin(t)*i,1).normalize(),o=new mi(new qi(.12,20),r);o.position.copy(a).multiplyScalar(1.002),o.lookAt(a.clone().multiplyScalar(2)),this.bandages.add(o);for(let e=0;e<2;e++){let t=new yo(.42,.15,10,2),r=t.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e);r.setZ(e,-t*t*.45)}t.computeVertexNormals();let i=new mi(t,n);i.position.copy(a).multiplyScalar(1.012+e*.004),i.lookAt(a.clone().multiplyScalar(2)),i.rotateZ(e===0?.7:-.7),this.bandages.add(i)}}}flashEarth(e){this.earthUniforms.uFlash.value=e}update(e,t,n,r){this.time+=e,this.camera.aspect=r,this.camera.updateProjectionMatrix(),this.camera.rotation.set(0,0,t*.12),this.camera.position.set(n.x*.02,n.y*.02,0),this.starUniforms.uTime.value=this.time;let i=Cd(.035,.62,this.approach**2.4)+this.approach**18*1.2,a=600*Math.tan(Math.min(i,1.2)),o=Id.clone().lerp(new U(.1,.05,-1).normalize(),this.approach**3*.7).normalize();this.earthPivot.position.copy(o).multiplyScalar(600),this.earthPivot.scale.setScalar(a),this.earthPivot.lookAt(0,0,0),this.earth.rotation.y+=e*.012,this.earthUniforms.uCloudShift.value+=e*.0016,Fd.clone().transformDirection(this.camera.matrixWorldInverse),this.earthUniforms.uSun.value.copy(Fd.clone().multiplyScalar(1200).sub(this.earthPivot.position).normalize().transformDirection(this.camera.matrixWorldInverse));let s=this.time*.01+2.2;this.moon.position.copy(this.earthPivot.position).add(new U(Math.cos(s)*a*3.2,Math.sin(s)*a*1.2-a*.6,Math.sin(s)*a*1.5)),this.moon.scale.setScalar(a*.27),this.moon.rotation.y+=e*.01;let c=new qt,l=new Ct,u=new U;for(let t=0;t<this.debrisData.length;t++){let n=this.debrisData[t];n.rot.x+=n.spin.x*e,n.rot.y+=n.spin.y*e,n.rot.z+=n.spin.z*e,n.pos.addScaledVector(n.vel,e),n.pos.x>260&&(n.pos.x=-260),n.pos.x<-260&&(n.pos.x=260),l.setFromEuler(n.rot),u.setScalar(n.s),c.compose(n.pos,l,u),this.debris.setMatrixAt(t,c)}this.debris.instanceMatrix.needsUpdate=!0,this.sunRays.material.rotation=this.time*.02;let d=this.sunGroup.position.clone().project(this.camera),f=d.z<1&&Math.abs(d.x)<1.3&&Math.abs(d.y)<1.3?1-Math.min(1,Math.hypot(d.x,d.y)/1.6):0;for(let e of this.flares){let t=e.userData.t,n=new U(d.x*(1-t),d.y*(1-t),.5).unproject(this.camera);n.sub(this.camera.position).normalize().multiplyScalar(60).add(this.camera.position),e.position.copy(n),e.scale.setScalar(e.userData.s*60),e.material.opacity=.18*f,e.visible=f>.01}this._shootTimer-=e,this._shootTimer<=0&&(this._shootTimer=J(2.5,7),this._spawnShootingStar());for(let t=this.shooting.length-1;t>=0;t--){let n=this.shooting[t];n.life-=e,n.mesh.position.addScaledVector(n.vel,e),n.mesh.material.opacity=Math.max(0,Math.min(1,n.life*2))*.9,n.life<=0&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.shooting.splice(t,1))}for(let t=this.flybys.length-1;t>=0;t--){let n=this.flybys[t];n.t+=e,n.update(n.t,e)===!1&&(this.scene.remove(n.obj),this.flybys.splice(t,1))}}_spawnShootingStar(){let e=new yo(40,.6),t=new Mo({transparent:!0,blending:2,depthWrite:!1,uniforms:{opacity:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float opacity; varying vec2 vUv; void main(){ float a = pow(vUv.x, 3.0) * (1.0 - abs(vUv.y - 0.5) * 2.0); gl_FragColor = vec4(vec3(2.2, 2.0, 1.6) * a * opacity, 1.0); }`});Object.defineProperty(t,"opacity",{get(){return this.uniforms.opacity.value},set(e){this.uniforms&&(this.uniforms.opacity.value=e)}});let n=new mi(e,t);n.position.set(J(-300,300),J(50,260),-500);let r=J(-.9,-.3)+(Math.random()<.5?Math.PI:0),i=new U(Math.cos(r),Math.sin(r),0).multiplyScalar(J(260,420));n.rotation.z=Math.atan2(i.y,i.x),this.scene.add(n),this.shooting.push({mesh:n,vel:i,life:J(.5,.9)})}addFlyby(e,t){this.scene.add(e),this.flybys.push({obj:e,update:t,t:0})}},Yd={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Xd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Zd=new Cs(-1,1,1,-1,0,1),Qd=new class extends wr{constructor(){super(),this.setAttribute(`position`,new fr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new fr([0,2,0,0,2,0],2))}},$d=class{constructor(e){this._mesh=new mi(Qd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ef=class extends Xd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mo?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ko.clone(e.uniforms),this.material=new Mo({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $d(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},tf=class extends Xd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},nf=class extends Xd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},rf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:D}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ef(Yd),this.copyPass.material.blending=0,this.timer=new js}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}tf!==void 0&&(r instanceof tf?n=!0:r instanceof nf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},af={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},of=class e extends Xd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(i,a,{type:D,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Wt(i,a,{type:D,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Wt(i,a,{type:D,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=af;this.highPassUniforms=ko.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mo({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ko.clone(Yd.uniforms),this.blendMaterial=new Mo({uniforms:this.copyUniforms,vertexShader:Yd.vertexShader,fragmentShader:Yd.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new ni,this._fsQuad=new $d(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Mo({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Mo({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};of.BlurDirectionX=new H(1,0),of.BlurDirectionY=new H(0,1);var sf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},cf=class extends Xd{constructor(){super(),this.isOutputPass=!0,this.uniforms=ko.clone(sf.uniforms),this.material=new No({name:sf.name,uniforms:this.uniforms,vertexShader:sf.vertexShader,fragmentShader:sf.fragmentShader}),this._fsQuad=new $d(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},lf=class extends Xd{constructor(e){super(),this.layers=e,this.needsSwap=!1}render(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.renderToScreen?null:n),e.setClearColor(0,1),e.clear(!0,!0,!0);for(let[t,n]of this.layers)t.visible&&(e.clearDepth(),e.render(t,n));e.autoClear=r}},uf={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:1},uChroma:{value:0},uFlash:{value:0},uFlashColor:{value:new G(1,1,1)},uRed:{value:0},uGrain:{value:.035},uSat:{value:1.08},uRes:{value:new H(1,1)},uWarp:{value:0},uFrenzy:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uVig, uChroma, uFlash, uRed, uGrain, uSat, uWarp, uFrenzy;
    uniform vec3 uFlashColor; uniform vec2 uRes;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv; vec2 c = uv - 0.5;
      float r2 = dot(c, c);
      uv += c * r2 * uWarp * 0.25;
      float ca = (uChroma * 0.012 + 0.0012) * sqrt(r2) * 2.0;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ca).b;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, uSat);
      // subtle teal/orange grade
      col = mix(col, col * vec3(1.04, 1.0, 0.95), smoothstep(0.3, 0.9, l));
      col = mix(col, col * vec3(0.93, 1.0, 1.08), smoothstep(0.4, 0.0, l));
      float vig = smoothstep(1.15, 0.35, length(c * vec2(1.0, 0.8)) * 1.6);
      col *= mix(1.0, vig, 0.5 * uVig);
      float edge = smoothstep(0.32, 0.78, length(c * vec2(1.0, 0.75)));
      col = mix(col, vec3(0.9, 0.04, 0.03), edge * uRed * 0.55);
      // frenzy rainbow edge glow
      vec3 rb = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + uTime * 0.8 + atan(c.y, c.x) * 0.159));
      col += rb * edge * uFrenzy * 0.35;
      col = mix(col, uFlashColor, clamp(uFlash, 0.0, 1.0));
      float n = fract(sin(dot(vUv * uRes + fract(uTime * 7.31) * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
      col += (n - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }`},df=class{constructor(e,t,n){this.renderer=e,this.composer=new rf(e),this.layerPass=new lf(t),this.composer.addPass(this.layerPass);let r=e.getSize(new H);this.bloom=new of(new H(r.x,r.y),.7,.5,1.05),this.composer.addPass(this.bloom),this.output=new cf,this.composer.addPass(this.output),this.fx=new ef(uf),this.composer.addPass(this.fx),this.u=this.fx.uniforms,this.setQuality(n)}setQuality(e){this.bloom.enabled=e!==`low`,this.bloom.strength=e===`high`?.7:.55}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.u.uRes.value.set(e*n,t*n)}render(e){this.u.uTime.value+=e,this.composer.render(e)}},ff={time:{value:0},heatPos:{value:new U(9999,0,0)},heat:{value:0},detail:{value:null}},pf=`
uniform sampler2D tDetail;
uniform float uTime;
uniform vec3 uHeatPos;
uniform float uHeat;
uniform float uBump;
uniform float uDetailScale;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec3 vSurf;
varying float vDmg;
vec4 triSample(vec3 p, vec3 n, float s) {
  vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z + 1e-5);
  vec4 a = texture2D(tDetail, p.yz * s);
  vec4 b = texture2D(tDetail, p.xz * s + 0.31);
  vec4 c = texture2D(tDetail, p.xy * s + 0.67);
  return a * w.x + b * w.y + c * w.z;
}
vec3 perturbNormalArbJ(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDir) {
  vec3 vSigmaX = normalize(dFdx(surf_pos.xyz));
  vec3 vSigmaY = normalize(dFdy(surf_pos.xyz));
  vec3 vN = surf_norm;
  vec3 R1 = cross(vSigmaY, vN);
  vec3 R2 = cross(vN, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDir;
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  return normalize(abs(fDet) * surf_norm - vGrad);
}
`;function mf(e,t={}){ff.detail.value=e;let n=new Po({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:t.envIntensity??.6});return n.onBeforeCompile=e=>{e.uniforms.tDetail=ff.detail,e.uniforms.uTime=ff.time,e.uniforms.uHeatPos=ff.heatPos,e.uniforms.uHeat=ff.heat,e.uniforms.uBump={value:t.bump??1.6},e.uniforms.uDetailScale={value:t.scale??.22},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec3 aSurf; attribute float aDmg;
        varying vec3 vWPos; varying vec3 vWNrm; varying vec3 vSurf; varying float vDmg;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        vWNrm = normalize(mat3(modelMatrix) * objectNormal);`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vSurf = aSurf; vDmg = aDmg;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${pf}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec4 dtl = triSample(vWPos, vWNrm, uDetailScale);
        vec4 dtl2 = triSample(vWPos, vWNrm, uDetailScale * 3.7);
        float alb = mix(dtl.r, dtl2.r, 0.45);
        diffuseColor.rgb *= (0.5 + alb * 1.0);
        float crack = max(dtl.b, dtl2.b * 0.8);
        diffuseColor.rgb *= 1.0 - crack * (0.1 + vDmg * 0.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.15, 1.05, 0.9), vDmg * 0.4);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(vSurf.x * (0.7 + dtl2.g * 0.6), 0.04, 1.0);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        metalnessFactor = vSurf.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float hgt = dtl.a + dtl2.a * 0.45 - crack * (0.12 + vDmg * 0.8);
        vec2 dHdxy = vec2(dFdx(hgt), dFdy(hgt)) * uBump;
        normal = perturbNormalArbJ(-vViewPosition, normal, dHdxy, faceDirection);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float pulse = 0.75 + 0.25 * sin(uTime * 2.0 + vWPos.x * 0.7 + vWPos.y * 0.5);
        totalEmissiveRadiance += vColor.rgb * vSurf.z * pulse * (0.5 + alb * 0.9 + crack * 1.5);
        float hd = distance(vWPos, uHeatPos);
        totalEmissiveRadiance += vec3(1.0, 0.32, 0.06) * uHeat * exp(-hd * hd * 1.4) * (0.6 + crack * 2.0);`)},n.customProgramCacheKey=()=>`terrain-v1`,n}function hf(e,t={}){let n=new G(e),r=new Fo({color:n,roughness:t.roughness??.18,metalness:0,clearcoat:1,clearcoatRoughness:.08,sheen:.6,sheenColor:n.clone().lerp(new G(1,1,1),.4),sheenRoughness:.3,transparent:t.transparent??!1,opacity:t.opacity??1,envMapIntensity:1.2,iridescence:t.iridescence??.15,iridescenceIOR:1.3}),i={uJiggle:{value:new U},uWobble:{value:0},uBaseY:{value:t.baseY??0},uHeight:{value:t.height??1},uSSS:{value:n.clone().multiplyScalar(t.sss??.55).lerp(new G(1,1,.9),.08)},uTime:ff.time,uInner:{value:t.inner??.35}};return r.userData.u=i,r.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uJiggle; uniform float uWobble; uniform float uBaseY; uniform float uHeight; uniform float uTime;
        varying vec3 vObjPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float jh = clamp((position.y - uBaseY) / uHeight, 0.0, 1.0);
        transformed += uJiggle * jh * jh;
        transformed += normal * sin(uTime * 9.0 + position.y * 7.0 + position.x * 5.0) * 0.012 * uWobble;
        vObjPos = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uSSS; uniform float uInner; uniform float uTime; varying vec3 vObjPos;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          vec3 V = normalize(vViewPosition);
          float ndv = clamp(dot(normal, V), 0.0, 1.0);
          float rim = pow(1.0 - ndv, 2.2);
          // fake transmission: light that soaks through the gummy body
          float inner = pow(ndv, 1.5) * uInner;
          float bub = smoothstep(0.55, 1.0, sin(vObjPos.x * 23.0 + uTime * 0.7) * sin(vObjPos.y * 19.0 - uTime * 0.5) * sin(vObjPos.z * 21.0));
          totalEmissiveRadiance += uSSS * (rim * 0.75 + inner * 0.55) + uSSS * bub * 0.12;
        }`)},r.customProgramCacheKey=()=>`jelly-v1`,r}var gf=new Map;function _f(...e){return e.join(`|`)}var Y={metal(e=0xb8bec6,t=.3,n={}){let r=_f(`metal`,e,t,JSON.stringify(n));return gf.has(r)||gf.set(r,new Po({color:e,roughness:t,metalness:1,envMapIntensity:1.2,...n})),gf.get(r)},plastic(e=0xffffff,t=.4,n={}){let r=_f(`plastic`,e,t,JSON.stringify(n));return gf.has(r)||gf.set(r,new Fo({color:e,roughness:t,metalness:0,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:1,...n})),gf.get(r)},matte(e=8947848,t=.85,n={}){let r=_f(`matte`,e,t,JSON.stringify(n));return gf.has(r)||gf.set(r,new Po({color:e,roughness:t,metalness:0,...n})),gf.get(r)},glass(e=0xcfe8ff,t=.25){let n=_f(`glass`,e,t);return gf.has(n)||gf.set(n,new Fo({color:e,roughness:.02,metalness:0,transparent:!0,opacity:t,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.2,depthWrite:!1,side:2,iridescence:.25})),gf.get(n)},gem(e,t=.2){let n=_f(`gem`,e,t);if(!gf.has(n)){let r=new G(e);gf.set(n,new Fo({color:r,roughness:.03,metalness:0,clearcoat:1,clearcoatRoughness:0,flatShading:!0,emissive:r.clone().multiplyScalar(t),envMapIntensity:2.5,iridescence:.4,specularIntensity:1,ior:2}))}return gf.get(n)},glow(e,t=2){let n=_f(`glow`,e,t);return gf.has(n)||gf.set(n,new ni({color:new G(e).multiplyScalar(t),toneMapped:!0})),gf.get(n)},additive(e,t=1,n=null){let r=_f(`add`,e,t,n?n.uuid:``);return gf.has(r)||gf.set(r,new ni({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,map:n})),gf.get(r)},tex(e,t=.6,n=0,r={}){let i=_f(`tex`,e.uuid,t,n,JSON.stringify(r));return gf.has(i)||gf.set(i,new Po({map:e,roughness:t,metalness:n,...r})),gf.get(i)},rubber(e=2236962){return Y.matte(e,.75)},gold(){return Y.metal(0xffc44d,.18)},chrome(){return Y.metal(0xe8eef5,.06)},steel(){return Y.metal(0x9aa3ad,.32)},darkMetal(){return Y.metal(3817287,.38)},copper(){return Y.metal(0xd9844f,.25)},white(){return Y.plastic(0xf2f2f2,.35)},black(){return Y.plastic(1382170,.4)}},vf=new U;function yf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;vf.copy(t),vf[r]=0,vf.normalize();let l=.5*o/(o+s),u=1-vf.angleTo(e)/c;return Math.sign(vf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var bf=class e extends Gi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=yf(m,c,`z`,`y`,i,n),f[a+1]=1-yf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-yf(m,c,`z`,`y`,i,n),f[a+1]=1-yf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-yf(m,c,`x`,`z`,i,e),f[a+1]=yf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-yf(m,c,`x`,`z`,i,e),f[a+1]=1-yf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-yf(m,c,`x`,`y`,i,e),f[a+1]=1-yf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=yf(m,c,`x`,`y`,i,e),f[a+1]=1-yf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},xf=new Map;function Sf(e,t){return xf.has(e)||xf.set(e,t()),xf.get(e)}var X={sphere:(e=1,t=32,n=24)=>Sf(`s${e},${t},${n}`,()=>new xo(e,t,n)),hemi:(e=1,t=32,n=12)=>Sf(`hemi${e},${t},${n}`,()=>new xo(e,t,n,0,Math.PI*2,0,Math.PI/2)),box:(e,t,n)=>Sf(`b${e},${t},${n}`,()=>new Gi(e,t,n)),rbox:(e,t,n,r=.05,i=3)=>Sf(`rb${e},${t},${n},${r},${i}`,()=>new bf(e,t,n,i,Math.min(r,Math.min(e,t,n)/2-1e-4))),cyl:(e,t,n,r=24,i=!1)=>Sf(`c${e},${t},${n},${r},${i}`,()=>new Ji(e,t,n,r,1,i)),cone:(e,t,n=24)=>Sf(`cn${e},${t},${n}`,()=>new Yi(e,t,n)),torus:(e,t,n=12,r=32,i=Math.PI*2)=>Sf(`t${e},${t},${n},${r},${i}`,()=>new So(e,t,n,r,i)),capsule:(e,t,n=6,r=16)=>Sf(`cap${e},${t},${n},${r}`,()=>new Ki(e,t,n,r)),ico:(e,t=0)=>Sf(`ico${e},${t}`,()=>new go(e,t)),octa:(e,t=0)=>Sf(`oct${e},${t}`,()=>new vo(e,t)),dodeca:(e,t=0)=>Sf(`dod${e},${t}`,()=>new Zi(e,t)),lathe:(e,t,n=32)=>Sf(`l${e}`,()=>new _o(t.map(([e,t])=>new H(e,t)),n)),tube:(e,t,n,r=32,i=8,a=!1)=>Sf(`tb${e}`,()=>new Co(new sa(t.map(e=>new U(...e)),a),r,n,i,a)),extrude:(e,t,n)=>Sf(`ex${e}`,()=>{let e=new po(t(),{curveSegments:16,...n});return e.center(),e}),plane:(e,t)=>Sf(`p${e},${t}`,()=>new yo(e,t)),circle:(e,t=32)=>Sf(`ci${e},${t}`,()=>new qi(e,t)),ring:(e,t,n=32)=>Sf(`ri${e},${t},${n}`,()=>new bo(e,t,n)),custom:(e,t)=>Sf(`cu${e}`,t)};function Z(e,t,n={}){let r=new mi(e,t);return n.p&&r.position.set(...n.p),n.r&&r.rotation.set(...n.r),n.s!==void 0&&(Array.isArray(n.s)?r.scale.set(...n.s):r.scale.setScalar(n.s)),r.castShadow=n.cast!==!1,r.receiveShadow=n.recv!==!1,n.name&&(r.name=n.name),r}function Q(e=[],t={}){let n=new W;for(let t of e)t&&n.add(t);return t.p&&n.position.set(...t.p),t.r&&n.rotation.set(...t.r),t.s!==void 0&&(Array.isArray(t.s)?n.scale.set(...t.s):n.scale.setScalar(t.s)),t.name&&(n.name=t.name),n}function Cf(e,t=2,n=.25,r=1,i=[1,1,1]){return Sf(`rock${e},${t},${n},${r},${i}`,()=>{let a=new go(e,t),o=a.attributes.position,s=new U,c=(e,t,n)=>Math.sin(e*3.1+r)*Math.sin(t*2.7+r*1.7)*Math.sin(n*3.3+r*.3)+.5*Math.sin(e*7.1-r)*Math.sin(t*6.3+r)*Math.sin(n*5.9);for(let t=0;t<o.count;t++){s.fromBufferAttribute(o,t);let r=s.clone().normalize(),a=1+n*c(r.x/e*e,r.y,r.z);o.setXYZ(t,s.x*a*i[0],s.y*a*i[1],s.z*a*i[2])}return a.computeVertexNormals(),a})}function wf(e=.2,t=.26,n=8){return Sf(`gem${e},${t},${n}`,()=>new _o([[0,-t*.62],[e,0],[e*.62,t*.38*.6],[0,t*.38*.6]].map(([e,t])=>new H(e,t)),n).toNonIndexed())}function Tf(e=.08,t=.4,n=6){return Sf(`cry${e},${t},${n}`,()=>new _o([[0,0],[e,.02],[e,t*.75],[0,t]].map(([e,t])=>new H(e,t)),n).toNonIndexed())}var Ef=[[0,0],[.26,.004],[.37,.035],[.43,.11],[.452,.22],[.45,.33],[.43,.45],[.39,.57],[.32,.68],[.22,.78],[.1,.845],[0,.862]];function Df(){return X.custom(`jellybody`,()=>{let e=new wa(Ef.map(([e,t])=>new H(e,t))).getPoints(40);return e[0].x=0,e[e.length-1].x=0,new _o(e,56)})}function Of(){let e=new Fo({color:0xdff2ff,roughness:.02,metalness:0,transparent:!0,opacity:1,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.6,depthWrite:!1,side:0,iridescence:.35,iridescenceIOR:1.25,specularIntensity:1});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      { vec3 Vv = normalize(vViewPosition); float fr = pow(1.0 - clamp(dot(normal, Vv), 0.0, 1.0), 3.0);
        diffuseColor.a = mix(0.06, 0.85, fr); outgoingLight += vec3(0.25, 0.45, 0.7) * fr * 0.35; }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`helmetglass`,e}function kf(e=new G(1,.55,.15),t=!1){return new Mo({transparent:!0,blending:2,depthWrite:!1,uniforms:{uTime:ff.time,uPower:{value:0},uColor:{value:e}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uTime; uniform float uPower; uniform vec3 uColor; varying vec2 vUv;
      void main(){
        float t = ${t?`1.0 - vUv.y`:`vUv.y`}; // 1 at nozzle
        float flick = 0.75 + 0.25 * sin(uTime * 60.0 + vUv.x * 30.0) * sin(uTime * 37.0);
        float a = pow(t, 1.6) * flick * uPower;
        vec3 c = mix(uColor, vec3(1.0, 0.95, 0.8), pow(t, 4.0));
        gl_FragColor = vec4(c * a * 3.0, 1.0);
      }`})}var Af=class{constructor(e={}){let t=e.color??7270474;this.opts=e,this.root=new W,this.yaw=new W,this.squash=new W,this.root.add(this.yaw),this.yaw.add(this.squash),this.mat=hf(t,{baseY:.05,height:.82,sss:e.sss??.6}),this.darkMat=hf(new G(t).multiplyScalar(.7),{baseY:0,height:1,sss:.4});let n=Z(Df(),this.mat);this.body=n,this.squash.add(n),this.head=new W,this.squash.add(this.head);let r=new Fo({color:0xffffff,roughness:.15,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.2}),i=new Fo({color:e.eyeColor??2849791,roughness:.2,clearcoat:1,emissive:new G(e.eyeColor??2849791).multiplyScalar(.15)}),a=Y.plastic(329224,.1),o=this.mat;this.eyes=[];let s=e.eyeSize??.112,c=e.eyeSpread??.135,l=e.eyeY??.53,u=e.cyclops?1:2;for(let e=0;e<u;e++){let t=u===1?0:e===0?-1:1,n=new W;n.position.set(t*c,l,.34);let d=Z(X.sphere(s,28,20),r),f=new W,p=Z(X.sphere(s*.56,20,14),i,{p:[0,0,s*.72],s:[1,1,.45]}),m=Z(X.sphere(s*.3,16,12),a,{p:[0,0,s*.88],s:[1,1,.4]}),h=Z(X.sphere(s*.12,10,8),Y.glow(0xffffff,2.5),{p:[s*.22,s*.26,s*.97],cast:!1}),g=Z(X.sphere(s*.06,8,6),Y.glow(0xffffff,2),{p:[-s*.15,-s*.2,s*.98],cast:!1});f.add(p,m),n.add(d,f,h,g);let _=Z(X.hemi(s*1.06,24,8),o,{cast:!1}),v=Z(X.hemi(s*1.05,24,8),o,{r:[Math.PI,0,0],cast:!1});n.add(_,v),this.head.add(n),this.eyes.push({g:n,look:f,lidU:_,lidL:v,side:t})}this.mouth=new W,this.mouth.position.set(0,e.mouthY??.36,.445);let d=Y.plastic(3802640,.4);this.smile=Z(X.torus(.075,.016,8,24,Math.PI),d,{r:[0,0,Math.PI],cast:!1}),this.mouthOpen=Z(X.sphere(.075,20,14),d,{s:[1,.3,.45],cast:!1});let f=Z(X.sphere(.045,12,10),Y.plastic(0xff6f8a,.4),{p:[0,-.03,.01],s:[1,.5,.6],cast:!1});this.mouthOpen.add(f),this.mouth.add(this.smile,this.mouthOpen),this.head.add(this.mouth);let p=new Po({color:0xff6b8b,transparent:!0,opacity:.45,roughness:.6,depthWrite:!1});for(let e of[-1,1])this.head.add(Z(X.sphere(.055,14,10),p,{p:[e*.25,.42,.355],s:[1,.55,.3],cast:!1}));this.arms=[];for(let e of[-1,1]){let t=new W;t.position.set(e*.4,.3,.05);let n=Z(X.capsule(.06,.14,6,12),this.mat,{p:[0,-.11,0]}),r=Z(X.sphere(.075,16,12),this.mat,{p:[0,-.22,0]});t.add(n,r),t.rotation.z=e*.35;let i=new W;i.position.set(0,-.22,.02),t.add(i),this.squash.add(t),this.arms.push({pivot:t,hand:r,socket:i,side:e})}this.feet=[];for(let e of[-1,1]){let t=Z(X.sphere(.12,18,12),this.darkMat,{p:[e*.18,.035,.06],s:[1.15,.5,1.35]});this.root.add(t),this.feet.push({m:t,side:e,base:t.position.clone()})}e.helmet&&this._buildHelmet(),e.jetpack&&this._buildJetpack(),e.antenna&&this._buildAntenna(e.helmet?.97:.86),e.accessory&&this._buildAccessory(e.accessory),this.jig=new H,this.jigV=new H,this.sq=0,this.sqV=0,this.blinkT=J(1,4),this.blink=0,this.lookT=new H,this.lookC=new H,this.mouthT=0,this.mouthC=0,this.talk=0,this.walkPhase=0,this.walkAmt=0,this.antV=new H,this.antP=new H,this.thrust=0,this.root.traverse(e=>{e.isMesh&&e.material&&e.material.transparent&&(e.castShadow=!1)})}_buildHelmet(){let e=new W,t=Z(X.custom(`helmetglass`,()=>new xo(.56,48,32,0,Math.PI*2,0,Math.PI*.69)),Of(),{p:[0,.43,0],cast:!1,recv:!1});t.renderOrder=5;let n=Z(X.torus(.45,.055,16,48),Y.metal(0xd9dde3,.22),{p:[0,.12,0],r:[Math.PI/2,0,0]}),r=Z(X.torus(.43,.025,10,48),Y.metal(2764598,.35),{p:[0,.075,0],r:[Math.PI/2,0,0]});e.add(t,n,r);for(let t=0;t<12;t++){let n=t/12*Math.PI*2;e.add(Z(X.sphere(.016,8,6),Y.metal(0xffffff,.2),{p:[Math.cos(n)*.45,.17,Math.sin(n)*.45]}))}let i=Z(X.sphere(.02,10,8),Y.glow(4259712,3),{p:[.3,.14,.36],cast:!1});this.led=i,e.add(i),this.helmet=e,this.squash.add(e)}_buildJetpack(){let e=new W;e.position.set(0,.36,-.42);let t=Z(X.rbox(.42,.46,.2,.06,4),Y.plastic(0xf1f1f1,.3)),n=Z(X.rbox(.43,.08,.205,.02,2),Y.plastic(0xff3b3b,.3),{p:[0,.1,0]});e.add(t,n);let r=Y.plastic(0xff4141,.25);this.flames=[];for(let t of[-1,1]){let n=Z(X.capsule(.085,.3,8,16),r,{p:[t*.16,-.02,-.12]}),i=Z(X.torus(.088,.012,8,24),Y.metal(0xc8ccd2,.25),{p:[t*.16,.08,-.12],r:[Math.PI/2,0,0]}),a=Z(X.cyl(.05,.085,.12,20,!0),Y.metal(2830133,.4),{p:[t*.16,-.28,-.12]}),o=Z(X.cyl(.04,.07,.1,16,!0),Y.glow(0xff7a20,1.2),{p:[t*.16,-.285,-.12],cast:!1}),s=Z(X.custom(`flamecone`,()=>{let e=new Yi(.075,.6,16,1,!0);return e.translate(0,-.3,0),e.rotateX(Math.PI),e.translate(0,0,0),e}),kf(),{p:[t*.16,-.34,-.12],r:[Math.PI,0,0],cast:!1,recv:!1});s.scale.set(1,.01,1),e.add(n,i,a,o,s),this.flames.push(s)}for(let t=0;t<4;t++)e.add(Z(X.box(.2,.012,.02),Y.metal(3159099,.4),{p:[0,-.06-t*.035,.1]}));let i=Z(X.cyl(.04,.04,.02,20),Y.metal(0xcfd3d9,.2),{p:[.12,.17,.1],r:[Math.PI/2,0,0]}),a=Z(X.box(.004,.03,.004),Y.glow(0xff2020,2),{p:[.12,.18,.112],cast:!1});e.add(i,a);for(let e of[-1,1])this.squash.add(Z(X.torus(.45,.02,6,32,Math.PI*.42),Y.matte(2763312,.7),{p:[0,.32+(e>0?.02:-.02),0],r:[Math.PI/2,0,e>0?-.05:Math.PI+.05]}));this.jetpack=e,this.squash.add(e)}_buildAntenna(e){let t=new W;t.position.set(.12,e-.04,-.02);let n=new W;n.add(Z(X.cyl(.008,.012,.26,8),Y.metal(0x9aa3ad,.3),{p:[0,.13,0]}));let r=Z(X.sphere(.04,16,12),Y.glow(this.opts.antennaColor??0xff4060,2.6),{p:[0,.27,0],cast:!1});n.add(r),t.add(Z(X.cyl(.03,.035,.03,12),Y.metal(2764598,.3)),n),this.antenna=n,this.bulb=r,this.squash.add(t)}_buildAccessory(e){let t=this.head;if(e===`commander`){let e=Y.matte(3875348,.65);for(let n of[-1,1]){let r=[[0,0,0],[n*.06,-.015,.01],[n*.12,-.005,0],[n*.16,.035,-.01],[n*.15,.06,-.01]];t.add(Z(X.tube(`stache`+n,r,.026,24,10),e,{p:[0,.43,.43]}))}let n=new W;n.position.set(0,.78,0),n.rotation.x=-.12,n.add(Z(X.cyl(.33,.27,.16,32),Y.matte(3095338,.7))),n.add(Z(X.cyl(.275,.275,.05,32),Y.matte(1711895,.6),{p:[0,-.06,0]}));let r=Z(X.cyl(.3,.3,.025,32,!1),Y.plastic(855820,.2),{p:[0,-.07,.16],s:[1,1,.55]});n.add(r),n.add(Z(X.octa(.055),Y.gold(),{p:[0,.01,.31],s:[1,1,.4]})),n.add(Z(X.torus(.06,.01,6,20),Y.gold(),{p:[0,.01,.305]})),this.squash.add(n);let i=new W;i.add(Z(X.torus(.47,.018,8,40,Math.PI),Y.black(),{p:[0,.48,0]})),i.add(Z(X.cyl(.08,.08,.06,20),Y.black(),{p:[-.46,.48,0],r:[0,0,Math.PI/2]})),i.add(Z(X.tube(`mic`,[[-.46,.45,.03],[-.38,.36,.3],[-.12,.33,.42]],.01,16,6),Y.black())),i.add(Z(X.sphere(.03,12,10),Y.matte(2236962,.9),{p:[-.1,.33,.43]})),this.squash.add(i);for(let e=0;e<3;e++)this.squash.add(Z(X.cyl(.03,.03,.01,16),[Y.gold(),Y.metal(0xc0c6cc,.2),Y.copper()][e],{p:[-.2+e*.07,.15,.44],r:[Math.PI/2-.3,0,0]}))}else if(e===`doctor`){let e=Y.metal(1908514,.3);for(let n of[-1,1])t.add(Z(X.torus(.095,.014,10,32),e,{p:[n*.135,.53,.43]})),t.add(Z(X.circle(.09,24),Y.glass(0xd8f4ff,.18),{p:[n*.135,.53,.435],cast:!1})),t.add(Z(X.box(.012,.012,.32),e,{p:[n*.23,.55,.27],r:[0,-n*.25,0]}));t.add(Z(X.torus(.035,.01,6,12,Math.PI),e,{p:[0,.54,.44]}));let n=Y.matte(0xe8eef2,.8);for(let e=0;e<7;e++){let t=e/7*Math.PI-Math.PI/2,r=[[0,0,0],[Math.sin(t)*.08,.07,.02],[Math.sin(t)*.16,.1,-.02],[Math.sin(t)*.2,.06,.03]];this.squash.add(Z(X.tube(`hair`+e,r,.025,16,6),n,{p:[Math.sin(t)*.12,.8,-.05]}))}let r=Z(X.custom(`coat`,()=>new Ji(.46,.5,.3,40,1,!0,.35,Math.PI*2-.7)),Y.matte(0xf4f6f8,.75),{p:[0,.15,0],r:[0,Math.PI/2+Math.PI,0]});r.material=r.material.clone(),r.material.side=2,this.squash.add(r),this.squash.add(Z(X.box(.05,.08,.02),Y.plastic(2780159,.3),{p:[.2,.22,.43],r:[0,.4,0]}))}else if(e===`barry`){let e=Y.plastic(657932,.05,{clearcoat:1});for(let n of[-1,1])t.add(Z(X.rbox(.17,.09,.04,.03,3),e,{p:[n*.11,.55,.43],r:[0,n*.15,n*-.05]}));t.add(Z(X.box(.06,.015,.02),Y.gold(),{p:[0,.57,.45]})),t.add(Z(X.box(.025,.03,.01),Y.gold(),{p:[.03,.345,.47]}));let n=new W;n.position.set(0,.74,-.02),n.rotation.set(-.15,Math.PI,0),n.add(Z(X.hemi(.27,28,10),Y.plastic(2059263,.5))),n.add(Z(X.cyl(.25,.25,.02,28),Y.plastic(2059263,.5),{p:[0,0,.22],s:[1,1,.6]})),n.add(Z(X.sphere(.03,10,8),Y.plastic(0xffffff,.4),{p:[0,.27,0]})),this.squash.add(n),this.squash.add(Z(X.torus(.42,.022,8,48),Y.gold(),{p:[0,.2,.04],r:[Math.PI/2-.25,0,0]}));let r=Z(X.cyl(.07,.07,.02,24),Y.gold(),{p:[0,.13,.47],r:[Math.PI/2,0,0]});r.add(Z(X.plane(.1,.1),new Po({map:q.label(`$`,`#d9a42a`,`#7a4d00`,128,128,`bold 110px Arial Black`),metalness:1,roughness:.25}),{p:[0,.011,0],r:[-Math.PI/2,0,0]})),this.squash.add(r)}else if(e===`buddy`){let e=new W;e.position.set(0,.76,0),e.add(Z(X.hemi(.3,24,10),Y.plastic(0xffc400,.35))),e.add(Z(X.cyl(.36,.36,.025,28),Y.plastic(0xffc400,.35))),e.add(Z(X.cyl(.05,.06,.05,12),Y.glow(0xfff2b0,2),{p:[0,.2,.22],r:[1.2,0,0]})),this.squash.add(e)}}update(e,t=null){let n=7.5,r=t?-t.x*.0035:0,i=t?-t.y*.0025:0;this.jigV.x+=(-140*(this.jig.x-r)-n*this.jigV.x)*e,this.jigV.y+=(-140*(this.jig.y-i)-n*this.jigV.y)*e,this.jig.x+=this.jigV.x*e,this.jig.y+=this.jigV.y*e,this.jig.x=Math.max(-.18,Math.min(.18,this.jig.x)),this.jig.y=Math.max(-.15,Math.min(.15,this.jig.y));let a=this.mat.userData.u;a.uJiggle.value.set(this.jig.x,this.jig.y,0),a.uWobble.value=Math.min(1.5,Math.hypot(this.jigV.x,this.jigV.y)*2+.25),this.head.position.set(this.jig.x*.75,this.jig.y*.6,0),this.helmet&&this.helmet.position.set(this.jig.x*.25,this.jig.y*.2,0),this.sqV+=(-260*this.sq-11*this.sqV)*e,this.sq+=this.sqV*e;let o=Math.max(-.35,Math.min(.45,this.sq));this.squash.scale.set(1+o*.55,1-o,1+o*.55),this.blinkT-=e,this.blinkT<=0&&(this.blink=.14,this.blinkT=J(1.8,5),Math.random()<.2&&(this.blinkT=.25));let s=0;this.blink>0&&(this.blink-=e,s=Math.sin((1-this.blink/.14)*Math.PI));let c=this.lidBase??0;for(let e of this.eyes){let t=Math.max(s,c);e.lidU.rotation.x=-1.35+t*1.75,e.lidL.rotation.x=Math.PI+1.45-t*1.75}this.lookC.lerp(this.lookT,1-Math.exp(-10*e));for(let e of this.eyes)e.look.rotation.y=this.lookC.x*.55,e.look.rotation.x=-this.lookC.y*.45;this.talk>0&&(this.talk-=e,this.mouthT=.35+.35*Math.abs(Math.sin(performance.now()*.025))),this.mouthC+=(this.mouthT-this.mouthC)*(1-Math.exp(-14*e));let l=this.mouthC;this.smile.visible=l<.25,this.mouthOpen.visible=l>=.12,this.mouthOpen.scale.set(.8+l*.3,.15+l*.9,.45),this.walkPhase+=e*14*this.walkAmt;for(let e of this.feet){let t=this.walkPhase+(e.side>0?Math.PI:0);e.m.position.set(e.base.x,e.base.y+Math.max(0,Math.sin(t))*.09*this.walkAmt,e.base.z+Math.cos(t)*.06*this.walkAmt)}if(this.squash.position.y=Math.abs(Math.sin(this.walkPhase))*.03*this.walkAmt,this.antenna&&(this.antV.x+=(-90*this.antP.x-4*this.antV.x-this.jigV.x*12)*e,this.antV.y+=(-90*this.antP.y-4*this.antV.y)*e,this.antP.x+=this.antV.x*e,this.antP.y+=this.antV.y*e,this.antenna.rotation.z=this.antP.x,this.antenna.rotation.x=this.antP.y),this.flames)for(let e of this.flames)e.material.uniforms.uPower.value=this.thrust,e.scale.set(1+this.thrust*.25,Math.max(.01,this.thrust*(.9+Math.random()*.25)),1+this.thrust*.25);this.led&&(this.led.visible=performance.now()%1200<900)}impulse(e,t){this.jigV.x+=e,this.jigV.y+=t}land(e){this.sqV+=Math.min(9,e*.9)}stretch(e){this.sqV-=e}say(e=.6){this.talk=Math.max(this.talk,e)}setLook(e,t){this.lookT.set(Math.max(-1,Math.min(1,e)),Math.max(-1,Math.min(1,t)))}},jf=class{constructor(e=!1){this.root=new W,this.inner=new W,this.root.add(this.inner);let t=e?0xffd34a:0xa06bff;this.mat=hf(t,{baseY:0,height:.6,sss:.6});let n=Z(X.sphere(.34,32,24),this.mat,{p:[0,.3,0],s:[1,.88,.95]}),r=e?Y.metal(0xffc843,.2):new Po({color:7168344,roughness:.9,flatShading:!0}),i=Z(Cf(.37,1,.18,e?7:3,[1,.7,1]),r,{p:[0,.42,-.07],r:[-.35,0,0]});for(let e=0;e<5;e++)i.add(Z(X.cone(.05,.14,6),r,{p:[-.2+e*.1,.22,-.05-Math.abs(e-2)*.05],r:[-.3,0,(e-2)*.25]}));let a=new Fo({color:0xffffff,roughness:.1,clearcoat:1}),o=new W;o.position.set(0,.36,.25),o.add(Z(X.sphere(.14,24,18),a)),this.pupilG=new W,this.pupilG.add(Z(X.sphere(.08,16,12),Y.plastic(e?0xff5a00:1622378,.2),{p:[0,0,.1],s:[1,1,.5]})),this.pupilG.add(Z(X.sphere(.045,12,10),Y.plastic(131586,.1),{p:[0,0,.125],s:[1,1,.4]})),this.pupilG.add(Z(X.sphere(.018,8,6),Y.glow(0xffffff,2.5),{p:[.03,.03,.14],cast:!1})),o.add(this.pupilG),this.eyeLid=Z(X.hemi(.148,20,8),this.mat,{r:[-1.2,0,0]}),o.add(this.eyeLid);let s=new W;s.position.set(0,.17,.29),s.add(Z(X.sphere(.09,16,10),Y.plastic(2753552,.4),{s:[1.2,.35,.5]}));for(let e=0;e<4;e++)s.add(Z(X.cone(.02,.045,6),Y.plastic(0xffffff,.3),{p:[-.06+e*.04,.025,.035],r:[Math.PI,0,0]}));this.mouth=s,this.legs=[];for(let e=0;e<4;e++){let t=Z(X.capsule(.04,.06,4,8),this.mat,{p:[(e<2?-1:1)*.18,.04,e%2?.12:-.08]});this.legs.push(t),this.inner.add(t)}this.inner.add(n,i,o,s),this.t=Math.random()*10,this.belly=0}update(e,t){this.t+=e*(t?14:3);for(let e=0;e<this.legs.length;e++)this.legs[e].position.y=.04+Math.max(0,Math.sin(this.t+e*1.6))*.06*(t?1:.2);this.inner.position.y=Math.abs(Math.sin(this.t*.5))*.04;let n=1+this.belly*.04;this.inner.scale.set(n*(1+Math.sin(this.t*.7)*.03),n*(1-Math.sin(this.t*.7)*.03),n),this.mouth.scale.y=1+Math.max(0,Math.sin(this.t*.9))*.8,this.eyeLid.rotation.x=-1.2+(Math.sin(this.t*.37)>.97?1.3:0),this.mat.userData.u.uWobble.value=t?1:.3}};function Mf(){let e=new W,t=hf(5209599,{baseY:-1,height:2,sss:.8,inner:.6});t.transparent=!0,t.opacity=.92;let n=[[0,-1.6],[.35,-1.45],[.7,-.9],[.85,-.2],[.8,.5],[.6,1.1],[.3,1.5],[.12,1.75],[0,1.85]],r=Z(X.lathe(`whale`,n,40),t,{r:[0,0,Math.PI/2],s:[1,1,.8],cast:!1});e.add(r);let i=Z(X.lathe(`whalebelly`,n.map(([e,t])=>[e*.92,t*.95]),40),Y.plastic(0xbfd2ff,.4),{p:[0,-.12,.05],r:[0,0,Math.PI/2],s:[.9,.95,.75],cast:!1});e.add(i);let a=X.extrude(`fluke`,()=>{let e=new Oa;return e.moveTo(0,0),e.quadraticCurveTo(.6,.5,.9,.7),e.quadraticCurveTo(.6,.15,.95,-.1),e.quadraticCurveTo(.4,0,0,0),e},{depth:.08,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:3}),o=new W;o.position.set(1.8,0,0),o.add(Z(a,t,{p:[.4,.25,0],r:[Math.PI/2,0,.3],cast:!1})),o.add(Z(a,t,{p:[.4,-.25,0],r:[-Math.PI/2,0,-.3],s:[1,-1,1],cast:!1})),e.add(o);for(let n of[-1,1]){let r=Z(X.capsule(.12,.5,4,10),t,{p:[-.4,-.55,n*.55],r:[n*.8,0,.6],s:[1,1,.4],cast:!1});e.add(r)}for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.add(Z(X.sphere(.06,10,8),Y.glow(0x9ff2ff,3),{p:[-1+t%7*.4,.45+Math.sin(n)*.1,(t<7?1:-1)*.42],cast:!1}))}let s=Z(X.sphere(.12,16,12),Y.plastic(657944,.1),{p:[-1.15,.1,.55],cast:!1});s.add(Z(X.sphere(.03,8,6),Y.glow(0xffffff,3),{p:[.03,.04,.1],cast:!1})),e.add(s);let c=s.clone();return c.position.z=-.55,e.add(c),e.userData.tail=o,e.userData.mat=t,e}var Nf=()=>Y.tex(q.wood(),.62,0,{color:0xc8936a});function Pf(){let e=new Oa;return e.moveTo(-.12,0),e.lineTo(.12,0),e.quadraticCurveTo(.15,.2,.1,.3),e.quadraticCurveTo(0,.4,-.1,.3),e.quadraticCurveTo(-.15,.2,-.12,0),e}function Ff(e){let t=new W,n=new xn,r={group:t,tip:n,spin:null,glow:null,key:e,swingAxis:`z`};switch(e){case`shovel`:{t.add(Z(X.cyl(.026,.03,.85,14),Nf(),{p:[.2,0,0],r:[0,0,Math.PI/2]})),t.add(Z(X.torus(.07,.016,8,20,Math.PI),Y.plastic(2236962,.5),{p:[-.235,0,0],r:[0,0,Math.PI/2]})),t.add(Z(X.cyl(.02,.02,.14,10),Y.plastic(2236962,.5),{p:[-.3,0,0]})),t.add(Z(X.cyl(.036,.04,.14,16),Y.steel(),{p:[.66,0,0],r:[0,0,Math.PI/2]}));for(let e of[-1,1])t.add(Z(X.sphere(.012,8,6),Y.chrome(),{p:[.66,0,e*.038]}));let e=Z(X.extrude(`spade`,Pf,{depth:.018,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:2}),Y.metal(0x9aa6b2,.35),{p:[.88,0,0],r:[0,0,-Math.PI/2],s:[1.3,1.25,1]});t.add(e),e.add(Z(X.circle(.05,12),Y.matte(5916210,1),{p:[.03,.05,.03],cast:!1})),n.position.set(1.08,0,0);break}case`pickaxe`:{t.add(Z(X.cyl(.03,.034,.95,14),Nf(),{p:[.25,0,0],r:[0,0,Math.PI/2]}));for(let e=0;e<4;e++)t.add(Z(X.torus(.034,.008,6,16),Y.matte(5978654,.8),{p:[-.1+e*.04,0,0],r:[0,Math.PI/2,0]}));let e=new W;e.position.set(.7,0,0),e.add(Z(X.tube(`pickhead`,[[.08,-.38,0],[.04,-.2,0],[0,0,0],[.04,.2,0],[.08,.36,0]],.038,32,10),Y.metal(9410979,.3))),e.add(Z(X.cone(.04,.12,12),Y.chrome(),{p:[.1,.42,0],r:[0,0,-.35]})),e.add(Z(X.cone(.038,.1,4),Y.chrome(),{p:[.1,-.43,0],r:[Math.PI,0,.35]})),e.add(Z(X.rbox(.11,.12,.09,.02,2),Y.metal(5068128,.35))),e.add(Z(X.sphere(.02,8,6),Y.gold(),{p:[0,0,.05]})),t.add(e),t.add(Z(X.plane(.16,.06),Y.tex(q.label(`3000`,`#ff2e63`,`#fff`,256,96,`bold 70px Arial Black`),.5),{p:[.35,0,.036],cast:!1})),n.position.set(.82,.42,0),r.headTip=!0;break}case`jackhammer`:{let e=Y.plastic(0xffc21a,.35);t.add(Z(X.cyl(.1,.1,.38,24),e,{p:[.25,0,0],r:[0,0,Math.PI/2]})),t.add(Z(X.cyl(.104,.104,.08,24,!0),Y.tex(q.stripes(),.5),{p:[.13,0,0],r:[0,0,Math.PI/2]}));for(let e=0;e<6;e++)t.add(Z(X.torus(.104,.01,6,24),Y.darkMetal(),{p:[.3+e*.035,0,0],r:[0,Math.PI/2,0]}));t.add(Z(X.cyl(.06,.08,.12,20),Y.darkMetal(),{p:[.49,0,0],r:[0,0,Math.PI/2]}));let i=new W;i.add(Z(X.cyl(.025,.025,.36,12),Y.steel(),{p:[.7,0,0],r:[0,0,Math.PI/2]})),i.add(Z(X.cone(.03,.08,4),Y.chrome(),{p:[.91,0,0],r:[0,0,-Math.PI/2]})),t.add(i),r.bit=i,t.add(Z(X.cyl(.03,.03,.5,12),Y.darkMetal(),{p:[-.02,0,0]}));for(let e of[-1,1])t.add(Z(X.capsule(.04,.12,4,10),Y.rubber(1710618),{p:[-.02,e*.22,0]}));t.add(Z(X.cyl(.03,.03,.1,10),Y.darkMetal(),{p:[.03,0,0],r:[0,0,Math.PI/2]})),t.add(Z(X.tube(`jhhose`,[[.2,-.1,-.05],[.1,-.3,-.1],[-.2,-.45,-.05],[-.5,-.4,.05]],.022,24,8),Y.rubber(2106408))),t.add(Z(X.plane(.16,.08),Y.tex(q.label(`JR.`,`#151515`,`#ffc21a`,256,128),.5),{p:[.3,0,.102],cast:!1})),n.position.set(.96,0,0);break}case`drill`:{let e=Y.plastic(1619199,.3),i=Y.plastic(1909288,.45);t.add(Z(X.rbox(.42,.17,.15,.06,4),e,{p:[.18,.12,0]})),t.add(Z(X.rbox(.1,.3,.12,.04,3),i,{p:[.02,-.06,0],r:[0,0,-.25]})),t.add(Z(X.rbox(.2,.1,.17,.03,3),Y.plastic(2764598,.5),{p:[-.02,-.24,0],r:[0,0,-.25]})),t.add(Z(X.box(.05,.03,.02),Y.glow(4259712,2),{p:[-.02,-.21,.09],cast:!1})),t.add(Z(X.box(.04,.05,.05),Y.plastic(0xff3030,.3),{p:[.09,-.02,0]}));for(let e=0;e<5;e++)t.add(Z(X.box(.012,.09,.155),Y.plastic(946088,.4),{p:[.02+e*.03,.14,0]}));t.add(Z(X.cyl(.07,.06,.12,20),Y.darkMetal(),{p:[.44,.12,0],r:[0,0,Math.PI/2]}));let a=new W;a.position.set(.5,.12,0),a.add(Z(X.cyl(.05,.04,.1,6),Y.chrome(),{p:[.05,0,0],r:[0,0,Math.PI/2]}));let o=[];for(let e=0;e<=40;e++){let t=e/40,n=t*Math.PI*8,r=.045*(1-t*.85);o.push([.1+t*.5,Math.cos(n)*r,Math.sin(n)*r])}a.add(Z(X.tube(`drillhelix`,o,.016,120,6),Y.metal(0xe0b44a,.2))),a.add(Z(X.cone(.026,.5,12),Y.metal(0xb88a2a,.25),{p:[.36,0,0],r:[0,0,-Math.PI/2]})),t.add(a),r.spin=a,n.position.set(1.1,.12,0);break}case`laser`:{let e=Y.plastic(0xeef2f6,.25),i=Y.plastic(2040875,.4);t.add(Z(X.rbox(.5,.16,.14,.05,4),e,{p:[.25,.08,0]})),t.add(Z(X.cyl(.05,.06,.4,24),Y.darkMetal(),{p:[.66,.1,0],r:[0,0,Math.PI/2]}));for(let e=0;e<7;e++)t.add(Z(X.cyl(.08,.08,.012,24),Y.metal(0x9aa3ad,.25),{p:[.52+e*.035,.1,0],r:[0,0,Math.PI/2]}));t.add(Z(X.torus(.065,.018,10,28),Y.chrome(),{p:[.86,.1,0],r:[0,Math.PI/2,0]}));let a=Z(X.sphere(.045,16,12),Y.glow(0xff2a2a,4),{p:[.87,.1,0],cast:!1});t.add(a),r.glow=a,t.add(Z(X.rbox(.1,.26,.11,.04,3),i,{p:[.05,-.1,0],r:[0,0,-.2]}));let o=Z(X.cyl(.035,.035,.2,16),Y.glow(0xff3355,2.2),{p:[.25,.2,0],r:[0,0,Math.PI/2],cast:!1});t.add(o,Z(X.cyl(.045,.045,.22,16),Y.glass(0xffd0d8,.25),{p:[.25,.2,0],r:[0,0,Math.PI/2],cast:!1})),t.add(Z(X.plane(.18,.06),Y.tex(q.label(`MK-II`,`#1f242b`,`#ff3355`,256,96,`bold 64px Arial Black`),.4),{p:[.25,.06,.072],cast:!1})),n.position.set(.9,.1,0),r.beamColor=new G(1,.12,.08);break}case`plasma`:{let e=Y.plastic(2830134,.35),i=Y.plastic(0x9d4dff,.3);t.add(Z(X.rbox(.46,.2,.18,.06,4),e,{p:[.2,.06,0]}));let a=Z(X.cyl(.09,.09,.32,24),Y.glass(0xe0c8ff,.3),{p:[.15,.24,0],r:[0,0,Math.PI/2],cast:!1}),o=Z(X.capsule(.06,.22,6,12),Y.glow(0xb26bff,3),{p:[.15,.24,0],r:[0,0,Math.PI/2],cast:!1});t.add(o,a),r.glow=o;for(let e of[-1,1])t.add(Z(X.cyl(.1,.1,.03,24),i,{p:[.15+e*.17,.24,0],r:[0,0,Math.PI/2]}));t.add(Z(X.cyl(.07,.13,.2,24,!0),Y.metal(9081760,.25),{p:[.55,.06,0],r:[0,0,-Math.PI/2]})),t.add(Z(X.torus(.13,.02,8,28),i,{p:[.65,.06,0],r:[0,Math.PI/2,0]})),t.add(Z(X.tube(`plasmapipe`,[[0,.24,.05],[-.05,.12,.1],[.1,0,.1],[.4,0,.09]],.018,20,8),i)),t.add(Z(X.rbox(.1,.26,.12,.04,3),e,{p:[0,-.12,0],r:[0,0,-.2]})),n.position.set(.68,.06,0),r.beamColor=new G(.6,.25,1);break}case`singularity`:{let e=Y.gold();t.add(Z(X.cyl(.03,.04,.8,16),Y.metal(0xd8dde6,.12),{p:[.2,0,0],r:[0,0,Math.PI/2]}));for(let n=0;n<3;n++)t.add(Z(X.torus(.042,.01,6,18),e,{p:[-.05+n*.18,0,0],r:[0,Math.PI/2,0]}));let i=Z(X.custom(`spoonbowl`,()=>new xo(.2,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2)),Y.metal(0xe8eef5,.08),{p:[.75,0,0],s:[1.4,.35,1]});i.material=i.material.clone(),i.material.side=2,t.add(i);let a=new W;a.position.set(.75,.2,0),a.add(Z(X.sphere(.09,24,16),new ni({color:0}),{cast:!1}));let o=Z(X.ring(.11,.24,48),new Mo({transparent:!0,side:2,depthWrite:!1,blending:2,uniforms:{uTime:ff.time},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uTime; varying vec3 vP; void main(){ float r = length(vP.xy); float a = atan(vP.y, vP.x); float sw = 0.5 + 0.5 * sin(a * 3.0 - uTime * 8.0 + r * 40.0); float f = smoothstep(0.24, 0.11, r) * smoothstep(0.105, 0.13, r); vec3 c = mix(vec3(1.0,0.4,0.1), vec3(1.0,0.9,0.6), sw) * 3.0; gl_FragColor = vec4(c * f * (0.6 + 0.4 * sw), 1.0); }`}),{r:[Math.PI/2-.35,0,0],cast:!1});a.add(o),a.add(Z(X.torus(.1,.006,6,40),Y.glow(0xffd9a0,4),{r:[0,0,0],cast:!1})),t.add(a),r.spin=o,r.glow=a,n.position.set(.75,.2,0);break}case`spatula`:{let e=Y.plastic(1773616,.3);t.add(Z(X.capsule(.04,.5,6,14),e,{p:[.05,0,0],r:[0,0,Math.PI/2]}));for(let e=0;e<4;e++)t.add(Z(X.torus(.044,.008,6,18),Y.gold(),{p:[-.15+e*.12,0,0],r:[0,Math.PI/2,0]}));t.add(Z(X.cyl(.03,.03,.3,12),Y.gold(),{p:[.45,0,0],r:[0,0,Math.PI/2]}));let i=()=>{let e=new Oa;e.moveTo(0,-.08),e.lineTo(.42,-.22),e.quadraticCurveTo(.5,0,.42,.22),e.lineTo(0,.08),e.lineTo(0,-.08);for(let t=0;t<3;t++){let n=new Da;n.moveTo(.12+t*.09,-.1),n.lineTo(.17+t*.09,-.1),n.lineTo(.17+t*.09,.1),n.lineTo(.12+t*.09,.1),n.lineTo(.12+t*.09,-.1),e.holes.push(n)}return e},a=new Mo({uniforms:{uTime:ff.time},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uTime; varying vec3 vP;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          void main(){
            vec2 p = vP.xy * 6.0;
            float neb = 0.5 + 0.5 * sin(p.x * 1.3 + uTime) * sin(p.y * 1.7 - uTime * 0.7);
            vec3 c = mix(vec3(0.15,0.02,0.4), vec3(0.9,0.2,0.7), neb) * 0.8 + vec3(0.1,0.4,1.0) * (1.0 - neb) * 0.4;
            vec2 g = floor(vP.xy * 40.0); float st = step(0.96, h(g)) * (0.6 + 0.4 * sin(uTime * 5.0 + h(g) * 50.0));
            c += vec3(2.5) * st;
            gl_FragColor = vec4(c * 1.4, 1.0);
          }`}),o=Z(X.extrude(`spatblade`,i,{depth:.02,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),a,{p:[.82,0,0]});t.add(o),t.add(Z(X.torus(.025,.008,6,16),Y.gold(),{p:[.6,0,0],r:[0,Math.PI/2,0]})),r.glow=o,n.position.set(1.05,0,0),r.beamColor=new G(1,.5,1);break}}return t.add(n),t.traverse(e=>{e.isMesh&&!e.material.transparent&&e.castShadow!==!1&&(e.castShadow=!0)}),r}var If=class extends wr{constructor(e=50,t=10,n=!0,r=!0,i=!0,a=!0,o=!0){let s=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,3,16,17,18,7,19,20,21,11,22,23,24,15,25,26,27,18,28,29,30,21,31,32,33,24,34,35,36,27,37,38,39,30,40,41,0,33,42,43,4,36,44,45,8,39,46,47,12,12,13,14,15,48,49,50,51,52,53,54,55,56,57,58,59,15,25,26,27,51,60,61,62,55,63,64,65,59,66,67,68,27,37,38,39,62,69,70,71,65,72,73,74,68,75,76,77,39,46,47,12,71,78,79,48,74,80,81,52,77,82,83,56,56,57,58,59,84,85,86,87,88,89,90,91,92,93,94,95,59,66,67,68,87,96,97,98,91,99,100,101,95,102,103,104,68,75,76,77,98,105,106,107,101,108,109,110,104,111,112,113,77,82,83,56,107,114,115,84,110,116,117,88,113,118,119,92,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,123,136,137,120,127,138,139,124,131,140,141,128,135,142,143,132,132,133,134,135,144,145,146,147,148,149,150,151,68,152,153,154,135,142,143,132,147,155,156,144,151,157,158,148,154,159,160,68,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,164,177,178,161,168,179,180,165,172,181,182,169,176,183,184,173,173,174,175,176,185,186,187,188,189,190,191,192,193,194,195,196,176,183,184,173,188,197,198,185,192,199,200,189,196,201,202,193,203,203,203,203,204,205,206,207,208,208,208,208,209,210,211,212,203,203,203,203,207,213,214,215,208,208,208,208,212,216,217,218,203,203,203,203,215,219,220,221,208,208,208,208,218,222,223,224,203,203,203,203,221,225,226,204,208,208,208,208,224,227,228,209,209,210,211,212,229,230,231,232,233,234,235,236,237,238,239,240,212,216,217,218,232,241,242,243,236,244,245,246,240,247,248,249,218,222,223,224,243,250,251,252,246,253,254,255,249,256,257,258,224,227,228,209,252,259,260,229,255,261,262,233,258,263,264,237,265,265,265,265,266,267,268,269,270,271,272,273,92,119,118,113,265,265,265,265,269,274,275,276,273,277,278,279,113,112,111,104,265,265,265,265,276,280,281,282,279,283,284,285,104,103,102,95,265,265,265,265,282,286,287,266,285,288,289,270,95,94,93,92],c=[1.4,0,2.4,1.4,-.784,2.4,.784,-1.4,2.4,0,-1.4,2.4,1.3375,0,2.53125,1.3375,-.749,2.53125,.749,-1.3375,2.53125,0,-1.3375,2.53125,1.4375,0,2.53125,1.4375,-.805,2.53125,.805,-1.4375,2.53125,0,-1.4375,2.53125,1.5,0,2.4,1.5,-.84,2.4,.84,-1.5,2.4,0,-1.5,2.4,-.784,-1.4,2.4,-1.4,-.784,2.4,-1.4,0,2.4,-.749,-1.3375,2.53125,-1.3375,-.749,2.53125,-1.3375,0,2.53125,-.805,-1.4375,2.53125,-1.4375,-.805,2.53125,-1.4375,0,2.53125,-.84,-1.5,2.4,-1.5,-.84,2.4,-1.5,0,2.4,-1.4,.784,2.4,-.784,1.4,2.4,0,1.4,2.4,-1.3375,.749,2.53125,-.749,1.3375,2.53125,0,1.3375,2.53125,-1.4375,.805,2.53125,-.805,1.4375,2.53125,0,1.4375,2.53125,-1.5,.84,2.4,-.84,1.5,2.4,0,1.5,2.4,.784,1.4,2.4,1.4,.784,2.4,.749,1.3375,2.53125,1.3375,.749,2.53125,.805,1.4375,2.53125,1.4375,.805,2.53125,.84,1.5,2.4,1.5,.84,2.4,1.75,0,1.875,1.75,-.98,1.875,.98,-1.75,1.875,0,-1.75,1.875,2,0,1.35,2,-1.12,1.35,1.12,-2,1.35,0,-2,1.35,2,0,.9,2,-1.12,.9,1.12,-2,.9,0,-2,.9,-.98,-1.75,1.875,-1.75,-.98,1.875,-1.75,0,1.875,-1.12,-2,1.35,-2,-1.12,1.35,-2,0,1.35,-1.12,-2,.9,-2,-1.12,.9,-2,0,.9,-1.75,.98,1.875,-.98,1.75,1.875,0,1.75,1.875,-2,1.12,1.35,-1.12,2,1.35,0,2,1.35,-2,1.12,.9,-1.12,2,.9,0,2,.9,.98,1.75,1.875,1.75,.98,1.875,1.12,2,1.35,2,1.12,1.35,1.12,2,.9,2,1.12,.9,2,0,.45,2,-1.12,.45,1.12,-2,.45,0,-2,.45,1.5,0,.225,1.5,-.84,.225,.84,-1.5,.225,0,-1.5,.225,1.5,0,.15,1.5,-.84,.15,.84,-1.5,.15,0,-1.5,.15,-1.12,-2,.45,-2,-1.12,.45,-2,0,.45,-.84,-1.5,.225,-1.5,-.84,.225,-1.5,0,.225,-.84,-1.5,.15,-1.5,-.84,.15,-1.5,0,.15,-2,1.12,.45,-1.12,2,.45,0,2,.45,-1.5,.84,.225,-.84,1.5,.225,0,1.5,.225,-1.5,.84,.15,-.84,1.5,.15,0,1.5,.15,1.12,2,.45,2,1.12,.45,.84,1.5,.225,1.5,.84,.225,.84,1.5,.15,1.5,.84,.15,-1.6,0,2.025,-1.6,-.3,2.025,-1.5,-.3,2.25,-1.5,0,2.25,-2.3,0,2.025,-2.3,-.3,2.025,-2.5,-.3,2.25,-2.5,0,2.25,-2.7,0,2.025,-2.7,-.3,2.025,-3,-.3,2.25,-3,0,2.25,-2.7,0,1.8,-2.7,-.3,1.8,-3,-.3,1.8,-3,0,1.8,-1.5,.3,2.25,-1.6,.3,2.025,-2.5,.3,2.25,-2.3,.3,2.025,-3,.3,2.25,-2.7,.3,2.025,-3,.3,1.8,-2.7,.3,1.8,-2.7,0,1.575,-2.7,-.3,1.575,-3,-.3,1.35,-3,0,1.35,-2.5,0,1.125,-2.5,-.3,1.125,-2.65,-.3,.9375,-2.65,0,.9375,-2,-.3,.9,-1.9,-.3,.6,-1.9,0,.6,-3,.3,1.35,-2.7,.3,1.575,-2.65,.3,.9375,-2.5,.3,1.125,-1.9,.3,.6,-2,.3,.9,1.7,0,1.425,1.7,-.66,1.425,1.7,-.66,.6,1.7,0,.6,2.6,0,1.425,2.6,-.66,1.425,3.1,-.66,.825,3.1,0,.825,2.3,0,2.1,2.3,-.25,2.1,2.4,-.25,2.025,2.4,0,2.025,2.7,0,2.4,2.7,-.25,2.4,3.3,-.25,2.4,3.3,0,2.4,1.7,.66,.6,1.7,.66,1.425,3.1,.66,.825,2.6,.66,1.425,2.4,.25,2.025,2.3,.25,2.1,3.3,.25,2.4,2.7,.25,2.4,2.8,0,2.475,2.8,-.25,2.475,3.525,-.25,2.49375,3.525,0,2.49375,2.9,0,2.475,2.9,-.15,2.475,3.45,-.15,2.5125,3.45,0,2.5125,2.8,0,2.4,2.8,-.15,2.4,3.2,-.15,2.4,3.2,0,2.4,3.525,.25,2.49375,2.8,.25,2.475,3.45,.15,2.5125,2.9,.15,2.475,3.2,.15,2.4,2.8,.15,2.4,0,0,3.15,.8,0,3.15,.8,-.45,3.15,.45,-.8,3.15,0,-.8,3.15,0,0,2.85,.2,0,2.7,.2,-.112,2.7,.112,-.2,2.7,0,-.2,2.7,-.45,-.8,3.15,-.8,-.45,3.15,-.8,0,3.15,-.112,-.2,2.7,-.2,-.112,2.7,-.2,0,2.7,-.8,.45,3.15,-.45,.8,3.15,0,.8,3.15,-.2,.112,2.7,-.112,.2,2.7,0,.2,2.7,.45,.8,3.15,.8,.45,3.15,.112,.2,2.7,.2,.112,2.7,.4,0,2.55,.4,-.224,2.55,.224,-.4,2.55,0,-.4,2.55,1.3,0,2.55,1.3,-.728,2.55,.728,-1.3,2.55,0,-1.3,2.55,1.3,0,2.4,1.3,-.728,2.4,.728,-1.3,2.4,0,-1.3,2.4,-.224,-.4,2.55,-.4,-.224,2.55,-.4,0,2.55,-.728,-1.3,2.55,-1.3,-.728,2.55,-1.3,0,2.55,-.728,-1.3,2.4,-1.3,-.728,2.4,-1.3,0,2.4,-.4,.224,2.55,-.224,.4,2.55,0,.4,2.55,-1.3,.728,2.55,-.728,1.3,2.55,0,1.3,2.55,-1.3,.728,2.4,-.728,1.3,2.4,0,1.3,2.4,.224,.4,2.55,.4,.224,2.55,.728,1.3,2.55,1.3,.728,2.55,.728,1.3,2.4,1.3,.728,2.4,0,0,0,1.425,0,0,1.425,.798,0,.798,1.425,0,0,1.425,0,1.5,0,.075,1.5,.84,.075,.84,1.5,.075,0,1.5,.075,-.798,1.425,0,-1.425,.798,0,-1.425,0,0,-.84,1.5,.075,-1.5,.84,.075,-1.5,0,.075,-1.425,-.798,0,-.798,-1.425,0,0,-1.425,0,-1.5,-.84,.075,-.84,-1.5,.075,0,-1.5,.075,.798,-1.425,0,1.425,-.798,0,.84,-1.5,.075,1.5,-.84,.075];super(),t=Math.max(2,Math.floor(t));let l=1.3,u=3.15*(o?1:l)/2,d=e/u,f=n?(8*t-4)*t:0;f+=r?(16*t-4)*t:0,f+=i?40*t*t:0;let p=new Uint32Array(f*3),m=n?4:0;m+=r?8:0,m+=i?20:0,m*=(t+1)*(t+1);let h=new Float32Array(m*3),g=new Float32Array(m*3),_=new Float32Array(m*2),v=new qt;v.set(-1,3,-3,1,3,-6,3,0,-3,3,0,0,1,0,0,0);let y=[],b=[],x=[],S=[],C=[],w=[],T=[],E=[],D=[],O=new U,k,A,j,M,N=0,P=0,F=new U,I=new qt,ee=new qt,te=new Ht,ne=new Ht,re=new Ht,ie=new Ht,ae=new U,oe=new U,L=v.clone();L.transpose();let se=(e,t,n)=>!(h[e*3]===h[t*3]&&h[e*3+1]===h[t*3+1]&&h[e*3+2]===h[t*3+2]||h[e*3]===h[n*3]&&h[e*3+1]===h[n*3+1]&&h[e*3+2]===h[n*3+2]||h[t*3]===h[n*3]&&h[t*3+1]===h[n*3+1]&&h[t*3+2]===h[n*3+2]);for(let e=0;e<3;e++)w[e]=new qt;let ce=i?0:20,le=n?32:28,ue=t+1,de=0,fe=0,pe=0,me=0,he=0;for(let e=ce;e<le;e++)if(r||e<20||e>=28){for(let t=0;t<3;t++){for(let n=0;n<4;n++)for(let r=0;r<4;r++)y[r*4+n]=c[s[e*16+n*4+r]*3+t],a&&e>=20&&e<28&&t!==2&&(y[r*4+n]*=1.077),!o&&t===2&&(y[r*4+n]*=l);I.set(y[0],y[1],y[2],y[3],y[4],y[5],y[6],y[7],y[8],y[9],y[10],y[11],y[12],y[13],y[14],y[15]),ee.multiplyMatrices(I,v),w[t].multiplyMatrices(L,ee)}for(let e=0;e<=t;e++){let n=e/t;for(let e=0;e<=t;e++){let r=e/t;for(M=4,A=j=1;M--;)b[M]=A,x[M]=j,A*=n,j*=r,M===3?(S[M]=C[M]=0,N=P=1):(S[M]=N*(3-M),C[M]=P*(3-M),N*=n,P*=r);te.fromArray(b),ne.fromArray(x),re.fromArray(S),ie.fromArray(C);for(let e=0;e<3;e++)k=te.clone(),k.applyMatrix4(w[e]),T[e]=k.dot(ne),k=re.clone(),k.applyMatrix4(w[e]),E[e]=k.dot(ne),k=te.clone(),k.applyMatrix4(w[e]),D[e]=k.dot(ie);ae.fromArray(E),oe.fromArray(D),O.crossVectors(oe,ae),O.normalize(),T[0]===0&&T[1]===0?F.set(0,T[2]>u?1:-1,0):F.set(O.x,O.z,-O.y),h[fe++]=d*T[0],h[fe++]=d*(T[2]-u),h[fe++]=-d*T[1],g[pe++]=F.x,g[pe++]=F.y,g[pe++]=F.z,_[me++]=1-r,_[me++]=1-n}}for(let e=0;e<t;e++)for(let n=0;n<t;n++){let t=de*ue*ue+e*ue+n,r=t+1,i=r+ue,a=t+ue;se(t,r,i)&&(p[he++]=t,p[he++]=r,p[he++]=i),se(t,i,a)&&(p[he++]=t,p[he++]=i,p[he++]=a)}de++}this.setIndex(new lr(p,1)),this.setAttribute(`position`,new lr(h,3)),this.setAttribute(`normal`,new lr(g,3)),this.setAttribute(`uv`,new lr(_,2)),this.computeBoundingSphere()}},Lf=(e,t,n)=>new U(e,t,n),Rf=(e,t,n,r=40,i=10)=>X.tube(e,t,n,r,i);function zf(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new Vi(i);return a.colorSpace=qe,new Po({map:a,roughness:.5,...r})}var Bf={sock(){let e=q.sockStripes();e.repeat.set(1,3);let t=new Po({map:e,roughness:.9});return Q([Z(Rf(`sock`,[[0,.35,0],[0,.05,0],[.04,-.1,0],[.2,-.17,0],[.33,-.17,0]],.1,48,16),t),Z(X.sphere(.1,16,12),Y.matte(0xff4d6d,.9),{p:[.33,-.17,0]}),Z(X.torus(.1,.025,8,24),Y.matte(0xffffff,.9),{p:[0,.35,0],r:[Math.PI/2,0,0]}),Z(X.sphere(.05,8,6),Y.matte(7048739,1),{p:[.15,-.1,.08],s:[1,.6,.3]})])},duck(){let e=Y.plastic(0xffd21a,.25),t=Y.plastic(0xff7a00,.3),n=Q([Z(X.sphere(.035,12,8),Y.plastic(328965,.1)),Z(X.sphere(.012,6,4),Y.glow(0xffffff,2),{p:[.01,.012,.03]})]);return Q([Z(X.sphere(.25,28,20),e,{s:[1.25,.85,1]}),Z(X.sphere(.16,24,18),e,{p:[-.2,.25,0]}),Z(X.sphere(.07,14,10),t,{p:[-.35,.23,0],s:[1.3,.45,1]}),Z(X.cone(.08,.16,12),e,{p:[.3,.1,0],r:[0,0,-1.2]}),Z(X.sphere(.12,16,12),e,{p:[.02,.06,.2],s:[1.4,.7,.4]}),Z(X.sphere(.12,16,12),e,{p:[.02,.06,-.2],s:[1.4,.7,.4]}),Q([n],{p:[-.29,.31,.08]}),Q([n.clone()],{p:[-.29,.31,-.08]})],{s:1.15})},dentures(){let e=Y.plastic(0xff8fa3,.2),t=Y.plastic(0xfffbf0,.15),n=new W;for(let[r,i]of[[.06,0],[-.06,Math.PI]]){let a=new W;a.position.y=r,a.rotation.x=i===0?-.2:.2,a.add(Z(X.torus(.25,.06,12,32,Math.PI),e,{r:[Math.PI/2,0,0],s:[1,1,.7]}));for(let e=0;e<10;e++){let n=e/9*Math.PI;a.add(Z(X.rbox(.06,.09,.05,.02,2),e===2?Y.gold():t,{p:[Math.cos(n)*.25,i===0?-.06:.06,Math.sin(n)*.25],r:[0,-n+Math.PI/2,0]}))}n.add(a)}return n.rotation.x=.4,n},remote(){let e=Q([Z(X.rbox(.2,.7,.07,.05,4),Y.plastic(1711136,.4))]);e.add(Z(X.cyl(.035,.035,.02,16),Y.plastic(0xff2020,.3,{emissive:new G(.4,0,0)}),{p:[0,.26,.04],r:[Math.PI/2,0,0]}));let t=[0xd0d0d0,0xd0d0d0,0xd0d0d0,0xff4040,4259648,0xffff40,4227327];for(let n=0;n<12;n++)e.add(Z(X.rbox(.04,.03,.02,.008,2),Y.plastic(n<9?0x9aa0a6:t[n-6],.4),{p:[-.05+n%3*.05,.15-Math.floor(n/3)*.06,.04]}));return e.add(Z(X.cyl(.05,.05,.02,20),Y.plastic(3816770,.4),{p:[0,-.15,.04],r:[Math.PI/2,0,0]})),e.add(Z(X.rbox(.07,.02,.06,.01,2),Y.glow(0xff3030,2),{p:[0,.35,0],cast:!1})),e.rotation.z=.5,e},keys(){let e=Y.metal(0xd4a94a,.25),t=Y.chrome(),n=()=>{let e=new Oa;e.absarc(0,0,.07,0,Math.PI*2);let t=new Da;return t.absarc(0,.02,.02,0,Math.PI*2),e.holes.push(t),e},r=(e,t)=>Q([Z(X.extrude(`keyhead`,n,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),e),Z(X.box(.3,.035,.022),e,{p:[.21,-.01,0]}),...[0,1,2].map(t=>Z(X.box(.03,.03+t%2*.02,.022),e,{p:[.18+t*.07,-.04-t%2*.01,0]}))]);return Q([Z(X.torus(.09,.012,8,28),t,{p:[-.1,.12,0]}),Q([r(e)],{p:[-.05,.05,.02],r:[0,0,-.5]}),Q([r(t)],{p:[-.05,.05,-.02],r:[0,.2,-1.4]}),Z(X.rbox(.16,.24,.05,.04,3),Y.plastic(1382170,.35),{p:[-.2,-.12,0],r:[0,0,.3]}),Z(X.cyl(.025,.025,.01,12),Y.plastic(0x9aa0a6,.4),{p:[-.21,-.08,.03],r:[Math.PI/2,0,0]}),Z(X.cyl(.025,.025,.01,12),Y.plastic(0xff4040,.4),{p:[-.18,-.16,.03],r:[Math.PI/2,0,0]})],{s:1.3})},earbud(){let e=Y.plastic(0xffffff,.12);return Q([Z(X.sphere(.14,24,18),e,{s:[1,1,.85]}),Z(X.capsule(.045,.32,6,14),e,{p:[.02,-.25,-.02],r:[0,0,.12]}),Z(X.sphere(.08,16,12),Y.plastic(0x9aa3ad,.6),{p:[-.1,.04,.06],s:[1,1,.7]}),Z(X.cyl(.03,.03,.01,12),Y.metal(0xb0b6bd,.2),{p:[.04,-.42,-.01],r:[0,0,.12]}),Z(X.circle(.04,16),Y.darkMetal(),{p:[.05,.05,.12],cast:!1})],{s:1.3})},satellite(){let e=Q([Z(X.sphere(.18,32,24),Y.chrome())]);for(let t=0;t<4;t++){let n=t/4*Math.PI*2,r=Lf(Math.cos(n)*.4,-.3,Math.sin(n)*.4).normalize(),i=Z(X.cyl(.008,.004,.7,6),Y.steel(),{});i.position.copy(r.clone().multiplyScalar(.5)),i.quaternion.setFromUnitVectors(Lf(0,1,0),r),e.add(i)}return e.add(Z(X.torus(.18,.012,8,32),Y.gold(),{r:[Math.PI/2,0,0]})),e.add(Z(X.sphere(.03,8,6),Y.glow(0xff4040,3),{p:[0,.19,0],cast:!1})),Q([e],{r:[.3,0,.6]})},glove(){let e=Y.matte(0xeceef1,.7),t=Y.matte(2776023,.6),n=Q([Z(X.rbox(.26,.28,.12,.06,3),e)]);for(let t=0;t<4;t++)n.add(Z(X.capsule(.04,.14+(t===1||t===2?.03:0),4,10),e,{p:[-.09+t*.06,.24,0]}));return n.add(Z(X.capsule(.045,.1,4,10),e,{p:[.16,.05,.02],r:[0,0,-.9]})),n.add(Z(X.cyl(.15,.14,.16,24),e,{p:[0,-.2,0]})),n.add(Z(X.torus(.15,.02,8,24),t,{p:[0,-.13,0],r:[Math.PI/2,0,0]})),n.add(Z(X.circle(.05,16),t,{p:[0,0,.061],cast:!1})),n.rotation.z=-.3,n},toiletseat(){let e=Y.plastic(0xffffff,.15);return Q([Z(X.torus(.26,.06,14,36),e,{r:[Math.PI/2,0,0],s:[1,1.25,1]}),Z(X.custom(`tlid`,()=>{let e=new Ji(.31,.31,.03,36);return e.scale(1,1,1.25),e}),e,{p:[0,.3,-.36],r:[-1.2,0,0]}),Z(X.cyl(.03,.03,.3,12),Y.chrome(),{p:[0,.04,-.36],r:[0,0,Math.PI/2]}),Z(X.box(.62,.02,.05),Y.plastic(0xffd21a,.5),{p:[0,.07,.05]}),Z(X.plane(.2,.08),Y.tex(q.label(`ZERO-G`,`#ffd21a`,`#111`,256,96,`bold 54px Arial Black`),.5),{p:[0,.2,-.33],r:[-1.2+Math.PI,Math.PI,0],cast:!1})],{r:[.5,0,0],s:1.1})},floppy(){let e=zf(256,160,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,256,160),e.fillStyle=`#ff3366`,e.fillRect(0,0,256,24),e.fillStyle=`#222`,e.font=`bold 34px Comic Sans MS, Arial`,e.fillText(`MEMES`,20,80),e.font=`22px Arial`,e.fillText(`DO NOT DELETE`,20,120)});return Q([Z(X.rbox(.6,.62,.05,.02,2),Y.plastic(2052049,.35)),Z(X.box(.3,.2,.056),Y.metal(0xc8ccd2,.2),{p:[.02,.21,0]}),Z(X.box(.07,.12,.06),Y.plastic(2052049,.35),{p:[.08,.21,0]}),Z(X.plane(.44,.28),e,{p:[0,-.12,.027],cast:!1}),Z(X.box(.05,.05,.056),Y.plastic(1118481,.4),{p:[-.24,-.27,0]})],{r:[0,.3,.1]})},golfball(){let e=new go(.22,4),t=e.attributes.position,n=new U,r=[];for(let e=0;e<90;e++){let t=1-e/89*2,n=Math.sqrt(1-t*t),i=e*2.39996;r.push(Lf(Math.cos(i)*n,t,Math.sin(i)*n))}for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e).normalize();let i=0;for(let e of r){let t=n.distanceTo(e);t<.12&&(i=Math.max(i,1-t/.12))}n.multiplyScalar(.22*(1-i*i*.05)),t.setXYZ(e,n.x,n.y,n.z)}return e.computeVertexNormals(),Q([Z(e,Y.plastic(0xfafafa,.25),{p:[0,.12,0]}),Z(X.cyl(.07,.015,.2,16),Y.gold(),{p:[0,-.18,0]}),Z(X.cyl(.075,.075,.015,16),Y.gold(),{p:[0,-.08,0]})],{s:1.4})},flag(){let e=zf(256,160,e=>{e.fillStyle=`#7d4dff`,e.fillRect(0,0,256,160),e.fillStyle=`#ffd21a`,e.beginPath(),e.arc(128,80,46,0,7),e.fill(),e.fillStyle=`#6ef04a`,e.beginPath(),e.ellipse(128,86,28,34,0,0,7),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(118,76,8,0,7),e.arc(138,76,8,0,7),e.fill(),e.fillStyle=`#000`,e.beginPath(),e.arc(119,77,4,0,7),e.arc(139,77,4,0,7),e.fill()},{side:2,roughness:.8}),t=new yo(.5,.32,16,4),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e);n.setZ(e,Math.sin((t+.25)*9)*.03*(t+.25))}return t.computeVertexNormals(),Q([Z(X.cyl(.012,.012,.9,8),Y.steel(),{p:[0,0,0]}),Z(X.sphere(.03,12,8),Y.gold(),{p:[0,.46,0]}),Z(t,e,{p:[.26,.28,0]}),Z(X.rockGeo?X.sphere(.1):X.sphere(.1,12,8),Y.matte(6971996,.9),{p:[0,-.44,0],s:[1.4,.4,1.4]})])},trilobite(){let e=Y.matte(9071178,.75),t=Y.metal(0xaab4bf,.25),n=Q([Z(X.sphere(.2,24,12),e,{p:[0,.22,0],s:[1.3,.6,.35]})]);for(let r=0;r<7;r++){let i=.24-r*.022;n.add(Z(X.capsule(.04,i*1.6,4,10),e,{p:[0,.08-r*.07,.02],r:[0,0,Math.PI/2]})),n.add(Z(X.sphere(.012,6,4),t,{p:[i*.9,.08-r*.07,.05]})),n.add(Z(X.sphere(.012,6,4),t,{p:[-i*.9,.08-r*.07,.05]}))}n.add(Z(X.cone(.05,.12,8),e,{p:[0,-.46,0],r:[Math.PI,0,0]}));for(let e of[-1,1])n.add(Z(X.sphere(.04,12,8),Y.glow(0xff3030,3),{p:[e*.1,.27,.06],cast:!1}));return n.add(Z(X.cyl(.005,.005,.2,4),t,{p:[.06,.4,0],r:[0,0,-.4]})),Q([n],{r:[.2,0,0],s:1.1})},dinoegg(){let e=X.lathe(`egg`,[[0,-.32],[.16,-.27],[.22,-.12],[.22,.05],[.17,.2],[.09,.3],[0,.33]],40),t=zf(256,256,e=>{e.fillStyle=`#e8dcc0`,e.fillRect(0,0,256,256);for(let t=0;t<70;t++)e.fillStyle=`rgba(${90+Math.random()*60},${110+Math.random()*40},70,0.7)`,e.beginPath(),e.ellipse(Math.random()*256,Math.random()*256,4+Math.random()*12,3+Math.random()*8,Math.random()*3,0,7),e.fill()},{roughness:.6}),n=Rf(`eggcrack`,[[-.2,.05,.1],[-.12,.1,.18],[-.05,.02,.21],[.03,.1,.2],[.1,.03,.19],[.18,.09,.12]],.012,30,5);return Q([Z(e,t),Z(n,Y.glow(0xffa030,4),{cast:!1})],{s:1.2})},amber(){let e=new Fo({color:0xffa020,roughness:.05,transparent:!0,opacity:.55,clearcoat:1,emissive:5579264,emissiveIntensity:.6,depthWrite:!1});return Q([Q([Z(X.capsule(.03,.1,4,8),Y.matte(1708554,.6),{r:[0,0,Math.PI/2]}),Z(X.sphere(.03,8,6),Y.matte(1708554,.6),{p:[-.09,0,0]}),Z(X.plane(.12,.05),new Po({color:0xccddff,transparent:!0,opacity:.5,side:2}),{p:[.02,.04,.03],r:[.3,0,.3],cast:!1}),Z(X.plane(.12,.05),new Po({color:0xccddff,transparent:!0,opacity:.5,side:2}),{p:[.02,.04,-.03],r:[-.3,0,.3],cast:!1}),...[0,1,2].map(e=>Z(X.cyl(.004,.004,.1,4),Y.matte(1708554),{p:[-.03+e*.03,-.04,0],r:[0,0,.4]}))]),Z(Cf(.25,3,.12,21,[1.2,.9,.8]),e,{cast:!1})],{s:1.2})},tooth(){let e=Y.plastic(0xf4ecd8,.3);return Q([Z(X.lathe(`fang`,[[0,.45],[.06,.38],[.12,.2],[.15,0],[.14,-.12],[.1,-.2],[0,-.24]],32),e,{r:[0,0,.25]}),Z(X.lathe(`root`,[[0,-.18],[.12,-.2],[.1,-.35],[.05,-.42],[0,-.43]],24),Y.plastic(0xd9c9a8,.5),{p:[.03,-.02,0],r:[0,0,.25]})],{s:1.15})},squidskull(){let e=Y.plastic(0xe9e2cf,.45),t=Q([Z(X.sphere(.25,28,20),e,{p:[0,.12,0],s:[1,1.25,1]})]);for(let e of[-1,1])t.add(Z(X.sphere(.09,16,12),Y.plastic(1182728,.6),{p:[e*.12,.08,.17],s:[1,1.2,.6]}));for(let e of[-1,1])t.add(Z(X.sphere(.025,8,6),Y.glow(4259792,3),{p:[e*.12,.08,.21],cast:!1}));for(let n=0;n<6;n++){let r=n/6*Math.PI*2;t.add(Z(Rf(`tent`+n,[[Math.cos(r)*.15,-.12,Math.sin(r)*.12],[Math.cos(r)*.22,-.28,Math.sin(r)*.17],[Math.cos(r)*.14,-.4,Math.sin(r)*.1],[Math.cos(r)*.2,-.46,Math.sin(r)*.14]],.03,20,6),e))}return t},fern(){let e=Z(Cf(.35,2,.08,31,[1.1,1.2,.3]),Y.matte(0x9a8f80,.9)),t=Y.matte(5194806,.85),n=Q([e]);n.add(Z(Rf(`fernstem`,[[0,-.3,.1],[.03,0,.11],[0,.3,.1]],.012,16,4),t));for(let e=0;e<10;e++)for(let r of[-1,1])n.add(Z(X.sphere(.06-e*.004,8,6),t,{p:[r*(.08-e*.004),-.26+e*.06,.1],r:[0,0,r*.6],s:[1.6,.4,.25]}));return n},raygun(){let e=Y.plastic(0xe3261f,.25),t=Y.chrome(),n=new W;n.add(Z(X.lathe(`raybody`,[[0,-.2],[.1,-.15],[.14,0],[.1,.12],[.05,.2],[.04,.45],[0,.45]],32),e,{r:[0,0,-Math.PI/2]}));for(let e=0;e<3;e++)n.add(Z(X.torus(.05+e*.012,.012,8,20),t,{p:[.25+e*.07,0,0],r:[0,Math.PI/2,0]}));n.add(Z(X.sphere(.04,16,12),Y.glow(4259712,4),{p:[.47,0,0],cast:!1}));for(let e=0;e<3;e++){let r=e/3*Math.PI*2;n.add(Z(X.box(.16,.012,.09),t,{p:[-.12,Math.cos(r)*.12,Math.sin(r)*.12],r:[r,0,0]}))}return n.add(Z(X.capsule(.045,.16,4,10),Y.plastic(2763306,.4),{p:[-.06,-.18,0],r:[0,0,.3]})),n.add(Z(X.torus(.04,.008,6,14,Math.PI),t,{p:[.01,-.12,0],r:[0,0,Math.PI]})),Q([n],{s:1.3})},pocketpet(){let e=zf(64,64,e=>{e.fillStyle=`#9bbc0f`,e.fillRect(0,0,64,64),e.fillStyle=`#0f380f`;for(let[t,n]of[[24,20],[28,20],[32,20],[36,20],[20,24],[40,24],[20,28],[26,28],[34,28],[40,28],[20,32],[40,32],[24,36],[28,38],[32,38],[36,36],[22,40],[38,40]])e.fillRect(t,n,4,4);e.fillText(`HUNGRY`,12,56)},{emissive:new G(.2,.25,.05),roughness:.3}),t=Q([Z(X.lathe(`pet`,[[0,-.3],[.2,-.26],[.26,-.05],[.22,.18],[.12,.3],[0,.32]],40),Y.plastic(0xff7ac8,.2),{s:[1,1,.45]})]);t.add(Z(X.rbox(.2,.18,.02,.02,2),Y.plastic(2236962,.3),{p:[0,.04,.11]})),t.add(Z(X.plane(.16,.14),e,{p:[0,.04,.122],cast:!1}));for(let e=0;e<3;e++)t.add(Z(X.cyl(.025,.025,.02,12),Y.plastic(0xfff07a,.3),{p:[-.06+e*.06,-.14-(e===1?.02:0),.11],r:[Math.PI/2,0,0]}));return t.add(Z(X.torus(.04,.01,6,16),Y.chrome(),{p:[0,.34,0]})),Q([t],{s:1.2})},lavalamp(){let e=new W;e.add(Z(X.lathe(`llbase`,[[0,-.42],[.17,-.42],[.09,-.12],[.1,-.1],[0,-.1]],32),Y.metal(0x9a7cf0,.2))),e.add(Z(X.lathe(`llglass`,[[0,-.1],[.1,-.1],[.13,.1],[.08,.32],[0,.32]],32),Of(),{cast:!1})),e.add(Z(X.lathe(`llfluid`,[[0,-.09],[.09,-.09],[.115,.1],[.07,.3],[0,.3]],32),new Fo({color:0xff7ab0,transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),{cast:!1}));let t=Y.glow(0xff8a20,2.2);for(let n=0;n<4;n++)e.add(Z(X.sphere(.035+n%2*.02,12,10),t,{p:[Math.sin(n)*.03,-.04+n*.08,Math.cos(n)*.02],s:[1,1.3,1],cast:!1}));return e.add(Z(X.cyl(.05,.08,.08,24),Y.metal(0x9a7cf0,.2),{p:[0,.35,0]})),Q([e],{s:1.25})},discoball(){return Q([Z(new go(.28,3),new Po({color:0xffffff,metalness:1,roughness:.05,flatShading:!0,envMapIntensity:3})),Z(X.cyl(.01,.01,.3,6),Y.steel(),{p:[0,.42,0]}),Z(X.cyl(.04,.04,.04,12),Y.steel(),{p:[0,.28,0]})])},hoverboard(){let e=Q([Z(X.rbox(.9,.06,.26,.03,4),Y.plastic(0xff3c9a,.25))]);e.add(Z(X.box(.88,.065,.06),Y.plastic(4259738,.25),{p:[0,0,0]}));for(let t of[-1,1])e.add(Z(X.cyl(.1,.11,.05,24),Y.plastic(2763306,.4),{p:[t*.3,-.05,0]})),e.add(Z(X.cyl(.08,.08,.02,24),Y.glow(4251903,3),{p:[t*.3,-.085,0],cast:!1}));return e.add(Z(X.plane(.3,.1),Y.tex(q.label(`ZOOM`,`#ff3c9a`,`#fff`,256,96,`italic bold 60px Arial Black`),.4),{p:[0,.031,0],r:[-Math.PI/2,0,0],cast:!1})),Q([e],{r:[.6,.3,.2]})},crystalskull(){let e=new Fo({color:0xbfe8ff,roughness:.02,transparent:!0,opacity:.6,clearcoat:1,iridescence:.6,emissive:2117792,emissiveIntensity:.6,depthWrite:!1,envMapIntensity:3}),t=Q([Z(X.sphere(.24,28,20),e,{p:[0,.08,0],s:[.95,1,1.05],cast:!1})]);t.add(Z(X.rbox(.28,.14,.22,.05,3),e,{p:[0,-.14,.05],cast:!1}));for(let e of[-1,1])t.add(Z(X.sphere(.065,14,10),Y.glow(8438015,2.5),{p:[e*.09,.05,.18],cast:!1}));t.add(Z(X.cone(.03,.06,3),Y.glow(8438015,1.5),{p:[0,-.03,.22],r:[Math.PI,0,0],cast:!1}));for(let n=0;n<5;n++)t.add(Z(X.box(.035,.05,.02),e,{p:[-.08+n*.04,-.12,.17],cast:!1}));return Q([t],{s:1.3})},burger(){let e=Y.plastic(0xd98a36,.5),t=new W;t.add(Z(X.hemi(.3,32,12),e,{p:[0,.12,0],s:[1,.7,1]}));for(let e=0;e<14;e++){let n=e*2.4,r=.08+e%4*.05;t.add(Z(X.sphere(.015,6,4),Y.plastic(0xfff3d0,.4),{p:[Math.cos(n)*r,.12+Math.sqrt(Math.max(0,.09-r*r))*.7,Math.sin(n)*r],s:[1.6,.6,1]}))}return t.add(Z(X.cyl(.33,.33,.03,20),Y.plastic(6079034,.6),{p:[0,.1,0],s:[1,1,1]})),t.add(Z(X.box(.48,.02,.48),Y.plastic(0xffc21a,.4),{p:[0,.08,0],r:[0,.6,0]})),t.add(Z(X.cyl(.3,.3,.09,32),Y.matte(5910038,.8),{p:[0,.02,0]})),t.add(Z(X.cyl(.27,.27,.03,24),Y.plastic(0xe3261f,.3),{p:[0,-.04,0]})),t.add(Z(X.cyl(.3,.28,.1,32),e,{p:[0,-.1,0]})),Q([t],{r:[.35,0,0]})},pizza(){let e=Q([Z(X.extrude(`pizza`,()=>{let e=new Oa;return e.moveTo(0,-.35),e.lineTo(.25,.25),e.quadraticCurveTo(0,.33,-.25,.25),e.lineTo(0,-.35),e},{depth:.04,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelSegments:2}),new Po({map:q.pizza(),roughness:.6}))]);e.add(Z(Rf(`crust`,[[-.25,.25,0],[0,.32,0],[.25,.25,0]],.04,20,8),Y.matte(0xc9852f,.7)));for(let t=0;t<4;t++)e.add(Z(X.cyl(.04,.04,.012,16),Y.plastic(0xa8201a,.5),{p:[-.08+t%2*.12,-.05+Math.floor(t/2)*.15,.032],r:[Math.PI/2,0,0]}));for(let t=0;t<3;t++)e.add(Z(X.box(.04,.03,.02),Y.plastic(0xffe14d,.4),{p:[.05-t*.05,.12-t*.12,.035],r:[0,0,t]}));return Q([e],{r:[-.4,.2,0]})},donut(){let e=[0xff4d6d,4243711,0xffe14d,7270474,0xffffff],t=Q([Z(X.torus(.2,.11,20,40),Y.matte(0xd99a4a,.7),{r:[Math.PI/2,0,0]})]);t.add(Z(X.torus(.2,.1,20,40),Y.plastic(0xff8fc8,.25),{p:[0,.03,0],r:[Math.PI/2,0,0],s:[1.03,1.03,.75]}));for(let n=0;n<30;n++){let r=n*.7,i=.15+n%3*.05;t.add(Z(X.capsule(.008,.025,2,4),Y.plastic(e[n%5],.3),{p:[Math.cos(r)*i,.1,Math.sin(r)*i],r:[Math.PI/2,n,0]}))}return Q([t],{r:[.7,0,0]})},bubbletea(){let e=new W;e.add(Z(X.lathe(`btcup`,[[0,-.32],[.17,-.32],[.21,.25],[0,.25]],32),new Fo({color:0xffffff,transparent:!0,opacity:.35,roughness:.05,clearcoat:1,depthWrite:!1}),{cast:!1})),e.add(Z(X.lathe(`bttea`,[[0,-.3],[.16,-.3],[.195,.18],[0,.18]],32),Y.plastic(0xc89a6a,.3)));for(let t=0;t<12;t++)e.add(Z(X.sphere(.035,10,8),Y.plastic(1905164,.15),{p:[Math.cos(t*1.7)*.1,-.27+t%3*.04,Math.sin(t*1.7)*.1]}));return e.add(Z(X.custom(`btlid`,()=>new xo(.21,28,10,0,Math.PI*2,0,Math.PI/2)),new Fo({color:0xffffff,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),{p:[0,.25,0],s:[1,.4,1],cast:!1})),e.add(Z(X.cyl(.025,.025,.6,12),Y.plastic(0xff4d9a,.3),{p:[.05,.25,0],r:[0,0,-.2]})),Q([e],{s:1.15})},taco(){let e=Y.metal(0xffc843,.25),t=new W;t.add(Z(X.custom(`tacoshell`,()=>{let e=new Ji(.22,.22,.12,32,1,!0,Math.PI/2,Math.PI);return e.rotateX(Math.PI/2),e}),e,{s:[1.3,1,1]}));let n=[6079034,0xe3261f,0xffe14d,8010266];for(let e=0;e<16;e++)t.add(Z(X.rbox(.05,.05,.05,.015,1),Y.plastic(n[e%4],.5),{p:[-.22+e%8*.06,.02+Math.floor(e/8)*.04,0],r:[e,e*2,0]}));let r=e.clone();return r.side=2,t.children[0].material=r,Q([t],{r:[.2,.3,Math.PI],s:1.3})},icecream(){let e=Q([Z(X.rbox(.42,.5,.1,.03,3),Y.tex(q.foil(),.3,.9,{color:0xc0d8ff}))]);e.add(Z(X.plane(.3,.12),Y.tex(q.label(`ASTRO`,`#ffffff`,`#2050ff`,256,96,`bold 60px Arial Black`),.4),{p:[0,.14,.052],cast:!1}));let t=[7027230,0xfff3e0,0xff8fa3];for(let n=0;n<3;n++)e.add(Z(X.rbox(.08,.2,.08,.01,2),Y.matte(t[n],.9),{p:[-.08+n*.08,.32,0]}));return Q([e],{r:[0,.3,.15]})},goldtoilet(){let e=Y.gold(),t=new W;return t.add(Z(X.lathe(`tbowl`,[[0,-.3],[.14,-.3],[.12,-.15],[.22,0],[.24,.05],[0,.05]],32),e,{s:[1,1,1.3]})),t.add(Z(X.torus(.2,.04,10,28),e,{p:[0,.07,0],r:[Math.PI/2,0,0],s:[1,1.3,1]})),t.add(Z(X.rbox(.42,.36,.14,.04,3),e,{p:[0,.22,-.3]})),t.add(Z(X.cyl(.02,.02,.1,8),Y.chrome(),{p:[.18,.34,-.22],r:[0,0,Math.PI/2]})),t.add(Z(X.octa(.04),Y.gem(0xff2350,.3),{p:[0,.3,-.22]})),Q([t],{r:[.3,-.4,0],s:1.1})},crown(){let e=Y.gold(),t=Q([Z(X.cyl(.25,.22,.16,40,!0),e)]);t.children[0].material=e.clone(),t.children[0].material.side=2;for(let n=0;n<8;n++){let r=n/8*Math.PI*2;t.add(Z(X.cone(.06,.18,4),e,{p:[Math.cos(r)*.24,.16,Math.sin(r)*.24]})),t.add(Z(X.sphere(.022,8,6),e,{p:[Math.cos(r)*.24,.26,Math.sin(r)*.24]}))}let n=[0xff2350,3107839,2678906];for(let e=0;e<6;e++){let r=e/6*Math.PI*2;t.add(Z(X.octa(.035),Y.gem(n[e%3],.3),{p:[Math.cos(r)*.245,0,Math.sin(r)*.245],s:[1,1,.6]}))}return t.add(Z(X.sphere(.09,24,16),Y.matte(0xb9a89a,.85),{p:[0,.32,0]})),t.add(Z(X.circle(.03,16),Y.matte(0xf0e6dc,.8),{p:[.03,.34,.088],cast:!1})),Q([t],{r:[.35,0,0],s:1.2})},teapot(){let e=zf(256,256,e=>{e.fillStyle=`#f8f8f4`,e.fillRect(0,0,256,256),e.strokeStyle=`#2a50c8`,e.lineWidth=4;for(let t=0;t<8;t++)e.beginPath(),e.arc(32+t%4*64,64+Math.floor(t/4)*128,22,0,7),e.stroke(),e.beginPath(),e.moveTo(32+t%4*64-10,64+Math.floor(t/4)*128),e.lineTo(32+t%4*64+10,64+Math.floor(t/4)*128),e.stroke()},{roughness:.15,metalness:0});return Q([Z(X.custom(`teapot`,()=>new If(.2,8)),e),Z(X.torus(.42,.006,6,64),Y.glow(0x9fd8ff,2.5),{r:[1.2,.3,0],cast:!1}),Z(X.sphere(.03,8,6),Y.glow(0xffffff,3),{p:[.42,0,0],cast:!1})])},trophy(){let e=Y.gold(),t=new W;t.add(Z(X.lathe(`tcup`,[[0,0],[.08,.02],[.2,.15],[.22,.35],[.2,.36],[.06,.15],[0,.14]],32),e));for(let n of[-1,1])t.add(Z(X.torus(.08,.018,8,20,Math.PI*1.2),e,{p:[n*.22,.24,0],r:[0,0,n>0?-1.3:Math.PI+1.3]}));t.add(Z(X.cyl(.03,.05,.12,16),e,{p:[0,-.05,0]})),t.add(Z(X.rbox(.3,.12,.2,.02,2),Y.plastic(2759184,.3),{p:[0,-.16,0]})),t.add(Z(X.plane(.2,.06),Y.tex(q.label(`#1 JELLY`,`#d4a94a`,`#2a1a10`,256,80,`bold 44px Arial Black`),.3,.6),{p:[0,-.16,.101],cast:!1}));let n=Z(X.lathe(`minijelly`,[[0,0],[.06,.01],[.07,.05],[.05,.1],[0,.12]],16),e,{p:[0,.36,0]});return t.add(n),Q([t],{s:1.2})},mixtape(){let e=Q([Z(X.rbox(.6,.38,.07,.025,2),Y.plastic(2763312,.3))]);e.add(Z(X.plane(.52,.28),new Po({map:q.cassette(),roughness:.6}),{p:[0,.02,.036],cast:!1})),e.add(Z(X.rbox(.28,.09,.02,.02,2),Y.glass(0xffffff,.35),{p:[0,-.01,.04],cast:!1}));for(let t of[-1,1])e.add(Z(X.cyl(.035,.035,.02,16),Y.plastic(0xfafafa,.3),{p:[t*.09,-.01,.038],r:[Math.PI/2,0,0]})),e.add(Z(X.cyl(.05,.05,.01,20),Y.plastic(3811872,.6),{p:[t*.09,-.01,.03],r:[Math.PI/2,0,0]}));for(let[t,n]of[[-.27,.16],[.27,.16],[-.27,-.16],[.27,-.16]])e.add(Z(X.cyl(.012,.012,.01,8),Y.chrome(),{p:[t,n,.036],r:[Math.PI/2,0,0]}));return Q([e],{r:[0,.25,.1]})},spoon(){let e=[];for(let t=0;t<=40;t++){let n=t/40;e.push([n*.6-.45,Math.sin(n*Math.PI*6)*.015,Math.cos(n*Math.PI*6)*.015])}let t=new Fo({color:0xffffff,metalness:1,roughness:.05,iridescence:1,iridescenceIOR:2.2,iridescenceThicknessMinimum:100,iridescenceThicknessMaximum:800,envMapIntensity:2.5,side:2});return Q([Z(Rf(`infspoon`,e,.025,80,8),Y.metal(0xd8dde6,.1)),Z(X.custom(`infbowl`,()=>new xo(.13,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2)),t,{p:[.25,0,0],s:[1.5,.35,1]}),Z(X.torus(.035,.008,6,20),Y.glow(0xff80ff,3),{p:[-.47,0,0],r:[0,Math.PI/2,0],cast:!1}),Z(X.sphere(.02,8,6),Y.glow(8454143,3),{p:[.25,.05,0],cast:!1})],{r:[0,0,.5],s:1.3})}};function Vf(e){let t=Bf[e],n=t?t():Q([Z(X.sphere(.2),Y.gold())]);n.traverse(e=>{e.isMesh&&e.material&&e.material.transparent&&(e.castShadow=!1)});let r=new W;return r.add(n),r}function Hf(){let e=new W,t={uTime:ff.time,uDamage:{value:0},uFlash:{value:0}},n=new Mo({uniforms:t,vertexShader:`varying vec3 vN; varying vec3 vP; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vP = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uTime; uniform float uDamage; uniform float uFlash; varying vec3 vN; varying vec3 vP; varying vec3 vV;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
      float vn(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      void main(){
        vec3 n = normalize(vN); vec3 v = normalize(vV);
        float fr = pow(1.0 - max(dot(n, v), 0.0), 2.0);
        vec3 p = vP * 3.0;
        float sw = vn(p + vec3(uTime * 0.6, -uTime * 0.4, uTime * 0.3)) * 0.6 + vn(p * 2.3 - uTime * 0.5) * 0.4;
        vec3 hot = mix(vec3(0.2, 0.9, 1.0), vec3(1.0, 0.35, 0.9), sw);
        hot = mix(hot, vec3(1.0, 0.25, 0.1), uDamage * 0.85);
        float cracks = smoothstep(0.47, 0.5, vn(vP * 7.0)) * smoothstep(0.53, 0.5, vn(vP * 7.0));
        vec3 col = hot * (0.32 + sw * 0.55) + vec3(1.0, 0.9, 0.6) * cracks * uDamage * 3.5 + hot * fr * 1.1;
        col *= 1.0 + 0.2 * sin(uTime * (4.0 + uDamage * 18.0));
        col += hot * uFlash * (0.25 + fr * 1.4);
        gl_FragColor = vec4(col, 1.0);
      }`}),r=Z(X.ico(.85,5),n,{cast:!1});e.add(r);let i=new W,a=Y.metal(3817544,.3);for(let e=0;e<3;e++)i.add(Z(X.torus(1.08,.06,12,48),a,{r:[e*Math.PI/3,e*.5,0]}));let o=Y.glow(6289151,1.5);for(let e=0;e<3;e++)i.add(Z(X.torus(1.08,.015,6,48),o,{r:[e*Math.PI/3,e*.5,0],s:1.001,cast:!1}));let s=new W,c=Y.gem(8385535,.6);for(let e=0;e<14;e++){let t=Z(Tf(.09,.55,6),c,{}),n=new U(Math.cos(e*2.4)*Math.sin(e*1.3+1),Math.sin(e*2.4)*Math.sin(e*1.3+1),Math.cos(e*1.3+1)).normalize();t.position.copy(n).multiplyScalar(.7),t.quaternion.setFromUnitVectors(new U(0,1,0),n),s.add(t)}e.add(i,s);let l=new Ss(6746367,2.2,7,2);l.position.z=.6,e.add(l);let u=new Yr(new Fr({map:q.glow(),color:new G(.12,.42,.65),blending:2,depthWrite:!1,transparent:!0}));return u.scale.setScalar(2.8),e.add(u),{group:e,uniforms:t,cage:i,spikes:s,light:l,halo:u,orb:r}}function Uf(e=1){let t=new W,n=Y.tex(q.wood(),.65,0,{color:e===3?9071242:0xffffff}),r=e===1?Y.metal(9212827,.35):e===2?Y.gold():Y.metal(0xe8eef5,.06);t.add(Z(X.rbox(.9,.45,.55,.04,3),n,{p:[0,.22,0]}));let i=new W;i.position.set(0,.45,-.27),i.add(Z(X.custom(`chestlid`,()=>{let e=new Ji(.28,.28,.9,24,1,!1,0,Math.PI);return e.rotateZ(Math.PI/2),e.rotateX(-Math.PI/2),e}),n,{p:[0,0,.27]}));for(let e of[-.38,0,.38])i.add(Z(X.custom(`lidband`,()=>{let e=new So(.285,.025,6,20,Math.PI);return e.rotateY(Math.PI/2),e}),r,{p:[e,0,.27]}));t.add(i);for(let e of[-.38,0,.38])t.add(Z(X.box(.06,.46,.57),r,{p:[e,.22,0]}));t.add(Z(X.rbox(.14,.16,.06,.02,2),r,{p:[0,.4,.29]})),t.add(Z(X.torus(.04,.012,6,16,Math.PI),r,{p:[0,.33,.31],r:[0,0,Math.PI]}));for(let e=0;e<7;e++)t.add(Z(X.cyl(.05,.05,.015,16),Y.gold(),{p:[-.3+e*.1,.47,.05+e%2*.08],r:[e%3*.3,0,.2*e]}));return t.add(Z(X.octa(.06),Y.gem(0xff2350,.3),{p:[.15,.5,0]})),{group:t,lid:i}}function Wf(){let e=new W,t=Y.tex(q.wood(),.7,0,{color:0xd19a6a});e.add(Z(X.rbox(.7,.55,.55,.03,2),t,{p:[0,.27,0]}));for(let t of[.05,.5])e.add(Z(X.box(.72,.06,.57),Y.tex(q.wood(),.7,0,{color:0x9a6a40}),{p:[0,t,0]}));e.add(Z(X.plane(.5,.25),Y.tex(q.label(`TNT`,`#c4161c`,`#fff3d0`),.6),{p:[0,.28,.281],cast:!1})),e.add(Z(X.plane(.5,.25),Y.tex(q.label(`TNT`,`#c4161c`,`#fff3d0`),.6),{p:[0,.28,-.281],r:[0,Math.PI,0],cast:!1}));let n=Y.plastic(0xd8261e,.45);for(let t=0;t<4;t++)e.add(Z(X.cyl(.055,.055,.38,14),n,{p:[-.18+t*.12,.62,t%2*.05]})),e.add(Z(X.tube(`fuse`+t,[[0,0,0],[.02,.06,0],[-.01,.12,.02]],.007,8,4),Y.matte(2236962,.9),{p:[-.18+t*.12,.81,t%2*.05]}));let r=Z(X.sphere(.04,8,6),Y.glow(0xffd080,4),{p:[-.18,.95,.02],cast:!1});return r.visible=!1,e.add(r),{group:e,spark:r}}function Gf(){let e=new W,t=new Fo({color:8257354,roughness:.05,transparent:!0,opacity:.55,emissive:2817850,emissiveIntensity:.9,clearcoat:1,depthWrite:!1});for(let n=0;n<6;n++)e.add(Z(X.sphere(.12+n%3*.07,20,16),t,{p:[Math.cos(n*1.7)*.22,.25+Math.sin(n*2.3)*.18,Math.sin(n*1.7)*.12],cast:!1}));e.add(Z(X.sphere(.3,24,18),t,{p:[0,.25,0],cast:!1}));let n=new Yr(new Fr({map:q.glow(),color:new G(.4,1.6,.3),blending:2,depthWrite:!1,transparent:!0,opacity:.6}));return n.scale.setScalar(1.6),n.position.set(0,.25,.3),e.add(n),{group:e,halo:n}}function Kf(){let e=new W,t=Y.plastic(0xe3261f,.35);return e.add(Z(X.rbox(.42,.56,.2,.05,3),t,{p:[0,.28,0]})),e.add(Z(X.rbox(.2,.08,.1,.03,2),t,{p:[-.08,.6,0]})),e.add(Z(X.cyl(.04,.05,.12,12),Y.plastic(0xffd21a,.3),{p:[.13,.6,0],r:[0,0,-.5]})),e.add(Z(X.box(.3,.02,.21),Y.plastic(0xa01510,.4),{p:[0,.18,0]})),e.add(Z(X.box(.3,.02,.21),Y.plastic(0xa01510,.4),{p:[0,.38,0]})),e.add(Z(X.plane(.24,.12),Y.tex(q.label(`FUEL`,`#ffd21a`,`#151515`,256,128,`bold 64px Arial Black`),.5),{p:[0,.29,.106],cast:!1})),{group:e}}function qf(){let e=new W,t=Y.gem(5818623,.7),n=Z(Tf(.12,.7,6),t,{p:[0,.05,0]});e.add(n);for(let n=0;n<5;n++){let r=Z(Tf(.06,.35+n*.03,6),t,{p:[Math.cos(n*1.3)*.12,.02,Math.sin(n*1.3)*.08],r:[Math.sin(n)*.5,0,Math.cos(n*1.3)*.6]});e.add(r)}return e.add(Z(X.torus(.2,.012,6,32),Y.glow(0x9fe8ff,3),{p:[0,.4,0],cast:!1})),{group:e}}function Jf(){let e=new W,t=Y.tex(q.question(),.35,.1,{emissive:new G(.25,.12,0),emissiveMap:q.question()});return e.add(Z(X.rbox(.55,.55,.55,.07,4),t,{p:[0,.3,0]})),e.add(Z(X.torus(.42,.02,6,32),Y.glow(0xffc040,2.5),{p:[0,.3,0],cast:!1})),{group:e}}function Yf(e=3){let t=new W,n=Y.plastic(0xd8261e,.45);for(let r=0;r<e;r++)t.add(Z(X.cyl(.06,.06,.42,14),n,{p:[(r-(e-1)/2)*.125,.21,0]})),t.add(Z(X.cyl(.062,.062,.05,14),Y.plastic(0xf3e6c8,.6),{p:[(r-(e-1)/2)*.125,.3,0]}));return t.add(Z(X.torus(.21,.015,6,24),Y.matte(3811866,.9),{p:[0,.2,0],r:[Math.PI/2,0,0],s:[1,.45,1]})),t.add(Z(X.tube(`dynfuse`,[[0,.42,0],[.04,.5,0],[0,.56,.02]],.008,8,4),Y.matte(2236962,.9))),{group:t}}function Xf(){let e=new W;e.add(Z(X.cyl(.08,.08,.42,16),Y.plastic(0xd8261e,.4),{r:[0,0,Math.PI/2]}));for(let t of[-1,1])e.add(Z(X.cyl(.082,.082,.04,16),Y.plastic(0xf3e6c8,.6),{p:[t*.17,0,0],r:[0,0,Math.PI/2]}));e.add(Z(X.plane(.18,.1),Y.tex(q.label(`BOOM`,`#d8261e`,`#fff3d0`,256,128,`bold 64px Arial Black`),.5),{p:[0,0,.081],cast:!1})),e.add(Z(X.tube(`bfuse`,[[.21,0,0],[.27,.04,0],[.3,.09,.01]],.01,8,4),Y.matte(2236962,.9)));let t=Z(X.sphere(.05,8,6),Y.glow(0xffc060,5),{p:[.3,.1,.01],cast:!1});return e.add(t),{group:e,spark:t}}function Zf(){let e=new W,t=Y.plastic(0xc9ced6,.32),n=Y.plastic(0xff7a1a,.35);e.add(Z(X.lathe(`pod`,[[0,0],[.55,.05],[.7,.35],[.66,1.1],[.45,1.6],[.2,1.85],[0,1.9]],40),t)),e.add(Z(X.torus(.69,.05,10,40),n,{p:[0,.35,0],r:[Math.PI/2,0,0]})),e.add(Z(X.torus(.6,.04,10,40),n,{p:[0,1.3,0],r:[Math.PI/2,0,0]})),e.add(Z(X.sphere(.3,24,16),Y.glass(0x9fd8ff,.5),{p:[0,.95,.5],s:[1,1,.5],cast:!1})),e.add(Z(X.torus(.3,.035,8,28),Y.chrome(),{p:[0,.95,.56]}));for(let t=0;t<4;t++){let n=t/4*Math.PI*2+Math.PI/4,r=new W;r.position.set(Math.cos(n)*.55,.25,Math.sin(n)*.55),r.rotation.y=-n,r.add(Z(X.cyl(.03,.03,.5,8),Y.darkMetal(),{p:[.15,-.15,0],r:[0,0,.9]})),r.add(Z(X.cyl(.1,.12,.04,12),Y.darkMetal(),{p:[.33,-.33,0]})),e.add(r)}let r=Z(X.cyl(.25,.35,.18,20,!0),Y.darkMetal(),{p:[0,-.05,0]});e.add(r);let i=kf(new G(1,.5,.15),!0);i.uniforms.uPower.value=1;let a=new W;a.position.set(0,-.08,0),a.add(Z(X.cone(.3,1.8,24,1,!0),i,{p:[0,-.9,0],r:[Math.PI,0,0],cast:!1})),a.add(Z(X.cone(.17,1,20,1,!0),i,{p:[0,-.5,0],r:[Math.PI,0,0],cast:!1})),e.add(a),e.add(Z(X.plane(.5,.18),Y.tex(q.label(`JDF-01`,`#f2f4f7`,`#ff7a1a`,256,96,`bold 60px Arial Black`),.4),{p:[0,.62,.66],r:[-.1,0,0],cast:!1}));let o=Z(X.sphere(.06,10,8),Y.glow(0xff3030,4),{p:[0,1.92,0],cast:!1});return e.add(o),{group:e,flame:a,beacon:o}}function Qf(){let e=new W,t=Y.plastic(2852095,.35);e.add(Z(X.rbox(.8,.7,.6,.08,4),t,{p:[0,.35,0]})),e.add(Z(X.box(.82,.08,.62),Y.tex(q.stripes(),.5),{p:[0,.12,0]})),e.add(Z(X.plane(.5,.2),Y.tex(q.label(`SUPPLY`,`#ffffff`,`#2b84ff`,256,96,`bold 56px Arial Black`),.4),{p:[0,.45,.305],cast:!1})),e.add(Z(X.cyl(.02,.02,.5,8),Y.steel(),{p:[.3,.95,0]}));let n=Z(X.sphere(.06,10,8),Y.glow(4259712,5),{p:[.3,1.22,0],cast:!1});e.add(n);let r=Z(X.custom(`chute`,()=>new xo(.9,24,10,0,Math.PI*2,0,Math.PI*.4)),Y.plastic(0xff7a1a,.6),{p:[0,2.2,0],cast:!1});r.material=r.material.clone(),r.material.side=2;let i=new W;for(let e=0;e<4;e++){let t=e*Math.PI/2+Math.PI/4;i.add(Z(X.tube(`chl`+e,[[Math.cos(t)*.35,.7,Math.sin(t)*.25],[Math.cos(t)*.75,1.7,Math.sin(t)*.75]],.006,4,3),Y.matte(0xffffff,.8),{cast:!1}))}let a=new W;return a.add(r,i),e.add(a),{group:e,beacon:n,chute:a}}function $f(){let e=new W,t=Z(X.rbox(.6,.5,.5,.04,2),Y.tex(q.foil(),.35,.9),{});e.add(t);for(let t of[-1,1]){e.add(Z(X.cyl(.02,.02,.35,8),Y.steel(),{p:[t*.45,0,0],r:[0,0,Math.PI/2]}));let n=Z(X.box(.9,.02,.45),Y.tex(q.solar(),.25,.4),{p:[t*1.05,0,0]});e.add(n),e.add(Z(X.box(.92,.03,.03),Y.steel(),{p:[t*1.05,0,.23]})),e.add(Z(X.box(.92,.03,.03),Y.steel(),{p:[t*1.05,0,-.23]}))}let n=Z(X.custom(`dish`,()=>new xo(.28,24,8,0,Math.PI*2,0,Math.PI*.35)),Y.white(),{p:[0,.5,0],r:[Math.PI,0,0]});n.material=n.material.clone(),n.material.side=2,e.add(n,Z(X.cyl(.015,.015,.3,6),Y.steel(),{p:[0,.38,0]}));let r=new W;r.position.set(0,-.3,0),r.add(Z(X.sphere(.13,16,12),Y.darkMetal())),r.add(Z(X.cyl(.04,.05,.4,12),Y.darkMetal(),{p:[0,-.22,0]}));let i=Z(X.sphere(.04,8,6),Y.glow(0xff3050,4),{p:[0,-.43,0],cast:!1});r.add(i),e.add(r);let a=Z(X.sphere(.03,8,6),Y.glow(4259712,4),{p:[.25,.27,.2],cast:!1});return e.add(a),{group:e,cannon:r,muzzle:i,blink:a}}function ep(){let e=new W,t=Y.plastic(0xffb21a,.3);e.add(Z(X.custom(`droneBase`,()=>new xo(.3,28,14,0,Math.PI*2,Math.PI/2,Math.PI/2)),t,{p:[0,0,0]})),e.add(Z(X.torus(.3,.035,8,32),Y.darkMetal(),{r:[Math.PI/2,0,0]}));let n=new Af({color:0xff6fb0,eyeColor:9055202,accessory:`buddy`});n.root.scale.setScalar(.38),n.root.position.set(0,-.02,0),e.add(n.root),e.add(Z(X.custom(`droneDome`,()=>new xo(.3,28,14,0,Math.PI*2,0,Math.PI/2)),Y.glass(0xcfefff,.22),{cast:!1}));let r=[];for(let t of[-1,1]){let n=Z(X.cyl(.02,.02,.3,8),Y.darkMetal(),{p:[t*.4,-.02,0],r:[0,0,Math.PI/2]}),i=new W;i.position.set(t*.55,.02,0),i.add(Z(X.cyl(.04,.04,.05,10),Y.darkMetal()));let a=new W;for(let e=0;e<3;e++)a.add(Z(X.box(.3,.008,.05),Y.plastic(2236962,.4),{r:[0,e/3*Math.PI*2,0],p:[0,.03,0]}));i.add(a),r.push(a),e.add(n,i)}let i=Z(X.cyl(.03,.04,.12,10),Y.darkMetal(),{p:[0,-.3,0]}),a=Z(X.sphere(.03,8,6),Y.glow(4251903,4),{p:[0,-.37,0],cast:!1});return e.add(i,a),{group:e,rotors:r,pilot:n,lens:a}}function tp(e=1){let t=new W,n=Z(Cf(.35,2,.3,e),new Po({color:3811874,roughness:.8,emissive:0xff4a10,emissiveIntensity:.35,flatShading:!0}));t.add(n);let r=new Yr(new Fr({map:q.glow(),color:new G(3,1.2,.3),blending:2,depthWrite:!1,transparent:!0}));return r.scale.setScalar(1.6),t.add(r),{group:t,rock:n}}function np(){let e=new W;e.add(Z(Cf(.3,2,.25,9),Y.metal(0xffd24a,.15,{emissive:new G(.5,.35,.05)})));let t=new Yr(new Fr({map:q.star4(),color:new G(3,2.4,.8),blending:2,depthWrite:!1,transparent:!0}));return t.scale.setScalar(2.4),e.add(t),{group:e,glow:t}}function rp(){let e=new W,t=[],n=new Fo({color:0xfff4e6,roughness:.2,clearcoat:1,emissive:2232576,emissiveIntensity:.3});for(let r of[-1,1]){let i=new W;i.position.set(r*2.1,0,0),i.add(Z(X.sphere(1,32,24),n));let a=new W;a.add(Z(X.sphere(.48,24,18),Y.plastic(0xff3c1a,.2,{emissive:new G(.6,.1,0)}),{p:[0,0,.72],s:[1,1,.45]})),a.add(Z(X.sphere(.24,16,12),Y.plastic(328965,.1),{p:[0,0,.9],s:[1,1,.35]})),a.add(Z(X.sphere(.08,8,6),Y.glow(0xffffff,3),{p:[.15,.18,.96],cast:!1})),i.add(a);let o=Z(Cf(.6,1,.2,4+r,[1.8,.45,.7]),new Po({color:4866620,roughness:.95,flatShading:!0}),{p:[0,1.05,.35],r:[0,0,r*-.35]});i.add(o);let s=Z(X.hemi(1.03,28,10),new Po({color:6050636,roughness:.9}),{r:[-1.2,0,0]});i.add(s),e.add(i),t.push({g:i,look:a,brow:o,lid:s,side:r})}let r=new W;r.position.set(0,-2.1,.2),r.add(Z(X.sphere(1.3,28,16),Y.plastic(1705221,.6),{s:[1.4,.38,.4]}));for(let e=0;e<6;e++)r.add(Z(X.rbox(.32,.32,.2,.06,2),Y.plastic(0xf2ead8,.4),{p:[-1.1+e*.44,.3,.32],r:[0,0,e%2?.1:-.1]}));return e.add(r),{group:e,eyes:t,mouth:r}}var ip=t({ARTIFACTS:()=>gp,ARTIFACT_SETS:()=>hp,AST_NICKNAMES:()=>yp,AST_TYPES:()=>vp,BARKS:()=>Cp,BOSS_NAMES:()=>bp,HEADLINES_LOSE:()=>Tp,HEADLINES_WIN:()=>wp,LINES:()=>Sp,MAT:()=>op,MATS:()=>ap,ORE:()=>cp,ORES:()=>sp,ORE_TABLE:()=>lp,RARITY:()=>_p,SPEAKERS:()=>xp,TIPS:()=>Ep,TOOLS:()=>up,TOOL_LEVEL_MAX:()=>5,UPGRADES:()=>pp,toolStats:()=>fp,toolUpgradeCost:()=>dp,upgradeCost:()=>mp}),ap=[null,{key:`regolith`,name:`Regolith`,tier:1,hard:1,color:9076594,rough:.97,metal:0,glow:0,spark:0xd8c8b0},{key:`stone`,name:`Stone`,tier:2,hard:2.2,color:7301734,rough:.9,metal:0,glow:0,spark:0xc9c0b6},{key:`basalt`,name:`Basalt`,tier:3,hard:4.4,color:3948359,rough:.82,metal:.05,glow:0,spark:0xaeb6c9},{key:`ironstone`,name:`Ironstone`,tier:4,hard:8,color:7028522,rough:.55,metal:.55,glow:0,spark:0xffb070},{key:`obsidian`,name:`Obsidian`,tier:5,hard:14,color:1446684,rough:.12,metal:.1,glow:0,spark:0xc6a8ff},{key:`crystal`,name:`Crystal Mantle`,tier:6,hard:24,color:6965936,rough:.18,metal:0,glow:.35,spark:0xd9b8ff},{key:`neutronium`,name:`Neutronium`,tier:7,hard:40,color:2781062,rough:.3,metal:.85,glow:.3,spark:9434879},{key:`ice`,name:`Comet Ice`,tier:2,hard:1.8,color:0xa9d4ee,rough:.12,metal:0,glow:.04,spark:0xe8f8ff},{key:`magma`,name:`Magma Rock`,tier:4,hard:6.5,color:4858904,rough:.7,metal:.1,glow:.55,spark:0xffa040},{key:`scrap`,name:`Space Scrap`,tier:3,hard:4,color:8226704,rough:.35,metal:.9,glow:0,spark:0xfff0b0},{key:`goldstone`,name:`Goldstone`,tier:3,hard:3.6,color:9400376,rough:.45,metal:.6,glow:.05,spark:0xffe08a}],op=Object.fromEntries(ap.map((e,t)=>[e?e.key:`_`,t])),sp=[null,{key:`copper`,name:`Copper`,value:4,color:0xd9824e,kind:`nugget`,metal:1,rough:.32,emissive:0},{key:`iron`,name:`Iron`,value:6,color:0x9aa0a8,kind:`nugget`,metal:1,rough:.42,emissive:0},{key:`silver`,name:`Silver`,value:12,color:0xe6ebf2,kind:`nugget`,metal:1,rough:.16,emissive:0},{key:`gold`,name:`Gold`,value:25,color:0xffc843,kind:`nugget`,metal:1,rough:.12,emissive:.04},{key:`cheese`,name:`Space Cheese`,value:40,color:0xffd24a,kind:`cheese`,metal:0,rough:.55,emissive:.05},{key:`platinum`,name:`Platinum`,value:55,color:0xdfe6ee,kind:`crystalnugget`,metal:1,rough:.08,emissive:.02},{key:`emerald`,name:`Emerald`,value:90,color:2678906,kind:`hexgem`,metal:0,rough:.05,emissive:.18},{key:`ruby`,name:`Ruby`,value:150,color:0xff2350,kind:`gem`,metal:0,rough:.05,emissive:.2},{key:`sapphire`,name:`Sapphire`,value:240,color:3107839,kind:`gem`,metal:0,rough:.05,emissive:.2},{key:`diamond`,name:`Diamond`,value:400,color:0xeaffff,kind:`diamond`,metal:0,rough:0,emissive:.25},{key:`opal`,name:`Star Opal`,value:700,color:0xffb8f0,kind:`opal`,metal:0,rough:.1,emissive:.25},{key:`unob`,name:`Unobtainium`,value:1300,color:0xb84dff,kind:`unob`,metal:.2,rough:.1,emissive:1.2}],cp=Object.fromEntries(sp.map((e,t)=>[e?e.key:`_`,t])),lp={1:[[`copper`,10],[`iron`,6],[`silver`,2],[`gold`,.6]],2:[[`copper`,6],[`iron`,8],[`silver`,5],[`gold`,2],[`cheese`,.6]],3:[[`iron`,4],[`silver`,6],[`gold`,5],[`cheese`,1.2],[`platinum`,1.5],[`emerald`,.6]],4:[[`silver`,3],[`gold`,6],[`platinum`,4],[`emerald`,2],[`ruby`,.8],[`cheese`,1]],5:[[`gold`,3],[`platinum`,5],[`emerald`,4],[`ruby`,3],[`sapphire`,1.2],[`opal`,.2]],6:[[`platinum`,3],[`emerald`,3],[`ruby`,4],[`sapphire`,4],[`diamond`,1.5],[`opal`,.6],[`unob`,.1]],7:[[`ruby`,2],[`sapphire`,4],[`diamond`,4],[`opal`,2],[`unob`,.6]]},up=[{key:`shovel`,name:`Trusty Shovel`,tier:1,dps:2.6,radius:.78,range:2.3,style:`swing`,rate:3.2,price:0,desc:`Smells like garden. Gets the job done. Eventually.`},{key:`pickaxe`,name:`Pickaxe 3000`,tier:2,dps:4.6,radius:.85,range:2.5,style:`swing`,rate:3.6,price:150,desc:`The "3000" is purely for marketing.`},{key:`jackhammer`,name:`Jackhammer Jr.`,tier:3,dps:8.5,radius:.92,range:2.5,style:`jitter`,rate:18,price:900,desc:`Shakes rocks. Shakes you. Shakes your soul.`},{key:`drill`,name:`Twistomatic Drill`,tier:4,dps:15,radius:1.05,range:2.9,style:`spin`,rate:0,price:4e3,desc:`Lefty loosey, righty DESTROY-ey.`},{key:`laser`,name:`Laser Drill MK-II`,tier:5,dps:26,radius:.95,range:6.5,style:`beam`,rate:0,price:15e3,desc:`Do not look into laser with remaining eye.`},{key:`plasma`,name:`Plasma Sprayer`,tier:6,dps:44,radius:1.55,range:5.2,style:`plasma`,rate:0,price:5e4,desc:`Like a garden hose, but the water is a star.`},{key:`singularity`,name:`Singularity Spoon`,tier:7,dps:80,radius:2.1,range:5.8,style:`blackhole`,rate:0,price:16e4,desc:`Contains one (1) tiny black hole. Do not lick.`},{key:`spatula`,name:`Big Bang Spatula`,tier:8,dps:160,radius:2.8,range:7,style:`cosmic`,rate:0,price:5e5,desc:`Flips pancakes. Flips universes. Same thing really.`}];function dp(e,t){let n=Math.max(40,up[e].price*.3);return Math.round(n*1.85**t)}function fp(e,t){let n=up[e];return{...n,dps:n.dps*(1+.28*t),radius:n.radius*(1+.06*t),range:n.range*(1+.04*t)}}var pp={speed:{name:`Jelly Legs`,icon:`🦵`,max:5,base:60,growth:1.9,cat:`gear`,desc:`Walk faster. Wobble harder.`,fx:e=>`Walk speed +${e*10}%`},fuel:{name:`Jetpack Tank`,icon:`⛽`,max:8,base:50,growth:1.75,cat:`gear`,desc:`More flying, less falling.`,fx:e=>`Fuel ${(1.4+e*.45).toFixed(1)}s`},thrust:{name:`Afterburners`,icon:`🔥`,max:5,base:120,growth:2,cat:`gear`,desc:`Go up. Faster. With flames.`,fx:e=>`Thrust +${e*12}%`},magnet:{name:`Ore Magnet`,icon:`🧲`,max:8,base:45,growth:1.7,cat:`gear`,desc:`Loot comes to you. Like a true celebrity.`,fx:e=>`Range ${(2.2+e*.9).toFixed(1)}m`},bombs:{name:`Dynamite Belt`,icon:`🧨`,max:8,base:80,growth:1.85,cat:`boom`,desc:`More pockets. More dynamite. More problems.`,fx:e=>`${3+e} dynamite / mission`},bombPower:{name:`Extra Boom`,icon:`💥`,max:6,base:220,growth:2.1,cat:`boom`,desc:`Bigger kaboom. Science!`,fx:e=>`Blast radius ${(2.3+e*.38).toFixed(1)}m`},haggle:{name:`Haggling Skills`,icon:`🤝`,max:10,base:150,growth:1.65,cat:`econ`,desc:`Barry pays more for ore. Barry is sad about it.`,fx:e=>`Ore value +${e*12}%`},chrono:{name:`Chrono Brake`,icon:`⏳`,max:6,base:260,growth:2,cat:`econ`,desc:`Gently asks the asteroid to slow down.`,fx:e=>`+${e*7}s before impact`},luck:{name:`Lucky Sock`,icon:`🧦`,max:5,base:900,growth:2.2,cat:`econ`,desc:`Unwashed since launch. Very lucky.`,fx:e=>`Rare finds +${e*20}%`},scanner:{name:`Deep Scanner`,icon:`📡`,max:3,base:400,growth:4,cat:`econ`,desc:`See treasure through rock. Feel like a wizard.`,fx:e=>[`Off`,`Treasure pings`,`+ Artifact radar`,`+ Gem x-ray`][e]},sats:{name:`Pew-Pew Satellites`,icon:`🛰️`,max:6,base:450,growth:2.3,cat:`helpers`,desc:`Orbiting lasers that dig for you. Union-free.`,fx:e=>`${e} satellite${e===1?``:`s`}`},satPower:{name:`Satellite Lasers`,icon:`🔫`,max:8,base:650,growth:1.85,cat:`helpers`,desc:`Make the pew-pews pew-pewier.`,fx:e=>`Laser power +${e*35}%`},drone:{name:`Dig Buddy`,icon:`🤖`,max:5,base:2200,growth:2.25,cat:`helpers`,desc:`A tiny jelly in a tiny drone. Digs ore near you.`,fx:e=>e===0?`Not hired`:`Buddy Lv.${e}`}};function mp(e,t){let n=pp[e];return Math.round(n.base*n.growth**+t)}var hp=[{key:`lost`,name:`Earthly Lost & Found`,bonus:`Ore value +10%`,color:`#ffd36b`},{key:`junk`,name:`Space Junk`,bonus:`Jetpack fuel +20%`,color:`#9fd3ff`},{key:`fossil`,name:`Ancient Fossils`,bonus:`Dig power +10%`,color:`#e9c08f`},{key:`alien`,name:`Alien Tech`,bonus:`Magnet range +25%`,color:`#8dffb4`},{key:`snack`,name:`Cosmic Snacks`,bonus:`+10s impact timer`,color:`#ff9fc8`},{key:`legend`,name:`Legendary Relics`,bonus:`All income +25%`,color:`#ffb347`}],gp=[{key:`sock`,set:`lost`,name:`Lost Sock`,rarity:1,desc:`Finally. The dryer's portal leads HERE.`},{key:`duck`,set:`lost`,name:`Rubber Duck`,rarity:1,desc:`Squeaks in a vacuum. Physicists hate this.`},{key:`dentures`,set:`lost`,name:`Grandma's Dentures`,rarity:1,desc:`She's been looking for these since 1994.`},{key:`remote`,set:`lost`,name:`TV Remote`,rarity:1,desc:`Found between the asteroid's couch cushions.`},{key:`keys`,set:`lost`,name:`Car Keys`,rarity:2,desc:`They were in the last place you looked. Obviously.`},{key:`earbud`,set:`lost`,name:`Single Earbud`,rarity:2,desc:`The other one is in a different asteroid.`},{key:`satellite`,set:`junk`,name:`Retro Satellite`,rarity:2,desc:`Still broadcasting elevator music.`},{key:`glove`,set:`junk`,name:`Astronaut Glove`,rarity:1,desc:`Lost during a historic high-five.`},{key:`toiletseat`,set:`junk`,name:`Zero-G Toilet Seat`,rarity:2,desc:`Space certified. Please do not ask.`},{key:`floppy`,set:`junk`,name:`Floppy Disk`,rarity:1,desc:`Contains 1.44 MB of ancient memes.`},{key:`golfball`,set:`junk`,name:`Lunar Golf Ball`,rarity:1,desc:`FORE! (light-years)`},{key:`flag`,set:`junk`,name:`Tiny Flag`,rarity:2,desc:`Claims this asteroid for... someone. Unclear.`},{key:`trilobite`,set:`fossil`,name:`Space Trilobite`,rarity:2,desc:`Ancestor of every bug in the code.`},{key:`dinoegg`,set:`fossil`,name:`Dino Egg`,rarity:2,desc:`Still warm. Why is it still warm.`},{key:`amber`,set:`fossil`,name:`Bug in Amber`,rarity:2,desc:`Do NOT clone. We've all seen how that goes.`},{key:`tooth`,set:`fossil`,name:`Giant Tooth`,rarity:1,desc:`Belonged to something with a VERY big smile.`},{key:`squidskull`,set:`fossil`,name:`Space Squid Skull`,rarity:3,desc:`Space squids had excellent dental plans.`},{key:`fern`,set:`fossil`,name:`Fossil Fern`,rarity:1,desc:`Proof that plants tried space before us.`},{key:`raygun`,set:`alien`,name:`Ray Gun`,rarity:2,desc:`Safety is on. Probably. There is no label.`},{key:`pocketpet`,set:`alien`,name:`Pocket Pet`,rarity:2,desc:`Not fed in 3 million years. Extremely hungry.`},{key:`lavalamp`,set:`alien`,name:`Lava Lamp`,rarity:2,desc:`Alien interior design peaked early.`},{key:`discoball`,set:`alien`,name:`Disco Ball`,rarity:3,desc:`This asteroid was a party rock all along.`},{key:`hoverboard`,set:`alien`,name:`Hoverboard`,rarity:3,desc:`Doesn't work on water. Or anywhere, really.`},{key:`crystalskull`,set:`alien`,name:`Crystal Skull`,rarity:3,desc:`Whispers movie spoilers. Constantly.`},{key:`burger`,set:`snack`,name:`Star Burger`,rarity:1,desc:`Still fresh. Preservatives are terrifying.`},{key:`pizza`,set:`snack`,name:`Cosmic Pizza`,rarity:1,desc:`Aliens confirm: pineapple belongs.`},{key:`donut`,set:`snack`,name:`Frozen Donut`,rarity:1,desc:`Ring-shaped, like Saturn. But tastier.`},{key:`bubbletea`,set:`snack`,name:`Bubble Tea`,rarity:2,desc:`The bubbles are tiny planets. Chew carefully.`},{key:`taco`,set:`snack`,name:`Golden Taco`,rarity:3,desc:`It is Tuesday. Forever.`},{key:`icecream`,set:`snack`,name:`Astro Ice Cream`,rarity:2,desc:`Freeze-dried. Tastes like chalk and victory.`},{key:`goldtoilet`,set:`legend`,name:`Golden Throne`,rarity:4,desc:`Fit for a king. Or one very rich jelly.`},{key:`crown`,set:`legend`,name:`Crown of Pluto`,rarity:4,desc:`Pluto is still mad about the planet thing.`},{key:`teapot`,set:`legend`,name:`Orbiting Teapot`,rarity:4,desc:`Philosophers said it existed. They were right.`},{key:`trophy`,set:`legend`,name:`World's Best Jelly`,rarity:3,desc:`Self-awarded. Still totally counts.`},{key:`mixtape`,set:`legend`,name:`Cosmic Mixtape`,rarity:3,desc:`Side B is just whale noises. Bangers.`},{key:`spoon`,set:`legend`,name:`Infinity Spoon`,rarity:4,desc:`Stirs coffee across all dimensions at once.`}],_p=[null,{name:`Common`,color:`#cfd8e3`,value:60},{name:`Rare`,color:`#5fb6ff`,value:180},{name:`Epic`,color:`#c77dff`,value:500},{name:`Legendary`,color:`#ffb000`,value:1400}],vp={standard:{name:`Rocky`,tag:``,color:`#c9b8a6`},golden:{name:`Golden`,tag:`ORE VALUE x2`,color:`#ffd24a`},icy:{name:`Icy Comet`,tag:`SLIPPERY & SHINY`,color:`#9fe2ff`},hollow:{name:`Hollow`,tag:`CAVES & GOBBLERS`,color:`#b7ff9f`},junk:{name:`Junkyard`,tag:`TREASURE GALORE`,color:`#b9c3cc`},boom:{name:`Explosive`,tag:`HANDLE WITH CARE`,color:`#ff7a4a`},magma:{name:`Molten`,tag:`HOT HOT HOT`,color:`#ff9a3c`},boss:{name:`SENTIENT`,tag:`IT HAS A FACE`,color:`#ff4f6d`}},yp=`Big Kevin,Doug,The Unpleasantness,Space Potato,Sir Crashalot,Mildly Concerning Rock,Dave's Mistake,Rockzilla,Mr. Pebbles,Ol' Smashy,The Monday,Gravel Gary,Chunky Boi,Spudnik,Lord Thuddington,The Boulder Dash,Karen-427,Stoney McStoneface,Bad News Barbara,Hurtling Herbert,The Inconvenience,Rocky Balboulder,Meteor Meyer,Crumbly Carl,Planet Wrecker 9000,Unexpected Brenda,The Big Nope,Captain Doom,Clod Hopper,Grumbles`.split(`,`),bp=[`GERALD`,`BARRY'S EX`,`THE ROCK THAT TALKS`,`GRUMPUS MAXIMUS`,`UNCLE BOULDER`,`LORD CRUNCH`],xp={cmd:{name:`Cmdr. Wobbleton`,color:`#b98cff`},doc:{name:`Dr. Goo`,color:`#5ff0e0`},barry:{name:`Bargain Barry`,color:`#ffa94d`}},Sp={intro1:[[`cmd`,`GUS! Wake up! A rock the size of a stadium is heading straight for Earth!`],[`cmd`,`Dig to its CORE and crack it open. Use the shovel. Yes. The shovel.`],[`doc`,`If it hits us, that is scientifically bad. Like, Monday-morning bad.`]],start:[[`cmd`,`Another one, Gus! They call this one {name}. Rude. Smash it.`],[`cmd`,`Earth is counting on you. So is my mortgage.`],[`cmd`,`Intel says {name} is full of loot. And rocks. Mostly rocks.`],[`cmd`,`Dig to the core, crack it, be home for dinner. Easy.`],[`doc`,`This asteroid smells like burnt toast. That is either science or a stroke.`],[`doc`,`Fun fact: asteroids are just planets that gave up on their dreams.`],[`doc`,`My calculations say we are doomed. My calculator also says "80085". Unreliable.`],[`cmd`,`Gus, this is it. The big one. Well, a big one. One of many. Go!`],[`doc`,`I have named this rock {name}. Please destroy my child.`]],boss:[[`doc`,`Uh... Commander? The asteroid has a FACE. And it's FROWNING.`],[`cmd`,`Sentient asteroid {name} detected! It hates us! Dig it anyway!`]],firstOre:[[`cmd`,`Ooh, shiny! Grab everything — it pays for upgrades at Barry's!`],[`doc`,`Ore detected! Statistically, the shiny bits are worth more than the dull bits.`]],tooHard:[[`cmd`,`That rock's too tough for your {tool}! Upgrade at Barry's after the mission!`],[`doc`,`Material too hard! Try dynamite. Dynamite solves 94% of problems.`],[`cmd`,`Your {tool} is basically tickling it. Try a bomb, Gus!`]],half:[[`cmd`,`Halfway to impact! Please panic at a reasonable pace.`],[`doc`,`Half the time is gone. The other half is also going. Time is like that.`]],t30:[[`cmd`,`THIRTY SECONDS! I'm stress-eating my headset!`],[`doc`,`Thirty seconds. I am updating my will. Gus, you get nothing.`]],t10:[[`cmd`,`TEN SECONDS! SAY GOODBYE TO — no wait — DIG! DIIIIG!`],[`doc`,`Ten seconds! Assume the crash position! Which is crying!`]],coreSeen:[[`cmd`,`I see the CORE! Hit it with everything you have!`],[`doc`,`Core exposed! Hit the glowy bit. Always hit the glowy bit.`]],coreHalf:[[`cmd`,`It's cracking! Keep going, Gus!`],[`doc`,`Core integrity failing! This is the GOOD kind of failing!`]],idle:[[`cmd`,`Gus? Are you... napping? On a doomsday rock?`],[`cmd`,`Gus, the asteroid will not dig itself. I checked.`],[`doc`,`Gus has stopped moving. Is he buffering?`]],artifact:[[`cmd`,`Is that a {item}?! In SPACE? Bag it!`],[`doc`,`A {item}! Fascinating. I must lick it for science.`],[`cmd`,`A {item}! The museum is gonna lose its mind.`]],chest:[[`cmd`,`A treasure chest! Who keeps treasure in an asteroid? Space pirates, obviously.`],[`doc`,`Treasure! Probably not cursed. Probably.`]],meteors:[[`cmd`,`Meteor shower incoming! Free digging, painful hats!`],[`doc`,`Meteors! Tiny asteroids. The asteroid's children. Show no mercy.`]],supply:[[`cmd`,`Supply pod inbound! Don't let it land on you, it's not insured.`],[`cmd`,`Care package dropping! Barry threw in a coupon. It is expired.`]],flare:[[`doc`,`Solar flare! Your tool is SUPERCHARGED! Dig, dig, dig!`],[`cmd`,`The sun is cheering for you, Gus! Dig power doubled!`]],lowgrav:[[`doc`,`Gravity is glitching! Enjoy the floaty bits!`],[`cmd`,`Low gravity! Jump around like a happy little jelly bean!`]],whale:[[`doc`,`Is that... a space whale? Do NOT make eye contact.`],[`cmd`,`Space whale off the port bow! It is singing. Badly.`]],critters:[[`cmd`,`Gobblers! They EAT loot. Bonk them and they pop like piñatas!`],[`doc`,`Gobblers detected. Adorable. Greedy. Very bonkable.`]],golden:[[`cmd`,`A GOLDEN GOBBLER! Bonk it! It is worth a fortune!`]],comet:[[`doc`,`Bonus comet in low orbit! Jetpack into it for cash!`],[`cmd`,`Lucky comet! Fly into it, Gus! Grab that money!`]],frenzy:[[`cmd`,`FRENZY MODE! Gus has entered the zone!`],[`doc`,`Combo levels off the charts! I need a bigger chart!`]],quake:[[`doc`,`Asteroid quake! Things are shaking loose! Mostly money!`]],tnt:[[`cmd`,`Dynamite crate! Hit it and RUN, Gus!`]],win:[[`cmd`,`YOU DID IT! Earth lives to procrastinate another day!`],[`doc`,`Asteroid neutralized! I will now stop hyperventilating. Eventually.`],[`cmd`,`MAGNIFICENT! I may cry. I am crying. Into my mustache.`]],lose:[[`cmd`,`...Well. Earth has a new dent. We'll put a band-aid on it.`],[`doc`,`Impact confirmed. On the bright side: new lake!`]],shop:[[`barry`,`Welcome to Barry's Bargain Bunker! Everything's legal-ish!`],[`barry`,`Ooh, look at that wallet. Let's make it lighter.`],[`barry`,`No refunds. No questions. No problem!`],[`barry`,`Fresh upgrades! Fell off the back of a space truck!`],[`barry`,`Buy something, or I start singing. Nobody wants that.`],[`barry`,`Ah, my favorite customer! Also my only customer.`]],buy:[[`barry`,`Pleasure doing business! Mostly mine.`],[`barry`,`Excellent choice! I would have bought it too. With your money.`],[`barry`,`Cha-ching! That sound means friendship.`],[`barry`,`Sold! No backsies.`]],broke:[[`barry`,`Not enough cash, pal. Go dig up some more rocks.`],[`barry`,`Barry runs a business, not a charity. Come back richer.`]]},Cp={ore:[`Shiny!`,`Mine!`,`Ka-ching!`,`Ooh!`,`Yoink!`,`Money!`,`Pretty!`],bigOre:[`JACKPOT!`,`OH BABY!`,`SO SHINY!`,`I'M RICH!`],jet:[`Wheee!`,`Weeee!`,`Up up up!`],tooHard:[`Hnnngh!`,`Nope.`,`Ow, my wrist.`,`Too crunchy!`,`Rude rock.`],hurt:[`Oof!`,`Ow!`,`Rude!`,`Hey!`,`Ouchie!`],artifact:[`Treasure!`,`Ooh, what's this?`,`Museum time!`],frenzy:[`UNSTOPPABLE!`,`DIG DIG DIG!`,`I AM THE DRILL!`],land:[`Boing!`,`Splat!`],core:[`Take THAT!`,`Crack, you!`,`Hiyaa!`],bossHurt:[`OW!`,`Stop that!`,`That tickles!`,`Rude!!`,`My FACE!`,`I have feelings!`,`Not the nose!`,`Why are you like this?!`]},wp=[`LOCAL JELLY SAVES PLANET, ASKS FOR SNACK`,`ASTEROID "{name}" CANCELLED DUE TO JELLY`,`SCIENTISTS CONFIRM: EARTH STILL THERE`,`DOOMSDAY POSTPONED. MONDAY, SADLY, STILL ON`,`HERO REFUSES INTERVIEW, MOUTH FULL OF GOLD`,`STOCKS UP 3% ON NEWS OF NOT EXPLODING`,`DINOSAURS: 'WHERE WAS THIS GUY 66 MILLION YEARS AGO?'`,`ASTEROID REDUCED TO GRAVEL. GRAVEL INDUSTRY THRILLED`,`PLANET THANKS JELLY WITH STRONGLY WORDED THANK-YOU NOTE`,`WOBBLY HERO STRIKES AGAIN. CROWD WOBBLES IN APPROVAL`],Tp=[`ASTEROID HITS OCEAN. FISH: "RUDE."`,`NEW CRATER OPENS AS TOURIST ATTRACTION`,`EARTH GETS BAND-AID, INSISTS IT IS "FINE"`,`SCIENTISTS: "WELL, THAT HAPPENED"`,`MAN'S LAWN RUINED, DEMANDS REFUND FROM SPACE`,`"{name}" LANDS, IMMEDIATELY ASKS FOR DIRECTIONS`,`EARTH NOW 0.0001% MORE ROCK`,`GRAVITY WORKS, CONFIRMS ASTEROID`,`IMPACT SITE RENAMED "OOPS VALLEY"`],Ep=[`Hold LEFT MOUSE to dig toward your cursor.`,`Throw dynamite (RIGHT MOUSE / Q) at rock that is too hard.`,`Hold SPACE in the air to use your jetpack.`,`Bonk Gobblers — they are piñatas full of loot.`,`Keep digging without pause to build a COMBO multiplier.`,`Artifacts complete sets — each set gives a permanent bonus.`,`Satellites dig on their own and beam ore straight to you.`,`Deeper layers hide much more valuable gems.`,`Hit dynamite crates from a distance. Trust us.`];function Dp(e,t,n,r=null){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new Vi(i);return a.colorSpace=qe,a.anisotropy=8,r&&(a.wrapS=a.wrapT=d,a.repeat.set(r[0],r[1])),a}function Op(){return Dp(512,512,(e,t,n)=>{e.fillStyle=`#3b4148`,e.fillRect(0,0,t,n);for(let r=0;r<t;r+=32){let t=e.createLinearGradient(r,0,r+32,0);t.addColorStop(0,`#2c3137`),t.addColorStop(.5,`#4c535b`),t.addColorStop(1,`#2a2f35`),e.fillStyle=t,e.fillRect(r,0,32,n)}e.fillStyle=`rgba(0,0,0,0.35)`;for(let r=0;r<n;r+=128)e.fillRect(0,r,t,4);e.fillStyle=`#9aa3ad`;for(let r=6;r<n;r+=128)for(let n=16;n<t;n+=64)e.beginPath(),e.arc(n,r,3,0,7),e.fill();for(let r=0;r<60;r++){e.fillStyle=`rgba(120,70,30,${Math.random()*.25})`;let r=Math.random()*t,i=Math.random()*n;e.fillRect(r,i,2+Math.random()*6,10+Math.random()*60)}},[3,1.5])}function kp(){return Dp(256,256,(e,t,n)=>{e.fillStyle=`#1d2024`,e.fillRect(0,0,t,n),e.strokeStyle=`#3a4048`,e.lineWidth=3;for(let r=0;r<=8;r++)e.beginPath(),e.moveTo(r*32,0),e.lineTo(r*32,n),e.stroke(),e.beginPath(),e.moveTo(0,r*32),e.lineTo(t,r*32),e.stroke();e.fillStyle=`rgba(255,255,255,0.05)`;for(let r=0;r<400;r++)e.fillRect(Math.random()*t,Math.random()*n,1,1)},[6,6])}function Ap(e,t){return Dp(1024,256,(n,r,i)=>{n.clearRect(0,0,r,i),n.textAlign=`center`,n.textBaseline=`middle`,n.font=`italic 900 120px "Arial Black", Impact, sans-serif`,n.shadowColor=`#ff7a1a`,n.shadowBlur=30,n.fillStyle=`#ffd7a8`,n.fillText(e,r/2,i*.4),n.font=`bold 54px Arial, sans-serif`,n.shadowColor=`#3af0ff`,n.fillStyle=`#c8fbff`,n.fillText(t,r/2,i*.82)})}function jp(e,t,n,r){return Dp(256,360,(i,a,o)=>{i.fillStyle=n,i.fillRect(0,0,a,o),i.fillStyle=`rgba(0,0,0,0.12)`;for(let e=0;e<30;e++)i.fillRect(0,Math.random()*o,a,1);i.fillStyle=r,i.textAlign=`center`,i.font=`900 40px Impact, "Arial Black", sans-serif`,i.fillText(e,a/2,70),i.font=`bold 22px Arial`,t.split(`
`).forEach((e,t)=>i.fillText(e,a/2,130+t*30)),i.strokeStyle=r,i.lineWidth=6,i.strokeRect(10,10,a-20,o-20)})}var Mp=class{constructor(e){let t=this.scene=new An;t.environment=e,t.environmentIntensity=.3,t.background=new G(460812),t.fog=new kn(460812,14,30),this.camera=new vs(42,16/9,.1,80),this.t=0,this.par=new H;let n=new Po({map:Op(),roughness:.55,metalness:.7}),r=new Po({map:kp(),roughness:.6,metalness:.8});t.add(Z(X.plane(30,12),n,{p:[0,5,-4.5],cast:!1})),t.add(Z(X.plane(16,12),n,{p:[-7.5,5,2],r:[0,Math.PI/2,0],cast:!1})),t.add(Z(X.plane(16,12),n,{p:[7.5,5,2],r:[0,-Math.PI/2,0],cast:!1}));let i=Z(X.plane(30,20),r,{p:[0,0,2],r:[-Math.PI/2,0,0],cast:!1});t.add(i),t.add(Z(X.plane(30,20),Y.matte(1447964,.9),{p:[0,7.5,2],r:[Math.PI/2,0,0],cast:!1}));for(let e=0;e<3;e++)t.add(Z(X.cyl(.08+e*.03,.08+e*.03,30,12),Y.copper(),{p:[0,6.8-e*.25,-4.2+e*.25],r:[0,0,Math.PI/2]}));t.add(Z(X.box(30,.2,.06),Y.tex(q.stripes(),.6),{p:[0,.1,-4.45],cast:!1}));let a=new W;a.position.set(4.6,4.2,-4.4),a.add(Z(X.torus(1.05,.14,16,48),Y.steel()));for(let e=0;e<12;e++){let t=e/12*Math.PI*2;a.add(Z(X.sphere(.05,8,6),Y.chrome(),{p:[Math.cos(t)*1.05,Math.sin(t)*1.05,.12]}))}let o=Dp(256,256,(e,t,n)=>{let r=e.createRadialGradient(t*.3,n*.7,10,t*.5,n*.5,t*.7);r.addColorStop(0,`#20305a`),r.addColorStop(1,`#03040a`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<220;r++)e.fillStyle=`rgba(255,255,255,${Math.random()})`,e.fillRect(Math.random()*t,Math.random()*n,Math.random()<.1?2:1,Math.random()<.1?2:1);let i=e.createRadialGradient(t*.7,n*.35,4,t*.7,n*.35,50);i.addColorStop(0,`#9fd8ff`),i.addColorStop(.6,`#2a7bd8`),i.addColorStop(1,`rgba(20,60,160,0)`),e.fillStyle=i,e.beginPath(),e.arc(t*.7,n*.35,50,0,7),e.fill()});a.add(Z(X.circle(1,40),new ni({map:o}),{p:[0,0,-.02],cast:!1})),a.add(Z(X.circle(1,40),Y.glass(0xcfe8ff,.12),{p:[0,0,.04],cast:!1})),t.add(a);let s=new mi(new yo(6.4,1.6),new ni({map:Ap(`BARRY'S`,`BARGAIN BUNKER · NO REFUNDS`),transparent:!0,color:new G(1.3,1.3,1.3),toneMapped:!0}));s.position.set(-1.2,5.6,-4.35),t.add(s),this.neon=s,t.add(Z(X.box(6.8,1.9,.08),Y.darkMetal(),{p:[-1.2,5.6,-4.42]})),[[`DIG!`,`Asteroids won't
crack themselves

— Barry`,`#ffcf3a`,`#2a1a00`],[`SALE`,`Everything
0% OFF
(Best deal!)`,`#ff4f6d`,`#fff3e0`],[`WANTED`,`Big Kevin
Dead or
Gravel`,`#e8d9b0`,`#3a2410`]].forEach(([e,n,r,i],a)=>t.add(Z(X.plane(1.1,1.55),Y.tex(jp(e,n,r,i),.8),{p:[-6.2+a*1.35+(a===2?9.6:0),3.2-a%2*.2,-4.38],r:[0,0,(a-1)*.05],cast:!1}))),this.shelfTools=[];let c=Y.tex(q.wood(),.6,0,{color:9067066});for(let e=0;e<2;e++){let n=1.9+e*1.35;t.add(Z(X.box(6.2,.1,.8),c,{p:[-2,n,-3.95]}));for(let e of[-5,1])t.add(Z(X.box(.08,.35,.7),Y.darkMetal(),{p:[e,n-.2,-3.95]}))}up.forEach((e,n)=>{let r=Ff(e.key).group,i=new W;i.add(r);let a=+(n<4);i.position.set(-4.4+n%4*1.55,1.98+a*1.35+.25,-3.85),i.rotation.set(0,0,.55),r.scale.setScalar(.95),t.add(i);let o=Z(X.plane(.42,.18),Y.tex(q.label(`$`+(e.price>=1e3?Math.round(e.price/1e3)+`K`:e.price),`#fff7d6`,`#c41a1a`,256,110,`bold 70px Arial Black`),.7),{p:[i.position.x+.1,1.86+a*1.35,-3.52],r:[-.2,0,0],cast:!1});t.add(o),this.shelfTools.push({holder:i,tag:o,idx:n})});let l=new W;l.position.set(-1.8,0,.2),l.add(Z(X.rbox(4.4,1.15,1.1,.05,3),Y.tex(q.wood(),.55,0,{color:0x9a6a46}),{p:[0,.575,0]})),l.add(Z(X.rbox(4.6,.09,1.25,.03,2),Y.metal(9212827,.25),{p:[0,1.19,0]})),l.add(Z(X.box(4.42,.12,.02),Y.tex(q.stripes(),.6),{p:[0,.2,.56],cast:!1}));let u=new W;u.position.set(1.5,1.24,.05),u.add(Z(X.rbox(.8,.38,.55,.04,2),Y.plastic(0xc7ccd3,.35),{p:[0,.19,0]})),u.add(Z(X.rbox(.6,.32,.06,.02,2),Y.plastic(2237480,.4),{p:[0,.55,-.12],r:[-.25,0,0]}));let d=Z(X.plane(.5,.24),new ni({map:q.screen(`#39ff9c`),color:new G(1.6,1.6,1.6)}),{p:[0,.56,-.085],r:[-.25,0,0],cast:!1});u.add(d);for(let e=0;e<12;e++)u.add(Z(X.rbox(.09,.03,.08,.01,1),Y.plastic(e%4==3?0xff7a1a:0xf2f2f2,.4),{p:[-.25+e%4*.13,.4,.05+Math.floor(e/4)*.08-.08]}));l.add(u);for(let e=0;e<14;e++)l.add(Z(X.cyl(.07,.07,.02,16),Y.gold(),{p:[-1.6+Math.random()*.5,1.25+e*.022,.15+Math.random()*.04]}));l.add(Z(X.octa(.12),Y.gem(2678906,.4),{p:[-.9,1.33,.2]})),l.add(Z(X.octa(.1),Y.gem(0xff2350,.4),{p:[-.7,1.32,0]})),l.add(Z(X.hemi(.09,20,10),Y.gold(),{p:[.6,1.24,.3]})),l.add(Z(X.sphere(.02,8,6),Y.gold(),{p:[.6,1.34,.3]})),t.add(l),this.barry=new Af({color:0xffa040,accessory:`barry`,eyeColor:6961680}),this.barry.root.position.set(-2.4,.62,-.8),this.barry.root.scale.setScalar(1.9),t.add(this.barry.root),this.gus=new Af({color:7270474,helmet:!0,jetpack:!0,antenna:!0,eyeColor:2849791}),this.gus.root.position.set(.3,0,2.3),this.gus.root.scale.setScalar(1.25),this.gus.yaw.rotation.y=-.7,t.add(this.gus.root);let f=Y.tex(q.wood(),.7,0,{color:0xb07a50});t.add(Z(X.rbox(1.1,1.1,1.1,.04,2),f,{p:[-5.9,.55,-2.5],r:[0,.3,0]})),t.add(Z(X.rbox(.9,.9,.9,.04,2),f,{p:[-5.5,1.55,-2.6],r:[0,-.2,0]}));let p=Uf(2).group;p.position.set(3.6,0,-2.6),p.scale.setScalar(1.3),p.rotation.y=-.4,t.add(p);let m=Wf().group;m.position.set(5.3,0,-1.6),m.rotation.y=-.7,m.scale.setScalar(1.2),t.add(m);let h=Kf().group;h.position.set(4.3,0,-.4),h.rotation.y=-.8,h.scale.setScalar(1.4),t.add(h);let g=Jf().group;g.position.set(-5.2,0,.6),g.rotation.y=.5,t.add(g);let _=$f().group;_.position.set(2.2,6,-2.4),_.scale.setScalar(.9),t.add(_),this.sat=_;for(let e=0;e<5;e++)t.add(Z(Cf(.3+Math.random()*.2,2,.3,e+3),Y.matte(7301734,.95),{p:[5.6+Math.random()*.8,.25,.6+e*.4]}));this.case=new W,this.case.position.set(5.3,0,-3.3),this.case.rotation.y=-.5,this.case.add(Z(X.rbox(1.8,1,.9,.04,2),Y.darkMetal(),{p:[0,.5,0]})),this.case.add(Z(X.box(1.75,1.2,.85),Y.glass(0xcfe8ff,.12),{p:[0,1.6,0],cast:!1})),this.case.add(Z(X.box(1.8,.06,.9),Y.darkMetal(),{p:[0,2.22,0]})),this.caseItems=new W,this.caseItems.position.y=1,this.case.add(this.caseItems),t.add(this.case),t.add(new os(8228095,2759184,.5));let v=new bs(0xffd7a0,55,22,.6,.55,1.6);v.position.set(-1.5,7,4),v.target.position.set(-1.5,.8,-1),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.bias=-4e-4,t.add(v,v.target);let y=new Ss(0xff8a3a,7,9,1.8);y.position.set(-1.2,5,-3.2),t.add(y);let b=new Ss(3862783,5,10,1.8);b.position.set(5,3,-2),t.add(b);let x=new Ts(0x9fb8ff,.8);x.position.set(6,3,6),t.add(x),this.neonL=y;for(let e of[-4,1]){let n=new W;n.position.set(e,6.2,-.8),n.add(Z(X.cyl(.01,.01,1.4,6),Y.black(),{p:[0,.7,0]})),n.add(Z(X.cone(.42,.35,24,1,!0),Y.metal(3042122,.4),{p:[0,-.1,0]})),n.add(Z(X.sphere(.12,12,8),Y.glow(0xfff0c0,2),{p:[0,-.18,0],cast:!1})),t.add(n)}t.traverse(e=>{e.isMesh&&(e.receiveShadow=!0)}),this.speech=null}refresh(e){for(let t of this.shelfTools){let n=e.s.toolsOwned[t.idx];t.holder.visible=!n||t.idx!==e.s.tool,t.tag.visible=!n}this.gusTool&&this.gus.root.remove(this.gusTool);let t=Ff(up[e.s.tool].key);for(this.gusTool=new W,this.gusTool.add(t.group),this.gusTool.position.set(.45,.55,.25),this.gusTool.rotation.set(0,0,1.2),t.group.scale.setScalar(.85),this.gus.root.add(this.gusTool);this.caseItems.children.length;)this.caseItems.remove(this.caseItems.children[0]);Object.keys(e.s.artifacts).filter(t=>e.s.artifacts[t]>0).slice(-6).forEach((e,t)=>{let n=Vf(e);n.scale.setScalar(.55),n.position.set(-.55+t%3*.55,.25+Math.floor(t/3)*.55,0),this.caseItems.add(n)})}happy(){this.barry.impulse(0,1.5),this.barry.land(8),this.barry.say(1.2),this.gus.land(6),this.gus.impulse(.5,0)}sad(){this.barry.impulse(1,0),this.barry.say(.8)}talk(e=1){this.barry.say(e)}update(e,t,n){this.t+=e,this.par.x+=(t.x-.5-this.par.x)*Math.min(1,e*3),this.par.y+=(t.y-.5-this.par.y)*Math.min(1,e*3);let r=n>1.2;this.camera.aspect=n,this.camera.fov=r?42:60,this.camera.updateProjectionMatrix();let i=r?1.4:-.4;this.camera.position.set(i+this.par.x*.8,2.3-this.par.y*.4,8.2),this.camera.lookAt(i-.4+this.par.x*.2,1.9,0),this.barry.setLook(Math.sin(this.t*.6)*.5+.3,Math.sin(this.t*.4)*.2),this.barry.yaw.rotation.y=Math.sin(this.t*.5)*.2+.25,this.barry.update(e,{x:0,y:0}),this.gus.setLook(-.8,.2),this.gus.update(e,{x:0,y:0}),this.neon.material.color.setScalar(1.3+(Math.random()<.02?-.8:0)+Math.sin(this.t*30)*.03),this.neonL.intensity=7*(this.neon.material.color.r/1.3),this.sat.rotation.y+=e*.3,this.sat.position.y=6+Math.sin(this.t*.8)*.1;for(let e of this.shelfTools)e.holder.rotation.y=Math.sin(this.t*.8+e.idx)*.15;this.caseItems.rotation.y=Math.sin(this.t*.4)*.3}barryHead(e){return this.barry.root.updateWorldMatrix(!0,!1),e.set(-2.1,2.6,-.9)}},Np=.5,$=.5,Pp=16,Fp=[0,-.38,-1.05,-2.15],Ip=[1,.72,.5,.34],Lp=class{constructor(e,t){this.N=e,this.ox=-(e-1)*$/2,this.oy=-(e-1)*$/2;let n=e*e;this.D=new Float32Array(n),this.D0=null,this.mat=new Uint8Array(n),this.ore=new Uint8Array(n),this.flag=new Uint8Array(n),this.col=new Float32Array(n*3),this.surf=new Float32Array(n*3),this.capH=new Float32Array(n),this.capN=new Float32Array(n*2),this.noise=t,this.NC=Math.ceil((e-1)/Pp),this.chunks=[],this.dirty=new Set,this.group=new W,this.scratchCap=0,this._ensureScratch(24e3),this.solidCount=0,this.solidInitial=1,this.segs=new Float32Array(384),this.segCount=0}idx(e,t){return t*this.N+e}sx(e){return this.ox+e*$}sy(e){return this.oy+e*$}toI(e){return(e-this.ox)/$}toJ(e){return(e-this.oy)/$}finalizeGeneration(e,t){let n=this.N;this.D0=this.D.slice(),this.noise;for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=e*n+t,i=this.sx(t),a=this.sy(e),o=this._capBump(i,a);this.capH[r]=o;let s=.12,c=(this._capBump(i+s,a)-this._capBump(i-s,a))/(2*s),l=(this._capBump(i,a+s)-this._capBump(i,a-s))/(2*s);this.capN[r*2]=-c,this.capN[r*2+1]=-l}let r=0;for(let e=0;e<n*n;e++)this.D[e]>=.5&&r++;this.solidCount=r,this.solidInitial=Math.max(1,r),this.material=e;for(let t=0;t<this.NC;t++)for(let n=0;n<this.NC;n++){let r=new wr,i=new mi(r,e);i.castShadow=!0,i.receiveShadow=!0,i.matrixAutoUpdate=!1,r.boundingSphere=new gr(new U(this.ox+(n*Pp+Pp/2)*$,this.oy+(t*Pp+Pp/2)*$,0),7.6);let a={cx:n,cy:t,mesh:i,geo:r,cap:0};this.chunks.push(a),this.group.add(i),this._buildChunk(a)}let i=this._meshRange(this.D0,0,n-1,0,n-1,-.98,!1,.42,!0),a=this._scratchToGeometry(i);this.backMesh=new mi(a,t||e),this.backMesh.receiveShadow=!0,this.group.add(this.backMesh)}_capBump(e,t){let n=this.noise;return .13*n.noise2(e*.33+11.3,t*.33-4.1)+.05*n.noise2(e*1.2-2,t*1.2+7)}_ensureScratch(e){if(e<=this.scratchCap)return;let t=Math.ceil(e*1.5);this.scratchCap=t,this.sPos=new Float32Array(t*3),this.sNor=new Float32Array(t*3),this.sCol=new Float32Array(t*3),this.sSurf=new Float32Array(t*3),this.sDmg=new Float32Array(t)}_scratchToGeometry(e){let t=new wr;return t.setAttribute(`position`,new lr(this.sPos.slice(0,e*3),3)),t.setAttribute(`normal`,new lr(this.sNor.slice(0,e*3),3)),t.setAttribute(`color`,new lr(this.sCol.slice(0,e*3),3)),t.setAttribute(`aSurf`,new lr(this.sSurf.slice(0,e*3),3)),t.setAttribute(`aDmg`,new lr(this.sDmg.slice(0,e),1)),t.computeBoundingSphere(),t}_buildChunk(e){let t=this.N,n=e.cx*Pp,r=e.cy*Pp,i=Math.min(n+Pp,t-1),a=Math.min(r+Pp,t-1),o=this._meshRange(this.D,n,i,r,a,1,!0,1,!1),s=e.geo;if(o===0)e.mesh.visible=!1,s.setDrawRange(0,0);else{if(e.mesh.visible=!0,o>e.cap){let t=Math.ceil(o*1.3)+64;e.cap=t;let n=(e,n)=>{let r=new Float32Array(t*n);r.set(e.subarray(0,o*n));let i=new lr(r,n);return i.setUsage($e),i};s.setAttribute(`position`,n(this.sPos,3)),s.setAttribute(`normal`,n(this.sNor,3)),s.setAttribute(`color`,n(this.sCol,3)),s.setAttribute(`aSurf`,n(this.sSurf,3)),s.setAttribute(`aDmg`,n(this.sDmg,1))}else{let e=(e,t,n)=>{let r=s.getAttribute(e);r.array.set(t.subarray(0,o*n)),r.clearUpdateRanges(),r.addUpdateRange(0,o*n),r.needsUpdate=!0};e(`position`,this.sPos,3),e(`normal`,this.sNor,3),e(`color`,this.sCol,3),e(`aSurf`,this.sSurf,3),e(`aDmg`,this.sDmg,1)}s.setDrawRange(0,o)}}_meshRange(e,t,n,r,i,a,o,s,c,l=null){let u=this.N,d=(n-t)*(i-r)*8+2048;this._ensureScratch(d);let f=0,p=this.sPos,m=this.sNor,h=this.sCol,g=this.sSurf,_=this.sDmg,v=this.col,y=this.surf,b=this.capH,x=this.capN,S=this,C=this.D0||e,w=e=>{if(f+e>S.scratchCap){let t=S.sPos,n=S.sNor,r=S.sCol,i=S.sSurf,a=S.sDmg;S.scratchCap=0,S._ensureScratch((f+e)*2),S.sPos.set(t.subarray(0,f*3)),S.sNor.set(n.subarray(0,f*3)),S.sCol.set(r.subarray(0,f*3)),S.sSurf.set(i.subarray(0,f*3)),S.sDmg.set(a.subarray(0,f)),p=S.sPos,m=S.sNor,h=S.sCol,g=S.sSurf,_=S.sDmg}};function T(t,n,r,i,a,o,l,u){let d=f*3;p[d]=t,p[d+1]=n,p[d+2]=r,m[d]=i,m[d+1]=a,m[d+2]=o;let b=s*u;h[d]=v[l*3]*b,h[d+1]=v[l*3+1]*b,h[d+2]=v[l*3+2]*b,g[d]=y[l*3],g[d+1]=y[l*3+1],g[d+2]=y[l*3+2]*(c?.3:1);let x=e[l];_[f]=c?0:C[l]>.95?Math.min(1,Math.max(0,(1-x)*2)):0,f++}let E=a;function D(e,t,n){let r=c?b[e]*.6:b[e],i=x[e*2],a=x[e*2+1],o=1/Math.sqrt(i*i+a*a+1);T(t,n,E+r,i*o,a*o,o,e,1)}function O(e,t,n,r,i){let a=c?S._capBump(t,n)*.6:S._capBump(t,n),o=r*.75,s=i*.75,l=1/Math.sqrt(o*o+s*s+1);T(t,n,E+a,o*l,s*l,+l,e,.92)}let k=[0,0,0,0],A=[0,0,0,0],j=[0,0,0,0],M=[0,0,0,0],N=[0,0,0,0],P=[],F=[],I=[],ee=[];function te(e){I[e]<0?D(ee[e],P[e],F[e]):O(ee[e],P[e],F[e],M[I[e]],N[I[e]])}function ne(e,t,n,r,i){w(4),D(e,t,n),O(j[r],k[r],A[r],M[r],N[r]),O(j[i],k[i],A[i],M[i],N[i]);let a=(f-3)*3,o=p[a],s=p[a+1],c=p[a+3],l=p[a+4],u=p[a+6],d=p[a+7];(c-o)*(d-s)-(l-s)*(u-o)<0&&L()}function re(e,t,n,r,i){let a=(k[e]+k[t])*.5,o=(A[e]+A[t])*.5,s=n-a,c=r-o;i&&(s=-s,c=-c),ae(e,t,s,c)}function ie(e,t,n,r){let i=(k[e]+k[t])*.5,a=(A[e]+A[t])*.5;ae(e,t,i-n,a-r)}function ae(e,t,n,r){let i=k[e],a=A[e],o=k[t],s=A[t],c=j[e],l=j[t],u=M[e],d=N[e],f=M[t],p=N[t],m=-(s-a),h=o-i;if(m*n+h*r<0){let e=i;i=o,o=e,e=a,a=s,s=e,e=c,c=l,l=e,e=u,u=f,f=e,e=d,d=p,p=e}w(Fp.length*6+6);let g=E+S._capBump(i,a),_=E+S._capBump(o,s);for(let e=0;e<Fp.length-1;e++){let t=e===0?g:E+Fp[e],n=e===0?_:E+Fp[e],r=E+Fp[e+1],m=E+Fp[e+1],h=S._wallDisp(i,a,t,e),v=S._wallDisp(o,s,n,e),y=S._wallDisp(i,a,r,e+1),b=S._wallDisp(o,s,m,e+1),x=e===0?.85:.08,C=oe(u,d,x),w=oe(f,p,x),D=oe(u,d,0),O=oe(f,p,0),k=Ip[e],A=Ip[e+1];T(i+u*h,a+d*h,t,C[0],C[1],C[2],c,k),T(o+f*v,s+p*v,n,w[0],w[1],w[2],l,k),T(o+f*b,s+p*b,m,O[0],O[1],O[2],l,A),T(i+u*h,a+d*h,t,C[0],C[1],C[2],c,k),T(o+f*b,s+p*b,m,O[0],O[1],O[2],l,A),T(i+u*y,a+d*y,r,D[0],D[1],D[2],c,A)}}for(let a=r;a<i;a++)for(let r=t;r<n;r++){let t=a*u+r,n=t+1,i=t+u+1,s=t+u,c=e[t],d=e[n],f=e[i],p=e[s];if(l){let e=l.id,r=l.arr;r[t]!==e&&(c=0),r[n]!==e&&(d=0),r[i]!==e&&(f=0),r[s]!==e&&(p=0)}let m=c>=Np,h=d>=Np,g=f>=Np,_=p>=Np,v=!!m|(h?2:0)|(g?4:0)|(_?8:0);if(v===0)continue;let y=this.ox+r*$,b=this.oy+a*$,x=y+$,S=b+$;if(w(64),v===15){D(t,y,b),D(n,x,b),D(i,x,S),D(t,y,b),D(i,x,S),D(s,y,S);continue}if(m!==h&&(k[0]=y+(Np-c)/(d-c)*$,A[0]=b,j[0]=m?t:n),h!==g){let e=(Np-d)/(f-d);k[1]=x,A[1]=b+e*$,j[1]=h?n:i}if(g!==_&&(k[2]=x-(Np-f)/(p-f)*$,A[2]=S,j[2]=g?i:s),_!==m){let e=(Np-p)/(c-p);k[3]=y,A[3]=S-e*$,j[3]=_?s:t}for(let t=0;t<4;t++)(t===0?m!==h:t===1?h!==g:t===2?g!==_:_!==m)&&this._smoothGrad(e,k[t],A[t],M,N,t,l);let C=(c+d+f+p)*.25;if((v===5||v===10)&&C<.5)v===5?(ne(t,y,b,0,3),ne(i,x,S,2,1)):(ne(n,x,b,1,0),ne(s,y,S,3,2));else{P.length=0,F.length=0,I.length=0,ee.length=0,m&&(P.push(y),F.push(b),I.push(-1),ee.push(t)),m!==h&&(P.push(k[0]),F.push(A[0]),I.push(0),ee.push(j[0])),h&&(P.push(x),F.push(b),I.push(-1),ee.push(n)),h!==g&&(P.push(k[1]),F.push(A[1]),I.push(1),ee.push(j[1])),g&&(P.push(x),F.push(S),I.push(-1),ee.push(i)),g!==_&&(P.push(k[2]),F.push(A[2]),I.push(2),ee.push(j[2])),_&&(P.push(y),F.push(S),I.push(-1),ee.push(s)),_!==m&&(P.push(k[3]),F.push(A[3]),I.push(3),ee.push(j[3]));let e=P.length;w(e*3+8);for(let t=1;t<e-1;t++)te(0),te(t),te(t+1)}if(o){if(v===5)C>=.5?(re(0,1,x,b),re(2,3,y,S)):(re(0,3,y,b,!0),re(2,1,x,S,!0));else if(v===10)C>=.5?(re(1,2,x,S),re(3,0,y,b)):(re(1,0,x,b,!0),re(3,2,y,S,!0));else{let e=-1,t=-1;for(let n=0;n<4;n++)(n===0?m!==h:n===1?h!==g:n===2?g!==_:_!==m)&&(e<0?e=n:t=n);let n=0,r=0,i=0;m&&(n+=y,r+=b,i++),h&&(n+=x,r+=b,i++),g&&(n+=x,r+=S,i++),_&&(n+=y,r+=S,i++),ie(e,t,n/i,r/i)}}}function oe(e,t,n){let r=1/(Math.sqrt(e*e+t*t+n*n)||1);return[e*r,t*r,n*r]}function L(){let e=f-2,t=f-1;for(let[n,r]of[[p,3],[m,3],[h,3],[g,3],[_,1]])for(let i=0;i<r;i++){let a=n[e*r+i];n[e*r+i]=n[t*r+i],n[t*r+i]=a}}return f}_smoothGrad(e,t,n,r,i,a,o){let s=this.N,c=(t-this.ox)/$,l=(n-this.oy)/$,u=Math.floor(c),d=Math.floor(l);u>=s-1&&(u=s-2),d>=s-1&&(d=s-2),u<0&&(u=0),d<0&&(d=0);let f=c-u,p=l-d,m=(t,n,r)=>{let i=Math.min(s-1,t+1),a=Math.max(0,t-1),c=Math.min(s-1,n+1),l=Math.max(0,n-1),u=e[n*s+i],d=e[n*s+a],f=e[c*s+t],p=e[l*s+t];if(o){let e=o.arr,r=o.id;e[n*s+i]!==r&&(u=0),e[n*s+a]!==r&&(d=0),e[c*s+t]!==r&&(f=0),e[l*s+t]!==r&&(p=0)}r[0]=u-d,r[1]=f-p},h=[0,0],g=[0,0],_=[0,0],v=[0,0];m(u,d,h),m(u+1,d,g),m(u,d+1,_),m(u+1,d+1,v);let y=(h[0]*(1-f)+g[0]*f)*(1-p)+(_[0]*(1-f)+v[0]*f)*p,b=(h[1]*(1-f)+g[1]*f)*(1-p)+(_[1]*(1-f)+v[1]*f)*p,x=Math.hypot(y,b);x<1e-5&&(y=0,b=1,x=1),r[a]=-y/x,i[a]=-b/x}_wallDisp(e,t,n,r){if(r===0)return 0;let i=this.noise;return .17*i.noise3(e*.8,t*.8,n*.9+3)+.06*i.noise3(e*2.5,t*2.5,n*2.5)+(r===Fp.length-1?.04:.02)}update(){if(this.dirty.size===0)return;let e=10;for(let t of this.dirty){let n=this.chunks[t];if(n&&this._buildChunk(n),this.dirty.delete(t),--e<=0)break}}_markDirtySample(e,t){let n=this.NC;for(let r=-1;r<=0;r++)for(let i=-1;i<=0;i++){let a=e+i,o=t+r;if(a<0||o<0||a>=this.N-1||o>=this.N-1)continue;let s=Math.floor(a/Pp),c=Math.floor(o/Pp);this.dirty.add(c*n+s)}}densityAt(e,t){let n=this.N,r=(e-this.ox)/$,i=(t-this.oy)/$;if(r<0||i<0||r>=n-1||i>=n-1)return 0;let a=r|0,o=i|0,s=r-a,c=i-o,l=o*n+a,u=this.D;return(u[l]*(1-s)+u[l+1]*s)*(1-c)+(u[l+n]*(1-s)+u[l+n+1]*s)*c}solidAt(e,t){return this.densityAt(e,t)>=Np}normalAt(e,t,n){let r=$*.5,i=this.densityAt(e+r,t)-this.densityAt(e-r,t),a=this.densityAt(e,t+r)-this.densityAt(e,t-r),o=Math.hypot(i,a);return o<1e-6?(n.x=0,n.y=0,0):(n.x=-i/o,n.y=-a/o,o)}sampleIndexAt(e,t){let n=Math.round((e-this.ox)/$),r=Math.round((t-this.oy)/$);return n<0||r<0||n>=this.N||r>=this.N?-1:r*this.N+n}matAt(e,t){let n=Math.round((e-this.ox)/$),r=Math.round((t-this.oy)/$),i=0,a=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let o=n+t,s=r+e;if(o<0||s<0||o>=this.N||s>=this.N)continue;let c=s*this.N+o;if(this.D[c]<.2||!this.mat[c])continue;let l=t*t+e*e;l<a&&(a=l,i=this.mat[c])}return i}raycast(e,t,n,r,i,a){let o=$*.22,s=0;for(let c=0;c<=i;c+=o){let i=e+n*c,o=t+r*c;if(this.densityAt(i,o)>=.5){let i=s,o=c;for(let a=0;a<6;a++){let a=(i+o)/2;this.densityAt(e+n*a,t+r*a)>=.5?o=a:i=a}return a.x=e+n*o,a.y=t+r*o,a.t=o,!0}s=c}return!1}_gatherSegs(e,t,n){let r=this.N,i=this.D,a=Math.max(0,Math.floor((e-n-this.ox)/$)),o=Math.min(r-2,Math.floor((e+n-this.ox)/$)),s=Math.max(0,Math.floor((t-n-this.oy)/$)),c=Math.min(r-2,Math.floor((t+n-this.oy)/$)),l=0,u=this.segs,d=(e,t,n,r)=>{if(l>=64)return;let i=l*6;u[i]=e,u[i+1]=t,u[i+2]=n,u[i+3]=r,l++};for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=e*r+t,a=i[n],o=i[n+1],s=i[n+r+1],c=i[n+r],l=a>=Np,u=o>=Np,f=s>=Np,p=c>=Np,m=!!l|(u?2:0)|(f?4:0)|(p?8:0);if(m===0||m===15)continue;let h=this.ox+t*$,g=this.oy+e*$,_=h+$,v=g+$,y=[];l!==u&&(y[0]=[h+(Np-a)/(o-a)*$,g]),u!==f&&(y[1]=[_,g+(Np-o)/(s-o)*$]),f!==p&&(y[2]=[_-(Np-s)/(c-s)*$,v]),p!==l&&(y[3]=[h,v-(Np-c)/(a-c)*$]);let b=(a+o+s+c)*.25;if(m===5)b>=.5?(d(...y[0],...y[1]),d(...y[2],...y[3])):(d(...y[0],...y[3]),d(...y[2],...y[1]));else if(m===10)b>=.5?(d(...y[1],...y[2]),d(...y[3],...y[0])):(d(...y[1],...y[0]),d(...y[3],...y[2]));else{let e=[];for(let t=0;t<4;t++)y[t]&&e.push(y[t]);e.length===2&&d(e[0][0],e[0][1],e[1][0],e[1][1])}}return this.segCount=l,l}collideCircle(e,t,n,r){r.hit=!1,r.nx=0,r.ny=0,r.count=0;let i={x:0,y:0};for(let a=0;a<4;a++){if(this.densityAt(e.x,e.y)>=.5){if(this.normalAt(e.x,e.y,i),i.x===0&&i.y===0){i.x=e.x,i.y=e.y;let t=Math.hypot(i.x,i.y)||1;i.x/=t,i.y/=t}e.x+=i.x*$*.35,e.y+=i.y*$*.35;let n=t.x*i.x+t.y*i.y;n<0&&(t.x-=n*i.x,t.y-=n*i.y),r.hit=!0,r.nx+=i.x,r.ny+=i.y,r.count++;continue}let a=this._gatherSegs(e.x,e.y,n+$),o=-1,s=0,c=0,l=0,u=this.segs;for(let t=0;t<a;t++){let r=t*6,a=u[r],d=u[r+1],f=u[r+2],p=u[r+3],m=f-a,h=p-d,g=m*m+h*h,_=g>1e-9?((e.x-a)*m+(e.y-d)*h)/g:0;_=_<0?0:_>1?1:_;let v=a+m*_,y=d+h*_,b=e.x-v,x=e.y-y,S=Math.hypot(b,x);if(S<n){let e=n-S;e>s&&(s=e,o=t,S>1e-5?(c=b/S,l=x/S):(this.normalAt(v,y,i),c=i.x,l=i.y))}}if(o<0)break;e.x+=c*(s+.001),e.y+=l*(s+.001);let d=t.x*c+t.y*l;d<0&&(t.x-=d*c,t.y-=d*l),r.hit=!0,r.nx+=c,r.ny+=l,r.count++}if(r.hit){let e=Math.hypot(r.nx,r.ny)||1;r.nx/=e,r.ny/=e}return r}dig(e,t,n,r,i,a,o={}){let s=this.N,c=this.D,l=Math.max(1,Math.floor((e-n-this.ox)/$)),u=Math.min(s-2,Math.ceil((e+n-this.ox)/$)),d=Math.max(1,Math.floor((t-n-this.oy)/$)),f=Math.min(s-2,Math.ceil((t+n-this.oy)/$)),p=n*n,m=0,h=!1,g=0,_=0,v=0,y=o.tierFloor??.22;for(let n=d;n<=f;n++){let o=this.oy+n*$-t;for(let t=l;t<=u;t++){let l=n*s+t,u=c[l];if(u<=0)continue;let d=this.ox+t*$-e,f=d*d+o*o;if(f>p)continue;let b=this.mat[l],x=ap[b]||ap[1],S=1;x.tier>i&&(S=y**+(x.tier-i),h=!0),x.tier>m&&(m=x.tier);let C=1-f/p,w=x.hard*(this.ore[l]?1.25:1),T=r*C*S/w,E=u-T;E<0&&(E=0),u>=.5&&E<.5&&(a.broken.push(l),E=Math.min(E,.32),this.solidCount--),c[l]=E,g++,T>v&&u>=.3&&(v=T,_=b),this._markDirtySample(t,n)}}return a.blocked=h,a.touched=g,a.mat=_,a.hardest=m,a.broken.length}massFraction(){return this.solidCount/this.solidInitial}carve(e,t,n){let r={broken:[]};return this.dig(e,t,n,999,99,r,{tierFloor:1}),r.broken}buildFragments(e,t){let n=this.N,r=this.D,i=new Int16Array(n*n).fill(-1),a=[],o=0,s=0,c=0;for(let e=0;e<n*n;e++)r[e]>=.5&&(o+=e%n,s+=e/n|0,c++);if(c===0)return[];let l=o/c,u=s/c,d=Math.sqrt(c/Math.PI);for(let n=0;n<e;n++){let r=n/e*Math.PI*2+t.range(-.3,.3),i=n<3?t.range(0,.3):t.range(.35,.95);a.push([l+Math.cos(r)*d*i,u+Math.sin(r)*d*i])}let f=a.map(()=>[1e9,1e9,-1e9,-1e9]);for(let e=0;e<n;e++)for(let t=0;t<n;t++){let o=e*n+t;if(r[o]<=.01)continue;let s=0,c=1e18,l=t+this.noise.noise2(t*.15,e*.15)*4,u=e+this.noise.noise2(t*.15+50,e*.15)*4;for(let e=0;e<a.length;e++){let t=(a[e][0]-l)**2+(a[e][1]-u)**2;t<c&&(c=t,s=e)}i[o]=s;let d=f[s];t<d[0]&&(d[0]=t),e<d[1]&&(d[1]=e),t>d[2]&&(d[2]=t),e>d[3]&&(d[3]=e)}let p=[];for(let e=0;e<a.length;e++){let t=f[e];if(t[2]<t[0])continue;let o=this._meshRange(r,Math.max(0,t[0]-1),Math.min(n-1,t[2]+1),Math.max(0,t[1]-1),Math.min(n-1,t[3]+1),1,!0,1,!1,{arr:i,id:e});if(o<3)continue;let s=this._scratchToGeometry(o),c=new U(this.ox+a[e][0]*$,this.oy+a[e][1]*$,0);s.translate(-c.x,-c.y,0),s.computeBoundingSphere(),p.push({geometry:s,center:c,size:Math.sqrt((t[2]-t[0])*(t[3]-t[1]))*$})}return p}dispose(){for(let e of this.chunks)e.geo.dispose();this.backMesh&&this.backMesh.geometry.dispose(),this.chunks=[]}},Rp=`
attribute float aSize; attribute vec4 aColor; attribute float aRot;
uniform float uScale;
varying vec4 vColor; varying float vRot;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  vColor = aColor; vRot = aRot;
}`,zp=`
uniform sampler2D tMap; uniform float uAdd;
varying vec4 vColor; varying float vRot;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float s = sin(vRot), co = cos(vRot);
  c = vec2(c.x * co - c.y * s, c.x * s + c.y * co) + 0.5;
  vec4 t = texture2D(tMap, c);
  float a = t.a * vColor.a;
  if (a < 0.003) discard;
  gl_FragColor = uAdd > 0.5 ? vec4(vColor.rgb * a, 1.0) : vec4(vColor.rgb * t.rgb, a);
}`,Bp=class{constructor(e,t,n){this.n=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.rot=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.spin=new Float32Array(e),this.base=new Float32Array(e*3),this.cursor=0;let r=new wr;this.aPos=new lr(this.pos,3).setUsage($e),this.aCol=new lr(this.col,4).setUsage($e),this.aSize=new lr(this.size,1).setUsage($e),this.aRot=new lr(this.rot,1).setUsage($e),r.setAttribute(`position`,this.aPos),r.setAttribute(`aColor`,this.aCol),r.setAttribute(`aSize`,this.aSize),r.setAttribute(`aRot`,this.aRot),this.uniforms={uScale:{value:600},tMap:{value:n},uAdd:{value:+!!t}};let i=new Mo({vertexShader:Rp,fragmentShader:zp,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:t?2:1});this.points=new Ri(r,i),this.points.frustumCulled=!1,this.points.renderOrder=t?20:15,this.active=0}emit(e,t,n,r,i,a,o,s,c,l,u,d,f,p=0,m=0,h=0){let g=this.cursor;this.cursor=(this.cursor+1)%this.n,this.pos[g*3]=e,this.pos[g*3+1]=t,this.pos[g*3+2]=n,this.vel[g*3]=r,this.vel[g*3+1]=i,this.vel[g*3+2]=a,this.life[g]=o,this.max[g]=o,this.s0[g]=s,this.s1[g]=c,this.base[g*3]=l,this.base[g*3+1]=u,this.base[g*3+2]=d,this.a0[g]=f,this.grav[g]=p,this.drag[g]=m,this.spin[g]=h,this.rot[g]=Math.random()*6.28}update(e){let t=this.n;for(let n=0;n<t;n++){let t=this.life[n];if(t<=0){this.size[n]!==0&&(this.size[n]=0,this.col[n*4+3]=0);continue}t-=e,this.life[n]=t;let r=1-Math.max(0,t)/this.max[n],i=n*3,a=this.pos[i],o=this.pos[i+1],s=this.grav[n];if(s!==0){let t=Math.hypot(a,o)||1;this.vel[i]-=a/t*s*e,this.vel[i+1]-=o/t*s*e}let c=Math.exp(-this.drag[n]*e);this.vel[i]*=c,this.vel[i+1]*=c,this.vel[i+2]*=c,this.pos[i]+=this.vel[i]*e,this.pos[i+1]+=this.vel[i+1]*e,this.pos[i+2]+=this.vel[i+2]*e,this.size[n]=this.s0[n]+(this.s1[n]-this.s0[n])*r,this.rot[n]+=this.spin[n]*e;let l=r<.1?r/.1:1-(r-.1)/.9;this.col[n*4]=this.base[i],this.col[n*4+1]=this.base[i+1],this.col[n*4+2]=this.base[i+2],this.col[n*4+3]=this.a0[n]*Math.max(0,l)}this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aRot.needsUpdate=!0}clear(){this.life.fill(0)}},Vp=class{constructor(e){this.scene=e,this.add=new Bp(2600,!0,q.glow()),this.soft=new Bp(1600,!1,q.smoke()),this.dust=new Bp(1600,!1,q.glow()),e.add(this.add.points,this.soft.points,this.dust.points),this.debrisN=420;let t=Cf(.12,0,.35,5),n=new Po({roughness:.85,metalness:.05,flatShading:!0});this.debris=new Ei(t,n,this.debrisN),this.debris.instanceMatrix.setUsage($e),this.debris.castShadow=!0,this.debris.receiveShadow=!1,this.debris.frustumCulled=!1,this.dCol=new G;for(let e=0;e<this.debrisN;e++)this.debris.setColorAt(e,this.dCol.setRGB(.5,.5,.5));this.dState=[];for(let e=0;e<this.debrisN;e++)this.dState.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0,s:1});this.dCursor=0,this._m=new qt,this._q=new Ct,this._e=new rn,this._v=new U,this._sc=new U,this.zero=new qt().makeScale(0,0,0);for(let e=0;e<this.debrisN;e++)this.debris.setMatrixAt(e,this.zero);e.add(this.debris),this.rings=[];let r=new ni({map:q.ring(),transparent:!0,blending:2,depthWrite:!1});for(let t=0;t<10;t++){let t=new mi(new yo(1,1),r.clone());t.visible=!1,t.renderOrder=25,e.add(t),this.rings.push({m:t,life:0,max:1,size:1})}this.lights=[];for(let t=0;t<4;t++){let t=new Ss(0xffaa66,0,10,2);e.add(t),this.lights.push({l:t,life:0,max:1,peak:0})}this.terrain=null}setScale(e,t){let n=e/(2*Math.tan(t*Math.PI/360));this.add.uniforms.uScale.value=n,this.soft.uniforms.uScale.value=n,this.dust.uniforms.uScale.value=n}spark(e,t,n,r,i,a,o=.4,s=.12,c=8){let l=a;this.add.emit(e,t,n,r,i,J(-1,1),o,s,s*.3,l.r*2.2,l.g*2.2,l.b*2.2,1,c,1.5,0)}glow(e,t,n,r,i,a=.3,o=2){this.add.emit(e,t,n,0,0,0,a,r,r*1.6,i.r*o,i.g*o,i.b*o,1,0,0,0)}puff(e,t,n,r,i,a,o,s=1.2,c=.6){this.soft.emit(e,t,n,r,i,J(-.3,.3),s,a*.5,a,o.r,o.g,o.b,c,.5,2.2,J(-1,1))}mote(e,t,n,r,i,a,o,s=.8,c=.8,l=4){this.dust.emit(e,t,n,r,i,J(-.5,.5),s,a,a*.2,o.r,o.g,o.b,c,l,1,0)}debrisBurst(e,t,n,r,i,a,o=4,s=1){for(let c=0;c<i;c++){let i=this.dState[this.dCursor],c=this.dCursor;this.dCursor=(this.dCursor+1)%this.debrisN;let l=Math.atan2(r,n)+J(-1.1,1.1),u=o*J(.4,1.2);i.x=e+J(-.2,.2),i.y=t+J(-.2,.2),i.z=J(.2,1.1),i.vx=Math.cos(l)*u,i.vy=Math.sin(l)*u,i.vz=J(-1,2.5),i.rx=J(0,6),i.ry=J(0,6),i.rz=J(0,6),i.sx=J(-8,8),i.sy=J(-8,8),i.sz=J(-8,8),i.s=s*J(.45,1.25),i.life=i.max=J(1.2,2.6),this.dCol.setRGB(a.r*J(.75,1.15),a.g*J(.75,1.15),a.b*J(.75,1.15)),this.debris.setColorAt(c,this.dCol)}this.debris.instanceColor&&(this.debris.instanceColor.needsUpdate=!0)}shockwave(e,t,n,r=0xffffff,i=.5){let a=this.rings.find(e=>e.life<=0)||this.rings[0];a.m.position.set(e,t,1.3),a.m.material.color.set(r),a.life=a.max=i,a.size=n,a.m.visible=!0}flashLight(e,t,n,r=40,i=.35,a=10){let o=this.lights.reduce((e,t)=>e.life<t.life?e:t);o.l.position.set(e,t,2.2),o.l.color.set(n),o.l.distance=a,o.life=o.max=i,o.peak=r}explosion(e,t,n,r=new G(1,.55,.2)){let i=Math.round(18+n*10);for(let a=0;a<i;a++){let i=J(0,Math.PI*2),a=J(2,9)*n*.6;this.add.emit(e,t,J(.4,1.6),Math.cos(i)*a,Math.sin(i)*a,J(-2,3),J(.25,.6),J(.5,1.2)*n*.5,.05,r.r*2.2,r.g*1.8,r.b*1.5,1,0,3,0)}for(let r=0;r<10+n*3;r++){let r=J(0,Math.PI*2),i=J(.5,3)*n*.5;this.soft.emit(e,t,J(.5,1.5),Math.cos(r)*i,Math.sin(r)*i,J(0,1),J(1.2,2.4),n*.5,n*1.4,.22,.2,.2,.75,0,1.5,J(-1,1))}for(let n=0;n<26;n++){let n=J(0,Math.PI*2),i=J(6,16);this.spark(e,t,1.2,Math.cos(n)*i,Math.sin(n)*i,r,J(.3,.8),.14,10)}this.glow(e,t,1.4,n*2.2,r,.3,2),this.shockwave(e,t,n*3.2,r.getHex(),.45),this.flashLight(e,t,r,22*Math.min(2,n/2),.4,n*4)}update(e){this.add.update(e),this.soft.update(e),this.dust.update(e);let t=this.terrain,n=!1;for(let r=0;r<this.debrisN;r++){let i=this.dState[r];if(i.life<=0)continue;if(n=!0,i.life-=e,i.life<=0){this.debris.setMatrixAt(r,this.zero);continue}let a=Math.hypot(i.x,i.y)||1;i.vx-=i.x/a*18*e,i.vy-=i.y/a*18*e,i.vz-=i.z>.2?6*e:-2*e;let o=i.x+i.vx*e,s=i.y+i.vy*e;if(t&&t.densityAt(o,s)>=.5&&i.z>-.8&&i.z<1.1){let e={x:0,y:0};t.normalAt(o,s,e),e.x===0&&e.y===0&&(e.x=i.x/a,e.y=i.y/a);let n=i.vx*e.x+i.vy*e.y;n<0&&(i.vx-=1.5*n*e.x,i.vy-=1.5*n*e.y,i.vx*=.7,i.vy*=.7,i.sx*=.6,i.sy*=.6),o=i.x,s=i.y}i.x=o,i.y=s,i.z+=i.vz*e,i.z<-.9&&(i.z=-.9,i.vz=Math.abs(i.vz)*.3),i.rx+=i.sx*e,i.ry+=i.sy*e,i.rz+=i.sz*e;let c=i.s*Sd(i.life/.5,0,1);this._e.set(i.rx,i.ry,i.rz),this._q.setFromEuler(this._e),this._v.set(i.x,i.y,i.z),this._sc.set(c,c,c),this._m.compose(this._v,this._q,this._sc),this.debris.setMatrixAt(r,this._m)}n&&(this.debris.instanceMatrix.needsUpdate=!0);for(let t of this.rings){if(t.life<=0)continue;t.life-=e;let n=1-Math.max(0,t.life)/t.max,r=t.size*(.2+.8*n**.5);t.m.scale.set(r,r,r),t.m.material.opacity=(1-n)*.9,t.life<=0&&(t.m.visible=!1)}for(let t of this.lights)t.life<=0?t.l.intensity=0:(t.life-=e,t.l.intensity=t.peak*Math.max(0,t.life/t.max))}faceCamera(e){for(let t of this.rings)t.m.visible&&t.m.quaternion.copy(e.quaternion)}clear(){this.add.clear(),this.soft.clear(),this.dust.clear();for(let e=0;e<this.debrisN;e++)this.dState[e].life=0,this.debris.setMatrixAt(e,this.zero);this.debris.instanceMatrix.needsUpdate=!0;for(let e of this.rings)e.life=0,e.m.visible=!1;for(let e of this.lights)e.life=0,e.l.intensity=0}},Hp=class{constructor(e){this.root=document.createElement(`div`),this.root.className=`floaters`,e.appendChild(this.root),this.pool=[];for(let e=0;e<48;e++){let e=document.createElement(`div`);e.className=`floater`,e.style.display=`none`,this.root.appendChild(e),this.pool.push({e,life:0,max:1,x:0,y:0,vy:0,scale:1})}this.cursor=0,this._v=new U}spawn(e,t,n,r=``,i=1.1,a=1){let o=this.pool[this.cursor];this.cursor=(this.cursor+1)%this.pool.length,o.x=e+J(-.15,.15),o.y=t,o.life=o.max=i,o.scale=a,o.vy=1.6,o.e.textContent=n,o.e.className=`floater `+r,o.e.style.display=`block`}update(e,t,n,r,i){for(let a of this.pool){if(a.life<=0)continue;if(a.life-=e,a.life<=0){a.e.style.display=`none`;continue}a.x+=i.x*a.vy*e,a.y+=i.y*a.vy*e,a.vy*=Math.exp(-2.5*e),this._v.set(a.x,a.y,1.2).project(t);let o=(this._v.x*.5+.5)*n,s=(-this._v.y*.5+.5)*r,c=1-a.life/a.max,l=c<.12?.6+c/.12*.6:c<.2?1.2-(c-.12)/.08*.2:1;a.e.style.transform=`translate(${o.toFixed(1)}px, ${s.toFixed(1)}px) translate(-50%, -50%) scale(${(l*a.scale).toFixed(3)})`,a.e.style.opacity=c>.7?((1-c)/.3).toFixed(2):`1`}}clear(){for(let e of this.pool)e.life=0,e.e.style.display=`none`}};function Up(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new wr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Wp(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Wp(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Wp(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new lr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Gp(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,Kp(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>Kp(e,c,l));return h.setIndex(u),h}function Kp(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function qp(e){let t=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);return t}function Jp(e,t,n,r=1){let i=new qt().compose(new U(...t),new Ct().setFromEuler(new rn(...n)),new U(r,r,r)),a=qp(e);return a.applyMatrix4(i),a}var Yp=null;function Xp(){if(Yp)return Yp;Yp=[null];for(let e=1;e<sp.length;e++){let t=sp[e],n,r,i=new G(t.color);switch(t.kind){case`nugget`:n=Up([Jp(Cf(.15,1,.38,e*3),[0,0,0],[0,0,0]),Jp(Cf(.09,1,.3,e*5),[.13,.05,.03],[.5,.2,0])]),r=new Fo({color:i,metalness:t.metal,roughness:t.rough,clearcoat:.3,envMapIntensity:1.6,emissive:i.clone().multiplyScalar(t.emissive)});break;case`crystalnugget`:n=Up([Jp(Cf(.13,1,.3,77),[0,0,0],[0,0,0]),Jp(Tf(.05,.22,6),[.02,.08,0],[0,0,.3]),Jp(Tf(.04,.18,6),[-.06,.05,.02],[.2,0,-.6])]),r=new Fo({color:i,metalness:1,roughness:t.rough,clearcoat:1,envMapIntensity:2.2,flatShading:!0,emissive:i.clone().multiplyScalar(t.emissive)});break;case`hexgem`:n=Up([Jp(Tf(.07,.34,6),[0,-.12,0],[0,0,0]),Jp(Tf(.055,.26,6),[.08,-.1,.02],[.2,0,-.5]),Jp(Tf(.05,.24,6),[-.08,-.1,-.02],[-.2,0,.55]),Jp(Tf(.04,.18,6),[0,-.1,.07],[.6,0,0])]),r=new Fo({color:i,metalness:0,roughness:.03,clearcoat:1,flatShading:!0,envMapIntensity:2.6,iridescence:.3,emissive:i.clone().multiplyScalar(t.emissive),transparent:!0,opacity:.92});break;case`gem`:n=Up([Jp(new vo(.13,0),[0,0,0],[.3,.4,0],1),Jp(new vo(.08,0),[.12,-.04,.03],[.6,.1,.4],1),Jp(new vo(.07,0),[-.11,-.05,.02],[.1,.7,.2],1)]),r=new Fo({color:i,metalness:0,roughness:.02,clearcoat:1,flatShading:!0,envMapIntensity:2.8,iridescence:.2,emissive:i.clone().multiplyScalar(t.emissive),transparent:!0,opacity:.93});break;case`diamond`:n=qp(wf(.16,.24,10)),n.rotateX(.25),r=new Fo({color:i,metalness:0,roughness:0,clearcoat:1,flatShading:!0,envMapIntensity:4,iridescence:.6,iridescenceIOR:1.8,emissive:new G(.35,.45,.5),transparent:!0,opacity:.9});break;case`opal`:n=qp(new xo(.14,24,16)),n.scale(1.25,.8,.9),r=new Fo({color:i,metalness:.1,roughness:.1,clearcoat:1,iridescence:1,iridescenceIOR:2,iridescenceThicknessMinimum:200,iridescenceThicknessMaximum:900,envMapIntensity:2.4,emissive:i.clone().multiplyScalar(t.emissive)});break;case`unob`:n=Up([0,1,2,3,4].map(e=>Jp(Tf(.05,.3+e%2*.1,5),[Math.cos(e*1.3)*.04,-.12,Math.sin(e*1.3)*.04],[Math.cos(e*1.3)*.5,0,Math.sin(e*1.3)*.5]))),r=new Fo({color:i,metalness:.2,roughness:.05,clearcoat:1,flatShading:!0,emissive:i.clone().multiplyScalar(t.emissive),envMapIntensity:2});break;case`cheese`:{let e=new Oa;e.moveTo(0,0),e.lineTo(.32,0),e.lineTo(0,.2),e.lineTo(0,0);let t=new po(e,{depth:.18,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2});t.center(),t=qp(t);let a=t.attributes.position,o=new Float32Array(a.count*3),s=[[.05,.02,.09],[-.06,-.04,.1],[0,-.06,-.06],[-.1,0,-.09],[.1,-.05,0]];for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=a.getZ(e),i=1;for(let e of s){let a=Math.hypot(t-e[0],n-e[1],r-e[2]);a<.05&&(i=Math.min(i,.55+a*5))}o.set([i,i*.95,i*.8],e*3)}t.setAttribute(`color`,new lr(o,3)),n=t,r=new Fo({color:i,vertexColors:!0,roughness:.55,metalness:0,sheen:.5,sheenColor:new G(1,.95,.7),emissive:i.clone().multiplyScalar(.06)});break}}n.computeBoundingSphere(),n.attributes.normal||n.computeVertexNormals(),Yp.push({geo:n,mat:r,ore:t})}return Yp}var Zp=sp.length,Qp=null;function $p(){if(Qp)return Qp;let e=new Ji(.13,.13,.035,24);return e.rotateX(Math.PI/2),new So(.125,.012,6,24),Qp={geo:e,mat:new Po({color:0xffcf40,metalness:1,roughness:.18,emissive:3809792,envMapIntensity:1.6})},Qp}var em=class{constructor(e,t){this.terrain=t,this.scene=e;let n=Xp(),r=Array(sp.length).fill(0),i=t;for(let e=0;e<i.ore.length;e++)i.ore[e]&&r[i.ore[e]]++;this.meshes=[null],this.inst=new Int32Array(i.ore.length).fill(-1),this.samplesOf=[null];let a=new qt,o=new Ct,s=new rn,c=new U,l=new U;for(let t=1;t<sp.length;t++){if(!r[t]){this.meshes.push(null),this.samplesOf.push([]);continue}let i=new Ei(n[t].geo,n[t].mat,r[t]);i.castShadow=!1,i.receiveShadow=!0,this.meshes.push(i),this.samplesOf.push([]),e.add(i)}let u=Array(sp.length).fill(0);for(let e=0;e<i.ore.length;e++){let t=i.ore[e];if(!t)continue;let n=e%i.N,r=e/i.N|0,d=pd(n,r),f=pd(r+5,n+9);l.set(i.sx(n)+(d-.5)*.2,i.sy(r)+(f-.5)*.2,1+i.capH[e]-.02),s.set(d*6.28,f*6.28,(d+f)*3.1),o.setFromEuler(s);let p=.85+d*.5;c.set(p,p,p),a.compose(l,o,c),this.meshes[t].setMatrixAt(u[t],a),this.inst[e]=u[t],this.samplesOf[t].push(e),u[t]++}for(let e of this.meshes)e&&(e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere());this.zero=new qt().makeScale(0,0,0),this.twinkleT=0}remove(e){let t=this.terrain.ore[e];if(!t||this.inst[e]<0)return;let n=this.meshes[t];n.setMatrixAt(this.inst[e],this.zero),n.instanceMatrix.needsUpdate=!0,this.inst[e]=-1}twinkle(e,t,n,r){if(this.twinkleT-=e,this.twinkleT>0)return;this.twinkleT=.06;let i=this.terrain;for(let e=7;e<sp.length;e++){let a=this.samplesOf[e];if(!a.length)continue;let o=a[Math.random()*a.length|0];if(this.inst[o]<0||i.D[o]<.5)continue;let s=i.sx(o%i.N),c=i.sy(o/i.N|0);if(Math.abs(s-n)>14||Math.abs(c-r)>14)continue;let l=new G(sp[e].color);t.glow(s+J(-.1,.1),c+J(-.1,.1),1.15,.5,l,.35,2.2)}}dispose(){for(let e of this.meshes)e&&(this.scene.remove(e),e.dispose())}},tm=class{constructor(e){this.scene=e;let t=Xp();this.meshes=[null];for(let n=1;n<=Zp;n++){let r=n===Zp?$p():t[n],i=new Ei(r.geo,r.mat,160);i.instanceMatrix.setUsage($e),i.castShadow=!0,i.frustumCulled=!1,i.count=0,e.add(i),this.meshes.push(i)}this.cap=160,this.list=[],this.free=[],this._m=new qt,this._q=new Ct,this._e=new rn,this._p=new U,this._s=new U,this.counts=Array(Zp+1).fill(0)}static get COIN(){return Zp}spawn(e,t,n,r,i,a,o={}){if(this.list.length>700)return null;let s=this.free.pop()||{};return s.type=e,s.x=t,s.y=n,s.z=o.z??.6,s.vx=r,s.vy=i,s.vz=J(-1,2),s.rx=J(0,6),s.ry=J(0,6),s.sx=J(-6,6),s.sy=J(-6,6),s.age=0,s.value=a,s.auto=!!o.auto,s.delay=o.delay??.3,s.dead=!1,s.scale=o.scale??1,s.eaten=!1,this.list.push(s),s}update(e,t,n,r,i,a){let o=n.pos.x,s=n.pos.y,c={x:0,y:0};for(let l of this.list){l.age+=e;let u=o-l.x,d=s-l.y,f=Math.hypot(u,d),p=l.age>l.delay&&(l.auto||f<r)&&n.alive;if(p){let t=(l.auto?34:26)+l.age*14;l.vx+=u/(f||1)*t*e,l.vy+=d/(f||1)*t*e;let n=Math.exp(-3.5*e);l.vx*=n,l.vy*=n,l.z+=(.4-l.z)*Math.min(1,6*e),l.auto&&a&&Math.random()<.35&&a.glow(l.x,l.y,l.z,.35,new G(sp[l.type]?sp[l.type].color:0xffcf40),.25,1.6)}else{let t=Math.hypot(l.x,l.y)||1;l.vx-=l.x/t*16*e,l.vy-=l.y/t*16*e,l.z+=(.5-l.z)*Math.min(1,2*e)}let m=l.x+l.vx*e,h=l.y+l.vy*e;if(!p&&t.densityAt(m,h)>=.5){if(t.normalAt(m,h,c),c.x===0&&c.y===0){let e=Math.hypot(l.x,l.y)||1;c.x=l.x/e,c.y=l.y/e}let e=l.vx*c.x+l.vy*c.y;e<0&&(l.vx-=1.45*e*c.x,l.vy-=1.45*e*c.y,l.vx*=.6,l.vy*=.6,l.sx*=.7,l.sy*=.7),m=l.x,h=l.y,t.densityAt(l.x,l.y)>=.5&&(l.x+=c.x*.08,l.y+=c.y*.08)}l.x=m,l.y=h,l.rx+=l.sx*e,l.ry+=l.sy*e,p&&f<.62&&(l.dead=!0,i(l))}this.counts.fill(0);let l=0;for(let e=0;e<this.list.length;e++){let t=this.list[e];if(t.dead){this.free.push(t);continue}this.list[l++]=t;let n=this.meshes[t.type],r=this.counts[t.type];if(r>=this.cap)continue;this._e.set(t.rx,t.ry,0),this._q.setFromEuler(this._e);let i=Math.min(1,t.age*6)*t.scale*(t.type===Zp?1:1.1);this._p.set(t.x,t.y,t.z),this._s.set(i,i,i),this._m.compose(this._p,this._q,this._s),n.setMatrixAt(r,this._m),this.counts[t.type]=r+1}this.list.length=l;for(let e=1;e<=Zp;e++){let t=this.meshes[e];t.count=this.counts[e],this.counts[e]&&(t.instanceMatrix.needsUpdate=!0)}}clear(){for(let e of this.list)this.free.push(e);this.list.length=0;for(let e=1;e<=Zp;e++)this.meshes[e].count=0}},nm=class{constructor(){this.jelly=new Af({color:7270474,helmet:!0,jetpack:!0,antenna:!0,eyeColor:2849791}),this.root=this.jelly.root,this.pos=new H(0,10),this.vel=new H,this.radius=.42,this.up=new H(0,1),this.right=new H(1,0),this.grounded=!1,this.groundN=new H(0,1),this.coyote=0,this.jumpBuf=0,this.jetDelay=0,this.fuel=2,this.fuelMax=2,this.fuelRegenDelay=0,this.jetting=!1,this.control=!0,this.alive=!0,this.stun=0,this.gravity=22,this.speed=6.2,this.thrust=36,this.aimAngle=0,this.side=1,this.toolPivot=new W,this.root.add(this.toolPivot),this.tool=null,this.toolKey=null,this.swing=0,this.swingT=0,this.recoil=0,this.prevVel=new H,this.accelLocal=new H,this.info={},this.airTime=0,this.lastLandSpeed=0,this.facing=0,this.digging=!1,this.effort=0}setTool(e){this.toolKey!==e&&(this.tool&&this.toolPivot.remove(this.tool.group),this.tool=Ff(e),this.toolKey=e,this.tool.group.position.set(.18,0,0),this.toolPivot.add(this.tool.group))}get center(){return this.pos}toolTipWorld(e){return this.tool.tip.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.tool.tip.matrixWorld),e}update(e,t,n,r,i,a){let o=this.pos.length();o>1e-4?this.up.set(this.pos.x/o,this.pos.y/o):this.up.set(0,1),this.right.set(this.up.y,-this.up.x);let s=this.up,c=this.right,l=this.control&&this.stun<=0,u=l?t.moveX:0;if(this.stun-=e,this.grounded){let t=this.groundN,n=t.y,r=-t.x,i=this.vel.x*n+this.vel.y*r,a=this.vel.x*t.x+this.vel.y*t.y,o=u*this.speed,s=70*e;i+=Sd(o-i,-s,s),u===0&&(i*=Math.exp(-16*e)),this.vel.set(n*i+t.x*a,r*i+t.y*a)}else{let t=this.vel.x*c.x+this.vel.y*c.y,n=t+Sd(u*this.speed*1.05-t,-26*e,26*e);(u!==0||Math.abs(t)>this.speed)&&this.vel.addScaledVector(c,n-t)}if(l&&t.jumpPressed&&(this.jumpBuf=.14),this.jumpBuf-=e,this.coyote-=e,this.jetDelay-=e,this.jumpBuf>0&&this.coyote>0){let e=this.vel.dot(s);this.vel.addScaledVector(s,8.8-Math.min(e,0)*0-e),this.coyote=0,this.jumpBuf=0,this.jetDelay=.18,this.grounded=!1,this.jelly.stretch(5),a.jump()}this.jetting=l&&t.jump&&!this.grounded&&this.fuel>0&&this.jetDelay<=0,this.jetting&&(this.vel.addScaledVector(s,this.thrust*e),this.vel.addScaledVector(c,u*this.thrust*.3*e),this.fuel=Math.max(0,this.fuel-e),this.fuelRegenDelay=.3),this.grounded&&(this.fuelRegenDelay-=e,this.fuelRegenDelay<=0&&(this.fuel=Math.min(this.fuelMax,this.fuel+e*this.fuelMax*.9))),this.jelly.thrust+=(+!!this.jetting-this.jelly.thrust)*Math.min(1,e*14),a.loop(`jet`,this.jetting,1),this.vel.addScaledVector(s,-this.gravity*e);let d=this.vel.length();d>28&&this.vel.multiplyScalar(28/d);let f=Math.max(1,Math.ceil(d*e/.14)),p=e/f,m=!1,h=new H,g=this.vel.clone();for(let e=0;e<f;e++){this.pos.addScaledVector(this.vel,p),r.collideCircle(this.pos,this.vel,this.radius,this.info),this.info.hit&&(m=!0,h.x+=this.info.nx,h.y+=this.info.ny);let e=this.pos.length(),t=i+this.radius;if(e<t){let n=e>1e-4?this.pos.x/e:0,r=e>1e-4?this.pos.y/e:1;this.pos.set(n*t,r*t);let i=this.vel.x*n+this.vel.y*r;i<0&&this.vel.set(this.vel.x-i*n,this.vel.y-i*r),m=!0,h.x+=n,h.y+=r}}let _=this.grounded;if(this.grounded=!1,m){h.normalize();let e=this.pos.length()||1,t=new H(this.pos.x/e,this.pos.y/e);h.dot(t)>.35&&(this.grounded=!0,this.groundN.copy(h))}if(this.grounded){if(this.coyote=.12,!_){let e=-g.dot(this.groundN);e>3&&(this.jelly.land(e*.6),a.land(Math.min(1.5,e/10)),this.lastLandSpeed=e)}this.airTime=0}else this.airTime+=e;let v=this.pos.length()||1,y=this.pos.x/v,b=this.pos.y/v,x=Math.atan2(b,y)-Math.PI/2;this.root.position.set(this.pos.x-y*this.radius,this.pos.y-b*this.radius,0),this.root.rotation.z=x;let S=(this.vel.x-this.prevVel.x)/Math.max(e,.001),C=(this.vel.y-this.prevVel.y)/Math.max(e,.001);this.prevVel.copy(this.vel);let w=b,T=-y;this.accelLocal.set(S*w+C*T,S*y+C*b+this.gravity*+!!this.grounded),this.accelLocal.clampLength(0,60);let E=(n.x-this.pos.x)*w+(n.y-this.pos.y)*T,D=(n.x-this.pos.x)*y+(n.y-this.pos.y)*b-.1,O=Math.atan2(D,E);this.aimAngle+=kd(this.aimAngle,O)*Math.min(1,e*22),E>.15?this.side=1:E<-.15&&(this.side=-1);let k=this.vel.x*w+this.vel.y*T,A=Math.abs(u)>.1?Math.sign(u)*.5:this.side*.28;this.facing+=(A-this.facing)*Math.min(1,e*10),this.jelly.yaw.rotation.y=this.facing,this.jelly.walkAmt+=((this.grounded&&Math.abs(k)>.6?Math.min(1,Math.abs(k)/this.speed):0)-this.jelly.walkAmt)*Math.min(1,e*10),this.jelly.setLook(Math.cos(this.aimAngle)*.9,Math.sin(this.aimAngle)*.9);let j=!this.grounded&&this.vel.dot(this.up)<-9;this.jelly.mouthT=this.jetting||j?.75:this.effort>.1?.3:0,this.jelly.lidBase=this.effort>.1?.25:0,this.effort*=Math.exp(-4*e),this.jelly.update(e,this.accelLocal),this.toolPivot.position.set(this.side*.3,.42+this.jelly.squash.position.y,.32);let M=this.aimAngle;M+=this.swing*this.side*-1*(Math.cos(this.aimAngle)>=0?1:-1),this.toolPivot.rotation.set(0,0,M);let N=Math.cos(this.aimAngle)<0;this.toolPivot.scale.set(1,N?-1:1,1),this.tool.group.position.x=.18-this.recoil*.12,this.recoil*=Math.exp(-14*e);for(let t of this.jelly.arms){let n=t.side===this.side?M+Math.PI/2-this.facing*.2:t.side*(.35+(this.grounded?0:.9)+Math.sin(performance.now()*.004)*.06);t.pivot.rotation.z+=kd(t.pivot.rotation.z,n)*Math.min(1,e*18)}}applyImpulse(e,t,n=.25){this.vel.x+=e,this.vel.y+=t,this.stun=Math.max(this.stun,n),this.grounded=!1,this.jelly.impulse(-e*.05,-t*.05)}},rm=class{constructor(e,t){this.keys=new Set,this.pressed=new Set,this.mouse={x:0,y:0,down:!1,right:!1,rightPressed:!1,moved:!1},this.touch={active:!1,moveX:0,jet:!1,dig:!1,digX:0,digY:0,bomb:!1},this.isTouch=!1,this.enabled=!0,this.onFirstInput=null;let n=()=>{if(this.onFirstInput){let e=this.onFirstInput;this.onFirstInput=null,e()}},r=[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`];window.addEventListener(`keydown`,e=>{n(),r.includes(e.code)&&e.preventDefault(),this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code)}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>{this.keys.clear(),this.mouse.down=!1,this.mouse.right=!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`&&(n(),e.button===0&&(this.mouse.down=!0),e.button===2&&(this.mouse.right=!0,this.mouse.rightPressed=!0),this.mouse.x=e.clientX,this.mouse.y=e.clientY)}),window.addEventListener(`pointerup`,e=>{e.pointerType!==`touch`&&(e.button===0&&(this.mouse.down=!1),e.button===2&&(this.mouse.right=!1))}),window.addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.moved=!0)}),this._setupTouch(e,t,n)}_setupTouch(e,t,n){let r=document.createElement(`div`);r.className=`touch-controls`,r.innerHTML=`
      <div class="tc-stick"><div class="tc-knob"></div></div>
      <div class="tc-btn tc-jet">JET</div>
      <div class="tc-btn tc-bomb">💣</div>`,t.appendChild(r),this.tcEl=r;let i=r.querySelector(`.tc-stick`),a=r.querySelector(`.tc-knob`),o=r.querySelector(`.tc-jet`),s=r.querySelector(`.tc-bomb`),c=null,l=null,u=0,d=0,f=()=>{this.isTouch||(this.isTouch=!0,document.body.classList.add(`is-touch`))};window.matchMedia&&matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches&&f(),i.addEventListener(`touchstart`,e=>{n(),f(),c=e.changedTouches[0].identifier;let t=i.getBoundingClientRect();u=t.left+t.width/2,d=t.top+t.height/2,e.preventDefault()},{passive:!1}),o.addEventListener(`touchstart`,e=>{n(),f(),this.touch.jet=!0,this.pressed.add(`Space`),e.preventDefault()},{passive:!1}),o.addEventListener(`touchend`,e=>{this.touch.jet=!1,e.preventDefault()},{passive:!1}),s.addEventListener(`touchstart`,e=>{n(),f(),this.mouse.rightPressed=!0,e.preventDefault()},{passive:!1}),e.addEventListener(`touchstart`,e=>{n(),f();for(let t of e.changedTouches)l===null&&(l=t.identifier,this.touch.dig=!0,this.touch.digX=t.clientX,this.touch.digY=t.clientY,this.mouse.x=t.clientX,this.mouse.y=t.clientY);e.preventDefault()},{passive:!1}),window.addEventListener(`touchmove`,e=>{for(let t of e.changedTouches)if(t.identifier===c){let e=t.clientX-u,n=t.clientY-d,r=Math.min(50,Math.hypot(e,n)),i=Math.atan2(n,e);a.style.transform=`translate(${Math.cos(i)*r}px, ${Math.sin(i)*r}px)`,this.touch.moveX=Math.abs(e)>10?Math.max(-1,Math.min(1,e/45)):0,this.touch.stickUp=n<-30}else t.identifier===l&&(this.touch.digX=t.clientX,this.touch.digY=t.clientY,this.mouse.x=t.clientX,this.mouse.y=t.clientY)},{passive:!0});let p=e=>{for(let t of e.changedTouches)t.identifier===c&&(c=null,a.style.transform=``,this.touch.moveX=0,this.touch.stickUp=!1),t.identifier===l&&(l=null,this.touch.dig=!1)};window.addEventListener(`touchend`,p),window.addEventListener(`touchcancel`,p)}get moveX(){let e=0;return(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--e,(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(e+=1),this.touch.moveX&&(e=this.touch.moveX),e}get jump(){return this.keys.has(`Space`)||this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`)||this.touch.jet||this.touch.stickUp}get jumpPressed(){return this.pressed.has(`Space`)||this.pressed.has(`KeyW`)||this.pressed.has(`ArrowUp`)}get dig(){return this.mouse.down||this.touch.dig}get bombPressed(){return this.mouse.rightPressed||this.pressed.has(`KeyQ`)||this.pressed.has(`KeyE`)}get pausePressed(){return this.pressed.has(`Escape`)||this.pressed.has(`KeyP`)}endFrame(){this.pressed.clear(),this.mouse.rightPressed=!1}};function im(e){return Math.sin(+e)*.5+Math.sin(e*2.31+1.3)*.3+Math.sin(e*4.77+2.1)*.2}var am=class{constructor(e){this.camera=e,this.pos=new H,this.tPos=new H,this.roll=0,this.tRoll=0,this.dist=15,this.tDist=15,this.trauma=0,this.shakeMul=1,this.t=0,this.followK=7,this.rollK=3.2,this.zoomK=2.4,this.shakeOff=new H,this.kick=new H}snap(){this.pos.copy(this.tPos),this.roll=this.tRoll,this.dist=this.tDist}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}punch(e,t){this.kick.x+=e,this.kick.y+=t}update(e){this.t+=e,this.pos.lerp(this.tPos,1-Math.exp(-this.followK*e)),this.roll+=kd(this.roll,this.tRoll)*(1-Math.exp(-this.rollK*e)),this.dist+=(this.tDist-this.dist)*(1-Math.exp(-this.zoomK*e)),this.trauma=Math.max(0,this.trauma-e*1.5),this.kick.multiplyScalar(Math.exp(-12*e));let t=this.trauma*this.trauma*this.shakeMul,n=this.t*23,r=im(n)*.7*t+this.kick.x,i=im(n+17.3)*.7*t+this.kick.y,a=im(n+41.1)*.035*t;this.shakeOff.set(r,i);let o=this.camera;o.position.set(this.pos.x+r,this.pos.y+i,this.dist),o.rotation.set(0,0,this.roll+a),o.updateMatrixWorld()}},om=[0,op.regolith,op.stone,op.basalt,op.ironstone,op.obsidian,op.crystal,op.neutronium];function sm(e){let t=e%5==0;return{R:Math.min(42,11.5+e*1.55)*(t?1.12:1),maxTier:e===1?1:Math.min(7,2+Math.floor((e-1)/2)),time:Math.min(210,72+e*4.5+(t?20:0)),isBoss:t}}function cm(e,t){return e%5==0?`boss`:e<=2?`standard`:t.weighted([[`standard`,4],[`golden`,1.2],[`icy`,1.3],[`hollow`,1.4],[`junk`,1.2],[`boom`,1.3],[`magma`,e>=5?1.2:0]])}function lm(e,t,n){return t===`boss`?n.pick(bp):n.pick(yp)}function um(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function dm(e){return[um((e>>16&255)/255),um((e>>8&255)/255),um((e&255)/255)]}function fm({level:e,type:t,seed:n,luck:r=0,owned:i=new Set,scannerLvl:a=0}){let o=new fd(n),s=new gd(n*7+3),c=sm(e),l=c.R,u=(Math.ceil((l*2*1.22+6)/$)|1)+2,d=new Lp(u,s),f=d.D,p=[];for(let e=0;e<4+Math.floor(l/6);e++)p.push([o.range(0,Math.PI*2),o.range(.05,.2),o.range(.03,.08)]);let m=t===`boss`?.07:.13,h=e=>{let t=Math.cos(e),n=Math.sin(e),r=1+m*s.fbm2(t*1.1+5,n*1.1+5,3)+.04*s.noise2(t*3.3+1,n*3.3-2);for(let[t,n,i]of p){let a=Math.abs((e-t+Math.PI*3)%(Math.PI*2)-Math.PI);r-=i*Math.exp(-(a*a)/(n*n))}return l*r},g=1.8+Math.min(1,e*.04),_=t===`hollow`?2.2:e===1?.4:1,v=[],y=Math.round((2+l/7)*_);for(let e=0;e<y;e++){let e=o.range(0,Math.PI*2),n=o.range(.32,.8)*l;v.push([Math.cos(e)*n,Math.sin(e)*n,o.range(1.2,2.2+l*.04)*(t===`hollow`?1.3:1)])}let b=[];for(let e=1;e<=c.maxTier;e++)b.push(e);let x=b.map(e=>{let n=om[e];return t===`icy`&&(e===1||e===2)&&(n=op.ice),t===`magma`&&(e===3||e===4)&&(n=op.magma),t===`junk`&&e===3&&(n=op.scrap),t===`golden`&&(e===2||e===3)&&(n=op.goldstone),n}),S=b.map((e,t)=>t===0?.65:1),C=S.reduce((e,t)=>e+t,0),w=[],T=0;for(let e of S)T+=e/C,w.push(T);let E=u*u,D=new Int8Array(E).fill(-1),O=new Uint8Array(E);for(let e=0;e<u;e++)for(let t=0;t<u;t++){let n=e*u+t,r=d.sx(t),i=d.sy(e),a=Math.hypot(r,i),o=h(Math.atan2(i,r)),c=Sd((o-a)/($*1.3)+.5,0,1);if(c<=0){f[n]=0;continue}a<g+.6&&(c*=wd(g,g+.6,a));let l=a/o;if(l>.3&&l<.86){let e=Math.abs(s.noise2(r*.075+30,i*.075-12)),t=.045*_*wd(.3,.45,l)*wd(.86,.72,l);e<t&&(c=Math.min(c,e/t*.6),O[n]=1)}for(let e of v){let t=Math.hypot(r-e[0],i-e[1]),a=e[2]*(1+.25*s.noise2(r*.4,i*.4));t<a&&(c=Math.min(c,Sd((t/a-.75)*2,0,1)*.9),O[n]=1)}f[n]=c;let p=1-l+.05*s.noise2(r*.12+3,i*.12+9)+.02*s.noise2(r*.5,i*.5),m=g/o;p=Sd(p/(1-m*1.4),0,.9999);let y=0;for(;y<w.length-1&&p>w[y];)y++;D[n]=y,d.mat[n]=x[y]}let k=.085+Math.min(.03,e*.002)+(t===`golden`?.03:0);for(let e=1;e<u-1;e++)for(let n=1;n<u-1;n++){let i=e*u+n;if(f[i]<.9)continue;let a=d.sx(n),c=d.sy(e);if(Math.hypot(a,c)<g+.8)continue;let l=s.noise2(a*.16+100,c*.16-50),p=l>.42?.42:l>.25?k*.8:k*.22;if(o.next()>p)continue;let m=lp[Math.min(7,b[D[i]]||1)];t===`golden`&&(m=m.map(([e,t])=>[e,e===`gold`||e===`platinum`?t*3+2:t])),t===`icy`&&(m=m.map(([e,t])=>[e,e===`diamond`||e===`sapphire`?t*2+.3:t]));let h=m.map(([e,t])=>[e,t*(1+r*.2*(sp[cp[e]].value>50))]);d.ore[i]=cp[o.weighted(h)]}let A=[0,0,0];for(let e=0;e<u;e++)for(let t=0;t<u;t++){let n=e*u+t,r=d.mat[n]||op.regolith,i=ap[r],a=dm(i.color),o=d.sx(t),c=d.sy(e),l=Math.hypot(o,c),f=pd(t*3+7,e*5+11),p=s.noise2(o*.09+40,c*.09+40),m=1+.09*Math.sin(l*2.1+s.noise2(o*.2,c*.2)*3),g=(.86+f*.22)*(1+p*.14)*m;A[0]=a[0]*g,A[1]=a[1]*g,A[2]=a[2]*g,A[0]*=1+p*.05,A[2]*=1-p*.05;let _=i.glow;if(r===op.magma){let e=Math.abs(s.noise2(o*.35+9,c*.35-9));e<.09?(A[0]=1,A[1]=.32,A[2]=.05,_=1.6*(1-e/.09)):_=0}else if(r===op.crystal){let e=Math.abs(s.noise2(o*.3-4,c*.3+4));_=e<.1?.9:.15,e<.1&&(A[0]*=1.4,A[1]*=1.2,A[2]*=1.8)}else r===op.neutronium?_=Math.sin(o*3+c*2)>.9?.8:.15:r===op.ice&&(A[0]*=.95+f*.1,A[2]*=1.05);let v=null;for(let n=-1;n<=1&&!v;n++)for(let r=-1;r<=1;r++){let i=(e+n)*u+(t+r);if(i>=0&&i<E&&d.ore[i]){v=sp[d.ore[i]];break}}if(v){let e=dm(v.color),t=d.ore[n]?.45:.18;A[0]=A[0]*(1-t)+e[0]*t*.6,A[1]=A[1]*(1-t)+e[1]*t*.6,A[2]=A[2]*(1-t)+e[2]*t*.6,v.emissive>.1&&(_=Math.max(_,.12))}let y=h(Math.atan2(c,o)),b=wd(y-1.6,y,l);A[0]*=1+b*.15,A[1]*=1+b*.13,A[2]*=1+b*.1,d.col[n*3]=A[0],d.col[n*3+1]=A[1],d.col[n*3+2]=A[2],d.surf[n*3]=i.rough,d.surf[n*3+1]=i.metal,d.surf[n*3+2]=_}let j=[],M=[],N=(e,t,n)=>M.every(([r,i])=>Math.hypot(r-e,i-t)>n);function P(e,t,n,r={},i=2.6){for(let a=0;a<80;a++){let a=o.range(0,Math.PI*2),s=h(a),c=o.range(t,n)*s,l=Math.cos(a)*c,p=Math.sin(a)*c;if(c<g+2)continue;let m=d.sampleIndexAt(l,p);if(m<0||f[m]<.95||!N(l,p,i))continue;let _=Math.round(d.toI(l)),v=Math.round(d.toJ(p));for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)d.ore[(v+e)*u+_+t]=0;M.push([l,p]);let y={kind:e,x:l,y:p,k:m,depth:1-c/s,...r};return j.push(y),y}return null}let F=l/14,I=(e,t=1)=>Math.max(0,Math.round(e*F*t+o.range(-.4,.6))),ee=t===`junk`,te=t===`boom`;for(let e=0;e<I(1.2,ee?2.5:1);e++)P(`chest`,.25,.8,{tier:o.int(1,3)});let ne=Math.max(1,I(1,ee?2.5:1)+ +(e===1)),re=gp.map(t=>[t,(i.has(t.key)?.25:1.5)/t.rarity**(1.25-r*.05)*(t.rarity>=3&&e<4?.2:1)]);for(let e=0;e<ne;e++){let e=o.weighted(re),t=e.rarity>=3;P(`artifact`,t?.15:.3,t?.55:.82,{art:e.key})}for(let t=0;t<I(1.6,te?4:1)+ +(e>=2);t++)P(`tnt`,.2,.85);for(let e=0;e<I(1.2,te?4:1);e++)P(`gas`,.25,.85);for(let e=0;e<I(1.8);e++)P(`fuel`,.2,.9);for(let e=0;e<I(1)+1;e++)P(`time`,.2,.7);for(let e=0;e<I(1.2);e++)P(`mystery`,.2,.85);for(let e=0;e<I(1.2);e++)P(`bombs`,.25,.9);let ie=[];if(e>=2||t===`hollow`)for(let e of v)o.chance(t===`hollow`?.9:.45)&&ie.push({x:e[0],y:e[1],golden:o.chance(.07+r*.03)});let ae=null;if(t===`boss`){let e=Math.PI/2+o.range(-.4,.4);ae={angle:e,edge:h(e)}}let oe=lm(e,t,o),L=`${2026+Math.floor(e/12)}-${String.fromCharCode(65+n%26)}${String.fromCharCode(65+(n>>5)%26)}${e}`;return{terrain:d,R:l,Rfn:h,coreR:g,objects:j,critterSpawns:ie,face:ae,name:oe,designation:L,type:t,params:c,layerMat:x,rng:o,seed:n}}function pm(e,t){let{R:n,Rfn:r,rng:i,terrain:a}=e,o=new xo(1,Math.min(220,80+Math.round(n*3)),Math.min(110,40+Math.round(n*1.5)));o.deleteAttribute(`uv`),o.deleteAttribute(`normal`),o=Gp(o,1e-4);let s=o.attributes.position,c=a.noise,l=[];for(let e=0;e<18+n;e++)l.push([new U(i.range(-1,1),i.range(-1,1),i.range(-1,.3)).normalize(),i.range(.04,.16)]);let u=n*.6,d=new Float32Array(s.count*3),f=new Float32Array(s.count*3),p=new Float32Array(s.count),m=new U,h=dm(ap[e.layerMat[0]].color);for(let e=0;e<s.count;e++){m.fromBufferAttribute(s,e).normalize();let t=r(Math.atan2(m.y,m.x))*.985,n=.035*c.noise3(m.x*2.2,m.y*2.2,m.z*2.2)+.015*c.noise3(m.x*6,m.y*6,m.z*6),i=0;for(let[e,t]of l){let r=m.distanceTo(e)/t;r<1?(n-=(1-r*r)*t*.3,i+=(1-r)*.25):r<1.35&&(n+=(1.35-r)*t*.25)}let a=m.x*t*(1+n),o=m.y*t*(1+n),p=m.z*u*(1+n*2);p>-1.25&&(p=-1.25-Math.max(0,-m.z)*.1),s.setXYZ(e,a,o,p);let g=(.85+.2*c.noise3(m.x*4,m.y*4,m.z*4))*(1-Math.min(.5,i))*.9;d[e*3]=h[0]*g,d[e*3+1]=h[1]*g,d[e*3+2]=h[2]*g,f[e*3]=.95,f[e*3+1]=0,f[e*3+2]=0}o.setAttribute(`color`,new lr(d,3)),o.setAttribute(`aSurf`,new lr(f,3)),o.setAttribute(`aDmg`,new lr(p,1)),o.computeVertexNormals();let g=new mi(o,t);return g.castShadow=!1,g.receiveShadow=!0,g}var mm={};function hm(e,t,n,r,i={}){let a=i.grav??18,o=i.bounce??.25,s=i.coreR??0,c=Math.hypot(e.pos.x,e.pos.y)||1;e.vel.x-=e.pos.x/c*a*t,e.vel.y-=e.pos.y/c*a*t;let l=Math.hypot(e.vel.x,e.vel.y),u=Math.max(1,Math.ceil(l*t/.15)),d=0;e.grounded=!1;for(let i=0;i<u;i++){let i=e.vel.x,a=e.vel.y;e.pos.x+=e.vel.x*t/u,e.pos.y+=e.vel.y*t/u,n.collideCircle(e.pos,e.vel,r,mm);let c=0,l=0,f=mm.hit;f&&(c=mm.nx,l=mm.ny);let p=Math.hypot(e.pos.x,e.pos.y);if(s>0&&p<s+r){c=e.pos.x/(p||1),l=e.pos.y/(p||1),e.pos.x=c*(s+r),e.pos.y=l*(s+r);let t=e.vel.x*c+e.vel.y*l;t<0&&(e.vel.x-=t*c,e.vel.y-=t*l),f=!0}if(f){let t=i*c+a*l;t<0&&(d=Math.max(d,-t),e.vel.x+=-t*o*c,e.vel.y+=-t*o*l);let n=e.pos.x/(Math.hypot(e.pos.x,e.pos.y)||1),r=e.pos.y/(Math.hypot(e.pos.x,e.pos.y)||1);c*n+l*r>.3&&(e.grounded=!0)}}if(e.grounded){let n=Math.exp(-(i.friction??6)*t),r=e.pos.x/c,a=e.pos.y/c,o=-r,s=e.vel.x*a+e.vel.y*o;e.vel.x-=a*s*(1-n),e.vel.y-=o*s*(1-n)}return d}function gm(e,t,n,r=0){e.rotation.z=Math.atan2(n,t)-Math.PI/2+r}var _m=class{constructor(e){this.m=e,this.items=[],this.group=new W,e.root.add(this.group);for(let t of e.gen.objects)this._create(t);this.scanT=0}_create(e){let t;switch(e.kind){case`chest`:t=Uf(e.tier);break;case`artifact`:t={group:Vf(e.art)};break;case`tnt`:t=Wf();break;case`gas`:t=Gf();break;case`fuel`:t=Kf();break;case`time`:t=qf();break;case`mystery`:t=Jf();break;case`bombs`:t=Yf(3);break;default:return}let n=new W,r=new W;r.add(t.group),n.add(r),n.position.set(e.x,e.y,0),gm(n,e.x,e.y);let i=e.kind===`artifact`?1.25:e.kind===`chest`?1.05:1;r.scale.setScalar(i),t.group.position.y=-.25,this.group.add(n);let a={...e,model:t,holder:n,inner:r,state:`hidden`,t:0,pos:new H(e.x,e.y),vel:new H,fuse:0,spin:J(-1,1),done:!1,lifted:0};if(this.items.push(a),e.kind===`artifact`){let t=gp.find(t=>t.key===e.art),r=new G(_p[t.rarity].color),i=new mi(new yo(1.1,6),new ni({map:q.glow(),color:r.clone().multiplyScalar(1.6),transparent:!0,opacity:0,blending:2,depthWrite:!1}));i.position.set(0,2.6,.2),i.scale.x=.6,n.add(i),a.beam=i,a.rarity=t.rarity}return a}isExposed(e){let t=this.m.terrain,n=e.pos.x/(e.pos.length()||1),r=e.pos.y/(e.pos.length()||1);return t.densityAt(e.pos.x,e.pos.y)<.5||t.densityAt(e.pos.x+n*.35,e.pos.y+r*.35)<.425}onExplosion(e,t,n){for(let r of this.items){if(r.done)continue;let i=Math.hypot(r.pos.x-e,r.pos.y-t);i>n+.4||(r.kind===`tnt`||r.kind===`gas`?r.state===`fuse`?r.fuse=Math.min(r.fuse,.12+i*.05):(r.state=`fuse`,r.fuse=.12+i*.05):r.state===`hidden`?this._expose(r,!0):r.state===`free`&&(r.vel.x+=(r.pos.x-e)/(i||1)*8,r.vel.y+=(r.pos.y-t)/(i||1)*8))}}onToolHit(e,t,n){for(let r of this.items)r.done||r.state===`hidden`||Math.hypot(r.pos.x-e,r.pos.y-t)>n+.45||r.kind===`tnt`&&r.state!==`fuse`&&(r.state=`fuse`,r.fuse=1.1,this.m.audio.fuse())}_expose(e,t=!1){let n=this.m;e.t=0;let r=e.pos.clone().normalize();switch(e.kind){case`chest`:e.state=`opening`,n.fx.glow(e.pos.x,e.pos.y,.8,2.2,new G(1,.8,.3),.5,2);break;case`artifact`:e.state=`rise`,e.vel.copy(r).multiplyScalar(3),n.audio.artifact(),n.fx.shockwave(e.pos.x,e.pos.y,3,_p[e.rarity].color,.6),n.fx.flashLight(e.pos.x,e.pos.y,new G(_p[e.rarity].color),16,.8,8),n.bark(Td(n.data.BARKS.artifact)),n.say(`artifact`,{chance:.6,item:(n.data.ARTIFACTS.find(t=>t.key===e.art)||{name:`thing`}).name});break;case`tnt`:e.state=`fuse`,e.fuse=t?.25:2,t||(n.floatText(e.pos.x,e.pos.y+.6,`TNT!`,`warn`,1.4,1.2),n.say(`tnt`,{chance:.5}));break;case`gas`:e.state=`fuse`,e.fuse=t?.2:.9,t||n.floatText(e.pos.x,e.pos.y+.6,`GAS POCKET!`,`warn`,1.2,1);break;default:e.state=`free`,e.vel.copy(r).multiplyScalar(3.5),n.audio.pop(),n.fx.glow(e.pos.x,e.pos.y,.8,1.5,new G(1,1,.8),.4,2)}}update(e){let t=this.m,n=t.terrain,r=t.player;this.scanT+=e;for(let i of this.items){if(i.done)continue;if(i.t+=e,i.state===`hidden`){this.isExposed(i)&&this._expose(i);continue}let a=i.pos.clone().normalize();if(i.state===`opening`){let e=Math.sin(i.t*60)*.06*(1-i.t/.45);i.inner.rotation.z=e,i.t>.45&&(i.state=`open`,i.t=0,t.openChest(i))}else if(i.state===`open`){let r=Math.min(1,i.t/.35);if(i.model.lid.rotation.x=-Od(r)*1.9,hm(i,e,n,.35,{coreR:t.coreR,bounce:.1}),i.t>9){let e=Math.max(0,1-(i.t-9)/.6);i.inner.scale.setScalar(1.05*e),e<=0&&this._finish(i)}}else if(i.state===`rise`)i.vel.multiplyScalar(Math.exp(-3*e)),i.pos.addScaledVector(i.vel,e),i.inner.rotation.y+=e*3,i.beam.material.opacity=Math.min(.9,i.t*2),i.inner.position.y=Math.sin(i.t*4)*.08,i.t>1.1&&(i.state=`fly`,i.t=0),Math.random()<.5&&t.fx.mote(i.pos.x+J(-.4,.4),i.pos.y+J(-.4,.4),.6,a.x*1.5,a.y*1.5,.12,new G(_p[i.rarity].color),.8,1,0);else if(i.state===`fly`){let n=new H(r.pos.x-i.pos.x,r.pos.y-i.pos.y),a=n.length();i.vel.addScaledVector(n.normalize(),(30+i.t*40)*e),i.vel.multiplyScalar(Math.exp(-4*e)),i.pos.addScaledVector(i.vel,e),i.inner.rotation.y+=e*8,i.beam.material.opacity*=Math.exp(-6*e),(a<.6||i.t>3)&&(t.collectArtifact(i.art,i.pos.x,i.pos.y),this._finish(i))}else if(i.state===`fuse`){i.fuse-=e;let n=Math.sin(i.t*(12+30/Math.max(.2,i.fuse)))>0;i.model.spark&&(i.model.spark.visible=n),i.inner.scale.setScalar(1+(n?.06:0)+Math.max(0,.4-i.fuse)*.4),Math.random()<.6&&t.fx.spark(i.pos.x+a.x*.7,i.pos.y+a.y*.7,.4,J(-2,2),J(-2,2),new G(1,.7,.2),.3,.06,2),n&&t.audio&&t.audio.fuse(),i.kind===`gas`&&Math.random()<.5&&t.fx.puff(i.pos.x,i.pos.y,.5,J(-1,1),J(-1,1),.8,new G(.4,1,.3),1,.35),i.fuse<=0&&(this._finish(i),i.kind===`tnt`?t.explode(i.pos.x,i.pos.y,3.4,3.2,{tier:99,coreDmg:.12,source:`tnt`}):t.explode(i.pos.x,i.pos.y,4.4,1.4,{tier:99,coreDmg:.06,color:new G(.5,1,.25),source:`gas`}))}else if(i.state===`free`){hm(i,e,n,.3,{coreR:t.coreR,bounce:.35}),i.inner.position.y=Math.sin(i.t*3)*.06+.1,i.inner.rotation.y+=e*1.5;let a=r.pos.x-i.pos.x,o=r.pos.y-i.pos.y,s=Math.hypot(a,o);i.t>.4&&s<t.magnetRange*.75&&(i.vel.x+=a/s*40*e,i.vel.y+=o/s*40*e),i.t>.3&&s<.8&&(t.collectItem(i),this._finish(i)),Math.random()<.08&&t.fx.glow(i.pos.x+J(-.3,.3),i.pos.y+J(-.3,.3),.7,.4,new G(1,1,.7),.4,1.5)}i.holder.position.set(i.pos.x,i.pos.y,0),gm(i.holder,i.pos.x,i.pos.y)}}_finish(e){e.done=!0,e.state=`done`,this.group.remove(e.holder)}scanList(e){let t=this.m.player.pos;return this.items.filter(n=>n.state===`hidden`&&Math.hypot(n.pos.x-t.x,n.pos.y-t.y)<e)}dispose(){this.m.root.remove(this.group)}},vm=class{constructor(e){this.m=e,this.list=[];let t=e.gen.critterSpawns.slice(0,7);for(let e of t)this.spawn(e.x,e.y,e.golden)}spawn(e,t,n=!1,r=!0){if(this.list.length>=12)return null;let i=new jf(n);i.root.scale.setScalar(n?1.15:1),this.m.root.add(i.root);let a={g:i,pos:new H(e,t),vel:new H,dir:Math.random()<.5?-1:1,hp:n?2.2:1.1,maxHp:n?2.2:1.1,golden:n,t:J(0,3),stuck:0,hopT:J(1,3),eaten:0,eatenN:0,hurtT:0,dead:!1,dormant:r,flee:0};return this.list.push(a),a}get alive(){return this.list.filter(e=>!e.dead).length}hit(e,t,n,r,i=5){let a=!1;for(let o of this.list){if(o.dead)continue;let s=o.pos.x+o.pos.x/(o.pos.length()||1)*.3,c=o.pos.y+o.pos.y/(o.pos.length()||1)*.3,l=Math.hypot(s-e,c-t);if(l>n+.4)continue;a=!0,o.dormant=!1,o.hurtT>0&&r<.3?o.hp-=r*.5:o.hp-=r,o.hurtT=.25,o.flee=2.5;let u=(s-e)/(l||1),d=(c-t)/(l||1);o.vel.x+=u*i,o.vel.y+=d*i,this.m.audio.squeak(o.golden?1.4:1),this.m.fx.glow(s,c,.8,.8,new G(1,.5,1),.2,2),o.hp<=0&&this.kill(o)}return a}kill(e){if(e.dead)return;e.dead=!0;let t=this.m;this.m.root.remove(e.g.root),t.critterPopped(e)}onExplosion(e,t,n){for(let r of this.list)!r.dead&&Math.hypot(r.pos.x-e,r.pos.y-t)<n+.6&&this.kill(r)}update(e){let t=this.m,n=t.terrain,r=t.player;for(let i of this.list){if(i.dead)continue;i.t+=e,i.hurtT-=e,i.flee-=e;let a=i.pos.length()||1,o=i.pos.x/a,s=i.pos.y/a,c=s,l=-o,u=r.pos.x-i.pos.x,d=r.pos.y-i.pos.y,f=Math.hypot(u,d);if(i.dormant&&f<9&&(i.dormant=!1),i.dormant){i.g.update(e,!1),this._place(i);continue}f<3.2&&i.flee<0&&(i.flee=1.5),i.flee>0&&(i.dir=u*c+d*l>0?-1:1);let p=null,m=6;for(let e of t.pickups.list){if(e.dead||e.auto||e.age<.5)continue;let t=Math.hypot(e.x-i.pos.x,e.y-i.pos.y);t<m&&(m=t,p=e)}if(p&&i.flee<=0){let e=(p.x-i.pos.x)*c+(p.y-i.pos.y)*l;Math.abs(e)>.2&&(i.dir=e>0?1:-1),m<.55&&(p.dead=!0,i.eaten+=p.value,i.eatenN++,i.g.belly=Math.min(8,i.g.belly+1),t.audio.squish(),t.floatText(i.pos.x+o*.8,i.pos.y+s*.8,`NOM!`,`nom`,.8,.9))}let h=(i.flee>0?4.2:p?3:1.6)*(i.golden?1.25:1);if(i.grounded){let t=i.vel.x*c+i.vel.y*l,n=t+Sd(i.dir*h-t,-20*e,20*e);i.vel.x+=c*(n-t),i.vel.y+=l*(n-t),Math.abs(t)<.3?i.stuck+=e:i.stuck=Math.max(0,i.stuck-e),i.hopT-=e,(i.stuck>.35||i.hopT<0)&&(i.vel.x+=o*J(5,8),i.vel.y+=s*J(5,8),i.stuck>.35&&Math.random()<.6&&(i.dir*=-1),i.stuck=0,i.hopT=J(1.5,4))}hm(i,e,n,.3,{coreR:t.coreR,bounce:.15,grav:20,friction:3}),i.g.update(e,i.grounded),this._place(i),i.golden&&Math.random()<.2&&t.fx.glow(i.pos.x+J(-.3,.3),i.pos.y+J(-.1,.5),.5,.3,new G(1,.85,.3),.4,1.5)}}_place(e){let t=e.pos.length()||1;e.g.root.position.set(e.pos.x-e.pos.x/t*.3,e.pos.y-e.pos.y/t*.3,0),gm(e.g.root,e.pos.x,e.pos.y);let n=e.dir>0?Math.PI/2-.5:-Math.PI/2+.5;e.g.inner.rotation.y+=kd(e.g.inner.rotation.y,n)*.2,e.hurtT>0?e.g.inner.rotation.z=Math.sin(e.t*50)*.2:e.g.inner.rotation.z=0}dispose(){for(let e of this.list)this.m.root.remove(e.g.root);this.list=[]}},ym=class{constructor(e){this.m=e,this.pool=[],this.list=[];for(let t=0;t<6;t++){let t=Xf();t.group.visible=!1,e.root.add(t.group),this.pool.push(t)}}throw(e,t,n,r,i,a){let o=this.pool.find(e=>!e.group.visible);if(!o)return!1;o.group.visible=!0;let s=Math.hypot(n,r)||1,c={model:o,pos:new H(e,t),vel:new H(n/s*11+i*.5,r/s*11+a*.5),fuse:1.5,t:0,spin:J(8,14)*(n>0?-1:1)},l=Math.hypot(e,t)||1;return c.vel.x+=e/l*3,c.vel.y+=t/l*3,this.list.push(c),this.m.audio.whoosh(.8),!0}update(e){let t=this.m;for(let n=this.list.length-1;n>=0;n--){let r=this.list[n];r.t+=e,r.fuse-=e;let i=hm(r,e,t.terrain,.18,{coreR:t.coreR,bounce:.45,friction:4});i>2.5&&t.audio.thud(Math.min(.3,i*.03)),r.grounded&&(r.spin*=Math.exp(-5*e)),r.model.group.position.set(r.pos.x,r.pos.y,.15),r.model.group.rotation.z+=r.spin*e;let a=Math.sin(r.t*(20+(1.5-r.fuse)*30))>0;if(r.model.spark.visible=a,r.model.group.scale.setScalar(1.15+Math.max(0,.35-r.fuse)*1.2),Math.random()<.7){let e=new U;r.model.spark.getWorldPosition(e),t.fx.spark(e.x,e.y,e.z,J(-2,2),J(-2,2),new G(1,.75,.3),.25,.05,0)}t.audio.fuse(),r.fuse<=0&&(r.model.group.visible=!1,this.list.splice(n,1),t.explode(r.pos.x,r.pos.y,t.bombRadius,3.6+t.level*.12,{tier:99,coreDmg:.1+t.bombPowerLvl*.025,source:`bomb`}))}}dispose(){for(let e of this.pool)this.m.root.remove(e.group)}};function bm(e){let t=new ni({map:q.glow(),color:e.clone().multiplyScalar(3),transparent:!0,blending:2,depthWrite:!1,opacity:0}),n=new yo(1,1);n.translate(.5,0,0);let r=new mi(n,t);return r.renderOrder=20,r.frustumCulled=!1,r}function xm(e,t,n,r,i,a,o,s){let c=i-t,l=a-n,u=Math.hypot(c,l);e.position.set(t,n,(r+o)/2),e.rotation.set(0,0,Math.atan2(l,c)),e.scale.set(u,s,1)}var Sm=class{constructor(e,t,n,r){this.m=e,this.sats=[],this.group=new W,e.root.add(this.group);for(let e=0;e<t;e++){let n=$f();n.group.scale.setScalar(.9);let r=bm(new G(1,.2,.3));this.group.add(n.group,r),this.sats.push({model:n,beam:r,a:e/Math.max(1,t)*Math.PI*2,cd:1+e*.35,beamT:0,hx:0,hy:0,alt:J(4.5,6.5),speed:J(.09,.13)*(e%2?-1:1)})}if(this.satPower=n,this.drone=null,r>0){let t=ep();t.group.scale.setScalar(.85);let n=bm(new G(.2,.9,1));this.group.add(t.group,n),this.drone={model:t,beam:n,lvl:r,pos:new H(e.player.pos.x,e.player.pos.y),vel:new H,cd:1.2,beamT:0,hx:0,hy:0,t:0,target:-1}}}update(e){let t=this.m,n=t.terrain,r=t.gen.R,i={x:0,y:0,t:0};for(let a of this.sats){a.a+=a.speed*e*(12/(r+a.alt));let o=r+a.alt,s=Math.cos(a.a)*o,c=Math.sin(a.a)*o;if(a.model.group.position.set(s,c,2.4),a.model.group.rotation.set(.3,0,a.a+Math.PI/2),a.model.blink.visible=Math.sin(t.time*6+a.a)>.6,a.cd-=e,a.cd<=0&&t.state===`play`){a.cd=J(.9,1.4)/Math.sqrt(this.satPower);let e=a.a+Math.PI+J(-.35,.35),r=Math.cos(e),l=Math.sin(e);n.raycast(s,c,r,l,o*1.2,i)&&(a.hx=i.x,a.hy=i.y,a.beamT=.16,t.helperDig(i.x+r*.25,i.y+l*.25,.85,.9*this.satPower,Math.min(7,2+Math.floor(this.satPower)),`sat`),t.audio.laserPew())}if(a.beamT>0){a.beamT-=e;let t=new U;a.model.muzzle.getWorldPosition(t),xm(a.beam,t.x,t.y,t.z,a.hx,a.hy,1,.35*(.6+Math.random()*.4)),a.beam.material.opacity=Math.min(1,a.beamT*10),a.model.cannon.lookAt(a.hx,a.hy,1)}else a.beam.material.opacity=0}let a=this.drone;if(a){let r=t.player;a.t+=e;let i=r.up,o=r.pos.x+i.x*2+r.right.x*-1.1*r.side,s=r.pos.y+i.y*2+r.right.y*-1.1*r.side;a.vel.x+=(o-a.pos.x)*14*e,a.vel.y+=(s-a.pos.y)*14*e,a.vel.multiplyScalar(Math.exp(-5*e)),a.pos.addScaledVector(a.vel,e);let c=Math.sin(a.t*3)*.1;a.model.group.position.set(a.pos.x+i.x*c,a.pos.y+i.y*c,1.7),a.model.group.rotation.set(0,0,r.root.rotation.z+Sd(-a.vel.dot(r.right)*.06,-.4,.4));for(let t of a.model.rotors)t.rotation.y+=e*40;if(a.model.pilot.update(e),a.cd-=e,a.cd<=0&&t.state===`play`){a.cd=Math.max(.35,1.15-a.lvl*.15);let e=t.nearestOre(r.pos.x,r.pos.y,5+a.lvl*.6);if(e>=0){let r=n.sx(e%n.N),i=n.sy(e/n.N|0);a.hx=r,a.hy=i,a.beamT=.2,t.helperDig(r,i,.55,.8+a.lvl*.45,2+a.lvl,`drone`),t.audio.laserPew(),a.model.pilot.say(.4)}}if(a.beamT>0){a.beamT-=e;let t=new U;a.model.lens.getWorldPosition(t),xm(a.beam,t.x,t.y,t.z,a.hx,a.hy,1,.25*(.6+Math.random()*.4)),a.beam.material.opacity=Math.min(1,a.beamT*10)}else a.beam.material.opacity=0}}dispose(){this.m.root.remove(this.group)}},Cm=[{key:`meteors`,w:1.3,min:1},{key:`supply`,w:1,min:1},{key:`flare`,w:1,min:1},{key:`lowgrav`,w:.9,min:2},{key:`whale`,w:.8,min:2},{key:`comet`,w:.9,min:1},{key:`quake`,w:.9,min:2},{key:`critters`,w:.8,min:3}],wm=class{constructor(e){this.m=e,this.timer=e.level===1?14:9,this.last=null,this.active=new Map,this.meteors=[],this.meteorPool=[];for(let t=0;t<8;t++){let n=tp(t+1);n.group.visible=!1,e.root.add(n.group),this.meteorPool.push(n)}this.pods=[],this.podModel=Qf(),this.podModel.group.visible=!1,e.root.add(this.podModel.group),this.cometModel=np(),this.cometModel.group.visible=!1,e.root.add(this.cometModel.group),this.comet=null,this.shower=0,this.showerT=0,this.coinRain=0,this.quake=0,this.count=0,this.rng=new fd(e.gen.seed*13|0),this.boss=null,e.gen.face&&this._buildBoss(e.gen.face)}get flare(){return this.active.get(`flare`)>0}get lowgrav(){return this.active.get(`lowgrav`)>0}_buildBoss(e){let t=this.m,n=rp(),r=Sd(t.gen.R/26,.9,1.5);n.group.scale.setScalar(r);let i=e.edge-3.2*r;n.group.position.set(Math.cos(e.angle)*i,Math.sin(e.angle)*i,1.35),n.group.rotation.z=e.angle-Math.PI/2,t.root.add(n.group),this.boss={model:n,angle:e.angle,talk:0,mood:0,attackT:10,hurtT:0,blink:0,t:0,scale:r}}bossHurt(){let e=this.boss;if(e&&!(e.hurtT>.6)&&(e.hurtT=1.2,e.mood=1,Math.random()<.5)){let t=e.model.group.position;this.m.bubble(t.x,t.y,Td(Cp.bossHurt),`boss`),e.talk=.8}}update(e){let t=this.m;if(t.state!==`play`)this._updateObjects(e);else{for(let[t,n]of this.active){let r=n-e;r<=0?(this.active.delete(t),this._end(t)):this.active.set(t,r)}this.timer-=e,this.timer<=0&&t.timeLeft>8&&(this.timer=this.rng.range(10,16)*(t.level>6?.85:1),this._trigger()),this._updateObjects(e)}}_trigger(e=null){let t=this.m,n=Cm.filter(e=>e.key!==this.last&&t.level>=e.min&&!this.active.has(e.key));if(!n.length)return;let r=e?Cm.find(t=>t.key===e):this.rng.weighted(n.map(e=>[e,e.w]));switch(this.last=r.key,this.count++,t.stats.events++,r.key){case`meteors`:this.shower=6.5,this.showerT=.8,t.banner(`☄️ METEOR SHOWER!`,`Free ore from the sky — mind your head`,`#ff9a4a`),t.say(`meteors`),t.audio.alarm();break;case`supply`:this._dropPod(),t.banner(`📦 SUPPLY DROP!`,`Grab the pod for loot & dynamite`,`#4aa8ff`),t.say(`supply`);break;case`flare`:this.active.set(`flare`,10),t.banner(`☀️ SOLAR FLARE!`,`DIG POWER x2 for 10 seconds`,`#ffcf3a`),t.say(`flare`),t.audio.whoosh(1.4);break;case`lowgrav`:this.active.set(`lowgrav`,11),t.banner(`🪶 LOW GRAVITY!`,`Boing boing boing`,`#b48cff`),t.say(`lowgrav`);break;case`whale`:this._whale(),t.banner(`🐋 SPACE WHALE!`,`It dropped its lunch money`,`#5fd8ff`),t.say(`whale`);break;case`comet`:this._comet(),t.banner(`🌠 GOLDEN COMET!`,`Hit it with your tool before it escapes!`,`#ffd24a`),t.say(`comet`);break;case`quake`:this.quake=3.2,t.banner(`💥 ASTEROID QUAKE!`,`Gems shaken loose!`,`#ff6a4a`),t.say(`quake`),t.audio.explosion(.6);break;case`critters`:{let e=t.player.pos,n=e.clone().normalize(),r=0;for(let i=0;i<4;i++){let i=Math.atan2(n.y,n.x)+J(-.3,.3),a=e.length()+J(1,3),o=Math.cos(i)*a,s=Math.sin(i)*a;t.terrain.densityAt(o,s)<.5&&t.critters.spawn(o,s,Math.random()<.15+t.luck*.03,!1)&&(r++,t.fx.puff(o,s,.5,0,0,1,new G(.8,.6,1),.8,.5))}if(r===0){this.timer=2;return}t.banner(`👾 GOBBLER PARADE!`,`Bonk them — they are full of loot`,`#c58cff`),t.say(`critters`);break}}}_end(e){let t=this.m;e===`flare`&&t.floatText(t.player.pos.x,t.player.pos.y+1,`Flare faded`,`info`,1,.8),e===`lowgrav`&&t.floatText(t.player.pos.x,t.player.pos.y+1,`Gravity is back`,`info`,1,.8)}_spawnMeteor(){let e=this.m,t=this.meteorPool.find(e=>!e.group.visible);if(!t)return;let n=e.player.pos,r=Math.atan2(n.y,n.x)+J(-.45,.45),i=e.gen.R,a=new H(Math.cos(r+J(-.2,.2))*(i+26),Math.sin(r+J(-.2,.2))*(i+26)),o=new H(i*.6*Math.cos(r),i*.6*Math.sin(r)).clone().sub(a).normalize().multiplyScalar(J(20,26));t.group.visible=!0,t.group.scale.setScalar(J(.8,1.4)),this.meteors.push({mm:t,pos:a,vel:o,t:0,spin:new U(J(-4,4),J(-4,4),J(-4,4))}),e.audio.meteorFall()}_dropPod(){let e=this.m,t=e.player.pos,n=Math.atan2(t.y,t.x)+J(-.15,.15),r=e.gen.R,i=this.podModel.group;i.visible=!0,this.pods.push({pos:new H(Math.cos(n)*(r+22),Math.sin(n)*(r+22)),vel:new H,landed:!1,t:0,life:30})}_whale(){let e=this.m,t=Mf();t.scale.setScalar(26);let n=Math.random()<.5?1:-1;e.sky.addFlyby(t,e=>{let r=Cd(-n*420,n*420,e/16);return t.position.set(r,80+Math.sin(e*.4)*20,-420),t.rotation.set(0,n>0?Math.PI:0,Math.sin(e*.8)*.06),t.userData.tail.rotation.y=Math.sin(e*2.2)*.4,e<16}),e.audio.whaleSong?.(),this.coinRain=6}_comet(){this.m,this.cometModel.group.visible=!0,this.comet={t:0,a:J(0,Math.PI*2),r:3.6,life:7,caught:!1,pos:new H}}hitComet(e,t,n){let r=this.comet;return!r||r.caught?!1:Math.hypot(r.pos.x-e,r.pos.y-t)<n+.9&&(r.caught=!0,this.m.cometCaught(r.pos.x,r.pos.y),this.cometModel.group.visible=!1,this.comet=null,!0)}_updateObjects(e){let t=this.m,n=t.terrain;this.shower>0&&t.state===`play`&&(this.shower-=e,this.showerT-=e,this.showerT<=0&&(this.showerT=J(.28,.55),this._spawnMeteor()));for(let r=this.meteors.length-1;r>=0;r--){let i=this.meteors[r];i.t+=e,i.pos.addScaledVector(i.vel,e);let a=i.mm.group;a.position.set(i.pos.x,i.pos.y,.3),a.rotation.x+=i.spin.x*e,a.rotation.y+=i.spin.y*e,t.fx.puff(i.pos.x,i.pos.y,.3,-i.vel.x*.05,-i.vel.y*.05,.7,new G(.35,.3,.28),.9,.45),t.fx.spark(i.pos.x,i.pos.y,.4,-i.vel.x*.2+J(-2,2),-i.vel.y*.2+J(-2,2),new G(1,.5,.15),.35,.12,0);let o=Math.hypot(i.pos.x-t.player.pos.x,i.pos.y-t.player.pos.y);if(n.densityAt(i.pos.x,i.pos.y)>=.5||i.pos.length()<t.coreR+.5||o<.8||i.t>4){if(a.visible=!1,this.meteors.splice(r,1),i.t>4)continue;t.meteorImpact(i.pos.x,i.pos.y,i.vel)}}for(let r=this.pods.length-1;r>=0;r--){let i=this.pods[r];i.t+=e;let a=this.podModel.group;if(i.landed){i.life-=e;let t=i.pos.length();n.densityAt(i.pos.x-i.pos.x/t*.1,i.pos.y-i.pos.y/t*.1)<.5&&(i.pos.x-=i.pos.x/t*3*e,i.pos.y-=i.pos.y/t*3*e)}else{let r=i.pos.length(),a=i.pos.x/r,o=i.pos.y/r;i.vel.set(-a*6.5,-o*6.5),i.pos.addScaledVector(i.vel,e),(n.densityAt(i.pos.x-a*.1,i.pos.y-o*.1)>=.5||r<t.coreR+1)&&(i.landed=!0,t.fx.puff(i.pos.x,i.pos.y,.5,0,0,2,new G(.6,.55,.5),1.2,.5),t.audio.thud(.4),t.shake(.15),this.podModel.chute.visible=!1),this.podModel.chute.visible=!i.landed,this.podModel.chute.rotation.z=Math.sin(i.t*2)*.1}a.position.set(i.pos.x,i.pos.y,0),a.rotation.z=Math.atan2(i.pos.y,i.pos.x)-Math.PI/2,this.podModel.beacon.visible=Math.sin(i.t*8)>0;let o=Math.hypot(i.pos.x-t.player.pos.x,i.pos.y-t.player.pos.y);i.landed&&o<1.6||!i.landed&&o<1.3?(t.openSupplyPod(i.pos.x,i.pos.y),a.visible=!1,this.pods.splice(r,1)):i.life<=0&&(a.visible=!1,this.pods.splice(r,1))}if(this.coinRain>0&&(this.coinRain-=e,Math.random()<e*14)){let e=t.player.pos,n=Math.atan2(e.y,e.x)+J(-.35,.35),r=Math.max(e.length()+9,t.gen.R+3),i=Math.cos(n)*r,a=Math.sin(n)*r;t.pickups.spawn(t.COIN,i,a,-Math.cos(n)*4,-Math.sin(n)*4,t.coinValue*3,{delay:.6})}if(this.quake>0&&(this.quake-=e,t.shake(.35),Math.random()<e*4)){let e=t.player.pos;for(let r=0;r<10;r++){let r=e.x+J(-5,5),i=e.y+J(-5,5);if(n.densityAt(r,i)>=.5&&n.densityAt(r,i)<.95){let e={x:0,y:0};n.normalAt(r,i,e);let a=lp[Math.min(7,t.gen.params.maxTier+1)],o=cp[this.rng.weighted(a)];t.pickups.spawn(o,r+e.x*.4,i+e.y*.4,e.x*5,e.y*5,t.oreValue(o),{delay:.4}),t.fx.debrisBurst(r,i,e.x,e.y,4,new G(.5,.45,.4),4,.8);break}}}if(this.comet){let n=this.comet;n.t+=e,n.life-=e;let r=t.player.pos;n.a+=e*1.25;let i=n.r+Math.sin(n.t*1.7)*1.2;n.pos.set(r.x+Math.cos(n.a)*i,r.y+Math.sin(n.a)*i),this.cometModel.group.position.set(n.pos.x,n.pos.y,1.5),this.cometModel.glow.material.rotation+=e*3,t.fx.add.emit(n.pos.x,n.pos.y,1.5,J(-.5,.5),J(-.5,.5),0,.6,.35,.05,3,2.2,.6,1,0,1,0),n.life<=0&&(this.cometModel.group.visible=!1,this.comet=null,t.floatText(n.pos.x,n.pos.y,`It got away...`,`info`,1.2,.9))}let r=this.boss;if(r){r.t+=e,r.hurtT-=e,r.talk-=e;let n=r.model,i=n.group.position,a=t.player.pos,o=a.x-i.x,s=a.y-i.y,c=Math.cos(-n.group.rotation.z),l=Math.sin(-n.group.rotation.z),u=o*c-s*l,d=o*l+s*c;for(let t of n.eyes){t.look.rotation.y+=kd(t.look.rotation.y,Sd(Math.atan2(u,8)*.9,-.6,.6))*.15,t.look.rotation.x+=kd(t.look.rotation.x,Sd(-Math.atan2(d,8)*.9,-.5,.5))*.15;let n=r.hurtT>0?.55:.25;t.brow.rotation.z=t.side*-(.35+n),t.brow.position.y=1.05-(r.hurtT>0?.15:0),r.blink-=e;let i=r.blink<.12&&r.blink>0;r.blink<0&&(r.blink=J(2,5)),t.lid.rotation.x=-1.2+(i?1.25:r.hurtT>0?.55:.15)}n.mouth.scale.y=1+(r.talk>0?Math.abs(Math.sin(r.t*18))*.9:0)+(r.hurtT>0?.4:0),n.group.position.z=1.35+(r.hurtT>0?Math.sin(r.t*60)*.05:0),t.state===`play`&&(r.attackT-=e,r.attackT<=0?(r.attackT=J(9,13),r.talk=1,t.bubble(i.x,i.y,Td([`TAKE THIS!`,`PTOOEY!`,`GET OFF MY FACE!`,`ACHOO!`,`I SPIT ON YOU!`]),`boss`),this._bossSpit(i)):Math.random()<e*.06&&(r.talk=1.2,t.bubble(i.x,i.y,Td([`You call that digging?`,`I am VERY big.`,`Earth looks crunchy.`,`Stop tickling me!`,`My mom was a moon!`,`Nice tiny shovel.`]),`boss`)))}}_bossSpit(e){let t=this.m;for(let n=0;n<3;n++){let r=this.meteorPool.find(e=>!e.group.visible);if(!r)return;r.group.visible=!0,r.group.scale.setScalar(.9);let i=new H(e.x,e.y).multiplyScalar(1.08),a=t.player.pos,o=new H(a.x-i.x+J(-3,3),a.y-i.y+J(-3,3)).normalize().multiplyScalar(14+n*2);this.meteors.push({mm:r,pos:i,vel:o,t:-n*.15,spin:new U(J(-4,4),J(-4,4),0)})}t.audio.whoosh(1.2)}dispose(){let e=this.m;for(let t of this.meteorPool)e.root.remove(t.group);e.root.remove(this.podModel.group,this.cometModel.group),this.boss&&e.root.remove(this.boss.model.group)}},Tm=[0,10,25,50,100,200],Em=[1,1.5,2,3,4,5],Dm=tm.COIN,Om=new G;function km(e,t,n,r,i){let a=e*n+t*r,o=e*e+t*t-i*i,s=a*a-o;if(s<0)return 1/0;let c=-a-Math.sqrt(s);return c>=0?c:o<0?0:1/0}var Am=class{constructor(e,t,n){this.app=e,this.level=t,this.data=ip,this.audio=e.audio,this.fx=e.fx,this.sky=e.sky,this.pickups=e.pickups,this.player=e.player,this.d=e.progress.derived();let r=cm(t,new fd(n^0x9e3779b9));this.gen=fm({level:t,type:r,seed:n,luck:this.d.luck,owned:e.progress.ownedSet(),scannerLvl:this.d.scanner}),this.terrain=this.gen.terrain,this.coreR=this.gen.coreR,this.type=r,this.isBoss=r===`boss`,this.root=new W,e.scene.add(this.root),this.terrain.finalizeGeneration(e.mats.terrain,e.mats.back),this.root.add(this.terrain.group),this.dome=pm(this.gen,e.mats.dome),this.root.add(this.dome),this.embedded=new em(this.root,this.terrain),e.fx.terrain=this.terrain,this.core=e.core,this.core.group.position.set(0,0,0),this.core.group.visible=!0,this.core.group.scale.setScalar(this.coreR/1.1),this.root.add(this.core.group),this.coreMax=Math.round(60*t**1.25*(this.isBoss?2:1)),this.coreHP=this.coreMax,this.coreSeen=!1,this.levelMult=1+.14*(t-1),this.coinValue=Math.max(1,Math.round(2*this.levelMult)),this.COIN=Dm,this.typeMult=r===`golden`?2:1,this.magnetRange=this.d.magnet,this.bombRadius=this.d.bombRadius,this.bombPowerLvl=e.progress.upLevel(`bombPower`),this.luck=this.d.luck,this.bombsLeft=this.d.bombs,this.timeTotal=this.gen.params.time+this.d.timeBonus,this.timeLeft=this.timeTotal,this.time=0,this.state=`intro`,this.stateT=0,this.earned=0,this.combo=0,this.comboT=0,this.comboMoney=0,this.bestCombo=0,this.frenzy=!1,this.stats={ores:0,blocks:0,artifacts:[],chests:0,critters:0,bombs:0,events:0,coreDamage:0,oreValue:0},this.flags={},this.revived=!1,this.rocket=0,this.idleT=0,this.pendingMoney=0,this.pendingT=0,this.barkT=0,this.blockedT=0,this.coreFxT=0,this.swingP=0,this.swingActive=!1,this.hitstop=0,this._dig={broken:[]},this._hit={x:0,y:0,t:0},this.aim=new H,this.digPoint=new H(9999,9999),this.beamOn=!1,this.objects=new _m(this),this.critters=new vm(this),this.bombs=new ym(this);let i=this.player;i.speed=this.d.speed,i.thrust=this.d.thrust,i.fuelMax=this.d.fuel,i.fuel=i.fuelMax,i.setTool(this.d.tool.key),i.control=!1,i.alive=!0,i.stun=0,i.vel.set(0,0),i.root.visible=!1,this.root.add(i.root),this.helpers=new Sm(this,this.d.sats,this.d.satPower,this.d.drone),this.events=new wm(this);let a=Math.PI/2+J(-.25,.25),o=new H(Math.cos(a),Math.sin(a)),s=o.clone().multiplyScalar(this.gen.R*1.4+6);this.spawn=this.terrain.raycast(s.x,s.y,-o.x,-o.y,this.gen.R*2,this._hit)?new H(this._hit.x,this._hit.y):o.clone().multiplyScalar(this.gen.R),this.spawnDir=o,i.pos.copy(this.spawn).addScaledVector(o,.6),this.pod=e.pod,this.pod.group.visible=!0,this.root.add(this.pod.group),this.podPos=this.spawn.clone().addScaledVector(o,22),this.beam=e.toolBeam,this.root.add(this.beam.group),this.beam.group.visible=!1;let c=e.rig;c.tPos.set(0,0),c.tDist=this.gen.R*3.1+10,c.tRoll=a-Math.PI/2,c.snap(),c.tPos.copy(this.spawn),this.sky.setApproach(0),this.totalOre=0;for(let e=0;e<this.terrain.ore.length;e++)this.terrain.ore[e]&&this.totalOre++}get timeFrac(){return 1-this.timeLeft/this.timeTotal}get comboMult(){let e=1;for(let t=0;t<Tm.length;t++)this.combo>=Tm[t]&&(e=Em[t]);return e}get comboTier(){let e=0;for(let t=0;t<Tm.length;t++)this.combo>=Tm[t]&&(e=t);return e}get digMult(){return this.d.digMult*(this.events.flare?2:1)*(this.frenzy?1.6:1)}oreValue(e){return Math.max(1,Math.round(sp[e].value*this.levelMult*this.d.oreMult*this.typeMult))}shake(e){this.app.rig.addTrauma(e*this.app.progress.s.settings.shake)}floatText(e,t,n,r=``,i=1.1,a=1){this.app.ft.spawn(e,t,n,r,i,a)}bubble(e,t,n,r=``){let i=Math.hypot(e,t)||1;this.app.ft.spawn(e+e/i*2.4,t+t/i*2.4,n,`bubble `+r,2.4,1)}bark(e,t=!1){if(!t&&this.barkT>0)return;this.barkT=1.6;let n=this.player;this.app.ft.spawn(n.pos.x+n.up.x*1.3,n.pos.y+n.up.y*1.3,e,`bark`,1.5,1),n.jelly.say(.5),this.audio.voice(`gus`)}say(e,t={}){if(t.chance!==void 0&&Math.random()>t.chance)return;if(t.once){if(this.flags[`say_`+e])return;this.flags[`say_`+e]=!0}let n=Sp[e];if(!n)return;let r=Td(n),i=this.d.tool.name;this.app.dialogue.say(r[0],r[1].replace(`{name}`,this.gen.name).replace(`{tool}`,i).replace(`{item}`,t.item||`shiny thing`),{priority:t.priority||0})}banner(e,t,n){this.app.hud.banner(e,t,n)}addMoney(e,t,n,r=null,i=!0){return e=Math.round(e*this.comboMult*this.d.incomeMult),this.earned+=e,this.pendingMoney+=e,i&&e>=40*this.levelMult&&(this.floatText(t,n,`+`+jd(e),`money big`,1.2,1.15),this.pendingMoney-=e),this.app.hud.pulseMoney(),e}bumpCombo(e=1){let t=this.comboTier;this.combo+=e,this.comboT=2.6,this.combo>this.bestCombo&&(this.bestCombo=this.combo);let n=this.comboTier;if(n>t){let e=this.player,t=Em[n];this.floatText(e.pos.x+e.up.x*1.6,e.pos.y+e.up.y*1.6,`COMBO x${t}!`,`combo t`+n,1.4,1.3),this.audio.pickup(n*6,!0),n>=4&&!this.frenzy&&(this.frenzy=!0,this.banner(`🔥 FRENZY MODE! 🔥`,`Dig speed x1.6 — keep it going!`,`#ff5ad8`),this.bark(Td(Cp.frenzy),!0),this.say(`frenzy`,{chance:.5}),this.audio.fanfareWin(),this.shake(.3))}}onBroken(e,t){if(!e.length)return;let n=this.terrain,r=n.N,i=0;for(let a of e){let e=n.ore[a],o=n.sx(a%r),s=n.sy(a/r|0);if(this.stats.blocks++,e){this.embedded.remove(a),n.ore[a]=0;let r=this.oreValue(e),i=t.nx??o,c=t.ny??s,l=Math.hypot(i,c)||1;this.pickups.spawn(e,o,s,i/l*J(2,5)+J(-2,2),c/l*J(2,5)+J(-2,2),r,{auto:t.auto,delay:t.auto?.15:.25}),sp[e].value>=90&&(this.fx.glow(o,s,.8,1.6,Om.set(sp[e].color),.4,2.5),this.fx.flashLight(o,s,Om.set(sp[e].color),14,.3,5));for(let t=0;t<5;t++)this.fx.spark(o,s,.8,J(-5,5),J(-5,5),Om.set(sp[e].color),.5,.08,4);this.flags.firstOre||(this.flags.firstOre=!0,this.say(`firstOre`,{priority:1}))}else Math.random()<.055+this.luck*.01&&this.pickups.spawn(Dm,o,s,J(-3,3),J(-3,3),this.coinValue,{auto:t.auto,delay:.2});if(i<4&&!t.quiet){i++;let e=n.mat[a]||1;this.fx.puff(o,s,.8,J(-1,1),J(-1,1),J(.5,.9),Om.set(ap[e].color).multiplyScalar(1.2),1.2,.35)}}if(!t.auto)for(this.blocksSinceCombo=(this.blocksSinceCombo||0)+e.length,this.comboT=Math.max(this.comboT,1.2),this.combo>0&&(this.comboT=2.6);this.blocksSinceCombo>=5;)this.blocksSinceCombo-=5,this.bumpCombo(1)}collectPickup(e){let t=this.player;e.type===Dm?this.audio.coin():(this.audio.pickup(this.combo,sp[e.type].value>=90),this.stats.ores++,this.stats.oreValue+=e.value),this.addMoney(e.value,t.pos.x,t.pos.y+1,null,sp[e.type]&&sp[e.type].value>=90),this.bumpCombo(1),t.jelly.impulse(J(-.3,.3),-.4),this.fx.glow(t.pos.x,t.pos.y,.6,.7,e.type===Dm?Om.setRGB(1,.8,.3):Om.set(sp[e.type].color),.2,2),sp[e.type]&&sp[e.type].value>=150&&Math.random()<.5?this.bark(Td(Cp.bigOre)):Math.random()<.025&&this.bark(Td(Cp.ore))}nearestOre(e,t,n){let r=this.terrain,i=r.N,a=Math.round(r.toI(e)),o=Math.round(r.toJ(t)),s=Math.ceil(n/.5),c=-1,l=n*n;for(let n=Math.max(1,o-s);n<=Math.min(i-2,o+s);n++)for(let o=Math.max(1,a-s);o<=Math.min(i-2,a+s);o++){let a=n*i+o;if(!r.ore[a]||r.D[a]<.5||this.embedded.inst[a]<0)continue;let s=r.sx(o)-e,u=r.sy(n)-t,d=s*s+u*u;d<l&&(l=d,c=a)}return c}helperDig(e,t,n,r,i,a){let o=this._dig;if(o.broken.length=0,this.terrain.dig(e,t,n,r,i,o,{tierFloor:.3}),o.touched){let n=a===`sat`?Om.setRGB(1,.3,.35):Om.setRGB(.3,.9,1);for(let r=0;r<6;r++)this.fx.spark(e,t,.9,J(-5,5),J(-5,5),n,.35,.08,6);this.fx.glow(e,t,.9,1,n,.15,2.5),o.mat&&this.fx.debrisBurst(e,t,e,t,3,Om.set(ap[o.mat].color),4,.7)}this.onBroken(o.broken,{auto:!0,x:e,y:t,nx:e,ny:t,quiet:!0}),this.objects.onToolHit(e,t,n)}damageCore(e,t,n){if(!(this.coreHP<=0||this.state!==`play`)){if(e=Math.min(e,this.coreHP),this.coreHP-=e,this.stats.coreDamage+=e,this.core.uniforms.uFlash.value=Math.min(1,.45+e*.04),this.core.uniforms.uDamage.value=1-this.coreHP/this.coreMax,this.events.bossHurt(),this.coreFxT<=0){this.coreFxT=.09,this.audio.coreHit();let r=Math.hypot(t,n)||1;for(let e=0;e<10;e++)this.fx.spark(t,n,.6,t/r*J(2,8)+J(-4,4),n/r*J(2,8)+J(-4,4),Om.setRGB(.4,1,1),.5,.1,3);this.fx.glow(t,n,.8,1.1,Om.setRGB(.3,.9,1.1),.16,1.4),this.shake(.12),this.floatText(t,n,`-`+Math.max(1,Math.round(e)),`coredmg`,.7,.8),Math.random()<.15&&this.bark(Td(Cp.core))}!this.flags.coreHalf&&this.coreHP<this.coreMax*.5&&(this.flags.coreHalf=!0,this.say(`coreHalf`,{priority:1})),this.coreHP<=0&&this.win()}}explode(e,t,n,r,i={}){let a=this.terrain,o=this._dig;o.broken.length=0,a.dig(e,t,n,r,i.tier??99,o,{tierFloor:.45});let s=i.color||new G(1,.55,.2);this.fx.explosion(e,t,n*.75,s);let c=o.mat?Om.set(ap[o.mat].color):Om.setRGB(.5,.45,.4);this.fx.debrisBurst(e,t,e,t,Math.round(10+n*6),c.clone(),9,1.3),this.audio.explosion(n/2.5),this.shake(.35+n*.1),this.hitstop=Math.max(this.hitstop,.045),this.app.post.u.uFlash.value=Math.max(this.app.post.u.uFlash.value,.18),this.app.post.u.uFlashColor.value.setRGB(1,.8,.6),this.app.post.u.uChroma.value=Math.max(this.app.post.u.uChroma.value,1.2),this.onBroken(o.broken,{x:e,y:t,nx:0,ny:0,auto:!1});let l=Math.hypot(e,t)-this.coreR;i.coreDmg&&l<n&&this.damageCore(this.coreMax*i.coreDmg*(1-Math.max(0,l)/n*.5),e*.6,t*.6);let u=this.player,d=u.pos.x-e,f=u.pos.y-t,p=Math.hypot(d,f);if(p<n*1.7&&u.control){let e=(1-p/(n*1.7))*14+4;u.applyImpulse(d/(p||1)*e,f/(p||1)*e,.3),p<n&&(this.bark(Td(Cp.hurt),!0),u.jelly.land(6))}for(let r of this.pickups.list){let i=r.x-e,a=r.y-t,o=Math.hypot(i,a);o<n*1.5&&(r.vx+=i/(o||1)*8,r.vy+=a/(o||1)*8)}this.critters.onExplosion(e,t,n),this.objects.onExplosion(e,t,n),i.source===`bomb`&&this.stats.bombs++}meteorImpact(e,t,n){this.explode(e,t,1.5,2.2,{tier:99,coreDmg:0,source:`meteor`});let r=lp[Math.min(7,this.gen.params.maxTier)],i=Math.hypot(e,t)||1;for(let n=0;n<2+ +(Math.random()<.5);n++){let n=cp[this.events.rng.weighted(r)];this.pickups.spawn(n,e+e/i*.6,t+t/i*.6,e/i*J(3,6)+J(-3,3),t/i*J(3,6)+J(-3,3),this.oreValue(n),{delay:.35})}}openChest(e){let t=e.tier||1,n=e.pos.clone().normalize();this.audio.artifact(),this.audio.coin(),this.fx.glow(e.pos.x,e.pos.y,.9,3,Om.setRGB(1,.85,.4),.6,3),this.fx.flashLight(e.pos.x,e.pos.y,Om.setRGB(1,.8,.4),20,.6,8),this.fx.shockwave(e.pos.x,e.pos.y,3,0xffd36b,.5);let r=6+t*5,i=2+t*2;for(let i=0;i<r;i++){let r=Math.atan2(n.y,n.x)+J(-.8,.8),a=J(4,9);this.pickups.spawn(Dm,e.pos.x+n.x*.4,e.pos.y+n.y*.4,Math.cos(r)*a,Math.sin(r)*a,this.coinValue*(2+t),{delay:.5+i*.02})}let a=lp[Math.min(7,this.gen.params.maxTier+t-1)];for(let t=0;t<i;t++){let t=cp[this.events.rng.weighted(a)],r=Math.atan2(n.y,n.x)+J(-.6,.6),i=J(4,8);this.pickups.spawn(t,e.pos.x+n.x*.4,e.pos.y+n.y*.4,Math.cos(r)*i,Math.sin(r)*i,this.oreValue(t),{delay:.6})}this.floatText(e.pos.x+n.x,e.pos.y+n.y,[``,`TREASURE CHEST!`,`GOLDEN CHEST!`,`LEGENDARY CHEST!`][t],`chest`,1.6,1.25),this.stats.chests++,this.say(`chest`,{chance:.45}),this.shake(.2)}collectArtifact(e,t,n){let r=this.app.progress,i=Math.round(r.artifactValue(e,this.level)),a=r.addArtifact(e);if(this.earned+=i,this.stats.artifacts.push(e),this.audio.artifact(),this.audio.fanfareWin(),this.fx.shockwave(t,n,4,0xffffff,.6),this.app.hud.artifactPopup(e,a.isNew,i),this.app.hud.pulseMoney(),a.newSet){let e=hp.find(e=>e.key===a.newSet);setTimeout(()=>this.banner(`🏆 SET COMPLETE: `+e.name.toUpperCase(),`Permanent bonus: `+e.bonus,e.color),1800)}r.save(!0)}collectItem(e){let t=this.player,n=e.pos.x,r=e.pos.y;switch(this.audio.buy(),this.fx.shockwave(n,r,2.2,0xffffff,.4),e.kind){case`fuel`:t.fuel=t.fuelMax,this.rocket=6,this.floatText(n,r+.6,`ROCKET FUEL! ∞ JETPACK`,`item`,1.6,1.1);break;case`time`:this.timeLeft+=10,this.floatText(n,r+.6,`+10 SECONDS!`,`time`,1.6,1.25),this.app.hud.flashTimer();break;case`bombs`:this.bombsLeft+=3,this.floatText(n,r+.6,`+3 DYNAMITE`,`item`,1.4,1.1);break;case`mystery`:this._mystery(n,r)}}_mystery(e,t){let n=Math.floor(Math.random()*7),r=new H(e,t).normalize();switch(n){case 0:for(let n=0;n<30;n++){let n=Math.atan2(r.y,r.x)+J(-1,1);this.pickups.spawn(Dm,e,t,Math.cos(n)*J(4,10),Math.sin(n)*J(4,10),this.coinValue*3,{delay:.4})}this.floatText(e,t+.6,`COIN FOUNTAIN!`,`item`,1.6,1.2);break;case 1:this.bombsLeft+=5,this.floatText(e,t+.6,`DYNAMITE PARTY! +5`,`item`,1.6,1.2);break;case 2:this.combo=Math.max(this.combo,100),this.bumpCombo(1),this.floatText(e,t+.6,`INSTANT FRENZY!`,`combo t4`,1.6,1.2);break;case 3:this.timeLeft+=15,this.app.hud.flashTimer(),this.floatText(e,t+.6,`+15 SECONDS!`,`time`,1.6,1.2);break;case 4:{let n=cp[Td([`diamond`,`sapphire`,`ruby`,`opal`])];for(let r=0;r<5;r++)this.pickups.spawn(n,e,t,J(-5,5),J(-5,5),this.oreValue(n),{delay:.4});this.floatText(e,t+.6,`GEM SURPRISE!`,`item`,1.6,1.2);break}case 5:this.floatText(e,t+.6,`It's... a single sock.`,`info`,1.8,1.1),this.addMoney(5,e,t),this.bark(`...thanks?`,!0);break;default:this.events._trigger(`supply`),this.floatText(e,t+.6,`PRIORITY SUPPLY DROP!`,`item`,1.6,1.2)}}critterPopped(e){let t=e.pos,n=t.clone().normalize();this.audio.pop(),this.audio.squeak(1.6),this.stats.critters++;for(let e=0;e<24;e++){let e=J(0,6.28);this.fx.spark(t.x,t.y,.8,Math.cos(e)*J(3,9),Math.sin(e)*J(3,9),Om.setHSL(Math.random(),.9,.6),.7,.1,6)}this.fx.puff(t.x,t.y,.6,0,0,1.2,e.golden?Om.setRGB(1,.85,.3):Om.setRGB(.7,.45,1),.7,.6),this.fx.shockwave(t.x,t.y,2.5,e.golden?0xffd34a:0xc58cff,.4);let r=e.golden?16:5,i=this.coinValue*(e.golden?10:4);for(let e=0;e<r;e++){let e=Math.atan2(n.y,n.x)+J(-1.2,1.2);this.pickups.spawn(Dm,t.x,t.y,Math.cos(e)*J(4,8),Math.sin(e)*J(4,8),i,{delay:.35})}if(e.eaten>0){let r=Math.min(10,e.eatenN);for(let i=0;i<r;i++){let i=Math.atan2(n.y,n.x)+J(-1,1);this.pickups.spawn(Dm,t.x,t.y,Math.cos(i)*J(4,8),Math.sin(i)*J(4,8),Math.ceil(e.eaten/r*1.2),{delay:.35})}}if(e.golden){let e=cp.diamond;for(let n=0;n<3;n++)this.pickups.spawn(e,t.x,t.y,J(-5,5),J(-5,5),this.oreValue(e),{delay:.4})}this.floatText(t.x+n.x,t.y+n.y,e.golden?`GOLDEN POP!`:`POP!`,`pop`,1.2,e.golden?1.3:1),this.shake(.15)}openSupplyPod(e,t){let n=new H(e,t).normalize();this.audio.buy(),this.audio.pop();for(let r=0;r<16;r++){let r=Math.atan2(n.y,n.x)+J(-1,1);this.pickups.spawn(Dm,e,t,Math.cos(r)*J(4,9),Math.sin(r)*J(4,9),this.coinValue*4,{delay:.3})}this.bombsLeft+=2,this.player.fuel=this.player.fuelMax,this.timeLeft+=5,this.floatText(e+n.x,t+n.y,`SUPPLIES! +2 💣 +5s`,`item`,1.8,1.2),this.app.hud.flashTimer(),this.fx.shockwave(e,t,3,4892927,.5)}cometCaught(e,t){let n=Math.round(45*this.levelMult);this.audio.fanfareWin(),this.audio.artifact();for(let r=0;r<14;r++){let r=J(0,6.28);this.pickups.spawn(Dm,e,t,Math.cos(r)*J(3,8),Math.sin(r)*J(3,8),n,{auto:!0,delay:.2})}this.fx.explosion(e,t,1.6,new G(1,.85,.3)),this.floatText(e,t+.6,`COMET CAUGHT!`,`chest`,1.6,1.3),this.bumpCombo(10)}update(e,t){switch(this.time+=e,ff.time.value+=e,this.barkT-=e,this.blockedT-=e,this.coreFxT-=e,this.core.uniforms.uFlash.value*=Math.exp(-14*e),this.core.group.rotation.y+=e*.4,this.core.cage.rotation.x+=e*.3,this.core.cage.rotation.z-=e*.2,this.core.spikes.rotation.y-=e*.25,this.core.light.intensity=2.2+Math.sin(this.time*5)*.5+this.core.uniforms.uFlash.value*4,this.state){case`intro`:this.updateIntro(e,t);break;case`play`:this.updatePlay(e,t);break;case`win`:this.updateWin(e);break;case`lose`:this.updateLose(e);break;case`done`:this.updateDone(e)}this.objects.update(e),this.critters.update(e),this.bombs.update(e),this.helpers.update(e),this.events.update(e);let n=this.player;this.pickups.update(e,this.terrain,n,this.magnetRange,e=>this.collectPickup(e),this.fx),this.embedded.twinkle(e,this.fx,n.pos.x,n.pos.y),this.terrain.update(),this.pendingT-=e,this.pendingT<=0&&this.pendingMoney>0&&(this.pendingT=.22,this.floatText(n.pos.x+n.up.x*1.1,n.pos.y+n.up.y*1.1,`+`+jd(this.pendingMoney),`money`,1,.9),this.pendingMoney=0)}updateIntro(e,t){this.stateT+=e;let n=this.stateT,r=this.player,i=this.app.rig,a=this.spawnDir;n>.35&&(t.dig||t.jumpPressed)&&n<1.75&&(this.stateT=1.75);let o=1.6,s=this.pod.group;if(n<o){let e=Dd(Math.min(1,n/o)),t=this.podPos.clone().lerp(this.spawn,e);s.position.set(t.x-a.x*.12,t.y-a.y*.12,-.1),this.pod.flame.visible=!0,this.pod.flame.scale.set(1,.7+Math.random()*.5,1),Math.random()<.8&&this.fx.puff(t.x,t.y,0,-a.x*3+J(-1,1),-a.y*3+J(-1,1),.8,Om.setRGB(1,.6,.3),.6,.5)}else if(!this.flags.landed){this.flags.landed=!0,s.position.set(this.spawn.x-a.x*.12,this.spawn.y-a.y*.12,-.1),this.pod.flame.visible=!1,this.shake(.5),this.audio.thud(.7),this.audio.explosion(.3),this.fx.debrisBurst(this.spawn.x,this.spawn.y,a.x,a.y,18,new G(.55,.5,.45),6,1);for(let e=0;e<14;e++)this.fx.puff(this.spawn.x,this.spawn.y,.3,J(-6,6),J(-6,6),J(.8,1.5),new G(.6,.55,.5),1.6,.6);this.fx.shockwave(this.spawn.x,this.spawn.y,5,0xffe0b0,.5)}s.rotation.z=Math.atan2(a.y,a.x)-Math.PI/2,this.pod.beacon.visible=Math.sin(n*10)>0,n>1.9&&!r.root.visible&&(r.root.visible=!0,r.pos.copy(this.spawn).addScaledVector(a,1.2).addScaledVector(new H(a.y,-a.x),.9),r.vel.set(a.x*7+a.y*3,a.y*7-a.x*3),this.audio.jump(),this.audio.squeak(1.2),r.jelly.stretch(6),this.bark(Td([`Let's DIG!`,`Wheee!`,`Gus is here!`,`Time to dig!`]),!0)),r.root.visible&&r.update(e,{moveX:0,jump:!1,jumpPressed:!1},this.aim,this.terrain,this.coreR,this.audio),i.tPos.copy(n<1.2?this.spawn.clone().multiplyScalar(.55):this.spawn),i.tDist=n<1?this.gen.R*2.6+8:12.5*this.app.zoomMul,i.tRoll=Math.atan2(a.y,a.x)-Math.PI/2,n>2.35&&this.startPlay()}startPlay(){this.state=`play`,this.stateT=0,this.player.control=!0,this.podLeave=0;let e=this.app.progress;if(this.level===1&&!e.s.seenIntro){for(let e of Sp.intro1)this.app.dialogue.say(e[0],e[1],{priority:2});e.s.seenIntro=!0,e.save()}else if(this.isBoss)for(let e of Sp.boss)this.app.dialogue.say(e[0],e[1].replace(`{name}`,this.gen.name),{priority:2});else this.say(`start`,{priority:1});this.app.onPlayStart(this)}updatePlay(e,t){let n=this.player,r=this.app;if(this.stateT+=e,this.podLeave!==null&&this.podLeave!==void 0){this.podLeave+=e;let t=this.spawnDir,n=this.pod.group;if(this.podLeave>.6){let e=Dd(Math.min(1,(this.podLeave-.6)/1.6));n.position.set(this.spawn.x+t.x*e*30,this.spawn.y+t.y*e*30,-.1),this.pod.flame.visible=!0,Math.random()<.6&&this.fx.puff(n.position.x,n.position.y,0,-t.x*3,-t.y*3,.8,Om.setRGB(1,.6,.3),.5,.5),e>=1&&(n.visible=!1,this.podLeave=null)}}let i=this.timeLeft;this.timeLeft-=e;let a=this.timeTotal/2;if(i>a&&this.timeLeft<=a&&this.say(`half`,{priority:1}),i>30&&this.timeLeft<=30&&this.timeTotal>40&&(this.say(`t30`,{priority:1}),this.audio.alarm()),i>10&&this.timeLeft<=10&&(this.say(`t10`,{priority:2}),this.audio.alarm()),this.timeLeft<10&&Math.floor(i)!==Math.floor(this.timeLeft)&&this.audio.tick(),this.timeLeft<=0){this.timeLeft=0,this.lose();return}if(n.gravity=22*(this.events.lowgrav?.4:1),this.rocket-=e,this.rocket>0&&(n.fuel=n.fuelMax),n.update(e,t,this.aim,this.terrain,this.coreR,this.audio),n.jetting&&Math.random()<e*.4&&this.bark(Td(Cp.jet)),n.pos.length()>this.gen.R+30&&(n.vel.multiplyScalar(.9),n.vel.addScaledVector(n.pos.clone().normalize(),-40*e)),this.updateTool(e,t),t.bombPressed&&n.control){if(this.bombsLeft>0){let e=n.toolTipWorld(new U);this.bombs.throw(e.x,e.y,this.aim.x-e.x,this.aim.y-e.y,n.vel.x,n.vel.y)&&(this.bombsLeft--,this.app.hud.bombsChanged(),n.recoil=1)}else this.audio.error(),this.floatText(n.pos.x,n.pos.y+1.2,`Out of dynamite!`,`info`,1,.8)}this.combo>0&&(this.comboT-=e,this.comboT<=0&&(this.combo>=10&&this.floatText(n.pos.x+n.up.x*1.6,n.pos.y+n.up.y*1.6,`Combo ended: ${Math.floor(this.combo)}`,`info`,1.2,.9),this.combo=0,this.frenzy=!1)),!this.coreSeen&&n.pos.length()<this.coreR+7&&(this.coreSeen=!0,this.say(`coreSeen`,{priority:1}),this.app.hud.showCore(!0)),this.idleT=t.dig||t.moveX?0:this.idleT+e,this.idleT>14&&(this.idleT=-10,this.say(`idle`)),this.sky.setApproach(this.timeFrac);let o=wd(.5,1,this.timeFrac);this.audio.setIntensity(.25+o*.45+this.comboTier*.06+(this.frenzy?.2:0));let s=r.rig,c=new H(this.aim.x-n.pos.x,this.aim.y-n.pos.y);c.length()>4&&c.setLength(4),s.tPos.set(n.pos.x+n.up.x*1.4+c.x*.22+n.vel.x*.12,n.pos.y+n.up.y*1.4+c.y*.22+n.vel.y*.12),s.tRoll=Math.atan2(n.up.y,n.up.x)-Math.PI/2,s.tDist=(12.5+Sd(n.vel.length()-6,0,10)*.3+ +!!this.frenzy)*r.zoomMul;let l=r.post.u;l.uRed.value=this.timeLeft<10?(.45+.45*Math.sin(this.time*7))*(1-this.timeLeft/10)+.2:0,l.uFrenzy.value+=(+!!this.frenzy-l.uFrenzy.value)*Math.min(1,e*4),l.uSat.value=1.08+(this.events.flare?.15:0)}updateTool(e,t){let n=this.player,r=this.terrain,i=this.d.tool,a=this.fx,o=t.dig&&n.control&&n.stun<=0,s=n.pos.x+n.up.x*.15,c=n.pos.y+n.up.y*.15,l=this.aim.x-s,u=this.aim.y-c,d=Math.hypot(l,u)||1;l/=d,u/=d;let f=i.range,p=this._hit,m=r.raycast(s,c,l,u,f+.3,p)?p.t:1/0,h=km(s,c,l,u,this.coreR*.95),g=h<m&&h<=f+.3,_=Math.min(m,h,f),v=s+l*_,y=c+u*_,b=m<=f+.3||g,x=i.style,S=x!==`swing`,C=this.digMult;if(this.digPoint.set(9999,9999),o&&(n.effort=1,this.idleT=0),o&&this.events.comet&&(this.events.hitComet(this.aim.x,this.aim.y,.5)||this.events.hitComet(v,y,i.radius)),!S){if(o||this.swingP>0){let t=this.swingP;this.swingP+=e*i.rate,t<.5&&this.swingP>=.5&&this._swingImpact(s,c,l,u,b,g,m,h,i,C),this.swingP>=1&&(this.swingP=o?this.swingP-1:0)}let t=this.swingP;n.swing=t<.4?-Math.sin(t/.4*Math.PI/2)*.95:t<.55?-.95+(t-.4)/.15*1.5:.55*(1-(t-.55)/.45),this.audio.loop(`drill`,!1),this.audio.loop(`beam`,!1),this.audio.loop(`hole`,!1),this.beam.group.visible=!1,ff.heat.value*=Math.exp(-5*e);return}n.swing=0;let w=n.tool,T=x===`beam`||x===`plasma`||x===`blackhole`||x===`cosmic`;if(w.spin&&(w.spin.rotation.x+=e*(o?40:3)),w.bit&&(w.bit.position.x=o?.62+Math.sin(this.time*110)*.05:.62),o&&x===`jitter`&&(n.recoil=.6+Math.random()*.4),this.audio.loop(x===`jitter`||x===`spin`?`drill`:`beam`,o&&(T||b),+!!o),this.audio.loop(`hole`,o&&x===`blackhole`),o&&T?this._showBeam(n,v,y,x,e):this.beam.group.visible=!1,!o||!b){ff.heat.value*=Math.exp(-5*e);return}let E=v+l*i.radius*.3,D=y+u*i.radius*.3;if(this.digPoint.set(E,D),g){this.damageCore(i.dps*e*6*C,v,y),Math.random()<.5&&a.spark(v,y,.6,-l*6+J(-3,3),-u*6+J(-3,3),Om.setRGB(.5,1,1),.3,.08,4),this.shake(.06);return}let O=this._dig;if(O.broken.length=0,r.dig(E,D,i.radius,i.dps*e*C,i.tier,O,{tierFloor:.3}),this.onBroken(O.broken,{x:E,y:D,nx:-l,ny:-u}),this.objects.onToolHit(E,D,i.radius),this.critters.hit(E,D,i.radius,e*1.6,2),O.touched){let t=ap[O.mat]||ap[1];ff.heatPos.value.set(v,y,1),ff.heat.value+=((T?1:.4)-ff.heat.value)*Math.min(1,e*8),Math.random()<.9&&a.spark(v,y,.7,-l*J(3,8)+J(-3,3),-u*J(3,8)+J(-3,3),Om.set(t.spark),.35,.08,6),Math.random()<.25&&a.puff(v,y,.6,-l*1.5+J(-1,1),-u*1.5+J(-1,1),J(.4,.8),Om.set(t.color).multiplyScalar(1.3),1.1,.35),O.broken.length&&a.debrisBurst(v,y,-l,-u,Math.min(4,O.broken.length*2),Om.set(t.color),4,.8),Math.random()<e*8&&this.audio.dig(t.key,.6),this.shake(x===`jitter`?.09:.05),O.blocked&&this._blocked(v,y,O)}if(x===`blackhole`||x===`cosmic`)for(let e of this.pickups.list)Math.hypot(e.x-v,e.y-y)<3.5&&(e.auto=!0)}_swingImpact(e,t,n,r,i,a,o,s,c,l){let u=this.player,d=this.fx,f=this.terrain,p=Math.min(o,s),m=e+n*Math.min(c.range,p),h=t+r*Math.min(c.range,p);if(this.critters.hit(m,h,c.radius+.3,.55,6)&&(this.shake(.12),this.hitstop=Math.max(this.hitstop,.04)),this.events.comet&&this.events.hitComet(m,h,c.radius+.4),!i){this.audio.whoosh(.35);return}let g=c.dps/c.rate*l,_=e+n*p,v=t+r*p;if(u.recoil=1,this.app.rig.punch(n*.06,r*.06),a){this.damageCore(g*6,_,v),this.audio.hitStone(1.2),this.hitstop=Math.max(this.hitstop,.05);return}let y=_+n*c.radius*.35,b=v+r*c.radius*.35,x=this._dig;x.broken.length=0,f.dig(y,b,c.radius,g,c.tier,x,{tierFloor:.3}),this.onBroken(x.broken,{x:y,y:b,nx:-n,ny:-r}),this.objects.onToolHit(y,b,c.radius);let S=ap[x.mat]||ap[1],C=Om.set(S.color);d.debrisBurst(_,v,-n,-r,4+Math.min(8,x.broken.length*2),C.clone(),5.5,1);for(let e=0;e<7;e++)d.spark(_,v,.7,-n*J(3,9)+J(-4,4),-r*J(3,9)+J(-4,4),new G(S.spark),.35,.09,8);d.puff(_,v,.7,-n*2,-r*2,J(.6,1),C.clone().multiplyScalar(1.3),1.2,.45),this.audio.dig(S.key,1),x.broken.length>=3&&this.audio.hitStone(.6),this.shake(.1+Math.min(.15,x.broken.length*.02)),x.broken.length>=4&&(this.hitstop=Math.max(this.hitstop,.025)),x.blocked&&this._blocked(_,v,x)}_blocked(e,t,n){if(!(this.blockedT>0)){this.blockedT=.5;for(let n=0;n<6;n++)this.fx.spark(e,t,.8,J(-6,6),J(-6,6),Om.setRGB(1,.9,.6),.25,.07,3);this.audio.clink(),this.flags.blockedCount=(this.flags.blockedCount||0)+1,this.flags.blockedCount%4==1&&(this.floatText(e,t+.5,`TOO HARD!`,`warn`,1,.9),this.bark(Td(Cp.tooHard))),this.flags.blockedCount===3&&(this.say(`tooHard`,{priority:1}),this.app.hud.hint(`bomb`))}}_showBeam(e,t,n,r,i){let a=this.beam;a.group.visible=!0;let o=e.toolTipWorld(new U),s=t-o.x,c=n-o.y,l=Math.hypot(s,c);a.group.position.set(o.x,o.y,o.z),a.group.rotation.set(0,0,Math.atan2(c,s));let u=r===`plasma`?.55:r===`cosmic`?.7:r===`blackhole`?.3:.32,d=.85+Math.random()*.3;a.outer.scale.set(l,u*d,1),a.inner.scale.set(l,u*.35*d,1);let f=e.tool.beamColor||new G(1,.3,.2);r===`cosmic`&&f.setHSL(this.time*.6%1,1,.6),r===`blackhole`&&f.setRGB(.6,.3,1),a.outer.material.color.copy(f).multiplyScalar(3),a.end.position.set(l,0,0),a.end.scale.setScalar((r===`blackhole`?2.6:r===`plasma`||r===`cosmic`?2.2:1.3)*d),a.end.material.color.copy(f).multiplyScalar(2.5),a.hole.visible=r===`blackhole`,a.hole.visible&&(a.hole.position.set(l,0,.1),a.hole.rotation.z+=i*8);let p=this.fx;if(r===`plasma`&&Math.random()<.9&&p.add.emit(o.x,o.y,o.z,s/l*14+J(-1.5,1.5),c/l*14+J(-1.5,1.5),0,l/14,.35,.6,f.r*2,f.g*2,f.b*2,1,0,0,0),r===`blackhole`)for(let e=0;e<3;e++){let e=J(0,6.28),r=J(1.2,2.4);p.add.emit(t+Math.cos(e)*r,n+Math.sin(e)*r,.7,-Math.cos(e)*r*2.5-Math.sin(e)*3,-Math.sin(e)*r*2.5+Math.cos(e)*3,0,.4,.15,.02,.7,.4,1.5,1,0,0,0)}r===`cosmic`&&Math.random()<.8&&p.spark(t,n,.8,J(-7,7),J(-7,7),Om.setHSL(Math.random(),1,.6),.5,.1,2),this.app.fxLightAt(t,n,f,r===`beam`?10:16)}win(){if(this.state!==`play`)return;this.state=`win`,this.stateT=0;let e=this.player,t=this.app;e.control=!1,this.audio.stopAllLoops(),this.audio.shatter(),this.audio.explosion(2.2),this.audio.setMusicFilter(!1),t.sdk.happytime(),t.post.u.uFlash.value=1,t.post.u.uFlashColor.value.setRGB(.8,1,1),this.shake(1),this.hitstop=.35,this.beam.group.visible=!1,this.say(`win`,{priority:3});let n=this.terrain.buildFragments(10+Math.round(this.gen.R/4),this.gen.rng);this.frags=[];for(let e of n){let n=new mi(e.geometry,t.mats.terrain);n.position.copy(e.center),n.castShadow=!1,n.receiveShadow=!0,this.root.add(n);let r=e.center.clone();r.z=0;let i=r.length()||1;r.divideScalar(i),this.frags.push({m:n,vel:new U(r.x*J(5,10),r.y*J(5,10),J(-4,6)),spin:new U(J(-1,1),J(-1,1),J(-1,1)).multiplyScalar(J(.5,1.5))})}this.terrain.group.visible=!1,this.dome.visible=!1;for(let e of this.embedded.meshes)e&&(e.visible=!1);this.objects.group.visible=!1,this.critters.dispose(),this.core.group.visible=!1,this.fx.explosion(0,0,4,new G(.4,1,1.2)),this.fx.shockwave(0,0,this.gen.R*2.4,0x9ff8ff,1.2),this.fx.flashLight(0,0,new G(.5,1,1),150,1.5,this.gen.R*3);let r=Math.min(40,10+this.level*2),i=lp[Math.min(7,this.gen.params.maxTier)];for(let e=0;e<r;e++){let t=cp[this.events.rng.weighted(i)],n=J(0,6.28),r=J(6,16);this.pickups.spawn(t,Math.cos(n),Math.sin(n),Math.cos(n)*r,Math.sin(n)*r,this.oreValue(t),{auto:!0,delay:.8+e*.03})}this.fx.terrain=null,e.vel.set(e.up.x*4,e.up.y*4)}updateWin(e){this.stateT+=e;let t=this.stateT,n=this.player,r=this.app.rig;for(let t of this.frags)t.m.position.addScaledVector(t.vel,e),t.m.rotation.x+=t.spin.x*e,t.m.rotation.y+=t.spin.y*e,t.m.rotation.z+=t.spin.z*e,t.vel.multiplyScalar(Math.exp(-.3*e));n.vel.multiplyScalar(Math.exp(-1.2*e)),n.pos.addScaledVector(n.vel,e),n.jelly.thrust=.4,n.jelly.mouthT=.9,n.jelly.update(e,{x:0,y:0}),n.root.position.set(n.pos.x,n.pos.y,0),n.root.rotation.z+=e*.6,this.pickups.list.forEach(e=>{e.auto=!0}),r.tPos.set(n.pos.x*.5,n.pos.y*.5),r.tDist=Math.min(80,this.gen.R*2.2+18),r.zoomK=1.2,this.sky.setApproach(Math.max(0,this.timeFrac-t*.15)),t>1&&!this.flags.photo&&(this.flags.photo=!0,this.app.photoReq=!0),t>1.2&&!this.flags.fanfare&&(this.flags.fanfare=!0,this.audio.fanfareWin(),this.banner(`🌍 EARTH SAVED!`,`${this.gen.name} has been cancelled`,`#6ef04a`)),(t>4.2&&this.pickups.list.length===0||t>6.5)&&this.finish(`win`)}lose(){if(this.state!==`play`)return;this.state=`lose`,this.stateT=0;let e=this.player;e.control=!1,this.audio.stopAllLoops(),this.audio.alarm(),this.beam.group.visible=!1,this.say(`lose`,{priority:3}),this.approach0=this.timeFrac,this.app.rig.zoomK=1.5}updateLose(e){this.stateT+=e;let t=this.stateT,n=this.app.rig,r=this.app.post.u,i=this.player;i.update(e,{moveX:0,jump:!1,jumpPressed:!1},this.aim,this.terrain,this.coreR,this.audio),i.jelly.mouthT=1,n.tPos.set(0,0),n.tDist=this.gen.R*3+12;let a=wd(.4,2.6,t);if(this.sky.setApproach(Cd(this.approach0,1,a)),this.root.position.z=-Dd(Sd((t-.8)/1.9,0,1))*this.gen.R*30,this.root.rotation.z+=e*.15*a,t>.8&&t<2.7&&this.shake(.25),t>2.7&&!this.flags.impact){this.flags.impact=!0,this.root.visible=!1,r.uFlash.value=1,r.uFlashColor.value.setRGB(1,.85,.6),this.shake(1),this.audio.explosion(3),this.audio.thud(1);let e=this.app.progress;e.s.earthDamage=Math.min(12,e.s.earthDamage+1),this.sky.setDamage(e.s.earthDamage),this.sky.flashEarth(1)}t>3.6&&!this.flags.photo&&(this.flags.photo=!0,this.app.photoReq=!0),t>2.7&&(this.sky.flashEarth(Math.max(0,1-(t-2.7)/1.5)),this.sky.setApproach(.55)),t>3.4&&!this.flags.trombone&&(this.flags.trombone=!0,this.audio.sadTrombone(),this.banner(`💥 IMPACT!`,`Earth needs a band-aid. Again.`,`#ff4f4f`)),t>5.2&&this.finish(`lose`)}revive(e=30){this.state=`play`,this.stateT=0,this.timeLeft=e,this.timeTotal=Math.max(this.timeTotal,e),this.root.visible=!0,this.root.position.z=0,this.root.rotation.z=0,this.player.control=!0,this.flags.impact=!1,this.flags.trombone=!1,this.revived=!0;let t=this.app.progress;t.s.earthDamage=Math.max(0,t.s.earthDamage-1),this.sky.setDamage(t.s.earthDamage),this.app.rig.zoomK=2.4,this.banner(`⏪ TIME REWOUND!`,`+${e} seconds — finish the job!`,`#6ef04a`),this.app.hud.flashTimer()}finish(e){this.state!==`done`&&(this.result=e,this.state=`done`,this.stateT=0,this.app.onMissionEnd(this,e))}updateDone(e){if(this.stateT+=e,this.result===`win`){for(let t of this.frags||[])t.m.position.addScaledVector(t.vel,e),t.m.rotation.x+=t.spin.x*e,t.m.rotation.y+=t.spin.y*e;this.player.jelly.update(e,{x:0,y:0}),this.player.root.rotation.z+=e*.6}}rewards(){let e=this.result===`win`,t=e?Math.round(60*this.level**1.35*(this.isBoss?3:1)*this.d.incomeMult):0,n=e?Math.round(this.timeLeft*this.levelMult):0;return{loot:this.earned,bonus:t,timeBonus:n,total:this.earned+t+n}}scanTargets(){let e=this.d.scanner;if(!e||this.state!==`play`)return[];let t=e>=3?60:13,n=[];for(let r of this.objects.items)r.state===`hidden`&&(Math.hypot(r.pos.x-this.player.pos.x,r.pos.y-this.player.pos.y)<t||e>=2&&r.kind===`artifact`)&&n.push(r);return n}dispose(){let e=this.app;this.audio.stopAllLoops(),this.objects.dispose(),this.critters.dispose(),this.bombs.dispose(),this.helpers.dispose(),this.events.dispose(),this.embedded.dispose(),this.terrain.dispose(),this.dome.geometry.dispose();for(let e of this.frags||[])this.root.remove(e.m),e.m.geometry.dispose();this.root.remove(this.core.group,this.player.root,this.pod.group,this.beam.group),e.scene.remove(this.root),this.pickups.clear(),e.fx.clear(),e.ft.clear(),ff.heat.value=0}};function jm(){return{v:1,money:0,level:1,tool:0,toolsOwned:up.map((e,t)=>t===0),toolLvl:up.map(()=>0),up:Object.fromEntries(Object.keys(pp).map(e=>[e,0])),artifacts:{},stats:{saved:0,lost:0,earned:0,blocks:0,ores:0,bestCombo:0,bombs:0,critters:0,missions:0,chests:0,playTime:0},settings:{music:.55,sfx:.9,quality:`auto`,shake:1,muted:!1},earthDamage:0,seenIntro:!1,seenTips:{}}}function Mm(e,t){if(!t||typeof t!=`object`)return e;for(let n of Object.keys(e)){if(!(n in t))continue;let r=e[n],i=t[n];if(Array.isArray(r)){if(Array.isArray(i))for(let e=0;e<r.length;e++)i[e]!==void 0&&(r[e]=i[e])}else r&&typeof r==`object`?e[n]=Mm(r,i):typeof i==typeof r&&(e[n]=i)}return e}var Nm=new class{constructor(){this.s=jm(),this._saveT=null}load(){return this.s=Mm(jm(),ad.load()),this.s.toolsOwned[0]=!0,this}save(e=!1){e?(clearTimeout(this._saveT),this._saveT=null,ad.save(this.s)):this._saveT||(this._saveT=setTimeout(()=>{this._saveT=null,ad.save(this.s)},400))}reset(){this.s=jm(),this.save(!0)}get money(){return this.s.money}addMoney(e){this.s.money=Math.max(0,Math.round(this.s.money+e))}spend(e){return this.s.money<e?!1:(this.s.money-=e,!0)}hasArtifact(e){return(this.s.artifacts[e]||0)>0}ownedSet(){return new Set(Object.keys(this.s.artifacts).filter(e=>this.s.artifacts[e]>0))}addArtifact(e){let t=this.completedSets(),n=!this.hasArtifact(e);return this.s.artifacts[e]=(this.s.artifacts[e]||0)+1,{isNew:n,newSet:this.completedSets().find(e=>!t.includes(e))||null}}artifactValue(e,t){let n=_p[gp.find(t=>t.key===e).rarity].value*(1+(t-1)*.15);return Math.round(n*(this.hasArtifact(e)?.5:1))}completedSets(){return hp.filter(e=>gp.filter(t=>t.set===e.key).every(e=>this.hasArtifact(e.key))).map(e=>e.key)}setProgress(e){let t=gp.filter(t=>t.set===e);return{have:t.filter(e=>this.hasArtifact(e.key)).length,total:t.length}}collectionCount(){return gp.filter(e=>this.hasArtifact(e.key)).length}get toolIdx(){return this.s.tool}toolStats(){return fp(this.s.tool,this.s.toolLvl[this.s.tool])}buyTool(e){return this.s.toolsOwned[e]?(this.s.tool=e,!0):this.spend(up[e].price)?(this.s.toolsOwned[e]=!0,this.s.tool=e,!0):!1}toolUpCost(e){let t=this.s.toolLvl[e];return t>=5?1/0:dp(e,t)}upgradeTool(e){let t=this.toolUpCost(e);return!isFinite(t)||!this.spend(t)?!1:(this.s.toolLvl[e]++,!0)}upLevel(e){return this.s.up[e]||0}upCost(e){let t=this.upLevel(e);return t>=pp[e].max?1/0:mp(e,t)}buyUpgrade(e){let t=this.upCost(e);return!isFinite(t)||!this.spend(t)?!1:(this.s.up[e]++,!0)}derived(){let e=e=>this.upLevel(e),t=new Set(this.completedSets());return{speed:6.2*(1+.1*e(`speed`)),fuel:(1.4+.45*e(`fuel`))*(t.has(`junk`)?1.2:1),thrust:36*(1+.12*e(`thrust`)),magnet:(2.2+.9*e(`magnet`))*(t.has(`alien`)?1.25:1),bombs:3+e(`bombs`),bombRadius:2.3+.38*e(`bombPower`),oreMult:(1+.12*e(`haggle`))*(t.has(`lost`)?1.1:1),timeBonus:7*e(`chrono`)+(t.has(`snack`)?10:0),luck:e(`luck`),scanner:e(`scanner`),sats:e(`sats`),satPower:1+.35*e(`satPower`),drone:e(`drone`),digMult:t.has(`fossil`)?1.1:1,incomeMult:t.has(`legend`)?1.25:1,tool:this.toolStats(),toolIdx:this.s.tool}}},Pm=[0,10,25,50,100,200],Fm=[1,1.5,2,3,4,5],Im={chest:`🧰`,artifact:`⭐`,tnt:`🧨`,gas:`☁️`,fuel:`⛽`,time:`⏳`,mystery:`❓`,bombs:`💣`},Lm=class{constructor(e,t,n){this.thumbs=t,this.isTouch=n;let r=this.el=document.createElement(`div`);r.className=`hud`,r.innerHTML=`
      <div class="hud-tl">
        <div class="money"><span class="coin"></span><span class="money-val">$0</span></div>
        <div class="combo"><div class="combo-mult">x1</div><div class="combo-info"><div class="combo-count">0 COMBO</div><div class="combo-bar"><i></i></div></div></div>
      </div>
      <div class="hud-tc">
        <div class="timer-lbl">IMPACT IN</div>
        <div class="timer">00:00.0</div>
        <div class="ast-name"><span class="ast-tag"></span><span class="ast-nm"></span></div>
        <div class="chips"></div>
      </div>
      <div class="hud-tr">
        <button class="btn-pause" title="Pause">❚❚</button>
        <div class="corebar"><div class="corebar-lbl">CORE INTEGRITY</div><div class="corebar-bg"><i></i><b></b></div></div>
      </div>
      <div class="depth"><div class="depth-track"><div class="depth-core"></div><div class="depth-gus"></div></div><div class="depth-lbl">0m</div></div>
      <div class="hud-bc">
        <div class="toolchip"><img alt=""><div><div class="tool-nm"></div><div class="tool-lv"></div></div></div>
        <div class="bombs"><span class="bomb-ic">🧨</span><span class="bomb-n">x3</span></div>
      </div>
      <div class="fuelpop"><i></i></div>
      <div class="banner"><div class="banner-t"></div><div class="banner-s"></div></div>
      <div class="hint"></div>
      <div class="artpop"><div class="artpop-badge"></div><img alt=""><div class="artpop-name"></div><div class="artpop-rar"></div><div class="artpop-desc"></div><div class="artpop-val"></div></div>
      <div class="namecard"><div class="nc-warn">⚠ INCOMING ASTEROID ⚠</div><div class="nc-name"></div><div class="nc-type"></div><div class="nc-info"></div></div>
      <div class="scan"></div>`,e.appendChild(r);let i=e=>r.querySelector(e);this.moneyEl=i(`.money-val`),this.moneyBox=i(`.money`),this.comboEl=i(`.combo`),this.comboMult=i(`.combo-mult`),this.comboCount=i(`.combo-count`),this.comboBar=i(`.combo-bar i`),this.timerEl=i(`.timer`),this.timerBox=i(`.hud-tc`),this.astTag=i(`.ast-tag`),this.astNm=i(`.ast-nm`),this.chipsEl=i(`.chips`),this.coreBar=i(`.corebar`),this.coreFill=i(`.corebar-bg i`),this.coreGhost=i(`.corebar-bg b`),this.depthGus=i(`.depth-gus`),this.depthLbl=i(`.depth-lbl`),this.toolImg=i(`.toolchip img`),this.toolNm=i(`.tool-nm`),this.toolLv=i(`.tool-lv`),this.bombN=i(`.bomb-n`),this.bombsEl=i(`.bombs`),this.fuelPop=i(`.fuelpop`),this.fuelFill=i(`.fuelpop i`),this.bannerEl=i(`.banner`),this.bannerT=i(`.banner-t`),this.bannerS=i(`.banner-s`),this.hintEl=i(`.hint`),this.artEl=i(`.artpop`),this.nameCard=i(`.namecard`),this.scanEl=i(`.scan`),this.pauseBtn=i(`.btn-pause`),this.shownMoney=0,this.banners=[],this.bannerT0=0,this.bannerOn=!1,this.artQueue=[],this.artT=0,this.hintKey=null,this.hintT=0,this.coreGhostV=1,this.scanPool=[],this._v=new U,this.lastCombo=-1}setVisible(e){this.el.classList.toggle(`show`,e)}begin(e){this.m=e,this.shownMoney=0,this.moneyEl.textContent=`$0`;let t=vp[e.type];this.astTag.textContent=t.name.toUpperCase(),this.astTag.style.background=t.color,this.astNm.textContent=`“${e.gen.name}”`,this.coreBar.classList.remove(`show`),this.coreGhostV=1;let n=e.d.tool;this.thumbs.request(`tool`,n.key,this.toolImg),this.toolNm.textContent=n.name;let r=e.app.progress.s.toolLvl[e.d.toolIdx];this.toolLv.textContent=`TIER ${n.tier}${r?` · ★`+r:``}`,this.bombsChanged(),this.banners=[],this.bannerEl.classList.remove(`show`),this.bannerOn=!1,this.artQueue=[],this.artEl.classList.remove(`show`),this.hint(null),this.tut={step:e.level===1?0:-1,t:0},this.nameCard.querySelector(`.nc-name`).textContent=e.gen.name.toUpperCase();let i=this.nameCard.querySelector(`.nc-type`);i.textContent=`${t.name}${t.tag?` · `+t.tag:``}`,i.style.color=t.color,this.nameCard.querySelector(`.nc-info`).innerHTML=`Asteroid ${e.gen.designation} · Mission ${e.level} · Impact in <b>${Md(e.timeTotal).slice(0,5)}</b>`,this.nameCard.classList.toggle(`boss`,e.isBoss),this.ncT=0,this.el.classList.remove(`urgent`)}bombsChanged(){if(!this.m)return;this.bombN.textContent=`x`+this.m.bombsLeft,this.bombsEl.classList.remove(`bump`),this.bombsEl.offsetWidth,this.bombsEl.classList.add(`bump`),this.bombsEl.classList.toggle(`empty`,this.m.bombsLeft<=0);let e=document.querySelector(`.tc-bomb`);e&&(e.innerHTML=`💣<small>${this.m.bombsLeft}</small>`,e.classList.toggle(`empty`,this.m.bombsLeft<=0))}pulseMoney(){this.moneyBox.classList.remove(`pulse`),this.moneyBox.offsetWidth,this.moneyBox.classList.add(`pulse`)}flashTimer(){this.timerBox.classList.remove(`bonus`),this.timerBox.offsetWidth,this.timerBox.classList.add(`bonus`)}showCore(e){this.coreBar.classList.toggle(`show`,e)}banner(e,t,n=`#fff`){this.banners.push({title:e,sub:t,color:n}),this.banners.length>3&&this.banners.shift()}artifactPopup(e,t,n){this.artQueue.push({key:e,isNew:t,value:n})}hint(e){if(e===this.hintKey)return;this.hintKey=e;let t=this.isTouch,n={dig:t?`👆 Touch & hold the rock to <b>DIG</b>`:`🖱️ Hold <b>LEFT MOUSE</b> to dig toward the cursor`,move:t?`🕹️ Stick to <b>WALK</b> · <b>JET</b> button to fly`:`<b>A / D</b> to walk · <b>SPACE</b> to jump · hold <b>SPACE</b> in the air to <b>JETPACK</b>`,core:`⬇️ Dig down to the glowing <b>CORE</b> and smash it before impact!`,bomb:t?`Rock too hard? Tap <b>🧨</b> to throw dynamite`:`Rock too hard? <b>RIGHT CLICK</b> or <b>Q</b> throws dynamite!`,loot:`✨ Ore, chests & artifacts = 💰 for upgrades at Barry's`}[e];n?(this.hintEl.innerHTML=n,this.hintEl.classList.add(`show`),this.hintT=0):this.hintEl.classList.remove(`show`)}_tutorial(e,t){let n=this.tut;if(!n||n.step<0||t.state!==`play`)return;n.t+=e;let r=t.player;n.step===0?(this.hint(`dig`),t.stats.blocks>=14&&(n.step=1,n.t=0)):n.step===1?(this.hint(`move`),(r.jetting&&n.t>1.5||n.t>9)&&(n.step=2,n.t=0)):n.step===2?(this.hint(`loot`),n.t>5&&(n.step=3,n.t=0)):n.step===3&&(this.hint(`core`),(t.coreSeen||n.t>8)&&(n.step=4,this.hint(null))),this.hintKey===`bomb`&&(t.stats.bombs>0||this.hintT>7)&&this.hint(null)}update(e,t,n,r,i){if(!t)return;this.hintT+=e,this.ncT!==null&&(this.ncT+=e,this.ncT>.15&&this.ncT<3&&this.nameCard.classList.add(`show`),this.el.classList.toggle(`intro`,t.state===`intro`),(this.ncT>=3||t.state!==`intro`&&this.ncT>2.2)&&(this.nameCard.classList.remove(`show`),this.ncT=null,this.el.classList.remove(`intro`))),this._tutorial(e,t);let a=t.earned;this.shownMoney!==a&&(this.shownMoney+=(a-this.shownMoney)*Math.min(1,e*10)+Math.sign(a-this.shownMoney)*.5,Math.abs(a-this.shownMoney)<1&&(this.shownMoney=a),this.moneyEl.textContent=jd(Math.round(this.shownMoney)));let o=Math.floor(t.combo),s=0;for(let e=0;e<Pm.length;e++)o>=Pm[e]&&(s=e);o!==this.lastCombo&&(this.lastCombo=o,this.comboCount.textContent=`${o} COMBO`,this.comboMult.textContent=`x`+Fm[s],this.comboEl.className=`combo t`+s+(o>0?` on`:``),o>0&&(this.comboMult.classList.remove(`pop`),this.comboMult.offsetWidth,this.comboMult.classList.add(`pop`))),this.comboBar.style.transform=`scaleX(${Sd(t.comboT/2.6,0,1).toFixed(3)})`,this.comboEl.classList.toggle(`frenzy`,t.frenzy),this.timerEl.textContent=Md(t.timeLeft);let c=t.timeLeft<10&&t.state===`play`;this.timerBox.classList.toggle(`warn`,t.timeLeft<30&&!c),this.timerBox.classList.toggle(`danger`,c);let l=[];t.events.flare&&l.push([`☀️ DIG x2`,t.events.active.get(`flare`),`flare`]),t.events.lowgrav&&l.push([`🪶 LOW-G`,t.events.active.get(`lowgrav`),`lowg`]),t.rocket>0&&l.push([`⛽ ∞ FUEL`,t.rocket,`fuel`]),t.frenzy&&l.push([`🔥 FRENZY`,null,`frenzy`]);let u=l.map(([e,t,n])=>`<span class="chip ${n}">${e}${t==null?``:` `+Math.ceil(t)+`s`}</span>`).join(``);if(u!==this._chips&&(this._chips=u,this.chipsEl.innerHTML=u),t.coreSeen){let n=Sd(t.coreHP/t.coreMax,0,1);this.coreFill.style.transform=`scaleX(${n.toFixed(3)})`,this.coreGhostV+=(n-this.coreGhostV)*Math.min(1,e*2.5),this.coreGhost.style.transform=`scaleX(${this.coreGhostV.toFixed(3)})`}let d=t.player,f=t.gen.R,p=t.coreR,m=Sd(1-(d.pos.length()-p)/(f-p),0,1);this.depthGus.style.top=(m*100).toFixed(1)+`%`,this.depthLbl.textContent=Math.max(0,Math.round((f-d.pos.length())*2))+`m`;let h=d.fuel<d.fuelMax-.01&&t.state===`play`;if(this.fuelPop.classList.toggle(`show`,h),h){let e=this._project(d.pos.x+d.up.x*.4-d.right.x*.85,d.pos.y+d.up.y*.4-d.right.y*.85,.5,n,r,i);this.fuelPop.style.transform=`translate(${e.x.toFixed(0)}px, ${e.y.toFixed(0)}px)`;let t=d.fuel/d.fuelMax;this.fuelFill.style.transform=`scaleY(${t.toFixed(3)})`,this.fuelPop.classList.toggle(`low`,t<.25)}if(!this.bannerOn&&this.banners.length){let e=this.banners.shift();this.bannerT.textContent=e.title,this.bannerS.textContent=e.sub||``,this.bannerEl.style.setProperty(`--bc`,e.color),this.bannerEl.classList.add(`show`),this.bannerOn=!0,this.bannerT0=0}if(this.bannerOn&&(this.bannerT0+=e,this.bannerT0>2.6&&(this.bannerEl.classList.remove(`show`),this.bannerT0>3&&(this.bannerOn=!1))),this.artT>0)this.artT-=e,this.artT<=0&&this.artEl.classList.remove(`show`);else if(this.artQueue.length){let e=this.artQueue.shift(),t=gp.find(t=>t.key===e.key),n=_p[t.rarity];this.thumbs.request(`artifact`,e.key,this.artEl.querySelector(`img`)),this.artEl.querySelector(`.artpop-badge`).textContent=e.isNew?`NEW ARTIFACT!`:`DUPLICATE`,this.artEl.querySelector(`.artpop-badge`).classList.toggle(`dup`,!e.isNew),this.artEl.querySelector(`.artpop-name`).textContent=t.name;let r=this.artEl.querySelector(`.artpop-rar`);r.textContent=n.name,r.style.color=n.color,this.artEl.querySelector(`.artpop-desc`).textContent=t.desc,this.artEl.querySelector(`.artpop-val`).textContent=`+`+jd(e.value),this.artEl.style.setProperty(`--rc`,n.color),this.artEl.classList.add(`show`),this.artT=3.6}let g=t.scanTargets();for(;this.scanPool.length<g.length;){let e=document.createElement(`div`);e.className=`ping`,this.scanEl.appendChild(e),this.scanPool.push(e)}for(let e=0;e<this.scanPool.length;e++){let t=this.scanPool[e],a=g[e];if(!a){t.style.display=`none`;continue}let o=this._project(a.pos.x,a.pos.y,1,n,r,i),s=o.x,c=o.y,l=!1;(s<36||c<36||s>r-36||c>i-36)&&(l=!0,s=Sd(s,36,r-36),c=Sd(c,76,i-36)),t.style.display=`block`,t.style.transform=`translate(${s.toFixed(0)}px, ${c.toFixed(0)}px)`,t.textContent=Im[a.kind]||`?`,t.className=`ping k-`+a.kind+(l?` off`:``)}}_project(e,t,n,r,i,a){let o=this._v.set(e,t,n).project(r);return{x:(o.x*.5+.5)*i,y:(-o.y*.5+.5)*a}}},Rm=class{constructor(e,t,n){this.portraits=t,this.audio=n,this.el=document.createElement(`div`),this.el.className=`dlg`,this.el.innerHTML=`<div class="dlg-portrait"><div class="dlg-static"></div></div><div class="dlg-body"><div class="dlg-name"></div><div class="dlg-text"></div><div class="dlg-sig"><i></i><i></i><i></i><i></i></div></div>`,e.appendChild(this.el),this.el.querySelector(`.dlg-portrait`).prepend(t.canvas),this.nameEl=this.el.querySelector(`.dlg-name`),this.textEl=this.el.querySelector(`.dlg-text`),this.queue=[],this.cur=null,this.visible=!1,this.el.addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.skip()})}say(e,t,n={}){let r=n.priority||0;if(this.queue.length>=3){let e=Math.min(...this.queue.map(e=>e.pr));if(r<e)return;let t=this.queue.findIndex(t=>t.pr===e);this.queue.splice(t,1)}this.cur&&r===0&&this.queue.length>=1||this.queue.push({speaker:e,text:t,pr:r})}skip(){this.cur&&(this.cur.shown<this.cur.text.length?this.cur.shown=this.cur.text.length:this.cur.hold=0)}clear(){this.queue=[],this.cur=null,this._hide()}_show(){this.visible||(this.visible=!0,this.el.classList.add(`show`))}_hide(){this.visible&&(this.visible=!1,this.el.classList.remove(`show`),this.portraits.setTalking(0))}update(e){if(!this.cur&&this.queue.length){let e=this.queue.shift();this.cur={...e,shown:0,hold:1.6+e.text.length*.035,acc:0};let t=xp[e.speaker]||{name:e.speaker,color:`#fff`};this.nameEl.textContent=t.name,this.nameEl.style.color=t.color,this.el.style.setProperty(`--spk`,t.color),this.textEl.textContent=``,this.portraits.show(e.speaker),this._show(),this.audio.beep()}let t=this.cur;if(!t)this._hide();else{if(t.shown<t.text.length){t.acc+=e*52;let n=Math.floor(t.acc);if(n>0){t.acc-=n;let e=t.shown;t.shown=Math.min(t.text.length,t.shown+n),this.textEl.textContent=t.text.slice(0,t.shown),/[a-z]/i.test(t.text[e]||``)&&this.audio.voice(t.speaker)}this.portraits.setTalking(1)}else this.textEl.textContent=t.text,this.portraits.setTalking(0),t.hold-=e,t.hold<=0&&(this.cur=null,this.queue.length||this._hide());this.visible&&this.portraits.render(e)}}},zm=[``,`Regolith`,`Stone`,`Basalt`,`Ironstone`,`Obsidian`,`Crystal`,`Neutronium`,`Anything`],Bm=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r},Vm=class{constructor(e,t){this.app=t,this.root=e,this.thumbs=t.thumbs,this.audio=t.audio,this.cur=null}_open(e){this.close(),this.cur=e,this.root.appendChild(e),requestAnimationFrame(()=>e.classList.add(`show`)),e.querySelectorAll(`button`).forEach(e=>e.addEventListener(`pointerenter`,()=>this.audio.hover()))}close(){if(!this.cur)return;let e=this.cur;this.cur=null,e.classList.remove(`show`),setTimeout(()=>e.remove(),350)}results(e,t,n){return new Promise(r=>{let i=e.result===`win`,a=Bm(`div`,`screen results `+(i?`win`:`lose`)),o=Td(i?wp:Tp).replace(`{name}`,e.gen.name.toUpperCase()),s=new Date,c=e.stats.artifacts;a.innerHTML=`
        <div class="paper">
          <div class="paper-mast"><span>THE DAILY WOBBLE</span><small>${s.toDateString()} · Vol. ${e.level} · 2¢</small></div>
          <div class="paper-head">${o}</div>
          <div class="paper-photo"><img alt=""><div class="paper-cap">${i?`Gus, 0.86m, pictured moments after cancelling asteroid “${e.gen.name}”.`:`Earth, pictured being fine, honestly, it's fine.`}</div></div>
          <div class="paper-cols"><p>${i?`In a stunning display of wobbling, local jelly Gus dug straight through the heart of the incoming asteroid and smashed its core into gravel. Experts are calling it "extremely crunchy".`:`Despite heroic digging, the asteroid made contact with Earth at approximately way too fast. Officials have applied a band-aid and recommend everyone simply walks it off.`}</p><p>${Td(Ep)}</p></div>
        </div>
        <div class="res-panel">
          <div class="res-title">${i?`EARTH SAVED!`:`IMPACT!`}</div>
          <div class="res-sub">Mission ${e.level} · ${e.gen.name}</div>
          <div class="res-rows">
            <div class="row"><span>Loot collected</span><b data-v="${t.loot}">$0</b></div>
            ${i?`<div class="row"><span>Planet-saved bonus</span><b data-v="${t.bonus}">$0</b></div><div class="row"><span>Time bonus (${Math.ceil(e.timeLeft)}s left)</span><b data-v="${t.timeBonus}">$0</b></div>`:`<div class="row dim"><span>Planet-saved bonus</span><b>—</b></div>`}
          </div>
          <div class="res-stats">
            <div><b>${e.stats.ores}</b><span>ores</span></div><div><b>${e.stats.blocks}</b><span>blocks</span></div><div><b>${Math.floor(e.bestCombo)}</b><span>best combo</span></div><div><b>${e.stats.chests}</b><span>chests</span></div>
          </div>
          ${c.length?`<div class="res-arts">${c.map(()=>`<img alt="">`).join(``)}</div>`:``}
          <div class="res-total"><span>TOTAL</span><b class="total-v">$0</b></div>
          <div class="res-btns">
            ${i?`<button class="btn ad btn-double">📺 DOUBLE LOOT <small>+${jd(t.loot)}</small></button>`:e.revived?``:`<button class="btn ad btn-revive">📺 REWIND TIME <small>+30 seconds</small></button>`}
            <button class="btn primary btn-go">${i?`COLLECT & SHOP ▶`:`KEEP LOOT & RETREAT ▶`}</button>
          </div>
        </div>`,this._open(a),n?a.querySelector(`.paper-photo img`).src=n:a.querySelector(`.paper-photo`).classList.add(`nophoto`),c.forEach((e,t)=>this.thumbs.request(`artifact`,e,a.querySelectorAll(`.res-arts img`)[t]));let l=t.total,u=a.querySelector(`.total-v`),d=[...a.querySelectorAll(`.res-rows b[data-v]`)],f=0,p=()=>{f+=1/60;let e=Sd(f/1.1,0,1),t=1-(1-e)**3;d.forEach(e=>{e.textContent=jd(Math.round(+e.dataset.v*t))}),u.textContent=jd(Math.round(l*t)),Math.random()<.4&&e<1&&this.audio.tick(),e<1&&this.cur===a?requestAnimationFrame(p):(u.textContent=jd(l),this.cur===a&&this.audio.coin())};setTimeout(()=>requestAnimationFrame(p),450);let m=a.querySelector(`.btn-double`);m&&(m.onclick=async()=>{this.audio.click(),m.disabled=!0,m.classList.add(`wait`);let e=await this.app.sdk.rewardedAd();m.classList.remove(`wait`),e?(l+=t.loot,t.doubled=!0,u.textContent=jd(l),u.classList.add(`doubled`),m.innerHTML=`✔ DOUBLED!`,this.audio.buy()):(m.disabled=!1,m.innerHTML=`📺 Ad unavailable — try again`,this.audio.error())});let h=a.querySelector(`.btn-revive`);h&&(h.onclick=async()=>{this.audio.click(),h.disabled=!0,h.classList.add(`wait`);let e=await this.app.sdk.rewardedAd();h.classList.remove(`wait`),e?(this.close(),r({action:`revive`})):(h.disabled=!1,h.innerHTML=`📺 Ad unavailable — try again`,this.audio.error())}),a.querySelector(`.btn-go`).onclick=()=>{this.audio.click(),this.close(),r({action:`continue`,total:l})}})}shop(e){let t=this.app,n=t.progress,r=Bm(`div`,`screen shop`);r.innerHTML=`
      <div class="barry-bubble"></div>
      <div class="shop-panel">
        <div class="shop-head"><div class="shop-title"><span>BARRY'S</span> BARGAIN BUNKER</div><div class="shop-money"><span class="coin"></span><b>$0</b></div></div>
        <div class="tabs">
          <button data-tab="tools">⛏️ TOOLS</button><button data-tab="gear">🎒 GEAR</button><button data-tab="helpers">🛰️ HELPERS</button><button data-tab="museum">🏛️ MUSEUM <small class="mcount"></small></button>
        </div>
        <div class="tab-body"></div>
        <div class="shop-foot">
          <div class="next-info"></div>
          <button class="btn primary btn-launch">LAUNCH ▶</button>
        </div>
      </div>
      <button class="btn-settings" title="Settings">⚙️</button>`,this._open(r),this.shopEl=r;let i=r.querySelector(`.tab-body`),a=r.querySelector(`.shop-money b`),o=r.querySelector(`.barry-bubble`),s=`tools`,c=e=>{let n=Td(Sp[e]);o.textContent=n[1],o.classList.remove(`show`),o.offsetWidth,o.classList.add(`show`),t.shopScene.talk(1.5);for(let e=0;e<6;e++)setTimeout(()=>this.audio.voice(`barry`),e*90);clearTimeout(this._bubT),this._bubT=setTimeout(()=>o.classList.remove(`show`),4200)},l=()=>{a.textContent=jd(n.money)},u=()=>{let e=n.s.level,t=sm(e),i=up[n.s.tool],a=t.maxTier>i.tier;r.querySelector(`.next-info`).innerHTML=`<div class="ni-1">NEXT: <b>MISSION ${e}</b>${t.isBoss?` <span class="boss">⚠ BOSS</span>`:``}</div><div class="ni-2">Hardest rock: <b class="${a?`bad`:`ok`}">${zm[t.maxTier]} (Tier ${t.maxTier})</b> · Your tool: Tier ${i.tier}${a?` — bring dynamite!`:``}</div>`,r.querySelector(`.mcount`).textContent=`${n.collectionCount()}/${gp.length}`},d=e=>{e?(this.audio.buy(),c(`buy`),t.shopScene.happy(),n.save(),t.shopScene.refresh(n)):(this.audio.error(),c(`broke`),t.shopScene.sad()),l(),f(),u()},f=()=>{r.querySelectorAll(`.tabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.tab===s)),i.innerHTML=``,i.scrollTop=0,s===`tools`?this._tools(i,d):s===`gear`?this._ups(i,[`speed`,`fuel`,`thrust`,`magnet`,`bombs`,`bombPower`,`haggle`,`chrono`,`luck`,`scanner`],d):s===`helpers`?this._ups(i,[`sats`,`satPower`,`drone`],d):this._museum(i)};r.querySelectorAll(`.tabs button`).forEach(e=>e.onclick=()=>{this.audio.click(),s=e.dataset.tab,f()}),r.querySelector(`.btn-launch`).onclick=()=>{this.audio.click(),e()},r.querySelector(`.btn-settings`).onclick=()=>{this.audio.click(),this.settings()},l(),f(),u(),setTimeout(()=>c(`shop`),500),this._shopRefresh=()=>{l(),f(),u()}}_tools(e,t){let n=this.app.progress;up.forEach((r,i)=>{let a=n.s.toolsOwned[i],o=n.s.tool===i,s=n.s.toolLvl[i],c=fp(i,s),l=!a&&i>0&&!n.s.toolsOwned[i-1],u=Bm(`div`,`card tool`+(o?` cur`:``)+(l?` locked`:``)),d=up[up.length-1].dps*2.4;u.innerHTML=`
        <div class="thumb"><img alt=""></div>
        <div class="info">
          <div class="nm">${r.name} <span class="tier">TIER ${r.tier}</span>${s?`<span class="stars">${`★`.repeat(s)}</span>`:``}</div>
          <div class="desc">${r.desc}</div>
          <div class="statbars"><div><span>POWER</span><i style="--v:${Math.min(1,Math.log(1+c.dps)/Math.log(1+d)).toFixed(3)}"></i></div><div><span>RANGE</span><i style="--v:${(c.range/7.5).toFixed(3)}"></i></div><div><span>SIZE</span><i style="--v:${(c.radius/3).toFixed(3)}"></i></div></div>
          <div class="digs">Digs up to <b>${zm[Math.min(8,r.tier)]}</b> at full speed</div>
        </div>
        <div class="act"></div>`,this.thumbs.request(`tool`,r.key,u.querySelector(`img`));let f=u.querySelector(`.act`);if(a){let e=Bm(`button`,`btn `+(o?`equipped`:`equip`),o?`✔ EQUIPPED`:`EQUIP`);if(e.onclick=()=>{o||(n.buyTool(i),this.audio.click(),this.app.shopScene.refresh(n),n.save(),this._shopRefresh())},f.appendChild(e),s<5){let e=n.toolUpCost(i),r=Bm(`button`,`btn up`+(n.money>=e?``:` poor`),`SHARPEN ★${s+1}<small>${jd(e)}</small>`);r.onclick=()=>t(n.upgradeTool(i)),f.appendChild(r)}else f.appendChild(Bm(`div`,`maxed`,`MAX ★`))}else{let e=Bm(`button`,`btn buy`+(n.money>=r.price?``:` poor`),l?`🔒 `+jd(r.price):`BUY `+jd(r.price));e.disabled=l,e.onclick=()=>t(n.buyTool(i)),f.appendChild(e)}e.appendChild(u)})}_ups(e,t,n){let r=this.app.progress;for(let i of t){let t=pp[i],a=r.upLevel(i),o=a>=t.max,s=r.upCost(i),c=Bm(`div`,`card up`);c.innerHTML=`
        <div class="icon">${t.icon}</div>
        <div class="info">
          <div class="nm">${t.name}</div>
          <div class="desc">${t.desc}</div>
          <div class="pips">${Array.from({length:t.max},(e,t)=>`<i class="${t<a?`on`:``}"></i>`).join(``)}</div>
          <div class="fx">${t.fx(a)}${o?``:` <span class="arrow">→</span> <b>${t.fx(a+1)}</b>`}</div>
        </div>
        <div class="act"></div>`;let l=c.querySelector(`.act`);if(o)l.appendChild(Bm(`div`,`maxed`,`MAXED`));else{let e=Bm(`button`,`btn buy`+(r.money>=s?``:` poor`),`BUY `+jd(s));e.onclick=()=>n(r.buyUpgrade(i)),l.appendChild(e)}e.appendChild(c)}}_museum(e){let t=this.app.progress,n=t.completedSets();for(let r of hp){let i=t.setProgress(r.key),a=Bm(`div`,`mset`+(n.includes(r.key)?` done`:``));a.style.setProperty(`--sc`,r.color),a.innerHTML=`<div class="mset-head"><b>${r.name}</b><span>${i.have}/${i.total}</span><em>${n.includes(r.key)?`✔ `:`🔒 `}${r.bonus}</em></div><div class="mgrid"></div>`;let o=a.querySelector(`.mgrid`);for(let e of gp.filter(e=>e.set===r.key)){let n=t.hasArtifact(e.key),r=Bm(`div`,`mcell`+(n?` have`:``));r.style.setProperty(`--rc`,_p[e.rarity].color),r.innerHTML=n?`<img alt=""><div class="mn">${e.name}</div>${t.s.artifacts[e.key]>1?`<span class="cnt">x${t.s.artifacts[e.key]}</span>`:``}`:`<div class="unk">?</div><div class="mn">${_p[e.rarity].name}</div>`,n&&(this.thumbs.request(`artifact`,e.key,r.querySelector(`img`)),r.title=`${e.name} (${_p[e.rarity].name})\n${e.desc}`),r.onclick=()=>{n&&(this.audio.click(),this._artInfo(e))},o.appendChild(r)}e.appendChild(a)}}_artInfo(e){let t=Bm(`div`,`artinfo`);t.innerHTML=`<div class="ai-card" style="--rc:${_p[e.rarity].color}"><img alt=""><div class="ai-nm">${e.name}</div><div class="ai-r">${_p[e.rarity].name}</div><div class="ai-d">${e.desc}</div><button class="btn">NICE</button></div>`,this.thumbs.request(`artifact`,e.key,t.querySelector(`img`)),t.onclick=()=>t.remove(),(this.shopEl||this.root).appendChild(t)}pause(e){let t=Bm(`div`,`screen pause`);t.innerHTML=`<div class="pause-box"><div class="pause-t">PAUSED</div><div class="pause-sub">The asteroid politely waits.</div>
      <button class="btn primary btn-res">▶ RESUME</button><button class="btn btn-set">⚙️ SETTINGS</button>
      <div class="howto"><b>HOW TO PLAY</b><br>🖱️ Hold <b>LMB</b> — dig toward cursor<br><b>A/D</b> — walk · <b>SPACE</b> — jump / jetpack<br><b>RMB / Q</b> — throw dynamite<br>Reach the <b>CORE</b> and smash it before the timer hits zero!</div></div>`,this._open(t),t.querySelector(`.btn-res`).onclick=()=>{this.audio.click(),this.close(),e()},t.querySelector(`.btn-set`).onclick=()=>{this.audio.click(),this.settings()}}settings(){let e=this.app,t=e.progress.s.settings,n=Bm(`div`,`settings`);n.innerHTML=`<div class="set-card"><div class="set-t">SETTINGS</div>
      <label>🎵 Music <input type="range" min="0" max="1" step="0.05" class="s-mus" value="${t.music}"></label>
      <label>🔊 Sound FX <input type="range" min="0" max="1" step="0.05" class="s-sfx" value="${t.sfx}"></label>
      <label>📳 Screen shake <input type="range" min="0" max="1.5" step="0.1" class="s-shk" value="${t.shake}"></label>
      <label>✨ Graphics <select class="s-q"><option value="auto">Auto</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label>
      <div class="set-note">Graphics changes apply on the next asteroid.</div>
      <button class="btn primary s-ok">DONE</button>
      <button class="btn danger s-wipe">Reset progress</button></div>`,n.querySelector(`.s-q`).value=t.quality,n.querySelector(`.s-mus`).oninput=n=>{t.music=+n.target.value,e.audio.setMusicVolume(t.music)},n.querySelector(`.s-sfx`).oninput=n=>{t.sfx=+n.target.value,e.audio.setSfxVolume(t.sfx),e.audio.click()},n.querySelector(`.s-shk`).oninput=e=>{t.shake=+e.target.value},n.querySelector(`.s-q`).onchange=n=>{t.quality=n.target.value,e.setQuality(t.quality)},n.querySelector(`.s-ok`).onclick=()=>{this.audio.click(),e.progress.save(),n.remove()};let r=!1;n.querySelector(`.s-wipe`).onclick=t=>{r?(e.progress.reset(),location.reload()):(r=!0,t.target.textContent=`Really? Click again to wipe everything`)},this.root.appendChild(n)}},Hm=class extends An{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Gi;e.deleteAttribute(`uv`);let t=new Po({side:1}),n=new Po,r=new Ss(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new mi(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ei(e,n,6),o=new xn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new mi(e,Um(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new mi(e,Um(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new mi(e,Um(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new mi(e,Um(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new mi(e,Um(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new mi(e,Um(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Um(e){return new Io({color:0,emissive:0xffffff,emissiveIntensity:e})}function Wm(e,t){let n=new rd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:`low-power`});return n.setPixelRatio(1),n.setSize(e,t,!1),n.toneMapping=4,n.toneMappingExposure=1.05,n.outputColorSpace=qe,n.setClearColor(0,0),n}function Gm(e){let t=new An,n=new mc(e);t.environment=n.fromScene(new Hm,.04).texture,n.dispose();let r=new Ts(0xfff0dd,2.6);r.position.set(-2,3,4),t.add(r);let i=new Ts(8961023,2);return i.position.set(3,1,-3),t.add(i),t.add(new Es(4212824,.6)),t}var Km=class{constructor(){this.size=192,this.r=Wm(this.size,this.size),this.scene=Gm(this.r),this.cam=new vs(28,1,.05,50),this.cache=new Map,this.queue=[],this._box=new Gn,this._sph=new gr}_render(e,t=.6,n=.25){let r=new W;r.add(e),r.rotation.set(n,t,0),this.scene.add(r),r.updateMatrixWorld(!0),this._box.setFromObject(r),this._box.getBoundingSphere(this._sph);let i=this._sph.radius/Math.sin(this.cam.fov*Math.PI/360)*1.02;this.cam.position.set(this._sph.center.x,this._sph.center.y,this._sph.center.z+i),this.cam.lookAt(this._sph.center),this.r.render(this.scene,this.cam);let a=this.r.domElement.toDataURL(`image/png`);return this.scene.remove(r),a}get(e,t){let n=e+`:`+t;if(this.cache.has(n))return this.cache.get(n);let r=``;try{if(e===`artifact`)r=this._render(Vf(t),.5,.2);else if(e===`tool`){let e=Ff(t);e.group.rotation.z=.7,r=this._render(e.group,.25,.15)}else e===`object`&&(r=this._render(t(),.5,.25))}catch(e){console.warn(`thumb failed`,n,e)}return this.cache.set(n,r),r}request(e,t,n){let r=e+`:`+t;this.cache.has(r)?n.src=this.cache.get(r):(this.queue.push({kind:e,key:t,img:n}),this._pumping||(this._pumping=!0,requestAnimationFrame(()=>this._pump())))}_pump(){let e=performance.now();for(;this.queue.length&&performance.now()-e<12;){let e=this.queue.shift(),t=this.get(e.kind,e.key);t&&(e.img.src=t)}this.queue.length?requestAnimationFrame(()=>this._pump()):this._pumping=!1}},qm=class{constructor(){this.w=200,this.h=200,this.r=Wm(this.w,this.h),this.r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.r.setSize(this.w,this.h,!1),this.canvas=this.r.domElement,this.canvas.className=`portrait-canvas`,this.scene=Gm(this.r),this.cam=new vs(26,1,.05,50),this.cam.position.set(0,.62,3),this.cam.lookAt(0,.5,0),this.chars={};let e={cmd:{color:0xa070ff,accessory:`commander`,eyeColor:3811962},doc:{color:4186320,accessory:`doctor`,eyeColor:1727056},barry:{color:0xffa040,accessory:`barry`,eyeColor:6961680},gus:{color:7270474,helmet:!0,antenna:!0,eyeColor:2849791}};for(let t in e){let n=new Af(e[t]);n.root.visible=!1,this.scene.add(n.root),this.chars[t]=n}this.active=null,this.talk=0,this.t=0}show(e){for(let t in this.chars)this.chars[t].root.visible=t===e;this.active=this.chars[e]||null,this.active&&(this.active.impulse(.6,0),this.active.land(4))}setTalking(e){this.talk=e}render(e){let t=this.active;t&&(this.t+=e,this.talk>0&&(t.say(.2),Math.random()<e*6&&t.impulse((Math.random()-.5)*.4,-.2)),t.setLook(Math.sin(this.t*.7)*.4,Math.sin(this.t*.45)*.2),t.yaw.rotation.y=Math.sin(this.t*.5)*.25+.15,t.update(e,{x:0,y:0}),this.r.render(this.scene,this.cam))}},Jm=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Ym(){let e=window.matchMedia&&matchMedia(`(pointer: coarse)`).matches,t=Math.min(window.screen.width,window.screen.height)<760,n=navigator.deviceMemory||8,r=navigator.hardwareConcurrency||8;return n<=2||r<=2?`low`:e&&t?`medium`:`high`}function Xm(){let e=document.createElement(`canvas`);e.width=8,e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.35,`rgba(255,255,255,0.35)`),n.addColorStop(.5,`rgba(255,255,255,1)`),n.addColorStop(.65,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,8,64);let r=new Vi(e);return r.colorSpace=qe,r}function Zm(){let e=new W,t=new yo(1,1);t.translate(.5,0,0);let n=Xm(),r=e=>new ni({map:n,color:e,transparent:!0,blending:2,depthWrite:!1}),i=new mi(t,r(new G(3,.5,.4))),a=new mi(t,r(new G(3,3,3))),o=new mi(new yo(1,1),new ni({map:q.glow(),color:new G(3,1,.5),transparent:!0,blending:2,depthWrite:!1})),s=new W;s.add(new mi(new qi(.42,32),new ni({color:0})));let c=new mi(new bo(.42,.95,48),new ni({map:q.ring(),color:new G(1.6,.8,3),transparent:!0,blending:2,depthWrite:!1}));s.add(c);for(let e of[i,a,o])e.renderOrder=22,e.frustumCulled=!1;return s.renderOrder=23,e.add(i,a,o,s),{group:e,outer:i,inner:a,end:o,hole:s}}var Qm=new class{constructor(){this.ui=document.getElementById(`ui`),this.canvas=document.getElementById(`game`),this.mode=`loading`,this.paused=!1,this.adPlaying=!1,this.m=null,this.zoomMul=1,this.sdk=ad,this.audio=sd,this.progress=Nm,this.frameMs=16,this.resScale=1,this.resT=0}setLoad(e,t){let n=document.querySelector(`#loader .bar i`);n&&(n.style.width=Math.round(e*100)+`%`);let r=document.querySelector(`#loader .ltxt`);r&&t&&(r.textContent=t)}async boot(){this.setLoad(.05,`Contacting mission control…`),await ad.init(),ad.loadingStart(),Nm.load();let e=Nm.s.settings;this.quality=e.quality===`auto`?Ym():e.quality,sd.setMusicVolume(e.music),sd.setSfxVolume(e.sfx),sd.setExternalMute(ad.settingsMuted),ad.onMuteChange=e=>sd.setExternalMute(e||this.adPlaying),ad.onAdState=e=>{this.adPlaying=e,sd.setExternalMute(e||ad.settingsMuted)},this.setLoad(.12,`Warming up the jelly…`),await Jm();let t=this.renderer=new rd({canvas:this.canvas,antialias:!1,powerPreference:`high-performance`,stencil:!1});t.outputColorSpace=qe,t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.enabled=this.quality!==`low`,t.shadowMap.type=1,this.pr=Math.min(window.devicePixelRatio||1,this.quality===`high`?1.75:this.quality===`medium`?1.25:1),t.setPixelRatio(this.pr),this.sky=new Jd(t,this.quality),this.sky.setDamage(Nm.s.earthDamage),this.setLoad(.3,`Painting the galaxy…`),await Jm();let n=this.scene=new An;n.environment=this.sky.envMap,n.environmentIntensity=.6,this.camera=new vs(45,16/9,.1,2e3),this.rig=new am(this.camera);let r=this.lightRig=new W;n.add(r);let i=this.sun=new Ts(0xfff0dc,2.7);i.position.copy(Nd).multiplyScalar(40),i.target.position.set(0,0,0),r.add(i,i.target),i.castShadow=t.shadowMap.enabled;let a=this.quality===`high`?2048:1024;i.shadow.mapSize.set(a,a),Object.assign(i.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:5,far:90}),i.shadow.bias=-6e-4,i.shadow.normalBias=.04;let o=new Ts(7317759,1.6);o.position.copy(Pd).multiplyScalar(40),r.add(o,o.target);let s=new os(9416959,3811872,.3);s.position.set(0,1,0),r.add(s),this.headlamp=new bs(0xfff2d8,9,14,.7,.85,1.2),n.add(this.headlamp,this.headlamp.target),this.toolLight=new Ss(0xff6040,0,7,1.6),n.add(this.toolLight),this.toolLightT=0,this.setLoad(.42,`Grinding space rocks…`),await Jm();let c=vd(this.quality===`low`?256:512);c.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.mats={terrain:mf(c,{bump:1.6,scale:.22,envIntensity:.55}),back:mf(c,{bump:1.1,scale:.22,envIntensity:.3}),dome:mf(c,{bump:1.3,scale:.12,envIntensity:.45})},this.setLoad(.55,`Inflating Gus…`),await Jm(),this.fx=new Vp(n),this.ft=new Hp(this.ui),this.pickups=new tm(n),this.player=new nm,this.core=Hf(),this.pod=Zf(),this.pod.group.scale.setScalar(1.15),this.toolBeam=Zm(),this.input=new rm(this.canvas,this.ui);let l=()=>{sd.unlock()};this.input.onFirstInput=l,window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l),this.thumbs=new Km,this.portraits=new qm,this.hud=new Lm(this.ui,this.thumbs,this.input.isTouch||window.matchMedia&&matchMedia(`(pointer: coarse)`).matches),this.hud.pauseBtn.addEventListener(`click`,e=>{e.stopPropagation(),this.pause()}),this.dialogue=new Rm(this.ui,this.portraits,sd),this.screens=new Vm(this.ui,this),this.shopScene=new Mp(this.sky.envMap),this.worldLayers=[[this.sky.scene,this.sky.camera],[n,this.camera]],this.shopLayers=[[this.shopScene.scene,this.shopScene.camera]],this.post=new df(t,this.worldLayers,this.quality),this.resize(),window.addEventListener(`resize`,()=>this.resize()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.autoPause()}),window.addEventListener(`blur`,()=>this.autoPause()),this.setLoad(.7,`Spotting an incoming asteroid…`),await Jm(),this.startMission(),this.setLoad(.9,`Compiling shaders…`),await Jm(),this.warmup();try{t.compile(this.shopScene.scene,this.shopScene.camera)}catch{}this.setLoad(1,`GO!`),ad.loadingStop(),this.last=performance.now(),requestAnimationFrame(e=>this.frame(e)),await Jm(),document.getElementById(`loader`).classList.add(`gone`),setTimeout(()=>document.getElementById(`loader`)?.remove(),900)}setQuality(e){Nm.s.settings.quality=e,Nm.save()}warmup(){let e=[];this.scene.traverse(t=>{t.visible||(e.push(t),t.visible=!0)});try{this.renderer.compile(this.scene,this.camera),this.renderer.compile(this.sky.scene,this.sky.camera)}catch(e){console.warn(e)}for(let t of e)t.visible=!1}resize(){let e=window.innerWidth,t=window.innerHeight;this.w=e,this.h=t;let n=this.pr*this.resScale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.canvas.style.width=e+`px`,this.canvas.style.height=t+`px`,this.post.setSize(e,t,n),this.camera.aspect=e/t,this.camera.fov=e/t<1?62:45,this.zoomMul=e/t<.8?1.15:1,this.camera.updateProjectionMatrix(),this.fx.setScale(t*n,this.camera.fov),document.body.classList.toggle(`portrait`,e/t<.9)}startMission(){this.m&&(this.m.dispose(),this.m=null),this.photo=null;let e=Nm.s.level,t=(Date.now()^e*7919)>>>0;this.m=new Am(this,e,t),this.mode=`mission`,this.post.layerPass.layers=this.worldLayers,this.hud.begin(this.m),this.hud.setVisible(!0),this.dialogue.clear(),this.input.tcEl.classList.add(`show`),sd.playMusic(`play`),sd.setMusicFilter(!0),sd.setIntensity(.25),this.renderer.shadowMap.needsUpdate=!0}onPlayStart(){ad.gameplayStart(),Nm.s.stats.missions++}onMissionEnd(e,t){ad.gameplayStop(),this.photo||(this.photoReq=!0),this.hud.setVisible(!1),this.input.tcEl.classList.remove(`show`),setTimeout(async()=>{let n=this.photo;this.photo=null,this.dialogue.clear();let r=e.rewards();sd.setMusicFilter(!1);let i=await this.screens.results(e,r,n);if(i.action===`revive`){e.revive(30),e.flags.photo=!1,this.photo=null,this.hud.setVisible(!0),this.input.tcEl.classList.add(`show`),sd.setMusicFilter(!0),ad.gameplayStart();return}let a=Nm.s;t===`win`?(a.level++,a.stats.saved++):a.stats.lost++,a.stats.blocks+=e.stats.blocks,a.stats.ores+=e.stats.ores,a.stats.chests+=e.stats.chests,a.stats.critters+=e.stats.critters,a.stats.bombs+=e.stats.bombs,a.stats.bestCombo=Math.max(a.stats.bestCombo,Math.floor(e.bestCombo)),Nm.addMoney(i.total),a.stats.earned+=i.total,Nm.save(!0),this.openShop()},60)}openShop(){this.m&&(this.m.dispose(),this.m=null),this.mode=`shop`,this.post.layerPass.layers=this.shopLayers,this.shopScene.refresh(Nm),sd.playMusic(`shop`),sd.setMusicFilter(!0),this.screens.shop(()=>this.launch())}async launch(){if(this.launching)return;this.launching=!0,this.screens.close();let e=document.getElementById(`transition`);e.querySelector(`.tr-tip`).textContent=Td(Ep),e.querySelector(`.tr-t`).textContent=`MISSION ${Nm.s.level}`,e.classList.add(`show`),sd.whoosh(1.2),await new Promise(e=>setTimeout(e,400)),Nm.s.stats.missions>=1&&(sd.stopMusic(),await ad.midgameAd()),await Jm(),this.startMission(),this.warmup(),await Jm(),e.classList.remove(`show`),this.launching=!1}pause(){this.mode===`mission`&&!this.paused&&this.m&&this.m.state===`play`&&(this.paused=!0,ad.gameplayStop(),sd.stopAllLoops(),sd.setMusicFilter(!1),this.screens.pause(()=>this.resume()))}autoPause(){this.mode===`mission`&&this.m&&this.m.state===`play`&&!this.adPlaying&&this.pause()}resume(){this.paused=!1,ad.gameplayStart(),sd.setMusicFilter(!0),this.last=performance.now()}fxLightAt(e,t,n,r){this.toolLight.position.set(e,t,1.6),this.toolLight.color.copy(n),this.toolLight.intensity=r,this.toolLightT=.06}updateAim(){let e=this.input,t=this.m;if(e.isTouch&&!e.touch.dig){let e=t.player;this._touchAim||(this._touchAim=new H),t.aim.set(e.pos.x+e.right.x*e.side*2-e.up.x*.6,e.pos.y+e.right.y*e.side*2-e.up.y*.6);return}let n=e.mouse.x/this.w*2-1,r=-(e.mouse.y/this.h)*2+1,i=this._av||(this._av=new U);i.set(n,r,.5).unproject(this.camera).sub(this.camera.position).normalize();let a=-this.camera.position.z/i.z;t.aim.set(this.camera.position.x+i.x*a,this.camera.position.y+i.y*a)}frame(e){requestAnimationFrame(e=>this.frame(e));let t=(e-this.last)/1e3;this.last=e,t>0||(t=.016),t=Math.min(t,.05),this.frameMs+=(t*1e3-this.frameMs)*.05,this.resT+=t,this.resT>2&&(this.resT=0,this.frameMs>24&&this.resScale>.6?(this.resScale=Math.max(.6,this.resScale-.1),this.resize()):this.frameMs<15&&this.resScale<1&&(this.resScale=Math.min(1,this.resScale+.1),this.resize()));let n=this.post.u,r=this.input;if(this.mode===`mission`&&this.m){let e=this.m,n=this.paused||this.adPlaying;if(!n){r.pausePressed&&this.pause();let n=t;e.hitstop>0&&(e.hitstop-=t,n*=.12),e.state===`win`&&e.stateT<1&&(n*=.35),this.updateAim(),e.update(n,r),this.fx.update(n),this.hud.update(t,e,this.camera,this.w,this.h),this.dialogue.update(t)}this.rig.update(n?0:t),this.fx.faceCamera(this.camera),this.lightRig.position.set(this.rig.pos.x,this.rig.pos.y,0),this.lightRig.rotation.z=this.rig.roll,this.scene.environmentRotation.set(0,0,this.rig.roll);let i=e.player;this.headlamp.position.set(i.pos.x+i.up.x*.6,i.pos.y+i.up.y*.6,3.2),this.headlamp.target.position.set(e.aim.x,e.aim.y,0),this.headlamp.intensity=i.root.visible?9:0,this.toolLightT-=t,this.toolLightT<=0&&(this.toolLight.intensity*=Math.exp(-20*t)),this.sky.update(t,this.rig.roll,this.rig.pos,this.w/this.h);let a=this._up||(this._up=new H);a.set(-Math.sin(this.rig.roll),Math.cos(this.rig.roll)),this.ft.update(n?0:t,this.camera,this.w,this.h,a)}else this.mode===`shop`&&(ff.time.value+=t,this.shopScene.update(t,{x:r.mouse.x/this.w,y:r.mouse.y/this.h},this.w/this.h),this.ft.update(t,this.camera,this.w,this.h,new H(0,1)));if(n.uFlash.value*=Math.exp(-5*t),n.uChroma.value*=Math.exp(-4*t),this.post.render(t),this.photoReq){this.photoReq=!1;try{let e=this._pc||(this._pc=document.createElement(`canvas`));e.width=480,e.height=Math.round(480*this.h/this.w),e.getContext(`2d`).drawImage(this.canvas,0,0,e.width,e.height),this.photo=e.toDataURL(`image/jpeg`,.8)}catch{this.photo=null}}r.endFrame()}};window.__app=Qm,Qm.boot().catch(e=>{console.error(e);let t=document.querySelector(`#loader .ltxt`);t&&(t.textContent=`Oops! Something went wrong: `+(e&&e.message?e.message:e))});