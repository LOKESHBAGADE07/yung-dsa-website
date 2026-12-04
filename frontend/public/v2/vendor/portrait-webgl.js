/* Optional depth-map renderer. See NOTICES.txt. */
var Q0=1e3,ya=1001,ev=1002,fi=1003,u5=1004,c5=1005,Xr=1006,d5=1007,mv=1008,Ks=1009,h5=1010,p5=1011,GM=1012,f5=1013,Zs=1014,sp=1015,ls=1016,WM=1017,XM=1018,$M=1020,m5=35902,g5=35899,v5=1021,y5=1022,rc=1023,ic=1026,qM=1027,x5=1028,YM=1029,Yh=1030,KM=1031,ZM=1033,b5=33776,_5=33777,S5=33778,w5=33779,E5=35840,M5=35841,T5=35842,C5=35843,A5=36196,R5=37492,P5=37496,L5=37488,N5=37489,k5=37490,D5=37491,I5=37808,U5=37809,O5=37810,F5=37811,z5=37812,B5=37813,V5=37814,H5=37815,j5=37816,G5=37817,W5=37818,X5=37819,$5=37820,q5=37821,Y5=36492,K5=36494,Z5=36495,J5=36283,Q5=36284,e4=36285,t4=36286,Kh=2300,tv=2301,h0=2302,sE=2303,oE=2400,lE=2401,uE=2402,r4=3200,Sn="srgb",rv="srgb-linear",Zh="linear",Jh="srgb",p0=7680,i4=35044,bl=2e3;function n4(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function a4(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function s4(){let e=nc("canvas");return e.style.display="block",e}var cE={},_l=null;function dE(...e){let t="THREE."+e.shift();_l?_l("log",t,...e):console.log(t,...e)}function JM(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function yt(...e){e=JM(e);let t="THREE."+e.shift();if(_l)_l("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function Et(...e){e=JM(e);let t="THREE."+e.shift();if(_l)_l("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function yl(...e){let t=e.join(" ");t in cE||(cE[t]=!0,yt(...e))}function o4(e,t,r){return new Promise(function(n,s){function l(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(l,r);break;default:n()}}setTimeout(l,r)})}var l4={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Qs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let n=r[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let n=r.slice(0);for(let s=0,l=n.length;s<l;s++)n[s].call(this,e);e.target=null}}},ni="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),f0=Math.PI/180,iv=180/Math.PI;function cc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ni[e&255]+ni[e>>8&255]+ni[e>>16&255]+ni[e>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[r&63|128]+ni[r>>8&255]+"-"+ni[r>>16&255]+ni[r>>24&255]+ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]).toLowerCase()}function Gt(e,t,r){return Math.max(t,Math.min(r,e))}function u4(e,t){return(e%t+t)%t}function m0(e,t,r){return(1-r)*e+r*t}function Fu(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function Ci(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}var Lt=class QM{static{QM.prototype.isVector2=!0}constructor(t=0,r=0){this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,n=this.y,s=t.elements;return this.x=s[0]*r+s[3]*n+s[6],this.y=s[1]*r+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Gt(this.x,t.x,r.x),this.y=Gt(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=Gt(this.x,t,r),this.y=Gt(this.y,t,r),this}clampLength(t,r){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let n=this.dot(t)/r;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,n=this.y-t.y;return r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,n){return this.x=t.x+(r.x-t.x)*n,this.y=t.y+(r.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let n=Math.cos(r),s=Math.sin(r),l=this.x-t.x,u=this.y-t.y;return this.x=l*n-u*s+t.x,this.y=l*s+u*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},eo=class{constructor(e=0,t=0,r=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=n}static slerpFlat(e,t,r,n,s,l,u){let d=r[n+0],p=r[n+1],h=r[n+2],f=r[n+3],v=s[l+0],g=s[l+1],_=s[l+2],S=s[l+3];if(f!==S||d!==v||p!==g||h!==_){let w=d*v+p*g+h*_+f*S;w<0&&(v=-v,g=-g,_=-_,S=-S,w=-w);let b=1-u;if(w<.9995){let x=Math.acos(w),A=Math.sin(x);b=Math.sin(b*x)/A,u=Math.sin(u*x)/A,d=d*b+v*u,p=p*b+g*u,h=h*b+_*u,f=f*b+S*u}else{d=d*b+v*u,p=p*b+g*u,h=h*b+_*u,f=f*b+S*u;let x=1/Math.sqrt(d*d+p*p+h*h+f*f);d*=x,p*=x,h*=x,f*=x}}e[t]=d,e[t+1]=p,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,r,n,s,l){let u=r[n],d=r[n+1],p=r[n+2],h=r[n+3],f=s[l],v=s[l+1],g=s[l+2],_=s[l+3];return e[t]=u*_+h*f+d*g-p*v,e[t+1]=d*_+h*v+p*f-u*g,e[t+2]=p*_+h*g+u*v-d*f,e[t+3]=h*_-u*f-d*v-p*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,n){return this._x=e,this._y=t,this._z=r,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,n=e._y,s=e._z,l=e._order,u=Math.cos,d=Math.sin,p=u(r/2),h=u(n/2),f=u(s/2),v=d(r/2),g=d(n/2),_=d(s/2);switch(l){case"XYZ":this._x=v*h*f+p*g*_,this._y=p*g*f-v*h*_,this._z=p*h*_+v*g*f,this._w=p*h*f-v*g*_;break;case"YXZ":this._x=v*h*f+p*g*_,this._y=p*g*f-v*h*_,this._z=p*h*_-v*g*f,this._w=p*h*f+v*g*_;break;case"ZXY":this._x=v*h*f-p*g*_,this._y=p*g*f+v*h*_,this._z=p*h*_+v*g*f,this._w=p*h*f-v*g*_;break;case"ZYX":this._x=v*h*f-p*g*_,this._y=p*g*f+v*h*_,this._z=p*h*_-v*g*f,this._w=p*h*f+v*g*_;break;case"YZX":this._x=v*h*f+p*g*_,this._y=p*g*f+v*h*_,this._z=p*h*_-v*g*f,this._w=p*h*f-v*g*_;break;case"XZY":this._x=v*h*f-p*g*_,this._y=p*g*f-v*h*_,this._z=p*h*_+v*g*f,this._w=p*h*f+v*g*_;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,n=Math.sin(r);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],n=t[4],s=t[8],l=t[1],u=t[5],d=t[9],p=t[2],h=t[6],f=t[10],v=r+u+f;if(v>0){let g=.5/Math.sqrt(v+1);this._w=.25/g,this._x=(h-d)*g,this._y=(s-p)*g,this._z=(l-n)*g}else if(r>u&&r>f){let g=2*Math.sqrt(1+r-u-f);this._w=(h-d)/g,this._x=.25*g,this._y=(n+l)/g,this._z=(s+p)/g}else if(u>f){let g=2*Math.sqrt(1+u-r-f);this._w=(s-p)/g,this._x=(n+l)/g,this._y=.25*g,this._z=(d+h)/g}else{let g=2*Math.sqrt(1+f-r-u);this._w=(l-n)/g,this._x=(s+p)/g,this._y=(d+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let n=Math.min(1,t/r);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,n=e._y,s=e._z,l=e._w,u=t._x,d=t._y,p=t._z,h=t._w;return this._x=r*h+l*u+n*p-s*d,this._y=n*h+l*d+s*u-r*p,this._z=s*h+l*p+r*d-n*u,this._w=l*h-r*u-n*d-s*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,n=e._y,s=e._z,l=e._w,u=this.dot(e);u<0&&(r=-r,n=-n,s=-s,l=-l,u=-u);let d=1-t;if(u<.9995){let p=Math.acos(u),h=Math.sin(p);d=Math.sin(d*p)/h,t=Math.sin(t*p)/h,this._x=this._x*d+r*t,this._y=this._y*d+n*t,this._z=this._z*d+s*t,this._w=this._w*d+l*t,this._onChangeCallback()}else this._x=this._x*d+r*t,this._y=this._y*d+n*t,this._z=this._z*d+s*t,this._w=this._w*d+l*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),n=Math.sqrt(1-r),s=Math.sqrt(r);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},be=class eT{static{eT.prototype.isVector3=!0}constructor(t=0,r=0,n=0){this.x=t,this.y=r,this.z=n}set(t,r,n){return n===void 0&&(n=this.z),this.x=t,this.y=r,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(hE.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(hE.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,n=this.y,s=this.z,l=t.elements;return this.x=l[0]*r+l[3]*n+l[6]*s,this.y=l[1]*r+l[4]*n+l[7]*s,this.z=l[2]*r+l[5]*n+l[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,n=this.y,s=this.z,l=t.elements,u=1/(l[3]*r+l[7]*n+l[11]*s+l[15]);return this.x=(l[0]*r+l[4]*n+l[8]*s+l[12])*u,this.y=(l[1]*r+l[5]*n+l[9]*s+l[13])*u,this.z=(l[2]*r+l[6]*n+l[10]*s+l[14])*u,this}applyQuaternion(t){let r=this.x,n=this.y,s=this.z,l=t.x,u=t.y,d=t.z,p=t.w,h=2*(u*s-d*n),f=2*(d*r-l*s),v=2*(l*n-u*r);return this.x=r+p*h+u*v-d*f,this.y=n+p*f+d*h-l*v,this.z=s+p*v+l*f-u*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,n=this.y,s=this.z,l=t.elements;return this.x=l[0]*r+l[4]*n+l[8]*s,this.y=l[1]*r+l[5]*n+l[9]*s,this.z=l[2]*r+l[6]*n+l[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Gt(this.x,t.x,r.x),this.y=Gt(this.y,t.y,r.y),this.z=Gt(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=Gt(this.x,t,r),this.y=Gt(this.y,t,r),this.z=Gt(this.z,t,r),this}clampLength(t,r){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,n){return this.x=t.x+(r.x-t.x)*n,this.y=t.y+(r.y-t.y)*n,this.z=t.z+(r.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let n=t.x,s=t.y,l=t.z,u=r.x,d=r.y,p=r.z;return this.x=s*p-l*d,this.y=l*u-n*p,this.z=n*d-s*u,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let n=t.dot(this)/r;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return g0.copy(this).projectOnVector(t),this.sub(g0)}reflect(t){return this.sub(g0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let n=this.dot(t)/r;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return r*r+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,n){let s=Math.sin(r)*t;return this.x=s*Math.sin(n),this.y=Math.cos(r)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,n){return this.x=t*Math.sin(r),this.y=n,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=n,this.z=s,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,n=Math.sqrt(1-r*r);return this.x=n*Math.cos(t),this.y=r,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},g0=new be,hE=new eo,At=class tT{static{tT.prototype.isMatrix3=!0}constructor(t,r,n,s,l,u,d,p,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,n,s,l,u,d,p,h)}set(t,r,n,s,l,u,d,p,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=d,f[3]=r,f[4]=l,f[5]=p,f[6]=n,f[7]=u,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,n=t.elements;return r[0]=n[0],r[1]=n[1],r[2]=n[2],r[3]=n[3],r[4]=n[4],r[5]=n[5],r[6]=n[6],r[7]=n[7],r[8]=n[8],this}extractBasis(t,r,n){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let n=t.elements,s=r.elements,l=this.elements,u=n[0],d=n[3],p=n[6],h=n[1],f=n[4],v=n[7],g=n[2],_=n[5],S=n[8],w=s[0],b=s[3],x=s[6],A=s[1],k=s[4],M=s[7],P=s[2],L=s[5],O=s[8];return l[0]=u*w+d*A+p*P,l[3]=u*b+d*k+p*L,l[6]=u*x+d*M+p*O,l[1]=h*w+f*A+v*P,l[4]=h*b+f*k+v*L,l[7]=h*x+f*M+v*O,l[2]=g*w+_*A+S*P,l[5]=g*b+_*k+S*L,l[8]=g*x+_*M+S*O,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],n=t[1],s=t[2],l=t[3],u=t[4],d=t[5],p=t[6],h=t[7],f=t[8];return r*u*f-r*d*h-n*l*f+n*d*p+s*l*h-s*u*p}invert(){let t=this.elements,r=t[0],n=t[1],s=t[2],l=t[3],u=t[4],d=t[5],p=t[6],h=t[7],f=t[8],v=f*u-d*h,g=d*p-f*l,_=h*l-u*p,S=r*v+n*g+s*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(s*h-f*n)*w,t[2]=(d*n-s*u)*w,t[3]=g*w,t[4]=(f*r-s*p)*w,t[5]=(s*l-d*r)*w,t[6]=_*w,t[7]=(n*p-h*r)*w,t[8]=(u*r-n*l)*w,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,n,s,l,u,d){let p=Math.cos(l),h=Math.sin(l);return this.set(n*p,n*h,-n*(p*u+h*d)+u+t,-s*h,s*p,-s*(-h*u+p*d)+d+r,0,0,1),this}scale(t,r){return yl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(v0.makeScale(t,r)),this}rotate(t){return yl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(v0.makeRotation(-t)),this}translate(t,r){return yl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(v0.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),n=Math.sin(t);return this.set(r,-n,0,n,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,n=t.elements;for(let s=0;s<9;s++)if(r[s]!==n[s])return!1;return!0}fromArray(t,r=0){for(let n=0;n<9;n++)this.elements[n]=t[n+r];return this}toArray(t=[],r=0){let n=this.elements;return t[r]=n[0],t[r+1]=n[1],t[r+2]=n[2],t[r+3]=n[3],t[r+4]=n[4],t[r+5]=n[5],t[r+6]=n[6],t[r+7]=n[7],t[r+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},v0=new At,pE=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fE=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c4(){let e={enabled:!0,workingColorSpace:rv,spaces:{},convert:function(s,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer==="srgb"&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(s.applyMatrix3(this.spaces[l].toXYZ),s.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer==="srgb"&&(s.r=xl(s.r),s.g=xl(s.g),s.b=xl(s.b))),s},workingToColorSpace:function(s,l){return this.convert(s,this.workingColorSpace,l)},colorSpaceToWorking:function(s,l){return this.convert(s,l,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Zh:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,l=this.workingColorSpace){return s.fromArray(this.spaces[l].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,l,u){return s.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,l){return yl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,l)},toWorkingColorSpace:function(s,l){return yl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,l)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[rv]:{primaries:t,whitePoint:n,transfer:Zh,toXYZ:pE,fromXYZ:fE,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:Jh,toXYZ:pE,fromXYZ:fE,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),e}var jt=c4();function xa(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xl(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Jo,d4=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Jo===void 0&&(Jo=nc("canvas")),Jo.width=e.width,Jo.height=e.height;let n=Jo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=Jo}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nc("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),s=n.data;for(let l=0;l<s.length;l++)s[l]=xa(s[l]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(xa(t[r]/255)*255):t[r]=xa(t[r]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h4=0,gv=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h4++}),this.uuid=cc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let l=0,u=n.length;l<u;l++)n[l].isDataTexture?s.push(y0(n[l].image)):s.push(y0(n[l]))}else s=y0(n);r.url=s}return t||(e.images[this.uuid]=r),r}};function y0(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?d4.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var p4=0,x0=new be,mi=class Hh extends Qs{constructor(t=Hh.DEFAULT_IMAGE,r=Hh.DEFAULT_MAPPING,n=ya,s=ya,l=Xr,u=mv,d=rc,p=Ks,h=Hh.DEFAULT_ANISOTROPY,f=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p4++}),this.uuid=cc(),this.name="",this.source=new gv(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(x0).x}get height(){return this.source.getSize(x0).y}get depth(){return this.source.getSize(x0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let n=t[r];if(n===void 0){yt(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let s=this[r];if(s===void 0){yt(`Texture.setValues(): property '${r}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[r]=n}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),r||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Q0:t.x-=Math.floor(t.x);break;case ya:t.x=t.x<0?0:1;break;case ev:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Q0:t.y-=Math.floor(t.y);break;case ya:t.y=t.y<0?0:1;break;case ev:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null,mi.DEFAULT_MAPPING=300,mi.DEFAULT_ANISOTROPY=1;var Mr=class rT{static{rT.prototype.isVector4=!0}constructor(t=0,r=0,n=0,s=1){this.x=t,this.y=r,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,n,s){return this.x=t,this.y=r,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w===void 0?1:t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,n=this.y,s=this.z,l=this.w,u=t.elements;return this.x=u[0]*r+u[4]*n+u[8]*s+u[12]*l,this.y=u[1]*r+u[5]*n+u[9]*s+u[13]*l,this.z=u[2]*r+u[6]*n+u[10]*s+u[14]*l,this.w=u[3]*r+u[7]*n+u[11]*s+u[15]*l,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,n,s,l,u=.01,d=.1,p=t.elements,h=p[0],f=p[4],v=p[8],g=p[1],_=p[5],S=p[9],w=p[2],b=p[6],x=p[10];if(Math.abs(f-g)<u&&Math.abs(v-w)<u&&Math.abs(S-b)<u){if(Math.abs(f+g)<d&&Math.abs(v+w)<d&&Math.abs(S+b)<d&&Math.abs(h+_+x-3)<d)return this.set(1,0,0,0),this;r=Math.PI;let k=(h+1)/2,M=(_+1)/2,P=(x+1)/2,L=(f+g)/4,O=(v+w)/4,E=(S+b)/4;return k>M&&k>P?k<u?(n=0,s=.707106781,l=.707106781):(n=Math.sqrt(k),s=L/n,l=O/n):M>P?M<u?(n=.707106781,s=0,l=.707106781):(s=Math.sqrt(M),n=L/s,l=E/s):P<u?(n=.707106781,s=.707106781,l=0):(l=Math.sqrt(P),n=O/l,s=E/l),this.set(n,s,l,r),this}let A=Math.sqrt((b-S)*(b-S)+(v-w)*(v-w)+(g-f)*(g-f));return Math.abs(A)<.001&&(A=1),this.x=(b-S)/A,this.y=(v-w)/A,this.z=(g-f)/A,this.w=Math.acos((h+_+x-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Gt(this.x,t.x,r.x),this.y=Gt(this.y,t.y,r.y),this.z=Gt(this.z,t.z,r.z),this.w=Gt(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=Gt(this.x,t,r),this.y=Gt(this.y,t,r),this.z=Gt(this.z,t,r),this.w=Gt(this.w,t,r),this}clampLength(t,r){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,n){return this.x=t.x+(r.x-t.x)*n,this.y=t.y+(r.y-t.y)*n,this.z=t.z+(r.z-t.z)*n,this.w=t.w+(r.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},f4=class extends Qs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Mr(0,0,e,t),this.scissorTest=!1,this.viewport=new Mr(0,0,e,t),this.textures=[];let n=new mi({width:e,height:t,depth:r.depth}),s=r.count;for(let l=0;l<s;l++)this.textures[l]=n.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gv(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends f4{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},iT=class extends mi{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=fi,this.minFilter=fi,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},m4=class extends mi{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=fi,this.minFilter=fi,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$r=class nv{static{nv.prototype.isMatrix4=!0}constructor(t,r,n,s,l,u,d,p,h,f,v,g,_,S,w,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,n,s,l,u,d,p,h,f,v,g,_,S,w,b)}set(t,r,n,s,l,u,d,p,h,f,v,g,_,S,w,b){let x=this.elements;return x[0]=t,x[4]=r,x[8]=n,x[12]=s,x[1]=l,x[5]=u,x[9]=d,x[13]=p,x[2]=h,x[6]=f,x[10]=v,x[14]=g,x[3]=_,x[7]=S,x[11]=w,x[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nv().fromArray(this.elements)}copy(t){let r=this.elements,n=t.elements;return r[0]=n[0],r[1]=n[1],r[2]=n[2],r[3]=n[3],r[4]=n[4],r[5]=n[5],r[6]=n[6],r[7]=n[7],r[8]=n[8],r[9]=n[9],r[10]=n[10],r[11]=n[11],r[12]=n[12],r[13]=n[13],r[14]=n[14],r[15]=n[15],this}copyPosition(t){let r=this.elements,n=t.elements;return r[12]=n[12],r[13]=n[13],r[14]=n[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,n){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,r,n){return this.set(t.x,r.x,n.x,0,t.y,r.y,n.y,0,t.z,r.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,n=t.elements,s=1/Qo.setFromMatrixColumn(t,0).length(),l=1/Qo.setFromMatrixColumn(t,1).length(),u=1/Qo.setFromMatrixColumn(t,2).length();return r[0]=n[0]*s,r[1]=n[1]*s,r[2]=n[2]*s,r[3]=0,r[4]=n[4]*l,r[5]=n[5]*l,r[6]=n[6]*l,r[7]=0,r[8]=n[8]*u,r[9]=n[9]*u,r[10]=n[10]*u,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,n=t.x,s=t.y,l=t.z,u=Math.cos(n),d=Math.sin(n),p=Math.cos(s),h=Math.sin(s),f=Math.cos(l),v=Math.sin(l);if(t.order==="XYZ"){let g=u*f,_=u*v,S=d*f,w=d*v;r[0]=p*f,r[4]=-p*v,r[8]=h,r[1]=_+S*h,r[5]=g-w*h,r[9]=-d*p,r[2]=w-g*h,r[6]=S+_*h,r[10]=u*p}else if(t.order==="YXZ"){let g=p*f,_=p*v,S=h*f,w=h*v;r[0]=g+w*d,r[4]=S*d-_,r[8]=u*h,r[1]=u*v,r[5]=u*f,r[9]=-d,r[2]=_*d-S,r[6]=w+g*d,r[10]=u*p}else if(t.order==="ZXY"){let g=p*f,_=p*v,S=h*f,w=h*v;r[0]=g-w*d,r[4]=-u*v,r[8]=S+_*d,r[1]=_+S*d,r[5]=u*f,r[9]=w-g*d,r[2]=-u*h,r[6]=d,r[10]=u*p}else if(t.order==="ZYX"){let g=u*f,_=u*v,S=d*f,w=d*v;r[0]=p*f,r[4]=S*h-_,r[8]=g*h+w,r[1]=p*v,r[5]=w*h+g,r[9]=_*h-S,r[2]=-h,r[6]=d*p,r[10]=u*p}else if(t.order==="YZX"){let g=u*p,_=u*h,S=d*p,w=d*h;r[0]=p*f,r[4]=w-g*v,r[8]=S*v+_,r[1]=v,r[5]=u*f,r[9]=-d*f,r[2]=-h*f,r[6]=_*v+S,r[10]=g-w*v}else if(t.order==="XZY"){let g=u*p,_=u*h,S=d*p,w=d*h;r[0]=p*f,r[4]=-v,r[8]=h*f,r[1]=g*v+w,r[5]=u*f,r[9]=_*v-S,r[2]=S*v-_,r[6]=d*f,r[10]=w*v+g}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g4,t,v4)}lookAt(t,r,n){let s=this.elements;return Oi.subVectors(t,r),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),Qa.crossVectors(n,Oi),Qa.lengthSq()===0&&(Math.abs(n.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),Qa.crossVectors(n,Oi)),Qa.normalize(),mh.crossVectors(Oi,Qa),s[0]=Qa.x,s[4]=mh.x,s[8]=Oi.x,s[1]=Qa.y,s[5]=mh.y,s[9]=Oi.y,s[2]=Qa.z,s[6]=mh.z,s[10]=Oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let n=t.elements,s=r.elements,l=this.elements,u=n[0],d=n[4],p=n[8],h=n[12],f=n[1],v=n[5],g=n[9],_=n[13],S=n[2],w=n[6],b=n[10],x=n[14],A=n[3],k=n[7],M=n[11],P=n[15],L=s[0],O=s[4],E=s[8],C=s[12],z=s[1],H=s[5],$=s[9],ne=s[13],X=s[2],Y=s[6],V=s[10],D=s[14],j=s[3],G=s[7],W=s[11],le=s[15];return l[0]=u*L+d*z+p*X+h*j,l[4]=u*O+d*H+p*Y+h*G,l[8]=u*E+d*$+p*V+h*W,l[12]=u*C+d*ne+p*D+h*le,l[1]=f*L+v*z+g*X+_*j,l[5]=f*O+v*H+g*Y+_*G,l[9]=f*E+v*$+g*V+_*W,l[13]=f*C+v*ne+g*D+_*le,l[2]=S*L+w*z+b*X+x*j,l[6]=S*O+w*H+b*Y+x*G,l[10]=S*E+w*$+b*V+x*W,l[14]=S*C+w*ne+b*D+x*le,l[3]=A*L+k*z+M*X+P*j,l[7]=A*O+k*H+M*Y+P*G,l[11]=A*E+k*$+M*V+P*W,l[15]=A*C+k*ne+M*D+P*le,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],n=t[4],s=t[8],l=t[12],u=t[1],d=t[5],p=t[9],h=t[13],f=t[2],v=t[6],g=t[10],_=t[14],S=t[3],w=t[7],b=t[11],x=t[15],A=p*_-h*g,k=d*_-h*v,M=d*g-p*v,P=u*_-h*f,L=u*g-p*f,O=u*v-d*f;return r*(w*A-b*k+x*M)-n*(S*A-b*P+x*L)+s*(S*k-w*P+x*O)-l*(S*M-w*L+b*O)}determinantAffine(){let t=this.elements,r=t[0],n=t[4],s=t[8],l=t[1],u=t[5],d=t[9],p=t[2],h=t[6],f=t[10];return r*(u*f-d*h)-n*(l*f-d*p)+s*(l*h-u*p)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=r,s[14]=n),this}invert(){let t=this.elements,r=t[0],n=t[1],s=t[2],l=t[3],u=t[4],d=t[5],p=t[6],h=t[7],f=t[8],v=t[9],g=t[10],_=t[11],S=t[12],w=t[13],b=t[14],x=t[15],A=r*d-n*u,k=r*p-s*u,M=r*h-l*u,P=n*p-s*d,L=n*h-l*d,O=s*h-l*p,E=f*w-v*S,C=f*b-g*S,z=f*x-_*S,H=v*b-g*w,$=v*x-_*w,ne=g*x-_*b,X=A*ne-k*$+M*H+P*z-L*C+O*E;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/X;return t[0]=(d*ne-p*$+h*H)*Y,t[1]=(s*$-n*ne-l*H)*Y,t[2]=(w*O-b*L+x*P)*Y,t[3]=(g*L-v*O-_*P)*Y,t[4]=(p*z-u*ne-h*C)*Y,t[5]=(r*ne-s*z+l*C)*Y,t[6]=(b*M-S*O-x*k)*Y,t[7]=(f*O-g*M+_*k)*Y,t[8]=(u*$-d*z+h*E)*Y,t[9]=(n*z-r*$-l*E)*Y,t[10]=(S*L-w*M+x*A)*Y,t[11]=(v*M-f*L-_*A)*Y,t[12]=(d*C-u*H-p*E)*Y,t[13]=(r*H-n*C+s*E)*Y,t[14]=(w*k-S*P-b*A)*Y,t[15]=(f*P-v*k+g*A)*Y,this}scale(t){let r=this.elements,n=t.x,s=t.y,l=t.z;return r[0]*=n,r[4]*=s,r[8]*=l,r[1]*=n,r[5]*=s,r[9]*=l,r[2]*=n,r[6]*=s,r[10]*=l,r[3]*=n,r[7]*=s,r[11]*=l,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,n,s))}makeTranslation(t,r,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,n,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,r,-n,0,0,n,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),n=Math.sin(t);return this.set(r,0,n,0,0,1,0,0,-n,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),n=Math.sin(t);return this.set(r,-n,0,0,n,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let n=Math.cos(r),s=Math.sin(r),l=1-n,u=t.x,d=t.y,p=t.z,h=l*u,f=l*d;return this.set(h*u+n,h*d-s*p,h*p+s*d,0,h*d+s*p,f*d+n,f*p-s*u,0,h*p-s*d,f*p+s*u,l*p*p+n,0,0,0,0,1),this}makeScale(t,r,n){return this.set(t,0,0,0,0,r,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,r,n,s,l,u){return this.set(1,n,l,0,t,1,u,0,r,s,1,0,0,0,0,1),this}compose(t,r,n){let s=this.elements,l=r._x,u=r._y,d=r._z,p=r._w,h=l+l,f=u+u,v=d+d,g=l*h,_=l*f,S=l*v,w=u*f,b=u*v,x=d*v,A=p*h,k=p*f,M=p*v,P=n.x,L=n.y,O=n.z;return s[0]=(1-(w+x))*P,s[1]=(_+M)*P,s[2]=(S-k)*P,s[3]=0,s[4]=(_-M)*L,s[5]=(1-(g+x))*L,s[6]=(b+A)*L,s[7]=0,s[8]=(S+k)*O,s[9]=(b-A)*O,s[10]=(1-(g+w))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,r,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let l=this.determinantAffine();if(l===0)return n.set(1,1,1),r.identity(),this;let u=Qo.set(s[0],s[1],s[2]).length(),d=Qo.set(s[4],s[5],s[6]).length(),p=Qo.set(s[8],s[9],s[10]).length();l<0&&(u=-u),yn.copy(this);let h=1/u,f=1/d,v=1/p;return yn.elements[0]*=h,yn.elements[1]*=h,yn.elements[2]*=h,yn.elements[4]*=f,yn.elements[5]*=f,yn.elements[6]*=f,yn.elements[8]*=v,yn.elements[9]*=v,yn.elements[10]*=v,r.setFromRotationMatrix(yn),n.x=u,n.y=d,n.z=p,this}makePerspective(t,r,n,s,l,u,d=bl,p=!1){let h=this.elements,f=2*l/(r-t),v=2*l/(n-s),g=(r+t)/(r-t),_=(n+s)/(n-s),S,w;if(p)S=l/(u-l),w=u*l/(u-l);else if(d===2e3)S=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===2001)S=-u/(u-l),w=-u*l/(u-l);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=v,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,r,n,s,l,u,d=bl,p=!1){let h=this.elements,f=2/(r-t),v=2/(n-s),g=-(r+t)/(r-t),_=-(n+s)/(n-s),S,w;if(p)S=1/(u-l),w=u/(u-l);else if(d===2e3)S=-2/(u-l),w=-(u+l)/(u-l);else if(d===2001)S=-1/(u-l),w=-l/(u-l);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=f,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=v,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=S,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let r=this.elements,n=t.elements;for(let s=0;s<16;s++)if(r[s]!==n[s])return!1;return!0}fromArray(t,r=0){for(let n=0;n<16;n++)this.elements[n]=t[n+r];return this}toArray(t=[],r=0){let n=this.elements;return t[r]=n[0],t[r+1]=n[1],t[r+2]=n[2],t[r+3]=n[3],t[r+4]=n[4],t[r+5]=n[5],t[r+6]=n[6],t[r+7]=n[7],t[r+8]=n[8],t[r+9]=n[9],t[r+10]=n[10],t[r+11]=n[11],t[r+12]=n[12],t[r+13]=n[13],t[r+14]=n[14],t[r+15]=n[15],t}},Qo=new be,yn=new $r,g4=new be(0,0,0),v4=new be(1,1,1),Qa=new be,mh=new be,Oi=new be,mE=new $r,gE=new eo,ac=class nT{constructor(t=0,r=0,n=0,s=nT.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,n,s=this._order){return this._x=t,this._y=r,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,n=!0){let s=t.elements,l=s[0],u=s[4],d=s[8],p=s[1],h=s[5],f=s[9],v=s[2],g=s[6],_=s[10];switch(r){case"XYZ":this._y=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(d,_),this._z=Math.atan2(p,h)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Gt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,_));break;case"XZY":this._z=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-f,_),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,n){return mE.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mE,r,n)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return gE.setFromEuler(this),this.setFromQuaternion(gE,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ac.DEFAULT_ORDER="XYZ";var aT=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},y4=0,vE=new be,el=new eo,ha=new $r,gh=new be,zu=new be,x4=new be,b4=new eo,yE=new be(1,0,0),xE=new be(0,1,0),bE=new be(0,0,1),_E={type:"added"},_4={type:"removed"},tl={type:"childadded",child:null},b0={type:"childremoved",child:null},ba=class jh extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y4++}),this.uuid=cc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jh.DEFAULT_UP.clone();let t=new be,r=new ac,n=new eo,s=new be(1,1,1);function l(){n.setFromEuler(r,!1)}function u(){r.setFromQuaternion(n,void 0,!1)}r._onChange(l),n._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $r},normalMatrix:{value:new At}}),this.matrix=new $r,this.matrixWorld=new $r,this.matrixAutoUpdate=jh.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jh.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aT,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return el.setFromAxisAngle(t,r),this.quaternion.multiply(el),this}rotateOnWorldAxis(t,r){return el.setFromAxisAngle(t,r),this.quaternion.premultiply(el),this}rotateX(t){return this.rotateOnAxis(yE,t)}rotateY(t){return this.rotateOnAxis(xE,t)}rotateZ(t){return this.rotateOnAxis(bE,t)}translateOnAxis(t,r){return vE.copy(t).applyQuaternion(this.quaternion),this.position.add(vE.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(yE,t)}translateY(t){return this.translateOnAxis(xE,t)}translateZ(t){return this.translateOnAxis(bE,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(t,r,n){t.isVector3?gh.copy(t):gh.set(t,r,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(zu,gh,this.up):ha.lookAt(gh,zu,this.up),this.quaternion.setFromRotationMatrix(ha),s&&(ha.extractRotation(s.matrixWorld),el.setFromRotationMatrix(ha),this.quaternion.premultiply(el.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(Et("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_E),tl.child=t,this.dispatchEvent(tl),tl.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(_4),b0.child=t,this.dispatchEvent(b0),b0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ha.multiply(t.parent.matrixWorld)),t.applyMatrix4(ha),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_E),tl.child=t,this.dispatchEvent(tl),tl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(t,r);if(l!==void 0)return l}}getObjectsByProperty(t,r,n=[]){this[t]===r&&n.push(this);let s=this.children;for(let l=0,u=s.length;l<u;l++)s[l].getObjectsByProperty(t,r,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zu,t,x4),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zu,b4,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,n=t.y,s=t.z,l=this.matrix.elements;l[12]+=r-l[0]*r-l[4]*n-l[8]*s,l[13]+=n-l[1]*r-l[5]*n-l[9]*s,l[14]+=s-l[2]*r-l[6]*n-l[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].updateMatrixWorld(t)}updateWorldMatrix(t,r,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),r===!0){let l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0,n)}}toJSON(t){let r=t===void 0||typeof t=="string",n={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(d=>({...d})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=l(t.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let p=d.shapes;if(Array.isArray(p))for(let h=0,f=p.length;h<f;h++){let v=p[h];l(t.shapes,v)}else l(t.shapes,p)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let p=0,h=this.material.length;p<h;p++)d.push(l(t.materials,this.material[p]));s.material=d}else s.material=l(t.materials,this.material);if(this.children.length>0){s.children=[];for(let d=0;d<this.children.length;d++)s.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let d=0;d<this.animations.length;d++){let p=this.animations[d];s.animations.push(l(t.animations,p))}}if(r){let d=u(t.geometries),p=u(t.materials),h=u(t.textures),f=u(t.images),v=u(t.shapes),g=u(t.skeletons),_=u(t.animations),S=u(t.nodes);d.length>0&&(n.geometries=d),p.length>0&&(n.materials=p),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),S.length>0&&(n.nodes=S)}return n.object=s,n;function u(d){let p=[];for(let h in d){let f=d[h];delete f.metadata,p.push(f)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ba.DEFAULT_UP=new be(0,1,0),ba.DEFAULT_MATRIX_AUTO_UPDATE=!0,ba.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vh=class extends ba{constructor(){super(),this.isGroup=!0,this.type="Group"}},S4={type:"move"},_0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vh,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vh,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new be,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new be),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vh,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new be,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new be,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,s=null,l=null,u=this._targetRay,d=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){l=!0;for(let S of e.hand.values()){let w=t.getJointPose(S,r),b=this._getHandJoint(p,S);w!==null&&(b.matrix.fromArray(w.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=w.radius),b.visible=w!==null}let h=p.joints["index-finger-tip"],f=p.joints["thumb-tip"],v=h.position.distanceTo(f.position),g=.02,_=.005;p.inputState.pinching&&v>g+_?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=g-_&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,r),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));u!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&s!==null&&(n=s),n!==null&&(u.matrix.fromArray(n.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,n.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(n.linearVelocity)):u.hasLinearVelocity=!1,n.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(n.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(S4)))}return u!==null&&(u.visible=n!==null),d!==null&&(d.visible=s!==null),p!==null&&(p.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new vh;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},sT={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},yh={h:0,s:0,l:0};function S0(e,t,r){return r<0&&(r+=1),r>1&&--r,r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var Zt=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=jt.workingColorSpace){return this.r=e,this.g=t,this.b=r,jt.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=jt.workingColorSpace){if(e=u4(e,1),t=Gt(t,0,1),r=Gt(r,0,1),t===0)this.r=this.g=this.b=r;else{let s=r<=.5?r*(1+t):r+t-r*t,l=2*r-s;this.r=S0(l,s,e+1/3),this.g=S0(l,s,e),this.b=S0(l,s,e-1/3)}return jt.colorSpaceToWorking(this,n),this}setStyle(e,t=Sn){function r(s){s!==void 0&&parseFloat(s)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,l=n[1],u=n[2];switch(l){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],l=s.length;if(l===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(s,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let r=sT[e.toLowerCase()];return r===void 0?yt("Color: Unknown color "+e):this.setHex(r,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}copyLinearToSRGB(e){return this.r=xl(e.r),this.g=xl(e.g),this.b=xl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return jt.workingToColorSpace(ai.copy(this),e),Math.round(Gt(ai.r*255,0,255))*65536+Math.round(Gt(ai.g*255,0,255))*256+Math.round(Gt(ai.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(ai.copy(this),t);let r=ai.r,n=ai.g,s=ai.b,l=Math.max(r,n,s),u=Math.min(r,n,s),d,p,h=(u+l)/2;if(u===l)d=0,p=0;else{let f=l-u;switch(p=h<=.5?f/(l+u):f/(2-l-u),l){case r:d=(n-s)/f+(n<s?6:0);break;case n:d=(s-r)/f+2;break;case s:d=(r-n)/f+4;break}d/=6}return e.h=d,e.s=p,e.l=h,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=Sn){jt.workingToColorSpace(ai.copy(this),e);let t=ai.r,r=ai.g,n=ai.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`:`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`}offsetHSL(e,t,r){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(yh);let r=m0(es.h,yh.h,t),n=m0(es.s,yh.s,t),s=m0(es.l,yh.l,t);return this.setHSL(r,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*r+s[6]*n,this.g=s[1]*t+s[4]*r+s[7]*n,this.b=s[2]*t+s[5]*r+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Zt;Zt.NAMES=sT;var w4=class extends ba{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ac,this.environmentIntensity=1,this.environmentRotation=new ac,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new be,pa=new be,w0=new be,fa=new be,rl=new be,il=new be,SE=new be,E0=new be,M0=new be,T0=new be,C0=new Mr,A0=new Mr,R0=new Mr,Bu=class fl{constructor(t=new be,r=new be,n=new be){this.a=t,this.b=r,this.c=n}static getNormal(t,r,n,s){s.subVectors(n,r),xn.subVectors(t,r),s.cross(xn);let l=s.lengthSq();return l>0?s.multiplyScalar(1/Math.sqrt(l)):s.set(0,0,0)}static getBarycoord(t,r,n,s,l){xn.subVectors(s,r),pa.subVectors(n,r),w0.subVectors(t,r);let u=xn.dot(xn),d=xn.dot(pa),p=xn.dot(w0),h=pa.dot(pa),f=pa.dot(w0),v=u*h-d*d;if(v===0)return l.set(0,0,0),null;let g=1/v,_=(h*p-d*f)*g,S=(u*f-d*p)*g;return l.set(1-_-S,S,_)}static containsPoint(t,r,n,s){return this.getBarycoord(t,r,n,s,fa)===null?!1:fa.x>=0&&fa.y>=0&&fa.x+fa.y<=1}static getInterpolation(t,r,n,s,l,u,d,p){return this.getBarycoord(t,r,n,s,fa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,fa.x),p.addScaledVector(u,fa.y),p.addScaledVector(d,fa.z),p)}static getInterpolatedAttribute(t,r,n,s,l,u){return C0.setScalar(0),A0.setScalar(0),R0.setScalar(0),C0.fromBufferAttribute(t,r),A0.fromBufferAttribute(t,n),R0.fromBufferAttribute(t,s),u.setScalar(0),u.addScaledVector(C0,l.x),u.addScaledVector(A0,l.y),u.addScaledVector(R0,l.z),u}static isFrontFacing(t,r,n,s){return xn.subVectors(n,r),pa.subVectors(t,r),xn.cross(pa).dot(s)<0}set(t,r,n){return this.a.copy(t),this.b.copy(r),this.c.copy(n),this}setFromPointsAndIndices(t,r,n,s){return this.a.copy(t[r]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,r,n,s){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),pa.subVectors(this.a,this.b),xn.cross(pa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fl.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return fl.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,n,s,l){return fl.getInterpolation(t,this.a,this.b,this.c,r,n,s,l)}containsPoint(t){return fl.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fl.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let n=this.a,s=this.b,l=this.c,u,d;rl.subVectors(s,n),il.subVectors(l,n),E0.subVectors(t,n);let p=rl.dot(E0),h=il.dot(E0);if(p<=0&&h<=0)return r.copy(n);M0.subVectors(t,s);let f=rl.dot(M0),v=il.dot(M0);if(f>=0&&v<=f)return r.copy(s);let g=p*v-f*h;if(g<=0&&p>=0&&f<=0)return u=p/(p-f),r.copy(n).addScaledVector(rl,u);T0.subVectors(t,l);let _=rl.dot(T0),S=il.dot(T0);if(S>=0&&_<=S)return r.copy(l);let w=_*h-p*S;if(w<=0&&h>=0&&S<=0)return d=h/(h-S),r.copy(n).addScaledVector(il,d);let b=f*S-_*v;if(b<=0&&v-f>=0&&_-S>=0)return SE.subVectors(l,s),d=(v-f)/(v-f+(_-S)),r.copy(s).addScaledVector(SE,d);let x=1/(b+w+g);return u=w*x,d=g*x,r.copy(n).addScaledVector(rl,u).addScaledVector(il,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dc=class{constructor(e=new be(1/0,1/0,1/0),t=new be(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let s=r.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let l=0,u=s.count;l<u;l++)e.isMesh===!0?e.getVertexPosition(l,bn):bn.fromBufferAttribute(s,l),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox===void 0?(r.boundingBox===null&&r.computeBoundingBox(),xh.copy(r.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xh.copy(e.boundingBox)),xh.applyMatrix4(e.matrixWorld),this.union(xh)}let n=e.children;for(let s=0,l=n.length;s<l;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vu),bh.subVectors(this.max,Vu),nl.subVectors(e.a,Vu),al.subVectors(e.b,Vu),sl.subVectors(e.c,Vu),ts.subVectors(al,nl),rs.subVectors(sl,al),js.subVectors(nl,sl);let t=[0,-ts.z,ts.y,0,-rs.z,rs.y,0,-js.z,js.y,ts.z,0,-ts.x,rs.z,0,-rs.x,js.z,0,-js.x,-ts.y,ts.x,0,-rs.y,rs.x,0,-js.y,js.x,0];return!P0(t,nl,al,sl,bh)||(t=[1,0,0,0,1,0,0,0,1],!P0(t,nl,al,sl,bh))?!1:(_h.crossVectors(ts,rs),t=[_h.x,_h.y,_h.z],P0(t,nl,al,sl,bh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new be,new be,new be,new be,new be,new be,new be,new be],bn=new be,xh=new dc,nl=new be,al=new be,sl=new be,ts=new be,rs=new be,js=new be,Vu=new be,bh=new be,_h=new be,Gs=new be;function P0(e,t,r,n,s){for(let l=0,u=e.length-3;l<=u;l+=3){Gs.fromArray(e,l);let d=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),p=t.dot(Gs),h=r.dot(Gs),f=n.dot(Gs);if(Math.max(-Math.max(p,h,f),Math.min(p,h,f))>d)return!1}return!0}var Dr=new be,Sh=new Lt,E4=0,_a=class extends Qs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E4++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=r,this.usage=i4,this.updateRanges=[],this.gpuType=sp,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Sh.fromBufferAttribute(this,t),Sh.applyMatrix3(e),this.setXY(t,Sh.x,Sh.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix4(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Dr.fromBufferAttribute(this,t),Dr.applyNormalMatrix(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Dr.fromBufferAttribute(this,t),Dr.transformDirection(e),this.setXYZ(t,Dr.x,Dr.y,Dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Fu(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ci(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fu(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fu(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fu(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fu(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ci(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ci(t,this.array),r=Ci(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=Ci(t,this.array),r=Ci(r,this.array),n=Ci(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,s){return e*=this.itemSize,this.normalized&&(t=Ci(t,this.array),r=Ci(r,this.array),n=Ci(n,this.array),s=Ci(s,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},oT=class extends _a{constructor(e,t,r){super(new Uint16Array(e),t,r)}},lT=class extends _a{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Sa=class extends _a{constructor(e,t,r){super(new Float32Array(e),t,r)}},M4=new dc,Hu=new be,L0=new be,vv=class{constructor(e=new be,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t===void 0?M4.setFromPoints(e).getCenter(r):r.copy(t);let n=0;for(let s=0,l=e.length;s<l;s++)n=Math.max(n,r.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hu.subVectors(e,this.center);let t=Hu.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(Hu,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(L0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hu.copy(e.center).add(L0)),this.expandByPoint(Hu.copy(e.center).sub(L0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},T4=0,en=new $r,N0=new ba,ol=new be,Fi=new dc,ju=new dc,Wr=new be,to=class uT extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T4++}),this.uuid=cc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n4(t)?lT:oT)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,n=0){this.groups.push({start:t,count:r,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let l=new At().getNormalMatrix(t);n.applyNormalMatrix(l),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,r,n){return en.makeTranslation(t,r,n),this.applyMatrix4(en),this}scale(t,r,n){return en.makeScale(t,r,n),this.applyMatrix4(en),this}lookAt(t){return N0.lookAt(t),N0.updateMatrix(),this.applyMatrix4(N0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ol).negate(),this.translate(ol.x,ol.y,ol.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let n=[];for(let s=0,l=t.length;s<l;s++){let u=t[s];n.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Sa(n,3))}else{let n=Math.min(t.length,r.count);for(let s=0;s<n;s++){let l=t[s];r.setXYZ(s,l.x,l.y,l.z||0)}t.length>r.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dc);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new be(-1/0,-1/0,-1/0),new be(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let l=r[n];Fi.setFromBufferAttribute(l),this.morphTargetsRelative?(Wr.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(Wr),Wr.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vv);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new be,1/0);return}if(t){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),r)for(let l=0,u=r.length;l<u;l++){let d=r[l];ju.setFromBufferAttribute(d),this.morphTargetsRelative?(Wr.addVectors(Fi.min,ju.min),Fi.expandByPoint(Wr),Wr.addVectors(Fi.max,ju.max),Fi.expandByPoint(Wr)):(Fi.expandByPoint(ju.min),Fi.expandByPoint(ju.max))}Fi.getCenter(n);let s=0;for(let l=0,u=t.count;l<u;l++)Wr.fromBufferAttribute(t,l),s=Math.max(s,n.distanceToSquared(Wr));if(r)for(let l=0,u=r.length;l<u;l++){let d=r[l],p=this.morphTargetsRelative;for(let h=0,f=d.count;h<f;h++)Wr.fromBufferAttribute(d,h),p&&(ol.fromBufferAttribute(t,h),Wr.add(ol)),s=Math.max(s,n.distanceToSquared(Wr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=r.position,s=r.normal,l=r.uv,u=this.getAttribute("tangent");(u===void 0||u.count!==n.count)&&(u=new _a(new Float32Array(4*n.count),4),this.setAttribute("tangent",u));let d=[],p=[];for(let E=0;E<n.count;E++)d[E]=new be,p[E]=new be;let h=new be,f=new be,v=new be,g=new Lt,_=new Lt,S=new Lt,w=new be,b=new be;function x(E,C,z){h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),v.fromBufferAttribute(n,z),g.fromBufferAttribute(l,E),_.fromBufferAttribute(l,C),S.fromBufferAttribute(l,z),f.sub(h),v.sub(h),_.sub(g),S.sub(g);let H=1/(_.x*S.y-S.x*_.y);isFinite(H)&&(w.copy(f).multiplyScalar(S.y).addScaledVector(v,-_.y).multiplyScalar(H),b.copy(v).multiplyScalar(_.x).addScaledVector(f,-S.x).multiplyScalar(H),d[E].add(w),d[C].add(w),d[z].add(w),p[E].add(b),p[C].add(b),p[z].add(b))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let E=0,C=A.length;E<C;++E){let z=A[E],H=z.start,$=z.count;for(let ne=H,X=H+$;ne<X;ne+=3)x(t.getX(ne+0),t.getX(ne+1),t.getX(ne+2))}let k=new be,M=new be,P=new be,L=new be;function O(E){P.fromBufferAttribute(s,E),L.copy(P);let C=d[E];k.copy(C),k.sub(P.multiplyScalar(P.dot(C))).normalize(),M.crossVectors(L,C);let z=M.dot(p[E])<0?-1:1;u.setXYZW(E,k.x,k.y,k.z,z)}for(let E=0,C=A.length;E<C;++E){let z=A[E],H=z.start,$=z.count;for(let ne=H,X=H+$;ne<X;ne+=3)O(t.getX(ne+0)),O(t.getX(ne+1)),O(t.getX(ne+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==r.count)n=new _a(new Float32Array(r.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let s=new be,l=new be,u=new be,d=new be,p=new be,h=new be,f=new be,v=new be;if(t)for(let g=0,_=t.count;g<_;g+=3){let S=t.getX(g+0),w=t.getX(g+1),b=t.getX(g+2);s.fromBufferAttribute(r,S),l.fromBufferAttribute(r,w),u.fromBufferAttribute(r,b),f.subVectors(u,l),v.subVectors(s,l),f.cross(v),d.fromBufferAttribute(n,S),p.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),d.add(f),p.add(f),h.add(f),n.setXYZ(S,d.x,d.y,d.z),n.setXYZ(w,p.x,p.y,p.z),n.setXYZ(b,h.x,h.y,h.z)}else for(let g=0,_=r.count;g<_;g+=3)s.fromBufferAttribute(r,g+0),l.fromBufferAttribute(r,g+1),u.fromBufferAttribute(r,g+2),f.subVectors(u,l),v.subVectors(s,l),f.cross(v),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,n=t.count;r<n;r++)Wr.fromBufferAttribute(t,r),Wr.normalize(),t.setXYZ(r,Wr.x,Wr.y,Wr.z)}toNonIndexed(){function t(d,p){let h=d.array,f=d.itemSize,v=d.normalized,g=new h.constructor(p.length*f),_=0,S=0;for(let w=0,b=p.length;w<b;w++){_=d.isInterleavedBufferAttribute?p[w]*d.data.stride+d.offset:p[w]*f;for(let x=0;x<f;x++)g[S++]=h[_++]}return new _a(g,f,v)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new uT,n=this.index.array,s=this.attributes;for(let d in s){let p=s[d],h=t(p,n);r.setAttribute(d,h)}let l=this.morphAttributes;for(let d in l){let p=[],h=l[d];for(let f=0,v=h.length;f<v;f++){let g=h[f],_=t(g,n);p.push(_)}r.morphAttributes[d]=p}r.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let d=0,p=u.length;d<p;d++){let h=u[d];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let p=this.parameters;for(let h in p)p[h]!==void 0&&(t[h]=p[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let n=this.attributes;for(let p in n){let h=n[p];t.data.attributes[p]=h.toJSON(t.data)}let s={},l=!1;for(let p in this.morphAttributes){let h=this.morphAttributes[p],f=[];for(let v=0,g=h.length;v<g;v++){let _=h[v];f.push(_.toJSON(t.data))}f.length>0&&(s[p]=f,l=!0)}l&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));let d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(r))}let l=t.morphAttributes;for(let h in l){let f=[],v=l[h];for(let g=0,_=v.length;g<_;g++)f.push(v[g].clone(r));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let u=t.groups;for(let h=0,f=u.length;h<f;h++){let v=u[h];this.addGroup(v.start,v.count,v.materialIndex)}let d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());let p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},k0=new be,C4=new be,A4=new At,ss=class{constructor(e=new be(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=k0.subVectors(r,t).cross(C4.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let n=e.delta(k0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/s;return r===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(n,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||A4.getNormalMatrix(e),n=this.coplanarPoint(k0).applyMatrix4(e),s=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},R4=0,op=class extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R4++}),this.uuid=cc(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=p0,this.stencilZFail=p0,this.stencilZPass=p0,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector2&&r&&r.isVector2||n&&n.isEuler&&r&&r.isEuler||n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(s){let l=[];for(let u in s){let d=s[u];delete d.metadata,l.push(d)}return l}if(t){let s=n(e.textures),l=n(e.images);s.length>0&&(r.textures=s),l.length>0&&(r.images=l)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ss().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Lt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=Array(n);for(let s=0;s!==n;++s)r[s]=t[s].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ga=new be,D0=new be,wh=new be,Eh=new be,P4=class{constructor(e=new be,t=new be(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ga)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ga.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ga.copy(this.origin).addScaledVector(this.direction,t),ga.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){D0.copy(e).add(t).multiplyScalar(.5),wh.copy(t).sub(e).normalize(),Eh.copy(this.origin).sub(D0);let s=e.distanceTo(t)*.5,l=-this.direction.dot(wh),u=Eh.dot(this.direction),d=-Eh.dot(wh),p=Eh.lengthSq(),h=Math.abs(1-l*l),f,v,g,_;if(h>0)if(f=l*d-u,v=l*u-d,_=s*h,f>=0)if(v>=-_)if(v<=_){let S=1/h;f*=S,v*=S,g=f*(f+l*v+2*u)+v*(l*f+v+2*d)+p}else v=s,f=Math.max(0,-(l*v+u)),g=-f*f+v*(v+2*d)+p;else v=-s,f=Math.max(0,-(l*v+u)),g=-f*f+v*(v+2*d)+p;else v<=-_?(f=Math.max(0,-(-l*s+u)),v=f>0?-s:Math.min(Math.max(-s,-d),s),g=-f*f+v*(v+2*d)+p):v<=_?(f=0,v=Math.min(Math.max(-s,-d),s),g=v*(v+2*d)+p):(f=Math.max(0,-(l*s+u)),v=f>0?s:Math.min(Math.max(-s,-d),s),g=-f*f+v*(v+2*d)+p);else v=l>0?-s:s,f=Math.max(0,-(l*v+u)),g=-f*f+v*(v+2*d)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(D0).addScaledVector(wh,v),g}intersectSphere(e,t){if(e.radius<0)return null;ga.subVectors(e.center,this.origin);let r=ga.dot(this.direction),n=ga.dot(ga)-r*r,s=e.radius*e.radius;if(n>s)return null;let l=Math.sqrt(s-n),u=r-l,d=r+l;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,s,l,u,d,p=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,n=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,n=(e.min.x-v.x)*p),h>=0?(s=(e.min.y-v.y)*h,l=(e.max.y-v.y)*h):(s=(e.max.y-v.y)*h,l=(e.min.y-v.y)*h),r>l||s>n||((s>r||isNaN(r))&&(r=s),(l<n||isNaN(n))&&(n=l),f>=0?(u=(e.min.z-v.z)*f,d=(e.max.z-v.z)*f):(u=(e.max.z-v.z)*f,d=(e.min.z-v.z)*f),r>d||u>n)||((u>r||r!==r)&&(r=u),(d<n||n!==n)&&(n=d),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,ga)!==null}intersectTriangle(e,t,r,n,s){let l=this.origin,u=this.direction,d=u.x,p=u.y,h=u.z,f=e.x-l.x,v=e.y-l.y,g=e.z-l.z,_=t.x-l.x,S=t.y-l.y,w=t.z-l.z,b=r.x-l.x,x=r.y-l.y,A=r.z-l.z,k=Math.abs(d),M=Math.abs(p),P=Math.abs(h),L,O,E,C,z,H,$,ne,X,Y,V,D;if(k>=M&&k>=P?(E=d,H=f,X=_,D=b,d>=0?(L=p,O=h,C=v,z=g,$=S,ne=w,Y=x,V=A):(L=h,O=p,C=g,z=v,$=w,ne=S,Y=A,V=x)):M>=P?(E=p,H=v,X=S,D=x,p>=0?(L=h,O=d,C=g,z=f,$=w,ne=_,Y=A,V=b):(L=d,O=h,C=f,z=g,$=_,ne=w,Y=b,V=A)):(E=h,H=g,X=w,D=A,h>=0?(L=d,O=p,C=f,z=v,$=_,ne=S,Y=b,V=x):(L=p,O=d,C=v,z=f,$=S,ne=_,Y=x,V=b)),E===0)return null;let j=L/E,G=O/E,W=1/E,le=C-j*H,B=z-G*H,te=$-j*X,me=ne-G*X,pe=Y-j*D,K=V-G*D,oe=pe*me-K*te,he=le*K-B*pe,Te=te*B-me*le;if(n){if(oe<0||he<0||Te<0)return null}else if((oe<0||he<0||Te<0)&&(oe>0||he>0||Te>0))return null;let Ie=oe+he+Te;if(Ie===0)return null;let xe=W*(oe*H+he*X+Te*D);return(Ie>0?xe<0:xe>0)?null:this.at(xe/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cT=class extends op{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ac,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wE=new $r,Ws=new P4,Mh=new vv,EE=new be,Th=new be,Ch=new be,Ah=new be,I0=new be,Rh=new be,ME=new be,Ph=new be,Gn=class extends ba{constructor(e=new to,t=new cT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=r.length;n<s;n++){let l=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=n}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,s=r.morphAttributes.position,l=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let u=this.morphTargetInfluences;if(s&&u){Rh.set(0,0,0);for(let d=0,p=s.length;d<p;d++){let h=u[d],f=s[d];h!==0&&(I0.fromBufferAttribute(f,e),l?Rh.addScaledVector(I0,h):Rh.addScaledVector(I0.sub(t),h))}t.add(Rh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Mh.copy(r.boundingSphere),Mh.applyMatrix4(s),Ws.copy(e.ray).recast(e.near),!(Mh.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Mh,EE)===null||Ws.origin.distanceToSquared(EE)>(e.far-e.near)**2))&&(wE.copy(s).invert(),Ws.copy(e.ray).applyMatrix4(wE),!(r.boundingBox!==null&&Ws.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,r){let n,s=this.geometry,l=this.material,u=s.index,d=s.attributes.position,p=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,v=s.groups,g=s.drawRange;if(u!==null)if(Array.isArray(l))for(let _=0,S=v.length;_<S;_++){let w=v[_],b=l[w.materialIndex],x=Math.max(w.start,g.start),A=Math.min(u.count,Math.min(w.start+w.count,g.start+g.count));for(let k=x,M=A;k<M;k+=3){let P=u.getX(k),L=u.getX(k+1),O=u.getX(k+2);n=Lh(this,b,e,r,p,h,f,P,L,O),n&&(n.faceIndex=Math.floor(k/3),n.face.materialIndex=w.materialIndex,t.push(n))}}else{let _=Math.max(0,g.start),S=Math.min(u.count,g.start+g.count);for(let w=_,b=S;w<b;w+=3){let x=u.getX(w),A=u.getX(w+1),k=u.getX(w+2);n=Lh(this,l,e,r,p,h,f,x,A,k),n&&(n.faceIndex=Math.floor(w/3),t.push(n))}}else if(d!==void 0)if(Array.isArray(l))for(let _=0,S=v.length;_<S;_++){let w=v[_],b=l[w.materialIndex],x=Math.max(w.start,g.start),A=Math.min(d.count,Math.min(w.start+w.count,g.start+g.count));for(let k=x,M=A;k<M;k+=3){let P=k,L=k+1,O=k+2;n=Lh(this,b,e,r,p,h,f,P,L,O),n&&(n.faceIndex=Math.floor(k/3),n.face.materialIndex=w.materialIndex,t.push(n))}}else{let _=Math.max(0,g.start),S=Math.min(d.count,g.start+g.count);for(let w=_,b=S;w<b;w+=3){let x=w,A=w+1,k=w+2;n=Lh(this,l,e,r,p,h,f,x,A,k),n&&(n.faceIndex=Math.floor(w/3),t.push(n))}}}};function L4(e,t,r,n,s,l,u,d){let p;if(p=t.side===1?n.intersectTriangle(u,l,s,!0,d):n.intersectTriangle(s,l,u,t.side===0,d),p===null)return null;Ph.copy(d),Ph.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(Ph);return h<r.near||h>r.far?null:{distance:h,point:Ph.clone(),object:e}}function Lh(e,t,r,n,s,l,u,d,p,h){e.getVertexPosition(d,Th),e.getVertexPosition(p,Ch),e.getVertexPosition(h,Ah);let f=L4(e,t,r,n,Th,Ch,Ah,ME);if(f){let v=new be;Bu.getBarycoord(ME,Th,Ch,Ah,v),s&&(f.uv=Bu.getInterpolatedAttribute(s,d,p,h,v,new Lt)),l&&(f.uv1=Bu.getInterpolatedAttribute(l,d,p,h,v,new Lt)),u&&(f.normal=Bu.getInterpolatedAttribute(u,d,p,h,v,new be),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:d,b:p,c:h,normal:new be,materialIndex:0};Bu.getNormal(Th,Ch,Ah,g.normal),f.face=g,f.barycoord=v}return f}var av=class extends mi{constructor(e=null,t=1,r=1,n,s,l,u,d,p=fi,h=fi,f,v){super(null,l,u,d,p,h,n,s,f,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xs=new vv,N4=new Lt(.5,.5),Nh=new be,dT=class{constructor(e=new ss,t=new ss,r=new ss,n=new ss,s=new ss,l=new ss){this.planes=[e,t,r,n,s,l]}set(e,t,r,n,s,l){let u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(n),u[4].copy(s),u[5].copy(l),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=bl,r=!1){let n=this.planes,s=e.elements,l=s[0],u=s[1],d=s[2],p=s[3],h=s[4],f=s[5],v=s[6],g=s[7],_=s[8],S=s[9],w=s[10],b=s[11],x=s[12],A=s[13],k=s[14],M=s[15];if(n[0].setComponents(p-l,g-h,b-_,M-x).normalize(),n[1].setComponents(p+l,g+h,b+_,M+x).normalize(),n[2].setComponents(p+u,g+f,b+S,M+A).normalize(),n[3].setComponents(p-u,g-f,b-S,M-A).normalize(),r)n[4].setComponents(d,v,w,k).normalize(),n[5].setComponents(p-d,g-v,b-w,M-k).normalize();else if(n[4].setComponents(p-d,g-v,b-w,M-k).normalize(),t===2e3)n[5].setComponents(p+d,g+v,b+w,M+k).normalize();else if(t===2001)n[5].setComponents(d,v,w,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476+N4.distanceTo(e.center),Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(Nh.x=n.normal.x>0?e.max.x:e.min.x,Nh.y=n.normal.y>0?e.max.y:e.min.y,Nh.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},k4=class extends mi{constructor(e,t,r,n,s=Xr,l=Xr,u,d,p){super(e,t,r,n,s,l,u,d,p),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},hT=class extends mi{constructor(e=[],t=301,r,n,s,l,u,d,p,h){super(e,t,r,n,s,l,u,d,p,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},D4=class extends mi{constructor(e,t,r,n,s,l,u,d,p){super(e,t,r,n,s,l,u,d,p),this.isCanvasTexture=!0,this.needsUpdate=!0}},sc=class extends mi{constructor(e,t,r=Zs,n,s,l,u=fi,d=fi,p,h=ic,f=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:f},n,s,l,u,d,h,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gv(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},I4=class extends sc{constructor(e,t=Zs,r=301,n,s,l=fi,u=fi,d,p=ic){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,r,n,s,l,u,d,p),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pT=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yv=class fT extends to{constructor(t=1,r=1,n=1,s=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:n,widthSegments:s,heightSegments:l,depthSegments:u};let d=this;s=Math.floor(s),l=Math.floor(l),u=Math.floor(u);let p=[],h=[],f=[],v=[],g=0,_=0;S("z","y","x",-1,-1,n,r,t,u,l,0),S("z","y","x",1,-1,n,r,-t,u,l,1),S("x","z","y",1,1,t,n,r,s,u,2),S("x","z","y",1,-1,t,n,-r,s,u,3),S("x","y","z",1,-1,t,r,n,s,l,4),S("x","y","z",-1,-1,t,r,-n,s,l,5),this.setIndex(p),this.setAttribute("position",new Sa(h,3)),this.setAttribute("normal",new Sa(f,3)),this.setAttribute("uv",new Sa(v,2));function S(w,b,x,A,k,M,P,L,O,E,C){let z=M/O,H=P/E,$=M/2,ne=P/2,X=L/2,Y=O+1,V=E+1,D=0,j=0,G=new be;for(let W=0;W<V;W++){let le=W*H-ne;for(let B=0;B<Y;B++)G[w]=(B*z-$)*A,G[b]=le*k,G[x]=X,h.push(G.x,G.y,G.z),G[w]=0,G[b]=0,G[x]=L>0?1:-1,f.push(G.x,G.y,G.z),v.push(B/O),v.push(1-W/E),D+=1}for(let W=0;W<E;W++)for(let le=0;le<O;le++){let B=g+le+Y*W,te=g+le+Y*(W+1),me=g+(le+1)+Y*(W+1),pe=g+(le+1)+Y*W;p.push(B,te,pe),p.push(te,me,pe),j+=6}d.addGroup(_,j,C),_+=j,g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fT(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xv=class mT extends to{constructor(t=1,r=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:n,heightSegments:s};let l=t/2,u=r/2,d=Math.floor(n),p=Math.floor(s),h=d+1,f=p+1,v=t/d,g=r/p,_=[],S=[],w=[],b=[];for(let x=0;x<f;x++){let A=x*g-u;for(let k=0;k<h;k++){let M=k*v-l;S.push(M,-A,0),w.push(0,0,1),b.push(k/d),b.push(1-x/p)}}for(let x=0;x<p;x++)for(let A=0;A<d;A++){let k=A+h*x,M=A+h*(x+1),P=A+1+h*(x+1),L=A+1+h*x;_.push(k,M,L),_.push(M,P,L)}this.setIndex(_),this.setAttribute("position",new Sa(S,3)),this.setAttribute("normal",new Sa(w,3)),this.setAttribute("uv",new Sa(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mT(t.width,t.height,t.widthSegments,t.heightSegments)}};function Sl(e){let t={};for(let r in e){t[r]={};for(let n in e[r]){let s=e[r][n];if(TE(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][n]=null):t[r][n]=s.clone();else if(Array.isArray(s))if(TE(s[0])){let l=[];for(let u=0,d=s.length;u<d;u++)l[u]=s[u].clone();t[r][n]=l}else t[r][n]=s.slice();else t[r][n]=s}}return t}function pi(e){let t={};for(let r=0;r<e.length;r++){let n=Sl(e[r]);for(let s in n)t[s]=n[s]}return t}function TE(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function U4(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function gT(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var O4={clone:Sl,merge:pi},F4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends op{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F4,this.fragmentShader=z4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sl(e.uniforms),this.uniformsGroups=U4(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let n=e.uniforms[r];switch(this.uniforms[r]={},n.type){case"t":this.uniforms[r].value=t[n.value]||null;break;case"c":this.uniforms[r].value=new Zt().setHex(n.value);break;case"v2":this.uniforms[r].value=new Lt().fromArray(n.value);break;case"v3":this.uniforms[r].value=new be().fromArray(n.value);break;case"v4":this.uniforms[r].value=new Mr().fromArray(n.value);break;case"m3":this.uniforms[r].value=new At().fromArray(n.value);break;case"m4":this.uniforms[r].value=new $r().fromArray(n.value);break;default:this.uniforms[r].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},B4=class extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},V4=class extends op{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r4,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},H4=class extends op{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function U0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hc=class{constructor(e,t,r,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n===void 0?new t.constructor(r):n,this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,n=t[r],s=t[r-1];e:{t:{let l;r:{i:if(!(e<n)){for(let u=r+2;;){if(n===void 0){if(e<s)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===u)break;if(s=n,n=t[++r],e<n)break t}l=t.length;break r}if(!(e>=s)){let u=t[1];e<u&&(r=2,s=u);for(let d=r-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(n=s,s=t[--r-1],e>=s)break t}l=r,r=0;break r}break e}for(;r<l;){let u=r+l>>>1;e<t[u]?l=u:r=u+1}if(n=t[r],s=t[r-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,s,n)}return this.interpolate_(r,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,n=this.valueSize,s=e*n;for(let l=0;l!==n;++l)t[l]=r[s+l];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},j4=class extends hc{constructor(e,t,r,n){super(e,t,r,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oE,endingEnd:oE}}intervalChanged_(e,t,r){let n=this.parameterPositions,s=e-2,l=e+1,u=n[s],d=n[l];if(u===void 0)switch(this.getSettings_().endingStart){case lE:s=e,u=2*t-r;break;case uE:s=n.length-2,u=t+n[s]-n[s+1];break;default:s=e,u=r}if(d===void 0)switch(this.getSettings_().endingEnd){case lE:l=e,d=2*r-t;break;case uE:l=1,d=r+n[1]-n[0];break;default:l=e-1,d=t}let p=(r-t)*.5,h=this.valueSize;this._weightPrev=p/(t-u),this._weightNext=p/(d-r),this._offsetPrev=s*h,this._offsetNext=l*h}interpolate_(e,t,r,n){let s=this.resultBuffer,l=this.sampleValues,u=this.valueSize,d=e*u,p=d-u,h=this._offsetPrev,f=this._offsetNext,v=this._weightPrev,g=this._weightNext,_=(r-t)/(n-t),S=_*_,w=S*_,b=-v*w+2*v*S-v*_,x=(1+v)*w+(-1.5-2*v)*S+(-.5+v)*_+1,A=(-1-g)*w+(1.5+g)*S+.5*_,k=g*w-g*S;for(let M=0;M!==u;++M)s[M]=b*l[h+M]+x*l[p+M]+A*l[d+M]+k*l[f+M];return s}},G4=class extends hc{constructor(e,t,r,n){super(e,t,r,n)}interpolate_(e,t,r,n){let s=this.resultBuffer,l=this.sampleValues,u=this.valueSize,d=e*u,p=d-u,h=(r-t)/(n-t),f=1-h;for(let v=0;v!==u;++v)s[v]=l[p+v]*f+l[d+v]*h;return s}},W4=class extends hc{constructor(e,t,r,n){super(e,t,r,n)}interpolate_(e){return this.copySampleValue_(e-1)}},X4=class extends hc{interpolate_(e,t,r,n){let s=this.resultBuffer,l=this.sampleValues,u=this.valueSize,d=e*u,p=d-u,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(r-t)/(n-t),S=1-_;for(let w=0;w!==u;++w)s[w]=l[p+w]*S+l[d+w]*_;return s}let v=u*2,g=e-1;for(let _=0;_!==u;++_){let S=l[p+_],w=l[d+_],b=g*v+_*2,x=f[b],A=f[b+1],k=e*v+_*2,M=h[k],P=h[k+1];s[_]=vT(q4(r,t,x,M,n),S,A,P,w)}return s}};function vT(e,t,r,n,s){let l=1-e;return l*l*l*t+3*l*l*e*r+3*l*e*e*n+e*e*e*s}function $4(e,t,r,n,s){let l=1-e;return 3*l*l*(r-t)+6*l*e*(n-r)+3*e*e*(s-n)}function q4(e,t,r,n,s){let l=(e-t)/(s-t);for(let u=0;u<8;u++){let d=vT(l,t,r,n,s)-e;if(Math.abs(d)<1e-10)break;let p=$4(l,t,r,n,s);if(Math.abs(p)<1e-10)break;l=Math.max(0,Math.min(1,l-d/p))}return l}var jn=class{constructor(e,t,r,n){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(r,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(r.interpolation=n),U0(e.settings)&&(r.settings={inTangents:ll(e.settings.inTangents,Array),outTangents:ll(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new W4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new G4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new j4(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new X4(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kh:t=this.InterpolantFactoryMethodDiscrete;break;case tv:t=this.InterpolantFactoryMethodLinear;break;case h0:t=this.InterpolantFactoryMethodSmooth;break;case sE:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(r);return yt("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kh;case this.InterpolantFactoryMethodLinear:return tv;case this.InterpolantFactoryMethodSmooth:return h0;case this.InterpolantFactoryMethodBezier:return sE}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,n=t.length;r!==n;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,n=t.length;r!==n;++r)t[r]*=e;U0(this.settings)&&(CE(this.settings.inTangents,e),CE(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,n=r.length,s=0,l=n-1;for(;s!==n&&r[s]<e;)++s;for(;l!==-1&&r[l]>t;)--l;if(++l,s!==0||l!==n){s>=l&&(l=Math.max(l,1),s=l-1);let u=this.getValueSize();this.times=r.slice(s,l),this.values=this.values.slice(s*u,l*u)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,n=this.values,s=r.length;s===0&&(Et("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let u=0;u!==s;u++){let d=r[u];if(typeof d=="number"&&isNaN(d)){Et("KeyframeTrack: Time is not a valid number.",this,u,d),e=!1;break}if(l!==null&&l>d){Et("KeyframeTrack: Out of order keys.",this,u,d,l),e=!1;break}l=d}if(n!==void 0&&a4(n))for(let u=0,d=n.length;u!==d;++u){let p=n[u];if(isNaN(p)){Et("KeyframeTrack: Value is not a valid number.",this,u,p),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),n=this.getInterpolation()===h0,s=e.length-1,l=1;for(let u=1;u<s;++u){let d=!1,p=e[u];if(p!==e[u+1]&&(u!==1||p!==e[0]))if(n)d=!0;else{let h=u*r,f=h-r,v=h+r;for(let g=0;g!==r;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[v+g]){d=!0;break}}}if(d){if(u!==l){e[l]=e[u];let h=u*r,f=l*r;for(let v=0;v!==r;++v)t[f+v]=t[h+v]}++l}}if(s>0){e[l]=e[s];for(let u=s*r,d=l*r,p=0;p!==r;++p)t[d+p]=t[u+p];++l}return l===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,l),this.values=t.slice(0,l*r)),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,n=new r(this.name,e,t);return n.createInterpolant=this.createInterpolant,U0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function CE(e,t){for(let r=0,n=e.length;r!==n;r+=2)e[r]*=t}jn.prototype.ValueTypeName="",jn.prototype.TimeBufferType=Float32Array,jn.prototype.ValueBufferType=Float32Array,jn.prototype.DefaultInterpolation=tv;var Gu=class extends jn{constructor(e,t,r){super(e,t,r)}};Gu.prototype.ValueTypeName="bool",Gu.prototype.ValueBufferType=Array,Gu.prototype.DefaultInterpolation=Kh,Gu.prototype.InterpolantFactoryMethodLinear=void 0,Gu.prototype.InterpolantFactoryMethodSmooth=void 0;var Y4=class extends jn{constructor(e,t,r,n){super(e,t,r,n)}};Y4.prototype.ValueTypeName="color";var K4=class extends jn{constructor(e,t,r,n){super(e,t,r,n)}};K4.prototype.ValueTypeName="number";var Z4=class extends hc{constructor(e,t,r,n){super(e,t,r,n)}interpolate_(e,t,r,n){let s=this.resultBuffer,l=this.sampleValues,u=this.valueSize,d=(r-t)/(n-t),p=e*u;for(let h=p+u;p!==h;p+=4)eo.slerpFlat(s,0,l,p-u,l,p,d);return s}},AE=class extends jn{constructor(e,t,r,n){super(e,t,r,n)}InterpolantFactoryMethodLinear(e){return new Z4(this.times,this.values,this.getValueSize(),e)}};AE.prototype.ValueTypeName="quaternion",AE.prototype.InterpolantFactoryMethodSmooth=void 0;var Wu=class extends jn{constructor(e,t,r){super(e,t,r)}};Wu.prototype.ValueTypeName="string",Wu.prototype.ValueBufferType=Array,Wu.prototype.DefaultInterpolation=Kh,Wu.prototype.InterpolantFactoryMethodLinear=void 0,Wu.prototype.InterpolantFactoryMethodSmooth=void 0;var J4=class extends jn{constructor(e,t,r,n){super(e,t,r,n)}};J4.prototype.ValueTypeName="vector";var Ys={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(RE(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!RE(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function RE(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Q4=new class{constructor(e,t,r){let n=this,s=!1,l=0,u=0,d,p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(h){u++,s===!1&&n.onStart!==void 0&&n.onStart(h,l,u),s=!0},this.itemEnd=function(h){l++,n.onProgress!==void 0&&n.onProgress(h,l,u),l===u&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),d?d(h):h},this.setURLModifier=function(h){return d=h,this},this.addHandler=function(h,f){return p.push(h,f),this},this.removeHandler=function(h){let f=p.indexOf(h);return f!==-1&&p.splice(f,2),this},this.getHandler=function(h){for(let f=0,v=p.length;f<v;f+=2){let g=p[f],_=p[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},lp=class{constructor(e){this.manager=e===void 0?Q4:e,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(n,s){r.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lp.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=new WeakMap,eI=class extends lp{constructor(e){super(e)}load(e,t,r,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,l=Ys.get(`image:${e}`);if(l!==void 0){if(l.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(l),s.manager.itemEnd(e)},0);else{let f=ul.get(l);f===void 0&&(f=[],ul.set(l,f)),f.push({onLoad:t,onError:n})}return l}let u=nc("img");function d(){h(),t&&t(this);let f=ul.get(this)||[];for(let v=0;v<f.length;v++){let g=f[v];g.onLoad&&g.onLoad(this)}ul.delete(this),s.manager.itemEnd(e)}function p(f){h(),n&&n(f),Ys.remove(`image:${e}`);let v=ul.get(this)||[];for(let g=0;g<v.length;g++){let _=v[g];_.onError&&_.onError(f)}ul.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){u.removeEventListener("load",d,!1),u.removeEventListener("error",p,!1)}return u.addEventListener("load",d,!1),u.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),Ys.add(`image:${e}`,u),s.manager.itemStart(e),u.src=e,u}},tI=class extends lp{constructor(e){super(e)}load(e,t,r,n){let s=new mi,l=new eI(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(e,function(u){s.image=u,s.needsUpdate=!0,t!==void 0&&t(s)},r,n),s}},kh=new be,Dh=new eo,zn=new be,yT=class extends ba{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $r,this.projectionMatrix=new $r,this.projectionMatrixInverse=new $r,this.coordinateSystem=bl,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kh,Dh,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kh,Dh,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(kh,Dh,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kh,Dh,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new be,PE=new Lt,LE=new Lt,wn=class extends yT{constructor(e=50,t=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=iv*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(f0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return iv*2*Math.atan(Math.tan(f0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,PE,LE),t.subVectors(LE,PE)}setViewOffset(e,t,r,n,s,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(f0*.5*this.fov)/this.zoom,r=2*t,n=this.aspect*r,s=-.5*n,l=this.view;if(this.view!==null&&this.view.enabled){let d=l.fullWidth,p=l.fullHeight;s+=l.offsetX*n/d,t-=l.offsetY*r/p,n*=l.width/d,r*=l.height/p}let u=this.filmOffset;u!==0&&(s+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bv=class extends yT{constructor(e=-1,t=1,r=1,n=-1,s=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=s,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,s,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=r-e,l=r+e,u=n+t,d=n-t;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=p*this.view.offsetX,l=s+p*this.view.width,u-=h*this.view.offsetY,d=u-h*this.view.height}this.projectionMatrix.makeOrthographic(s,l,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},O0=new WeakMap,rI=class extends lp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&yt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&yt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,r,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,l=Ys.get(`image-bitmap:${e}`);if(l!==void 0){if(s.manager.itemStart(e),l.then){l.then(p=>{O0.has(l)===!0?(n&&n(O0.get(l)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(p),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(l),s.manager.itemEnd(e)},0);return}let u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader,u.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let d=fetch(e,u).then(function(p){return p.blob()}).then(function(p){return createImageBitmap(p,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(p){return Ys.add(`image-bitmap:${e}`,p),t&&t(p),s.manager.itemEnd(e),p}).catch(function(p){n&&n(p),O0.set(d,p),Ys.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ys.add(`image-bitmap:${e}`,d),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cl=-90,dl=1,iI=class extends ba{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new wn(cl,dl,e,t);n.layers=this.layers,this.add(n);let s=new wn(cl,dl,e,t);s.layers=this.layers,this.add(s);let l=new wn(cl,dl,e,t);l.layers=this.layers,this.add(l);let u=new wn(cl,dl,e,t);u.layers=this.layers,this.add(u);let d=new wn(cl,dl,e,t);d.layers=this.layers,this.add(d);let p=new wn(cl,dl,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,s,l,u,d]=t;for(let p of t)this.remove(p);if(e===2e3)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===2001)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,l,u,d,p,h]=this.children,f=e.getRenderTarget(),v=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let w=!1;w=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(r,0,n),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,1,n),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,2,n),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,3,n),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,4,n),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.generateMipmaps=S,e.setRenderTarget(r,5,n),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,v,g),e.xr.enabled=_,r.texture.needsPMREMUpdate=!0}},nI=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_v="\\[\\]\\.:\\/",aI=RegExp("["+_v+"]","g"),Sv="[^"+_v+"]",sI="[^"+_v.replace("\\.","")+"]",oI="((?:WC+[\\/:])*)".replace("WC",Sv),lI="(WCOD+)?".replace("WCOD",sI),uI="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",Sv),cI="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",Sv),dI=RegExp("^"+oI+lI+uI+cI+"$"),hI=["material","materials","bones","map"],pI=class{constructor(e,t,r){let n=r||xr.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,n=this._bindings[r];n!==void 0&&n.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=r.length;n!==s;++n)r[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},xr=class ml{constructor(t,r,n){this.path=r,this.parsedPath=n||ml.parseTrackName(r),this.node=ml.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,n){return t&&t.isAnimationObjectGroup?new ml.Composite(t,r,n):new ml(t,r,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(aI,"")}static parseTrackName(t){let r=dI.exec(t);if(r===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let l=n.nodeName.substring(s+1);hI.indexOf(l)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=l)}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(r);if(n!==void 0)return n}if(t.children){let n=function(l){for(let u=0;u<l.length;u++){let d=l[u];if(d.name===r||d.uuid===r)return d;let p=n(d.children);if(p)return p}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let n=this.resolvedProperty;for(let s=0,l=n.length;s!==l;++s)t[r++]=n[s]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let n=this.resolvedProperty;for(let s=0,l=n.length;s!==l;++s)n[s]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let n=this.resolvedProperty;for(let s=0,l=n.length;s!==l;++s)n[s]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let n=this.resolvedProperty;for(let s=0,l=n.length;s!==l;++s)n[s]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,n=r.objectName,s=r.propertyName,l=r.propertyIndex;if(t||(t=ml.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=r.objectIndex;switch(n){case"materials":if(!t.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let u=t[s];if(u===void 0){let h=r.nodeName;Et("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let d=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?d=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(l!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[l]!==void 0&&(l=t.morphTargetDictionary[l])}p=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=l}else u.fromArray!==void 0&&u.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(p=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=s;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xr.Composite=pI,xr.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xr.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xr.prototype.GetterByBindingType=[xr.prototype._getValue_direct,xr.prototype._getValue_array,xr.prototype._getValue_arrayElement,xr.prototype._getValue_toArray],xr.prototype.SetterByBindingTypeAndVersioning=[[xr.prototype._setValue_direct,xr.prototype._setValue_direct_setNeedsUpdate,xr.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xr.prototype._setValue_array,xr.prototype._setValue_array_setNeedsUpdate,xr.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xr.prototype._setValue_arrayElement,xr.prototype._setValue_arrayElement_setNeedsUpdate,xr.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xr.prototype._setValue_fromArray,xr.prototype._setValue_fromArray_setNeedsUpdate,xr.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class xT{static{xT.prototype.isMatrix2=!0}constructor(t,r,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,r,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,r=0){for(let n=0;n<4;n++)this.elements[n]=t[n+r];return this}set(t,r,n,s){let l=this.elements;return l[0]=t,l[2]=r,l[1]=n,l[3]=s,this}};function NE(e,t,r,n){let s=fI(n);switch(r){case v5:return e*t;case x5:return e*t/s.components*s.byteLength;case YM:return e*t/s.components*s.byteLength;case Yh:return e*t*2/s.components*s.byteLength;case KM:return e*t*2/s.components*s.byteLength;case y5:return e*t*3/s.components*s.byteLength;case rc:return e*t*4/s.components*s.byteLength;case ZM:return e*t*4/s.components*s.byteLength;case b5:case _5:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case S5:case w5:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M5:case C5:return Math.max(e,16)*Math.max(t,8)/4;case E5:case T5:return Math.max(e,8)*Math.max(t,8)/2;case A5:case R5:case L5:case N5:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P5:case k5:case D5:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I5:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case U5:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case O5:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case F5:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case z5:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case B5:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case V5:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case H5:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case j5:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case G5:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case W5:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case X5:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case $5:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case q5:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Y5:case K5:case Z5:return Math.ceil(e/4)*Math.ceil(t/4)*16;case J5:case Q5:return Math.ceil(e/4)*Math.ceil(t/4)*8;case e4:case t4:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${r} format.`)}function fI(e){switch(e){case Ks:case h5:return{byteLength:1,components:1};case GM:case p5:case ls:return{byteLength:2,components:1};case WM:case XM:return{byteLength:2,components:4};case Zs:case f5:case sp:return{byteLength:4,components:1};case m5:case g5:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}})),typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function bT(){let e=null,t=!1,r=null,n=null;function s(l,u){n=e.requestAnimationFrame(s),r(l,u)}return{start:function(){t!==!0&&r!==null&&e!==null&&(n=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(l){r=l},setContext:function(l){e=l}}}function mI(e){let t=new WeakMap;function r(d,p){let h=d.array,f=d.usage,v=h.byteLength,g=e.createBuffer();e.bindBuffer(p,g),e.bufferData(p,h,f),d.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=d.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:d.version,size:v}}function n(d,p,h){let f=p.array,v=p.updateRanges;if(e.bindBuffer(h,d),v.length===0)e.bufferSubData(h,0,f);else{v.sort((_,S)=>_.start-S.start);let g=0;for(let _=1;_<v.length;_++){let S=v[g],w=v[_];w.start<=S.start+S.count+1?S.count=Math.max(S.count,w.start+w.count-S.start):(++g,v[g]=w)}v.length=g+1;for(let _=0,S=v.length;_<S;_++){let w=v[_];e.bufferSubData(h,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function s(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);let p=t.get(d);p&&(e.deleteBuffer(p.buffer),t.delete(d))}function u(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let f=t.get(d);(!f||f.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let h=t.get(d);if(h===void 0)t.set(d,r(d,p));else if(h.version<d.version){if(h.size!==d.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,d,p),h.version=d.version}}return{get:s,remove:l,update:u}}var kt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
}`},Ye={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new be},probesMax:{value:new be},probesResolution:{value:new be}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Hn={basic:{uniforms:pi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:pi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:pi([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:pi([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:pi([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:pi([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:pi([Ye.points,Ye.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:pi([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:pi([Ye.common,Ye.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:pi([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:pi([Ye.sprite,Ye.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:pi([Ye.common,Ye.displacementmap,{referencePosition:{value:new be},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:pi([Ye.lights,Ye.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Hn.physical={uniforms:pi([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Ih={r:0,b:0,g:0},gI=new $r,_T=new At;_T.set(-1,0,0,0,1,0,0,0,1);function vI(e,t,r,n,s,l){let u=new Zt(0),d=s===!0?0:1,p,h,f=null,v=0,g=null;function _(A){let k=A.isScene===!0?A.background:null;if(k&&k.isTexture){let M=A.backgroundBlurriness>0;k=t.get(k,M)}return k}function S(A){let k=!1,M=_(A);M===null?b(u,d):M&&M.isColor&&(b(M,1),k=!0);let P=e.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,l):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,l),(e.autoClear||k)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function w(A,k){let M=_(k);M&&(M.isCubeTexture||M.mapping===306)?(h===void 0&&(h=new Gn(new yv(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Sl(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gI.makeRotationFromEuler(k.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_T),h.material.toneMapped=jt.getTransfer(M.colorSpace)!==Jh,(f!==M||v!==M.version||g!==e.toneMapping)&&(h.material.needsUpdate=!0,f=M,v=M.version,g=e.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(p===void 0&&(p=new Gn(new xv(2,2),new Tn({name:"BackgroundMaterial",uniforms:Sl(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(p)),p.material.uniforms.t2D.value=M,p.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,p.material.toneMapped=jt.getTransfer(M.colorSpace)!==Jh,M.matrixAutoUpdate===!0&&M.updateMatrix(),p.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||v!==M.version||g!==e.toneMapping)&&(p.material.needsUpdate=!0,f=M,v=M.version,g=e.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function b(A,k){A.getRGB(Ih,gT(e)),r.buffers.color.setClear(Ih.r,Ih.g,Ih.b,k,l)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return u},setClearColor:function(A,k=1){u.set(A),d=k,b(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,b(u,d)},render:S,addToRenderList:w,dispose:x}}function yI(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},s=g(null),l=s,u=!1;function d(H,$,ne,X,Y){let V=!1,D=v(H,X,ne,$);l!==D&&(l=D,h(l.object)),V=_(H,X,ne,Y),V&&S(H,X,ne,Y),Y!==null&&t.update(Y,e.ELEMENT_ARRAY_BUFFER),(V||u)&&(u=!1,M(H,$,ne,X),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function p(){return e.createVertexArray()}function h(H){return e.bindVertexArray(H)}function f(H){return e.deleteVertexArray(H)}function v(H,$,ne,X){let Y=X.wireframe===!0,V=n[$.id];V===void 0&&(V={},n[$.id]=V);let D=H.isInstancedMesh===!0?H.id:0,j=V[D];j===void 0&&(j={},V[D]=j);let G=j[ne.id];G===void 0&&(G={},j[ne.id]=G);let W=G[Y];return W===void 0&&(W=g(p()),G[Y]=W),W}function g(H){let $=[],ne=[],X=[];for(let Y=0;Y<r;Y++)$[Y]=0,ne[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:ne,attributeDivisors:X,object:H,attributes:{},index:null}}function _(H,$,ne,X){let Y=l.attributes,V=$.attributes,D=0,j=ne.getAttributes();for(let G in j)if(j[G].location>=0){let W=Y[G],le=V[G];if(le===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(le=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(le=H.instanceColor)),W===void 0||W.attribute!==le||le&&W.data!==le.data)return!0;D++}return l.attributesNum!==D||l.index!==X}function S(H,$,ne,X){let Y={},V=$.attributes,D=0,j=ne.getAttributes();for(let G in j)if(j[G].location>=0){let W=V[G];W===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(W=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(W=H.instanceColor));let le={};le.attribute=W,W&&W.data&&(le.data=W.data),Y[G]=le,D++}l.attributes=Y,l.attributesNum=D,l.index=X}function w(){let H=l.newAttributes;for(let $=0,ne=H.length;$<ne;$++)H[$]=0}function b(H){x(H,0)}function x(H,$){let ne=l.newAttributes,X=l.enabledAttributes,Y=l.attributeDivisors;ne[H]=1,X[H]===0&&(e.enableVertexAttribArray(H),X[H]=1),Y[H]!==$&&(e.vertexAttribDivisor(H,$),Y[H]=$)}function A(){let H=l.newAttributes,$=l.enabledAttributes;for(let ne=0,X=$.length;ne<X;ne++)$[ne]!==H[ne]&&(e.disableVertexAttribArray(ne),$[ne]=0)}function k(H,$,ne,X,Y,V,D){D===!0?e.vertexAttribIPointer(H,$,ne,Y,V):e.vertexAttribPointer(H,$,ne,X,Y,V)}function M(H,$,ne,X){w();let Y=X.attributes,V=ne.getAttributes(),D=$.defaultAttributeValues;for(let j in V){let G=V[j];if(G.location>=0){let W=Y[j];if(W===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(W=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(W=H.instanceColor)),W!==void 0){let le=W.normalized,B=W.itemSize,te=t.get(W);if(te===void 0)continue;let me=te.buffer,pe=te.type,K=te.bytesPerElement,oe=pe===e.INT||pe===e.UNSIGNED_INT||W.gpuType===1013;if(W.isInterleavedBufferAttribute){let he=W.data,Te=he.stride,Ie=W.offset;if(he.isInstancedInterleavedBuffer){for(let xe=0;xe<G.locationSize;xe++)x(G.location+xe,he.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let xe=0;xe<G.locationSize;xe++)b(G.location+xe);e.bindBuffer(e.ARRAY_BUFFER,me);for(let xe=0;xe<G.locationSize;xe++)k(G.location+xe,B/G.locationSize,pe,le,Te*K,(Ie+B/G.locationSize*xe)*K,oe)}else{if(W.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)x(G.location+he,W.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let he=0;he<G.locationSize;he++)b(G.location+he);e.bindBuffer(e.ARRAY_BUFFER,me);for(let he=0;he<G.locationSize;he++)k(G.location+he,B/G.locationSize,pe,le,B*K,B/G.locationSize*he*K,oe)}}else if(D!==void 0){let le=D[j];if(le!==void 0)switch(le.length){case 2:e.vertexAttrib2fv(G.location,le);break;case 3:e.vertexAttrib3fv(G.location,le);break;case 4:e.vertexAttrib4fv(G.location,le);break;default:e.vertexAttrib1fv(G.location,le)}}}}A()}function P(){C();for(let H in n){let $=n[H];for(let ne in $){let X=$[ne];for(let Y in X){let V=X[Y];for(let D in V)f(V[D].object),delete V[D];delete X[Y]}}delete n[H]}}function L(H){if(n[H.id]===void 0)return;let $=n[H.id];for(let ne in $){let X=$[ne];for(let Y in X){let V=X[Y];for(let D in V)f(V[D].object),delete V[D];delete X[Y]}}delete n[H.id]}function O(H){for(let $ in n){let ne=n[$];for(let X in ne){let Y=ne[X];if(Y[H.id]===void 0)continue;let V=Y[H.id];for(let D in V)f(V[D].object),delete V[D];delete Y[H.id]}}}function E(H){for(let $ in n){let ne=n[$],X=H.isInstancedMesh===!0?H.id:0,Y=ne[X];if(Y!==void 0){for(let V in Y){let D=Y[V];for(let j in D)f(D[j].object),delete D[j];delete Y[V]}delete ne[X],Object.keys(ne).length===0&&delete n[$]}}}function C(){z(),u=!0,l!==s&&(l=s,h(l.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:d,reset:C,resetDefaultState:z,dispose:P,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:b,disableUnusedAttributes:A}}function xI(e,t,r){let n;function s(p){n=p}function l(p,h){e.drawArrays(n,p,h),r.update(h,n,1)}function u(p,h,f){f!==0&&(e.drawArraysInstanced(n,p,h,f),r.update(h,n,f))}function d(p,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,p,0,h,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];r.update(v,n,1)}this.setMode=s,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function bI(e,t,r,n){let s;function l(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(O){return!(O!==1023&&n.convert(O)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){let E=O===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==1009&&O!==1015&&!E&&n.convert(O)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(O){if(O==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision===void 0?"highp":r.precision,f=p(h);f!==h&&(yt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let v=r.logarithmicDepthBuffer===!0,g=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control");r.reversedDepthBuffer===!0&&g===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_TEXTURE_SIZE),b=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),x=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),k=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),L=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:d,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:S,maxTextureSize:w,maxCubemapSize:b,maxAttributes:x,maxVertexUniforms:A,maxVaryings:k,maxFragmentUniforms:M,maxSamples:P,samples:L}}function _I(e){let t=this,r=null,n=0,s=!1,l=!1,u=new ss,d=new At,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){let _=v.length!==0||g||n!==0||s;return s=g,n=v.length,_},this.beginShadows=function(){l=!0,f(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,g){r=f(v,g,0)},this.setState=function(v,g,_){let S=v.clippingPlanes,w=v.clipIntersection,b=v.clipShadows,x=e.get(v);if(!s||S===null||S.length===0||l&&!b)l?f(null):h();else{let A=l?0:n,k=A*4,M=x.clippingState||null;p.value=M,M=f(S,g,k,_);for(let P=0;P!==k;++P)M[P]=r[P];x.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function h(){p.value!==r&&(p.value=r,p.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,g,_,S){let w=v===null?0:v.length,b=null;if(w!==0){if(b=p.value,S!==!0||b===null){let x=_+w*4,A=g.matrixWorldInverse;d.getNormalMatrix(A),(b===null||b.length<x)&&(b=new Float32Array(x));for(let k=0,M=_;k!==w;++k,M+=4)u.copy(v[k]).applyMatrix4(A,d),u.normal.toArray(b,M),b[M+3]=u.constant}p.value=b,p.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,b}}var vl=4,SI=6,wI=20,EI=256,Xu=new bv,kE=new Zt,F0=null,z0=0,B0=0,V0=!1,MI=new be,$s=new be,DE=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,n=100,s={}){let{size:l=256,position:u=MI}=s;F0=this._renderer.getRenderTarget(),z0=this._renderer.getActiveCubeFace(),B0=this._renderer.getActiveMipmapLevel(),V0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(l);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,n,d,u),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=OE(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=UE(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(F0,z0,B0),this._renderer.xr.enabled=V0,e.scissorTest=!1,hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),F0=this._renderer.getRenderTarget(),z0=this._renderer.getActiveCubeFace(),B0=this._renderer.getActiveMipmapLevel(),V0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Xr,minFilter:Xr,generateMipmaps:!1,type:ls,format:rc,colorSpace:rv,depthBuffer:!1},n=IE(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=IE(e,t,r);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=TI(s)),this._blurMaterial=AI(s,e,t),this._ggxMaterial=CI(s,e,t)}return n}_compileMaterial(e){let t=new Gn(new to,e);this._renderer.compile(t,Xu)}_sceneToCubeUV(e,t,r,n,s){let l=new wn(90,1,t,r),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,f=p.toneMapping;p.getClearColor(kE),p.toneMapping=0,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(n),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gn(new yv,new cT({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,_=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,_=!0):(g.color.copy(kE),_=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,u[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[w],s.y,s.z)):b===1?(l.up.set(0,0,u[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[w],s.z)):(l.up.set(0,u[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[w]));let x=this._cubeSize;hl(n,b*x,w>2?x:0,x,x),p.setRenderTarget(n),_&&p.render(v,l),p.render(e,l)}p.toneMapping=f,p.autoClear=h,e.background=S}_textureToCubeUV(e,t){let r=this._renderer,n=e.mapping===301||e.mapping===302;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=OE()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=UE());let s=n?this._cubemapMaterial:this._equirectMaterial,l=this._lodMeshes[0];l.material=s;let u=s.uniforms;u.envMap.value=e;let d=this._cubeSize;hl(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(l,Xu)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=r}_applyGGXFilter(e,t,r){let n=this._renderer,s=this._pingPongRenderTarget,l=this._ggxMaterial,u=this._lodMeshes[r];u.material=l;let d=l.uniforms,p=r/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(p*p-h*h)*(p*1.25),{_lodMax:v}=this,g=this._sizeLods[r],_=3*g*(r>v-vl?r-v+vl:0),S=4*(this._cubeSize-g);d.envMap.value=e.texture,d.roughness.value=f,d.mipInt.value=v-t,hl(s,_,S,3*g,2*g),n.setRenderTarget(s),n.render(u,Xu),d.envMap.value=s.texture,d.roughness.value=0,d.mipInt.value=v-r,hl(e,_,S,3*g,2*g),n.setRenderTarget(e),n.render(u,Xu)}_blur(e,t,r,n){let s=this._pingPongRenderTarget,l=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,r,l),this._blurPass(s,e,r,r,l)}_blurPass(e,t,r,n,s){let l=this._renderer,u=this._blurMaterial,d=this._lodMeshes[n];d.material=u;let p=u.uniforms;p.envMap.value=e.texture,p.sigma.value=s,p.mipInt.value=this._lodMax-r;let h=this._sizeLods[n];hl(t,3*h*(n>this._lodMax-vl?n-this._lodMax+vl:0),4*(this._cubeSize-h),3*h,2*h),l.setRenderTarget(t),l.render(d,Xu)}};function TI(e){let t=[],r=[],n=e,s=e-vl+1+SI;for(let l=0;l<s;l++){let u=2**n;t.push(u);let d=1/(u-2),p=-d,h=1+d,f=[p,p,h,p,h,h,p,p,h,h,p,h],v=new Float32Array(108),g=new Float32Array(108);for(let S=0;S<6;S++){let w=S%3*2/3-1,b=S>2?0:-1,x=[w,b,0,w+2/3,b,0,w+2/3,b+1,0,w,b,0,w+2/3,b+1,0,w,b+1,0];v.set(x,18*S);for(let A=0;A<6;A++){let k=f[A*2]*2-1,M=f[A*2+1]*2-1;S===0?$s.set(1,M,k):S===1?$s.set(-k,1,-M):S===2?$s.set(-k,M,1):S===3?$s.set(-1,M,-k):S===4?$s.set(-k,-1,M):$s.set(k,M,-1),$s.toArray(g,(S*6+A)*3)}}let _=new to;_.setAttribute("position",new _a(v,3)),_.setAttribute("outputDirection",new _a(g,3)),r.push(new Gn(_,null)),n>vl&&n--}return{lodMeshes:r,sizeLods:t}}function IE(e,t,r){let n=new En(e,t,r);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(e,t,r,n,s){e.viewport.set(t,r,n,s),e.scissor.set(t,r,n,s)}function CI(e,t,r){return new Tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:EI,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:up(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function AI(e,t,r){return new Tn({name:"SphericalGaussianBlur",defines:{SAMPLES:wI,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:up(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function UE(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function OE(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function up(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ST=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1};this.texture=new hT([r,r,r,r,r,r]),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yv(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Sl(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let l=new Gn(n,s),u=t.minFilter;return t.minFilter===1008&&(t.minFilter=Xr),new iI(1,10,this).update(e,l),t.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let s=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,r,n);e.setRenderTarget(s)}};function RI(e){let t=new WeakMap,r=new WeakMap,n=null;function s(g,_=!1){return g==null?null:_?u(g):l(g)}function l(g){if(g&&g.isTexture){let _=g.mapping;if(_===303||_===304)if(t.has(g)){let S=t.get(g).texture;return d(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let w=new ST(S.height);return w.fromEquirectangularTexture(e,g),t.set(g,w),g.addEventListener("dispose",h),d(w.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture){let _=g.mapping,S=_===303||_===304,w=_===301||_===302;if(S||w){let b=r.get(g),x=b===void 0?0:b.texture.pmremVersion;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return n===null&&(n=new DE(e)),b=S?n.fromEquirectangular(g,b):n.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,r.set(g,b),b.texture;if(b!==void 0)return b.texture;{let A=g.image;return S&&A&&A.height>0||w&&A&&p(A)?(n===null&&(n=new DE(e)),b=S?n.fromEquirectangular(g):n.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,r.set(g,b),g.addEventListener("dispose",f),b.texture):null}}}return g}function d(g,_){return _===303?g.mapping=301:_===304&&(g.mapping=302),g}function p(g){let _=0;for(let S=0;S<6;S++)g[S]!==void 0&&_++;return _===6}function h(g){let _=g.target;_.removeEventListener("dispose",h);let S=t.get(_);S!==void 0&&(t.delete(_),S.dispose())}function f(g){let _=g.target;_.removeEventListener("dispose",f);let S=r.get(_);S!==void 0&&(r.delete(_),S.dispose())}function v(){t=new WeakMap,r=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function PI(e){let t={};function r(n){if(t[n]!==void 0)return t[n];let s=e.getExtension(n);return t[n]=s,s}return{has:function(n){return r(n)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(n){let s=r(n);return s===null&&yl("WebGLRenderer: "+n+" extension not supported."),s}}}function LI(e,t,r,n){let s={},l=new WeakMap;function u(v){let g=v.target;g.index!==null&&t.remove(g.index);for(let S in g.attributes)t.remove(g.attributes[S]);g.removeEventListener("dispose",u),delete s[g.id];let _=l.get(g);_&&(t.remove(_),l.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,r.memory.geometries--}function d(v,g){return s[g.id]===!0||(g.addEventListener("dispose",u),s[g.id]=!0,r.memory.geometries++),g}function p(v){let g=v.attributes;for(let _ in g)t.update(g[_],e.ARRAY_BUFFER)}function h(v){let g=[],_=v.index,S=v.attributes.position,w=0;if(S===void 0)return;if(_!==null){let A=_.array;w=_.version;for(let k=0,M=A.length;k<M;k+=3){let P=A[k+0],L=A[k+1],O=A[k+2];g.push(P,L,L,O,O,P)}}else{let A=S.array;w=S.version;for(let k=0,M=A.length/3-1;k<M;k+=3){let P=k+0,L=k+1,O=k+2;g.push(P,L,L,O,O,P)}}let b=new(S.count>=65535?lT:oT)(g,1);b.version=w;let x=l.get(v);x&&t.remove(x),l.set(v,b)}function f(v){let g=l.get(v);if(g){let _=v.index;_!==null&&g.version<_.version&&h(v)}else h(v);return l.get(v)}return{get:d,update:p,getWireframeAttribute:f}}function NI(e,t,r){let n;function s(v){n=v}let l,u;function d(v){l=v.type,u=v.bytesPerElement}function p(v,g){e.drawElements(n,g,l,v*u),r.update(g,n,1)}function h(v,g,_){_!==0&&(e.drawElementsInstanced(n,g,l,v*u,_),r.update(g,n,_))}function f(v,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,l,v,0,_);let S=0;for(let w=0;w<_;w++)S+=g[w];r.update(S,n,1)}this.setMode=s,this.setIndex=d,this.render=p,this.renderInstances=h,this.renderMultiDraw=f}function kI(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function n(l,u,d){switch(r.calls++,u){case e.TRIANGLES:r.triangles+=l/3*d;break;case e.LINES:r.lines+=l/2*d;break;case e.LINE_STRIP:r.lines+=d*(l-1);break;case e.LINE_LOOP:r.lines+=d*l;break;case e.POINTS:r.points+=d*l;break;default:Et("WebGLInfo: Unknown draw mode:",u);break}}function s(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:s,update:n}}function DI(e,t,r){let n=new WeakMap,s=new Mr;function l(u,d,p){let h=u.morphTargetInfluences,f=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=f===void 0?0:f.length,g=n.get(d);if(g===void 0||g.count!==v){let C=function(){O.dispose(),n.delete(d),d.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let _=d.morphAttributes.position!==void 0,S=d.morphAttributes.normal!==void 0,w=d.morphAttributes.color!==void 0,b=d.morphAttributes.position||[],x=d.morphAttributes.normal||[],A=d.morphAttributes.color||[],k=0;_===!0&&(k=1),S===!0&&(k=2),w===!0&&(k=3);let M=d.attributes.position.count*k,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*P*4*v),O=new iT(L,M,P,v);O.type=sp,O.needsUpdate=!0;let E=k*4;for(let z=0;z<v;z++){let H=b[z],$=x[z],ne=A[z],X=M*P*4*z;for(let Y=0;Y<H.count;Y++){let V=Y*E;_===!0&&(s.fromBufferAttribute(H,Y),L[X+V+0]=s.x,L[X+V+1]=s.y,L[X+V+2]=s.z,L[X+V+3]=0),S===!0&&(s.fromBufferAttribute($,Y),L[X+V+4]=s.x,L[X+V+5]=s.y,L[X+V+6]=s.z,L[X+V+7]=0),w===!0&&(s.fromBufferAttribute(ne,Y),L[X+V+8]=s.x,L[X+V+9]=s.y,L[X+V+10]=s.z,L[X+V+11]=ne.itemSize===4?s.w:1)}}g={count:v,texture:O,size:new Lt(M,P)},n.set(d,g),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",u.morphTexture,r);else{let _=0;for(let w=0;w<h.length;w++)_+=h[w];let S=d.morphTargetsRelative?1:1-_;p.getUniforms().setValue(e,"morphTargetBaseInfluence",S),p.getUniforms().setValue(e,"morphTargetInfluences",h)}p.getUniforms().setValue(e,"morphTargetsTexture",g.texture,r),p.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:l}}function II(e,t,r,n,s){let l=new WeakMap;function u(h){let f=s.render.frame,v=h.geometry,g=t.get(h,v);if(l.get(g)!==f&&(t.update(g),l.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",p)===!1&&h.addEventListener("dispose",p),l.get(h)!==f&&(r.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&r.update(h.instanceColor,e.ARRAY_BUFFER),l.set(h,f))),h.isSkinnedMesh){let _=h.skeleton;l.get(_)!==f&&(_.update(),l.set(_,f))}return g}function d(){l=new WeakMap}function p(h){let f=h.target;f.removeEventListener("dispose",p),n.releaseStatesOfObject(f),r.remove(f.instanceMatrix),f.instanceColor!==null&&r.remove(f.instanceColor)}return{update:u,dispose:d}}var UI={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function OI(e,t,r,n,s,l){let u=new En(t,r,{type:e,depthBuffer:s,stencilBuffer:l,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),d=null,p=null,h=new to;h.setAttribute("position",new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Sa([0,2,0,0,2,0],2));let f=new B4({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Gn(h,f),g=new bv(-1,1,1,-1,0,1),_=null,S=null,w=!1,b,x=null,A=[],k=!1;this.setSize=function(M,P){u.setSize(M,P),d!==null&&d.setSize(M,P),p!==null&&p.setSize(M,P);for(let L=0;L<A.length;L++){let O=A[L];O.setSize&&O.setSize(M,P)}},this.setEffects=function(M){A=M,k=A.length>0&&A[0].isRenderPass===!0;let P=u.width,L=u.height;A.length>0&&d===null&&(d=new En(P,L,{type:ls,depthBuffer:!1,stencilBuffer:!1}),p=new En(P,L,{type:ls,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<A.length;O++){let E=A[O];E.setSize&&E.setSize(P,L)}},this.begin=function(M,P){if(w||M.toneMapping===0&&A.length===0)return!1;if(x=P,P!==null){let L=P.width,O=P.height;(u.width!==L||u.height!==O)&&this.setSize(L,O)}return k===!1&&M.setRenderTarget(u),b=M.toneMapping,M.toneMapping=0,!0},this.hasRenderPass=function(){return k},this.end=function(M,P){M.toneMapping=b,w=!0;let L=u,O=d;for(let E=0;E<A.length;E++){let C=A[E];C.enabled!==!1&&(C.render(M,O,L,P),C.needsSwap!==!1&&(L=O,O=O===d?p:d))}if(_!==M.outputColorSpace||S!==M.toneMapping){_=M.outputColorSpace,S=M.toneMapping,f.defines={},jt.getTransfer(_)==="srgb"&&(f.defines.SRGB_TRANSFER="");let E=UI[S];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(x),M.render(v,g),x=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),h.dispose(),f.dispose()}}var wT=new mi,sv=new sc(1,1),ET=new iT,MT=new m4,TT=new hT,FE=[],zE=[],BE=new Float32Array(16),VE=new Float32Array(9),HE=new Float32Array(4);function wl(e,t,r){let n=e[0];if(n<=0||n>0)return e;let s=t*r,l=FE[s];if(l===void 0&&(l=new Float32Array(s),FE[s]=l),t!==0){n.toArray(l,0);for(let u=1,d=0;u!==t;++u)d+=r,e[u].toArray(l,d)}return l}function Vr(e,t){if(e.length!==t.length)return!1;for(let r=0,n=e.length;r<n;r++)if(e[r]!==t[r])return!1;return!0}function Hr(e,t){for(let r=0,n=t.length;r<n;r++)e[r]=t[r]}function cp(e,t){let r=zE[t];r===void 0&&(r=new Int32Array(t),zE[t]=r);for(let n=0;n!==t;++n)r[n]=e.allocateTextureUnit();return r}function FI(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function zI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Vr(r,t))return;e.uniform2fv(this.addr,t),Hr(r,t)}}function BI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(Vr(r,t))return;e.uniform3fv(this.addr,t),Hr(r,t)}}function VI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Vr(r,t))return;e.uniform4fv(this.addr,t),Hr(r,t)}}function HI(e,t){let r=this.cache,n=t.elements;if(n===void 0){if(Vr(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),Hr(r,t)}else{if(Vr(r,n))return;HE.set(n),e.uniformMatrix2fv(this.addr,!1,HE),Hr(r,n)}}function jI(e,t){let r=this.cache,n=t.elements;if(n===void 0){if(Vr(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),Hr(r,t)}else{if(Vr(r,n))return;VE.set(n),e.uniformMatrix3fv(this.addr,!1,VE),Hr(r,n)}}function GI(e,t){let r=this.cache,n=t.elements;if(n===void 0){if(Vr(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),Hr(r,t)}else{if(Vr(r,n))return;BE.set(n),e.uniformMatrix4fv(this.addr,!1,BE),Hr(r,n)}}function WI(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function XI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Vr(r,t))return;e.uniform2iv(this.addr,t),Hr(r,t)}}function $I(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Vr(r,t))return;e.uniform3iv(this.addr,t),Hr(r,t)}}function qI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Vr(r,t))return;e.uniform4iv(this.addr,t),Hr(r,t)}}function YI(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function KI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(Vr(r,t))return;e.uniform2uiv(this.addr,t),Hr(r,t)}}function ZI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(Vr(r,t))return;e.uniform3uiv(this.addr,t),Hr(r,t)}}function JI(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(Vr(r,t))return;e.uniform4uiv(this.addr,t),Hr(r,t)}}function QI(e,t,r){let n=this.cache,s=r.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s);let l;this.type===e.SAMPLER_2D_SHADOW?(sv.compareFunction=r.isReversedDepthBuffer()?518:515,l=sv):l=wT,r.setTexture2D(t||l,s)}function eU(e,t,r){let n=this.cache,s=r.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),r.setTexture3D(t||MT,s)}function tU(e,t,r){let n=this.cache,s=r.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),r.setTextureCube(t||TT,s)}function rU(e,t,r){let n=this.cache,s=r.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),r.setTexture2DArray(t||ET,s)}function iU(e){switch(e){case 5126:return FI;case 35664:return zI;case 35665:return BI;case 35666:return VI;case 35674:return HI;case 35675:return jI;case 35676:return GI;case 5124:case 35670:return WI;case 35667:case 35671:return XI;case 35668:case 35672:return $I;case 35669:case 35673:return qI;case 5125:return YI;case 36294:return KI;case 36295:return ZI;case 36296:return JI;case 35678:case 36198:case 36298:case 36306:case 35682:return QI;case 35679:case 36299:case 36307:return eU;case 35680:case 36300:case 36308:case 36293:return tU;case 36289:case 36303:case 36311:case 36292:return rU}}function nU(e,t){e.uniform1fv(this.addr,t)}function aU(e,t){let r=wl(t,this.size,2);e.uniform2fv(this.addr,r)}function sU(e,t){let r=wl(t,this.size,3);e.uniform3fv(this.addr,r)}function oU(e,t){let r=wl(t,this.size,4);e.uniform4fv(this.addr,r)}function lU(e,t){let r=wl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function uU(e,t){let r=wl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function cU(e,t){let r=wl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function dU(e,t){e.uniform1iv(this.addr,t)}function hU(e,t){e.uniform2iv(this.addr,t)}function pU(e,t){e.uniform3iv(this.addr,t)}function fU(e,t){e.uniform4iv(this.addr,t)}function mU(e,t){e.uniform1uiv(this.addr,t)}function gU(e,t){e.uniform2uiv(this.addr,t)}function vU(e,t){e.uniform3uiv(this.addr,t)}function yU(e,t){e.uniform4uiv(this.addr,t)}function xU(e,t,r){let n=this.cache,s=t.length,l=cp(r,s);Vr(n,l)||(e.uniform1iv(this.addr,l),Hr(n,l));let u;u=this.type===e.SAMPLER_2D_SHADOW?sv:wT;for(let d=0;d!==s;++d)r.setTexture2D(t[d]||u,l[d])}function bU(e,t,r){let n=this.cache,s=t.length,l=cp(r,s);Vr(n,l)||(e.uniform1iv(this.addr,l),Hr(n,l));for(let u=0;u!==s;++u)r.setTexture3D(t[u]||MT,l[u])}function _U(e,t,r){let n=this.cache,s=t.length,l=cp(r,s);Vr(n,l)||(e.uniform1iv(this.addr,l),Hr(n,l));for(let u=0;u!==s;++u)r.setTextureCube(t[u]||TT,l[u])}function SU(e,t,r){let n=this.cache,s=t.length,l=cp(r,s);Vr(n,l)||(e.uniform1iv(this.addr,l),Hr(n,l));for(let u=0;u!==s;++u)r.setTexture2DArray(t[u]||ET,l[u])}function wU(e){switch(e){case 5126:return nU;case 35664:return aU;case 35665:return sU;case 35666:return oU;case 35674:return lU;case 35675:return uU;case 35676:return cU;case 5124:case 35670:return dU;case 35667:case 35671:return hU;case 35668:case 35672:return pU;case 35669:case 35673:return fU;case 5125:return mU;case 36294:return gU;case 36295:return vU;case 36296:return yU;case 35678:case 36198:case 36298:case 36306:case 35682:return xU;case 35679:case 36299:case 36307:return bU;case 35680:case 36300:case 36308:case 36293:return _U;case 36289:case 36303:case 36311:case 36292:return SU}}var EU=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=iU(t.type)}},MU=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wU(t.type)}},TU=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let s=0,l=n.length;s!==l;++s){let u=n[s];u.setValue(e,t[u.id],r)}}},H0=/(\w+)(\])?(\[|\.)?/g;function jE(e,t){e.seq.push(t),e.map[t.id]=t}function CU(e,t,r){let n=e.name,s=n.length;for(H0.lastIndex=0;;){let l=H0.exec(n),u=H0.lastIndex,d=l[1],p=l[2]==="]",h=l[3];if(p&&(d|=0),h===void 0||h==="["&&u+2===s){jE(r,h===void 0?new EU(d,e,t):new MU(d,e,t));break}else{let f=r.map[d];f===void 0&&(f=new TU(d),jE(r,f)),r=f}}}var Gh=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){let u=e.getActiveUniform(t,l);CU(u,e.getUniformLocation(t,u.name),this)}let n=[],s=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(l):s.push(l);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,r,n){let s=this.map[t];s!==void 0&&s.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let s=0,l=t.length;s!==l;++s){let u=t[s],d=r[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,s=e.length;n!==s;++n){let l=e[n];l.id in t&&r.push(l)}return r}};function GE(e,t,r){let n=e.createShader(t);return e.shaderSource(n,r),e.compileShader(n),n}var AU=37297,RU=0;function PU(e,t){let r=e.split(`
`),n=[],s=Math.max(t-6,0),l=Math.min(t+6,r.length);for(let u=s;u<l;u++){let d=u+1;n.push(`${d===t?">":" "} ${d}: ${r[u]}`)}return n.join(`
`)}var WE=new At;function LU(e){jt._getMatrix(WE,jt.workingColorSpace,e);let t=`mat3( ${WE.elements.map(r=>r.toFixed(4))} )`;switch(jt.getTransfer(e)){case Zh:return[t,"LinearTransferOETF"];case Jh:return[t,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function XE(e,t,r){let n=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let l=/ERROR: 0:(\d+)/.exec(s);if(l){let u=parseInt(l[1]);return r.toUpperCase()+`

`+s+`

`+PU(e.getShaderSource(t),u)}else return s}function NU(e,t){let r=LU(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}var kU={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function DU(e,t){let r=kU[t];return r===void 0?(yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Uh=new be;function IU(){return jt.getLuminanceCoefficients(Uh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Uh.x.toFixed(4)}, ${Uh.y.toFixed(4)}, ${Uh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UU(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qu).join(`
`)}function OU(e){let t=[];for(let r in e){let n=e[r];n!==!1&&t.push("#define "+r+" "+n)}return t.join(`
`)}function FU(e,t){let r={},n=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let l=e.getActiveAttrib(t,s),u=l.name,d=1;l.type===e.FLOAT_MAT2&&(d=2),l.type===e.FLOAT_MAT3&&(d=3),l.type===e.FLOAT_MAT4&&(d=4),r[u]={type:l.type,location:e.getAttribLocation(t,u),locationSize:d}}return r}function Qu(e){return e!==""}function $E(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qE(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zU=/^[ \t]*#include +<([\w\d./]+)>/gm;function ov(e){return e.replace(zU,VU)}var BU=new Map;function VU(e,t){let r=kt[t];if(r===void 0){let n=BU.get(t);if(n!==void 0)r=kt[n],yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ov(r)}var HU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function YE(e){return e.replace(HU,jU)}function jU(e,t,r,n){let s="";for(let l=parseInt(t);l<parseInt(r);l++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return s}function KE(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var GU={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function WU(e){return GU[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XU={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function $U(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":XU[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var qU={302:"ENVMAP_MODE_REFRACTION"};function YU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":qU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KU={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function ZU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":KU[e.combine]||"ENVMAP_BLENDING_NONE"}function JU(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(2**r,112)),texelHeight:n,maxMip:r}}function QU(e,t,r,n){let s=e.getContext(),l=r.defines,u=r.vertexShader,d=r.fragmentShader,p=WU(r),h=$U(r),f=YU(r),v=ZU(r),g=JU(r),_=UU(r),S=OU(l),w=s.createProgram(),b,x,A=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(b=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S].filter(Qu).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S].filter(Qu).join(`
`),x.length>0&&(x+=`
`)):(b=[KE(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+f:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+p:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qu).join(`
`),x=[KE(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,S,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+f:"",r.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+p:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping===0?"":"#define TONE_MAPPING",r.toneMapping===0?"":kt.tonemapping_pars_fragment,r.toneMapping===0?"":DU("toneMapping",r.toneMapping),r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,NU("linearToOutputTexel",r.outputColorSpace),IU(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(Qu).join(`
`)),u=ov(u),u=$E(u,r),u=qE(u,r),d=ov(d),d=$E(d,r),d=qE(d,r),u=YE(u),d=YE(d),r.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,b=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",r.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let k=A+b+u,M=A+x+d,P=GE(s,s.VERTEX_SHADER,k),L=GE(s,s.FRAGMENT_SHADER,M);s.attachShader(w,P),s.attachShader(w,L),r.index0AttributeName===void 0?r.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"):s.bindAttribLocation(w,0,r.index0AttributeName),s.linkProgram(w);function O(H){if(e.debug.checkShaderErrors){let $=s.getProgramInfoLog(w)||"",ne=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(L)||"",Y=$.trim(),V=ne.trim(),D=X.trim(),j=!0,G=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,w,P,L);else{let W=XE(s,P,"vertex"),le=XE(s,L,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Y+`
`+W+`
`+le)}else Y===""?(V===""||D==="")&&(G=!1):yt("WebGLProgram: Program Info Log:",Y);G&&(H.diagnostics={runnable:j,programLog:Y,vertexShader:{log:V,prefix:b},fragmentShader:{log:D,prefix:x}})}s.deleteShader(P),s.deleteShader(L),E=new Gh(s,w),C=FU(s,w)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let z=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(w,AU)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=RU++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=P,this.fragmentShader=L,this}var eO=0,tO=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(r)===!1&&(n.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new rO(e),t.set(e,r)),r}},rO=class{constructor(e){this.id=eO++,this.code=e,this.usedTimes=0}};function iO(e){return e===1030||e===37490||e===36285}function nO(e,t,r,n,s,l){let u=new aT,d=new tO,p=new Set,h=[],f=new Map,v=n.logarithmicDepthBuffer,g=n.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(E){return p.add(E),E===0?"uv":`uv${E}`}function w(E,C,z,H,$,ne){let X=H.fog,Y=$.geometry,V=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,D=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,j=t.get(E.envMap||V,D),G=j&&j.mapping===306?j.image.height:null,W=_[E.type];E.precision!==null&&(g=n.getMaxPrecision(E.precision),g!==E.precision&&yt("WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead."));let le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,B=le===void 0?0:le.length,te=0;Y.morphAttributes.position!==void 0&&(te=1),Y.morphAttributes.normal!==void 0&&(te=2),Y.morphAttributes.color!==void 0&&(te=3);let me,pe,K,oe;if(W){let Tt=Hn[W];me=Tt.vertexShader,pe=Tt.fragmentShader}else{me=E.vertexShader,pe=E.fragmentShader;let Tt=d.getVertexShaderStage(E),bt=d.getFragmentShaderStage(E);d.update(E,Tt,bt),K=Tt.id,oe=bt.id}let he=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),Ie=$.isInstancedMesh===!0,xe=$.isBatchedMesh===!0,Ue=!!E.map,He=!!E.matcap,Ge=!!j,pt=!!E.aoMap,mt=!!E.lightMap,ct=!!E.bumpMap&&E.wireframe===!1,Je=!!E.normalMap,Mt=!!E.displacementMap,Rt=!!E.emissiveMap,st=!!E.metalnessMap,q=!!E.roughnessMap,Nt=E.anisotropy>0,xt=E.clearcoat>0,ft=E.dispersion>0,U=E.retroreflectivity>0,R=E.iridescence>0,Z=E.sheen>0,ae=E.transmission>0,_e=Nt&&!!E.anisotropyMap,Le=xt&&!!E.clearcoatMap,Be=xt&&!!E.clearcoatNormalMap,Q=xt&&!!E.clearcoatRoughnessMap,Fe=R&&!!E.iridescenceMap,Oe=R&&!!E.iridescenceThicknessMap,Ne=Z&&!!E.sheenColorMap,Ee=Z&&!!E.sheenRoughnessMap,$e=!!E.specularMap,Ze=!!E.specularColorMap,ot=!!E.specularIntensityMap,_t=ae&&!!E.transmissionMap,ee=ae&&!!E.thicknessMap,we=!!E.gradientMap,Pe=!!E.alphaMap,Ve=E.alphaTest>0,We=!!E.alphaHash,ze=!!E.extensions,Me=0;E.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Xe={shaderID:W,shaderType:E.type,shaderName:E.name,vertexShader:me,fragmentShader:pe,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:oe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:xe,batchingColor:xe&&$._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&$.instanceColor!==null,instancingMorph:Ie&&$.morphTexture!==null,outputColorSpace:he===null?e.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ue,matcap:He,envMap:Ge,envMapMode:Ge&&j.mapping,envMapCubeUVHeight:G,aoMap:pt,lightMap:mt,bumpMap:ct,normalMap:Je,displacementMap:Mt,emissiveMap:Rt,normalMapObjectSpace:Je&&E.normalMapType===1,normalMapTangentSpace:Je&&E.normalMapType===0,packedNormalMap:Je&&E.normalMapType===0&&iO(E.normalMap.format),metalnessMap:st,roughnessMap:q,anisotropy:Nt,anisotropyMap:_e,clearcoat:xt,clearcoatMap:Le,clearcoatNormalMap:Be,clearcoatRoughnessMap:Q,dispersion:ft,retroreflection:U,iridescence:R,iridescenceMap:Fe,iridescenceThicknessMap:Oe,sheen:Z,sheenColorMap:Ne,sheenRoughnessMap:Ee,specularMap:$e,specularColorMap:Ze,specularIntensityMap:ot,transmission:ae,transmissionMap:_t,thicknessMap:ee,gradientMap:we,opaque:E.transparent===!1&&E.blending===1&&E.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ve,alphaHash:We,combine:E.combine,mapUv:Ue&&S(E.map.channel),aoMapUv:pt&&S(E.aoMap.channel),lightMapUv:mt&&S(E.lightMap.channel),bumpMapUv:ct&&S(E.bumpMap.channel),normalMapUv:Je&&S(E.normalMap.channel),displacementMapUv:Mt&&S(E.displacementMap.channel),emissiveMapUv:Rt&&S(E.emissiveMap.channel),metalnessMapUv:st&&S(E.metalnessMap.channel),roughnessMapUv:q&&S(E.roughnessMap.channel),anisotropyMapUv:_e&&S(E.anisotropyMap.channel),clearcoatMapUv:Le&&S(E.clearcoatMap.channel),clearcoatNormalMapUv:Be&&S(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&S(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&S(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&S(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&S(E.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&S(E.sheenRoughnessMap.channel),specularMapUv:$e&&S(E.specularMap.channel),specularColorMapUv:Ze&&S(E.specularColorMap.channel),specularIntensityMapUv:ot&&S(E.specularIntensityMap.channel),transmissionMapUv:_t&&S(E.transmissionMap.channel),thicknessMapUv:ee&&S(E.thicknessMap.channel),alphaMapUv:Pe&&S(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Je||Nt),vertexNormals:!!Y.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!Y.attributes.uv&&(Ue||Pe),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||Y.attributes.normal===void 0&&Je===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Te,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:te,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:ne.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ue&&E.map.isVideoTexture===!0&&jt.getTransfer(E.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Rt&&E.emissiveMap.isVideoTexture===!0&&jt.getTransfer(E.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===2,flipSided:E.side===1,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ze&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&E.extensions.multiDraw===!0||xe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xe.vertexUv1s=p.has(1),Xe.vertexUv2s=p.has(2),Xe.vertexUv3s=p.has(3),p.clear(),Xe}function b(E){let C=[];if(E.shaderID?C.push(E.shaderID):(C.push(E.customVertexShaderID),C.push(E.customFragmentShaderID)),E.defines!==void 0)for(let z in E.defines)C.push(z),C.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(x(C,E),A(C,E),C.push(e.outputColorSpace)),C.push(E.customProgramCacheKey),C.join()}function x(E,C){E.push(C.precision),E.push(C.outputColorSpace),E.push(C.envMapMode),E.push(C.envMapCubeUVHeight),E.push(C.mapUv),E.push(C.alphaMapUv),E.push(C.lightMapUv),E.push(C.aoMapUv),E.push(C.bumpMapUv),E.push(C.normalMapUv),E.push(C.displacementMapUv),E.push(C.emissiveMapUv),E.push(C.metalnessMapUv),E.push(C.roughnessMapUv),E.push(C.anisotropyMapUv),E.push(C.clearcoatMapUv),E.push(C.clearcoatNormalMapUv),E.push(C.clearcoatRoughnessMapUv),E.push(C.iridescenceMapUv),E.push(C.iridescenceThicknessMapUv),E.push(C.sheenColorMapUv),E.push(C.sheenRoughnessMapUv),E.push(C.specularMapUv),E.push(C.specularColorMapUv),E.push(C.specularIntensityMapUv),E.push(C.transmissionMapUv),E.push(C.thicknessMapUv),E.push(C.combine),E.push(C.fogExp2),E.push(C.sizeAttenuation),E.push(C.morphTargetsCount),E.push(C.morphAttributeCount),E.push(C.numSunLights),E.push(C.numDirLights),E.push(C.numPointLights),E.push(C.numSpotLights),E.push(C.numSpotLightMaps),E.push(C.numHemiLights),E.push(C.numRectAreaLights),E.push(C.numSunLightShadows),E.push(C.numDirLightShadows),E.push(C.numPointLightShadows),E.push(C.numSpotLightShadows),E.push(C.numSpotLightShadowsWithMaps),E.push(C.numLightProbes),E.push(C.shadowMapType),E.push(C.toneMapping),E.push(C.numClippingPlanes),E.push(C.numClipIntersection),E.push(C.depthPacking)}function A(E,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function k(E){let C=_[E.type],z;if(C){let H=Hn[C];z=O4.clone(H.uniforms)}else z=E.uniforms;return z}function M(E,C){let z=f.get(C);return z===void 0?(z=new QU(e,C,E,s),h.push(z),f.set(C,z)):++z.usedTimes,z}function P(E){if(--E.usedTimes===0){let C=h.indexOf(E);h[C]=h[h.length-1],h.pop(),f.delete(E.cacheKey),E.destroy()}}function L(E){d.remove(E)}function O(){d.dispose()}return{getParameters:w,getProgramCacheKey:b,getUniforms:k,acquireProgram:M,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:O}}function aO(){let e=new WeakMap;function t(u){return e.has(u)}function r(u){let d=e.get(u);return d===void 0&&(d={},e.set(u,d)),d}function n(u){e.delete(u)}function s(u,d,p){e.get(u)[d]=p}function l(){e=new WeakMap}return{has:t,get:r,remove:n,update:s,dispose:l}}function sO(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ZE(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function JE(){let e=[],t=0,r=[],n=[],s=[];function l(){t=0,r.length=0,n.length=0,s.length=0}function u(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function d(g,_,S,w,b,x){let A=e[t];return A===void 0?(A={id:g.id,object:g,geometry:_,material:S,materialVariant:u(g),groupOrder:w,renderOrder:g.renderOrder,z:b,group:x},e[t]=A):(A.id=g.id,A.object=g,A.geometry=_,A.material=S,A.materialVariant=u(g),A.groupOrder=w,A.renderOrder=g.renderOrder,A.z=b,A.group=x),t++,A}function p(g,_,S,w,b,x,A){A.reversedDepth===!0&&(b=-b);let k=d(g,_,S,w,b,x);S.transmission>0?n.push(k):S.transparent===!0?s.push(k):r.push(k)}function h(g,_,S,w,b,x){let A=d(g,_,S,w,b,x);S.transmission>0?n.unshift(A):S.transparent===!0?s.unshift(A):r.unshift(A)}function f(g,_){r.length>1&&r.sort(g||sO),n.length>1&&n.sort(_||ZE),s.length>1&&s.sort(_||ZE)}function v(){for(let g=t,_=e.length;g<_;g++){let S=e[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:r,transmissive:n,transparent:s,init:l,push:p,unshift:h,finish:v,sort:f}}function oO(){let e=new WeakMap;function t(n,s){let l=e.get(n),u;return l===void 0?(u=new JE,e.set(n,[u])):s>=l.length?(u=new JE,l.push(u)):u=l[s],u}function r(){e=new WeakMap}return{get:t,dispose:r}}function lO(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new be,color:new Zt};break;case"SpotLight":r={position:new be,direction:new be,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new be,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":r={direction:new be,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":r={color:new Zt,position:new be,halfWidth:new be,halfHeight:new be};break}return e[t.id]=r,r}}}function uO(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var cO=0;function dO(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hO(e){let t=new lO,r=uO(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new be);let s=new be,l=new $r,u=new $r;function d(h){let f=0,v=0,g=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let _=0,S=0,w=0,b=0,x=0,A=0,k=0,M=0,P=0,L=0,O=0,E=0,C=0,z=0;h.sort(dO);for(let $=0,ne=h.length;$<ne;$++){let X=h[$],Y=X.color,V=X.intensity,D=X.distance,j=null;if(X.shadow&&X.shadow.map&&(j=X.shadow.map.texture.format===1030?X.shadow.map.texture:X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)f+=Y.r*V,v+=Y.g*V,g+=Y.b*V;else if(X.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(X.sh.coefficients[G],V);z++}else if(X.isSunLight){let G=t.get(X);if(G.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let W=X.shadow,le=r.get(X);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[S]=le,n.sunShadowMap[S]=j;let B=W.getViewportCount();for(let te=0;te<B;te++)n.sunShadowMatrix[w+te]=W.getMatrix(te),n.sunShadowCascade[w+te]=W._cascadeData[te];w+=B,S++}n.sun[_]=G,_++}else if(X.isDirectionalLight){let G=t.get(X);if(G.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let W=X.shadow,le=r.get(X);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize=W.mapSize,n.directionalShadow[b]=le,n.directionalShadowMap[b]=j,n.directionalShadowMatrix[b]=X.shadow.matrix,P++}n.directional[b]=G,b++}else if(X.isSpotLight){let G=t.get(X);G.position.setFromMatrixPosition(X.matrixWorld),G.color.copy(Y).multiplyScalar(V),G.distance=D,G.coneCos=Math.cos(X.angle),G.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),G.decay=X.decay,n.spot[A]=G;let W=X.shadow;if(X.map&&(n.spotLightMap[E]=X.map,E++,W.updateMatrices(X),X.castShadow&&C++),n.spotLightMatrix[A]=W.matrix,X.castShadow){let le=r.get(X);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize=W.mapSize,n.spotShadow[A]=le,n.spotShadowMap[A]=j,O++}A++}else if(X.isRectAreaLight){let G=t.get(X);G.color.copy(Y).multiplyScalar(V),G.halfWidth.set(X.width*.5,0,0),G.halfHeight.set(0,X.height*.5,0),n.rectArea[k]=G,k++}else if(X.isPointLight){let G=t.get(X);if(G.color.copy(X.color).multiplyScalar(X.intensity),G.distance=X.distance,G.decay=X.decay,X.castShadow){let W=X.shadow,le=r.get(X);le.shadowIntensity=W.intensity,le.shadowBias=W.bias,le.shadowNormalBias=W.normalBias,le.shadowRadius=W.radius,le.shadowMapSize=W.mapSize,le.shadowCameraNear=W.camera.near,le.shadowCameraFar=W.camera.far,n.pointShadow[x]=le,n.pointShadowMap[x]=j,n.pointShadowMatrix[x]=X.shadow.matrix,L++}n.point[x]=G,x++}else if(X.isHemisphereLight){let G=t.get(X);G.skyColor.copy(X.color).multiplyScalar(V),G.groundColor.copy(X.groundColor).multiplyScalar(V),n.hemi[M]=G,M++}}k>0&&(e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=g;let H=n.hash;(H.sunLength!==_||H.directionalLength!==b||H.pointLength!==x||H.spotLength!==A||H.rectAreaLength!==k||H.hemiLength!==M||H.numSunShadows!==S||H.numDirectionalShadows!==P||H.numPointShadows!==L||H.numSpotShadows!==O||H.numSpotMaps!==E||H.numLightProbes!==z)&&(n.sun.length=_,n.directional.length=b,n.spot.length=A,n.rectArea.length=k,n.point.length=x,n.hemi.length=M,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=O,n.spotShadowMap.length=O,n.spotLightMatrix.length=O+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=z,H.sunLength=_,H.directionalLength=b,H.pointLength=x,H.spotLength=A,H.rectAreaLength=k,H.hemiLength=M,H.numSunShadows=S,H.numDirectionalShadows=P,H.numPointShadows=L,H.numSpotShadows=O,H.numSpotMaps=E,H.numLightProbes=z,n.version=cO++)}function p(h,f){let v=0,g=0,_=0,S=0,w=0,b=0,x=f.matrixWorldInverse;for(let A=0,k=h.length;A<k;A++){let M=h[A];if(M.isSunLight){let P=n.sun[v];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(x),v++}else if(M.isDirectionalLight){let P=n.directional[g];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),g++}else if(M.isSpotLight){let P=n.spot[S];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),S++}else if(M.isRectAreaLight){let P=n.rectArea[w];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(x),u.identity(),l.copy(M.matrixWorld),l.premultiply(x),u.extractRotation(l),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(u),P.halfHeight.applyMatrix4(u),w++}else if(M.isPointLight){let P=n.point[_];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(x),_++}else if(M.isHemisphereLight){let P=n.hemi[b];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(x),b++}}}return{setup:d,setupView:p,state:n}}function QE(e){let t=new hO(e),r=[],n=[],s=[];function l(g){v.camera=g,r.length=0,n.length=0,s.length=0}function u(g){r.push(g)}function d(g){n.push(g)}function p(g){s.push(g)}function h(){t.setup(r)}function f(g){t.setupView(r,g)}let v={lightsArray:r,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:h,setupLightsView:f,pushLight:u,pushShadow:d,pushLightProbeGrid:p}}function pO(e){let t=new WeakMap;function r(s,l=0){let u=t.get(s),d;return u===void 0?(d=new QE(e),t.set(s,[d])):l>=u.length?(d=new QE(e),u.push(d)):d=u[l],d}function n(){t=new WeakMap}return{get:r,dispose:n}}var fO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mO=`uniform sampler2D shadow_pass;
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
}`,gO=[new be(1,0,0),new be(-1,0,0),new be(0,1,0),new be(0,-1,0),new be(0,0,1),new be(0,0,-1)],vO=[new be(0,-1,0),new be(0,-1,0),new be(0,0,1),new be(0,0,-1),new be(0,-1,0),new be(0,-1,0)],eM=new $r,$u=new be,j0=new be;function yO(e,t,r){let n=new dT,s=new Lt,l=new Lt,u=new Mr,d=new V4,p=new H4,h={},f=r.maxTextureSize,v={0:1,1:0,2:2},g=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:fO,fragmentShader:mO}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let S=new to;S.setAttribute("position",new _a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Gn(S,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(L,O,E){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||L.length===0)return;this.type===2&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let C=e.getRenderTarget(),z=e.getActiveCubeFace(),H=e.getActiveMipmapLevel(),$=e.state;$.setBlending(0),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let ne=x!==this.type;ne&&O.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Y=>Y.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Y=L.length;X<Y;X++){let V=L[X],D=V.shadow;if(D===void 0){yt("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let j=D.getFrameExtents();s.multiply(j),l.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(l.x=Math.floor(f/j.x),s.x=l.x*j.x,D.mapSize.x=l.x),s.y>f&&(l.y=Math.floor(f/j.y),s.y=l.y*j.y,D.mapSize.y=l.y));let G=e.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||ne===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===3){if(V.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new En(s.x,s.y,{format:Yh,type:ls,minFilter:Xr,magFilter:Xr,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new sc(s.x,s.y,sp),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=ic,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fi,D.map.depthTexture.magFilter=fi}else V.isPointLight?(D.map=new ST(s.x),D.map.depthTexture=new I4(s.x,Zs)):(D.map=new En(s.x,s.y),D.map.depthTexture=new sc(s.x,s.y,Zs)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=ic,this.type===1?(D.map.depthTexture.compareFunction=G?518:515,D.map.depthTexture.minFilter=Xr,D.map.depthTexture.magFilter=Xr):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fi,D.map.depthTexture.magFilter=fi);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let W=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();V.isPointLight!==!0&&D.updateMatrices(V,E);for(let le=0;le<W;le++){let B=D.getCamera(le);if(V.isPointLight){let te=D.camera,me=D.matrix,pe=V.distance||te.far;pe!==te.far&&(te.far=pe,te.updateProjectionMatrix()),$u.setFromMatrixPosition(V.matrixWorld),te.position.copy($u),j0.copy(te.position),j0.add(gO[le]),te.up.copy(vO[le]),te.lookAt(j0),te.updateMatrixWorld(),me.makeTranslation(-$u.x,-$u.y,-$u.z),eM.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),D._frustum.setFromProjectionMatrix(eM,te.coordinateSystem,te.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)e.setRenderTarget(D.map,le),e.clear();else{le===0&&(e.setRenderTarget(D.map),e.clear());let te=D.getViewport(le);u.set(l.x*te.x,l.y*te.y,l.x*te.z,l.y*te.w),$.viewport(u)}n=D.getFrustum(le),M(O,E,B,V,this.type)}D.isPointLightShadow!==!0&&this.type===3&&A(D,E),D.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(C,z,H)};function A(L,O){let E=t.update(w);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,_.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),L.mapPass===null?L.mapPass=new En(s.x,s.y,{format:Yh,type:ls}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,e.setRenderTarget(L.mapPass),e.clear(),e.renderBufferDirect(O,null,E,g,w,null),_.uniforms.shadow_pass.value=L.mapPass.texture,_.uniforms.resolution.value.set(L.map.width,L.map.height),_.uniforms.radius.value=L.radius,e.setRenderTarget(L.map),e.clear(),e.renderBufferDirect(O,null,E,_,w,null)}function k(L,O,E,C){let z=null,H=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)z=H;else if(z=E.isPointLight===!0?p:d,e.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let $=z.uuid,ne=O.uuid,X=h[$];X===void 0&&(X={},h[$]=X);let Y=X[ne];Y===void 0&&(Y=z.clone(),X[ne]=Y,O.addEventListener("dispose",P)),z=Y}if(z.visible=O.visible,z.wireframe=O.wireframe,C===3?z.side=O.shadowSide===null?O.side:O.shadowSide:z.side=O.shadowSide===null?v[O.side]:O.shadowSide,z.alphaMap=O.alphaMap,z.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,z.map=O.map,z.clipShadows=O.clipShadows,z.clippingPlanes=O.clippingPlanes,z.clipIntersection=O.clipIntersection,z.displacementMap=O.displacementMap,z.displacementScale=O.displacementScale,z.displacementBias=O.displacementBias,z.wireframeLinewidth=O.wireframeLinewidth,z.linewidth=O.linewidth,E.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let $=e.properties.get(z);$.light=E}return z}function M(L,O,E,C,z){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&z===3)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);let $=t.update(L),ne=L.material;if(Array.isArray(ne)){let X=$.groups;for(let Y=0,V=X.length;Y<V;Y++){let D=X[Y],j=ne[D.materialIndex];if(j&&j.visible){let G=k(L,j,C,z);L.onBeforeShadow(e,L,O,E,$,G,D),e.renderBufferDirect(E,null,$,G,L,D),L.onAfterShadow(e,L,O,E,$,G,D)}}}else if(ne.visible){let X=k(L,ne,C,z);L.onBeforeShadow(e,L,O,E,$,X,null),e.renderBufferDirect(E,null,$,X,L,null),L.onAfterShadow(e,L,O,E,$,X,null)}}let H=L.children;for(let $=0,ne=H.length;$<ne;$++)M(H[$],O,E,C,z)}function P(L){L.target.removeEventListener("dispose",P);for(let O in h){let E=h[O],C=L.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function xO(e,t){function r(){let ee=!1,we=new Mr,Pe=null,Ve=new Mr(0,0,0,0);return{setMask:function(We){Pe!==We&&!ee&&(e.colorMask(We,We,We,We),Pe=We)},setLocked:function(We){ee=We},setClear:function(We,ze,Me,Xe,Tt){Tt===!0&&(We*=Xe,ze*=Xe,Me*=Xe),we.set(We,ze,Me,Xe),Ve.equals(we)===!1&&(e.clearColor(We,ze,Me,Xe),Ve.copy(we))},reset:function(){ee=!1,Pe=null,Ve.set(-1,0,0,0)}}}function n(){let ee=!1,we=!1,Pe=null,Ve=null,We=null;return{setReversed:function(ze){if(we!==ze){let Me=t.get("EXT_clip_control");ze?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),we=ze;let Xe=We;We=null,this.setClear(Xe)}},getReversed:function(){return we},setTest:function(ze){ze?he(e.DEPTH_TEST):Te(e.DEPTH_TEST)},setMask:function(ze){Pe!==ze&&!ee&&(e.depthMask(ze),Pe=ze)},setFunc:function(ze){if(we&&(ze=l4[ze]),Ve!==ze){switch(ze){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ve=ze}},setLocked:function(ze){ee=ze},setClear:function(ze){We!==ze&&(We=ze,we&&(ze=1-ze),e.clearDepth(ze))},reset:function(){ee=!1,Pe=null,Ve=null,We=null,we=!1}}}function s(){let ee=!1,we=null,Pe=null,Ve=null,We=null,ze=null,Me=null,Xe=null,Tt=null;return{setTest:function(bt){ee||(bt?he(e.STENCIL_TEST):Te(e.STENCIL_TEST))},setMask:function(bt){we!==bt&&!ee&&(e.stencilMask(bt),we=bt)},setFunc:function(bt,lr,ar){(Pe!==bt||Ve!==lr||We!==ar)&&(e.stencilFunc(bt,lr,ar),Pe=bt,Ve=lr,We=ar)},setOp:function(bt,lr,ar){(ze!==bt||Me!==lr||Xe!==ar)&&(e.stencilOp(bt,lr,ar),ze=bt,Me=lr,Xe=ar)},setLocked:function(bt){ee=bt},setClear:function(bt){Tt!==bt&&(e.clearStencil(bt),Tt=bt)},reset:function(){ee=!1,we=null,Pe=null,Ve=null,We=null,ze=null,Me=null,Xe=null,Tt=null}}}let l=new r,u=new n,d=new s,p=new WeakMap,h=new WeakMap,f={},v={},g={},_=new WeakMap,S=[],w=null,b=!1,x=null,A=null,k=null,M=null,P=null,L=null,O=null,E=new Zt(0,0,0),C=0,z=!1,H=null,$=null,ne=null,X=null,Y=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,j=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")===-1?G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=j>=1);let W=null,le={},B=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),me=new Mr().fromArray(B),pe=new Mr().fromArray(te);function K(ee,we,Pe,Ve){let We=new Uint8Array(4),ze=e.createTexture();e.bindTexture(ee,ze),e.texParameteri(ee,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(ee,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Me=0;Me<Pe;Me++)ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?e.texImage3D(we,0,e.RGBA,1,1,Ve,0,e.RGBA,e.UNSIGNED_BYTE,We):e.texImage2D(we+Me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,We);return ze}let oe={};oe[e.TEXTURE_2D]=K(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=K(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=K(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=K(e.TEXTURE_3D,e.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),he(e.DEPTH_TEST),u.setFunc(3),ct(!1),Je(1),he(e.CULL_FACE),pt(0);function he(ee){f[ee]!==!0&&(e.enable(ee),f[ee]=!0)}function Te(ee){f[ee]!==!1&&(e.disable(ee),f[ee]=!1)}function Ie(ee,we){return g[ee]===we?!1:(e.bindFramebuffer(ee,we),g[ee]=we,ee===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=we),ee===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=we),!0)}function xe(ee,we){let Pe=S,Ve=!1;if(ee){Pe=_.get(we),Pe===void 0&&(Pe=[],_.set(we,Pe));let We=ee.textures;if(Pe.length!==We.length||Pe[0]!==e.COLOR_ATTACHMENT0){for(let ze=0,Me=We.length;ze<Me;ze++)Pe[ze]=e.COLOR_ATTACHMENT0+ze;Pe.length=We.length,Ve=!0}}else Pe[0]!==e.BACK&&(Pe[0]=e.BACK,Ve=!0);Ve&&e.drawBuffers(Pe)}function Ue(ee){return w===ee?!1:(e.useProgram(ee),w=ee,!0)}let He={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};He[103]=e.MIN,He[104]=e.MAX;let Ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pt(ee,we,Pe,Ve,We,ze,Me,Xe,Tt,bt){if(ee===0){b===!0&&(Te(e.BLEND),b=!1);return}if(b===!1&&(he(e.BLEND),b=!0),ee!==5){if(ee!==x||bt!==z){if((A!==100||P!==100)&&(e.blendEquation(e.FUNC_ADD),A=100,P=100),bt)switch(ee){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Et("WebGLState: Invalid blending: ",ee);break}else switch(ee){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",ee);break}k=null,M=null,L=null,O=null,E.set(0,0,0),C=0,x=ee,z=bt}return}We||=we,ze||=Pe,Me||=Ve,(we!==A||We!==P)&&(e.blendEquationSeparate(He[we],He[We]),A=we,P=We),(Pe!==k||Ve!==M||ze!==L||Me!==O)&&(e.blendFuncSeparate(Ge[Pe],Ge[Ve],Ge[ze],Ge[Me]),k=Pe,M=Ve,L=ze,O=Me),(Xe.equals(E)===!1||Tt!==C)&&(e.blendColor(Xe.r,Xe.g,Xe.b,Tt),E.copy(Xe),C=Tt),x=ee,z=!1}function mt(ee,we){ee.side===2?Te(e.CULL_FACE):he(e.CULL_FACE);let Pe=ee.side===1;we&&(Pe=!Pe),ct(Pe),ee.blending===1&&ee.transparent===!1?pt(0):pt(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),u.setFunc(ee.depthFunc),u.setTest(ee.depthTest),u.setMask(ee.depthWrite),l.setMask(ee.colorWrite);let Ve=ee.stencilWrite;d.setTest(Ve),Ve&&(d.setMask(ee.stencilWriteMask),d.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),d.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),Rt(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Te(e.SAMPLE_ALPHA_TO_COVERAGE)}function ct(ee){H!==ee&&(ee?e.frontFace(e.CW):e.frontFace(e.CCW),H=ee)}function Je(ee){ee===0?Te(e.CULL_FACE):(he(e.CULL_FACE),ee!==$&&(ee===1?e.cullFace(e.BACK):ee===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),$=ee}function Mt(ee){ee!==ne&&(D&&e.lineWidth(ee),ne=ee)}function Rt(ee,we,Pe){ee?(he(e.POLYGON_OFFSET_FILL),(X!==we||Y!==Pe)&&(X=we,Y=Pe,u.getReversed()&&(we=-we),e.polygonOffset(we,Pe))):Te(e.POLYGON_OFFSET_FILL)}function st(ee){ee?he(e.SCISSOR_TEST):Te(e.SCISSOR_TEST)}function q(ee){ee===void 0&&(ee=e.TEXTURE0+V-1),W!==ee&&(e.activeTexture(ee),W=ee)}function Nt(ee,we,Pe){Pe===void 0&&(Pe=W===null?e.TEXTURE0+V-1:W);let Ve=le[Pe];Ve===void 0&&(Ve={type:void 0,texture:void 0},le[Pe]=Ve),(Ve.type!==ee||Ve.texture!==we)&&(W!==Pe&&(e.activeTexture(Pe),W=Pe),e.bindTexture(ee,we||oe[ee]),Ve.type=ee,Ve.texture=we)}function xt(){let ee=le[W];ee!==void 0&&ee.type!==void 0&&(e.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function ft(){try{e.compressedTexImage2D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function R(){try{e.texSubImage2D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function Z(){try{e.texSubImage3D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function ae(){try{e.compressedTexSubImage2D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function _e(){try{e.compressedTexSubImage3D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function Le(){try{e.texStorage2D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function Be(){try{e.texStorage3D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function Q(){try{e.texImage2D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function Fe(){try{e.texImage3D(...arguments)}catch(ee){Et("WebGLState:",ee)}}function Oe(ee){return v[ee]===void 0?e.getParameter(ee):v[ee]}function Ne(ee,we){v[ee]!==we&&(e.pixelStorei(ee,we),v[ee]=we)}function Ee(ee){me.equals(ee)===!1&&(e.scissor(ee.x,ee.y,ee.z,ee.w),me.copy(ee))}function $e(ee){pe.equals(ee)===!1&&(e.viewport(ee.x,ee.y,ee.z,ee.w),pe.copy(ee))}function Ze(ee,we){let Pe=h.get(we);Pe===void 0&&(Pe=new WeakMap,h.set(we,Pe));let Ve=Pe.get(ee);Ve===void 0&&(Ve=e.getUniformBlockIndex(we,ee.name),Pe.set(ee,Ve))}function ot(ee,we){let Pe=h.get(we).get(ee);p.get(we)!==Pe&&(e.uniformBlockBinding(we,Pe,ee.__bindingPointIndex),p.set(we,Pe))}function _t(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},v={},W=null,le={},g={},_=new WeakMap,S=[],w=null,b=!1,x=null,A=null,k=null,M=null,P=null,L=null,O=null,E=new Zt(0,0,0),C=0,z=!1,H=null,$=null,ne=null,X=null,Y=null,me.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:he,disable:Te,bindFramebuffer:Ie,drawBuffers:xe,useProgram:Ue,setBlending:pt,setMaterial:mt,setFlipSided:ct,setCullFace:Je,setLineWidth:Mt,setPolygonOffset:Rt,setScissorTest:st,activeTexture:q,bindTexture:Nt,unbindTexture:xt,compressedTexImage2D:ft,compressedTexImage3D:U,texImage2D:Q,texImage3D:Fe,pixelStorei:Ne,getParameter:Oe,updateUBOMapping:Ze,uniformBlockBinding:ot,texStorage2D:Le,texStorage3D:Be,texSubImage2D:R,texSubImage3D:Z,compressedTexSubImage2D:ae,compressedTexSubImage3D:_e,scissor:Ee,viewport:$e,reset:_t}}function bO(e,t,r,n,s,l,u){let d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Lt,f=new WeakMap,v=new Set,g,_=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(U,R){return S?new OffscreenCanvas(U,R):nc("canvas")}function b(U,R,Z){let ae=1,_e=ft(U);if((_e.width>Z||_e.height>Z)&&(ae=Z/Math.max(_e.width,_e.height)),ae<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Le=Math.floor(ae*_e.width),Be=Math.floor(ae*_e.height);g===void 0&&(g=w(Le,Be));let Q=R?w(Le,Be):g;return Q.width=Le,Q.height=Be,Q.getContext("2d").drawImage(U,0,0,Le,Be),yt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Le+"x"+Be+")."),Q}else return"data"in U&&yt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),U;return U}function x(U){return U.generateMipmaps}function A(U){e.generateMipmap(U)}function k(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(U,R,Z,ae,_e,Le=!1){if(U!==null){if(e[U]!==void 0)return e[U];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Be;ae&&(Be=t.get("EXT_texture_norm16"),Be||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=R;if(R===e.RED&&(Z===e.FLOAT&&(Q=e.R32F),Z===e.HALF_FLOAT&&(Q=e.R16F),Z===e.UNSIGNED_BYTE&&(Q=e.R8),Z===e.UNSIGNED_SHORT&&Be&&(Q=Be.R16_EXT),Z===e.SHORT&&Be&&(Q=Be.R16_SNORM_EXT)),R===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(Q=e.R8UI),Z===e.UNSIGNED_SHORT&&(Q=e.R16UI),Z===e.UNSIGNED_INT&&(Q=e.R32UI),Z===e.BYTE&&(Q=e.R8I),Z===e.SHORT&&(Q=e.R16I),Z===e.INT&&(Q=e.R32I)),R===e.RG&&(Z===e.FLOAT&&(Q=e.RG32F),Z===e.HALF_FLOAT&&(Q=e.RG16F),Z===e.UNSIGNED_BYTE&&(Q=e.RG8),Z===e.UNSIGNED_SHORT&&Be&&(Q=Be.RG16_EXT),Z===e.SHORT&&Be&&(Q=Be.RG16_SNORM_EXT)),R===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(Q=e.RG8UI),Z===e.UNSIGNED_SHORT&&(Q=e.RG16UI),Z===e.UNSIGNED_INT&&(Q=e.RG32UI),Z===e.BYTE&&(Q=e.RG8I),Z===e.SHORT&&(Q=e.RG16I),Z===e.INT&&(Q=e.RG32I)),R===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),Z===e.UNSIGNED_INT&&(Q=e.RGB32UI),Z===e.BYTE&&(Q=e.RGB8I),Z===e.SHORT&&(Q=e.RGB16I),Z===e.INT&&(Q=e.RGB32I)),R===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),Z===e.UNSIGNED_INT&&(Q=e.RGBA32UI),Z===e.BYTE&&(Q=e.RGBA8I),Z===e.SHORT&&(Q=e.RGBA16I),Z===e.INT&&(Q=e.RGBA32I)),R===e.RGB&&(Z===e.UNSIGNED_SHORT&&Be&&(Q=Be.RGB16_EXT),Z===e.SHORT&&Be&&(Q=Be.RGB16_SNORM_EXT),Z===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),Z===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),R===e.RGBA){let Fe=Le?Zh:jt.getTransfer(_e);Z===e.FLOAT&&(Q=e.RGBA32F),Z===e.HALF_FLOAT&&(Q=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(Q=Fe==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT&&Be&&(Q=Be.RGBA16_EXT),Z===e.SHORT&&Be&&(Q=Be.RGBA16_SNORM_EXT),Z===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function P(U,R){let Z;return U?R===null||R===1014||R===1020?Z=e.DEPTH24_STENCIL8:R===1015?Z=e.DEPTH32F_STENCIL8:R===1012&&(Z=e.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===1014||R===1020?Z=e.DEPTH_COMPONENT24:R===1015?Z=e.DEPTH_COMPONENT32F:R===1012&&(Z=e.DEPTH_COMPONENT16),Z}function L(U,R){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function O(U){let R=U.target;R.removeEventListener("dispose",O),C(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&v.delete(R)}function E(U){let R=U.target;R.removeEventListener("dispose",E),H(R)}function C(U){let R=n.get(U);if(R.__webglInit===void 0)return;let Z=U.source,ae=_.get(Z);if(ae){let _e=ae[R.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&z(U),Object.keys(ae).length===0&&_.delete(Z)}n.remove(U)}function z(U){let R=n.get(U);e.deleteTexture(R.__webglTexture);let Z=U.source,ae=_.get(Z);delete ae[R.__cacheKey],u.memory.textures--}function H(U){let R=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let _e=0;_e<R.__webglFramebuffer[ae].length;_e++)e.deleteFramebuffer(R.__webglFramebuffer[ae][_e]);else e.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)e.deleteFramebuffer(R.__webglFramebuffer[ae]);else e.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&e.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&e.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&e.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=U.textures;for(let ae=0,_e=Z.length;ae<_e;ae++){let Le=n.get(Z[ae]);Le.__webglTexture&&(e.deleteTexture(Le.__webglTexture),u.memory.textures--),n.remove(Z[ae])}n.remove(U)}let $=0;function ne(){$=0}function X(){return $}function Y(U){$=U}function V(){let U=$;return U>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,U}function D(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function j(U,R){let Z=n.get(U);if(U.isVideoTexture&&Nt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let ae=U.image;if(ae===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Z,U,R);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+R)}function G(U,R){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Te(Z,U,R);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+R)}function W(U,R){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Te(Z,U,R);return}r.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+R)}function le(U,R){let Z=n.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&Z.__version!==U.version){Ie(Z,U,R);return}r.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+R)}let B={[Q0]:e.REPEAT,[ya]:e.CLAMP_TO_EDGE,[ev]:e.MIRRORED_REPEAT},te={[fi]:e.NEAREST,[u5]:e.NEAREST_MIPMAP_NEAREST,[c5]:e.NEAREST_MIPMAP_LINEAR,[Xr]:e.LINEAR,[d5]:e.LINEAR_MIPMAP_NEAREST,[mv]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(U,R){if(R.type===1015&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===1006||R.magFilter===1007||R.magFilter===1005||R.magFilter===1008||R.minFilter===1006||R.minFilter===1007||R.minFilter===1005||R.minFilter===1008)&&yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,B[R.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,B[R.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,B[R.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,te[R.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,te[R.minFilter]),R.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,me[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===1003||R.minFilter!==1005&&R.minFilter!==1008||R.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function K(U,R){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",O));let ae=R.source,_e=_.get(ae);_e===void 0&&(_e={},_.set(ae,_e));let Le=D(R);if(Le!==U.__cacheKey){_e[Le]===void 0&&(_e[Le]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,Z=!0),_e[Le].usedTimes++;let Be=_e[U.__cacheKey];Be!==void 0&&(_e[U.__cacheKey].usedTimes--,Be.usedTimes===0&&z(R)),U.__cacheKey=Le,U.__webglTexture=_e[Le].texture}return Z}function oe(U,R,Z){return Math.floor(Math.floor(U/Z)/R)}function he(U,R,Z,ae){let _e=U.updateRanges;if(_e.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,R.width,R.height,Z,ae,R.data);else{_e.sort((Oe,Ne)=>Oe.start-Ne.start);let Le=0;for(let Oe=1;Oe<_e.length;Oe++){let Ne=_e[Le],Ee=_e[Oe],$e=Ne.start+Ne.count,Ze=oe(Ee.start,R.width,4),ot=oe(Ne.start,R.width,4);Ee.start<=$e+1&&Ze===ot&&oe(Ee.start+Ee.count-1,R.width,4)===Ze?Ne.count=Math.max(Ne.count,Ee.start+Ee.count-Ne.start):(++Le,_e[Le]=Ee)}_e.length=Le+1;let Be=r.getParameter(e.UNPACK_ROW_LENGTH),Q=r.getParameter(e.UNPACK_SKIP_PIXELS),Fe=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,R.width);for(let Oe=0,Ne=_e.length;Oe<Ne;Oe++){let Ee=_e[Oe],$e=Math.floor(Ee.start/4),Ze=Math.ceil(Ee.count/4),ot=$e%R.width,_t=Math.floor($e/R.width),ee=Ze;r.pixelStorei(e.UNPACK_SKIP_PIXELS,ot),r.pixelStorei(e.UNPACK_SKIP_ROWS,_t),r.texSubImage2D(e.TEXTURE_2D,0,ot,_t,ee,1,Z,ae,R.data)}U.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,Be),r.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),r.pixelStorei(e.UNPACK_SKIP_ROWS,Fe)}}function Te(U,R,Z){let ae=e.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ae=e.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ae=e.TEXTURE_3D);let _e=K(U,R),Le=R.source;r.bindTexture(ae,U.__webglTexture,e.TEXTURE0+Z);let Be=n.get(Le);if(Le.version!==Be.__version||_e===!0){if(r.activeTexture(e.TEXTURE0+Z),!(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)){let we=jt.getPrimaries(jt.workingColorSpace),Pe=R.colorSpace===""?null:jt.getPrimaries(R.colorSpace),Ve=R.colorSpace===""||we===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}r.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment);let Q=b(R.image,!1,s.maxTextureSize);Q=xt(R,Q);let Fe=l.convert(R.format,R.colorSpace),Oe=l.convert(R.type),Ne=M(R.internalFormat,Fe,Oe,R.normalized,R.colorSpace,R.isVideoTexture);pe(ae,R);let Ee,$e=R.mipmaps,Ze=R.isVideoTexture!==!0,ot=Be.__version===void 0||_e===!0,_t=Le.dataReady,ee=L(R,Q);if(R.isDepthTexture)Ne=P(R.format===qM,R.type),ot&&(Ze?r.texStorage2D(e.TEXTURE_2D,1,Ne,Q.width,Q.height):r.texImage2D(e.TEXTURE_2D,0,Ne,Q.width,Q.height,0,Fe,Oe,null));else if(R.isDataTexture)if($e.length>0){Ze&&ot&&r.texStorage2D(e.TEXTURE_2D,ee,Ne,$e[0].width,$e[0].height);for(let we=0,Pe=$e.length;we<Pe;we++)Ee=$e[we],Ze?_t&&r.texSubImage2D(e.TEXTURE_2D,we,0,0,Ee.width,Ee.height,Fe,Oe,Ee.data):r.texImage2D(e.TEXTURE_2D,we,Ne,Ee.width,Ee.height,0,Fe,Oe,Ee.data);R.generateMipmaps=!1}else Ze?(ot&&r.texStorage2D(e.TEXTURE_2D,ee,Ne,Q.width,Q.height),_t&&he(R,Q,Fe,Oe)):r.texImage2D(e.TEXTURE_2D,0,Ne,Q.width,Q.height,0,Fe,Oe,Q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ze&&ot&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ee,Ne,$e[0].width,$e[0].height,Q.depth);for(let we=0,Pe=$e.length;we<Pe;we++)if(Ee=$e[we],R.format!==1023)if(Fe!==null)if(Ze){if(_t)if(R.layerUpdates.size>0){let Ve=NE(Ee.width,Ee.height,R.format,R.type);for(let We of R.layerUpdates){let ze=Ee.data.subarray(We*Ve/Ee.data.BYTES_PER_ELEMENT,(We+1)*Ve/Ee.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,We,Ee.width,Ee.height,1,Fe,ze)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,0,Ee.width,Ee.height,Q.depth,Fe,Ee.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,we,Ne,Ee.width,Ee.height,Q.depth,0,Ee.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?_t&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,0,Ee.width,Ee.height,Q.depth,Fe,Oe,Ee.data):r.texImage3D(e.TEXTURE_2D_ARRAY,we,Ne,Ee.width,Ee.height,Q.depth,0,Fe,Oe,Ee.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ze&&ot&&r.texStorage2D(e.TEXTURE_2D,ee,Ne,$e[0].width,$e[0].height);for(let we=0,Pe=$e.length;we<Pe;we++)Ee=$e[we],R.format===1023?Ze?_t&&r.texSubImage2D(e.TEXTURE_2D,we,0,0,Ee.width,Ee.height,Fe,Oe,Ee.data):r.texImage2D(e.TEXTURE_2D,we,Ne,Ee.width,Ee.height,0,Fe,Oe,Ee.data):Fe===null?yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?_t&&r.compressedTexSubImage2D(e.TEXTURE_2D,we,0,0,Ee.width,Ee.height,Fe,Ee.data):r.compressedTexImage2D(e.TEXTURE_2D,we,Ne,Ee.width,Ee.height,0,Ee.data)}else if(R.isDataArrayTexture)if(Ze){if(ot&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ee,Ne,Q.width,Q.height,Q.depth),_t)if(R.layerUpdates.size>0){let we=NE(Q.width,Q.height,R.format,R.type);for(let Pe of R.layerUpdates){let Ve=Q.data.subarray(Pe*we/Q.data.BYTES_PER_ELEMENT,(Pe+1)*we/Q.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,Q.width,Q.height,1,Fe,Oe,Ve)}R.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Fe,Oe,Q.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ne,Q.width,Q.height,Q.depth,0,Fe,Oe,Q.data);else if(R.isData3DTexture)Ze?(ot&&r.texStorage3D(e.TEXTURE_3D,ee,Ne,Q.width,Q.height,Q.depth),_t&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Fe,Oe,Q.data)):r.texImage3D(e.TEXTURE_3D,0,Ne,Q.width,Q.height,Q.depth,0,Fe,Oe,Q.data);else if(R.isFramebufferTexture){if(ot)if(Ze)r.texStorage2D(e.TEXTURE_2D,ee,Ne,Q.width,Q.height);else{let we=Q.width,Pe=Q.height;for(let Ve=0;Ve<ee;Ve++)r.texImage2D(e.TEXTURE_2D,Ve,Ne,we,Pe,0,Fe,Oe,null),we>>=1,Pe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in e){let we=e.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),Q.parentNode!==we){we.appendChild(Q),v.add(R),we.onpaint=Pe=>{let Ve=Pe.changedElements;for(let We of v)Ve.includes(We.image)&&(We.needsUpdate=!0)},we.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let Pe=e.RGBA,Ve=e.RGBA,We=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Pe,Ve,We,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if($e.length>0){if(Ze&&ot){let we=ft($e[0]);r.texStorage2D(e.TEXTURE_2D,ee,Ne,we.width,we.height)}for(let we=0,Pe=$e.length;we<Pe;we++)Ee=$e[we],Ze?_t&&r.texSubImage2D(e.TEXTURE_2D,we,0,0,Fe,Oe,Ee):r.texImage2D(e.TEXTURE_2D,we,Ne,Fe,Oe,Ee);R.generateMipmaps=!1}else if(Ze){if(ot){let we=ft(Q);r.texStorage2D(e.TEXTURE_2D,ee,Ne,we.width,we.height)}_t&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Fe,Oe,Q)}else r.texImage2D(e.TEXTURE_2D,0,Ne,Fe,Oe,Q);x(R)&&A(ae),Be.__version=Le.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ie(U,R,Z){if(R.image.length!==6)return;let ae=K(U,R),_e=R.source;r.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+Z);let Le=n.get(_e);if(_e.version!==Le.__version||ae===!0){r.activeTexture(e.TEXTURE0+Z);let Be=jt.getPrimaries(jt.workingColorSpace),Q=R.colorSpace===""?null:jt.getPrimaries(R.colorSpace),Fe=R.colorSpace===""||Be===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,Ne=R.image[0]&&R.image[0].isDataTexture,Ee=[];for(let ze=0;ze<6;ze++)!Oe&&!Ne?Ee[ze]=b(R.image[ze],!0,s.maxCubemapSize):Ee[ze]=Ne?R.image[ze].image:R.image[ze],Ee[ze]=xt(R,Ee[ze]);let $e=Ee[0],Ze=l.convert(R.format,R.colorSpace),ot=l.convert(R.type),_t=M(R.internalFormat,Ze,ot,R.normalized,R.colorSpace),ee=R.isVideoTexture!==!0,we=Le.__version===void 0||ae===!0,Pe=_e.dataReady,Ve=L(R,$e);pe(e.TEXTURE_CUBE_MAP,R);let We;if(Oe){ee&&we&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,_t,$e.width,$e.height);for(let ze=0;ze<6;ze++){We=Ee[ze].mipmaps;for(let Me=0;Me<We.length;Me++){let Xe=We[Me];R.format===1023?ee?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me,0,0,Xe.width,Xe.height,Ze,ot,Xe.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me,_t,Xe.width,Xe.height,0,Ze,ot,Xe.data):Ze===null?yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Pe&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me,0,0,Xe.width,Xe.height,Ze,Xe.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me,_t,Xe.width,Xe.height,0,Xe.data)}}}else{if(We=R.mipmaps,ee&&we){We.length>0&&Ve++;let ze=ft(Ee[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,_t,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ne){ee?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ee[ze].width,Ee[ze].height,Ze,ot,Ee[ze].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,_t,Ee[ze].width,Ee[ze].height,0,Ze,ot,Ee[ze].data);for(let Me=0;Me<We.length;Me++){let Xe=We[Me].image[ze].image;ee?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me+1,0,0,Xe.width,Xe.height,Ze,ot,Xe.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me+1,_t,Xe.width,Xe.height,0,Ze,ot,Xe.data)}}else{ee?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ze,ot,Ee[ze]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,_t,Ze,ot,Ee[ze]);for(let Me=0;Me<We.length;Me++){let Xe=We[Me];ee?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me+1,0,0,Ze,ot,Xe.image[ze]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Me+1,_t,Ze,ot,Xe.image[ze])}}}x(R)&&A(e.TEXTURE_CUBE_MAP),Le.__version=_e.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function xe(U,R,Z,ae,_e,Le){let Be=l.convert(Z.format,Z.colorSpace),Q=l.convert(Z.type),Fe=M(Z.internalFormat,Be,Q,Z.normalized,Z.colorSpace),Oe=n.get(R),Ne=n.get(Z);if(Ne.__renderTarget=R,!Oe.__hasExternalTextures){let Ee=Math.max(1,R.width>>Le),$e=Math.max(1,R.height>>Le);_e===e.TEXTURE_3D||_e===e.TEXTURE_2D_ARRAY?r.texImage3D(_e,Le,Fe,Ee,$e,R.depth,0,Be,Q,null):r.texImage2D(_e,Le,Fe,Ee,$e,0,Be,Q,null)}r.bindFramebuffer(e.FRAMEBUFFER,U),q(R)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,_e,Ne.__webglTexture,0,st(R)):(_e===e.TEXTURE_2D||_e>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ae,_e,Ne.__webglTexture,Le),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(U,R,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,U),R.depthBuffer){let ae=R.depthTexture,_e=ae&&ae.isDepthTexture?ae.type:null,Le=P(R.stencilBuffer,_e),Be=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;q(R)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(R),Le,R.width,R.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(R),Le,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,Le,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Be,e.RENDERBUFFER,U)}else{let ae=R.textures;for(let _e=0;_e<ae.length;_e++){let Le=ae[_e],Be=l.convert(Le.format,Le.colorSpace),Q=l.convert(Le.type),Fe=M(Le.internalFormat,Be,Q,Le.normalized,Le.colorSpace);q(R)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st(R),Fe,R.width,R.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,st(R),Fe,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,Fe,R.width,R.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function He(U,R,Z){let ae=R.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(R.depthTexture);if(_e.__renderTarget=R,(!_e.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ae){if(_e.__webglInit===void 0&&(_e.__webglInit=!0,R.depthTexture.addEventListener("dispose",O)),_e.__webglTexture===void 0){_e.__webglTexture=e.createTexture(),r.bindTexture(e.TEXTURE_CUBE_MAP,_e.__webglTexture),pe(e.TEXTURE_CUBE_MAP,R.depthTexture);let Oe=l.convert(R.depthTexture.format),Ne=l.convert(R.depthTexture.type),Ee;R.depthTexture.format===1026?Ee=e.DEPTH_COMPONENT24:R.depthTexture.format===1027&&(Ee=e.DEPTH24_STENCIL8);for(let $e=0;$e<6;$e++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ee,R.width,R.height,0,Oe,Ne,null)}}else j(R.depthTexture,0);let Le=_e.__webglTexture,Be=st(R),Q=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+Z:e.TEXTURE_2D,Fe=R.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(R.depthTexture.format===1026)q(R)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Fe,Q,Le,0,Be):e.framebufferTexture2D(e.FRAMEBUFFER,Fe,Q,Le,0);else if(R.depthTexture.format===1027)q(R)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Fe,Q,Le,0,Be):e.framebufferTexture2D(e.FRAMEBUFFER,Fe,Q,Le,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(U){let R=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ae=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ae){let _e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ae.removeEventListener("dispose",_e)};ae.addEventListener("dispose",_e),R.__depthDisposeCallback=_e}R.__boundDepthTexture=ae}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let ae=0;ae<6;ae++)He(R.__webglFramebuffer[ae],U,ae);else{let ae=U.texture.mipmaps;ae&&ae.length>0?He(R.__webglFramebuffer[0],U,0):He(R.__webglFramebuffer,U,0)}else if(Z){R.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(r.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[ae]),R.__webglDepthbuffer[ae]===void 0)R.__webglDepthbuffer[ae]=e.createRenderbuffer(),Ue(R.__webglDepthbuffer[ae],U,!1);else{let _e=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,Le),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,Le)}}else{let ae=U.texture.mipmaps;if(ae&&ae.length>0?r.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=e.createRenderbuffer(),Ue(R.__webglDepthbuffer,U,!1);else{let _e=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=R.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Le),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,Le)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function pt(U,R,Z){let ae=n.get(U);R!==void 0&&xe(ae.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&Ge(U)}function mt(U){let R=U.texture,Z=n.get(U),ae=n.get(R);U.addEventListener("dispose",E);let _e=U.textures,Le=U.isWebGLCubeRenderTarget===!0,Be=_e.length>1;if(Be||(ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture()),ae.__version=R.version,u.memory.textures++),Le){Z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[Q]=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)Z.__webglFramebuffer[Q][Fe]=e.createFramebuffer()}else Z.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Q=0;Q<R.mipmaps.length;Q++)Z.__webglFramebuffer[Q]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Be)for(let Q=0,Fe=_e.length;Q<Fe;Q++){let Oe=n.get(_e[Q]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=e.createTexture(),u.memory.textures++)}if(U.samples>0&&q(U)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Q=0;Q<_e.length;Q++){let Fe=_e[Q];Z.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[Q]);let Oe=l.convert(Fe.format,Fe.colorSpace),Ne=l.convert(Fe.type),Ee=M(Fe.internalFormat,Oe,Ne,Fe.normalized,Fe.colorSpace,U.isXRRenderTarget===!0),$e=st(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,$e,Ee,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,Z.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),Ue(Z.__webglDepthRenderbuffer,U,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Le){r.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),pe(e.TEXTURE_CUBE_MAP,R);for(let Q=0;Q<6;Q++)if(R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)xe(Z.__webglFramebuffer[Q][Fe],U,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Fe);else xe(Z.__webglFramebuffer[Q],U,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);x(R)&&A(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(Be){for(let Q=0,Fe=_e.length;Q<Fe;Q++){let Oe=_e[Q],Ne=n.get(Oe),Ee=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Ee,Ne.__webglTexture),pe(Ee,Oe),xe(Z.__webglFramebuffer,U,Oe,e.COLOR_ATTACHMENT0+Q,Ee,0),x(Oe)&&A(Ee)}r.unbindTexture()}else{let Q=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Q=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Q,ae.__webglTexture),pe(Q,R),R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)xe(Z.__webglFramebuffer[Fe],U,R,e.COLOR_ATTACHMENT0,Q,Fe);else xe(Z.__webglFramebuffer,U,R,e.COLOR_ATTACHMENT0,Q,0);x(R)&&A(Q),r.unbindTexture()}U.depthBuffer&&Ge(U)}function ct(U){let R=U.textures;for(let Z=0,ae=R.length;Z<ae;Z++){let _e=R[Z];if(x(_e)){let Le=k(U),Be=n.get(_e).__webglTexture;r.bindTexture(Le,Be),A(Le),r.unbindTexture()}}}let Je=[],Mt=[];function Rt(U){if(U.samples>0){if(q(U)===!1){let R=U.textures,Z=U.width,ae=U.height,_e=e.COLOR_BUFFER_BIT,Le=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Be=n.get(U),Q=R.length>1;if(Q)for(let Oe=0;Oe<R.length;Oe++)r.bindFramebuffer(e.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let Fe=U.texture.mipmaps;Fe&&Fe.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_e|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_e|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);let Ne=n.get(R[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ne,0)}e.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,_e,e.NEAREST),p===!0&&(Je.length=0,Mt.length=0,Je.push(e.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&(Je.push(Le),Mt.push(Le),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Mt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Je))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let Oe=0;Oe<R.length;Oe++){r.bindFramebuffer(e.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);let Ne=n.get(R[Oe]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,Ne,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&p){let R=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[R])}}}function st(U){return Math.min(s.maxSamples,U.samples)}function q(U){let R=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Nt(U){let R=u.render.frame;f.get(U)!==R&&(f.set(U,R),U.update())}function xt(U,R){let Z=U.colorSpace,ae=U.format,_e=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!=="srgb-linear"&&Z!==""&&(jt.getTransfer(Z)==="srgb"?(ae!==1023||_e!==1009)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",Z)),R}function ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=ne,this.getTextureUnits=X,this.setTextureUnits=Y,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=W,this.setTextureCube=le,this.rebindTextures=pt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=q,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function _O(e,t){function r(n,s=""){let l,u=jt.getTransfer(s);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(u==="srgb")if(l=t.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(n===33776)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=t.get("WEBGL_compressed_texture_s3tc"),l!==null){if(n===33776)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(l=t.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(n===35840)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(l=t.get("WEBGL_compressed_texture_etc"),l!==null){if(n===36196||n===37492)return u==="srgb"?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(n===37496)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return l.COMPRESSED_R11_EAC;if(n===37489)return l.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return l.COMPRESSED_RG11_EAC;if(n===37491)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(l=t.get("WEBGL_compressed_texture_astc"),l!==null){if(n===37808)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return u==="srgb"?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(l=t.get("EXT_texture_compression_bptc"),l!==null){if(n===36492)return u==="srgb"?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(l=t.get("EXT_texture_compression_rgtc"),l!==null){if(n===36283)return l.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:r}}var SO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wO=`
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

}`,EO=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new pT(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Tn({vertexShader:SO,fragmentShader:wO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gn(new xv(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},MO=class extends Qs{constructor(e,t){super();let r=this,n=null,s=1,l=null,u="local-floor",d=1,p=null,h=null,f=null,v=null,g=null,_=null,S=typeof XRWebGLBinding<"u",w=new EO,b={},x=t.getContextAttributes(),A=null,k=null,M=[],P=[],L=new Lt,O=null,E=null,C=new wn;C.viewport=new Mr;let z=new wn;z.viewport=new Mr;let H=[C,z],$=new nI,ne=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=M[K];return oe===void 0&&(oe=new _0,M[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=M[K];return oe===void 0&&(oe=new _0,M[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=M[K];return oe===void 0&&(oe=new _0,M[K]=oe),oe.getHandSpace()};function Y(K){let oe=P.indexOf(K.inputSource);if(oe===-1)return;let he=M[oe];he!==void 0&&(he.update(K.inputSource,K.frame,p||l),he.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",D);for(let K=0;K<M.length;K++){let oe=P[K];oe!==null&&(P[K]=null,M[K].disconnect(oe))}ne=null,X=null,w.reset();for(let K in b)delete b[K];if(e.setRenderTarget(A),g=null,v=null,f=null,n=null,k=null,pe.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(L.width,L.height,!1),E!==null){let K=E.camera;K.fov=E.fov,K.zoom=E.zoom,K.updateProjectionMatrix(),E=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,r.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){u=K,r.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||l},this.setReferenceSpace=function(K){p=K},this.getBaseLayer=function(){return v===null?g:v},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(n,t)),f},this.getFrame=function(){return _},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(A=e.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",V),n.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(L),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,he=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?qM:ic,he=x.stencil?$M:Zs);let Ie={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};f=this.getBinding(),v=f.createProjectionLayer(Ie),n.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),k=new En(v.textureWidth,v.textureHeight,{format:rc,type:Ks,depthTexture:new sc(v.textureWidth,v.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(n,t,oe),n.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),k=new En(g.framebufferWidth,g.framebufferHeight,{format:rc,type:Ks,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(d),p=null,l=await n.requestReferenceSpace(u),pe.setContext(n),pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function D(K){for(let oe=0;oe<K.removed.length;oe++){let he=K.removed[oe],Te=P.indexOf(he);Te>=0&&(P[Te]=null,M[Te].disconnect(he))}for(let oe=0;oe<K.added.length;oe++){let he=K.added[oe],Te=P.indexOf(he);if(Te===-1){for(let xe=0;xe<M.length;xe++)if(xe>=P.length){P.push(he),Te=xe;break}else if(P[xe]===null){P[xe]=he,Te=xe;break}if(Te===-1)break}let Ie=M[Te];Ie&&Ie.connect(he)}}let j=new be,G=new be;function W(K,oe,he){j.setFromMatrixPosition(oe.matrixWorld),G.setFromMatrixPosition(he.matrixWorld);let Te=j.distanceTo(G),Ie=oe.projectionMatrix.elements,xe=he.projectionMatrix.elements,Ue=Ie[14]/(Ie[10]-1),He=Ie[14]/(Ie[10]+1),Ge=(Ie[9]+1)/Ie[5],pt=(Ie[9]-1)/Ie[5],mt=(Ie[8]-1)/Ie[0],ct=(xe[8]+1)/xe[0],Je=Ue*mt,Mt=Ue*ct,Rt=Te/(-mt+ct),st=Rt*-mt;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(st),K.translateZ(Rt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let q=Ue+Rt,Nt=He+Rt,xt=Je-st,ft=Mt+(Te-st),U=Ge*He/Nt*q,R=pt*He/Nt*q;K.projectionMatrix.makePerspective(xt,ft,U,R,q,Nt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function le(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let oe=K.near,he=K.far;w.texture!==null&&(w.depthNear>0&&(oe=w.depthNear),w.depthFar>0&&(he=w.depthFar)),$.near=z.near=C.near=oe,$.far=z.far=C.far=he,(ne!==$.near||X!==$.far)&&(n.updateRenderState({depthNear:$.near,depthFar:$.far}),ne=$.near,X=$.far),$.layers.mask=K.layers.mask|6,C.layers.mask=$.layers.mask&-5,z.layers.mask=$.layers.mask&-3;let Te=K.parent,Ie=$.cameras;le($,Te);for(let xe=0;xe<Ie.length;xe++)le(Ie[xe],Te);Ie.length===2?W($,C,z):$.projectionMatrix.copy(C.projectionMatrix),E===null&&K.isPerspectiveCamera&&(E={camera:K,fov:K.fov,zoom:K.zoom}),B(K,$,Te)};function B(K,oe,he){he===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(he.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=iv*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(v===null&&g===null))return d},this.setFoveation=function(K){d=K,v!==null&&(v.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh($)},this.getCameraTexture=function(K){return b[K]};let te=null;function me(K,oe){if(h=oe.getViewerPose(p||l),_=oe,h!==null){let he=h.views;g!==null&&(e.setRenderTargetFramebuffer(k,g.framebuffer),e.setRenderTarget(k));let Te=!1;he.length!==$.cameras.length&&($.cameras.length=0,Te=!0);for(let xe=0;xe<he.length;xe++){let Ue=he[xe],He=null;if(g!==null)He=g.getViewport(Ue);else{let pt=f.getViewSubImage(v,Ue);He=pt.viewport,xe===0&&(e.setRenderTargetTextures(k,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(k))}let Ge=H[xe];Ge===void 0&&(Ge=new wn,Ge.layers.enable(xe),Ge.viewport=new Mr,H[xe]=Ge),Ge.matrix.fromArray(Ue.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ue.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(He.x,He.y,He.width,He.height),xe===0&&($.matrix.copy(Ge.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Te===!0&&$.cameras.push(Ge)}let Ie=n.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&S){f=r.getBinding();let xe=f.getDepthInformation(he[0]);xe&&xe.isValid&&xe.texture&&w.init(xe,n.renderState)}if(Ie&&Ie.includes("camera-access")&&S){e.state.unbindTexture(),f=r.getBinding();for(let xe=0;xe<he.length;xe++){let Ue=he[xe].camera;if(Ue){let He=b[Ue];He||(He=new pT,b[Ue]=He);let Ge=f.getCameraImage(Ue);He.sourceTexture=Ge}}}}for(let he=0;he<M.length;he++){let Te=P[he],Ie=M[he];Te!==null&&Ie!==void 0&&Ie.update(Te,oe,p||l)}te&&te(K,oe),oe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:oe}),_=null}let pe=new bT;pe.setAnimationLoop(me),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},TO=new $r,CT=new At;CT.set(-1,0,0,0,1,0,0,0,1);function CO(e,t){function r(b,x){b.matrixAutoUpdate===!0&&b.updateMatrix(),x.value.copy(b.matrix)}function n(b,x){x.color.getRGB(b.fogColor.value,gT(e)),x.isFog?(b.fogNear.value=x.near,b.fogFar.value=x.far):x.isFogExp2&&(b.fogDensity.value=x.density)}function s(b,x,A,k,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?l(b,x):x.isMeshLambertMaterial?(l(b,x),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(l(b,x),v(b,x)):x.isMeshPhongMaterial?(l(b,x),f(b,x),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(l(b,x),g(b,x),x.isMeshPhysicalMaterial&&_(b,x,M)):x.isMeshMatcapMaterial?(l(b,x),S(b,x)):x.isMeshDepthMaterial?l(b,x):x.isMeshDistanceMaterial?(l(b,x),w(b,x)):x.isMeshNormalMaterial?l(b,x):x.isLineBasicMaterial?(u(b,x),x.isLineDashedMaterial&&d(b,x)):x.isPointsMaterial?p(b,x,A,k):x.isSpriteMaterial?h(b,x):x.isShadowMaterial?(b.color.value.copy(x.color),b.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function l(b,x){b.opacity.value=x.opacity,x.color&&b.diffuse.value.copy(x.color),x.emissive&&b.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(b.map.value=x.map,r(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,r(x.alphaMap,b.alphaMapTransform)),x.bumpMap&&(b.bumpMap.value=x.bumpMap,r(x.bumpMap,b.bumpMapTransform),b.bumpScale.value=x.bumpScale,x.side===1&&(b.bumpScale.value*=-1)),x.normalMap&&(b.normalMap.value=x.normalMap,r(x.normalMap,b.normalMapTransform),b.normalScale.value.copy(x.normalScale),x.side===1&&b.normalScale.value.negate()),x.displacementMap&&(b.displacementMap.value=x.displacementMap,r(x.displacementMap,b.displacementMapTransform),b.displacementScale.value=x.displacementScale,b.displacementBias.value=x.displacementBias),x.emissiveMap&&(b.emissiveMap.value=x.emissiveMap,r(x.emissiveMap,b.emissiveMapTransform)),x.specularMap&&(b.specularMap.value=x.specularMap,r(x.specularMap,b.specularMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest);let A=t.get(x),k=A.envMap,M=A.envMapRotation;k&&(b.envMap.value=k,b.envMapRotation.value.setFromMatrix4(TO.makeRotationFromEuler(M)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(CT),b.reflectivity.value=x.reflectivity,b.ior.value=x.ior,b.refractionRatio.value=x.refractionRatio),x.lightMap&&(b.lightMap.value=x.lightMap,b.lightMapIntensity.value=x.lightMapIntensity,r(x.lightMap,b.lightMapTransform)),x.aoMap&&(b.aoMap.value=x.aoMap,b.aoMapIntensity.value=x.aoMapIntensity,r(x.aoMap,b.aoMapTransform))}function u(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,x.map&&(b.map.value=x.map,r(x.map,b.mapTransform))}function d(b,x){b.dashSize.value=x.dashSize,b.totalSize.value=x.dashSize+x.gapSize,b.scale.value=x.scale}function p(b,x,A,k){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.size.value=x.size*A,b.scale.value=k*.5,x.map&&(b.map.value=x.map,r(x.map,b.uvTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,r(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function h(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.rotation.value=x.rotation,x.map&&(b.map.value=x.map,r(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,r(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function f(b,x){b.specular.value.copy(x.specular),b.shininess.value=Math.max(x.shininess,1e-4)}function v(b,x){x.gradientMap&&(b.gradientMap.value=x.gradientMap)}function g(b,x){b.metalness.value=x.metalness,x.metalnessMap&&(b.metalnessMap.value=x.metalnessMap,r(x.metalnessMap,b.metalnessMapTransform)),b.roughness.value=x.roughness,x.roughnessMap&&(b.roughnessMap.value=x.roughnessMap,r(x.roughnessMap,b.roughnessMapTransform)),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)}function _(b,x,A){b.ior.value=x.ior,x.sheen>0&&(b.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),b.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(b.sheenColorMap.value=x.sheenColorMap,r(x.sheenColorMap,b.sheenColorMapTransform)),x.sheenRoughnessMap&&(b.sheenRoughnessMap.value=x.sheenRoughnessMap,r(x.sheenRoughnessMap,b.sheenRoughnessMapTransform))),x.clearcoat>0&&(b.clearcoat.value=x.clearcoat,b.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(b.clearcoatMap.value=x.clearcoatMap,r(x.clearcoatMap,b.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,r(x.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(b.clearcoatNormalMap.value=x.clearcoatNormalMap,r(x.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1&&b.clearcoatNormalScale.value.negate())),x.dispersion>0&&(b.dispersion.value=x.dispersion),x.retroreflectivity>0&&(b.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(b.iridescence.value=x.iridescence,b.iridescenceIOR.value=x.iridescenceIOR,b.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(b.iridescenceMap.value=x.iridescenceMap,r(x.iridescenceMap,b.iridescenceMapTransform)),x.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=x.iridescenceThicknessMap,r(x.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),x.transmission>0&&(b.transmission.value=x.transmission,b.transmissionSamplerMap.value=A.texture,b.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(b.transmissionMap.value=x.transmissionMap,r(x.transmissionMap,b.transmissionMapTransform)),b.thickness.value=x.thickness,x.thicknessMap&&(b.thicknessMap.value=x.thicknessMap,r(x.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=x.attenuationDistance,b.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(b.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(b.anisotropyMap.value=x.anisotropyMap,r(x.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=x.specularIntensity,b.specularColor.value.copy(x.specularColor),x.specularColorMap&&(b.specularColorMap.value=x.specularColorMap,r(x.specularColorMap,b.specularColorMapTransform)),x.specularIntensityMap&&(b.specularIntensityMap.value=x.specularIntensityMap,r(x.specularIntensityMap,b.specularIntensityMapTransform))}function S(b,x){x.matcap&&(b.matcap.value=x.matcap)}function w(b,x){let A=t.get(x).light;b.referencePosition.value.setFromMatrixPosition(A.matrixWorld),b.nearDistance.value=A.shadow.camera.near,b.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AO(e,t,r,n){let s={},l={},u=[],d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function p(M,P){let L=P.program;n.uniformBlockBinding(M,L)}function h(M,P){let L=s[M.id];L===void 0&&(b(M),L=f(M),s[M.id]=L,M.addEventListener("dispose",A));let O=P.program;n.updateUBOMapping(M,O);let E=t.render.frame;l[M.id]!==E&&(g(M),l[M.id]=E)}function f(M){let P=v();M.__bindingPointIndex=P;let L=e.createBuffer(),O=M.__size,E=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,O,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,P,L),L}function v(){for(let M=0;M<d;M++)if(u.indexOf(M)===-1)return u.push(M),M;return Et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(M){let P=s[M.id],L=M.uniforms,O=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let E=0,C=L.length;E<C;E++){let z=L[E];if(Array.isArray(z))for(let H=0,$=z.length;H<$;H++)_(z[H],E,H,O);else _(z,E,0,O)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(M,P,L,O){if(w(M,P,L,O)===!0){let E=M.__offset,C=M.value;if(Array.isArray(C)){let z=0;for(let H=0;H<C.length;H++){let $=C[H],ne=x($);S($,M.__data,z),typeof $!="number"&&typeof $!="boolean"&&!$.isMatrix3&&!ArrayBuffer.isView($)&&(z+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}}else S(C,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,M.__data)}}function S(M,P,L){typeof M=="number"||typeof M=="boolean"?P[0]=M:M.isMatrix3?(P[0]=M.elements[0],P[1]=M.elements[1],P[2]=M.elements[2],P[3]=0,P[4]=M.elements[3],P[5]=M.elements[4],P[6]=M.elements[5],P[7]=0,P[8]=M.elements[6],P[9]=M.elements[7],P[10]=M.elements[8],P[11]=0):ArrayBuffer.isView(M)?P.set(new M.constructor(M.buffer,M.byteOffset,P.length)):M.toArray(P,L)}function w(M,P,L,O){let E=M.value,C=P+"_"+L;if(O[C]===void 0)return typeof E=="number"||typeof E=="boolean"?O[C]=E:ArrayBuffer.isView(E)?O[C]=E.slice():O[C]=E.clone(),!0;{let z=O[C];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return O[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(z.equals(E)===!1)return z.copy(E),!0}}return!1}function b(M){let P=M.uniforms,L=0;for(let E=0,C=P.length;E<C;E++){let z=Array.isArray(P[E])?P[E]:[P[E]];for(let H=0,$=z.length;H<$;H++){let ne=z[H],X=Array.isArray(ne.value)?ne.value:[ne.value];for(let Y=0,V=X.length;Y<V;Y++){let D=X[Y],j=x(D),G=L%16,W=G%j.boundary,le=G+W;L+=W,le!==0&&16-le<j.storage&&(L+=16-le),ne.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=L,L+=j.storage}}}let O=L%16;return O>0&&(L+=16-O),M.__size=L,M.__cache={},this}function x(M){let P={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(P.boundary=4,P.storage=4):M.isVector2?(P.boundary=8,P.storage=8):M.isVector3||M.isColor?(P.boundary=16,P.storage=12):M.isVector4?(P.boundary=16,P.storage=16):M.isMatrix3?(P.boundary=48,P.storage=48):M.isMatrix4?(P.boundary=64,P.storage=64):M.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(P.boundary=16,P.storage=M.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",M),P}function A(M){let P=M.target;P.removeEventListener("dispose",A);let L=u.indexOf(P.__bindingPointIndex);u.splice(L,1),e.deleteBuffer(s[P.id]),delete s[P.id],delete l[P.id]}function k(){for(let M in s)e.deleteBuffer(s[M]);u=[],s={},l={}}return{bind:p,update:h,dispose:k}}var RO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function PO(){return Bn===null&&(Bn=new av(RO,16,16,Yh,ls),Bn.name="DFG_LUT",Bn.minFilter=Xr,Bn.magFilter=Xr,Bn.wrapS=ya,Bn.wrapT=ya,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var LO=class{constructor(e={}){let{canvas:t=s4(),context:r=null,depth:n=!0,stencil:s=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:v=!1,outputBufferType:g=Ks}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=l;let S=g,w=new Set([ZM,KM,YM]),b=new Set([Ks,Zs,GM,$M,WM,XM]),x=new Uint32Array(4),A=new Int32Array(4),k=new be,M=null,P=null,L=[],O=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,H=null,$=null,ne=null,X=null;this._outputColorSpace=Sn;let Y=0,V=0,D=null,j=-1,G=null,W=new Mr,le=new Mr,B=null,te=new Zt(0),me=0,pe=t.width,K=t.height,oe=1,he=null,Te=null,Ie=new Mr(0,0,pe,K),xe=new Mr(0,0,pe,K),Ue=!1,He=new dT,Ge=!1,pt=!1,mt=new $r,ct=new be,Je=new Mr,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function st(){return D===null?oe:1}let q=r;function Nt(N,ie){return t.getContext(N,ie)}let xt,ft,U,R,Z,ae,_e,Le,Be,Q,Fe,Oe,Ne,Ee,$e,Ze,ot,_t,ee,we,Pe,Ve,We;try{let N={alpha:!0,depth:n,stencil:s,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",bt,!1),q===null){let ie="webgl2";if(q=Nt(ie,N),q===null)throw Nt(ie)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(N){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),Et("WebGLRenderer: "+N.message),N}function ze(){xt=new PI(q),xt.init(),Pe=new _O(q,xt),ft=new bI(q,xt,e,Pe),U=new xO(q,xt),ft.reversedDepthBuffer&&v&&U.buffers.depth.setReversed(!0),$=q.createFramebuffer(),ne=q.createFramebuffer(),X=q.createFramebuffer(),R=new kI(q),Z=new aO,ae=new bO(q,xt,U,Z,ft,Pe,R),_e=new RI(C),Le=new mI(q),Ve=new yI(q,Le),Be=new LI(q,Le,R,Ve),Q=new II(q,Be,Le,Ve,R),_t=new DI(q,ft,ae),$e=new _I(Z),Fe=new nO(C,_e,xt,ft,Ve,$e),Oe=new CO(C,Z),Ne=new oO,Ee=new pO(xt),ot=new vI(C,_e,U,Q,_,d),Ze=new yO(C,Q,ft),We=new AO(q,R,ft,U),ee=new xI(q,xt,R),we=new NI(q,xt,R),R.programs=Fe.programs,C.capabilities=ft,C.extensions=xt,C.properties=Z,C.renderLists=Ne,C.shadowMap=Ze,C.state=U,C.info=R}S!==1009&&(E=new OI(S,t.width,t.height,u,n,s));let Me=new MO(C,q);this.xr=Me,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=xt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=xt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(N){N!==void 0&&(oe=N,this.setSize(pe,K,!1))},this.getSize=function(N){return N.set(pe,K)},this.setSize=function(N,ie,ve=!0){if(Me.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=N,K=ie,t.width=Math.floor(N*oe),t.height=Math.floor(ie*oe),ve===!0&&(t.style.width=N+"px",t.style.height=ie+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,N,ie)},this.getDrawingBufferSize=function(N){return N.set(pe*oe,K*oe).floor()},this.setDrawingBufferSize=function(N,ie,ve){pe=N,K=ie,oe=ve,t.width=Math.floor(N*ve),t.height=Math.floor(ie*ve),this.setViewport(0,0,N,ie)},this.setEffects=function(N){if(S===1009){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let ie=0;ie<N.length;ie++)if(N[ie].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(W)},this.getViewport=function(N){return N.copy(Ie)},this.setViewport=function(N,ie,ve,de){N.isVector4?Ie.set(N.x,N.y,N.z,N.w):Ie.set(N,ie,ve,de),U.viewport(W.copy(Ie).multiplyScalar(oe).round())},this.getScissor=function(N){return N.copy(xe)},this.setScissor=function(N,ie,ve,de){N.isVector4?xe.set(N.x,N.y,N.z,N.w):xe.set(N,ie,ve,de),U.scissor(le.copy(xe).multiplyScalar(oe).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(N){U.setScissorTest(Ue=N)},this.setOpaqueSort=function(N){he=N},this.setTransparentSort=function(N){Te=N},this.getClearColor=function(N){return N.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(N=!0,ie=!0,ve=!0){let de=0;if(N){let ce=!1;if(D!==null){let je=D.texture.format;ce=w.has(je)}if(ce){let je=D.texture.type,qe=b.has(je),Qe=ot.getClearColor(),et=ot.getClearAlpha(),dt=Qe.r,St=Qe.g,wt=Qe.b;qe?(x[0]=dt,x[1]=St,x[2]=wt,x[3]=et,q.clearBufferuiv(q.COLOR,0,x)):(A[0]=dt,A[1]=St,A[2]=wt,A[3]=et,q.clearBufferiv(q.COLOR,0,A))}else de|=q.COLOR_BUFFER_BIT}ie&&(de|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ve&&(de|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&q.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),H=N},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),ot.dispose(),Ne.dispose(),Ee.dispose(),Z.dispose(),_e.dispose(),Q.dispose(),Ve.dispose(),We.dispose(),Fe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",gi),Me.removeEventListener("sessionend",vi),er.stop()};function Xe(N){N.preventDefault(),dE("WebGLRenderer: Context Lost."),z=!0}function Tt(){dE("WebGLRenderer: Context Restored."),z=!1;let N=R.autoReset,ie=Ze.enabled,ve=Ze.autoUpdate,de=Ze.needsUpdate,ce=Ze.type;ze(),R.autoReset=N,Ze.enabled=ie,Ze.autoUpdate=ve,Ze.needsUpdate=de,Ze.type=ce}function bt(N){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function lr(N){let ie=N.target;ie.removeEventListener("dispose",lr),ar(ie)}function ar(N){Ir(N),Z.remove(N)}function Ir(N){let ie=Z.get(N).programs;ie!==void 0&&(ie.forEach(function(ve){Fe.releaseProgram(ve)}),N.isShaderMaterial&&Fe.releaseShaderCache(N))}this.renderBufferDirect=function(N,ie,ve,de,ce,je){ie===null&&(ie=Mt);let qe=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Qe=xi(N,ie,ve,de,ce);U.setMaterial(de,qe);let et=ve.index,dt=1;if(de.wireframe===!0){if(et=Be.getWireframeAttribute(ve),et===void 0)return;dt=2}let St=ve.drawRange,wt=ve.attributes.position,ut=St.start*dt,Kt=(St.start+St.count)*dt;je!==null&&(ut=Math.max(ut,je.start*dt),Kt=Math.min(Kt,(je.start+je.count)*dt)),et===null?wt!=null&&(ut=Math.max(ut,0),Kt=Math.min(Kt,wt.count)):(ut=Math.max(ut,0),Kt=Math.min(Kt,et.count));let cr=Kt-ut;if(cr<0||cr===1/0)return;Ve.setup(ce,de,Qe,ve,et);let tr,Ut=ee;if(et!==null&&(tr=Le.get(et),Ut=we,Ut.setIndex(tr)),ce.isMesh)de.wireframe===!0?(U.setLineWidth(de.wireframeLinewidth*st()),Ut.setMode(q.LINES)):Ut.setMode(q.TRIANGLES);else if(ce.isLine){let jr=de.linewidth;jr===void 0&&(jr=1),U.setLineWidth(jr*st()),ce.isLineSegments?Ut.setMode(q.LINES):ce.isLineLoop?Ut.setMode(q.LINE_LOOP):Ut.setMode(q.LINE_STRIP)}else ce.isPoints?Ut.setMode(q.POINTS):ce.isSprite&&Ut.setMode(q.TRIANGLES);if(ce.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let jr=ce._multiDrawStarts,Ke=ce._multiDrawCounts,Yr=ce._multiDrawCount,ri=et?Le.get(et).bytesPerElement:1,ii=Z.get(de).currentProgram.getUniforms();for(let Kr=0;Kr<Yr;Kr++)ii.setValue(q,"_gl_DrawID",Kr),Ut.render(jr[Kr]/ri,Ke[Kr])}else if(ce.isInstancedMesh)Ut.renderInstances(ut,cr,ce.count);else if(ve.isInstancedBufferGeometry){let jr=ve._maxInstanceCount===void 0?1/0:ve._maxInstanceCount,Ke=Math.min(ve.instanceCount,jr);Ut.renderInstances(ut,cr,Ke)}else Ut.render(ut,cr)};function nt(N,ie,ve,de){H!==null&&N.isNodeMaterial&&H.setObject(de,N),Ge===!0&&$e.setState(N,ve,!1),N.transparent===!0&&N.side===2&&N.forceSinglePass===!1?(N.side=1,N.needsUpdate=!0,An(N,ie,de),N.side=0,N.needsUpdate=!0,An(N,ie,de),N.side=2):An(N,ie,de)}this.compile=function(N,ie,ve=null){ve===null&&(ve=N),H!==null&&H.renderStart(N,ie,ve),P=Ee.get(ve),P.init(ie),O.push(P),ve.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ie.layers)&&(P.pushLight(ce),ce.castShadow&&P.pushShadow(ce))}),N!==ve&&N.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ie.layers)&&(P.pushLight(ce),ce.castShadow&&P.pushShadow(ce))}),P.setupLights(),H!==null&&H.updateLights(P.state.lightsArray),pt=this.localClippingEnabled,Ge=$e.init(this.clippingPlanes,pt),Ge===!0&&$e.setGlobalState(this.clippingPlanes,ie),H!==null&&Ze.render(P.state.shadowsArray,ve,ie);let de=new Set;return N.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let je=ce.material;if(je)if(Array.isArray(je))for(let qe=0;qe<je.length;qe++){let Qe=je[qe];nt(Qe,ve,ie,ce),de.add(Qe)}else nt(je,ve,ie,ce),de.add(je)}),P=O.pop(),H!==null&&H.renderEnd(),de},this.compileAsync=function(N,ie,ve=null){let de=this.compile(N,ie,ve);return new Promise(ce=>{function je(){if(de.forEach(function(qe){let Qe=Z.get(qe).currentProgram;(Qe===void 0||Qe.isReady())&&de.delete(qe)}),de.size===0){ce(N);return}setTimeout(je,10)}xt.get("KHR_parallel_shader_compile")===null?setTimeout(je,10):je()})};let ur=null;function qr(N){ur&&ur(N)}function gi(){er.stop()}function vi(){er.start()}let er=new bT;er.setAnimationLoop(qr),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(N){ur=N,Me.setAnimationLoop(N),N===null?er.stop():er.start()},Me.addEventListener("sessionstart",gi),Me.addEventListener("sessionend",vi),this.render=function(N,ie){if(ie!==void 0&&ie.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;H!==null&&H.renderStart(N,ie);let ve=Me.enabled===!0&&Me.isPresenting===!0,de=E!==null&&(D===null||ve)&&E.begin(C,D);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(ie),ie=Me.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,ie,D),P=Ee.get(N,O.length),P.init(ie),P.state.textureUnits=ae.getTextureUnits(),O.push(P),mt.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),He.setFromProjectionMatrix(mt,bl,ie.reversedDepth),pt=this.localClippingEnabled,Ge=$e.init(this.clippingPlanes,pt),M=Ne.get(N,L.length),M.init(),L.push(M),Me.enabled===!0&&Me.isPresenting===!0){let je=C.xr.getDepthSensingMesh();je!==null&&Tr(je,ie,-1/0,C.sortObjects)}Tr(N,ie,0,C.sortObjects),M.finish(),H!==null&&H.updateLights(P.state.lightsArray),C.sortObjects===!0&&M.sort(he,Te),Rt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Rt&&ot.addToRenderList(M,N),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ge===!0&&$e.beginShadows();let ce=P.state.shadowsArray;if(Ze.render(ce,N,ie),Ge===!0&&$e.endShadows(),(de&&E.hasRenderPass())===!1){let je=M.opaque,qe=M.transmissive;if(P.setupLights(),ie.isArrayCamera){let Qe=ie.cameras;if(qe.length>0)for(let et=0,dt=Qe.length;et<dt;et++){let St=Qe[et];Cn(je,qe,N,St)}Rt&&ot.render(N);for(let et=0,dt=Qe.length;et<dt;et++){let St=Qe[et];Vi(M,N,St,St.viewport)}}else qe.length>0&&Cn(je,qe,N,ie),Rt&&ot.render(N),Vi(M,N,ie)}D!==null&&V===0&&(ae.updateMultisampleRenderTarget(D),ae.updateRenderTargetMipmap(D)),de&&E.end(C),N.isScene===!0&&N.onAfterRender(C,N,ie),Ve.resetDefaultState(),j=-1,G=null,O.pop(),O.length>0?(P=O[O.length-1],ae.setTextureUnits(P.state.textureUnits),Ge===!0&&$e.setGlobalState(C.clippingPlanes,P.state.camera)):P=null,L.pop(),M=L.length>0?L[L.length-1]:null,H!==null&&H.renderEnd()};function Tr(N,ie,ve,de){if(N.visible===!1)return;if(N.layers.test(ie.layers)){if(N.isGroup)ve=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ie);else if(N.isLightProbeGrid)P.pushLightProbeGrid(N);else if(N.isLight)P.pushLight(N),N.castShadow&&P.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||N.intersectsFrustum(He)){de&&Je.setFromMatrixPosition(N.matrixWorld).applyMatrix4(mt);let je=Q.update(N),qe=N.material;qe.visible&&M.push(N,je,qe,ve,Je.z,null,ie)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||N.intersectsFrustum(He))){let je=Q.update(N),qe=N.material;if(de&&(N.boundingSphere===void 0?(je.boundingSphere===null&&je.computeBoundingSphere(),Je.copy(je.boundingSphere.center)):(N.boundingSphere===null&&N.computeBoundingSphere(),Je.copy(N.boundingSphere.center)),Je.applyMatrix4(N.matrixWorld).applyMatrix4(mt)),Array.isArray(qe)){let Qe=je.groups;for(let et=0,dt=Qe.length;et<dt;et++){let St=Qe[et],wt=qe[St.materialIndex];wt&&wt.visible&&M.push(N,je,wt,ve,Je.z,St,ie)}}else qe.visible&&M.push(N,je,qe,ve,Je.z,null,ie)}}let ce=N.children;for(let je=0,qe=ce.length;je<qe;je++)Tr(ce[je],ie,ve,de)}function Vi(N,ie,ve,de){let{opaque:ce,transmissive:je,transparent:qe}=N;P.setupLightsView(ve),Ge===!0&&$e.setGlobalState(C.clippingPlanes,ve),de&&U.viewport(W.copy(de)),ce.length>0&&Hi(ce,ie,ve),je.length>0&&Hi(je,ie,ve),qe.length>0&&Hi(qe,ie,ve),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Cn(N,ie,ve,de){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[de.id]===void 0){let wt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[de.id]=new En(1,1,{generateMipmaps:!0,type:wt?ls:Ks,minFilter:mv,samples:Math.max(4,ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ce=P.state.transmissionRenderTarget[de.id],je=de.viewport||W;ce.setSize(je.z*C.transmissionResolutionScale,je.w*C.transmissionResolutionScale);let qe=C.getRenderTarget(),Qe=C.getActiveCubeFace(),et=C.getActiveMipmapLevel();C.setRenderTarget(ce),C.getClearColor(te),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),Rt&&ot.render(ve);let dt=C.toneMapping;C.toneMapping=0;let St=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),P.setupLightsView(de),Ge===!0&&$e.setGlobalState(C.clippingPlanes,de),Hi(N,ve,de),ae.updateMultisampleRenderTarget(ce),ae.updateRenderTargetMipmap(ce),xt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ut=0,Kt=ie.length;ut<Kt;ut++){let{object:cr,geometry:tr,material:Ut,group:jr}=ie[ut];if(Ut.side===2&&cr.layers.test(de.layers)){let Ke=Ut.side;Ut.side=1,Ut.needsUpdate=!0,cs(cr,ve,de,tr,Ut,jr),Ut.side=Ke,Ut.needsUpdate=!0,wt=!0}}wt===!0&&(ae.updateMultisampleRenderTarget(ce),ae.updateRenderTargetMipmap(ce))}C.setRenderTarget(qe,Qe,et),C.setClearColor(te,me),St!==void 0&&(de.viewport=St),C.toneMapping=dt}function Hi(N,ie,ve){let de=ie.isScene===!0?ie.overrideMaterial:null;for(let ce=0,je=N.length;ce<je;ce++){let qe=N[ce],{object:Qe,geometry:et,group:dt}=qe,St=qe.material;St.allowOverride===!0&&de!==null&&(St=de),Qe.layers.test(ve.layers)&&cs(Qe,ie,ve,et,St,dt)}}function cs(N,ie,ve,de,ce,je){H!==null&&ce.isNodeMaterial&&H.setObject(N,ce),N.onBeforeRender(C,ie,ve,de,ce,je),N.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ce.onBeforeRender(C,ie,ve,de,N,je),ce.transparent===!0&&ce.side===2&&ce.forceSinglePass===!1?(ce.side=1,ce.needsUpdate=!0,C.renderBufferDirect(ve,ie,de,ce,N,je),ce.side=0,ce.needsUpdate=!0,C.renderBufferDirect(ve,ie,de,ce,N,je),ce.side=2):C.renderBufferDirect(ve,ie,de,ce,N,je),N.onAfterRender(C,ie,ve,de,ce,je)}function An(N,ie,ve){ie.isScene!==!0&&(ie=Mt);let de=Z.get(N),ce=P.state.lights,je=P.state.shadowsArray,qe=ce.state.version,Qe=Fe.getParameters(N,ce.state,je,ie,ve,P.state.lightProbeGridArray),et=Fe.getProgramCacheKey(Qe),dt=de.programs;de.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?ie.environment:null,de.fog=ie.fog;let St=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;de.envMap=_e.get(N.envMap||de.environment,St),de.envMapRotation=de.environment!==null&&N.envMap===null?ie.environmentRotation:N.envMapRotation,dt===void 0&&(N.addEventListener("dispose",lr),dt=new Map,de.programs=dt);let wt=dt.get(et);if(wt!==void 0){if(de.currentProgram===wt&&de.lightsStateVersion===qe)return yi(N,Qe),wt}else Qe.uniforms=Fe.getUniforms(N),H!==null&&N.isNodeMaterial&&H.build(N,ve,Qe),N.onBeforeCompile(Qe,C),wt=Fe.acquireProgram(Qe,et),dt.set(et,wt),de.uniforms=Qe.uniforms;let ut=de.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ut.clippingPlanes=$e.uniform),yi(N,Qe),de.needsLights=wa(N),de.lightsStateVersion=qe,de.needsLights&&(ut.ambientLightColor.value=ce.state.ambient,ut.lightProbe.value=ce.state.probe,ut.sunLights.value=ce.state.sun,ut.sunLightShadows.value=ce.state.sunShadow,ut.directionalLights.value=ce.state.directional,ut.directionalLightShadows.value=ce.state.directionalShadow,ut.spotLights.value=ce.state.spot,ut.spotLightShadows.value=ce.state.spotShadow,ut.rectAreaLights.value=ce.state.rectArea,ut.ltc_1.value=ce.state.rectAreaLTC1,ut.ltc_2.value=ce.state.rectAreaLTC2,ut.pointLights.value=ce.state.point,ut.pointLightShadows.value=ce.state.pointShadow,ut.hemisphereLights.value=ce.state.hemi,ut.sunShadowMatrix.value=ce.state.sunShadowMatrix,ut.sunShadowCascade.value=ce.state.sunShadowCascade,ut.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,ut.spotLightMatrix.value=ce.state.spotLightMatrix,ut.spotLightMap.value=ce.state.spotLightMap,ut.pointShadowMatrix.value=ce.state.pointShadowMatrix),de.lightProbeGrid=P.state.lightProbeGridArray.length>0,de.currentProgram=wt,de.uniformsList=null,wt}function an(N){if(N.uniformsList===null){let ie=N.currentProgram.getUniforms();N.uniformsList=Gh.seqWithValue(ie.seq,N.uniforms)}return N.uniformsList}function yi(N,ie){let ve=Z.get(N);ve.outputColorSpace=ie.outputColorSpace,ve.batching=ie.batching,ve.batchingColor=ie.batchingColor,ve.instancing=ie.instancing,ve.instancingColor=ie.instancingColor,ve.instancingMorph=ie.instancingMorph,ve.skinning=ie.skinning,ve.morphTargets=ie.morphTargets,ve.morphNormals=ie.morphNormals,ve.morphColors=ie.morphColors,ve.morphTargetsCount=ie.morphTargetsCount,ve.numClippingPlanes=ie.numClippingPlanes,ve.numIntersection=ie.numClipIntersection,ve.vertexAlphas=ie.vertexAlphas,ve.vertexTangents=ie.vertexTangents,ve.toneMapping=ie.toneMapping}function ti(N,ie){if(N.length===0)return null;if(N.length===1)return N[0].texture===null?null:N[0];k.setFromMatrixPosition(ie.matrixWorld);for(let ve=0,de=N.length;ve<de;ve++){let ce=N[ve];if(ce.texture!==null&&ce.boundingBox.containsPoint(k))return ce}return null}function xi(N,ie,ve,de,ce){ie.isScene!==!0&&(ie=Mt),ae.resetTextureUnits();let je=ie.fog,qe=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?ie.environment:null,Qe=D===null?C.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:jt.workingColorSpace,et=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,dt=_e.get(de.envMap||qe,et),St=de.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,wt=!!ve.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),ut=!!ve.morphAttributes.position,Kt=!!ve.morphAttributes.normal,cr=!!ve.morphAttributes.color,tr=0;de.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(tr=C.toneMapping);let Ut=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,jr=Ut===void 0?0:Ut.length,Ke=Z.get(de),Yr=P.state.lights;if(Ge===!0&&(pt===!0||N!==G)){let $t=N===G&&de.id===j;$e.setState(de,N,$t)}let ri=!1;de.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Yr.state.version?ri=!0:Ke.outputColorSpace===Qe?ce.isBatchedMesh&&Ke.batching===!1||!ce.isBatchedMesh&&Ke.batching===!0||ce.isBatchedMesh&&Ke.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ke.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ke.instancing===!1||!ce.isInstancedMesh&&Ke.instancing===!0||ce.isSkinnedMesh&&Ke.skinning===!1||!ce.isSkinnedMesh&&Ke.skinning===!0||ce.isInstancedMesh&&Ke.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ke.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ke.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ke.instancingMorph===!1&&ce.morphTexture!==null?ri=!0:Ke.envMap===dt?de.fog===!0&&Ke.fog!==je||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==$e.numPlanes||Ke.numIntersection!==$e.numIntersection)?ri=!0:Ke.vertexAlphas===St&&Ke.vertexTangents===wt&&Ke.morphTargets===ut&&Ke.morphNormals===Kt&&Ke.morphColors===cr&&Ke.toneMapping===tr&&Ke.morphTargetsCount===jr?!!Ke.lightProbeGrid!=P.state.lightProbeGridArray.length>0&&(ri=!0):ri=!0:ri=!0:ri=!0:(ri=!0,Ke.__version=de.version);let ii=Ke.currentProgram;ri===!0&&(ii=An(de,ie,ce),H&&de.isNodeMaterial&&H.onUpdateProgram(de,ii,Ke));let Kr=!1,sn=!1,Wn=!1,Vt=ii.getUniforms(),fr=Ke.uniforms;if(U.useProgram(ii.program)&&(Kr=!0,sn=!0,Wn=!0),de.id!==j&&(j=de.id,sn=!0),Ke.needsLights){let $t=ti(P.state.lightProbeGridArray,ce);Ke.lightProbeGrid!==$t&&(Ke.lightProbeGrid=$t,sn=!0)}if(Kr||G!==N){U.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Vt.setValue(q,"projectionMatrix",N.projectionMatrix),Vt.setValue(q,"viewMatrix",N.matrixWorldInverse);let $t=Vt.map.cameraPosition;$t!==void 0&&$t.setValue(q,ct.setFromMatrixPosition(N.matrixWorld)),ft.logarithmicDepthBuffer&&Vt.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Vt.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),G!==N&&(G=N,sn=!0,Wn=!0)}if(Ke.needsLights&&(Yr.state.sunShadowMap.length>0&&Vt.setValue(q,"sunShadowMap",Yr.state.sunShadowMap,ae),Yr.state.directionalShadowMap.length>0&&Vt.setValue(q,"directionalShadowMap",Yr.state.directionalShadowMap,ae),Yr.state.spotShadowMap.length>0&&Vt.setValue(q,"spotShadowMap",Yr.state.spotShadowMap,ae),Yr.state.pointShadowMap.length>0&&Vt.setValue(q,"pointShadowMap",Yr.state.pointShadowMap,ae)),ce.isSkinnedMesh){Vt.setOptional(q,ce,"bindMatrix"),Vt.setOptional(q,ce,"bindMatrixInverse");let $t=ce.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Vt.setValue(q,"boneTexture",$t.boneTexture,ae))}ce.isBatchedMesh&&(Vt.setOptional(q,ce,"batchingTexture"),Vt.setValue(q,"batchingTexture",ce._matricesTexture,ae),Vt.setOptional(q,ce,"batchingIdTexture"),Vt.setValue(q,"batchingIdTexture",ce._indirectTexture,ae),Vt.setOptional(q,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Vt.setValue(q,"batchingColorTexture",ce._colorsTexture,ae));let on=ve.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&_t.update(ce,ve,ii),(sn||Ke.receiveShadow!==ce.receiveShadow)&&(Ke.receiveShadow=ce.receiveShadow,Vt.setValue(q,"receiveShadow",ce.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&ie.environment!==null&&(fr.envMapIntensity.value=ie.environmentIntensity),fr.dfgLUT!==void 0&&(fr.dfgLUT.value=PO()),sn){if(Vt.setValue(q,"toneMappingExposure",C.toneMappingExposure),Ke.needsLights&&ds(fr,Wn),je&&de.fog===!0&&Oe.refreshFogUniforms(fr,je),Oe.refreshMaterialUniforms(fr,de,oe,K,P.state.transmissionRenderTarget[N.id]),Ke.needsLights&&Ke.lightProbeGrid){let $t=Ke.lightProbeGrid;fr.probesSH.value=$t.texture,fr.probesMin.value.copy($t.boundingBox.min),fr.probesMax.value.copy($t.boundingBox.max),fr.probesResolution.value.copy($t.resolution)}Gh.upload(q,an(Ke),fr,ae)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Gh.upload(q,an(Ke),fr,ae),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Vt.setValue(q,"center",ce.center),Vt.setValue(q,"modelViewMatrix",ce.modelViewMatrix),Vt.setValue(q,"normalMatrix",ce.normalMatrix),Vt.setValue(q,"modelMatrix",ce.matrixWorld),de.uniformsGroups!==void 0){let $t=de.uniformsGroups;for(let Xn=0,Ea=$t.length;Xn<Ea;Xn++){let fc=$t[Xn];We.update(fc,ii),We.bind(fc,ii)}}return ii}function ds(N,ie){N.ambientLightColor.needsUpdate=ie,N.lightProbe.needsUpdate=ie,N.sunLights.needsUpdate=ie,N.sunLightShadows.needsUpdate=ie,N.directionalLights.needsUpdate=ie,N.directionalLightShadows.needsUpdate=ie,N.pointLights.needsUpdate=ie,N.pointLightShadows.needsUpdate=ie,N.spotLights.needsUpdate=ie,N.spotLightShadows.needsUpdate=ie,N.rectAreaLights.needsUpdate=ie,N.hemisphereLights.needsUpdate=ie}function wa(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(N,ie,ve){let de=Z.get(N);de.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Z.get(N.texture).__webglTexture=ie,Z.get(N.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:ve,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ie){let ve=Z.get(N);ve.__webglFramebuffer=ie,ve.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(N,ie=0,ve=0){D=N,Y=ie,V=ve;let de=null,ce=!1,je=!1;if(N){let qe=Z.get(N);if(qe.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(q.FRAMEBUFFER,qe.__webglFramebuffer),W.copy(N.viewport),le.copy(N.scissor),B=N.scissorTest,U.viewport(W),U.scissor(le),U.setScissorTest(B),j=-1;return}else if(qe.__webglFramebuffer===void 0)ae.setupRenderTarget(N);else if(qe.__hasExternalTextures)ae.rebindTextures(N,Z.get(N.texture).__webglTexture,Z.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let dt=N.depthTexture;if(qe.__boundDepthTexture!==dt){if(dt!==null&&Z.has(dt)&&(N.width!==dt.image.width||N.height!==dt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(N)}}let Qe=N.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(je=!0);let et=Z.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(de=Array.isArray(et[ie])?et[ie][ve]:et[ie],ce=!0):de=N.samples>0&&ae.useMultisampledRTT(N)===!1?Z.get(N).__webglMultisampledFramebuffer:Array.isArray(et)?et[ve]:et,W.copy(N.viewport),le.copy(N.scissor),B=N.scissorTest}else W.copy(Ie).multiplyScalar(oe).floor(),le.copy(xe).multiplyScalar(oe).floor(),B=Ue;if(ve!==0&&(de=$),U.bindFramebuffer(q.FRAMEBUFFER,de)&&U.drawBuffers(N,de),U.viewport(W),U.scissor(le),U.setScissorTest(B),ce){let qe=Z.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+ie,qe.__webglTexture,ve)}else if(je){let qe=ie;for(let Qe=0;Qe<N.textures.length;Qe++){let et=Z.get(N.textures[Qe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Qe,et.__webglTexture,ve,qe)}}else if(N!==null&&ve!==0){let qe=Z.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,qe.__webglTexture,ve)}j=-1};function br(N){let ie=Z.get(N);return(ie.__readFormat!==N.format||ie.__readType!==N.type)&&(ie.__readFormat=N.format,ie.__readType=N.type,ie.__formatReadable=ft.textureFormatReadable(N.format),ie.__typeReadable=ft.textureTypeReadable(N.type)),ie}this.readRenderTargetPixels=function(N,ie,ve,de,ce,je,qe,Qe=0){if(!(N&&N.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Z.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qe!==void 0&&(et=et[qe]),et){U.bindFramebuffer(q.FRAMEBUFFER,et);try{let dt=N.textures[Qe],St=dt.format,wt=dt.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Qe);let ut=br(dt);if(ut.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=N.width-de&&ve>=0&&ve<=N.height-ce&&q.readPixels(ie,ve,de,ce,Pe.convert(St),Pe.convert(wt),je)}finally{let dt=D===null?null:Z.get(D).__webglFramebuffer;U.bindFramebuffer(q.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(N,ie,ve,de,ce,je,qe,Qe=0){if(!(N&&N.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Z.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&qe!==void 0&&(et=et[qe]),et)if(ie>=0&&ie<=N.width-de&&ve>=0&&ve<=N.height-ce){U.bindFramebuffer(q.FRAMEBUFFER,et);let dt=N.textures[Qe],St=dt.format,wt=dt.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Qe);let ut=br(dt);if(ut.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Kt),q.bufferData(q.PIXEL_PACK_BUFFER,je.byteLength,q.STREAM_READ),q.readPixels(ie,ve,de,ce,Pe.convert(St),Pe.convert(wt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let cr=D===null?null:Z.get(D).__webglFramebuffer;U.bindFramebuffer(q.FRAMEBUFFER,cr);let tr=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await o4(q,tr,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Kt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,je),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Kt),q.deleteSync(tr),je}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ie=null,ve=0){let de=2**-ve,ce=Math.floor(N.image.width*de),je=Math.floor(N.image.height*de),qe=ie===null?0:ie.x,Qe=ie===null?0:ie.y;ae.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,ve,0,0,qe,Qe,ce,je),U.unbindTexture()},this.copyTextureToTexture=function(N,ie,ve=null,de=null,ce=0,je=0){let qe,Qe,et,dt,St,wt,ut,Kt,cr,tr=N.isCompressedTexture?N.mipmaps[je]:N.image;if(ve!==null)qe=ve.max.x-ve.min.x,Qe=ve.max.y-ve.min.y,et=ve.isBox3?ve.max.z-ve.min.z:1,dt=ve.min.x,St=ve.min.y,wt=ve.isBox3?ve.min.z:0;else{let fr=2**-ce;qe=Math.floor(tr.width*fr),Qe=Math.floor(tr.height*fr),et=N.isDataArrayTexture?tr.depth:N.isData3DTexture?Math.floor(tr.depth*fr):1,dt=0,St=0,wt=0}de===null?(ut=0,Kt=0,cr=0):(ut=de.x,Kt=de.y,cr=de.z);let Ut=Pe.convert(ie.format),jr=Pe.convert(ie.type),Ke;ie.isData3DTexture?(ae.setTexture3D(ie,0),Ke=q.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(ae.setTexture2DArray(ie,0),Ke=q.TEXTURE_2D_ARRAY):(ae.setTexture2D(ie,0),Ke=q.TEXTURE_2D),U.activeTexture(q.TEXTURE0),U.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,ie.flipY),U.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),U.pixelStorei(q.UNPACK_ALIGNMENT,ie.unpackAlignment);let Yr=U.getParameter(q.UNPACK_ROW_LENGTH),ri=U.getParameter(q.UNPACK_IMAGE_HEIGHT),ii=U.getParameter(q.UNPACK_SKIP_PIXELS),Kr=U.getParameter(q.UNPACK_SKIP_ROWS),sn=U.getParameter(q.UNPACK_SKIP_IMAGES);U.pixelStorei(q.UNPACK_ROW_LENGTH,tr.width),U.pixelStorei(q.UNPACK_IMAGE_HEIGHT,tr.height),U.pixelStorei(q.UNPACK_SKIP_PIXELS,dt),U.pixelStorei(q.UNPACK_SKIP_ROWS,St),U.pixelStorei(q.UNPACK_SKIP_IMAGES,wt);let Wn=N.isDataArrayTexture||N.isData3DTexture,Vt=ie.isDataArrayTexture||ie.isData3DTexture;if(N.isDepthTexture){let fr=Z.get(N),on=Z.get(ie),$t=Z.get(fr.__renderTarget),Xn=Z.get(on.__renderTarget);U.bindFramebuffer(q.READ_FRAMEBUFFER,$t.__webglFramebuffer),U.bindFramebuffer(q.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Ea=0;Ea<et;Ea++)Wn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Z.get(N).__webglTexture,ce,wt+Ea),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Z.get(ie).__webglTexture,je,cr+Ea)),q.blitFramebuffer(dt,St,qe,Qe,ut,Kt,qe,Qe,q.DEPTH_BUFFER_BIT,q.NEAREST);U.bindFramebuffer(q.READ_FRAMEBUFFER,null),U.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ce!==0||N.isRenderTargetTexture||Z.has(N)){let fr=Z.get(N),on=Z.get(ie);U.bindFramebuffer(q.READ_FRAMEBUFFER,ne),U.bindFramebuffer(q.DRAW_FRAMEBUFFER,X);for(let $t=0;$t<et;$t++)Wn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fr.__webglTexture,ce,wt+$t):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,fr.__webglTexture,ce),Vt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,on.__webglTexture,je,cr+$t):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,on.__webglTexture,je),ce===0?Vt?q.copyTexSubImage3D(Ke,je,ut,Kt,cr+$t,dt,St,qe,Qe):q.copyTexSubImage2D(Ke,je,ut,Kt,dt,St,qe,Qe):q.blitFramebuffer(dt,St,qe,Qe,ut,Kt,qe,Qe,q.COLOR_BUFFER_BIT,q.NEAREST);U.bindFramebuffer(q.READ_FRAMEBUFFER,null),U.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Vt?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(Ke,je,ut,Kt,cr,qe,Qe,et,Ut,jr,tr.data):ie.isCompressedArrayTexture?q.compressedTexSubImage3D(Ke,je,ut,Kt,cr,qe,Qe,et,Ut,tr.data):q.texSubImage3D(Ke,je,ut,Kt,cr,qe,Qe,et,Ut,jr,tr):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,je,ut,Kt,qe,Qe,Ut,jr,tr.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,je,ut,Kt,tr.width,tr.height,Ut,tr.data):q.texSubImage2D(q.TEXTURE_2D,je,ut,Kt,qe,Qe,Ut,jr,tr);U.pixelStorei(q.UNPACK_ROW_LENGTH,Yr),U.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ri),U.pixelStorei(q.UNPACK_SKIP_PIXELS,ii),U.pixelStorei(q.UNPACK_SKIP_ROWS,Kr),U.pixelStorei(q.UNPACK_SKIP_IMAGES,sn),je===0&&ie.generateMipmaps&&q.generateMipmap(Ke),U.unbindTexture()},this.initRenderTarget=function(N){Z.get(N).__webglFramebuffer===void 0&&ae.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ae.setTextureCube(N,0):N.isData3DTexture?ae.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ae.setTexture2DArray(N,0):ae.setTexture2D(N,0),U.unbindTexture()},this.resetState=function(){Y=0,V=0,D=null,U.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};
export function mountPortrait({W,le,v,W0,kF,DF,Er,G,_,pM,hM,O,Bi,l,u,d,p,h,f,g,IF}){
const UF=({size:e,lenses:t})=>{let r=document.createElement("canvas");r.width=e[0],r.height=e[1];let n=r.getContext("2d");if(!n)return null;n.fillStyle="#000",n.fillRect(0,0,e[0],e[1]),n.fillStyle="#fff",t.forEach(l=>n.fill(new Path2D(IF(l))));let s=new D4(r);return s.minFilter=Xr,s.generateMipmaps=!1,s};
let B=W.parentElement;if(!B)return;let te=!1,me=0,pe=!0,K;try{let Me=W.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"});if(!Me){B.classList.add("flat-portrait"),le();return}K=new LO({context:Me,canvas:W,alpha:!0,antialias:!1,powerPreference:"high-performance"})}catch{B.classList.add("flat-portrait"),le();return}let oe=Math.min(window.devicePixelRatio||1,1.5);K.setPixelRatio(oe);let he=new w4,Te=new bv(-1,1,1,-1,0,1),Ie=new av(new Uint8Array([255,255,255,255]),1,1);Ie.needsUpdate=!0;let xe=new av(new Uint8Array([0,0,0,0]),1,1);xe.needsUpdate=!0;let Ue={uDiffuse:{value:Ie},uDepth:{value:Ie},uAlpha:{value:Ie},uMask:{value:Ie},uTint:{value:Ie},uLogo:{value:Ie},uRefl:{value:Ie},uPointer:{value:new Lt},uScroll:{value:0},uLens:{value:0},uMaskEdge:{value:v?.5:.36},uCell:{value:new Lt(6/window.innerWidth,5/window.innerHeight)},uRes:{value:new Lt(1,1)},uVideoAspect:{value:16/9},uRect:{value:new Mr(-1,-1,1,1)},uPivot:{value:new Lt(...W0)},uAnchor:{value:new Lt},uZoom:{value:4},uLockAnchor:{value:new Lt},uLockZoom:{value:4},uView:{value:new Lt(1,1)},uTiltCenter:{value:new Lt},uTilt:{value:new Lt},uReveal:{value:0},uLensIn:{value:0}},He=new xv(2,2),Ge=new Tn({uniforms:Ue,vertexShader:kF,fragmentShader:DF,transparent:!0});he.add(new Gn(He,Ge));let pt=[],mt=navigator.userAgent,ct=/^((?!chrome|android).)*safari/i.test(mt)?Number(mt.match(/Version\/(\d+)/)?.[1]??0):1/0,Je=mt.includes("Firefox")?Number(mt.match(/Firefox\/(\d+)\./)?.[1]??0):1/0,Mt=typeof createImageBitmap=="function"&&ct>=17&&Je>=98,Rt=new tI;Rt.setCrossOrigin("anonymous");let st=new rI;st.setCrossOrigin("anonymous"),st.setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});let q=Me=>(Me.minFilter=Xr,Me.generateMipmaps=!1,pt.push(Me),Me),Nt=Me=>new Promise(Xe=>{if(!Me)return Xe(null);if(!Mt){Rt.load(Er(Me),Tt=>Xe(q(Tt)),void 0,()=>Xe(null));return}st.load(Er(Me),Tt=>{let bt=new mi(Tt);bt.flipY=!1,bt.needsUpdate=!0,Xe(q(bt))},void 0,()=>Xe(null))}),xt=4,ft=()=>window.innerWidth<880,U=()=>{K.setSize(Math.max(1,B.offsetWidth),Math.max(1,B.offsetHeight),!1),Ue.uView.value.set(Math.max(1,B.offsetWidth),Math.max(1,B.offsetHeight));let Me=B.getBoundingClientRect(),Xe=G.getBoundingClientRect();if(Me.width&&Me.height&&Xe.width){let Tt=(Xe.left-Me.left)/Me.width,bt=(Xe.right-Me.left)/Me.width,lr=(Xe.top-Me.top)/Me.height,ar=(Xe.bottom-Me.top)/Me.height;Ue.uRect.value.set(Tt*2-1,1-ar*2,bt*2-1,1-lr*2),Ue.uTiltCenter.value.set((Tt+bt-1)*.5*Me.width,(1-lr-ar)*.5*Me.height),xt=Math.max(3.97*(ft()?2.4:1)*Me.width/Xe.width,1.47)}K.getDrawingBufferSize(Ue.uRes.value),Ue.uCell.value.set(6/window.innerWidth,5/window.innerHeight)},R=null,Z=null,ae=null,_e=!_;if(_){let Me=document.createElement("video");R=Me,Me.muted=!0,Me.loop=!0,Me.playsInline=!0,Me.crossOrigin="anonymous",Me.preload="auto",Me.src=Er(_);let Xe=new k4(Me);Xe.minFilter=Xr,Xe.generateMipmaps=!1,Z=Xe,Me.addEventListener("loadedmetadata",()=>{Me.videoWidth&&Me.videoHeight&&(Ue.uVideoAspect.value=Me.videoWidth/Me.videoHeight)}),Me.addEventListener("loadeddata",()=>Ve()),Me.addEventListener("error",()=>{_e=!0,ae&&(Ue.uRefl.value=ae),Ve()},{once:!0})}let Le=()=>{R&&(pe&&!document.hidden?R.play().catch(()=>{}):R.pause())},Be=new ResizeObserver(U);Be.observe(B),U();let Q=new Lt,Fe=new Lt,Oe=new Lt,Ne=Me=>{Q.set(Me.clientX/window.innerWidth*2-1,1-Me.clientY/window.innerHeight*2)};window.addEventListener("pointermove",Ne,{passive:!0});let Ee=!1,$e=!1,Ze=1/0,ot=0,_t=0,ee=0,we=performance.now(),Pe=Me=>{if(me=0,te||!pe||document.hidden||!Ee)return;if(!$e){if(!_e&&(!R||R.readyState<2))return;Z&&!_e&&(Z.needsUpdate=!0,Ue.uRefl.value=Z)}let Xe=Me-we;we=Me,ee=Xe>24?ee+1:Math.max(0,ee-1),ee>30&&oe>1&&(oe=1,ee=0,K.setPixelRatio(oe),U());let Tt=Number.isFinite(Ze)?(Me-Ze)/1e3:0,bt=pM(Tt/1.4),lr=hM((Tt-1.2)/.6),ar=Ue.uRect.value,Ir=ar.x+(ar.z-ar.x)*W0[0],nt=ar.y+(ar.w-ar.y)*W0[1],ur=1-.4*(xt-1);Ue.uZoom.value=1.2-.2*bt,Ue.uAnchor.value.set(Ir,nt-.14*(1-bt)),Ue.uReveal.value=pM(Tt/1.1),Ue.uLensIn.value=hM((Tt-.6)/.8),Ue.uLockZoom.value=xt,Ue.uLockAnchor.value.set(Ir*ur,nt*ur),Fe.lerp(Q,.07),Ue.uPointer.value.copy(Fe).multiplyScalar(lr),Ue.uScroll.value=Math.min(window.scrollY/window.innerHeight,1.5),Oe.lerp(Q,.07);let qr=Oe.x*lr,gi=Oe.y*lr;(Math.abs(qr-ot)>5e-4||Math.abs(gi-_t)>5e-4)&&(ot=qr,_t=gi,Ue.uTilt.value.set(qr*2.5*Math.PI/180,-gi*2.1*Math.PI/180)),K.render(he,Te),$e||($e=!0,W.style.opacity="1",O.current&&(O.current.style.opacity="0"),le()),me=requestAnimationFrame(Pe)},Ve=()=>{Le(),!me&&Ee&&pe&&!document.hidden&&!te&&(we=performance.now(),me=requestAnimationFrame(Pe))},We=new IntersectionObserver(([Me])=>{pe=Me.isIntersecting,Ve()});We.observe(B),document.addEventListener("visibilitychange",Ve);let ze=Bi.onReveal(()=>{Ze=performance.now(),Ve()});return Promise.all([l,u,d,p,h,f,g].map(Nt)).then(([Me,Xe,Tt,bt,lr,ar,Ir])=>{if(te)return;if(!Me||!Xe||!Tt){B.classList.add("flat-portrait");R?.pause();le();return}Ue.uDiffuse.value=Me,Ue.uDepth.value=Xe,Ue.uAlpha.value=Tt,ae=Ir;let nt=v?UF(v):null;nt&&pt.push(nt),(nt||bt)&&lr&&(Ir||Z)&&(Ue.uMask.value=nt??bt,Ue.uTint.value=lr,Ue.uLogo.value=ar??xe,Ue.uLens.value=1),_e&&Ir&&(Ue.uRefl.value=Ir),Ee=!0,Ve()}),()=>{te=!0,me&&cancelAnimationFrame(me),ze(),Be.disconnect(),We.disconnect(),window.removeEventListener("pointermove",Ne),document.removeEventListener("visibilitychange",Ve),pt.forEach(Me=>{Me.dispose(),Mt&&Me.image instanceof ImageBitmap&&Me.image.close()}),R&&(R.pause(),R.removeAttribute("src"),R.load()),Z?.dispose(),Ie.dispose(),xe.dispose(),He.dispose(),Ge.dispose(),K.dispose(),W.style.opacity="0",O.current&&(O.current.style.opacity="1")}
}
