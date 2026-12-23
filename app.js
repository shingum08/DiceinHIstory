"use strict";(()=>{var cx=Object.defineProperty;var ux=(n,e,t)=>e in n?cx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var re=(n,e,t)=>ux(n,typeof e!="symbol"?e+"":e,t);var Qm=0,Ud=1,Jm=2;var gr=1,Km=2,xo=3,Hs=0,Un=1,Jt=2,yr=0,zs=1,Si=2,Fd=3,Od=4,jm=5;var xr=100,e0=101,t0=102,n0=103,i0=104,s0=200,r0=201,o0=202,a0=203,Bd=204,Hd=205,l0=206,c0=207,u0=208,h0=209,d0=210,f0=211,p0=212,m0=213,g0=214,yc=0,xc=1,vc=2,so=3,_c=4,bc=5,Mc=6,Sc=7,tu=0,y0=1,x0=2,Xi=0,zd=1,Gd=2,Vd=3,Ha=4,Wd=5,$d=6,Xd=7;var qd=300,fs=301,Gs=302,za=303,Ga=304,ro=1e3,Fi=1001,wc=1002,$t=1003,nu=1004;var Yd=1005;var Dn=1006,v0=1007;var vr=1008;var $n=1009,Zd=1010,Qd=1011,vo=1012,iu=1013,wi=1014,ni=1015,Ei=1016,su=1017,ru=1018,_r=1020,Jd=35902,Kd=35899,jd=1021,ef=1022,Ti=1023,Hi=1026,qi=1027,ou=1028,au=1029,Vs=1030,lu=1031;var cu=1033,Va=33776,Wa=33777,$a=33778,Xa=33779,uu=35840,hu=35841,du=35842,fu=35843,pu=36196,mu=37492,gu=37496,yu=37488,xu=37489,qa=37490,vu=37491,_u=37808,bu=37809,Mu=37810,Su=37811,wu=37812,Eu=37813,Tu=37814,Au=37815,Ru=37816,Cu=37817,Pu=37818,Lu=37819,ku=37820,Iu=37821,Du=36492,Nu=36494,Uu=36495,Fu=36283,Ou=36284,Ya=36285,Bu=36286;var ua=2300,Ec=2301,pc=2302,wd=2303,Ed=2400,Td=2401,Ad=2402;var _0=3200;var Za=0,b0=1,Ai="",An="srgb",ha="srgb-linear",da="linear",Et="srgb";var mc=7680;var M0=519,S0=512,w0=513,E0=514,tf=515,T0=516,A0=517,nf=518,sf=519,rf=35044;var of="300 es",hi=2e3,oo=2001;function hx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var dx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dx.Float16Array=Float16Array);function fx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R0(){let n=ao("canvas");return n.style.display="block",n}var hm={},lo=null;function fa(...n){let e="THREE."+n.shift();lo?lo("log",e,...n):console.log(e,...n)}function C0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=C0(n);let e="THREE."+n.shift();if(lo)lo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=C0(n);let e="THREE."+n.shift();if(lo)lo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oi(...n){let e=n.join(" ");e in hm||(hm[e]=!0,je(...n))}function P0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var L0={[yc]:yc,[vc]:Mc,[_c]:_c,[so]:bc,[xc]:xc,[Mc]:vc,[Sc]:Sc,[bc]:so},zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,Tc=180/Math.PI;function Ws(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function px(n,e){return(n%e+e)%e}function Jh(n,e,t){return(1-t)*n+t*e}function Hu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function I0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var df=class df{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};df.prototype.isVector2=!0;var ge=df,en=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*x;m<0&&(h=-h,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ff=class ff{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ff.prototype.isVector3=!0;var C=ff,Kh=new C,dm=new en,pf=class pf{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],v=s[1],T=s[4],w=s[7],E=s[2],S=s[5],y=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*T+l*S,r[6]=o*g+a*w+l*y,r[1]=c*x+u*v+d*E,r[4]=c*m+u*T+d*S,r[7]=c*g+u*w+d*y,r[2]=h*x+f*v+p*E,r[5]=h*m+f*T+p*S,r[8]=h*g+f*w+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+i*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pf.prototype.isMatrix3=!0;var ot=pf,jh=new ot,fm=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mx(){let n={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ha]:{primaries:e,whitePoint:i,transfer:da,toXYZ:fm,fromXYZ:pm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:fm,fromXYZ:pm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var yt=mx();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Or,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Or===void 0&&(Or=ao("canvas")),Or.width=e.width,Or.height=e.height;let s=Or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Or}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gx=0,co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ed(s[o].image)):r.push(ed(s[o]))}else r=ed(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ed(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var yx=0,td=new C,Rn=class n extends zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=Dn,o=vr,a=Ti,l=$n,c=n.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Ws(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=qd;Rn.DEFAULT_ANISOTROPY=1;var mf=class mf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(f+1)/2,E=(g+1)/2,S=(u+h)/4,y=(d+x)/4,_=(p+m)/4;return T>w&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=y/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=_/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mf.prototype.isVector4=!0;var Rt=mf,Rc=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new co(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pa=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var eu=class eu{constructor(e,t,i,s,r,o,a,l,c,u,d,h,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,d,h,f,p,x,m)}set(e,t,i,s,r,o,a,l,c,u,d,h,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,x=c*d;t[0]=h+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xx,e,vx)}lookAt(e,t,i){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),As.crossVectors(i,Jn),As.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),As.crossVectors(i,Jn)),As.normalize(),Fl.crossVectors(Jn,As),s[0]=As.x,s[4]=Fl.x,s[8]=Jn.x,s[1]=As.y,s[5]=Fl.y,s[9]=Jn.y,s[2]=As.z,s[6]=Fl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],T=i[7],w=i[11],E=i[15],S=s[0],y=s[4],_=s[8],P=s[12],R=s[1],N=s[5],F=s[9],D=s[13],B=s[2],$=s[6],Z=s[10],H=s[14],ie=s[3],W=s[7],te=s[11],U=s[15];return r[0]=o*S+a*R+l*B+c*ie,r[4]=o*y+a*N+l*$+c*W,r[8]=o*_+a*F+l*Z+c*te,r[12]=o*P+a*D+l*H+c*U,r[1]=u*S+d*R+h*B+f*ie,r[5]=u*y+d*N+h*$+f*W,r[9]=u*_+d*F+h*Z+f*te,r[13]=u*P+d*D+h*H+f*U,r[2]=p*S+x*R+m*B+g*ie,r[6]=p*y+x*N+m*$+g*W,r[10]=p*_+x*F+m*Z+g*te,r[14]=p*P+x*D+m*H+g*U,r[3]=v*S+T*R+w*B+E*ie,r[7]=v*y+T*N+w*$+E*W,r[11]=v*_+T*F+w*Z+E*te,r[15]=v*P+T*D+w*H+E*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*h,T=a*f-c*d,w=a*h-l*d,E=o*f-c*u,S=o*h-l*u,y=o*d-a*u;return t*(x*v-m*T+g*w)-i*(p*v-m*E+g*S)+s*(p*T-x*E+g*y)-r*(p*w-x*S+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-i*o,T=t*l-s*o,w=t*c-r*o,E=i*l-s*a,S=i*c-r*a,y=s*c-r*l,_=u*x-d*p,P=u*m-h*p,R=u*g-f*p,N=d*m-h*x,F=d*g-f*x,D=h*g-f*m,B=v*D-T*F+w*N+E*R-S*P+y*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/B;return e[0]=(a*D-l*F+c*N)*$,e[1]=(s*F-i*D-r*N)*$,e[2]=(x*y-m*S+g*E)*$,e[3]=(h*S-d*y-f*E)*$,e[4]=(l*R-o*D-c*P)*$,e[5]=(t*D-s*R+r*P)*$,e[6]=(m*w-p*y-g*T)*$,e[7]=(u*y-h*w+f*T)*$,e[8]=(o*F-a*R+c*_)*$,e[9]=(i*R-t*F-r*_)*$,e[10]=(p*S-x*w+g*v)*$,e[11]=(d*w-u*S-f*v)*$,e[12]=(a*P-o*N-l*_)*$,e[13]=(t*N-i*P+s*_)*$,e[14]=(x*T-p*E-m*v)*$,e[15]=(u*E-d*T+h*v)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,x=o*u,m=o*d,g=a*d,v=l*c,T=l*u,w=l*d,E=i.x,S=i.y,y=i.z;return s[0]=(1-(x+g))*E,s[1]=(f+w)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(h+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+T)*y,s[9]=(m-v)*y,s[10]=(1-(h+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Br.set(s[0],s[1],s[2]).length(),a=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=hi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=hi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===hi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===oo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};eu.prototype.isMatrix4=!0;var _t=eu,Br=new C,xi=new _t,xx=new C(0,0,0),vx=new C(1,1,1),As=new C,Fl=new C,Jn=new C,mm=new _t,gm=new en,Gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gm.setFromEuler(this),this.setFromQuaternion(gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_x=0,ym=new C,Hr=new en,is=new _t,Ol=new C,Ko=new C,bx=new C,Mx=new en,xm=new C(1,0,0),vm=new C(0,1,0),_m=new C(0,0,1),bm={type:"added"},Sx={type:"removed"},zr={type:"childadded",child:null},nd={type:"childremoved",child:null},id=!0,sd=!0,yn=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Gi,i=new en,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new ot}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=id,this.matrixWorldAutoUpdate=sd,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(xm,e)}rotateY(e){return this.rotateOnAxis(vm,e)}rotateZ(e){return this.rotateOnAxis(_m,e)}translateOnAxis(e,t){return ym.copy(e).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xm,e)}translateY(e){return this.translateOnAxis(vm,e)}translateZ(e){return this.translateOnAxis(_m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ol.copy(e):Ol.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ko,Ol,this.up):is.lookAt(Ol,Ko,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(is),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bm),zr.child=e,this.dispatchEvent(zr),zr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sx),nd.child=e,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bm),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd=e}};yn.DEFAULT_UP=new C(0,1,0);var Bt=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},D0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},sr={h:0,s:0,l:0};function rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=px(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rd(o,r,e+1/3),this.g=rd(o,r,e),this.b=rd(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let i=D0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return yt.workingToColorSpace(Tn.copy(this),e),Math.round(mt(Tn.r*255,0,255))*65536+Math.round(mt(Tn.g*255,0,255))*256+Math.round(mt(Tn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Tn.copy(this),t);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=An){yt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,i=Tn.g,s=Tn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(sr),vi.s===0&&(vi.h=sr.h),sr.s===0&&(sr.h=vi.h);let i=Jh(vi.h,sr.h,t),s=Jh(vi.s,sr.s,t),r=Jh(vi.l,sr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Je;Je.NAMES=D0;var ga=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new C,ss=new C,od=new C,rs=new C,Gr=new C,Vr=new C,Mm=new C,ad=new C,ld=new C,cd=new C,ud=new Rt,hd=new Rt,dd=new Rt,ho=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_i.subVectors(s,t),ss.subVectors(i,t),od.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(ss),l=_i.dot(od),c=ss.dot(ss),u=ss.dot(od),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return ud.setScalar(0),hd.setScalar(0),dd.setScalar(0),ud.fromBufferAttribute(e,t),hd.fromBufferAttribute(e,i),dd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ud,r.x),o.addScaledVector(hd,r.y),o.addScaledVector(dd,r.z),o}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),ss.subVectors(e,t),_i.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),_i.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Gr.subVectors(s,i),Vr.subVectors(r,i),ad.subVectors(e,i);let l=Gr.dot(ad),c=Vr.dot(ad);if(l<=0&&c<=0)return t.copy(i);ld.subVectors(e,s);let u=Gr.dot(ld),d=Vr.dot(ld);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Gr,o);cd.subVectors(e,r);let f=Gr.dot(cd),p=Vr.dot(cd);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Vr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Mm.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Mm,a);let g=1/(m+x+h);return o=x*g,a=h*g,t.copy(i).addScaledVector(Gr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jo),Hl.subVectors(this.max,jo),Wr.subVectors(e.a,jo),$r.subVectors(e.b,jo),Xr.subVectors(e.c,jo),!fd(Ex,Wr,$r,Xr,Hl)))return!1;Rs.subVectors($r,Wr),Cs.subVectors(Xr,$r),rr.subVectors(Wr,Xr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-rr.z,rr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,rr.z,0,-rr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-rr.y,rr.x,0];return fd(t,Wr,$r,Xr,Hl)?(zl.crossVectors(Rs,Cs),t=[zl.x,zl.y,zl.z],fd(t,Wr,$r,Xr,Hl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new C,new C,new C,new C,new C,new C,new C,new C],bi=new C,Bl=new Vi,Wr=new C,$r=new C,Xr=new C,Rs=new C,Cs=new C,rr=new C,jo=new C,Hl=new C,zl=new C,or=new C,Ex=[1,0,0,0,1,0,0,0,1];function fd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){or.fromArray(n,r);let a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),u=i.dot(or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rn=new C,Gl=new ge,Tx=0,zn=class extends zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):k0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}};var ya=class extends zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xa=class extends zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends zn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ax=new Vi,ea=new C,pd=new C,ks=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ax.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(pd)),this.expandByPoint(ea.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rx=0,ui=new _t,md=new yn,qr=new C,Kn=new Vi,ta=new Vi,Ni=new C,Vl=new C,Wl=new C,xn=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hx(e)?xa:ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vl.addVectors(this.boundingBox.min,Kn.min),Wl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Vl),this.boundingBox.expandByPoint(Wl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Vl.addVectors(Kn.min,ta.min),Wl.addVectors(Kn.max,ta.max),Kn.expandByPoint(Vl),Kn.expandByPoint(Wl)):(Kn.expandByPoint(ta.min),Kn.expandByPoint(ta.max))}Kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ni.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ni));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ni.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(e,c),Ni.add(qr)),s=Math.max(s,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new C,l[P]=new C;let u=new C,d=new C,h=new C,f=new ge,p=new ge,x=new ge,m=new C,g=new C;function v(P,R,N){c[P]=c[R]=c[N]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),d.sub(u),h.sub(u),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(F),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(F),a[P].add(m),a[R].add(m),a[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,R=T.length;P<R;++P){let N=T[P],F=N.start,D=N.count;for(let B=F,$=Math.min(e.count,F+D);B<$;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new C,E=new C,S=new C,y=new C;function _(P){S.fromBufferAttribute(s,P),y.copy(S);let R=a[P];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(y.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(y,w).normalize()),E.crossVectors(y,R);let F=E.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new zn(h,u,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rf,this.updateRanges=[],this.version=0,this.uuid=Ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ws()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var In=new C,va=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?zu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):k0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.data.array)}},gd=new C,Cx=new C,Px=new ot,Mi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gd.subVectors(i,t).cross(Cx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Px.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lx=0,Wi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=zs,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=Hd,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cs=class extends Wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yr,na=new C,Zr=new C,Qr=new C,Jr=new ge,ia=new ge,N0=new _t,$l=new C,sa=new C,Xl=new C,wm=new ge,yd=new ge,Em=new ge,Is=class extends yn{constructor(e=new cs){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new xn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pc(t,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new va(i,3,0,!1)),Yr.setAttribute("uv",new va(i,2,3,!1))}this.geometry=Yr,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),N0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Qr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ql($l.set(-.5,-.5,0),Qr,o,Zr,s,r),ql(sa.set(.5,-.5,0),Qr,o,Zr,s,r),ql(Xl.set(.5,.5,0),Qr,o,Zr,s,r),wm.set(0,0),yd.set(1,0),Em.set(1,1);let a=e.ray.intersectTriangle($l,sa,Xl,!1,na);if(a===null&&(ql(sa.set(-.5,.5,0),Qr,o,Zr,s,r),yd.set(0,1),a=e.ray.intersectTriangle($l,Xl,sa,!1,na),a===null))return;let l=e.ray.origin.distanceTo(na);l<e.near||l>e.far||t.push({distance:l,point:na.clone(),uv:ho.getInterpolation(na,$l,sa,Xl,wm,yd,Em,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ql(n,e,t,i,s,r){Jr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ia.x=r*Jr.x-s*Jr.y,ia.y=s*Jr.x+r*Jr.y):ia.copy(Jr),n.copy(e),n.x+=ia.x,n.y+=ia.y,n.applyMatrix4(N0)}var as=new C,xd=new C,Yl=new C,Zl=new C,Lc=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xd.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(xd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=Zl.dot(this.direction),l=-Zl.dot(Yl),c=Zl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xd).addScaledVector(Yl,h),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(u),y,_,P,R,N,F,D,B,$,Z,H,ie;if(w>=E&&w>=S?(P=l,F=d,$=p,ie=g,l>=0?(y=c,_=u,R=h,N=f,D=x,B=m,Z=v,H=T):(y=u,_=c,R=f,N=h,D=m,B=x,Z=T,H=v)):E>=S?(P=c,F=h,$=x,ie=v,c>=0?(y=u,_=l,R=f,N=d,D=m,B=p,Z=T,H=g):(y=l,_=u,R=d,N=f,D=p,B=m,Z=g,H=T)):(P=u,F=f,$=m,ie=T,u>=0?(y=l,_=c,R=d,N=h,D=p,B=x,Z=g,H=v):(y=c,_=l,R=h,N=d,D=x,B=p,Z=v,H=g)),P===0)return null;let W=y/P,te=_/P,U=1/P,Y=R-W*F,le=N-te*F,O=D-W*$,se=B-te*$,fe=Z-W*ie,be=H-te*ie,ce=fe*se-be*O,De=Y*be-le*fe,J=O*le-se*Y;if(s){if(ce<0||De<0||J<0)return null}else if((ce<0||De<0||J<0)&&(ce>0||De>0||J>0))return null;let Q=ce+De+J;if(Q===0)return null;let me=U*(ce*F+De*$+J*ie);return(Q>0?me<0:me>0)?null:this.at(me/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tm=new _t,ar=new Lc,Ql=new ks,Am=new C,Jl=new C,Kl=new C,jl=new C,Rm=new C,Cm=new C,Pm=new C,ec=new ge,tc=new ge,nc=new ge,vd=new Rt,ic=new Rt,Lm=new C,sc=new C,qe=class extends yn{constructor(e=new xn,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ic.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(vd.fromBufferAttribute(o[c],t),a?ic.addScaledVector(vd,d):ic.addScaledVector(vd.sub(i),d))}i.add(ic)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Ql.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Ql,Am)===null||ar.origin.distanceToSquared(Am)>(e.far-e.near)**2))&&(Tm.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Tm),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,E=T;w<E;w+=3){let S=a.getX(w),y=a.getX(w+1),_=a.getX(w+2);s=rc(this,g,e,i,c,u,d,S,y,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),w=a.getX(m+2);s=rc(this,o,e,i,c,u,d,v,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=v,E=T;w<E;w+=3){let S=w,y=w+1,_=w+2;s=rc(this,g,e,i,c,u,d,S,y,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,T=m+1,w=m+2;s=rc(this,o,e,i,c,u,d,v,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function kx(n,e,t,i,s,r,o,a){let l;if(e.side===Un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Hs,a),l===null)return null;sc.copy(a),sc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(sc);return c<t.near||c>t.far?null:{distance:c,point:sc.clone(),object:n}}function rc(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Jl),n.getVertexAttribute("position",l,Kl),n.getVertexAttribute("position",c,jl);let u=kx(n,e,t,i,Jl,Kl,jl,Lm);if(u){let d=new C;ho.getBarycoord(Lm,Jl,Kl,jl,d),s&&(n.getVertexAttribute("uv",a,ec),n.getVertexAttribute("uv",l,tc),n.getVertexAttribute("uv",c,nc),u.uv=new ge().addScaledVector(ec,d.x).addScaledVector(tc,d.y).addScaledVector(nc,d.z)),r&&(n.getVertexAttribute("uv1",a,ec),n.getVertexAttribute("uv1",l,tc),n.getVertexAttribute("uv1",c,nc),u.uv1=new ge().addScaledVector(ec,d.x).addScaledVector(tc,d.y).addScaledVector(nc,d.z)),o&&(n.getVertexAttribute("normal",a,Rm),n.getVertexAttribute("normal",l,Cm),n.getVertexAttribute("normal",c,Pm),u.normal=new C().addScaledVector(Rm,d.x).addScaledVector(Cm,d.y).addScaledVector(Pm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};ho.getNormal(Jl,Kl,jl,h.normal),u.face=h,u.barycoord=d}return u}var Ds=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=$t,u=$t,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends zn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new _t,km=new _t,oc=[],Im=new Vi,Ix=new _t,ra=new qe,oa=new ks,us=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),Im.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),oa.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(i),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),km.multiplyMatrices(i,Kr),ra.matrixWorld=km,ra.raycast(e,oc);for(let o=0,a=oc.length;o<a;o++){let l=oc[o];l.instanceId=r,l.object=this,t.push(l)}oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,ou,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lr=new ks,Dx=new ge(.5,.5),ac=new C,Ns=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,g-p,E-v).normalize(),s[1].setComponents(c+o,f+u,g+p,E+v).normalize(),s[2].setComponents(c+a,f+d,g+x,E+T).normalize(),s[3].setComponents(c-a,f-d,g-x,E-T).normalize(),i)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,f-h,g-m,E-w).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-w).normalize(),t===hi)s[5].setComponents(c+l,f+h,g+m,E+w).normalize();else if(t===oo)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=Dx.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ac.x=s.normal.x>0?e.max.x:e.min.x,ac.y=s.normal.y>0?e.max.y:e.min.y,ac.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dm=new _t,kc=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ns),i[s].setFromProjectionMatrix(Dm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ba=class extends Rn{constructor(e=[],t=fs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends Rn{constructor(e,t,i=wi,s,r,o,a=$t,l=$t,c,u=Hi,d=1){if(u!==Hi&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends hs{constructor(e,t=wi,i=fs,s,r,o=$t,a=$t,l,c=Hi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gn=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function p(x,m,g,v,T,w,E,S,y,_,P){let R=w/y,N=E/_,F=w/2,D=E/2,B=S/2,$=y+1,Z=_+1,H=0,ie=0,W=new C;for(let te=0;te<Z;te++){let U=te*N-D;for(let Y=0;Y<$;Y++){let le=Y*R-F;W[x]=le*v,W[m]=U*T,W[g]=B,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=S>0?1:-1,u.push(W.x,W.y,W.z),d.push(Y/y),d.push(1-te/_),H+=1}}for(let te=0;te<_;te++)for(let U=0;U<y;U++){let Y=h+U+$*te,le=h+U+$*(te+1),O=h+(U+1)+$*(te+1),se=h+(U+1)+$*te;l.push(Y,le,se),l.push(le,O,se),ie+=6}a.addGroup(f,ie,P),f+=ie,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $i=class n extends xn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vn=class n extends xn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,x=[],m=i/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function v(){let w=new C,E=new C,S=0,y=(t-e)/i;for(let _=0;_<=r;_++){let P=[],R=_/r,N=R*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,B=D*l+a,$=Math.sin(B),Z=Math.cos(B);E.x=N*$,E.y=-R*i+m,E.z=N*Z,d.push(E.x,E.y,E.z),w.set($,y,Z).normalize(),h.push(w.x,w.y,w.z),f.push(D,1-R),P.push(p++)}x.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let R=x[P][_],N=x[P+1][_],F=x[P+1][_+1],D=x[P][_+1];(e>0||P!==0)&&(u.push(R,N,D),S+=3),(t>0||P!==r-1)&&(u.push(N,F,D),S+=3)}c.addGroup(g,S,0),g+=S}function T(w){let E=p,S=new ge,y=new C,_=0,P=w===!0?e:t,R=w===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let F=0;F<=s;F++){let B=F/s*l+a,$=Math.cos(B),Z=Math.sin(B);y.x=P*Z,y.y=m*R,y.z=P*$,d.push(y.x,y.y,y.z),h.push(0,R,0),S.x=$*.5+.5,S.y=Z*.5*R+.5,f.push(S.x,S.y),p++}for(let F=0;F<s;F++){let D=E+F,B=N+F;w===!0?u.push(B,B+1,D):u.push(B+1,B,D),_+=3}c.addGroup(g,_,w===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cr=class n extends Vn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],o=[],a=new C,l=new _t;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fo=class extends ei{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ic=class extends fo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Nm=new C,Um=new C,_d=new af,bd=new af,Md=new af,Dc=class extends ei{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Um.subVectors(s[0],s[1]).add(s[0]),c=Um);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Nm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Nm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),_d.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,x,m),bd.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,x,m),Md.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(_d.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),bd.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Md.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(_d.calc(l),bd.calc(l),Md.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Nx(n,e){let t=1-n;return t*t*e}function Ux(n,e){return 2*(1-n)*n*e}function Fx(n,e){return n*n*e}function la(n,e,t,i){return Nx(n,e)+Ux(n,t)+Fx(n,i)}function Ox(n,e){let t=1-n;return t*t*t*e}function Bx(n,e){let t=1-n;return 3*t*t*n*e}function Hx(n,e){return 3*(1-n)*n*n*e}function zx(n,e){return n*n*n*e}function ca(n,e,t,i,s){return Ox(n,e)+Bx(n,t)+Hx(n,i)+zx(n,s)}var Ea=class extends ei{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends ei{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y),ca(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends ei{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends ei{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends ei{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends ei{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Fm(a,l.x,c.x,u.x,d.x),Fm(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Rd=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Dc,CubicBezierCurve:Ea,CubicBezierCurve3:Nc,EllipseCurve:fo,LineCurve:Ta,LineCurve3:Uc,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Fc,SplineCurve:Ra}),Oc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Rd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ds=class extends Oc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ta(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Aa(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ea(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ra(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new fo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ur=class extends ds{constructor(e){super(e),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ds().fromJSON(s))}return this}};function Gx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=U0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=qx(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=n[h],p=n[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ca(r,o,t,a,l,c,0),o}function U0(n,e,t,i,s){let r;if(s===sv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Om(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Om(o/i|0,n[o],n[o+1],r);return r&&po(r,r.next)&&(La(r),r=r.next),r}function hr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(po(t,t.next)||Wt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ca(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Kx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Wx(n,i,s,r):Vx(n)){e.push(l.i,n.i,c.i),La(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$x(hr(n),e),Ca(n,e,t,i,s,r,2)):o===2&&Xx(n,e,t,i,s,r):Ca(hr(n),e,t,i,s,r,1);break}}}function Vx(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&aa(s,a,r,l,o,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),x=Math.max(a,l,c),m=Math.max(u,d,h),g=Cd(f,p,e,t,i),v=Cd(x,m,e,t,i),T=n.prevZ,w=n.nextZ;for(;T&&T.z>=g&&w&&w.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&aa(a,u,l,d,c,h,T.x,T.y)&&Wt(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&aa(a,u,l,d,c,h,w.x,w.y)&&Wt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&aa(a,u,l,d,c,h,T.x,T.y)&&Wt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&aa(a,u,l,d,c,h,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function $x(n,e){let t=n;do{let i=t.prev,s=t.next.next;!po(i,s)&&O0(i,t,t.next,s)&&Pa(i,s)&&Pa(s,i)&&(e.push(i.i,t.i,s.i),La(t),La(t.next),t=n=s),t=t.next}while(t!==n);return hr(t)}function Xx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tv(o,a)){let l=B0(o,a);o=hr(o,o.next),l=hr(l,l.next),Ca(o,e,t,i,s,r,0),Ca(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qx(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=U0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ev(c))}s.sort(Yx);for(let r=0;r<s.length;r++)t=Zx(s[r],t);return t}function Yx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Zx(n,e){let t=Qx(n,e);if(!t)return e;let i=B0(t,n);return hr(i,i.next),hr(t,t.next)}function Qx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(po(n,t))return t;do{if(po(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&F0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Pa(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Jx(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Jx(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Kx(n,e,t,i){let s=n;do s.z===0&&(s.z=Cd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jx(s)}function jx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Cd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ev(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function F0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function aa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&F0(n,e,t,i,s,r,o,a)}function tv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nv(n,e)&&(Pa(n,e)&&Pa(e,n)&&iv(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||po(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function po(n,e){return n.x===e.x&&n.y===e.y}function O0(n,e,t,i){let s=cc(Wt(n,e,t)),r=cc(Wt(n,e,i)),o=cc(Wt(t,i,n)),a=cc(Wt(t,i,e));return!!(s!==r&&o!==a||s===0&&lc(n,t,e)||r===0&&lc(n,i,e)||o===0&&lc(t,n,i)||a===0&&lc(t,e,i))}function lc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cc(n){return n>0?1:n<0?-1:0}function nv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&O0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Pa(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function iv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function B0(n,e){let t=Pd(n.i,n.x,n.y),i=Pd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Om(n,e,t,i){let s=Pd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function La(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ld=class{static triangulate(e,t,i=2){return Gx(e,t,i)}},Bi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Bm(e),Hm(i,e);let o=e.length;t.forEach(Bm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hm(i,t[l]);let a=Ld.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ka=class n extends xn{constructor(e=new ur([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rv,T,w=!1,E,S,y,_;if(g){T=g.getSpacedPoints(u),w=!0,h=!1;let V=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,V),S=new C,y=new C,_=new C}h||(m=0,f=0,p=0,x=0);let P=a.extractPoints(c),R=P.shape,N=P.holes;!Bi.isClockWise(R)&&(R=R.reverse());for(let V=0,ae=N.length;V<ae;V++){let K=N[V];Bi.isClockWise(K)&&(N[V]=K.reverse())}function D(V){let K=10000000000000001e-36,xe=V[0];for(let ye=1;ye<=V.length;ye++){let nt=ye%V.length,Ge=V[nt],Xe=Ge.x-xe.x,Ke=Ge.y-xe.y,at=Xe*Xe+Ke*Ke,k=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(xe.x),Math.abs(xe.y)),qt=K*k*k;if(at<=qt){V.splice(nt,1),ye--;continue}xe=Ge}}D(R),N.forEach(D);let B=N.length,$=R;for(let V=0;V<B;V++){let ae=N[V];R=R.concat(ae)}function Z(V,ae,K){return ae||Qe("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(ae,K)}let H=R.length;function ie(V,ae,K){let xe,ye,nt,Ge=V.x-ae.x,Xe=V.y-ae.y,Ke=K.x-V.x,at=K.y-V.y,k=Ge*Ge+Xe*Xe,qt=Ge*at-Xe*Ke;if(Math.abs(qt)>Number.EPSILON){let ut=Math.sqrt(k),It=Math.sqrt(Ke*Ke+at*at),Me=ae.x-Xe/ut,Yt=ae.y+Ge/ut,Ze=K.x-at/It,st=K.y+Ke/It,A=((Ze-Me)*at-(st-Yt)*Ke)/(Ge*at-Xe*Ke);xe=Me+Ge*A-V.x,ye=Yt+Xe*A-V.y;let b=xe*xe+ye*ye;if(b<=2)return new ge(xe,ye);nt=Math.sqrt(b/2)}else{let ut=!1;Ge>Number.EPSILON?Ke>Number.EPSILON&&(ut=!0):Ge<-Number.EPSILON?Ke<-Number.EPSILON&&(ut=!0):Math.sign(Xe)===Math.sign(at)&&(ut=!0),ut?(xe=-Xe,ye=Ge,nt=Math.sqrt(k)):(xe=Ge,ye=Xe,nt=Math.sqrt(k/2))}return new ge(xe/nt,ye/nt)}let W=[];for(let V=0,ae=$.length,K=ae-1,xe=V+1;V<ae;V++,K++,xe++)K===ae&&(K=0),xe===ae&&(xe=0),W[V]=ie($[V],$[K],$[xe]);let te=[],U,Y=W.concat();for(let V=0,ae=B;V<ae;V++){let K=N[V];U=[];for(let xe=0,ye=K.length,nt=ye-1,Ge=xe+1;xe<ye;xe++,nt++,Ge++)nt===ye&&(nt=0),Ge===ye&&(Ge=0),U[xe]=ie(K[xe],K[nt],K[Ge]);te.push(U),Y=Y.concat(U)}let le;if(m===0)le=Bi.triangulateShape($,N);else{let V=[],ae=[];for(let K=0;K<m;K++){let xe=K/m,ye=f*Math.cos(xe*Math.PI/2),nt=p*Math.sin(xe*Math.PI/2)+x;for(let Ge=0,Xe=$.length;Ge<Xe;Ge++){let Ke=Z($[Ge],W[Ge],nt);De(Ke.x,Ke.y,-ye),xe===0&&V.push(Ke)}for(let Ge=0,Xe=B;Ge<Xe;Ge++){let Ke=N[Ge];U=te[Ge];let at=[];for(let k=0,qt=Ke.length;k<qt;k++){let ut=Z(Ke[k],U[k],nt);De(ut.x,ut.y,-ye),xe===0&&at.push(ut)}xe===0&&ae.push(at)}}le=Bi.triangulateShape(V,ae)}let O=le.length,se=p+x;for(let V=0;V<H;V++){let ae=h?Z(R[V],Y[V],se):R[V];w?(y.copy(E.normals[0]).multiplyScalar(ae.x),S.copy(E.binormals[0]).multiplyScalar(ae.y),_.copy(T[0]).add(y).add(S),De(_.x,_.y,_.z)):De(ae.x,ae.y,0)}for(let V=1;V<=u;V++)for(let ae=0;ae<H;ae++){let K=h?Z(R[ae],Y[ae],se):R[ae];w?(y.copy(E.normals[V]).multiplyScalar(K.x),S.copy(E.binormals[V]).multiplyScalar(K.y),_.copy(T[V]).add(y).add(S),De(_.x,_.y,_.z)):De(K.x,K.y,d/u*V)}for(let V=m-1;V>=0;V--){let ae=V/m,K=f*Math.cos(ae*Math.PI/2),xe=p*Math.sin(ae*Math.PI/2)+x;for(let ye=0,nt=$.length;ye<nt;ye++){let Ge=Z($[ye],W[ye],xe);De(Ge.x,Ge.y,d+K)}for(let ye=0,nt=N.length;ye<nt;ye++){let Ge=N[ye];U=te[ye];for(let Xe=0,Ke=Ge.length;Xe<Ke;Xe++){let at=Z(Ge[Xe],U[Xe],xe);w?De(at.x,at.y+T[u-1].y,T[u-1].x+K):De(at.x,at.y,d+K)}}}fe(),be();function fe(){let V=s.length/3;if(h){let ae=0,K=H*ae;for(let xe=0;xe<O;xe++){let ye=le[xe];J(ye[2]+K,ye[1]+K,ye[0]+K)}ae=u+m*2,K=H*ae;for(let xe=0;xe<O;xe++){let ye=le[xe];J(ye[0]+K,ye[1]+K,ye[2]+K)}}else{for(let ae=0;ae<O;ae++){let K=le[ae];J(K[2],K[1],K[0])}for(let ae=0;ae<O;ae++){let K=le[ae];J(K[0]+H*u,K[1]+H*u,K[2]+H*u)}}i.addGroup(V,s.length/3-V,0)}function be(){let V=s.length/3,ae=0;ce($,ae),ae+=$.length;for(let K=0,xe=N.length;K<xe;K++){let ye=N[K];ce(ye,ae),ae+=ye.length}i.addGroup(V,s.length/3-V,1)}function ce(V,ae){let K=V.length;for(;--K>=0;){let xe=K,ye=K-1;ye<0&&(ye=V.length-1);for(let nt=0,Ge=u+m*2;nt<Ge;nt++){let Xe=H*nt,Ke=H*(nt+1),at=ae+xe+Xe,k=ae+ye+Xe,qt=ae+ye+Ke,ut=ae+xe+Ke;Q(at,k,qt,ut)}}}function De(V,ae,K){l.push(V),l.push(ae),l.push(K)}function J(V,ae,K){me(V),me(ae),me(K);let xe=s.length/3,ye=v.generateTopUV(i,s,xe-3,xe-2,xe-1);Pe(ye[0]),Pe(ye[1]),Pe(ye[2])}function Q(V,ae,K,xe){me(V),me(ae),me(xe),me(ae),me(K),me(xe);let ye=s.length/3,nt=v.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);Pe(nt[0]),Pe(nt[1]),Pe(nt[3]),Pe(nt[1]),Pe(nt[2]),Pe(nt[3])}function me(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function Pe(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ov(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Rd[s.type]().fromJSON(s)),new n(i,e.options)}},rv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-d),new ge(h,1-p),new ge(x,1-g)]:[new ge(a,1-l),new ge(u,1-d),new ge(f,1-p),new ge(m,1-g)]}};function ov(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vn=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let T=0;T<c;T++){let w=T*d-r;p.push(w,-v,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,w=v+c*(g+1),E=v+1+c*(g+1),S=v+1+c*g;f.push(T,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class n extends xn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new C,p=new ge;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,T=v,w=v+i+1,E=v+i+2,S=v+1;a.push(T,w,S),a.push(w,E,S)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var dr=class n extends xn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],T=g/i,w=o+T*a,E=e*Math.cos(w),S=Math.sqrt(e*e-E*E),y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let P=_/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=E,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(P+y,1-T),v.push(c++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=u[g][v+1],w=u[g][v],E=u[g+1][v],S=u[g+1][v+1];(g!==0||o>0)&&f.push(T,w,S),(g!==i-1||l<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Us=class n extends xn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new C,f=new C,p=new C;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,w=(s+1)*x+m;l.push(g,v,w),l.push(v,T,w)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function br(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(zm(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(zm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=br(n[t]);for(let s in i)e[s]=i[s]}return e}function zm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function av(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var H0={clone:br,merge:Cn},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=av(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bc=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var dn=class extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=tu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hc=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zc=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ed,endingEnd:Ed}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Td:r=e,a=2*t-i;break;case Ad:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Td:o=e,l=2*i-t;break;case Ad:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,w=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+v*o[c+E]+T*o[l+E]+w*o[d+E];return r}},Vc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Wc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$c=class extends Fs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*h+p*2,v=d[g],T=d[g+1],w=e*h+p*2,E=u[w],S=u[w+1],y=hv(i,t,v,E,s);r[p]=z0(y,x,T,S,m)}return r}};function z0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function uv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=z0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=uv(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),uc(e.settings)&&(i.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case Ec:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break;case wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;uc(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;uc(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let x=t[d+p];if(x!==t[h+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ec;var Os=class extends ti{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ua;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ti{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ua;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Zc.prototype.ValueTypeName="vector";var gc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Wm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Wm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Wm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},G0=new Qc,mo=class{constructor(e){this.manager=e!==void 0?e:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=new WeakMap,Jc=class extends mo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=eo.get(o);d===void 0&&(d=[],eo.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=ao("img");function l(){u(),t&&t(this);let d=eo.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}eo.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),gc.remove(`image:${e}`);let h=eo.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}eo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Na=class extends mo{constructor(e){super(e)}load(e,t,i,s){let r=new Rn,o=new Jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},go=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sd=new _t,$m=new C,Xm=new C,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$m.setFromMatrixPosition(e.matrixWorld),t.position.copy($m),Xm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=new C,dc=new en,Ui=new C,Fa=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hc,dc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,dc,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(hc,dc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hc,dc,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new C,qm=new ge,Ym=new ge,hn=class extends Fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tc*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,qm,Ym),t.subVectors(Ym,qm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var kd=class extends Ua{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},pr=class extends go{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Oa=class extends Fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Id=class extends Ua{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Id}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var to=-90,no=1,yo=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(to,no,e,t);s.layers=this.layers,this.add(s);let r=new hn(to,no,e,t);r.layers=this.layers,this.add(r);let o=new hn(to,no,e,t);o.layers=this.layers,this.add(o);let a=new hn(to,no,e,t);a.layers=this.layers,this.add(a);let l=new hn(to,no,e,t);l.layers=this.layers,this.add(l);let c=new hn(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Kc=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cf="\\[\\]\\.:\\/",dv=new RegExp("["+cf+"]","g"),uf="[^"+cf+"]",fv="[^"+cf.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",uf),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),xv=new RegExp("^"+pv+mv+gv+yv+"$"),vv=["material","materials","bones","map"],fc=["__proto__","constructor","prototype"],Dd=class{constructor(e,t,i){let s=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=xv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(fc.includes(i)||fc.includes(t.objectIndex)||fc.includes(s)||fc.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Dd;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PE=new Float32Array(1);var gf=class gf{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};gf.prototype.isMatrix2=!0;var Nd=gf,Zm=new ge,jc=class{constructor(e=new ge(1/0,1/0),t=new ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Ba=class{constructor(){this.type="ShapePath",this.color=new Je,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ds,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,s){return this.currentPath.quadraticCurveTo(e,t,i,s),this}bezierCurveTo(e,t,i,s,r,o){return this.currentPath.bezierCurveTo(e,t,i,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new ge);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],m=l[(p+1)%f];if(x.y>d!=m.y>d){let g=x.x+(d-x.y)*(m.x-x.x)/(m.y-x.y);h.push(g)}}return h.length>1&&(h.sort((p,x)=>p-x),u.x=(h[0]+h[1])/2),u}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(je('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let s=i==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=Bi.area(c);if(u===0)continue;let d=new jc;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ur;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let u=new ds;u.curves=l.subPath.curves,c.holes.push(u)}return o}};function hf(n,e,t,i){let s=_v(i);switch(t){case jd:return n*e;case ou:return n*e/s.components*s.byteLength;case au:return n*e/s.components*s.byteLength;case Vs:return n*e*2/s.components*s.byteLength;case lu:return n*e*2/s.components*s.byteLength;case ef:return n*e*3/s.components*s.byteLength;case Ti:return n*e*4/s.components*s.byteLength;case cu:return n*e*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hu:case fu:return Math.max(n,16)*Math.max(e,8)/4;case uu:case du:return Math.max(n,8)*Math.max(e,8)/2;case pu:case mu:case yu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gu:case qa:case vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ku:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Du:case Nu:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fu:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ya:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _v(n){switch(n){case $n:case Zd:return{byteLength:1,components:1};case vo:case Qd:case Ei:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case wi:case iu:case ni:return{byteLength:4,components:1};case Jd:case Kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ug(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mv(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,p_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,__=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,b_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,M_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U_=`#if defined( USE_MORPHCOLORS )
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
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,B_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ab=`float getShadowMask() {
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
}`,lb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,db=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sb=`uniform sampler2D t2D;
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Cb=`#if DEPTH_PACKING == 3200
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
}`,Pb=`#define DISTANCE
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
}`,Lb=`#define DISTANCE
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`uniform float scale;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Ob=`#define LAMBERT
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
}`,Bb=`#define LAMBERT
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
}`,Hb=`#define MATCAP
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
}`,zb=`#define MATCAP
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
}`,Gb=`#define NORMAL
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
}`,Vb=`#define NORMAL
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
}`,Wb=`#define PHONG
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
}`,$b=`#define PHONG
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
}`,Xb=`#define STANDARD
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
}`,qb=`#define STANDARD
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
}`,Yb=`#define TOON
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
}`,Zb=`#define TOON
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
}`,Qb=`uniform float size;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,Kb=`#include <common>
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
}`,jb=`uniform vec3 color;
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
}`,eM=`uniform float rotation;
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
}`,tM=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Sv,alphahash_pars_fragment:wv,alphamap_fragment:Ev,alphamap_pars_fragment:Tv,alphatest_fragment:Av,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Pv,batching_pars_vertex:Lv,batching_vertex:kv,begin_vertex:Iv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:Hv,clipping_planes_vertex:zv,color_fragment:Gv,color_pars_fragment:Vv,color_pars_vertex:Wv,color_vertex:$v,common:Xv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Yv,displacementmap_vertex:Zv,emissivemap_fragment:Qv,emissivemap_pars_fragment:Jv,colorspace_fragment:Kv,colorspace_pars_fragment:jv,envmap_fragment:e_,envmap_common_pars_fragment:t_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:u_,lights_lambert_fragment:h_,lights_lambert_pars_fragment:d_,lights_pars_begin:f_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:y_,lights_phong_pars_fragment:x_,lights_physical_fragment:v_,lights_physical_pars_fragment:__,lights_fragment_begin:b_,lights_fragment_maps:M_,lights_fragment_end:S_,lightprobes_pars_fragment:w_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:P_,map_particle_fragment:L_,map_particle_pars_fragment:k_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:D_,morphinstance_vertex:N_,morphcolor_vertex:U_,morphnormal_vertex:F_,morphtarget_pars_vertex:O_,morphtarget_vertex:B_,normal_fragment_begin:H_,normal_fragment_maps:z_,normal_pars_fragment:G_,normal_pars_vertex:V_,normal_vertex:W_,normalmap_pars_fragment:$_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:Z_,opaque_fragment:Q_,packing:J_,premultiplied_alpha_fragment:K_,project_vertex:j_,dithering_fragment:eb,dithering_pars_fragment:tb,roughnessmap_fragment:nb,roughnessmap_pars_fragment:ib,shadowmap_pars_fragment:sb,shadowmap_pars_vertex:rb,shadowmap_vertex:ob,shadowmask_pars_fragment:ab,skinbase_vertex:lb,skinning_pars_vertex:cb,skinning_vertex:ub,skinnormal_vertex:hb,specularmap_fragment:db,specularmap_pars_fragment:fb,tonemapping_fragment:pb,tonemapping_pars_fragment:mb,transmission_fragment:gb,transmission_pars_fragment:yb,uv_pars_fragment:xb,uv_pars_vertex:vb,uv_vertex:_b,worldpos_vertex:bb,background_vert:Mb,background_frag:Sb,backgroundCube_vert:wb,backgroundCube_frag:Eb,cube_vert:Tb,cube_frag:Ab,depth_vert:Rb,depth_frag:Cb,distance_vert:Pb,distance_frag:Lb,equirect_vert:kb,equirect_frag:Ib,linedashed_vert:Db,linedashed_frag:Nb,meshbasic_vert:Ub,meshbasic_frag:Fb,meshlambert_vert:Ob,meshlambert_frag:Bb,meshmatcap_vert:Hb,meshmatcap_frag:zb,meshnormal_vert:Gb,meshnormal_frag:Vb,meshphong_vert:Wb,meshphong_frag:$b,meshphysical_vert:Xb,meshphysical_frag:qb,meshtoon_vert:Yb,meshtoon_frag:Zb,points_vert:Qb,points_frag:Jb,shadow_vert:Kb,shadow_frag:jb,sprite_vert:eM,sprite_frag:tM},Ka=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:yr});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===vr&&(t.minFilter=Dn),new yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Wu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yo(1,10,null),this._boxMesh=new qe(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===fs||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $u(n,e,t){return new Ka(n,{minFilter:vr,generateMipmaps:e,type:Ei,colorSpace:ha,depthBuffer:t})}function Mo(n,e,t){return new Wn({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Un,blending:yr,depthTest:!1,depthWrite:!1})}function V0(n){return Mo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(n){return Mo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nM=256,$0=256,iM=512,vf=class{constructor(e){this._cubeMapGenerator=new Wu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Hu(6/r),16),nM),a=Math.min(2*o,$0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=$u(o,!1,!1),i.texture.minFilter=Dn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fs||e.mapping===Gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Hu(s),$0),iM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$u(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sM(){return Mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Zi={basic:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Cn([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Cn([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Cn([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Cn([Ie.lights,Ie.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Zi.physical={uniforms:Cn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Gu={r:0,b:0,g:0},rM=new _t,hg=new ot;hg.set(-1,0,0,0,1,0,0,0,1);function oM(n,e,t,i,s,r){let o=new Je(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let y=S.mapping;(y===fs||y===Gs||y===za||y===Ga)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){let S=E.background,y=f.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(E,y));let _=E.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==_){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new vf(n)),y.renderTarget=p.fromTexture(S,_,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=_}return y.renderTarget.texture}function g(E){let S=!1,y=x(E);y===null?T(o,a):y&&y.isColor&&(T(y,1),S=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new qe(new Gn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:br(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hg),c.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,(u!==y||d!==y.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new qe(new vn(2,2),new Wn({name:"BackgroundMaterial",uniforms:br(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,S){E.getRGB(Gu,lf(n)),t.buffers.color.setClear(Gu.r,Gu.g,Gu.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:v,dispose:w}}function aM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(N,F,D,B,$){let Z=!1,H=d(N,B,D,F);r!==H&&(r=H,c(r.object)),Z=f(N,B,D,$),Z&&p(N,B,D,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,w(N,F,D,B),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,F,D,B){let $=B.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let H=N.isInstancedMesh===!0?N.id:0,ie=Z[H];ie===void 0&&(ie={},Z[H]=ie);let W=ie[D.id];W===void 0&&(W={},ie[D.id]=W);let te=W[$];return te===void 0&&(te=h(l()),W[$]=te),te}function h(N){let F=[],D=[],B=[];for(let $=0;$<t;$++)F[$]=0,D[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,F,D,B){let $=r.attributes,Z=F.attributes,H=0,ie=D.getAttributes();for(let W in ie)if(ie[W].location>=0){let U=$[W],Y=Z[W];if(Y===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),U===void 0||U.attribute!==Y||Y&&U.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(N,F,D,B){let $={},Z=F.attributes,H=0,ie=D.getAttributes();for(let W in ie)if(ie[W].location>=0){let U=Z[W];U===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(U=N.instanceColor));let Y={};Y.attribute=U,U&&U.data&&(Y.data=U.data),$[W]=Y,H++}r.attributes=$,r.attributesNum=H,r.index=B}function x(){let N=r.newAttributes;for(let F=0,D=N.length;F<D;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let D=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;D[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),$[N]!==F&&(n.vertexAttribDivisor(N,F),$[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let D=0,B=F.length;D<B;D++)F[D]!==N[D]&&(n.disableVertexAttribArray(D),F[D]=0)}function T(N,F,D,B,$,Z,H){H===!0?n.vertexAttribIPointer(N,F,D,$,Z):n.vertexAttribPointer(N,F,D,B,$,Z)}function w(N,F,D,B){x();let $=B.attributes,Z=D.getAttributes(),H=F.defaultAttributeValues;for(let ie in Z){let W=Z[ie];if(W.location>=0){let te=$[ie];if(te===void 0&&(ie==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),ie==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),te!==void 0){let U=te.normalized,Y=te.itemSize,le=e.get(te);if(le===void 0)continue;let O=le.buffer,se=le.type,fe=le.bytesPerElement,be=se===n.INT||se===n.UNSIGNED_INT||te.gpuType===iu;if(te.isInterleavedBufferAttribute){let ce=te.data,De=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,J=te.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)g(W.location+Q,ce.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,O);for(let Q=0;Q<W.locationSize;Q++)T(W.location+Q,Y/W.locationSize,se,U,De*fe,(J+Y/W.locationSize*Q)*fe,be)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce,te.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ce=0;ce<W.locationSize;ce++)T(W.location+ce,Y/W.locationSize,se,U,Y*fe,Y/W.locationSize*ce*fe,be)}}else if(H!==void 0){let U=H[ie];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(W.location,U);break;case 3:n.vertexAttrib3fv(W.location,U);break;case 4:n.vertexAttrib4fv(W.location,U);break;default:n.vertexAttrib1fv(W.location,U)}}}}v()}function E(){P();for(let N in i){let F=i[N];for(let D in F){let B=F[D];for(let $ in B){let Z=B[$];for(let H in Z)u(Z[H].object),delete Z[H];delete B[$]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let D in F){let B=F[D];for(let $ in B){let Z=B[$];for(let H in Z)u(Z[H].object),delete Z[H];delete B[$]}}delete i[N.id]}function y(N){for(let F in i){let D=i[F];for(let B in D){let $=D[B];if($[N.id]===void 0)continue;let Z=$[N.id];for(let H in Z)u(Z[H].object),delete Z[H];delete $[N.id]}}}function _(N){for(let F in i){let D=i[F],B=N.isInstancedMesh===!0?N.id:0,$=D[B];if($!==void 0){for(let Z in $){let H=$[Z];for(let ie in H)u(H[ie].object),delete H[ie];delete $[Z]}delete D[B],Object.keys(D).length===0&&delete i[F]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function lM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Ti&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let _=y===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==$n&&y!==ni&&!_&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:S}}function uM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Mi,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,T=v*4,w=g.clippingState||null;l.value=w,w=u(p,h,T,f);for(let E=0;E!==T;++E)w[E]=t[E];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=f;T!==x;++T,w+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var X0=256,hM=3,dM=20,dg=256,fg=16,fM=3,pM=new C,mM=new Je,bo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=pM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(mM));let m=new yo(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(X0,Hu(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Gs?this._setSize(e.image.length===0?X0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$u(e,!1,!1),i=Math.log2(e)-hM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$u(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gM(),this._integrationMaterial=yM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-fM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(dg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function gM(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dg}u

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
	`)}function yM(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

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
	`)}function xM(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dM}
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
	`)}function vM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===za||f===Ga)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Ka(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===za||f===Ga,x=f===fs||f===Gs;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new bo(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new bo(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===za?h.mapping=fs:f===Ga&&(h.mapping=Gs),h}function l(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function _M(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function bM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,T=m.count>=65535?xa:ya,w=new T(Math.ceil(v/3)*6,1),E=w.array;if(x!==null){let y=x.array;g=x.version;for(let _=0,P=0;_<v;_+=3){let R=y[_+0],N=y[_+1],F=y[_+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=F,E[P++]=F,E[P++]=R}}else{g=m.version;for(let y=0,_=0;y<v;y+=3){let P=y+0,R=y+1,N=y+2;E[_++]=P,E[_++]=R,E[_++]=R,E[_++]=N,E[_++]=N,E[_++]=P}}w.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,w)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function MM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function SM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function wM(n,e,t){let i=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let P=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let w=a.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*E*4*d),y=new pa(S,w,E,d);y.type=ni,y.needsUpdate=!0;let _=T*4;for(let R=0;R<d;R++){let N=m[R],F=g[R],D=v[R],B=w*E*4*R;for(let $=0;$<N.count;$++){let Z=$*_;f===!0&&(s.fromBufferAttribute(N,$),S[B+Z+0]=s.x,S[B+Z+1]=s.y,S[B+Z+2]=s.z,S[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(F,$),S[B+Z+4]=s.x,S[B+Z+5]=s.y,S[B+Z+6]=s.z,S[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(D,$),S[B+Z+8]=s.x,S[B+Z+9]=s.y,S[B+Z+10]=s.z,S[B+Z+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:y,size:new ge(w,E)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function EM(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var TM={[zd]:"LINEAR_TONE_MAPPING",[Gd]:"REINHARD_TONE_MAPPING",[Vd]:"CINEON_TONE_MAPPING",[Ha]:"ACES_FILMIC_TONE_MAPPING",[$d]:"AGX_TONE_MAPPING",[Xd]:"NEUTRAL_TONE_MAPPING",[Wd]:"CUSTOM_TONE_MAPPING"};function AM(n,e,t,i,s,r){let o=new jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new xn;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new qe(u,d),f=new Oa(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,T=[],w=!1,E=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let _=0;_<T.length;_++){let P=T[_];P.setSize&&P.setSize(S,y)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let y=o.width,_=o.height;T.length>0&&a===null&&(a=new jn(y,_,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new jn(y,_,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new hs(y,_),r===!0&&(c.format=qi,c.type=_r)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(y,_),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===Xi&&T.length===0)return!1;if(v=y,y!==null){let _=y.width,P=y.height;(o.width!==_||o.height!==P)&&this.setSize(_,P)}return w===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Xi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),_=(y-E)/1e3;E=y;let P=o,R=a;for(let N=0;N<T.length;N++){let F=T[N];F.enabled!==!1&&(F.render(S,R,P,_),F.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},yt.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");let N=TM[x];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var pg=new Rn,mg=new hs(1,1),gg=new Sa(1),yg=new pa,xg=new Cc,vg=new ba,q0=[],Y0=[],Z0=new Float32Array(16),Q0=new Float32Array(9),J0=new Float32Array(4);function So(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qu(n,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function RM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function LM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function kM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;J0.set(i),n.uniformMatrix2fv(this.addr,!1,J0),ln(t,i)}}function IM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Q0.set(i),n.uniformMatrix3fv(this.addr,!1,Q0),ln(t,i)}}function DM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Z0.set(i),n.uniformMatrix4fv(this.addr,!1,Z0),ln(t,i)}}function NM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function OM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function BM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function zM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function Yu(n){return n.version===0&&(n.compareFunction=sf,n.needsUpdate=!0),n}function VM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Yu(mg):r=pg,t.setTexture2D(e||r,s)}function WM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xg,s)}function $M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yu(gg):r=vg,t.setTextureCube(e||r,s)}function XM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||yg,s)}function qM(n){switch(n){case 5126:return RM;case 35664:return CM;case 35665:return PM;case 35666:return LM;case 35674:return kM;case 35675:return IM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return FM;case 35669:case 35673:return OM;case 5125:return BM;case 36294:return HM;case 36295:return zM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return XM}}function YM(n,e){n.uniform1fv(this.addr,e)}function ZM(n,e){let t=So(e,this.size,2);n.uniform2fv(this.addr,t)}function QM(n,e){let t=So(e,this.size,3);n.uniform3fv(this.addr,t)}function JM(n,e){let t=So(e,this.size,4);n.uniform4fv(this.addr,t)}function KM(n,e){let t=So(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jM(n,e){let t=So(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e2(n,e){let t=So(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t2(n,e){n.uniform1iv(this.addr,e)}function n2(n,e){n.uniform2iv(this.addr,e)}function i2(n,e){n.uniform3iv(this.addr,e)}function s2(n,e){n.uniform4iv(this.addr,e)}function r2(n,e){n.uniform1uiv(this.addr,e)}function o2(n,e){n.uniform2uiv(this.addr,e)}function a2(n,e){n.uniform3uiv(this.addr,e)}function l2(n,e){n.uniform4uiv(this.addr,e)}function c2(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Yu(mg):o=pg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u2(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xg,r[o])}function h2(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Yu(gg):o=vg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function d2(n,e,t){let i=this.cache,s=e.length,r=qu(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yg,r[o])}function f2(n){switch(n){case 5126:return YM;case 35664:return ZM;case 35665:return QM;case 35666:return JM;case 35674:return KM;case 35675:return jM;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return d2}}var _f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qM(t.type)}},bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f2(t.type)}},Mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},yf=/(\w+)(\])?(\[|\.)?/g;function K0(n,e){n.seq.push(e),n.map[e.id]=e}function p2(n,e,t){let i=n.name,s=i.length;for(yf.lastIndex=0;;){let r=yf.exec(i),o=yf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){K0(t,c===void 0?new _f(a,n,e):new bf(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Mf(a),K0(t,d)),t=d}}}var _o=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);p2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function j0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var m2=37297,g2=0;function y2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var eg=new ot;function x2(n){yt._getMatrix(eg,yt.workingColorSpace,n);let e=`mat3( ${eg.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case da:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y2(n.getShaderSource(e),a)}else return r}function v2(n,e){let t=x2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _2={[zd]:"Linear",[Gd]:"Reinhard",[Vd]:"Cineon",[Ha]:"ACESFilmic",[$d]:"AgX",[Xd]:"Neutral",[Wd]:"Custom"};function b2(n,e){let t=_2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vu=new C;function M2(){yt.getLuminanceCoefficients(Vu);let n=Vu.x.toFixed(4),e=Vu.y.toFixed(4),t=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function w2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ja(n){return n!==""}function ng(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ig(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(n){return n.replace(T2,A2)}function A2(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sf(t)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(n){return n.replace(R2,C2)}function C2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var P2={[gr]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};function L2(n){return P2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k2={[Gs]:"ENVMAP_MODE_REFRACTION"};function I2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D2={[tu]:"ENVMAP_BLENDING_MULTIPLY",[y0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function N2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":D2[n.combine]||"ENVMAP_BLENDING_NONE"}function U2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=L2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=I2(t),d=N2(t),h=S2(t),f=w2(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(x=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?b2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,v2("linearToOutputTexel",t.outputColorSpace),M2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=Sf(o),o=ng(o,t),o=ig(o,t),a=Sf(a),a=ng(a,t),a=ig(a,t),o=sg(o),a=sg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,T=g+m+a,w=j0(s,s.VERTEX_SHADER,v),E=j0(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(E)||"",B=N.trim(),$=F.trim(),Z=D.trim(),H=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,E);else{let W=tg(s,w,"vertex"),te=tg(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+te)}else B!==""?je("WebGLProgram: Program Info Log:",B):($===""||Z==="")&&(ie=!1);ie&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:$,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(w),s.deleteShader(E),y=new _o(s,p),_=E2(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,m2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var F2=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ef(e),t.set(e,i)),i}},Ef=class{constructor(e){this.id=F2++,this.code=e,this.usedTimes=0}};function O2(n){return n===Vs||n===qa||n===Ya}function B2(n,e,t,i,s,r){let o=new ma,a=new wf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,_,P,R,N,F){let D=R.fog,B=N.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||$,Z),ie=h[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,U=te!==void 0?te.length:0,Y=0;B.morphAttributes.position!==void 0&&(Y=1),B.morphAttributes.normal!==void 0&&(Y=2),B.morphAttributes.color!==void 0&&(Y=3);let le,O,se,fe;if(ie){let ke=Zi[ie];le=ke.vertexShader,O=ke.fragmentShader}else{le=y.vertexShader,O=y.fragmentShader;let ke=a.getVertexShaderStage(y),ht=a.getFragmentShaderStage(y);a.update(y,ke,ht),se=ke.id,fe=ht.id}let be=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,J=N.isBatchedMesh===!0,Q=!!y.map,me=!!y.matcap,Pe=!!H,V=Pe&&H.isPMREMTexture===!0,ae=!!y.aoMap,K=!!y.lightMap,xe=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,nt=!!y.displacementMap,Ge=!!y.emissiveMap,Xe=!!y.metalnessMap,Ke=!!y.roughnessMap,at=y.anisotropy>0,k=y.clearcoat>0,qt=y.diffuseRoughness>0,ut=y.dispersion>0,It=y.retroreflectivity>0,Me=y.iridescence>0,Yt=y.sheen>0,Ze=y.transmission>0,st=at&&!!y.anisotropyMap,A=k&&!!y.clearcoatMap,b=k&&!!y.clearcoatNormalMap,z=k&&!!y.clearcoatRoughnessMap,ue=qt&&!!y.diffuseRoughnessMap,oe=Me&&!!y.iridescenceMap,Se=Me&&!!y.iridescenceThicknessMap,Te=Yt&&!!y.sheenColorMap,ee=Yt&&!!y.sheenRoughnessMap,ne=!!y.specularMap,we=!!y.specularColorMap,Oe=!!y.specularIntensityMap,L=Ze&&!!y.transmissionMap,j=Ze&&!!y.thicknessMap,he=!!y.gradientMap,ve=!!y.alphaMap,Ce=y.alphaTest>0,Le=!!y.alphaHash,et=!!y.extensions,de=Xi;y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(de=n.toneMapping);let ct=V?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,$e={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:O,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:J,batchingColor:J&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Q,matcap:me,envMap:Pe,envMapMode:Pe&&H.mapping,envMapPMREM:V,envMapMaxLod:V?ct.length-1:null,envMapSize:V?ct[0].width:null,aoMap:ae,lightMap:K,bumpMap:xe,normalMap:ye,displacementMap:nt,emissiveMap:Ge,normalMapObjectSpace:ye&&y.normalMapType===b0,normalMapTangentSpace:ye&&y.normalMapType===Za,packedNormalMap:ye&&y.normalMapType===Za&&O2(y.normalMap.format),metalnessMap:Xe,roughnessMap:Ke,anisotropy:at,anisotropyMap:st,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:qt,diffuseRoughnessMap:ue,dispersion:ut,retroreflection:It,iridescence:Me,iridescenceMap:oe,iridescenceThicknessMap:Se,sheen:Yt,sheenColorMap:Te,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:we,specularIntensityMap:Oe,transmission:Ze,transmissionMap:L,thicknessMap:j,gradientMap:he,opaque:y.transparent===!1&&y.blending===zs&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:Le,combine:y.combine,mapUv:Q&&f(y.map.channel),aoMapUv:ae&&f(y.aoMap.channel),lightMapUv:K&&f(y.lightMap.channel),bumpMapUv:xe&&f(y.bumpMap.channel),normalMapUv:ye&&f(y.normalMap.channel),displacementMapUv:nt&&f(y.displacementMap.channel),emissiveMapUv:Ge&&f(y.emissiveMap.channel),metalnessMapUv:Xe&&f(y.metalnessMap.channel),roughnessMapUv:Ke&&f(y.roughnessMap.channel),anisotropyMapUv:st&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(y.sheenRoughnessMap.channel),specularMapUv:ne&&f(y.specularMap.channel),specularColorMapUv:we&&f(y.specularColorMap.channel),specularIntensityMapUv:Oe&&f(y.specularIntensityMap.channel),transmissionMapUv:L&&f(y.transmissionMap.channel),thicknessMapUv:j&&f(y.thicknessMap.channel),alphaMapUv:ve&&f(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||at),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Q||ve),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Y,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Q&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jt,flipSided:y.side===Un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)_.push(P),_.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(_,y),g(_,y)),_.push(y.customProgramCacheKey),_.join()}function m(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapPMREM),y.push(_.envMapMaxLod),y.push(_.envMapSize),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.diffuseRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.numSunLights),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numSunLightShadows),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbeGrids),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function g(y,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let _=h[y.type],P;if(_){let R=Zi[_];P=H0.clone(R.uniforms)}else P=y.uniforms;return P}function T(y,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new U2(n,_,y,s),c.push(P),u.set(_,P)),P}function w(y){if(--y.usedTimes===0){let _=c.indexOf(y);c[_]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function H2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function z2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function og(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ag(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,x,m,g){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(h,f,p,x,m,g);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,f,p,x,m,g){let v=a(h,f,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||z2),i.length>1&&i.sort(f||og),s.length>1&&s.sort(f||og)}function d(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function G2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ag,n.set(i,[o])):s>=r.length?(o=new ag,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function V2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Je};break;case"SpotLight":t={position:new C,direction:new C,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function W2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $2=0;function X2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function q2(n){let e=new V2,t=W2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new _t,o=new _t;function a(c){let u=0,d=0,h=0,f=0,p=0,x=0,m=0,g=0,v=0,T=0,w=0,E=0,S=0,y=0,_=0,P=0;c.sort(X2);for(let N=0,F=c.length;N<F;N++){let D=c[N],B=D.color,$=D.intensity,Z=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Vs?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*$,d+=B.g*$,h+=B.b*$;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=te,i.sunShadowMap[p]=H;let U=W.getViewportCount();for(let Y=0;Y<U;Y++)i.sunShadowMatrix[x+Y]=W.getMatrix(Y),i.sunShadowCascade[x+Y]=W._cascadeData[Y];x+=U,p++}i.sun[f]=ie,f++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=ie,m++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(B).multiplyScalar($),ie.distance=Z,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,i.spot[v]=ie;let W=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,W.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[v]=W.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=H,y++}v++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(B).multiplyScalar($),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=ie,T++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,te.shadowCameraNear=W.camera.near,te.shadowCameraFar=W.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=D.shadow.matrix,S++}i.point[g]=ie,g++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar($),ie.groundColor.copy(D.groundColor).multiplyScalar($),i.hemi[w]=ie,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==_)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+_-P,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=_,i.version=$2++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let w=c[v];if(w.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(w.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function lg(n){let e=new q2(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Y2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lg(n),e.set(s,[a])):r>=o.length?(a=new lg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,J2=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],K2=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],cg=new _t,Qa=new C,xf=new C;function j2(n,e,t){let i=new Ns,s=new ge,r=new ge,o=new Rt,a=new Hc,l=new zc,c={},u=t.maxTextureSize,d={[Hs]:Un,[Un]:Hs,[Jt]:Jt},h=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Z2,fragmentShader:Q2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new xn;p.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let g=this.type;this.render=function(S,y,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Km&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(yr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=S.length;B<$;B++){let Z=S[B],H=Z.shadow;if(H===void 0){je("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ie=H.getFrameExtents();s.multiply(ie),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xo){if(Z.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new jn(s.x,s.y,{format:Vs,type:Ei,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new hs(s.x,s.y,ni),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=Hi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$t,H.map.depthTexture.magFilter=$t}else Z.isPointLight?(H.map=new Ka(s.x),H.map.depthTexture=new Sa(s.x,wi)):(H.map=new jn(s.x,s.y),H.map.depthTexture=new hs(s.x,s.y,wi)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=Hi,this.type===gr?(H.map.depthTexture.compareFunction=W?nf:tf,H.map.depthTexture.minFilter=Dn,H.map.depthTexture.magFilter=Dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=$t,H.map.depthTexture.magFilter=$t);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,_);let U=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let Y=0;Y<te;Y++){let le=H.getCamera(Y);if(Z.isPointLight){let O=H.camera,se=H.matrix,fe=Z.distance||O.far;fe!==O.far&&(O.far=fe,O.updateProjectionMatrix()),Qa.setFromMatrixPosition(Z.matrixWorld),O.position.copy(Qa),xf.copy(O.position),xf.add(J2[Y]),O.up.copy(K2[Y]),O.lookAt(xf),O.updateMatrixWorld(),se.makeTranslation(-Qa.x,-Qa.y,-Qa.z),cg.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cg,O.coordinateSystem,O.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(H.map),n.clear());let O=H.getViewport(Y);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),F.viewport(o)}i=H.getFrustum(Y),w(y,_,le,Z,U,this.type)}H.isPointLightShadow!==!0&&this.type===xo&&v(H,_),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,N)};function v(S,y){let _=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new jn(s.x,s.y,{format:Vs,type:Ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,_,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,_,f,x,null)}function T(S,y,_,P){let R=null,N=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=_.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,D=y.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let $=B[D];$===void 0&&($=R.clone(),B[D]=$,y.addEventListener("dispose",E)),R=$}if(R.visible=y.visible,R.wireframe=y.wireframe,P===xo?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=_}return R}function w(S,y,_,P,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===xo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let B=e.update(S),$=S.material;if(Array.isArray($)){let Z=B.groups;for(let H=0,ie=Z.length;H<ie;H++){let W=Z[H],te=$[W.materialIndex];if(te&&te.visible){let U=T(S,te,P,N);S.onBeforeShadow(n,S,y,_,B,U,W),n.renderBufferDirect(_,null,B,U,S,W),S.onAfterShadow(n,S,y,_,B,U,W)}}}else if($.visible){let Z=T(S,$,P,N);S.onBeforeShadow(n,S,y,_,B,Z,null),n.renderBufferDirect(_,null,B,Z,S,null),S.onAfterShadow(n,S,y,_,B,Z,null)}}let D=S.children;for(let B=0,$=D.length;B<$;B++)w(D[B],y,_,P,R,N)}function E(S){S.target.removeEventListener("dispose",E);for(let _ in c){let P=c[_],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function eS(n,e){function t(){let L=!1,j=new Rt,he=null,ve=new Rt(0,0,0,0);return{setMask:function(Ce){he!==Ce&&!L&&(n.colorMask(Ce,Ce,Ce,Ce),he=Ce)},setLocked:function(Ce){L=Ce},setClear:function(Ce,Le,et,de,ct){ct===!0&&(Ce*=de,Le*=de,et*=de),j.set(Ce,Le,et,de),ve.equals(j)===!1&&(n.clearColor(Ce,Le,et,de),ve.copy(j))},reset:function(){L=!1,he=null,ve.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,he=null,ve=null,Ce=null;return{setReversed:function(Le){if(j!==Le){let et=e.get("EXT_clip_control");Le?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),j=Le;let de=Ce;Ce=null,this.setClear(de)}},getReversed:function(){return j},setTest:function(Le){Le?ce(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Le){he!==Le&&!L&&(n.depthMask(Le),he=Le)},setFunc:function(Le){if(j&&(Le=L0[Le]),ve!==Le){switch(Le){case yc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case vc:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case _c:n.depthFunc(n.EQUAL);break;case bc:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case Sc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Le}},setLocked:function(Le){L=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,j&&(Le=1-Le),n.clearDepth(Le))},reset:function(){L=!1,he=null,ve=null,Ce=null,j=!1}}}function s(){let L=!1,j=null,he=null,ve=null,Ce=null,Le=null,et=null,de=null,ct=null;return{setTest:function($e){L||($e?ce(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function($e){j!==$e&&!L&&(n.stencilMask($e),j=$e)},setFunc:function($e,ke,ht){(he!==$e||ve!==ke||Ce!==ht)&&(n.stencilFunc($e,ke,ht),he=$e,ve=ke,Ce=ht)},setOp:function($e,ke,ht){(Le!==$e||et!==ke||de!==ht)&&(n.stencilOp($e,ke,ht),Le=$e,et=ke,de=ht)},setLocked:function($e){L=$e},setClear:function($e){ct!==$e&&(n.clearStencil($e),ct=$e)},reset:function(){L=!1,j=null,he=null,ve=null,Ce=null,Le=null,et=null,de=null,ct=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,w=null,E=null,S=null,y=null,_=new Je(0,0,0),P=0,R=!1,N=null,F=null,D=null,B=null,$=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=ie>=2);let te=null,U={},Y=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),O=new Rt().fromArray(Y),se=new Rt().fromArray(le);function fe(L,j,he,ve){let Ce=new Uint8Array(4),Le=n.createTexture();n.bindTexture(L,Le),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<he;et++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(j+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Le}let be={};be[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(so),ye(!1),nt(Ud),ce(n.CULL_FACE),K(yr);function ce(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function De(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function J(L,j){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[L]===j?!1:(n.bindFramebuffer(L,j),h[L]=j,!0)}function Q(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function me(L,j){let he=p,ve=!1;if(L){he=f.get(j),he===void 0&&(he=[],f.set(j,he));let Ce=L.textures;if(he.length!==Ce.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,et=Ce.length;Le<et;Le++)he[Le]=n.COLOR_ATTACHMENT0+Le;he.length=Ce.length,ve=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,ve=!0);ve&&n.drawBuffers(he)}function Pe(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let V={[xr]:n.FUNC_ADD,[e0]:n.FUNC_SUBTRACT,[t0]:n.FUNC_REVERSE_SUBTRACT};V[n0]=n.MIN,V[i0]=n.MAX;let ae={[s0]:n.ZERO,[r0]:n.ONE,[o0]:n.SRC_COLOR,[Bd]:n.SRC_ALPHA,[d0]:n.SRC_ALPHA_SATURATE,[u0]:n.DST_COLOR,[l0]:n.DST_ALPHA,[a0]:n.ONE_MINUS_SRC_COLOR,[Hd]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[c0]:n.ONE_MINUS_DST_ALPHA,[f0]:n.CONSTANT_COLOR,[p0]:n.ONE_MINUS_CONSTANT_COLOR,[m0]:n.CONSTANT_ALPHA,[g0]:n.ONE_MINUS_CONSTANT_ALPHA};function K(L,j,he,ve,Ce,Le,et,de,ct,$e){if(L===yr){m===!0&&(De(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),L!==jm){if(L!==g||$e!==R){if((v!==xr||E!==xr)&&(n.blendEquation(n.FUNC_ADD),v=xr,E=xr),$e)switch(L){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFunc(n.ONE,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Od:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",L);break}else switch(L){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Od:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",L);break}T=null,w=null,S=null,y=null,_.set(0,0,0),P=0,g=L,R=$e}return}Ce=Ce||j,Le=Le||he,et=et||ve,(j!==v||Ce!==E)&&(n.blendEquationSeparate(V[j],V[Ce]),v=j,E=Ce),(he!==T||ve!==w||Le!==S||et!==y)&&(n.blendFuncSeparate(ae[he],ae[ve],ae[Le],ae[et]),T=he,w=ve,S=Le,y=et),(de.equals(_)===!1||ct!==P)&&(n.blendColor(de.r,de.g,de.b,ct),_.copy(de),P=ct),g=L,R=!1}function xe(L,j){L.side===Jt?De(n.CULL_FACE):ce(n.CULL_FACE);let he=L.side===Un;j&&(he=!he),ye(he),L.blending===zs&&L.transparent===!1?K(yr):K(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ve=L.stencilWrite;a.setTest(ve),ve&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function nt(L){L!==Qm?(ce(n.CULL_FACE),L!==F&&(L===Ud?n.cullFace(n.BACK):L===Jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),F=L}function Ge(L){L!==D&&(H&&n.lineWidth(L),D=L)}function Xe(L,j,he){L?(ce(n.POLYGON_OFFSET_FILL),(B!==j||$!==he)&&(B=j,$=he,o.getReversed()&&(j=-j,he=-he),n.polygonOffset(j,he))):De(n.POLYGON_OFFSET_FILL)}function Ke(L){L?ce(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function at(L){L===void 0&&(L=n.TEXTURE0+Z-1),te!==L&&(n.activeTexture(L),te=L)}function k(L,j,he){he===void 0&&(te===null?he=n.TEXTURE0+Z-1:he=te);let ve=U[he];ve===void 0&&(ve={type:void 0,texture:void 0},U[he]=ve),(ve.type!==L||ve.texture!==j)&&(te!==he&&(n.activeTexture(he),te=he),n.bindTexture(L,j||be[L]),ve.type=L,ve.texture=j)}function qt(){let L=U[te];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function It(){try{n.compressedTexImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Me(){try{n.texSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Yt(){try{n.texSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Ze(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function A(){try{n.texStorage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function b(){try{n.texStorage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function z(){try{n.texImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function ue(){try{n.texImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function oe(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function Se(L,j){d[L]!==j&&(n.pixelStorei(L,j),d[L]=j)}function Te(L){O.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),O.copy(L))}function ee(L){se.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),se.copy(L))}function ne(L,j){let he=c.get(j);he===void 0&&(he=new WeakMap,c.set(j,he));let ve=he.get(L);ve===void 0&&(ve=n.getUniformBlockIndex(j,L.name),n.uniformBlockBinding(j,ve,ve),he.set(L,ve))}function we(L,j,he){let Ce=c.get(j).get(L);l[Ce]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,he),l[Ce]=he)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,U={},h={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,w=null,E=null,S=null,y=null,_=new Je(0,0,0),P=0,R=!1,N=null,F=null,D=null,B=null,$=null,O.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:De,bindFramebuffer:J,getBoundFramebuffer:Q,drawBuffers:me,useProgram:Pe,setBlending:K,setMaterial:xe,setFlipSided:ye,setCullFace:nt,setLineWidth:Ge,setPolygonOffset:Xe,setScissorTest:Ke,activeTexture:at,bindTexture:k,unbindTexture:qt,compressedTexImage2D:ut,compressedTexImage3D:It,texImage2D:z,texImage3D:ue,pixelStorei:Se,getParameter:oe,updateUBOMapping:ne,uniformBlockBinding:we,texStorage2D:A,texStorage3D:b,texSubImage2D:Me,texSubImage3D:Yt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:st,scissor:Te,viewport:ee,reset:Oe}}function tS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):ao("canvas")}function v(A,b,z){let ue=1,oe=st(A);if((oe.width>z||oe.height>z)&&(ue=z/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Se=Math.floor(ue*oe.width),Te=Math.floor(ue*oe.height);h===void 0&&(h=g(Se,Te));let ee=b?g(Se,Te):h;return ee.width=Se,ee.height=Te,ee.getContext("2d").drawImage(A,0,0,Se,Te),je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Se+"x"+Te+")."),ee}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function T(A){return A.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,b,z,ue,oe,Se=!1){if(A!==null){if(n[A]!==void 0)return n[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Te;ue&&(Te=e.get("EXT_texture_norm16"),Te||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=b;if(b===n.RED&&(z===n.FLOAT&&(ee=n.R32F),z===n.HALF_FLOAT&&(ee=n.R16F),z===n.UNSIGNED_BYTE&&(ee=n.R8),z===n.UNSIGNED_SHORT&&Te&&(ee=Te.R16_EXT),z===n.SHORT&&Te&&(ee=Te.R16_SNORM_EXT)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.R8UI),z===n.UNSIGNED_SHORT&&(ee=n.R16UI),z===n.UNSIGNED_INT&&(ee=n.R32UI),z===n.BYTE&&(ee=n.R8I),z===n.SHORT&&(ee=n.R16I),z===n.INT&&(ee=n.R32I)),b===n.RG&&(z===n.FLOAT&&(ee=n.RG32F),z===n.HALF_FLOAT&&(ee=n.RG16F),z===n.UNSIGNED_BYTE&&(ee=n.RG8),z===n.UNSIGNED_SHORT&&Te&&(ee=Te.RG16_EXT),z===n.SHORT&&Te&&(ee=Te.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RG8UI),z===n.UNSIGNED_SHORT&&(ee=n.RG16UI),z===n.UNSIGNED_INT&&(ee=n.RG32UI),z===n.BYTE&&(ee=n.RG8I),z===n.SHORT&&(ee=n.RG16I),z===n.INT&&(ee=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),z===n.UNSIGNED_INT&&(ee=n.RGB32UI),z===n.BYTE&&(ee=n.RGB8I),z===n.SHORT&&(ee=n.RGB16I),z===n.INT&&(ee=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),z===n.UNSIGNED_INT&&(ee=n.RGBA32UI),z===n.BYTE&&(ee=n.RGBA8I),z===n.SHORT&&(ee=n.RGBA16I),z===n.INT&&(ee=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_SHORT&&Te&&(ee=Te.RGB16_EXT),z===n.SHORT&&Te&&(ee=Te.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),b===n.RGBA){let ne=Se?da:yt.getTransfer(oe);z===n.FLOAT&&(ee=n.RGBA32F),z===n.HALF_FLOAT&&(ee=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ee=ne===Et?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&Te&&(ee=Te.RGBA16_EXT),z===n.SHORT&&Te&&(ee=Te.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(A,b){let z;return A?b===null||b===wi||b===_r?z=n.DEPTH24_STENCIL8:b===ni?z=n.DEPTH32F_STENCIL8:b===vo&&(z=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===_r?z=n.DEPTH_COMPONENT24:b===ni?z=n.DEPTH_COMPONENT32F:b===vo&&(z=n.DEPTH_COMPONENT16),z}function _(A,b){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==$t&&A.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);i.get(A).__ref=b,p.add(b),x.register(A,b,b)}function R(A){let b=i.get(A).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function N(A){D(A.target)}function F(A){B(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),Z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function B(A){A.removeEventListener("dispose",F),R(A),ie(A)}function $(){for(let A of p){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):D(b))}p.clear(),d.clear()}function Z(A){let b=i.get(A);if(b.__webglInit===void 0)return;let z=A.source,ue=f.get(z);if(ue){let oe=ue[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&H(A),Object.keys(ue).length===0&&f.delete(z)}i.remove(A)}function H(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let z=A.source,ue=f.get(z);delete ue[b.__cacheKey],o.memory.textures--}function ie(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&D(z),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let Se=0;Se<b.__webglFramebuffer[oe].length;Se++)n.deleteFramebuffer(b.__webglFramebuffer[oe][Se]);else n.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)n.deleteFramebuffer(b.__webglFramebuffer[oe]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ue=A.textures;for(let oe=0,Se=ue.length;oe<Se;oe++){let Te=i.get(ue[oe]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(ue[oe])}i.remove(A)}let W=0;function te(){W=0}function U(){return W}function Y(A){W=A}function le(){let A=W;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function O(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function se(A,b){let z=i.get(A);if(A.isVideoTexture&&Yt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let ue=A.image;if(ue===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,A,b);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function fe(A,b){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){K(z,A,b);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function be(A,b){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){K(z,A,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function ce(A,b){let z=i.get(A);if(A.version>0&&z.__version!==A.version){xe(z,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let De={[ro]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},J={[$t]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[Yd]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[v0]:n.LINEAR_MIPMAP_NEAREST,[vr]:n.LINEAR_MIPMAP_LINEAR},Q={[S0]:n.NEVER,[sf]:n.ALWAYS,[w0]:n.LESS,[tf]:n.LEQUAL,[E0]:n.EQUAL,[nf]:n.GEQUAL,[T0]:n.GREATER,[A0]:n.NOTEQUAL};function me(A,b){let z=b.magFilter,ue=b.minFilter;if(b.type===ni&&b.format!==Hi&&b.format!==qi&&e.has("OES_texture_float_linear")===!1&&((z!==$t||ue!==$t&&ue!==nu)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=$t,ue=ue!==$t&&ue!==Dn&&b.mipmaps.length>0?nu:$t),n.texParameteri(A,n.TEXTURE_WRAP_S,De[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,De[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,De[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,J[z]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,J[ue]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==Yd&&b.minFilter!==vr||b.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",N),P(b));let ue=b.source,oe=f.get(ue);oe===void 0&&(oe={},f.set(ue,oe));let Se=O(b);if(Se!==A.__cacheKey){oe[Se]===void 0&&(oe[Se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),oe[Se].usedTimes++;let Te=oe[A.__cacheKey];Te!==void 0&&(oe[A.__cacheKey].usedTimes--,Te.usedTimes===0&&H(b)),A.__cacheKey=Se,A.__webglTexture=oe[Se].texture}return z}function V(A,b,z){return Math.floor(Math.floor(A/z)/b)}function ae(A,b,z,ue){let Se=A.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,ue,b.data);else{Se.sort((Oe,L)=>Oe.start-L.start);let Te=0;for(let Oe=1;Oe<Se.length;Oe++){let L=Se[Te],j=Se[Oe],he=L.start+L.count,ve=V(j.start,b.width,4),Ce=V(L.start,b.width,4);j.start<=he+1&&ve===Ce&&V(j.start+j.count-1,b.width,4)===ve?L.count=Math.max(L.count,j.start+j.count-L.start):(++Te,Se[Te]=j)}Se.length=Te+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Oe=0,L=Se.length;Oe<L;Oe++){let j=Se[Oe],he=Math.floor(j.start/4),ve=Math.ceil(j.count/4),Ce=he%b.width,Le=Math.floor(he/b.width),et=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,Ce,Le,et,de,z,ue,b.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function K(A,b,z){let ue=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=n.TEXTURE_3D);let oe=Pe(A,b),Se=b.source;t.bindTexture(ue,A.__webglTexture,n.TEXTURE0+z);let Te=i.get(Se);if(Se.version!==Te.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=yt.getPrimaries(yt.workingColorSpace),ct=b.colorSpace===Ai?null:yt.getPrimaries(b.colorSpace),$e=b.colorSpace===Ai||de===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ne=v(b.image,!1,s.maxTextureSize);ne=Ze(b,ne);let we=r.convert(b.format,b.colorSpace),Oe=r.convert(b.type),L=S(b.internalFormat,we,Oe,b.normalized,b.colorSpace,b.isVideoTexture);me(ue,b);let j,he=b.mipmaps,ve=b.isVideoTexture!==!0,Ce=Te.__version===void 0||oe===!0,Le=Se.dataReady,et=_(b,ne);if(b.isDepthTexture)L=y(b.format===qi,b.type),Ce&&(ve?t.texStorage2D(n.TEXTURE_2D,1,L,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,L,ne.width,ne.height,0,we,Oe,null));else if(b.isDataTexture)if(he.length>0){ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,et,L,he[0].width,he[0].height);for(let de=0,ct=he.length;de<ct;de++)j=he[de],ve?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,j.width,j.height,we,Oe,j.data):t.texImage2D(n.TEXTURE_2D,de,L,j.width,j.height,0,we,Oe,j.data);b.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(n.TEXTURE_2D,et,L,ne.width,ne.height),Le&&ae(b,ne,we,Oe)):t.texImage2D(n.TEXTURE_2D,0,L,ne.width,ne.height,0,we,Oe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,L,he[0].width,he[0].height,ne.depth);for(let de=0,ct=he.length;de<ct;de++)if(j=he[de],b.format!==Ti)if(we!==null)if(ve){if(Le)if(b.layerUpdates.size>0){let $e=hf(j.width,j.height,b.format,b.type);for(let ke of b.layerUpdates){let ht=j.data.subarray(ke*$e/j.data.BYTES_PER_ELEMENT,(ke+1)*$e/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,ke,j.width,j.height,1,we,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,ne.depth,we,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,L,j.width,j.height,ne.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,ne.depth,we,Oe,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,L,j.width,j.height,ne.depth,0,we,Oe,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,et,L,he[0].width,he[0].height);for(let de=0,ct=he.length;de<ct;de++)j=he[de],b.format!==Ti?we!==null?ve?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,j.width,j.height,we,j.data):t.compressedTexImage2D(n.TEXTURE_2D,de,L,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,j.width,j.height,we,Oe,j.data):t.texImage2D(n.TEXTURE_2D,de,L,j.width,j.height,0,we,Oe,j.data)}else if(b.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,L,ne.width,ne.height,ne.depth),Le)if(b.layerUpdates.size>0){let de=hf(ne.width,ne.height,b.format,b.type);for(let ct of b.layerUpdates){let $e=ne.data.subarray(ct*de/ne.data.BYTES_PER_ELEMENT,(ct+1)*de/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ne.width,ne.height,1,we,Oe,$e)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,we,Oe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,ne.width,ne.height,ne.depth,0,we,Oe,ne.data);else if(b.isData3DTexture)ve?(Ce&&t.texStorage3D(n.TEXTURE_3D,et,L,ne.width,ne.height,ne.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,we,Oe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,L,ne.width,ne.height,ne.depth,0,we,Oe,ne.data);else if(b.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(n.TEXTURE_2D,et,L,ne.width,ne.height);else{let de=ne.width,ct=ne.height;for(let $e=0;$e<et;$e++)t.texImage2D(n.TEXTURE_2D,$e,L,de,ct,0,we,Oe,null),de>>=1,ct>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==de){de.appendChild(ne),d.add(b),de.onpaint=ht=>{let sn=ht.changedElements;for(let gi of d)sn.includes(gi.image)&&(gi.needsUpdate=!0)},de.requestPaint();return}let ct;try{ct=de.getElementImageDefaultSize(ne)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;de.requestPaint();return}let $e=Math.ceil(ct.width),ke=Math.ceil(ct.height);if($e===0||ke===0)return;(Ce||A.__width!==$e||A.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$e,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=$e,A.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:$e,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&Ce){let de=st(he[0]);t.texStorage2D(n.TEXTURE_2D,et,L,de.width,de.height)}for(let de=0,ct=he.length;de<ct;de++)j=he[de],ve?Le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,we,Oe,j):t.texImage2D(n.TEXTURE_2D,de,L,we,Oe,j);b.generateMipmaps=!1}else if(ve){if(Ce){let de=st(ne);t.texStorage2D(n.TEXTURE_2D,et,L,de.width,de.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Oe,ne)}else t.texImage2D(n.TEXTURE_2D,0,L,we,Oe,ne);T(b)&&b.mipmapsAutoUpdate===!0&&w(ue),Te.__version=Se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function xe(A,b,z){if(b.image.length!==6)return;let ue=Pe(A,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let Se=i.get(oe);if(oe.version!==Se.__version||ue===!0){t.activeTexture(n.TEXTURE0+z);let Te=yt.getPrimaries(yt.workingColorSpace),ee=b.colorSpace===Ai?null:yt.getPrimaries(b.colorSpace),ne=b.colorSpace===Ai||Te===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,Oe=b.image[0]&&b.image[0].isDataTexture,L=[];for(let ke=0;ke<6;ke++)!we&&!Oe?L[ke]=v(b.image[ke],!0,s.maxCubemapSize):L[ke]=Oe?b.image[ke].image:b.image[ke],L[ke]=Ze(b,L[ke]);let j=L[0],he=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Ce=S(b.internalFormat,he,ve,b.normalized,b.colorSpace),Le=b.isVideoTexture!==!0,et=Se.__version===void 0||ue===!0,de=oe.dataReady,ct=_(b,j);me(n.TEXTURE_CUBE_MAP,b);let $e;if(b.isDepthTexture){if(Ce=y(b.format===qi,b.type),et)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,j.width,j.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,j.width,j.height,0,he,ve,null)}else if(we){Le&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ce,j.width,j.height);for(let ke=0;ke<6;ke++){$e=L[ke].mipmaps;for(let ht=0;ht<$e.length;ht++){let sn=$e[ht];b.format!==Ti?he!==null?Le?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,0,0,sn.width,sn.height,he,sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,Ce,sn.width,sn.height,0,sn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,0,0,sn.width,sn.height,he,ve,sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht,Ce,sn.width,sn.height,0,he,ve,sn.data)}}}else{if($e=b.mipmaps,Le&&et){$e.length>0&&ct++;let ke=st(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Oe){Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,L[ke].width,L[ke].height,he,ve,L[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,L[ke].width,L[ke].height,0,he,ve,L[ke].data);for(let ht=0;ht<$e.length;ht++){let gi=$e[ht].image[ke].image;Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,0,0,gi.width,gi.height,he,ve,gi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,Ce,gi.width,gi.height,0,he,ve,gi.data)}}else{Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,he,ve,L[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,he,ve,L[ke]);for(let ht=0;ht<$e.length;ht++){let sn=$e[ht];Le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,0,0,he,ve,sn.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ht+1,Ce,he,ve,sn.image[ke])}}}T(b)&&b.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Se.__version=oe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ye(A,b,z,ue,oe,Se){let Te=r.convert(z.format,z.colorSpace),ee=r.convert(z.type),ne=S(z.internalFormat,Te,ee,z.normalized,z.colorSpace),we=i.get(b),Oe=i.get(z);if(Oe.__renderTarget=b,!we.__hasExternalTextures){let L=Math.max(1,b.width>>Se),j=Math.max(1,b.height>>Se);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Se,ne,L,j,b.depth,0,Te,ee,null):t.texImage2D(oe,Se,ne,L,j,0,Te,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Me(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,Oe.__webglTexture,0,It(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,Oe.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(A,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let ue=b.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,Se=y(b.stencilBuffer,oe),Te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(b),Se,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(b),Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,A)}else{let ue=b.textures;for(let oe=0;oe<ue.length;oe++){let Se=ue[oe],Te=r.convert(Se.format,Se.colorSpace),ee=r.convert(Se.type),ne=S(Se.internalFormat,Te,ee,Se.normalized,Se.colorSpace);Me(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(b),ne,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(b),ne,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ne,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(A,b,z){let ue=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(b.depthTexture);oe.__renderTarget=b;let Se=ue?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),ue?ce(b.depthTexture,0):se(b.depthTexture,0);let Te=oe.__webglTexture,ee=It(b),ne=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,we=b.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hi)Me(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ne,Te,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,we,ne,Te,0);else if(b.depthTexture.format===qi)Me(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ne,Te,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,we,ne,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(A){let b=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let ue=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ue}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let ue=0;ue<6;ue++)Ge(b.__webglFramebuffer[ue],A,ue);else A.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],A,0):Ge(b.__webglFramebuffer,A,0);else if(z){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=n.createRenderbuffer(),nt(b.__webglDepthbuffer[ue],A,!1);else{let oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),nt(b.__webglDepthbuffer,A,!1);else{let oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(A,b,z){let ue=i.get(A);b!==void 0&&ye(ue.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Xe(A)}function at(A){let b=A.texture,z=i.get(A),ue=i.get(b);A.addEventListener("dispose",F),P(A);let oe=A.textures,Se=A.isWebGLCubeRenderTarget===!0,Te=oe.length>1;if(Te||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=b.version,o.memory.textures++),Se){z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0){z.__webglFramebuffer[ee]=[];for(let ne=0;ne<b.mipmaps.length;ne++)z.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else z.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)z.__webglFramebuffer[ee]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ee=0,ne=oe.length;ee<ne;ee++){let we=i.get(oe[ee]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Me(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ee=0;ee<oe.length;ee++){let ne=oe[ee];z.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ee]);let we=r.convert(ne.format,ne.colorSpace),Oe=r.convert(ne.type),L=S(ne.internalFormat,we,Oe,ne.normalized,ne.colorSpace,A.isXRRenderTarget===!0),j=It(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,L,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,z.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),me(n.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ye(z.__webglFramebuffer[ee][ne],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else ye(z.__webglFramebuffer[ee],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);T(b)?w(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ee=0,ne=oe.length;ee<ne;ee++){let we=oe[ee],Oe=i.get(we),L=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Oe.__webglTexture),me(L,we),ye(z.__webglFramebuffer,A,we,n.COLOR_ATTACHMENT0+ee,L,0),T(we)&&w(L)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ue.__webglTexture),me(ee,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ye(z.__webglFramebuffer[ne],A,b,n.COLOR_ATTACHMENT0,ee,ne);else ye(z.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ee,0);T(b)?w(ee):b.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Xe(A)}function k(A){let b=A.textures;for(let z=0,ue=b.length;z<ue;z++){let oe=b[z];if(T(oe)&&oe.mipmapsAutoUpdate===!0){let Se=E(A),Te=i.get(oe).__webglTexture;t.bindTexture(Se,Te),w(Se),t.unbindTexture()}}}let qt=[];function ut(A){if(A.samples>0){if(Me(A)===!1){let b=A.textures,z=A.width,ue=A.height,oe=n.COLOR_BUFFER_BIT,Se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(A),ee=b.length>1;if(ee)for(let we=0;we<b.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<b.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Oe=i.get(b[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,z,ue,0,0,z,ue,oe,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qt.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let we=0;we<b.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Oe=i.get(b[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function It(A){return Math.min(s.maxSamples,A.samples)}function Me(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Yt(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Ze(A,b){let z=A.colorSpace,ue=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==ha&&z!==Ai&&(yt.getTransfer(z)===Et?(ue!==Ti||oe!==$n)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",z)),b}function st(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=te,this.getTextureUnits=U,this.setTextureUnits=Y,this.setTexture2D=se,this.setTexture2DArray=fe,this.setTexture3D=be,this.setTextureCube=ce,this.rebindTextures=Ke,this.setupRenderTarget=at,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Me,this.dispose=$}function nS(n,e){function t(i,s=Ai){let r,o=yt.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zd)return n.BYTE;if(i===Qd)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===iu)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===ef)return n.RGB;if(i===Ti)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===ou)return n.RED;if(i===au)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===lu)return n.RG_INTEGER;if(i===cu)return n.RGBA_INTEGER;if(i===Va||i===Wa||i===$a||i===Xa)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uu||i===hu||i===du||i===fu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===du)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu||i===yu||i===xu||i===qa||i===vu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pu||i===mu)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yu)return r.COMPRESSED_R11_EAC;if(i===xu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===vu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_u||i===bu||i===Mu||i===Su||i===wu||i===Eu||i===Tu||i===Au||i===Ru||i===Cu||i===Pu||i===Lu||i===ku||i===Iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_u)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Au)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ku)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Iu)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Du||i===Nu||i===Uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Du)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fu||i===Ou||i===Ya||i===Bu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var iS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sS=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wn({vertexShader:iS,fragmentShader:sS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Tf,g={},v=t.getContextAttributes(),T=null,w=null,E=[],S=[],y=new ge,_=null,P=null,R=new hn;R.viewport=new Rt;let N=new hn;N.viewport=new Rt;let F=[R,N],D=new Kc,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let se=E[O];return se===void 0&&(se=new uo,E[O]=se),se.getTargetRaySpace()},this.getControllerGrip=function(O){let se=E[O];return se===void 0&&(se=new uo,E[O]=se),se.getGripSpace()},this.getHand=function(O){let se=E[O];return se===void 0&&(se=new uo,E[O]=se),se.getHandSpace()};function Z(O){let se=S.indexOf(O.inputSource);if(se===-1)return;let fe=E[se];fe!==void 0&&(fe.update(O.inputSource,O.frame,c||o),fe.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ie);for(let O=0;O<E.length;O++){let se=S[O];se!==null&&(S[O]=null,E[O].disconnect(se))}B=null,$=null,m.reset();for(let O in g)delete g[O];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,w=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(y.width,y.height,!1),P!==null){let O=P.camera;O.fov=P.fov,O.zoom=P.zoom,O.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,be=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?qi:Hi,be=v.stencil?_r:wi);let De={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(De),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new jn(h.textureWidth,h.textureHeight,{format:Ti,type:$n,depthTexture:new hs(h.textureWidth,h.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new jn(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(O){for(let se=0;se<O.removed.length;se++){let fe=O.removed[se],be=S.indexOf(fe);be>=0&&(S[be]=null,E[be].disconnect(fe))}for(let se=0;se<O.added.length;se++){let fe=O.added[se],be=S.indexOf(fe);if(be===-1){for(let De=0;De<E.length;De++)if(De>=S.length){S.push(fe),be=De;break}else if(S[De]===null){S[De]=fe,be=De;break}if(be===-1)break}let ce=E[be];ce&&ce.connect(fe)}}function W(O,se){se===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(se.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let se=O.near,fe=O.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),D.near=N.near=R.near=se,D.far=N.far=R.far=fe,(B!==D.near||$!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,$=D.far),D.layers.mask=O.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let be=O.parent,ce=D.cameras;W(D,be);for(let De=0;De<ce.length;De++)W(ce[De],be);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&O.isPerspectiveCamera&&(P={camera:O,fov:O.fov,zoom:O.zoom}),te(O,D,be)};function te(O,se,fe){fe===null?O.matrix.copy(se.matrixWorld):(O.matrix.copy(fe.matrixWorld),O.matrix.invert(),O.matrix.multiply(se.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(se.projectionMatrix),O.projectionMatrixInverse.copy(se.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Tc*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(O){return g[O]};let U=null;function Y(O,se){if(u=se.getViewerPose(c||o),p=se,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let be=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,be=!0);for(let Q=0;Q<fe.length;Q++){let me=fe[Q],Pe=null;if(f!==null)Pe=f.getViewport(me);else{let ae=d.getViewSubImage(h,me);Pe=ae.viewport,Q===0&&(e.setRenderTargetTextures(w,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(w))}let V=F[Q];V===void 0&&(V=new hn,V.layers.enable(Q),V.viewport=new Rt,F[Q]=V),V.matrix.fromArray(me.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(me.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Q===0&&(D.matrix.copy(V.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),be===!0&&D.cameras.push(V)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Q=d.getDepthInformation(fe[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Q=0;Q<fe.length;Q++){let me=fe[Q].camera;if(me){let Pe=g[me];Pe||(Pe=new wa,g[me]=Pe);let V=d.getCameraImage(me);Pe.sourceTexture=V}}}}for(let fe=0;fe<E.length;fe++){let be=S[fe],ce=E[fe];be!==null&&ce!==void 0&&ce.update(be,se,c||o)}U&&U(O,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let le=new ug;le.setAnimationLoop(Y),this.setAnimationLoop=function(O){U=O},this.dispose=function(){}}},rS=new _t,_g=new ot;_g.set(-1,0,0,0,1,0,0,0,1);function oS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,lf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,w=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(rS.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_g),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aS(n,e,t,i){let s={},r={};function o(v,T){let w=T.program;i.uniformBlockBinding(v,w,s[v.id])}function a(v,T){let w=s[v.id];w===void 0&&(p(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",m));let E=T.program;i.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=n.createBuffer(),w=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],w=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,y=w.length;S<y;S++){let _=w[S];if(Array.isArray(_))for(let P=0,R=_.length;P<R;P++)u(_[P],S,P,E);else u(_,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,T,w,E){if(h(v,T,w,E)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let _=0;for(let P=0;P<y.length;P++){let R=y[P],N=x(R,!0);d(R,v.__data,_),_+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function d(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function h(v,T,w,E){let S=v.value,y=T+"_"+w;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let _=E[y],P=!1;for(let R=0;R<S.length;R++)f(S[R],_,R)===!0&&(P=!0);return P}return f(S,E,y)}function f(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{let E=T[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let T=v.uniforms,w=0,E=16;for(let y=0,_=T.length;y<_;y++){let P=Array.isArray(T[y])?T[y]:[T[y]];for(let R=0,N=P.length;R<N;R++){let F=P[R],D=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(T[y])||Array.isArray(F.value),$=w;for(let H=0,ie=D.length;H<ie;H++){let W=D[H],te=x(W,B),U=w%E,Y=U%te.boundary,le=U+Y;w+=Y,le!==0&&E-le<te.storage&&(w+=E-le),H===0&&($=w),w+=te.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((w-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let S=w%E;return S>0&&(w+=E-S),v.__size=w,v.__cache={},this}function x(v,T){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var lS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function cS(){return Yi===null&&(Yi=new Ds(lS,16,16,Vs,Ei),Yi.name="DFG_LUT",Yi.minFilter=Dn,Yi.magFilter=Dn,Yi.wrapS=Fi,Yi.wrapT=Fi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Xu=class{constructor(e={}){let{canvas:t=R0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,m=new Set([cu,lu,au]),g=new Set([$n,wi,vo,_r,su,ru]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,y=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,D=null,B=null,$=null;this._outputColorSpace=An;let Z=0,H=0,ie=null,W=-1,te=null,U=new Rt,Y=new Rt,le=null,O=new Je(0),se=0,fe=t.width,be=t.height,ce=1,De=null,J=null,Q=new Rt(0,0,fe,be),me=new Rt(0,0,fe,be),Pe=!1,V=new Ns,ae=new kc,K=!1,xe=!1,ye=new _t,nt=new C,Ge=new Rt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function at(){return ie===null?ce:1}let k=i;function qt(M,I){return t.getContext(M,I)}let ut,It,Me,Yt,Ze,st,A,b,z,ue,oe,Se,Te,ee,ne,we,Oe,L,j,he,ve,Ce,Le;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",ke,!1),k===null){let I="webgl2";if(k=qt(I,M),k===null)throw qt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(M){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Qe("WebGLRenderer: "+M.message),M}function et(){ut=new _M(k),ut.init(),ve=new nS(k,ut),It=new cM(k,ut,e,ve),Me=new eS(k,ut),It.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),D=k.createFramebuffer(),B=k.createFramebuffer(),$=k.createFramebuffer(),Yt=new SM(k),Ze=new H2,st=new tS(k,ut,Me,Ze,It,ve,Yt),A=new vM(R),b=new Mv(k),Ce=new aM(k,b),z=new bM(k,b,Yt,Ce),ue=new EM(k,z,b,Ce,Yt),L=new wM(k,It,st),ne=new uM(Ze),oe=new B2(R,A,ut,It,Ce,ne),Se=new oS(R,Ze),Te=new G2,ee=new Y2(ut),Oe=new oM(R,A,Me,ue,p,l),we=new j2(R,ue,It),Le=new aS(k,Yt,It,Me),j=new lM(k,ut,Yt),he=new MM(k,ut,Yt),Yt.programs=oe.programs,R.capabilities=It,R.extensions=ut,R.properties=Ze,R.renderLists=Te,R.shadowMap=we,R.state=Me,R.info=Yt}x!==$n&&(P=new AM(x,t.width,t.height,a,s,r));let de=new Af(R,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=ut.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ut.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(M){M===void 0||M===ce||(ce=M,this.setSize(fe,be,!1))},this.getSize=function(M){return M.set(fe,be)},this.setSize=function(M,I,q=!0){if(de.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=M,be=I,t.width=Math.floor(M*ce),t.height=Math.floor(I*ce),q===!0&&(t.style.width=M+"px",t.style.height=I+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(fe*ce,be*ce).floor()},this.setDrawingBufferSize=function(M,I,q){fe=M,be=I,ce=q,t.width=Math.floor(M*q),t.height=Math.floor(I*q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(x===$n){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(U)},this.getViewport=function(M){return M.copy(Q)},this.setViewport=function(M,I,q,G){M.isVector4?Q.set(M.x,M.y,M.z,M.w):Q.set(M,I,q,G),Me.viewport(U.copy(Q).multiplyScalar(at()).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,I,q,G){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,I,q,G),Me.scissor(Y.copy(me).multiplyScalar(at()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(M){Me.setScissorTest(Pe=M)},this.setOpaqueSort=function(M){De=M},this.setTransparentSort=function(M){J=M},this.getClearColor=function(M){return M.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,q=!0){let G=0;if(M){let X=!1;if(ie!==null){let Ae=ie.texture.format;X=m.has(Ae)}if(X){let Ae=ie.texture.type,Be=g.has(Ae),Re=Oe.getClearColor(),Ne=Oe.getClearAlpha(),Ye=Re.r,it=Re.g,gt=Re.b;Be?(v[0]=Ye,v[1]=it,v[2]=gt,v[3]=Ne,k.clearBufferuiv(k.COLOR,0,v)):(T[0]=Ye,T[1]=it,T[2]=gt,T[3]=Ne,k.clearBufferiv(k.COLOR,0,T))}else G|=k.COLOR_BUFFER_BIT}I&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),P!==null&&P.dispose(),Oe.dispose(),Te.dispose(),ee.dispose(),st.dispose(),Ze.dispose(),A.dispose(),ue.dispose(),z.dispose(),Ce.dispose(),Le.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",tm),de.removeEventListener("sessionend",nm),tr.stop()};function ct(M){M.preventDefault(),fa("WebGLRenderer: Context Lost."),N=!0}function $e(){fa("WebGLRenderer: Context Restored."),N=!1;let M=Yt.autoReset,I=we.enabled,q=we.autoUpdate,G=we.needsUpdate,X=we.type;et(),Yt.autoReset=M,we.enabled=I,we.autoUpdate=q,we.needsUpdate=G,we.type=X}function ke(M){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ht(M){let I=M.target;I.removeEventListener("dispose",ht),sn(I)}function sn(M){gi(M),Ze.remove(M)}function gi(M){let I=Ze.get(M).programs;I!==void 0&&(I.forEach(function(q){oe.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,q,G,X,Ae){I===null&&(I=Xe);let Be=X.isMesh&&X.matrixWorld.determinantAffine()<0,Re=ox(M,I,q,G,X);Me.setMaterial(G,Be);let Ne=q.index,Ye=1;if(G.wireframe===!0){if(Ne=z.getWireframeAttribute(q),Ne===void 0)return;Ye=2}let it=q.drawRange,gt=q.attributes.position,We=it.start*Ye,pt=(it.start+it.count)*Ye;Ae!==null&&(We=Math.max(We,Ae.start*Ye),pt=Math.min(pt,(Ae.start+Ae.count)*Ye)),Ne!==null?(We=Math.max(We,0),pt=Math.min(pt,Ne.count)):gt!=null&&(We=Math.max(We,0),pt=Math.min(pt,gt.count));let Zt=pt-We;if(Zt<0||Zt===1/0)return;Ce.setup(X,G,Re,q,Ne);let Nt,Dt=j;if(Ne!==null&&(Nt=b.get(Ne),Dt=he,Dt.setIndex(Nt)),X.isMesh)G.wireframe===!0?(Me.setLineWidth(G.wireframeLinewidth*at()),Dt.setMode(k.LINES)):Dt.setMode(k.TRIANGLES);else if(X.isLine){let Sn=G.linewidth;Sn===void 0&&(Sn=1),Me.setLineWidth(Sn*at()),X.isLineSegments?Dt.setMode(k.LINES):X.isLineLoop?Dt.setMode(k.LINE_LOOP):Dt.setMode(k.LINE_STRIP)}else X.isPoints?Dt.setMode(k.POINTS):X.isSprite&&Dt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Sn=X._multiDrawStarts,He=X._multiDrawCounts,kn=X._multiDrawCount,St=Ne?b.get(Ne).bytesPerElement:1,nr=Ze.get(G).currentProgram.getUniforms();for(let wn=0;wn<kn;wn++)nr.setValue(k,"_gl_DrawID",wn),Dt.render(Sn[wn]/St,He[wn])}else if(X.isInstancedMesh)Dt.renderInstances(We,Zt,X.count);else if(q.isInstancedBufferGeometry){let Sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,He=Math.min(q.instanceCount,Sn);Dt.renderInstances(We,Zt,He)}else Dt.render(We,Zt)};function em(M,I,q,G){F!==null&&M.isNodeMaterial&&F.setObject(G,M),K===!0&&ne.setState(M,q,!1),M.transparent===!0&&M.side===Jt&&M.forceSinglePass===!1?(M.side=Un,M.needsUpdate=!0,Jo(M,I,G),M.side=Hs,M.needsUpdate=!0,Jo(M,I,G),M.side=Jt):Jo(M,I,G)}this.compile=function(M,I,q=null){q===null&&(q=M),F!==null&&F.renderStart(M,I,q),S=ee.get(q),S.init(I),_.push(S),q.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==q&&M.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),xe=this.localClippingEnabled,K=ne.init(this.clippingPlanes,xe),K===!0&&ne.setGlobalState(this.clippingPlanes,I),F!==null&&we.render(S.state.shadowsArray,q,I);let G=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let Re=Ae[Be];em(Re,q,I,X),G.add(Re)}else em(Ae,q,I,X),G.add(Ae)}),S=_.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(M,I,q=null){let G=this.compile(M,I,q);return new Promise(X=>{function Ae(){if(G.forEach(function(Be){let Ne=Ze.get(Be).currentProgram;(Ne===void 0||Ne.isReady())&&G.delete(Be)}),G.size===0){X(M);return}setTimeout(Ae,10)}ut.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Yh=null;function sx(M){Yh&&Yh(M)}function tm(){tr.stop()}function nm(){tr.start()}let tr=new ug;tr.setAnimationLoop(sx),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(M){Yh=M,de.setAnimationLoop(M),M===null?tr.stop():tr.start()},de.addEventListener("sessionstart",tm),de.addEventListener("sessionend",nm),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(M,I);let q=de.enabled===!0&&de.isPresenting===!0,G=P!==null&&(ie===null||q)&&P.begin(R,ie);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(I),I=de.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,I,ie),S=ee.get(M,_.length),S.init(I),S.state.textureUnits=st.getTextureUnits(),_.push(S),ye.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ae.setFromArrayCamera(I):V.setFromProjectionMatrix(ye,hi,I.reversedDepth),xe=this.localClippingEnabled,K=ne.init(this.clippingPlanes,xe),E=Te.get(M,y.length),E.init(),y.push(E),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&Zh(Be,I,-1/0,R.sortObjects)}Zh(M,I,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(De,J),Ke=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ke&&Oe.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),K===!0&&ne.beginShadows();let X=S.state.shadowsArray;if(we.render(X,M,I),K===!0&&ne.endShadows(),(G&&P.hasRenderPass())===!1){let Be=E.opaque,Re=E.transmissive;if(S.setupLights(),I.isArrayCamera){let Ne=I.cameras;if(Re.length>0)for(let Ye=0,it=Ne.length;Ye<it;Ye++){let gt=Ne[Ye];sm(Be,Re,M,gt)}Ke&&Oe.render(M);for(let Ye=0,it=Ne.length;Ye<it;Ye++){let gt=Ne[Ye];im(E,M,gt,gt.viewport)}}else Re.length>0&&sm(Be,Re,M,I),Ke&&Oe.render(M),im(E,M,I)}ie!==null&&H===0&&(st.updateMultisampleRenderTarget(ie),st.updateRenderTargetMipmap(ie)),G&&P.end(R),M.isScene===!0&&M.onAfterRender(R,M,I),Ce.resetDefaultState(),W=-1,te=null,_.pop(),_.length>0?(S=_[_.length-1],st.setTextureUnits(S.state.textureUnits),K===!0&&ne.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,F!==null&&F.renderEnd()};function Zh(M,I,q,G){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Be=I.isArrayCamera?ae:V;if(!M.frustumCulled||M.intersectsFrustum(Be)){G&&Ge.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ye);let Re=ue.update(M),Ne=M.material;Ne.visible&&E.push(M,Re,Ne,q,Ge.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let Be=I.isArrayCamera?ae:V;if(!M.frustumCulled||M.intersectsFrustum(Be)){let Re=ue.update(M),Ne=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ge.copy(M.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ge.copy(Re.boundingSphere.center)),Ge.applyMatrix4(M.matrixWorld).applyMatrix4(ye)),Array.isArray(Ne)){let Ye=Re.groups;for(let it=0,gt=Ye.length;it<gt;it++){let We=Ye[it],pt=Ne[We.materialIndex];pt&&pt.visible&&E.push(M,Re,pt,q,Ge.z,We,I)}}else Ne.visible&&E.push(M,Re,Ne,q,Ge.z,null,I)}}}let Ae=M.children;for(let Be=0,Re=Ae.length;Be<Re;Be++)Zh(Ae[Be],I,q,G)}function im(M,I,q,G){let{opaque:X,transmissive:Ae,transparent:Be}=M;S.setupLightsView(q),K===!0&&ne.setGlobalState(R.clippingPlanes,q),G&&Me.viewport(U.copy(G)),X.length>0&&Nl(X,I,q),Ae.length>0&&Nl(Ae,I,q),Be.length>0&&Nl(Be,I,q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function sm(M,I,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let We=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new jn(1,1,{generateMipmaps:!0,type:We?Ei:$n,minFilter:vr,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[G.id],Be=G.viewport||U;Ae.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Ne=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(O),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),Ke&&Oe.render(q);let it=R.toneMapping;R.toneMapping=Xi;let gt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),K===!0&&ne.setGlobalState(R.clippingPlanes,G),Nl(M,q,G),st.updateMultisampleRenderTarget(Ae),st.updateRenderTargetMipmap(Ae),ut.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let pt=0,Zt=I.length;pt<Zt;pt++){let Nt=I[pt],{object:Dt,geometry:Sn,material:He,group:kn}=Nt;if(He.side===Jt&&Dt.layers.test(G.layers)){let St=He.side;He.side=Un,He.needsUpdate=!0,rm(Dt,q,G,Sn,He,kn),He.side=St,He.needsUpdate=!0,We=!0}}We===!0&&(st.updateMultisampleRenderTarget(Ae),st.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Re,Ne,Ye),R.setClearColor(O,se),gt!==void 0&&(G.viewport=gt),R.toneMapping=it}function Nl(M,I,q){let G=I.isScene===!0?I.overrideMaterial:null;for(let X=0,Ae=M.length;X<Ae;X++){let Be=M[X],{object:Re,geometry:Ne,group:Ye}=Be,it=Be.material;it.allowOverride===!0&&G!==null&&(it=G),Re.layers.test(q.layers)&&rm(Re,I,q,Ne,it,Ye)}}function rm(M,I,q,G,X,Ae){F!==null&&X.isNodeMaterial&&F.setObject(M,X),M.onBeforeRender(R,I,q,G,X,Ae),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(R,I,q,G,M,Ae),X.transparent===!0&&X.side===Jt&&X.forceSinglePass===!1?(X.side=Un,X.needsUpdate=!0,R.renderBufferDirect(q,I,G,X,M,Ae),X.side=Hs,X.needsUpdate=!0,R.renderBufferDirect(q,I,G,X,M,Ae),X.side=Jt):R.renderBufferDirect(q,I,G,X,M,Ae),M.onAfterRender(R,I,q,G,X,Ae)}function om(M){let I=0;for(let q of M)q.texture!==null&&I++;return I}function Jo(M,I,q){I.isScene!==!0&&(I=Xe);let G=Ze.get(M),X=S.state.lights,Ae=S.state.shadowsArray,Be=X.state.version,Re=oe.getParameters(M,X.state,Ae,I,q,S.state.lightProbeGridArray),Ne=oe.getProgramCacheKey(Re),Ye=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let it=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=A.get(M.envMap||G.environment,it),G.envMapRotation=G.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Ye===void 0&&(M.addEventListener("dispose",ht),Ye=new Map,G.programs=Ye,G.programVariants=new Map);let gt=Ye.get(Ne);if(gt!==void 0){if(G.currentProgram===gt&&G.lightsStateVersion===Be)return lm(M,Re),gt}else Re.uniforms=oe.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,q,Re),M.onBeforeCompile(Re,R),gt=oe.acquireProgram(Re,Ne),Ye.set(Ne,gt),G.uniforms=Re.uniforms;let We=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(We.clippingPlanes=ne.uniform),lm(M,Re),G.needsLights=lx(M),G.lightsStateVersion=Be,G.needsLights&&(We.ambientLightColor.value=X.state.ambient,We.sunLights.value=X.state.sun,We.sunLightShadows.value=X.state.sunShadow,We.directionalLights.value=X.state.directional,We.directionalLightShadows.value=X.state.directionalShadow,We.spotLights.value=X.state.spot,We.spotLightShadows.value=X.state.spotShadow,We.rectAreaLights.value=X.state.rectArea,We.ltc_1.value=X.state.rectAreaLTC1,We.ltc_2.value=X.state.rectAreaLTC2,We.pointLights.value=X.state.point,We.pointLightShadows.value=X.state.pointShadow,We.hemisphereLights.value=X.state.hemi,We.sunShadowMatrix.value=X.state.sunShadowMatrix,We.sunShadowCascade.value=X.state.sunShadowCascade,We.directionalShadowMatrix.value=X.state.directionalShadowMatrix,We.spotLightMatrix.value=X.state.spotLightMatrix,We.spotLightMap.value=X.state.spotLightMap,We.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=om(S.state.lightProbeGridArray),G.currentProgram=gt,G.uniformsList=null,gt}function rx(M,I,q,G,X){let Ae=Ze.get(M),Be=Ae.currentProgram.id+","+G+","+X,Re=Ae.programVariants.get(Be);return Re===void 0?(Re=Jo(M,I,q),Ae.programVariants.set(Be,Re)):(Ae.currentProgram=Re,Ae.uniformsList=null,Ae.outputColorSpace=G,Ae.toneMapping=X),Re}function am(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=_o.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function lm(M,I){let q=Ze.get(M);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function ox(M,I,q,G,X){I.isScene!==!0&&(I=Xe),st.resetTextureUnits();let Ae=I.fog,Be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,Re=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:yt.workingColorSpace,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ye=A.get(G.envMap||Be,Ne),it=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,gt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),We=!!q.morphAttributes.position,pt=!!q.morphAttributes.normal,Zt=!!q.morphAttributes.color,Nt=Xi;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let Dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Sn=Dt!==void 0?Dt.length:0,He=Ze.get(G),kn=S.state.lights;if(K===!0&&(xe===!0||M!==te)){let Ft=M===te&&G.id===W;ne.setState(G,M,Ft)}let St=!1,nr=!1;G.version===He.__version?He.needsLights&&He.lightsStateVersion!==kn.state.version||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ye||G.fog===!0&&He.fog!==Ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ne.numPlanes||He.numIntersection!==ne.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==gt||He.morphTargets!==We||He.morphNormals!==pt||He.morphColors!==Zt||He.morphTargetsCount!==Sn||He.numLightProbeGrids!==om(S.state.lightProbeGridArray)?St=!0:(He.outputColorSpace!==Re||He.toneMapping!==Nt)&&(nr=!0):(St=!0,He.__version=G.version);let wn=He.currentProgram;(St===!0||nr===!0)&&(wn=nr===!0?rx(G,I,X,Re,Nt):Jo(G,I,X),F&&G.isNodeMaterial&&F.onUpdateProgram(G,wn,He));let Ul=!1,Ts=!1,ir=!1,bt=wn.getUniforms(),un=He.uniforms;if(Me.useProgram(wn.program)&&(Ul=!0,Ts=!0,ir=!0),G.id!==W&&(W=G.id,Ts=!0),Ul||te!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),bt.setValue(k,"projectionMatrix",M.projectionMatrix),bt.setValue(k,"viewMatrix",M.matrixWorldInverse);let on=bt.map.cameraPosition;on!==void 0&&on.setValue(k,nt.setFromMatrixPosition(M.matrixWorld)),It.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&bt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),te!==M&&(te=M,Ts=!0,ir=!0)}if(He.needsLights&&(kn.state.sunShadowMap.length>0&&bt.setValue(k,"sunShadowMap",kn.state.sunShadowMap,st),kn.state.directionalShadowMap.length>0&&bt.setValue(k,"directionalShadowMap",kn.state.directionalShadowMap,st),kn.state.spotShadowMap.length>0&&bt.setValue(k,"spotShadowMap",kn.state.spotShadowMap,st),kn.state.pointShadowMap.length>0&&bt.setValue(k,"pointShadowMap",kn.state.pointShadowMap,st)),X.isSkinnedMesh){bt.setOptional(k,X,"bindMatrix"),bt.setOptional(k,X,"bindMatrixInverse");let Ft=X.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),bt.setValue(k,"boneTexture",Ft.boneTexture,st))}X.isBatchedMesh&&(bt.setOptional(k,X,"batchingTexture"),bt.setValue(k,"batchingTexture",X._matricesTexture,st),bt.setOptional(k,X,"batchingIdTexture"),bt.setValue(k,"batchingIdTexture",X._indirectTexture,st),bt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(k,"batchingColorTexture",X._colorsTexture,st));let yi=q.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&L.update(X,q,wn),(Ts||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,bt.setValue(k,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(un.envMapIntensity.value=I.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=cS()),Ts){if(bt.setValue(k,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&ax(un,ir),Ae&&G.fog===!0&&Se.refreshFogUniforms(un,Ae),Se.refreshMaterialUniforms(un,G,ce,be,S.state.transmissionRenderTarget[M.id]),He.needsLights&&He.numLightProbeGrids>0){let Ft=w,on=0;for(let Di of S.state.lightProbeGridArray)Di.texture!==null&&(Ft.textures[on]=Di.texture,Ft.min[on]=Di.boundingBox.min,Ft.max[on]=Di.boundingBox.max,Ft.resolution[on]=Di.resolution,Ft.intensity[on]=Di.intensity,on++);for(let Di in Ft)Ft[Di].length=on;un.probesSH.value=Ft.textures,un.probesMin.value=Ft.min,un.probesMax.value=Ft.max,un.probesResolution.value=Ft.resolution,un.probesIntensity.value=Ft.intensity}_o.upload(k,am(He),un,st)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_o.upload(k,am(He),un,st),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&bt.setValue(k,"center",X.center),bt.setValue(k,"modelViewMatrix",X.modelViewMatrix),bt.setValue(k,"normalMatrix",X.normalMatrix),bt.setValue(k,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Ft=G.uniformsGroups;for(let on=0,Di=Ft.length;on<Di;on++){let um=Ft[on];Le.update(um,wn),Le.bind(um,wn)}}return wn}function ax(M,I){M.ambientLightColor.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function lx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(M,I,q){let G=Ze.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ze.get(M.texture).__webglTexture=I,Ze.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let q=Ze.get(M);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,q=0){ie=M,Z=I,H=q;let G=null,X=!1,Ae=!1;if(M){let Re=Ze.get(M);if(Re.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(k.FRAMEBUFFER,Re.__webglFramebuffer),U.copy(M.viewport),Y.copy(M.scissor),le=M.scissorTest,Me.viewport(U),Me.scissor(Y),Me.setScissorTest(le),W=-1;return}else if(Re.__webglFramebuffer===void 0)st.setupRenderTarget(M);else if(Re.__hasExternalTextures)st.rebindTextures(M,Ze.get(M.texture).__webglTexture,Ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let it=M.depthTexture;if(Re.__boundDepthTexture!==it){if(it!==null&&Ze.has(it)&&(M.width!==it.image.width||M.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(M)}}let Ne=M.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let Ye=Ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ye[I])?G=Ye[I][q]:G=Ye[I],X=!0):M.samples>0&&st.useMultisampledRTT(M)===!1?G=Ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[q]:G=Ye,U.copy(M.viewport),Y.copy(M.scissor),le=M.scissorTest}else U.copy(Q).multiplyScalar(ce).round(),Y.copy(me).multiplyScalar(ce).round(),le=Pe;if(q!==0&&(G=D),Me.bindFramebuffer(k.FRAMEBUFFER,G)&&Me.drawBuffers(M,G),Me.viewport(U),Me.scissor(Y),Me.setScissorTest(le),X){let Re=Ze.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,Re.__webglTexture,q)}else if(Ae){let Re=I;for(let Ne=0;Ne<M.textures.length;Ne++){let Ye=Ze.get(M.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,Ye.__webglTexture,q,Re)}}else if(M!==null&&q!==0){let Re=Ze.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,q)}W=-1};function cm(M){let I=Ze.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=It.textureFormatReadable(M.format),I.__typeReadable=It.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,q,G,X,Ae,Be,Re=0){if(!(M&&M.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ye=Me.getBoundFramebuffer(k.READ_FRAMEBUFFER);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);try{let it=M.textures[Re],gt=it.format,We=it.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Re);let pt=cm(it);if(pt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-G&&q>=0&&q<=M.height-X&&k.readPixels(I,q,G,X,ve.convert(gt),ve.convert(We),Ae)}finally{Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(M,I,q,G,X,Ae,Be,Re=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(I>=0&&I<=M.width-G&&q>=0&&q<=M.height-X){let Ye=Me.getBoundFramebuffer(k.READ_FRAMEBUFFER);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);let it=M.textures[Re],gt=it.format,We=it.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Re);let pt=cm(it);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),k.readPixels(I,q,G,X,ve.convert(gt),ve.convert(We),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ye);let Nt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await P0(k,Nt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Zt),k.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,q=0){let G=Math.pow(2,-q),X=Math.floor(M.image.width*G),Ae=Math.floor(M.image.height*G),Be=I!==null?I.x:0,Re=I!==null?I.y:0;st.setTexture2D(M,0),Me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Be,Re,X,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(M,I,q=null,G=null,X=0,Ae=0){let Be,Re,Ne,Ye,it,gt,We,pt,Zt,Nt=M.isCompressedTexture?M.mipmaps[Ae]:M.image;if(q!==null)Be=q.max.x-q.min.x,Re=q.max.y-q.min.y,Ne=q.isBox3?q.max.z-q.min.z:1,Ye=q.min.x,it=q.min.y,gt=q.isBox3?q.min.z:0;else{let bt=Math.pow(2,-X);Be=Math.floor(M.width*bt),Re=Math.floor(M.height*bt),M.isDataArrayTexture?Ne=Nt.depth:M.isData3DTexture?Ne=Math.floor(Nt.depth*bt):Ne=1,Ye=0,it=0,gt=0}G!==null?(We=G.x,pt=G.y,Zt=G.z):(We=0,pt=0,Zt=0);let Dt=ve.convert(I.format),Sn=ve.convert(I.type),He;I.isData3DTexture?(st.setTexture3D(I,0),He=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(st.setTexture2DArray(I,0),He=k.TEXTURE_2D_ARRAY):(st.setTexture2D(I,0),He=k.TEXTURE_2D),Me.activeTexture(k.TEXTURE0),Me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),Me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Me.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);let kn=Me.getParameter(k.UNPACK_ROW_LENGTH),St=Me.getParameter(k.UNPACK_IMAGE_HEIGHT),nr=Me.getParameter(k.UNPACK_SKIP_PIXELS),wn=Me.getParameter(k.UNPACK_SKIP_ROWS),Ul=Me.getParameter(k.UNPACK_SKIP_IMAGES);Me.pixelStorei(k.UNPACK_ROW_LENGTH,Nt.width),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt.height),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,Ye),Me.pixelStorei(k.UNPACK_SKIP_ROWS,it),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,gt);let Ts=M.isDataArrayTexture||M.isData3DTexture,ir=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let bt=Ze.get(M),un=Ze.get(I),yi=Ze.get(bt.__renderTarget),Ft=Ze.get(un.__renderTarget);Me.bindFramebuffer(k.READ_FRAMEBUFFER,yi.__webglFramebuffer),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let on=0;on<Ne;on++)Ts&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.get(M).__webglTexture,X,gt+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.get(I).__webglTexture,Ae,Zt+on)),k.blitFramebuffer(Ye,it,Ye+Be,it+Re,We,pt,We+Be,pt+Re,k.DEPTH_BUFFER_BIT,k.NEAREST);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ze.has(M)){let bt=Ze.get(M),un=Ze.get(I);Me.bindFramebuffer(k.READ_FRAMEBUFFER,B),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let yi=0;yi<Ne;yi++)Ts?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.__webglTexture,X,gt+yi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,X),ir?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,Ae,Zt+yi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,Ae),X!==0?k.blitFramebuffer(Ye,it,Ye+Be,it+Re,We,pt,We+Be,pt+Re,k.COLOR_BUFFER_BIT,k.NEAREST):ir?k.copyTexSubImage3D(He,Ae,We,pt,Zt+yi,Ye,it,Be,Re):k.copyTexSubImage2D(He,Ae,We,pt,Ye,it,Be,Re);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ir?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(He,Ae,We,pt,Zt,Be,Re,Ne,Dt,Sn,Nt.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(He,Ae,We,pt,Zt,Nt.width,Nt.height,Ne,Dt,Nt.data):k.texSubImage3D(He,Ae,We,pt,Zt,Be,Re,Ne,Dt,Sn,Nt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ae,We,pt,Be,Re,Dt,Sn,Nt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ae,We,pt,Nt.width,Nt.height,Dt,Nt.data):k.texSubImage2D(k.TEXTURE_2D,Ae,We,pt,Be,Re,Dt,Sn,Nt);Me.pixelStorei(k.UNPACK_ROW_LENGTH,kn),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,nr),Me.pixelStorei(k.UNPACK_SKIP_ROWS,wn),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,Ul),Ae===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&k.generateMipmap(He),Me.unbindTexture()},this.initRenderTarget=function(M){Ze.get(M).__webglFramebuffer===void 0&&st.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?st.setTextureCube(M,0):M.isData3DTexture?st.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?st.setTexture2DArray(M,0):st.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){Z=0,H=0,ie=null,Me.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var bg={format:"dice_of_history.map.v1",id:"palbang_v3",name:"팔방 윷판",shape:"octagon",sides:8,side_len:4,spoke_len:3,start:0,goal:0,center:48,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:0,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:.3535,y:.8536,type:"event",name:"살수",ring:"outer",next:[3],shortcut:null,type_ko:"역사 이벤트",event_id:"1-1"},{id:3,x:.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:.7071,y:.7071,type:"fortress",name:"주작 동남성",ring:"outer",next:[5],shortcut:34,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:5,x:.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:.8536,y:.3535,type:"treasure",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"보물상자"},{id:7,x:.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:0,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:36,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"카드"},{id:11,x:.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:.7071,y:-.7071,type:"fortress",name:"청룡 동북성",ring:"outer",next:[13],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.3535,y:-.8536,type:"fwd",name:"귀주",ring:"outer",next:[15],shortcut:null,type_ko:"앞으로 3칸",event_id:"1-4",step:3,place:"귀주의 바람"},{id:15,x:.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:0,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:40,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-.3535,y:-.8536,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-.7071,y:-.7071,type:"fortress",name:"현무 서북성",ring:"outer",next:[21],shortcut:42,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:21,x:-.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:0,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:44,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.8536,y:.3535,type:"event",name:"처인성",ring:"outer",next:[27],shortcut:null,type_ko:"역사 이벤트",event_id:"1-5",defense_bonus:1},{id:27,x:-.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-.7071,y:.7071,type:"fortress",name:"백호 서남성",ring:"outer",next:[29],shortcut:46,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-.3535,y:.8536,type:"treasure",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"보물상자"},{id:31,x:-.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:0,y:.6667,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:0,y:.3333,type:"normal",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"일반"},{id:34,x:.4714,y:.4714,type:"normal",name:"",ring:"spoke1",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:.2357,y:.2357,type:"back",name:"진창",ring:"spoke1",next:[48],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:36,x:.6667,y:0,type:"fwd",name:"역참",ring:"spoke2",next:[37],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:37,x:.3333,y:0,type:"normal",name:"",ring:"spoke2",next:[48],shortcut:null,type_ko:"일반"},{id:38,x:.4714,y:-.4714,type:"back",name:"진창",ring:"spoke3",next:[39],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:39,x:.2357,y:-.2357,type:"normal",name:"",ring:"spoke3",next:[48],shortcut:null,type_ko:"일반"},{id:40,x:0,y:-.6667,type:"normal",name:"",ring:"spoke4",next:[41],shortcut:null,type_ko:"일반"},{id:41,x:0,y:-.3333,type:"normal",name:"",ring:"spoke4",next:[48],shortcut:null,type_ko:"일반"},{id:42,x:-.4714,y:-.4714,type:"fwd",name:"역참",ring:"spoke5",next:[43],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:43,x:-.2357,y:-.2357,type:"normal",name:"",ring:"spoke5",next:[48],shortcut:null,type_ko:"일반"},{id:44,x:-.6667,y:0,type:"normal",name:"",ring:"spoke6",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.3333,y:0,type:"normal",name:"",ring:"spoke6",next:[48],shortcut:null,type_ko:"일반"},{id:46,x:-.4714,y:.4714,type:"normal",name:"",ring:"spoke7",next:[47],shortcut:null,type_ko:"일반"},{id:47,x:-.2357,y:.2357,type:"normal",name:"",ring:"spoke7",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[33],shortcut:null,type_ko:"중앙 결전"}],map_version:3};var Mg={format:"dice_of_history.map.v1",id:"basic_v3",name:"기본 윷판",shape:"square",sides:4,side_len:8,spoke_len:4,start:0,goal:0,center:44,round_cap:8,warp:{gates:[14,45],mode:"random_other",rule:"이동으로 딱 멈추면 다른 문으로 순간이동. 도착 칸에 상대가 있으면 전투"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.75,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.25,type:"treasure",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"보물상자"},{id:4,x:1,y:0,type:"normal",name:"",ring:"outer",next:[5],shortcut:45,type_ko:"일반"},{id:5,x:1,y:-.25,type:"back",name:"진창",ring:"outer",next:[6],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:6,x:1,y:-.5,type:"card",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"카드"},{id:7,x:1,y:-.75,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:35,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.75,y:-1,type:"fwd",name:"역참",ring:"outer",next:[10],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:10,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:.25,y:-1,type:"event",name:"황산벌",ring:"outer",next:[12],shortcut:null,type_ko:"역사 이벤트",event_id:"1-3"},{id:12,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[13],shortcut:47,type_ko:"일반"},{id:13,x:-.25,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:-.5,y:-1,type:"warp",name:"봉수대 1",ring:"outer",next:[15],shortcut:null,type_ko:"워프 문"},{id:15,x:-.75,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-1,y:-.75,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-1,y:-.5,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-1,y:-.25,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[21],shortcut:49,type_ko:"일반"},{id:21,x:-1,y:.25,type:"fwd",name:"역참",ring:"outer",next:[22],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:22,x:-1,y:.5,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-1,y:.75,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:41,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.75,y:1,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.5,y:1,type:"treasure",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"보물상자"},{id:27,x:-.25,y:1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:0,y:1,type:"normal",name:"",ring:"outer",next:[29],shortcut:51,type_ko:"일반"},{id:29,x:.25,y:1,type:"back",name:"명량",ring:"outer",next:[30],shortcut:null,type_ko:"뒤로 2칸",event_id:"1-9",step:-2,place:"명량의 물살"},{id:30,x:.5,y:1,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:.75,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:.75,y:.75,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:.5,y:.5,type:"treasure",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"보물상자"},{id:34,x:.25,y:.25,type:"normal",name:"",ring:"spoke0",next:[33],shortcut:null,type_ko:"일반"},{id:35,x:.75,y:-.75,type:"normal",name:"",ring:"spoke1",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:.5,y:-.5,type:"normal",name:"",ring:"spoke1",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.25,y:-.25,type:"normal",name:"",ring:"spoke1",next:[44],shortcut:null,type_ko:"일반"},{id:38,x:-.75,y:-.75,type:"normal",name:"",ring:"spoke2",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:-.5,type:"card",name:"",ring:"spoke2",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-.25,y:-.25,type:"normal",name:"",ring:"spoke2",next:[44],shortcut:null,type_ko:"일반"},{id:41,x:-.75,y:.75,type:"normal",name:"",ring:"spoke3",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-.5,y:.5,type:"normal",name:"",ring:"spoke3",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.25,y:.25,type:"normal",name:"",ring:"spoke3",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[34],shortcut:null,type_ko:"중앙 결전"},{id:45,x:.6667,y:0,type:"warp",name:"봉수대 2",ring:"spoke0.5",next:[46],shortcut:null,type_ko:"워프 문"},{id:46,x:.3333,y:0,type:"normal",name:"",ring:"spoke0.5",next:[44],shortcut:null,type_ko:"일반"},{id:47,x:0,y:-.6667,type:"normal",name:"",ring:"spoke1.5",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:-.3333,type:"normal",name:"",ring:"spoke1.5",next:[44],shortcut:null,type_ko:"일반"},{id:49,x:-.6667,y:0,type:"fwd",name:"역참",ring:"spoke2.5",next:[50],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:50,x:-.3333,y:0,type:"normal",name:"",ring:"spoke2.5",next:[44],shortcut:null,type_ko:"일반"},{id:51,x:0,y:.6667,type:"normal",name:"",ring:"spoke3.5",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:0,y:.3333,type:"normal",name:"",ring:"spoke3.5",next:[44],shortcut:null,type_ko:"일반"}],map_version:3,mid_spoke_len:3};var Sg={format:"dice_of_history.map.v1",id:"warpgate_v3",name:"워프게이트 윷판",shape:"square",sides:4,side_len:12,spoke_len:6,start:0,goal:0,center:68,round_cap:9,warp:{gates:[4,8,16,21,28,32,40,46,55,65],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8333,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.6667,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.3333,type:"warp",name:"봉수대 1",ring:"outer",next:[5],shortcut:null,type_ko:"워프 문"},{id:5,x:1,y:.1667,type:"back",name:"진창",ring:"outer",next:[6],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:6,x:1,y:0,type:"normal",name:"",ring:"outer",next:[7],shortcut:69,type_ko:"일반"},{id:7,x:1,y:-.1667,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-.3333,type:"warp",name:"봉수대 7",ring:"outer",next:[9],shortcut:null,type_ko:"워프 문"},{id:9,x:1,y:-.5,type:"treasure",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"보물상자"},{id:10,x:1,y:-.6667,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:1,y:-.8333,type:"fwd",name:"역참",ring:"outer",next:[12],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:12,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[13],shortcut:53,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.8333,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.6667,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.3333,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[17],shortcut:null,type_ko:"워프 문"},{id:17,x:.1667,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[19],shortcut:72,type_ko:"일반"},{id:19,x:-.1667,y:-1,type:"fwd",name:"청해진",ring:"outer",next:[20],shortcut:null,type_ko:"앞으로 3칸",event_id:"1-10",step:3,place:"청해진 뱃길"},{id:20,x:-.3333,y:-1,type:"card",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"카드"},{id:21,x:-.5,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[22],shortcut:null,type_ko:"워프 문"},{id:22,x:-.6667,y:-1,type:"normal",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"일반"},{id:23,x:-.8333,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[25],shortcut:58,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-1,y:-.8333,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-1,y:-.6667,type:"normal",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"일반"},{id:27,x:-1,y:-.5,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-.3333,type:"warp",name:"봉수대 3",ring:"outer",next:[29],shortcut:null,type_ko:"워프 문"},{id:29,x:-1,y:-.1667,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[31],shortcut:75,type_ko:"일반"},{id:31,x:-1,y:.1667,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:.3333,type:"warp",name:"봉수대 9",ring:"outer",next:[33],shortcut:null,type_ko:"워프 문"},{id:33,x:-1,y:.5,type:"treasure",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"보물상자"},{id:34,x:-1,y:.6667,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:.8333,type:"back",name:"진창",ring:"outer",next:[36],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:36,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[37],shortcut:63,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:37,x:-.8333,y:1,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-.6667,y:1,type:"fwd",name:"역참",ring:"outer",next:[39],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:39,x:-.5,y:1,type:"normal",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"일반"},{id:40,x:-.3333,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-.1667,y:1,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:0,y:1,type:"normal",name:"",ring:"outer",next:[43],shortcut:78,type_ko:"일반"},{id:43,x:.1667,y:1,type:"event",name:"한산도",ring:"outer",next:[44],shortcut:null,type_ko:"역사 이벤트",event_id:"1-8"},{id:44,x:.3333,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:.5,y:1,type:"card",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"카드"},{id:46,x:.6667,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[47],shortcut:null,type_ko:"워프 문"},{id:47,x:.8333,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:48,x:.8333,y:.8333,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:49,x:.6667,y:.6667,type:"normal",name:"",ring:"spoke0",next:[48],shortcut:null,type_ko:"일반"},{id:50,x:.5,y:.5,type:"normal",name:"",ring:"spoke0",next:[49],shortcut:null,type_ko:"일반"},{id:51,x:.3333,y:.3333,type:"normal",name:"",ring:"spoke0",next:[50],shortcut:null,type_ko:"일반"},{id:52,x:.1667,y:.1667,type:"normal",name:"",ring:"spoke0",next:[51],shortcut:null,type_ko:"일반"},{id:53,x:.8333,y:-.8333,type:"normal",name:"",ring:"spoke1",next:[54],shortcut:null,type_ko:"일반"},{id:54,x:.6667,y:-.6667,type:"normal",name:"",ring:"spoke1",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.5,y:-.5,type:"warp",name:"봉수대 5",ring:"spoke1",next:[56],shortcut:null,type_ko:"워프 문"},{id:56,x:.3333,y:-.3333,type:"normal",name:"",ring:"spoke1",next:[57],shortcut:null,type_ko:"일반"},{id:57,x:.1667,y:-.1667,type:"normal",name:"",ring:"spoke1",next:[68],shortcut:null,type_ko:"일반"},{id:58,x:-.8333,y:-.8333,type:"normal",name:"",ring:"spoke2",next:[59],shortcut:null,type_ko:"일반"},{id:59,x:-.6667,y:-.6667,type:"normal",name:"",ring:"spoke2",next:[60],shortcut:null,type_ko:"일반"},{id:60,x:-.5,y:-.5,type:"treasure",name:"",ring:"spoke2",next:[61],shortcut:null,type_ko:"보물상자"},{id:61,x:-.3333,y:-.3333,type:"normal",name:"",ring:"spoke2",next:[62],shortcut:null,type_ko:"일반"},{id:62,x:-.1667,y:-.1667,type:"normal",name:"",ring:"spoke2",next:[68],shortcut:null,type_ko:"일반"},{id:63,x:-.8333,y:.8333,type:"normal",name:"",ring:"spoke3",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:-.6667,y:.6667,type:"normal",name:"",ring:"spoke3",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:-.5,y:.5,type:"warp",name:"봉수대 6",ring:"spoke3",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:-.3333,y:.3333,type:"normal",name:"",ring:"spoke3",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:-.1667,y:.1667,type:"normal",name:"",ring:"spoke3",next:[68],shortcut:null,type_ko:"일반"},{id:68,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[52],shortcut:null,type_ko:"중앙 결전"},{id:69,x:.75,y:0,type:"normal",name:"",ring:"spoke0.5",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:.5,y:0,type:"back",name:"진창",ring:"spoke0.5",next:[71],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:71,x:.25,y:0,type:"normal",name:"",ring:"spoke0.5",next:[68],shortcut:null,type_ko:"일반"},{id:72,x:0,y:-.75,type:"normal",name:"",ring:"spoke1.5",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:0,y:-.5,type:"normal",name:"",ring:"spoke1.5",next:[74],shortcut:null,type_ko:"일반"},{id:74,x:0,y:-.25,type:"normal",name:"",ring:"spoke1.5",next:[68],shortcut:null,type_ko:"일반"},{id:75,x:-.75,y:0,type:"normal",name:"",ring:"spoke2.5",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5,y:0,type:"fwd",name:"역참",ring:"spoke2.5",next:[77],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:77,x:-.25,y:0,type:"normal",name:"",ring:"spoke2.5",next:[68],shortcut:null,type_ko:"일반"},{id:78,x:0,y:.75,type:"normal",name:"",ring:"spoke3.5",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:0,y:.5,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:.25,type:"normal",name:"",ring:"spoke3.5",next:[68],shortcut:null,type_ko:"일반"}],map_version:3,mid_spoke_len:4};var wg={format:"dice_of_history.map.v1",id:"daejangjeong_v3",name:"대장정 윷판",shape:"square",sides:4,side_len:14,spoke_len:7,start:0,goal:0,center:80,round_cap:9,warp:{gates:[6,11,22,26,36,40,48,53,65,77],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""},fwd:{ko:"앞으로 3칸",remake_name:"역참",color:"#f2c14a",effect:""},back:{ko:"뒤로 2칸",remake_name:"진창",color:"#5a4632",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8571,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.7143,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5714,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.4286,type:"treasure",name:"",ring:"outer",next:[5],shortcut:null,type_ko:"보물상자"},{id:5,x:1,y:.2857,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:.1429,type:"warp",name:"봉수대 1",ring:"outer",next:[7],shortcut:null,type_ko:"워프 문"},{id:7,x:1,y:0,type:"normal",name:"",ring:"outer",next:[8],shortcut:81,type_ko:"일반"},{id:8,x:1,y:-.1429,type:"fwd",name:"역참",ring:"outer",next:[9],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:9,x:1,y:-.2857,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:1,y:-.4286,type:"event",name:"안시성",ring:"outer",next:[11],shortcut:null,type_ko:"역사 이벤트",event_id:"1-2",defense_bonus:2},{id:11,x:1,y:-.5714,type:"warp",name:"봉수대 7",ring:"outer",next:[12],shortcut:null,type_ko:"워프 문"},{id:12,x:1,y:-.7143,type:"normal",name:"",ring:"outer",next:[13],shortcut:null,type_ko:"일반"},{id:13,x:1,y:-.8571,type:"back",name:"진창",ring:"outer",next:[14],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:14,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[15],shortcut:62,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:15,x:.8571,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.7143,y:-1,type:"fwd",name:"역참",ring:"outer",next:[17],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:17,x:.5714,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:.4286,y:-1,type:"card",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"카드"},{id:19,x:.2857,y:-1,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:.1429,y:-1,type:"normal",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"일반"},{id:21,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[22],shortcut:85,type_ko:"일반"},{id:22,x:-.1429,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[23],shortcut:null,type_ko:"워프 문"},{id:23,x:-.2857,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-.4286,y:-1,type:"normal",name:"",ring:"outer",next:[25],shortcut:null,type_ko:"일반"},{id:25,x:-.5714,y:-1,type:"treasure",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"보물상자"},{id:26,x:-.7143,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[27],shortcut:null,type_ko:"워프 문"},{id:27,x:-.8571,y:-1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[29],shortcut:68,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-1,y:-.8571,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:-.7143,type:"back",name:"진창",ring:"outer",next:[31],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:31,x:-1,y:-.5714,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:-.4286,type:"event",name:"진주성",ring:"outer",next:[33],shortcut:null,type_ko:"역사 이벤트",event_id:"1-7",defense_bonus:2},{id:33,x:-1,y:-.2857,type:"normal",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"일반"},{id:34,x:-1,y:-.1429,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[36],shortcut:89,type_ko:"일반"},{id:36,x:-1,y:.1429,type:"warp",name:"봉수대 3",ring:"outer",next:[37],shortcut:null,type_ko:"워프 문"},{id:37,x:-1,y:.2857,type:"fwd",name:"역참",ring:"outer",next:[38],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:38,x:-1,y:.4286,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-1,y:.5714,type:"card",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-1,y:.7143,type:"warp",name:"봉수대 9",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-1,y:.8571,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[43],shortcut:74,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:43,x:-.8571,y:1,type:"normal",name:"",ring:"outer",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:-.7143,y:1,type:"fwd",name:"역참",ring:"outer",next:[45],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:45,x:-.5714,y:1,type:"normal",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:-.4286,y:1,type:"treasure",name:"",ring:"outer",next:[47],shortcut:null,type_ko:"보물상자"},{id:47,x:-.2857,y:1,type:"normal",name:"",ring:"outer",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:-.1429,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[49],shortcut:null,type_ko:"워프 문"},{id:49,x:0,y:1,type:"normal",name:"",ring:"outer",next:[50],shortcut:93,type_ko:"일반"},{id:50,x:.1429,y:1,type:"back",name:"진창",ring:"outer",next:[51],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:51,x:.2857,y:1,type:"normal",name:"",ring:"outer",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:.4286,y:1,type:"event",name:"행주산성",ring:"outer",next:[53],shortcut:null,type_ko:"역사 이벤트",event_id:"1-6",defense_bonus:2},{id:53,x:.5714,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[54],shortcut:null,type_ko:"워프 문"},{id:54,x:.7143,y:1,type:"normal",name:"",ring:"outer",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.8571,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:56,x:.8571,y:.8571,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:57,x:.7143,y:.7143,type:"normal",name:"",ring:"spoke0",next:[56],shortcut:null,type_ko:"일반"},{id:58,x:.5714,y:.5714,type:"normal",name:"",ring:"spoke0",next:[57],shortcut:null,type_ko:"일반"},{id:59,x:.4286,y:.4286,type:"treasure",name:"",ring:"spoke0",next:[58],shortcut:null,type_ko:"보물상자"},{id:60,x:.2857,y:.2857,type:"normal",name:"",ring:"spoke0",next:[59],shortcut:null,type_ko:"일반"},{id:61,x:.1429,y:.1429,type:"normal",name:"",ring:"spoke0",next:[60],shortcut:null,type_ko:"일반"},{id:62,x:.8571,y:-.8571,type:"normal",name:"",ring:"spoke1",next:[63],shortcut:null,type_ko:"일반"},{id:63,x:.7143,y:-.7143,type:"normal",name:"",ring:"spoke1",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:.5714,y:-.5714,type:"normal",name:"",ring:"spoke1",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:.4286,y:-.4286,type:"warp",name:"봉수대 5",ring:"spoke1",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:.2857,y:-.2857,type:"normal",name:"",ring:"spoke1",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:.1429,y:-.1429,type:"normal",name:"",ring:"spoke1",next:[80],shortcut:null,type_ko:"일반"},{id:68,x:-.8571,y:-.8571,type:"normal",name:"",ring:"spoke2",next:[69],shortcut:null,type_ko:"일반"},{id:69,x:-.7143,y:-.7143,type:"normal",name:"",ring:"spoke2",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:-.5714,y:-.5714,type:"normal",name:"",ring:"spoke2",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:-.4286,y:-.4286,type:"card",name:"",ring:"spoke2",next:[72],shortcut:null,type_ko:"카드"},{id:72,x:-.2857,y:-.2857,type:"normal",name:"",ring:"spoke2",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:-.1429,y:-.1429,type:"normal",name:"",ring:"spoke2",next:[80],shortcut:null,type_ko:"일반"},{id:74,x:-.8571,y:.8571,type:"normal",name:"",ring:"spoke3",next:[75],shortcut:null,type_ko:"일반"},{id:75,x:-.7143,y:.7143,type:"normal",name:"",ring:"spoke3",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5714,y:.5714,type:"normal",name:"",ring:"spoke3",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.4286,y:.4286,type:"warp",name:"봉수대 6",ring:"spoke3",next:[78],shortcut:null,type_ko:"워프 문"},{id:78,x:-.2857,y:.2857,type:"normal",name:"",ring:"spoke3",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:-.1429,y:.1429,type:"normal",name:"",ring:"spoke3",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[61],shortcut:null,type_ko:"중앙 결전"},{id:81,x:.8,y:0,type:"normal",name:"",ring:"spoke0.5",next:[82],shortcut:null,type_ko:"일반"},{id:82,x:.6,y:0,type:"normal",name:"",ring:"spoke0.5",next:[83],shortcut:null,type_ko:"일반"},{id:83,x:.4,y:0,type:"back",name:"진창",ring:"spoke0.5",next:[84],shortcut:null,type_ko:"뒤로 2칸",step:-2},{id:84,x:.2,y:0,type:"normal",name:"",ring:"spoke0.5",next:[80],shortcut:null,type_ko:"일반"},{id:85,x:0,y:-.8,type:"normal",name:"",ring:"spoke1.5",next:[86],shortcut:null,type_ko:"일반"},{id:86,x:0,y:-.6,type:"normal",name:"",ring:"spoke1.5",next:[87],shortcut:null,type_ko:"일반"},{id:87,x:0,y:-.4,type:"normal",name:"",ring:"spoke1.5",next:[88],shortcut:null,type_ko:"일반"},{id:88,x:0,y:-.2,type:"normal",name:"",ring:"spoke1.5",next:[80],shortcut:null,type_ko:"일반"},{id:89,x:-.8,y:0,type:"normal",name:"",ring:"spoke2.5",next:[90],shortcut:null,type_ko:"일반"},{id:90,x:-.6,y:0,type:"normal",name:"",ring:"spoke2.5",next:[91],shortcut:null,type_ko:"일반"},{id:91,x:-.4,y:0,type:"fwd",name:"역참",ring:"spoke2.5",next:[92],shortcut:null,type_ko:"앞으로 3칸",step:3},{id:92,x:-.2,y:0,type:"normal",name:"",ring:"spoke2.5",next:[80],shortcut:null,type_ko:"일반"},{id:93,x:0,y:.8,type:"normal",name:"",ring:"spoke3.5",next:[94],shortcut:null,type_ko:"일반"},{id:94,x:0,y:.6,type:"normal",name:"",ring:"spoke3.5",next:[95],shortcut:null,type_ko:"일반"},{id:95,x:0,y:.4,type:"normal",name:"",ring:"spoke3.5",next:[96],shortcut:null,type_ko:"일반"},{id:96,x:0,y:.2,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"}],map_version:3,mid_spoke_len:5};var Eg=`id,name,tier,role,move_dice,atk,def,int_min,int_max,stat_sum,nation,faction,release,motion
C01,화랑 낭도,일반,공격,1,2,1,1,2,4.5,신라,주작,출시,창
C15,가야 철갑병,일반,방어,1,1,2,1,2,4.5,가야,주작,출시,창
C08,태학 학생,일반,지능,1,1,1,2,3,4.5,고구려,현무,출시,붓
C22,고려 척후병,일반,솔로,1,2,1,1,2,4.5,고려,백호,출시,활
C29,관창,매직,공격,1,3,1,1,2,5.5,신라,주작,출시,창
C30,이억기,매직,방어,1,2,3,1,2,6.5,조선,청룡,출시,활
C31,명림답부,매직,지능,1,1,1,2,4,5.0,고구려,현무,출시,부채
C23,김만덕,매직,솔로,1,2,2,1,2,5.5,조선,청룡,출시,부채
C03,계백,유니크,공격,1,4,2,2,3,8.5,백제,주작,출시,칼
C18,양만춘,레어,방어,1,2,4,1,2,7.5,고구려,현무,출시,활
C17,서희,레어,방어,1,1,3,1,2,5.5,고려,백호,출시,부채
C11,최무선,레어,지능,1,2,1,3,4,6.5,고려,백호,출시,화포
C09,허난설헌,레어,지능,1,1,1,3,4,5.5,조선,청룡,출시,붓
C25,장보고,유니크,솔로,2,3,3,2,3,8.5,신라,주작,출시,칼
C05,김유신,전설,공격,1,4,3,2,3,9.5,신라,주작,출시,칼
C20,강감찬,유니크,방어,1,2,3,2,3,7.5,고려,백호,출시,부채
C19,권율,유니크,방어,1,2,4,2,3,8.5,조선,청룡,출시,칼
C10,선덕여왕,유니크,지능,1,1,3,3,5,8.0,신라,주작,출시,부채
C13,황희,유니크,지능,1,2,2,3,5,8.0,조선,청룡,출시,붓
C26,을지문덕,유니크,솔로,1,4,3,2,3,9.5,고구려,현무,출시,창
C07,연개소문,전설,공격,2,5,3,2,3,10.5,고구려,현무,출시,칼
C21,이순신,전설,방어,1,4,4,2,3,10.5,조선,청룡,출시,활
C14,세종대왕,전설,지능,2,2,2,4,5,8.5,조선,청룡,출시,붓`;function Fn(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,die:i=>Math.floor(t()*i)+1,int:i=>Math.floor(t()*i),state:()=>e}}function Tg(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var Mr=["일반","매직","레어","유니크","전설"];function mS(n){let e=n.replace(/^\uFEFF/,""),t=[],i=[],s="",r=!1;for(let l=0;l<e.length;l++){let c=e[l];r?c==='"'?e[l+1]==='"'?(s+='"',l++):r=!1:s+=c:c==='"'?r=!0:c===","?(i.push(s),s=""):c===`
`||c==="\r"?(c==="\r"&&e[l+1]===`
`&&l++,i.push(s),s="",i.some(u=>u!=="")&&t.push(i),i=[]):s+=c}i.push(s),i.some(l=>l!=="")&&t.push(i);let[o,...a]=t;return a.map(l=>Object.fromEntries(o.map((c,u)=>[c,l[u]??""])))}function Ag(n,e=!0){return mS(n).filter(t=>!e||t.release==="출시").map(t=>({id:t.id,name:t.name,tier:t.tier,role:t.role,move:Number(t.move_dice),atk:Number(t.atk),def:Number(t.def),intMin:Number(t.int_min),intMax:Number(t.int_max),statSum:Number(t.stat_sum),ability:t.ability,nation:t.nation,release:t.release,faction:t.faction||void 0,motion:t.motion||void 0}))}var Zu=n=>`t${n}`,Rf=n=>n==="outer"?null:typeof n=="number"?n:Number(n.slice(1));function Rg(n,e="stop"){if(n.format!=="dice_of_history.map.v1")throw new Error(`map format: ${n.format}`);let t=new Map(n.cells.map(h=>[h.id,h])),i=n.start,s=[i],r=t.get(i).next[0];for(;r!==i;)s.push(r),r=t.get(r).next[0];s.push(i);let o=s.length-1;if(o!==n.sides*n.side_len)throw new Error(`outer length ${o} != ${n.sides}*${n.side_len}`);let a=new Map([["outer",s]]),l=new Set,c=new Map;s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;let x=[p];for(;x[x.length-1]!==n.center;)x.push(t.get(x[x.length-1]).next[0]);c.set(f,x.slice(0,-1))}),s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;if(2*f%n.side_len!==0||f===0)throw new Error(`shortcut must start at a corner or side middle (index ${f})`);let x=f/n.side_len,m=[p];for(;m[m.length-1]!==i;)m.push(t.get(m[m.length-1]).next[0]);let g=[...s.slice(0,f+1),...m],v=e==="stop"&&2*f<o?c.get(f+o/2):void 0;if(e==="always"||!v){a.set(x,g),g.length<s.length&&(e==="always"||2*f<=o)&&l.add(x);return}let T=[...s.slice(0,f+1),...c.get(f),n.center,...[...v].reverse(),...s.slice(f+o/2)];a.set(x,T),T.length<s.length&&l.add(x),g.length<T.length&&a.set(Zu(x),g)});let u=new Set(n.cells.filter(h=>(h.defense_bonus??0)>=2).map(h=>h.id)),d=new Map;for(let h of n.warp?.gates??[]){let f=s.slice(0,-1).indexOf(h);if(f>=0)d.set(h,{route:"outer",idx:f});else{let p=v=>a.get(v).length-a.get(v).indexOf(h),x=[...a.keys()].filter(v=>typeof v=="number"&&a.get(v).includes(h));if(!x.length)throw new Error(`warp gate ${h} not on any route`);let m=e==="always"?x.slice(0,1):x.filter(v=>l.has(v)),g=(m.length?m:x).reduce((v,T)=>p(T)<p(v)?T:v);d.set(h,{route:g,idx:a.get(g).indexOf(h)})}}return{id:n.id,name:n.name,S:n.side_len,center:n.center,roundCap:n.round_cap,cells:t,routes:a,turn:l,fort:u,gatePos:d,gates:[...d.keys()]}}var ja=[{name:"삼도 수군",ids:["C21","C30"],kind:"martial",cond:"sea",dice:.2,intLo:1,intTop:0},{name:"안시성",ids:["C07","C18"],kind:"martial",cond:"fort",dice:.2,intLo:1,intTop:0},{name:"화랑의 맹세",ids:["C05","C29"],kind:"martial",cond:null,dice:.2,intLo:1,intTop:0},{name:"임진년의 바다와 땅",ids:["C21","C19"],kind:"martial",cond:"def",dice:.1,intLo:0,intTop:0},{name:"선덕의 장군",ids:["C10","C05"],kind:"intel",cond:null,dice:.1,intLo:1,intTop:0},{name:"세종의 정승",ids:["C14","C13"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"화포의 계보",ids:["C21","C11"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"거란을 막은 두 사람",ids:["C17","C20"],kind:"martial",cond:null,dice:.1,intLo:0,intTop:0},{name:"청야의 계보",ids:["C31","C26"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"바닷길",ids:["C25","C30"],kind:"martial",cond:"sea",dice:.1,intLo:0,intTop:0},{name:"나눔의 곳간",ids:["C23","C09"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1}],Cg=["명량","한산도","살수","청해진"],Cf={enabled:!1,condStep:.05,cap:.2},wo={dice3up:0,intLo:0,intTop:0,partners:[]};function el(n){let e=new Set(n.map(t=>t.id));return ja.filter(t=>e.has(t.ids[0])&&e.has(t.ids[1]))}function di(n,e,t,i,s=0){if(!i.enabled)return s?{...wo,dice3up:Math.min(i.cap,s)}:wo;let r=i.overrides??{},o=0,a="",l=0,c=0,u="";for(let h of el(n)){let f={dice:h.dice,intLo:h.intLo,intTop:h.intTop,...r[h.name]??{}};if(f.dice>0){let p=h.cond==="sea"&&t.sea||h.cond==="fort"&&t.fort&&e==="d"||h.cond==="def"&&e==="d",x=f.dice+(p?i.condStep:0);x>o&&(o=x,a=h.name)}f.intLo>l&&(l=Math.floor(f.intLo),u=h.name),f.intTop>c&&(c=f.intTop,u=u||h.name)}let d=[...new Set([a,u].filter(h=>h))];return{dice3up:Math.min(i.cap,s+o),intLo:l,intTop:c,partners:d}}function Pf(n){let e=Math.min(n,.3333333323333333),t=[1/6-e/2,1/6-e/2,1/6+e/4,1/6+e/4,1/6+e/4,1/6+e/4],i=[];return t.reduce((s,r)=>(i.push(s+r),s+r),0),i}function Lf(n,e){let t=Pf(e),i=n*t[5],s=1;for(;s<6&&i>t[s-1];)s++;return s}var Sr={move:"이동 전",battle:"전투 전",after:"결과 뒤"},Tt=(n,e,t,i,s={})=>({name:n,kind:e,when:t,text:i,...s}),kf=[Tt("축지법","이동","move","주사위 대신 1~10칸을 무작위로 나아갑니다",{easy:!0,chase:!0}),Tt("역마","이동","move","주사위 대신 4칸 앞이나 뒤로 갑니다",{easy:!0,pick:"dir"}),Tt("천리 짚신","이동","move","2턴 동안 이동 +1",{easy:!0,chase:!0}),Tt("순풍","이동","move","이번 이동 주사위는 큰 눈만 나옵니다",{easy:!0,chase:!0}),Tt("길눈","이동","move","이번에는 지나가는 갈림길에서도 지름길로 꺾습니다",{chase:!0}),Tt("화친 서찰","이동","move","삼십육계 1장을 얻습니다"),Tt("새옹지마","이동","move","바로 앞 순위 파티와 자리를 바꿉니다. 3·4위일 때만 쓸 수 있습니다",{rare:!0,chase:!0}),Tt("함정","방해","move","지금 칸에 숨깁니다. 멈추는 파티는 누구든 6칸 뒤로",{easy:!0}),Tt("진흙탕","방해","move","상대 한 파티의 다음 이동 -2",{easy:!0,pick:"foe"}),Tt("헛소문","방해","move","나를 뺀 모두의 기세 -25%"),Tt("흉년","방해","move","1라운드 동안 모두 전투 주사위 -1개"),Tt("외적 침입","방해","move","고른 칸에 외적을 세웁니다",{off:"외적은 049에서 들어옵니다"}),Tt("도깨비 장난","방해","move","밟고 있는 칸을 꽝으로 바꿉니다"),Tt("소매치기","방해","move","상대 한 파티의 카드 1장을 무작위로 뺏습니다",{pick:"foe"}),Tt("함성","전투","battle","이번 전투 주사위 +1개",{easy:!0}),Tt("병법 베끼기","전투","battle","상대 주사위 개수의 절반을 더 굴립니다"),Tt("병법서","전투","battle","판이 끝날 때까지 지혜 합 +1. 한 판에 한 번"),Tt("홀수 부적","전투","battle","상대 최종 점수가 홀수면 마지막 주사위 1개를 지웁니다",{easy:!0,secret:!0}),Tt("짝수 부적","전투","battle","상대 최종 점수가 짝수면 마지막 주사위 1개를 지웁니다",{easy:!0,secret:!0}),Tt("홀수 도깨비","전투","battle","상대 주사위 합이 홀수면 절반이 됩니다",{rare:!0,secret:!0}),Tt("짝수 도깨비","전투","battle","상대 주사위 합이 짝수면 절반이 됩니다",{rare:!0,secret:!0}),Tt("모 아니면 도","전투","battle","내 주사위 합이 짝수면 1.5배, 홀수면 절반"),Tt("한 번 더","전투","battle","내 가장 낮은 주사위 1개를 다시 굴립니다"),Tt("방패막이","전투","battle","지면 밀리는 칸이 절반이 됩니다",{easy:!0}),Tt("구원병","전투","battle","순위에 따라 점수 +1~+3. 꼴찌가 +3",{chase:!0}),Tt("뒤바꾸기","결과","after","두 최종 점수를 맞바꿉니다",{rare:!0}),Tt("물귀신 작전","결과","after","이긴 쪽도 같은 칸만큼 밀려납니다"),Tt("다시 한 판","결과","after","진 전투를 없던 일로 하고 다시 싸웁니다",{easy:!0}),Tt("기세 북돋움","기세","move","내 파티 기세 +25%",{easy:!0}),Tt("큰 기세","기세","move","내 파티 기세 +50%",{rare:!0})],Ri=new Map(kf.map(n=>[n.name,n])),At=Object.fromEntries([{id:"C29",name:"화랑의 기개",when:"after",text:"진 뒤에 씁니다. 다음에 공격할 때 주사위 +1개"},{id:"C30",name:"전라우수영",when:"battle",side:"d",text:"막을 때 주사위 +1개, 물길 칸이면 +2개"},{id:"C31",name:"청야 전술",when:"move",pick:"foe",text:"상대 한 파티의 다음 이동 -2"},{id:"C23",name:"구휼",when:"move",text:"곳간을 열어 카드 1장을 얻습니다"},{id:"C03",name:"결사대",when:"after",text:"진 뒤에 씁니다. 이긴 쪽도 같은 칸만큼 밀려납니다"},{id:"C18",name:"안시성",when:"battle",side:"d",text:"막을 때 주사위 +1개, 성 칸이면 +2개"},{id:"C17",name:"담판",when:"battle",text:"싸우지 않고 비깁니다. 아무도 밀려나지 않습니다"},{id:"C11",name:"진포의 불꽃",alt:"화통도감",when:"move",text:"지금 칸에 화약을 묻습니다. 멈추는 파티는 출발점으로"},{id:"C09",name:"광한전 백옥루",alt:"난설헌집",when:"move",text:"기세 25%가 남고, 다음 전투의 지혜 합 +2"},{id:"C25",name:"해상왕",when:"move",text:"주사위 대신 1~10칸을 무작위로 나아갑니다"},{id:"C05",name:"용화향도",when:"battle",text:"상대 주사위의 절반을 더 굴리고, 신라 위인이 둘 이상이면 지혜 합 +3"},{id:"C20",name:"귀주대첩",alt:"흥화진",when:"battle",text:"상대 최종 점수가 홀수면 마지막 주사위 1개를 지웁니다"},{id:"C19",name:"행주대첩",when:"after",text:"진 전투를 없던 일로 하고 다시 싸웁니다"},{id:"C10",name:"첨성대",when:"move",text:"이번 이동 주사위는 큰 눈만 나옵니다"},{id:"C13",name:"네 말도 옳다",alt:"화친 서찰",when:"move",text:"삼십육계 1장을 얻습니다"},{id:"C26",name:"살수대첩",when:"battle",text:"상대 주사위 합이 짝수면 절반이 됩니다"},{id:"C07",name:"오도일섬",when:"battle",side:"a",text:"이번 차례와 다음 차례, 공격 주사위 +2개"},{id:"C21",name:"한산대첩",when:"after",text:"진 뒤에 씁니다. 두 최종 점수를 맞바꿉니다"},{id:"C14",name:"훈민정음",when:"battle",text:"이번 전투의 지혜 합 +5"}].map(n=>[n.id,n])),tl=n=>n.filter(e=>At[e.id]),If={skills:!1,cards:!1,ki:{lead:25,mind:15,tile:25,turn:0},cost:80,legend:100,start:3,max:5,dealBattle:!1,rare:.3,chase:[.4,2.5],relief:[1,3],safe:5,trap:6,easy:!1,ban:[],dolDice:.03,dolInt:.27},Df={...If,skills:!0,cards:!0,ki:{lead:35,mind:20,tile:25,turn:20}},$s=()=>({dice:0,copy:0,reroll:0,gamble:0,halve:[],erase:[],wise:0,relief:0,shield:!1}),Qu=(n,e)=>Math.abs(n)%2===1==(e==="odd");function Pg(n,e,t,i=0){let s=[];for(let o=0;o<n;o++)s.push(i>0?Lf(t.next(),i):t.die(6));let r=s;return e.mode==="keep"&&n>e.keep&&(r=[...s].sort((o,a)=>a-o).slice(0,e.keep)),{dice:s,kept:r,sum:r.reduce((o,a)=>o+a,0)}}function Lg(n,e,t=0,i=0){if(!t&&!i)return n.intMin+e.int(n.intMax-n.intMin+1);let s=Math.min(n.intMin+t,n.intMax),r=n.intMax-s+1;if(!i||r<=1)return s+e.int(r);let o=Math.min(1,1/r+i),a=e.next();return a<o?n.intMax:Math.min(n.intMax-1,s+Math.floor((a-o)/(1-o)*(r-1)))}function fn(n){return n.reduce((e,t)=>t.atk>e.atk?t:e)}function pn(n){return n.reduce((e,t)=>t.def>e.def?t:e)}function nl(n,e,t,i,s,r,o=wo){let a=e==="a"?fn(n):pn(n),l=e==="a"?a.atk:a.def,c=Pg(l,s,r,o.dice3up),u=n.filter(h=>h!==a).map(h=>({id:h.id,value:Lg(h,r,o.intLo,o.intTop)})),d=c.sum+u.reduce((h,f)=>h+f.value,0)+t+i;return{lead:a.id,stat:e==="a"?"atk":"def",statValue:l,roll:c,intRolls:u,terrain:t,comeback:i,bias:o,total:d}}function Nf(n){let{a:e,d:t}=n[n.length-1];return e.total===t.total?null:{rolls:n,attackerWins:e.total>t.total,diff:Math.ceil(Math.abs(e.total-t.total))}}function kg(n,e,t,i,s,r,o,a=wo,l=wo){let c=[];for(let u=0;u<1e3;u++){let d=c.length===0,h=nl(n,"a",0,d?i:0,r,o,a),f=nl(e,"d",t,d?s:0,r,o,l);c.push({a:h,d:f});let p=Nf(c);if(p)return p}throw new Error("battle did not resolve")}function gS(n,e,t,i){if(!n.dol||n.role!=="지능")return{value:e};let s=t*n.dol,r=(n.intMax-n.intMin)/2;return s<=r?{value:i.next()<s/r?n.intMax:e}:i.next()<s-r?{value:n.intMax+1,open:1}:{value:n.intMax}}function Ju(n,e,t,i,s=.27){let r={a:fn(n.men),d:pn(e.men)},o={a:n,d:e},a={a:r.a.atk,d:r.d.def},l=f=>Math.max(1,a[f]+o[f].boost.dice-o[f].less),c={a:l("a"),d:l("d")},u=f=>{let p=o[f],x=f==="a"?"d":"a",m=c[f]+p.boost.copy*Math.floor(c[x]/2),g=Pg(m,t,i,p.bias.dice3up),v=[];for(let w=0;w<p.boost.reroll;w++){let E=g.dice.indexOf(Math.min(...g.dice)),S=g.dice[E],y=p.bias.dice3up>0?Lf(i.next(),p.bias.dice3up):i.die(6);g.dice[E]=y,v.push({k:"reroll",i:E,from:S,to:y}),g.kept=t.mode==="keep"&&m>t.keep?[...g.dice].sort((_,P)=>P-_).slice(0,t.keep):g.dice,g.sum=g.kept.reduce((_,P)=>_+P,0)}let T=p.men.filter(w=>w!==r[f]).map(w=>({id:w.id,...gS(w,Lg(w,i,p.bias.intLo,p.bias.intTop),s,i)}));return{r:g,fx:v,intRolls:T}},d={a:u("a"),d:u("d")},h=f=>{let p=o[f],{r:x,fx:m,intRolls:g}=d[f],v=o[f==="a"?"d":"a"].boost,T=x.sum;for(let S=0;S<p.boost.gamble;S++){let y=Qu(T,"even"),_=Math.ceil(y?T*1.5:T/2);m.push({k:"gamble",hit:y,from:T,to:_}),T=_}for(let S of v.halve){let y=Qu(T,S),_=y?Math.ceil(T/2):T;m.push({k:"halve",p:S,hit:y,from:T,to:_}),T=_}let w=T,E=x.dice.map((S,y)=>y);T+=g.reduce((S,y)=>S+y.value,0)+p.boost.wise+p.boost.relief+p.terrain+p.token;for(let S of v.erase){let y=Qu(T,S)&&E.length>0,_=y?E.pop():void 0,P=y?Math.max(0,T-x.dice[_]):T;m.push({k:"erase",p:S,hit:y,from:T,to:P,i:_}),T=P}return{lead:r[f].id,stat:f==="a"?"atk":"def",statValue:a[f],roll:x,intRolls:g,terrain:p.terrain,comeback:p.token,bias:p.bias,total:T,base:w,...m.length?{fx:m}:{},...p.boost.wise?{wise:p.boost.wise}:{},...p.boost.relief?{relief:p.boost.relief}:{}}};return{a:h("a"),d:h("d")}}var Ng={start:0,max:0,earn:{evade:0,card:0},cards:!1,cardMax:5},Uf={start:1,max:3,earn:{evade:.5,card:.3},cards:!1,cardMax:5},Ig=(n,e)=>{let t=new Array(n.length+e.length-1).fill(0);return n.forEach((i,s)=>e.forEach((r,o)=>{t[s+o]+=i*r})),t};function Dg(n,e,t){let i=e==="a"?fn(n):pn(n),s=Pf(t.dice3up),r=[0,...s.map((a,l)=>(a-(s[l-1]??0))/s[5])],o=[1];for(let a=0;a<(e==="a"?i.atk:i.def);a++)o=Ig(o,r);for(let a of n)if(a!==i){let l=Math.min(a.intMin+t.intLo,a.intMax),c=a.intMax-l+1,u=c>1?Math.min(1,1/c+t.intTop):1;o=Ig(o,Array.from({length:a.intMax+1},(d,h)=>h<l?0:h===a.intMax?u:(1-u)/(c-1)))}return o}function yS(n,e,t){let i=new Map,s=new Map,r=0,o=0;n.forEach((l,c)=>e.forEach((u,d)=>{let h=c-d-t,f=l*u;if(!f||!h)return;let p=Math.ceil(Math.abs(h)),x=h>0?s:i;x.set(p,(x.get(p)??0)+f),h>0?r+=f:o+=f}));let a=r+o||1;for(let l of[i,s])for(let[c,u]of l)l.set(c,u/a);return{win:r/a,lossA:i,lossD:s}}function wr(n,e,t=1.5){let i=n.players[e.attacker].men,s=n.players[e.defender].men,r=n.rules,o=n.isFort(e.node),a=n.isSea(e.node),l=yS(Dg(i,"a",di(i,"a",{fort:!1,sea:a},r.partner)),Dg(s,"d",di(s,"d",{fort:o,sea:a},r.partner)),e.terrain);if((e.side==="a"?l.win:1-l.win)>=.5)return!1;let u=e.side==="a"?e.hit-1:n.players[e.defender].idx,d=0;for(let[h,f]of e.side==="a"?l.lossA:l.lossD)d+=f*(r.pushCap?Math.min(u,h,r.pushCap):h>=r.resetAt?u:Math.min(u,h));return d>=t}var Ku={aim:2,push:.37-1/3,perfect:.4-1/3,edge:.06,mid:.3,period:1400,tap:220,aiPerfect:.12,aiLeast:.07},Xt="mid";function Ug(n,e){if(!(n>e.tap))return{at:.5,zone:Xt};let t=((n-e.tap)/e.period+.25)%1,i=t<.5?t*2:2-t*2;return{at:i,zone:i<=e.edge?"low!":i>=1-e.edge?"high!":Math.abs(i-.5)<=e.mid/2?Xt:i<.5?"low":"high"}}function ju(n,e,t){return e===Xt?[]:Array.from({length:t.aim},(i,s)=>(e.startsWith("high")?n-t.aim:0)+s+1)}function Fg(n,e,t){let i=e===Xt?0:e.endsWith("!")?t.perfect:t.push,s=ju(n,e,t);return Array.from({length:n},(r,o)=>1/n+(s.includes(o+1)?i/t.aim:-i/(n-t.aim)))}function Og(n,e,t,i){if(e===Xt)return i.die(n);let s=i.next(),r=Fg(n,e,t);for(let o=0;o<n-1;o++)if(s-=r[o],s<0)return o+1;return n}function Eo(n,e,t,i){let s=[0,...Fg(n,t,i)],r=[1];for(let o=0;o<e;o++){let a=Array.from({length:r.length+n},()=>0);r.forEach((l,c)=>s.forEach((u,d)=>{a[c+d]+=l*u})),r=a}return r}function Er(n,e,t){let i=n.route(e),s=t?1:n.moveDice(e),r=t?0:n.stepPlus(e),o=t??Math.max(1,(s===1?n.rules.moveFaces:s*n.rules.move2Faces)+r),a=Math.max(1,s+r),l=[];for(let c=1;c<=o&&e.idx+c<i.length;c++){let u=e.idx+c,d=i[u],h=u===i.length-1,f=h?null:n.occupant(e.index,d),p=n.board.cells.get(d).type,x=h?"goal":f!==null?"foe":n.turnsAt(e,u)!==null?d===n.board.center?"center":"shortcut":n.blank.has(d)?"plain":n.rules.warps&&n.board.gatePos.has(d)?"warp":p==="treasure"||p==="fwd"||p==="back"?p:"plain",m=h||f!==null;if((m||c>=a)&&l.push({node:d,idx:u,steps:Math.max(s,c-r),atLeast:m,kind:x,foe:f}),m)break}return l}var xS=n=>n.reduce((e,t)=>e+t,0)/n.length;function vS(n,e,t){let i=n.remaining(e);if(t.kind==="goal")return i+12;let s=t.idx-e.idx;if(t.foe!==null){let o=n.players[t.foe],a=fn(e.men),l=pn(o.men),c=(f,p)=>f.filter(x=>x!==p).reduce((x,m)=>x+(m.intMin+m.intMax)/2,0),u=a.atk*3.5+c(e.men,a)-l.def*3.5-c(o.men,l)-(n.isFort(t.node)?n.rules.combat.fortBonus:n.rules.combat.plainBonus),d=1/(1+Math.exp(-u/2.6)),h=4;return d*(s+h)+(1-d)*(s-1-h)}let r=n.turnsAt(e,t.idx);return r!==null?i-(n.board.routes.get(r).length-1-t.idx):t.kind==="warp"?i-xS([...n.board.gatePos].filter(([o])=>o!==t.node).map(([,o])=>n.board.routes.get(o.route).length-1-o.idx)):t.kind==="fwd"||t.kind==="back"?s+(n.board.cells.get(t.node).step??0):s}function Ff(n,e,t){let i=Er(n,e),s=n.moveDice(e),r=Eo(s===1?n.rules.moveFaces:n.rules.move2Faces,s,t,n.rules.gauge);return il(n,e,i,r,n.stepPlus(e))}function il(n,e,t,i,s=0){let r=t[t.length-1],o=0;return i.forEach((a,l)=>{a>0&&l>0&&(o+=a*vS(n,e,t.find(c=>c.idx===e.idx+Math.max(1,l+s))??r))}),o}function Bg(n,e,t,i=n.rules.gauge.aiPerfect,s=n.rules.gauge.aiLeast){if(!n.gaugeOpen(e))return Xt;let r=Ff(n,e,Xt),o=Ff(n,e,"low")-r,a=Ff(n,e,"high")-r;if(Math.max(o,a)<s)return Xt;let l=a>=o?"high":"low";return t.next()<i?`${l}!`:l}var sl={combat:{mode:"count",keep:3,fortBonus:2,plainBonus:0},moveFaces:6,move2Faces:5,resetAt:7,pushCap:0,comeback:0,winContinue:!1,warps:!0,extraRoll:!1,bountyGp:0,bountyGauge:0,showdown:!1,showdownAdv:2,warpBattle:!1,defendAdvance:0,chainMax:4,rollGauge:!1,gauge:Ku,evade:Ng,power:If,partner:Cf},Hg={...sl,showdown:!0,warpBattle:!0,bountyGp:10,bountyGauge:20},_S={...sl,combat:{mode:"keep",keep:3,fortBonus:2,plainBonus:1},pushCap:4,comeback:1},zg={...Hg,partner:{...Cf,enabled:!0}},Gg={...zg,defendAdvance:1,chainMax:4,rollGauge:!0,evade:Uf},Of={...Gg,evade:{...Uf,cards:!0},power:Df},bS={...Of,evade:{...Of.evade,onlyEmpty:!0},power:{...Df,dealBattle:!0}},rl={b016:{label:"",rules:Hg},current:{label:"",rules:sl},v2:{label:"",rules:_S},p021:{label:"",rules:zg},p047:{label:"",rules:Gg},p048:{label:"",rules:Of},p047e:{label:"",rules:bS}};function Vg(n,e={}){return{...n,...e,combat:{...n.combat,...e.combat??{}},gauge:{...n.gauge,...e.gauge??{}},evade:{...n.evade,...e.evade??{}},power:{...n.power,...e.power??{}},partner:{...n.partner,...e.partner??{}}}}var Wg=60,qg=n=>({...n,halve:[...n.halve],erase:[...n.erase]});function $g(n,e,t,i,s){let r=qg(n),o=t.players.length-1;switch(e){case"함성":r.dice++;break;case"병법 베끼기":r.copy++;break;case"병법서":r.wise++;break;case"홀수 부적":case"C20":r.erase.push("odd");break;case"짝수 부적":r.erase.push("even");break;case"홀수 도깨비":r.halve.push("odd");break;case"짝수 도깨비":case"C26":r.halve.push("even");break;case"모 아니면 도":r.gamble++;break;case"한 번 더":r.reroll++;break;case"방패막이":r.shield=!0;break;case"구원병":r.relief+=Math.round(1+2*(t.rank(i)-1)/Math.max(1,o));break;case"C30":r.dice+=t.isSea(s.node)?2:1;break;case"C18":r.dice+=t.isFort(s.node)?2:1;break;case"C05":r.copy++,i.men.filter(a=>a.nation==="신라").length>=2&&(r.wise+=3);break;case"C07":r.dice+=2;break;case"C14":r.wise+=5;break}return r}function Bf(n,e,t){let i=n.players[e.attacker],s=n.players[e.defender],r=n.rules,o=n.standing(i,"a",s),a=n.standing(s,"d",i),l=n.isSea(e.node),c=n.isFort(e.node),u=Fn(18593+n.round*131+e.node*7),d=e.side==="a",h=n.famine>0?1:0,f=w=>({...qg(t),dice:t.dice+w.dice,wise:t.wise+w.wise}),p={men:i.men,terrain:0,token:i.token,bias:di(i.men,"a",{fort:!1,sea:l},r.partner),boost:d?f(o):o,less:h},x={men:s.men,terrain:e.terrain,token:s.token,bias:di(s.men,"d",{fort:c,sea:l},r.partner),boost:d?a:f(a),less:h},m=(w,E)=>E>=r.resetAt?w:Math.min(w,E),g=e.hit-1,v=s.idx,T=0;for(let w=0;w<Wg;w++){let E=Ju(p,x,r.combat,u,r.power.dolInt),S=E.a.total-E.d.total;if(!S)continue;let y=S>0===d,_=Math.abs(S);T+=y?2+Math.min(8,m(d?v:g,_))/2:-m(d?g:v,t.shield?Math.ceil(_/2):_)}return T/Wg}var Xg=(n,e,t)=>n.players.some(i=>{if(i===e||i.idx===0&&e.idx>t)return!1;let s=n.route(i).indexOf(n.nodeOf(e));return s>i.idx&&s-i.idx<=t}),MS=(n,e,t)=>t.reduce((i,s)=>n.remaining(n.players[s])<n.remaining(n.players[i])?s:i);function SS(n,e){let t=n.players[e.player],i=n.rules,s=n.moveDice(t),r=s===1?i.moveFaces:i.move2Faces,o=n.stepPlus(t),a=Er(n,t),l=E=>il(n,t,a,E,o),c=Eo(r,s,Xt,i.gauge),u=l(c),d=Math.floor(r/2),h=Array.from({length:r+1},(E,S)=>S>r-d?1/d:0),f=h;s===2&&(f=new Array(2*r+1).fill(0),h.forEach((E,S)=>h.forEach((y,_)=>{f[S+_]+=E*y})));let p=Er(n,t,10),x=il(n,t,p,Array.from({length:11},(E,S)=>S?.1:0),o),m=E=>ES.has(E)&&t.men.some(S=>wS.has(S.id))&&t.gauge<100,g=E=>il(n,t,Er(n,t,4),Array.from({length:5},(S,y)=>+(y===E)),0),v=[];for(let E of[...e.cards,...e.skills]){let S=e.skills.includes(E),y=(_,P={})=>v.push([_,S?{skill:E,foe:P.foe}:{card:E,...P}]);if(!(S&&m(E)))switch(E){case"축지법":case"C25":y(x-u-.8);break;case"역마":y(g(4)-u-.6,{dir:1});break;case"천리 짚신":y(1);break;case"순풍":case"C10":y(l(f)-u-.4);break;case"길눈":{let _=p.filter(P=>P.steps<6&&(P.kind==="shortcut"||P.kind==="center"));y(_.length?2:-1);break}case"화친 서찰":case"C13":y(t.evade<2?1:.1);break;case"새옹지마":y(n.remaining(t)-n.remaining(n.tradeWith(t))-2);break;case"함정":case"C11":y(Xg(n,t,6)?2:-1);break;case"진흙탕":case"C31":{let _=MS(n,t,e.foes[E]);y(n.remaining(n.players[_])<n.remaining(t)||n.remaining(n.players[_])<14?1.5:.2,{foe:_});break}case"헛소문":y(n.players.reduce((_,P)=>_+(P===t?0:Math.min(25,P.gauge)),0)>=50?1.5:-1);break;case"흉년":{let _=P=>fn(P.men).atk+pn(P.men).def;y(_(t)*(n.players.length-1)<n.players.reduce((P,R)=>P+(R===t?0:_(R)),0)?1:-1);break}case"도깨비 장난":{let _=n.board.cells.get(n.nodeOf(t));y(["treasure","card","warp","fortress","fwd"].includes(_.type)&&Xg(n,t,8)?1:-1);break}case"소매치기":y(1.5,{foe:e.foes[E].reduce((_,P)=>n.players[P].hand.length>n.players[_].hand.length?P:_)});break;case"기세 북돋움":y(t.gauge<=80?1:.1);break;case"큰 기세":y(t.gauge<=60?1.5:.1);break;case"C23":case"C09":y(1);break}}let[T,w]=v.sort((E,S)=>S[0]-E[0])[0]??[0,null];return T>=.6?w:null}var wS=new Set(["C21","C14","C07","C05","C26","C19","C03","C20","C17"]),ES=new Set(["C31","C23","C13","C09","C11"]);function TS(n,e){let t=n.players[e.player],i=$s(),s=Bf(n,e,i),r=null,o=0;for(let a of e.cards){let l=a==="병법서"?1.2:Bf(n,e,$g(i,a,n,t,e))-s-.7;l>o&&(o=l,r={card:a})}for(let a of e.skills){let l=(a==="C17"?-s-.5:Bf(n,e,$g(i,a,n,t,e))-s-.9)+(a==="C07"?.5:0);l>o&&(o=l,r={skill:a})}return e.evade&&s+o<0&&wr(n,{player:e.player,side:e.side,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,cause:"path",tie:!1})?{evade:!0}:r}function AS(n,e){let t=e.side==="a"?e.hit-1:n.players[e.defender].idx,i=e.diff,s=i>=n.rules.resetAt?t:Math.min(t,i);for(let r of["C21","C19","C03","C29"])if(e.skills.includes(r)&&s>=(r==="C29"?0:r==="C03"?3:2))return{skill:r};for(let r of["뒤바꾸기","다시 한 판","물귀신 작전"])if(e.cards.includes(r)&&s>=(r==="물귀신 작전"?3:2))return{card:r};return null}function eh(n,e){return n.players[e.player].level==="easy"?RS(n,e):!e.cards.length&&!e.skills.length&&!e.evade?null:e.when==="move"?SS(n,e):e.when==="battle"?TS(n,e):AS(n,e)}function RS(n,e){let t=Fn(n.rngState()^n.round*977+e.player*31+e.when.length),i=[...e.cards.map(s=>({card:s,foe:e.foes[s]?.[0]})),...e.skills.map(s=>({skill:s,foe:e.foes[s]?.[0]}))];return i.length&&t.next()<.35?i[t.int(i.length)]:e.evade&&wr(n,{player:e.player,side:e.side,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,cause:"path",tie:!1})?{evade:!0}:null}var th=class{constructor(e,t,i,s=sl){re(this,"board");re(this,"rules");re(this,"seed");re(this,"players");re(this,"order");re(this,"roundCap");re(this,"round",1);re(this,"turnPos",0);re(this,"winner",null);re(this,"endedBy",null);re(this,"battles",0);re(this,"rng");re(this,"spoils");re(this,"chain",0);re(this,"traps",new Map);re(this,"blank",new Set);re(this,"famine",0);if(t.length<2)throw new Error("need 2+ players");for(let o of t)if(o.men.length<1||o.men.length>3)throw new Error("party must be 1~3 men");this.board=e,this.rules=s,this.seed=i>>>0,this.rng=Fn(this.seed),this.spoils=Fn(this.seed^918553724),this.players=t.map((o,a)=>({...o,men:[...o.men],index:a,route:"outer",idx:0,token:0,gp:0,gauge:0,fate:null,evade:s.evade.start,cards:0,hand:[],book:!1,muse:0,pluck:0,might:{dice:0,turns:0},shoes:0,mud:0,eye:!1}));let r=t.map((o,a)=>a);for(let o=r.length-1;o>0;o--){let a=this.rng.int(o+1);[r[o],r[a]]=[r[a],r[o]]}if(this.order=r,s.power.cards)for(let o of this.players){for(let a=0;a<s.power.start;a++)this.draw(o,void 0,s.power.dealBattle);s.power.skills&&!tl(o.men).length&&this.draw(o)}this.roundCap=s.roundCap??e.roundCap??15}get over(){return this.winner!==null}get current(){return this.order[this.turnPos]}route(e){return this.board.routes.get(e.route)}nodeOf(e){return this.route(e)[e.idx]}remaining(e){return this.route(e).length-1-e.idx}moveDice(e){return Math.min(...e.men.map(t=>t.move))}playTurn(e=Xt,t=(s,r)=>wr(s,r),i=eh){let s=this.turnSteps(e,[]),r=s.next();for(;!r.done;)r=s.next("kind"in r.value?i(this,r.value):t(this,r.value));return r.value}*turnSteps(e,t){if(this.over)throw new Error("game over");let i=this.current,s=this.round;yield*this.turn(i,t,e);let r=this.players[i];return r.might.turns>0&&r.might.turns--,r.shoes>0&&r.shoes--,this.famine>0&&this.famine--,this.over||(this.turnPos++,this.turnPos>=this.order.length&&(this.turnPos=0,this.round++,this.round>this.roundCap&&this.capEnd(t))),{player:i,round:s,events:t}}playToEnd(){let e=[];for(;!this.over;)e.push(...this.playTurn().events);return e}gaugeOpen(e){return this.rules.rollGauge&&e.fate===null}rollMove(e,t){let i=this.moveDice(e)===1?1:2,s=i===1?this.rules.moveFaces:this.rules.move2Faces,r=e.fate,o=Math.floor(s/2);return e.fate=null,Array.from({length:i},()=>r?this.rng.die(o)+(r==="high"?s-o:0):Og(s,t,this.rules.gauge,this.rng))}*turn(e,t,i){this.chain=0;let s=this.rules.power.skills||this.rules.power.cards?yield*this.prelude(e,t,i):{zone:i};(yield*this.moveOnce(e,t,s.zone,s.stride))&&this.rules.extraRoll&&!this.over&&(t.push({t:"extraRoll",player:e}),yield*this.moveOnce(e,t))}occupant(e,t){for(let i of this.players)if(i.index!==e&&i.idx>0&&this.nodeOf(i)===t)return i.index;return null}*moveOnce(e,t,i=Xt,s){let r=this.players[e];if(s&&s.steps<0)return yield*this.backUp(e,s,t);let o=!s&&this.gaugeOpen(r)?i:Xt,a=s?[]:this.rollMove(r,o),l=s?.by==="역마"?0:this.stepPlus(r),c=Math.max(1,(s?.steps??a.reduce((v,T)=>v+T,0))+l);s?.by!=="역마"&&(r.mud=0);let u=r.idx,d=!1;if(r.eye)for(let v=u+1;v<Math.min(u+c,this.route(r).length-1);v++){let T=this.turnAt(r.route,v);T!==null&&this.board.routes.get(T).length<this.route(r).length&&(r.route=T,d=!0)}r.eye=!1;let h=this.route(r),f=h.length-1,p=h[u],x={...l?{plus:l}:{},...s?{by:s.by}:{},...d?{eye:d}:{}},m=Math.min(u+c,f),g=new Map;this.players.forEach((v,T)=>{if(T!==e&&v.idx>0){let w=this.nodeOf(v);g.has(w)||g.set(w,T)}});for(let v=u+1;v<=Math.min(m,f-1);v++){let T=g.get(h[v]);if(T!==void 0)return t.push({t:"move",player:e,dice:a,steps:c,from:p,path:h.slice(u+1,v+1),zone:o,...x}),yield*this.battle(e,T,v,m,"path",t)}return r.idx=m,t.push({t:"move",player:e,dice:a,steps:c,from:p,path:h.slice(u+1,m+1),zone:o,...x}),yield*this.arrive(e,t)}*arrive(e,t,i=!1){let s=this.players[e],r=this.nodeOf(s),o=!this.rules.defendAdvance||this.chain<this.rules.chainMax;if(this.remaining(s)<=0)return this.finish(e,t),!1;if(this.springTrap(s,r,t))return!1;this.tile(s,r,t);let a=this.board.cells.get(r).step??0;if(a&&!i&&!this.blank.has(r))return yield*this.slide(e,a,t);let l=this.board.gatePos;if(this.rules.warps&&l.has(r)&&!this.blank.has(r)){let c=this.board.gates.filter(h=>h!==r),u=c[this.rng.int(c.length)],d=l.get(u);if(s.route=d.route,s.idx=d.idx,t.push({t:"warp",player:e,from:r,to:u}),this.rules.warpBattle&&o){let h=this.occupant(e,u);if(h!==null)return yield*this.battle(e,h,s.idx,null,"warp",t)}}if(this.corner(s,t),this.rules.showdown&&o&&s.route!=="outer"){let u=this.route(s).indexOf(this.board.center);if(u>s.idx){let d=this.occupant(e,this.board.center);if(d!==null)return yield*this.battle(e,d,u,null,"showdown",t)}}return!1}*slide(e,t,i){let s=this.players[e],r=this.route(s),o=s.idx,a=Math.max(1,Math.min(r.length-2,o+t)),l=this.board.cells.get(r[o]).place,c=this.occupant(e,r[a]);return a===o||c!==null&&this.chain>=this.rules.chainMax?!1:(i.push({t:"slide",player:e,from:r[o],to:r[a],path:a>o?r.slice(o+1,a+1):r.slice(a,o).reverse(),steps:a-o,...l?{place:l}:{}}),s.idx=a,this.reroute(s),c!==null?yield*this.battle(e,c,a,null,"slide",i):yield*this.arrive(e,i,!0))}*battle(e,t,i,s,r,o){let a=this.players[e],l=this.players[t],c=this.route(a),u=c.length-1,d=c[i],h=this.rules,f=h.combat,p=this.isFort(d)?f.fortBonus:f.plainBonus,x=h.power.skills||h.power.cards,m={a:$s(),d:$s()},g={attacker:e,defender:t,node:d,hit:i,terrain:p,cause:r};if(x){let W=yield*this.muster(g,m,o);if(W)return yield*this.slip(W.side,e,t,i,s,r,o,W.truce)}else{let W=yield*this.offer(g,!1);if(W)return yield*this.slip(W,e,t,i,s,r,o)}let v=!1;if(h.bountyGp||h.bountyGauge){let W=this.players.map(te=>this.remaining(te));v=W.every((te,U)=>U===t||W[t]<te)}let T=this.isFort(d),w=this.isSea(d),E=di(a.men,"a",{fort:!1,sea:w},h.partner,this.dolBias(a.men,"a")),S=di(l.men,"d",{fort:T,sea:w},h.partner,this.dolBias(l.men,"d")),y={a:this.standing(a,"a",l),d:this.standing(l,"d",a)},_={a:{card:!1,skill:!1},d:{card:!1,skill:!1}};x&&(a.muse=l.muse=a.pluck=0);let P=[],R=null,N={a:!1,d:!1},F=!1,D=Math.min(this.route(a).length-1-i,this.remaining(l));for(;!R;){if(P.length>=1e3)throw new Error("battle did not resolve");let W=this.famine>0?1:0,{a:te,d:U}=x?Ju({men:a.men,terrain:0,token:a.token,bias:E,boost:Yg(y.a,m.a),less:W},{men:l.men,terrain:p,token:l.token,bias:S,boost:Yg(y.d,m.d),less:W},f,this.rng,h.power.dolInt):{a:nl(a.men,"a",0,a.token,f,this.rng,E),d:nl(l.men,"d",p,l.token,f,this.rng,S)};if(a.token=0,l.token=0,P.push({a:te,d:U}),R=Nf(P),R&&x){o.push({t:"clash",attacker:e,defender:t,node:d,terrain:p,result:R,cause:r,chain:this.chain+1,left:D,again:F});let le=yield*this.aftermath(g,R,N,_,o);if(!le){R=null,P=[],F=!0,N={a:!1,d:!1},m.a=$s(),m.d=$s();continue}R=le}if(R||r==="showdown"||!(a.evade||l.evade))continue;o.push({t:"tie",attacker:e,defender:t,node:d,score:te.total});let Y=yield*this.offer(g,!0);if(Y)return yield*this.slip(Y,e,t,i,s,r,o)}this.battles++,this.chain++;let B=R.attackerWins?"d":"a",$=m[B].shield,Z=$?Math.ceil(R.diff/2):R.diff,H=N[B];if(o.push({t:"battle",attacker:e,defender:t,node:d,terrain:p,result:R,cause:r,chain:this.chain,left:D,...$?{cells:Z}:{},...H?{grudge:!0}:{}}),this.loot(R.attackerWins?a:l,o),h.power.skills)for(let W of[a,l])this.stir(W,h.power.ki.lead+h.power.ki.mind*(W.men.length-1),"battle",o);let ie=h.comeback;if(H){a.idx=R.attackerWins?i:i-1;let[W,te]=R.attackerWins?[a,l]:[l,a];return this.push(te,Z,o),this.push(W,Z,o,!0),ie&&(te.token=ie),R.attackerWins}if(R.attackerWins){if(v&&(a.gp+=h.bountyGp,h.power.skills?this.stir(a,h.bountyGauge,"bounty",o):a.gauge+=h.bountyGauge,o.push({t:"bounty",player:e,target:t,gp:h.bountyGp,gauge:h.bountyGauge})),h.winContinue&&s!==null){if(a.idx=s,this.push(l,Z,o),s>=u)return this.finish(e,o),!0}else a.idx=i,this.push(l,Z,o);if(ie&&(l.token=ie),this.corner(a,o),h.showdown&&d===this.board.center&&h.showdownAdv){let W=this.nodeOf(a);if(a.idx=Math.min(a.idx+h.showdownAdv,this.route(a).length-1),o.push({t:"showdownWin",player:e,from:W,to:this.nodeOf(a)}),this.remaining(a)<=0)return this.finish(e,o),!0;this.corner(a,o)}return!0}return a.idx=i-1,this.push(a,Z,o),ie&&(a.token=ie),h.defendAdvance&&(yield*this.advance(t,h.defendAdvance,o)),!1}*offer(e,t){if(e.cause==="showdown")return null;for(let i of["d","a"]){let s=i==="d"?e.defender:e.attacker;if(this.players[s].evade>0&&(yield{...e,player:s,side:i,tie:t})===!0)return this.players[s].evade--,i}return null}*slip(e,t,i,s,r,o,a,l=!1){let c=this.players[t],u=this.route(c),d=u.length-1,h={t:"evade",...l?{truce:l}:{},player:e==="a"?t:i,side:e,attacker:t,defender:i,node:u[s]};if(e==="a"||l){let p=o==="path"&&c.idx!==s-1;return c.idx=s-1,a.push({...h,path:[u[s-1]],to:u[s-1]}),p?yield*this.arrive(t,a):((o==="warp"||o==="card"||o==="slide")&&this.corner(c,a),!1)}let f=Math.min(d,Math.max(r??0,s+1));for(let p=s+1;p<=Math.min(f,d-1);p++){let x=this.occupant(t,u[p]);if(x!==null)return a.push({...h,path:u.slice(s+1,p+1),to:u[p]}),yield*this.battle(t,x,p,f,"path",a)}return c.idx=f,a.push({...h,path:u.slice(s+1,f+1),to:u[f]}),yield*this.arrive(t,a)}loot(e,t){let i=this.rules.evade;if(!i.max)return;let s=this.spoils.next(),r=i.onlyEmpty?e.evade===0:e.evade<i.max,o=i.cards&&e.cards<i.cardMax,a=s<i.earn.evade?"evade":s<i.earn.evade+i.earn.card&&i.cards?"card":null;a==="evade"&&!r?a=o?"card":null:a==="card"&&!o&&(a=r?"evade":null);let l=null;a==="evade"?e.evade++:a==="card"&&(this.rules.power.cards?l=this.draw(e):e.cards++),t.push({t:"loot",player:e.index,kind:a,...l?{card:l}:{}})}*advance(e,t,i){let s=this.players[e],r=this.nodeOf(s);for(let o=0;o<t&&this.remaining(s)>0;o++){let a=this.route(s)[s.idx+1],l=this.remaining(s)>1?this.occupant(e,a):null;if(l===null){s.idx++;continue}if(this.chain<this.rules.chainMax){o&&i.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.battle(e,l,s.idx+1,null,"advance",i);return}break}this.nodeOf(s)===r&&this.remaining(s)>0||(i.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.arrive(e,i))}shortcutsAhead(e,t=this.moveDice(e)===1?this.rules.moveFaces:2*this.rules.move2Faces){let i=this.route(e),s=[];for(let r=e.idx+1;r<=Math.min(e.idx+t,i.length-2);r++)this.turnAt(e.route,r)&&s.push(i[r]);return s}turnsAt(e,t){return this.turnAt(e.route,t)}turnAt(e,t){let i=this.board;return this.blank.size&&this.blank.has(i.routes.get(e)[t])?null:e==="outer"?t>0&&2*t%i.S===0&&i.turn.has(t/i.S)?t/i.S:null:typeof e=="number"&&i.routes.has(Zu(e))&&i.routes.get(e)[t]===i.center?Zu(e):null}push(e,t,i,s=!1){let r=this.nodeOf(e),o=this.rules,a=!1;o.pushCap?e.idx=Math.max(0,e.idx-Math.min(t,o.pushCap)):t>=o.resetAt&&!s?(e.idx=0,a=!0):e.idx=Math.max(0,e.idx-t),this.reroute(e),i.push({t:"push",player:e.index,from:r,to:this.nodeOf(e),steps:t,reset:a})}reroute(e){if(e.idx===0)e.route="outer";else if(e.route!=="outer"){let t=Rf(e.route);e.idx<t*this.board.S?e.route="outer":e.route!==t&&e.idx<this.board.routes.get(t).indexOf(this.board.center)&&(e.route=t)}}corner(e,t){let i=this.turnAt(e.route,e.idx);i!==null&&(e.route=i,t.push({t:"shortcut",player:e.index,node:this.nodeOf(e)}))}isFort(e){return this.board.fort.has(e)&&!this.blank.has(e)}isSea(e){return Cg.includes(this.board.cells.get(e)?.name??"")&&!this.blank.has(e)}stepPlus(e){return(e.shoes>0?1:0)-e.mud}rank(e){let t=this.remaining(e);return 1+this.players.filter(i=>this.remaining(i)<t).length}tradeWith(e){let t=this.remaining(e);if(this.players.length<4||this.rank(e)<3)return null;let i=Math.max(...this.players.map(r=>this.remaining(r)).filter(r=>r<t)),s=this.players.find(r=>this.remaining(r)===i);return i>this.rules.power.safe?s:null}canBack(e){return e.idx>4}costOf(e){return this.players.some(t=>t.men.some(i=>i.id===e&&i.tier==="전설"))?this.rules.power.legend:this.rules.power.cost}lerpRank(e,[t,i]){return t+(i-t)*(this.rank(e)-1)/Math.max(1,this.players.length-1)}draw(e,t,i=!1){let s=this.rules.power;if(e.hand.length>=s.max)return null;if(!t){let r=s.skills&&tl(e.men).length>0,o=this.lerpRank(e,s.chase),a=kf.filter(d=>!d.off&&!s.ban.includes(d.name)&&(!s.easy||d.easy)&&(r||d.kind!=="기세")&&!(d.name==="새옹지마"&&this.players.length<4)&&!(d.name==="병법서"&&(e.book||e.hand.includes(d.name)))&&!(i&&(d.when==="move"||e.hand.includes(d.name)))),l=a.map(d=>(d.rare?s.rare:1)*(d.chase?o:1));if(!a.length)return null;let c=this.spoils.next()*l.reduce((d,h)=>d+h,0),u=0;for(;u<a.length-1&&(c-=l[u])>=0;)u++;t=a[u].name}return e.hand.push(t),e.cards=e.hand.length,t}drop(e,t){let i=e.hand.indexOf(t);if(i<0)throw new Error(`no card: ${t}`);e.hand.splice(i,1),e.cards=e.hand.length}stir(e,t,i,s){if(!tl(e.men).length)return;let r=e.gauge;e.gauge=Math.min(100,Math.max(0,r+t)),e.gauge!==r&&s.push({t:"ki",player:e.index,from:r,to:e.gauge,why:i})}dolBias(e,t){let i=t==="a"?fn(e):pn(e);return i.dol&&i.role!=="지능"?this.rules.power.dolDice*i.dol:0}standing(e,t,i){let s=$s();return!this.rules.power.skills&&!this.rules.power.cards||(s.wise=(e.book?1:0)+e.muse,t==="a"&&(s.dice=e.pluck+(e.might.turns>0?e.might.dice:0)+(this.rules.power.skills&&fn(e.men).id==="C03"&&pn(i.men).nation==="신라"?1:0))),s}usable(e,t){let i=this.nodeOf(e),s=this.rules.power.skills&&tl(e.men).length>0;switch(t){case"화친 서찰":return e.evade<this.rules.evade.max;case"새옹지마":return this.tradeWith(e)!==null;case"함정":return e.idx>0&&!this.traps.has(i);case"도깨비 장난":return e.idx>0&&i!==this.board.center&&!this.blank.has(i);case"헛소문":return this.players.some(r=>r!==e&&r.gauge>0);case"흉년":return this.famine===0;case"소매치기":return this.foesOf(e,t).length>0;case"병법서":return!e.book;case"기세 북돋움":case"큰 기세":return s&&e.gauge<100;default:return!Ri.get(t)?.off}}foesOf(e,t){return this.players.filter(i=>i!==e&&(t!=="소매치기"||i.hand.length>0)).map(i=>i.index)}skillReady(e,t,i,s){let r=At[t];return!r||r.when!==i||r.side&&r.side!==s||e.gauge<this.costOf(t)||this.rules.power.ban.includes(t)?!1:t==="C23"?this.rules.power.cards&&e.hand.length<this.rules.power.max:t==="C13"?e.evade<this.rules.evade.max:t==="C11"?e.idx>0&&!this.traps.has(this.nodeOf(e)):!0}askOf(e,t,i,s={}){let r=this.players[t],o=this.rules.power,a={},l=o.cards&&!i.card?[...new Set(r.hand)].filter(u=>Ri.get(u).when===e&&this.usable(r,u)):[],c=o.skills&&!i.skill?r.men.filter(u=>this.skillReady(r,u.id,e,s.side)).map(u=>u.id):[];for(let u of l)Ri.get(u).pick==="foe"&&(a[u]=this.foesOf(r,u));for(let u of c)At[u].pick==="foe"&&(a[u]=this.foesOf(r,u));return{kind:"play",when:e,player:t,cards:l,skills:c,foes:a,...s}}pay(e,t,i,s){if(typeof t!="object"||t===null||"roll"in t||"evade"in t)return null;let r=this.players[e.player],o="card"in t?t.card:t.skill;if(!("card"in t?e.cards:e.skills).includes(o))throw new Error(`cannot play now: ${o}`);let l=e.foes[o]?e.foes[o].includes(t.foe)?t.foe:e.foes[o][0]:void 0;if("card"in t){i.card=!0,this.drop(r,o);let c=Ri.get(o);return s.push({t:"play",player:e.player,when:e.when,card:o,name:o,...l!==void 0?{foe:l}:{},...c.secret?{secret:!0}:{}}),{id:o,foe:l,dir:t.dir}}return i.skill=!0,r.gauge=0,s.push({t:"play",player:e.player,when:e.when,skill:o,name:At[o].name,...l!==void 0?{foe:l}:{}}),{id:o,foe:l}}*prelude(e,t,i){let s=this.players[e],r={card:!1,skill:!1};for(this.rules.power.skills&&this.rules.power.ki.turn&&this.stir(s,this.rules.power.ki.turn,"turn",t);;){let o=this.askOf("move",e,r),a=yield o,l=this.pay(o,a,r,t);if(!l)return{zone:typeof a=="object"&&a!==null&&"roll"in a?a.roll:i};switch(l.id){case"축지법":case"C25":return{zone:Xt,stride:{by:l.id==="C25"?At.C25.name:l.id,steps:this.rng.int(10)+1}};case"역마":return{zone:Xt,stride:{by:l.id,steps:l.dir===-1&&this.canBack(s)?-4:4}};case"천리 짚신":s.shoes=2;break;case"순풍":case"C10":s.fate="high";break;case"길눈":s.eye=!0;break;case"화친 서찰":case"C13":s.evade++;break;case"새옹지마":{let c=this.tradeWith(s),[u,d]=[s.route,s.idx];s.route=c.route,s.idx=c.idx,c.route=u,c.idx=d,t.push({t:"trade",player:e,foe:c.index});break}case"함정":case"C11":this.traps.set(this.nodeOf(s),{owner:e,big:l.id==="C11"});break;case"진흙탕":case"C31":this.players[l.foe].mud=2;break;case"헛소문":for(let c of this.players)c!==s&&this.stir(c,-25,"rumor",t);break;case"흉년":this.famine=this.players.length;break;case"도깨비 장난":this.blank.add(this.nodeOf(s)),t.push({t:"blank",player:e,node:this.nodeOf(s)});break;case"소매치기":{let c=this.players[l.foe],u=c.hand[Math.floor(this.spoils.next()*c.hand.length)];this.drop(c,u),this.draw(s,u),t.push({t:"gain",player:e,card:u,why:"steal",from:c.index});break}case"기세 북돋움":this.stir(s,25,"play",t);break;case"큰 기세":this.stir(s,50,"play",t);break;case"C23":{let c=this.draw(s);c&&t.push({t:"gain",player:e,card:c,why:"skill"});break}case"C09":s.muse+=2,this.stir(s,25,"play",t);break;default:throw new Error(`no effect: ${l.id}`)}}}*muster(e,t,i){for(let s of["d","a"]){let r=s==="d"?e.defender:e.attacker,o=this.players[r],a=t[s],l={card:!1,skill:!1};for(;;){let c=this.askOf("battle",r,l,{side:s,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,evade:o.evade>0&&e.cause!=="showdown"&&!l.card&&!l.skill});if(e.cause==="showdown"&&(c.skills=c.skills.filter(h=>h!=="C17")),!c.cards.length&&!c.skills.length&&!c.evade)break;let u=yield c;if(typeof u=="object"&&u!==null&&"evade"in u){if(!c.evade)throw new Error("no evade now");return o.evade--,{side:s,truce:!1}}let d=this.pay(c,u,l,i);if(!d)break;switch(d.id){case"함성":a.dice++;break;case"병법 베끼기":a.copy++;break;case"병법서":o.book=!0;break;case"홀수 부적":case"C20":a.erase.push("odd");break;case"짝수 부적":a.erase.push("even");break;case"홀수 도깨비":a.halve.push("odd");break;case"짝수 도깨비":case"C26":a.halve.push("even");break;case"모 아니면 도":a.gamble++;break;case"한 번 더":a.reroll++;break;case"방패막이":a.shield=!0;break;case"구원병":a.relief+=Math.round(this.lerpRank(o,this.rules.power.relief));break;case"C30":a.dice+=this.isSea(e.node)?2:1;break;case"C18":a.dice+=this.isFort(e.node)?2:1;break;case"C05":a.copy++,o.men.filter(h=>h.nation==="신라").length>=2&&(a.wise+=3);break;case"C07":o.might={dice:2,turns:2};break;case"C14":a.wise+=5;break;case"C17":return{side:s,truce:!0};default:throw new Error(`no effect: ${d.id}`)}}}return null}*aftermath(e,t,i,s,r){for(;;){let o=t.attackerWins?"d":"a",a=o==="d"?e.defender:e.attacker,l=this.players[a],c=this.askOf("after",a,s[o],{side:o,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,diff:t.diff});if(!c.cards.length&&!c.skills.length)return t;let u=this.pay(c,yield c,s[o],r);if(!u)return t;switch(u.id){case"뒤바꾸기":case"C21":t={...t,attackerWins:!t.attackerWins,flips:(t.flips??0)+1},r.push({t:"flip",player:a,attackerWins:t.attackerWins});break;case"물귀신 작전":case"C03":i[o]=!0;break;case"다시 한 판":case"C19":return r.push({t:"void",player:a}),null;case"C29":l.pluck=1;break;default:throw new Error(`no effect: ${u.id}`)}}}*backUp(e,t,i){let s=this.players[e],r=this.route(s),o=s.idx,a=Math.max(1,o+t.steps),l=this.occupant(e,r[a]);return i.push({t:"move",player:e,dice:[],steps:a-o,from:r[o],path:r.slice(a,o).reverse(),zone:Xt,by:t.by}),s.idx=a,s.route!=="outer"&&a<Rf(s.route)*this.board.S&&(s.route="outer"),l!==null?yield*this.battle(e,l,a,null,"card",i):yield*this.arrive(e,i)}springTrap(e,t,i){let s=this.traps.get(t);return s?(this.traps.delete(t),i.push({t:"trap",player:e.index,owner:s.owner,node:t,big:s.big}),this.push(e,s.big?Math.max(this.rules.resetAt,e.idx):this.rules.power.trap,i,!s.big),!0):!1}tile(e,t,i){let s=this.rules.power,r=this.blank.has(t)?"":this.board.cells.get(t).type;if(r==="treasure"&&s.cards){let o=this.draw(e);o&&i.push({t:"gain",player:e.index,card:o,why:"treasure"})}r==="card"&&s.skills&&this.stir(e,s.ki.tile,"tile",i)}finish(e,t){this.winner=e,this.endedBy="goal",t.push({t:"finish",player:e,round:this.round})}capEnd(e){let t=this.players.map(r=>this.remaining(r)),i=Math.min(...t),s=t.map((r,o)=>[r,o]).filter(([r])=>r===i).map(([,r])=>r);this.winner=s.length===1?s[0]:s[this.rng.int(s.length)],this.endedBy="cap",this.round=this.roundCap,e.push({t:"roundCap",winner:this.winner,remaining:t})}place(e,t,i){let s=this.players[e];s.route=t,s.idx=i}setRng(e){this.rng=e}rngState(){return this.rng.state()}},Yg=(n,e)=>({dice:n.dice+e.dice,copy:n.copy+e.copy,reroll:n.reroll+e.reroll,gamble:n.gamble+e.gamble,halve:[...n.halve,...e.halve],erase:[...n.erase,...e.erase],wise:n.wise+e.wise,relief:n.relief+e.relief,shield:n.shield||e.shield});function ol(n,e,t){let i=[],s=()=>n.filter(r=>!e.has(r.id)&&!i.includes(r));for(let r of["공격","방어","지능"]){let o=s().filter(a=>a.role===r);if(o.length||(o=s().filter(a=>a.role==="솔로")),o.length||(o=s()),!o.length)break;i.push(o[t.int(o.length)])}return i.forEach(r=>e.add(r.id)),i}var Zg={freeze:100,slide:280,hold:1050,flash:220,perPlayer:2};var Qg={idle:{length:2,loop:!0,tracks:{torso:{sy:[[0,1],[1,1.018],[2,1]],sx:[[0,1],[1,.995],[2,1]]},head:{r:[[0,0],[1,-1.2],[2,0]],y:[[0,0],[1,-3],[2,0]]},plume:{r:[[0,-3],[.55,7],[1.5,-8],[2,-3]]},armL_up:{r:[[0,0],[1,2.5],[2,0]]},armL_lo:{r:[[0,0],[1,-1.5],[2,0]]},armR_up:{r:[[0,0],[1,-2.5],[2,0]]},armR_lo:{r:[[0,0],[1,1.5],[2,0]]},hand_sword:{r:[[0,0],[1,1],[2,0]]}}},move:{length:1,loop:!0,tracks:{root:{y:[[0,0,"o"],[.25,-46,"i"],[.5,0,"o"],[.75,-46,"i"],[1,0]],sy:[[0,.93,"o"],[.08,1],[.25,1.03,"i"],[.45,1],[.5,.93,"o"],[.58,1],[.75,1.03,"i"],[.95,1],[1,.93]],sx:[[0,1.05,"o"],[.08,1],[.25,.98,"i"],[.45,1],[.5,1.05,"o"],[.58,1],[.75,.98,"i"],[.95,1],[1,1.05]],r:[[0,0],[.25,-3],[.5,0],[.75,3],[1,0]]},legL:{y:[[0,0],[.25,-22],[.5,0],[1,0]],r:[[0,0],[.25,6],[.5,0],[1,0]]},legR:{y:[[0,0],[.5,0],[.75,-22],[1,0]],r:[[0,0],[.5,0],[.75,-6],[1,0]]},head:{y:[[0,4],[.12,0],[.5,4],[.62,0],[1,4]],r:[[0,0],[.25,2],[.5,0],[.75,-2],[1,0]]},plume:{r:[[0,10],[.25,-8],[.5,10],[.75,-8],[1,10]]},armL_up:{r:[[0,0],[.25,12],[.5,0],[.75,-6],[1,0]]},armL_lo:{r:[[0,0],[.25,-8],[.5,0],[.75,4],[1,0]]},armR_up:{r:[[0,0],[.25,6],[.5,0],[.75,-12],[1,0]]},armR_lo:{r:[[0,0],[.25,-4],[.5,0],[.75,8],[1,0]]}}},attack:{length:.6,loop:!1,tracks:{root:{y:[[0,0],[.18,-8,"i"],[.3,4],[.45,2],[.6,0]],sx:[[0,1],[.18,.98,"i"],[.3,1.04],[.45,1.02],[.6,1]],sy:[[0,1],[.18,1.02,"i"],[.3,.96],[.45,.98],[.6,1]]},torso:{r:[[0,0],[.18,-5,"i"],[.3,6],[.45,5],[.6,0]]},head:{r:[[0,0],[.18,-4,"i"],[.3,3],[.45,2],[.6,0]]},plume:{r:[[0,0],[.18,12,"i"],[.3,-18],[.42,10],[.6,0]]},armR_up:{r:[[0,0],[.18,-150,"i"],[.24,-70,"l"],[.3,22],[.45,18],[.6,0]],sy:[[0,1],[.18,1,"i"],[.24,.75,"l"],[.3,1],[.6,1]]},armR_lo:{r:[[0,0],[.18,-25,"i"],[.3,12],[.45,10],[.6,0]]},hand_sword:{r:[[0,0],[.18,-20,"i"],[.3,38],[.45,32],[.6,0]]},armL_up:{r:[[0,0],[.18,10,"i"],[.3,-6],[.45,-4],[.6,0]]},legL:{r:[[0,0],[.18,3],[.3,-4],[.6,0]]},legR:{r:[[0,0],[.18,-3],[.3,5],[.6,0]]}},fx:{flash:[[0,0],[.26,0,"o"],[.3,.85,"i"],[.42,0],[.6,0]],slash:[[0,0],[.24,0,"o"],[.29,1],[.36,.8,"i"],[.46,0],[.6,0]]},slash_arc:{center:[400,520],radius:380,from_deg:-65,to_deg:115,width:46}}};var Jg={slash:{label:"칼 내려치기",length:.8,loop:!1,tracks:{root:{y:[[0,0],[.22,-10,"i"],[.32,10,"o"],[.5,8],[.8,0]],sx:[[0,1],[.22,.97,"i"],[.32,1.05],[.5,1.03],[.8,1]],sy:[[0,1],[.22,1.03,"i"],[.32,.95],[.5,.97],[.8,1]]},torso:{r:[[0,0],[.22,-7,"i"],[.32,9,"o"],[.5,8],[.8,0]]},head:{r:[[0,0],[.22,-5,"i"],[.32,5],[.5,4],[.8,0]]},plume:{r:[[0,0],[.22,14,"i"],[.34,-22],[.48,12],[.8,0]]},armR_up:{r:[[0,0],[.22,-172,"i"],[.32,-25,"l"],[.5,-20],[.8,0]]},armR_lo:{r:[[0,0],[.22,-20,"i"],[.32,10],[.5,8],[.8,0]]},hand_sword:{r:[[0,0],[.22,-35,"i"],[.32,30],[.5,25],[.8,0]]},armL_up:{r:[[0,0],[.22,14,"i"],[.32,-8],[.8,0]]},legL:{r:[[0,0],[.22,3],[.32,-6],[.8,0]]},legR:{r:[[0,0],[.22,-3],[.32,6],[.8,0]]}},fx:{flash:[[0,0],[.3,0],[.33,.6],[.46,0]],slash:[[0,0],[.23,0],[.28,1],[.42,.6],[.58,0]]},slash_arc:{center:[360,470],radius:430,from_deg:-110,to_deg:55,width:62}},thrust:{label:"창 찌르기",length:.75,loop:!1,tracks:{root:{x:[[0,0],[.2,-30,"i"],[.3,50,"o"],[.48,44],[.75,0]],y:[[0,0],[.2,4],[.3,6],[.75,0]]},torso:{r:[[0,0],[.2,-8,"i"],[.3,10,"o"],[.48,9],[.75,0]]},head:{r:[[0,0],[.2,-4],[.3,4],[.75,0]]},plume:{r:[[0,0],[.2,16,"i"],[.32,-20],[.5,8],[.75,0]]},armR_up:{r:[[0,0],[.2,-35,"i"],[.3,-88,"o"],[.48,-85],[.75,0]],sy:[[0,1],[.2,.92],[.3,1.12],[.48,1.1],[.75,1]]},armR_lo:{r:[[0,0],[.2,55,"i"],[.3,-4,"o"],[.48,-2],[.75,0]]},hand_sword:{r:[[0,0],[.2,15,"i"],[.3,2,"o"],[.48,2],[.75,0]]},armL_up:{r:[[0,0],[.2,20],[.3,-10],[.75,0]]},legL:{r:[[0,0],[.2,-4],[.3,8],[.75,0]]},legR:{r:[[0,0],[.2,4],[.3,-10],[.75,0]]}},fx:{flash:[[0,0],[.28,0],[.31,.5],[.44,0]],slash:[[0,0],[.27,0],[.3,1],[.44,.5],[.56,0]]},slash_arc:{center:[760,3530],radius:3e3,from_deg:-96,to_deg:-84,width:34,color:"210,235,255"}},bow:{label:"활 쏘기",length:1,loop:!1,tracks:{root:{x:[[0,0],[.3,6],[.56,16,"o"],[.75,10],[1,0]]},torso:{r:[[0,0],[.3,-6],[.5,-7],[.56,-2,"o"],[1,0]]},head:{r:[[0,0],[.3,-8],[.5,-8],[1,0]]},plume:{r:[[0,0],[.3,8],[.58,-14],[.75,6],[1,0]]},armL_up:{r:[[0,0],[.3,86,"o"],[.5,88],[.56,92],[.8,86],[1,0]]},armL_lo:{r:[[0,0],[.3,4],[.8,4],[1,0]]},armR_up:{r:[[0,0],[.3,105,"o"],[.5,70,"i"],[.56,50,"o"],[.8,50],[1,0]]},armR_lo:{r:[[0,0],[.3,10],[.5,95,"i"],[.56,60,"o"],[.8,60],[1,0]]},hand_sword:{r:[[0,0],[.3,-100,"o"],[.5,-150,"i"],[.56,-110,"o"],[.8,-110],[1,0]]}},fx:{flash:[[0,0],[.54,0],[.57,.4],[.68,0]],arrow:[[0,0],[.55,0],[.56,.02,"l"],[.8,1]]}},fan:{label:"부채·붓 휘두르기",length:.9,loop:!1,tracks:{root:{y:[[0,0],[.18,4],[.42,-8,"o"],[.6,-4],[.9,0]]},torso:{r:[[0,0],[.18,5,"i"],[.42,-6,"o"],[.6,-4],[.9,0]]},head:{r:[[0,0],[.18,6],[.42,-6],[.9,0]]},plume:{r:[[0,0],[.18,-8],[.44,16],[.6,-6],[.9,0]]},armR_up:{r:[[0,0],[.18,25,"i"],[.42,-160,"o"],[.6,-150],[.9,0]]},armR_lo:{r:[[0,0],[.18,30,"i"],[.42,-15,"o"],[.9,0]]},hand_sword:{r:[[0,0],[.18,15],[.42,-30],[.9,0]]},armL_up:{r:[[0,0],[.18,-10],[.42,30,"o"],[.6,26],[.9,0]]},armL_lo:{r:[[0,0],[.42,40],[.9,0]]}},fx:{flash:[[0,0],[.4,0],[.44,.35],[.58,0]],slash:[[0,0],[.2,0],[.32,.9],[.46,1],[.66,0]]},slash_arc:{center:[276,470],radius:400,from_deg:60,to_deg:-205,width:54,color:"255,215,120"}}};var Kg=n=>Object.fromEntries(Object.entries(n).filter(([e])=>!e.startsWith("_"))),LS={...Kg(Qg),...Kg(Jg)};var kS={C21:"assets/cutin/C21.webp"},Xs={현무:{band:"#26344d",edge:"#7fb3c8",ink:"#e8f2f7"},주작:{band:"#a9302a",edge:"#ffb36b",ink:"#fff4ea"},백호:{band:"#dfe3e8",edge:"#8a94a3",ink:"#1d232b"},청룡:{band:"#17685f",edge:"#7fe0c3",ink:"#effffa"}},IS=[["C03","C05","황산벌의 맞수"],["C07","C05","고구려와 신라의 맞수"]],DS={C21:{any:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",comeback:"신에게는 아직 열두 척의 배가 남아 있사옵니다"}},NS={rival:"맞수 대결",showdown:"결전 칸",sixes:"주사위가 모두 6!",comeback:"지략으로 뒤집다",ability:"어빌리티"},nh=()=>({perPlayer:new Map,lastMan:"",rivalsSeen:new Set});function US(n){let e=n.filter(t=>t===6).length;return n.length>=2&&e===n.length||e>=3}function Hf(n,e,t){let i=n.result.rolls[n.result.rolls.length-1],s=u=>({player:u==="a"?n.attacker:n.defender,roll:u==="a"?i.a:i.d}),r=[],o=new Set(e[n.attacker].map(u=>u.id)),a=new Set(e[n.defender].map(u=>u.id));for(let[u,d,h]of IS){let f=o.has(u)&&a.has(d)?u:o.has(d)&&a.has(u)?d:null;if(!f)continue;let p=`${[u,d].sort().join("-")}:${[n.attacker,n.defender].sort().join("-")}`;t.rivalsSeen.has(p)||(t.rivalsSeen.add(p),r.push({kind:"rival",stage:"start",side:"a",prefer:f,sub:h}))}n.cause==="showdown"&&r.push({kind:"showdown",stage:"start",side:"a"});for(let u of["a","d"]){let d=s(u).roll.roll.dice;US(d)&&r.push({kind:"sixes",stage:"dice",side:u,sub:d.every(h=>h===6)?"주사위가 모두 6!":`6이 ${d.filter(h=>h===6).length}개!`})}let l=n.result.attackerWins?"a":"d",c=l==="a"?"d":"a";s(l).roll.roll.sum<s(c).roll.roll.sum&&r.push({kind:"comeback",stage:"result",side:l});for(let u of r){let{player:d}=s(u.side);if((t.perPlayer.get(d)??0)>=Zg.perPlayer)continue;let h=e[d],f=h.find(m=>m.id===s(u.side).roll.lead),p=h.find(m=>m.id===u.prefer)??h.find(m=>kS[m.id])??f;if(p.id===t.lastMan)continue;t.perPlayer.set(d,(t.perPlayer.get(d)??0)+1),t.lastMan=p.id;let x=DS[p.id];return{kind:u.kind,stage:u.stage,side:u.side,man:p,line:x?.[u.kind]??x?.any??`${p.name}!`,sub:u.sub??NS[u.kind]}}return null}var Pt=new URLSearchParams(location.search),mn=Pt.get("auto")==="1",_e={scale:Pt.get("fast")==="1"?.25:1,now:0,skip:!1,slow:1,fast:1},Gf=new Set;function pe(n,e){return new Promise(t=>{e(0),Gf.add({t:0,ms:Math.max(1,n*_e.slow),fn:e,done:t})})}var Ee=n=>pe(n,()=>{}),Vf=new Set,On=n=>(Vf.add(n),()=>Vf.delete(n));function Wf(n){let e=n/_e.scale*_e.fast;_e.now+=n/1e3;for(let t of[...Gf]){t.t+=_e.skip?1e9:e;let i=Math.min(1,t.t/t.ms);t.fn(i),i>=1&&(Gf.delete(t),t.done())}for(let t of Vf)t(n/1e3,_e.now)}var Ve={io:n=>n*n*(3-2*n),out:n=>1-(1-n)**3,in:n=>n*n*n,back:n=>1+2.7*(n-1)**3+1.7*(n-1)**2},Lt=(n,e,t)=>n+(e-n)*t,FS=new Na,zf=new Map;function Ci(n,e=!0,t=!1){return zf.has(n)||zf.set(n,FS.loadAsync(n).then(i=>(i.colorSpace=e?An:Ai,i.anisotropy=4,t&&(i.wrapS=i.wrapT=ro),i)).catch(()=>null)),zf.get(n)}function xt(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new Ma(i);return s.colorSpace=An,s.anisotropy=4,s}var tn=["#3f8fe0","#d8483c","#4aa453","#e0a52c"],wt=["나","상대 1","상대 2","상대 3"],ih={일반:"#e4e1d8",매직:"#56b063",레어:"#4a97ea",유니크:"#a465e0",전설:"#f0b93a"};var $f={},qs=(n,e)=>$f[n]??($f[n]=e()),jg=()=>qs("slash",()=>xt(256,256,n=>{let e=n.createRadialGradient(100,150,60,100,150,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.35)"),e.addColorStop(.9,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.beginPath(),n.arc(100,150,128,-1.75,.75),n.arc(128,128,78,.6,-1.6,!0),n.fill()})),OS=()=>qs("burst",()=>xt(256,256,n=>{n.translate(128,128);let e=n.createRadialGradient(0,0,4,0,0,124);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,214,120,.95)"),e.addColorStop(.65,"rgba(238,92,60,.6)"),e.addColorStop(1,"rgba(180,30,40,0)"),n.fillStyle=e,n.beginPath();for(let t=0;t<28;t++){let i=t%2?40+t*7%16:96+t*37%30,s=t/28*Math.PI*2;n.lineTo(Math.cos(s)*i,Math.sin(s)*i)}n.fill()})),BS=()=>qs("puff",()=>xt(128,128,n=>{for(let[e,t,i]of[[64,64,46],[40,74,30],[88,72,32],[62,40,30]]){let s=n.createRadialGradient(e,t,2,e,t,i);s.addColorStop(0,"rgba(236,230,220,.9)"),s.addColorStop(1,"rgba(180,172,166,0)"),n.fillStyle=s,n.fillRect(0,0,128,128)}})),sh=()=>qs("line",()=>xt(256,32,n=>{let e=n.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.85,"rgba(255,250,225,1)"),e.addColorStop(1,"rgba(255,255,255,1)"),n.fillStyle=e,n.beginPath(),n.moveTo(0,16),n.lineTo(230,5),n.lineTo(256,16),n.lineTo(230,27),n.fill()})),HS=()=>qs("arrow",()=>xt(256,48,n=>{n.fillStyle="#5b3a20",n.fillRect(24,21,196,6),n.fillStyle="#dfe5ec",n.beginPath(),n.moveTo(256,24),n.lineTo(212,10),n.lineTo(220,24),n.lineTo(212,38),n.fill(),n.fillStyle="#d8392f",n.beginPath(),n.moveTo(4,6),n.lineTo(58,22),n.lineTo(58,26),n.lineTo(4,42),n.lineTo(20,24),n.fill()})),e1=()=>qs("ink",()=>xt(256,96,n=>{n.strokeStyle="rgba(16,14,22,.95)",n.lineCap="round";for(let e=0;e<26;e++)n.lineWidth=2+e%5*2,n.globalAlpha=.5+e%3*.2,n.beginPath(),n.moveTo(8+e*13%40,30+e*1.5),n.quadraticCurveTo(120,6+e*2.3,210+e*17%40,40+e*.9),n.stroke()})),zS=()=>qs("wind",()=>xt(128,256,n=>{n.strokeStyle="rgba(214,255,238,.9)",n.lineCap="round";for(let e=0;e<4;e++)n.lineWidth=12-e*2.4,n.globalAlpha=1-e*.2,n.beginPath(),n.arc(8-e*14,128,92,-1.05+e*.1,1.05-e*.1),n.stroke()}));function Xn(n,e,t,i,s,r=!0,o="#fff"){let a=new qe(new vn(t,i),new Qt({map:e,color:o,transparent:!0,depthTest:!1,depthWrite:!1,side:Jt,blending:r?Si:zs}));return a.position.copy(s),a.position.z+=.3,a.renderOrder=50,n.add(a),a}var Bn=n=>{n.removeFromParent(),n.geometry.dispose(),n.material.dispose()};function n1(n,e,t,i=.95){let r=new qe(new vn(e,e,9,1),new Qt({transparent:!0,opacity:0,depthWrite:!1,vertexColors:!0,blending:Si})),o=r.geometry.attributes.position.count,a=new zn(new Float32Array(o*3),3);r.geometry.setAttribute("color",a),r.position.set(0,t,-.12),n.add(r);let l=0,c=!1,u=On(d=>{l+=d,r.position.y=t+.012*e*Math.sin(l*1.3);for(let h=0;h<o;h++){let f=h%10,p=h>9?.18:0,x=Math.min(1,Math.max(0,l*2.6-(9-f)*.16-p))*(.86+.14*Math.sin(l*2.2+f*.9));a.setXYZ(h,x,x,x)}a.needsUpdate=!0,r.material.map&&(r.material.opacity=i)});return Ci("assets/demo/hunmin_text.webp").then(d=>{d&&!c&&(r.material.map=d,r.material.needsUpdate=!0,l=0)}),()=>{c||(c=!0,u(),Bn(r))}}function GS(n,e,t=!1){let i=n.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,(e%5+(t?1-i.getX(s):i.getX(s)))/5,(1-Math.floor(e/5)+i.getY(s))/2)}var t1=n=>qs(n?"bird1":"bird0",()=>xt(128,128,e=>{e.lineJoin="round",e.lineWidth=5,e.strokeStyle="#2b2730";let t=(i,...s)=>{e.fillStyle=i,e.beginPath(),e.moveTo(s[0],s[1]);for(let r=2;r<s.length;r+=4)e.quadraticCurveTo(s[r],s[r+1],s[r+2],s[r+3]);e.closePath(),e.stroke(),e.fill()};n?t("#dfe5ee",62,66,60,20,34,8,30,40,48,70):t("#dfe5ee",60,70,50,110,26,116,34,86,46,66),t("#ffffff",8,78,30,62,58,60,84,44,100,52,112,58,100,66,84,88,52,86,30,88,8,78),n?t("#ffffff",74,64,84,22,62,4,48,34,54,68):t("#ffffff",74,68,74,112,48,124,50,92,54,66),t("#e0a33a",105,55,114,56,118,60,110,62,105,61),e.fillStyle="#2b2730",e.beginPath(),e.arc(98,56,2.6,0,7),e.fill(),e.fillStyle="#f6efdc",e.lineWidth=3,e.strokeRect(84,74,20,11),e.fillRect(84,74,20,11),e.fillStyle="#b5342a",e.fillRect(92,74,4,11)})),Ht={async letters(n,e,t,i){let s=await Ci("assets/demo/hunmin_line.webp"),r=Math.sign(t.x-e.x)||1,o=Xn(n,jg(),i*1.35,i*1.35,e.clone().add(new C(r*i*.3,0,0)),!0,"#ffc94a");if(o.scale.x=r,pe(300,p=>{o.rotation.z=r*al(1.1,-.9,Ve.out(p)),o.material.opacity=1-p*p}).then(()=>Bn(o)),!s)return;let a=10,l=Math.abs(t.x-e.x)*1.42,c=(e.x+t.x)/2-l/2,u=l/a*1.2,d=Xn(n,e1(),l*1.12,u*2.1,new C((e.x+t.x)/2,(e.y+t.y)/2-i*.1,e.z),!1),h=Array.from({length:a},(p,x)=>{let m=Xn(n,s,u,u,e);return GS(m.geometry,x),m.renderOrder=52,m.material.opacity=0,m});d.renderOrder=51,d.material.opacity=0;let f=p=>[c+l*(p+.5)/a,al(e.y,t.y,(p+.5)/a)+i*(.05*Math.sin((p+.5)/a*Math.PI)-.1)];pe(260,p=>{d.material.opacity=.85*p,d.scale.x=r*(.4+.6*Ve.out(p))}),await pe(420,p=>h.forEach((x,m)=>{let g=Ve.out(Math.min(1,Math.max(0,p*1.9-m*.09))),[v,T]=f(m);x.position.set(v,T+(1-g)*.12*i,e.z+.35),x.scale.setScalar(.6+.4*g),x.material.opacity=g})),pe(300,p=>{d.material.opacity=.85*(1-p)}).then(()=>Bn(d)),await pe(330,p=>h.forEach((x,m)=>{let g=r>0?a-1-m:m,v=Ve.in(Math.min(1,Math.max(0,(p-.12)*1.9-g*.07))),[T,w]=f(m);x.position.set(al(T,t.x,v),al(w,t.y,v),e.z+.35),x.scale.setScalar(1-.35*v),x.material.opacity=v>=1?0:1})),h.forEach(Bn)},async dove(n,e,t,i,s=900,r=!1){let o=Xn(n,t1(!0),i*.5,i*.5,e,!1);o.scale.x=t,await pe(s,a=>{o.material.map=t1(Math.floor(a*14)%2===0),o.position.set(e.x+t*i*(r?.14+.24*a:Ve.in(a)*1.5),e.y+i*(.1+1.15*a)+Math.sin(a*14)*.02*i,e.z+.4),o.rotation.z=t*.35*a,o.material.opacity=a>.8?(1-a)*5:1}),Bn(o)},slash(n,e,t,i,s="#fff"){let r=Xn(n,jg(),i*1.5,i*1.5,e,!0,s);r.scale.x=t,pe(260,o=>{r.rotation.z=t*al(.9,-.9,Ve.out(o)),r.material.opacity=1-o*o}).then(()=>Bn(r))},thrust(n,e,t,i){for(let s=0;s<3;s++){let r=e.clone();r.y+=(s-1)*.16*i;let o=Xn(n,sh(),i*1.5,i*(s===1?.24:.12),r);o.scale.x=t,pe(240+s*40,a=>{o.position.x=e.x+t*(a-.6)*i*.7,o.material.opacity=1-a}).then(()=>Bn(o))}},burst(n,e,t){let i=Xn(n,OS(),t,t,e);i.rotation.z=Math.random()*3,pe(420,s=>{i.scale.setScalar(.4+Ve.out(s)*1.1),i.material.opacity=1-s*s}).then(()=>Bn(i));for(let s=0;s<9;s++){let r=s/9*6.28+Math.random(),o=Xn(n,sh(),t*.4,t*.05,e);o.rotation.z=r,pe(380,a=>{let l=Ve.out(a)*t*.85;o.position.x=e.x+Math.cos(r)*l,o.position.y=e.y+Math.sin(r)*l,o.material.opacity=1-a}).then(()=>Bn(o))}},smoke(n,e,t){for(let i=0;i<5;i++){let s=Xn(n,BS(),t*.6,t*.6,e,!1),r=i*1.3;pe(620+i*60,o=>{s.position.x=e.x+Math.cos(r)*o*t*.4,s.position.y=e.y+o*t*(.2+i*.05),s.scale.setScalar(.5+o),s.material.opacity=.85*(1-o)}).then(()=>Bn(s))}},async arrow(n,e,t){let i=Xn(n,HS(),.95,.18,e,!1),s=Xn(n,sh(),1.2,.1,e),r=t.clone().sub(e),o=r.length();await pe(110+o*38,a=>{let l=Math.sin(a*Math.PI)*o*.06;i.position.set(e.x+r.x*a,e.y+r.y*a+l,e.z+.3),i.rotation.z=Math.atan2(r.y+Math.cos(a*Math.PI)*o*.19,r.x),s.position.copy(i.position),s.position.x-=Math.sign(r.x)*.6,s.rotation.z=i.rotation.z}),Bn(i),Bn(s)},async ball(n,e,t){let i=new qe(new dr(.13,14,10),new Nn({color:"#2a2628",roughness:.4,metalness:.6,emissive:"#7a2408"}));n.add(i),await pe(260,s=>{i.position.lerpVectors(e,t,s),i.position.y+=Math.sin(s*Math.PI)*.35,i.position.z+=.3}),i.removeFromParent()},async wind(n,e,t,i){let s=[0,1,2].map(()=>Xn(n,zS(),i*.5,i,e)),r=Math.sign(t.x-e.x)||1;await pe(330,o=>s.forEach((a,l)=>{let c=Math.max(0,Math.min(1,o*1.3-l*.15));a.position.lerpVectors(e,t,c),a.position.z+=.3,a.scale.set(r*(.6+c*.7),.6+c*.7,1),a.material.opacity=Math.sin(c*Math.PI)**.5})),s.forEach(Bn)},async ink(n,e,t,i){let s=Xn(n,e1(),1,1,e,!1),r=Xn(n,sh(),1,1,e,!0,"#ffd98a"),o=t.clone().sub(e);await pe(300,a=>{let l=Ve.out(a);for(let[c,u]of[[s,.62],[r,.1]])c.scale.set(o.x*l||.01,i*u,1),c.position.set(e.x+o.x*l*.5,e.y+o.y*l*.5,e.z+.3)}),pe(300,a=>{s.material.opacity=1-a,r.material.opacity=1-a}).then(()=>{Bn(s),Bn(r)})}},al=(n,e,t)=>n+(e-n)*t;var i1={C01:{foot:377,chin:140,eye:107,head:24,top:7,scale:.9481,walk:{foot:310,eye:105.5}},C03:{foot:376.6,chin:165,eye:137.5,head:54,top:6.5,scale:1.0706,walk:{foot:308,eye:126.5}},C05:{foot:376.9,chin:171,eye:145,head:61,top:7.1,scale:1.104,walk:{foot:316,eye:134.5}},C07:{foot:376.6,chin:170,eye:135,head:63,top:7.4,scale:1.0595,walk:{foot:308,eye:125.7}},C08:{foot:377,chin:138,eye:104,head:23,top:7,scale:.9377,walk:{foot:308,eye:99}},C09:{foot:377,chin:138,eye:105.5,head:9,top:7,scale:.9429,walk:{foot:313,eye:106}},C10:{foot:378,chin:145,eye:112,head:54,top:6,scale:.9624,walk:{foot:312,eye:107.6}},C11:{foot:377,chin:135,eye:101,head:9,top:7,scale:.9275,walk:{foot:312,eye:99.8}},C13:{foot:377,chin:148,eye:117.5,head:9,top:7,scale:.9865,walk:{foot:307,eye:107}},C14:{foot:376.6,chin:162,eye:132,head:29,top:5.5,scale:1.0465,walk:{foot:313,eye:125}},C15:{foot:378,chin:145,eye:113.5,head:17,top:6,scale:.9679,walk:{foot:313,eye:112}},C17:{foot:377,chin:140,eye:108,head:9,top:7,scale:.9517,walk:{foot:311,eye:107}},C18:{foot:376.6,chin:166,eye:138,head:60,top:6.5,scale:1.0729,walk:{foot:314,eye:126.4}},C19:{foot:376.6,chin:168,eye:139,head:58,top:6.5,scale:1.0774,walk:{foot:314,eye:130.6}},C20:{foot:377.3,chin:155,eye:127.5,head:61,top:6.7,scale:1.0249,walk:{foot:308,eye:115}},C21:{foot:377.4,chin:200,eye:166,head:92,top:21.5,scale:1.2111,walk:{foot:317,eye:155.5}},C22:{foot:378,chin:140,eye:106.5,head:23,top:6,scale:.9429,walk:{foot:315,eye:105.5}},C23:{foot:378,chin:139,eye:104,head:12,top:6,scale:.9343,walk:{foot:313,eye:109}},C25:{foot:377.3,chin:165,eye:131,head:34,top:6.7,scale:1.0395,walk:{foot:314,eye:123.6}},C26:{foot:378,chin:145,eye:111.5,head:41,top:6,scale:.9606,walk:{foot:313,eye:108.3}},C29:{foot:377,chin:145,eye:110,head:34,top:7,scale:.9109,walk:{foot:307,eye:102}},C30:{foot:376.6,chin:168,eye:138,head:57,top:7.4,scale:1.0729,walk:{foot:307,eye:122.3}},C31:{foot:377,chin:132,eye:100,head:35,top:7,scale:.9242,walk:{foot:313,eye:101.4}}};var s1=i1,Xf=n=>s1[n]?.scale??1,WS=Math.max(...Object.values(s1).map(n=>n.scale)),qf=n=>+(Xf(n)/WS).toFixed(3),qn=n=>`<img class="sdi" src="assets/demo/sd/${n}.webp" alt="" style="--k:${qf(n)}">`;var Yf="doh.save.v1",o1=()=>({v:1,started:!1,name:"길손",hero:"",parties:[[],[],[]],cur:0,map:0,snd:{bgm:.7,sfx:.9,off:!1},tempo:"full",pace:"normal",cut:"always",help:!1,plays:0}),r1=(n,e)=>typeof n=="number"&&n>=0&&n<=1?n:e;function $S(){let n=o1();try{let e=JSON.parse(localStorage.getItem(Yf)??"null");if(!e||e.v!==1)return n;let t=Array.isArray(e.parties)?e.parties:[];return{v:1,started:e.started===!0,name:typeof e.name=="string"&&e.name.trim()?e.name.slice(0,8):n.name,hero:typeof e.hero=="string"?e.hero:"",parties:[0,1,2].map(i=>Array.isArray(t[i])?t[i].filter(s=>typeof s=="string").slice(0,3):[]),cur:[0,1,2].includes(e.cur)?e.cur:0,map:Number.isInteger(e.map)&&e.map>=0?e.map:0,snd:{bgm:r1(e.snd?.bgm,n.snd.bgm),sfx:r1(e.snd?.sfx,n.snd.sfx),off:e.snd?.off===!0},tempo:e.tempo==="fast"?"fast":"full",pace:e.pace==="slow"||e.pace==="fast"?e.pace:"normal",cut:e.cut==="once"||e.cut==="off"?e.cut:"always",help:e.help===!0,plays:Number.isInteger(e.plays)&&e.plays>0?e.plays:0,m:e.m}}catch{return n}}var Ue=$S(),ll=!0;function nn(){try{localStorage.setItem(Yf,JSON.stringify(Ue)),ll=!0}catch{ll=!1}}function a1(){for(let n of Object.keys(Ue))delete Ue[n];Object.assign(Ue,o1());try{localStorage.removeItem(Yf)}catch{ll=!1}}var l1=[{file:"village1",theme:"shop",sec:162.1},{file:"village2",theme:"shop",sec:203.8},{file:"cards1",theme:"cards",sec:175.9},{file:"cards2",theme:"cards",sec:160.2},{file:"victory1",theme:"victory",sec:14.9,loop:11.4276,once:!0},{file:"victory2",theme:"victory",sec:13.8,loop:10.2848,once:!0},{file:"battle1_hwimori",theme:"battle",sec:46.5,loop:43.0336,strong:"battle1_hwimori_strong"},{file:"battle2_jajinmori",theme:"battle",sec:61.4,loop:57.8715,strong:"battle2_jajinmori_strong"},{file:"samul_byeoldalgeori",theme:"board",sec:101.2,loop:97.28},{file:"solemn1_daepiri",theme:"board",sec:101.8,loop:98.3118,strong:"solemn1_daepiri_strong"},{file:"lyric_gayageum_gutgeori",theme:"home",sec:87.8,loop:84.3227},{file:"lyric_gayageum_gutgeori_strong",theme:"home",sec:86.7,loop:84.3227,hot:!0},{file:"victory1_strong",theme:"victory",sec:15.1,loop:11.4276,once:!0,hot:!0},{file:"victory2_strong",theme:"victory",sec:14.2,loop:10.2848,once:!0,hot:!0},{file:"victory_samul_feast",theme:"result",sec:48.5,loop:45.0395,once:!0},{file:"victory_samul_short",theme:"victory",sec:17.4,loop:13.8912,once:!0,w:.3}];var c1={bounce:4,stop:3,grab:2,step:5,slash:2,metal:3,heavy:3,punch:3,thud:3,paper:3,cloth:3,card:3,tap:3};var Jf={dice:Pt.get("dice")??"A",call:Pt.get("call")??"a",battleMusic:Pt.get("bm")??"all"},hh=l1,YS=c1,m1=Pt.get("turbo")==="1",ZS={home:["home"],shop:["shop","home"],cards:["cards","home"],draw:["draw","home"],board:["board","home"],battle:["battle"],victory:["victory","home"],result:["result","home"]},g1={victory:"result",result:"home"},rt=null,ms,Ro,hl,Rr,Pi=()=>rt.currentTime,op=()=>Ue.snd.off||document.hidden,Zs=(n,e,t)=>{let i=n.gain,s=Pi(),r=i.value;i.cancelScheduledValues(s),i.setValueAtTime(r,s),i.linearRampToValueAtTime(e,s+t)},dl=Math.PI*2,ul=44100;function QS(n,e){let t=rt.createBuffer(1,Math.ceil(n*ul),ul),i=t.getChannelData(0),s=i.length;for(let r=0;r<s;r++)i[r]=e(r/ul,r)*Math.min(1,(s-r)/400);return t}var Co=()=>Math.random()*2-1;function y1(n,e=.5){let t=0,i=0;return s=>{let r=2*Math.sin(Math.PI*Math.min(9e3,n(s))/ul);return t+=r*i,i+=r*(Co()-t-e*i),i}}var Ar=n=>e=>n.reduce((t,[i,s,r])=>t+s*Math.sin(dl*i*e)*Math.exp(-e*r),0),gs=(n,e,t)=>i=>t*(Math.sin(dl*(n*i+n*.9*(1-Math.exp(-i*28))/28))*Math.exp(-i*e)+.35*Co()*Math.exp(-i*90)),JS=(n,e,t=1)=>Math.sin(Math.PI*Math.min(1,n/e))**t,Qi=(n,e,t,i)=>{let s=y1(r=>e+(t-e)*(r/n),.7);return[n,r=>i*s(r,0)*JS(r,n,1.6)]},KS=(n,e,t)=>{let i=Math.round(ul/n),s=Float32Array.from({length:i},Co);return[e,(r,o)=>{let a=o%i,l=s[a];return s[a]=t*.5*(s[a]+s[(a+1)%i]),l*.8}]},Tr=(n,e)=>[.08,t=>e*(Math.sin(dl*n*t)*Math.exp(-t*70)+.5*Co()*Math.exp(-t*160))],rh=(...n)=>(e,t)=>n.reduce((i,s)=>i+s(e,t),0),cl=n=>{let e=[392,440,523,659,784].slice(0,n),t=e.map((r,o)=>({at:o*.075,g:Ar([[r,.2,4.5],[r*2,.07,7],[r*3.01,.03,11]])})),i=gs(62,5,.8),s=Ar([[523,.22,1.5],[1052,.12,2.2],[1571,.07,3.2],[2210,.04,5]]);return[n>4?2.6:.8+n*.1,(r,o)=>t.reduce((a,l)=>a+(r>=l.at?l.g(r-l.at,o):0),0)+(n>4?i(r,o)+(r>.42?i(r-.42,o)+s(r-.42,o):0):0)]},u1={drum:()=>[.7,gs(74,7,.75)],bigdrum:()=>[1.1,gs(56,4.2,.95)],gong:()=>[2.6,rh(Ar([[147,.3,1.3],[222,.2,1.7],[311,.15,2.3],[438,.1,3],[597,.06,4.2]]),n=>.06*Co()*Math.exp(-n*9))],bell:()=>[.8,Ar([[Jf.dice==="C"?784:Jf.dice==="B"?1047:988,.35,6],[1986,.15,9],[3850,.07,16]])],reel:()=>[.035,n=>.4*(Math.sin(dl*1450*n)*Math.exp(-n*190)+.5*Co()*Math.exp(-n*330))],lock:()=>[.16,rh(Tr(880,.6)[1],gs(170,34,.35))],clack:()=>Tr(620,.5),whoosh:()=>Qi(.22,700,2600,.9),sweep:()=>Qi(.34,300,1300,1.2),wind:()=>Qi(.6,500,1700,1),brush:()=>Qi(.36,2400,900,.6),twang:()=>KS(196,.45,.985),arrow:()=>Qi(.2,3200,1500,.5),boom:()=>{let n=y1(()=>240,.6),e=gs(44,4.5,.9);return[1,(t,i)=>e(t,i)+.9*n(t,i)*Math.exp(-t*6)]},t1:()=>cl(1),t2:()=>cl(2),t3:()=>cl(3),t4:()=>cl(4),t5:()=>cl(5),bounce:()=>Tr(430,.5),stop:()=>Tr(620,.45),grab:()=>Tr(500,.3),step:()=>[.12,gs(95,45,.22)],slash:()=>Qi(.24,1200,4200,.9),metal:()=>[.4,Ar([[1240,.2,13],[2090,.14,17],[3310,.1,24]])],heavy:()=>[.6,rh(Ar([[520,.25,9],[911,.16,12],[1630,.08,18]]),gs(70,12,.5))],punch:()=>[.3,gs(88,16,.8)],thud:()=>[.25,gs(150,24,.6)],paper:()=>Qi(.2,2600,4200,.45),cloth:()=>Qi(.26,500,1100,.6),card:()=>Qi(.13,2400,3800,.35),coin:()=>[.5,rh(Ar([[2100,.16,12],[3170,.1,15]]),n=>n>.09?.16*Math.sin(dl*2640*n)*Math.exp(-(n-.09)*11):0)],tap:()=>Tr(900,.16),latch:()=>Tr(340,.6),lid:()=>Qi(.4,260,620,.7)},Zf=new Map,Kf=new Map,h1=new Map,d1=new Map,pl=[];function ze(n,e={}){if(!rt||op()||_e.skip)return;let t=Pi()+(e.delay??0);if(t-(d1.get(n)??-1)<.028)return;d1.set(n,t);let i=Kf.get(n),s,r=0;if(i?.length){let o=Math.floor(Math.random()*i.length);i.length>1&&o===h1.get(n)&&(o=(o+1)%i.length),h1.set(n,o),{b:s,at:r}=i[o]}else{if(!u1[n])return;if(!Zf.has(n)){let o=QS(...u1[n]()),a=o.getChannelData(0),l=0;for(let c of a)l=Math.max(l,Math.abs(c));if(l>.6)for(let c=0;c<a.length;c++)a[c]*=.6/l;Zf.set(n,o)}s=Zf.get(n)}jS(s,t,(e.rate??1)*(e.flat?1:.94+Math.random()*.12),e.vol??1,r),Pt.has("sndlog")&&pl.push({n,at:t,p:performance.now()})}function jS(n,e,t,i,s=0){let r=rt.createBufferSource(),o=rt.createGain();return r.buffer=n,r.playbackRate.value=t,o.gain.value=i,r.connect(o).connect(Ro),r.start(e,s),r}async function ew(){await Promise.all(Object.entries(YS).flatMap(([n,e])=>Array.from({length:e},async(t,i)=>{try{let s=await rt.decodeAudioData(await(await fetch(`assets/audio/sfx/${n}${i}.mp3`)).arrayBuffer()),r=s.getChannelData(0),o=0;for(;o<r.length&&Math.abs(r[o])<.012;)o++;Kf.set(n,[...Kf.get(n)??[],{b:s,at:o<r.length?o/s.sampleRate:0}])}catch{}})))}function x1(n=150){if(!rt||op()||_e.skip)return{up(){},end(){}};let e=rt,t=e.createOscillator(),i=e.createOscillator(),s=e.createGain(),r=e.createGain(),o=e.createBiquadFilter();t.type="sawtooth",t.frequency.value=n,o.type="bandpass",o.frequency.value=620,o.Q.value=1.4,i.frequency.value=13,s.gain.value=.1,r.gain.value=.12,i.connect(s).connect(r.gain),t.connect(o).connect(r).connect(Ro),t.start(),i.start();let a=!0,l=()=>{a&&(a=!1,s.gain.value=0,r.gain.setTargetAtTime(0,e.currentTime,.05),t.stop(e.currentTime+.3),i.stop(e.currentTime+.3))};return Pt.has("sndlog")&&pl.push({n:"whir",at:Pi(),p:performance.now()}),{up(){a&&(n*=1.09,t.frequency.linearRampToValueAtTime(n,e.currentTime+.15),o.frequency.linearRampToValueAtTime(Math.min(1500,620*(n/150)),e.currentTime+.15))},end:l}}var dh=()=>rt?Math.min(120,Math.max(0,(rt.baseLatency+(rt.outputLatency||0))*1e3-45)):0,f1={칼:[["slash",.8,1]],대도:[["sweep",1,.8]],창:[["whoosh",.6,1.15]],활:[["twang",.5,1],["arrow",.4,1]],화포:[["boom",.8,1.1]],부채:[["wind",.9,1]],붓:[["brush",1.4,1]]},p1={칼:[["metal",.7,1],["punch",.7,1]],대도:[["heavy",1,.85],["bigdrum",.6,1]],창:[["metal",.6,1.25],["thud",.9,.9]],활:[["thud",1,1.2],["punch",.45,1.2]],화포:[["boom",1,.8],["heavy",.5,.8]],부채:[["cloth",1,.9],["punch",.5,.9]],붓:[["paper",1,1],["punch",.45,1]]},xs=n=>(f1[n]??f1.칼).forEach(([e,t,i])=>ze(e,{vol:t,rate:i})),v1=n=>(p1[n]??p1.칼).forEach(([e,t,i])=>ze(e,{vol:t,rate:i}));var Qf=new Map,To=new Map,Po=new Map;function ap(n){let e=To.get(n);if(e)return e;let t=Qf.get(n);return t||(t=fetch(`assets/audio/bgm/${n}.mp3`).then(i=>{if(!i.ok)throw new Error(n);return i.arrayBuffer()}),Qf.set(n,t),t.catch(()=>Qf.delete(n))),e=t.then(i=>rt.decodeAudioData(i.slice(0))).then(i=>(To.get(n)===e&&Po.set(n,i),i)),To.set(n,e),e.catch(()=>To.delete(n)),e}function jf(){let n=new Set([zt,cn].flatMap(e=>e?[e.song.file,e.song.strong]:[]).concat(si?.file,si?.strong,Ao?.file,Ys?.file));for(let e of[...To.keys()])n.has(e)||(To.delete(e),Po.delete(e))}var lh=class{constructor(e,t,i){re(this,"song",e);re(this,"a",t);re(this,"end",i);re(this,"out",rt.createGain());re(this,"p",rt.createGain());re(this,"s",rt.createGain());re(this,"b",null);re(this,"src",new Set);re(this,"t0",0);re(this,"n",0);re(this,"timer",0);re(this,"at",0);re(this,"hot",!1);re(this,"on",!1);re(this,"want",!1);re(this,"L");this.L=e.loop,this.out.gain.value=0,this.s.gain.value=0,this.p.connect(this.out),this.s.connect(this.out),this.out.connect(Rr);let s=e.strong&&Po.get(e.strong);s&&(this.b=s)}get pos(){if(!this.on)return this.at;let e=Pi()-this.t0;return e<0?this.n?e+this.L:0:e}spawn(e,t,i,s){if(s>=e.duration)return;let r=rt.createBufferSource();r.buffer=e,r.connect(t),r.start(i,s),this.src.add(r),r.onended=()=>{this.src.delete(r),r.disconnect()}}pass(e,t){this.spawn(this.a,this.p,e,t),this.b&&this.spawn(this.b,this.s,e,t)}play(e=.02,t=1){if(this.on)return this;this.on=!0,this.n=0;let i=Pi()+.03;return this.t0=i-this.at,this.pass(i,this.at),this.out.gain.cancelScheduledValues(0),this.out.gain.setValueAtTime(0,i),this.out.gain.linearRampToValueAtTime(t,i+e),this.timer=window.setInterval(()=>this.tick(),400),this}tick(){if(this.song.once){if(this.end&&Pi()>=this.t0+this.L-.2){let e=this.end;this.end=void 0,e()}return}for(;this.t0+this.L<Pi()+3;)this.t0+=this.L,this.n++,this.pass(this.t0,0)}pause(e){if(this.on){this.at=this.pos,this.on=!1,clearInterval(this.timer),Zs(this.out,0,e);for(let t of this.src)try{t.stop(Pi()+e+.05)}catch{}}}kill(e){this.pause(e),this.end=void 0,window.setTimeout(()=>this.out.disconnect(),e*1e3+300)}heat(e){if(this.want=e,!!this.song.strong){if(e&&!this.b){this.warm();return}e!==this.hot&&(this.hot=e,Zs(this.p,e?0:1,.5),Zs(this.s,e?1:0,.5))}}async warm(){let e=this.song.strong;if(!e||this.b)return;let t=await ap(e).catch(()=>null);if(!(!t||this.b||zt!==this&&cn!==this)){if(this.b=t,this.on)for(let i of this.n?[this.t0-this.L,this.t0]:[this.t0]){let s=Math.max(i,Pi()+.05);this.spawn(t,this.s,s,s-i)}this.want&&this.heat(!0)}}},ii=[],ys=-1,lp="home",ep="",Cr=null,zt=null,cn=null,si=null,Ao=null,Ys=null,ah=0,fl=!1,ch=0,tp=new Map,tw="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",uh=n=>ZS[n].flatMap(e=>ep&&(e==="board"||e==="battle")?[`${e}:${ep}`,e]:[e]).find(e=>hh.some(t=>t.theme===e))??null;function cp(n){let e=hh.filter(a=>a.theme===n),t=tp.get(n),i=e.find(a=>a.file===Pt.get("bgm"));if(i)return i;let s=e.filter(a=>a.file!==t?.file);if(s.length||(s=e),t){let a=s.filter(l=>!!l.hot!=!!t.hot);a.length&&e.some(l=>l.hot)&&(s=a)}let r=Math.random()*s.reduce((a,l)=>a+(l.w??1),0),o=s.find(a=>(r-=a.w??1)<0)??s[s.length-1];return tp.set(n,o),o}var Pr=()=>op()||Ue.snd.bgm<=0,nw=()=>!!zt||!!Ys||!!ii[ys]?.song;function np(n){if(!rt||!Cr||Pr())return;let e=++ah,t=Cr,i=cp(t);if(Ys=null,i.loop){Ys=i,ap(i.file).then(r=>{e===ah&&(Ys=null,!Pr()&&(ip(n),zt=new lh(i,r,i.once?()=>Li(g1[t]??"home"):void 0).play(),t.startsWith("board")&&(S1(fl),w1()),jf()))}).catch(()=>{e===ah&&(Ys=null)});return}ip(n),ys=ys===0?1:0;let s=ii[ys];clearTimeout(s.stop),s.song=i,s.el.src=`assets/audio/bgm/${i.file}.mp3`,s.g.gain.cancelScheduledValues(0),s.g.gain.value=0,Zs(s.g,1,n),s.el.play().catch(()=>{s.song=null}),jf()}function ip(n){zt?.kill(n),zt=null;let e=ii[ys];e&&iw(e,n)}function iw(n,e){n.song&&(Zs(n.g,0,e),n.song=null,clearTimeout(n.stop),n.stop=window.setTimeout(()=>n.el.pause(),e*1e3+60))}function Li(n,e){if(lp=n,e!==void 0&&(ep=e),n!=="board"&&n!=="battle"&&(fl=!1,si=null),!rt)return;ml(!1),cn?.kill(.25),cn=null,clearTimeout(ch);let t=uh(n);if(t===Cr&&nw()&&!g1[n]){zt?.heat(t?.startsWith("board")?fl:!1),zt&&!zt.on&&!Pr()&&zt.play(.4);return}Cr=t,t?np(.8):(ah++,Ys=null,ip(.8))}function ml(n){sp=n?.32:1,rt&&!_1&&Zs(Rr,sp,n?.25:.8)}var sp=1,_1=!1;function up(n){_1=n,rt&&Zs(Rr,n?0:sp,n?.2:1.2)}var rp=new Map,sw=.025;async function b1(n){if(!(!rt||rp.has(n)))try{rp.set(n,await rt.decodeAudioData(await(await fetch(`assets/audio/bgm/${n}.mp3`)).arrayBuffer()))}catch{}}function hp(n,e=0){let t=rp.get(n);if(!rt||rt.state!=="running"||!t||Ue.snd.off||m1){let a=performance.now();return{time:()=>e+(performance.now()-a)/1e3,stop(){}}}let i=rt,s=i.createBufferSource(),r=i.createGain(),o=i.currentTime+.06;return s.buffer=t,s.connect(r).connect(Ue.snd.bgm>0?hl:Ro),r.gain.value=1,s.start(o,e+sw),Pt.has("sndlog")&&pl.push({n,at:o,p:performance.now()}),{time:()=>e+Math.max(0,i.currentTime-o-(i.outputLatency||0)),stop:(a=.6)=>{Zs(r,0,a);try{s.stop(i.currentTime+a+.05)}catch{}}}}function M1(n){(cn??zt)?.heat(n)}function dp(n){fl=n<=5,!(!rt||!Cr?.startsWith("board")||!zt)&&(n<=12&&zt.warm(),S1(fl))}var S1=n=>zt?.heat(n);async function w1(){let n=uh("battle"),e=uh("victory");n&&!si&&(si=cp(n)),Ao??(Ao=hh.find(t=>t.theme===e&&t.once&&!t.hot)??null),jf();for(let t of[si?.file,si?.strong,Ao?.file])t&&await ap(t).catch(()=>null)}function E1(n){if(!rt)return;clearTimeout(ch);let e=_e.scale,t=si&&Po.get(si.file),i=!1;t&&si&&(n||Jf.battleMusic==="all")&&!Pr()?(i=!0,zt?.pause(.25),cn=new lh(si,t).play(),cn.warm()):ml(!0),(i?[0]:n?[0,.22,.44,.55,.66]:[0,.3,.45]).forEach((r,o)=>window.setTimeout(()=>ze(o?"drum":"bigdrum",{vol:o?.55:.75,flat:!0}),r*1e3*e))}var oh=2.4;function T1(n){if(!rt||!cn)return;cn.kill(.25),cn=null;let e=Ao&&Po.get(Ao.file);if(!n||!e||Pr()||_e.skip)return;let t=rt.createBufferSource(),i=rt.createGain(),s=Pi()+.42;t.buffer=e,i.gain.setValueAtTime(.9,s),i.gain.setValueAtTime(.9,s+oh-.9),i.gain.linearRampToValueAtTime(0,s+oh),t.connect(i).connect(hl),t.start(s),t.stop(s+oh),A1=s+oh,Pt.has("sndlog")&&pl.push({n:"sting",at:s,p:performance.now()})}var A1=0;function R1(){if(!rt)return;cn?.kill(.25),cn=null,ml(!1);let n=zt;clearTimeout(ch),ch=window.setTimeout(()=>{zt===n&&n&&!cn&&!Pr()&&n.play(.5)},Math.max(0,A1-Pi()-.5)*1e3),Cr?.startsWith("board")&&(si&&(si=null),w1())}function rw(){if(!m1){if(rt){rt.state!=="running"&&!document.hidden&&rt.resume();return}try{rt=new AudioContext,rt.resume(),ms=rt.createDynamicsCompressor(),ms.threshold.value=-8,ms.ratio.value=8,ms.attack.value=.002,ms.release.value=.12,ms.connect(rt.destination),[Ro,hl,Rr]=[0,0,0].map(()=>rt.createGain()),Ro.connect(ms),Rr.connect(hl).connect(ms),Lo(),ii=[0,1].map(()=>{let n=new Audio,e=rt.createGain(),t={el:n,g:e,song:null};return n.preload="auto",n.src=tw,e.gain.value=0,rt.createMediaElementSource(n).connect(e).connect(Rr),n.play().catch(()=>{}),n.addEventListener("timeupdate",()=>{t.song&&t===ii[ys]&&n.duration>10&&n.duration-n.currentTime<1.6&&np(1.5)}),n.addEventListener("ended",()=>{t.song&&t===ii[ys]&&np(.3)}),t}),ew(),window.setTimeout(()=>Li(lp),250),Pt.has("sndlog")&&Object.assign(window,{__snd:{ac:rt,out:ms,log:pl,decks:ii,songs:hh,pick:cp,last:tp,near:dp,now:()=>{let n=cn??zt;return{key:cn?uh("battle"):Cr,song:n?.song.file??ii[ys]?.song?.file??null,hot:n?.hot??!1,on:n?.on??!1,pos:n?.pos??0,held:cn&&zt?[zt.song.file,zt.pos]:null,duck:Rr.gain.value,mem:[...Po.values()].reduce((e,t)=>e+t.length*t.numberOfChannels*4,0)/1e6}}}})}catch{rt=null}}}function Lo(){if(!rt)return;Ro.gain.value=Ue.snd.off?0:Ue.snd.sfx**1.6*.85,hl.gain.value=Ue.snd.off?0:Ue.snd.bgm**1.6*.85;let n=ii[ys];Pr()?(ii.forEach(e=>e.el.pause()),document.hidden||(cn?.kill(.05),cn=null,zt?.pause(.05))):zt?!zt.on&&!cn&&zt.play(.3):n?.song?n.el.play().catch(()=>{}):ii.length&&!Ys&&Li(lp)}function C1(){return Ue.snd.off=!Ue.snd.off,nn(),Lo(),Ue.snd.off}var fp=()=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="${Ue.snd.off?"M16 9l6 6M22 9l-6 6":"M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;for(let n of["pointerdown","pointerup","click","keydown"])addEventListener(n,rw,{capture:!0,passive:!0});var ow=()=>{rt&&(document.hidden?(ii.forEach(n=>n.el.pause()),rt.suspend()):rt.resume().then(Lo))};document.addEventListener("visibilitychange",ow);addEventListener("pagehide",()=>{ii.forEach(n=>n.el.pause())});addEventListener("click",n=>{let e=n.target.closest?.("button,.s-card,.seat,.st");e&&ze(e.matches(".roll")?"grab":e.matches(".give")?"coin":e.matches(".s-card,.seat,.ptab button,.s-nav button,.sh-x")?"card":"tap",{vol:.8})},{capture:!0});var pp=`
uniform float rig, walk, legs, bend, breath, squash, cloth; varying vec2 vUv;
void main(){
  vUv = uv; vec3 p = position; float h = uv.y;
  float legs = legs * rig, cloth = cloth * rig;
  float leg = smoothstep(0.26, 0.0, h), sd = uv.x < 0.5 ? -1.0 : 1.0;
  float s = sin(walk) * sd;
  p.y += leg * legs * max(0.0, s) * 0.30; p.x += leg * legs * cos(walk) * sd * 0.10;
  p.x += legs * sin(walk) * 0.05 * h + bend * h * h;
  float up = smoothstep(0.2, 0.75, h);
  p.x += cloth * up * sin(walk * 0.5 + h * 5.0) * 0.02;
  p.y *= (1.0 + breath * 0.022 * up) * squash; p.x *= 1.0 / sqrt(max(0.3, squash)) * (1.0 - breath * 0.012 * up);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,aw=`
uniform sampler2D map, nrm, face; uniform vec4 cell, fr; uniform float fk, fi; uniform vec3 L; uniform float flash, gray, flip, dim; uniform vec3 rimC; varying vec2 vUv;
void main(){
  vec4 c = texture2D(map, cell.xy + vUv * cell.zw); if (c.a < 0.4) discard;
  vec2 q = (vUv - fr.xy) / fr.zw; if (fk > 0.5 && q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) { vec4 f = texture2D(face, vec2((fi + q.x) * 0.25, q.y)); c.rgb = mix(c.rgb, f.rgb, f.a); }
  vec3 n = texture2D(nrm, vUv).xyz * 2.0 - 1.0; n = normalize(vec3(n.x * flip, -n.y, max(n.z, 0.05)));
  vec3 l = normalize(L); float d = max(dot(n, l), 0.0);
  vec3 o = c.rgb * (0.62 + 0.56 * d);
  o += rimC * pow(1.0 - n.z, 2.0) * max(dot(normalize(n.xy + 1e-4), normalize(vec2(-l.x, 0.5))), 0.0) * 0.55;
  o += vec3(pow(max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0), 26.0) * 0.28) * smoothstep(0.35, 0.8, max(c.r, max(c.g, c.b)));
  o = mix(o, vec3(dot(o, vec3(0.3, 0.59, 0.11))), gray); o = mix(o * dim, vec3(1.0, 0.97, 0.9), flash);
  gl_FragColor = vec4(clamp(o, 0.0, 1.0), 1.0);
}`,lw="uniform sampler2D map; uniform vec4 cell; uniform float op; varying vec2 vUv; void main(){ float a = texture2D(map, cell.xy + vUv * cell.zw).a; if (a < 0.3) discard; gl_FragColor = vec4(0.04, 0.03, 0.06, op * (1.0 - vUv.y * 0.65)); }",cw=`#include <packing>
uniform sampler2D map; uniform vec4 cell; varying vec2 vUv; void main(){ if (texture2D(map, cell.xy + vUv * cell.zw).a < 0.4) discard; gl_FragColor = packDepthToRGBA(gl_FragCoord.z); }`,P1=new vn(1,1,10,18).translate(0,.5,0),k1=new Ia(.36,.47,40).rotateX(-Math.PI/2),uw=["atk","hit","win","lose"],L1=null,hw=()=>L1??(L1=fetch("assets/demo/sd/views.json").then(n=>n.json()).catch(()=>({}))),dw=new $i(.34,28).rotateX(-Math.PI/2),gl=class{constructor(e,t,i={}){re(this,"man",e);re(this,"opt",i);re(this,"root",new Bt);re(this,"body",new Bt);re(this,"mesh");re(this,"shadow");re(this,"blob");re(this,"ring");re(this,"u");re(this,"dir",1);re(this,"v",{});re(this,"maps",{});re(this,"nrm",null);re(this,"blank");re(this,"away",!1);re(this,"mood","base");re(this,"shot",-1);re(this,"off");re(this,"size");let s=this.size=t*Xf(e.id),r=new Ds(new Uint8Array([128,128,255,255]),1,1);r.needsUpdate=!0;let o=new Ds(new Uint8Array([0,0,0,0]),1,1);o.needsUpdate=!0,this.blank=r,this.u={rig:{value:1},cell:{value:new Rt(0,0,1,1)},face:{value:o},fr:{value:new Rt(0,0,1,1)},fk:{value:0},fi:{value:0},map:{value:o},nrm:{value:r},L:{value:new C(-.55,.62,.62)},rimC:{value:new Je("#bfe0ff")},walk:{value:0},legs:{value:0},bend:{value:0},breath:{value:0},squash:{value:1},cloth:{value:1},flash:{value:0},gray:{value:0},flip:{value:1},dim:{value:1},op:{value:.34}},this.mesh=new qe(P1,new Wn({uniforms:this.u,vertexShader:pp,fragmentShader:aw,side:Jt})),this.mesh.scale.setScalar(s),this.mesh.rotation.x=-(i.tilt??0),this.body.add(this.mesh),i.cast&&(this.mesh.castShadow=!0,this.mesh.customDepthMaterial=new Wn({uniforms:this.u,vertexShader:pp,fragmentShader:cw,side:Jt})),this.shadow=new qe(P1,new Wn({uniforms:this.u,vertexShader:pp,fragmentShader:lw,transparent:!0,depthWrite:!1,side:Jt,polygonOffset:!0,polygonOffsetFactor:-2})),this.shadow.matrixAutoUpdate=!1,this.shadow.matrix.set(s,.42*s,0,0,0,0,0,.02,0,-.3*s,s,0,0,0,0,1),this.blob=new qe(dw,new Qt({color:"#000",transparent:!0,opacity:.36,depthWrite:!1})),this.blob.scale.set(s*.75,1,s*.42),this.blob.position.y=.015,i.ground!==!1&&this.root.add(this.shadow),this.root.add(this.blob,this.body),i.ring&&(this.ring=new qe(k1,new Qt({color:i.ring,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(s*.62),this.ring.position.y=.012,this.root.add(this.ring)),Ci(`assets/demo/sd/${e.id}.webp`,!1).then(l=>{l&&(this.maps.front=l,this.show())}),Ci(`assets/demo/sd/${e.id}_n.webp`,!1).then(l=>{l&&(this.nrm=l,this.show())}),hw().then(l=>{let c=this.v=l[e.id]??{};c.face&&(this.u.fr.value.set(...c.face),Ci(`assets/demo/sd/${e.id}_f.webp`,!1).then(u=>{u&&(this.u.face.value=u)})),c.back&&Ci(`assets/demo/sd/${e.id}_b.webp`,!1).then(u=>{u&&(this.maps.back=u,this.show())}),c.sheet&&Ci(`assets/demo/sd/${e.id}_s.webp`,!1).then(u=>{u&&(this.maps.sheet=u,this.show())}),this.show()});let a=Math.random()*6;this.off=On((l,c)=>{this.u.breath.value=Math.sin(c*2.6+a),this.u.legs.value<.01&&(this.u.walk.value+=l*1.6),this.maps.sheet&&this.show();let u=this.body.position.y;this.blob.material.opacity=.36/(1+u*.9),this.u.op.value=.34/(1+u*.6)})}dispose(){this.off(),this.root.removeFromParent()}face(e){this.dir=e<0?-1:1,this.show()}heading(e,t){this.away=t<-.3*Math.hypot(e,t),Math.abs(e)>.15&&(this.dir=e<0?-1:1),this.show()}front(){this.away=!1,this.show()}feel(e){this.mood=e,this.show()}show(){let e=this.u,t=this.maps,i=this.v.sheet,s=e.legs.value>.01;if(!!t.sheet&&!!i&&(this.shot>=0||s||this.away||!t.front||this.opt.side||this.mood==="base")&&i&&t.sheet){let l=this.shot>=0?2:this.away?1:0,c=this.shot>=0?this.shot:s&&i.walk>1?1+Math.floor(e.walk.value/(Math.PI*2)*i.walk)%i.walk:0;e.map.value=t.sheet,e.cell.value.set(c/i.cols,1-(l+1)/i.rows,1/i.cols,1/i.rows),e.rig.value=i.walk>1?0:1,e.nrm.value=this.blank,e.fk.value=0;let u=this.size*(i.k??1);this.mesh.scale.set(-u*this.dir,u,u),this.mesh.position.y=this.size*(i.y??0),e.flip.value=-this.dir;return}let o=this.away&&!!t.back;e.map.value=(o?t.back:t.front)??e.map.value,e.cell.value.set(0,0,1,1),e.rig.value=1,e.nrm.value=o?this.blank:this.nrm??this.blank;let a=uw.indexOf(this.mood);e.fk.value=!o&&a>=0&&this.v.face?1:0,e.fi.value=Math.max(0,a),this.mesh.scale.set(this.size*this.dir,this.size,this.size),this.mesh.position.y=0,e.flip.value=this.dir}stride(e,t=0){this.u.legs.value=1,this.u.walk.value=(e+t)*Math.PI*2;let i=Math.abs(Math.sin((e+t)*Math.PI*2)),s=!!this.maps.sheet&&(this.v.sheet?.walk??0)>1;this.body.position.y=i*(s?.03:.1)*this.size,this.u.squash.value=s?1:.95+i*.09,this.u.bend.value=s?0:.05,this.show()}rest(){this.u.legs.value=0,this.u.squash.value=1,this.u.bend.value=0,this.body.position.set(0,0,0),this.body.rotation.set(0,0,0)}async land(){await pe(200,e=>{this.u.squash.value=1-.2*Math.sin(e*Math.PI)*(1-e*.5)}),this.u.squash.value=1}async hurt(e=1){await pe(380,t=>{this.u.flash.value=Math.max(0,1-t*2.4)*.95,this.body.position.x=Math.sin(t*46)*.09*(1-t)*e,this.u.bend.value=-.22*this.dir*this.dir*Math.sin(t*Math.PI)*e}),this.u.flash.value=0,this.rest()}async cheer(e=2){for(let t=0;t<e;t++)await pe(300,i=>{let s=Math.sin(i*Math.PI);this.body.position.y=s*.22*this.size,this.u.squash.value=1+.12*s-.14*Math.max(0,i-.82)*5});this.rest()}async attack(e,t,i,s=!0){let r=this.man.motion??"칼",o=()=>{l||v1(r),l=!0},a=()=>{o(),i()},l=!1,c=this.man.motion??"칼",u=Math.sign(t.x-this.root.position.x)||1;this.face(u);let d=t.clone();d.y+=this.size*.5;let h=this.root.position.clone();h.y+=this.size*.5;let f=this.size,p=c==="칼"||c==="대도"||c==="창",x=Math.max(0,Math.abs(t.x-this.root.position.x)-f*.62);if(await pe(c==="대도"?240:180,m=>{let g=Ve.out(m);this.u.bend.value=-.2*g,this.u.squash.value=1-.1*g,this.body.position.x=-u*.12*f*g}),p)xs(r),await pe(110,m=>{let g=Ve.in(m);this.body.position.x=Lt(-u*.12*f,u*x,g),this.u.bend.value=Lt(-.2,.28,g),this.u.squash.value=Lt(.9,1.06,g),this.body.rotation.z=-u*.12*g,m+dh()/_e.scale/(110*_e.slow)>=1&&o()}),c==="창"?Ht.thrust(e,d,u,f):Ht.slash(e,d,u,f*(c==="대도"?1.45:1.1),c==="대도"?"#ffd68a":"#ffffff"),a(),await Ee(s?110:60),await pe(230,m=>{let g=Ve.io(m);this.body.position.x=u*x*(1-g),this.body.position.y=Math.sin(m*Math.PI)*.12*f,this.u.bend.value=.28*(1-g),this.body.rotation.z=-u*.12*(1-g),this.u.squash.value=1});else{if(c==="활"){if(this.v.sheet?.shoot){let m=this.v.sheet.shoot;this.u.squash.value=1,this.u.bend.value=0,await pe(420,g=>{this.shot=Math.min(m-4,Math.floor(g*(m-3))),this.show()}),pe(420,g=>{this.shot=Math.min(m-1,m-3+Math.floor(g*3)),this.show()}).then(()=>{this.shot=-1,this.show()})}else await Ee(90);xs(r),this.recoil(u),await Ht.arrow(e,h,d)}else c==="화포"?(xs(r),Ht.smoke(e,h.clone().add(new C(u*f*.4,0,.1)),f),this.recoil(u,1.8),await Ht.ball(e,h,d),Ht.smoke(e,d,f*1.1)):c==="부채"?(xs(r),this.swing(u),await Ht.wind(e,h,d,f)):this.man.id==="C14"?(xs(r),this.swing(u),await Ht.letters(e,h,d,f)):(xs(r),this.swing(u),this.man.id==="C13"&&Ht.dove(e,h,u,f),await Ht.ink(e,h,d,f));a(),await Ee(s?160:60)}this.rest()}async recoil(e,t=1){await pe(240,i=>{let s=Math.sin(i*Math.PI);this.body.position.x=-e*.1*t*s*this.size,this.u.bend.value=Lt(-.2,.05,i)*t})}async swing(e){await pe(260,t=>{this.u.bend.value=Lt(-.2,.2,Ve.back(t)),this.body.position.x=e*.12*this.size*Math.sin(t*Math.PI)})}static clockNow(){return _e.now}},fw=[[0,.42],[-.62,-.26],[.62,-.26]],ko=class{constructor(e,t,i,s){re(this,"size",t);re(this,"root",new Bt);re(this,"men");re(this,"ring");re(this,"turn",0);re(this,"goal",0);re(this,"off");this.men=e.map((r,o)=>new gl(r,t*(o?1:1.12),{tilt:s})),this.men.forEach(r=>this.root.add(r.root)),this.ring=new qe(k1,new Qt({color:i,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(2.35),this.ring.position.y=.012,this.root.add(this.ring),this.place(),this.off=On(r=>{let o=Math.atan2(Math.sin(this.goal-this.turn),Math.cos(this.goal-this.turn));Math.abs(o)>.002&&(this.turn+=o*Math.min(1,r*11),this.place())})}place(){let e=Math.cos(this.turn),t=Math.sin(this.turn);this.men.forEach((i,s)=>{let[r,o]=fw[s];i.root.position.set(r*e+o*t,0,(o*e-r*t)*.9)})}dispose(){this.off(),this.men.forEach(e=>e.dispose()),this.root.removeFromParent()}async step(e,t){let i=this.root.position.clone(),s=e.x-i.x,r=e.z-i.z;Math.hypot(s,r)>.05&&(this.goal=Math.atan2(s,r),this.men.forEach(o=>o.heading(s,r))),await pe(t,o=>{this.root.position.lerpVectors(i,e,o),this.men.forEach((a,l)=>a.stride(o,l*.17))}),ze("step",{vol:.8}),this.rest()}rest(){this.men.forEach(e=>e.rest())}front(){this.goal=0,this.men.forEach(e=>e.front())}feel(e){this.men.forEach(t=>t.feel(e))}hop(e,t=0,i=0){this.men.forEach(s=>{s.body.position.y=e,s.body.rotation.z=t,s.body.rotation.y=i})}async land(){await Promise.all(this.men.map(e=>e.land()))}async cheer(e=2){await Promise.all(this.men.map((t,i)=>Ee(i*70).then(()=>t.cheer(e))))}};var pw={plain:["","#fff6df","#3a2413"],center:["가운데","#ffc93f","#4a2105"],shortcut:["지름길","#ffc93f","#4a2105"],treasure:["보물","#43b36b","#fff"],warp:["워프","#2aa9c4","#fff"],fwd:["역참","#f2c14a","#3a2005"],back:["진창","#4b3828","#ffe9c4"],foe:["상대","#d43c30","#fff"],goal:["도착","#7c2fb0","#fff"]},fh=class{constructor(e,t,i,s,r,o=1){re(this,"faces",i);re(this,"dice",s);re(this,"cfg",r);re(this,"big",o);re(this,"group",new Bt);re(this,"marks",[]);for(let a of t){let[l,c,u]=pw[a.kind],d=`${a.steps}${l?` ${l}`:""}`,h=l?92+l.length*50:96,f=xt(h,96,m=>{m.fillStyle=c,m.strokeStyle="#2a120a",m.lineWidth=7,m.beginPath(),m.roundRect(5,5,h-10,86,43),m.fill(),m.stroke(),m.fillStyle=u,m.font='700 60px "Demo Body", "Gowun Batang", serif',m.textAlign="center",m.textBaseline="middle",m.fillText(d,h/2,51)}),p=new Is(new cs({map:f,transparent:!0,depthTest:!1,depthWrite:!1})),x=l?.98:.86;p.position.copy(e.pos(a.node)),p.position.y+=a.foe!==null?2.9:a.kind==="fwd"||a.kind==="back"?1.35:.35,p.renderOrder=8,this.group.add(p),this.marks.push({s:p,spot:a,w:x*h/96,h:x})}e.group.add(this.group),this.zone("mid")}zone(e){let t=Eo(this.faces,this.dice,e,this.cfg),i=Eo(this.faces,this.dice,"mid",this.cfg),s=(r,o)=>o.atLeast?r.slice(o.steps).reduce((a,l)=>a+l,0):r[o.steps]??0;for(let{s:r,spot:o,w:a,h:l}of this.marks){let c=s(t,o)-s(i,o),u=e==="mid"?1:c>1e-6?1.22:.86;r.material.opacity=e==="mid"||c>1e-6?1:.72,r.scale.set(a*u*this.big,l*u*this.big,1)}}dispose(){this.group.removeFromParent();for(let{s:e}of this.marks)e.material.map?.dispose(),e.material.dispose()}};var O1='"Demo Brush","East Sea Dokdo",serif',mw="700 ",gw='"Demo Body","Gowun Batang",serif',Ut="#241512",tt="#d23a2c",_n="#2f74a8",ri="#e5a52c",mp=n=>{let e={};e.l=(i,s=8,r=Ut)=>{n.strokeStyle=r,n.lineWidth=s,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(...i[0]);for(let o=1;o<i.length-1;o++){let a=[(i[o][0]+i[o+1][0])/2,(i[o][1]+i[o+1][1])/2];o==i.length-2?n.quadraticCurveTo(...i[o],...i[o+1]):n.quadraticCurveTo(...i[o],...a)}i.length==2&&n.lineTo(...i[1]),n.stroke()},e.k=(i,s=8,r=Ut)=>{n.strokeStyle=r,n.lineWidth=s,n.lineCap=n.lineJoin="round",n.beginPath(),i.forEach((o,a)=>a?n.lineTo(...o):n.moveTo(...o)),n.stroke()},e.f=(i,s,r=6)=>{n.beginPath(),i.forEach((o,a)=>a?n.lineTo(...o):n.moveTo(...o)),n.closePath(),n.fillStyle=s,n.fill(),r&&(n.strokeStyle=Ut,n.lineWidth=r,n.lineJoin="round",n.stroke())},e.o=(i,s,r,o="#fff",a=7,l=r)=>{n.beginPath(),n.ellipse(i,s,r,l,0,0,7),n.fillStyle=o,n.fill(),a&&(n.strokeStyle=Ut,n.lineWidth=a,n.stroke())},e.gat=(i,s,r=24,o=0,a=0)=>{n.save(),n.translate(i,s),n.rotate(o),a&&(e.l([[-r*.8,2],[-r*1.6,r*.5],[-r*2.1,r*.2]],3.5,tt),e.l([[r*.8,2],[r*.4,r*.8],[-r*.3,r*1.1]],3.5,tt)),n.beginPath(),n.ellipse(0,0,r*1.78,r*.3,0,0,7),n.fillStyle="#2b2220",n.fill(),n.strokeStyle=Ut,n.lineWidth=5,n.stroke(),n.strokeStyle="#8d7f78",n.lineWidth=2,n.beginPath(),n.ellipse(0,1,r*1.4,r*.18,0,.3,2.8),n.stroke(),e.f([[-r*.56,-1],[-r*.44,-r*1.12],[r*.44,-r*1.12],[r*.56,-1]],"#2b2220",5),n.beginPath(),n.ellipse(0,-1,r*.56,r*.12,0,0,Math.PI),n.fillStyle="#2b2220",n.fill(),e.k([[-r*.28,-r*.78],[-r*.33,-r*.42]],3,"#8d7f78"),n.restore()},e.head=(i,s,r=1,o="o",a=24,l=1)=>{e.o(i,s,a),l&&(e.l([[i-a*1.02,s-a*.6],[i-a*1.2,s+a*.9],[i-1,s+a*1.42]],3,tt),e.l([[i+a*1.02,s-a*.6],[i+a*1.2,s+a*.9],[i+1,s+a*1.42]],3,tt),e.o(i,s+a*1.45,4,ri,2.5));let c=r*7;if(o=="x")for(let u of[-9,9])for(let d of[1,-1])e.k([[i+u+c-4,s-4*d-3],[i+u+c+4,s+4*d-3]],4);else if(o=="wide")for(let u of[-9,9])e.o(i+u+c,s-5,7,"#fff",3.5),e.o(i+u+c+r*2,s-5,2.4,Ut,0);else for(let u of[-8,8])e.o(i+u+c,s-4,3.4,Ut,0);o=="wide"||o=="shout"?e.o(i+c,s+11,o=="shout"?9:6,o=="shout"?tt:Ut,o=="shout"?4:0,o=="shout"?8:5):o=="smile"?e.l([[i+c-8,s+7],[i+c,s+14],[i+c+8,s+7]],4):o=="flat"?e.k([[i+c-7,s+10],[i+c+6,s+9]],4):e.l([[i+c-7,s+12],[i+c,s+7],[i+c+7,s+12]],4),l&&e.gat(i,s-a*.86,a,r*-.05)},e.puff=(i,s,r)=>{for(let[o,a,l]of[[0,0,1],[-.9,.25,.7],[.85,.3,.65],[-.1,-.55,.6]])e.o(i+o*r,s+a*r,r*l,"#fff",5);e.o(i,s+r*.15,r*.85,"#fff",0)},e.drop=(i,s,r=1)=>{n.beginPath(),n.moveTo(i,s-9*r),n.quadraticCurveTo(i+8*r,s+4*r,i,s+7*r),n.quadraticCurveTo(i-8*r,s+4*r,i,s-9*r),n.fillStyle=_n,n.fill(),n.strokeStyle=Ut,n.lineWidth=3,n.stroke()},e.man=(i,s,r=1,o="o",a=[-22,22],l=[22,22],c=20,u=1,d=[[-15,34],[15,34]])=>{let h=s+c+5,f=h+36;e.l([[i,h],[i,(h+f)/2],[i,f]]);for(let p of[a,l])p&&e.k([[i,h+9],[i+p[0]*.6,h+9+p[1]*.35],[i+p[0],h+9+p[1]]]);for(let p of d)e.k([[i,f],[i+p[0],f+p[1]]]);e.head(i,s,r,o,c,u)};let t={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};return e.die=(i,s,r,o,a=0,l="#fff")=>{n.save(),n.translate(i,s),n.rotate(a),n.beginPath(),n.roundRect(-r/2,-r/2,r,r,r*.2),n.fillStyle=l,n.fill(),n.strokeStyle=Ut,n.lineWidth=6,n.stroke();for(let[c,u]of t[o])e.o(c*r*.25,u*r*.25,r*(o==1?.15:.085),o==1?tt:Ut,0);n.restore()},e.txt=(i,s,r,o,a=Ut,l=0)=>{n.save(),n.translate(s,r),n.rotate(l),n.font=o*1.18+"px "+O1,n.textAlign="center",n.textBaseline="middle",n.lineWidth=7,n.lineJoin="round",n.strokeStyle=a=="#fff"?Ut:"#fff",n.strokeText(i,0,0),n.fillStyle=a,n.fillText(i,0,0),n.restore()},e.gob=(i,s,r,o=34)=>{e.f([[i-9,s-o+6],[i-2,s-o-30],[i+10,s-o+6]],ri,6),e.o(i,s,o,r,7),e.o(i-12,s-7,9,"#fff",4),e.o(i+13,s-7,9,"#fff",4),e.o(i-9,s-6,3.4,Ut,0),e.o(i+16,s-6,3.4,Ut,0),e.f([[i-18,s+8],[i+20,s+8],[i+12,s+22],[i-10,s+22]],Ut,3),e.f([[i-12,s+9],[i-4,s+9],[i-8,s+17]],"#fff",0),e.f([[i+6,s+9],[i+14,s+9],[i+10,s+17]],"#fff",0),e.k([[i-28,s-20],[i-6,s-15]],5),e.k([[i+28,s-20],[i+8,s-15]],5),e.gat(i-1,s-o-13,24,.12)},e.scroll=(i,s,r,o,a="#fff8e6")=>{e.f([[i-r/2,s-o/2],[i+r/2,s-o/2],[i+r/2,s+o/2],[i-r/2,s+o/2]],a,6);for(let l of[-1,1])e.k([[i-r/2-8,s+l*o/2],[i+r/2+8,s+l*o/2]],11,"#8a4a24")},e.flag=(i,s,r,o=1)=>{e.k([[i,s],[i,s+76]],6),e.f([[i,s],[i+o*44,s+10],[i,s+28]],r,5)},e.book=(i,s,r,o)=>{e.f([[i-r/2,s-r*.62],[i+r/2,s-r*.62],[i+r/2,s+r*.62],[i-r/2,s+r*.62]],o,7);for(let a of[-.4,-.13,.13,.4])e.k([[i+r/2,s+a*r*1.1],[i+r/2-9,s+a*r*1.1]],4,"#fff");e.f([[i-r*.36,s-r*.5],[i-r*.08,s-r*.5],[i-r*.08,s+r*.22],[i-r*.36,s+r*.22]],"#fff8e6",3)},e},I1=n=>e=>{e.gob(66,60,n?"#e0735f":"#6f9fd8"),e.l([[66,96],[66,112],[66,126]],9),e.k([[66,126],[50,164]],9),e.k([[66,126],[84,164]],9),e.k([[66,104],[96,98],[112,66]],9),e.f([[104,70],[118,74],[140,10],[112,2]],"#a66a35",7);for(let[t,i]of[[116,22],[128,34],[112,42]])e.o(t,i,3.5,Ut,0);e.f([[132,96],[158,88],[152,108],[162,120],[152,146],[128,146]],"#fff",6),e.f([[172,86],[198,92],[198,142],[170,148],[180,122],[168,108]],"#fff",6),e.k([[164,70],[160,84]],5,tt),e.k([[180,66],[178,78]],5,tt),e.txt(n?"홀":"짝",164,40,40,tt,.1)},D1=n=>e=>{e.man(44,46,1,"flat",[-20,24],[44,-12]),e.f([[92,20],[140,14],[146,112],[98,118]],"#f7d774",7),e.txt(n?"홀":"짝",119,46,38,tt,-.06),e.l([[108,72],[134,74],[112,86],[136,90],[118,102]],5,tt),e.die(172,134,38,n?5:6,.3),e.k([[154,112],[190,156]],8,tt),e.k([[192,114],[152,156]],8,tt)},N1=n=>e=>{let t=n?[[0,1.25]]:[[0,1]],i=t[0][1];e.f([[42,150],[34,96],[52,104],[58,44-10*i],[82,70],[100,14-12*i],[122,66],[146,40-10*i],[148,102],[168,92],[158,150]],ri,7),e.f([[66,150],[64,112],[80,118],[100,76],[120,116],[136,110],[134,150]],tt,0),e.man(100,62,1,"shout",[-34,-26],[34,-26]),e.txt(n?"+50":"+25",166,16,30,tt)},yw={삼십육계(n){n.k([[8,52],[40,52]],6),n.k([[2,78],[30,78]],6),n.k([[14,104],[36,104]],6),n.puff(40,142,17),n.puff(74,152,10),n.l([[124,66],[112,88],[98,106]]),n.k([[118,80],[142,92],[160,76]]),n.k([[118,80],[92,78],[76,94]]),n.k([[98,106],[130,116],[126,146],[142,148]]),n.k([[98,106],[84,130],[56,122],[50,132]]),n.head(134,42,1,"wide",26,0),n.l([[126,14],[132,7],[137,15]],5),n.gat(80,0,24,-.42,1),n.drop(98,38),n.drop(82,52,.8),n.k([[158,10],[166,0]],5,tt),n.k([[168,26],[180,20]],5,tt)},축지법(n){let e=(t,i,s)=>{n.f([[t,i],[t-s*50,i-40],[t-s*38,i-20],[t-s*54,i-14],[t-s*36,i-4],[t-s*44,i+8],[t-s*6,i+16]],"#fff",6)};n.l([[112,58],[108,80],[100,100]]),n.k([[109,74],[136,62],[154,42]]),n.k([[109,74],[84,70],[66,52]]),n.k([[100,100],[134,104],[146,126]]),n.k([[100,100],[88,122],[60,130]]),e(142,128,1),e(58,130,1),n.f([[132,122],[156,120],[176,134],[172,144],[138,144]],ri),n.f([[46,124],[68,122],[88,136],[84,146],[50,146]],ri),n.head(116,34,1,"smile",24),n.l([[14,164],[60,158],[100,166],[150,158],[190,164]],5,"#8b6a4a")},순풍(n){n.l([[6,40],[60,28],[84,44],[70,60],[54,48]],6,_n),n.l([[2,78],[54,70],[78,80]],6,_n),n.l([[8,112],[54,104],[74,122],[58,136],[46,122]],6,_n),n.f([[112,60],[62,58],[48,84],[72,82],[60,108],[106,86]],tt),n.l([[118,58],[112,84],[106,106]]),n.k([[115,72],[142,84],[166,72]]),n.k([[115,72],[132,96],[156,100]]),n.k([[106,106],[136,122],[164,116]]),n.k([[106,106],[98,132],[72,146]]),n.head(126,34,1,"smile",24)},함정(n){n.o(100,140,82,"#3a231d",7,22),n.k([[18,132],[4,112]],6),n.k([[182,132],[196,112]],6),n.k([[34,124],[26,104]],6),n.k([[166,124],[176,104]],6),n.f([[62,86],[138,86],[134,124],[66,124]],"#fff",7),n.o(100,58,52,"#fff",8,46),n.f([[72,94],[128,94],[124,120],[76,120]],"#fff",0),n.o(80,62,13,Ut,0,15),n.o(120,62,13,Ut,0,15),n.o(83,58,4,tt,0),n.o(117,58,4,tt,0),n.f([[100,78],[92,92],[108,92]],Ut,0);for(let e of[84,100,116])n.k([[e,104],[e,122]],5);n.l([[50,34],[40,90],[58,130]],3.5,tt),n.l([[150,34],[160,90],[142,130]],3.5,tt),n.gat(100,16,44,.06)},함성(n){n.l([[58,78],[60,102],[58,124]]),n.k([[59,92],[84,96],[92,70]]),n.k([[59,92],[36,84],[24,62],[34,48]]),n.k([[58,124],[42,146],[30,164]]),n.k([[58,124],[74,144],[88,162]]),n.head(62,50,1,"shout",27);for(let[e,t,i]of[[108,22,0],[122,8,0],[0,0,0]])e&&n.l([[e,t+22],[e+16,58],[e,94-t+12]],7,tt);n.l([[142,2],[166,56],[142,112]],7,tt),n.f([[172,30],[196,24],[186,46],[199,52],[176,84],[182,60],[168,56]],ri,5)},방패막이(n,e){n.l([[58,84],[64,106],[56,124]]),n.k([[62,98],[88,98],[104,92]]),n.k([[62,98],[82,116],[104,114]]),n.k([[56,124],[34,134],[30,160],[16,162]]),n.k([[56,124],[72,140],[66,162],[80,162]]),n.head(56,56,1,"o",25),n.f([[98,48],[128,38],[156,50],[154,108],[127,142],[100,110]],_n,8),n.o(127,84,19,tt,5),e.beginPath(),e.arc(127,84,16.5,0,Math.PI),e.fillStyle="#1d3f7c",e.fill(),n.o(118.8,84,8.2,tt,0),n.o(135.2,84,8.2,"#1d3f7c",0);for(let t of[52,84,116])n.k([[198,t-10],[162,t]],5),n.k([[172,t-10],[162,t],[174,t+8]],5);n.drop(24,34)},뒤바꾸기(n){for(let[e,t,i]of[[38,1,"wide"],[162,-1,"smile"]])n.l([[e,82],[e,104],[e,122]]),n.k([[e-24,84],[e,98],[e+24,84]]),n.k([[e-16,152],[e,122],[e+16,152]]),n.head(e,56,t,i,24);n.l([[66,8],[100,-26],[132,2]],8,tt),n.k([[134,-18],[135,6],[112,4]],8,tt),n.l([[138,136],[100,166],[66,142]],8,_n),n.k([[66,162],[62,138],[86,138]],8,_n)},"물귀신 작전"(n){n.l([[110,56],[108,76],[100,94]]),n.k([[109,70],[138,60],[152,38]]),n.k([[109,70],[84,56],[72,34]]),n.k([[100,94],[134,96],[144,74]]),n.k([[100,94],[88,116],[84,132]]),n.head(114,32,1,"wide",23),n.f([[0,136],[24,126],[48,138],[74,126],[100,138],[126,126],[152,138],[178,126],[200,136],[200,170],[0,170]],_n,6),n.k([[82,164],[84,136]],15,"#7fb77e");for(let e of[-13,-4,5,14])n.l([[84,138],[84+e,126],[84+e*.8,112]],6,"#7fb77e");n.o(136,150,11,"#e9fff0",4),n.o(158,152,11,"#e9fff0",4),n.o(134,149,3.5,Ut,0),n.o(156,151,3.5,Ut,0),n.drop(164,30),n.drop(56,24)},역마(n){n.f([[52,74],[128,70],[142,96],[128,112],[58,112],[42,96]],"#b98045",7),n.f([[128,74],[150,34],[178,44],[186,60],[164,66],[146,96]],"#b98045",7),n.o(164,50,3.5,Ut,0),n.k([[150,34],[152,22],[160,36]],6),n.l([[46,82],[20,86],[14,112]],8);for(let[e,t,i,s]of[[62,110,34,146],[74,112,60,150],[118,112,146,140],[126,110,164,150]])n.k([[e,t],[(e+i)/2+6,(t+s)/2-2],[i,s]]);n.k([[96,72],[94,40]]),n.k([[95,52],[124,60],[142,66]]),n.k([[95,52],[72,58],[70,40]]),n.head(94,16,1,"smile",20),n.k([[4,60],[24,60]],6),n.k([[0,136],[20,136]],6)},"천리 짚신"(n){n.man(62,34,1,"smile",[-22,-22],[26,-24],20,1,[[-26,30],[32,20]]);for(let[e,t,i]of[[128,96,-.2],[138,138,.05]]){n.l([[e-34,t+6],[e-38,t-10],[e,t-14],[e+40,t-8],[e+42,t+10],[e,t+14],[e-34,t+8]],15,"#d9a94e");for(let s of[-18,0,18])n.k([[e+s,t-9],[e+s+6,t+9]],4,"#8a5a24");n.l([[e-20,t-10],[e+6,t-26],[e+26,t-8]],5,"#8a5a24")}n.txt("+1",172,44,44,tt,.1),n.l([[6,162],[60,156],[100,164]],5,"#8b6a4a")},길눈(n){n.k([[100,168],[100,104]],8,"#8b6a4a"),n.f([[106,40],[172,32],[190,48],[172,64],[106,60]],ri,6),n.f([[94,72],[34,66],[16,82],[34,98],[94,94]],_n,6),n.k([[100,28],[100,168]],9,"#8a4a24"),n.txt("?",60,82,24,"#fff"),n.txt("!",146,48,26,tt),n.man(150,98,-1,"smile",[-26,-6],[18,20],19,1,[[-14,30],[14,30]]),n.man(48,122,1,"wide",null,null,14,1,[])},"화친 서찰"(n){n.man(36,48,1,"smile",[-16,24],[34,4]),n.man(164,48,-1,"smile",[-34,4],[16,24]),n.f([[72,72],[128,72],[128,110],[72,110]],"#fff8e6",6),n.k([[72,72],[100,94],[128,72]],5),n.o(100,96,9,tt,4),n.f([[84,30],[100,14],[116,30],[100,48]],tt,0),n.o(91,22,11,tt,0),n.o(109,22,11,tt,0)},"기세 북돋움":N1(0),"큰 기세":N1(1),헛소문(n){n.man(40,56,1,"o",[-14,24],[26,-14],20),n.man(150,58,-1,"wide",[-14,24],[24,-34],20),n.o(98,16,42,"#fff",6,26),n.f([[70,34],[58,50],[86,40]],"#fff",5),n.k([[70,33],[84,38]],8,"#fff"),n.txt("뒷담",98,17,30,Ut),n.txt("-25",176,18,24,_n,.1),n.k([[76,74],[90,70]],5),n.k([[78,84],[94,86]],5)},진흙탕(n){n.man(92,40,1,"x",[-40,-14],[42,-22],22,1,[]),n.f([[8,122],[40,108],[84,112],[130,106],[176,112],[194,130],[182,158],[120,166],[54,164],[14,152]],"#7a5230",7),n.k([[78,118],[74,100]],8,"#7a5230"),n.k([[108,116],[112,98]],8,"#7a5230"),n.o(44,136,9,"#94683f",4),n.o(150,140,12,"#94683f",4),n.o(24,90,6,"#7a5230",3),n.o(166,86,7,"#7a5230",3),n.txt("-2",168,40,36,_n)},흉년(n){n.o(160,28,24,ri,6);for(let e=0;e<8;e++){let t=e*.785;n.k([[160+Math.cos(t)*31,28+Math.sin(t)*31],[160+Math.cos(t)*41,28+Math.sin(t)*41]],5,ri)}n.man(58,52,1,"x",[-18,30],[20,30],20,1,[[-24,30],[26,30]]),n.o(116,134,24,"#fff",6,10),n.f([[92,134],[140,134],[128,158],[104,158]],"#fff",6),n.txt("텅",116,118,18,Ut);for(let e of[160,182])n.l([[e,160],[e+3,136],[e-6,116]],5,"#a98b45"),n.l([[e-6,116],[e-16,114],[e-18,124]],5,"#a98b45");n.l([[4,164],[100,166],[198,164]],5,"#8b6a4a")},"외적 침입"(n){for(let[e,t,i]of[[142,26,tt],[166,44,"#4b2f4f"],[112,44,"#4b2f4f"]])n.flag(e,t-22,i);n.f([[100,162],[104,100],[128,84],[148,96],[170,84],[194,100],[198,162]],"#4a4248",7);for(let e of[122,150,178])n.o(e,112,15,"#6b6068",5),n.f([[e-15,108],[e,88],[e+15,108]],"#322b30",5),n.k([[e-7,113],[e-2,116]],4,tt),n.k([[e+7,113],[e+2,116]],4,tt);n.man(40,60,1,"wide",[-26,-20],[-14,-26],20,1,[[-24,28],[8,34]]),n.drop(70,44)},"도깨비 장난"(n){n.f([[20,132],[60,112],[140,112],[180,132],[140,154],[60,154]],"#5b3a68",7),n.txt("꽝",100,133,34,"#fff"),n.gob(100,54,"#8dbb6a",32),n.k([[72,72],[44,92],[52,112]],8),n.k([[128,72],[158,90],[150,110]],8),n.f([[178,30],[184,44],[198,46],[187,56],[191,70],[178,62],[165,70],[169,56],[158,46],[172,44]],ri,5)},소매치기(n){n.man(148,46,1,"smile",[-14,26],[24,16],20),n.f([[126,84],[146,84],[146,106],[126,106]],"#8a4a24",5),n.k([[58,80],[84,82],[120,94]],8),n.l([[60,72],[50,92],[44,112]]),n.k([[44,112],[68,126],[62,156]]),n.k([[44,112],[26,132],[8,138]]),n.head(66,52,1,"smile",20),n.k([[52,46],[90,46]],11),n.o(66,46,3,"#fff",0),n.o(80,46,3,"#fff",0),n.f([[104,58],[128,52],[136,84],[112,90]],tt,5),n.k([[113,66],[126,78]],4,ri),n.k([[126,64],[114,80]],4,ri)},새옹지마(n){n.o(100,84,70,"#eef4e6",7,68),n.l([[56,30],[22,84],[56,138]],8,_n),n.k([[36,130],[58,140],[62,116]],8,_n),n.l([[144,138],[178,84],[144,30]],8,tt),n.k([[164,38],[142,28],[138,52]],8,tt),n.head(100,46,1,"smile",20),n.l([[100,72],[100,82],[100,88]]),n.k([[84,130],[116,130]],5),n.head(100,112,-1,"x",17,0)},"병법 베끼기"(n){n.man(38,48,1,"smile",[-14,26],[40,20],20),n.k([[74,108],[90,84]],7,"#8a4a24"),n.f([[70,116],[80,104],[72,102]],Ut,2),n.scroll(116,112,56,64),n.die(116,98,22,3),n.die(116,126,22,5),n.man(174,46,1,"flat",[-14,20],[14,22],18),n.die(172,136,30,6,.1),n.l([[92,28],[116,10],[140,26]],6,tt),n.k([[98,12],[90,30],[108,32]],6,tt)},병법서(n){n.man(58,52,1,"smile",[-6,20],[34,12],22),n.book(136,92,64,_n),n.o(100,-2,17,"#ffe27a",6),n.k([[93,20],[107,20]],6);for(let[e,t]of[[74,-8],[128,-8],[82,-24],[118,-24]])n.k([[e,t],[e+(100-e)*.2,t+4]],5,ri);n.txt("+1",176,30,38,tt,.1)},"홀수 부적":D1(1),"짝수 부적":D1(0),"홀수 도깨비":I1(1),"짝수 도깨비":I1(0),구원병(n){n.flag(22,20,tt);for(let[e,t]of[[62,64],[142,64]])n.man(e,t,1,"o",[-14,22],[18,-14],16);for(let e of[80,160])n.k([[e,30],[e,140]],5,"#8a4a24");n.f([[74,30],[80,12],[86,30]],"#d9dde2",4),n.f([[154,30],[160,12],[166,30]],"#d9dde2",4),n.man(102,56,1,"shout",[-20,18],[32,-40],22),n.txt("돌격!",164,2,28,tt,.1)},"모 아니면 도"(n){n.man(40,56,1,"shout",[-22,-28],[24,-34],20);for(let[e,t,i,s]of[[96,30,-.7,1],[130,16,-.1,1],[164,36,.5,1],[142,66,1.1,0]]){let r=Math.cos(i)*27,o=Math.sin(i)*27;n.k([[e-r,t-o],[e+r,t+o]],21),n.k([[e-r,t-o],[e+r,t+o]],12,s?"#f0d6a0":"#a66a35"),s&&n.k([[e-6,t-4],[e+6,t+4]],4)}n.txt("모!",112,120,46,tt,-.1),n.txt("도…",170,134,30,_n,.1)},"한 번 더"(n){n.man(46,48,1,"shout",[-22,20],[36,-20],20),n.die(126,96,56,6,.18),n.l([[86,60],[122,30],[168,60]],8,tt),n.k([[172,34],[170,64],[142,60]],8,tt),n.die(182,142,26,1,-.2,"#e8ddcc")},"다시 한 판"(n){n.man(46,80,1,"x",[-20,-26],[26,-26],20,1,[[-26,16],[30,10]]),n.flag(98,20,"#fff",1),n.man(156,50,-1,"flat",[-20,26],[20,-24],20),n.txt("무효!",80,8,36,tt,-.08),n.l([[120,146],[146,166],[178,146]],7,_n),n.k([[126,164],[118,144],[138,142]],7,_n)}},U1={삼십육계:"전투를 한 번 피해요",축지법:"1~10칸 랜덤 이동",역마:"4칸 앞이나 뒤로","천리 짚신":"2턴 동안 이동 +1",길눈:"지나가며 꺾어요","화친 서찰":"삼십육계 1장 얻기","기세 북돋움":"기세 +25%","큰 기세":"기세 +50%",헛소문:"상대들 기세 -25%",진흙탕:"상대 이동 -2칸",흉년:"모두 주사위 -1개","외적 침입":"길에 외적을 세워요","도깨비 장난":"밟은 칸을 꽝으로",소매치기:"상대 카드 1장 뺏기",새옹지마:"앞사람과 자리 바꿈","병법 베끼기":"상대 주사위 절반 추가",병법서:"끝까지 지혜 +1","홀수 부적":"홀수면 1개 지워요","짝수 부적":"짝수면 1개 지워요","홀수 도깨비":"상대 합이 홀수면 절반","짝수 도깨비":"상대 합이 짝수면 절반",구원병:"꼴찌일수록 +1~3","모 아니면 도":"짝수 1.5배, 홀수 절반","한 번 더":"낮은 눈 다시 굴려요","다시 한 판":"지면 다시 싸워요",순풍:"다음 이동이 커져요",함정:"밟으면 뒤로 가요",함성:"전투 주사위 +1개",방패막이:"밀리는 칸이 절반",뒤바꾸기:"두 점수를 맞바꿔요","물귀신 작전":"지면 같이 밀려요"},F1={이동:["축지법","역마","천리 짚신","순풍","길눈","화친 서찰","새옹지마"],방해:["함정","진흙탕","헛소문","흉년","외적 침입","도깨비 장난","소매치기"],전투:["삼십육계","함성","병법 베끼기","병법서","홀수 부적","짝수 부적","홀수 도깨비","짝수 도깨비","모 아니면 도","한 번 더","방패막이","구원병"],결과:["뒤바꾸기","물귀신 작전","다시 한 판"],기세:["기세 북돋움","큰 기세"]},xw={이동:"#2c6fa3",방해:"#57355c",전투:"#c5322a",결과:"#2f7d5b",기세:"#d08a1e"},B1={};for(let n in F1)for(let e of F1[n])B1[e]=xw[n];function gp(n,e,t){let i=e*1.4,s=e/250;n.save(),n.fillStyle=B1[t],n.beginPath(),n.roundRect(0,0,e,i,e*.06),n.fill(),n.clip(),n.scale(s,s),n.strokeStyle="#ffcf5c",n.lineWidth=7,n.strokeRect(9,9,232,332),n.fillStyle="#fbf1da",n.beginPath(),n.moveTo(22,24),n.lineTo(228,21),n.lineTo(229,222),n.lineTo(23,224),n.closePath(),n.fill(),n.save(),n.clip(),n.translate(40,74),n.scale(.85,.86),yw[t](mp(n),n),n.restore(),n.textAlign="center",n.fillStyle="#fff3d2",n.font=`${t.length>5?44:54}px ${O1}`,n.fillText(t,125,274),n.font=`${mw}${U1[t].length>11?19:21}px ${gw}`,n.fillText(U1[t],125,314),n.restore()}function yp(n,e){let t=e*1.4,i=e/250;n.save();let s=n.createLinearGradient(0,0,e,t);s.addColorStop(0,"#5e1512"),s.addColorStop(.5,"#8a241c"),s.addColorStop(1,"#430d0b"),n.fillStyle=s,n.beginPath(),n.roundRect(0,0,e,t,e*.06),n.fill(),n.clip(),n.scale(i,i),n.strokeStyle="#e0a83c66",n.lineWidth=3;for(let r=28;r<340;r+=42)for(let o=28;o<240;o+=42)n.strokeRect(o,r,26,26),n.beginPath(),n.moveTo(o+13,r),n.lineTo(o+13,r+26),n.moveTo(o,r+13),n.lineTo(o+26,r+13),n.stroke();n.strokeStyle="#ffcf5c",n.lineWidth=7,n.strokeRect(9,9,232,332),n.lineWidth=3,n.strokeRect(19,19,212,312),xp(n,125,175,52),n.restore()}function xp(n,e,t,i){n.save(),n.translate(e,t),n.rotate(-.5),n.beginPath(),n.arc(0,0,i*1.16,0,7),n.fillStyle="#ffcf5c",n.fill();let s=(r,o)=>{n.beginPath(),n.arc(0,0,i,r,r+Math.PI),n.fillStyle=o,n.fill()};s(Math.PI,"#d23a2c"),s(0,"#2f63a8"),n.beginPath(),n.arc(-i/2,0,i/2,0,7),n.fillStyle="#d23a2c",n.fill(),n.beginPath(),n.arc(i/2,0,i/2,0,7),n.fillStyle="#2f63a8",n.fill(),n.restore()}function ki(n,e){let t=document.createElement("canvas"),i=Math.min(3,devicePixelRatio||1);t.width=Math.round(e*i),t.height=Math.round(e*1.4*i),t.style.width=`${e}px`,t.style.height=`${e*1.4}px`;let s=t.getContext("2d");return n?gp(s,t.width,n):yp(s,t.width),t}var yl=new C;function fi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yl.copy(e),yl[i]=0,yl.normalize();let c=.5*o/(o+a),u=1-yl.angleTo(n)/l;return Math.sign(yl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ph=class n extends Gn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new C,m=.5/o;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=fi(x,c,"z","y",r,i),f[v+1]=1-fi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[v+0]=1-fi(x,c,"z","y",r,i),f[v+1]=1-fi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[v+0]=1-fi(x,c,"x","z",r,e),f[v+1]=fi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),f[v+0]=1-fi(x,c,"x","z",r,e),f[v+1]=1-fi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),f[v+0]=1-fi(x,c,"x","y",r,e),f[v+1]=1-fi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[v+0]=fi(x,c,"x","y",r,e),f[v+1]=1-fi(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var H1={"0":"M33 313Q33 390 42 450Q52 511 81 553Q110 595 162 618Q215 640 301 640Q388 640 440 618Q493 595 522 553Q550 511 559 450Q568 389 568 312Q568 236 558 175Q549 114 520 72Q492 30 440 8Q387 -15 301 -15Q215 -15 162 8Q110 30 81 72Q52 115 42 176Q33 237 33 313M239 426L239 146L281 146Q326 146 344 156Q362 165 362 199L362 479L315 479Q271 479 255 470Q239 461 239 426","1":"M566 160L454 160L454 625L296 625L66 573L66 413L244 425L244 160L66 160L66 0L566 0","2":"M75 453L49 602Q177 640 300 640Q358 640 406 634Q453 627 487 606Q521 586 540 547Q558 508 558 442Q558 393 546 358Q534 324 502 296Q470 268 413 243Q356 218 266 188L266 160L548 160L548 0L35 0L35 125Q35 153 38 176Q42 200 52 221Q61 242 78 262Q94 281 119 302Q133 314 152 325Q170 336 192 346Q213 357 236 367Q258 377 278 386Q298 395 314 402Q330 410 343 416L343 470Q320 472 300 474Q279 475 260 475Q166 475 75 453","3":"M177 385L349 405L349 470Q334 472 310 474Q286 475 252 475Q186 475 85 454L59 602Q182 640 295 640Q341 640 386 637Q432 634 468 618Q504 603 526 571Q548 539 548 481Q548 381 465 337L465 332Q564 292 564 183Q564 113 538 74Q513 34 471 14Q429 -6 376 -10Q323 -15 269 -15Q160 -15 47 11L75 176Q172 153 236 153Q303 153 349 159L349 223L177 240","4":"M524 0L524 100L589 100L589 272L524 272L524 625L170 625L16 225L16 100L324 100L324 0M324 475L324 272L225 272L314 475","5":"M42 11L70 176Q167 153 237 153Q308 153 354 159L354 209L279 217Q217 223 176 233Q135 243 110 260Q86 276 76 302Q66 327 66 365Q66 370 68 435Q71 500 76 625L531 625L516 453L279 467L279 416L338 409Q404 401 448 385Q492 369 519 344Q546 320 558 286Q569 253 569 209Q569 146 552 103Q535 60 512 37Q492 19 464 8Q436 -2 404 -8Q373 -13 341 -14Q309 -15 283 -15Q155 -15 42 11","6":"M565 200Q565 133 546 92Q526 50 491 26Q456 2 407 -6Q358 -15 300 -15Q225 -15 174 4Q123 23 92 63Q61 103 48 165Q35 227 35 312Q35 399 50 461Q65 523 101 563Q137 603 198 622Q258 640 349 640Q368 640 395 638Q422 635 450 632Q477 628 502 624Q527 619 542 614L512 461Q471 468 433 472Q395 475 358 475Q285 475 250 466L250 415L300 415Q358 415 407 406Q456 398 491 374Q526 350 546 308Q565 267 565 200M350 178L350 257L309 257Q276 257 263 250Q250 242 250 215L250 136L291 136Q324 136 337 144Q350 151 350 178","7":"M554 625L59 625L74 448L314 451L135 0L361 0L554 500","8":"M180 625Q233 640 300 640Q346 640 390 632Q433 623 468 602Q502 581 523 546Q544 512 544 459Q544 364 477 315L477 308Q515 290 540 252Q565 214 565 171Q565 -15 300 -15Q35 -15 35 171Q35 214 60 252Q85 290 123 308L123 315Q56 361 56 459Q56 525 92 567Q128 609 180 625M350 178L350 201L281 234Q268 240 261 240Q250 240 250 223L250 136L291 136Q324 136 337 144Q350 151 350 178M250 442L250 423L315 389Q322 385 330 385Q350 385 350 403L350 484L309 484Q276 484 263 476Q250 469 250 442","9":"M349 159L349 217L299 218Q219 220 168 233Q116 246 86 272Q57 298 46 336Q34 374 34 425Q34 492 54 534Q73 576 108 600Q143 623 192 632Q241 640 299 640Q374 640 425 621Q476 602 507 562Q538 522 551 460Q564 399 564 313Q564 227 550 165Q537 103 507 63Q477 23 428 4Q379 -15 307 -15Q166 -15 53 11L81 176Q178 153 239 153Q303 153 349 159M249 447L249 376L290 376Q323 376 336 384Q349 391 349 418L349 489L308 489Q275 489 262 482Q249 474 249 447",전:"M567 265L567 452L501 452L501 602L567 602L567 760L754 760L754 265M269 413Q229 373 178 352Q126 330 70 330L40 480Q91 480 126 508Q160 537 171 602L55 602L55 752L481 752L481 602L366 602Q377 537 412 508Q446 480 497 480L467 330Q411 330 360 352Q308 373 269 413M263 150L755 150L755 0L75 0L75 285L263 285",투:"M760 414L760 282L80 282L80 750L760 750L760 618L268 618L268 582L750 582L750 450L268 450L268 414M780 246L780 104L514 104L514 0L326 0L326 104L60 104L60 246",대:"M622 760L800 760L800 0L622 0L622 310L591 310L591 10L413 10L413 760L591 760L591 460L622 460M247 600L247 190L377 190L377 40L60 40L60 750L358 750L358 600",승:"M420 575Q365 529 282 504Q200 479 100 479L70 599Q142 599 198 619Q255 639 288 676Q322 712 326 759L514 759Q518 712 552 676Q585 639 642 619Q698 599 770 599L740 479Q640 479 558 504Q475 529 420 575M60 449L779 449L779 319L60 319M603 288Q672 288 716 249Q760 210 760 144Q760 78 716 39Q672 0 603 0L237 0Q168 0 124 39Q80 78 80 144Q80 210 124 249Q168 288 237 288M553 125Q561 125 566 130Q572 136 572 144Q572 152 566 158Q561 163 553 163L287 163Q279 163 274 158Q268 152 268 144Q268 136 274 130Q279 125 287 125",리:"M760 760L572 760L572 0L760 0M485 750L60 750L60 600L298 600L298 470L60 470L60 30L505 30L505 180L248 180L248 320L485 320",패:"M632 760L800 760L800 0L632 0L632 311L602 311L602 10L435 10L435 760L602 760L602 461L632 461M60 603L60 754L405 754L405 603M390 573L379 181L405 181L405 30L60 30L60 181L86 181L75 573L216 573L220 181L245 181L249 573",배:"M800 770L632 770L632 460L602 460L602 760L434 760L434 10L602 10L602 310L632 310L632 0L800 0M394 30L394 750L247 750L247 525L207 525L207 750L60 750L60 30M247 385L247 170L207 170L207 385",연:"M762 760L762 236L574 236L574 342L489 342L489 390Q441 280 285 280Q174 280 117 337Q60 394 60 505L60 535Q60 646 117 703Q174 760 285 760Q441 760 489 650L489 685L574 685L574 760M320 575Q320 610 285 610Q250 610 250 575L250 465Q250 430 285 430Q320 430 320 465M574 485L574 542L510 542L510 535L510 505L510 485M268 256L268 151L762 151L762 1L80 0L80 256","!":"M65 400L60 750L248 750L243 400L233 228L75 228M154 178Q194 178 220 152Q247 126 247 84Q247 42 220 16Q194 -10 154 -10Q114 -10 87 17Q60 44 60 84Q60 126 87 152Q114 178 154 178"};var vp=H1,z1=new Map,_p=n=>[...n.matchAll(/([MLQC])([^MLQC]+)/g)].map(e=>[e[1],e[2].trim().split(" ").map(Number)]);function G1(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s/1e3,-s/1e3);let r=_w(e);n.translate(-(r[0]+r[2])/2,-(r[1]+r[3])/2),n.beginPath();for(let[o,a]of _p(vp[e]))o==="M"?n.moveTo(a[0],a[1]):o==="L"?n.lineTo(a[0],a[1]):o==="Q"?n.quadraticCurveTo(a[0],a[1],a[2],a[3]):n.bezierCurveTo(a[0],a[1],a[2],a[3],a[4],a[5]);n.fill("evenodd"),n.restore()}function _w(n){let e=[1e9,1e9,-1e9,-1e9];for(let[,t]of _p(vp[n]))for(let i=0;i<t.length;i+=2)e[0]=Math.min(e[0],t[i]),e[2]=Math.max(e[2],t[i]),e[1]=Math.min(e[1],t[i+1]),e[3]=Math.max(e[3],t[i+1]);return e}function bw(n){let e=Bi,t=n.subPaths.map(r=>{let o=[];for(let a of r.getPoints(6))(!o.length||o[o.length-1].distanceTo(a)>.002)&&o.push(a);return o.length>1&&o[0].distanceTo(o[o.length-1])<.002&&o.pop(),o}).filter(r=>r.length>2).sort((r,o)=>Math.abs(e.area(o))-Math.abs(e.area(r))),i=(r,o)=>{let a=!1;for(let l=0,c=o.length-1;l<o.length;c=l++)o[l].y>r.y!=o[c].y>r.y&&r.x<(o[c].x-o[l].x)*(r.y-o[l].y)/(o[c].y-o[l].y)+o[l].x&&(a=!a);return a},s=[];for(let r of t){let o=s.find(a=>i(r[0],a.pts));o?(e.area(r)>0&&r.reverse(),o.s.holes.push(new ds(r))):(e.area(r)<0&&r.reverse(),s.push({pts:[...r],s:new ur(r)}))}return s.map(r=>r.s)}function Io(n){let e=z1.get(n);if(e)return e;let t=new Ba,i=1/1e3;for(let[a,l]of _p(vp[n])){let c=l.map(u=>u*i);a==="M"?t.moveTo(c[0],c[1]):a==="L"?t.lineTo(c[0],c[1]):a==="Q"?t.quadraticCurveTo(c[0],c[1],c[2],c[3]):t.bezierCurveTo(c[0],c[1],c[2],c[3],c[4],c[5])}let s=new ka(bw(t),{depth:.16,curveSegments:6,bevelEnabled:!0,bevelThickness:.045,bevelSize:.018,bevelSegments:3});s.computeBoundingBox();let r=s.boundingBox;s.translate(-(r.min.x+r.max.x)/2,-(r.min.y+r.max.y)/2,-.1);let o={g:s,w:r.max.x-r.min.x};return z1.set(n,o),o}function mh(n,e,t,i=.06){let s=new Bt,r=[...n].map(l=>Io(l).w),o=r.reduce((l,c)=>l+c,0)+i*(r.length-1),a=0;return[...n].forEach((l,c)=>{let u=new qe(Io(l).g,t);u.position.x=a+r[c]/2-o/2,a+=r[c]+i,u.castShadow=!0,s.add(u)}),s.scale.setScalar(e),s}var W1=new C(0,1,0),V1={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},bp=new Map,Sp=[[3,new C(1,0,0)],[4,new C(-1,0,0)],[1,new C(0,1,0)],[6,new C(0,-1,0)],[2,new C(0,0,1)],[5,new C(0,0,-1)]];function Mw(n){return bp.has(n)||bp.set(n,Sp.map(([e])=>new Nn({roughness:.24,metalness:.02,bumpScale:2.2,bumpMap:xt(128,128,t=>{t.fillStyle="#fff",t.fillRect(0,0,128,128);for(let[i,s]of V1[e]){let r=e===1?21:14.5,o=64+i*30,a=64+s*30,l=t.createRadialGradient(o,a,r*.2,o,a,r);l.addColorStop(0,"#000"),l.addColorStop(.7,"#333"),l.addColorStop(1,"#fff"),t.fillStyle=l,t.beginPath(),t.arc(o,a,r,0,7),t.fill()}}),map:xt(128,128,t=>{t.fillStyle=n,t.fillRect(0,0,128,128);let i=t.createLinearGradient(0,0,128,128);i.addColorStop(0,"#fffaf0"),i.addColorStop(1,"#ecdcc0"),t.fillStyle=i,t.beginPath(),t.roundRect(7,7,114,114,20),t.fill();for(let[s,r]of V1[e]){let o=e===1?19:12.5,a=64+s*30,l=64+r*30,c=e===1||e===4,u=t.createRadialGradient(a-o*.3,l-o*.4,1,a,l,o);u.addColorStop(0,c?"#7e0f12":"#0a0a0c"),u.addColorStop(1,c?"#d0302a":"#33303a"),t.fillStyle=u,t.beginPath(),t.arc(a,l,o,0,7),t.fill()}})}))),bp.get(n)}var Sw=new ph(1,1,1,4,.15),gh=(()=>{let t=[0,1,2].map(d=>{let h=Math.PI/2+d*Math.PI*2/3;return[Math.cos(h)*.62,Math.sin(h)*.62]}),i=[],s=[],r=[],o=new xn,a={},l=0,c=(d,h,f,p)=>{for(let m of d.length===4?[0,1,2,0,2,3]:[0,1,2])i.push(...d[m]),s.push(...h[m]),r.push(f.x,f.y,f.z);let x=d.length===4?6:3;o.addGroup(l,x,p),l+=x},u=new C(0,0,-1);for(let[d,h]of[[1,1],[-1,2]])c((d>0?t:[t[0],t[2],t[1]]).map(f=>[f[0],f[1],d*.5]),(d>0?t:[t[0],t[2],t[1]]).map(f=>[.5+d*f[0]/1.5,.44+f[1]/1.5]),new C(0,0,d),h-1),a[h]=new en().setFromAxisAngle(new C(0,1,0),d>0?0:Math.PI);for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3],p=new C(h[0]+f[0],h[1]+f[1],0).normalize();c([[h[0],h[1],.5],[h[0],h[1],-.5],[f[0],f[1],-.5],[f[0],f[1],.5]],[[0,0],[1,0],[1,1],[0,1]],p,2+d),a[3+d]=new en().setFromRotationMatrix(new _t().makeBasis(u,p.clone().cross(u),p)).invert()}return o.setAttribute("position",new Mt(i,3)),o.setAttribute("uv",new Mt(s,2)),o.setAttribute("normal",new Mt(r,3)),{geo:o,face:a}})(),Mp=new Map;function ww(n,e){let t=`${n}${e}`;if(Mp.has(t))return Mp.get(t);let i=r=>xt(160,160,o=>{o.fillStyle=r?"#000":e?"#0f3f3a":"#26262c",o.fillRect(0,0,160,160),!r&&n>2&&(o.strokeStyle=e?"#e8b64a":"#55555c",o.lineWidth=8,o.strokeRect(5,5,150,150)),o.fillStyle=e?r?"#a87220":"#ffe08a":r?"#000":"#5a5a64",G1(o,String(n),80,n>2?80:90,n>2?150:92)}),s=new Nn({roughness:.75,metalness:0,envMapIntensity:.3,map:i(!1),emissiveMap:i(!0),emissive:e?"#ffffff":"#000000",side:Jt});return Mp.set(t,s),s}function wp(n=1,e=5){let t=new qe(gh.geo,[1,2,3,4,5].map(i=>ww(i,i>=n&&i<=e)));return t.castShadow=t.receiveShadow=!0,t}function Ep(n="#b98a3e"){let e=new qe(Sw,Mw(n));return e.castShadow=e.receiveShadow=!0,e}var Tp=n=>new en().setFromUnitVectors(Sp.find(([e])=>e===n)[1],new C(0,0,1));function $1(n,e,t,i="#b98a3e"){let s=e===5?wp():Ep(i);s.scale.setScalar(t);let r=e===5?gh.face[n].clone().premultiply(new en().setFromAxisAngle(new C(1,0,0),n>2?-Math.PI/6:-Math.PI/2)):new en().setFromUnitVectors(Sp.find(([o])=>o===n)[1],W1);return{mesh:s,final:r,size:t}}async function X1(n,e,t,i,s={}){let r=new C(Math.random()-.3,.25,Math.random()-.5).normalize(),o=(s.turns??4)*Math.PI*2,a=s.height??2.4,l=new en().setFromAxisAngle(W1,s.yaw??(Math.random()-.5)*.9).multiply(n.final);s.tilt&&l.premultiply(s.tilt);let c=new en,u=[0,.42,.68,.86,1],d=1,h=dh()/_e.scale/i;await pe(i,f=>{let p=1-(1-f)**1.7;n.mesh.position.lerpVectors(e,t,p);let x=0;for(;x<3&&f>u[x+1];)x++;let m=Math.min(1,(f-u[x])/(u[x+1]-u[x])),g=a*[1,.38,.14,.04][x];for(n.mesh.position.y=t.y+(x===0?(e.y-t.y)*(1-m)+4*g*m*(1-m)*.6:4*g*m*(1-m));d<5&&f+h>=u[d];)(d++<4?s.onBounce:s.onStop)?.();c.setFromAxisAngle(r,o*(1-Ve.out(f))),n.mesh.quaternion.copy(c).multiply(l)})}var Ap={C21:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",C14:"사람마다 쉽게 익혀 날마다 쓰기에 편하게 하고자 할 따름이다",C10:"망설이지 마라, 이 길이 옳다",C07:"이 땅은 한 치도 내주지 않는다",C05:"물러설 곳은 없다, 나아가라!",C03:"저마다 힘써 싸워 이겨 나라의 은혜에 보답하라",C18:"성은 무너지지 않는다",C26:"만족할 줄 알거든 그만두기를 바라노라",C20:"서두르지 마라, 때가 왔다",C19:"한 사람도 물러서지 마라!",C25:"이 바닷길은 내가 지킨다",C17:"우리나라는 곧 고구려의 옛 터전을 이은 나라다",C11:"불을 당겨라!",C13:"양쪽 말을 다 들어 보았소",C09:"붓 끝에도 힘이 있습니다",C23:"쌓아 둔 것은 나누어야 빛납니다",C31:"저들은 한 달을 넘기지 못하고 굶주리고 지쳐 돌아갈 것이다",C30:"배를 앞으로! 뒤를 맡기겠소",C29:"다시 들어가면 반드시 이룰 것이다",C01:"벗과 함께라면 두렵지 않다",C08:"배운 것을 보여 드리겠습니다",C22:"적의 움직임이 보입니다",C15:"가야의 쇠는 단단하다"},Rp={C21:"『난중일기』 1597년 9월 15일",C14:"『훈민정음』 어제 서문",C03:"『삼국사기』 권47 계백",C29:"『삼국사기』 권47 관창",C26:"『삼국사기』 권44 을지문덕, 우중문에게 준 시",C31:"『삼국사기』 권45 명림답부",C17:"『고려사』 서희 열전"},yh=(n,e=Ap[n]??"함께 갑시다",t=Rp[n])=>t?`“${e}”<small>${t}</small>`:`${e}<small>게임 속 대사</small>`;var Lr="#241512",q1="#d23a2c";function Ew(n){let e=(s,r=8,o=Lr,a=!1)=>{if(n.strokeStyle=o,n.lineWidth=r,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(s[0][0],s[0][1]),a&&s.length===3)n.quadraticCurveTo(s[1][0],s[1][1],s[2][0],s[2][1]);else for(let l of s.slice(1))n.lineTo(l[0],l[1]);n.stroke()},t=(s,r,o,a="#fff",l=7)=>{n.beginPath(),n.arc(s,r,o,0,7),n.fillStyle=a,n.fill(),l&&(n.strokeStyle=Lr,n.lineWidth=l,n.stroke())},i=(s,r,o)=>{for(let[a,l,c]of[[0,0,1],[-.9,.25,.7],[.85,.3,.65],[-.1,-.55,.6]])t(s+a*o,r+l*o,o*c,"#fff",5);t(s,r+o*.15,o*.85,"#fff",0)};e([[8,52],[40,52]],6),e([[2,78],[30,78]],6),e([[14,104],[36,104]],6),i(40,142,17),i(74,152,10),e([[124,66],[112,88],[98,106]],8,Lr,!0),e([[118,80],[142,92],[160,76]]),e([[118,80],[92,78],[76,94]]),e([[98,106],[130,116],[126,146],[142,148]]),e([[98,106],[84,130],[56,122],[50,132]]),t(134,42,26);for(let s of[-8,8])t(143+s,38,3.4,Lr,0);e([[134,54],[142,57],[150,53]],4,Lr,!0),e([[126,14],[132,7],[137,15]],5,Lr,!0),n.save(),n.translate(80,0),n.rotate(-.42),e([[-19,2],[-38,12],[-50,5]],3.5,q1,!0),e([[19,2],[10,19],[-7,26]],3.5,q1,!0),n.beginPath(),n.ellipse(0,0,43,7,0,0,7),n.fillStyle="#2b2220",n.fill(),n.strokeStyle=Lr,n.lineWidth=5,n.stroke(),n.beginPath(),n.moveTo(-13,-1),n.lineTo(-11,-27),n.lineTo(11,-27),n.lineTo(13,-1),n.closePath(),n.fill(),n.stroke(),n.restore()}var Do=new Map;function xh(n,e){if(n==="card"){let t=e??"back";return Do.has(t)||Do.set(t,xt(400,560,i=>{e?gp(i,400,e):yp(i,400)})),Do.get(t)}return Do.has(n)||Do.set(n,xt(400,560,t=>{t.scale(1.6,1.6),t.fillStyle="#2f5d50",t.fillRect(0,0,250,350),t.strokeStyle="#ffcf5c",t.lineWidth=7,t.strokeRect(9,9,232,332),t.fillStyle="#fbf1da",t.beginPath(),t.moveTo(22,24),t.lineTo(228,21),t.lineTo(229,222),t.lineTo(23,224),t.closePath(),t.fill(),t.save(),t.translate(40,60),t.scale(.85,.86),Ew(t),t.restore(),t.textAlign="center",t.fillStyle="#fff3d2",t.font='56px "Demo Brush", "East Sea Dokdo", serif',t.fillText("삼십육계",125,280),t.font='700 18px "Demo Body", "Gowun Batang", serif',t.fillText("전투를 한 번 피해요",125,316)})),Do.get(n)}var kr='<svg class="tk" viewBox="0 0 24 30" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="27" rx="3" fill="#2f5d50" stroke="#ffcf5c" stroke-width="2"/><path d="M5 12h7M4 17h6M6 22h5" stroke="#fbf1da" stroke-width="2" stroke-linecap="round"/><path d="M12 12l7 5-7 5z" fill="#fbf1da"/></svg>';function Tw(n,e){return[Math.min(n.intMin+e.bias.intLo,n.intMax),n.intMax]}function vh(n,e){let t=i=>(i.intMin+i.intMax)*10+(i.role==="지능"?1:0);return n.intRolls.map(i=>{let s=e.find(a=>a.id===i.id),[r,o]=Tw(s,n);return{man:s,value:i.value,lo:r,hi:o,top:i.value>=o,...i.open?{open:i.open}:{}}}).sort((i,s)=>t(s.man)-t(i.man))}var Y1=n=>n.total-n.intRolls.reduce((e,t)=>e+t.value,0),_h=(n,e)=>Y1(n)<Y1(e);function Z1(n){return[...n].sort((e,t)=>t.turned-e.turned||t.points-e.points||e.player-t.player)[0]??null}var Q1=n=>`오늘의 지략: ${n.name} (${n.turned?`지능으로 뒤집은 전투 ${n.turned}번`:`지능으로 더한 점수 ${n.points}`})`;var Ir=n=>n==="a"?"d":"a",xl=n=>n.terrain+n.comeback,Aw=n=>[0,1,3,6,7,8].includes(n%10),J1=(n,e,t)=>`${n}${Aw(n)?e:t}`,Rw=n=>{let e=n.charCodeAt(n.length-1);return e>=44032&&e<=55203&&(e-44032)%28>0},bh=(n,e,t)=>n+(Rw(n)?e:t);function Cp(n){return n<0?{text:"이미 앞섰어요! 더 벌려라",slow:!1}:n===0?{text:"지금은 동점! 이 주사위로 앞질러요",slow:!1}:n===5?{text:"마지막 하나! 6이면 앞질러요",slow:!0}:n<5?{text:`마지막 하나! ${n+1} 이상이면 앞질러요`,slow:!0}:{text:n===6?"6이 나오면 동점! 나머지는 지혜로":`${n}점 차! 남은 건 지혜뿐`,slow:!1}}function K1(n,e){let t=Math.min(n,e),i=Math.abs(n-e);return[...Array(i).fill(n>e?"a":"d"),...Array.from({length:t*2},(s,r)=>r%2?"d":"a")]}var Cw=(n,e)=>n>=e?["a","d"]:["d","a"];function Pp(n,e,t,i){let s={a:(n.base??n.roll.sum)+xl(n),d:(e.base??e.roll.sum)+xl(e)},r=[];for(let o of Cw(s.a,s.d))for(let a of vh(o==="a"?n:e,o==="a"?t:i)){let l=Math.sign(s.a-s.d);s[o]+=a.value;let c=Math.sign(s.a-s.d);r.push({...a,side:o,turn:l!==0&&c!==0&&l!==c,...s})}return r}var j1=(n,e)=>!n&&e>5;var ey=Pt.get("battle")==="C"?"C":"A",bn=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},Pn=(n,e,t)=>new C(n,e,t),ty=1.6,Lp=matchMedia("(prefers-reduced-motion: reduce)").matches,vt={a:-1,d:1},kp=n=>[Pn(vt[n]*.9,.22,.5),Pn(vt[n]*1.98,.22,.1),Pn(vt[n]*1.98,1.45,-.95)],ny=[1,.84,.84],Pw=2.34,vl={x:0,y:4.5,z:13.6,tx:0,ty:1.95,tz:0},Ji=(n,e=.5,t=0,i={})=>new Nn({color:n,roughness:e,metalness:t,envMapIntensity:t>.5?1.25:.55,...i}),Mh=class{constructor(){re(this,"scene",new Ls);re(this,"cam",new hn(32,1,.1,60));re(this,"active",!1);re(this,"times",[]);re(this,"eye",{...vl});re(this,"look0",0);re(this,"shake",0);re(this,"clk",0);re(this,"rush",!1);re(this,"strikes",0);re(this,"key");re(this,"glow");re(this,"R",null);re(this,"set",null);re(this,"M");re(this,"junk",[]);re(this,"spinning",new Set);re(this,"offs",[]);re(this,"T",null);re(this,"slow",{t:0,n:0});re(this,"bad",null)}resize(e){this.cam.aspect=e,this.cam.fov=e<.8?32*Math.min(1.5,.8/e):42,this.cam.updateProjectionMatrix()}init(e,t=!0){if(this.set)return;this.R=e;let i=this.scene;if(i.background=new Je("#1a0c10"),i.fog=new ga("#1a0c10",13,24),t){let a=new Ls,l=(u,d,h,f,p,x)=>{let m=new qe(new dr(x,16,12),new Qt({color:new Je(u).multiplyScalar(d)}));m.position.set(h,f,p),a.add(m)};a.background=new Je("#2a1512"),l("#fff1d0",9,3,7,5,2.2),l("#ff9a55",5,-8,3,2,2),l("#7fb0ff",4,8,2,-1,1.8),l("#ffffff",3,0,-1,9,1.5);let c=new bo(e);i.environment=c.fromScene(a,.03).texture,c.dispose()}let s=this.key=new mr("#ffe9c8",4.4);s.position.set(-3.5,9,7),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:24}),s.shadow.bias=-8e-4,s.shadow.normalBias=.02,s.shadow.radius=4,this.glow=new pr("#ff6a3a",26,16),this.glow.position.set(0,2.5,-3.5),i.add(s,new fr("#ffdcb4","#3a1518",1.3),this.glow),this.M={gold:Ji("#ffb52e",.26,.9),goldS:Ji("#8a4a10",.4,.9),ivo:Ji("#fff2dd",.35,.1),ivoS:Ji("#8c5a4a",.5,.3),red:Ji("#e8382e",.35,.25),redS:Ji("#5c0f0c",.5,.3)};{let a=new us(new Vn(.98,1.02,.5,6),Ji("#4b1d19",.92,0,{envMapIntensity:.2}),240),l=new yn,c=0;for(let u=-7;u<5;u++)for(let d=-10;d<10;d++)l.position.set(d*1.74+(u&1)*.87,-.3-(Math.abs(d)>2||u<-2?Math.random()*.16:0),u*1.5-.5),l.updateMatrix(),a.setMatrixAt(c,l.matrix),a.setColorAt(c++,new Je("#fff").multiplyScalar(.7+Math.random()*.3));a.receiveShadow=!0,i.add(a)}let r=a=>{let l=new Bt;l.position.x=vt[a]*1.3;let c=Ji("#b32a22",.4,.15),u=Ji("#8a1f1a",.45,.15),d=new qe(new Vn(1.2,1.3,.26,48),c),h=new qe(new Us(1.2,.045,12,64),this.M.gold),f=new qe(new Vn(.6,.7,1.36,32),u),p=new qe(new Us(.6,.03,10,48),this.M.gold);d.position.y=.1,h.rotation.x=p.rotation.x=Math.PI/2,h.position.y=.23,f.position.set(vt[a]*.72,.75,-.98),p.position.set(vt[a]*.72,1.43,-.98);for(let g of[d,h,f])g.receiveShadow=g.castShadow=!0;l.add(d,h,f,p),i.add(l);let x=new Bt;x.position.set(vt[a]*1.13,.22,2.75),x.scale.setScalar(.88),x.rotation.x=-.72;let m=new qe(new Gn(2.14,1.36,.12),new dn({color:"#3b1512",envMapIntensity:0}));m.position.z=-.1,m.receiveShadow=m.castShadow=!0,x.add(m);for(let[g,v,T,w]of[[2.24,.07,0,.7],[2.24,.07,0,-.7],[.07,1.46,-1.09,0],[.07,1.46,1.09,0]]){let E=new qe(new Gn(g,v,.2),this.M.gold);E.position.set(T,w,-.04),E.castShadow=!0,x.add(E)}return i.add(x),{tray:x,disc:c,step:u}};this.set={a:r("a"),d:r("d")};let o=mh("대",.46,[this.M.red,this.M.redS]);o.position.set(0,4.42,-.4),i.add(o),t&&(this.update(),this.render())}render(){let e=this.R;if(!e)return;let t=e.toneMapping,i=e.toneMappingExposure,s=e.shadowMap.autoUpdate;e.toneMapping=Ha,e.toneMappingExposure=1.05,e.shadowMap.autoUpdate=!0,e.clear(),e.render(this.scene,this.cam),e.toneMapping=t,e.toneMappingExposure=i,e.shadowMap.autoUpdate=s}update(e=.016){e<.09&&(this.slow.t+=e,++this.slow.n>=45&&(this.slow.t/this.slow.n>1/32&&this.key.shadow.mapSize.x>256&&(this.key.shadow.mapSize.multiplyScalar(.5),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.slow={t:0,n:0})),this.clk+=e;for(let s of this.spinning)s.rotateX(e*17*_e.fast*s.vx),s.rotateY(e*12*_e.fast*s.vy);this.shake=Math.max(0,this.shake-e/.38);let t=Lp?0:this.shake**2*.28,i=Lp?vl:this.eye;if(this.cam.position.set(i.x+(Lp?0:Math.sin(this.clk*.5)*.12)+(Math.random()-.5)*t,i.y+(Math.random()-.5)*t,i.z),this.cam.lookAt(i.tx,i.ty,i.tz),this.cam.updateMatrixWorld(),this.glow.intensity=24+Math.sin(this.clk*9)*2.2+Math.sin(this.clk*5.3)*2.2,this.T)for(let s of[this.T.a,this.T.d]){let[r,o]=this.px(Pn(vt[s.s]*1.27,5.12,-.5));s.who.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%)`}}px(e){let t=e.clone().project(this.cam);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}look(e,t){let i={...this.eye},s=++this.look0;pe(t,r=>{if(s===this.look0)for(let o in e){let a=o;this.eye[a]=i[a]+(e[a]-i[a])*Ve.io(r)}})}add(e,t=this.scene){return t.add(e),this.junk.push(e),e}flash(e,t,i,s="#fff",r=1.8){let o=this.add(new Is(new cs({map:iy(),color:s,blending:Si,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})));o.position.copy(e),pe(i,a=>{o.scale.setScalar(t+Ve.out(a)*r),o.material.opacity=1-a*a,a>=1&&o.removeFromParent()})}paint(e,t=!1){let i=String(Math.min(99,Math.max(0,Math.round(e.score)))).padStart(2,"0");if(e.dig.forEach((s,r)=>{let o=i[r];if(s.v===o)return;if(s.v=o,t){s.m.geometry=Io(o).g;return}let a=!1;pe(260,l=>{s.m.rotation.x=-Math.PI*2*Ve.out(l),l>.35&&!a&&(a=!0,s.m.geometry=Io(s.v).g)})}),this.T)for(let s of[this.T.a,this.T.d]){let r=s.score>this.T[Ir(s.s)].score;s.dig.forEach(o=>{o.m.material=r?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS]}),s.who.classList.toggle("lead",r)}e.num.userData.label=i}plus(e,t,i=!1){e.score+=t,this.paint(e),_e.skip||ze(i?"lock":"reel",{vol:i?.9:.6}),pe(i?460:260,s=>{let r=Math.sin(s*Math.PI);e.num.scale.setScalar(1+r*(i?.42:.2)),e.num.position.z=-.5+r*(i?1:.4)})}bone(e,t,i,s,r){let o=Object.assign(e,{home:t,s:i,face:s,spin:0,vx:1,vy:1});return o.position.copy(t),o.scale.setScalar(i),this.add(o,r)}spin(e){e.vx=.8+Math.random()*.5,e.vy=.7+Math.random()*.5,this.spinning.add(e),pe(200,t=>{e.position.z=e.home.z+.42*Ve.out(t)})}land(e,t,i,s){this.spinning.delete(e);let r=e.quaternion.clone(),o=e.face(t),a=e.position.z,l=e.home.z;if(_e.skip||ze("stop",{rate:1+s*.06,flat:!0}),pe(300,c=>{e.quaternion.copy(r).slerp(o,Ve.out(Math.min(1,c*1.7)));let u=c<.45?1-(c/.45)**2:c<.8?.28*Math.sin((c-.45)/.35*Math.PI):0;e.position.z=l+(a-l)*u}),i){let c=Pn(0,0,0);e.getWorldPosition(c),this.flash(c,.4,420,"#ffcf5c",1)}}at(e,t){return e.acts[e.slot.indexOf(t)]}brandish(e){let t=this.at(e,0),i=t.root.position.clone(),s=-vt[e.s],r=t.man.motion??"칼",o=t.size,a=!1;t.face(s),pe(700,l=>{let c=l<.32?-.22*Ve.out(l/.32):l<.5?-.22+.9*Ve.out((l-.32)/.18):.68*(1-Ve.io((l-.5)/.5));if(t.stride(l*2),t.root.position.x=i.x+s*c,t.body.rotation.z=-s*c*.2,l>=1&&t.rest(),l>.4&&!a){if(a=!0,_e.skip)return;let u=Pn(i.x+s*.5,i.y+o*.5,1),d=Pn(i.x+s*1.5,i.y+o*.5,1);xs(r==="활"?"칼":r),r==="창"?Ht.thrust(this.scene,d,s,o*.8):r==="부채"?Ht.wind(this.scene,u,d,o*.7):r==="붓"?Ht.ink(this.scene,u,d,o*.7):r==="화포"?Ht.smoke(this.scene,u,o*.7):Ht.slash(this.scene,u,s,o*.9,r==="대도"?"#ffd68a":"#ffeebb")}})}turn(e,t,i){let s=kp(e.s);_e.skip||ze("metal",{vol:.35,rate:.8}),e.acts.forEach((r,o)=>{let a=(o-t+e.acts.length)%e.acts.length,l=r.root.position.clone(),c=s[a],u=r.root.scale.x,d=ny[a],h=l.clone().add(c).multiplyScalar(.5);e.slot[o]=a,a===0?(h.x-=vt[e.s]*.25,h.z+=.55):h.x+=vt[e.s]*.35,pe(i,f=>{let p=Ve.io(f),x=1-p;r.root.position.set(x*x*l.x+2*x*p*h.x+p*p*c.x,x*x*l.y+2*x*p*h.y+p*p*c.y+Math.sin(f*Math.PI)*.18,x*x*l.z+2*x*p*h.z+p*p*c.z),r.root.scale.setScalar(Lt(u,d,p)),f<1?r.stride(f):r.rest()})})}async play(e,t,i){let s=e.result.rolls,r=s[s.length-1],o=i.full??!j1(e.attacker===0||e.defender===0,e.left),a=_e.now,l=i.plays??[],c=e.result.attackerWins?"a":"d",u=0,d=0;this.active=!0,this.rush=!1,_e.fast=1,_e.slow=(e.chain>1?1/ty:1)*(i.quick?1/ty:1),Object.assign(this.eye,vl),this.look0++,this.slow={t:0,n:0},E1(!!i.cut||i.close);let h=bn("battle solid","",document.body),f=bn(`b-title${e.chain>1?" chain":""}`,e.chain>1?"연전!":"전투",h),p=e.chain>1?`${e.chain}번째 전투`:e.cause==="showdown"?"중앙 결전":e.cause==="warp"?"워프 도착 전투":"";p&&bn("b-cause",p,h);let x=bn("b-say","",h),m=(U,Y="")=>{x.className=`b-say ${Y}`,x.innerHTML=U,x.offsetWidth,x.classList.add("in")};x.setAttribute("aria-live","polite");let g=0,v=()=>{_e.fast=Math.min(4,_e.fast*2),T.textContent=`▶▶ ${_e.fast}배`,T.classList.add("on")},T=bn("b-ff","",h);h.addEventListener("pointerdown",()=>{clearTimeout(g),g=window.setTimeout(()=>{g=0,this.rush=_e.skip=!0,w?.end(),T.textContent="▶▶ 끝까지"},450)}),h.addEventListener("pointerup",()=>{g&&(clearTimeout(g),g=0,v())}),h.addEventListener("pointercancel",()=>clearTimeout(g)),h.addEventListener("contextmenu",U=>U.preventDefault());let w=null,E=U=>(w?.end(),w=x1(U)),S=U=>{let Y=U==="a"?e.attacker:e.defender,le=r[U],O=t[Y].find(Xe=>Xe.id===le.lead)??t[Y][0],se=Pp(r.a,r.d,t[e.attacker],t[e.defender]).filter(Xe=>Xe.side===U).map(Xe=>Xe.man),fe=[O,...se,...t[Y].filter(Xe=>Xe!==O&&!se.includes(Xe))],be=kp(U),ce=Xs[O.faction??""]??Xs.청룡,De=fe.map((Xe,Ke)=>{let at=new gl(Xe,Pw,{ground:!1,side:!0,cast:!0});return at.face(-vt[U]),at.root.position.copy(be[Ke]),at.root.position.x+=vt[U]*2.6,at.root.scale.setScalar(ny[Ke]),this.scene.add(at.root),at}),J=this.set?.[U];J?.disc.color.set(ce.band),J?.step.color.set(ce.band).multiplyScalar(.7),O.id==="C14"&&this.offs.push(n1(De[0].root,2.9,1.3,.4));let Q=this.add(new Bt);Q.position.set(vt[U]*1.27,4.35,-.5),Q.rotation.set(-.1,-vt[U]*.2,0);let me=[-1,1].map(Xe=>{let Ke=new qe(Io("0").g,[this.M.ivo,this.M.ivoS]);return Ke.scale.setScalar(1.36),Ke.position.x=Xe*.42,Ke.castShadow=!0,Q.add(Ke),{m:Ke,v:"0"}});Q.userData.home=Q.position.clone();let Pe=bn("b-name",`<i>${wt[Y]} · ${U==="a"?"공격":"방어"}</i><b style="--pc:${tn[Y]}">${O.name}</b>`,h),V=bn("b-plates");Pe.prepend(V);let ae=J?.tray??new Bt,K=le.roll.dice.length,xe=K>8?5:K>6?4:K>4?3:K>3?2:3,ye=[0,0,.62,.62,.5,.41][xe],nt=[0,0,.5,.5,.41,.34][xe],Ge=le.roll.dice.map((Xe,Ke)=>{let at=xe,k=Math.floor(Ke/at),qt=Math.min(at,K-k*at),ut=Math.ceil(K/at);return this.bone(Ep(ce.band==="#dfe3e8"?"#8a94a3":ce.band),Pn((Ke-k*at-(qt-1)/2)*ye,((ut-1)/2-k)*ye,.22),nt,Tp,ae)});return Ge.forEach(Xe=>Xe.quaternion.copy(Tp(1))),{s:U,pl:Y,r:le,men:fe,acts:De,slot:fe.map((Xe,Ke)=>Ke),dice:Ge,tray:ae,num:Q,dig:me,who:Pe,adds:V,score:0}},y=S("a"),_=S("d"),P=this.T={a:y,d:_},R=[y,_];R.forEach(U=>this.paint(U,!0));let N=async U=>{if(i.cut?.stage!==U||this.rush)return;let Y=_e.now;await Iw(i.cut),_e.skip=this.rush,u+=_e.now-Y},F=(U,Y,le)=>bn(`b-plate stuck${le?" luck":""}`,Y,U.adds,"span"),D=U=>{for(let Y of l)Y.side===U.s&&F(U,Y.hide?"숨긴 카드":Y.name,!0);{let Y=U.dice.length-U.r.statValue;Y&&F(U,`주사위 ${Y>0?"+":"-"}${Math.abs(Y)}`,Y>0)}for(let Y of U.r.bias.partners)F(U,`짝 ${Y}`,!0);U.r.terrain&&F(U,`${U.s==="a"?"지형":U.r.terrain>1?"성문 수비":"지키는 자리"} +${U.r.terrain}`,!1),U.r.comeback&&F(U,`설욕 +${U.r.comeback}`,!1),xl(U.r)&&this.plus(U,xl(U.r))},B=async U=>{if(i.hand!==U||this.rush)return;let Y=bn("b-roll","굴리기!",h,"button"),le=!1,O=_e.now;await new Promise(se=>{let fe=()=>{le||(le=!0,Y.remove(),se())};for(let ce of["pointerdown","pointerup"])Y.addEventListener(ce,De=>De.stopPropagation());Y.addEventListener("pointerdown",()=>{ze("grab"),fe()}),Y.addEventListener("click",fe);let be=1500*_e.fast/_e.slow;pe(be,ce=>Y.style.setProperty("--k",String(1-ce))).then(fe)}),u+=_e.now-O},$=U=>{let Y=[...U.r.roll.dice];for(let le of[...U.r.fx??[]].reverse())le.k==="reroll"&&(Y[le.i]=le.from);return Y},Z=async U=>{for(let Y of U.r.fx??[]){if(Y.k==="reroll"){m("<b>한 번 더!</b> 가장 낮은 눈을 다시");let le=U.dice[Y.i];this.spin(le);let O=E();await Ee(430),this.land(le,Y.to,Y.to===6,Y.i),O.end(),await Ee(120),this.plus(U,Y.to-Y.from,!0),await Ee(300)}Y.k==="gamble"&&(m(Y.hit?"합이 짝수, <b>모!</b> 1.5배":"합이 홀수, <b>도…</b> 절반",Y.hit?"hot":""),await this.stamp(U,Y.hit?"모!":"도…",Y.hit,h,260),await this.count(U,U.score-Y.from+Y.to),await Ee(240))}},H=async U=>{for(let Y of R){let le=l.filter(se=>se.side!==Y.s&&(U==="halve"?/도깨비$/.test(se.name)||se.id==="C26":/부적$/.test(se.name)||se.id==="C20")),O=0;for(let se of Y.r.fx??[])se.k===U&&await this.omen(Y,se,le[O++],h,m,F)}},ie=async U=>{let Y=Ir(U.s),le=vt[U.s];this.look({x:le*.35,tx:le*.12,ty:1.9,z:12.7,y:4.7},650),await B(U.s),this.brandish(U),await Ee(380),U.dice.forEach(se=>this.spin(se));let O=E();await Ee(430);for(let[se,fe]of U.dice.entries()){let be=$(U)[se],ce=se===U.dice.length-1,De=ce;if(ce){if(U.s==="d"){let J=Cp(P[Y].score-U.score);De=J.slow,m(J.text,J.slow?"hot":"")}else m("마지막 하나!");O.up(),De&&this.look({z:12.1,x:le*.4,tx:le*.26,ty:1.8,y:4.7},420),await Ee(De?600:220)}this.land(fe,be,be===6,se),O.up(),await Ee(100),this.plus(U,be,ce),ce&&(O.end(),this.shake=.6,ze("metal",{vol:.6}),this.look({x:le*.3,tx:le*.12,ty:1.95,z:13.1,y:4.6},380)),await Ee(ce?340:230)}},W=async()=>{this.look({z:13},400),await B(i.hand??"a"),this.brandish(y),this.brandish(_),await Ee(380),R.forEach(O=>O.dice.forEach(se=>this.spin(se)));let U=E(),Y=K1(y.dice.length,_.dice.length),le={a:0,d:0};await Ee(420);for(let[O,se]of Y.entries()){let fe=P[se],be=le[se]++,ce=$(fe)[be],De=O===Y.length-1;if(De){let J=Cp(y.score-_.score);m(J.text,J.slow?"hot":""),U.up(),J.slow&&this.look({z:12.2,x:vt[se]*.35,tx:vt[se]*.24},380),await Ee(J.slow?480:160)}this.land(fe.dice[be],ce,ce===6,be),U.up(),await Ee(80),this.plus(fe,ce,De),await Ee(De?300:130)}U.end(),this.shake=.6},te=async(U,Y)=>{let le=P[U.side],O=vt[le.s],se=le.men.indexOf(U.man),fe=le.acts[se];m(`<b>${U.man.name}</b>, 지혜 ${U.lo===U.hi?U.lo:`${U.lo}~${U.hi}`}`),this.turn(le,se,270),await Ee(250),pe(420,K=>{fe.body.position.x=-O*(K<.35?-.16*Ve.out(K/.35):-.16+.42*Ve.out(Math.min(1,(K-.35)/.25)))*(K>.75?(1-K)*4:1),fe.body.rotation.z=O*Math.sin(K*Math.PI)*.12,fe.body.position.y=Math.sin(K*Math.PI)*.22});let be=this.bone(wp(U.lo,U.hi),Pn(0,-.22,.34),.84,K=>gh.face[K],le.tray);le.dice.push(be),le.tray.updateWorldMatrix(!0,!1);let ce=le.tray.worldToLocal(Pn(fe.root.position.x-O*.35,fe.root.position.y+1.25,fe.root.position.z+.4)),De=Pn(0,-.22,.8);be.position.copy(ce),be.scale.setScalar(.01),await Ee(70),_e.skip||ze("whoosh",{vol:.4}),be.vx=1,be.vy=.7,this.spinning.add(be);let J=E(190);await pe(310,K=>{be.scale.setScalar(Math.max(.01,.84*Math.min(1,K*2.2))),be.position.lerpVectors(ce,De,Ve.out(K)),be.position.z+=Math.sin(K*Math.PI)*.5}),J.up(),await Ee(100),this.land(be,U.value-(U.open??0),U.top,Y),J.end(),await Ee(150),m(`<b>${U.man.name}</b>의 지혜 +${U.value}${U.open?" (한계 너머 +1)":""}`),this.flash(fe.root.position.clone().setY(1.6),1,520,"#7fffe0",2.4);let Q=this.add(mh(String(U.value),.85,[this.M.gold,this.M.goldS])),me=Pn(0,0,0);be.getWorldPosition(me),_e.skip||ze("coin",{vol:.6,rate:1+Y*.15,flat:!0}),await pe(240,K=>{Q.position.lerpVectors(me,le.num.position,Ve.io(K)),Q.position.z+=Math.sin(K*Math.PI)*1.2,Q.rotation.y=K*Math.PI*2}),Q.visible=!1,this.plus(le,U.value,!0),U.turn&&(m(`<b>${U.man.name}</b>의 지략으로 역전!`,"turn"),this.shake=1,ze("bigdrum",{vol:.8,flat:!0}),await Ee(520));let Pe=be.position.clone(),V=be.scale.x,ae=Pn(O*(Y?-.62:.62),-.38,.2);pe(260,K=>{be.position.lerpVectors(Pe,ae,Ve.io(K)),be.scale.setScalar(Lt(V,.4,Ve.io(K)))}),await Ee(70)};try{if(e.chain===1&&o&&m(p?`<b>${p}</b>`:""),await pe(o?400:300,le=>R.forEach(O=>O.acts.forEach((se,fe)=>{se.root.position.x=kp(O.s)[fe].x+vt[O.s]*2.6*(1-Ve.out(le)),le<1?se.stride(le*1.5,fe*.2):se.rest()}))),await N("start"),o){this.shake=.4;let le=Q=>Q.dice.length,O=y.men[0].name,se=_.men[0].name,fe=s.length>1?"비겨서 다시! ":"";ey==="A"?(m(`${fe}<b>${O}</b>의 공격! 주사위 ${le(y)}개`),D(y),await Ee(280),await ie(y),await Z(y),this.look(vl,420),m(`${kw(y.score)} 막아라! <b>${se}</b>, 주사위 ${le(_)}개`),D(_),await Ee(320),await ie(_),await Z(_),await Ee(160)):(m(`${fe}<b>${O}</b> 대 <b>${se}</b>!`),D(y),D(_),await Ee(420),await W(),await Z(y),await Z(_),await Ee(160)),await H("halve"),await N("dice"),M1(!0);let be=Pp(r.a,r.d,y.men,_.men),ce=null,De=0,J=_e.slow;ey==="C"&&(_e.slow*=.66);for(let Q of be){let me=P[Q.side];if(Q.side!==ce){ce&&this.turn(P[ce],0,340),ce=Q.side,De=0,this.look({x:vt[ce]*.28,tx:vt[ce]*.1,ty:1.85,z:12.6,y:4.7},420);let Pe=[...me.dice];pe(300,V=>Pe.forEach((ae,K)=>{let xe=Ve.io(V);ae.position.set(Lt(ae.home.x,(K-(Pe.length-1)/2)*Math.min(.4,1.9/Pe.length),xe),Lt(ae.home.y,.44,xe),ae.home.z),ae.scale.setScalar(ae.s*(1-(Pe.length>6?.5:.36)*xe))}))}await te(Q,De++)}ce&&(this.turn(P[ce],0,340),await Ee(240)),_e.slow=J;for(let Q of R){if(Q.r.wise){let me=l.some(V=>V.side===Q.s&&V.id==="C14"),Pe=l.some(V=>V.side===Q.s&&V.id==="C05");me&&await this.letters(Q,h),m(`${me?"<b>훈민정음!</b> ":Pe?"<b>용화향도!</b> ":""}지혜 +${Q.r.wise}`,me?"hot":""),F(Q,`지혜 +${Q.r.wise}`,!0),this.plus(Q,Q.r.wise,!0),await Ee(420)}Q.r.relief&&(m(`<b>구원병</b> 도착! +${Q.r.relief}`),F(Q,`구원병 +${Q.r.relief}`,!0),this.plus(Q,Q.r.relief,!0),await Ee(420))}await H("erase")}else{R.forEach(O=>{D(O),O.dice.forEach(se=>this.spin(se))}),m(`${wt[y.pl]} : ${wt[_.pl]}`);let le=E();await Ee(420),R.forEach(O=>{O.dice.forEach((se,fe)=>this.land(se,O.r.roll.dice[fe],!1,fe)),O.score=0,this.plus(O,O.r.total,!0)}),le.end(),this.shake=.5,await Ee(520)}R.forEach(le=>{Math.round(le.r.total)!==le.score&&(le.score=Math.round(le.r.total),this.paint(le))});let Y={attackerWins:c==="a",push:i.push,loot:i.loot};if(i.gate){let le=_e.now;_e.skip=!1;let O=await i.gate();if(u+=_e.now-le,!O){m("<b>무효!</b> 다시 한 판","hot"),await this.stamp(P[Ir(c)],"무효",!1,h,420),await pe(200,se=>{h.style.opacity=String(1-se)}),d=_e.now;return}Y=O,c=O.attackerWins?"a":"d",_e.skip=this.rush}await N("result"),await this.finish(P,c,e,Y,h,m,o),d=_e.now,Y.loot!==void 0?await this.prize(P,c,Y.loot,o,h,m,Y.card):await Ee(o?500:250),await pe(170,le=>{h.style.opacity=String(1-le)})}finally{clearTimeout(g),w?.end(),R1(),this.offs.splice(0).forEach(U=>U()),_e.skip=!1,_e.slow=1,_e.fast=1,h.remove(),this.active=!1,this.T=null,this.spinning.clear(),R.forEach(U=>U.acts.forEach(Y=>Y.dispose())),this.junk.splice(0).forEach(U=>U.removeFromParent()),this.shake=0,this.times.push({sec:_e.now-a-u,win:d-a-u,kind:o?e.chain>1?"chain":"full":"brief",cut:!!i.cut})}}async finish(e,t,i,s,r,o,a){let l=e[t],c=e[Ir(t)],u=this.at(l,0),d=u.root.position.clone(),h=-vt[t],f=this.at(c,0).root.position.clone(),p=i.result.diff,x=a?this.strikes=(this.strikes+1+Math.floor(Math.random()*2))%3:0;o(""),this.look({...vl,z:13,ty:2},420),await Ee(a?300:60);let m=l.acts.filter(E=>E!==u),g=m.map(E=>E.root.position.clone());x===1&&pe(760,E=>{u.root.position.y=d.y+Math.sin(Math.min(1,E*1.15)*Math.PI)*1.3}),x===2&&pe(620,E=>m.forEach((S,y)=>{let _=Math.sin(Math.min(1,E*1.1)*Math.PI);S.root.position.set(g[y].x+h*1.5*_,Lt(g[y].y,.22,_),g[y].z+(y?.9:.5)*_),E<1?S.stride(E*2,y*.3):S.rest()}));let v=()=>{},T=new Promise(E=>{v=E}),w=u.attack(this.scene,f,()=>{let E=Pn(vt[c.s]*1.05,1.5,1);this.shake=1.25,this.flash(E,1.5,520,"#fff",5.5),Ht.burst(this.scene,E,p>=7?3.4:2.6),_e.skip||ze("heavy",{vol:1}),T1(l.pl===0),ze(l.pl===0||c.pl!==0?"bigdrum":"gong",{vol:.9,delay:.16,flat:!0});for(let S=0;S<14;S++){let y=this.add(new Is(new cs({map:iy(),color:"#ffb347",blending:Si,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}))),_=Math.random()*6.3,P=1+Math.random()*2.4;pe(560,R=>{y.position.set(E.x+Math.cos(_)*P*R*1.4,E.y+Math.sin(_)*P*R*1.2-R*R*1.4,1),y.scale.setScalar(.34*(1-R)+.01)})}for(let[S,y]of[["승리",l],["패배",c]]){let _=y===l,P=this.add(mh(S,1,_?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS])),R=_?.85:.7;P.position.set(vt[y.s]*1.2,_?3.3:1.7,_?.7:1.2),P.rotation.y=-vt[y.s]*.25,pe(300,N=>P.scale.setScalar(R*(.1+.9*Ve.back(N)))),_||(this.bad=P)}v()},!1);await T,c.acts.forEach(E=>{let S=E.root.position.clone();E.u.flash.value=.9,pe(720,y=>{E.u.flash.value=Math.max(0,.9-y*3),E.root.position.set(S.x+vt[c.s]*y*3.6,S.y+Math.sin(y*Math.PI*.8)*1.5,S.z),E.body.rotation.z=-vt[c.s]*y*2.2,E.u.gray.value=y*.6,y>=1&&(E.root.visible=!1)})}),w.then(()=>pe(200,E=>{u.root.position.y=Lt(u.root.position.y,d.y,E)})),await Ee(a?420:260),s.grudge&&l.acts.forEach(E=>{let S=E.root.position.clone();E.u.flash.value=.9,pe(620,y=>{E.u.flash.value=Math.max(0,.9-y*3),E.root.position.set(S.x+vt[l.s]*Ve.out(y)*1.9,S.y+Math.sin(y*Math.PI)*.9,S.z),E.body.rotation.z=-vt[l.s]*Math.sin(y*Math.PI)*.6})}),bn("b-push",s.grudge?`혼자 가지 않는다! <b>${s.push}</b>`:t==="d"?`막아 냈다! <b>한 칸 전진</b><small>${p}점 차이 = ${s.push}</small>`:`${p}점 차이 = <b>${s.push}</b>`,r),s.grudge||Promise.all(l.acts.map((E,S)=>Ee(S*70).then(()=>E.cheer(2)))),await Ee(a?600:620)}async count(e,t,i=360){let s=e.score;_e.skip||ze("reel",{vol:.8}),await pe(i,r=>{e.score=Math.round(Lt(s,t,r)),this.paint(e,!0)})}spotOf(e){return e.num.updateWorldMatrix(!0,!1),this.px(e.num.getWorldPosition(Pn(0,0,0)))}async stamp(e,t,i,s,r){let[o,a]=this.spotOf(e),l=bn(`b-st${i?"":" miss"}`,t,s);l.style.left=`${Math.max(74,Math.min(innerWidth-74,o))}px`,l.style.top=`${a+86}px`,_e.skip||ze("drum",{vol:.9,flat:!0}),this.shake=Math.max(this.shake,.6),await Ee(240+r),pe(200,c=>{l.style.opacity=String(1-c)}).then(()=>l.remove())}async omen(e,t,i,s,r,o){let a=t.p==="odd",l=i?.name??"",c=i?.id==="C26",u=/도깨비$/.test(l),d=this.T[Ir(e.s)];if(i?.hide){let x=[...d.adds.children].find(m=>m.textContent==="숨긴 카드");x&&(x.textContent=l)}r(`<b>${l}!</b> ${t.k==="halve"?"합":"점수"} ${t.from}은 ${t.from%2?"홀수":"짝수"}`,t.hit?"hot":"");let[h,f]=this.spotOf(e),p=null;if(u){p=Lw(a),s.append(p),p.style.left=`${Math.max(2,Math.min(innerWidth-152,h-vt[e.s]*96-75))}px`,p.style.top=`${f-96}px`;let x=p;await pe(180,m=>{x.style.transform=`scale(${Ve.back(m)})`})}if(await this.stamp(e,a?"홀!":"짝!",t.hit,s,t.hit?200:90),!t.hit){if(p){let x=p;await pe(320,m=>{x.style.transform=`rotate(${Math.sin(m*26)*6}deg)`,x.style.opacity=String(Math.min(1,(1-m)*2))}),x.remove()}r("빗나갔어요","low"),await Ee(160);return}if(t.k==="halve"){if(p){let g=p;await pe(170,v=>{g.style.transform=`rotate(${(-26*Math.sin(v*Math.PI*.5)).toFixed(1)}deg)`}),await pe(90,v=>{g.style.transform=`rotate(${Lt(-26,34,v).toFixed(1)}deg)`})}if(c){_e.skip||ze("whoosh",{vol:.9});let g=bn("b-wave","",s);await pe(420,v=>{g.style.transform=`translateX(${Lt(-vt[e.s]*110,0,v)}%)`}),pe(420,v=>{g.style.transform=`translateX(${Lt(0,vt[e.s]*110,v)}%)`}).then(()=>g.remove())}this.shake=1.1,_e.skip||ze("heavy",{vol:.9}),e.num.visible=!1;let x=String(e.score).padStart(2,"0"),m=[-1,1].map(g=>{let v=bn("b-half",x,s);return v.style.left=`${h}px`,v.style.top=`${f}px`,v.style.clipPath=g<0?"polygon(0 0,56% 0,44% 100%,0 100%)":"polygon(56% 0,100% 0,100% 100%,44% 100%)",[v,g]});await pe(440,g=>m.forEach(([v,T])=>{v.style.transform=`translate(-50%,-50%) translate(${T*46*Ve.out(g)}px,${120*g*g}px) rotate(${T*24*g}deg)`,v.style.opacity=String(Math.min(1,(1-g)*2.2))})),m.forEach(([g])=>g.remove()),e.score+=t.to-t.from,this.paint(e,!0),e.num.visible=!0,this.plus(e,0,!0),o(e,"합이 절반",!1)}else{let x=t.i===void 0?null:e.dice[t.i];if(_e.skip||ze("slash",{vol:.7}),x){let m=x.position.clone(),g=x.scale.x;pe(420,v=>{x.position.set(m.x+vt[e.s]*v*2.4,m.y+Math.sin(v*2.4)*1.2,m.z+v),x.scale.setScalar(Math.max(.001,g*(1-v))),x.rotation.z+=.2})}r(`마지막 주사위 ${t.from-t.to}점이 지워졌다!`,"hot"),await this.count(e,e.score+t.to-t.from),o(e,`주사위 지움 -${t.from-t.to}`,!1)}if(p){let x=p;pe(220,m=>{x.style.opacity=String(1-m)}).then(()=>x.remove())}await Ee(260)}async letters(e,t){let[i,s]=this.spotOf(e),r=bn("b-hun","",t);r.style.left=`${i}px`,r.style.top=`${s}px`,_e.skip||ze("gong",{vol:.5,flat:!0}),await pe(620,o=>{r.style.clipPath=`inset(0 0 0 ${((1-Ve.out(o))*100).toFixed(0)}%)`,r.style.opacity=String(Math.min(1,o*3))}),pe(900,o=>{r.style.opacity=String(1-o),r.style.transform=`translate(-50%,-50%) scale(${1+o*.25})`}).then(()=>r.remove())}async swap(e){let t=this.T,i=document.querySelector(".battle");if(!t||!i)return;let s=bn(`b-wave${e?"":" card"}`,"",i),r=t.a.num,o=t.d.num,a=r.userData.home,l=o.userData.home,c=r.rotation.y,u=o.rotation.y;ze("whoosh",{vol:1}),e&&ze("bigdrum",{vol:.8,flat:!0}),this.shake=.9,pe(1150,d=>{s.style.transform=`translateX(${Lt(-105,105,d)}%)`}).then(()=>s.remove()),await Ee(260),await pe(620,d=>{let h=Ve.io(d),f=Math.sin(d*Math.PI);r.position.lerpVectors(a,l,h),o.position.lerpVectors(l,a,h),r.position.y+=f*.5,r.position.z+=f*1.4,o.position.y-=f*.5,r.rotation.y=Lt(c,u,h),o.rotation.y=Lt(u,c,h)}),[t.a.num,t.d.num]=[o,r],[t.a.dig,t.d.dig]=[t.d.dig,t.a.dig],[t.a.score,t.d.score]=[t.d.score,t.a.score],r.userData.home=l,o.userData.home=a,this.paint(t.a,!0),this.paint(t.d,!0),ze("lock",{vol:.9}),await Ee(320)}async prize(e,t,i,s,r,o,a){let l=vt[Ir(t)];if(!i){s&&(o("이번에는 전리품이 없어요","low"),await Ee(500));return}let c=e[t].pl===0,u=i==="evade"?"삼십육계":c&&a?a:"카드 한 장";if(!s){bn("b-get",`${kr}<b>${wt[e[t].pl]}</b> ${i==="evade"?"삼십육계":"카드"} +1`,r),await Ee(350);return}let d=this.M.gold,h=this.add(new qe(new Gn(1.42,1.99,.07),[d,d,d,d,new Nn({map:xh(i,c?a:void 0),roughness:.6,envMapIntensity:.35}),Ji("#3a1512",.5,.2)]));h.castShadow=!0,_e.skip||ze("coin",{rate:.8,flat:!0}),o(`전리품! <b>${bh(u,"을","를")}</b> 얻었어요`,"low"),this.flash(Pn(l*1.2,2.25,1.7),1,700,"#ffe9a8",5),await pe(620,f=>{let p=Ve.out(f);h.position.set(l*1.2,1.2+1.05*p,1+.9*p),h.rotation.y=(1-p)*Math.PI*5,h.scale.setScalar(.2+.8*p),this.bad&&(this.bad.visible=p<.35)}),await pe(850,f=>{h.rotation.y=Math.sin(f*5)*.22})}};function Lw(n){let e=document.createElement("canvas"),t=e.getContext("2d"),i=mp(t),s="#241512";e.className="b-gob",e.width=e.height=300,t.translate(20,40),t.scale(1.5,1.5),i.gob(66,60,n?"#e0735f":"#6f9fd8"),i.l([[66,96],[66,112],[66,126]],9),i.k([[66,126],[50,160]],9),i.k([[66,126],[84,160]],9),i.k([[66,104],[96,98],[112,66]],9),i.f([[104,70],[118,74],[140,10],[112,2]],"#a66a35",7);for(let[r,o]of[[116,22],[128,34],[112,42]])i.o(r,o,3.5,s,0);return e}var kw=n=>`${n}점을`,iy=(()=>{let n=null;return()=>n??(n=xt(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffe9a8"),t.addColorStop(.55,"#ff7a3a55"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,128,128)}))})();async function Iw(n){if(_e.skip)return;ze("gong",{vol:.8,flat:!0});let e=_e.slow;_e.slow=1;let t=Xs[n.man.faction??""]??Xs.청룡,i=n.man.id==="C21"&&n.kind==="comeback"?"1597년 장계 『이충무공전서』":Rp[n.man.id],s=n.man.id==="C21"?n.line:Ap[n.man.id]??n.line,r=bn("cut",`<div class="cut-band"></div><div class="cut-art" style="background-image:url(assets/demo/full/${n.man.id}.webp)"></div><div class="cut-txt"><i>${n.sub}</i><b>${n.man.name}</b><p>${yh(n.man.id,s,i)}</p></div>`,document.body);r.style.setProperty("--band",t.band),r.style.setProperty("--edge",t.edge),r.style.setProperty("--ink",t.ink),r.addEventListener("pointerdown",()=>{_e.skip=!0}),await pe(260,o=>r.style.setProperty("--k",String(Ve.out(o)))),await Ee(1250),await pe(180,o=>{r.style.opacity=String(1-o)}),r.remove(),_e.skip=!1,_e.slow=e}var No=new Set(["C21","C14","C05","C07"]),wh=[],Sh=!1,_l={long:10.82,short:1.95},Dw={long:17.4,short:4.05},sy=()=>window.DOH_CINEMA,Nw=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Ip=null;function Uw(){return Ip??(Ip=new Promise(n=>{let e=document.createElement("script");e.src="cinema.js",e.onload=()=>n(sy()??null),e.onerror=()=>{e.remove(),Ip=null,n(null)},document.head.append(e)}))}async function bl(n,e){let t=await Uw();if(!t)return!1;document.fonts?.load('62px "Demo Brush"',"가").catch(()=>{});let[i]=await Promise.all([t.ready(n),b1(`legend_${e}`)]);return i}var Fw=(n,e)=>Promise.race([n,new Promise(t=>setTimeout(()=>t(!1),e))]);async function Ml(n,e,t,i,s={}){if(!No.has(e.id)||!await Fw(bl(e.id,t),s.patience??8e3).catch(()=>!1))return!1;let r=sy(),o=`legend_${t}`,a=t==="short",l=Nw(),c=document.createElement("div");c.className="cn",c.innerHTML=`<div class="cn-s" role="img" aria-label="${e.name}, ${i}"></div>${a?"":'<button class="btn sm cn-x">건너뛰기</button>'}`,n.append(c);let u=c.firstElementChild,d=c.querySelector(".cn-x");up(!0),Sh=!0;let h=hp(o,s.atReveal?_l[t]-.3:l?a?1.42:8.22:0),f=!1,p=performance.now(),x=h.time(),m=document.createElement("i");m.style.cssText="position:absolute;height:env(safe-area-inset-top)",c.append(m);let g=r.play(u,{id:e.id,short:a,name:i,time:()=>h.time(),calm:l,safe:m.offsetHeight});return m.remove(),c.addEventListener("pointerdown",v=>{v.stopPropagation();let T=h.time();a?performance.now()-p>150&&(f=!0):v.target.closest(".cn-x")?T<_l.long-.3&&(h.stop(.05),h=hp(o,_l.long-.3)):T>_l.long+1.5&&(f=!0)}),c.addEventListener("click",v=>v.stopPropagation()),await new Promise(v=>{let T=()=>{let w=h.time();d?.classList.toggle("gone",w>_l.long-.3),f||w>=Dw[t]||!c.isConnected?v():setTimeout(T,40)};T()}),wh.push({...g.stats(),id:e.id,mode:t,late:Math.round((h.time()-x)*1e3-(performance.now()-p))}),Sh=!1,up(!1),h.stop(a?.5:1),c.classList.add("bye"),await new Promise(v=>setTimeout(v,240)),g.stop(),c.remove(),!0}var vs=(n,e="",t)=>{let i=document.createElement("div");return i.className=n,i.innerHTML=e,t?.append(i),i};async function Eh(n,e){let t={skip:_e.skip,slow:_e.slow,fast:_e.fast};_e.skip=!1,_e.slow=_e.fast=1,n.addEventListener("pointerdown",i=>{i.stopPropagation(),_e.skip=!0});try{await e()}finally{n.remove(),Object.assign(_e,t)}}var Dp=new Set,ry=()=>Dp.clear();async function Np(n,e){if(No.has(n.id)&&Ue.cut!=="off"&&!(Ue.cut==="once"&&Dp.has(n.id))&&Pt.get("turbo")!=="1"&&await Ml(document.body,n,"short",At[n.id].name,{patience:2500})){Dp.add(n.id);return}await Ow(n,e)}async function Ow(n,e){let t=Xs[n.faction??""]??Xs.청룡,i=vs("sk",`<div class="sk-b"><i class="sk-f" style="background-image:url(assets/demo/full/${n.id}.webp)"></i><b>${At[n.id].name}</b></div><small style="--pc:${tn[e]}">${wt[e]} · ${n.name}</small>`,document.body);i.style.setProperty("--band",t.band),i.style.setProperty("--edge",t.edge),ze("bigdrum",{flat:!0}),ze("whoosh",{vol:.6}),await Eh(i,async()=>{await pe(170,s=>i.style.setProperty("--k",String(Ve.out(s)))),ze("gong",{vol:.5,flat:!0}),await Ee(620),await pe(130,s=>{i.style.opacity=String(1-s)})})}async function Th(n,e,t,i=1e3,s=""){let r=vs("cs","",document.body),o=ki(n,Math.min(230,innerWidth*.56));r.append(o),vs("cs-t",`<b style="--pc:${tn[e]}">${wt[e]}</b> ${t}${s?`<span class="cs-so">${s}</span>`:""}`,r),ze("card",{vol:.9}),await Eh(r,async()=>{await pe(200,a=>{o.style.transform=`translateY(${((1-Ve.out(a))*90).toFixed(0)}px) rotate(${((1-a)*-9).toFixed(1)}deg) scale(${(.6+.4*Ve.back(a)).toFixed(3)})`,r.style.opacity=String(Math.min(1,a*2))}),await Ee(Math.max(100,i-350)),await pe(150,a=>{r.style.opacity=String(1-a),o.style.transform=`translateY(${(-40*a).toFixed(0)}px)`})})}async function oy(n,e,t=1500){let i=vs("cs deal",'<h2>받은 카드</h2><div class="dl-r"></div>',document.body),s=i.querySelector(".dl-r"),r=Math.min(150,(Math.min(innerWidth,560)-44)/Math.min(4,n.length)-8),o=n.map(a=>{let l=vs("dl-c","",s);return l.style.width=`${r}px`,l.append(ki(a,r)),vs("dl-t",Ri.get(a).text,l),l});vs("cs-t",`<small>${e?`삼십육계 ${e}장도 함께 · `:""}누르면 바로 시작</small>`,i),ze("card",{vol:.9}),await Eh(i,async()=>{await pe(320,a=>o.forEach((l,c)=>{let u=Ve.back(Math.min(1,Math.max(0,a*1.6-c*.2)));l.style.transform=`translateY(${((1-u)*80).toFixed(0)}px) rotate(${((1-u)*-8).toFixed(1)}deg)`,l.style.opacity=String(Math.min(1,Math.max(0,u)))})),await Ee(t),await pe(180,a=>{i.style.opacity=String(1-a)})})}async function ay(n,e,t,i,s=1100){let r=vs("cs tkt","",document.body),o=document.createElement("canvas"),a=Math.min(200,innerWidth*.48),l=xh("evade").image;o.width=l.width,o.height=l.height,o.style.width=`${a}px`,o.getContext("2d").drawImage(l,0,0),r.append(o),r.style.setProperty("--pc",tn[n]),vs("cs-t",`<strong>${e}</strong><span class="cs-so">${t}</span><small>${i}</small>`,r),ze("card",{vol:.9}),await Eh(r,async()=>{await pe(180,c=>{o.style.transform=`rotate(${((1-c)*-12).toFixed(1)}deg) scale(${(.5+.5*Ve.back(c)).toFixed(3)})`,r.style.opacity=String(Math.min(1,c*2))}),await Ee(Math.max(100,s-180)),await pe(130,c=>{r.style.opacity=String(1-c)})})}var Uo=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},ly=n=>`background-image:url(assets/demo/full/${n}.webp)`;function cy(n,e,t,i){let s=n,r=performance.now(),o=setInterval(()=>{let a=performance.now();e()||(s-=Math.min(200,a-r)),r=a,t(Math.max(0,s/n)),s<=0&&(clearInterval(o),i())},50);return()=>clearInterval(o)}var uy=(n,e)=>n.foes[e]?.length?n.foes[e]:null,hy=(n,e)=>`<p class="pk-q">누구에게 쓸까요?</p><div class="pk-foe">${e.map(t=>`<button data-foe="${t}" style="--pc:${tn[t]}">${qn(n.players[t].men[0].id)}<b>${wt[t]}</b><small>${n.rank(n.players[t])}등 · ${n.remaining(n.players[t])}칸<br>카드 ${n.players[t].hand.length}장</small></button>`).join("")}</div>`;function dy(n,e,t){document.querySelector(".cpk")?.remove();let i=!!e?.cards.includes(t),s=Ri.get(t),r=i&&e?uy(e,t):null,o=i&&s.pick==="dir",a=e?n.canBack(n.players[e.player]):!1,l=Uo("cpk",`<div class="pk-in"><div class="pk-c"></div><p class="pk-t">${s.text}</p>${r?hy(n,r):o?`<div class="pk-foe two"><button data-dir="-1" ${a?"":"disabled"}><b>뒤로 4칸</b></button><button data-dir="1"><b>앞으로 4칸</b></button></div>`:`<p class="pk-q">${i?"카드를 한 번 더 누르면 씁니다":`지금은 쓸 수 없어요 · ${Sr[s.when]}에 쓰는 카드`}</p>`}</div>`,document.body),c=ki(t,Math.min(236,innerWidth*.6));return l.querySelector(".pk-c").append(c),i&&!r&&!o&&l.classList.add("go"),ze("card",{vol:.6}),new Promise(u=>{let d=h=>{l.remove(),u(h)};l.onclick=h=>{let f=h.target,p=f.closest("button");if(p){p.disabled||d({card:t,...p.dataset.foe?{foe:+p.dataset.foe}:{},...p.dataset.dir?{dir:+p.dataset.dir}:{}});return}f===c&&i&&!r&&!o?d({card:t}):f.closest(".pk-foe")||d(null)}})}function fy(n,e,t=5){document.querySelector(".ps")?.remove();let i=n.players[e.player],s=o=>{let a=At[o.id];if(!a)return["능력 없음",!1];if(e.skills.includes(o.id))return["지금 쓸 수 있어요",!0];let l=n.costOf(o.id);return[i.gauge<l?`기세 ${l}%부터`:a.when!==e.when?`${Sr[a.when]}에 씁니다`:a.side&&a.side!==e.side?a.side==="a"?"공격할 때 씁니다":"막을 때 씁니다":"지금은 쓸 데가 없어요",!1]},r=Uo("ps",`<div class="ps-in"><h2>누구의 필살기를 쓸까요?</h2><div class="ps-l">${i.men.map(o=>{let a=At[o.id],[l,c]=s(o);return`<button data-id="${o.id}" class="${c?"on":""}${a?"":" no"}" ${c?"":"disabled"}><i style="${ly(o.id)}"></i><u>${o.name}</u><b>${a?.name??"-"}</b><small>${a?.text??"일반 병사에게는 필살기가 없습니다"}</small><em>${l}</em></button>`}).join("")}</div><div class="ps-f"></div><button class="btn sm ps-x">안 쓴다</button></div>`,document.body);return ze("t1",{vol:.5}),new Promise(o=>{let a="",l=u=>{c(),r.remove(),o(u)},c=cy(t*1e3,()=>!1,u=>r.style.setProperty("--k",String(u)),()=>l(null));r.onclick=u=>{let d=u.target.closest("button");if(!d)return;if(d.classList.contains("ps-x"))return l(null);if(d.dataset.foe)return l({skill:a,foe:+d.dataset.foe});if(!d.dataset.id||d.disabled)return;a=d.dataset.id;let h=uy(e,a);if(!h)return l({skill:a});r.querySelectorAll(".ps-l button").forEach(f=>f.classList.toggle("sel",f===d)),r.querySelector(".ps-f").innerHTML=hy(n,h)}})}var Ah=class{constructor(e,t,i=0){re(this,"g",t);re(this,"me",i);re(this,"box");re(this,"q",null);re(this,"done",null);re(this,"key","");this.box=Uo("pw",'<div class="fan"></div><button class="ki" aria-label="필살기"><i></i><span></span><b>필살기</b></button>',e),e.prepend(this.box),this.box.onclick=s=>{let r=s.target,o=r.closest("[data-card]");o?this.card(o.dataset.card):r.closest(".ki")&&this.skill()},this.paint()}paint(){let e=this.g.players[this.me],t=e.men.some(c=>At[c.id])&&this.g.rules.power.skills,i=new Set(this.q?.cards??[]),s=this.box.querySelector(".ki"),r=e.hand.join()+"|"+[...i].join(),o=e.men.some(c=>At[c.id]&&e.gauge>=this.g.costOf(c.id));if(s.hidden=!t,s.style.setProperty("--g",`${e.gauge}%`),s.querySelector("span").textContent=`${Math.round(e.gauge)}%`,s.classList.toggle("full",o),s.classList.toggle("now",!!this.q?.skills.length),r===this.key)return;this.key=r;let a=this.box.querySelector(".fan"),l=e.hand.length;a.innerHTML="",e.hand.forEach((c,u)=>{let d=Uo(`fc${i.has(c)?" on":""}`,"",a,"button");d.dataset.card=c,d.setAttribute("aria-label",c),d.style.setProperty("--r",`${((u-(l-1)/2)*6).toFixed(1)}deg`),d.style.setProperty("--y",`${(Math.abs(u-(l-1)/2)*4).toFixed(1)}px`),d.append(ki(c,62))})}open(e){return this.q=e,this.paint(),new Promise(t=>{this.done=t})}close(){this.q=null,this.done=null,document.querySelectorAll(".cpk,.ps").forEach(e=>e.remove()),this.paint()}async card(e){let t=this.q,i=await dy(this.g,t,e);i&&this.q===t&&this.done?.(i)}async skill(){let e=this.q;if(!e)return;let t=await fy(this.g,e);t&&this.q===e&&this.done?.(t)}};function Up(n,e){let t=n.players[e.player],i=e.when==="after",s=fn(n.players[e.attacker].men),r=pn(n.players[e.defender].men),o=(u,d,h)=>Math.max(1,h+n.standing(n.players[u],d,n.players[d==="a"?e.defender:e.attacker]).dice-(n.famine>0?1:0)),a=(u,d,h,f)=>`<div style="--pc:${tn[d]}"><i>${wt[d]} · ${u}</i>${qn(h.id)}<b>${h.name}</b><u>주사위 ${f}개</u></div>`,l=Uo(`ev-ask${i?" aft":""}`,`<h2>${i?`${e.diff}점 차로 졌어요. 뒤집을까요?`:"싸울까요?"}</h2>${i?"":`<div class="ev-two">${a("공격",e.attacker,s,o(e.attacker,"a",s.atk))}<em>대</em>${a("방어",e.defender,r,o(e.defender,"d",r.def))}</div>`}<div class="ev-c">${e.skills.length?`<button class="ev-k"><i style="${ly(e.skills[0])}"></i><b>필살기</b></button>`:""}</div><div class="ev-b${e.evade?"":" one"}"><button class="btn ev-go"><span>${i?"그대로 둔다":"싸운다"}</span></button>${e.evade?`<button class="btn ev-no">${kr}<span>삼십육계<small>남은 ${t.evade}장</small></span></button>`:""}</div>`,document.body),c=l.querySelector(".ev-c");for(let u of e.cards){let d=Uo("fc on","",c,"button");d.dataset.card=u,d.setAttribute("aria-label",u),d.append(ki(u,66))}return c.children.length||c.remove(),ze("t1",{vol:.5}),new Promise(u=>{let d=!1,h=p=>{f(),l.remove(),document.querySelectorAll(".cpk,.ps").forEach(x=>x.remove()),u(p)},f=cy(3e3,()=>d,p=>l.style.setProperty("--k",String(p)),()=>h(null));l.onclick=async p=>{let x=p.target.closest("button");if(!x||d)return;if(x.classList.contains("ev-go"))return h(null);if(x.classList.contains("ev-no"))return h({evade:!0});d=!0;let m=x.dataset.card?await dy(n,e,x.dataset.card):await fy(n,e);d=!1,m&&h(m)}})}var Fp={ga:{id:"ga",name:"수묵 담채",bg:"#e6dcc4",sun:"#fff3dc",sunI:1.9,amb:"#e8e4da",ambI:1.7,side:"#8d8371",road:"#d8cdb4",sky:["#cfc3a6","#bfae8a"]},na:{id:"na",name:"동화풍 채색",bg:"#a9d3e4",sun:"#fff0cf",sunI:2.3,amb:"#dcecff",ambI:1.5,side:"#8a7a64",road:"#e2cfa6",sky:["#6fb1d6","#5e8f63"]},da:{id:"da",name:"어두운 판타지",bg:"#121324",sun:"#ffd9a0",sunI:2,amb:"#7d88c0",ambI:1.5,side:"#3e3a46",road:"#8d8494",sky:["#06070f","#1c1a2c"]}},py=[["현무","#2f4a78"],["주작","#c23a2c"],["백호","#e9e6dc"],["청룡","#1f7a68"]],Bw={card:"#4fae62",treasure:"#e2b13a",event:"#a45bd0",warp:"#39c2dc",fwd:"#ffd257",back:"#3b2a1d",center:"#e88b2e",start_goal:"#c8402f"},Rh=new Set(["명량","한산도","살수","청해진"]),Ii=.36,my={gate:[2.9,2.9],altar:[3.3,3.3],portal:[2.3,2.3],pine:[2.3,2.3],house:[2.6,2.6],mountain:[6,6],chest:[1.05,1.05]};function Hw(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var zw=n=>xt(128,384,e=>{let t=e.createLinearGradient(20,0,110,0);t.addColorStop(0,"#b9854e"),t.addColorStop(.45,"#a06a3a"),t.addColorStop(1,"#5a3519"),e.fillStyle=t,e.beginPath(),e.roundRect(24,40,80,344,12),e.fill(),e.strokeStyle="rgba(60,32,14,.5)",e.lineWidth=2;for(let i=0;i<7;i++)e.beginPath(),e.moveTo(32+i*11,210),e.bezierCurveTo(28+i*12,270,36+i*10,320,32+i*11,384),e.stroke();e.fillStyle=n?"#2b1c14":"#241711",e.beginPath(),n?e.ellipse(64,40,48,26,0,0,7):(e.moveTo(14,58),e.lineTo(24,14),e.lineTo(104,14),e.lineTo(114,58),e.closePath()),e.fill(),n||e.fillRect(6,48,116,12);for(let i of[44,84])e.fillStyle="#f6ecd6",e.beginPath(),e.ellipse(i,96,17,15,0,0,7),e.fill(),e.strokeStyle="#2a1509",e.lineWidth=4,e.stroke(),e.fillStyle="#17100c",e.beginPath(),e.arc(i,97,7,0,7),e.fill(),e.beginPath(),e.lineWidth=8,e.moveTo(i-18,i<64?70:78),e.lineTo(i+18,i<64?78:70),e.stroke();e.fillStyle="#8a5228",e.beginPath(),e.moveTo(64,96),e.lineTo(84,138),e.quadraticCurveTo(64,152,44,138),e.fill(),e.strokeStyle="#3b1f0d",e.lineWidth=3,e.stroke(),e.fillStyle="#7c1712",e.beginPath(),e.roundRect(34,156,60,26,12),e.fill(),e.fillStyle="#f6ecd6";for(let i=0;i<5;i++)e.fillRect(39+i*10.5,158,8,9);if(!n){e.strokeStyle="#1c130e",e.lineWidth=3;for(let i=0;i<6;i++)e.beginPath(),e.moveTo(48+i*6,184),e.lineTo(50+i*5.5,206),e.stroke()}e.fillStyle="#f0e2c0",e.fillRect(46,214,36,150),e.fillStyle="#1a120d",e.font="bold 27px serif",e.textAlign="center",[...n?"지하여장군":"천하대장군"].forEach((i,s)=>e.fillText(i,64,241+s*28))}),Gw=n=>xt(160,160,e=>{let t=e.createRadialGradient(80,80,10,80,80,78);if(n?(t.addColorStop(0,"#fff3bd"),t.addColorStop(1,"#f0b92f")):(t.addColorStop(0,"#5d4633"),t.addColorStop(1,"#2e2118")),e.fillStyle=t,e.beginPath(),e.arc(80,80,76,0,7),e.fill(),!n){e.fillStyle="rgba(20,12,7,.55)";for(let[i,s,r]of[[42,60,13],[118,74,10],[58,118,11],[108,122,14]])e.beginPath(),e.ellipse(i,s,r*1.4,r,.3,0,7),e.fill()}e.lineJoin=e.lineCap="round";for(let i of n?[36,66,96]:[48,84])e.beginPath(),e.moveTo(42,i+30),e.lineTo(80,i),e.lineTo(118,i+30),e.strokeStyle=n?"#5a2b06":"#120a06",e.lineWidth=21,e.stroke(),e.strokeStyle=n?"#e2452c":"#c9b08c",e.lineWidth=12,e.stroke()}),Ch=class{constructor(e,t,i,s=7){re(this,"map",e);re(this,"board",t);re(this,"th",i);re(this,"group",new Bt);re(this,"R");re(this,"offs",[]);re(this,"art",(e,t=!0,i=!1)=>Ci(`assets/board/${this.th.id}/${e}.webp`,t,i));re(this,"lamps",[]);re(this,"dots",[]);re(this,"leg",0);re(this,"offLamp",()=>{});re(this,"marks",new Map);let r=9;for(let o of e.cells)for(let a of[...o.next,...o.shortcut!=null?[o.shortcut]:[]]){let l=t.cells.get(a);r=Math.min(r,Math.hypot(l.x-o.x,l.y-o.y))}this.R=2.02/r,this.build(s)}pos(e){let t=this.board.cells.get(e);return new C(t.x*this.R,Ii,t.y*this.R)}heading(e){let{routes:t,turn:i}=this.board,s=[t.get("outer"),...[...i].map(o=>t.get(o))].find(o=>o.slice(0,-1).includes(e)),r=s?s[s.indexOf(e)+1]:this.board.cells.get(e).next[0];return this.pos(r).sub(this.pos(e)).setY(0).normalize()}dispose(){this.glow([]),this.trail([]),this.offs.forEach(e=>e()),this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}stand(e,t,i,s,r=!1){let o=new Bt,a=new vn(t,i).translate(0,i/2,0),l=new qe(a,new Qt({map:e,alphaTest:.45,side:Jt,color:this.th.id==="da"?"#c9c6d8":"#ffffff"}));l.rotation.x=-.42,r&&(l.scale.x=-1);let c=new qe(a,new Qt({map:e,alphaTest:.3,transparent:!0,opacity:.3,color:"#000",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:Jt}));return c.matrixAutoUpdate=!1,c.matrix.set(r?-1:1,.45,0,0,0,0,0,.03,0,-.34,1,0,0,0,0,1),o.add(c,l),o.position.copy(s),this.group.add(o),o}async build(e){let{group:t,map:i,th:s,R:r}=this,o=Hw(e+i.cells.length),a=r*3.5,l=new mr(s.sun,s.sunI);l.position.set(-r*.9,r*1.7,r*.35),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-r*1.4,right:r*1.4,top:r*1.4,bottom:-r*1.4,near:1,far:r*5}),l.shadow.bias=-8e-4,l.shadow.normalBias=.04,t.add(l,new fr(s.amb,"#6b5a48",s.ambI));let c=new dn({color:"#888",transparent:!0,alphaMap:xt(256,256,J=>{let Q=J.createImageData(256,256);for(let me=0;me<256;me++)for(let Pe=0;Pe<256;Pe++){let V=Math.abs(Pe/127.5-1),ae=Math.abs(me/127.5-1),K=(V**5+ae**5)**.2+Math.sin(Pe*.11)*.018+Math.sin(me*.13+1)*.018,xe=255*Math.min(1,Math.max(0,(.97-K)/.24));Q.data.set([xe,xe,xe,255],(me*256+Pe)*4)}J.putImageData(Q,0,0)})}),u=new qe(new vn(a,a).rotateX(-Math.PI/2),c);u.receiveShadow=!0,u.position.y=-.02,u.renderOrder=-5,t.add(u),this.art(`g_${i.id.replace(/_v\d+$/,"")}`).then(async J=>{c.map=J??await this.art("g_basic"),c.color.set("#fff"),c.needsUpdate=!0});let[d,h,f]=await Promise.all([this.art("stone"),this.art("road",!0,!0),this.art("dirt",!0,!0)]),p=new Set,x=[];for(let J of i.cells)for(let Q of[...J.next,...J.shortcut!=null?[J.shortcut]:[]]){let me=[J.id,Q].sort((V,ae)=>V-ae).join();if(p.has(me))continue;p.add(me);let Pe=this.board.cells.get(Q);x.push({a:this.pos(J.id),b:this.pos(Q),outer:J.ring==="outer"&&Pe.ring==="outer",sea:Rh.has(J.name)||Rh.has(Pe.name)})}let m=new Gn(1,.2,1),g=new dn({color:s.side}),v=(J,Q,me)=>{if(!J.length)return;let Pe=new us(m,[g,g,me,g,g,g],J.length),V=new _t;J.forEach((ae,K)=>{let xe=ae.b.clone().sub(ae.a),ye=xe.length();V.compose(ae.a.clone().add(ae.b).multiplyScalar(.5).setY(.08),new en().setFromAxisAngle(new C(0,1,0),Math.atan2(xe.x,xe.z)),new C(Q,1,ye)),Pe.setMatrixAt(K,V)}),Pe.receiveShadow=!0,Pe.castShadow=!0,t.add(Pe)},T=xt(128,256,J=>{for(let Q=0;Q<8;Q++)J.fillStyle=["#a9763f","#95642f","#b2814b"][Q%3],J.fillRect(0,Q*32,128,30),J.fillStyle="rgba(40,20,8,.7)",J.fillRect(0,Q*32+30,128,2),J.fillStyle="#3a2413",J.fillRect(10,Q*32+13,5,5),J.fillRect(112,Q*32+13,5,5)}),w=new dn({map:h,color:h?"#fff":s.road}),E=new dn({map:f,color:f?"#fff":s.road});v(x.filter(J=>J.sea),.95,new dn({map:T})),v(x.filter(J=>J.outer&&!J.sea),.95,w),v(x.filter(J=>!J.outer&&!J.sea),.72,E);let S=J=>J.type==="center"?1.75:J.type==="start_goal"?1.35:J.type==="fortress"?1.2:1,y=new Vn(.78,.84,Ii,36),_=new dn({map:d,color:d?"#fff":"#bbb"}),P=new us(y,[g,_,g],i.cells.length),R=new _t,N=new Us(.79,.055,8,40).rotateX(-Math.PI/2),F=new us(N,new Nn({roughness:.4,metalness:.35}),i.cells.length);i.cells.forEach((J,Q)=>{let me=this.pos(J.id),Pe=S(J),V=new en().setFromAxisAngle(new C(0,1,0),o()*6);R.compose(me.clone().setY(Ii/2),V,new C(Pe,1,Pe)),P.setMatrixAt(Q,R),R.compose(me.clone().setY(Ii-.01),V,new C(Pe,1,Pe)),F.setMatrixAt(Q,R);let ae=py.find(([K])=>J.name.startsWith(K));F.setColorAt(Q,new Je(ae?ae[1]:Bw[J.type]??"#8c8069"))}),P.castShadow=P.receiveShadow=!0,F.castShadow=!0,t.add(P,F);let[D,B,$,Z,H,ie,W,te]=await Promise.all(["gate","altar","portal","chest","whirl","pine","house","mountain"].map(J=>this.art(J))),U=(J,Q,me,Pe=1,V=!1)=>{J&&this.stand(J,my[Q][0]*Pe,my[Q][1]*Pe,me,V)},Y=(J,Q)=>xt(128,128,me=>{me.fillStyle=Q,me.beginPath(),me.arc(64,64,50,0,7),me.fill(),me.strokeStyle="rgba(255,240,200,.9)",me.lineWidth=5,me.stroke(),me.fillStyle="#fff6df",me.font="bold 62px serif",me.textAlign="center",me.textBaseline="middle",me.fillText(J,64,68)}),le=(J,Q,me,Pe=Ii+.012)=>{let V=new qe(new $i(me,40).rotateX(-Math.PI/2),new dn({map:J,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));return V.position.copy(Q).setY(Pe),V.receiveShadow=!0,t.add(V),V},O=xt(128,128,J=>xp(J,64,64,50)),se=(J,Q)=>J.clone().setY(0).normalize().multiplyScalar(Q);for(let J of i.cells){let Q=this.pos(J.id),me=Q.clone().setY(0),Pe=se(Q,1.75);if(J.type==="fortress")U(D,"gate",me.clone().add(new C(-Math.sign(Math.round(Q.x))*.15,0,-1))),this.flag(me.clone().add(new C(Math.sign(Q.x||1)*1.15,0,-.35)),py.find(([V])=>J.name.startsWith(V))?.[1]??"#c23a2c",2.7);else if(J.type==="center"){U(B,"altar",me.clone().add(new C(0,Ii,-.75)),.72);let V=new pr("#ff9a3c",14,9);V.position.set(Q.x,2.4,Q.z-.4),t.add(V),this.offs.push(On((ae,K)=>{V.intensity=14+Math.sin(K*13)*2.5+Math.sin(K*7.3)*2}))}else if(J.type==="warp")U($,"portal",me.clone().add(new C(0,Ii-.05,-.5)),.86);else if(J.type==="start_goal"){for(let V of[-1,1])this.stand(zw(V>0),.92,2.75,me.clone().add(new C(V*1.28,0,-.75)));le(Y("출","#a83226"),Q,.72)}else if(J.type==="treasure")U(Z,"chest",me.clone().add(new C(0,Ii,-.12)),.95);else if(J.type==="card")le(O,Q,.52);else if(J.type==="fwd"||J.type==="back"){let V=this.heading(J.id),ae=le(Gw(J.type==="fwd"),Q,.7);if(ae.rotation.y=Math.atan2(-V.x,-V.z)+(J.type==="back"?Math.PI:0),Rh.has(J.name)&&H){let K=le(H,Q,1.75,.022);this.offs.push(On(xe=>{K.rotation.y+=xe*.9}))}}else if(J.type==="event")if(Rh.has(J.name)&&H){let V=le(H,Q,1.75,.022);this.offs.push(On(ae=>{V.rotation.y+=ae*.9}))}else this.flag(me.clone().add(new C(-.75,0,-.75)),"#b3332a",2.3),this.flag(me.clone().add(new C(.6,0,-.95)),"#28518f",2),this.spears(me.clone().add(new C(.05,0,-1)));J.name&&this.label(J.place??J.name,Q,J.type==="center"?1.6:J.type==="start_goal"?1.25:.95)}let fe=[];for(let J of x)for(let Q=0;Q<=4;Q++)fe.push(J.a.clone().lerp(J.b,Q/4));let be=(J,Q,me)=>fe.every(Pe=>Math.hypot(Pe.x-J,(Pe.z-Q)*(Pe.z<Q?.42:1))>me),ce=[],De=(J,Q,me,Pe,V)=>{for(let ae=0,K=0;ae<J&&K<500;K++){let xe=(o()-.5)*r*2.75,ye=(o()-.5)*r*2.75;!be(xe,ye,Pe)||ce.some(([nt,Ge])=>Math.hypot(nt-xe,Ge-ye)<Pe*.8)||(ce.push([xe,ye]),U(Q,me,new C(xe,0,ye),V[0]+o()*(V[1]-V[0]),o()<.5),ae++)}};for(let J=-2;J<=2;J++)U(te,"mountain",new C(J*r*.52+o()*1.5,-.1,-r*1.24-Math.abs(J)*.3),1+o()*.35,J%2===0);De(5,W,"house",2.2,[.8,1]),this.beacon(ce,be,o),De(26,ie,"pine",1.75,[.7,1.15])}flag(e,t,i){let s=new qe(new Vn(.035,.045,i,8),new dn({color:"#5a3a20"}));s.position.copy(e).setY(i/2),s.castShadow=!0;let r=new qe(new cr(.07,.24,8),new Nn({color:"#e2bd62",metalness:.5,roughness:.35}));r.position.copy(e).setY(i+.1);let o=new vn(.95,.62,10,3).translate(.475,0,0),a=new qe(o,new dn({side:Jt,map:xt(96,64,u=>{u.fillStyle=t,u.fillRect(0,0,96,64),u.strokeStyle="#e8c56a",u.lineWidth=6,u.strokeRect(3,3,90,58),u.beginPath(),u.arc(48,32,12,0,7),u.stroke()})}));a.position.copy(e).setY(i-.36),a.castShadow=!0;let l=o.attributes.position,c=Float32Array.from(l.array);this.offs.push(On((u,d)=>{for(let h=0;h<l.count;h++)l.setZ(h,Math.sin(d*4+c[h*3]*5+e.x)*.1*c[h*3]);l.needsUpdate=!0})),this.group.add(s,r,a)}spears(e){for(let t=0;t<4;t++){let i=new Bt,s=new qe(new Vn(.025,.03,1.5,6),new dn({color:"#6b4526"})),r=new qe(new cr(.055,.26,6),new Nn({color:"#cfd6de",metalness:.7,roughness:.3}));s.position.y=.7,r.position.y=1.56,s.castShadow=!0,i.add(s,r),i.position.copy(e).add(new C((t-1.5)*.2,0,t%2*.16)),i.rotation.set((t%2-.5)*.25,0,(t-1.5)*-.17),this.group.add(i)}}beacon(e,t,i){for(let s=0,r=0;s<2&&r<300;r++){let o=(i()-.5)*this.R*2.4,a=(i()-.7)*this.R*1.8;if(!t(o,a,1.9)||e.some(([h,f])=>Math.hypot(h-o,f-a)<2))continue;e.push([o,a]),s++;let l=new dn({map:xt(256,128,h=>{h.fillStyle="#6e675c",h.fillRect(0,0,256,128);for(let f=0;f<5;f++)for(let p=0;p<9;p++){let x=125+(p*37+f*53)%46;h.fillStyle=`rgb(${x},${x-6},${x-18})`,h.beginPath(),h.roundRect(p*30-f%2*15+1,f*26+1,28,24,6),h.fill()}})}),c=new qe(new Vn(.62,.86,1.15,20),l),u=new qe(new Vn(.34,.5,.62,16),l);c.position.set(o,.57,a),u.position.set(o,1.45,a),c.castShadow=u.castShadow=c.receiveShadow=!0;let d=new qe(new cr(.24,.62,10),new Qt({color:"#ff9b38",transparent:!0,opacity:.92}));d.position.set(o,2.02,a),this.offs.push(On((h,f)=>{d.scale.set(1+Math.sin(f*11)*.12,1+Math.sin(f*9+1)*.2,1)})),this.group.add(c,u,d)}}mark(e,t){let i=xt(128,128,o=>{o.fillStyle=t==="blank"?"#5b3a68":t==="trap"?"#3a2413":"#8a1f18",o.beginPath(),o.arc(64,64,60,0,7),o.fill(),o.strokeStyle="#ffcf5c",o.lineWidth=6,o.setLineDash(t==="blank"?[]:[14,9]),o.stroke(),o.fillStyle="#fff3d2",o.textAlign="center",o.textBaseline="middle",o.font=`${t==="trap"?50:72}px "Demo Brush", "East Sea Dokdo", serif`,o.fillText({trap:"함정",blast:"화약",blank:"꽝"}[t],64,66)}),s=new qe(new $i(.6,40).rotateX(-Math.PI/2),new dn({map:i,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4})),r=t==="blank"?`b${e}`:`t${e}`;s.position.copy(this.pos(e)).setY(Ii+(t==="blank"?.02:.03)),this.group.add(s),this.marks.set(r,s)}sprung(e){let t=this.marks.get(`t${e}`);t&&(t.removeFromParent(),t.geometry.dispose(),this.marks.delete(`t${e}`))}glow(e){if(this.offLamp(),this.lamps.splice(0).forEach(i=>{i.removeFromParent(),i.traverse(s=>{let r=s;r.isMesh&&(r.geometry.dispose(),r.material.map?.dispose(),r.material.dispose())})}),!e.length)return;let t=[];for(let i of e){let s=this.pos(i),r=this.board.center===i?1.75:1,o=new Bt,a=new Qt({transparent:!0,depthWrite:!1,blending:Si,map:xt(128,128,h=>{let f=h.createRadialGradient(64,64,20,64,64,63);f.addColorStop(0,"rgba(255,214,110,.35)"),f.addColorStop(.62,"rgba(255,205,90,.95)"),f.addColorStop(1,"rgba(255,190,60,0)"),h.fillStyle=f,h.fillRect(0,0,128,128)})}),l=new qe(new vn(2.5*r,2.5*r).rotateX(-Math.PI/2),a);l.position.copy(s).setY(Ii+.03),l.renderOrder=2,t.push(a);let c=xt(330,64,h=>{h.fillStyle="rgba(88,42,6,.9)",h.beginPath(),h.roundRect(3,5,324,54,26),h.fill(),h.strokeStyle="#ffd76a",h.lineWidth=4,h.stroke(),h.fillStyle="#fff1c4",h.font='700 35px "Demo Body", "Gowun Batang", serif',h.textAlign="center",h.textBaseline="middle",h.fillText("딱 멈추면 지름길",165,34)}),u=new qe(new vn(3.1,.6),new Qt({map:c,transparent:!0,depthTest:!1}));u.rotation.x=-.75;let d=this.map.cells.some(h=>{if(h.type!=="fwd"&&h.type!=="back")return!1;let f=this.pos(h.id).sub(s);return Math.abs(f.x)<1.2&&f.z<0&&f.z>-3});u.position.copy(s).add(new C(0,d?.4:1,(d?1:-1.15)*r)),u.renderOrder=6,o.add(l,u),this.group.add(o),this.lamps.push(o)}this.offLamp=On((i,s)=>t.forEach(r=>{r.opacity=.36+.2*Math.sin(s*2.8)}))}trail(e){if(this.dots.splice(0).forEach(({m:o},a)=>{o.removeFromParent(),a<2&&(o.geometry.dispose(),o.material.dispose())}),this.leg=0,e.length<2)return;let t=new $i(.15,18).rotateX(-Math.PI/2),i=new Qt({color:"#fff6d2",transparent:!0,opacity:.95,depthWrite:!1}),s=new $i(.21,18).rotateX(-Math.PI/2),r=new Qt({color:"#4a2208",transparent:!0,opacity:.8,depthWrite:!1});for(let o=1;o<e.length;o++){let a=this.pos(e[o-1]),l=this.pos(e[o]),c=Math.max(3,Math.round(a.distanceTo(l)/.62));for(let u=1;u<=c;u++){let d=a.clone().lerp(l,u/c),h=o===e.length-1&&u===c;for(let[f,p,x]of[[s,r,.05],[t,i,.06]]){let m=new qe(f,p);m.position.copy(d).setY(Ii+x),m.scale.setScalar(h?2.4:1),m.renderOrder=4,this.group.add(m),this.dots.push({m,leg:o})}}}}passed(){this.leg++,this.dots.forEach(e=>{e.leg<=this.leg&&(e.m.visible=!1)})}label(e,t,i){let s=40+e.length*34,r=xt(s,60,a=>{a.fillStyle="rgba(30,18,12,.86)",a.beginPath(),a.roundRect(2,4,s-4,52,12),a.fill(),a.strokeStyle="#d9b35c",a.lineWidth=3,a.stroke(),a.fillStyle="#fbeecb",a.font='700 32px "Demo Body", "Gowun Batang", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,s/2,32)}),o=new qe(new vn(s/96,60/96),new Qt({map:r,transparent:!0,depthWrite:!1}));o.rotation.x=-.75,o.position.copy(t).add(new C(0,.3,i)),o.renderOrder=3,this.group.add(o)}};var gy=n=>[1,3,6].includes(n)?"이":"가";function yy(n,e,t,i){let s=ju(e,n,i);return s.length?`${n.endsWith("!")?"딱! ":""}${t>1?"주사위마다 ":""}${s.join("·")}${gy(s[s.length-1])} ${n.endsWith("!")?"더":"조금 더"} 잘 나와요`:"보통으로 굴려요"}function Bp(n,e,t){let i=ju(e,n,t);return`${n.endsWith("!")?"딱! ":""}${i.join("·")}${gy(i[i.length-1])==="이"?"을":"를"} 노려요`}var Op=n=>`${(n*100).toFixed(2)}%`;function Hp(n){let e=.5-n.mid/2,t=(i,s,r,o="")=>`<i class="${i}" style="left:${Op(s)};width:${Op(r-s)}">${o}</i>`;return`<div class="g-bar">${t("lo",0,e,"낮게")}${t("mi",e,1-e,"보통")}${t("hi",1-e,1,"높게")}${t("ed",0,n.edge)}${t("ed",1-n.edge,1)}<u class="g-pin"></u></div>`}function xy(n,e,t,i){return n.classList.add("ready"),new Promise(s=>{let r=-1,o=0,a=null,l="mid",c=0,u=()=>{if(cancelAnimationFrame(c),r=-1,!a)return;let p=a;a=null,e.classList.remove("aiming"),p.classList.add("out"),setTimeout(()=>p.remove(),180),i.close()},d=p=>{n.onpointerdown=n.onpointerup=n.onpointercancel=n.onclick=n.oncontextmenu=null,n.classList.remove("ready","held"),s(p)},h=()=>{if(!n.isConnected){u();return}let p=Ug(performance.now()-o,t);if(c=requestAnimationFrame(h),!a){if(performance.now()-o<=t.tap)return;a=document.createElement("div"),a.className="gauge",a.innerHTML=`<b></b>${Hp(t)}`,e.append(a),e.classList.add("aiming"),l="mid",f(),i.open()}a.querySelector(".g-pin").style.left=Op(p.at),p.zone!==l&&(l=p.zone,f(),i.zone(l),l.endsWith("!")&&ze("tap",{vol:.35}))},f=()=>{a.dataset.z=l,a.querySelector("b").textContent=i.say(l)};n.oncontextmenu=p=>p.preventDefault(),n.onpointerdown=p=>{if(!(!t||r>=0||p.button)){r=p.pointerId,o=performance.now(),l="mid",n.classList.add("held");try{n.setPointerCapture(r)}catch{}c=requestAnimationFrame(h)}},n.onpointercancel=p=>{p.pointerId===r&&(n.classList.remove("held"),u())},n.onpointerup=p=>{if(p.pointerId!==r)return;let x=a,m=x?l:"mid";if(!x){u(),d("mid");return}cancelAnimationFrame(c),n.onpointerdown=null,x.classList.add(m.endsWith("!")?"hit":"set"),m.endsWith("!")&&ze("lock",{vol:.9}),setTimeout(()=>{u(),n.isConnected&&d(m)},m.endsWith("!")?520:240)},n.onclick=()=>{r<0&&d("mid")}})}var vy={C01:{back:!0,face:[.33287,.62144,.23042,.18394],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1002,y:-.0162}},C03:{back:!0,face:[.3865,.53254,.22399,.17881],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0979,y:-.0219}},C05:{back:!0,face:[.42377,.509,.22064,.17614],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0647,y:.0052}},C07:{back:!0,sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1045,y:-.0222},face:[.38396,.53298,.2233,.17826]},C08:{back:!0,face:[.36585,.61831,.22891,.18353],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0885,y:-.0226}},C09:{back:!0,face:[.3916,.63022,.20286,.16195],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.093,y:-.0057}},C10:{back:!0,face:[.39236,.59316,.23018,.18375],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0845,y:-.0115}},C11:{back:!0,face:[.39404,.61994,.23074,.18519],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0839,y:-.0089}},C13:{back:!0,face:[.39263,.59296,.20594,.16439],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0813,y:-.0257}},C14:{back:!0,sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0843,y:-.0045},face:[.38615,.55375,.20644,.16568]},C15:{back:!0,face:[.42804,.59914,.21514,.17174],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0966,y:-.0084}},C17:{back:!0,face:[.38168,.60334,.22784,.18266],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0989,y:-.0127}},C18:{back:!0,face:[.39176,.52472,.2222,.17738],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0599,y:-6e-4}},C19:{back:!0,face:[.44251,.52639,.22325,.17917],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0797,y:-.001}},C20:{back:!0,face:[.38504,.55392,.22899,.1828],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0785,y:-.0229}},C21:{sheet:{cols:9,rows:3,walk:8,shoot:7,k:1.0907,y:.007},face:[.4131,.48665,.17194,.13799]},C22:{back:!0,face:[.40665,.60997,.2314,.18472],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.08,y:-.0012}},C23:{back:!0,face:[.3568,.61572,.23091,.18433],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1193,y:-.0089}},C25:{back:!0,face:[.42932,.55419,.18821,.15025],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0779,y:-.0027}},C26:{back:!0,face:[.37605,.59327,.23012,.1837],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0849,y:-.0081}},C29:{back:!0,face:[.38264,.59621,.22498,.1796],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0854,y:-.0259}},C30:{back:!0,face:[.38473,.51988,.22178,.17704],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0766,y:-.0245}},C31:{back:!0,face:[.42553,.61711,.2377,.18976],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0909,y:-.0056}}};var Kt=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},Sl=n=>new Promise(e=>setTimeout(e,n)),Fo={일반:1,매직:2,레어:3,유니크:4,전설:5},Oo=n=>`assets/demo/full/${n}.webp`,wl=n=>`assets/demo/sd/${n}.webp`,Ph=(n,e="0 0 48 48")=>`<svg viewBox="${e}" aria-hidden="true">${n}</svg>`,Ww=Ph('<circle cx="24" cy="24" r="20" fill="#c9973a" stroke="#6b4413" stroke-width="2.5"/><circle cx="24" cy="24" r="15.5" fill="none" stroke="#f3d587" stroke-width="2"/><path d="M17 17h14v14H17z" fill="#3a2210" stroke="#f3d587" stroke-width="2"/><path d="M24 7.5v5M24 35.500v5M7.5 24h5M35.5 24h5" stroke="#6b4413" stroke-width="3" stroke-linecap="round"/>'),M4=Ph('<path d="M8 14 26 6l14 10-4 12 4 8-14 6-6-8-10 2z" fill="#3f8a86" stroke="#173b3a" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 17 26 12l8 7-3 8-8-3-8 2z" fill="none" stroke="#a9e0d6" stroke-width="2" stroke-linejoin="round"/>'),$w={home:'<path d="M4 21C13 19 19 13 24 7c5 6 11 12 20 14l-3 5H7z" fill="#39424e" stroke="#f0d797" stroke-width="2" stroke-linejoin="round"/><path d="M10 26h28v14H10z" fill="#efe3c8" stroke="#6b2a1c" stroke-width="2.5"/><path d="M19 29h10v11H19zM24 29v11" fill="#b98a4e" stroke="#6b2a1c" stroke-width="2"/>',draw:'<path d="M7 21h34v19H7z" fill="#231512" stroke="#e2b85e" stroke-width="2.5"/><path d="M5 12h38v9H5z" fill="#7c211b" stroke="#e2b85e" stroke-width="2.5"/><circle cx="24" cy="22" r="5" fill="#e2b85e" stroke="#4a2c0c" stroke-width="1.5"/><path d="M12 33q4-6 8 0M28 33q4-6 8 0" fill="none" stroke="#8fd8cf" stroke-width="2.2" stroke-linecap="round"/>',card:'<path d="M11 10h26v28H11z" fill="#efe3c8" stroke="#7a5a2c" stroke-width="2"/><path d="M7 7h34v6H7zM7 35h34v6H7z" fill="#8d2b24" stroke="#e2b85e" stroke-width="2"/><circle cx="24" cy="21" r="4" fill="#2c1d14"/><path d="M16 32q8-9 16 0" fill="#2c1d14"/>',shop:'<path d="M6 19h36v5H6z" fill="#6b4413" stroke="#e2b85e" stroke-width="2"/><path d="M8 8h32l3 11H5z" fill="#2f7a6b" stroke="#e2b85e" stroke-width="2"/><path d="M16 8l-2 11M24 8v11M32 8l2 11" stroke="#efe3c8" stroke-width="3"/><circle cx="24" cy="33" r="9" fill="#c9973a" stroke="#5a3a10" stroke-width="2"/><path d="M21 30h6v6h-6z" fill="#3a2210"/>',game:'<path d="M16 4h16l3 8v29H13V12z" fill="#8a5a2f" stroke="#e2b85e" stroke-width="2.2"/><path d="M13 12h22" stroke="#3a2210" stroke-width="2.5"/><circle cx="19.5" cy="19" r="4" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><circle cx="28.5" cy="19" r="4" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><circle cx="20" cy="19.5" r="1.5"/><circle cx="28" cy="19.5" r="1.5"/><path d="M24 21l-3 6h6z" fill="#c8402f"/><path d="M18 31h12v5H18z" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><path d="M22 31v5M26 31v5" stroke="#3a2210" stroke-width="1.5"/>'},zp=n=>Ph($w[n]),by=Ph('<circle cx="24" cy="24" r="13" fill="none" stroke="#f0d797" stroke-width="6" stroke-dasharray="7 3.2"/><circle cx="24" cy="24" r="10" fill="#4a2a1c" stroke="#f0d797" stroke-width="3"/><circle cx="24" cy="24" r="3.5" fill="#f0d797"/>'),El=n=>`<i class="s-coins" aria-label="${n}">${Ww.repeat(Fo[n])}</i>`;function Gp(n,e={}){return`<button class="s-card t${Fo[n.tier]}${e.on?" on":""}${e.off?" off":""}${e.brush&&n.tier==="전설"?" br":""}" data-id="${n.id}" style="--tc:${ih[n.tier]}"><span class="s-art"><i style="background-image:url(${e.off?wl(n.id):Oo(n.id)})"></i></span>${e.brush&&n.tier==="전설"?'<b class="jeon" aria-label="전설"></b>':`<b class="s-tier">${n.tier}</b>`}${e.dol?`<b class="s-dol">${"◆".repeat(e.dol)}</b>`:""}${e.tag?`<b class="s-tag">${e.tag}</b>`:""}<span class="s-cap">${El(n.tier)}<b class="s-name">${e.off?"아직 못 만남":n.name}</b><small><em class="r-${n.role}">${n.role}</em>${n.nation}</small></span></button>`}var Xw=["shout","hurt","smile","sad"];function Vp(n,e,t=""){let i=Kt(`doll ${t}`,`<div class="d-in" style="--k:${qf(n)}"><img src="${wl(n)}" alt=""><i class="d-face"></i></div>`,e),s=i.querySelector(".d-face"),r=vy[n]?.face;if(r){let[o,a,l,c]=r;s.style.cssText=`left:${o*100}%;top:${(1-a-c)*100}%;width:${l*100}%;height:${c*100}%`}return{el:i,face:o=>{r&&(o&&(s.style.backgroundImage=`url(assets/demo/sd/${n}_f.webp)`,s.style.backgroundPositionX=`${Xw.indexOf(o)/3*100}%`),s.classList.toggle("on",!!o))}}}var _y=0;function Bo(n){document.querySelector(".s-note")?.remove();let e=Kt("s-note",n,document.body),t=++_y;Sl(1900).then(()=>{t===_y&&e.remove()})}function Qs(n,e,t=""){document.querySelector(".s-sheet")?.remove();let i=Kt(`s-sheet ${t}`,`<div class="sh-box" role="dialog" aria-label="${n}"><div class="sh-h"><h2>${n}</h2><button class="sh-x" aria-label="닫기">✕</button></div><div class="sh-b">${e}</div></div>`,document.body),s=()=>i.remove();return i.onclick=r=>{(r.target===i||r.target.closest(".sh-x"))&&s()},{el:i,close:s}}var My=(n,e,t)=>{let i=n.charCodeAt(n.length-1)-44032;return i>=0&&i<11172&&i%28?e:t},Wp=n=>n.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);var qw=n=>`<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="6" fill="#fffaf0" stroke="#5b3a1c" stroke-width="2"/>${{1:[[15,15]],3:[[8,8],[15,15],[22,22]],4:[[9,9],[21,9],[9,21],[21,21]],5:[[8,8],[22,8],[15,15],[8,22],[22,22]]}[n].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="2.7" fill="${n===1?"#c42a26":"#24202a"}"/>`).join("")}</svg>`,Sy=(n,e,t,i,s,r)=>`<div class="hp-s ${e}"><b>${n}</b>${qn(t)}<span class="hp-d">${i.map(qw).join("")}</span><span class="hp-w">${s.map(([o,a])=>`<i>${qn(o)}+${a}</i>`).join("")}</span><strong>${r}</strong></div>`,Tl=(n,e,t=7,i="#efe3c8")=>`<circle cx="${n}" cy="${e}" r="${t}" fill="${i}" stroke="#5b3a1c" stroke-width="2"/>`,Yw=`<svg class="hp-x" viewBox="0 0 300 190" aria-hidden="true"><defs><marker id="hg" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#c8402f"/></marker><marker id="hb" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#6d7f93"/></marker></defs>
<path d="M26 84H274M150 84V166" stroke="#cdb78a" stroke-width="13" stroke-linecap="round"/><path d="M168 84H262" stroke="#6d7f93" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#hb)"/><path d="M150 100V146" stroke="#c8402f" stroke-width="6" stroke-linecap="round" marker-end="url(#hg)"/>
${[26,67,108,192,233,274].map(n=>Tl(n,84)).join("")}${Tl(150,125)}${Tl(150,84,17,"#ffc93f")}${Tl(150,168,13,"#c8402f")}<g font-family="'Demo Body','Gowun Batang',serif" font-size="15" text-anchor="middle" fill="#2c1d14"><text x="150" y="56">가운데</text><text x="236" y="62" fill="#4d5f73">지나가면 곧장</text><text x="70" y="128" fill="#a3261d">딱 멈추면</text><text x="70" y="147" fill="#a3261d">꺾어서 지름길</text><text x="186" y="174">도착</text></g></svg>`,wy=(n,e,t,i,s,r)=>`<path d="M26 ${n}H274" stroke="#cdb78a" stroke-width="11" stroke-linecap="round"/>${[26,76,125,175,224,274].map(o=>Tl(o,n,o===e?15:8,o===e?i:o===t?"#ffc93f":"#efe3c8")).join("")}<path d="${e<t?`M${e-5} ${n-6}l7 6-7 6`:`M${e+5} ${n-6}l-7 6 7 6`}" fill="none" stroke="${s}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M${e} ${n-20}Q${(e+t)/2} ${n-52} ${t} ${n-14}" fill="none" stroke="${e<t?"#c8402f":"#5a4632"}" stroke-width="5" stroke-linecap="round" marker-end="url(#${e<t?"hr":"hm"})"/><text x="${e}" y="${n+34}">${r}</text>`,Zw=`<svg class="hp-x" viewBox="0 0 300 190" aria-hidden="true"><defs>${[["hr","#c8402f"],["hm","#5a4632"]].map(([n,e])=>`<marker id="${n}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="${e}"/></marker>`).join("")}</defs><g font-family="'Demo Body','Gowun Batang',serif" font-size="15" text-anchor="middle" fill="#2c1d14">${wy(56,76,224,"#f2c14a","#a3261d","역참 +3")}${wy(146,224,125,"#4b3828","#e8d3ae","진창 -2")}</g></svg>`,Lh=[["길게 눌러 굴리기",()=>`<div class="hp-g">${Hp(Ku)}</div>`,"'굴리기'를 <b>길게 누르면</b> 게이지가 오갑니다. 낮게 놓으면 1·2, 높게 놓으면 5·6처럼 끝의 두 눈이 조금 더 잘 나와요. 양 끝 반짝이는 자리는 조금 더! <b>짧게</b> 누르면 보통 주사위입니다."],["전투하는 법",()=>`<div class="hp-b">${Sy("공격","a","C21",[5,4,3],[["C30",2],["C11",3]],17)}<em>:</em>${Sy("방어","d","C19",[4,5,1],[["C14",3],["C13",1]],14)}</div>`,"길에서 만나면 싸웁니다. 나선 사람의 <b>주사위 합</b>에 함께 있는 두 사람의 <b>지능</b>을 더해 높은 쪽이 이겨요. 진 쪽은 <b>차이만큼 뒤로</b>, 많이 지면 출발점까지 밀립니다. 불리하면 <b>삼십육계</b> 한 장으로 비켜설 수 있고, 이기면 <b>전리품</b>을 얻기도 해요."],["가운데 칸을 노려요",()=>Yw,"가운데에 <b>딱 멈추면</b> 다음 차례에 도착 쪽으로 꺾어 빨리 갑니다. 지나치면 곧장 건너편으로 가요. 굴리기를 누르고 있으면 <b>몇 칸이 필요한지</b> 보입니다."],["역참과 진창",()=>Zw,"화살표 칸에 <b>딱 멈추면</b> 한 번 더 움직입니다. 밝은 <b>역참</b>은 말을 갈아타고 앞으로 3칸, 어두운 <b>진창</b>은 발이 빠져 뒤로 2칸. 옮겨 간 칸의 보물이나 지름길도 그대로 쓸 수 있고, 상대가 있으면 싸워요."],["카드와 필살기",()=>'<div class="hp-c" data-cards="축지법,함성,한 번 더"></div>',"아래의 손패에서 <b>솟아오른 카드</b>만 지금 쓸 수 있어요. 한 번 누르면 크게 보고, 한 번 더 누르면 씁니다. 싸우고 걷다 보면 <b>기세</b>가 차고, 다 차면 <b>필살기</b> 단추가 빛납니다. 안 쓰고 그냥 굴려도 괜찮아요."]];function kh(){return document.querySelector(".help")?.remove(),Ue.help=!0,nn(),new Promise(n=>{let e=Kt("help",'<div class="hp-box" role="dialog" aria-label="도움말"><div class="hp-pg"></div><div class="hp-f"><button class="hp-skip">건너뛰기</button><span class="hp-n"></span><button class="btn sm hp-next">다음</button></div></div>',document.body),t=0,i=()=>{e.remove(),n()},s=()=>{let[r,o,a]=Lh[t],l=t===Lh.length-1;e.querySelector(".hp-pg").innerHTML=`<h2>${r}</h2>${o()}<p>${a}</p>`,e.querySelectorAll("[data-cards]").forEach(c=>c.dataset.cards.split(",").forEach(u=>c.append(ki(u,92)))),e.querySelector(".hp-n").innerHTML=Lh.map((c,u)=>`<i class="${u===t?"on":""}"></i>`).join(""),e.querySelector(".hp-next").textContent=l?"알겠어요":"다음",e.querySelector(".hp-skip").style.visibility=l?"hidden":""};e.querySelector(".hp-next").onclick=()=>{++t<Lh.length?s():i()},e.querySelector(".hp-skip").onclick=i,s()})}var Ey={C21:["1545~1598 · 조선","임진왜란 때 조선 수군을 이끈 장수. 한산도와 명량에서 크게 이겼고, 노량에서 마지막까지 싸웠다. 싸움터에서 쓴 『난중일기』가 남아 있다."],C14:["1397~1450 · 조선 제4대 왕","백성이 쉽게 쓸 글자인 훈민정음을 만들었다. 집현전 학자들과 함께 과학, 농사, 음악을 두루 가꾸었다."],C07:["?~665년쯤 · 고구려","고구려 끝 무렵 나라의 군사와 정치를 이끈 대막리지. 당나라의 거듭된 침입에 맞섰다. 칼을 여러 자루 차고 다녔다고 전한다."],C05:["595~673 · 신라","가야 왕족의 후손으로 화랑을 거쳐 신라의 대장군이 되었다. 김춘추와 뜻을 모아 삼국 통일의 길을 열었다."],C10:["?~647 · 신라 제27대 왕","우리 역사에 처음으로 기록된 여왕. 첨성대와 황룡사 9층 목탑이 이때 세워졌다고 전한다."],C13:["1363~1452 · 조선","세종을 도와 오랫동안 영의정을 지낸 재상. 너그럽고 여러 사람의 말을 고루 들었다는 이야기가 많이 전한다."],C20:["948~1031 · 고려","문과에 급제한 문신이면서 일흔이 넘은 나이에 군사를 이끌었다. 1019년 귀주에서 거란군을 크게 물리쳤다."],C19:["1537~1599 · 조선","임진왜란 때 육지에서 싸운 장수. 1593년 행주산성에서 훨씬 많은 적을 막아 냈다."],C03:["?~660 · 백제","백제의 마지막을 지킨 장군. 황산벌에서 결사대 5천 명으로 신라군과 맞서 네 번을 이겼다고 전한다."],C26:["6~7세기 · 고구려","612년 수나라 대군을 깊숙이 끌어들인 뒤 살수에서 크게 이겼다. 적장에게 지어 보낸 시가 전한다."],C25:["?~846년쯤 · 통일신라","완도에 청해진을 세워 해적을 몰아내고, 당나라와 일본을 잇는 바닷길 무역을 이끌었다."],C18:["7세기 · 고구려","645년 안시성 싸움에서 당 태종의 군대를 막아 낸 성주로 전한다. 이름은 훨씬 뒤의 책에 처음 나온다."],C17:["942~998 · 고려","993년 거란의 장수 소손녕과 만나 말로써 군사를 물리고 강동 6주를 얻는 길을 열었다."],C11:["1325~1395 · 고려 말","화약 만드는 법을 알아내고 화통도감을 세우게 했다. 진포 싸움에서 화포로 왜구의 배를 물리쳤다."],C09:["1563~1589 · 조선","뛰어난 시를 남긴 시인. 세상을 떠난 뒤 동생 허균이 시를 모았고, 중국과 일본에서도 널리 읽혔다."],C29:["645~660 · 신라","열여섯 살의 화랑. 황산벌에서 홀로 적진에 거듭 뛰어들어 신라군의 마음을 일으켰다고 전한다."],C30:["1561~1597 · 조선","임진왜란 때 전라우수사로서 이순신과 함께 한산도를 비롯한 여러 바다 싸움에서 싸웠다."],C31:["2세기 · 고구려","고구려의 첫 국상으로 전한다. 들판을 비워 적을 지치게 하는 청야 전술로 좌원에서 한나라 군대를 이겼다."],C23:["1739~1812 · 조선 제주","객주를 열어 큰 상인이 되었다. 제주에 심한 흉년이 들자 재산을 내어 곡식을 사서 굶주린 이웃을 살렸다."],C01:["신라의 젊은이들","산과 들을 다니며 몸과 마음을 닦던 화랑의 무리. 이름은 남지 않았지만 나라의 큰일마다 함께했다."],C15:["가야의 병사","쇠를 잘 다루던 가야의 무사. 무덤에서 나온 판갑옷과 투구가 그 솜씨를 보여 준다."],C08:["고구려의 학생","372년에 세워진 고구려의 학교 태학에서 배우는 젊은이. 책과 붓으로 앞날을 준비한다."],C22:["고려의 병사","국경의 산길을 오가며 적의 움직임을 먼저 알아내던 병사. 활과 빠른 발이 자랑이다."]};var Ty=(n,e)=>t=>{t.innerHTML=`<div class="soon"><div class="soon-box"><h1>${n}</h1><b>준비 중</b><p>${e}</p></div></div>`},Gt={init:()=>{},dol:()=>0,has:()=>!0,top:()=>"",firstRun:null,reward:()=>"",dolInfo:()=>"",draw:Ty("위인 만나기","새로운 위인을 만나는 곳을 짓고 있습니다"),shop:Ty("저잣거리","가게 문을 열 준비를 하고 있습니다")};var oi,jt,Ho=["공격","방어","지능"],Ay=[["home","홈"],["draw","뽑기"],["card","내 카드"],["shop","상점"],["game","게임"]],Al=()=>oi.men.filter(n=>Gt.has(n.id)),ji=n=>oi.byId.get(n),Js=()=>Ue.parties[Ue.cur],Ry=()=>Ue.hero&&Gt.has(Ue.hero)&&ji(Ue.hero)?Ue.hero:Al()[0]?.id??oi.men[0].id;function Cy(n){oi=n,jt=document.getElementById("app"),Gt.init(oi,Yn),Ue.map>=oi.maps.length&&(Ue.map=0),qp()}function qp(){Ue.parties=Ue.parties.map(n=>[...new Set(n)].filter(e=>ji(e)&&Gt.has(e))),!Ue.parties[0].length&&Al().length>=3&&(Ue.parties[0]=Yp())}function Yp(){let n=[],e=Al();for(let t of Ho){let i=e.filter(r=>!n.includes(r)),s=i.find(r=>r.role===t)??i.find(r=>r.role==="솔로")??i[0];s&&n.push(s)}return n.map(t=>t.id)}var Dh=0;function Zp(){Li("home");let n=++Dh;Nh(),jt.className="st",jt.innerHTML="";let e=oi.men.filter(s=>s.tier==="전설"),t=Kt("st-bg","",jt);Kt("st-sh","",jt);let i=Kt("st-who","",jt);Kt("st-logo","<span>역사속의</span><b>주사위</b>",jt),Kt("st-tap","눌러서 시작",jt),Kt("st-ft","시제품",jt),(async()=>{for(let s=0;n===Dh;s++){let r=e[s%e.length],o=Kt("st-pic","",t);o.style.backgroundImage=`url(${Oo(r.id)})`,i.innerHTML=`${El(r.tier)}<b>${r.name}</b>`,await Sl(700),t.children.length>1&&t.firstElementChild.remove(),await Sl(3600)}})(),jt.onclick=()=>{jt.onclick=null,Dh++,Gt.firstRun&&!Ue.started?Py():(Ue.started=!0,nn(),Yn("home"))}}function Py(){Li("draw"),Nh(),jt.className="sg",jt.innerHTML="",Gt.firstRun(jt,()=>{Ue.parties[0]=Yp(),Ue.hero=Al()[0].id,nn(),Yn("card"),ll||Bo("이 기기에 저장이 안 되지만 놀이는 됩니다")})}function Nh(){document.body.classList.remove("playing"),document.querySelectorAll(".s-sheet,.s-note").forEach(n=>n.remove()),jt.onclick=null,jt.style.cssText=""}function Yn(n){if(Dh++,Nh(),Gt.firstRun&&!Ue.started)return Py();qp(),Li(n==="draw"||n==="shop"?n:n==="card"||n==="party"?"cards":"home"),jt.className=`sg pg-${n}`,jt.innerHTML="";let e=Kt("s-top","",jt),t=Kt("s-body","",jt),i=Kt("s-nav",Ay.map(([r,o])=>`<button data-go="${r}" class="${r===n||n==="party"&&r==="card"?"on":""}">${zp(r)}<span>${o}</span></button>`).join(""),jt,"nav"),s=()=>{e.innerHTML=`<button class="tp-me"><i style="background-image:url(${wl(Ry())})"></i><b>${Wp(Ue.name)}</b></button>${Gt.top()}<button class="tp-set" aria-label="설정">${by}</button>`,e.querySelector(".tp-me").onclick=e.querySelector(".tp-set").onclick=Qw};s(),e.addEventListener("refresh",s);for(let r of[e,i])r.addEventListener("click",o=>{let a=o.target.closest("[data-go]")?.dataset.go;a&&Yn(a)});({home:Jw,draw:Gt.draw,card:Kw,shop:Gt.shop,game:nE,party:tE})[n](t)}function Qw(){let n=Qs("설정",`<label class="set-n">이름<input maxlength="8" value="${Wp(Ue.name)}"></label><button class="btn ok">이름 저장</button><hr><div class="set-v"><label>배경음악<input type="range" min="0" max="100" data-v="bgm" value="${Math.round(Ue.snd.bgm*100)}"></label><label>효과음<input type="range" min="0" max="100" data-v="sfx" value="${Math.round(Ue.snd.sfx*100)}"></label><label class="set-o"><input type="checkbox"${Ue.snd.off?" checked":""}>소리 모두 끄기</label></div><hr><div class="set-t"><span>전투 보기</span><button data-t="full">원작 박자</button><button data-t="fast">빠르게</button></div><div class="set-t"><span>컴퓨터 차례</span><button data-p="slow">느긋하게</button><button data-p="normal">보통</button><button data-p="fast">빠르게</button></div><div class="set-t"><span>전설 컷신</span><button data-c="once">처음 한 번만</button><button data-c="always">늘</button><button data-c="off">끔</button></div><hr><button class="btn sm how">놀이 도움말 보기</button><hr><h3>만든 사람들</h3><p class="set-c">기획·음악: shingum08<br>개발: Claude와 Claude Code<br><b>국악기 음원: 국립국악원, 공공누리 제1유형(출처표시)</b><br>상점·내 카드 곡의 악기 소리: GeneralUser GS (S. Christian Collins)<br>효과음: Kenney (CC0)<br>전투 숫자 글꼴: Black Han Sans (SIL OFL 1.1)</p><hr><p>모든 기록은 이 기기 안에만 있습니다.</p><button class="btn sm wipe">처음부터 다시</button>`),e=n.el.querySelector("input"),t=n.el.querySelector(".wipe"),i=!1;n.el.querySelectorAll("[data-v]").forEach(d=>{d.oninput=()=>{Ue.snd[d.dataset.v]=+d.value/100,Lo()},d.onchange=()=>{nn(),d.dataset.v==="sfx"&&ze("stop")}});let s=n.el.querySelector(".set-o input");s.onchange=()=>{Ue.snd.off=s.checked,nn(),Lo()};let r=n.el.querySelectorAll("[data-t]"),o=()=>r.forEach(d=>{let h=d.dataset.t===Ue.tempo;d.classList.toggle("on",h),d.setAttribute("aria-pressed",String(h))});o(),r.forEach(d=>{d.onclick=()=>{Ue.tempo=d.dataset.t,nn(),o()}});let a=n.el.querySelectorAll("[data-p]"),l=()=>a.forEach(d=>{let h=d.dataset.p===Ue.pace;d.classList.toggle("on",h),d.setAttribute("aria-pressed",String(h))});l(),a.forEach(d=>{d.onclick=()=>{Ue.pace=d.dataset.p,nn(),l()}});let c=n.el.querySelectorAll("[data-c]"),u=()=>c.forEach(d=>{let h=d.dataset.c===Ue.cut;d.classList.toggle("on",h),d.setAttribute("aria-pressed",String(h))});u(),c.forEach(d=>{d.onclick=()=>{Ue.cut=d.dataset.c,nn(),u()}}),n.el.querySelector(".how").onclick=()=>{n.close(),kh()},n.el.querySelector(".ok").onclick=()=>{Ue.name=e.value.trim().slice(0,8)||"길손",nn(),n.close(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh"))},t.onclick=()=>{if(!i){i=!0,t.textContent="정말 다 지울까요? 한 번 더 누르면 지웁니다";return}a1(),Gt.init(oi,Yn),qp(),n.close(),Zp()}}var Ih={na:"b",da:"c"}[Pt.get("home")??""]??"a";function Jw(n){let e=Ry(),t=ji(e);jt.classList.add(`hm-${Ih}`),Ih==="a"?Kt("hm-pic",`<i style="background-image:url(${Oo(e)})"></i>`,n):Kt("hm-bg","",n),Ih==="c"&&Js().slice(1).forEach((d,h)=>Vp(d,n,`side s${h}`));let i=Vp(e,n,"hero"),s=Kt("hm-say","",n),r=Kt("hm-pl",`${El(t.tier)}<b>${t.name}</b><small>${t.nation} · ${t.role}</small>`,n);if(Ih!=="a")for(let[d,h]of Ay.slice(1))Kt(`hm-pin p-${d}`,`${zp(d)}<b>${h}</b>`,n,"button").onclick=()=>Yn(d);let o=Kt("btn big hm-go","게임 시작",n,"button");o.onclick=()=>Yn("game");let a=0,l=0,c=()=>{let d=++l;i.face(a++%2?"shout":"smile"),s.innerHTML=`<b>${t.name}</b>${yh(e)}`,s.classList.add("on"),i.el.classList.remove("hop"),i.el.offsetWidth,i.el.classList.add("hop"),Sl(3200).then(()=>{d===l&&(i.face(null),s.classList.remove("on"))})};i.el.onclick=c;let u=n.querySelector(".hm-pic");u&&(u.onclick=c)}var Ki={tier:"",role:"",nation:"",sort:"tier"},Ly={tier:["등급",(n,e)=>Mr.indexOf(e.tier)-Mr.indexOf(n.tier)],sum:["능력치",(n,e)=>e.statSum-n.statSum],name:["이름",(n,e)=>n.name.localeCompare(e.name,"ko")]},$p=(n,e,t)=>`<label class="fl">${t}<select data-f="${n}"><option value="">모두</option>${e.map(i=>`<option${Ki[n]===i?" selected":""}>${i}</option>`).join("")}</select></label>`,ky=()=>`<div class="fls">${$p("tier",[...Mr].reverse(),"등급")}${$p("role",[...Ho,"솔로"],"역할")}${$p("nation",[...new Set(oi.men.map(n=>n.nation))],"나라")}<label class="fl">정렬<select data-f="sort">${Object.entries(Ly).map(([n,[e]])=>`<option value="${n}"${Ki.sort===n?" selected":""}>${e}</option>`).join("")}</select></label></div>`,Iy=()=>oi.men.filter(n=>(!Ki.tier||n.tier===Ki.tier)&&(!Ki.role||n.role===Ki.role)&&(!Ki.nation||n.nation===Ki.nation)).sort((n,e)=>+Gt.has(e.id)-+Gt.has(n.id)||Ly[Ki.sort][1](n,e)||e.statSum-n.statSum);function Dy(n,e){n.addEventListener("change",t=>{let i=t.target,s=i.dataset.f;s&&(Ki[s]=i.value,e())})}var Ny=n=>`<div class="ptab"><button data-p="card" class="${n==="card"?"on":""}">카드 모음</button><button data-p="party" class="${n==="party"?"on":""}">파티 짜기</button></div>`,Uy=n=>n.querySelector(".ptab").addEventListener("click",e=>{let t=e.target.dataset.p;t&&Yn(t)});function Kw(n){n.innerHTML=`${Ny("card")}${ky()}<div class="cg-n"></div><div class="cg"></div>`,Uy(n);let e=n.querySelector(".cg"),t=()=>{let i=Iy();n.querySelector(".cg-n").textContent=`함께하는 위인 ${Al().length} / ${oi.men.length}`,e.innerHTML=i.length?i.map(s=>Gp(s,{off:!Gt.has(s.id),dol:Gt.dol(s.id),tag:Js().includes(s.id)?"파티":""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>'};t(),Dy(n,t),e.onclick=i=>{let s=i.target.closest("[data-id]")?.dataset.id;s&&jw(s,t)}}var Xp=(n,e)=>`<i class="dots ${e}">${Array.from({length:5},(t,i)=>`<u class="${i<n?"f":""}"></u>`).join("")}</i>`;function Fy(n,e){let t=ji(n),i=!!e||Gt.has(n),[s,r]=Ey[n]??["",""],o=ja.filter(a=>a.ids.includes(n));return Qs(i?t.name:"아직 못 만난 위인",`<div class="dt-art t${Fo[t.tier]}${i?"":" off"}${i&&t.tier==="전설"?" br":""}">${i&&t.tier==="전설"?`<i class="bk" style="background-image:url(${Oo(n)})"></i>`:""}<i style="background-image:url(${i?Oo(n):wl(n)})"></i>${i&&t.tier==="전설"?'<b class="jeon" aria-hidden="true"></b>':""}<div class="dt-cap">${El(t.tier)}<b>${t.tier}</b><span class="r-${t.role}">${t.role}</span><span>${t.nation}</span></div></div>
  <section class="dt-st"><div><b>공격</b>${Xp(t.atk,"a")}<em>${t.atk}</em></div><div><b>방어</b>${Xp(t.def,"d")}<em>${t.def}</em></div><div><b>지능</b>${Xp(t.intMax,"i")}<em>${t.intMin===t.intMax?t.intMin:`${t.intMin}~${t.intMax}`}</em></div><div><b>이동</b><span>주사위 ${t.move}개</span></div></section>
  ${At[n]?`<section><h3>필살기 <b class="sk-n">${At[n].name}</b></h3><p>${At[n].text} <small>${Sr[At[n].when]}에 씁니다.</small></p></section>`:""}${i&&!e?Gt.dolInfo(t):""}
  ${o.length?`<section><h3>짝</h3>${o.map(a=>{let l=ji(a.ids.find(c=>c!==n));return l?`<p class="pr">${qn(l.id)}<b>${a.name}</b> ${l.name}${My(l.name,"과","와")} 함께</p>`:""}).join("")}</section>`:""}
  ${i?`<section><h3>인물</h3><p class="when">${s}</p><p>${r}</p></section>${e?`<button class="btn sm ok back">${e} 정보로 돌아가기</button>`:`<div class="g-two"><button class="btn sm hero">대표 위인으로</button><button class="btn sm put">${Js().includes(n)?"파티에서 빼기":"파티에 넣기"}</button></div>`}`:'<p class="none">만나면 이야기가 열립니다</p>'}`,e?"dt fig":"dt")}function Oy(n,e,t){Fy(n,e).el.querySelector(".back").onclick=t}function jw(n,e){let t=ji(n),i=Fy(n);Gt.has(n)&&(i.el.querySelector(".hero").onclick=()=>{Ue.hero=n,nn(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh")),Bo(`${t.name} — 홈에서 기다립니다`)},i.el.querySelector(".put").onclick=()=>{let s=Js();if(s.includes(n))s.splice(s.indexOf(n),1);else if(s.length<3)s.push(n);else return i.close(),Yn("party"),Bo("자리가 찼습니다. 한 명을 먼저 빼 주세요");nn(),i.close(),e(),Bo(`파티 ${Ue.cur+1}: ${s.map(r=>ji(r).name).join(", ")||"비었음"}`)})}function eE(n){let e=n.map(i=>ji(i));return Ho.map(i=>{let s=e.findIndex(r=>r.role===i);return s<0?null:e.splice(s,1)[0]}).map(i=>i??e.shift()??null)}var By=n=>{let e=n.map(s=>ji(s)),t=el(e);if(t.length)return`<p class="bo on">${t.map(s=>`<b>${s.name}</b>`).join("")}<small>${t.some(s=>s.dice)?"전투 주사위":""}${t.some(s=>s.dice)&&t.some(s=>s.intLo||s.intTop)?"와 ":""}${t.some(s=>s.intLo||s.intTop)?"지능 굴림":""}${t.some(s=>s.intLo||s.intTop)?"이":"가"} 좋아집니다</small></p>`;let i=ja.filter(s=>s.ids.some(r=>n.includes(r))&&s.ids.every(r=>n.includes(r)||Gt.has(r))).slice(0,2);return`<p class="bo">${i.length?i.map(s=>`<span>${ji(s.ids.find(r=>!n.includes(r))).name} → 짝 <b>${s.name}</b></span>`).join(""):"함께 고르면 힘이 나는 짝이 있습니다"}</p>`},Hy=n=>`<div class="seats">${eE(n).map((e,t)=>`<button class="seat${e?"":" empty"}${e&&e.role===Ho[t]?" fit":""}" data-id="${e?.id??""}"><span class="r-${Ho[t]}">${Ho[t]}</span>${e?`${qn(e.id)}<b>${e.name}</b>`:"<em>＋</em><b>빈자리</b>"}</button>`).join("")}</div>`,zy=()=>`<div class="pk">${Ue.parties.map((n,e)=>`<button data-n="${e}" class="${e===Ue.cur?"on":""}">파티 ${e+1}<small>${n.length}명</small></button>`).join("")}</div>`;function tE(n){n.innerHTML=`${Ny("party")}<div class="pt"></div>${ky()}<div class="cg"></div>`,Uy(n);let e=n.querySelector(".pt"),t=n.querySelector(".cg"),i=()=>{let r=Js();e.innerHTML=`${zy()}${Hy(r)}${By(r)}<div class="g-two"><button class="btn sm auto">알아서 짜기</button><button class="btn sm play" ${r.length===3?"":"disabled"}>이 파티로 게임</button></div>`;let o=l=>ja.find(c=>c.ids.includes(l.id)&&c.ids.some(u=>u!==l.id&&r.includes(u)))?.name,a=Iy().filter(l=>Gt.has(l.id));t.innerHTML=a.length?a.map(l=>Gp(l,{on:r.includes(l.id),dol:Gt.dol(l.id),tag:o(l)?`짝 ${o(l)}`:""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>',e.querySelector(".auto").onclick=()=>{Ue.parties[Ue.cur]=Yp(),nn(),i()},e.querySelector(".play").onclick=()=>Yn("game")},s=r=>{let o=Js();if(o.includes(r))o.splice(o.indexOf(r),1);else if(o.length<3)o.push(r);else return Bo("세 명이 다 찼습니다. 한 명을 먼저 빼 주세요");nn();let a=n.scrollTop;i(),n.scrollTop=a};e.addEventListener("click",r=>{let o=r.target.closest("[data-n],[data-id]");o&&(o.dataset.n?(Ue.cur=+o.dataset.n,nn(),i()):o.dataset.id&&s(o.dataset.id))}),t.onclick=r=>{let o=r.target.closest("[data-id]")?.dataset.id;o&&s(o)},Dy(n,i),i()}function nE(n){let e=()=>{let t=Js();n.innerHTML=`<div class="gm"><h1>어느 판에서 겨룰까요</h1>${zy()}${Hy(t)}${By(t)}<div class="mg">${oi.maps.map((i,s)=>`<button class="mp${s===Ue.map?" on":""}" data-m="${s}"><span class="m-art" style="background-image:url(${i.art})">${i.svg}</span><b>${i.name}</b><small>${i.cells}칸 · ${i.note}</small></button>`).join("")}</div></div><div class="gm-go"><button class="btn big" ${t.length===3?"":"disabled"}>${t.length===3?"출발":"세 명을 골라 주세요"}</button></div>`,n.querySelector(".gm-go .btn").onclick=()=>{Nh(),oi.start(Ue.map,[...Js()])}};n.addEventListener("click",t=>{let i=t.target.closest("[data-n],[data-m],.seat");if(!i)return;if(i.dataset.n)Ue.cur=+i.dataset.n;else if(i.dataset.m)Ue.map=+i.dataset.m;else return Yn("party");nn();let s=n.scrollTop;e(),n.scrollTop=s}),e()}var Gy=n=>Gt.reward(n);var zo=null,Vy=(n,e)=>{let t=n.players.map(s=>n.remaining(s));return`지금 <b>${t.filter(s=>s<t[e]).length+1}등</b>${t.filter(s=>s===t[e]).length>1?"(함께)":""} · 도착까지 <b>${t[e]}칸</b>`};function Uh(n,e){let t=n.players[e].men,i=fn(t),s=pn(t),r=el(t),o=n.moveDice(n.players[e]),a=t.filter(c=>At[c.id]),l=Qs(wt[e],`<p class="if-now">${Vy(n,e)}</p><div class="if-men">${t.map(c=>`<button class="if-m t${Fo[c.tier]}" data-id="${c.id}" style="--tc:${ih[c.tier]}"><span class="if-face">${qn(c.id)}</span><b>${c.name}</b><small>${c.tier} · ${c.role}</small>
    <span class="if-st"><i><u>공격</u>주사위 ${c.atk}</i><i><u>방어</u>주사위 ${c.def}</i><i><u>지능</u>${c.intMin===c.intMax?c.intMin:`${c.intMin}~${c.intMax}`}</i></span>${c===i?'<em class="a">공격할 때 나섬</em>':""}${c===s?'<em class="d">막을 때 나섬</em>':""}</button>`).join("")}</div>
  <p class="if-tip">싸울 때 한 사람이 나서고, 나머지 두 사람은 지능을 보탭니다. 위인을 누르면 크게 볼 수 있습니다.</p>
  <dl class="if-dl"><dt>이동</dt><dd>주사위 ${o}개 (${o===1?`1~${n.rules.moveFaces}`:`2~${2*n.rules.move2Faces}`}칸)</dd><dt>짝</dt><dd>${r.length?r.map(c=>`<b>${c.name}</b> ${c.dice?"전투 주사위":""}${c.dice&&(c.intLo||c.intTop)?"와 ":""}${c.intLo||c.intTop?"지능이":"가"} 조금 더 잘 나옵니다`).join("<br>"):"걸린 짝이 없습니다"}</dd><dt>삼십육계</dt><dd>${n.players[e].evade}장 (전투를 한 번 피합니다)</dd><dt>카드</dt><dd>${n.players[e].hand.length}장${e?"":n.players[e].hand.length?` (${n.players[e].hand.join(", ")})`:""}</dd><dt>필살기</dt><dd>${a.length?`기세 <b>${Math.round(n.players[e].gauge)}%</b><br>${a.map(c=>`<b>${At[c.id].name}</b> ${c.name} · ${Sr[At[c.id].when]}`).join("<br>")}`:"필살기가 있는 위인이 없어 카드를 한 장 더 받았습니다"}</dd></dl>`,"info");l.el.style.setProperty("--pc",tn[e]),zo={el:l.el,g:n,i:e},l.el.querySelector(".if-men").onclick=c=>{let u=c.target.closest("[data-id]")?.dataset.id;u&&Oy(u,wt[e],()=>Uh(n,e))}}function Wy(){if(zo?.el.isConnected){let n=zo.el.querySelector(".if-now");n&&(n.innerHTML=Vy(zo.g,zo.i))}else zo=null}var Fh=()=>document.querySelectorAll(".s-sheet.info,.s-sheet.fig").forEach(n=>n.remove());function Oh(n,e,t){let i=/^(.*?)(\d+)$/.exec(n);return i?i[1]+J1(Number(i[2]),e,t):bh(n,e,t)}var zh=n=>n==="나"?"내가":Oh(n,"이","가"),$y={축지법:"주사위 대신 1~10칸",역마:"주사위 대신 4칸","천리 짚신":"두 턴 동안 한 칸씩 더",순풍:"이번에는 큰 눈만 나옴",길눈:"지나가는 갈림길에서도 꺾음","화친 서찰":"삼십육계 +1장",새옹지마:"앞 순위와 자리를 바꿈",함정:"이 칸에 함정을 숨김",흉년:"한 바퀴 동안 모두 전투 주사위 -1개","외적 침입":"칸에 외적을 세움","도깨비 장난":"이 칸의 효과가 사라져 꽝이 됨",함성:"전투 주사위 +1개","병법 베끼기":"상대 주사위의 절반을 더 굴림",병법서:"이번 판 내내 지혜 +1","홀수 부적":"상대 점수가 홀수면 마지막 주사위를 지움","짝수 부적":"상대 점수가 짝수면 마지막 주사위를 지움","홀수 도깨비":"상대 주사위 합이 홀수면 절반","짝수 도깨비":"상대 주사위 합이 짝수면 절반","모 아니면 도":"주사위 합이 짝수면 1.5배, 홀수면 절반","한 번 더":"가장 낮은 주사위를 다시 굴림",방패막이:"지면 절반만 밀림",구원병:"순위에 따라 점수 +1~+3",뒤바꾸기:"두 점수를 맞바꿔 이김","물귀신 작전":"이긴 쪽도 함께 밀려남","다시 한 판":"진 전투를 없던 일로","기세 북돋움":"기세 +25%","큰 기세":"기세 +50%",C29:"다음 공격의 주사위 +1개",C30:"막는 주사위가 늘어남",C23:"카드 1장을 얻음",C03:"이긴 쪽도 함께 밀려남",C18:"막는 주사위가 늘어남",C17:"싸우지 않고 비김",C11:"이 칸에 화약을 묻음",C09:"다음 전투의 지혜 +2",C25:"주사위 대신 1~10칸",C05:"상대 주사위의 절반을 더 굴림",C20:"상대 점수가 홀수면 마지막 주사위를 지움",C19:"진 전투를 없던 일로",C10:"이번에는 큰 눈만 나옴",C13:"삼십육계 +1장",C26:"상대 주사위 합이 짝수면 절반",C07:"두 차례 동안 공격 주사위 +2개",C21:"두 점수를 맞바꿔 이김",C14:"이번 전투의 지혜 +5"},Xy={"화친 서찰":"삼십육계 +1",C13:"삼십육계 +1","기세 북돋움":"기세 +25%","큰 기세":"기세 +50%"};function qy(n,e){let t=e.name,i=Array.from({length:e.n},(r,o)=>o),s=r=>i.filter(o=>o!==r);switch(n.t){case"move":return n.by?{who:n.player,what:n.by,so:`${n.steps<0?"뒤로":"앞으로"} ${Math.abs(n.steps)}칸`,amend:!0}:null;case"shortcut":return{who:n.player,what:"지름길",so:"도착 쪽으로 꺾음"};case"warp":return{who:n.player,what:"워프 문",so:"다른 문으로 순간이동"};case"slide":{let r=Math.abs(n.steps);return{who:n.player,what:n.place??(n.steps>0?"역참":"진창"),so:n.steps>0?`${n.place?n.place.includes("바람")?"바람을 타고":"물길을 타고":"말을 갈아타고"} 앞으로 ${r}칸`:`${n.place?"물살에 밀려":"발이 빠져"} 뒤로 ${r}칸`,hits:[[n.player,`${n.steps>0?"+":"-"}${r}칸`]]}}case"play":{let r=n.skill??n.card,o=n.foe;if(r==="헛소문")return{who:n.player,what:n.name,so:`${t(n.player)} 빼고 모두 기세 -25%`,hits:s(n.player).map(l=>[l,"기세 -25%"])};if(r==="흉년")return{who:n.player,what:n.name,so:$y[r],hits:i.map(l=>[l,"주사위 -1"])};if(r==="진흙탕"||r==="C31")return{who:n.player,what:n.name,so:`${t(o)}의 다음 이동 -2칸`,hits:[[o,"이동 -2"]]};if(r==="소매치기")return{who:n.player,what:n.name,so:`${t(o)}의 카드 1장을 가져옴`};let a=$y[r]??Ri.get(r)?.text??At[r]?.text??"";return n.secret&&n.player!==e.me?{who:n.player,what:"숨긴 카드",so:"전투에서 밝혀짐",hidden:{what:n.name,so:a}}:{who:n.player,what:n.name,so:a,...Xy[r]?{hits:[[n.player,Xy[r]]]}:{}}}case"evade":{if(!n.truce)return{who:n.player,what:"삼십육계",so:"싸움을 피함",hits:[[n.player,"삼십육계 -1"]]};let r=n.player===n.attacker?n.defender:n.attacker;return{who:n.player,what:"담판",so:`${Oh(t(r),"과","와")} 싸우지 않고 비김`,amend:!0,hits:[[n.attacker,"비김"],[n.defender,"비김"]]}}case"battle":{let r=n.result.attackerWins?n.attacker:n.defender,o=r===n.attacker?n.defender:n.attacker,a=n.cells??n.result.diff;return{who:r,what:"전투",so:`${t(o)}에게 이김${n.grudge?`, 둘 다 ${a}칸 뒤로`:a>=e.reset?", 출발점으로 보냄":`, ${a}칸 밀어냄`}`}}case"push":return{who:n.player,what:"밀려남",so:n.reset?"출발점으로":`${n.steps}칸 뒤로`,hits:[[n.player,n.reset?"출발점으로":`-${n.steps}칸`]],quiet:!0};case"void":return{who:n.player,what:"무효",so:"처음부터 다시 싸움"};case"tie":return{who:-1,what:"비김",so:`${n.score} 대 ${n.score}, 다시 굴림`};case"loot":return n.kind?{who:n.player,what:"전리품",so:n.kind==="evade"?"삼십육계 +1장":"카드 +1장",hits:[[n.player,n.kind==="evade"?"삼십육계 +1":"카드 +1"]]}:null;case"advance":return{who:n.player,what:"막아 냄",so:"한 칸 앞으로"};case"showdownWin":return{who:n.player,what:"결전 승리",so:"도착 쪽으로 더 나아감"};case"extraRoll":return{who:n.player,what:"승리",so:"한 번 더 굴림"};case"bounty":return{who:n.player,what:"현상금",so:`1등 ${Oh(t(n.target),"을","를")} 잡아 기세 +${n.gauge}%`,hits:[[n.player,`기세 +${n.gauge}%`]]};case"ki":return n.why==="tile"?{who:n.player,what:"태극 발판",so:`기세 +${e.tile}%`,hits:[[n.player,`기세 +${e.tile}%`]]}:null;case"gain":return n.why==="treasure"?{who:n.player,what:"보물상자",so:"카드 +1장",hits:[[n.player,"카드 +1"]]}:n.why==="steal"?{who:n.player,what:"소매치기",so:`${t(n.from)}의 카드 1장을 가져옴`,amend:!0,hits:[[n.player,"카드 +1"],[n.from,"카드 -1"]]}:{who:n.player,what:At.C23.name,so:"카드 1장을 얻음",amend:!0,hits:[[n.player,"카드 +1"]]};case"trap":return{who:n.player,what:n.big?"화약":"함정",so:`${n.owner===n.player?"제가 놓은 것에":`${zh(t(n.owner))} 숨긴 것에`} 걸려 ${n.big?"출발점으로":`${e.trap}칸 뒤로`}`};case"trade":return{who:n.player,what:"새옹지마",so:`${Oh(t(n.foe),"과","와")} 자리를 바꿈`,amend:!0,hits:[[n.player,"자리 바꿈"],[n.foe,"자리 바꿈"]]};case"finish":return{who:n.player,what:"도착",so:"판이 끝남"};case"roundCap":return{who:n.winner,what:"시간 끝",so:"도착에 가장 가까워 승리"};default:return null}}var Bh=class{constructor(e=12){re(this,"keep",e);re(this,"list",[])}add(e){let t=this.list[this.list.length-1];e.amend&&t&&t.who===e.who&&t.what===e.what?t.so=e.so:(this.list.push({...e}),this.list.length>this.keep&&this.list.shift())}reveal(){for(let e of this.list)e.hidden&&(Object.assign(e,e.hidden),delete e.hidden)}clear(){this.list.length=0}},Hh=class{constructor(e=.7,t=3){re(this,"min",e);re(this,"most",t);re(this,"cur",[]);re(this,"wait",[]);re(this,"t",0);re(this,"stay",0)}push(e,t){this.wait.push({x:e,s:t})}tick(e){this.t+=e;let t=!this.cur.length||this.t>=this.min*(1+(this.cur.length-1)*.5);if(this.wait.length&&t){let i=this.wait.splice(0,this.most);return this.cur=i.map(s=>s.x),this.stay=Math.max(this.min*(1+(i.length-1)*.5),...i.map(s=>s.s)),this.t=0,!0}return this.cur.length&&!this.wait.length&&this.t>=this.stay?(this.cur=[],!0):!1}get calm(){return!this.wait.length&&(!this.cur.length||this.t>=this.min)}clear(){this.cur=[],this.wait=[],this.t=0}};var Ur=[Mg,bg,Sg,wg],Zy=n=>n.name.replace(/ v\d+$/,""),iE=["처음이라면 여기부터","길이 짧고 자주 부딪힘","워프 문 열 개","가장 넓은 판"],Pl=Ag(Eg).sort((n,e)=>Mr.indexOf(e.tier)-Mr.indexOf(n.tier)||e.statSum-n.statSum),ts=new Map(Pl.map(n=>[n.id,n])),Rl=Fp[Pt.get("board")??""]??Fp.na,Ms=document.getElementById("app"),Es=document.getElementById("gl"),Il=(n,e="",t,i="div")=>{let s=document.createElement(i);return s.className=n,s.innerHTML=e,t?.append(s),s},js=(Pt.get("party")??"").split(",").filter(n=>ts.has(n)).slice(0,3),qo=Math.max(0,Ur.findIndex(n=>n.id===Pt.get("map")));function sE(n){return Ms.innerHTML="",Ms.className=n,document.body.classList.remove("playing"),Ms}function rE(n){let e=new Map(n.cells.map(t=>[t.id,t]));return`<svg viewBox="-1.15 -1.15 2.3 2.3">${n.cells.flatMap(t=>[...t.next,...t.shortcut!=null?[t.shortcut]:[]].map(i=>`<path d="M${t.x} ${t.y}L${e.get(i).x} ${e.get(i).y}"/>`)).join("")}${n.cells.map(t=>`<circle cx="${t.x}" cy="${t.y}" r="${t.type==="normal"?.035:.055}" class="${t.type}"/>`).join("")}</svg>`}var es=new Xu({canvas:Es,antialias:!0,powerPreference:"high-performance"});es.setPixelRatio(Math.min(devicePixelRatio,2));es.shadowMap.enabled=!0;es.shadowMap.type=gr;es.autoClear=!1;var li=new Ls;li.background=xt(8,256,n=>{let e=n.createLinearGradient(0,0,0,256);e.addColorStop(0,Rl.sky[0]),e.addColorStop(.5,Rl.bg),e.addColorStop(1,Rl.sky[1]),n.fillStyle=e,n.fillRect(0,0,8,256)});var Qn=new hn(34,1,.5,400),Mn=new Mh,Ln=new C,Ct={x:0,z:0,d:16,whole:!1},er=0,bs=0,ft=null,Ss=0;function Qy(){er=innerWidth,bs=innerHeight,es.setSize(er,bs,!1),Qn.aspect=er/bs,Qn.updateProjectionMatrix(),Mn.resize(er/bs)}addEventListener("resize",Qy);Qy();var ns=()=>ft?ft.R*2.5/(2*Math.tan(Qn.fov*Math.PI/360)*Math.min(Qn.aspect,.8)):40;function oE(){let n=Lt(.9,1.16,Math.min(1,Math.max(0,(Ct.d-mi)/Math.max(1,ns()-mi))));Qn.position.set(Ln.x,Math.sin(n)*Ct.d,Ln.z+Math.cos(n)*Ct.d),Qn.lookAt(Ln.x,0,Ln.z)}async function pi(n,e,t,i=420){let s={x:Ln.x,z:Ln.z,d:Ct.d};await pe(i,r=>{let o=Ve.io(r);Ln.x=Lt(s.x,n,o),Ln.z=Lt(s.z,e,o),Ct.d=Lt(s.d,t,o)})}var mi=21,Wo=(n,e=420)=>{let t=lt[n].root.position;return Ct.whole?pi(0,ft.R*.06,ns(),e):pi(t.x,t.z-.4,mi,e)},Ks=new Map,Cl=0,Dr=null,Wh=-1;Es.addEventListener("pointerdown",n=>{Wh=-1,Dr=Ks.size?null:{id:n.pointerId,x:n.clientX,y:n.clientY,t:n.timeStamp}});Es.addEventListener("pointermove",n=>{Dr&&Math.hypot(n.clientX-Dr.x,n.clientY-Dr.y)>=10&&(Dr=null)});Es.addEventListener("pointerup",n=>{let e=Dr;Dr=null,!(!e||e.id!==n.pointerId||n.timeStamp-e.t>300||!Yo||Mn.active)&&(Wh=aE(n.clientX,n.clientY))});Es.addEventListener("click",()=>{let n=Wh;Wh=-1,n>=0&&Yo&&!Mn.active&&Uh(Fe,n)});function aE(n,e){let t=-1,i=1e9;return lt.forEach((s,r)=>{let o=s.root.scale.x,a=x=>{let m=s.root.position.clone();return m.y+=x,m.project(Qn),[(m.x+1)/2*er,(1-m.y)/2*bs]},[l,c]=a(0),[,u]=a(2.5*o),d=Math.max(44,c-u),h=Math.max(44,d*.95),f=Math.abs(n-l),p=Math.abs(e-(c-d*.45));f<h/2&&p<d*.62&&Math.hypot(f,p)<i&&(i=Math.hypot(f,p),t=r)}),t}Es.addEventListener("pointerdown",n=>{Ks.set(n.pointerId,[n.clientX,n.clientY]),Cl=0});Es.addEventListener("pointermove",n=>{let e=Ks.get(n.pointerId);if(!e||!ft)return;let t=Ct.d*.62/bs;if(Ks.size===1){Ln.x-=(n.clientX-e[0])*t,Ln.z-=(n.clientY-e[1])*t*1.25;let i=ft.R*1.15;Ln.x=Math.max(-i,Math.min(i,Ln.x)),Ln.z=Math.max(-i,Math.min(i,Ln.z))}if(Ks.set(n.pointerId,[n.clientX,n.clientY]),Ks.size===2){let[i,s]=[...Ks.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);Cl&&(Ct.d=Math.max(9,Math.min(ns()*1.1,Ct.d*Cl/r))),Cl=r}});for(let n of["pointerup","pointercancel","pointerleave"])Es.addEventListener(n,e=>{Ks.delete(e.pointerId),Cl=0});Es.addEventListener("wheel",n=>{Ct.d=Math.max(9,Math.min(ns()*1.1,Ct.d*(1+n.deltaY*.001)))},{passive:!0});var Gh={frames:0,slow:0,t:0},Yy=performance.now(),Fr=Pt.get("turbo")==="1",Yo=!1;function lE(n){if(Mn.active){Mn.update(n/1e3),Mn.render(),Ss=Math.max(Ss,2);return}oE(),es.shadowMap.autoUpdate=Ss-- >0,es.clear(),es.render(li,Qn)}function Jy(n){let e=Math.min(100,n-Yy);Yy=n,Fr||(Wf(e),Yo&&!Sh&&(lE(e),Gh.frames++,Gh.t+=e,e>34&&Gh.slow++)),requestAnimationFrame(Jy)}requestAnimationFrame(Jy);if(Fr){let n=new MessageChannel;n.port1.onmessage=()=>{Wf(33),n.port2.postMessage(0)},n.port2.postMessage(0)}var Go=!1,Ky=Fn(1),Fe,lt=[],kt=[],jy=nh(),Vt,gn=0,Vo=null,$o=[],Xo=null,Zo=new Hh,$h=new Bh,ws=[],cE={slow:1.55,normal:1,fast:.6},Ll=n=>n===0&&!mn?1:cE[Ue.pace],Xh=0;On(n=>{Mn.active||!Vt?.isConnected||Zo.tick(n)&&uE()});function uE(){let n=Vt.querySelector(".toast"),e=Zo.cur;n.classList.toggle("on",e.length>0),e.length&&(n.innerHTML=e.map(t=>t.who===-2?`<div class="n1">${t.what}</div>`:`<div class="n2${e.length>1?" sm":""}"><b>${t.who<0?"":`<i style="--pc:${tn[t.who]}">${wt[t.who]}</i>`}${t.what}</b><span>${t.so}</span></div>`).join(""))}async function hE(){for(;!Zo.calm&&Vt?.isConnected;)await new Promise(n=>{let e=On(()=>{e(),n()})})}var dE=()=>({me:mn?-1:0,n:Fe.players.length,name:n=>wt[n],trap:Fe.rules.power.trap,tile:Fe.rules.power.ki.tile,reset:Fe.rules.resetAt});function fE(n){(n.t==="battle"||n.t==="evade"||n.t==="void")&&$h.reveal();let e=qy(n,dE());return e?(e.quiet||$h.add(e),e.hits&&!(n.t==="evade"&&!n.truce)&&ex(e.hits),e):null}function ex(n){for(let[e,t]of n){let i=Vt.querySelector(`.chip[data-i="${e}"]`);if(!i)continue;let s=i.getBoundingClientRect(),r=Vt.querySelectorAll(`.hit[data-i="${e}"]`).length,o=Il("hit",t,Vt);o.dataset.i=String(e),o.style.left=`${s.left+s.width/2}px`,o.style.top=`${s.bottom+4+r*24}px`,o.style.setProperty("--pc",tn[e]),setTimeout(()=>o.remove(),1700)}}var ai=(n,e=1100)=>{n&&Zo.push(n,e/1e3)};function pE(){let n=$h.list;Qs("지난 일",n.length?`<ol class="past">${n.map((e,t)=>`<li${t===n.length-1?' class="last"':""}><i style="--pc:${e.who<0?"#7a5f42":tn[e.who]}">${e.who<0?"모두":wt[e.who]}</i><b>${e.what}</b><span>${e.so}</span></li>`).join("")}</ol><p class="past-n">맨 아래가 방금 일어난 일입니다.</p>`:"<p>아직 일어난 일이 없습니다.</p>","info past-s").el.style.setProperty("--pc","#8d2b24")}var Zn={battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:0},Vh=[],kl=new Map;function mE(n){let e=n.result.rolls[n.result.rolls.length-1],t=n.result.attackerWins,[i,s]=t?[e.a,e.d]:[e.d,e.a];for(let[r,o]of[[e.a,n.attacker],[e.d,n.defender]])vh(r,Fe.players[o].men).forEach((a,l)=>{let c=kl.get(a.man.id)??{name:a.man.name,player:o,turned:0,points:0};c.points+=a.value,!l&&r===i&&_h(i,s)&&c.turned++,kl.set(a.man.id,c)})}async function Qo(n){Mn.init(es,!Fr);let e=++gn;Fh(),Zo.clear(),$h.clear(),lt.forEach(f=>f.dispose()),lt=[],ft?.dispose(),js.length<3&&(js=ol(Pl,new Set,Fn(Date.now()>>>0)).map(f=>f.id));let t=Ur[qo],i=Rg(t),s=n??(Pt.get("seed")?Number(Pt.get("seed")):Tg(String(Date.now()))),r=Fn(s^2654435769),o=new Set(js),a=Go&&!mn&&Ue.plays<5;$o=[],Xo=null,Fe=new th(i,wt.map((f,p)=>({name:f,human:p===0&&!mn,...a?{level:"easy"}:{},men:p?ol(Pl,o,r):js.map(x=>({...ts.get(x),dol:Gt.dol(x)}))})),s,Vg(rl.p047e.rules,{power:{easy:a}})),ws=Fe.players.map(f=>f.evade),Ky=Fn(s^1370162299),ft=new Ch(t,i,Rl,s),li.add(ft.group),Ss=240,Object.assign(Zn,{battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:_e.now}),kl.clear(),jy=nh(),ry(),kt=Fe.players.map(()=>t.start),lt=Fe.players.map(f=>new ko(f.men,1.85,tn[f.index],.38)),lt.forEach((f,p)=>{li.add(f.root),f.root.position.copy(Dl(p,t.start)),f.root.scale.setScalar(qh(p))}),Li("board",t.id.replace(/_v\d+$/,""));let l=sE("play");document.body.classList.add("playing"),Yo=!0,Ct.whole=!1,Ln.set(0,0,0),Ct.d=ns(),Vt=Il("hud",`<div class="chips"></div><div class="toast"></div><div class="panel"><button class="now" aria-label="지난 일 보기"></button><button class="roll" aria-label="주사위 굴리기">${yE}<span>굴리기</span></button><button class="btn sm zoom">전체 보기</button></div><button class="btn sm quit">나가기</button><button class="btn sm mute" aria-label="소리 켜기·끄기">${fp()}</button>`,l);let c=Vt.querySelector(".mute");c.onclick=()=>{C1(),c.innerHTML=fp()},Vo=mn?null:new Ah(Vt,Fe);let u=Vt.querySelector(".quit"),d=0;if(u.onclick=()=>{if(performance.now()-d<3e3){ix();return}d=performance.now(),u.textContent="정말 나갈까요?",setTimeout(()=>{u.textContent="나가기"},3e3)},Vt.querySelector(".zoom").onclick=f=>{Ct.whole=!Ct.whole,f.target.textContent=Ct.whole?"확대":"전체 보기",Wo(Fe.over?0:Fe.current,380)},Vt.querySelector(".now").onclick=pE,Vt.querySelector(".chips").onclick=f=>{let p=f.target.closest(".chip");p&&Uh(Fe,Number(p.dataset.i))},Hn(),Nr(Zy(t),1200),await Ee(750),e!==gn||(await pi(lt[0].root.position.x,lt[0].root.position.z,mi,800),Go&&!Ue.help&&!mn&&(await kh(),e!==gn))||!mn&&(await oy(Fe.players[0].hand,Fe.players[0].evade),e!==gn))return;let h=!0;for(;!Fe.over&&e===gn;){let f=Fe.current;if(Xh=f,_e.slow=Ll(f),ws=Fe.players.map(p=>p.evade),Hn(f),Wo(f),await Ee(300),ci(f,f===0&&!mn?"내 차례입니다":"주사위를 굴립니다"),ft.glow(Fe.shortcutsAhead(Fe.players[f])),f===0&&!mn&&(h&&Fe.gaugeOpen(Fe.players[0])&&Nr("길게 누르면 노릴 수 있어요",1800),h=!1),await Jp(Xt,e),e!==gn||(ws=Fe.players.map(p=>p.evade),Hn(f),await hE(),await Ee(180),_e.slow=1,e!==gn))return}e===gn&&await EE()}async function Jp(n,e=gn,t){let i=[],s=Fe.turnSteps(n,i),r=0,o=s.next();for(;;){let a=o.done?void 0:o.value;for(;r<i.length;r++)if(await xE(i[r],i[r+1]??a),e!==gn)return i;if(!a)return i;let l=t?.(a);if(l===void 0&&(l=a.player===0&&!mn?await gE(a):"kind"in a?eh(Fe,a)??(a.when==="move"?{roll:Bg(Fe,Fe.players[a.player],Ky)}:null):wr(Fe,a)),e!==gn)return i;typeof l=="object"&&l&&"roll"in l&&l.roll!==Xt&&ci(a.player,Bp(l.roll,Kp(a.player),Fe.rules.gauge)),o=s.next(l)}}async function gE(n){if(Mn.active||(_e.slow=1),!("kind"in n))return tx(n);if(n.when!=="move")return Up(Fe,n);let e=Vt.querySelector(".roll"),t=await Promise.race([jp().then(i=>({roll:i})),...Vo?[Vo.open(n)]:[]]);return Vo?.close(),t&&"roll"in t||(e.onpointerdown=e.onpointerup=e.onpointercancel=e.onclick=null,e.classList.remove("ready","held")),t}async function tx(n){let e=fn(Fe.players[n.attacker].men),t=pn(Fe.players[n.defender].men),i=(o,a,l,c)=>`<div style="--pc:${tn[a]}"><i>${wt[a]} · ${o}</i>${qn(l.id)}<b>${l.name}</b><u>주사위 ${c}개</u></div>`,s=Il("ev-ask",`<h2>${n.tie?"비겼어요! 다시 싸울까요?":"싸울까요?"}</h2><div class="ev-two">${i("공격",n.attacker,e,e.atk)}<em>대</em>${i("방어",n.defender,t,t.def)}</div><div class="ev-b"><button class="btn ev-go"><span>싸운다</span></button><button class="btn ev-no">${kr}<span>삼십육계<small>남은 ${Fe.players[0].evade}장</small></span></button></div>`,document.body);ze("t1",{vol:.5});let r=await new Promise(o=>{s.querySelector(".ev-go").onclick=()=>o(!1),s.querySelector(".ev-no").onclick=()=>o(!0),pe(3e3,a=>s.style.setProperty("--k",String(1-a))).then(()=>o(!1))});return s.remove(),r}var yE='<svg viewBox="0 0 100 100"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9ba"/></linearGradient></defs><path d="M50 8 90 28 50 50 10 28Z" fill="url(#dg)"/><path d="M10 28 50 50V94L12 72Z" fill="#e2cfab"/><path d="M90 28 50 50V94L88 72Z" fill="#c5ab80"/><path d="M50 8 90 28V72L50 94 10 72V28Z M10 28 50 50 90 28M50 50V94" fill="none" stroke="#7a5a2c" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="50" cy="29" rx="9" ry="5.4" fill="#c42a26"/><g fill="#24202a"><ellipse cx="22" cy="46" rx="4" ry="5.6"/><ellipse cx="38" cy="75" rx="4" ry="5.6"/><ellipse cx="62" cy="62" rx="4" ry="5.6"/><ellipse cx="70" cy="66" rx="0" ry="0"/><ellipse cx="78" cy="46" rx="4" ry="5.6"/><ellipse cx="62" cy="80" rx="4" ry="5.6"/><ellipse cx="78" cy="68" rx="4" ry="5.6"/></g></svg>',Kp=n=>Fe.moveDice(Fe.players[n])===1?Fe.rules.moveFaces:Fe.rules.move2Faces;function jp(n=!1){let e=Fe.players[0],t=Fe.rules,i=Fe.moveDice(e),s=null;return xy(Vt.querySelector(".roll"),Vt,!n&&Fe.gaugeOpen(e)?t.gauge:null,{say:r=>yy(r,Kp(0),i,t.gauge),open:()=>{let r=Er(Fe,e),a=[lt[0].root.position,...r.map(g=>ft.pos(g.node))],l=a.map(g=>g.x),c=a.map(g=>g.z),u=Math.min(...l),d=Math.max(...l),h=Math.min(...c),f=Math.max(...c),p=2*Math.tan(Qn.fov*Math.PI/360),x=Math.min(ns()*1.1,Math.max(mi,(d-u+5.4)/(p*Qn.aspect),(f-h+4)/(p*.55))),m=Ct.whole?ns():x;s=new fh(ft,r,i===1?t.moveFaces:t.move2Faces,i,t.gauge,Math.min(1.5,Math.max(1,m/27))),Ct.whole||pi((u+d)/2,(h+f)/2+x*p*.1,x,260)},zone:r=>s?.zone(r),close:()=>{s?.dispose(),s=null}})}function ci(n,e){Vt.querySelector(".now").innerHTML=`<b style="--pc:${tn[n]}">${wt[n]}</b><span>${e}</span><small>라운드 ${Fe.round}/${Fe.roundCap} · <u>지난 일</u></small>`}function Nr(n,e=900){Zo.push({who:-2,what:n,so:""},e/1e3)}function Hn(n=-1){if(!Fr&&Ue.cut!=="off"){for(let i of Fe.players)if(i.gauge>=60)for(let s of i.men)No.has(s.id)&&bl(s.id,"short")}let e=Fe.players.map(i=>Fe.remaining(i)),t=Math.min(...e);dp(t),Wy(),Vo?.paint(),Vt.querySelector(".chips").innerHTML=Fe.players.map((i,s)=>`<button class="chip${s===n?" cur":""}" data-i="${s}" aria-label="${wt[s]} 정보" style="--pc:${tn[s]}"><span class="trio">${i.men.map(r=>qn(r.id)).join("")}</span>${e[s]===t&&e.some(r=>r>t)?'<em class="top">1등</em>':""}<div><b>${wt[s]}</b><span>${e[s]}칸</span></div><s class="tks" aria-label="삼십육계 ${ws[s]??i.evade}장">${kr}${ws[s]??i.evade}</s><u class="hc" aria-label="카드 ${i.hand.length}장">${i.hand.length}</u>${i.men.some(r=>At[r.id])?`<i class="kb${i.gauge>=Fe.rules.power.cost?" full":""}" style="--g:${i.gauge}%" aria-label="기세 ${Math.round(i.gauge)}%"></i>`:""}</button>`).join("")}function Dl(n,e){let t=ft.pos(e),i=kt.map((o,a)=>[o,a]).filter(([o])=>o===e).map(([,o])=>o),s=i.indexOf(n),r=i.length;if(r>1&&s>=0){let o=r>2?.85:.8;t.x+=r>2?s%2?o:-o:s?o:-o,t.z+=r>2?s>1?.75:-.45:s?.2:-.1}return t}function qh(n){let e=kt.filter(t=>t===kt[n]).length;return e>2?.66:e>1?.74:1}var _s=()=>Promise.all(lt.map((n,e)=>{let t=Dl(e,kt[e]),i=n.root.position.clone(),s=n.root.scale.x,r=qh(e);return n.front(),i.distanceTo(t)>.02||Math.abs(r-s)>.01?pe(140,o=>{n.root.position.lerpVectors(i,t,Ve.io(o)),n.root.scale.setScalar(Lt(s,r,Ve.io(o)))}):null}));async function xE(n,e){let t=e&&"attacker"in e&&e.node!==void 0?{attacker:e.attacker,node:e.node}:null;Mn.active||(_e.slow=Ll(Xh));let i=fE(n);switch(n.t){case"move":{let s=lt[n.player],r=s.root.position.clone(),o=n.dice.length>1?5:6,a=[kt[n.player],...n.path];t?.attacker===n.player&&t.node!==a[a.length-1]&&a.push(t.node),Ss=120;let l=n.dice.map(c=>$1(c,o,o===5?1.5:1.3));if(l.forEach(c=>li.add(c.mesh)),await Promise.all(l.map((c,u)=>X1(c,new C(r.x-3.6,3.2,r.z+3.2),new C(r.x+.5+u*1.9-(l.length-1)*.95,1.05,r.z+2.35+u*.2),900+u*90,{height:2.6,turns:4,onBounce:()=>ze("bounce",{rate:.9}),onStop:()=>ze("stop",{vol:.9})}))),n.by&&ai(i,1e3),ci(n.player,`${n.steps<0?"뒤로 ":""}<em>${Math.abs(n.steps)}</em>칸${n.dice.length>1||n.plus?` (${[...n.dice,...n.by&&n.plus?[n.steps-n.plus]:[]].join(" + ")}${n.plus?`${n.plus>0?" +":" -"} ${Math.abs(n.plus)}`:""})`:""}`),n.eye&&Nr("길눈! 갈림길에서 꺾습니다",900),ft.trail(a),!Ct.whole){let c=ft.pos(a[a.length-1]),u=Math.hypot(c.x-r.x,c.z-r.z);pi((r.x+c.x)/2,(r.z+c.z)/2,Math.min(ns(),Math.max(mi,(u+5)/(2*Math.tan(Qn.fov*Math.PI/360)*Math.min(Qn.aspect,1)))),300)}await Ee(560),pe(220,c=>l.forEach(u=>u.mesh.scale.setScalar(u.size*(1-c)))).then(()=>l.forEach(c=>c.mesh.removeFromParent()));for(let c of n.path){kt[n.player]=c;let u=ft.pos(c);Ct.whole||pi(u.x,u.z-.4,mi,250),await s.step(u,250),ft.passed()}ft.trail([]),ft.glow([]),s.land(),await _s();break}case"shortcut":{let s=lt[n.player];ai(i),await s.cheer(1);break}case"advance":{ze("t1",{vol:.6}),ai(i),ci(n.player,"방어에 성공해 한 칸 전진"),kt[n.player]=n.to;let s=ft.pos(n.to);Ct.whole||pi(s.x,s.z-.4,mi,300),await lt[n.player].step(s,340),await _s(),await Ee(220);break}case"warp":{ze("t3",{vol:.6});let s=lt[n.player],r=ft.pos(n.to);ai(i),await pe(380,o=>{let a=1-Ve.in(o);s.root.scale.setScalar(Math.max(.01,a)),s.hop(0,0,o*12)}),kt[n.player]=n.to,s.root.position.copy(r),s.front(),Ct.whole||await pi(r.x,r.z,mi,380),await pe(340,o=>{s.root.scale.setScalar(Math.max(.01,Ve.back(o))),s.hop(0,0,(1-o)*8)}),s.root.scale.setScalar(1),s.rest(),await _s();break}case"slide":await vE(n,i);break;case"clash":await SE(n);break;case"battle":await wE(n,e&&"t"in e&&e.t==="loot"?e:void 0);break;case"flip":await Mn.swap(nx==="C21");break;case"void":{let s=Xo;Xo=null,s?.go(null),await s?.done;break}case"play":await ME(n,i);break;case"ki":Hn(Fe.current),n.why==="tile"&&(ze("t3",{vol:.4}),ai(i),await Ee(350));break;case"gain":{let s=n.why==="steal"?`${wt[n.from]}에게서 한 장 가져왔습니다`:n.why==="skill"?"곳간에서 카드를 얻었습니다":"보물상자에서 카드를 얻었습니다";await Th(n.player===0&&!mn?n.card:null,n.player,s,(n.player===0?1100:900)*Ll(n.player),"카드 +1장"),Hn(Fe.current);break}case"trap":{ft.sprung(n.node);let s=ft.pos(n.node);ze(n.big?"bigdrum":"heavy",{vol:.9});for(let r of[-.6,0,.6])Ht.smoke(li,new C(s.x+r,.5,s.z+.4),n.big?2.6:1.7);n.big&&Ht.burst(li,new C(s.x,1.1,s.z+.4),2.6),ai(i,1400),await Ee(420);break}case"trade":{let[s,r]=[n.player,n.foe],[o,a]=[lt[s].root.position.clone(),lt[r].root.position.clone()];ai(i,1500),ze("whoosh",{vol:.8}),[kt[s],kt[r]]=[kt[r],kt[s]],await pe(720,l=>{let c=Ve.io(l),u=Math.sin(l*Math.PI)*2.2;lt[s].root.position.lerpVectors(o,a,c),lt[r].root.position.lerpVectors(a,o,c),lt[s].hop(u),lt[r].hop(u*.6)});for(let l of[s,r])lt[l].rest();await _s(),Hn(Fe.current),await Wo(s,260);break}case"blank":ft.mark(n.node,"blank");break;case"loot":n.kind&&(n.kind==="evade"&&ws[n.player]++,Hn(Fe.current));break;case"tie":Nr(`${n.score} 대 ${n.score}, 비겼어요!`),await Ee(500);break;case"evade":await bE(n);break;case"extraRoll":ai(i),ci(n.player,"한 번 더 굴립니다"),await Wo(n.player,300),n.player===0&&!mn&&await jp(!0);break;case"bounty":n.player===0&&Zn.bounty++,ai(i),await Ee(600);break;case"showdownWin":ai(i),kt[n.player]=n.to,await lt[n.player].step(ft.pos(n.to),380),await _s();break;case"push":{let s=lt[n.player],r=s.root.position.clone();kt[n.player]=n.to;let o=Dl(n.player,n.to);s.feel("hit");let a=await _E(n.steps,s),l=Math.min(1e3,480+n.steps*45);pi(o.x,o.z,Ct.whole?ns():mi,l),await pe(l,c=>{s.root.position.lerpVectors(r,o,Ve.out(c)),a(c),s.hop(Math.sin(c*Math.PI)*1.9,c*Math.PI*2*(o.x<r.x?1:-1))}),s.rest(),await s.land(),s.feel("lose"),Ee(900).then(()=>s.feel("base")),await _s();break}case"finish":ze("bigdrum",{flat:!0}),ze("bigdrum",{delay:.32,flat:!0}),ze("t5",{vol:.7,delay:.5}),Nr(`${wt[n.player]} 도착!`,1500),lt[n.player].feel("win"),await lt[n.player].cheer(3);break;case"roundCap":Nr("시간이 다 되었습니다",1200),await Ee(900);break}}async function vE(n,e){let t=lt[n.player],i=n.steps>0,s=r=>{let o=ft.pos(r);for(let a of[-.5,.5])Ht.smoke(li,new C(o.x+a,.35,o.z+.4),i?1.3:1.8)};ai(e,1300),ci(n.player,`${i?"앞으로":"뒤로"} <em>${Math.abs(n.steps)}</em>칸 더`),ze(i?"t3":"heavy",{vol:.6}),Ss=Math.max(Ss,150),ft.trail([n.from,...n.path]),s(n.from),i||t.feel("hit"),await Ee(520),ze("whoosh",{vol:.5});for(let r of n.path){kt[n.player]=r;let o=ft.pos(r);if(Ct.whole||pi(o.x,o.z-.4,mi,200),i)await t.step(o,170);else{let a=t.root.position.clone();await pe(260,l=>t.root.position.lerpVectors(a,o,Ve.io(l)))}ft.passed()}s(n.to),ft.trail([]),t.land(),await _s(),i||Ee(700).then(()=>t.feel("base")),Hn(Fe.current),await Ee(220)}async function _E(n,e){let t=Il("gap",String(n),Vt),i=()=>{let r=e.root.position.clone();return r.y+=3*e.root.scale.x,r.project(Qn),[(r.x+1)/2*er,(1-r.y)/2*bs]},s=(r,o,a)=>{t.style.transform=`translate(${r}px,${o}px) translate(-50%,-50%) scale(${a})`};return ze("whoosh",{vol:.4}),await pe(300,r=>{let[o,a]=i(),l=Ve.io(r);s(Lt(er/2,o,l),Lt(bs*.62,a,l)-Math.sin(r*Math.PI)*60,1.7-l*.7)}),r=>{let[o,a]=i(),l=Math.max(0,Math.ceil(n*(1-Ve.out(r))-.05));s(o,a,1),t.textContent!==String(l)&&(t.textContent=String(l)),r>=1&&t.remove()}}async function bE(n){if(n.truce){$o=[],ai({who:n.player,what:"담판",so:"싸우지 않고 비김. 아무도 밀려나지 않음"},1500),kt[n.attacker]!==n.to&&(kt[n.attacker]=n.to,await lt[n.attacker].step(ft.pos(n.to),340)),await _s(),await Ee(500);return}$o=[];let e=Fe.players[n.player],t=lt[n.player],i=n.side==="a"?fn(e.men):pn(e.men),s=t.root.position.clone(),r=c=>{for(let u of[-.7,0,.7])Ht.smoke(li,new C(c.x+u,.35,c.z+.5),1.7)},o=n.player===0&&!mn,a=wt[n.player],l=n.side==="d"?n.attacker:n.defender;if(ws[n.player]--,Hn(Xh),Vt.querySelector(`.chip[data-i="${n.player}"] .tks`)?.classList.add("used"),ex([[n.player,"삼십육계 -1"]]),ci(n.player,'<strong class="pn">삼십육계</strong>'),await ay(n.player,"삼십육계 사용!",o?"내가 싸움을 피합니다":`${a}(${i.name})${zh(a).slice(a.length)} 싸움을 피합니다`,`남은 ${ws[n.player]}장`,1100*Ll(n.player)),ci(n.player,n.side==="d"?`${zh(wt[l])} 지나갑니다`:`${wt[l]} 앞에서 멈춥니다`),ze("whoosh",{vol:.7}),Ss=Math.max(Ss,150),r(s),await pe(240,c=>{t.root.position.set(s.x+1.15*Ve.out(c),s.y,s.z-.75*Ve.out(c)),t.hop(Math.sin(c*Math.PI)*.4)}),n.side==="d"){let c=lt[n.attacker];kt[n.attacker]=n.node,await c.step(ft.pos(n.node),260),r(c.root.position);for(let u of n.path){kt[n.attacker]=u;let d=ft.pos(u);Ct.whole||pi(d.x,d.z-.4,mi,260),await c.step(d,260)}}else{let c=ft.pos(n.node);await Ee(260),r(c),kt[n.player]=n.to,await Ee(260)}t.rest(),await _s(),await Ee(260)}var nx="";async function ME(n,e){let t=n.player===0&&!mn,i=n.skill??n.card,s=n.foe!==void 0?` → ${wt[n.foe]}`:"";nx=i,n.when==="battle"&&$o.push({player:n.player,id:i,name:n.name,hide:!!n.secret&&!t}),Hn(Fe.current);let r=_e.skip;if(_e.skip=!1,n.skill?await Np(ts.get(n.skill),n.player):t?ze("card",{vol:.8}):await Th(n.secret?null:n.name,n.player,n.secret?"숨긴 카드 사용!":`${n.name} 사용!${s}`,1100*Ll(n.player),e?.so),_e.skip=r,n.when!=="move")return;ci(n.player,`<strong class="pn">${n.name}</strong>${s}`);let o=At[i]?.id,a=kt[n.player];if((i==="화친 서찰"||o==="C13")&&(ws[n.player]++,Hn(Xh)),(t||n.skill)&&ai(e,1200),i==="함정"||o==="C11")n.player===0&&ft.mark(a,o?"blast":"trap"),Ht.smoke(li,ft.pos(a).setY(.5),1.8);else if(n.foe!==void 0&&(i==="진흙탕"||o==="C31")){let l=lt[n.foe].root.position;for(let c of[-.6,.6])Ht.smoke(li,new C(l.x+c,.4,l.z+.5),1.7)}else n.skill||lt[n.player].cheer(1);await Ee(Ue.tempo==="fast"?250:480)}async function SE(n){let e={...n,t:"battle"};n.cause==="advance"&&!n.again&&(Nr("앞에 적이! 연전!"),ci(n.attacker,"방어에 성공해 전진하다 다시 전투"),await Ee(320)),kt[n.attacker]!==n.node&&(kt[n.attacker]=n.node,await lt[n.attacker].step(ft.pos(n.node),380));let t=ft.pos(n.node);await pi(t.x,t.z-.3,Ct.whole?ns()*.75:17,240);let i=Hf(e,Fe.players.map(d=>d.men),jy),s=$o.map(d=>({...d,side:d.player===n.attacker?"a":"d"}));$o=[],Vt.classList.add("hide");let r,o,a,l=new Promise(d=>{r=d}),c=new Promise((d,h)=>{o=d,a=h}),u=Mn.play(e,Fe.players.map(d=>d.men),{cut:i,close:n.left<=5,quick:Ue.tempo==="fast",hand:mn?null:n.attacker===0?"a":n.defender===0?"d":null,push:"",plays:s,gate:()=>(o(),l)}).finally(()=>Vt.classList.remove("hide"));u.catch(a),Xo={go:r,done:u},await c}async function wE(n,e){let t=e?.kind;Zn.battles++,mE(n);let i=n.result.rolls[n.result.rolls.length-1],s=n.result.attackerWins,r=s?n.attacker:n.defender,[o,a]=s?[i.a,i.d]:[i.d,i.a];(n.attacker===0||n.defender===0)&&(Zn.myBattles++,r===0&&(Zn.myWins++,o.roll.sum<a.roll.sum&&Zn.comeback++));{let l=Xo,c=Fe.rules,u=n.cells??n.result.diff,d=wt[s?n.defender:n.attacker],h=!c.pushCap&&u>=c.resetAt;Xo=null,l.go({attackerWins:s,loot:t,...e?.card?{card:e.card}:{},...n.grudge?{grudge:!0}:{},push:n.grudge?`둘 다 ${u}칸 밀려나요`:`${d} ${h?"출발점으로!":n.cells?`방패막이로 ${u}칸만 밀려나요`:`${u}칸 밀려나요`}`}),await l.done}}function ix(){Fh(),ml(!1),gn++,Yo=!1,Yn("home")}async function EE(){let n=Fe.winner,e=(_e.now-Zn.start)/60;if(Vh.push({map:Ur[qo].id,winner:n,by:Fe.endedBy,rounds:Fe.round,battles:Zn.battles,min:e}),Go&&(Ue.plays++,nn()),Fr)return;await Ee(700),Fh(),n===0||mn?Li("victory"):(Li("home"),ze("gong",{vol:.8,flat:!0})),Go&&ze("coin",{delay:.6}),Vt.remove();let t=Il("end",`${Fe.players[n].men.map((i,s)=>`<div class="e-art e${s}" style="background-image:url(assets/demo/full/${i.id}.webp)"></div>`).join("")}<div class="e-box"><i>${n===0?"승리":"이번 판의 승자"}</i><h1>${wt[n]}</h1><p>${Fe.players[n].men.map(i=>i.name).join(" · ")}</p><dl><div><dt>전투</dt><dd>${Zn.battles}번</dd></div><div><dt>내 전적</dt><dd>${Zn.myBattles}전 ${Zn.myWins}승</dd></div><div><dt>역전승</dt><dd>${Zn.comeback}번</dd></div><div><dt>현상금</dt><dd>${Zn.bounty}번</dd></div></dl>${kl.size?`<p class="e-wit">${Q1(Z1(kl.values()))}</p>`:""}${Go?Gy(n===0):""}<button class="btn big home">홈으로</button><button class="btn sm again">한 판 더</button></div>`,Ms);t.querySelector(".again").onclick=()=>{Qo()},t.querySelector(".home").onclick=ix}async function TE(n,e,t=1,i,s=!1,r={}){let o=[n,e].map(f=>f.map(p=>ts.get(p))),a=rl.p047.rules.combat,l=f=>kg(o[0],o[1],r.terrain??0,r.token??0,r.token??0,a,Fn(f),di(o[0],"a",{fort:!1,sea:!1},rl.p047.rules.partner),di(o[1],"d",{fort:!1,sea:!1},rl.p047.rules.partner)),c=l(t),u=()=>{let f=c.rolls[c.rolls.length-1];return c.attackerWins?_h(f.a,f.d):_h(f.d,f.a)};if(i!==void 0)for(;c.rolls.length>1||u()!==i||i&&!c.attackerWins||r.win&&c.attackerWins!==(r.win==="a");)c=l(++t);let d={t:"battle",attacker:0,defender:1,node:0,terrain:r.terrain??0,result:c,chain:r.chain??1,left:r.left??20},h=s?Hf({...d,cause:"showdown"},o,nh()):null;return Vt?.classList.add("hide"),Yo=!0,Mn.init(es,!Fr),await Mn.play(d,o,{cut:h,push:`${c.diff}칸 밀려나요`,close:!1,loot:r.loot,hand:r.hand??null,quick:r.quick??!1,full:r.full}),Vt?.classList.remove("hide"),{seed:t,times:Mn.times.at(-1)}}async function AE(n,e,t,i,s=1,r,o={}){Ms.onclick=null;let a=++gn;await Ee(50),qo=Ur.findIndex(p=>p.id===n),js=i?.[0]??["C21","C30","C11"],Qo(s),await Ee(30);let l=Fe;gn=a+2,i&&i.forEach((p,x)=>{l.players[x].men=p.map(m=>ts.get(m))}),lt.forEach(p=>p.dispose()),lt=l.players.map(p=>new ko(p.men,1.85,tn[p.index],.38)),lt.forEach(p=>li.add(p.root)),e.forEach((p,x)=>{p&&l.place(x,p[0],p[1])}),kt=l.players.map(p=>l.nodeOf(p)),lt.forEach((p,x)=>{p.root.position.copy(Dl(x,kt[x])),p.root.scale.setScalar(qh(x))});let c=Fn(s),u=[...t];l.setRng({next:()=>c.next(),state:()=>0,die:p=>Math.min(p,u.shift()??c.die(p)),int:p=>Math.min(p-1,u.shift()??c.int(p))}),l.order.splice(0,4,0,1,2,3),l.players.forEach((p,x)=>{p.hand=[...o.hand?.[x]??[]],p.cards=p.hand.length,p.gauge=o.gauge?.[x]??0}),Hn(0),Ct.whole=!1,await Wo(0,400),ft.glow(l.shortcutsAhead(l.players[0])),ci(0,"내 차례입니다"),await Ee(o.idle?300:900);let d=[...o.plan??[]],f=await Jp(Xt,gn,p=>{if(!("kind"in p))return r?.(p)??!1;let x=d.findIndex(m=>m.when===p.when&&m.player===p.player);return x>=0?d.splice(x,1)[0].use:p.when==="move"?{roll:Xt}:null});return Hn(0),ft.glow(l.shortcutsAhead(l.players[0])),await Ee(700),f.map(p=>p.t)}async function RE(n,e,t,i=1){Ms.onclick=null;let s=++gn;await Ee(50),qo=Ur.findIndex(a=>a.id===n),js=t?.[0]??["C21","C30","C11"],Qo(i),await Ee(30);let r=Fe;gn=s+2,t&&t.forEach((a,l)=>{r.players[l].men=a.map(c=>ts.get(c))}),lt.forEach(a=>a.dispose()),lt=r.players.map(a=>new ko(a.men,1.85,tn[a.index],.38)),lt.forEach(a=>li.add(a.root)),e.forEach((a,l)=>{a&&r.place(l,a[0],a[1])}),kt=r.players.map(a=>r.nodeOf(a)),lt.forEach((a,l)=>{a.root.position.copy(Dl(l,kt[l])),a.root.scale.setScalar(qh(l))}),r.order.splice(0,4,0,1,2,3),Hn(0),Ct.whole=!1,await Wo(0,400),ft.glow(r.shortcutsAhead(r.players[0])),ci(0,"내 차례입니다");let o=await jp();return Vo?.close(),Object.assign(window,{__zone:o}),o!==Xt&&ci(0,Bp(o,Kp(0),r.rules.gauge)),await Jp(o,gn,a=>"kind"in a&&a.when==="move"?{roll:o}:void 0),Hn(0),o}window.__demo={game:()=>Fe,cinePerf:wh,cinema:Ml,warm:bl,byId:ts,aim47b:RE,where:n=>{let e=lt[n].root.position.clone();return e.y+=1.1*lt[n].root.scale.x,e.project(Qn),[(e.x+1)/2*er,(1-e.y)/2*bs]},scene47:AE,stat:Gh,results:Vh,clock:_e,times:Mn.times,stage:Mn,askEvade:tx,askPlay:Up,skillCut:Np,cardShow:Th,cardEl:ki,bout:TE,run:async(n,e)=>(qo=Ur.findIndex(t=>t.id===n),js=ol(Pl,new Set,Fn(e)).map(t=>t.id),await Qo(e),Vh[Vh.length-1]),view:Ct,tally:Zn,look:Ln};for(let n of['40px "Demo Brush"','20px "Demo Body"','40px "East Sea Dokdo"','700 20px "Gowun Batang"'])document.fonts?.load(n,"가").catch(()=>{});Cy({men:Pl,byId:ts,maps:Ur.map((n,e)=>({name:Zy(n),note:iE[e],cells:n.cells.length,art:`assets/board/${Rl.id}/g_${n.id.replace(/_v\d+$/,"")}.webp`,svg:rE(n)})),start:(n,e)=>{qo=n,js=e,Go=!0,Qo()},random:n=>ol(n,new Set,Fn(Date.now()>>>0)).map(e=>e.id)});var Qp=Pt.get("screen");mn&&!Fr?Qo():Qp&&["home","draw","card","shop","game","party"].includes(Qp)?Yn(Qp):Zp();Pt.has("cinetest")&&(Ms.onclick=null,Ms.innerHTML='<button class="btn big" style="margin:40vh auto 0;display:block">컷신 재기</button>',Ms.querySelector("button").onclick=async()=>{for(let n of No)await bl(n,"short"),await Ml(document.body,ts.get(n),"short",At[n].name);Qs("컷신 재기",`<table class="od"><tr><th>위인</th><th>평균</th><th>느린 5%</th><th>해상도</th></tr>${wh.map(n=>`<tr><td>${ts.get(n.id).name}</td><td>${n.fps}</td><td>${n.low}</td><td>${Math.round(n.q*100)}%</td></tr>`).join("")}</table>`)});})();
