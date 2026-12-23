"use strict";(()=>{var qy=Object.defineProperty;var Yy=(i,e,t)=>e in i?qy(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ae=(i,e,t)=>Yy(i,typeof e!="symbol"?e+"":e,t);var im=0,nd=1,sm=2;var er=1,rm=2,Qr=3,Ts=0,An=1,zt=2,tr=0,As=1,ci=2,id=3,sd=4,om=5;var nr=100,am=101,lm=102,cm=103,um=104,hm=200,dm=201,fm=202,pm=203,rd=204,od=205,mm=206,gm=207,ym=208,xm=209,_m=210,vm=211,bm=212,Mm=213,Sm=214,Xl=0,ql=1,Yl=2,Fr=3,Zl=4,Ql=5,Jl=6,Kl=7,Pc=0,wm=1,Em=2,ki=0,ad=1,ld=2,cd=3,ma=4,ud=5,hd=6,dd=7;var fd=300,is=301,Rs=302,ga=303,ya=304,Or=1e3,Ei=1001,jl=1002,Ut=1003,Lc=1004;var pd=1005;var En=1006,Tm=1007;var ir=1008;var Nn=1009,md=1010,gd=1011,Jr=1012,Ic=1013,ui=1014,$n=1015,hi=1016,kc=1017,Dc=1018,sr=1020,yd=35902,xd=35899,_d=1021,vd=1022,di=1023,Ri=1026,Di=1027,Nc=1028,Uc=1029,Cs=1030,Fc=1031;var Oc=1033,xa=33776,_a=33777,va=33778,ba=33779,Bc=35840,Hc=35841,zc=35842,Gc=35843,Vc=36196,Wc=37492,$c=37496,Xc=37488,qc=37489,Ma=37490,Yc=37491,Zc=37808,Qc=37809,Jc=37810,Kc=37811,jc=37812,eu=37813,tu=37814,nu=37815,iu=37816,su=37817,ru=37818,ou=37819,au=37820,lu=37821,cu=36492,uu=36494,hu=36495,du=36283,fu=36284,Sa=36285,pu=36286;var Bo=2300,ec=2301,Vl=2302,Wh=2303,$h=2400,Xh=2401,qh=2402;var Am=3200;var wa=0,Rm=1,fi="",mn="srgb",Ho="srgb-linear",zo="linear",bt="srgb";var Wl=7680;var Cm=519,Pm=512,Lm=513,Im=514,bd=515,km=516,Dm=517,Md=518,Sd=519,wd=35044;var Ed="300 es",Kn=2e3,Br=2001;function Zy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qy.Float16Array=Float16Array);function Jy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=Hr("canvas");return i.style.display="block",i}var xp={},zr=null;function Go(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function Um(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Um(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Um(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ti(...i){let e=i.join(" ");e in xp||(xp[e]=!0,Ye(...i))}function Fm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Om={[Xl]:Xl,[Yl]:Jl,[Zl]:Zl,[Fr]:Ql,[ql]:ql,[Jl]:Yl,[Kl]:Kl,[Ql]:Fr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,tc=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ky(i,e){return(i%e+e)%e}function yh(i,e,t){return(1-t)*i+t*e}function mu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ld=class Ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;var de=Ld,$t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*x;m<0&&(h=-h,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);g=Math.sin(g*b)/T,a=Math.sin(a*b)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a;let b=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=b,c*=b,u*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Id=class Id{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Id.prototype.isVector3=!0;var C=Id,xh=new C,_p=new $t,kd=class kd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],b=s[1],T=s[4],w=s[7],E=s[2],S=s[5],y=s[8];return r[0]=o*x+a*b+l*E,r[3]=o*m+a*T+l*S,r[6]=o*g+a*w+l*y,r[1]=c*x+u*b+d*E,r[4]=c*m+u*T+d*S,r[7]=c*g+u*w+d*y,r[2]=h*x+f*b+p*E,r[5]=h*m+f*T+p*S,r[8]=h*g+f*w+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kd.prototype.isMatrix3=!0;var tt=kd,_h=new tt,vp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jy(){let i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:vp,fromXYZ:bp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:vp,fromXYZ:bp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var ft=jy();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=Hr("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var tx=0,bh=new C,gn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=En,o=ir,a=di,l=Nn,c=i.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ps(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=fd;gn.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(f+1)/2,E=(g+1)/2,S=(u+h)/4,y=(d+x)/4,v=(p+m)/4;return T>w&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=y/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=v/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(d-x)/b,this.z=(h-u)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var St=Dd,ic=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Cc=class Cc{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,x=c*d;t[0]=h+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nx,e,ix)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),fs.crossVectors(n,Hn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),fs.crossVectors(n,Hn)),fs.normalize(),dl.crossVectors(Hn,fs),s[0]=fs.x,s[4]=dl.x,s[8]=Hn.x,s[1]=fs.y,s[5]=dl.y,s[9]=Hn.y,s[2]=fs.z,s[6]=dl.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],T=n[7],w=n[11],E=n[15],S=s[0],y=s[4],v=s[8],P=s[12],R=s[1],F=s[5],O=s[9],D=s[13],B=s[2],$=s[6],Z=s[10],W=s[14],N=s[3],I=s[7],H=s[11],j=s[15];return r[0]=o*S+a*R+l*B+c*N,r[4]=o*y+a*F+l*$+c*I,r[8]=o*v+a*O+l*Z+c*H,r[12]=o*P+a*D+l*W+c*j,r[1]=u*S+d*R+h*B+f*N,r[5]=u*y+d*F+h*$+f*I,r[9]=u*v+d*O+h*Z+f*H,r[13]=u*P+d*D+h*W+f*j,r[2]=p*S+x*R+m*B+g*N,r[6]=p*y+x*F+m*$+g*I,r[10]=p*v+x*O+m*Z+g*H,r[14]=p*P+x*D+m*W+g*j,r[3]=b*S+T*R+w*B+E*N,r[7]=b*y+T*F+w*$+E*I,r[11]=b*v+T*O+w*Z+E*H,r[15]=b*P+T*D+w*W+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=l*f-c*h,T=a*f-c*d,w=a*h-l*d,E=o*f-c*u,S=o*h-l*u,y=o*d-a*u;return t*(x*b-m*T+g*w)-n*(p*b-m*E+g*S)+s*(p*T-x*E+g*y)-r*(p*w-x*S+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*a-n*o,T=t*l-s*o,w=t*c-r*o,E=n*l-s*a,S=n*c-r*a,y=s*c-r*l,v=u*x-d*p,P=u*m-h*p,R=u*g-f*p,F=d*m-h*x,O=d*g-f*x,D=h*g-f*m,B=b*D-T*O+w*F+E*R-S*P+y*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/B;return e[0]=(a*D-l*O+c*F)*$,e[1]=(s*O-n*D-r*F)*$,e[2]=(x*y-m*S+g*E)*$,e[3]=(h*S-d*y-f*E)*$,e[4]=(l*R-o*D-c*P)*$,e[5]=(t*D-s*R+r*P)*$,e[6]=(m*w-p*y-g*T)*$,e[7]=(u*y-h*w+f*T)*$,e[8]=(o*O-a*R+c*v)*$,e[9]=(n*R-t*O-r*v)*$,e[10]=(p*S-x*w+g*b)*$,e[11]=(d*w-u*S-f*b)*$,e[12]=(a*P-o*F-l*v)*$,e[13]=(t*F-n*P+s*v)*$,e[14]=(x*T-p*E-m*b)*$,e[15]=(u*E-d*T+h*b)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,x=o*u,m=o*d,g=a*d,b=l*c,T=l*u,w=l*d,E=n.x,S=n.y,y=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+w)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(h+g))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(p+T)*y,s[9]=(m-b)*y,s[10]=(1-(h+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,u=1/a,d=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Kn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Kn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cc.prototype.isMatrix4=!0;var pt=Cc,xr=new C,si=new pt,nx=new C(0,0,0),ix=new C(1,1,1),fs=new C,dl=new C,Hn=new C,Mp=new pt,Sp=new $t,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sx=0,wp=new C,_r=new $t,Xi=new pt,fl=new C,Ao=new C,rx=new C,ox=new $t,Ep=new C(1,0,0),Tp=new C(0,1,0),Ap=new C(0,0,1),Rp={type:"added"},ax={type:"removed"},vr={type:"childadded",child:null},Mh={type:"childremoved",child:null},Sh=!0,wh=!0,rn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Pi,n=new $t,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new tt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Ep,e)}rotateY(e){return this.rotateOnAxis(Tp,e)}rotateZ(e){return this.rotateOnAxis(Ap,e)}translateOnAxis(e,t){return wp.copy(e).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ep,e)}translateY(e){return this.translateOnAxis(Tp,e)}translateZ(e){return this.translateOnAxis(Ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fl.copy(e):fl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ao,fl,this.up):Xi.lookAt(fl,Ao,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Xi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rp),vr.child=e,this.dispatchEvent(vr),vr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rp),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh=e}};rn.DEFAULT_UP=new C(0,1,0);var It=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Ky(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Eh(o,r,e+1/3),this.g=Eh(o,r,e),this.b=Eh(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=zm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return ft.workingToColorSpace(pn.copy(this),e),Math.round(ct(pn.r*255,0,255))*65536+Math.round(ct(pn.g*255,0,255))*256+Math.round(ct(pn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=mn){ft.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Gs),ri.s===0&&(ri.h=Gs.h),Gs.s===0&&(Gs.h=ri.h);let n=yh(ri.h,Gs.h,t),s=yh(ri.s,Gs.s,t),r=yh(ri.l,Gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qe;qe.NAMES=zm;var $o=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new C,qi=new C,Th=new C,Yi=new C,br=new C,Mr=new C,Cp=new C,Ah=new C,Rh=new C,Ch=new C,Ph=new St,Lh=new St,Ih=new St,Wr=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),qi.subVectors(n,t),Th.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(qi),l=oi.dot(Th),c=qi.dot(qi),u=qi.dot(Th),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ph.setScalar(0),Lh.setScalar(0),Ih.setScalar(0),Ph.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,n),Ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Ih,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),qi.subVectors(e,t),oi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),oi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),Mr.subVectors(r,n),Ah.subVectors(e,n);let l=br.dot(Ah),c=Mr.dot(Ah);if(l<=0&&c<=0)return t.copy(n);Rh.subVectors(e,s);let u=br.dot(Rh),d=Mr.dot(Rh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(br,o);Ch.subVectors(e,r);let f=br.dot(Ch),p=Mr.dot(Ch);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Mr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Cp.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Cp,a);let g=1/(m+x+h);return o=x*g,a=h*g,t.copy(n).addScaledVector(br,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pl.copy(n.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ro),ml.subVectors(this.max,Ro),Sr.subVectors(e.a,Ro),wr.subVectors(e.b,Ro),Er.subVectors(e.c,Ro),!kh(cx,Sr,wr,Er,ml)))return!1;ps.subVectors(wr,Sr),ms.subVectors(Er,wr),Vs.subVectors(Sr,Er);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Vs.z,Vs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Vs.z,0,-Vs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Vs.y,Vs.x,0];return kh(t,Sr,wr,Er,ml)?(gl.crossVectors(ps,ms),t=[gl.x,gl.y,gl.z],kh(t,Sr,wr,Er,ml)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new C,new C,new C,new C,new C,new C,new C,new C],ai=new C,pl=new Li,Sr=new C,wr=new C,Er=new C,ps=new C,ms=new C,Vs=new C,Ro=new C,ml=new C,gl=new C,Ws=new C,cx=[1,0,0,0,1,0,0,0,1];function kh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Zt=new C,yl=new de,ux=0,Ln=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hm(e,this.array)}};var Xo=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},hx=new Li,Co=new C,Dh=new C,xs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(Dh)),this.expandByPoint(Co.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dx=0,Jn=new pt,Nh=new rn,Tr=new C,zn=new Li,Po=new Li,Si=new C,xl=new C,_l=new C,on=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zy(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(xl.addVectors(this.boundingBox.min,zn.min),_l.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(xl),this.boundingBox.expandByPoint(_l)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(xl.addVectors(zn.min,Po.min),_l.addVectors(zn.max,Po.max),zn.expandByPoint(xl),zn.expandByPoint(_l)):(zn.expandByPoint(Po.min),zn.expandByPoint(Po.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Si.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),Si.add(Tr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let u=new C,d=new C,h=new C,f=new de,p=new de,x=new de,m=new C,g=new C;function b(P,R,F){c[P]=c[R]=c[F]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),d.sub(u),h.sub(u),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),a[P].add(m),a[R].add(m),a[F].add(m),l[P].add(g),l[R].add(g),l[F].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,R=T.length;P<R;++P){let F=T[P],O=F.start,D=F.count;for(let B=O,$=Math.min(e.count,O+D);B<$;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new C,E=new C,S=new C,y=new C;function v(P){S.fromBufferAttribute(s,P),y.copy(S);let R=a[P];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(y.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(y,w).normalize()),E.crossVectors(y,R);let O=E.dot(l[P])<0?-1:1;o.setXYZW(P,w.x,w.y,w.z,O)}for(let P=0,R=n.count;P<R;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Ln(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wd,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new C,Yo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?gu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hm(e,this.data.array)}},Uh=new C,fx=new C,px=new tt,li=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uh.subVectors(n,t).cross(fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||px.getNormalMatrix(e),s=this.coplanarPoint(Uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mx=0,Ii=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=As,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=od,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ki=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,Lo=new C,Rr=new C,Cr=new C,Pr=new de,Io=new de,Gm=new pt,vl=new C,ko=new C,bl=new C,Lp=new de,Fh=new de,Ip=new de,_s=class extends rn{constructor(e=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new on;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rc(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Yo(n,3,0,!1)),Ar.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Gm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ml(vl.set(-.5,-.5,0),Cr,o,Rr,s,r),Ml(ko.set(.5,-.5,0),Cr,o,Rr,s,r),Ml(bl.set(.5,.5,0),Cr,o,Rr,s,r),Lp.set(0,0),Fh.set(1,0),Ip.set(1,1);let a=e.ray.intersectTriangle(vl,ko,bl,!1,Lo);if(a===null&&(Ml(ko.set(-.5,.5,0),Cr,o,Rr,s,r),Fh.set(0,1),a=e.ray.intersectTriangle(vl,bl,ko,!1,Lo),a===null))return;let l=e.ray.origin.distanceTo(Lo);l<e.near||l>e.far||t.push({distance:l,point:Lo.clone(),uv:Wr.getInterpolation(Lo,vl,ko,bl,Lp,Fh,Ip,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ml(i,e,t,n,s,r){Pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Io.x=r*Pr.x-s*Pr.y,Io.y=s*Pr.x+r*Pr.y):Io.copy(Pr),i.copy(e),i.x+=Io.x,i.y+=Io.y,i.applyMatrix4(Gm)}var Qi=new C,Oh=new C,Sl=new C,wl=new C,oc=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oh.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sl),a=wl.dot(this.direction),l=-wl.dot(Sl),c=wl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oh).addScaledVector(Sl,h),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,b=n.y-o.y,T=n.z-o.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(u),y,v,P,R,F,O,D,B,$,Z,W,N;if(w>=E&&w>=S?(P=l,O=d,$=p,N=g,l>=0?(y=c,v=u,R=h,F=f,D=x,B=m,Z=b,W=T):(y=u,v=c,R=f,F=h,D=m,B=x,Z=T,W=b)):E>=S?(P=c,O=h,$=x,N=b,c>=0?(y=u,v=l,R=f,F=d,D=m,B=p,Z=T,W=g):(y=l,v=u,R=d,F=f,D=p,B=m,Z=g,W=T)):(P=u,O=f,$=m,N=T,u>=0?(y=l,v=c,R=d,F=h,D=p,B=x,Z=g,W=b):(y=c,v=l,R=h,F=d,D=x,B=p,Z=b,W=g)),P===0)return null;let I=y/P,H=v/P,j=1/P,re=R-I*O,Ae=F-H*O,z=D-I*$,oe=B-H*$,xe=Z-I*N,Ee=W-H*N,fe=xe*oe-Ee*z,ke=re*Ee-Ae*xe,ne=z*Ae-oe*re;if(s){if(fe<0||ke<0||ne<0)return null}else if((fe<0||ke<0||ne<0)&&(fe>0||ke>0||ne>0))return null;let ie=fe+ke+ne;if(ie===0)return null;let me=j*(fe*O+ke*$+ne*N);return(ie>0?me<0:me>0)?null:this.at(me/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kp=new pt,$s=new oc,El=new xs,Dp=new C,Tl=new C,Al=new C,Rl=new C,Np=new C,Up=new C,Fp=new C,Cl=new de,Pl=new de,Ll=new de,Bh=new St,Il=new St,Op=new C,kl=new C,We=class extends rn{constructor(e=new on,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Il.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Bh.fromBufferAttribute(o[c],t),a?Il.addScaledVector(Bh,d):Il.addScaledVector(Bh.sub(n),d))}n.add(Il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(El.containsPoint($s.origin)===!1&&($s.intersectSphere(El,Dp)===null||$s.origin.distanceToSquared(Dp)>(e.far-e.near)**2))&&(kp.copy(r).invert(),$s.copy(e.ray).applyMatrix4(kp),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,E=T;w<E;w+=3){let S=a.getX(w),y=a.getX(w+1),v=a.getX(w+2);s=Dl(this,g,e,n,c,u,d,S,y,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=a.getX(m),T=a.getX(m+1),w=a.getX(m+2);s=Dl(this,o,e,n,c,u,d,b,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=b,E=T;w<E;w+=3){let S=w,y=w+1,v=w+2;s=Dl(this,g,e,n,c,u,d,S,y,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=m,T=m+1,w=m+2;s=Dl(this,o,e,n,c,u,d,b,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gx(i,e,t,n,s,r,o,a){let l;if(e.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ts,a),l===null)return null;kl.copy(a),kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);return c<t.near||c>t.far?null:{distance:c,point:kl.clone(),object:i}}function Dl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Tl),i.getVertexAttribute("position",l,Al),i.getVertexAttribute("position",c,Rl);let u=gx(i,e,t,n,Tl,Al,Rl,Op);if(u){let d=new C;Wr.getBarycoord(Op,Tl,Al,Rl,d),s&&(i.getVertexAttribute("uv",a,Cl),i.getVertexAttribute("uv",l,Pl),i.getVertexAttribute("uv",c,Ll),u.uv=new de().addScaledVector(Cl,d.x).addScaledVector(Pl,d.y).addScaledVector(Ll,d.z)),r&&(i.getVertexAttribute("uv1",a,Cl),i.getVertexAttribute("uv1",l,Pl),i.getVertexAttribute("uv1",c,Ll),u.uv1=new de().addScaledVector(Cl,d.x).addScaledVector(Pl,d.y).addScaledVector(Ll,d.z)),o&&(i.getVertexAttribute("normal",a,Np),i.getVertexAttribute("normal",l,Up),i.getVertexAttribute("normal",c,Fp),u.normal=new C().addScaledVector(Np,d.x).addScaledVector(Up,d.y).addScaledVector(Fp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};Wr.getNormal(Tl,Al,Rl,h.normal),u.face=h,u.barycoord=d}return u}var vs=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,u=Ut,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends Ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new pt,Bp=new pt,Nl=[],Hp=new Li,yx=new pt,Do=new We,No=new xs,ji=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),Hp.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lr),No.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Bp.multiplyMatrices(n,Lr),Do.matrixWorld=Bp,Do.raycast(e,Nl);for(let o=0,a=Nl.length;o<a;o++){let l=Nl[o];l.instanceId=r,l.object=this,t.push(l)}Nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,Nc,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new xs,xx=new de(.5,.5),Ul=new C,bs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,g-p,E-b).normalize(),s[1].setComponents(c+o,f+u,g+p,E+b).normalize(),s[2].setComponents(c+a,f+d,g+x,E+T).normalize(),s[3].setComponents(c-a,f-d,g-x,E-T).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,f-h,g-m,E-w).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-w).normalize(),t===Kn)s[5].setComponents(c+l,f+h,g+m,E+w).normalize();else if(t===Br)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=xx.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zp=new pt,ac=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(zp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qo=class extends gn{constructor(e=[],t=is,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends gn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends gn{constructor(e,t,n=ui,s,r,o,a=Ut,l=Ut,c,u=Ri,d=1){if(u!==Ri&&u!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ko=class extends es{constructor(e,t=ui,n=is,s,r,o=Ut,a=Ut,l,c=Ri){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},In=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function p(x,m,g,b,T,w,E,S,y,v,P){let R=w/y,F=E/v,O=w/2,D=E/2,B=S/2,$=y+1,Z=v+1,W=0,N=0,I=new C;for(let H=0;H<Z;H++){let j=H*F-D;for(let re=0;re<$;re++){let Ae=re*R-O;I[x]=Ae*b,I[m]=j*T,I[g]=B,c.push(I.x,I.y,I.z),I[x]=0,I[m]=0,I[g]=S>0?1:-1,u.push(I.x,I.y,I.z),d.push(re/y),d.push(1-H/v),W+=1}}for(let H=0;H<v;H++)for(let j=0;j<y;j++){let re=h+j+$*H,Ae=h+j+$*(H+1),z=h+(j+1)+$*(H+1),oe=h+(j+1)+$*H;l.push(re,Ae,oe),l.push(Ae,z,oe),N+=6}a.addGroup(f,N,P),f+=N,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ts=class i extends on{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kn=class i extends on{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,x=[],m=n/2,g=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function b(){let w=new C,E=new C,S=0,y=(t-e)/n;for(let v=0;v<=r;v++){let P=[],R=v/r,F=R*(t-e)+e;for(let O=0;O<=s;O++){let D=O/s,B=D*l+a,$=Math.sin(B),Z=Math.cos(B);E.x=F*$,E.y=-R*n+m,E.z=F*Z,d.push(E.x,E.y,E.z),w.set($,y,Z).normalize(),h.push(w.x,w.y,w.z),f.push(D,1-R),P.push(p++)}x.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let R=x[P][v],F=x[P+1][v],O=x[P+1][v+1],D=x[P][v+1];(e>0||P!==0)&&(u.push(R,F,D),S+=3),(t>0||P!==r-1)&&(u.push(F,O,D),S+=3)}c.addGroup(g,S,0),g+=S}function T(w){let E=p,S=new de,y=new C,v=0,P=w===!0?e:t,R=w===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let F=p;for(let O=0;O<=s;O++){let B=O/s*l+a,$=Math.cos(B),Z=Math.sin(B);y.x=P*Z,y.y=m*R,y.z=P*$,d.push(y.x,y.y,y.z),h.push(0,R,0),S.x=$*.5+.5,S.y=Z*.5*R+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let D=E+O,B=F+O;w===!0?u.push(B,B+1,D):u.push(B+1,B,D),v+=3}c.addGroup(g,v,w===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qs=class i extends kn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new pt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lc=class extends $r{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Gp=new C,Vp=new C,Hh=new Td,zh=new Td,Gh=new Td,cc=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Vp.subVectors(s[0],s[1]).add(s[0]),c=Vp);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Gp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Hh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,x,m),zh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,x,m),Gh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),zh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Gh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Hh.calc(l),zh.calc(l),Gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function _x(i,e){let t=1-i;return t*t*e}function vx(i,e){return 2*(1-i)*i*e}function bx(i,e){return i*i*e}function Fo(i,e,t,n){return _x(i,e)+vx(i,t)+bx(i,n)}function Mx(i,e){let t=1-i;return t*t*t*e}function Sx(i,e){let t=1-i;return 3*t*t*i*e}function wx(i,e){return 3*(1-i)*i*i*e}function Ex(i,e){return i*i*i*e}function Oo(i,e,t,n,s){return Mx(i,e)+Sx(i,t)+wx(i,n)+Ex(i,s)}var ea=class extends Vn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uc=class extends Vn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y),Oo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Vn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Vn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Vn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Vn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y),Fo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Wp(a,l.x,c.x,u.x,d.x),Wp(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:cc,CubicBezierCurve:ea,CubicBezierCurve3:uc,EllipseCurve:$r,LineCurve:ta,LineCurve3:hc,QuadraticBezierCurve:na,QuadraticBezierCurve3:dc,SplineCurve:ia}),fc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ns=class extends fc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new na(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ea(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new $r(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ys=class extends ns{constructor(e){super(e),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ns().fromJSON(s))}return this}};function Tx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return sa(r,o,t,a,l,c,0),o}function Vm(i,e,t,n,s){let r;if(s===Gx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=$p(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$p(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(oa(r),r=r.next),r}function Zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ux(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rx(i,n,s,r):Ax(i)){e.push(l.i,i.i,c.i),oa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cx(Zs(i),e),sa(i,e,t,n,s,r,2)):o===2&&Px(i,e,t,n,s,r):sa(Zs(i),e,t,n,s,r,1);break}}}function Ax(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Uo(s,a,r,l,o,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),x=Math.max(a,l,c),m=Math.max(u,d,h),g=Zh(f,p,e,t,n),b=Zh(x,m,e,t,n),T=i.prevZ,w=i.nextZ;for(;T&&T.z>=g&&w&&w.z<=b;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Uo(a,u,l,d,c,h,T.x,T.y)&&Nt(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Uo(a,u,l,d,c,h,w.x,w.y)&&Nt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Uo(a,u,l,d,c,h,T.x,T.y)&&Nt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=b;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&Uo(a,u,l,d,c,h,w.x,w.y)&&Nt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Cx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xr(n,s)&&$m(n,t,t.next,s)&&ra(n,s)&&ra(s,n)&&(e.push(n.i,t.i,s.i),oa(t),oa(t.next),t=i=s),t=t.next}while(t!==i);return Zs(t)}function Px(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bx(o,a)){let l=Xm(o,a);o=Zs(o,o.next),l=Zs(l,l.next),sa(o,e,t,n,s,r,0),sa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Vm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ox(c))}s.sort(Ix);for(let r=0;r<s.length;r++)t=kx(s[r],t);return t}function Ix(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function kx(i,e){let t=Dx(i,e);if(!t)return e;let n=Xm(t,i);return Zs(n,n.next),Zs(t,t.next)}function Dx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Wm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ra(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Nx(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Nx(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Ux(i,e,t,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fx(s)}function Fx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Zh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ox(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Uo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Wm(i,e,t,n,s,r,o,a)}function Bx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hx(i,e)&&(ra(i,e)&&ra(e,i)&&zx(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Xr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function $m(i,e,t,n){let s=Ol(Nt(i,e,t)),r=Ol(Nt(i,e,n)),o=Ol(Nt(t,n,i)),a=Ol(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Fl(i,t,e)||r===0&&Fl(i,n,e)||o===0&&Fl(t,i,n)||a===0&&Fl(t,e,n))}function Fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ol(i){return i>0?1:i<0?-1:0}function Hx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$m(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ra(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function zx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xm(i,e){let t=Qh(i.i,i.x,i.y),n=Qh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $p(i,e,t,n){let s=Qh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jh=class{static triangulate(e,t,n=2){return Tx(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xp(e),qp(n,e);let o=e.length;t.forEach(Xp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,qp(n,t[l]);let a=Jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var aa=class i extends on{constructor(e=new Ys([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Vx,T,w=!1,E,S,y,v;if(g){T=g.getSpacedPoints(u),w=!0,h=!1;let q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,q),S=new C,y=new C,v=new C}h||(m=0,f=0,p=0,x=0);let P=a.extractPoints(c),R=P.shape,F=P.holes;!Ai.isClockWise(R)&&(R=R.reverse());for(let q=0,te=F.length;q<te;q++){let se=F[q];Ai.isClockWise(se)&&(F[q]=se.reverse())}function D(q){let se=10000000000000001e-36,pe=q[0];for(let ge=1;ge<=q.length;ge++){let Je=ge%q.length,Fe=q[Je],ot=Fe.x-pe.x,ht=Fe.y-pe.y,yt=ot*ot+ht*ht,U=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),qt=se*U*U;if(yt<=qt){q.splice(Je,1),ge--;continue}pe=Fe}}D(R),F.forEach(D);let B=F.length,$=R;for(let q=0;q<B;q++){let te=F[q];R=R.concat(te)}function Z(q,te,se){return te||Xe("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(te,se)}let W=R.length;function N(q,te,se){let pe,ge,Je,Fe=q.x-te.x,ot=q.y-te.y,ht=se.x-q.x,yt=se.y-q.y,U=Fe*Fe+ot*ot,qt=Fe*yt-ot*ht;if(Math.abs(qt)>Number.EPSILON){let at=Math.sqrt(U),At=Math.sqrt(ht*ht+yt*yt),_e=te.x-ot/at,Ot=te.y+Fe/at,$e=se.x-yt/At,et=se.y+ht/At,A=(($e-_e)*yt-(et-Ot)*ht)/(Fe*yt-ot*ht);pe=_e+Fe*A-q.x,ge=Ot+ot*A-q.y;let _=pe*pe+ge*ge;if(_<=2)return new de(pe,ge);Je=Math.sqrt(_/2)}else{let at=!1;Fe>Number.EPSILON?ht>Number.EPSILON&&(at=!0):Fe<-Number.EPSILON?ht<-Number.EPSILON&&(at=!0):Math.sign(ot)===Math.sign(yt)&&(at=!0),at?(pe=-ot,ge=Fe,Je=Math.sqrt(U)):(pe=Fe,ge=ot,Je=Math.sqrt(U/2))}return new de(pe/Je,ge/Je)}let I=[];for(let q=0,te=$.length,se=te-1,pe=q+1;q<te;q++,se++,pe++)se===te&&(se=0),pe===te&&(pe=0),I[q]=N($[q],$[se],$[pe]);let H=[],j,re=I.concat();for(let q=0,te=B;q<te;q++){let se=F[q];j=[];for(let pe=0,ge=se.length,Je=ge-1,Fe=pe+1;pe<ge;pe++,Je++,Fe++)Je===ge&&(Je=0),Fe===ge&&(Fe=0),j[pe]=N(se[pe],se[Je],se[Fe]);H.push(j),re=re.concat(j)}let Ae;if(m===0)Ae=Ai.triangulateShape($,F);else{let q=[],te=[];for(let se=0;se<m;se++){let pe=se/m,ge=f*Math.cos(pe*Math.PI/2),Je=p*Math.sin(pe*Math.PI/2)+x;for(let Fe=0,ot=$.length;Fe<ot;Fe++){let ht=Z($[Fe],I[Fe],Je);ke(ht.x,ht.y,-ge),pe===0&&q.push(ht)}for(let Fe=0,ot=B;Fe<ot;Fe++){let ht=F[Fe];j=H[Fe];let yt=[];for(let U=0,qt=ht.length;U<qt;U++){let at=Z(ht[U],j[U],Je);ke(at.x,at.y,-ge),pe===0&&yt.push(at)}pe===0&&te.push(yt)}}Ae=Ai.triangulateShape(q,te)}let z=Ae.length,oe=p+x;for(let q=0;q<W;q++){let te=h?Z(R[q],re[q],oe):R[q];w?(y.copy(E.normals[0]).multiplyScalar(te.x),S.copy(E.binormals[0]).multiplyScalar(te.y),v.copy(T[0]).add(y).add(S),ke(v.x,v.y,v.z)):ke(te.x,te.y,0)}for(let q=1;q<=u;q++)for(let te=0;te<W;te++){let se=h?Z(R[te],re[te],oe):R[te];w?(y.copy(E.normals[q]).multiplyScalar(se.x),S.copy(E.binormals[q]).multiplyScalar(se.y),v.copy(T[q]).add(y).add(S),ke(v.x,v.y,v.z)):ke(se.x,se.y,d/u*q)}for(let q=m-1;q>=0;q--){let te=q/m,se=f*Math.cos(te*Math.PI/2),pe=p*Math.sin(te*Math.PI/2)+x;for(let ge=0,Je=$.length;ge<Je;ge++){let Fe=Z($[ge],I[ge],pe);ke(Fe.x,Fe.y,d+se)}for(let ge=0,Je=F.length;ge<Je;ge++){let Fe=F[ge];j=H[ge];for(let ot=0,ht=Fe.length;ot<ht;ot++){let yt=Z(Fe[ot],j[ot],pe);w?ke(yt.x,yt.y+T[u-1].y,T[u-1].x+se):ke(yt.x,yt.y,d+se)}}}xe(),Ee();function xe(){let q=s.length/3;if(h){let te=0,se=W*te;for(let pe=0;pe<z;pe++){let ge=Ae[pe];ne(ge[2]+se,ge[1]+se,ge[0]+se)}te=u+m*2,se=W*te;for(let pe=0;pe<z;pe++){let ge=Ae[pe];ne(ge[0]+se,ge[1]+se,ge[2]+se)}}else{for(let te=0;te<z;te++){let se=Ae[te];ne(se[2],se[1],se[0])}for(let te=0;te<z;te++){let se=Ae[te];ne(se[0]+W*u,se[1]+W*u,se[2]+W*u)}}n.addGroup(q,s.length/3-q,0)}function Ee(){let q=s.length/3,te=0;fe($,te),te+=$.length;for(let se=0,pe=F.length;se<pe;se++){let ge=F[se];fe(ge,te),te+=ge.length}n.addGroup(q,s.length/3-q,1)}function fe(q,te){let se=q.length;for(;--se>=0;){let pe=se,ge=se-1;ge<0&&(ge=q.length-1);for(let Je=0,Fe=u+m*2;Je<Fe;Je++){let ot=W*Je,ht=W*(Je+1),yt=te+pe+ot,U=te+ge+ot,qt=te+ge+ht,at=te+pe+ht;ie(yt,U,qt,at)}}}function ke(q,te,se){l.push(q),l.push(te),l.push(se)}function ne(q,te,se){me(q),me(te),me(se);let pe=s.length/3,ge=b.generateTopUV(n,s,pe-3,pe-2,pe-1);he(ge[0]),he(ge[1]),he(ge[2])}function ie(q,te,se,pe){me(q),me(te),me(pe),me(te),me(se),me(pe);let ge=s.length/3,Je=b.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);he(Je[0]),he(Je[1]),he(Je[3]),he(Je[1]),he(Je[2]),he(Je[3])}function me(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function he(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yh[s.type]().fromJSON(s)),new i(n,e.options)}},Vx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-d),new de(h,1-p),new de(x,1-g)]:[new de(a,1-l),new de(u,1-d),new de(f,1-p),new de(m,1-g)]}};function Wx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var an=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let b=g*h-o;for(let T=0;T<c;T++){let w=T*d-r;p.push(w,-b,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let T=b+c*g,w=b+c*(g+1),E=b+1+c*(g+1),S=b+1+c*g;f.push(T,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},la=class i extends on{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new C,p=new de;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,T=b,w=b+n+1,E=b+n+2,S=b+1;a.push(T,w,S),a.push(w,E,S)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qs=class i extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],T=g/n,w=o+T*a,E=e*Math.cos(w),S=Math.sqrt(e*e-E*E),y=0;g===0&&o===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let P=v/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=E,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(P+y,1-T),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let T=u[g][b+1],w=u[g][b],E=u[g+1][b],S=u[g+1][b+1];(g!==0||o>0)&&f.push(T,w,S),(g!==n-1||l<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ms=class i extends on{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new C,f=new C,p=new C;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,w=(s+1)*x+m;l.push(g,b,w),l.push(b,T,w)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yp(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let s in n)e[s]=n[s]}return e}function Yp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $x(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ad(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var qm={clone:rr,merge:yn},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=$x(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pc=class extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tn=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ln=class extends Ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,a=2*t-n;break;case qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=e,l=2*n-t;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,w=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+b*o[c+E]+T*o[l+E]+w*o[d+E];return r}},xc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},_c=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vc=class extends Ss{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*h+p*2,b=d[g],T=d[g+1],w=e*h+p*2,E=u[w],S=u[w+1],y=Zx(n,t,b,E,s);r[p]=Ym(y,x,T,S,m)}return r}};function Ym(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ym(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Bl(e.settings)&&(n.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Bl(this.settings)&&(Zp(this.settings.inTangents,e),Zp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Bl(this.settings)&&(Qp(this.settings.inTangents,e),Qp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Jy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[h+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Qp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=ec;var ws=class extends Wn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Bo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};bc.prototype.ValueTypeName="color";var Mc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Mc.prototype.ValueTypeName="number";var Sc=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)$t.slerpFlat(r,0,o,c-a,o,c,l);return r}},ca=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Wn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Bo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};wc.prototype.ValueTypeName="vector";var $l={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Jp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Jp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ec=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zm=new Ec,qr=class{constructor(e){this.manager=e!==void 0?e:Zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new WeakMap,Tc=class extends qr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$l.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=kr.get(o);d===void 0&&(d=[],kr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Hr("img");function l(){u(),t&&t(this);let d=kr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}kr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),$l.remove(`image:${e}`);let h=kr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$l.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ua=class extends qr{constructor(e){super(e)}load(e,t,n,s){let r=new gn,o=new Tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Yr=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Js=class extends Yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new pt,Kp=new C,jp=new C,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kp),jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hl=new C,zl=new $t,wi=new C,da=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,zl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,zl,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Hl,zl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,zl,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new C,em=new de,tm=new de,sn=class extends da{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,em,tm),t.subVectors(tm,em)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kh=class extends ha{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Ks=class extends Yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fa=class extends da{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jh=class extends ha{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dr=-90,Nr=1,Zr=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new sn(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new sn(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new sn(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new sn(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new sn(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ac=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rd="\\[\\]\\.:\\/",Qx=new RegExp("["+Rd+"]","g"),Cd="[^"+Rd+"]",Jx="[^"+Rd.replace("\\.","")+"]",Kx=/((?:WC+[\/:])*)/.source.replace("WC",Cd),jx=/(WCOD+)?/.source.replace("WCOD",Jx),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),t_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),n_=new RegExp("^"+Kx+jx+e_+t_+"$"),i_=["material","materials","bones","map"],Gl=["__proto__","constructor","prototype"],ed=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(e){let t=n_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gl.includes(n)||Gl.includes(t.objectIndex)||Gl.includes(s)||Gl.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=ed;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $w=new Float32Array(1);var Nd=class Nd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nd.prototype.isMatrix2=!0;var td=Nd,nm=new de,Rc=class{constructor(e=new de(1/0,1/0),t=new de(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var pa=class{constructor(){this.type="ShapePath",this.color=new qe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new de);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],m=l[(p+1)%f];if(x.y>d!=m.y>d){let g=x.x+(d-x.y)*(m.x-x.x)/(m.y-x.y);h.push(g)}}return h.length>1&&(h.sort((p,x)=>p-x),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ye('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=Ai.area(c);if(u===0)continue;let d=new Rc;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ys;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let u=new ns;u.curves=l.subPath.curves,c.holes.push(u)}return o}};function Pd(i,e,t,n){let s=s_(n);switch(t){case _d:return i*e;case Nc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case vd:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Gc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Wc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $c:case Ma:case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cu:case uu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case du:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s_(i){switch(i){case Nn:case md:return{byteLength:1,components:1};case Jr:case gd:case hi:return{byteLength:2,components:1};case kc:case Dc:return{byteLength:2,components:4};case ui:case Ic:case $n:return{byteLength:4,components:1};case yd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function y0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o_(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l_=`#ifdef USE_ALPHAHASH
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
#endif`,c_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v_=`#ifdef USE_IRIDESCENCE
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
#endif`,b_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,L_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K_=`#ifdef USE_ANISOTROPY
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
#endif`,j_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iv=`PhysicalMaterial material;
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
#endif`,sv=`uniform sampler2D dfgLUT;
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
}`,rv=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vv=`#if defined( USE_MORPHCOLORS )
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
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Xv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,k1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:a_,alphahash_pars_fragment:l_,alphamap_fragment:c_,alphamap_pars_fragment:u_,alphatest_fragment:h_,alphatest_pars_fragment:d_,aomap_fragment:f_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:y_,beginnormal_vertex:x_,bsdfs:__,iridescence_fragment:v_,bumpmap_pars_fragment:b_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:E_,color_fragment:T_,color_pars_fragment:A_,color_pars_vertex:R_,color_vertex:C_,common:P_,defaultnormal_vertex:L_,displacementmap_pars_vertex:I_,displacementmap_vertex:k_,emissivemap_fragment:D_,emissivemap_pars_fragment:N_,colorspace_fragment:U_,colorspace_pars_fragment:F_,envmap_fragment:O_,envmap_common_pars_fragment:B_,envmap_pars_fragment:H_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:K_,envmap_vertex:G_,fog_vertex:V_,fog_pars_vertex:W_,fog_fragment:$_,fog_pars_fragment:X_,gradientmap_pars_fragment:q_,lightmap_pars_fragment:Y_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:Q_,lights_pars_begin:J_,lights_toon_fragment:j_,lights_toon_pars_fragment:ev,lights_phong_fragment:tv,lights_phong_pars_fragment:nv,lights_physical_fragment:iv,lights_physical_pars_fragment:sv,lights_fragment_begin:rv,lights_fragment_maps:ov,lights_fragment_end:av,lightprobes_pars_fragment:lv,logdepthbuf_fragment:cv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:dv,map_fragment:fv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:xv,morphinstance_vertex:_v,morphcolor_vertex:vv,morphnormal_vertex:bv,morphtarget_pars_vertex:Mv,morphtarget_vertex:Sv,normal_fragment_begin:wv,normal_fragment_maps:Ev,normal_pars_fragment:Tv,normal_pars_vertex:Av,normal_vertex:Rv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:kv,opaque_fragment:Dv,packing:Nv,premultiplied_alpha_fragment:Uv,project_vertex:Fv,dithering_fragment:Ov,dithering_pars_fragment:Bv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:Gv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Wv,shadowmask_pars_fragment:$v,skinbase_vertex:Xv,skinning_pars_vertex:qv,skinning_vertex:Yv,skinnormal_vertex:Zv,specularmap_fragment:Qv,specularmap_pars_fragment:Jv,tonemapping_fragment:Kv,tonemapping_pars_fragment:jv,transmission_fragment:e1,transmission_pars_fragment:t1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:u1,cube_frag:h1,depth_vert:d1,depth_frag:f1,distance_vert:p1,distance_frag:m1,equirect_vert:g1,equirect_frag:y1,linedashed_vert:x1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:b1,meshlambert_vert:M1,meshlambert_frag:S1,meshmatcap_vert:w1,meshmatcap_frag:E1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:I1,meshtoon_frag:k1,points_vert:D1,points_frag:N1,shadow_vert:U1,shadow_frag:F1,sprite_vert:O1,sprite_frag:B1},Aa=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:tr});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===ir&&(t.minFilter=En),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_u=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new We(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===is||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vu(i,e,t){return new Aa(i,{minFilter:ir,generateMipmaps:e,type:hi,colorSpace:Ho,depthBuffer:t})}function eo(i,e,t){return new Dn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:An,blending:tr,depthTest:!1,depthWrite:!1})}function Qm(i){return eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jm(i){return eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H1=256,Km=256,z1=512,Od=class{constructor(e){this._cubeMapGenerator=new _u(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mu(6/r),16),H1),a=Math.min(2*o,Km),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=vu(o,!1,!1),n.texture.minFilter=En);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=G1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===is||e.mapping===Rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mu(s),Km),z1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function G1(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ui={basic:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:yn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:yn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:yn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:yn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:yn([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:yn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:yn([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:yn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:yn([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:yn([Pe.common,Pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:yn([Pe.lights,Pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ui.physical={uniforms:yn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var yu={r:0,b:0,g:0},V1=new pt,x0=new tt;x0.set(-1,0,0,0,1,0,0,0,1);function W1(i,e,t,n,s,r){let o=new qe(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let y=S.mapping;(y===is||y===Rs||y===ga||y===ya)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){let S=E.background,y=f.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(E,y));let v=E.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==v){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Od(i)),y.renderTarget=p.fromTexture(S,v,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function g(E){let S=!1,y=x(E);y===null?T(o,a):y&&y.isColor&&(T(y,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new We(new In(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:rr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(x0),c.material.toneMapped=ft.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new We(new an(2,2),new Dn({name:"BackgroundMaterial",uniforms:rr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,S){E.getRGB(yu,Ad(i)),t.buffers.color.setClear(yu.r,yu.g,yu.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:b,dispose:w}}function $1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(F,O,D,B,$){let Z=!1,W=d(F,B,D,O);r!==W&&(r=W,c(r.object)),Z=f(F,B,D,$),Z&&p(F,B,D,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,w(F,O,D,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,O,D,B){let $=B.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let W=F.isInstancedMesh===!0?F.id:0,N=Z[W];N===void 0&&(N={},Z[W]=N);let I=N[D.id];I===void 0&&(I={},N[D.id]=I);let H=I[$];return H===void 0&&(H=h(l()),I[$]=H),H}function h(F){let O=[],D=[],B=[];for(let $=0;$<t;$++)O[$]=0,D[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,O,D,B){let $=r.attributes,Z=O.attributes,W=0,N=D.getAttributes();for(let I in N)if(N[I].location>=0){let j=$[I],re=Z[I];if(re===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),j===void 0||j.attribute!==re||re&&j.data!==re.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function p(F,O,D,B){let $={},Z=O.attributes,W=0,N=D.getAttributes();for(let I in N)if(N[I].location>=0){let j=Z[I];j===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(j=F.instanceColor));let re={};re.attribute=j,j&&j.data&&(re.data=j.data),$[I]=re,W++}r.attributes=$,r.attributesNum=W,r.index=B}function x(){let F=r.newAttributes;for(let O=0,D=F.length;O<D;O++)F[O]=0}function m(F){g(F,0)}function g(F,O){let D=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;D[F]=1,B[F]===0&&(i.enableVertexAttribArray(F),B[F]=1),$[F]!==O&&(i.vertexAttribDivisor(F,O),$[F]=O)}function b(){let F=r.newAttributes,O=r.enabledAttributes;for(let D=0,B=O.length;D<B;D++)O[D]!==F[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function T(F,O,D,B,$,Z,W){W===!0?i.vertexAttribIPointer(F,O,D,$,Z):i.vertexAttribPointer(F,O,D,B,$,Z)}function w(F,O,D,B){x();let $=B.attributes,Z=D.getAttributes(),W=O.defaultAttributeValues;for(let N in Z){let I=Z[N];if(I.location>=0){let H=$[N];if(H===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(H=F.instanceColor)),H!==void 0){let j=H.normalized,re=H.itemSize,Ae=e.get(H);if(Ae===void 0)continue;let z=Ae.buffer,oe=Ae.type,xe=Ae.bytesPerElement,Ee=oe===i.INT||oe===i.UNSIGNED_INT||H.gpuType===Ic;if(H.isInterleavedBufferAttribute){let fe=H.data,ke=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ne=H.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ie=0;ie<I.locationSize;ie++)g(I.location+ie,fe.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ie=0;ie<I.locationSize;ie++)m(I.location+ie);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ie=0;ie<I.locationSize;ie++)T(I.location+ie,re/I.locationSize,oe,j,ke*xe,(ne+re/I.locationSize*ie)*xe,Ee)}else{if(H.isInstancedBufferAttribute){for(let fe=0;fe<I.locationSize;fe++)g(I.location+fe,H.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let fe=0;fe<I.locationSize;fe++)m(I.location+fe);i.bindBuffer(i.ARRAY_BUFFER,z);for(let fe=0;fe<I.locationSize;fe++)T(I.location+fe,re/I.locationSize,oe,j,re*xe,re/I.locationSize*fe*xe,Ee)}}else if(W!==void 0){let j=W[N];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(I.location,j);break;case 3:i.vertexAttrib3fv(I.location,j);break;case 4:i.vertexAttrib4fv(I.location,j);break;default:i.vertexAttrib1fv(I.location,j)}}}}b()}function E(){P();for(let F in n){let O=n[F];for(let D in O){let B=O[D];for(let $ in B){let Z=B[$];for(let W in Z)u(Z[W].object),delete Z[W];delete B[$]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let D in O){let B=O[D];for(let $ in B){let Z=B[$];for(let W in Z)u(Z[W].object),delete Z[W];delete B[$]}}delete n[F.id]}function y(F){for(let O in n){let D=n[O];for(let B in D){let $=D[B];if($[F.id]===void 0)continue;let Z=$[F.id];for(let W in Z)u(Z[W].object),delete Z[W];delete $[F.id]}}}function v(F){for(let O in n){let D=n[O],B=F.isInstancedMesh===!0?F.id:0,$=D[B];if($!==void 0){for(let Z in $){let W=$[Z];for(let N in W)u(W[N].object),delete W[N];delete $[Z]}delete D[B],Object.keys(D).length===0&&delete n[O]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function X1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==di&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let v=y===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Nn&&y!==$n&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:S}}function Y1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,T=b*4,w=g.clippingState||null;l.value=w,w=u(p,h,T,f);for(let E=0;E!==T;++E)w[E]=t[E];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=f;T!==x;++T,w+=4)o.copy(d[T]).applyMatrix4(b,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var jm=256,Z1=3,Q1=20,_0=256,v0=16,J1=3,K1=new C,j1=new qe,jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _u(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=K1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(j1));let m=new Zr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jm,mu(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Rs?this._setSize(e.image.length===0?jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vu(e,!1,!1),n=Math.log2(e)-Z1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eb(),this._integrationMaterial=tb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/v0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-J1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function eb(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_0}u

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
	`)}function tb(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v0}},`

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
	`)}function nb(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q1}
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
	`)}function ib(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ga||f===ya)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Aa(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ga||f===ya,x=f===is||f===Rs;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new jr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new jr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ga?h.mapping=is:f===ya&&(h.mapping=Rs),h}function l(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function sb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function rb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,T=m.count>=65535?qo:Xo,w=new T(Math.ceil(b/3)*6,1),E=w.array;if(x!==null){let y=x.array;g=x.version;for(let v=0,P=0;v<b;v+=3){let R=y[v+0],F=y[v+1],O=y[v+2];E[P++]=R,E[P++]=F,E[P++]=F,E[P++]=O,E[P++]=O,E[P++]=R}}else{g=m.version;for(let y=0,v=0;y<b;y+=3){let P=y+0,R=y+1,F=y+2;E[v++]=P,E[v++]=R,E[v++]=R,E[v++]=F,E[v++]=F,E[v++]=P}}w.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,w)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ob(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ab(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lb(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let w=a.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*E*4*d),y=new Vo(S,w,E,d);y.type=$n,y.needsUpdate=!0;let v=T*4;for(let R=0;R<d;R++){let F=m[R],O=g[R],D=b[R],B=w*E*4*R;for(let $=0;$<F.count;$++){let Z=$*v;f===!0&&(s.fromBufferAttribute(F,$),S[B+Z+0]=s.x,S[B+Z+1]=s.y,S[B+Z+2]=s.z,S[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(O,$),S[B+Z+4]=s.x,S[B+Z+5]=s.y,S[B+Z+6]=s.z,S[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(D,$),S[B+Z+8]=s.x,S[B+Z+9]=s.y,S[B+Z+10]=s.z,S[B+Z+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:y,size:new de(w,E)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function cb(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ub={[ad]:"LINEAR_TONE_MAPPING",[ld]:"REINHARD_TONE_MAPPING",[cd]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[hd]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[ud]:"CUSTOM_TONE_MAPPING"};function hb(i,e,t,n,s,r){let o=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new on;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(u,d),f=new fa(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,T=[],w=!1,E=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let v=0;v<T.length;v++){let P=T[v];P.setSize&&P.setSize(S,y)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let y=o.width,v=o.height;T.length>0&&a===null&&(a=new Gn(y,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(y,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new es(y,v),r===!0&&(c.format=Di,c.type=sr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let F=T[R];F.setSize&&F.setSize(y,v),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===ki&&T.length===0)return!1;if(b=y,y!==null){let v=y.width,P=y.height;(o.width!==v||o.height!==P)&&this.setSize(v,P)}return w===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ki,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),v=(y-E)/1e3;E=y;let P=o,R=a;for(let F=0;F<T.length;F++){let O=T[F];O.enabled!==!1&&(O.render(S,R,P,v),O.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},ft.getTransfer(p)===bt&&(d.defines.SRGB_TRANSFER="");let F=ub[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(b),S.render(h,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var b0=new gn,M0=new es(1,1),S0=new Ko(1),w0=new Vo,E0=new sc,T0=new Qo,e0=[],t0=[],n0=new Float32Array(16),i0=new Float32Array(9),s0=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mu(i,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function gb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;s0.set(n),i.uniformMatrix2fv(this.addr,!1,s0),en(t,n)}}function yb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;i0.set(n),i.uniformMatrix3fv(this.addr,!1,i0),en(t,n)}}function xb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;n0.set(n),i.uniformMatrix4fv(this.addr,!1,n0),en(t,n)}}function _b(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Su(i){return i.version===0&&(i.compareFunction=Sd,i.needsUpdate=!0),i}function Ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Su(M0):r=b0,t.setTexture2D(e||r,s)}function Rb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||E0,s)}function Cb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Su(S0):r=T0,t.setTextureCube(e||r,s)}function Pb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||w0,s)}function Lb(i){switch(i){case 5126:return db;case 35664:return fb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return yb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return vb;case 35668:case 35672:return bb;case 35669:case 35673:return Mb;case 5125:return Sb;case 36294:return wb;case 36295:return Eb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Ib(i,e){i.uniform1fv(this.addr,e)}function kb(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function Db(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function Nb(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function Ub(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fb(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ob(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bb(i,e){i.uniform1iv(this.addr,e)}function Hb(i,e){i.uniform2iv(this.addr,e)}function zb(i,e){i.uniform3iv(this.addr,e)}function Gb(i,e){i.uniform4iv(this.addr,e)}function Vb(i,e){i.uniform1uiv(this.addr,e)}function Wb(i,e){i.uniform2uiv(this.addr,e)}function $b(i,e){i.uniform3uiv(this.addr,e)}function Xb(i,e){i.uniform4uiv(this.addr,e)}function qb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Su(M0):o=b0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||E0,r[o])}function Zb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Su(S0):o=T0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Qb(i,e,t){let n=this.cache,s=e.length,r=Mu(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||w0,r[o])}function Jb(i){switch(i){case 5126:return Ib;case 35664:return kb;case 35665:return Db;case 35666:return Nb;case 35674:return Ub;case 35675:return Fb;case 35676:return Ob;case 5124:case 35670:return Bb;case 35667:case 35671:return Hb;case 35668:case 35672:return zb;case 35669:case 35673:return Gb;case 5125:return Vb;case 36294:return Wb;case 36295:return $b;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return Qb}}var Bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lb(t.type)}},Hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jb(t.type)}},zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function r0(i,e){i.seq.push(e),i.map[e.id]=e}function Kb(i,e,t){let n=i.name,s=n.length;for(Ud.lastIndex=0;;){let r=Ud.exec(n),o=Ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){r0(t,c===void 0?new Bd(a,i,e):new Hd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new zd(a),r0(t,d)),t=d}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Kb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function o0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jb=37297,eM=0;function tM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var a0=new tt;function nM(i){ft._getMatrix(a0,ft.workingColorSpace,i);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function l0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(e),a)}else return r}function iM(i,e){let t=nM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[ad]:"Linear",[ld]:"Reinhard",[cd]:"Cineon",[ma]:"ACESFilmic",[hd]:"AgX",[dd]:"Neutral",[ud]:"Custom"};function rM(i,e){let t=sM[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xu=new C;function oM(){ft.getLuminanceCoefficients(xu);let i=xu.x.toFixed(4),e=xu.y.toFixed(4),t=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function lM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ta(i){return i!==""}function c0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function u0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(i){return i.replace(uM,hM)}function hM(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(t)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(i){return i.replace(dM,fM)}function fM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var pM={[er]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function mM(i){return pM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[Rs]:"ENVMAP_MODE_REFRACTION"};function yM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[wm]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};function _M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function vM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yM(t),d=_M(t),h=aM(t),f=lM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(x=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?rt.tonemapping_pars_fragment:"",t.toneMapping!==ki?rM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,iM("linearToOutputTexel",t.outputColorSpace),oM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Gd(o),o=c0(o,t),o=u0(o,t),a=Gd(a),a=c0(a,t),a=u0(a,t),o=h0(o),a=h0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+o,T=g+m+a,w=o0(s,s.VERTEX_SHADER,b),E=o0(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(E)||"",B=F.trim(),$=O.trim(),Z=D.trim(),W=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,E);else{let I=l0(s,w,"vertex"),H=l0(s,E,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+I+`
`+H)}else B!==""?Ye("WebGLProgram: Program Info Log:",B):($===""||Z==="")&&(N=!1);N&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:$,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(w),s.deleteShader(E),y=new Kr(s,p),v=cM(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,jb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var bM=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wd(e),t.set(e,n)),n}},Wd=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function MM(i){return i===Cs||i===Ma||i===Sa}function SM(i,e,t,n,s,r){let o=new Wo,a=new Vd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,v,P,R,F,O){let D=R.fog,B=F.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||$,Z),N=h[y.type],I=n.precision;y.precision!==null&&(I=n.getMaxPrecision(y.precision),I!==y.precision&&Ye("WebGLProgram.getParameters:",y.precision,"not supported, using",I,"instead."));let H=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,j=H!==void 0?H.length:0,re=0;B.morphAttributes.position!==void 0&&(re=1),B.morphAttributes.normal!==void 0&&(re=2),B.morphAttributes.color!==void 0&&(re=3);let Ae,z,oe,xe;if(N){let Ce=Ui[N];Ae=Ce.vertexShader,z=Ce.fragmentShader}else{Ae=y.vertexShader,z=y.fragmentShader;let Ce=a.getVertexShaderStage(y),st=a.getFragmentShaderStage(y);a.update(y,Ce,st),oe=Ce.id,xe=st.id}let Ee=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,ne=F.isBatchedMesh===!0,ie=!!y.map,me=!!y.matcap,he=!!W,q=he&&W.isPMREMTexture===!0,te=!!y.aoMap,se=!!y.lightMap,pe=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,Je=!!y.displacementMap,Fe=!!y.emissiveMap,ot=!!y.metalnessMap,ht=!!y.roughnessMap,yt=y.anisotropy>0,U=y.clearcoat>0,qt=y.diffuseRoughness>0,at=y.dispersion>0,At=y.retroreflectivity>0,_e=y.iridescence>0,Ot=y.sheen>0,$e=y.transmission>0,et=yt&&!!y.anisotropyMap,A=U&&!!y.clearcoatMap,_=U&&!!y.clearcoatNormalMap,G=U&&!!y.clearcoatRoughnessMap,le=qt&&!!y.diffuseRoughnessMap,ee=_e&&!!y.iridescenceMap,ve=_e&&!!y.iridescenceThicknessMap,Me=Ot&&!!y.sheenColorMap,J=Ot&&!!y.sheenRoughnessMap,K=!!y.specularMap,be=!!y.specularColorMap,De=!!y.specularIntensityMap,L=$e&&!!y.transmissionMap,Q=$e&&!!y.thicknessMap,ce=!!y.gradientMap,ye=!!y.alphaMap,Te=y.alphaTest>0,Re=!!y.alphaHash,Ze=!!y.extensions,ue=ki;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ue=i.toneMapping);let nt=q?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ze={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:Ae,fragmentShader:z,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:I,batching:ne,batchingColor:ne&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ie,matcap:me,envMap:he,envMapMode:he&&W.mapping,envMapPMREM:q,envMapMaxLod:q?nt.length-1:null,envMapSize:q?nt[0].width:null,aoMap:te,lightMap:se,bumpMap:pe,normalMap:ge,displacementMap:Je,emissiveMap:Fe,normalMapObjectSpace:ge&&y.normalMapType===Rm,normalMapTangentSpace:ge&&y.normalMapType===wa,packedNormalMap:ge&&y.normalMapType===wa&&MM(y.normalMap.format),metalnessMap:ot,roughnessMap:ht,anisotropy:yt,anisotropyMap:et,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:G,diffuseRoughness:qt,diffuseRoughnessMap:le,dispersion:at,retroreflection:At,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:ve,sheen:Ot,sheenColorMap:Me,sheenRoughnessMap:J,specularMap:K,specularColorMap:be,specularIntensityMap:De,transmission:$e,transmissionMap:L,thicknessMap:Q,gradientMap:ce,opaque:y.transparent===!1&&y.blending===As&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:Re,combine:y.combine,mapUv:ie&&f(y.map.channel),aoMapUv:te&&f(y.aoMap.channel),lightMapUv:se&&f(y.lightMap.channel),bumpMapUv:pe&&f(y.bumpMap.channel),normalMapUv:ge&&f(y.normalMap.channel),displacementMapUv:Je&&f(y.displacementMap.channel),emissiveMapUv:Fe&&f(y.emissiveMap.channel),metalnessMapUv:ot&&f(y.metalnessMap.channel),roughnessMapUv:ht&&f(y.roughnessMap.channel),anisotropyMapUv:et&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:K&&f(y.specularMap.channel),specularColorMapUv:be&&f(y.specularColorMap.channel),specularIntensityMapUv:De&&f(y.specularIntensityMap.channel),transmissionMapUv:L&&f(y.transmissionMap.channel),thicknessMapUv:Q&&f(y.thicknessMap.channel),alphaMapUv:ye&&f(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ge||yt),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(ie||ye),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:re,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ie&&y.map.isVideoTexture===!0&&ft.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:Fe&&y.emissiveMap.isVideoTexture===!0&&ft.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zt,flipSided:y.side===An,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)v.push(P),v.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(v,y),g(v,y)),v.push(y.customProgramCacheKey),v.join()}function m(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function g(y,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function b(y){let v=h[y.type],P;if(v){let R=Ui[v];P=qm.clone(R.uniforms)}else P=y.uniforms;return P}function T(y,v){let P=u.get(v);return P!==void 0?++P.usedTimes:(P=new vM(i,v,y,s),c.push(P),u.set(v,P)),P}function w(y){if(--y.usedTimes===0){let v=c.indexOf(y);c[v]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function wM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function EM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function p0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,x,m,g){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=p,b.materialVariant=o(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=m,b.group=g),e++,b}function l(h,f,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let T=a(h,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,f,p,x,m,g){let b=a(h,f,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,f){t.length>1&&t.sort(h||EM),n.length>1&&n.sort(f||f0),s.length>1&&s.sort(f||f0)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function TM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new p0,i.set(n,[o])):s>=r.length?(o=new p0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new qe};break;case"SpotLight":t={position:new C,direction:new C,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function PM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function LM(i){let e=new AM,t=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new pt,o=new pt;function a(c){let u=0,d=0,h=0,f=0,p=0,x=0,m=0,g=0,b=0,T=0,w=0,E=0,S=0,y=0,v=0,P=0;c.sort(PM);for(let F=0,O=c.length;F<O;F++){let D=c[F],B=D.color,$=D.intensity,Z=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Cs?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*$,d+=B.g*$,h+=B.b*$;else if(D.isSunLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,H=t.get(D);H.shadowIntensity=I.intensity,H.shadowBias=I.bias,H.shadowNormalBias=I.normalBias,H.shadowRadius=I.radius,H.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=W;let j=I.getViewportCount();for(let re=0;re<j;re++)n.sunShadowMatrix[x+re]=I.getMatrix(re),n.sunShadowCascade[x+re]=I._cascadeData[re];x+=j,p++}n.sun[f]=N,f++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let I=D.shadow,H=t.get(D);H.shadowIntensity=I.intensity,H.shadowBias=I.bias,H.shadowNormalBias=I.normalBias,H.shadowRadius=I.radius,H.shadowMapSize=I.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=N,m++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(B).multiplyScalar($),N.distance=Z,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[b]=N;let I=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,I.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[b]=I.matrix,D.castShadow){let H=t.get(D);H.shadowIntensity=I.intensity,H.shadowBias=I.bias,H.shadowNormalBias=I.normalBias,H.shadowRadius=I.radius,H.shadowMapSize=I.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=W,y++}b++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(B).multiplyScalar($),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=N,T++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let I=D.shadow,H=t.get(D);H.shadowIntensity=I.intensity,H.shadowBias=I.bias,H.shadowNormalBias=I.normalBias,H.shadowRadius=I.radius,H.shadowMapSize=I.mapSize,H.shadowCameraNear=I.camera.near,H.shadowCameraFar=I.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=N,g++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar($),N.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[w]=N,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=b,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=v,n.version=CM++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let w=c[b];if(w.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(w.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function m0(i){let e=new LM(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function IM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new m0(i),e.set(s,[a])):r>=o.length?(a=new m0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,NM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],UM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],g0=new pt,Ea=new C,Fd=new C;function FM(i,e,t){let n=new bs,s=new de,r=new de,o=new St,a=new mc,l=new gc,c={},u=t.maxTextureSize,d={[Ts]:An,[An]:Ts,[zt]:zt},h=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:kM,fragmentShader:DM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(S,y,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===rm&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(tr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=S.length;B<$;B++){let Z=S[B],W=Z.shadow;if(W===void 0){Ye("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let N=W.getFrameExtents();s.multiply(N),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,W.mapSize.y=r.y));let I=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=I,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Qr){if(Z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Gn(s.x,s.y,{format:Cs,type:hi,minFilter:En,magFilter:En,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new es(s.x,s.y,$n),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=Ri,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut}else Z.isPointLight?(W.map=new Aa(s.x),W.map.depthTexture=new Ko(s.x,ui)):(W.map=new Gn(s.x,s.y),W.map.depthTexture=new es(s.x,s.y,ui)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=Ri,this.type===er?(W.map.depthTexture.compareFunction=I?Md:bd,W.map.depthTexture.minFilter=En,W.map.depthTexture.magFilter=En):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let H=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,v);let j=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let re=0;re<H;re++){let Ae=W.getCamera(re);if(Z.isPointLight){let z=W.camera,oe=W.matrix,xe=Z.distance||z.far;xe!==z.far&&(z.far=xe,z.updateProjectionMatrix()),Ea.setFromMatrixPosition(Z.matrixWorld),z.position.copy(Ea),Fd.copy(z.position),Fd.add(NM[re]),z.up.copy(UM[re]),z.lookAt(Fd),z.updateMatrixWorld(),oe.makeTranslation(-Ea.x,-Ea.y,-Ea.z),g0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(g0,z.coordinateSystem,z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,re),i.clear();else{re===0&&(i.setRenderTarget(W.map),i.clear());let z=W.getViewport(re);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(o)}n=W.getFrustum(re),w(y,v,Ae,Z,j,this.type)}W.isPointLightShadow!==!0&&this.type===Qr&&b(W,v),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,F)};function b(S,y){let v=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(s.x,s.y,{format:Cs,type:hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,v,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,v,f,x,null)}function T(S,y,v,P){let R=null,F=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=R.uuid,D=y.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let $=B[D];$===void 0&&($=R.clone(),B[D]=$,y.addEventListener("dispose",E)),R=$}if(R.visible=y.visible,R.wireframe=y.wireframe,P===Qr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=v}return R}function w(S,y,v,P,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Qr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let B=e.update(S),$=S.material;if(Array.isArray($)){let Z=B.groups;for(let W=0,N=Z.length;W<N;W++){let I=Z[W],H=$[I.materialIndex];if(H&&H.visible){let j=T(S,H,P,F);S.onBeforeShadow(i,S,y,v,B,j,I),i.renderBufferDirect(v,null,B,j,S,I),S.onAfterShadow(i,S,y,v,B,j,I)}}}else if($.visible){let Z=T(S,$,P,F);S.onBeforeShadow(i,S,y,v,B,Z,null),i.renderBufferDirect(v,null,B,Z,S,null),S.onAfterShadow(i,S,y,v,B,Z,null)}}let D=S.children;for(let B=0,$=D.length;B<$;B++)w(D[B],y,v,P,R,F)}function E(S){S.target.removeEventListener("dispose",E);for(let v in c){let P=c[v],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function OM(i,e){function t(){let L=!1,Q=new St,ce=null,ye=new St(0,0,0,0);return{setMask:function(Te){ce!==Te&&!L&&(i.colorMask(Te,Te,Te,Te),ce=Te)},setLocked:function(Te){L=Te},setClear:function(Te,Re,Ze,ue,nt){nt===!0&&(Te*=ue,Re*=ue,Ze*=ue),Q.set(Te,Re,Ze,ue),ye.equals(Q)===!1&&(i.clearColor(Te,Re,Ze,ue),ye.copy(Q))},reset:function(){L=!1,ce=null,ye.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,ce=null,ye=null,Te=null;return{setReversed:function(Re){if(Q!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Q=Re;let ue=Te;Te=null,this.setClear(ue)}},getReversed:function(){return Q},setTest:function(Re){Re?fe(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Re){ce!==Re&&!L&&(i.depthMask(Re),ce=Re)},setFunc:function(Re){if(Q&&(Re=Om[Re]),ye!==Re){switch(Re){case Xl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Re}},setLocked:function(Re){L=Re},setClear:function(Re){Te!==Re&&(Te=Re,Q&&(Re=1-Re),i.clearDepth(Re))},reset:function(){L=!1,ce=null,ye=null,Te=null,Q=!1}}}function s(){let L=!1,Q=null,ce=null,ye=null,Te=null,Re=null,Ze=null,ue=null,nt=null;return{setTest:function(ze){L||(ze?fe(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(ze){Q!==ze&&!L&&(i.stencilMask(ze),Q=ze)},setFunc:function(ze,Ce,st){(ce!==ze||ye!==Ce||Te!==st)&&(i.stencilFunc(ze,Ce,st),ce=ze,ye=Ce,Te=st)},setOp:function(ze,Ce,st){(Re!==ze||Ze!==Ce||ue!==st)&&(i.stencilOp(ze,Ce,st),Re=ze,Ze=Ce,ue=st)},setLocked:function(ze){L=ze},setClear:function(ze){nt!==ze&&(i.clearStencil(ze),nt=ze)},reset:function(){L=!1,Q=null,ce=null,ye=null,Te=null,Re=null,Ze=null,ue=null,nt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,T=null,w=null,E=null,S=null,y=null,v=new qe(0,0,0),P=0,R=!1,F=null,O=null,D=null,B=null,$=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,N=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(I)[1]),W=N>=1):I.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),W=N>=2);let H=null,j={},re=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),z=new St().fromArray(re),oe=new St().fromArray(Ae);function xe(L,Q,ce,ye){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(L,Re),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ce;Ze++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Q+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let Ee={};Ee[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Fr),ge(!1),Je(nd),fe(i.CULL_FACE),se(tr);function fe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ke(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ne(L,Q){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Q&&h[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),h[i.DRAW_FRAMEBUFFER]=Q,h[i.READ_FRAMEBUFFER]=Q,!0):h[L]===Q?!1:(i.bindFramebuffer(L,Q),h[L]=Q,!0)}function ie(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function me(L,Q){let ce=p,ye=!1;if(L){ce=f.get(Q),ce===void 0&&(ce=[],f.set(Q,ce));let Te=L.textures;if(ce.length!==Te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ze=Te.length;Re<Ze;Re++)ce[Re]=i.COLOR_ATTACHMENT0+Re;ce.length=Te.length,ye=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ce)}function he(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let q={[nr]:i.FUNC_ADD,[am]:i.FUNC_SUBTRACT,[lm]:i.FUNC_REVERSE_SUBTRACT};q[cm]=i.MIN,q[um]=i.MAX;let te={[hm]:i.ZERO,[dm]:i.ONE,[fm]:i.SRC_COLOR,[rd]:i.SRC_ALPHA,[_m]:i.SRC_ALPHA_SATURATE,[ym]:i.DST_COLOR,[mm]:i.DST_ALPHA,[pm]:i.ONE_MINUS_SRC_COLOR,[od]:i.ONE_MINUS_SRC_ALPHA,[xm]:i.ONE_MINUS_DST_COLOR,[gm]:i.ONE_MINUS_DST_ALPHA,[vm]:i.CONSTANT_COLOR,[bm]:i.ONE_MINUS_CONSTANT_COLOR,[Mm]:i.CONSTANT_ALPHA,[Sm]:i.ONE_MINUS_CONSTANT_ALPHA};function se(L,Q,ce,ye,Te,Re,Ze,ue,nt,ze){if(L===tr){m===!0&&(ke(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),L!==om){if(L!==g||ze!==R){if((b!==nr||E!==nr)&&(i.blendEquation(i.FUNC_ADD),b=nr,E=nr),ze)switch(L){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",L);break}else switch(L){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case id:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sd:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",L);break}T=null,w=null,S=null,y=null,v.set(0,0,0),P=0,g=L,R=ze}return}Te=Te||Q,Re=Re||ce,Ze=Ze||ye,(Q!==b||Te!==E)&&(i.blendEquationSeparate(q[Q],q[Te]),b=Q,E=Te),(ce!==T||ye!==w||Re!==S||Ze!==y)&&(i.blendFuncSeparate(te[ce],te[ye],te[Re],te[Ze]),T=ce,w=ye,S=Re,y=Ze),(ue.equals(v)===!1||nt!==P)&&(i.blendColor(ue.r,ue.g,ue.b,nt),v.copy(ue),P=nt),g=L,R=!1}function pe(L,Q){L.side===zt?ke(i.CULL_FACE):fe(i.CULL_FACE);let ce=L.side===An;Q&&(ce=!ce),ge(ce),L.blending===As&&L.transparent===!1?se(tr):se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ye=L.stencilWrite;a.setTest(ye),ye&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function Je(L){L!==im?(fe(i.CULL_FACE),L!==O&&(L===nd?i.cullFace(i.BACK):L===sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),O=L}function Fe(L){L!==D&&(W&&i.lineWidth(L),D=L)}function ot(L,Q,ce){L?(fe(i.POLYGON_OFFSET_FILL),(B!==Q||$!==ce)&&(B=Q,$=ce,o.getReversed()&&(Q=-Q,ce=-ce),i.polygonOffset(Q,ce))):ke(i.POLYGON_OFFSET_FILL)}function ht(L){L?fe(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function yt(L){L===void 0&&(L=i.TEXTURE0+Z-1),H!==L&&(i.activeTexture(L),H=L)}function U(L,Q,ce){ce===void 0&&(H===null?ce=i.TEXTURE0+Z-1:ce=H);let ye=j[ce];ye===void 0&&(ye={type:void 0,texture:void 0},j[ce]=ye),(ye.type!==L||ye.texture!==Q)&&(H!==ce&&(i.activeTexture(ce),H=ce),i.bindTexture(L,Q||Ee[L]),ye.type=L,ye.texture=Q)}function qt(){let L=j[H];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function _e(){try{i.texSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function _(){try{i.texStorage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function G(){try{i.texImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function le(){try{i.texImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ee(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function ve(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function Me(L){z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),z.copy(L))}function J(L){oe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),oe.copy(L))}function K(L,Q){let ce=c.get(Q);ce===void 0&&(ce=new WeakMap,c.set(Q,ce));let ye=ce.get(L);ye===void 0&&(ye=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,ye,ye),ce.set(L,ye))}function be(L,Q,ce){let Te=c.get(Q).get(L);l[Te]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ce),l[Te]=ce)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},H=null,j={},h={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,T=null,w=null,E=null,S=null,y=null,v=new qe(0,0,0),P=0,R=!1,F=null,O=null,D=null,B=null,$=null,z.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:ke,bindFramebuffer:ne,getBoundFramebuffer:ie,drawBuffers:me,useProgram:he,setBlending:se,setMaterial:pe,setFlipSided:ge,setCullFace:Je,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ht,activeTexture:yt,bindTexture:U,unbindTexture:qt,compressedTexImage2D:at,compressedTexImage3D:At,texImage2D:G,texImage3D:le,pixelStorei:ve,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:be,texStorage2D:A,texStorage3D:_,texSubImage2D:_e,texSubImage3D:Ot,compressedTexSubImage2D:$e,compressedTexSubImage3D:et,scissor:Me,viewport:J,reset:De}}function BM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):Hr("canvas")}function b(A,_,G){let le=1,ee=et(A);if((ee.width>G||ee.height>G)&&(le=G/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ve=Math.floor(le*ee.width),Me=Math.floor(le*ee.height);h===void 0&&(h=g(ve,Me));let J=_?g(ve,Me):h;return J.width=ve,J.height=Me,J.getContext("2d").drawImage(A,0,0,ve,Me),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ve+"x"+Me+")."),J}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function T(A){return A.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,_,G,le,ee,ve=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me;le&&(Me=e.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&Me&&(J=Me.R16_EXT),G===i.SHORT&&Me&&(J=Me.R16_SNORM_EXT)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),_===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(J=Me.RG16_EXT),G===i.SHORT&&Me&&(J=Me.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(J=Me.RGB16_EXT),G===i.SHORT&&Me&&(J=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){let K=ve?zo:ft.getTransfer(ee);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=K===bt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(J=Me.RGBA16_EXT),G===i.SHORT&&Me&&(J=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(A,_){let G;return A?_===null||_===ui||_===sr?G=i.DEPTH24_STENCIL8:_===$n?G=i.DEPTH32F_STENCIL8:_===Jr&&(G=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ui||_===sr?G=i.DEPTH_COMPONENT24:_===$n?G=i.DEPTH_COMPONENT32F:_===Jr&&(G=i.DEPTH_COMPONENT16),G}function v(A,_){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ut&&A.minFilter!==En?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function P(A){let _=new WeakRef(A);n.get(A).__ref=_,p.add(_),x.register(A,_,_)}function R(A){let _=n.get(A).__ref;_!==void 0&&(p.delete(_),x.unregister(_))}function F(A){D(A.target)}function O(A){B(A.target)}function D(A){A.removeEventListener("dispose",F),R(A),Z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function B(A){A.removeEventListener("dispose",O),R(A),N(A)}function $(){for(let A of p){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?B(_):D(_))}p.clear(),d.clear()}function Z(A){let _=n.get(A);if(_.__webglInit===void 0)return;let G=A.source,le=f.get(G);if(le){let ee=le[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(A),Object.keys(le).length===0&&f.delete(G)}n.remove(A)}function W(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let G=A.source,le=f.get(G);delete le[_.__cacheKey],o.memory.textures--}function N(A){let _=n.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&D(G),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let ve=0;ve<_.__webglFramebuffer[ee].length;ve++)i.deleteFramebuffer(_.__webglFramebuffer[ee][ve]);else i.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[ee]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let le=A.textures;for(let ee=0,ve=le.length;ee<ve;ee++){let Me=n.get(le[ee]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(le[ee])}n.remove(A)}let I=0;function H(){I=0}function j(){return I}function re(A){I=A}function Ae(){let A=I;return A>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function z(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function oe(A,_){let G=n.get(A);if(A.isVideoTexture&&Ot(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let le=A.image;if(le===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{se(G,A,_);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function xe(A,_){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){se(G,A,_);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function Ee(A,_){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){se(G,A,_);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function fe(A,_){let G=n.get(A);if(A.version>0&&G.__version!==A.version){pe(G,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}let ke={[Or]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[jl]:i.MIRRORED_REPEAT},ne={[Ut]:i.NEAREST,[Lc]:i.NEAREST_MIPMAP_NEAREST,[pd]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Tm]:i.LINEAR_MIPMAP_NEAREST,[ir]:i.LINEAR_MIPMAP_LINEAR},ie={[Pm]:i.NEVER,[Sd]:i.ALWAYS,[Lm]:i.LESS,[bd]:i.LEQUAL,[Im]:i.EQUAL,[Md]:i.GEQUAL,[km]:i.GREATER,[Dm]:i.NOTEQUAL};function me(A,_){let G=_.magFilter,le=_.minFilter;if(_.type===$n&&_.format!==Ri&&_.format!==Di&&e.has("OES_texture_float_linear")===!1&&((G!==Ut||le!==Ut&&le!==Lc)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ut,le=le!==Ut&&le!==En&&_.mipmaps.length>0?Lc:Ut),i.texParameteri(A,i.TEXTURE_WRAP_S,ke[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ke[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ke[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ne[G]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ne[le]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ie[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ut||_.minFilter!==pd&&_.minFilter!==ir||_.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function he(A,_){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",F),P(_));let le=_.source,ee=f.get(le);ee===void 0&&(ee={},f.set(le,ee));let ve=z(_);if(ve!==A.__cacheKey){ee[ve]===void 0&&(ee[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[ve].usedTimes++;let Me=ee[A.__cacheKey];Me!==void 0&&(ee[A.__cacheKey].usedTimes--,Me.usedTimes===0&&W(_)),A.__cacheKey=ve,A.__webglTexture=ee[ve].texture}return G}function q(A,_,G){return Math.floor(Math.floor(A/G)/_)}function te(A,_,G,le){let ve=A.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,G,le,_.data);else{ve.sort((De,L)=>De.start-L.start);let Me=0;for(let De=1;De<ve.length;De++){let L=ve[Me],Q=ve[De],ce=L.start+L.count,ye=q(Q.start,_.width,4),Te=q(L.start,_.width,4);Q.start<=ce+1&&ye===Te&&q(Q.start+Q.count-1,_.width,4)===ye?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++Me,ve[Me]=Q)}ve.length=Me+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let De=0,L=ve.length;De<L;De++){let Q=ve[De],ce=Math.floor(Q.start/4),ye=Math.ceil(Q.count/4),Te=ce%_.width,Re=Math.floor(ce/_.width),Ze=ye,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Te,Re,Ze,ue,G,le,_.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function se(A,_,G){let le=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(le=i.TEXTURE_3D);let ee=he(A,_),ve=_.source;t.bindTexture(le,A.__webglTexture,i.TEXTURE0+G);let Me=n.get(ve);if(ve.version!==Me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ue=ft.getPrimaries(ft.workingColorSpace),nt=_.colorSpace===fi?null:ft.getPrimaries(_.colorSpace),ze=_.colorSpace===fi||ue===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let K=b(_.image,!1,s.maxTextureSize);K=$e(_,K);let be=r.convert(_.format,_.colorSpace),De=r.convert(_.type),L=S(_.internalFormat,be,De,_.normalized,_.colorSpace,_.isVideoTexture);me(le,_);let Q,ce=_.mipmaps,ye=_.isVideoTexture!==!0,Te=Me.__version===void 0||ee===!0,Re=ve.dataReady,Ze=v(_,K);if(_.isDepthTexture)L=y(_.format===Di,_.type),Te&&(ye?t.texStorage2D(i.TEXTURE_2D,1,L,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,be,De,null));else if(_.isDataTexture)if(ce.length>0){ye&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,L,ce[0].width,ce[0].height);for(let ue=0,nt=ce.length;ue<nt;ue++)Q=ce[ue],ye?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,be,De,Q.data):t.texImage2D(i.TEXTURE_2D,ue,L,Q.width,Q.height,0,be,De,Q.data);_.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(i.TEXTURE_2D,Ze,L,K.width,K.height),Re&&te(_,K,be,De)):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,be,De,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,L,ce[0].width,ce[0].height,K.depth);for(let ue=0,nt=ce.length;ue<nt;ue++)if(Q=ce[ue],_.format!==di)if(be!==null)if(ye){if(Re)if(_.layerUpdates.size>0){let ze=Pd(Q.width,Q.height,_.format,_.type);for(let Ce of _.layerUpdates){let st=Q.data.subarray(Ce*ze/Q.data.BYTES_PER_ELEMENT,(Ce+1)*ze/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ce,Q.width,Q.height,1,be,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,K.depth,be,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,L,Q.width,Q.height,K.depth,0,Q.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,K.depth,be,De,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,L,Q.width,Q.height,K.depth,0,be,De,Q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,L,ce[0].width,ce[0].height);for(let ue=0,nt=ce.length;ue<nt;ue++)Q=ce[ue],_.format!==di?be!==null?ye?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,be,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,L,Q.width,Q.height,0,Q.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,be,De,Q.data):t.texImage2D(i.TEXTURE_2D,ue,L,Q.width,Q.height,0,be,De,Q.data)}else if(_.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,L,K.width,K.height,K.depth),Re)if(_.layerUpdates.size>0){let ue=Pd(K.width,K.height,_.format,_.type);for(let nt of _.layerUpdates){let ze=K.data.subarray(nt*ue/K.data.BYTES_PER_ELEMENT,(nt+1)*ue/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,K.width,K.height,1,be,De,ze)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,be,De,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,be,De,K.data);else if(_.isData3DTexture)ye?(Te&&t.texStorage3D(i.TEXTURE_3D,Ze,L,K.width,K.height,K.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,be,De,K.data)):t.texImage3D(i.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,be,De,K.data);else if(_.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(i.TEXTURE_2D,Ze,L,K.width,K.height);else{let ue=K.width,nt=K.height;for(let ze=0;ze<Ze;ze++)t.texImage2D(i.TEXTURE_2D,ze,L,ue,nt,0,be,De,null),ue>>=1,nt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ue){ue.appendChild(K),d.add(_),ue.onpaint=st=>{let Yt=st.changedElements;for(let ni of d)Yt.includes(ni.image)&&(ni.needsUpdate=!0)},ue.requestPaint();return}let nt;try{nt=ue.getElementImageDefaultSize(K)}catch(st){if(st.name!=="InvalidStateError")throw st;ue.requestPaint();return}let ze=Math.ceil(nt.width),Ce=Math.ceil(nt.height);if(ze===0||Ce===0)return;(Te||A.__width!==ze||A.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=ze,A.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:ze,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ye&&Te){let ue=et(ce[0]);t.texStorage2D(i.TEXTURE_2D,Ze,L,ue.width,ue.height)}for(let ue=0,nt=ce.length;ue<nt;ue++)Q=ce[ue],ye?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,be,De,Q):t.texImage2D(i.TEXTURE_2D,ue,L,be,De,Q);_.generateMipmaps=!1}else if(ye){if(Te){let ue=et(K);t.texStorage2D(i.TEXTURE_2D,Ze,L,ue.width,ue.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,De,K)}else t.texImage2D(i.TEXTURE_2D,0,L,be,De,K);T(_)&&_.mipmapsAutoUpdate===!0&&w(le),Me.__version=ve.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function pe(A,_,G){if(_.image.length!==6)return;let le=he(A,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let ve=n.get(ee);if(ee.version!==ve.__version||le===!0){t.activeTexture(i.TEXTURE0+G);let Me=ft.getPrimaries(ft.workingColorSpace),J=_.colorSpace===fi?null:ft.getPrimaries(_.colorSpace),K=_.colorSpace===fi||Me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,De=_.image[0]&&_.image[0].isDataTexture,L=[];for(let Ce=0;Ce<6;Ce++)!be&&!De?L[Ce]=b(_.image[Ce],!0,s.maxCubemapSize):L[Ce]=De?_.image[Ce].image:_.image[Ce],L[Ce]=$e(_,L[Ce]);let Q=L[0],ce=r.convert(_.format,_.colorSpace),ye=r.convert(_.type),Te=S(_.internalFormat,ce,ye,_.normalized,_.colorSpace),Re=_.isVideoTexture!==!0,Ze=ve.__version===void 0||le===!0,ue=ee.dataReady,nt=v(_,Q);me(i.TEXTURE_CUBE_MAP,_);let ze;if(_.isDepthTexture){if(Te=y(_.format===Di,_.type),Ze)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,Q.width,Q.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,Q.width,Q.height,0,ce,ye,null)}else if(be){Re&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,Q.width,Q.height);for(let Ce=0;Ce<6;Ce++){ze=L[Ce].mipmaps;for(let st=0;st<ze.length;st++){let Yt=ze[st];_.format!==di?ce!==null?Re?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,0,0,Yt.width,Yt.height,ce,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,Te,Yt.width,Yt.height,0,Yt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,0,0,Yt.width,Yt.height,ce,ye,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,Te,Yt.width,Yt.height,0,ce,ye,Yt.data)}}}else{if(ze=_.mipmaps,Re&&Ze){ze.length>0&&nt++;let Ce=et(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(De){Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,L[Ce].width,L[Ce].height,ce,ye,L[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,L[Ce].width,L[Ce].height,0,ce,ye,L[Ce].data);for(let st=0;st<ze.length;st++){let ni=ze[st].image[Ce].image;Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,0,0,ni.width,ni.height,ce,ye,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,Te,ni.width,ni.height,0,ce,ye,ni.data)}}else{Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,ye,L[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,ce,ye,L[Ce]);for(let st=0;st<ze.length;st++){let Yt=ze[st];Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,0,0,ce,ye,Yt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,Te,ce,ye,Yt.image[Ce])}}}T(_)&&_.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ve.__version=ee.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ge(A,_,G,le,ee,ve){let Me=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,Me,J,G.normalized,G.colorSpace),be=n.get(_),De=n.get(G);if(De.__renderTarget=_,!be.__hasExternalTextures){let L=Math.max(1,_.width>>ve),Q=Math.max(1,_.height>>ve);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ve,K,L,Q,_.depth,0,Me,J,null):t.texImage2D(ee,ve,K,L,Q,0,Me,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),_e(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ee,De.__webglTexture,0,At(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,ee,De.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(A,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let le=_.depthTexture,ee=le&&le.isDepthTexture?le.type:null,ve=y(_.stencilBuffer,ee),Me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(_),ve,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(_),ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let le=_.textures;for(let ee=0;ee<le.length;ee++){let ve=le[ee],Me=r.convert(ve.format,ve.colorSpace),J=r.convert(ve.type),K=S(ve.internalFormat,Me,J,ve.normalized,ve.colorSpace);_e(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(_),K,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(_),K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(A,_,G){let le=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(_.depthTexture);ee.__renderTarget=_;let ve=le?_.depthTexture.image[0]:_.depthTexture.image;(!ee.__webglTexture||ve.width!==_.width||ve.height!==_.height)&&(ve.width=_.width,ve.height=_.height,_.depthTexture.needsUpdate=!0),le?fe(_.depthTexture,0):oe(_.depthTexture,0);let Me=ee.__webglTexture,J=At(_),K=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,be=_.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ri)_e(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,K,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,be,K,Me,0);else if(_.depthTexture.format===Di)_e(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,K,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,be,K,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(A){let _=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let le=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),le){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=le}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)Fe(_.__webglFramebuffer[le],A,le);else A.texture.mipmaps.length>0?Fe(_.__webglFramebuffer[0],A,0):Fe(_.__webglFramebuffer,A,0);else if(G){_.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[le]),_.__webglDepthbuffer[le]===void 0)_.__webglDepthbuffer[le]=i.createRenderbuffer(),Je(_.__webglDepthbuffer[le],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=_.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Je(_.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,_,G){let le=n.get(A);_!==void 0&&ge(le.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(A)}function yt(A){let _=A.texture,G=n.get(A),le=n.get(_);A.addEventListener("dispose",O),P(A);let ee=A.textures,ve=A.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=_.version,o.memory.textures++),ve){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<_.mipmaps.length;K++)G.__webglFramebuffer[J][K]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let J=0,K=ee.length;J<K;J++){let be=n.get(ee[J]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_e(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let be=r.convert(K.format,K.colorSpace),De=r.convert(K.type),L=S(K.internalFormat,be,De,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Q=At(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)ge(G.__webglFramebuffer[J][K],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ge(G.__webglFramebuffer[J],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(_)?w(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let J=0,K=ee.length;J<K;J++){let be=ee[J],De=n.get(be),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,De.__webglTexture),me(L,be),ge(G.__webglFramebuffer,A,be,i.COLOR_ATTACHMENT0+J,L,0),T(be)&&w(L)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,le.__webglTexture),me(J,_),_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)ge(G.__webglFramebuffer[K],A,_,i.COLOR_ATTACHMENT0,J,K);else ge(G.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,J,0);T(_)?w(J):_.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ot(A)}function U(A){let _=A.textures;for(let G=0,le=_.length;G<le;G++){let ee=_[G];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let ve=E(A),Me=n.get(ee).__webglTexture;t.bindTexture(ve,Me),w(ve),t.unbindTexture()}}}let qt=[];function at(A){if(A.samples>0){if(_e(A)===!1){let _=A.textures,G=A.width,le=A.height,ee=i.COLOR_BUFFER_BIT,ve=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),J=_.length>1;if(J)for(let be=0;be<_.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<_.length;be++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let De=n.get(_[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,G,le,0,0,G,le,ee,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+be),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<_.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let De=n.get(_[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function At(A){return Math.min(s.maxSamples,A.samples)}function _e(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ot(A){let _=o.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function $e(A,_){let G=A.colorSpace,le=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Ho&&G!==fi&&(ft.getTransfer(G)===bt?(le!==di||ee!==Nn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),_}function et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=re,this.setTexture2D=oe,this.setTexture2DArray=xe,this.setTexture3D=Ee,this.setTextureCube=fe,this.rebindTextures=ht,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=$}function HM(i,e){function t(n,s=fi){let r,o=ft.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===md)return i.BYTE;if(n===gd)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===vd)return i.RGB;if(n===di)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===xa||n===_a||n===va||n===ba)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Hc||n===zc||n===Gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Wc||n===$c||n===Xc||n===qc||n===Ma||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Wc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===Qc||n===Jc||n===Kc||n===jc||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===iu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===su)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ru)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ou)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===au)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cu||n===uu||n===hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cu)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===fu||n===Sa||n===pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===du)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:zM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new $d,g={},b=t.getContextAttributes(),T=null,w=null,E=[],S=[],y=new de,v=null,P=null,R=new sn;R.viewport=new St;let F=new sn;F.viewport=new St;let O=[R,F],D=new Ac,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let oe=E[z];return oe===void 0&&(oe=new Vr,E[z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(z){let oe=E[z];return oe===void 0&&(oe=new Vr,E[z]=oe),oe.getGripSpace()},this.getHand=function(z){let oe=E[z];return oe===void 0&&(oe=new Vr,E[z]=oe),oe.getHandSpace()};function Z(z){let oe=S.indexOf(z.inputSource);if(oe===-1)return;let xe=E[oe];xe!==void 0&&(xe.update(z.inputSource,z.frame,c||o),xe.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",N);for(let z=0;z<E.length;z++){let oe=S[z];oe!==null&&(S[z]=null,E[z].disconnect(oe))}B=null,$=null,m.reset();for(let z in g)delete g[z];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,w=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ee=null,fe=null;b.depth&&(fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Di:Ri,Ee=b.stencil?sr:ui);let ke={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Gn(h.textureWidth,h.textureHeight,{format:di,type:Nn,depthTexture:new es(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Gn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(z){for(let oe=0;oe<z.removed.length;oe++){let xe=z.removed[oe],Ee=S.indexOf(xe);Ee>=0&&(S[Ee]=null,E[Ee].disconnect(xe))}for(let oe=0;oe<z.added.length;oe++){let xe=z.added[oe],Ee=S.indexOf(xe);if(Ee===-1){for(let ke=0;ke<E.length;ke++)if(ke>=S.length){S.push(xe),Ee=ke;break}else if(S[ke]===null){S[ke]=xe,Ee=ke;break}if(Ee===-1)break}let fe=E[Ee];fe&&fe.connect(xe)}}function I(z,oe){oe===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(oe.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let oe=z.near,xe=z.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),D.near=F.near=R.near=oe,D.far=F.far=R.far=xe,(B!==D.near||$!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,$=D.far),D.layers.mask=z.layers.mask|6,R.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let Ee=z.parent,fe=D.cameras;I(D,Ee);for(let ke=0;ke<fe.length;ke++)I(fe[ke],Ee);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),H(z,D,Ee)};function H(z,oe,xe){xe===null?z.matrix.copy(oe.matrixWorld):(z.matrix.copy(xe.matrixWorld),z.matrix.invert(),z.matrix.multiply(oe.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(oe.projectionMatrix),z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=tc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(z){return g[z]};let j=null;function re(z,oe){if(u=oe.getViewerPose(c||o),p=oe,u!==null){let xe=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ee=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let ie=0;ie<xe.length;ie++){let me=xe[ie],he=null;if(f!==null)he=f.getViewport(me);else{let te=d.getViewSubImage(h,me);he=te.viewport,ie===0&&(e.setRenderTargetTextures(w,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(w))}let q=O[ie];q===void 0&&(q=new sn,q.layers.enable(ie),q.viewport=new St,O[ie]=q),q.matrix.fromArray(me.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(me.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(he.x,he.y,he.width,he.height),ie===0&&(D.matrix.copy(q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push(q)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let ie=d.getDepthInformation(xe[0]);ie&&ie.isValid&&ie.texture&&m.init(ie,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let ie=0;ie<xe.length;ie++){let me=xe[ie].camera;if(me){let he=g[me];he||(he=new jo,g[me]=he);let q=d.getCameraImage(me);he.sourceTexture=q}}}}for(let xe=0;xe<E.length;xe++){let Ee=S[xe],fe=E[xe];Ee!==null&&fe!==void 0&&fe.update(Ee,oe,c||o)}j&&j(z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Ae=new y0;Ae.setAnimationLoop(re),this.setAnimationLoop=function(z){j=z},this.dispose=function(){}}},VM=new pt,A0=new tt;A0.set(-1,0,0,0,1,0,0,0,1);function WM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ad(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),T=b.envMap,w=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(A0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $M(i,e,t,n){let s={},r={};function o(b,T){let w=T.program;n.uniformBlockBinding(b,w,s[b.id])}function a(b,T){let w=s[b.id];w===void 0&&(p(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let T=i.createBuffer(),w=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],w=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,y=w.length;S<y;S++){let v=w[S];if(Array.isArray(v))for(let P=0,R=v.length;P<R;P++)u(v[P],S,P,E);else u(v,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,T,w,E){if(h(b,T,w,E)===!0){let S=b.__offset,y=b.value;if(Array.isArray(y)){let v=0;for(let P=0;P<y.length;P++){let R=y[P],F=x(R,!0);d(R,b.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function d(b,T,w){typeof b=="number"||typeof b=="boolean"?T[w]=b:b.isMatrix3?(T[w]=b.elements[0],T[w+1]=b.elements[1],T[w+2]=b.elements[2],T[w+3]=0,T[w+4]=b.elements[3],T[w+5]=b.elements[4],T[w+6]=b.elements[5],T[w+7]=0,T[w+8]=b.elements[6],T[w+9]=b.elements[7],T[w+10]=b.elements[8],T[w+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-w),w):b.toArray(T,w)}function h(b,T,w,E){let S=b.value,y=T+"_"+w;if(Array.isArray(S)){E[y]===void 0&&(E[y]=[]);let v=E[y],P=!1;for(let R=0;R<S.length;R++)f(S[R],v,R)===!0&&(P=!0);return P}return f(S,E,y)}function f(b,T,w){if(T[w]===void 0)return typeof b=="number"||typeof b=="boolean"?T[w]=b:ArrayBuffer.isView(b)?T[w]=b.slice():T[w]=b.clone(),!0;{let E=T[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return T[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let T=b.uniforms,w=0,E=16;for(let y=0,v=T.length;y<v;y++){let P=Array.isArray(T[y])?T[y]:[T[y]];for(let R=0,F=P.length;R<F;R++){let O=P[R],D=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[y])||Array.isArray(O.value),$=w;for(let W=0,N=D.length;W<N;W++){let I=D[W],H=x(I,B),j=w%E,re=j%H.boundary,Ae=j+re;w+=re,Ae!==0&&E-Ae<H.storage&&(w+=E-Ae),W===0&&($=w),w+=H.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((w-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}let S=w%E;return S>0&&(w+=E-S),b.__size=w,b.__cache={},this}function x(b,T){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let T=b.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function qM(){return Ni===null&&(Ni=new vs(XM,16,16,Cs,hi),Ni.name="DFG_LUT",Ni.minFilter=En,Ni.magFilter=En,Ni.wrapS=Ei,Ni.wrapT=Ei,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var bu=class{constructor(e={}){let{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Oc,Fc,Uc]),g=new Set([Nn,ui,Jr,sr,kc,Dc]),b=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,y=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,O=null,D=null,B=null,$=null;this._outputColorSpace=mn;let Z=0,W=0,N=null,I=-1,H=null,j=new St,re=new St,Ae=null,z=new qe(0),oe=0,xe=t.width,Ee=t.height,fe=1,ke=null,ne=null,ie=new St(0,0,xe,Ee),me=new St(0,0,xe,Ee),he=!1,q=new bs,te=new ac,se=!1,pe=!1,ge=new pt,Je=new C,Fe=new St,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function yt(){return N===null?fe:1}let U=n;function qt(M,k){return t.getContext(M,k)}let at,At,_e,Ot,$e,et,A,_,G,le,ee,ve,Me,J,K,be,De,L,Q,ce,ye,Te,Re;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),U===null){let k="webgl2";if(U=qt(k,M),U===null)throw qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Xe("WebGLRenderer: "+M.message),M}function Ze(){at=new sb(U),at.init(),ye=new HM(U,at),At=new q1(U,at,e,ye),_e=new OM(U,at),At.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),D=U.createFramebuffer(),B=U.createFramebuffer(),$=U.createFramebuffer(),Ot=new ab(U),$e=new wM,et=new BM(U,at,_e,$e,At,ye,Ot),A=new ib(R),_=new o_(U),Te=new $1(U,_),G=new rb(U,_,Ot,Te),le=new cb(U,G,_,Te,Ot),L=new lb(U,At,et),K=new Y1($e),ee=new SM(R,A,at,At,Te,K),ve=new WM(R,$e),Me=new TM,J=new IM(at),De=new W1(R,A,_e,le,p,l),be=new FM(R,le,At),Re=new $M(U,Ot,At,_e),Q=new X1(U,at,Ot),ce=new ob(U,at,Ot),Ot.programs=ee.programs,R.capabilities=At,R.extensions=at,R.properties=$e,R.renderLists=Me,R.shadowMap=be,R.state=_e,R.info=Ot}x!==Nn&&(P=new hb(x,t.width,t.height,a,s,r));let ue=new Xd(R,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M===void 0||M===fe||(fe=M,this.setSize(xe,Ee,!1))},this.getSize=function(M){return M.set(xe,Ee)},this.setSize=function(M,k,Y=!0){if(ue.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=M,Ee=k,t.width=Math.floor(M*fe),t.height=Math.floor(k*fe),Y===!0&&(t.style.width=M+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(xe*fe,Ee*fe).floor()},this.setDrawingBufferSize=function(M,k,Y){xe=M,Ee=k,fe=Y,t.width=Math.floor(M*Y),t.height=Math.floor(k*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(x===Nn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy(ie)},this.setViewport=function(M,k,Y,V){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,k,Y,V),_e.viewport(j.copy(ie).multiplyScalar(yt()).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,k,Y,V){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,k,Y,V),_e.scissor(re.copy(me).multiplyScalar(yt()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){_e.setScissorTest(he=M)},this.setOpaqueSort=function(M){ke=M},this.setTransparentSort=function(M){ne=M},this.getClearColor=function(M){return M.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,Y=!0){let V=0;if(M){let X=!1;if(N!==null){let Se=N.texture.format;X=m.has(Se)}if(X){let Se=N.texture.type,Ne=g.has(Se),we=De.getClearColor(),Le=De.getClearAlpha(),Ve=we.r,Ke=we.g,dt=we.b;Ne?(b[0]=Ve,b[1]=Ke,b[2]=dt,b[3]=Le,U.clearBufferuiv(U.COLOR,0,b)):(T[0]=Ve,T[1]=Ke,T[2]=dt,T[3]=Le,U.clearBufferiv(U.COLOR,0,T))}else V|=U.COLOR_BUFFER_BIT}k&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),P!==null&&P.dispose(),De.dispose(),Me.dispose(),J.dispose(),et.dispose(),$e.dispose(),A.dispose(),le.dispose(),G.dispose(),Te.dispose(),Re.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",lp),ue.removeEventListener("sessionend",cp),Bs.stop()};function nt(M){M.preventDefault(),Go("WebGLRenderer: Context Lost."),F=!0}function ze(){Go("WebGLRenderer: Context Restored."),F=!1;let M=Ot.autoReset,k=be.enabled,Y=be.autoUpdate,V=be.needsUpdate,X=be.type;Ze(),Ot.autoReset=M,be.enabled=k,be.autoUpdate=Y,be.needsUpdate=V,be.type=X}function Ce(M){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function st(M){let k=M.target;k.removeEventListener("dispose",st),Yt(k)}function Yt(M){ni(M),$e.remove(M)}function ni(M){let k=$e.get(M).programs;k!==void 0&&(k.forEach(function(Y){ee.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,Y,V,X,Se){k===null&&(k=ot);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,we=Wy(M,k,Y,V,X);_e.setMaterial(V,Ne);let Le=Y.index,Ve=1;if(V.wireframe===!0){if(Le=G.getWireframeAttribute(Y),Le===void 0)return;Ve=2}let Ke=Y.drawRange,dt=Y.attributes.position,Oe=Ke.start*Ve,lt=(Ke.start+Ke.count)*Ve;Se!==null&&(Oe=Math.max(Oe,Se.start*Ve),lt=Math.min(lt,(Se.start+Se.count)*Ve)),Le!==null?(Oe=Math.max(Oe,0),lt=Math.min(lt,Le.count)):dt!=null&&(Oe=Math.max(Oe,0),lt=Math.min(lt,dt.count));let Bt=lt-Oe;if(Bt<0||Bt===1/0)return;Te.setup(X,V,we,Y,Le);let Ct,Rt=Q;if(Le!==null&&(Ct=_.get(Le),Rt=ce,Rt.setIndex(Ct)),X.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*yt()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(X.isLine){let hn=V.linewidth;hn===void 0&&(hn=1),_e.setLineWidth(hn*yt()),X.isLineSegments?Rt.setMode(U.LINES):X.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else X.isPoints?Rt.setMode(U.POINTS):X.isSprite&&Rt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let hn=X._multiDrawStarts,Ue=X._multiDrawCounts,Sn=X._multiDrawCount,xt=Le?_.get(Le).bytesPerElement:1,Hs=$e.get(V).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)Hs.setValue(U,"_gl_DrawID",dn),Rt.render(hn[dn]/xt,Ue[dn])}else if(X.isInstancedMesh)Rt.renderInstances(Oe,Bt,X.count);else if(Y.isInstancedBufferGeometry){let hn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,hn);Rt.renderInstances(Oe,Bt,Ue)}else Rt.render(Oe,Bt)};function ap(M,k,Y,V){O!==null&&M.isNodeMaterial&&O.setObject(V,M),se===!0&&K.setState(M,Y,!1),M.transparent===!0&&M.side===zt&&M.forceSinglePass===!1?(M.side=An,M.needsUpdate=!0,To(M,k,V),M.side=Ts,M.needsUpdate=!0,To(M,k,V),M.side=zt):To(M,k,V)}this.compile=function(M,k,Y=null){Y===null&&(Y=M),O!==null&&O.renderStart(M,k,Y),S=J.get(Y),S.init(k),v.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,se=K.init(this.clippingPlanes,pe),se===!0&&K.setGlobalState(this.clippingPlanes,k),O!==null&&be.render(S.state.shadowsArray,Y,k);let V=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let we=Se[Ne];ap(we,Y,k,X),V.add(we)}else ap(Se,Y,k,X),V.add(Se)}),S=v.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(M,k,Y=null){let V=this.compile(M,k,Y);return new Promise(X=>{function Se(){if(V.forEach(function(Ne){let Le=$e.get(Ne).currentProgram;(Le===void 0||Le.isReady())&&V.delete(Ne)}),V.size===0){X(M);return}setTimeout(Se,10)}at.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ph=null;function Gy(M){ph&&ph(M)}function lp(){Bs.stop()}function cp(){Bs.start()}let Bs=new y0;Bs.setAnimationLoop(Gy),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(M){ph=M,ue.setAnimationLoop(M),M===null?Bs.stop():Bs.start()},ue.addEventListener("sessionstart",lp),ue.addEventListener("sessionend",cp),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(M,k);let Y=ue.enabled===!0&&ue.isPresenting===!0,V=P!==null&&(N===null||Y)&&P.begin(R,N);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(k),k=ue.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,k,N),S=J.get(M,v.length),S.init(k),S.state.textureUnits=et.getTextureUnits(),v.push(S),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?te.setFromArrayCamera(k):q.setFromProjectionMatrix(ge,Kn,k.reversedDepth),pe=this.localClippingEnabled,se=K.init(this.clippingPlanes,pe),E=Me.get(M,y.length),E.init(),y.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&mh(Ne,k,-1/0,R.sortObjects)}mh(M,k,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(ke,ne),ht=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ht&&De.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),se===!0&&K.beginShadows();let X=S.state.shadowsArray;if(be.render(X,M,k),se===!0&&K.endShadows(),(V&&P.hasRenderPass())===!1){let Ne=E.opaque,we=E.transmissive;if(S.setupLights(),k.isArrayCamera){let Le=k.cameras;if(we.length>0)for(let Ve=0,Ke=Le.length;Ve<Ke;Ve++){let dt=Le[Ve];hp(Ne,we,M,dt)}ht&&De.render(M);for(let Ve=0,Ke=Le.length;Ve<Ke;Ve++){let dt=Le[Ve];up(E,M,dt,dt.viewport)}}else we.length>0&&hp(Ne,we,M,k),ht&&De.render(M),up(E,M,k)}N!==null&&W===0&&(et.updateMultisampleRenderTarget(N),et.updateRenderTargetMipmap(N)),V&&P.end(R),M.isScene===!0&&M.onAfterRender(R,M,k),Te.resetDefaultState(),I=-1,H=null,v.pop(),v.length>0?(S=v[v.length-1],et.setTextureUnits(S.state.textureUnits),se===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,O!==null&&O.renderEnd()};function mh(M,k,Y,V){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ne=k.isArrayCamera?te:q;if(!M.frustumCulled||M.intersectsFrustum(Ne)){V&&Fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ge);let we=le.update(M),Le=M.material;Le.visible&&E.push(M,we,Le,Y,Fe.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let Ne=k.isArrayCamera?te:q;if(!M.frustumCulled||M.intersectsFrustum(Ne)){let we=le.update(M),Le=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fe.copy(M.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Fe.copy(we.boundingSphere.center)),Fe.applyMatrix4(M.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){let Ve=we.groups;for(let Ke=0,dt=Ve.length;Ke<dt;Ke++){let Oe=Ve[Ke],lt=Le[Oe.materialIndex];lt&&lt.visible&&E.push(M,we,lt,Y,Fe.z,Oe,k)}}else Le.visible&&E.push(M,we,Le,Y,Fe.z,null,k)}}}let Se=M.children;for(let Ne=0,we=Se.length;Ne<we;Ne++)mh(Se[Ne],k,Y,V)}function up(M,k,Y,V){let{opaque:X,transmissive:Se,transparent:Ne}=M;S.setupLightsView(Y),se===!0&&K.setGlobalState(R.clippingPlanes,Y),V&&_e.viewport(j.copy(V)),X.length>0&&ul(X,k,Y),Se.length>0&&ul(Se,k,Y),Ne.length>0&&ul(Ne,k,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function hp(M,k,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Oe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Gn(1,1,{generateMipmaps:!0,type:Oe?hi:Nn,minFilter:ir,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=S.state.transmissionRenderTarget[V.id],Ne=V.viewport||j;Se.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Le=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(z),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),ht&&De.render(Y);let Ke=R.toneMapping;R.toneMapping=ki;let dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),se===!0&&K.setGlobalState(R.clippingPlanes,V),ul(M,Y,V),et.updateMultisampleRenderTarget(Se),et.updateRenderTargetMipmap(Se),at.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let lt=0,Bt=k.length;lt<Bt;lt++){let Ct=k[lt],{object:Rt,geometry:hn,material:Ue,group:Sn}=Ct;if(Ue.side===zt&&Rt.layers.test(V.layers)){let xt=Ue.side;Ue.side=An,Ue.needsUpdate=!0,dp(Rt,Y,V,hn,Ue,Sn),Ue.side=xt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(et.updateMultisampleRenderTarget(Se),et.updateRenderTargetMipmap(Se))}R.setRenderTarget(we,Le,Ve),R.setClearColor(z,oe),dt!==void 0&&(V.viewport=dt),R.toneMapping=Ke}function ul(M,k,Y){let V=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Se=M.length;X<Se;X++){let Ne=M[X],{object:we,geometry:Le,group:Ve}=Ne,Ke=Ne.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),we.layers.test(Y.layers)&&dp(we,k,Y,Le,Ke,Ve)}}function dp(M,k,Y,V,X,Se){O!==null&&X.isNodeMaterial&&O.setObject(M,X),M.onBeforeRender(R,k,Y,V,X,Se),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(R,k,Y,V,M,Se),X.transparent===!0&&X.side===zt&&X.forceSinglePass===!1?(X.side=An,X.needsUpdate=!0,R.renderBufferDirect(Y,k,V,X,M,Se),X.side=Ts,X.needsUpdate=!0,R.renderBufferDirect(Y,k,V,X,M,Se),X.side=zt):R.renderBufferDirect(Y,k,V,X,M,Se),M.onAfterRender(R,k,Y,V,X,Se)}function fp(M){let k=0;for(let Y of M)Y.texture!==null&&k++;return k}function To(M,k,Y){k.isScene!==!0&&(k=ot);let V=$e.get(M),X=S.state.lights,Se=S.state.shadowsArray,Ne=X.state.version,we=ee.getParameters(M,X.state,Se,k,Y,S.state.lightProbeGridArray),Le=ee.getProgramCacheKey(we),Ve=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;let Ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=A.get(M.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,Ve===void 0&&(M.addEventListener("dispose",st),Ve=new Map,V.programs=Ve,V.programVariants=new Map);let dt=Ve.get(Le);if(dt!==void 0){if(V.currentProgram===dt&&V.lightsStateVersion===Ne)return mp(M,we),dt}else we.uniforms=ee.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,Y,we),M.onBeforeCompile(we,R),dt=ee.acquireProgram(we,Le),Ve.set(Le,dt),V.uniforms=we.uniforms;let Oe=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Oe.clippingPlanes=K.uniform),mp(M,we),V.needsLights=Xy(M),V.lightsStateVersion=Ne,V.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=fp(S.state.lightProbeGridArray),V.currentProgram=dt,V.uniformsList=null,dt}function Vy(M,k,Y,V,X){let Se=$e.get(M),Ne=Se.currentProgram.id+","+V+","+X,we=Se.programVariants.get(Ne);return we===void 0?(we=To(M,k,Y),Se.programVariants.set(Ne,we)):(Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=V,Se.toneMapping=X),we}function pp(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Kr.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function mp(M,k){let Y=$e.get(M);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Wy(M,k,Y,V,X){k.isScene!==!0&&(k=ot),et.resetTextureUnits();let Se=k.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,we=N===null?R.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ft.workingColorSpace,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ve=A.get(V.envMap||Ne,Le),Ke=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Oe=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,Ct=ki;V.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let Rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,hn=Rt!==void 0?Rt.length:0,Ue=$e.get(V),Sn=S.state.lights;if(se===!0&&(pe===!0||M!==H)){let Pt=M===H&&V.id===I;K.setState(V,M,Pt)}let xt=!1,Hs=!1;V.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Sn.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Ve||V.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==Ke||Ue.vertexTangents!==dt||Ue.morphTargets!==Oe||Ue.morphNormals!==lt||Ue.morphColors!==Bt||Ue.morphTargetsCount!==hn||Ue.numLightProbeGrids!==fp(S.state.lightProbeGridArray)?xt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==Ct)&&(Hs=!0):(xt=!0,Ue.__version=V.version);let dn=Ue.currentProgram;(xt===!0||Hs===!0)&&(dn=Hs===!0?Vy(V,k,X,we,Ct):To(V,k,X),O&&V.isNodeMaterial&&O.onUpdateProgram(V,dn,Ue));let hl=!1,ds=!1,zs=!1,mt=dn.getUniforms(),nn=Ue.uniforms;if(_e.useProgram(dn.program)&&(hl=!0,ds=!0,zs=!0),V.id!==I&&(I=V.id,ds=!0),hl||H!==M){_e.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),mt.setValue(U,"projectionMatrix",M.projectionMatrix),mt.setValue(U,"viewMatrix",M.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(U,Je.setFromMatrixPosition(M.matrixWorld)),At.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),H!==M&&(H=M,ds=!0,zs=!0)}if(Ue.needsLights&&(Sn.state.sunShadowMap.length>0&&mt.setValue(U,"sunShadowMap",Sn.state.sunShadowMap,et),Sn.state.directionalShadowMap.length>0&&mt.setValue(U,"directionalShadowMap",Sn.state.directionalShadowMap,et),Sn.state.spotShadowMap.length>0&&mt.setValue(U,"spotShadowMap",Sn.state.spotShadowMap,et),Sn.state.pointShadowMap.length>0&&mt.setValue(U,"pointShadowMap",Sn.state.pointShadowMap,et)),X.isSkinnedMesh){mt.setOptional(U,X,"bindMatrix"),mt.setOptional(U,X,"bindMatrixInverse");let Pt=X.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),mt.setValue(U,"boneTexture",Pt.boneTexture,et))}X.isBatchedMesh&&(mt.setOptional(U,X,"batchingTexture"),mt.setValue(U,"batchingTexture",X._matricesTexture,et),mt.setOptional(U,X,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",X._indirectTexture,et),mt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",X._colorsTexture,et));let ii=Y.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&L.update(X,Y,dn),(ds||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,mt.setValue(U,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=qM()),ds){if(mt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&$y(nn,zs),Se&&V.fog===!0&&ve.refreshFogUniforms(nn,Se),ve.refreshMaterialUniforms(nn,V,fe,Ee,S.state.transmissionRenderTarget[M.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Pt=w,Kt=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(Pt.textures[Kt]=Mi.texture,Pt.min[Kt]=Mi.boundingBox.min,Pt.max[Kt]=Mi.boundingBox.max,Pt.resolution[Kt]=Mi.resolution,Pt.intensity[Kt]=Mi.intensity,Kt++);for(let Mi in Pt)Pt[Mi].length=Kt;nn.probesSH.value=Pt.textures,nn.probesMin.value=Pt.min,nn.probesMax.value=Pt.max,nn.probesResolution.value=Pt.resolution,nn.probesIntensity.value=Pt.intensity}Kr.upload(U,pp(Ue),nn,et)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Kr.upload(U,pp(Ue),nn,et),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(U,"center",X.center),mt.setValue(U,"modelViewMatrix",X.modelViewMatrix),mt.setValue(U,"normalMatrix",X.normalMatrix),mt.setValue(U,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Pt=V.uniformsGroups;for(let Kt=0,Mi=Pt.length;Kt<Mi;Kt++){let yp=Pt[Kt];Re.update(yp,dn),Re.bind(yp,dn)}}return dn}function $y(M,k){M.ambientLightColor.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function Xy(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,k,Y){let V=$e.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$e.get(M.texture).__webglTexture=k,$e.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let Y=$e.get(M);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,Y=0){N=M,Z=k,W=Y;let V=null,X=!1,Se=!1;if(M){let we=$e.get(M);if(we.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(U.FRAMEBUFFER,we.__webglFramebuffer),j.copy(M.viewport),re.copy(M.scissor),Ae=M.scissorTest,_e.viewport(j),_e.scissor(re),_e.setScissorTest(Ae),I=-1;return}else if(we.__webglFramebuffer===void 0)et.setupRenderTarget(M);else if(we.__hasExternalTextures)et.rebindTextures(M,$e.get(M.texture).__webglTexture,$e.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ke=M.depthTexture;if(we.__boundDepthTexture!==Ke){if(Ke!==null&&$e.has(Ke)&&(M.width!==Ke.image.width||M.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(M)}}let Le=M.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Se=!0);let Ve=$e.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ve[k])?V=Ve[k][Y]:V=Ve[k],X=!0):M.samples>0&&et.useMultisampledRTT(M)===!1?V=$e.get(M).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[Y]:V=Ve,j.copy(M.viewport),re.copy(M.scissor),Ae=M.scissorTest}else j.copy(ie).multiplyScalar(fe).round(),re.copy(me).multiplyScalar(fe).round(),Ae=he;if(Y!==0&&(V=D),_e.bindFramebuffer(U.FRAMEBUFFER,V)&&_e.drawBuffers(M,V),_e.viewport(j),_e.scissor(re),_e.setScissorTest(Ae),X){let we=$e.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,we.__webglTexture,Y)}else if(Se){let we=k;for(let Le=0;Le<M.textures.length;Le++){let Ve=$e.get(M.textures[Le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Le,Ve.__webglTexture,Y,we)}}else if(M!==null&&Y!==0){let we=$e.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,Y)}I=-1};function gp(M){let k=$e.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=At.textureFormatReadable(M.format),k.__typeReadable=At.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,Y,V,X,Se,Ne,we=0){if(!(M&&M.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=$e.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ve=_e.getBoundFramebuffer(U.READ_FRAMEBUFFER);_e.bindFramebuffer(U.READ_FRAMEBUFFER,Le);try{let Ke=M.textures[we],dt=Ke.format,Oe=Ke.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);let lt=gp(Ke);if(lt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-V&&Y>=0&&Y<=M.height-X&&U.readPixels(k,Y,V,X,ye.convert(dt),ye.convert(Oe),Se)}finally{_e.bindFramebuffer(U.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(M,k,Y,V,X,Se,Ne,we=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=$e.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Array.isArray(Le)&&(Le=Le[0]),Le)if(k>=0&&k<=M.width-V&&Y>=0&&Y<=M.height-X){let Ve=_e.getBoundFramebuffer(U.READ_FRAMEBUFFER);_e.bindFramebuffer(U.READ_FRAMEBUFFER,Le);let Ke=M.textures[we],dt=Ke.format,Oe=Ke.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);let lt=gp(Ke);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,Se.byteLength,U.STREAM_READ),U.readPixels(k,Y,V,X,ye.convert(dt),ye.convert(Oe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(U.READ_FRAMEBUFFER,Ve);let Ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fm(U,Ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Se),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Bt),U.deleteSync(Ct),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(M.image.width*V),Se=Math.floor(M.image.height*V),Ne=k!==null?k.x:0,we=k!==null?k.y:0;et.setTexture2D(M,0),_e.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Ne,we,X,Se),_e.unbindTexture()},this.copyTextureToTexture=function(M,k,Y=null,V=null,X=0,Se=0){let Ne,we,Le,Ve,Ke,dt,Oe,lt,Bt,Ct=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(Y!==null)Ne=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ke=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let mt=Math.pow(2,-X);Ne=Math.floor(M.width*mt),we=Math.floor(M.height*mt),M.isDataArrayTexture?Le=Ct.depth:M.isData3DTexture?Le=Math.floor(Ct.depth*mt):Le=1,Ve=0,Ke=0,dt=0}V!==null?(Oe=V.x,lt=V.y,Bt=V.z):(Oe=0,lt=0,Bt=0);let Rt=ye.convert(k.format),hn=ye.convert(k.type),Ue;k.isData3DTexture?(et.setTexture3D(k,0),Ue=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(et.setTexture2DArray(k,0),Ue=U.TEXTURE_2D_ARRAY):(et.setTexture2D(k,0),Ue=U.TEXTURE_2D),_e.activeTexture(U.TEXTURE0),_e.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Sn=_e.getParameter(U.UNPACK_ROW_LENGTH),xt=_e.getParameter(U.UNPACK_IMAGE_HEIGHT),Hs=_e.getParameter(U.UNPACK_SKIP_PIXELS),dn=_e.getParameter(U.UNPACK_SKIP_ROWS),hl=_e.getParameter(U.UNPACK_SKIP_IMAGES);_e.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),_e.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);let ds=M.isDataArrayTexture||M.isData3DTexture,zs=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let mt=$e.get(M),nn=$e.get(k),ii=$e.get(mt.__renderTarget),Pt=$e.get(nn.__renderTarget);_e.bindFramebuffer(U.READ_FRAMEBUFFER,ii.__webglFramebuffer),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Kt=0;Kt<Le;Kt++)ds&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.get(M).__webglTexture,X,dt+Kt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.get(k).__webglTexture,Se,Bt+Kt)),U.blitFramebuffer(Ve,Ke,Ve+Ne,Ke+we,Oe,lt,Oe+Ne,lt+we,U.DEPTH_BUFFER_BIT,U.NEAREST);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||$e.has(M)){let mt=$e.get(M),nn=$e.get(k);_e.bindFramebuffer(U.READ_FRAMEBUFFER,B),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let ii=0;ii<Le;ii++)ds?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,X,dt+ii):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,X),zs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,Se,Bt+ii):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,Se),X!==0?U.blitFramebuffer(Ve,Ke,Ve+Ne,Ke+we,Oe,lt,Oe+Ne,lt+we,U.COLOR_BUFFER_BIT,U.NEAREST):zs?U.copyTexSubImage3D(Ue,Se,Oe,lt,Bt+ii,Ve,Ke,Ne,we):U.copyTexSubImage2D(Ue,Se,Oe,lt,Ve,Ke,Ne,we);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else zs?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ue,Se,Oe,lt,Bt,Ne,we,Le,Rt,hn,Ct.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,Se,Oe,lt,Bt,Ct.width,Ct.height,Le,Rt,Ct.data):U.texSubImage3D(Ue,Se,Oe,lt,Bt,Ne,we,Le,Rt,hn,Ct):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Se,Oe,lt,Ne,we,Rt,hn,Ct.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Se,Oe,lt,Ct.width,Ct.height,Rt,Ct.data):U.texSubImage2D(U.TEXTURE_2D,Se,Oe,lt,Ne,we,Rt,hn,Ct);_e.pixelStorei(U.UNPACK_ROW_LENGTH,Sn),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Hs),_e.pixelStorei(U.UNPACK_SKIP_ROWS,dn),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,hl),Se===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Ue),_e.unbindTexture()},this.initRenderTarget=function(M){$e.get(M).__webglFramebuffer===void 0&&et.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?et.setTextureCube(M,0):M.isData3DTexture?et.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?et.setTexture2DArray(M,0):et.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){Z=0,W=0,N=null,_e.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var R0={format:"dice_of_history.map.v1",id:"palbang_v2",name:"팔방 윷판",shape:"octagon",sides:8,side_len:4,spoke_len:3,start:0,goal:0,center:48,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:0,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:.3535,y:.8536,type:"event",name:"살수",ring:"outer",next:[3],shortcut:null,type_ko:"역사 이벤트",event_id:"1-1"},{id:3,x:.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:.7071,y:.7071,type:"fortress",name:"주작 동남성",ring:"outer",next:[5],shortcut:34,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:5,x:.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:.8536,y:.3535,type:"treasure",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"보물상자"},{id:7,x:.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:0,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:36,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"카드"},{id:11,x:.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:.7071,y:-.7071,type:"fortress",name:"청룡 동북성",ring:"outer",next:[13],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.3535,y:-.8536,type:"event",name:"귀주",ring:"outer",next:[15],shortcut:null,type_ko:"역사 이벤트",event_id:"1-4"},{id:15,x:.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:0,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:40,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-.3535,y:-.8536,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-.7071,y:-.7071,type:"fortress",name:"현무 서북성",ring:"outer",next:[21],shortcut:42,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:21,x:-.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:0,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:44,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.8536,y:.3535,type:"event",name:"처인성",ring:"outer",next:[27],shortcut:null,type_ko:"역사 이벤트",event_id:"1-5",defense_bonus:1},{id:27,x:-.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-.7071,y:.7071,type:"fortress",name:"백호 서남성",ring:"outer",next:[29],shortcut:46,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-.3535,y:.8536,type:"treasure",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"보물상자"},{id:31,x:-.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:0,y:.6667,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:0,y:.3333,type:"normal",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"일반"},{id:34,x:.4714,y:.4714,type:"normal",name:"",ring:"spoke1",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:.2357,y:.2357,type:"normal",name:"",ring:"spoke1",next:[48],shortcut:null,type_ko:"일반"},{id:36,x:.6667,y:0,type:"normal",name:"",ring:"spoke2",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.3333,y:0,type:"normal",name:"",ring:"spoke2",next:[48],shortcut:null,type_ko:"일반"},{id:38,x:.4714,y:-.4714,type:"normal",name:"",ring:"spoke3",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:.2357,y:-.2357,type:"normal",name:"",ring:"spoke3",next:[48],shortcut:null,type_ko:"일반"},{id:40,x:0,y:-.6667,type:"normal",name:"",ring:"spoke4",next:[41],shortcut:null,type_ko:"일반"},{id:41,x:0,y:-.3333,type:"normal",name:"",ring:"spoke4",next:[48],shortcut:null,type_ko:"일반"},{id:42,x:-.4714,y:-.4714,type:"normal",name:"",ring:"spoke5",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.2357,y:-.2357,type:"normal",name:"",ring:"spoke5",next:[48],shortcut:null,type_ko:"일반"},{id:44,x:-.6667,y:0,type:"normal",name:"",ring:"spoke6",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.3333,y:0,type:"normal",name:"",ring:"spoke6",next:[48],shortcut:null,type_ko:"일반"},{id:46,x:-.4714,y:.4714,type:"normal",name:"",ring:"spoke7",next:[47],shortcut:null,type_ko:"일반"},{id:47,x:-.2357,y:.2357,type:"normal",name:"",ring:"spoke7",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[33],shortcut:null,type_ko:"중앙 결전"}],map_version:2};var C0={format:"dice_of_history.map.v1",id:"basic_v2",name:"기본 윷판",shape:"square",sides:4,side_len:8,spoke_len:4,start:0,goal:0,center:44,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.75,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.25,type:"treasure",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"보물상자"},{id:4,x:1,y:0,type:"normal",name:"",ring:"outer",next:[5],shortcut:45,type_ko:"일반"},{id:5,x:1,y:-.25,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:-.5,type:"card",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"카드"},{id:7,x:1,y:-.75,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:35,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.75,y:-1,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:.25,y:-1,type:"event",name:"황산벌",ring:"outer",next:[12],shortcut:null,type_ko:"역사 이벤트",event_id:"1-3"},{id:12,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[13],shortcut:47,type_ko:"일반"},{id:13,x:-.25,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:-.5,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:-.75,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-1,y:-.75,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-1,y:-.5,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-1,y:-.25,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[21],shortcut:49,type_ko:"일반"},{id:21,x:-1,y:.25,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-1,y:.5,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-1,y:.75,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:41,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.75,y:1,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.5,y:1,type:"treasure",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"보물상자"},{id:27,x:-.25,y:1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:0,y:1,type:"normal",name:"",ring:"outer",next:[29],shortcut:51,type_ko:"일반"},{id:29,x:.25,y:1,type:"event",name:"명량",ring:"outer",next:[30],shortcut:null,type_ko:"역사 이벤트",event_id:"1-9"},{id:30,x:.5,y:1,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:.75,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:.75,y:.75,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:.5,y:.5,type:"treasure",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"보물상자"},{id:34,x:.25,y:.25,type:"normal",name:"",ring:"spoke0",next:[33],shortcut:null,type_ko:"일반"},{id:35,x:.75,y:-.75,type:"normal",name:"",ring:"spoke1",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:.5,y:-.5,type:"normal",name:"",ring:"spoke1",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.25,y:-.25,type:"normal",name:"",ring:"spoke1",next:[44],shortcut:null,type_ko:"일반"},{id:38,x:-.75,y:-.75,type:"normal",name:"",ring:"spoke2",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:-.5,type:"card",name:"",ring:"spoke2",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-.25,y:-.25,type:"normal",name:"",ring:"spoke2",next:[44],shortcut:null,type_ko:"일반"},{id:41,x:-.75,y:.75,type:"normal",name:"",ring:"spoke3",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-.5,y:.5,type:"normal",name:"",ring:"spoke3",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.25,y:.25,type:"normal",name:"",ring:"spoke3",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[34],shortcut:null,type_ko:"중앙 결전"},{id:45,x:.6667,y:0,type:"normal",name:"",ring:"spoke0.5",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:.3333,y:0,type:"normal",name:"",ring:"spoke0.5",next:[44],shortcut:null,type_ko:"일반"},{id:47,x:0,y:-.6667,type:"normal",name:"",ring:"spoke1.5",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:-.3333,type:"normal",name:"",ring:"spoke1.5",next:[44],shortcut:null,type_ko:"일반"},{id:49,x:-.6667,y:0,type:"normal",name:"",ring:"spoke2.5",next:[50],shortcut:null,type_ko:"일반"},{id:50,x:-.3333,y:0,type:"normal",name:"",ring:"spoke2.5",next:[44],shortcut:null,type_ko:"일반"},{id:51,x:0,y:.6667,type:"normal",name:"",ring:"spoke3.5",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:0,y:.3333,type:"normal",name:"",ring:"spoke3.5",next:[44],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:3};var P0={format:"dice_of_history.map.v1",id:"warpgate_v2",name:"워프게이트 윷판",shape:"square",sides:4,side_len:12,spoke_len:6,start:0,goal:0,center:68,round_cap:9,warp:{gates:[4,8,16,21,28,32,40,46,55,65],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8333,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.6667,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.3333,type:"warp",name:"봉수대 1",ring:"outer",next:[5],shortcut:null,type_ko:"워프 문"},{id:5,x:1,y:.1667,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:0,type:"normal",name:"",ring:"outer",next:[7],shortcut:69,type_ko:"일반"},{id:7,x:1,y:-.1667,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-.3333,type:"warp",name:"봉수대 7",ring:"outer",next:[9],shortcut:null,type_ko:"워프 문"},{id:9,x:1,y:-.5,type:"treasure",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"보물상자"},{id:10,x:1,y:-.6667,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:1,y:-.8333,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[13],shortcut:53,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.8333,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.6667,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.3333,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[17],shortcut:null,type_ko:"워프 문"},{id:17,x:.1667,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[19],shortcut:72,type_ko:"일반"},{id:19,x:-.1667,y:-1,type:"event",name:"청해진",ring:"outer",next:[20],shortcut:null,type_ko:"역사 이벤트",event_id:"1-10"},{id:20,x:-.3333,y:-1,type:"card",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"카드"},{id:21,x:-.5,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[22],shortcut:null,type_ko:"워프 문"},{id:22,x:-.6667,y:-1,type:"normal",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"일반"},{id:23,x:-.8333,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[25],shortcut:58,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-1,y:-.8333,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-1,y:-.6667,type:"normal",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"일반"},{id:27,x:-1,y:-.5,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-.3333,type:"warp",name:"봉수대 3",ring:"outer",next:[29],shortcut:null,type_ko:"워프 문"},{id:29,x:-1,y:-.1667,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[31],shortcut:75,type_ko:"일반"},{id:31,x:-1,y:.1667,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:.3333,type:"warp",name:"봉수대 9",ring:"outer",next:[33],shortcut:null,type_ko:"워프 문"},{id:33,x:-1,y:.5,type:"treasure",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"보물상자"},{id:34,x:-1,y:.6667,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:.8333,type:"normal",name:"",ring:"outer",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[37],shortcut:63,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:37,x:-.8333,y:1,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-.6667,y:1,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:1,type:"normal",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"일반"},{id:40,x:-.3333,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-.1667,y:1,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:0,y:1,type:"normal",name:"",ring:"outer",next:[43],shortcut:78,type_ko:"일반"},{id:43,x:.1667,y:1,type:"event",name:"한산도",ring:"outer",next:[44],shortcut:null,type_ko:"역사 이벤트",event_id:"1-8"},{id:44,x:.3333,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:.5,y:1,type:"card",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"카드"},{id:46,x:.6667,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[47],shortcut:null,type_ko:"워프 문"},{id:47,x:.8333,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:48,x:.8333,y:.8333,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:49,x:.6667,y:.6667,type:"normal",name:"",ring:"spoke0",next:[48],shortcut:null,type_ko:"일반"},{id:50,x:.5,y:.5,type:"normal",name:"",ring:"spoke0",next:[49],shortcut:null,type_ko:"일반"},{id:51,x:.3333,y:.3333,type:"normal",name:"",ring:"spoke0",next:[50],shortcut:null,type_ko:"일반"},{id:52,x:.1667,y:.1667,type:"normal",name:"",ring:"spoke0",next:[51],shortcut:null,type_ko:"일반"},{id:53,x:.8333,y:-.8333,type:"normal",name:"",ring:"spoke1",next:[54],shortcut:null,type_ko:"일반"},{id:54,x:.6667,y:-.6667,type:"normal",name:"",ring:"spoke1",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.5,y:-.5,type:"warp",name:"봉수대 5",ring:"spoke1",next:[56],shortcut:null,type_ko:"워프 문"},{id:56,x:.3333,y:-.3333,type:"normal",name:"",ring:"spoke1",next:[57],shortcut:null,type_ko:"일반"},{id:57,x:.1667,y:-.1667,type:"normal",name:"",ring:"spoke1",next:[68],shortcut:null,type_ko:"일반"},{id:58,x:-.8333,y:-.8333,type:"normal",name:"",ring:"spoke2",next:[59],shortcut:null,type_ko:"일반"},{id:59,x:-.6667,y:-.6667,type:"normal",name:"",ring:"spoke2",next:[60],shortcut:null,type_ko:"일반"},{id:60,x:-.5,y:-.5,type:"treasure",name:"",ring:"spoke2",next:[61],shortcut:null,type_ko:"보물상자"},{id:61,x:-.3333,y:-.3333,type:"normal",name:"",ring:"spoke2",next:[62],shortcut:null,type_ko:"일반"},{id:62,x:-.1667,y:-.1667,type:"normal",name:"",ring:"spoke2",next:[68],shortcut:null,type_ko:"일반"},{id:63,x:-.8333,y:.8333,type:"normal",name:"",ring:"spoke3",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:-.6667,y:.6667,type:"normal",name:"",ring:"spoke3",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:-.5,y:.5,type:"warp",name:"봉수대 6",ring:"spoke3",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:-.3333,y:.3333,type:"normal",name:"",ring:"spoke3",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:-.1667,y:.1667,type:"normal",name:"",ring:"spoke3",next:[68],shortcut:null,type_ko:"일반"},{id:68,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[52],shortcut:null,type_ko:"중앙 결전"},{id:69,x:.75,y:0,type:"normal",name:"",ring:"spoke0.5",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:.5,y:0,type:"normal",name:"",ring:"spoke0.5",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:.25,y:0,type:"normal",name:"",ring:"spoke0.5",next:[68],shortcut:null,type_ko:"일반"},{id:72,x:0,y:-.75,type:"normal",name:"",ring:"spoke1.5",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:0,y:-.5,type:"normal",name:"",ring:"spoke1.5",next:[74],shortcut:null,type_ko:"일반"},{id:74,x:0,y:-.25,type:"normal",name:"",ring:"spoke1.5",next:[68],shortcut:null,type_ko:"일반"},{id:75,x:-.75,y:0,type:"normal",name:"",ring:"spoke2.5",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5,y:0,type:"normal",name:"",ring:"spoke2.5",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.25,y:0,type:"normal",name:"",ring:"spoke2.5",next:[68],shortcut:null,type_ko:"일반"},{id:78,x:0,y:.75,type:"normal",name:"",ring:"spoke3.5",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:0,y:.5,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:.25,type:"normal",name:"",ring:"spoke3.5",next:[68],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:4};var L0={format:"dice_of_history.map.v1",id:"daejangjeong_v2",name:"대장정 윷판",shape:"square",sides:4,side_len:14,spoke_len:7,start:0,goal:0,center:80,round_cap:9,warp:{gates:[6,11,22,26,36,40,48,53,65,77],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8571,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.7143,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5714,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.4286,type:"treasure",name:"",ring:"outer",next:[5],shortcut:null,type_ko:"보물상자"},{id:5,x:1,y:.2857,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:.1429,type:"warp",name:"봉수대 1",ring:"outer",next:[7],shortcut:null,type_ko:"워프 문"},{id:7,x:1,y:0,type:"normal",name:"",ring:"outer",next:[8],shortcut:81,type_ko:"일반"},{id:8,x:1,y:-.1429,type:"normal",name:"",ring:"outer",next:[9],shortcut:null,type_ko:"일반"},{id:9,x:1,y:-.2857,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:1,y:-.4286,type:"event",name:"안시성",ring:"outer",next:[11],shortcut:null,type_ko:"역사 이벤트",event_id:"1-2",defense_bonus:2},{id:11,x:1,y:-.5714,type:"warp",name:"봉수대 7",ring:"outer",next:[12],shortcut:null,type_ko:"워프 문"},{id:12,x:1,y:-.7143,type:"normal",name:"",ring:"outer",next:[13],shortcut:null,type_ko:"일반"},{id:13,x:1,y:-.8571,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[15],shortcut:62,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:15,x:.8571,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.7143,y:-1,type:"normal",name:"",ring:"outer",next:[17],shortcut:null,type_ko:"일반"},{id:17,x:.5714,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:.4286,y:-1,type:"card",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"카드"},{id:19,x:.2857,y:-1,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:.1429,y:-1,type:"normal",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"일반"},{id:21,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[22],shortcut:85,type_ko:"일반"},{id:22,x:-.1429,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[23],shortcut:null,type_ko:"워프 문"},{id:23,x:-.2857,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-.4286,y:-1,type:"normal",name:"",ring:"outer",next:[25],shortcut:null,type_ko:"일반"},{id:25,x:-.5714,y:-1,type:"treasure",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"보물상자"},{id:26,x:-.7143,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[27],shortcut:null,type_ko:"워프 문"},{id:27,x:-.8571,y:-1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[29],shortcut:68,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-1,y:-.8571,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:-.7143,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:-1,y:-.5714,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:-.4286,type:"event",name:"진주성",ring:"outer",next:[33],shortcut:null,type_ko:"역사 이벤트",event_id:"1-7",defense_bonus:2},{id:33,x:-1,y:-.2857,type:"normal",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"일반"},{id:34,x:-1,y:-.1429,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[36],shortcut:89,type_ko:"일반"},{id:36,x:-1,y:.1429,type:"warp",name:"봉수대 3",ring:"outer",next:[37],shortcut:null,type_ko:"워프 문"},{id:37,x:-1,y:.2857,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-1,y:.4286,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-1,y:.5714,type:"card",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-1,y:.7143,type:"warp",name:"봉수대 9",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-1,y:.8571,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[43],shortcut:74,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:43,x:-.8571,y:1,type:"normal",name:"",ring:"outer",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:-.7143,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.5714,y:1,type:"normal",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:-.4286,y:1,type:"treasure",name:"",ring:"outer",next:[47],shortcut:null,type_ko:"보물상자"},{id:47,x:-.2857,y:1,type:"normal",name:"",ring:"outer",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:-.1429,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[49],shortcut:null,type_ko:"워프 문"},{id:49,x:0,y:1,type:"normal",name:"",ring:"outer",next:[50],shortcut:93,type_ko:"일반"},{id:50,x:.1429,y:1,type:"normal",name:"",ring:"outer",next:[51],shortcut:null,type_ko:"일반"},{id:51,x:.2857,y:1,type:"normal",name:"",ring:"outer",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:.4286,y:1,type:"event",name:"행주산성",ring:"outer",next:[53],shortcut:null,type_ko:"역사 이벤트",event_id:"1-6",defense_bonus:2},{id:53,x:.5714,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[54],shortcut:null,type_ko:"워프 문"},{id:54,x:.7143,y:1,type:"normal",name:"",ring:"outer",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.8571,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:56,x:.8571,y:.8571,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:57,x:.7143,y:.7143,type:"normal",name:"",ring:"spoke0",next:[56],shortcut:null,type_ko:"일반"},{id:58,x:.5714,y:.5714,type:"normal",name:"",ring:"spoke0",next:[57],shortcut:null,type_ko:"일반"},{id:59,x:.4286,y:.4286,type:"treasure",name:"",ring:"spoke0",next:[58],shortcut:null,type_ko:"보물상자"},{id:60,x:.2857,y:.2857,type:"normal",name:"",ring:"spoke0",next:[59],shortcut:null,type_ko:"일반"},{id:61,x:.1429,y:.1429,type:"normal",name:"",ring:"spoke0",next:[60],shortcut:null,type_ko:"일반"},{id:62,x:.8571,y:-.8571,type:"normal",name:"",ring:"spoke1",next:[63],shortcut:null,type_ko:"일반"},{id:63,x:.7143,y:-.7143,type:"normal",name:"",ring:"spoke1",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:.5714,y:-.5714,type:"normal",name:"",ring:"spoke1",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:.4286,y:-.4286,type:"warp",name:"봉수대 5",ring:"spoke1",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:.2857,y:-.2857,type:"normal",name:"",ring:"spoke1",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:.1429,y:-.1429,type:"normal",name:"",ring:"spoke1",next:[80],shortcut:null,type_ko:"일반"},{id:68,x:-.8571,y:-.8571,type:"normal",name:"",ring:"spoke2",next:[69],shortcut:null,type_ko:"일반"},{id:69,x:-.7143,y:-.7143,type:"normal",name:"",ring:"spoke2",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:-.5714,y:-.5714,type:"normal",name:"",ring:"spoke2",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:-.4286,y:-.4286,type:"card",name:"",ring:"spoke2",next:[72],shortcut:null,type_ko:"카드"},{id:72,x:-.2857,y:-.2857,type:"normal",name:"",ring:"spoke2",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:-.1429,y:-.1429,type:"normal",name:"",ring:"spoke2",next:[80],shortcut:null,type_ko:"일반"},{id:74,x:-.8571,y:.8571,type:"normal",name:"",ring:"spoke3",next:[75],shortcut:null,type_ko:"일반"},{id:75,x:-.7143,y:.7143,type:"normal",name:"",ring:"spoke3",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5714,y:.5714,type:"normal",name:"",ring:"spoke3",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.4286,y:.4286,type:"warp",name:"봉수대 6",ring:"spoke3",next:[78],shortcut:null,type_ko:"워프 문"},{id:78,x:-.2857,y:.2857,type:"normal",name:"",ring:"spoke3",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:-.1429,y:.1429,type:"normal",name:"",ring:"spoke3",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[61],shortcut:null,type_ko:"중앙 결전"},{id:81,x:.8,y:0,type:"normal",name:"",ring:"spoke0.5",next:[82],shortcut:null,type_ko:"일반"},{id:82,x:.6,y:0,type:"normal",name:"",ring:"spoke0.5",next:[83],shortcut:null,type_ko:"일반"},{id:83,x:.4,y:0,type:"normal",name:"",ring:"spoke0.5",next:[84],shortcut:null,type_ko:"일반"},{id:84,x:.2,y:0,type:"normal",name:"",ring:"spoke0.5",next:[80],shortcut:null,type_ko:"일반"},{id:85,x:0,y:-.8,type:"normal",name:"",ring:"spoke1.5",next:[86],shortcut:null,type_ko:"일반"},{id:86,x:0,y:-.6,type:"normal",name:"",ring:"spoke1.5",next:[87],shortcut:null,type_ko:"일반"},{id:87,x:0,y:-.4,type:"normal",name:"",ring:"spoke1.5",next:[88],shortcut:null,type_ko:"일반"},{id:88,x:0,y:-.2,type:"normal",name:"",ring:"spoke1.5",next:[80],shortcut:null,type_ko:"일반"},{id:89,x:-.8,y:0,type:"normal",name:"",ring:"spoke2.5",next:[90],shortcut:null,type_ko:"일반"},{id:90,x:-.6,y:0,type:"normal",name:"",ring:"spoke2.5",next:[91],shortcut:null,type_ko:"일반"},{id:91,x:-.4,y:0,type:"normal",name:"",ring:"spoke2.5",next:[92],shortcut:null,type_ko:"일반"},{id:92,x:-.2,y:0,type:"normal",name:"",ring:"spoke2.5",next:[80],shortcut:null,type_ko:"일반"},{id:93,x:0,y:.8,type:"normal",name:"",ring:"spoke3.5",next:[94],shortcut:null,type_ko:"일반"},{id:94,x:0,y:.6,type:"normal",name:"",ring:"spoke3.5",next:[95],shortcut:null,type_ko:"일반"},{id:95,x:0,y:.4,type:"normal",name:"",ring:"spoke3.5",next:[96],shortcut:null,type_ko:"일반"},{id:96,x:0,y:.2,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:5};var I0=`id,name,tier,role,move_dice,atk,def,int_min,int_max,stat_sum,nation,faction,release,motion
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
C14,세종대왕,전설,지능,2,2,2,4,5,8.5,조선,청룡,출시,붓`;function Rn(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,die:n=>Math.floor(t()*n)+1,int:n=>Math.floor(t()*n),state:()=>e}}function k0(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var or=["일반","매직","레어","유니크","전설"];function jM(i){let e=i.replace(/^\uFEFF/,""),t=[],n=[],s="",r=!1;for(let l=0;l<e.length;l++){let c=e[l];r?c==='"'?e[l+1]==='"'?(s+='"',l++):r=!1:s+=c:c==='"'?r=!0:c===","?(n.push(s),s=""):c===`
`||c==="\r"?(c==="\r"&&e[l+1]===`
`&&l++,n.push(s),s="",n.some(u=>u!=="")&&t.push(n),n=[]):s+=c}n.push(s),n.some(l=>l!=="")&&t.push(n);let[o,...a]=t;return a.map(l=>Object.fromEntries(o.map((c,u)=>[c,l[u]??""])))}function D0(i,e=!0){return jM(i).filter(t=>!e||t.release==="출시").map(t=>({id:t.id,name:t.name,tier:t.tier,role:t.role,move:Number(t.move_dice),atk:Number(t.atk),def:Number(t.def),intMin:Number(t.int_min),intMax:Number(t.int_max),statSum:Number(t.stat_sum),ability:t.ability,nation:t.nation,release:t.release,faction:t.faction||void 0,motion:t.motion||void 0}))}var wu=i=>`t${i}`,qd=i=>i==="outer"?null:typeof i=="number"?i:Number(i.slice(1));function N0(i,e="stop"){if(i.format!=="dice_of_history.map.v1")throw new Error(`map format: ${i.format}`);let t=new Map(i.cells.map(h=>[h.id,h])),n=i.start,s=[n],r=t.get(n).next[0];for(;r!==n;)s.push(r),r=t.get(r).next[0];s.push(n);let o=s.length-1;if(o!==i.sides*i.side_len)throw new Error(`outer length ${o} != ${i.sides}*${i.side_len}`);let a=new Map([["outer",s]]),l=new Set,c=new Map;s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;let x=[p];for(;x[x.length-1]!==i.center;)x.push(t.get(x[x.length-1]).next[0]);c.set(f,x.slice(0,-1))}),s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;if(2*f%i.side_len!==0||f===0)throw new Error(`shortcut must start at a corner or side middle (index ${f})`);let x=f/i.side_len,m=[p];for(;m[m.length-1]!==n;)m.push(t.get(m[m.length-1]).next[0]);let g=[...s.slice(0,f+1),...m],b=e==="stop"&&2*f<o?c.get(f+o/2):void 0;if(e==="always"||!b){a.set(x,g),g.length<s.length&&(e==="always"||2*f<=o)&&l.add(x);return}let T=[...s.slice(0,f+1),...c.get(f),i.center,...[...b].reverse(),...s.slice(f+o/2)];a.set(x,T),T.length<s.length&&l.add(x),g.length<T.length&&a.set(wu(x),g)});let u=new Set(i.cells.filter(h=>(h.defense_bonus??0)>=2).map(h=>h.id)),d=new Map;for(let h of i.warp?.gates??[]){let f=s.slice(0,-1).indexOf(h);if(f>=0)d.set(h,{route:"outer",idx:f});else{let p=b=>a.get(b).length-a.get(b).indexOf(h),x=[...a.keys()].filter(b=>typeof b=="number"&&a.get(b).includes(h));if(!x.length)throw new Error(`warp gate ${h} not on any route`);let m=e==="always"?x.slice(0,1):x.filter(b=>l.has(b)),g=(m.length?m:x).reduce((b,T)=>p(T)<p(b)?T:b);d.set(h,{route:g,idx:a.get(g).indexOf(h)})}}return{id:i.id,name:i.name,S:i.side_len,center:i.center,roundCap:i.round_cap,cells:t,routes:a,turn:l,fort:u,gatePos:d,gates:[...d.keys()]}}var Ra=[{name:"삼도 수군",ids:["C21","C30"],kind:"martial",cond:"sea",dice:.2,intLo:1,intTop:0},{name:"안시성",ids:["C07","C18"],kind:"martial",cond:"fort",dice:.2,intLo:1,intTop:0},{name:"화랑의 맹세",ids:["C05","C29"],kind:"martial",cond:null,dice:.2,intLo:1,intTop:0},{name:"임진년의 바다와 땅",ids:["C21","C19"],kind:"martial",cond:"def",dice:.1,intLo:0,intTop:0},{name:"선덕의 장군",ids:["C10","C05"],kind:"intel",cond:null,dice:.1,intLo:1,intTop:0},{name:"세종의 정승",ids:["C14","C13"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"화포의 계보",ids:["C21","C11"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"거란을 막은 두 사람",ids:["C17","C20"],kind:"martial",cond:null,dice:.1,intLo:0,intTop:0},{name:"청야의 계보",ids:["C31","C26"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"바닷길",ids:["C25","C30"],kind:"martial",cond:"sea",dice:.1,intLo:0,intTop:0},{name:"나눔의 곳간",ids:["C23","C09"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1}],U0=["명량","한산도","살수","청해진"],Yd={enabled:!1,condStep:.05,cap:.2},no={dice3up:0,intLo:0,intTop:0,partners:[]};function Ca(i){let e=new Set(i.map(t=>t.id));return Ra.filter(t=>e.has(t.ids[0])&&e.has(t.ids[1]))}function jn(i,e,t,n,s=0){if(!n.enabled)return s?{...no,dice3up:Math.min(n.cap,s)}:no;let r=n.overrides??{},o=0,a="",l=0,c=0,u="";for(let h of Ca(i)){let f={dice:h.dice,intLo:h.intLo,intTop:h.intTop,...r[h.name]??{}};if(f.dice>0){let p=h.cond==="sea"&&t.sea||h.cond==="fort"&&t.fort&&e==="d"||h.cond==="def"&&e==="d",x=f.dice+(p?n.condStep:0);x>o&&(o=x,a=h.name)}f.intLo>l&&(l=Math.floor(f.intLo),u=h.name),f.intTop>c&&(c=f.intTop,u=u||h.name)}let d=[...new Set([a,u].filter(h=>h))];return{dice3up:Math.min(n.cap,s+o),intLo:l,intTop:c,partners:d}}function Zd(i){let e=Math.min(i,.3333333323333333),t=[1/6-e/2,1/6-e/2,1/6+e/4,1/6+e/4,1/6+e/4,1/6+e/4],n=[];return t.reduce((s,r)=>(n.push(s+r),s+r),0),n}function Qd(i,e){let t=Zd(e),n=i*t[5],s=1;for(;s<6&&n>t[s-1];)s++;return s}var Mt=(i,e,t,n,s={})=>({name:i,kind:e,when:t,text:n,...s}),Jd=[Mt("축지법","이동","move","주사위 대신 1~10칸을 무작위로 나아갑니다",{easy:!0,chase:!0}),Mt("역마","이동","move","주사위 대신 4칸 앞이나 뒤로 갑니다",{easy:!0,pick:"dir"}),Mt("천리 짚신","이동","move","2턴 동안 이동 +1",{easy:!0,chase:!0}),Mt("순풍","이동","move","이번 이동 주사위는 큰 눈만 나옵니다",{easy:!0,chase:!0}),Mt("길눈","이동","move","이번에는 지나가는 갈림길에서도 지름길로 꺾습니다",{chase:!0}),Mt("화친 서찰","이동","move","삼십육계 1장을 얻습니다"),Mt("새옹지마","이동","move","바로 앞 순위 파티와 자리를 바꿉니다. 3·4위일 때만 쓸 수 있습니다",{rare:!0,chase:!0}),Mt("함정","방해","move","지금 칸에 숨깁니다. 멈추는 파티는 누구든 6칸 뒤로",{easy:!0}),Mt("진흙탕","방해","move","상대 한 파티의 다음 이동 -2",{easy:!0,pick:"foe"}),Mt("헛소문","방해","move","나를 뺀 모두의 기세 -25%"),Mt("흉년","방해","move","1라운드 동안 모두 전투 주사위 -1개"),Mt("외적 침입","방해","move","고른 칸에 외적을 세웁니다",{off:"외적은 049에서 들어옵니다"}),Mt("도깨비 장난","방해","move","밟고 있는 칸을 꽝으로 바꿉니다"),Mt("소매치기","방해","move","상대 한 파티의 카드 1장을 무작위로 뺏습니다",{pick:"foe"}),Mt("함성","전투","battle","이번 전투 주사위 +1개",{easy:!0}),Mt("병법 베끼기","전투","battle","상대 주사위 개수의 절반을 더 굴립니다"),Mt("병법서","전투","battle","판이 끝날 때까지 지혜 합 +1. 한 판에 한 번"),Mt("홀수 부적","전투","battle","상대 최종 점수가 홀수면 마지막 주사위 1개를 지웁니다",{easy:!0,secret:!0}),Mt("짝수 부적","전투","battle","상대 최종 점수가 짝수면 마지막 주사위 1개를 지웁니다",{easy:!0,secret:!0}),Mt("홀수 도깨비","전투","battle","상대 주사위 합이 홀수면 절반이 됩니다",{rare:!0,secret:!0}),Mt("짝수 도깨비","전투","battle","상대 주사위 합이 짝수면 절반이 됩니다",{rare:!0,secret:!0}),Mt("모 아니면 도","전투","battle","내 주사위 합이 짝수면 1.5배, 홀수면 절반"),Mt("한 번 더","전투","battle","내 가장 낮은 주사위 1개를 다시 굴립니다"),Mt("방패막이","전투","battle","지면 밀리는 칸이 절반이 됩니다",{easy:!0}),Mt("구원병","전투","battle","순위에 따라 점수 +1~+3. 꼴찌가 +3",{chase:!0}),Mt("뒤바꾸기","결과","after","두 최종 점수를 맞바꿉니다",{rare:!0}),Mt("물귀신 작전","결과","after","이긴 쪽도 같은 칸만큼 밀려납니다"),Mt("다시 한 판","결과","after","진 전투를 없던 일로 하고 다시 싸웁니다",{easy:!0}),Mt("기세 북돋움","기세","move","내 파티 기세 +25%",{easy:!0}),Mt("큰 기세","기세","move","내 파티 기세 +50%",{rare:!0})],Pa=new Map(Jd.map(i=>[i.name,i])),io=Object.fromEntries([{id:"C29",name:"화랑의 기개",when:"after",text:"진 뒤에 씁니다. 다음에 공격할 때 주사위 +1개"},{id:"C30",name:"전라우수영",when:"battle",side:"d",text:"막을 때 주사위 +1개, 물길 칸이면 +2개"},{id:"C31",name:"청야 전술",when:"move",pick:"foe",text:"상대 한 파티의 다음 이동 -2"},{id:"C23",name:"구휼",when:"move",text:"곳간을 열어 카드 1장을 얻습니다"},{id:"C03",name:"결사대",when:"after",text:"진 뒤에 씁니다. 이긴 쪽도 같은 칸만큼 밀려납니다"},{id:"C18",name:"안시성",when:"battle",side:"d",text:"막을 때 주사위 +1개, 성 칸이면 +2개"},{id:"C17",name:"담판",when:"battle",text:"싸우지 않고 비깁니다. 아무도 밀려나지 않습니다"},{id:"C11",name:"진포의 불꽃",alt:"화통도감",when:"move",text:"지금 칸에 화약을 묻습니다. 멈추는 파티는 출발점으로"},{id:"C09",name:"광한전 백옥루",alt:"난설헌집",when:"move",text:"기세 25%가 남고, 다음 전투의 지혜 합 +2"},{id:"C25",name:"해상왕",when:"move",text:"주사위 대신 1~10칸을 무작위로 나아갑니다"},{id:"C05",name:"용화향도",when:"battle",text:"상대 주사위의 절반을 더 굴리고, 신라 위인이 둘 이상이면 지혜 합 +3"},{id:"C20",name:"귀주대첩",alt:"흥화진",when:"battle",text:"상대 최종 점수가 홀수면 마지막 주사위 1개를 지웁니다"},{id:"C19",name:"행주대첩",when:"after",text:"진 전투를 없던 일로 하고 다시 싸웁니다"},{id:"C10",name:"첨성대",when:"move",text:"이번 이동 주사위는 큰 눈만 나옵니다"},{id:"C13",name:"네 말도 옳다",alt:"화친 서찰",when:"move",text:"삼십육계 1장을 얻습니다"},{id:"C26",name:"살수대첩",when:"battle",text:"상대 주사위 합이 짝수면 절반이 됩니다"},{id:"C07",name:"오도일섬",when:"battle",side:"a",text:"이번 차례와 다음 차례, 공격 주사위 +2개"},{id:"C21",name:"한산대첩",when:"after",text:"진 뒤에 씁니다. 두 최종 점수를 맞바꿉니다"},{id:"C14",name:"훈민정음",when:"battle",text:"이번 전투의 지혜 합 +5"}].map(i=>[i.id,i])),La=i=>i.filter(e=>io[e.id]),Kd={skills:!1,cards:!1,ki:{lead:25,mind:15,tile:25,turn:0},cost:80,legend:100,start:3,max:5,rare:.3,chase:[.4,2.5],relief:[1,3],safe:5,trap:6,easy:!1,ban:[],dolDice:.03,dolInt:.27},F0={...Kd,skills:!0,cards:!0,ki:{lead:35,mind:20,tile:25,turn:20}},Ls=()=>({dice:0,copy:0,reroll:0,gamble:0,halve:[],erase:[],wise:0,relief:0,shield:!1}),Eu=(i,e)=>Math.abs(i)%2===1==(e==="odd");function O0(i,e,t,n=0){let s=[];for(let o=0;o<i;o++)s.push(n>0?Qd(t.next(),n):t.die(6));let r=s;return e.mode==="keep"&&i>e.keep&&(r=[...s].sort((o,a)=>a-o).slice(0,e.keep)),{dice:s,kept:r,sum:r.reduce((o,a)=>o+a,0)}}function B0(i,e,t=0,n=0){if(!t&&!n)return i.intMin+e.int(i.intMax-i.intMin+1);let s=Math.min(i.intMin+t,i.intMax),r=i.intMax-s+1;if(!n||r<=1)return s+e.int(r);let o=Math.min(1,1/r+n),a=e.next();return a<o?i.intMax:Math.min(i.intMax-1,s+Math.floor((a-o)/(1-o)*(r-1)))}function xn(i){return i.reduce((e,t)=>t.atk>e.atk?t:e)}function _n(i){return i.reduce((e,t)=>t.def>e.def?t:e)}function Ia(i,e,t,n,s,r,o=no){let a=e==="a"?xn(i):_n(i),l=e==="a"?a.atk:a.def,c=O0(l,s,r,o.dice3up),u=i.filter(h=>h!==a).map(h=>({id:h.id,value:B0(h,r,o.intLo,o.intTop)})),d=c.sum+u.reduce((h,f)=>h+f.value,0)+t+n;return{lead:a.id,stat:e==="a"?"atk":"def",statValue:l,roll:c,intRolls:u,terrain:t,comeback:n,bias:o,total:d}}function jd(i){let{a:e,d:t}=i[i.length-1];return e.total===t.total?null:{rolls:i,attackerWins:e.total>t.total,diff:Math.ceil(Math.abs(e.total-t.total))}}function H0(i,e,t,n,s,r,o,a=no,l=no){let c=[];for(let u=0;u<1e3;u++){let d=c.length===0,h=Ia(i,"a",0,d?n:0,r,o,a),f=Ia(e,"d",t,d?s:0,r,o,l);c.push({a:h,d:f});let p=jd(c);if(p)return p}throw new Error("battle did not resolve")}function eS(i,e,t,n){if(!i.dol||i.role!=="지능")return{value:e};let s=t*i.dol,r=(i.intMax-i.intMin)/2;return s<=r?{value:n.next()<s/r?i.intMax:e}:n.next()<s-r?{value:i.intMax+1,open:1}:{value:i.intMax}}function Tu(i,e,t,n,s=.27){let r={a:xn(i.men),d:_n(e.men)},o={a:i,d:e},a={a:r.a.atk,d:r.d.def},l=f=>Math.max(1,a[f]+o[f].boost.dice-o[f].less),c={a:l("a"),d:l("d")},u=f=>{let p=o[f],x=f==="a"?"d":"a",m=c[f]+p.boost.copy*Math.floor(c[x]/2),g=O0(m,t,n,p.bias.dice3up),b=[];for(let w=0;w<p.boost.reroll;w++){let E=g.dice.indexOf(Math.min(...g.dice)),S=g.dice[E],y=p.bias.dice3up>0?Qd(n.next(),p.bias.dice3up):n.die(6);g.dice[E]=y,b.push({k:"reroll",i:E,from:S,to:y}),g.kept=t.mode==="keep"&&m>t.keep?[...g.dice].sort((v,P)=>P-v).slice(0,t.keep):g.dice,g.sum=g.kept.reduce((v,P)=>v+P,0)}let T=p.men.filter(w=>w!==r[f]).map(w=>({id:w.id,...eS(w,B0(w,n,p.bias.intLo,p.bias.intTop),s,n)}));return{r:g,fx:b,intRolls:T}},d={a:u("a"),d:u("d")},h=f=>{let p=o[f],{r:x,fx:m,intRolls:g}=d[f],b=o[f==="a"?"d":"a"].boost,T=x.sum;for(let S=0;S<p.boost.gamble;S++){let y=Eu(T,"even"),v=Math.ceil(y?T*1.5:T/2);m.push({k:"gamble",hit:y,from:T,to:v}),T=v}for(let S of b.halve){let y=Eu(T,S),v=y?Math.ceil(T/2):T;m.push({k:"halve",p:S,hit:y,from:T,to:v}),T=v}let w=T,E=x.dice.map((S,y)=>y);T+=g.reduce((S,y)=>S+y.value,0)+p.boost.wise+p.boost.relief+p.terrain+p.token;for(let S of b.erase){let y=Eu(T,S)&&E.length>0,v=y?E.pop():void 0,P=y?Math.max(0,T-x.dice[v]):T;m.push({k:"erase",p:S,hit:y,from:T,to:P,i:v}),T=P}return{lead:r[f].id,stat:f==="a"?"atk":"def",statValue:a[f],roll:x,intRolls:g,terrain:p.terrain,comeback:p.token,bias:p.bias,total:T,base:w,...m.length?{fx:m}:{},...p.boost.wise?{wise:p.boost.wise}:{},...p.boost.relief?{relief:p.boost.relief}:{}}};return{a:h("a"),d:h("d")}}var V0={start:0,max:0,earn:{evade:0,card:0},cards:!1,cardMax:5},ef={start:1,max:3,earn:{evade:.5,card:.3},cards:!1,cardMax:5},z0=(i,e)=>{let t=new Array(i.length+e.length-1).fill(0);return i.forEach((n,s)=>e.forEach((r,o)=>{t[s+o]+=n*r})),t};function G0(i,e,t){let n=e==="a"?xn(i):_n(i),s=Zd(t.dice3up),r=[0,...s.map((a,l)=>(a-(s[l-1]??0))/s[5])],o=[1];for(let a=0;a<(e==="a"?n.atk:n.def);a++)o=z0(o,r);for(let a of i)if(a!==n){let l=Math.min(a.intMin+t.intLo,a.intMax),c=a.intMax-l+1,u=c>1?Math.min(1,1/c+t.intTop):1;o=z0(o,Array.from({length:a.intMax+1},(d,h)=>h<l?0:h===a.intMax?u:(1-u)/(c-1)))}return o}function tS(i,e,t){let n=new Map,s=new Map,r=0,o=0;i.forEach((l,c)=>e.forEach((u,d)=>{let h=c-d-t,f=l*u;if(!f||!h)return;let p=Math.ceil(Math.abs(h)),x=h>0?s:n;x.set(p,(x.get(p)??0)+f),h>0?r+=f:o+=f}));let a=r+o||1;for(let l of[n,s])for(let[c,u]of l)l.set(c,u/a);return{win:r/a,lossA:n,lossD:s}}function ar(i,e,t=1.5){let n=i.players[e.attacker].men,s=i.players[e.defender].men,r=i.rules,o=i.isFort(e.node),a=i.isSea(e.node),l=tS(G0(n,"a",jn(n,"a",{fort:!1,sea:a},r.partner)),G0(s,"d",jn(s,"d",{fort:o,sea:a},r.partner)),e.terrain);if((e.side==="a"?l.win:1-l.win)>=.5)return!1;let u=e.side==="a"?e.hit-1:i.players[e.defender].idx,d=0;for(let[h,f]of e.side==="a"?l.lossA:l.lossD)d+=f*(r.pushCap?Math.min(u,h,r.pushCap):h>=r.resetAt?u:Math.min(u,h));return d>=t}var Au={aim:2,push:.37-1/3,perfect:.4-1/3,edge:.06,mid:.3,period:1400,tap:220,aiPerfect:.12,aiLeast:.07},Gt="mid";function W0(i,e){if(!(i>e.tap))return{at:.5,zone:Gt};let t=((i-e.tap)/e.period+.25)%1,n=t<.5?t*2:2-t*2;return{at:n,zone:n<=e.edge?"low!":n>=1-e.edge?"high!":Math.abs(n-.5)<=e.mid/2?Gt:n<.5?"low":"high"}}function Ru(i,e,t){return e===Gt?[]:Array.from({length:t.aim},(n,s)=>(e.startsWith("high")?i-t.aim:0)+s+1)}function $0(i,e,t){let n=e===Gt?0:e.endsWith("!")?t.perfect:t.push,s=Ru(i,e,t);return Array.from({length:i},(r,o)=>1/i+(s.includes(o+1)?n/t.aim:-n/(i-t.aim)))}function X0(i,e,t,n){if(e===Gt)return n.die(i);let s=n.next(),r=$0(i,e,t);for(let o=0;o<i-1;o++)if(s-=r[o],s<0)return o+1;return i}function so(i,e,t,n){let s=[0,...$0(i,t,n)],r=[1];for(let o=0;o<e;o++){let a=Array.from({length:r.length+i},()=>0);r.forEach((l,c)=>s.forEach((u,d)=>{a[c+d]+=l*u})),r=a}return r}function lr(i,e,t){let n=i.route(e),s=t?1:i.moveDice(e),r=t?0:i.stepPlus(e),o=t??Math.max(1,(s===1?i.rules.moveFaces:s*i.rules.move2Faces)+r),a=Math.max(1,s+r),l=[];for(let c=1;c<=o&&e.idx+c<n.length;c++){let u=e.idx+c,d=n[u],h=u===n.length-1,f=h?null:i.occupant(e.index,d),p=i.board.cells.get(d).type,x=h?"goal":f!==null?"foe":i.turnsAt(e,u)!==null?d===i.board.center?"center":"shortcut":i.blank.has(d)?"plain":i.rules.warps&&i.board.gatePos.has(d)?"warp":p==="treasure"?"treasure":"plain",m=h||f!==null;if((m||c>=a)&&l.push({node:d,idx:u,steps:Math.max(s,c-r),atLeast:m,kind:x,foe:f}),m)break}return l}var nS=i=>i.reduce((e,t)=>e+t,0)/i.length;function iS(i,e,t){let n=i.remaining(e);if(t.kind==="goal")return n+12;let s=t.idx-e.idx;if(t.foe!==null){let o=i.players[t.foe],a=xn(e.men),l=_n(o.men),c=(f,p)=>f.filter(x=>x!==p).reduce((x,m)=>x+(m.intMin+m.intMax)/2,0),u=a.atk*3.5+c(e.men,a)-l.def*3.5-c(o.men,l)-(i.isFort(t.node)?i.rules.combat.fortBonus:i.rules.combat.plainBonus),d=1/(1+Math.exp(-u/2.6)),h=4;return d*(s+h)+(1-d)*(s-1-h)}let r=i.turnsAt(e,t.idx);return r!==null?n-(i.board.routes.get(r).length-1-t.idx):t.kind==="warp"?n-nS([...i.board.gatePos].filter(([o])=>o!==t.node).map(([,o])=>i.board.routes.get(o.route).length-1-o.idx)):s}function tf(i,e,t){let n=lr(i,e),s=i.moveDice(e),r=so(s===1?i.rules.moveFaces:i.rules.move2Faces,s,t,i.rules.gauge);return ka(i,e,n,r,i.stepPlus(e))}function ka(i,e,t,n,s=0){let r=t[t.length-1],o=0;return n.forEach((a,l)=>{a>0&&l>0&&(o+=a*iS(i,e,t.find(c=>c.idx===e.idx+Math.max(1,l+s))??r))}),o}function q0(i,e,t,n=i.rules.gauge.aiPerfect,s=i.rules.gauge.aiLeast){if(!i.gaugeOpen(e))return Gt;let r=tf(i,e,Gt),o=tf(i,e,"low")-r,a=tf(i,e,"high")-r;if(Math.max(o,a)<s)return Gt;let l=a>=o?"high":"low";return t.next()<n?`${l}!`:l}var Da={combat:{mode:"count",keep:3,fortBonus:2,plainBonus:0},moveFaces:6,move2Faces:5,resetAt:7,pushCap:0,comeback:0,winContinue:!1,warps:!0,extraRoll:!1,bountyGp:0,bountyGauge:0,showdown:!1,showdownAdv:2,warpBattle:!1,defendAdvance:0,chainMax:4,rollGauge:!1,gauge:Au,evade:V0,power:Kd,partner:Yd},Y0={...Da,showdown:!0,warpBattle:!0,bountyGp:10,bountyGauge:20},sS={...Da,combat:{mode:"keep",keep:3,fortBonus:2,plainBonus:1},pushCap:4,comeback:1},Z0={...Y0,partner:{...Yd,enabled:!0}},Q0={...Z0,defendAdvance:1,chainMax:4,rollGauge:!0,evade:ef},rS={...Q0,evade:{...ef,cards:!0},power:F0},Na={b016:{label:"",rules:Y0},current:{label:"",rules:Da},v2:{label:"",rules:sS},p021:{label:"",rules:Z0},p047:{label:"",rules:Q0},p048:{label:"048 게임 규칙 (047 + 필살기·카드)",rules:rS}};var J0=60,eg=i=>({...i,halve:[...i.halve],erase:[...i.erase]});function K0(i,e,t,n,s){let r=eg(i),o=t.players.length-1;switch(e){case"함성":r.dice++;break;case"병법 베끼기":r.copy++;break;case"병법서":r.wise++;break;case"홀수 부적":case"C20":r.erase.push("odd");break;case"짝수 부적":r.erase.push("even");break;case"홀수 도깨비":r.halve.push("odd");break;case"짝수 도깨비":case"C26":r.halve.push("even");break;case"모 아니면 도":r.gamble++;break;case"한 번 더":r.reroll++;break;case"방패막이":r.shield=!0;break;case"구원병":r.relief+=Math.round(1+2*(t.rank(n)-1)/Math.max(1,o));break;case"C30":r.dice+=t.isSea(s.node)?2:1;break;case"C18":r.dice+=t.isFort(s.node)?2:1;break;case"C05":r.copy++,n.men.filter(a=>a.nation==="신라").length>=2&&(r.wise+=3);break;case"C07":r.dice+=2;break;case"C14":r.wise+=5;break}return r}function nf(i,e,t){let n=i.players[e.attacker],s=i.players[e.defender],r=i.rules,o=i.standing(n,"a",s),a=i.standing(s,"d",n),l=i.isSea(e.node),c=i.isFort(e.node),u=Rn(18593+i.round*131+e.node*7),d=e.side==="a",h=i.famine>0?1:0,f=w=>({...eg(t),dice:t.dice+w.dice,wise:t.wise+w.wise}),p={men:n.men,terrain:0,token:n.token,bias:jn(n.men,"a",{fort:!1,sea:l},r.partner),boost:d?f(o):o,less:h},x={men:s.men,terrain:e.terrain,token:s.token,bias:jn(s.men,"d",{fort:c,sea:l},r.partner),boost:d?a:f(a),less:h},m=(w,E)=>E>=r.resetAt?w:Math.min(w,E),g=e.hit-1,b=s.idx,T=0;for(let w=0;w<J0;w++){let E=Tu(p,x,r.combat,u,r.power.dolInt),S=E.a.total-E.d.total;if(!S)continue;let y=S>0===d,v=Math.abs(S);T+=y?2+Math.min(8,m(d?b:g,v))/2:-m(d?g:b,t.shield?Math.ceil(v/2):v)}return T/J0}var j0=(i,e,t)=>i.players.some(n=>{if(n===e||n.idx===0&&e.idx>t)return!1;let s=i.route(n).indexOf(i.nodeOf(e));return s>n.idx&&s-n.idx<=t}),oS=(i,e,t)=>t.reduce((n,s)=>i.remaining(i.players[s])<i.remaining(i.players[n])?s:n);function aS(i,e){let t=i.players[e.player],n=i.rules,s=i.moveDice(t),r=s===1?n.moveFaces:n.move2Faces,o=i.stepPlus(t),a=lr(i,t),l=E=>ka(i,t,a,E,o),c=so(r,s,Gt,n.gauge),u=l(c),d=Math.floor(r/2),h=Array.from({length:r+1},(E,S)=>S>r-d?1/d:0),f=h;s===2&&(f=new Array(2*r+1).fill(0),h.forEach((E,S)=>h.forEach((y,v)=>{f[S+v]+=E*y})));let p=lr(i,t,10),x=ka(i,t,p,Array.from({length:11},(E,S)=>S?.1:0),o),m=E=>cS.has(E)&&t.men.some(S=>lS.has(S.id))&&t.gauge<100,g=E=>ka(i,t,lr(i,t,4),Array.from({length:5},(S,y)=>+(y===E)),0),b=[];for(let E of[...e.cards,...e.skills]){let S=e.skills.includes(E),y=(v,P={})=>b.push([v,S?{skill:E,foe:P.foe}:{card:E,...P}]);if(!(S&&m(E)))switch(E){case"축지법":case"C25":y(x-u-.8);break;case"역마":y(g(4)-u-.6,{dir:1});break;case"천리 짚신":y(1);break;case"순풍":case"C10":y(l(f)-u-.4);break;case"길눈":{let v=p.filter(P=>P.steps<6&&(P.kind==="shortcut"||P.kind==="center"));y(v.length?2:-1);break}case"화친 서찰":case"C13":y(t.evade<2?1:.1);break;case"새옹지마":y(i.remaining(t)-i.remaining(i.tradeWith(t))-2);break;case"함정":case"C11":y(j0(i,t,6)?2:-1);break;case"진흙탕":case"C31":{let v=oS(i,t,e.foes[E]);y(i.remaining(i.players[v])<i.remaining(t)||i.remaining(i.players[v])<14?1.5:.2,{foe:v});break}case"헛소문":y(i.players.reduce((v,P)=>v+(P===t?0:Math.min(25,P.gauge)),0)>=50?1.5:-1);break;case"흉년":{let v=P=>xn(P.men).atk+_n(P.men).def;y(v(t)*(i.players.length-1)<i.players.reduce((P,R)=>P+(R===t?0:v(R)),0)?1:-1);break}case"도깨비 장난":{let v=i.board.cells.get(i.nodeOf(t));y(["treasure","card","warp","fortress"].includes(v.type)&&j0(i,t,8)?1:-1);break}case"소매치기":y(1.5,{foe:e.foes[E].reduce((v,P)=>i.players[P].hand.length>i.players[v].hand.length?P:v)});break;case"기세 북돋움":y(t.gauge<=80?1:.1);break;case"큰 기세":y(t.gauge<=60?1.5:.1);break;case"C23":case"C09":y(1);break}}let[T,w]=b.sort((E,S)=>S[0]-E[0])[0]??[0,null];return T>=.6?w:null}var lS=new Set(["C21","C14","C07","C05","C26","C19","C03","C20","C17"]),cS=new Set(["C31","C23","C13","C09","C11"]);function uS(i,e){let t=i.players[e.player],n=Ls(),s=nf(i,e,n),r=null,o=0;for(let a of e.cards){let l=a==="병법서"?1.2:nf(i,e,K0(n,a,i,t,e))-s-.7;l>o&&(o=l,r={card:a})}for(let a of e.skills){let l=(a==="C17"?-s-.5:nf(i,e,K0(n,a,i,t,e))-s-.9)+(a==="C07"?.5:0);l>o&&(o=l,r={skill:a})}return e.evade&&s+o<0&&ar(i,{player:e.player,side:e.side,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,cause:"path",tie:!1})?{evade:!0}:r}function hS(i,e){let t=e.side==="a"?e.hit-1:i.players[e.defender].idx,n=e.diff,s=n>=i.rules.resetAt?t:Math.min(t,n);for(let r of["C21","C19","C03","C29"])if(e.skills.includes(r)&&s>=(r==="C29"?0:r==="C03"?3:2))return{skill:r};for(let r of["뒤바꾸기","다시 한 판","물귀신 작전"])if(e.cards.includes(r)&&s>=(r==="물귀신 작전"?3:2))return{card:r};return null}function tg(i,e){return i.players[e.player].level==="easy"?dS(i,e):!e.cards.length&&!e.skills.length&&!e.evade?null:e.when==="move"?aS(i,e):e.when==="battle"?uS(i,e):hS(i,e)}function dS(i,e){let t=Rn(i.rngState()^i.round*977+e.player*31+e.when.length),n=[...e.cards.map(s=>({card:s,foe:e.foes[s]?.[0]})),...e.skills.map(s=>({skill:s,foe:e.foes[s]?.[0]}))];return n.length&&t.next()<.35?n[t.int(n.length)]:e.evade&&ar(i,{player:e.player,side:e.side,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,cause:"path",tie:!1})?{evade:!0}:null}var Cu=class{constructor(e,t,n,s=Da){ae(this,"board");ae(this,"rules");ae(this,"seed");ae(this,"players");ae(this,"order");ae(this,"roundCap");ae(this,"round",1);ae(this,"turnPos",0);ae(this,"winner",null);ae(this,"endedBy",null);ae(this,"battles",0);ae(this,"rng");ae(this,"spoils");ae(this,"chain",0);ae(this,"traps",new Map);ae(this,"blank",new Set);ae(this,"famine",0);if(t.length<2)throw new Error("need 2+ players");for(let o of t)if(o.men.length<1||o.men.length>3)throw new Error("party must be 1~3 men");this.board=e,this.rules=s,this.seed=n>>>0,this.rng=Rn(this.seed),this.spoils=Rn(this.seed^918553724),this.players=t.map((o,a)=>({...o,men:[...o.men],index:a,route:"outer",idx:0,token:0,gp:0,gauge:0,fate:null,evade:s.evade.start,cards:0,hand:[],book:!1,muse:0,pluck:0,might:{dice:0,turns:0},shoes:0,mud:0,eye:!1}));let r=t.map((o,a)=>a);for(let o=r.length-1;o>0;o--){let a=this.rng.int(o+1);[r[o],r[a]]=[r[a],r[o]]}if(this.order=r,s.power.cards)for(let o of this.players)for(let a=0;a<s.power.start+(s.power.skills&&!La(o.men).length?1:0);a++)this.draw(o);this.roundCap=s.roundCap??e.roundCap??15}get over(){return this.winner!==null}get current(){return this.order[this.turnPos]}route(e){return this.board.routes.get(e.route)}nodeOf(e){return this.route(e)[e.idx]}remaining(e){return this.route(e).length-1-e.idx}moveDice(e){return Math.min(...e.men.map(t=>t.move))}playTurn(e=Gt,t=(s,r)=>ar(s,r),n=tg){let s=this.turnSteps(e,[]),r=s.next();for(;!r.done;)r=s.next("kind"in r.value?n(this,r.value):t(this,r.value));return r.value}*turnSteps(e,t){if(this.over)throw new Error("game over");let n=this.current,s=this.round;yield*this.turn(n,t,e);let r=this.players[n];return r.might.turns>0&&r.might.turns--,r.shoes>0&&r.shoes--,this.famine>0&&this.famine--,this.over||(this.turnPos++,this.turnPos>=this.order.length&&(this.turnPos=0,this.round++,this.round>this.roundCap&&this.capEnd(t))),{player:n,round:s,events:t}}playToEnd(){let e=[];for(;!this.over;)e.push(...this.playTurn().events);return e}gaugeOpen(e){return this.rules.rollGauge&&e.fate===null}rollMove(e,t){let n=this.moveDice(e)===1?1:2,s=n===1?this.rules.moveFaces:this.rules.move2Faces,r=e.fate,o=Math.floor(s/2);return e.fate=null,Array.from({length:n},()=>r?this.rng.die(o)+(r==="high"?s-o:0):X0(s,t,this.rules.gauge,this.rng))}*turn(e,t,n){this.chain=0;let s=this.rules.power.skills||this.rules.power.cards?yield*this.prelude(e,t,n):{zone:n};(yield*this.moveOnce(e,t,s.zone,s.stride))&&this.rules.extraRoll&&!this.over&&(t.push({t:"extraRoll",player:e}),yield*this.moveOnce(e,t))}occupant(e,t){for(let n of this.players)if(n.index!==e&&n.idx>0&&this.nodeOf(n)===t)return n.index;return null}*moveOnce(e,t,n=Gt,s){let r=this.players[e];if(s&&s.steps<0)return yield*this.backUp(e,s,t);let o=!s&&this.gaugeOpen(r)?n:Gt,a=s?[]:this.rollMove(r,o),l=s?.by==="역마"?0:this.stepPlus(r),c=Math.max(1,(s?.steps??a.reduce((b,T)=>b+T,0))+l);s?.by!=="역마"&&(r.mud=0);let u=r.idx,d=!1;if(r.eye)for(let b=u+1;b<Math.min(u+c,this.route(r).length-1);b++){let T=this.turnAt(r.route,b);T!==null&&this.board.routes.get(T).length<this.route(r).length&&(r.route=T,d=!0)}r.eye=!1;let h=this.route(r),f=h.length-1,p=h[u],x={...l?{plus:l}:{},...s?{by:s.by}:{},...d?{eye:d}:{}},m=Math.min(u+c,f),g=new Map;this.players.forEach((b,T)=>{if(T!==e&&b.idx>0){let w=this.nodeOf(b);g.has(w)||g.set(w,T)}});for(let b=u+1;b<=Math.min(m,f-1);b++){let T=g.get(h[b]);if(T!==void 0)return t.push({t:"move",player:e,dice:a,steps:c,from:p,path:h.slice(u+1,b+1),zone:o,...x}),yield*this.battle(e,T,b,m,"path",t)}return r.idx=m,t.push({t:"move",player:e,dice:a,steps:c,from:p,path:h.slice(u+1,m+1),zone:o,...x}),yield*this.arrive(e,t)}*arrive(e,t){let n=this.players[e],s=this.nodeOf(n),r=!this.rules.defendAdvance||this.chain<this.rules.chainMax;if(this.remaining(n)<=0)return this.finish(e,t),!1;if(this.springTrap(n,s,t))return!1;this.tile(n,s,t);let o=this.board.gatePos;if(this.rules.warps&&o.has(s)&&!this.blank.has(s)){let a=this.board.gates.filter(u=>u!==s),l=a[this.rng.int(a.length)],c=o.get(l);if(n.route=c.route,n.idx=c.idx,t.push({t:"warp",player:e,from:s,to:l}),this.rules.warpBattle&&r){let u=this.occupant(e,l);if(u!==null)return yield*this.battle(e,u,n.idx,null,"warp",t)}}if(this.corner(n,t),this.rules.showdown&&r&&n.route!=="outer"){let l=this.route(n).indexOf(this.board.center);if(l>n.idx){let c=this.occupant(e,this.board.center);if(c!==null)return yield*this.battle(e,c,l,null,"showdown",t)}}return!1}*battle(e,t,n,s,r,o){let a=this.players[e],l=this.players[t],c=this.route(a),u=c.length-1,d=c[n],h=this.rules,f=h.combat,p=this.isFort(d)?f.fortBonus:f.plainBonus,x=h.power.skills||h.power.cards,m={a:Ls(),d:Ls()},g={attacker:e,defender:t,node:d,hit:n,terrain:p,cause:r};if(x){let I=yield*this.muster(g,m,o);if(I)return yield*this.slip(I.side,e,t,n,s,r,o,I.truce)}else{let I=yield*this.offer(g,!1);if(I)return yield*this.slip(I,e,t,n,s,r,o)}let b=!1;if(h.bountyGp||h.bountyGauge){let I=this.players.map(H=>this.remaining(H));b=I.every((H,j)=>j===t||I[t]<H)}let T=this.isFort(d),w=this.isSea(d),E=jn(a.men,"a",{fort:!1,sea:w},h.partner,this.dolBias(a.men,"a")),S=jn(l.men,"d",{fort:T,sea:w},h.partner,this.dolBias(l.men,"d")),y={a:this.standing(a,"a",l),d:this.standing(l,"d",a)},v={a:{card:!1,skill:!1},d:{card:!1,skill:!1}};x&&(a.muse=l.muse=a.pluck=0);let P=[],R=null,F={a:!1,d:!1},O=!1,D=Math.min(this.route(a).length-1-n,this.remaining(l));for(;!R;){if(P.length>=1e3)throw new Error("battle did not resolve");let I=this.famine>0?1:0,{a:H,d:j}=x?Tu({men:a.men,terrain:0,token:a.token,bias:E,boost:ng(y.a,m.a),less:I},{men:l.men,terrain:p,token:l.token,bias:S,boost:ng(y.d,m.d),less:I},f,this.rng,h.power.dolInt):{a:Ia(a.men,"a",0,a.token,f,this.rng,E),d:Ia(l.men,"d",p,l.token,f,this.rng,S)};if(a.token=0,l.token=0,P.push({a:H,d:j}),R=jd(P),R&&x){o.push({t:"clash",attacker:e,defender:t,node:d,terrain:p,result:R,cause:r,chain:this.chain+1,left:D,again:O});let Ae=yield*this.aftermath(g,R,F,v,o);if(!Ae){R=null,P=[],O=!0,F={a:!1,d:!1},m.a=Ls(),m.d=Ls();continue}R=Ae}if(R||r==="showdown"||!(a.evade||l.evade))continue;o.push({t:"tie",attacker:e,defender:t,node:d,score:H.total});let re=yield*this.offer(g,!0);if(re)return yield*this.slip(re,e,t,n,s,r,o)}this.battles++,this.chain++;let B=R.attackerWins?"d":"a",$=m[B].shield,Z=$?Math.ceil(R.diff/2):R.diff,W=F[B];if(o.push({t:"battle",attacker:e,defender:t,node:d,terrain:p,result:R,cause:r,chain:this.chain,left:D,...$?{cells:Z}:{},...W?{grudge:!0}:{}}),this.loot(R.attackerWins?a:l,o),h.power.skills)for(let I of[a,l])this.stir(I,h.power.ki.lead+h.power.ki.mind*(I.men.length-1),"battle",o);let N=h.comeback;if(W){a.idx=R.attackerWins?n:n-1;let[I,H]=R.attackerWins?[a,l]:[l,a];return this.push(H,Z,o),this.push(I,Z,o,!0),N&&(H.token=N),R.attackerWins}if(R.attackerWins){if(b&&(a.gp+=h.bountyGp,h.power.skills?this.stir(a,h.bountyGauge,"bounty",o):a.gauge+=h.bountyGauge,o.push({t:"bounty",player:e,target:t,gp:h.bountyGp,gauge:h.bountyGauge})),h.winContinue&&s!==null){if(a.idx=s,this.push(l,Z,o),s>=u)return this.finish(e,o),!0}else a.idx=n,this.push(l,Z,o);if(N&&(l.token=N),this.corner(a,o),h.showdown&&d===this.board.center&&h.showdownAdv){let I=this.nodeOf(a);if(a.idx=Math.min(a.idx+h.showdownAdv,this.route(a).length-1),o.push({t:"showdownWin",player:e,from:I,to:this.nodeOf(a)}),this.remaining(a)<=0)return this.finish(e,o),!0;this.corner(a,o)}return!0}return a.idx=n-1,this.push(a,Z,o),N&&(a.token=N),h.defendAdvance&&(yield*this.advance(t,h.defendAdvance,o)),!1}*offer(e,t){if(e.cause==="showdown")return null;for(let n of["d","a"]){let s=n==="d"?e.defender:e.attacker;if(this.players[s].evade>0&&(yield{...e,player:s,side:n,tie:t})===!0)return this.players[s].evade--,n}return null}*slip(e,t,n,s,r,o,a,l=!1){let c=this.players[t],u=this.route(c),d=u.length-1,h={t:"evade",...l?{truce:l}:{},player:e==="a"?t:n,side:e,attacker:t,defender:n,node:u[s]};if(e==="a"||l){let p=o==="path"&&c.idx!==s-1;return c.idx=s-1,a.push({...h,path:[u[s-1]],to:u[s-1]}),p?yield*this.arrive(t,a):((o==="warp"||o==="card")&&this.corner(c,a),!1)}let f=Math.min(d,Math.max(r??0,s+1));for(let p=s+1;p<=Math.min(f,d-1);p++){let x=this.occupant(t,u[p]);if(x!==null)return a.push({...h,path:u.slice(s+1,p+1),to:u[p]}),yield*this.battle(t,x,p,f,"path",a)}return c.idx=f,a.push({...h,path:u.slice(s+1,f+1),to:u[f]}),yield*this.arrive(t,a)}loot(e,t){let n=this.rules.evade;if(!n.max)return;let s=this.spoils.next(),r=e.evade<n.max,o=n.cards&&e.cards<n.cardMax,a=s<n.earn.evade?"evade":s<n.earn.evade+n.earn.card&&n.cards?"card":null;a==="evade"&&!r?a=o?"card":null:a==="card"&&!o&&(a=r?"evade":null);let l=null;a==="evade"?e.evade++:a==="card"&&(this.rules.power.cards?l=this.draw(e):e.cards++),t.push({t:"loot",player:e.index,kind:a,...l?{card:l}:{}})}*advance(e,t,n){let s=this.players[e],r=this.nodeOf(s);for(let o=0;o<t&&this.remaining(s)>0;o++){let a=this.route(s)[s.idx+1],l=this.remaining(s)>1?this.occupant(e,a):null;if(l===null){s.idx++;continue}if(this.chain<this.rules.chainMax){o&&n.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.battle(e,l,s.idx+1,null,"advance",n);return}break}this.nodeOf(s)===r&&this.remaining(s)>0||(n.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.arrive(e,n))}shortcutsAhead(e,t=this.moveDice(e)===1?this.rules.moveFaces:2*this.rules.move2Faces){let n=this.route(e),s=[];for(let r=e.idx+1;r<=Math.min(e.idx+t,n.length-2);r++)this.turnAt(e.route,r)&&s.push(n[r]);return s}turnsAt(e,t){return this.turnAt(e.route,t)}turnAt(e,t){let n=this.board;return this.blank.size&&this.blank.has(n.routes.get(e)[t])?null:e==="outer"?t>0&&2*t%n.S===0&&n.turn.has(t/n.S)?t/n.S:null:typeof e=="number"&&n.routes.has(wu(e))&&n.routes.get(e)[t]===n.center?wu(e):null}push(e,t,n,s=!1){let r=this.nodeOf(e),o=this.rules,a=!1;if(o.pushCap?e.idx=Math.max(0,e.idx-Math.min(t,o.pushCap)):t>=o.resetAt&&!s?(e.idx=0,a=!0):e.idx=Math.max(0,e.idx-t),e.idx===0)e.route="outer";else if(e.route!=="outer"){let l=qd(e.route);e.idx<l*this.board.S?e.route="outer":e.route!==l&&e.idx<this.board.routes.get(l).indexOf(this.board.center)&&(e.route=l)}n.push({t:"push",player:e.index,from:r,to:this.nodeOf(e),steps:t,reset:a})}corner(e,t){let n=this.turnAt(e.route,e.idx);n!==null&&(e.route=n,t.push({t:"shortcut",player:e.index,node:this.nodeOf(e)}))}isFort(e){return this.board.fort.has(e)&&!this.blank.has(e)}isSea(e){return U0.includes(this.board.cells.get(e)?.name??"")&&!this.blank.has(e)}stepPlus(e){return(e.shoes>0?1:0)-e.mud}rank(e){let t=this.remaining(e);return 1+this.players.filter(n=>this.remaining(n)<t).length}tradeWith(e){let t=this.remaining(e);if(this.players.length<4||this.rank(e)<3)return null;let n=Math.max(...this.players.map(r=>this.remaining(r)).filter(r=>r<t)),s=this.players.find(r=>this.remaining(r)===n);return n>this.rules.power.safe?s:null}canBack(e){return e.idx>4}costOf(e){return this.players.some(t=>t.men.some(n=>n.id===e&&n.tier==="전설"))?this.rules.power.legend:this.rules.power.cost}lerpRank(e,[t,n]){return t+(n-t)*(this.rank(e)-1)/Math.max(1,this.players.length-1)}draw(e,t){let n=this.rules.power;if(e.hand.length>=n.max)return null;if(!t){let s=n.skills&&La(e.men).length>0,r=this.lerpRank(e,n.chase),o=Jd.filter(u=>!u.off&&!n.ban.includes(u.name)&&(!n.easy||u.easy)&&(s||u.kind!=="기세")&&!(u.name==="새옹지마"&&this.players.length<4)&&!(u.name==="병법서"&&(e.book||e.hand.includes(u.name)))),a=o.map(u=>(u.rare?n.rare:1)*(u.chase?r:1)),l=this.spoils.next()*a.reduce((u,d)=>u+d,0),c=0;for(;c<o.length-1&&(l-=a[c])>=0;)c++;t=o[c].name}return e.hand.push(t),e.cards=e.hand.length,t}drop(e,t){let n=e.hand.indexOf(t);if(n<0)throw new Error(`no card: ${t}`);e.hand.splice(n,1),e.cards=e.hand.length}stir(e,t,n,s){if(!La(e.men).length)return;let r=e.gauge;e.gauge=Math.min(100,Math.max(0,r+t)),e.gauge!==r&&s.push({t:"ki",player:e.index,from:r,to:e.gauge,why:n})}dolBias(e,t){let n=t==="a"?xn(e):_n(e);return n.dol&&n.role!=="지능"?this.rules.power.dolDice*n.dol:0}standing(e,t,n){let s=Ls();return!this.rules.power.skills&&!this.rules.power.cards||(s.wise=(e.book?1:0)+e.muse,t==="a"&&(s.dice=e.pluck+(e.might.turns>0?e.might.dice:0)+(this.rules.power.skills&&xn(e.men).id==="C03"&&_n(n.men).nation==="신라"?1:0))),s}usable(e,t){let n=this.nodeOf(e),s=this.rules.power.skills&&La(e.men).length>0;switch(t){case"화친 서찰":return e.evade<this.rules.evade.max;case"새옹지마":return this.tradeWith(e)!==null;case"함정":return e.idx>0&&!this.traps.has(n);case"도깨비 장난":return e.idx>0&&n!==this.board.center&&!this.blank.has(n);case"헛소문":return this.players.some(r=>r!==e&&r.gauge>0);case"흉년":return this.famine===0;case"소매치기":return this.foesOf(e,t).length>0;case"병법서":return!e.book;case"기세 북돋움":case"큰 기세":return s&&e.gauge<100;default:return!Pa.get(t)?.off}}foesOf(e,t){return this.players.filter(n=>n!==e&&(t!=="소매치기"||n.hand.length>0)).map(n=>n.index)}skillReady(e,t,n,s){let r=io[t];return!r||r.when!==n||r.side&&r.side!==s||e.gauge<this.costOf(t)||this.rules.power.ban.includes(t)?!1:t==="C23"?this.rules.power.cards&&e.hand.length<this.rules.power.max:t==="C13"?e.evade<this.rules.evade.max:t==="C11"?e.idx>0&&!this.traps.has(this.nodeOf(e)):!0}askOf(e,t,n,s={}){let r=this.players[t],o=this.rules.power,a={},l=o.cards&&!n.card?[...new Set(r.hand)].filter(u=>Pa.get(u).when===e&&this.usable(r,u)):[],c=o.skills&&!n.skill?r.men.filter(u=>this.skillReady(r,u.id,e,s.side)).map(u=>u.id):[];for(let u of l)Pa.get(u).pick==="foe"&&(a[u]=this.foesOf(r,u));for(let u of c)io[u].pick==="foe"&&(a[u]=this.foesOf(r,u));return{kind:"play",when:e,player:t,cards:l,skills:c,foes:a,...s}}pay(e,t,n,s){if(typeof t!="object"||t===null||"roll"in t||"evade"in t)return null;let r=this.players[e.player],o="card"in t?t.card:t.skill;if(!("card"in t?e.cards:e.skills).includes(o))throw new Error(`cannot play now: ${o}`);let l=e.foes[o]?e.foes[o].includes(t.foe)?t.foe:e.foes[o][0]:void 0;if("card"in t){n.card=!0,this.drop(r,o);let c=Pa.get(o);return s.push({t:"play",player:e.player,when:e.when,card:o,name:o,...l!==void 0?{foe:l}:{},...c.secret?{secret:!0}:{}}),{id:o,foe:l,dir:t.dir}}return n.skill=!0,r.gauge=0,s.push({t:"play",player:e.player,when:e.when,skill:o,name:io[o].name,...l!==void 0?{foe:l}:{}}),{id:o,foe:l}}*prelude(e,t,n){let s=this.players[e],r={card:!1,skill:!1};for(this.rules.power.skills&&this.rules.power.ki.turn&&this.stir(s,this.rules.power.ki.turn,"turn",t);;){let o=this.askOf("move",e,r),a=yield o,l=this.pay(o,a,r,t);if(!l)return{zone:typeof a=="object"&&a!==null&&"roll"in a?a.roll:n};switch(l.id){case"축지법":case"C25":return{zone:Gt,stride:{by:l.id==="C25"?io.C25.name:l.id,steps:this.rng.int(10)+1}};case"역마":return{zone:Gt,stride:{by:l.id,steps:l.dir===-1&&this.canBack(s)?-4:4}};case"천리 짚신":s.shoes=2;break;case"순풍":case"C10":s.fate="high";break;case"길눈":s.eye=!0;break;case"화친 서찰":case"C13":s.evade++;break;case"새옹지마":{let c=this.tradeWith(s),[u,d]=[s.route,s.idx];s.route=c.route,s.idx=c.idx,c.route=u,c.idx=d,t.push({t:"trade",player:e,foe:c.index});break}case"함정":case"C11":this.traps.set(this.nodeOf(s),{owner:e,big:l.id==="C11"});break;case"진흙탕":case"C31":this.players[l.foe].mud=2;break;case"헛소문":for(let c of this.players)c!==s&&this.stir(c,-25,"rumor",t);break;case"흉년":this.famine=this.players.length;break;case"도깨비 장난":this.blank.add(this.nodeOf(s)),t.push({t:"blank",player:e,node:this.nodeOf(s)});break;case"소매치기":{let c=this.players[l.foe],u=c.hand[Math.floor(this.spoils.next()*c.hand.length)];this.drop(c,u),this.draw(s,u),t.push({t:"gain",player:e,card:u,why:"steal",from:c.index});break}case"기세 북돋움":this.stir(s,25,"play",t);break;case"큰 기세":this.stir(s,50,"play",t);break;case"C23":{let c=this.draw(s);c&&t.push({t:"gain",player:e,card:c,why:"skill"});break}case"C09":s.muse+=2,this.stir(s,25,"play",t);break;default:throw new Error(`no effect: ${l.id}`)}}}*muster(e,t,n){for(let s of["d","a"]){let r=s==="d"?e.defender:e.attacker,o=this.players[r],a=t[s],l={card:!1,skill:!1};for(;;){let c=this.askOf("battle",r,l,{side:s,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,evade:o.evade>0&&e.cause!=="showdown"&&!l.card&&!l.skill});if(e.cause==="showdown"&&(c.skills=c.skills.filter(h=>h!=="C17")),!c.cards.length&&!c.skills.length&&!c.evade)break;let u=yield c;if(typeof u=="object"&&u!==null&&"evade"in u){if(!c.evade)throw new Error("no evade now");return o.evade--,{side:s,truce:!1}}let d=this.pay(c,u,l,n);if(!d)break;switch(d.id){case"함성":a.dice++;break;case"병법 베끼기":a.copy++;break;case"병법서":o.book=!0;break;case"홀수 부적":case"C20":a.erase.push("odd");break;case"짝수 부적":a.erase.push("even");break;case"홀수 도깨비":a.halve.push("odd");break;case"짝수 도깨비":case"C26":a.halve.push("even");break;case"모 아니면 도":a.gamble++;break;case"한 번 더":a.reroll++;break;case"방패막이":a.shield=!0;break;case"구원병":a.relief+=Math.round(this.lerpRank(o,this.rules.power.relief));break;case"C30":a.dice+=this.isSea(e.node)?2:1;break;case"C18":a.dice+=this.isFort(e.node)?2:1;break;case"C05":a.copy++,o.men.filter(h=>h.nation==="신라").length>=2&&(a.wise+=3);break;case"C07":o.might={dice:2,turns:2};break;case"C14":a.wise+=5;break;case"C17":return{side:s,truce:!0};default:throw new Error(`no effect: ${d.id}`)}}}return null}*aftermath(e,t,n,s,r){for(;;){let o=t.attackerWins?"d":"a",a=o==="d"?e.defender:e.attacker,l=this.players[a],c=this.askOf("after",a,s[o],{side:o,attacker:e.attacker,defender:e.defender,node:e.node,hit:e.hit,terrain:e.terrain,diff:t.diff});if(!c.cards.length&&!c.skills.length)return t;let u=this.pay(c,yield c,s[o],r);if(!u)return t;switch(u.id){case"뒤바꾸기":case"C21":t={...t,attackerWins:!t.attackerWins,flips:(t.flips??0)+1},r.push({t:"flip",player:a,attackerWins:t.attackerWins});break;case"물귀신 작전":case"C03":n[o]=!0;break;case"다시 한 판":case"C19":return r.push({t:"void",player:a}),null;case"C29":l.pluck=1;break;default:throw new Error(`no effect: ${u.id}`)}}}*backUp(e,t,n){let s=this.players[e],r=this.route(s),o=s.idx,a=Math.max(1,o+t.steps),l=this.occupant(e,r[a]);return n.push({t:"move",player:e,dice:[],steps:a-o,from:r[o],path:r.slice(a,o).reverse(),zone:Gt,by:t.by}),s.idx=a,s.route!=="outer"&&a<qd(s.route)*this.board.S&&(s.route="outer"),l!==null?yield*this.battle(e,l,a,null,"card",n):yield*this.arrive(e,n)}springTrap(e,t,n){let s=this.traps.get(t);return s?(this.traps.delete(t),n.push({t:"trap",player:e.index,owner:s.owner,node:t,big:s.big}),this.push(e,s.big?Math.max(this.rules.resetAt,e.idx):this.rules.power.trap,n,!s.big),!0):!1}tile(e,t,n){let s=this.rules.power,r=this.blank.has(t)?"":this.board.cells.get(t).type;if(r==="treasure"&&s.cards){let o=this.draw(e);o&&n.push({t:"gain",player:e.index,card:o,why:"treasure"})}r==="card"&&s.skills&&this.stir(e,s.ki.tile,"tile",n)}finish(e,t){this.winner=e,this.endedBy="goal",t.push({t:"finish",player:e,round:this.round})}capEnd(e){let t=this.players.map(r=>this.remaining(r)),n=Math.min(...t),s=t.map((r,o)=>[r,o]).filter(([r])=>r===n).map(([,r])=>r);this.winner=s.length===1?s[0]:s[this.rng.int(s.length)],this.endedBy="cap",this.round=this.roundCap,e.push({t:"roundCap",winner:this.winner,remaining:t})}place(e,t,n){let s=this.players[e];s.route=t,s.idx=n}setRng(e){this.rng=e}rngState(){return this.rng.state()}},ng=(i,e)=>({dice:i.dice+e.dice,copy:i.copy+e.copy,reroll:i.reroll+e.reroll,gamble:i.gamble+e.gamble,halve:[...i.halve,...e.halve],erase:[...i.erase,...e.erase],wise:i.wise+e.wise,relief:i.relief+e.relief,shield:i.shield||e.shield});function Ua(i,e,t){let n=[],s=()=>i.filter(r=>!e.has(r.id)&&!n.includes(r));for(let r of["공격","방어","지능"]){let o=s().filter(a=>a.role===r);if(o.length||(o=s().filter(a=>a.role==="솔로")),o.length||(o=s()),!o.length)break;n.push(o[t.int(o.length)])}return n.forEach(r=>e.add(r.id)),n}var ig={freeze:100,slide:280,hold:1050,flash:220,perPlayer:2};var sg={idle:{length:2,loop:!0,tracks:{torso:{sy:[[0,1],[1,1.018],[2,1]],sx:[[0,1],[1,.995],[2,1]]},head:{r:[[0,0],[1,-1.2],[2,0]],y:[[0,0],[1,-3],[2,0]]},plume:{r:[[0,-3],[.55,7],[1.5,-8],[2,-3]]},armL_up:{r:[[0,0],[1,2.5],[2,0]]},armL_lo:{r:[[0,0],[1,-1.5],[2,0]]},armR_up:{r:[[0,0],[1,-2.5],[2,0]]},armR_lo:{r:[[0,0],[1,1.5],[2,0]]},hand_sword:{r:[[0,0],[1,1],[2,0]]}}},move:{length:1,loop:!0,tracks:{root:{y:[[0,0,"o"],[.25,-46,"i"],[.5,0,"o"],[.75,-46,"i"],[1,0]],sy:[[0,.93,"o"],[.08,1],[.25,1.03,"i"],[.45,1],[.5,.93,"o"],[.58,1],[.75,1.03,"i"],[.95,1],[1,.93]],sx:[[0,1.05,"o"],[.08,1],[.25,.98,"i"],[.45,1],[.5,1.05,"o"],[.58,1],[.75,.98,"i"],[.95,1],[1,1.05]],r:[[0,0],[.25,-3],[.5,0],[.75,3],[1,0]]},legL:{y:[[0,0],[.25,-22],[.5,0],[1,0]],r:[[0,0],[.25,6],[.5,0],[1,0]]},legR:{y:[[0,0],[.5,0],[.75,-22],[1,0]],r:[[0,0],[.5,0],[.75,-6],[1,0]]},head:{y:[[0,4],[.12,0],[.5,4],[.62,0],[1,4]],r:[[0,0],[.25,2],[.5,0],[.75,-2],[1,0]]},plume:{r:[[0,10],[.25,-8],[.5,10],[.75,-8],[1,10]]},armL_up:{r:[[0,0],[.25,12],[.5,0],[.75,-6],[1,0]]},armL_lo:{r:[[0,0],[.25,-8],[.5,0],[.75,4],[1,0]]},armR_up:{r:[[0,0],[.25,6],[.5,0],[.75,-12],[1,0]]},armR_lo:{r:[[0,0],[.25,-4],[.5,0],[.75,8],[1,0]]}}},attack:{length:.6,loop:!1,tracks:{root:{y:[[0,0],[.18,-8,"i"],[.3,4],[.45,2],[.6,0]],sx:[[0,1],[.18,.98,"i"],[.3,1.04],[.45,1.02],[.6,1]],sy:[[0,1],[.18,1.02,"i"],[.3,.96],[.45,.98],[.6,1]]},torso:{r:[[0,0],[.18,-5,"i"],[.3,6],[.45,5],[.6,0]]},head:{r:[[0,0],[.18,-4,"i"],[.3,3],[.45,2],[.6,0]]},plume:{r:[[0,0],[.18,12,"i"],[.3,-18],[.42,10],[.6,0]]},armR_up:{r:[[0,0],[.18,-150,"i"],[.24,-70,"l"],[.3,22],[.45,18],[.6,0]],sy:[[0,1],[.18,1,"i"],[.24,.75,"l"],[.3,1],[.6,1]]},armR_lo:{r:[[0,0],[.18,-25,"i"],[.3,12],[.45,10],[.6,0]]},hand_sword:{r:[[0,0],[.18,-20,"i"],[.3,38],[.45,32],[.6,0]]},armL_up:{r:[[0,0],[.18,10,"i"],[.3,-6],[.45,-4],[.6,0]]},legL:{r:[[0,0],[.18,3],[.3,-4],[.6,0]]},legR:{r:[[0,0],[.18,-3],[.3,5],[.6,0]]}},fx:{flash:[[0,0],[.26,0,"o"],[.3,.85,"i"],[.42,0],[.6,0]],slash:[[0,0],[.24,0,"o"],[.29,1],[.36,.8,"i"],[.46,0],[.6,0]]},slash_arc:{center:[400,520],radius:380,from_deg:-65,to_deg:115,width:46}}};var rg={slash:{label:"칼 내려치기",length:.8,loop:!1,tracks:{root:{y:[[0,0],[.22,-10,"i"],[.32,10,"o"],[.5,8],[.8,0]],sx:[[0,1],[.22,.97,"i"],[.32,1.05],[.5,1.03],[.8,1]],sy:[[0,1],[.22,1.03,"i"],[.32,.95],[.5,.97],[.8,1]]},torso:{r:[[0,0],[.22,-7,"i"],[.32,9,"o"],[.5,8],[.8,0]]},head:{r:[[0,0],[.22,-5,"i"],[.32,5],[.5,4],[.8,0]]},plume:{r:[[0,0],[.22,14,"i"],[.34,-22],[.48,12],[.8,0]]},armR_up:{r:[[0,0],[.22,-172,"i"],[.32,-25,"l"],[.5,-20],[.8,0]]},armR_lo:{r:[[0,0],[.22,-20,"i"],[.32,10],[.5,8],[.8,0]]},hand_sword:{r:[[0,0],[.22,-35,"i"],[.32,30],[.5,25],[.8,0]]},armL_up:{r:[[0,0],[.22,14,"i"],[.32,-8],[.8,0]]},legL:{r:[[0,0],[.22,3],[.32,-6],[.8,0]]},legR:{r:[[0,0],[.22,-3],[.32,6],[.8,0]]}},fx:{flash:[[0,0],[.3,0],[.33,.6],[.46,0]],slash:[[0,0],[.23,0],[.28,1],[.42,.6],[.58,0]]},slash_arc:{center:[360,470],radius:430,from_deg:-110,to_deg:55,width:62}},thrust:{label:"창 찌르기",length:.75,loop:!1,tracks:{root:{x:[[0,0],[.2,-30,"i"],[.3,50,"o"],[.48,44],[.75,0]],y:[[0,0],[.2,4],[.3,6],[.75,0]]},torso:{r:[[0,0],[.2,-8,"i"],[.3,10,"o"],[.48,9],[.75,0]]},head:{r:[[0,0],[.2,-4],[.3,4],[.75,0]]},plume:{r:[[0,0],[.2,16,"i"],[.32,-20],[.5,8],[.75,0]]},armR_up:{r:[[0,0],[.2,-35,"i"],[.3,-88,"o"],[.48,-85],[.75,0]],sy:[[0,1],[.2,.92],[.3,1.12],[.48,1.1],[.75,1]]},armR_lo:{r:[[0,0],[.2,55,"i"],[.3,-4,"o"],[.48,-2],[.75,0]]},hand_sword:{r:[[0,0],[.2,15,"i"],[.3,2,"o"],[.48,2],[.75,0]]},armL_up:{r:[[0,0],[.2,20],[.3,-10],[.75,0]]},legL:{r:[[0,0],[.2,-4],[.3,8],[.75,0]]},legR:{r:[[0,0],[.2,4],[.3,-10],[.75,0]]}},fx:{flash:[[0,0],[.28,0],[.31,.5],[.44,0]],slash:[[0,0],[.27,0],[.3,1],[.44,.5],[.56,0]]},slash_arc:{center:[760,3530],radius:3e3,from_deg:-96,to_deg:-84,width:34,color:"210,235,255"}},bow:{label:"활 쏘기",length:1,loop:!1,tracks:{root:{x:[[0,0],[.3,6],[.56,16,"o"],[.75,10],[1,0]]},torso:{r:[[0,0],[.3,-6],[.5,-7],[.56,-2,"o"],[1,0]]},head:{r:[[0,0],[.3,-8],[.5,-8],[1,0]]},plume:{r:[[0,0],[.3,8],[.58,-14],[.75,6],[1,0]]},armL_up:{r:[[0,0],[.3,86,"o"],[.5,88],[.56,92],[.8,86],[1,0]]},armL_lo:{r:[[0,0],[.3,4],[.8,4],[1,0]]},armR_up:{r:[[0,0],[.3,105,"o"],[.5,70,"i"],[.56,50,"o"],[.8,50],[1,0]]},armR_lo:{r:[[0,0],[.3,10],[.5,95,"i"],[.56,60,"o"],[.8,60],[1,0]]},hand_sword:{r:[[0,0],[.3,-100,"o"],[.5,-150,"i"],[.56,-110,"o"],[.8,-110],[1,0]]}},fx:{flash:[[0,0],[.54,0],[.57,.4],[.68,0]],arrow:[[0,0],[.55,0],[.56,.02,"l"],[.8,1]]}},fan:{label:"부채·붓 휘두르기",length:.9,loop:!1,tracks:{root:{y:[[0,0],[.18,4],[.42,-8,"o"],[.6,-4],[.9,0]]},torso:{r:[[0,0],[.18,5,"i"],[.42,-6,"o"],[.6,-4],[.9,0]]},head:{r:[[0,0],[.18,6],[.42,-6],[.9,0]]},plume:{r:[[0,0],[.18,-8],[.44,16],[.6,-6],[.9,0]]},armR_up:{r:[[0,0],[.18,25,"i"],[.42,-160,"o"],[.6,-150],[.9,0]]},armR_lo:{r:[[0,0],[.18,30,"i"],[.42,-15,"o"],[.9,0]]},hand_sword:{r:[[0,0],[.18,15],[.42,-30],[.9,0]]},armL_up:{r:[[0,0],[.18,-10],[.42,30,"o"],[.6,26],[.9,0]]},armL_lo:{r:[[0,0],[.42,40],[.9,0]]}},fx:{flash:[[0,0],[.4,0],[.44,.35],[.58,0]],slash:[[0,0],[.2,0],[.32,.9],[.46,1],[.66,0]]},slash_arc:{center:[276,470],radius:400,from_deg:60,to_deg:-205,width:54,color:"255,215,120"}}};var og=i=>Object.fromEntries(Object.entries(i).filter(([e])=>!e.startsWith("_"))),mS={...og(sg),...og(rg)};var gS={C21:"assets/cutin/C21.webp"},Fa={현무:{band:"#26344d",edge:"#7fb3c8",ink:"#e8f2f7"},주작:{band:"#a9302a",edge:"#ffb36b",ink:"#fff4ea"},백호:{band:"#dfe3e8",edge:"#8a94a3",ink:"#1d232b"},청룡:{band:"#17685f",edge:"#7fe0c3",ink:"#effffa"}},yS=[["C03","C05","황산벌의 맞수"],["C07","C05","고구려와 신라의 맞수"]],xS={C21:{any:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",comeback:"신에게는 아직 열두 척의 배가 남아 있사옵니다"}},_S={rival:"맞수 대결",showdown:"결전 칸",sixes:"주사위가 모두 6!",comeback:"지략으로 뒤집다",ability:"어빌리티"},Pu=()=>({perPlayer:new Map,lastMan:"",rivalsSeen:new Set});function vS(i){let e=i.filter(t=>t===6).length;return i.length>=2&&e===i.length||e>=3}function sf(i,e,t){let n=i.result.rolls[i.result.rolls.length-1],s=u=>({player:u==="a"?i.attacker:i.defender,roll:u==="a"?n.a:n.d}),r=[],o=new Set(e[i.attacker].map(u=>u.id)),a=new Set(e[i.defender].map(u=>u.id));for(let[u,d,h]of yS){let f=o.has(u)&&a.has(d)?u:o.has(d)&&a.has(u)?d:null;if(!f)continue;let p=`${[u,d].sort().join("-")}:${[i.attacker,i.defender].sort().join("-")}`;t.rivalsSeen.has(p)||(t.rivalsSeen.add(p),r.push({kind:"rival",stage:"start",side:"a",prefer:f,sub:h}))}i.cause==="showdown"&&r.push({kind:"showdown",stage:"start",side:"a"});for(let u of["a","d"]){let d=s(u).roll.roll.dice;vS(d)&&r.push({kind:"sixes",stage:"dice",side:u,sub:d.every(h=>h===6)?"주사위가 모두 6!":`6이 ${d.filter(h=>h===6).length}개!`})}let l=i.result.attackerWins?"a":"d",c=l==="a"?"d":"a";s(l).roll.roll.sum<s(c).roll.roll.sum&&r.push({kind:"comeback",stage:"result",side:l});for(let u of r){let{player:d}=s(u.side);if((t.perPlayer.get(d)??0)>=ig.perPlayer)continue;let h=e[d],f=h.find(m=>m.id===s(u.side).roll.lead),p=h.find(m=>m.id===u.prefer)??h.find(m=>gS[m.id])??f;if(p.id===t.lastMan)continue;t.perPlayer.set(d,(t.perPlayer.get(d)??0)+1),t.lastMan=p.id;let x=xS[p.id];return{kind:u.kind,stage:u.stage,side:u.side,man:p,line:x?.[u.kind]??x?.any??`${p.name}!`,sub:u.sub??_S[u.kind]}}return null}var Dt=new URLSearchParams(location.search),Fi=Dt.get("auto")==="1",Be={scale:Dt.get("fast")==="1"?.25:1,now:0,skip:!1,slow:1,fast:1},of=new Set;function Ie(i,e){return new Promise(t=>{e(0),of.add({t:0,ms:Math.max(1,i*Be.slow),fn:e,done:t})})}var He=i=>Ie(i,()=>{}),af=new Set,pi=i=>(af.add(i),()=>af.delete(i));function lf(i){let e=i/Be.scale*Be.fast;Be.now+=i/1e3;for(let t of[...of]){t.t+=Be.skip?1e9:e;let n=Math.min(1,t.t/t.ms);t.fn(n),n>=1&&(of.delete(t),t.done())}for(let t of af)t(i/1e3,Be.now)}var Qe={io:i=>i*i*(3-2*i),out:i=>1-(1-i)**3,in:i=>i*i*i,back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2},Xt=(i,e,t)=>i+(e-i)*t,bS=new ua,rf=new Map;function mi(i,e=!0,t=!1){return rf.has(i)||rf.set(i,bS.loadAsync(i).then(n=>(n.colorSpace=e?mn:fi,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Or),n)).catch(()=>null)),rf.get(i)}function _t(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new Jo(n);return s.colorSpace=mn,s.anisotropy=4,s}var gi=["#3f8fe0","#d8483c","#4aa453","#e0a52c"],cn=["나","컴퓨터 1","컴퓨터 2","컴퓨터 3"],Lu={일반:"#e4e1d8",매직:"#56b063",레어:"#4a97ea",유니크:"#a465e0",전설:"#f0b93a"};var cf={},Is=(i,e)=>cf[i]??(cf[i]=e()),ag=()=>Is("slash",()=>_t(256,256,i=>{let e=i.createRadialGradient(100,150,60,100,150,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.35)"),e.addColorStop(.9,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.beginPath(),i.arc(100,150,128,-1.75,.75),i.arc(128,128,78,.6,-1.6,!0),i.fill()})),MS=()=>Is("burst",()=>_t(256,256,i=>{i.translate(128,128);let e=i.createRadialGradient(0,0,4,0,0,124);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,214,120,.95)"),e.addColorStop(.65,"rgba(238,92,60,.6)"),e.addColorStop(1,"rgba(180,30,40,0)"),i.fillStyle=e,i.beginPath();for(let t=0;t<28;t++){let n=t%2?40+t*7%16:96+t*37%30,s=t/28*Math.PI*2;i.lineTo(Math.cos(s)*n,Math.sin(s)*n)}i.fill()})),SS=()=>Is("puff",()=>_t(128,128,i=>{for(let[e,t,n]of[[64,64,46],[40,74,30],[88,72,32],[62,40,30]]){let s=i.createRadialGradient(e,t,2,e,t,n);s.addColorStop(0,"rgba(236,230,220,.9)"),s.addColorStop(1,"rgba(180,172,166,0)"),i.fillStyle=s,i.fillRect(0,0,128,128)}})),Iu=()=>Is("line",()=>_t(256,32,i=>{let e=i.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.85,"rgba(255,250,225,1)"),e.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,16),i.lineTo(230,5),i.lineTo(256,16),i.lineTo(230,27),i.fill()})),wS=()=>Is("arrow",()=>_t(256,48,i=>{i.fillStyle="#5b3a20",i.fillRect(24,21,196,6),i.fillStyle="#dfe5ec",i.beginPath(),i.moveTo(256,24),i.lineTo(212,10),i.lineTo(220,24),i.lineTo(212,38),i.fill(),i.fillStyle="#d8392f",i.beginPath(),i.moveTo(4,6),i.lineTo(58,22),i.lineTo(58,26),i.lineTo(4,42),i.lineTo(20,24),i.fill()})),lg=()=>Is("ink",()=>_t(256,96,i=>{i.strokeStyle="rgba(16,14,22,.95)",i.lineCap="round";for(let e=0;e<26;e++)i.lineWidth=2+e%5*2,i.globalAlpha=.5+e%3*.2,i.beginPath(),i.moveTo(8+e*13%40,30+e*1.5),i.quadraticCurveTo(120,6+e*2.3,210+e*17%40,40+e*.9),i.stroke()})),ES=()=>Is("wind",()=>_t(128,256,i=>{i.strokeStyle="rgba(214,255,238,.9)",i.lineCap="round";for(let e=0;e<4;e++)i.lineWidth=12-e*2.4,i.globalAlpha=1-e*.2,i.beginPath(),i.arc(8-e*14,128,92,-1.05+e*.1,1.05-e*.1),i.stroke()}));function Un(i,e,t,n,s,r=!0,o="#fff"){let a=new We(new an(t,n),new Ht({map:e,color:o,transparent:!0,depthTest:!1,depthWrite:!1,side:zt,blending:r?ci:As}));return a.position.copy(s),a.position.z+=.3,a.renderOrder=50,i.add(a),a}var Cn=i=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()};function ug(i,e,t,n=.95){let r=new We(new an(e,e,9,1),new Ht({transparent:!0,opacity:0,depthWrite:!1,vertexColors:!0,blending:ci})),o=r.geometry.attributes.position.count,a=new Ln(new Float32Array(o*3),3);r.geometry.setAttribute("color",a),r.position.set(0,t,-.12),i.add(r);let l=0,c=!1,u=pi(d=>{l+=d,r.position.y=t+.012*e*Math.sin(l*1.3);for(let h=0;h<o;h++){let f=h%10,p=h>9?.18:0,x=Math.min(1,Math.max(0,l*2.6-(9-f)*.16-p))*(.86+.14*Math.sin(l*2.2+f*.9));a.setXYZ(h,x,x,x)}a.needsUpdate=!0,r.material.map&&(r.material.opacity=n)});return mi("assets/demo/hunmin_text.webp").then(d=>{d&&!c&&(r.material.map=d,r.material.needsUpdate=!0,l=0)}),()=>{c||(c=!0,u(),Cn(r))}}function TS(i,e,t=!1){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,(e%5+(t?1-n.getX(s):n.getX(s)))/5,(1-Math.floor(e/5)+n.getY(s))/2)}var cg=i=>Is(i?"bird1":"bird0",()=>_t(128,128,e=>{e.lineJoin="round",e.lineWidth=5,e.strokeStyle="#2b2730";let t=(n,...s)=>{e.fillStyle=n,e.beginPath(),e.moveTo(s[0],s[1]);for(let r=2;r<s.length;r+=4)e.quadraticCurveTo(s[r],s[r+1],s[r+2],s[r+3]);e.closePath(),e.stroke(),e.fill()};i?t("#dfe5ee",62,66,60,20,34,8,30,40,48,70):t("#dfe5ee",60,70,50,110,26,116,34,86,46,66),t("#ffffff",8,78,30,62,58,60,84,44,100,52,112,58,100,66,84,88,52,86,30,88,8,78),i?t("#ffffff",74,64,84,22,62,4,48,34,54,68):t("#ffffff",74,68,74,112,48,124,50,92,54,66),t("#e0a33a",105,55,114,56,118,60,110,62,105,61),e.fillStyle="#2b2730",e.beginPath(),e.arc(98,56,2.6,0,7),e.fill(),e.fillStyle="#f6efdc",e.lineWidth=3,e.strokeRect(84,74,20,11),e.fillRect(84,74,20,11),e.fillStyle="#b5342a",e.fillRect(92,74,4,11)})),Qt={async letters(i,e,t,n){let s=await mi("assets/demo/hunmin_line.webp"),r=Math.sign(t.x-e.x)||1,o=Un(i,ag(),n*1.35,n*1.35,e.clone().add(new C(r*n*.3,0,0)),!0,"#ffc94a");if(o.scale.x=r,Ie(300,p=>{o.rotation.z=r*Oa(1.1,-.9,Qe.out(p)),o.material.opacity=1-p*p}).then(()=>Cn(o)),!s)return;let a=10,l=Math.abs(t.x-e.x)*1.42,c=(e.x+t.x)/2-l/2,u=l/a*1.2,d=Un(i,lg(),l*1.12,u*2.1,new C((e.x+t.x)/2,(e.y+t.y)/2-n*.1,e.z),!1),h=Array.from({length:a},(p,x)=>{let m=Un(i,s,u,u,e);return TS(m.geometry,x),m.renderOrder=52,m.material.opacity=0,m});d.renderOrder=51,d.material.opacity=0;let f=p=>[c+l*(p+.5)/a,Oa(e.y,t.y,(p+.5)/a)+n*(.05*Math.sin((p+.5)/a*Math.PI)-.1)];Ie(260,p=>{d.material.opacity=.85*p,d.scale.x=r*(.4+.6*Qe.out(p))}),await Ie(420,p=>h.forEach((x,m)=>{let g=Qe.out(Math.min(1,Math.max(0,p*1.9-m*.09))),[b,T]=f(m);x.position.set(b,T+(1-g)*.12*n,e.z+.35),x.scale.setScalar(.6+.4*g),x.material.opacity=g})),Ie(300,p=>{d.material.opacity=.85*(1-p)}).then(()=>Cn(d)),await Ie(330,p=>h.forEach((x,m)=>{let g=r>0?a-1-m:m,b=Qe.in(Math.min(1,Math.max(0,(p-.12)*1.9-g*.07))),[T,w]=f(m);x.position.set(Oa(T,t.x,b),Oa(w,t.y,b),e.z+.35),x.scale.setScalar(1-.35*b),x.material.opacity=b>=1?0:1})),h.forEach(Cn)},async dove(i,e,t,n,s=900,r=!1){let o=Un(i,cg(!0),n*.5,n*.5,e,!1);o.scale.x=t,await Ie(s,a=>{o.material.map=cg(Math.floor(a*14)%2===0),o.position.set(e.x+t*n*(r?.14+.24*a:Qe.in(a)*1.5),e.y+n*(.1+1.15*a)+Math.sin(a*14)*.02*n,e.z+.4),o.rotation.z=t*.35*a,o.material.opacity=a>.8?(1-a)*5:1}),Cn(o)},slash(i,e,t,n,s="#fff"){let r=Un(i,ag(),n*1.5,n*1.5,e,!0,s);r.scale.x=t,Ie(260,o=>{r.rotation.z=t*Oa(.9,-.9,Qe.out(o)),r.material.opacity=1-o*o}).then(()=>Cn(r))},thrust(i,e,t,n){for(let s=0;s<3;s++){let r=e.clone();r.y+=(s-1)*.16*n;let o=Un(i,Iu(),n*1.5,n*(s===1?.24:.12),r);o.scale.x=t,Ie(240+s*40,a=>{o.position.x=e.x+t*(a-.6)*n*.7,o.material.opacity=1-a}).then(()=>Cn(o))}},burst(i,e,t){let n=Un(i,MS(),t,t,e);n.rotation.z=Math.random()*3,Ie(420,s=>{n.scale.setScalar(.4+Qe.out(s)*1.1),n.material.opacity=1-s*s}).then(()=>Cn(n));for(let s=0;s<9;s++){let r=s/9*6.28+Math.random(),o=Un(i,Iu(),t*.4,t*.05,e);o.rotation.z=r,Ie(380,a=>{let l=Qe.out(a)*t*.85;o.position.x=e.x+Math.cos(r)*l,o.position.y=e.y+Math.sin(r)*l,o.material.opacity=1-a}).then(()=>Cn(o))}},smoke(i,e,t){for(let n=0;n<5;n++){let s=Un(i,SS(),t*.6,t*.6,e,!1),r=n*1.3;Ie(620+n*60,o=>{s.position.x=e.x+Math.cos(r)*o*t*.4,s.position.y=e.y+o*t*(.2+n*.05),s.scale.setScalar(.5+o),s.material.opacity=.85*(1-o)}).then(()=>Cn(s))}},async arrow(i,e,t){let n=Un(i,wS(),.95,.18,e,!1),s=Un(i,Iu(),1.2,.1,e),r=t.clone().sub(e),o=r.length();await Ie(110+o*38,a=>{let l=Math.sin(a*Math.PI)*o*.06;n.position.set(e.x+r.x*a,e.y+r.y*a+l,e.z+.3),n.rotation.z=Math.atan2(r.y+Math.cos(a*Math.PI)*o*.19,r.x),s.position.copy(n.position),s.position.x-=Math.sign(r.x)*.6,s.rotation.z=n.rotation.z}),Cn(n),Cn(s)},async ball(i,e,t){let n=new We(new Qs(.13,14,10),new Tn({color:"#2a2628",roughness:.4,metalness:.6,emissive:"#7a2408"}));i.add(n),await Ie(260,s=>{n.position.lerpVectors(e,t,s),n.position.y+=Math.sin(s*Math.PI)*.35,n.position.z+=.3}),n.removeFromParent()},async wind(i,e,t,n){let s=[0,1,2].map(()=>Un(i,ES(),n*.5,n,e)),r=Math.sign(t.x-e.x)||1;await Ie(330,o=>s.forEach((a,l)=>{let c=Math.max(0,Math.min(1,o*1.3-l*.15));a.position.lerpVectors(e,t,c),a.position.z+=.3,a.scale.set(r*(.6+c*.7),.6+c*.7,1),a.material.opacity=Math.sin(c*Math.PI)**.5})),s.forEach(Cn)},async ink(i,e,t,n){let s=Un(i,lg(),1,1,e,!1),r=Un(i,Iu(),1,1,e,!0,"#ffd98a"),o=t.clone().sub(e);await Ie(300,a=>{let l=Qe.out(a);for(let[c,u]of[[s,.62],[r,.1]])c.scale.set(o.x*l||.01,n*u,1),c.position.set(e.x+o.x*l*.5,e.y+o.y*l*.5,e.z+.3)}),Ie(300,a=>{s.material.opacity=1-a,r.material.opacity=1-a}).then(()=>{Cn(s),Cn(r)})}},Oa=(i,e,t)=>i+(e-i)*t;var hg={C01:{foot:377,chin:140,eye:107,head:24,top:7,scale:.9481,walk:{foot:310,eye:105.5}},C03:{foot:376.6,chin:165,eye:137.5,head:54,top:6.5,scale:1.0706,walk:{foot:308,eye:126.5}},C05:{foot:376.9,chin:171,eye:145,head:61,top:7.1,scale:1.104,walk:{foot:316,eye:134.5}},C07:{foot:376.6,chin:170,eye:135,head:63,top:7.4,scale:1.0595,walk:{foot:308,eye:125.7}},C08:{foot:377,chin:138,eye:104,head:23,top:7,scale:.9377,walk:{foot:308,eye:99}},C09:{foot:377,chin:138,eye:105.5,head:9,top:7,scale:.9429,walk:{foot:313,eye:106}},C10:{foot:378,chin:145,eye:112,head:54,top:6,scale:.9624,walk:{foot:312,eye:107.6}},C11:{foot:377,chin:135,eye:101,head:9,top:7,scale:.9275,walk:{foot:312,eye:99.8}},C13:{foot:377,chin:148,eye:117.5,head:9,top:7,scale:.9865,walk:{foot:307,eye:107}},C14:{foot:376.6,chin:162,eye:132,head:29,top:5.5,scale:1.0465,walk:{foot:313,eye:125}},C15:{foot:378,chin:145,eye:113.5,head:17,top:6,scale:.9679,walk:{foot:313,eye:112}},C17:{foot:377,chin:140,eye:108,head:9,top:7,scale:.9517,walk:{foot:311,eye:107}},C18:{foot:376.6,chin:166,eye:138,head:60,top:6.5,scale:1.0729,walk:{foot:314,eye:126.4}},C19:{foot:376.6,chin:168,eye:139,head:58,top:6.5,scale:1.0774,walk:{foot:314,eye:130.6}},C20:{foot:377.3,chin:155,eye:127.5,head:61,top:6.7,scale:1.0249,walk:{foot:308,eye:115}},C21:{foot:377.4,chin:200,eye:166,head:92,top:21.5,scale:1.2111,walk:{foot:317,eye:155.5}},C22:{foot:378,chin:140,eye:106.5,head:23,top:6,scale:.9429,walk:{foot:315,eye:105.5}},C23:{foot:378,chin:139,eye:104,head:12,top:6,scale:.9343,walk:{foot:313,eye:109}},C25:{foot:377.3,chin:165,eye:131,head:34,top:6.7,scale:1.0395,walk:{foot:314,eye:123.6}},C26:{foot:378,chin:145,eye:111.5,head:41,top:6,scale:.9606,walk:{foot:313,eye:108.3}},C29:{foot:377,chin:145,eye:110,head:34,top:7,scale:.9109,walk:{foot:307,eye:102}},C30:{foot:376.6,chin:168,eye:138,head:57,top:7.4,scale:1.0729,walk:{foot:307,eye:122.3}},C31:{foot:377,chin:132,eye:100,head:35,top:7,scale:.9242,walk:{foot:313,eye:101.4}}};var dg=hg,uf=i=>dg[i]?.scale??1,RS=Math.max(...Object.values(dg).map(i=>i.scale)),hf=i=>+(uf(i)/RS).toFixed(3),yi=i=>`<img class="sdi" src="assets/demo/sd/${i}.webp" alt="" style="--k:${hf(i)}">`;var df="doh.save.v1",pg=()=>({v:1,started:!1,name:"길손",hero:"",parties:[[],[],[]],cur:0,map:0,snd:{bgm:.7,sfx:.9,off:!1},tempo:"full",help:!1}),fg=(i,e)=>typeof i=="number"&&i>=0&&i<=1?i:e;function CS(){let i=pg();try{let e=JSON.parse(localStorage.getItem(df)??"null");if(!e||e.v!==1)return i;let t=Array.isArray(e.parties)?e.parties:[];return{v:1,started:e.started===!0,name:typeof e.name=="string"&&e.name.trim()?e.name.slice(0,8):i.name,hero:typeof e.hero=="string"?e.hero:"",parties:[0,1,2].map(n=>Array.isArray(t[n])?t[n].filter(s=>typeof s=="string").slice(0,3):[]),cur:[0,1,2].includes(e.cur)?e.cur:0,map:Number.isInteger(e.map)&&e.map>=0?e.map:0,snd:{bgm:fg(e.snd?.bgm,i.snd.bgm),sfx:fg(e.snd?.sfx,i.snd.sfx),off:e.snd?.off===!0},tempo:e.tempo==="fast"?"fast":"full",help:e.help===!0,m:e.m}}catch{return i}}var Ge=CS(),Ba=!0;function un(){try{localStorage.setItem(df,JSON.stringify(Ge)),Ba=!0}catch{Ba=!1}}function mg(){for(let i of Object.keys(Ge))delete Ge[i];Object.assign(Ge,pg());try{localStorage.removeItem(df)}catch{Ba=!1}}var gg=[{file:"village1",theme:"shop",sec:162.1},{file:"village2",theme:"shop",sec:203.8},{file:"cards1",theme:"cards",sec:175.9},{file:"cards2",theme:"cards",sec:160.2},{file:"victory1",theme:"victory",sec:14.9,loop:11.4276,once:!0},{file:"victory2",theme:"victory",sec:13.8,loop:10.2848,once:!0},{file:"battle1_hwimori",theme:"battle",sec:46.5,loop:43.0336,strong:"battle1_hwimori_strong"},{file:"battle2_jajinmori",theme:"battle",sec:61.4,loop:57.8715,strong:"battle2_jajinmori_strong"},{file:"samul_byeoldalgeori",theme:"board",sec:101.2,loop:97.28},{file:"solemn1_daepiri",theme:"board",sec:101.8,loop:98.3118,strong:"solemn1_daepiri_strong"},{file:"lyric_gayageum_gutgeori",theme:"home",sec:87.8,loop:84.3227},{file:"lyric_gayageum_gutgeori_strong",theme:"home",sec:86.7,loop:84.3227,hot:!0},{file:"victory1_strong",theme:"victory",sec:15.1,loop:11.4276,once:!0,hot:!0},{file:"victory2_strong",theme:"victory",sec:14.2,loop:10.2848,once:!0,hot:!0},{file:"victory_samul_feast",theme:"result",sec:48.5,loop:45.0395,once:!0},{file:"victory_samul_short",theme:"victory",sec:17.4,loop:13.8912,once:!0,w:.3}];var yg={bounce:4,stop:3,grab:2,step:5,slash:2,metal:3,heavy:3,punch:3,thud:3,paper:3,cloth:3,card:3,tap:3};var mf={dice:Dt.get("dice")??"A",call:Dt.get("call")??"a",battleMusic:Dt.get("bm")??"all"},Hu=gg,IS=yg,kS=Dt.get("turbo")==="1",DS={home:["home"],shop:["shop","home"],cards:["cards","home"],draw:["draw","home"],board:["board","home"],battle:["battle"],victory:["victory","home"],result:["result","home"]},Sg={victory:"result",result:"home"},it=null,rs,Ga,Uu,ro,xi=()=>it.currentTime,Mf=()=>Ge.snd.off||document.hidden,ao=(i,e,t)=>{let n=i.gain,s=xi(),r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s),n.linearRampToValueAtTime(e,s+t)},Va=Math.PI*2,za=44100;function NS(i,e){let t=it.createBuffer(1,Math.ceil(i*za),za),n=t.getChannelData(0),s=n.length;for(let r=0;r<s;r++)n[r]=e(r/za,r)*Math.min(1,(s-r)/400);return t}var co=()=>Math.random()*2-1;function wg(i,e=.5){let t=0,n=0;return s=>{let r=2*Math.sin(Math.PI*Math.min(9e3,i(s))/za);return t+=r*n,n+=r*(co()-t-e*n),n}}var ur=i=>e=>i.reduce((t,[n,s,r])=>t+s*Math.sin(Va*n*e)*Math.exp(-e*r),0),os=(i,e,t)=>n=>t*(Math.sin(Va*(i*n+i*.9*(1-Math.exp(-n*28))/28))*Math.exp(-n*e)+.35*co()*Math.exp(-n*90)),US=(i,e,t=1)=>Math.sin(Math.PI*Math.min(1,i/e))**t,Oi=(i,e,t,n)=>{let s=wg(r=>e+(t-e)*(r/i),.7);return[i,r=>n*s(r,0)*US(r,i,1.6)]},FS=(i,e,t)=>{let n=Math.round(za/i),s=Float32Array.from({length:n},co);return[e,(r,o)=>{let a=o%n,l=s[a];return s[a]=t*.5*(s[a]+s[(a+1)%n]),l*.8}]},cr=(i,e)=>[.08,t=>e*(Math.sin(Va*i*t)*Math.exp(-t*70)+.5*co()*Math.exp(-t*160))],ku=(...i)=>(e,t)=>i.reduce((n,s)=>n+s(e,t),0),Ha=i=>{let e=[392,440,523,659,784].slice(0,i),t=e.map((r,o)=>({at:o*.075,g:ur([[r,.2,4.5],[r*2,.07,7],[r*3.01,.03,11]])})),n=os(62,5,.8),s=ur([[523,.22,1.5],[1052,.12,2.2],[1571,.07,3.2],[2210,.04,5]]);return[i>4?2.6:.8+i*.1,(r,o)=>t.reduce((a,l)=>a+(r>=l.at?l.g(r-l.at,o):0),0)+(i>4?n(r,o)+(r>.42?n(r-.42,o)+s(r-.42,o):0):0)]},xg={drum:()=>[.7,os(74,7,.75)],bigdrum:()=>[1.1,os(56,4.2,.95)],gong:()=>[2.6,ku(ur([[147,.3,1.3],[222,.2,1.7],[311,.15,2.3],[438,.1,3],[597,.06,4.2]]),i=>.06*co()*Math.exp(-i*9))],bell:()=>[.8,ur([[mf.dice==="C"?784:mf.dice==="B"?1047:988,.35,6],[1986,.15,9],[3850,.07,16]])],reel:()=>[.035,i=>.4*(Math.sin(Va*1450*i)*Math.exp(-i*190)+.5*co()*Math.exp(-i*330))],lock:()=>[.16,ku(cr(880,.6)[1],os(170,34,.35))],clack:()=>cr(620,.5),whoosh:()=>Oi(.22,700,2600,.9),sweep:()=>Oi(.34,300,1300,1.2),wind:()=>Oi(.6,500,1700,1),brush:()=>Oi(.36,2400,900,.6),twang:()=>FS(196,.45,.985),arrow:()=>Oi(.2,3200,1500,.5),boom:()=>{let i=wg(()=>240,.6),e=os(44,4.5,.9);return[1,(t,n)=>e(t,n)+.9*i(t,n)*Math.exp(-t*6)]},t1:()=>Ha(1),t2:()=>Ha(2),t3:()=>Ha(3),t4:()=>Ha(4),t5:()=>Ha(5),bounce:()=>cr(430,.5),stop:()=>cr(620,.45),grab:()=>cr(500,.3),step:()=>[.12,os(95,45,.22)],slash:()=>Oi(.24,1200,4200,.9),metal:()=>[.4,ur([[1240,.2,13],[2090,.14,17],[3310,.1,24]])],heavy:()=>[.6,ku(ur([[520,.25,9],[911,.16,12],[1630,.08,18]]),os(70,12,.5))],punch:()=>[.3,os(88,16,.8)],thud:()=>[.25,os(150,24,.6)],paper:()=>Oi(.2,2600,4200,.45),cloth:()=>Oi(.26,500,1100,.6),card:()=>Oi(.13,2400,3800,.35),coin:()=>[.5,ku(ur([[2100,.16,12],[3170,.1,15]]),i=>i>.09?.16*Math.sin(Va*2640*i)*Math.exp(-(i-.09)*11):0)],tap:()=>cr(900,.16),latch:()=>cr(340,.6),lid:()=>Oi(.4,260,620,.7)},ff=new Map,gf=new Map,_g=new Map,vg=new Map,zu=[];function ut(i,e={}){if(!it||Mf()||Be.skip)return;let t=xi()+(e.delay??0);if(t-(vg.get(i)??-1)<.028)return;vg.set(i,t);let n=gf.get(i),s,r=0;if(n?.length){let o=Math.floor(Math.random()*n.length);n.length>1&&o===_g.get(i)&&(o=(o+1)%n.length),_g.set(i,o),{b:s,at:r}=n[o]}else{if(!xg[i])return;if(!ff.has(i)){let o=NS(...xg[i]()),a=o.getChannelData(0),l=0;for(let c of a)l=Math.max(l,Math.abs(c));if(l>.6)for(let c=0;c<a.length;c++)a[c]*=.6/l;ff.set(i,o)}s=ff.get(i)}OS(s,t,(e.rate??1)*(e.flat?1:.94+Math.random()*.12),e.vol??1,r),Dt.has("sndlog")&&zu.push({n:i,at:t,p:performance.now()})}function OS(i,e,t,n,s=0){let r=it.createBufferSource(),o=it.createGain();return r.buffer=i,r.playbackRate.value=t,o.gain.value=n,r.connect(o).connect(Ga),r.start(e,s),r}async function BS(){await Promise.all(Object.entries(IS).flatMap(([i,e])=>Array.from({length:e},async(t,n)=>{try{let s=await it.decodeAudioData(await(await fetch(`assets/audio/sfx/${i}${n}.mp3`)).arrayBuffer()),r=s.getChannelData(0),o=0;for(;o<r.length&&Math.abs(r[o])<.012;)o++;gf.set(i,[...gf.get(i)??[],{b:s,at:o<r.length?o/s.sampleRate:0}])}catch{}})))}function Eg(i=150){if(!it||Mf()||Be.skip)return{up(){},end(){}};let e=it,t=e.createOscillator(),n=e.createOscillator(),s=e.createGain(),r=e.createGain(),o=e.createBiquadFilter();t.type="sawtooth",t.frequency.value=i,o.type="bandpass",o.frequency.value=620,o.Q.value=1.4,n.frequency.value=13,s.gain.value=.1,r.gain.value=.12,n.connect(s).connect(r.gain),t.connect(o).connect(r).connect(Ga),t.start(),n.start();let a=!0,l=()=>{a&&(a=!1,s.gain.value=0,r.gain.setTargetAtTime(0,e.currentTime,.05),t.stop(e.currentTime+.3),n.stop(e.currentTime+.3))};return Dt.has("sndlog")&&zu.push({n:"whir",at:xi(),p:performance.now()}),{up(){a&&(i*=1.09,t.frequency.linearRampToValueAtTime(i,e.currentTime+.15),o.frequency.linearRampToValueAtTime(Math.min(1500,620*(i/150)),e.currentTime+.15))},end:l}}var Gu=()=>it?Math.min(120,Math.max(0,(it.baseLatency+(it.outputLatency||0))*1e3-45)):0,bg={칼:[["slash",.8,1]],대도:[["sweep",1,.8]],창:[["whoosh",.6,1.15]],활:[["twang",.5,1],["arrow",.4,1]],화포:[["boom",.8,1.1]],부채:[["wind",.9,1]],붓:[["brush",1.4,1]]},Mg={칼:[["metal",.7,1],["punch",.7,1]],대도:[["heavy",1,.85],["bigdrum",.6,1]],창:[["metal",.6,1.25],["thud",.9,.9]],활:[["thud",1,1.2],["punch",.45,1.2]],화포:[["boom",1,.8],["heavy",.5,.8]],부채:[["cloth",1,.9],["punch",.5,.9]],붓:[["paper",1,1],["punch",.45,1]]},ls=i=>(bg[i]??bg.칼).forEach(([e,t,n])=>ut(e,{vol:t,rate:n})),Tg=i=>(Mg[i]??Mg.칼).forEach(([e,t,n])=>ut(e,{vol:t,rate:n}));var pf=new Map,oo=new Map,uo=new Map;function Sf(i){let e=oo.get(i);if(e)return e;let t=pf.get(i);return t||(t=fetch(`assets/audio/bgm/${i}.mp3`).then(n=>{if(!n.ok)throw new Error(i);return n.arrayBuffer()}),pf.set(i,t),t.catch(()=>pf.delete(i))),e=t.then(n=>it.decodeAudioData(n.slice(0))).then(n=>(oo.get(i)===e&&uo.set(i,n),n)),oo.set(i,e),e.catch(()=>oo.delete(i)),e}function yf(){let i=new Set([kt,tn].flatMap(e=>e?[e.song.file,e.song.strong]:[]).concat(qn?.file,qn?.strong,lo?.file,ks?.file));for(let e of[...oo.keys()])i.has(e)||(oo.delete(e),uo.delete(e))}var Fu=class{constructor(e,t,n){ae(this,"song",e);ae(this,"a",t);ae(this,"end",n);ae(this,"out",it.createGain());ae(this,"p",it.createGain());ae(this,"s",it.createGain());ae(this,"b",null);ae(this,"src",new Set);ae(this,"t0",0);ae(this,"n",0);ae(this,"timer",0);ae(this,"at",0);ae(this,"hot",!1);ae(this,"on",!1);ae(this,"want",!1);ae(this,"L");this.L=e.loop,this.out.gain.value=0,this.s.gain.value=0,this.p.connect(this.out),this.s.connect(this.out),this.out.connect(ro);let s=e.strong&&uo.get(e.strong);s&&(this.b=s)}get pos(){if(!this.on)return this.at;let e=xi()-this.t0;return e<0?this.n?e+this.L:0:e}spawn(e,t,n,s){if(s>=e.duration)return;let r=it.createBufferSource();r.buffer=e,r.connect(t),r.start(n,s),this.src.add(r),r.onended=()=>{this.src.delete(r),r.disconnect()}}pass(e,t){this.spawn(this.a,this.p,e,t),this.b&&this.spawn(this.b,this.s,e,t)}play(e=.02,t=1){if(this.on)return this;this.on=!0,this.n=0;let n=xi()+.03;return this.t0=n-this.at,this.pass(n,this.at),this.out.gain.cancelScheduledValues(0),this.out.gain.setValueAtTime(0,n),this.out.gain.linearRampToValueAtTime(t,n+e),this.timer=window.setInterval(()=>this.tick(),400),this}tick(){if(this.song.once){if(this.end&&xi()>=this.t0+this.L-.2){let e=this.end;this.end=void 0,e()}return}for(;this.t0+this.L<xi()+3;)this.t0+=this.L,this.n++,this.pass(this.t0,0)}pause(e){if(this.on){this.at=this.pos,this.on=!1,clearInterval(this.timer),ao(this.out,0,e);for(let t of this.src)try{t.stop(xi()+e+.05)}catch{}}}kill(e){this.pause(e),this.end=void 0,window.setTimeout(()=>this.out.disconnect(),e*1e3+300)}heat(e){if(this.want=e,!!this.song.strong){if(e&&!this.b){this.warm();return}e!==this.hot&&(this.hot=e,ao(this.p,e?0:1,.5),ao(this.s,e?1:0,.5))}}async warm(){let e=this.song.strong;if(!e||this.b)return;let t=await Sf(e).catch(()=>null);if(!(!t||this.b||kt!==this&&tn!==this)){if(this.b=t,this.on)for(let n of this.n?[this.t0-this.L,this.t0]:[this.t0]){let s=Math.max(n,xi()+.05);this.spawn(t,this.s,s,s-n)}this.want&&this.heat(!0)}}},Xn=[],as=-1,wf="home",xf="",hr=null,kt=null,tn=null,qn=null,lo=null,ks=null,Nu=0,Wa=!1,Ou=0,_f=new Map,HS="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",Bu=i=>DS[i].flatMap(e=>xf&&(e==="board"||e==="battle")?[`${e}:${xf}`,e]:[e]).find(e=>Hu.some(t=>t.theme===e))??null;function Ef(i){let e=Hu.filter(a=>a.theme===i),t=_f.get(i),n=e.find(a=>a.file===Dt.get("bgm"));if(n)return n;let s=e.filter(a=>a.file!==t?.file);if(s.length||(s=e),t){let a=s.filter(l=>!!l.hot!=!!t.hot);a.length&&e.some(l=>l.hot)&&(s=a)}let r=Math.random()*s.reduce((a,l)=>a+(l.w??1),0),o=s.find(a=>(r-=a.w??1)<0)??s[s.length-1];return _f.set(i,o),o}var dr=()=>Mf()||Ge.snd.bgm<=0,zS=()=>!!kt||!!ks||!!Xn[as]?.song;function vf(i){if(!it||!hr||dr())return;let e=++Nu,t=hr,n=Ef(t);if(ks=null,n.loop){ks=n,Sf(n.file).then(r=>{e===Nu&&(ks=null,!dr()&&(bf(i),kt=new Fu(n,r,n.once?()=>_i(Sg[t]??"home"):void 0).play(),t.startsWith("board")&&(Rg(Wa),Cg()),yf()))}).catch(()=>{e===Nu&&(ks=null)});return}bf(i),as=as===0?1:0;let s=Xn[as];clearTimeout(s.stop),s.song=n,s.el.src=`assets/audio/bgm/${n.file}.mp3`,s.g.gain.cancelScheduledValues(0),s.g.gain.value=0,ao(s.g,1,i),s.el.play().catch(()=>{s.song=null}),yf()}function bf(i){kt?.kill(i),kt=null;let e=Xn[as];e&&GS(e,i)}function GS(i,e){i.song&&(ao(i.g,0,e),i.song=null,clearTimeout(i.stop),i.stop=window.setTimeout(()=>i.el.pause(),e*1e3+60))}function _i(i,e){if(wf=i,e!==void 0&&(xf=e),i!=="board"&&i!=="battle"&&(Wa=!1,qn=null),!it)return;$a(!1),tn?.kill(.25),tn=null,clearTimeout(Ou);let t=Bu(i);if(t===hr&&zS()&&!Sg[i]){kt?.heat(t?.startsWith("board")?Wa:!1),kt&&!kt.on&&!dr()&&kt.play(.4);return}hr=t,t?vf(.8):(Nu++,ks=null,bf(.8))}function $a(i){it&&ao(ro,i?.32:1,i?.25:.8)}function Ag(i){(tn??kt)?.heat(i)}function Tf(i){Wa=i<=5,!(!it||!hr?.startsWith("board")||!kt)&&(i<=12&&kt.warm(),Rg(Wa))}var Rg=i=>kt?.heat(i);async function Cg(){let i=Bu("battle"),e=Bu("victory");i&&!qn&&(qn=Ef(i)),lo??(lo=Hu.find(t=>t.theme===e&&t.once&&!t.hot)??null),yf();for(let t of[qn?.file,qn?.strong,lo?.file])t&&await Sf(t).catch(()=>null)}function Pg(i){if(!it)return;clearTimeout(Ou);let e=Be.scale,t=qn&&uo.get(qn.file),n=!1;t&&qn&&(i||mf.battleMusic==="all")&&!dr()?(n=!0,kt?.pause(.25),tn=new Fu(qn,t).play(),tn.warm()):$a(!0),(n?[0]:i?[0,.22,.44,.55,.66]:[0,.3,.45]).forEach((r,o)=>window.setTimeout(()=>ut(o?"drum":"bigdrum",{vol:o?.55:.75,flat:!0}),r*1e3*e))}var Du=2.4;function Lg(i){if(!it||!tn)return;tn.kill(.25),tn=null;let e=lo&&uo.get(lo.file);if(!i||!e||dr()||Be.skip)return;let t=it.createBufferSource(),n=it.createGain(),s=xi()+.42;t.buffer=e,n.gain.setValueAtTime(.9,s),n.gain.setValueAtTime(.9,s+Du-.9),n.gain.linearRampToValueAtTime(0,s+Du),t.connect(n).connect(Uu),t.start(s),t.stop(s+Du),Ig=s+Du,Dt.has("sndlog")&&zu.push({n:"sting",at:s,p:performance.now()})}var Ig=0;function kg(){if(!it)return;tn?.kill(.25),tn=null,$a(!1);let i=kt;clearTimeout(Ou),Ou=window.setTimeout(()=>{kt===i&&i&&!tn&&!dr()&&i.play(.5)},Math.max(0,Ig-xi()-.5)*1e3),hr?.startsWith("board")&&(qn&&(qn=null),Cg())}function VS(){if(!kS){if(it){it.state!=="running"&&!document.hidden&&it.resume();return}try{it=new AudioContext,it.resume(),rs=it.createDynamicsCompressor(),rs.threshold.value=-8,rs.ratio.value=8,rs.attack.value=.002,rs.release.value=.12,rs.connect(it.destination),[Ga,Uu,ro]=[0,0,0].map(()=>it.createGain()),Ga.connect(rs),ro.connect(Uu).connect(rs),ho(),Xn=[0,1].map(()=>{let i=new Audio,e=it.createGain(),t={el:i,g:e,song:null};return i.preload="auto",i.src=HS,e.gain.value=0,it.createMediaElementSource(i).connect(e).connect(ro),i.play().catch(()=>{}),i.addEventListener("timeupdate",()=>{t.song&&t===Xn[as]&&i.duration>10&&i.duration-i.currentTime<1.6&&vf(1.5)}),i.addEventListener("ended",()=>{t.song&&t===Xn[as]&&vf(.3)}),t}),BS(),window.setTimeout(()=>_i(wf),250),Dt.has("sndlog")&&Object.assign(window,{__snd:{ac:it,out:rs,log:zu,decks:Xn,songs:Hu,pick:Ef,last:_f,near:Tf,now:()=>{let i=tn??kt;return{key:tn?Bu("battle"):hr,song:i?.song.file??Xn[as]?.song?.file??null,hot:i?.hot??!1,on:i?.on??!1,pos:i?.pos??0,held:tn&&kt?[kt.song.file,kt.pos]:null,duck:ro.gain.value,mem:[...uo.values()].reduce((e,t)=>e+t.length*t.numberOfChannels*4,0)/1e6}}}})}catch{it=null}}}function ho(){if(!it)return;Ga.gain.value=Ge.snd.off?0:Ge.snd.sfx**1.6*.85,Uu.gain.value=Ge.snd.off?0:Ge.snd.bgm**1.6*.85;let i=Xn[as];dr()?(Xn.forEach(e=>e.el.pause()),document.hidden||(tn?.kill(.05),tn=null,kt?.pause(.05))):kt?!kt.on&&!tn&&kt.play(.3):i?.song?i.el.play().catch(()=>{}):Xn.length&&!ks&&_i(wf)}function Dg(){return Ge.snd.off=!Ge.snd.off,un(),ho(),Ge.snd.off}var Af=()=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="${Ge.snd.off?"M16 9l6 6M22 9l-6 6":"M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;for(let i of["pointerdown","pointerup","click","keydown"])addEventListener(i,VS,{capture:!0,passive:!0});var WS=()=>{it&&(document.hidden?(Xn.forEach(i=>i.el.pause()),it.suspend()):it.resume().then(ho))};document.addEventListener("visibilitychange",WS);addEventListener("pagehide",()=>{Xn.forEach(i=>i.el.pause())});addEventListener("click",i=>{let e=i.target.closest?.("button,.s-card,.seat,.st");e&&ut(e.matches(".roll")?"grab":e.matches(".give")?"coin":e.matches(".s-card,.seat,.ptab button,.s-nav button,.sh-x")?"card":"tap",{vol:.8})},{capture:!0});var Rf=`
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
}`,$S=`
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
}`,XS="uniform sampler2D map; uniform vec4 cell; uniform float op; varying vec2 vUv; void main(){ float a = texture2D(map, cell.xy + vUv * cell.zw).a; if (a < 0.3) discard; gl_FragColor = vec4(0.04, 0.03, 0.06, op * (1.0 - vUv.y * 0.65)); }",qS=`#include <packing>
uniform sampler2D map; uniform vec4 cell; varying vec2 vUv; void main(){ if (texture2D(map, cell.xy + vUv * cell.zw).a < 0.4) discard; gl_FragColor = packDepthToRGBA(gl_FragCoord.z); }`,Ng=new an(1,1,10,18).translate(0,.5,0),Fg=new la(.36,.47,40).rotateX(-Math.PI/2),YS=["atk","hit","win","lose"],Ug=null,ZS=()=>Ug??(Ug=fetch("assets/demo/sd/views.json").then(i=>i.json()).catch(()=>({}))),QS=new ts(.34,28).rotateX(-Math.PI/2),Xa=class{constructor(e,t,n={}){ae(this,"man",e);ae(this,"opt",n);ae(this,"root",new It);ae(this,"body",new It);ae(this,"mesh");ae(this,"shadow");ae(this,"blob");ae(this,"ring");ae(this,"u");ae(this,"dir",1);ae(this,"v",{});ae(this,"maps",{});ae(this,"nrm",null);ae(this,"blank");ae(this,"away",!1);ae(this,"mood","base");ae(this,"shot",-1);ae(this,"off");ae(this,"size");let s=this.size=t*uf(e.id),r=new vs(new Uint8Array([128,128,255,255]),1,1);r.needsUpdate=!0;let o=new vs(new Uint8Array([0,0,0,0]),1,1);o.needsUpdate=!0,this.blank=r,this.u={rig:{value:1},cell:{value:new St(0,0,1,1)},face:{value:o},fr:{value:new St(0,0,1,1)},fk:{value:0},fi:{value:0},map:{value:o},nrm:{value:r},L:{value:new C(-.55,.62,.62)},rimC:{value:new qe("#bfe0ff")},walk:{value:0},legs:{value:0},bend:{value:0},breath:{value:0},squash:{value:1},cloth:{value:1},flash:{value:0},gray:{value:0},flip:{value:1},dim:{value:1},op:{value:.34}},this.mesh=new We(Ng,new Dn({uniforms:this.u,vertexShader:Rf,fragmentShader:$S,side:zt})),this.mesh.scale.setScalar(s),this.mesh.rotation.x=-(n.tilt??0),this.body.add(this.mesh),n.cast&&(this.mesh.castShadow=!0,this.mesh.customDepthMaterial=new Dn({uniforms:this.u,vertexShader:Rf,fragmentShader:qS,side:zt})),this.shadow=new We(Ng,new Dn({uniforms:this.u,vertexShader:Rf,fragmentShader:XS,transparent:!0,depthWrite:!1,side:zt,polygonOffset:!0,polygonOffsetFactor:-2})),this.shadow.matrixAutoUpdate=!1,this.shadow.matrix.set(s,.42*s,0,0,0,0,0,.02,0,-.3*s,s,0,0,0,0,1),this.blob=new We(QS,new Ht({color:"#000",transparent:!0,opacity:.36,depthWrite:!1})),this.blob.scale.set(s*.75,1,s*.42),this.blob.position.y=.015,n.ground!==!1&&this.root.add(this.shadow),this.root.add(this.blob,this.body),n.ring&&(this.ring=new We(Fg,new Ht({color:n.ring,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(s*.62),this.ring.position.y=.012,this.root.add(this.ring)),mi(`assets/demo/sd/${e.id}.webp`,!1).then(l=>{l&&(this.maps.front=l,this.show())}),mi(`assets/demo/sd/${e.id}_n.webp`,!1).then(l=>{l&&(this.nrm=l,this.show())}),ZS().then(l=>{let c=this.v=l[e.id]??{};c.face&&(this.u.fr.value.set(...c.face),mi(`assets/demo/sd/${e.id}_f.webp`,!1).then(u=>{u&&(this.u.face.value=u)})),c.back&&mi(`assets/demo/sd/${e.id}_b.webp`,!1).then(u=>{u&&(this.maps.back=u,this.show())}),c.sheet&&mi(`assets/demo/sd/${e.id}_s.webp`,!1).then(u=>{u&&(this.maps.sheet=u,this.show())}),this.show()});let a=Math.random()*6;this.off=pi((l,c)=>{this.u.breath.value=Math.sin(c*2.6+a),this.u.legs.value<.01&&(this.u.walk.value+=l*1.6),this.maps.sheet&&this.show();let u=this.body.position.y;this.blob.material.opacity=.36/(1+u*.9),this.u.op.value=.34/(1+u*.6)})}dispose(){this.off(),this.root.removeFromParent()}face(e){this.dir=e<0?-1:1,this.show()}heading(e,t){this.away=t<-.3*Math.hypot(e,t),Math.abs(e)>.15&&(this.dir=e<0?-1:1),this.show()}front(){this.away=!1,this.show()}feel(e){this.mood=e,this.show()}show(){let e=this.u,t=this.maps,n=this.v.sheet,s=e.legs.value>.01;if(!!t.sheet&&!!n&&(this.shot>=0||s||this.away||!t.front||this.opt.side||this.mood==="base")&&n&&t.sheet){let l=this.shot>=0?2:this.away?1:0,c=this.shot>=0?this.shot:s&&n.walk>1?1+Math.floor(e.walk.value/(Math.PI*2)*n.walk)%n.walk:0;e.map.value=t.sheet,e.cell.value.set(c/n.cols,1-(l+1)/n.rows,1/n.cols,1/n.rows),e.rig.value=n.walk>1?0:1,e.nrm.value=this.blank,e.fk.value=0;let u=this.size*(n.k??1);this.mesh.scale.set(-u*this.dir,u,u),this.mesh.position.y=this.size*(n.y??0),e.flip.value=-this.dir;return}let o=this.away&&!!t.back;e.map.value=(o?t.back:t.front)??e.map.value,e.cell.value.set(0,0,1,1),e.rig.value=1,e.nrm.value=o?this.blank:this.nrm??this.blank;let a=YS.indexOf(this.mood);e.fk.value=!o&&a>=0&&this.v.face?1:0,e.fi.value=Math.max(0,a),this.mesh.scale.set(this.size*this.dir,this.size,this.size),this.mesh.position.y=0,e.flip.value=this.dir}stride(e,t=0){this.u.legs.value=1,this.u.walk.value=(e+t)*Math.PI*2;let n=Math.abs(Math.sin((e+t)*Math.PI*2)),s=!!this.maps.sheet&&(this.v.sheet?.walk??0)>1;this.body.position.y=n*(s?.03:.1)*this.size,this.u.squash.value=s?1:.95+n*.09,this.u.bend.value=s?0:.05,this.show()}rest(){this.u.legs.value=0,this.u.squash.value=1,this.u.bend.value=0,this.body.position.set(0,0,0),this.body.rotation.set(0,0,0)}async land(){await Ie(200,e=>{this.u.squash.value=1-.2*Math.sin(e*Math.PI)*(1-e*.5)}),this.u.squash.value=1}async hurt(e=1){await Ie(380,t=>{this.u.flash.value=Math.max(0,1-t*2.4)*.95,this.body.position.x=Math.sin(t*46)*.09*(1-t)*e,this.u.bend.value=-.22*this.dir*this.dir*Math.sin(t*Math.PI)*e}),this.u.flash.value=0,this.rest()}async cheer(e=2){for(let t=0;t<e;t++)await Ie(300,n=>{let s=Math.sin(n*Math.PI);this.body.position.y=s*.22*this.size,this.u.squash.value=1+.12*s-.14*Math.max(0,n-.82)*5});this.rest()}async attack(e,t,n,s=!0){let r=this.man.motion??"칼",o=()=>{l||Tg(r),l=!0},a=()=>{o(),n()},l=!1,c=this.man.motion??"칼",u=Math.sign(t.x-this.root.position.x)||1;this.face(u);let d=t.clone();d.y+=this.size*.5;let h=this.root.position.clone();h.y+=this.size*.5;let f=this.size,p=c==="칼"||c==="대도"||c==="창",x=Math.max(0,Math.abs(t.x-this.root.position.x)-f*.62);if(await Ie(c==="대도"?240:180,m=>{let g=Qe.out(m);this.u.bend.value=-.2*g,this.u.squash.value=1-.1*g,this.body.position.x=-u*.12*f*g}),p)ls(r),await Ie(110,m=>{let g=Qe.in(m);this.body.position.x=Xt(-u*.12*f,u*x,g),this.u.bend.value=Xt(-.2,.28,g),this.u.squash.value=Xt(.9,1.06,g),this.body.rotation.z=-u*.12*g,m+Gu()/Be.scale/(110*Be.slow)>=1&&o()}),c==="창"?Qt.thrust(e,d,u,f):Qt.slash(e,d,u,f*(c==="대도"?1.45:1.1),c==="대도"?"#ffd68a":"#ffffff"),a(),await He(s?110:60),await Ie(230,m=>{let g=Qe.io(m);this.body.position.x=u*x*(1-g),this.body.position.y=Math.sin(m*Math.PI)*.12*f,this.u.bend.value=.28*(1-g),this.body.rotation.z=-u*.12*(1-g),this.u.squash.value=1});else{if(c==="활"){if(this.v.sheet?.shoot){let m=this.v.sheet.shoot;this.u.squash.value=1,this.u.bend.value=0,await Ie(420,g=>{this.shot=Math.min(m-4,Math.floor(g*(m-3))),this.show()}),Ie(420,g=>{this.shot=Math.min(m-1,m-3+Math.floor(g*3)),this.show()}).then(()=>{this.shot=-1,this.show()})}else await He(90);ls(r),this.recoil(u),await Qt.arrow(e,h,d)}else c==="화포"?(ls(r),Qt.smoke(e,h.clone().add(new C(u*f*.4,0,.1)),f),this.recoil(u,1.8),await Qt.ball(e,h,d),Qt.smoke(e,d,f*1.1)):c==="부채"?(ls(r),this.swing(u),await Qt.wind(e,h,d,f)):this.man.id==="C14"?(ls(r),this.swing(u),await Qt.letters(e,h,d,f)):(ls(r),this.swing(u),this.man.id==="C13"&&Qt.dove(e,h,u,f),await Qt.ink(e,h,d,f));a(),await He(s?160:60)}this.rest()}async recoil(e,t=1){await Ie(240,n=>{let s=Math.sin(n*Math.PI);this.body.position.x=-e*.1*t*s*this.size,this.u.bend.value=Xt(-.2,.05,n)*t})}async swing(e){await Ie(260,t=>{this.u.bend.value=Xt(-.2,.2,Qe.back(t)),this.body.position.x=e*.12*this.size*Math.sin(t*Math.PI)})}static clockNow(){return Be.now}},JS=[[0,.42],[-.62,-.26],[.62,-.26]],fo=class{constructor(e,t,n,s){ae(this,"size",t);ae(this,"root",new It);ae(this,"men");ae(this,"ring");ae(this,"turn",0);ae(this,"goal",0);ae(this,"off");this.men=e.map((r,o)=>new Xa(r,t*(o?1:1.12),{tilt:s})),this.men.forEach(r=>this.root.add(r.root)),this.ring=new We(Fg,new Ht({color:n,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(2.35),this.ring.position.y=.012,this.root.add(this.ring),this.place(),this.off=pi(r=>{let o=Math.atan2(Math.sin(this.goal-this.turn),Math.cos(this.goal-this.turn));Math.abs(o)>.002&&(this.turn+=o*Math.min(1,r*11),this.place())})}place(){let e=Math.cos(this.turn),t=Math.sin(this.turn);this.men.forEach((n,s)=>{let[r,o]=JS[s];n.root.position.set(r*e+o*t,0,(o*e-r*t)*.9)})}dispose(){this.off(),this.men.forEach(e=>e.dispose()),this.root.removeFromParent()}async step(e,t){let n=this.root.position.clone(),s=e.x-n.x,r=e.z-n.z;Math.hypot(s,r)>.05&&(this.goal=Math.atan2(s,r),this.men.forEach(o=>o.heading(s,r))),await Ie(t,o=>{this.root.position.lerpVectors(n,e,o),this.men.forEach((a,l)=>a.stride(o,l*.17))}),ut("step",{vol:.8}),this.rest()}rest(){this.men.forEach(e=>e.rest())}front(){this.goal=0,this.men.forEach(e=>e.front())}feel(e){this.men.forEach(t=>t.feel(e))}hop(e,t=0,n=0){this.men.forEach(s=>{s.body.position.y=e,s.body.rotation.z=t,s.body.rotation.y=n})}async land(){await Promise.all(this.men.map(e=>e.land()))}async cheer(e=2){await Promise.all(this.men.map((t,n)=>He(n*70).then(()=>t.cheer(e))))}};var KS={plain:["","#fff6df","#3a2413"],center:["가운데","#ffc93f","#4a2105"],shortcut:["지름길","#ffc93f","#4a2105"],treasure:["보물","#43b36b","#fff"],warp:["워프","#2aa9c4","#fff"],foe:["상대","#d43c30","#fff"],goal:["도착","#7c2fb0","#fff"]},Vu=class{constructor(e,t,n,s,r,o=1){ae(this,"faces",n);ae(this,"dice",s);ae(this,"cfg",r);ae(this,"big",o);ae(this,"group",new It);ae(this,"marks",[]);for(let a of t){let[l,c,u]=KS[a.kind],d=`${a.steps}${l?` ${l}`:""}`,h=l?92+l.length*50:96,f=_t(h,96,m=>{m.fillStyle=c,m.strokeStyle="#2a120a",m.lineWidth=7,m.beginPath(),m.roundRect(5,5,h-10,86,43),m.fill(),m.stroke(),m.fillStyle=u,m.font='700 60px "Demo Body", "Gowun Batang", serif',m.textAlign="center",m.textBaseline="middle",m.fillText(d,h/2,51)}),p=new _s(new Ki({map:f,transparent:!0,depthTest:!1,depthWrite:!1})),x=l?.98:.86;p.position.copy(e.pos(a.node)),p.position.y+=a.foe!==null?2.9:.35,p.renderOrder=8,this.group.add(p),this.marks.push({s:p,spot:a,w:x*h/96,h:x})}e.group.add(this.group),this.zone("mid")}zone(e){let t=so(this.faces,this.dice,e,this.cfg),n=so(this.faces,this.dice,"mid",this.cfg),s=(r,o)=>o.atLeast?r.slice(o.steps).reduce((a,l)=>a+l,0):r[o.steps]??0;for(let{s:r,spot:o,w:a,h:l}of this.marks){let c=s(t,o)-s(n,o),u=e==="mid"?1:c>1e-6?1.22:.86;r.material.opacity=e==="mid"||c>1e-6?1:.72,r.scale.set(a*u*this.big,l*u*this.big,1)}}dispose(){this.group.removeFromParent();for(let{s:e}of this.marks)e.material.map?.dispose(),e.material.dispose()}};var qa=new C;function ei(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;qa.copy(e),qa[n]=0,qa.normalize();let c=.5*o/(o+a),u=1-qa.angleTo(i)/l;return Math.sign(qa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Wu=class i extends In{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new C,m=.5/o;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[b+0]=ei(x,c,"z","y",r,n),f[b+1]=1-ei(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-ei(x,c,"z","y",r,n),f[b+1]=1-ei(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-ei(x,c,"x","z",r,e),f[b+1]=ei(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-ei(x,c,"x","z",r,e),f[b+1]=1-ei(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-ei(x,c,"x","y",r,e),f[b+1]=1-ei(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=ei(x,c,"x","y",r,e),f[b+1]=1-ei(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Og={"0":"M33 313Q33 390 42 450Q52 511 81 553Q110 595 162 618Q215 640 301 640Q388 640 440 618Q493 595 522 553Q550 511 559 450Q568 389 568 312Q568 236 558 175Q549 114 520 72Q492 30 440 8Q387 -15 301 -15Q215 -15 162 8Q110 30 81 72Q52 115 42 176Q33 237 33 313M239 426L239 146L281 146Q326 146 344 156Q362 165 362 199L362 479L315 479Q271 479 255 470Q239 461 239 426","1":"M566 160L454 160L454 625L296 625L66 573L66 413L244 425L244 160L66 160L66 0L566 0","2":"M75 453L49 602Q177 640 300 640Q358 640 406 634Q453 627 487 606Q521 586 540 547Q558 508 558 442Q558 393 546 358Q534 324 502 296Q470 268 413 243Q356 218 266 188L266 160L548 160L548 0L35 0L35 125Q35 153 38 176Q42 200 52 221Q61 242 78 262Q94 281 119 302Q133 314 152 325Q170 336 192 346Q213 357 236 367Q258 377 278 386Q298 395 314 402Q330 410 343 416L343 470Q320 472 300 474Q279 475 260 475Q166 475 75 453","3":"M177 385L349 405L349 470Q334 472 310 474Q286 475 252 475Q186 475 85 454L59 602Q182 640 295 640Q341 640 386 637Q432 634 468 618Q504 603 526 571Q548 539 548 481Q548 381 465 337L465 332Q564 292 564 183Q564 113 538 74Q513 34 471 14Q429 -6 376 -10Q323 -15 269 -15Q160 -15 47 11L75 176Q172 153 236 153Q303 153 349 159L349 223L177 240","4":"M524 0L524 100L589 100L589 272L524 272L524 625L170 625L16 225L16 100L324 100L324 0M324 475L324 272L225 272L314 475","5":"M42 11L70 176Q167 153 237 153Q308 153 354 159L354 209L279 217Q217 223 176 233Q135 243 110 260Q86 276 76 302Q66 327 66 365Q66 370 68 435Q71 500 76 625L531 625L516 453L279 467L279 416L338 409Q404 401 448 385Q492 369 519 344Q546 320 558 286Q569 253 569 209Q569 146 552 103Q535 60 512 37Q492 19 464 8Q436 -2 404 -8Q373 -13 341 -14Q309 -15 283 -15Q155 -15 42 11","6":"M565 200Q565 133 546 92Q526 50 491 26Q456 2 407 -6Q358 -15 300 -15Q225 -15 174 4Q123 23 92 63Q61 103 48 165Q35 227 35 312Q35 399 50 461Q65 523 101 563Q137 603 198 622Q258 640 349 640Q368 640 395 638Q422 635 450 632Q477 628 502 624Q527 619 542 614L512 461Q471 468 433 472Q395 475 358 475Q285 475 250 466L250 415L300 415Q358 415 407 406Q456 398 491 374Q526 350 546 308Q565 267 565 200M350 178L350 257L309 257Q276 257 263 250Q250 242 250 215L250 136L291 136Q324 136 337 144Q350 151 350 178","7":"M554 625L59 625L74 448L314 451L135 0L361 0L554 500","8":"M180 625Q233 640 300 640Q346 640 390 632Q433 623 468 602Q502 581 523 546Q544 512 544 459Q544 364 477 315L477 308Q515 290 540 252Q565 214 565 171Q565 -15 300 -15Q35 -15 35 171Q35 214 60 252Q85 290 123 308L123 315Q56 361 56 459Q56 525 92 567Q128 609 180 625M350 178L350 201L281 234Q268 240 261 240Q250 240 250 223L250 136L291 136Q324 136 337 144Q350 151 350 178M250 442L250 423L315 389Q322 385 330 385Q350 385 350 403L350 484L309 484Q276 484 263 476Q250 469 250 442","9":"M349 159L349 217L299 218Q219 220 168 233Q116 246 86 272Q57 298 46 336Q34 374 34 425Q34 492 54 534Q73 576 108 600Q143 623 192 632Q241 640 299 640Q374 640 425 621Q476 602 507 562Q538 522 551 460Q564 399 564 313Q564 227 550 165Q537 103 507 63Q477 23 428 4Q379 -15 307 -15Q166 -15 53 11L81 176Q178 153 239 153Q303 153 349 159M249 447L249 376L290 376Q323 376 336 384Q349 391 349 418L349 489L308 489Q275 489 262 482Q249 474 249 447",전:"M567 265L567 452L501 452L501 602L567 602L567 760L754 760L754 265M269 413Q229 373 178 352Q126 330 70 330L40 480Q91 480 126 508Q160 537 171 602L55 602L55 752L481 752L481 602L366 602Q377 537 412 508Q446 480 497 480L467 330Q411 330 360 352Q308 373 269 413M263 150L755 150L755 0L75 0L75 285L263 285",투:"M760 414L760 282L80 282L80 750L760 750L760 618L268 618L268 582L750 582L750 450L268 450L268 414M780 246L780 104L514 104L514 0L326 0L326 104L60 104L60 246",대:"M622 760L800 760L800 0L622 0L622 310L591 310L591 10L413 10L413 760L591 760L591 460L622 460M247 600L247 190L377 190L377 40L60 40L60 750L358 750L358 600",승:"M420 575Q365 529 282 504Q200 479 100 479L70 599Q142 599 198 619Q255 639 288 676Q322 712 326 759L514 759Q518 712 552 676Q585 639 642 619Q698 599 770 599L740 479Q640 479 558 504Q475 529 420 575M60 449L779 449L779 319L60 319M603 288Q672 288 716 249Q760 210 760 144Q760 78 716 39Q672 0 603 0L237 0Q168 0 124 39Q80 78 80 144Q80 210 124 249Q168 288 237 288M553 125Q561 125 566 130Q572 136 572 144Q572 152 566 158Q561 163 553 163L287 163Q279 163 274 158Q268 152 268 144Q268 136 274 130Q279 125 287 125",리:"M760 760L572 760L572 0L760 0M485 750L60 750L60 600L298 600L298 470L60 470L60 30L505 30L505 180L248 180L248 320L485 320",패:"M632 760L800 760L800 0L632 0L632 311L602 311L602 10L435 10L435 760L602 760L602 461L632 461M60 603L60 754L405 754L405 603M390 573L379 181L405 181L405 30L60 30L60 181L86 181L75 573L216 573L220 181L245 181L249 573",배:"M800 770L632 770L632 460L602 460L602 760L434 760L434 10L602 10L602 310L632 310L632 0L800 0M394 30L394 750L247 750L247 525L207 525L207 750L60 750L60 30M247 385L247 170L207 170L207 385",연:"M762 760L762 236L574 236L574 342L489 342L489 390Q441 280 285 280Q174 280 117 337Q60 394 60 505L60 535Q60 646 117 703Q174 760 285 760Q441 760 489 650L489 685L574 685L574 760M320 575Q320 610 285 610Q250 610 250 575L250 465Q250 430 285 430Q320 430 320 465M574 485L574 542L510 542L510 535L510 505L510 485M268 256L268 151L762 151L762 1L80 0L80 256","!":"M65 400L60 750L248 750L243 400L233 228L75 228M154 178Q194 178 220 152Q247 126 247 84Q247 42 220 16Q194 -10 154 -10Q114 -10 87 17Q60 44 60 84Q60 126 87 152Q114 178 154 178"};var Cf=Og,Bg=new Map,Pf=i=>[...i.matchAll(/([MLQC])([^MLQC]+)/g)].map(e=>[e[1],e[2].trim().split(" ").map(Number)]);function Hg(i,e,t,n,s){i.save(),i.translate(t,n),i.scale(s/1e3,-s/1e3);let r=ew(e);i.translate(-(r[0]+r[2])/2,-(r[1]+r[3])/2),i.beginPath();for(let[o,a]of Pf(Cf[e]))o==="M"?i.moveTo(a[0],a[1]):o==="L"?i.lineTo(a[0],a[1]):o==="Q"?i.quadraticCurveTo(a[0],a[1],a[2],a[3]):i.bezierCurveTo(a[0],a[1],a[2],a[3],a[4],a[5]);i.fill("evenodd"),i.restore()}function ew(i){let e=[1e9,1e9,-1e9,-1e9];for(let[,t]of Pf(Cf[i]))for(let n=0;n<t.length;n+=2)e[0]=Math.min(e[0],t[n]),e[2]=Math.max(e[2],t[n]),e[1]=Math.min(e[1],t[n+1]),e[3]=Math.max(e[3],t[n+1]);return e}function tw(i){let e=Ai,t=i.subPaths.map(r=>{let o=[];for(let a of r.getPoints(6))(!o.length||o[o.length-1].distanceTo(a)>.002)&&o.push(a);return o.length>1&&o[0].distanceTo(o[o.length-1])<.002&&o.pop(),o}).filter(r=>r.length>2).sort((r,o)=>Math.abs(e.area(o))-Math.abs(e.area(r))),n=(r,o)=>{let a=!1;for(let l=0,c=o.length-1;l<o.length;c=l++)o[l].y>r.y!=o[c].y>r.y&&r.x<(o[c].x-o[l].x)*(r.y-o[l].y)/(o[c].y-o[l].y)+o[l].x&&(a=!a);return a},s=[];for(let r of t){let o=s.find(a=>n(r[0],a.pts));o?(e.area(r)>0&&r.reverse(),o.s.holes.push(new ns(r))):(e.area(r)<0&&r.reverse(),s.push({pts:[...r],s:new Ys(r)}))}return s.map(r=>r.s)}function po(i){let e=Bg.get(i);if(e)return e;let t=new pa,n=1/1e3;for(let[a,l]of Pf(Cf[i])){let c=l.map(u=>u*n);a==="M"?t.moveTo(c[0],c[1]):a==="L"?t.lineTo(c[0],c[1]):a==="Q"?t.quadraticCurveTo(c[0],c[1],c[2],c[3]):t.bezierCurveTo(c[0],c[1],c[2],c[3],c[4],c[5])}let s=new aa(tw(t),{depth:.16,curveSegments:6,bevelEnabled:!0,bevelThickness:.045,bevelSize:.018,bevelSegments:3});s.computeBoundingBox();let r=s.boundingBox;s.translate(-(r.min.x+r.max.x)/2,-(r.min.y+r.max.y)/2,-.1);let o={g:s,w:r.max.x-r.min.x};return Bg.set(i,o),o}function $u(i,e,t,n=.06){let s=new It,r=[...i].map(l=>po(l).w),o=r.reduce((l,c)=>l+c,0)+n*(r.length-1),a=0;return[...i].forEach((l,c)=>{let u=new We(po(l).g,t);u.position.x=a+r[c]/2-o/2,a+=r[c]+n,u.castShadow=!0,s.add(u)}),s.scale.setScalar(e),s}var Gg=new C(0,1,0),zg={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},Lf=new Map,kf=[[3,new C(1,0,0)],[4,new C(-1,0,0)],[1,new C(0,1,0)],[6,new C(0,-1,0)],[2,new C(0,0,1)],[5,new C(0,0,-1)]];function nw(i){return Lf.has(i)||Lf.set(i,kf.map(([e])=>new Tn({roughness:.24,metalness:.02,bumpScale:2.2,bumpMap:_t(128,128,t=>{t.fillStyle="#fff",t.fillRect(0,0,128,128);for(let[n,s]of zg[e]){let r=e===1?21:14.5,o=64+n*30,a=64+s*30,l=t.createRadialGradient(o,a,r*.2,o,a,r);l.addColorStop(0,"#000"),l.addColorStop(.7,"#333"),l.addColorStop(1,"#fff"),t.fillStyle=l,t.beginPath(),t.arc(o,a,r,0,7),t.fill()}}),map:_t(128,128,t=>{t.fillStyle=i,t.fillRect(0,0,128,128);let n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fffaf0"),n.addColorStop(1,"#ecdcc0"),t.fillStyle=n,t.beginPath(),t.roundRect(7,7,114,114,20),t.fill();for(let[s,r]of zg[e]){let o=e===1?19:12.5,a=64+s*30,l=64+r*30,c=e===1||e===4,u=t.createRadialGradient(a-o*.3,l-o*.4,1,a,l,o);u.addColorStop(0,c?"#7e0f12":"#0a0a0c"),u.addColorStop(1,c?"#d0302a":"#33303a"),t.fillStyle=u,t.beginPath(),t.arc(a,l,o,0,7),t.fill()}})}))),Lf.get(i)}var iw=new Wu(1,1,1,4,.15),Xu=(()=>{let t=[0,1,2].map(d=>{let h=Math.PI/2+d*Math.PI*2/3;return[Math.cos(h)*.62,Math.sin(h)*.62]}),n=[],s=[],r=[],o=new on,a={},l=0,c=(d,h,f,p)=>{for(let m of d.length===4?[0,1,2,0,2,3]:[0,1,2])n.push(...d[m]),s.push(...h[m]),r.push(f.x,f.y,f.z);let x=d.length===4?6:3;o.addGroup(l,x,p),l+=x},u=new C(0,0,-1);for(let[d,h]of[[1,1],[-1,2]])c((d>0?t:[t[0],t[2],t[1]]).map(f=>[f[0],f[1],d*.5]),(d>0?t:[t[0],t[2],t[1]]).map(f=>[.5+d*f[0]/1.5,.44+f[1]/1.5]),new C(0,0,d),h-1),a[h]=new $t().setFromAxisAngle(new C(0,1,0),d>0?0:Math.PI);for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3],p=new C(h[0]+f[0],h[1]+f[1],0).normalize();c([[h[0],h[1],.5],[h[0],h[1],-.5],[f[0],f[1],-.5],[f[0],f[1],.5]],[[0,0],[1,0],[1,1],[0,1]],p,2+d),a[3+d]=new $t().setFromRotationMatrix(new pt().makeBasis(u,p.clone().cross(u),p)).invert()}return o.setAttribute("position",new gt(n,3)),o.setAttribute("uv",new gt(s,2)),o.setAttribute("normal",new gt(r,3)),{geo:o,face:a}})(),If=new Map;function sw(i,e){let t=`${i}${e}`;if(If.has(t))return If.get(t);let n=r=>_t(160,160,o=>{o.fillStyle=r?"#000":e?"#0f3f3a":"#26262c",o.fillRect(0,0,160,160),!r&&i>2&&(o.strokeStyle=e?"#e8b64a":"#55555c",o.lineWidth=8,o.strokeRect(5,5,150,150)),o.fillStyle=e?r?"#a87220":"#ffe08a":r?"#000":"#5a5a64",Hg(o,String(i),80,i>2?80:90,i>2?150:92)}),s=new Tn({roughness:.75,metalness:0,envMapIntensity:.3,map:n(!1),emissiveMap:n(!0),emissive:e?"#ffffff":"#000000",side:zt});return If.set(t,s),s}function Df(i=1,e=5){let t=new We(Xu.geo,[1,2,3,4,5].map(n=>sw(n,n>=i&&n<=e)));return t.castShadow=t.receiveShadow=!0,t}function Nf(i="#b98a3e"){let e=new We(iw,nw(i));return e.castShadow=e.receiveShadow=!0,e}var Uf=i=>new $t().setFromUnitVectors(kf.find(([e])=>e===i)[1],new C(0,0,1));function Vg(i,e,t,n="#b98a3e"){let s=e===5?Df():Nf(n);s.scale.setScalar(t);let r=e===5?Xu.face[i].clone().premultiply(new $t().setFromAxisAngle(new C(1,0,0),i>2?-Math.PI/6:-Math.PI/2)):new $t().setFromUnitVectors(kf.find(([o])=>o===i)[1],Gg);return{mesh:s,final:r,size:t}}async function Wg(i,e,t,n,s={}){let r=new C(Math.random()-.3,.25,Math.random()-.5).normalize(),o=(s.turns??4)*Math.PI*2,a=s.height??2.4,l=new $t().setFromAxisAngle(Gg,s.yaw??(Math.random()-.5)*.9).multiply(i.final);s.tilt&&l.premultiply(s.tilt);let c=new $t,u=[0,.42,.68,.86,1],d=1,h=Gu()/Be.scale/n;await Ie(n,f=>{let p=1-(1-f)**1.7;i.mesh.position.lerpVectors(e,t,p);let x=0;for(;x<3&&f>u[x+1];)x++;let m=Math.min(1,(f-u[x])/(u[x+1]-u[x])),g=a*[1,.38,.14,.04][x];for(i.mesh.position.y=t.y+(x===0?(e.y-t.y)*(1-m)+4*g*m*(1-m)*.6:4*g*m*(1-m));d<5&&f+h>=u[d];)(d++<4?s.onBounce:s.onStop)?.();c.setFromAxisAngle(r,o*(1-Qe.out(f))),i.mesh.quaternion.copy(c).multiply(l)})}var Ff={C21:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",C14:"사람마다 쉽게 익혀 날마다 쓰기에 편하게 하고자 할 따름이다",C10:"망설이지 마라, 이 길이 옳다",C07:"이 땅은 한 치도 내주지 않는다",C05:"물러설 곳은 없다, 나아가라!",C03:"저마다 힘써 싸워 이겨 나라의 은혜에 보답하라",C18:"성은 무너지지 않는다",C26:"만족할 줄 알거든 그만두기를 바라노라",C20:"서두르지 마라, 때가 왔다",C19:"한 사람도 물러서지 마라!",C25:"이 바닷길은 내가 지킨다",C17:"우리나라는 곧 고구려의 옛 터전을 이은 나라다",C11:"불을 당겨라!",C13:"양쪽 말을 다 들어 보았소",C09:"붓 끝에도 힘이 있습니다",C23:"쌓아 둔 것은 나누어야 빛납니다",C31:"저들은 한 달을 넘기지 못하고 굶주리고 지쳐 돌아갈 것이다",C30:"배를 앞으로! 뒤를 맡기겠소",C29:"다시 들어가면 반드시 이룰 것이다",C01:"벗과 함께라면 두렵지 않다",C08:"배운 것을 보여 드리겠습니다",C22:"적의 움직임이 보입니다",C15:"가야의 쇠는 단단하다"},Of={C21:"『난중일기』 1597년 9월 15일",C14:"『훈민정음』 어제 서문",C03:"『삼국사기』 권47 계백",C29:"『삼국사기』 권47 관창",C26:"『삼국사기』 권44 을지문덕, 우중문에게 준 시",C31:"『삼국사기』 권45 명림답부",C17:"『고려사』 서희 열전"},qu=(i,e=Ff[i]??"함께 갑시다",t=Of[i])=>t?`“${e}”<small>${t}</small>`:`${e}<small>게임 속 대사</small>`;var fr="#241512",$g="#d23a2c";function rw(i){let e=(s,r=8,o=fr,a=!1)=>{if(i.strokeStyle=o,i.lineWidth=r,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(s[0][0],s[0][1]),a&&s.length===3)i.quadraticCurveTo(s[1][0],s[1][1],s[2][0],s[2][1]);else for(let l of s.slice(1))i.lineTo(l[0],l[1]);i.stroke()},t=(s,r,o,a="#fff",l=7)=>{i.beginPath(),i.arc(s,r,o,0,7),i.fillStyle=a,i.fill(),l&&(i.strokeStyle=fr,i.lineWidth=l,i.stroke())},n=(s,r,o)=>{for(let[a,l,c]of[[0,0,1],[-.9,.25,.7],[.85,.3,.65],[-.1,-.55,.6]])t(s+a*o,r+l*o,o*c,"#fff",5);t(s,r+o*.15,o*.85,"#fff",0)};e([[8,52],[40,52]],6),e([[2,78],[30,78]],6),e([[14,104],[36,104]],6),n(40,142,17),n(74,152,10),e([[124,66],[112,88],[98,106]],8,fr,!0),e([[118,80],[142,92],[160,76]]),e([[118,80],[92,78],[76,94]]),e([[98,106],[130,116],[126,146],[142,148]]),e([[98,106],[84,130],[56,122],[50,132]]),t(134,42,26);for(let s of[-8,8])t(143+s,38,3.4,fr,0);e([[134,54],[142,57],[150,53]],4,fr,!0),e([[126,14],[132,7],[137,15]],5,fr,!0),i.save(),i.translate(80,0),i.rotate(-.42),e([[-19,2],[-38,12],[-50,5]],3.5,$g,!0),e([[19,2],[10,19],[-7,26]],3.5,$g,!0),i.beginPath(),i.ellipse(0,0,43,7,0,0,7),i.fillStyle="#2b2220",i.fill(),i.strokeStyle=fr,i.lineWidth=5,i.stroke(),i.beginPath(),i.moveTo(-13,-1),i.lineTo(-11,-27),i.lineTo(11,-27),i.lineTo(13,-1),i.closePath(),i.fill(),i.stroke(),i.restore()}var Bf=new Map;function Xg(i){return Bf.has(i)||Bf.set(i,_t(400,560,e=>{e.scale(1.6,1.6),e.fillStyle=i==="evade"?"#2f5d50":"#7c211b",e.fillRect(0,0,250,350),e.strokeStyle="#ffcf5c",e.lineWidth=7,e.strokeRect(9,9,232,332),e.fillStyle="#fbf1da",e.beginPath(),e.moveTo(22,24),e.lineTo(228,21),e.lineTo(229,222),e.lineTo(23,224),e.closePath(),e.fill(),e.save(),e.translate(40,60),e.scale(.85,.86),i==="evade"&&rw(e),e.restore(),e.textAlign="center",e.fillStyle="#fff3d2",e.font='56px "Demo Brush", "East Sea Dokdo", serif',e.fillText(i==="evade"?"삼십육계":"카드",125,280),i==="evade"&&(e.font='700 18px "Demo Body", "Gowun Batang", serif',e.fillText("전투를 한 번 피해요",125,316))})),Bf.get(i)}var Ya='<svg class="tk" viewBox="0 0 24 30" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="27" rx="3" fill="#2f5d50" stroke="#ffcf5c" stroke-width="2"/><path d="M5 12h7M4 17h6M6 22h5" stroke="#fbf1da" stroke-width="2" stroke-linecap="round"/><path d="M12 12l7 5-7 5z" fill="#fbf1da"/></svg>';function ow(i,e){return[Math.min(i.intMin+e.bias.intLo,i.intMax),i.intMax]}function Yu(i,e){let t=n=>(n.intMin+n.intMax)*10+(n.role==="지능"?1:0);return i.intRolls.map(n=>{let s=e.find(a=>a.id===n.id),[r,o]=ow(s,i);return{man:s,value:n.value,lo:r,hi:o,top:n.value>=o}}).sort((n,s)=>t(s.man)-t(n.man))}var qg=i=>i.total-i.intRolls.reduce((e,t)=>e+t.value,0),Zu=(i,e)=>qg(i)<qg(e);function Yg(i){return[...i].sort((e,t)=>t.turned-e.turned||t.points-e.points||e.player-t.player)[0]??null}var Zg=i=>`오늘의 지략: ${i.name} (${i.turned?`지능으로 뒤집은 전투 ${i.turned}번`:`지능으로 더한 점수 ${i.points}`})`;var mo=i=>i==="a"?"d":"a",Za=i=>i.terrain+i.comeback;var aw=i=>{let e=i.charCodeAt(i.length-1);return e>=44032&&e<=55203&&(e-44032)%28>0},Qg=(i,e,t)=>i+(aw(i)?e:t);function Hf(i){return i<0?{text:"이미 앞섰어요! 더 벌려라",slow:!1}:i===0?{text:"지금은 동점! 이 주사위로 앞질러요",slow:!1}:i===5?{text:"마지막 하나! 6이면 앞질러요",slow:!0}:i<5?{text:`마지막 하나! ${i+1} 이상이면 앞질러요`,slow:!0}:{text:i===6?"6이 나오면 동점! 나머지는 지혜로":`${i}점 차! 남은 건 지혜뿐`,slow:!1}}function Jg(i,e){let t=Math.min(i,e),n=Math.abs(i-e);return[...Array(n).fill(i>e?"a":"d"),...Array.from({length:t*2},(s,r)=>r%2?"d":"a")]}var lw=(i,e)=>i>=e?["a","d"]:["d","a"];function zf(i,e,t,n){let s={a:i.roll.sum+Za(i),d:e.roll.sum+Za(e)},r=[];for(let o of lw(s.a,s.d))for(let a of Yu(o==="a"?i:e,o==="a"?t:n)){let l=Math.sign(s.a-s.d);s[o]+=a.value;let c=Math.sign(s.a-s.d);r.push({...a,side:o,turn:l!==0&&c!==0&&l!==c,...s})}return r}var Kg=(i,e)=>!i&&e>5;var jg=Dt.get("battle")==="C"?"C":"A",ti=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},Pn=(i,e,t)=>new C(i,e,t),ey=1.6,Gf=matchMedia("(prefers-reduced-motion: reduce)").matches,wt={a:-1,d:1},Vf=i=>[Pn(wt[i]*.9,.22,.5),Pn(wt[i]*1.98,.22,.1),Pn(wt[i]*1.98,1.45,-.95)],ty=[1,.84,.84],cw=2.34,Qa={x:0,y:4.5,z:13.6,tx:0,ty:1.95,tz:0},Bi=(i,e=.5,t=0,n={})=>new Tn({color:i,roughness:e,metalness:t,envMapIntensity:t>.5?1.25:.55,...n}),Qu=class{constructor(){ae(this,"scene",new ys);ae(this,"cam",new sn(32,1,.1,60));ae(this,"active",!1);ae(this,"times",[]);ae(this,"eye",{...Qa});ae(this,"look0",0);ae(this,"shake",0);ae(this,"clk",0);ae(this,"rush",!1);ae(this,"strikes",0);ae(this,"key");ae(this,"glow");ae(this,"R",null);ae(this,"set",null);ae(this,"M");ae(this,"junk",[]);ae(this,"spinning",new Set);ae(this,"offs",[]);ae(this,"T",null);ae(this,"slow",{t:0,n:0});ae(this,"bad",null)}resize(e){this.cam.aspect=e,this.cam.fov=e<.8?32*Math.min(1.5,.8/e):42,this.cam.updateProjectionMatrix()}init(e,t=!0){if(this.set)return;this.R=e;let n=this.scene;if(n.background=new qe("#1a0c10"),n.fog=new $o("#1a0c10",13,24),t){let a=new ys,l=(u,d,h,f,p,x)=>{let m=new We(new Qs(x,16,12),new Ht({color:new qe(u).multiplyScalar(d)}));m.position.set(h,f,p),a.add(m)};a.background=new qe("#2a1512"),l("#fff1d0",9,3,7,5,2.2),l("#ff9a55",5,-8,3,2,2),l("#7fb0ff",4,8,2,-1,1.8),l("#ffffff",3,0,-1,9,1.5);let c=new jr(e);n.environment=c.fromScene(a,.03).texture,c.dispose()}let s=this.key=new js("#ffe9c8",4.4);s.position.set(-3.5,9,7),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:24}),s.shadow.bias=-8e-4,s.shadow.normalBias=.02,s.shadow.radius=4,this.glow=new Ks("#ff6a3a",26,16),this.glow.position.set(0,2.5,-3.5),n.add(s,new Js("#ffdcb4","#3a1518",1.3),this.glow),this.M={gold:Bi("#ffb52e",.26,.9),goldS:Bi("#8a4a10",.4,.9),ivo:Bi("#fff2dd",.35,.1),ivoS:Bi("#8c5a4a",.5,.3),red:Bi("#e8382e",.35,.25),redS:Bi("#5c0f0c",.5,.3)};{let a=new ji(new kn(.98,1.02,.5,6),Bi("#4b1d19",.92,0,{envMapIntensity:.2}),240),l=new rn,c=0;for(let u=-7;u<5;u++)for(let d=-10;d<10;d++)l.position.set(d*1.74+(u&1)*.87,-.3-(Math.abs(d)>2||u<-2?Math.random()*.16:0),u*1.5-.5),l.updateMatrix(),a.setMatrixAt(c,l.matrix),a.setColorAt(c++,new qe("#fff").multiplyScalar(.7+Math.random()*.3));a.receiveShadow=!0,n.add(a)}let r=a=>{let l=new It;l.position.x=wt[a]*1.3;let c=Bi("#b32a22",.4,.15),u=Bi("#8a1f1a",.45,.15),d=new We(new kn(1.2,1.3,.26,48),c),h=new We(new Ms(1.2,.045,12,64),this.M.gold),f=new We(new kn(.6,.7,1.36,32),u),p=new We(new Ms(.6,.03,10,48),this.M.gold);d.position.y=.1,h.rotation.x=p.rotation.x=Math.PI/2,h.position.y=.23,f.position.set(wt[a]*.72,.75,-.98),p.position.set(wt[a]*.72,1.43,-.98);for(let g of[d,h,f])g.receiveShadow=g.castShadow=!0;l.add(d,h,f,p),n.add(l);let x=new It;x.position.set(wt[a]*1.13,.22,2.75),x.scale.setScalar(.88),x.rotation.x=-.72;let m=new We(new In(2.14,1.36,.12),new ln({color:"#3b1512",envMapIntensity:0}));m.position.z=-.1,m.receiveShadow=m.castShadow=!0,x.add(m);for(let[g,b,T,w]of[[2.24,.07,0,.7],[2.24,.07,0,-.7],[.07,1.46,-1.09,0],[.07,1.46,1.09,0]]){let E=new We(new In(g,b,.2),this.M.gold);E.position.set(T,w,-.04),E.castShadow=!0,x.add(E)}return n.add(x),{tray:x,disc:c,step:u}};this.set={a:r("a"),d:r("d")};let o=$u("대",.46,[this.M.red,this.M.redS]);o.position.set(0,4.42,-.4),n.add(o),t&&(this.update(),this.render())}render(){let e=this.R;if(!e)return;let t=e.toneMapping,n=e.toneMappingExposure,s=e.shadowMap.autoUpdate;e.toneMapping=ma,e.toneMappingExposure=1.05,e.shadowMap.autoUpdate=!0,e.clear(),e.render(this.scene,this.cam),e.toneMapping=t,e.toneMappingExposure=n,e.shadowMap.autoUpdate=s}update(e=.016){e<.09&&(this.slow.t+=e,++this.slow.n>=45&&(this.slow.t/this.slow.n>1/32&&this.key.shadow.mapSize.x>256&&(this.key.shadow.mapSize.multiplyScalar(.5),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.slow={t:0,n:0})),this.clk+=e;for(let s of this.spinning)s.rotateX(e*17*Be.fast*s.vx),s.rotateY(e*12*Be.fast*s.vy);this.shake=Math.max(0,this.shake-e/.38);let t=Gf?0:this.shake**2*.28,n=Gf?Qa:this.eye;if(this.cam.position.set(n.x+(Gf?0:Math.sin(this.clk*.5)*.12)+(Math.random()-.5)*t,n.y+(Math.random()-.5)*t,n.z),this.cam.lookAt(n.tx,n.ty,n.tz),this.cam.updateMatrixWorld(),this.glow.intensity=24+Math.sin(this.clk*9)*2.2+Math.sin(this.clk*5.3)*2.2,this.T)for(let s of[this.T.a,this.T.d]){let[r,o]=this.px(Pn(wt[s.s]*1.27,5.12,-.5));s.who.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%)`}}px(e){let t=e.clone().project(this.cam);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}look(e,t){let n={...this.eye},s=++this.look0;Ie(t,r=>{if(s===this.look0)for(let o in e){let a=o;this.eye[a]=n[a]+(e[a]-n[a])*Qe.io(r)}})}add(e,t=this.scene){return t.add(e),this.junk.push(e),e}flash(e,t,n,s="#fff",r=1.8){let o=this.add(new _s(new Ki({map:ny(),color:s,blending:ci,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})));o.position.copy(e),Ie(n,a=>{o.scale.setScalar(t+Qe.out(a)*r),o.material.opacity=1-a*a,a>=1&&o.removeFromParent()})}paint(e,t=!1){let n=String(Math.min(99,Math.max(0,Math.round(e.score)))).padStart(2,"0");if(e.dig.forEach((s,r)=>{let o=n[r];if(s.v===o)return;if(s.v=o,t){s.m.geometry=po(o).g;return}let a=!1;Ie(260,l=>{s.m.rotation.x=-Math.PI*2*Qe.out(l),l>.35&&!a&&(a=!0,s.m.geometry=po(s.v).g)})}),this.T)for(let s of[this.T.a,this.T.d]){let r=s.score>this.T[mo(s.s)].score;s.dig.forEach(o=>{o.m.material=r?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS]}),s.who.classList.toggle("lead",r)}e.num.userData.label=n}plus(e,t,n=!1){e.score+=t,this.paint(e),Be.skip||ut(n?"lock":"reel",{vol:n?.9:.6}),Ie(n?460:260,s=>{let r=Math.sin(s*Math.PI);e.num.scale.setScalar(1+r*(n?.42:.2)),e.num.position.z=-.5+r*(n?1:.4)})}bone(e,t,n,s,r){let o=Object.assign(e,{home:t,s:n,face:s,spin:0,vx:1,vy:1});return o.position.copy(t),o.scale.setScalar(n),this.add(o,r)}spin(e){e.vx=.8+Math.random()*.5,e.vy=.7+Math.random()*.5,this.spinning.add(e),Ie(200,t=>{e.position.z=e.home.z+.42*Qe.out(t)})}land(e,t,n,s){this.spinning.delete(e);let r=e.quaternion.clone(),o=e.face(t),a=e.position.z,l=e.home.z;if(Be.skip||ut("stop",{rate:1+s*.06,flat:!0}),Ie(300,c=>{e.quaternion.copy(r).slerp(o,Qe.out(Math.min(1,c*1.7)));let u=c<.45?1-(c/.45)**2:c<.8?.28*Math.sin((c-.45)/.35*Math.PI):0;e.position.z=l+(a-l)*u}),n){let c=Pn(0,0,0);e.getWorldPosition(c),this.flash(c,.4,420,"#ffcf5c",1)}}at(e,t){return e.acts[e.slot.indexOf(t)]}brandish(e){let t=this.at(e,0),n=t.root.position.clone(),s=-wt[e.s],r=t.man.motion??"칼",o=t.size,a=!1;t.face(s),Ie(700,l=>{let c=l<.32?-.22*Qe.out(l/.32):l<.5?-.22+.9*Qe.out((l-.32)/.18):.68*(1-Qe.io((l-.5)/.5));if(t.stride(l*2),t.root.position.x=n.x+s*c,t.body.rotation.z=-s*c*.2,l>=1&&t.rest(),l>.4&&!a){if(a=!0,Be.skip)return;let u=Pn(n.x+s*.5,n.y+o*.5,1),d=Pn(n.x+s*1.5,n.y+o*.5,1);ls(r==="활"?"칼":r),r==="창"?Qt.thrust(this.scene,d,s,o*.8):r==="부채"?Qt.wind(this.scene,u,d,o*.7):r==="붓"?Qt.ink(this.scene,u,d,o*.7):r==="화포"?Qt.smoke(this.scene,u,o*.7):Qt.slash(this.scene,u,s,o*.9,r==="대도"?"#ffd68a":"#ffeebb")}})}turn(e,t,n){let s=Vf(e.s);Be.skip||ut("metal",{vol:.35,rate:.8}),e.acts.forEach((r,o)=>{let a=(o-t+e.acts.length)%e.acts.length,l=r.root.position.clone(),c=s[a],u=r.root.scale.x,d=ty[a],h=l.clone().add(c).multiplyScalar(.5);e.slot[o]=a,a===0?(h.x-=wt[e.s]*.25,h.z+=.55):h.x+=wt[e.s]*.35,Ie(n,f=>{let p=Qe.io(f),x=1-p;r.root.position.set(x*x*l.x+2*x*p*h.x+p*p*c.x,x*x*l.y+2*x*p*h.y+p*p*c.y+Math.sin(f*Math.PI)*.18,x*x*l.z+2*x*p*h.z+p*p*c.z),r.root.scale.setScalar(Xt(u,d,p)),f<1?r.stride(f):r.rest()})})}async play(e,t,n){let s=e.result.rolls,r=s[s.length-1],o=n.full??!Kg(e.attacker===0||e.defender===0,e.left),a=Be.now,l=e.result.attackerWins?"a":"d",c=mo(l),u=0,d=0;this.active=!0,this.rush=!1,Be.fast=1,Be.slow=(e.chain>1?1/ey:1)*(n.quick?1/ey:1),Object.assign(this.eye,Qa),this.look0++,this.slow={t:0,n:0},Pg(!!n.cut||n.close);let h=ti("battle solid","",document.body),f=ti(`b-title${e.chain>1?" chain":""}`,e.chain>1?"연전!":"전투",h),p=e.chain>1?`${e.chain}번째 전투`:e.cause==="showdown"?"중앙 결전":e.cause==="warp"?"워프 도착 전투":"";p&&ti("b-cause",p,h);let x=ti("b-say","",h),m=(N,I="")=>{x.className=`b-say ${I}`,x.innerHTML=N,x.offsetWidth,x.classList.add("in")};x.setAttribute("aria-live","polite");let g=0,b=()=>{Be.fast=Math.min(4,Be.fast*2),T.textContent=`▶▶ ${Be.fast}배`,T.classList.add("on")},T=ti("b-ff","",h);h.addEventListener("pointerdown",()=>{clearTimeout(g),g=window.setTimeout(()=>{g=0,this.rush=Be.skip=!0,w?.end(),T.textContent="▶▶ 끝까지"},450)}),h.addEventListener("pointerup",()=>{g&&(clearTimeout(g),g=0,b())}),h.addEventListener("pointercancel",()=>clearTimeout(g)),h.addEventListener("contextmenu",N=>N.preventDefault());let w=null,E=N=>(w?.end(),w=Eg(N)),S=N=>{let I=N==="a"?e.attacker:e.defender,H=r[N],j=t[I].find(te=>te.id===H.lead)??t[I][0],re=zf(r.a,r.d,t[e.attacker],t[e.defender]).filter(te=>te.side===N).map(te=>te.man),Ae=[j,...re,...t[I].filter(te=>te!==j&&!re.includes(te))],z=Vf(N),oe=Fa[j.faction??""]??Fa.청룡,xe=Ae.map((te,se)=>{let pe=new Xa(te,cw,{ground:!1,side:!0,cast:!0});return pe.face(-wt[N]),pe.root.position.copy(z[se]),pe.root.position.x+=wt[N]*2.6,pe.root.scale.setScalar(ty[se]),this.scene.add(pe.root),pe}),Ee=this.set?.[N];Ee?.disc.color.set(oe.band),Ee?.step.color.set(oe.band).multiplyScalar(.7),j.id==="C14"&&this.offs.push(ug(xe[0].root,2.9,1.3,.4));let fe=this.add(new It);fe.position.set(wt[N]*1.27,4.35,-.5),fe.rotation.set(-.1,-wt[N]*.2,0);let ke=[-1,1].map(te=>{let se=new We(po("0").g,[this.M.ivo,this.M.ivoS]);return se.scale.setScalar(1.36),se.position.x=te*.42,se.castShadow=!0,fe.add(se),{m:se,v:"0"}}),ne=ti("b-name",`<i>${cn[I]} · ${N==="a"?"공격":"방어"}</i><b style="--pc:${gi[I]}">${j.name}</b>`,h),ie=ti("b-plates");ne.prepend(ie);let me=Ee?.tray??new It,he=H.roll.dice.length,q=H.roll.dice.map((te,se)=>{let pe=he>4?3:he>3?2:3,ge=Math.floor(se/pe),Je=Math.min(pe,he-ge*pe),Fe=Math.ceil(he/pe);return this.bone(Nf(oe.band==="#dfe3e8"?"#8a94a3":oe.band),Pn((se-ge*pe-(Je-1)/2)*.62,(Fe>1?.32:0)-ge*.62,.22),.5,Uf,me)});return q.forEach(te=>te.quaternion.copy(Uf(1))),{s:N,pl:I,r:H,men:Ae,acts:xe,slot:Ae.map((te,se)=>se),dice:q,tray:me,num:fe,dig:ke,who:ne,adds:ie,score:0}},y=S("a"),v=S("d"),P=this.T={a:y,d:v},R=[y,v];R.forEach(N=>this.paint(N,!0));let F=async N=>{if(n.cut?.stage!==N||this.rush)return;let I=Be.now;await hw(n.cut),Be.skip=this.rush,u+=Be.now-I},O=(N,I,H)=>ti(`b-plate stuck${H?" luck":""}`,I,N.adds,"span"),D=N=>{for(let I of N.r.bias.partners)O(N,`짝 ${I}`,!0);N.r.terrain&&O(N,`${N.s==="a"?"지형":N.r.terrain>1?"성문 수비":"지키는 자리"} +${N.r.terrain}`,!1),N.r.comeback&&O(N,`설욕 +${N.r.comeback}`,!1),Za(N.r)&&this.plus(N,Za(N.r))},B=async N=>{if(n.hand!==N||this.rush)return;let I=ti("b-roll","굴리기!",h,"button"),H=!1,j=Be.now;await new Promise(re=>{let Ae=()=>{H||(H=!0,I.remove(),re())};for(let oe of["pointerdown","pointerup"])I.addEventListener(oe,xe=>xe.stopPropagation());I.addEventListener("pointerdown",()=>{ut("grab"),Ae()}),I.addEventListener("click",Ae);let z=1500*Be.fast/Be.slow;Ie(z,oe=>I.style.setProperty("--k",String(1-oe))).then(Ae)}),u+=Be.now-j},$=async N=>{let I=mo(N.s),H=wt[N.s];this.look({x:H*.35,tx:H*.12,ty:1.9,z:12.7,y:4.7},650),await B(N.s),this.brandish(N),await He(380),N.dice.forEach(re=>this.spin(re));let j=E();await He(430);for(let[re,Ae]of N.dice.entries()){let z=N.r.roll.dice[re],oe=re===N.dice.length-1,xe=oe;if(oe){if(N.s==="d"){let Ee=Hf(P[I].score-N.score);xe=Ee.slow,m(Ee.text,Ee.slow?"hot":"")}else m("마지막 하나!");j.up(),xe&&this.look({z:12.1,x:H*.4,tx:H*.26,ty:1.8,y:4.7},420),await He(xe?600:220)}this.land(Ae,z,z===6,re),j.up(),await He(100),this.plus(N,z,oe),oe&&(j.end(),this.shake=.6,ut("metal",{vol:.6}),this.look({x:H*.3,tx:H*.12,ty:1.95,z:13.1,y:4.6},380)),await He(oe?340:230)}},Z=async()=>{this.look({z:13},400),await B(n.hand??"a"),this.brandish(y),this.brandish(v),await He(380),R.forEach(j=>j.dice.forEach(re=>this.spin(re)));let N=E(),I=Jg(y.dice.length,v.dice.length),H={a:0,d:0};await He(420);for(let[j,re]of I.entries()){let Ae=P[re],z=H[re]++,oe=Ae.r.roll.dice[z],xe=j===I.length-1;if(xe){let Ee=Hf(y.score-v.score);m(Ee.text,Ee.slow?"hot":""),N.up(),Ee.slow&&this.look({z:12.2,x:wt[re]*.35,tx:wt[re]*.24},380),await He(Ee.slow?480:160)}this.land(Ae.dice[z],oe,oe===6,z),N.up(),await He(80),this.plus(Ae,oe,xe),await He(xe?300:130)}N.end(),this.shake=.6},W=async(N,I)=>{let H=P[N.side],j=wt[H.s],re=H.men.indexOf(N.man),Ae=H.acts[re];m(`<b>${N.man.name}</b>, 지혜 ${N.lo===N.hi?N.lo:`${N.lo}~${N.hi}`}`),this.turn(H,re,270),await He(250),Ie(420,he=>{Ae.body.position.x=-j*(he<.35?-.16*Qe.out(he/.35):-.16+.42*Qe.out(Math.min(1,(he-.35)/.25)))*(he>.75?(1-he)*4:1),Ae.body.rotation.z=j*Math.sin(he*Math.PI)*.12,Ae.body.position.y=Math.sin(he*Math.PI)*.22});let z=this.bone(Df(N.lo,N.hi),Pn(0,-.22,.34),.84,he=>Xu.face[he],H.tray);H.dice.push(z),H.tray.updateWorldMatrix(!0,!1);let oe=H.tray.worldToLocal(Pn(Ae.root.position.x-j*.35,Ae.root.position.y+1.25,Ae.root.position.z+.4)),xe=Pn(0,-.22,.8);z.position.copy(oe),z.scale.setScalar(.01),await He(70),Be.skip||ut("whoosh",{vol:.4}),z.vx=1,z.vy=.7,this.spinning.add(z);let Ee=E(190);await Ie(310,he=>{z.scale.setScalar(Math.max(.01,.84*Math.min(1,he*2.2))),z.position.lerpVectors(oe,xe,Qe.out(he)),z.position.z+=Math.sin(he*Math.PI)*.5}),Ee.up(),await He(100),this.land(z,N.value,N.top,I),Ee.end(),await He(150),m(`<b>${N.man.name}</b>의 지혜 +${N.value}`),this.flash(Ae.root.position.clone().setY(1.6),1,520,"#7fffe0",2.4);let fe=this.add($u(String(N.value),.85,[this.M.gold,this.M.goldS])),ke=Pn(0,0,0);z.getWorldPosition(ke),Be.skip||ut("coin",{vol:.6,rate:1+I*.15,flat:!0}),await Ie(240,he=>{fe.position.lerpVectors(ke,H.num.position,Qe.io(he)),fe.position.z+=Math.sin(he*Math.PI)*1.2,fe.rotation.y=he*Math.PI*2}),fe.visible=!1,this.plus(H,N.value,!0),N.turn&&(m(`<b>${N.man.name}</b>의 지략으로 역전!`,"turn"),this.shake=1,ut("bigdrum",{vol:.8,flat:!0}),await He(520));let ne=z.position.clone(),ie=z.scale.x,me=Pn(j*(I?-.62:.62),-.38,.2);Ie(260,he=>{z.position.lerpVectors(ne,me,Qe.io(he)),z.scale.setScalar(Xt(ie,.4,Qe.io(he)))}),await He(70)};try{if(e.chain===1&&o&&m(p?`<b>${p}</b>`:""),await Ie(o?400:300,I=>R.forEach(H=>H.acts.forEach((j,re)=>{j.root.position.x=Vf(H.s)[re].x+wt[H.s]*2.6*(1-Qe.out(I)),I<1?j.stride(I*1.5,re*.2):j.rest()}))),await F("start"),o){this.shake=.4;let I=Ee=>Ee.dice.length,H=y.men[0].name,j=v.men[0].name,re=s.length>1?"비겨서 다시! ":"";jg==="A"?(m(`${re}<b>${H}</b>의 공격! 주사위 ${I(y)}개`),D(y),await He(280),await $(y),this.look(Qa,420),m(`${uw(y.score)} 막아라! <b>${j}</b>, 주사위 ${I(v)}개`),D(v),await He(320),await $(v),await He(160)):(m(`${re}<b>${H}</b> 대 <b>${j}</b>!`),D(y),D(v),await He(420),await Z(),await He(160)),await F("dice"),Ag(!0);let Ae=zf(r.a,r.d,y.men,v.men),z=null,oe=0,xe=Be.slow;jg==="C"&&(Be.slow*=.66);for(let Ee of Ae){let fe=P[Ee.side];if(Ee.side!==z){z&&this.turn(P[z],0,340),z=Ee.side,oe=0,this.look({x:wt[z]*.28,tx:wt[z]*.1,ty:1.85,z:12.6,y:4.7},420);let ke=[...fe.dice];Ie(300,ne=>ke.forEach((ie,me)=>{let he=Qe.io(ne);ie.position.set(Xt(ie.home.x,(me-(ke.length-1)/2)*.4,he),Xt(ie.home.y,.44,he),ie.home.z),ie.scale.setScalar(ie.s*(1-.36*he))}))}await W(Ee,oe++)}z&&(this.turn(P[z],0,340),await He(240)),Be.slow=xe}else{R.forEach(H=>{D(H),H.dice.forEach(j=>this.spin(j))}),m(`${cn[y.pl]} : ${cn[v.pl]}`);let I=E();await He(420),R.forEach(H=>{H.dice.forEach((j,re)=>this.land(j,H.r.roll.dice[re],!1,re)),H.score=0,this.plus(H,H.r.total,!0)}),I.end(),this.shake=.5,await He(520)}R.forEach(I=>{Math.round(I.r.total)!==I.score&&(I.score=Math.round(I.r.total),this.paint(I))}),await F("result"),await this.finish(P,l,e,n,h,m,o),d=Be.now,n.loot!==void 0?await this.prize(P,l,n.loot,o,h,m):await He(o?500:250),await Ie(170,I=>{h.style.opacity=String(1-I)})}finally{clearTimeout(g),w?.end(),kg(),this.offs.splice(0).forEach(N=>N()),Be.skip=!1,Be.slow=1,Be.fast=1,h.remove(),this.active=!1,this.T=null,this.spinning.clear(),R.forEach(N=>N.acts.forEach(I=>I.dispose())),this.junk.splice(0).forEach(N=>N.removeFromParent()),this.shake=0,this.times.push({sec:Be.now-a-u,win:d-a-u,kind:o?e.chain>1?"chain":"full":"brief",cut:!!n.cut})}}async finish(e,t,n,s,r,o,a){let l=e[t],c=e[mo(t)],u=this.at(l,0),d=u.root.position.clone(),h=-wt[t],f=this.at(c,0).root.position.clone(),p=n.result.diff,x=a?this.strikes=(this.strikes+1+Math.floor(Math.random()*2))%3:0;o(""),this.look({...Qa,z:13,ty:2},420),await He(a?300:60);let m=l.acts.filter(E=>E!==u),g=m.map(E=>E.root.position.clone());x===1&&Ie(760,E=>{u.root.position.y=d.y+Math.sin(Math.min(1,E*1.15)*Math.PI)*1.3}),x===2&&Ie(620,E=>m.forEach((S,y)=>{let v=Math.sin(Math.min(1,E*1.1)*Math.PI);S.root.position.set(g[y].x+h*1.5*v,Xt(g[y].y,.22,v),g[y].z+(y?.9:.5)*v),E<1?S.stride(E*2,y*.3):S.rest()}));let b=()=>{},T=new Promise(E=>{b=E}),w=u.attack(this.scene,f,()=>{let E=Pn(wt[c.s]*1.05,1.5,1);this.shake=1.25,this.flash(E,1.5,520,"#fff",5.5),Qt.burst(this.scene,E,p>=7?3.4:2.6),Be.skip||ut("heavy",{vol:1}),Lg(l.pl===0),ut(l.pl===0||c.pl!==0?"bigdrum":"gong",{vol:.9,delay:.16,flat:!0});for(let S=0;S<14;S++){let y=this.add(new _s(new Ki({map:ny(),color:"#ffb347",blending:ci,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}))),v=Math.random()*6.3,P=1+Math.random()*2.4;Ie(560,R=>{y.position.set(E.x+Math.cos(v)*P*R*1.4,E.y+Math.sin(v)*P*R*1.2-R*R*1.4,1),y.scale.setScalar(.34*(1-R)+.01)})}for(let[S,y]of[["승리",l],["패배",c]]){let v=y===l,P=this.add($u(S,1,v?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS])),R=v?.85:.7;P.position.set(wt[y.s]*1.2,v?3.3:1.7,v?.7:1.2),P.rotation.y=-wt[y.s]*.25,Ie(300,F=>P.scale.setScalar(R*(.1+.9*Qe.back(F)))),v||(this.bad=P)}b()},!1);await T,c.acts.forEach(E=>{let S=E.root.position.clone();E.u.flash.value=.9,Ie(720,y=>{E.u.flash.value=Math.max(0,.9-y*3),E.root.position.set(S.x+wt[c.s]*y*3.6,S.y+Math.sin(y*Math.PI*.8)*1.5,S.z),E.body.rotation.z=-wt[c.s]*y*2.2,E.u.gray.value=y*.6,y>=1&&(E.root.visible=!1)})}),w.then(()=>Ie(200,E=>{u.root.position.y=Xt(u.root.position.y,d.y,E)})),await He(a?420:260),ti("b-push",t==="d"?`막아 냈다! <b>한 칸 전진</b><small>${p}점 차이 = ${s.push}</small>`:`${p}점 차이 = <b>${s.push}</b>`,r),Promise.all(l.acts.map((E,S)=>He(S*70).then(()=>E.cheer(2)))),await He(a?600:620)}async prize(e,t,n,s,r,o){let a=wt[mo(t)];if(!n){s&&(o("이번에는 전리품이 없어요","low"),await He(500));return}let l=n==="evade"?"삼십육계":"카드";if(!s){ti("b-get",`${Ya}<b>${cn[e[t].pl]}</b> ${l} +1`,r),await He(350);return}let c=this.M.gold,u=this.add(new We(new In(1.42,1.99,.07),[c,c,c,c,new Tn({map:Xg(n),roughness:.6,envMapIntensity:.35}),Bi("#3a1512",.5,.2)]));u.castShadow=!0,Be.skip||ut("coin",{rate:.8,flat:!0}),o(`전리품! <b>${Qg(l,"을","를")}</b> 얻었어요`,"low"),this.flash(Pn(a*1.2,2.25,1.7),1,700,"#ffe9a8",5),await Ie(620,d=>{let h=Qe.out(d);u.position.set(a*1.2,1.2+1.05*h,1+.9*h),u.rotation.y=(1-h)*Math.PI*5,u.scale.setScalar(.2+.8*h),this.bad&&(this.bad.visible=h<.35)}),await Ie(850,d=>{u.rotation.y=Math.sin(d*5)*.22})}},uw=i=>`${i}점을`,ny=(()=>{let i=null;return()=>i??(i=_t(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffe9a8"),t.addColorStop(.55,"#ff7a3a55"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,128,128)}))})();async function hw(i){if(Be.skip)return;ut("gong",{vol:.8,flat:!0});let e=Be.slow;Be.slow=1;let t=Fa[i.man.faction??""]??Fa.청룡,n=i.man.id==="C21"&&i.kind==="comeback"?"1597년 장계 『이충무공전서』":Of[i.man.id],s=i.man.id==="C21"?i.line:Ff[i.man.id]??i.line,r=ti("cut",`<div class="cut-band"></div><div class="cut-art" style="background-image:url(assets/demo/full/${i.man.id}.webp)"></div><div class="cut-txt"><i>${i.sub}</i><b>${i.man.name}</b><p>${qu(i.man.id,s,n)}</p></div>`,document.body);r.style.setProperty("--band",t.band),r.style.setProperty("--edge",t.edge),r.style.setProperty("--ink",t.ink),r.addEventListener("pointerdown",()=>{Be.skip=!0}),await Ie(260,o=>r.style.setProperty("--k",String(Qe.out(o)))),await He(1250),await Ie(180,o=>{r.style.opacity=String(1-o)}),r.remove(),Be.skip=!1,Be.slow=e}var $f={ga:{id:"ga",name:"수묵 담채",bg:"#e6dcc4",sun:"#fff3dc",sunI:1.9,amb:"#e8e4da",ambI:1.7,side:"#8d8371",road:"#d8cdb4",sky:["#cfc3a6","#bfae8a"]},na:{id:"na",name:"동화풍 채색",bg:"#a9d3e4",sun:"#fff0cf",sunI:2.3,amb:"#dcecff",ambI:1.5,side:"#8a7a64",road:"#e2cfa6",sky:["#6fb1d6","#5e8f63"]},da:{id:"da",name:"어두운 판타지",bg:"#121324",sun:"#ffd9a0",sunI:2,amb:"#7d88c0",ambI:1.5,side:"#3e3a46",road:"#8d8494",sky:["#06070f","#1c1a2c"]}},iy=[["현무","#2f4a78"],["주작","#c23a2c"],["백호","#e9e6dc"],["청룡","#1f7a68"]],dw={card:"#4fae62",treasure:"#e2b13a",event:"#a45bd0",warp:"#39c2dc",center:"#e88b2e",start_goal:"#c8402f"},Wf=new Set(["명량","한산도","살수","청해진"]),Hi=.36,sy={gate:[2.9,2.9],altar:[3.3,3.3],portal:[2.3,2.3],pine:[2.3,2.3],house:[2.6,2.6],mountain:[6,6],chest:[1.05,1.05]};function fw(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var pw=i=>_t(128,384,e=>{let t=e.createLinearGradient(20,0,110,0);t.addColorStop(0,"#b9854e"),t.addColorStop(.45,"#a06a3a"),t.addColorStop(1,"#5a3519"),e.fillStyle=t,e.beginPath(),e.roundRect(24,40,80,344,12),e.fill(),e.strokeStyle="rgba(60,32,14,.5)",e.lineWidth=2;for(let n=0;n<7;n++)e.beginPath(),e.moveTo(32+n*11,210),e.bezierCurveTo(28+n*12,270,36+n*10,320,32+n*11,384),e.stroke();e.fillStyle=i?"#2b1c14":"#241711",e.beginPath(),i?e.ellipse(64,40,48,26,0,0,7):(e.moveTo(14,58),e.lineTo(24,14),e.lineTo(104,14),e.lineTo(114,58),e.closePath()),e.fill(),i||e.fillRect(6,48,116,12);for(let n of[44,84])e.fillStyle="#f6ecd6",e.beginPath(),e.ellipse(n,96,17,15,0,0,7),e.fill(),e.strokeStyle="#2a1509",e.lineWidth=4,e.stroke(),e.fillStyle="#17100c",e.beginPath(),e.arc(n,97,7,0,7),e.fill(),e.beginPath(),e.lineWidth=8,e.moveTo(n-18,n<64?70:78),e.lineTo(n+18,n<64?78:70),e.stroke();e.fillStyle="#8a5228",e.beginPath(),e.moveTo(64,96),e.lineTo(84,138),e.quadraticCurveTo(64,152,44,138),e.fill(),e.strokeStyle="#3b1f0d",e.lineWidth=3,e.stroke(),e.fillStyle="#7c1712",e.beginPath(),e.roundRect(34,156,60,26,12),e.fill(),e.fillStyle="#f6ecd6";for(let n=0;n<5;n++)e.fillRect(39+n*10.5,158,8,9);if(!i){e.strokeStyle="#1c130e",e.lineWidth=3;for(let n=0;n<6;n++)e.beginPath(),e.moveTo(48+n*6,184),e.lineTo(50+n*5.5,206),e.stroke()}e.fillStyle="#f0e2c0",e.fillRect(46,214,36,150),e.fillStyle="#1a120d",e.font="bold 27px serif",e.textAlign="center",[...i?"지하여장군":"천하대장군"].forEach((n,s)=>e.fillText(n,64,241+s*28))}),Ju=class{constructor(e,t,n,s=7){ae(this,"map",e);ae(this,"board",t);ae(this,"th",n);ae(this,"group",new It);ae(this,"R");ae(this,"offs",[]);ae(this,"art",(e,t=!0,n=!1)=>mi(`assets/board/${this.th.id}/${e}.webp`,t,n));ae(this,"lamps",[]);ae(this,"dots",[]);ae(this,"leg",0);ae(this,"offLamp",()=>{});let r=9;for(let o of e.cells)for(let a of[...o.next,...o.shortcut!=null?[o.shortcut]:[]]){let l=t.cells.get(a);r=Math.min(r,Math.hypot(l.x-o.x,l.y-o.y))}this.R=2.02/r,this.build(s)}pos(e){let t=this.board.cells.get(e);return new C(t.x*this.R,Hi,t.y*this.R)}dispose(){this.glow([]),this.trail([]),this.offs.forEach(e=>e()),this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}stand(e,t,n,s,r=!1){let o=new It,a=new an(t,n).translate(0,n/2,0),l=new We(a,new Ht({map:e,alphaTest:.45,side:zt,color:this.th.id==="da"?"#c9c6d8":"#ffffff"}));l.rotation.x=-.42,r&&(l.scale.x=-1);let c=new We(a,new Ht({map:e,alphaTest:.3,transparent:!0,opacity:.3,color:"#000",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:zt}));return c.matrixAutoUpdate=!1,c.matrix.set(r?-1:1,.45,0,0,0,0,0,.03,0,-.34,1,0,0,0,0,1),o.add(c,l),o.position.copy(s),this.group.add(o),o}async build(e){let{group:t,map:n,th:s,R:r}=this,o=fw(e+n.cells.length),a=r*3.5,l=new js(s.sun,s.sunI);l.position.set(-r*.9,r*1.7,r*.35),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-r*1.4,right:r*1.4,top:r*1.4,bottom:-r*1.4,near:1,far:r*5}),l.shadow.bias=-8e-4,l.shadow.normalBias=.04,t.add(l,new Js(s.amb,"#6b5a48",s.ambI));let c=new ln({color:"#888",transparent:!0,alphaMap:_t(256,256,ne=>{let ie=ne.createImageData(256,256);for(let me=0;me<256;me++)for(let he=0;he<256;he++){let q=Math.abs(he/127.5-1),te=Math.abs(me/127.5-1),se=(q**5+te**5)**.2+Math.sin(he*.11)*.018+Math.sin(me*.13+1)*.018,pe=255*Math.min(1,Math.max(0,(.97-se)/.24));ie.data.set([pe,pe,pe,255],(me*256+he)*4)}ne.putImageData(ie,0,0)})}),u=new We(new an(a,a).rotateX(-Math.PI/2),c);u.receiveShadow=!0,u.position.y=-.02,u.renderOrder=-5,t.add(u),this.art(`g_${n.id.replace(/_v2$/,"")}`).then(async ne=>{c.map=ne??await this.art("g_basic"),c.color.set("#fff"),c.needsUpdate=!0});let[d,h,f]=await Promise.all([this.art("stone"),this.art("road",!0,!0),this.art("dirt",!0,!0)]),p=new Set,x=[];for(let ne of n.cells)for(let ie of[...ne.next,...ne.shortcut!=null?[ne.shortcut]:[]]){let me=[ne.id,ie].sort((q,te)=>q-te).join();if(p.has(me))continue;p.add(me);let he=this.board.cells.get(ie);x.push({a:this.pos(ne.id),b:this.pos(ie),outer:ne.ring==="outer"&&he.ring==="outer",sea:Wf.has(ne.name)||Wf.has(he.name)})}let m=new In(1,.2,1),g=new ln({color:s.side}),b=(ne,ie,me)=>{if(!ne.length)return;let he=new ji(m,[g,g,me,g,g,g],ne.length),q=new pt;ne.forEach((te,se)=>{let pe=te.b.clone().sub(te.a),ge=pe.length();q.compose(te.a.clone().add(te.b).multiplyScalar(.5).setY(.08),new $t().setFromAxisAngle(new C(0,1,0),Math.atan2(pe.x,pe.z)),new C(ie,1,ge)),he.setMatrixAt(se,q)}),he.receiveShadow=!0,he.castShadow=!0,t.add(he)},T=_t(128,256,ne=>{for(let ie=0;ie<8;ie++)ne.fillStyle=["#a9763f","#95642f","#b2814b"][ie%3],ne.fillRect(0,ie*32,128,30),ne.fillStyle="rgba(40,20,8,.7)",ne.fillRect(0,ie*32+30,128,2),ne.fillStyle="#3a2413",ne.fillRect(10,ie*32+13,5,5),ne.fillRect(112,ie*32+13,5,5)}),w=new ln({map:h,color:h?"#fff":s.road}),E=new ln({map:f,color:f?"#fff":s.road});b(x.filter(ne=>ne.sea),.95,new ln({map:T})),b(x.filter(ne=>ne.outer&&!ne.sea),.95,w),b(x.filter(ne=>!ne.outer&&!ne.sea),.72,E);let S=ne=>ne.type==="center"?1.75:ne.type==="start_goal"?1.35:ne.type==="fortress"?1.2:1,y=new kn(.78,.84,Hi,36),v=new ln({map:d,color:d?"#fff":"#bbb"}),P=new ji(y,[g,v,g],n.cells.length),R=new pt,F=new Ms(.79,.055,8,40).rotateX(-Math.PI/2),O=new ji(F,new Tn({roughness:.4,metalness:.35}),n.cells.length);n.cells.forEach((ne,ie)=>{let me=this.pos(ne.id),he=S(ne),q=new $t().setFromAxisAngle(new C(0,1,0),o()*6);R.compose(me.clone().setY(Hi/2),q,new C(he,1,he)),P.setMatrixAt(ie,R),R.compose(me.clone().setY(Hi-.01),q,new C(he,1,he)),O.setMatrixAt(ie,R);let te=iy.find(([se])=>ne.name.startsWith(se));O.setColorAt(ie,new qe(te?te[1]:dw[ne.type]??"#8c8069"))}),P.castShadow=P.receiveShadow=!0,O.castShadow=!0,t.add(P,O);let[D,B,$,Z,W,N,I,H]=await Promise.all(["gate","altar","portal","chest","whirl","pine","house","mountain"].map(ne=>this.art(ne))),j=(ne,ie,me,he=1,q=!1)=>{ne&&this.stand(ne,sy[ie][0]*he,sy[ie][1]*he,me,q)},re=(ne,ie)=>_t(128,128,me=>{me.fillStyle=ie,me.beginPath(),me.arc(64,64,50,0,7),me.fill(),me.strokeStyle="rgba(255,240,200,.9)",me.lineWidth=5,me.stroke(),me.fillStyle="#fff6df",me.font="bold 62px serif",me.textAlign="center",me.textBaseline="middle",me.fillText(ne,64,68)}),Ae=(ne,ie,me,he=Hi+.012)=>{let q=new We(new ts(me,40).rotateX(-Math.PI/2),new ln({map:ne,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));return q.position.copy(ie).setY(he),q.receiveShadow=!0,t.add(q),q},z=re("패","#2f7d45"),oe=(ne,ie)=>ne.clone().setY(0).normalize().multiplyScalar(ie);for(let ne of n.cells){let ie=this.pos(ne.id),me=ie.clone().setY(0),he=oe(ie,1.75);if(ne.type==="fortress")j(D,"gate",me.clone().add(new C(-Math.sign(Math.round(ie.x))*.15,0,-1))),this.flag(me.clone().add(new C(Math.sign(ie.x||1)*1.15,0,-.35)),iy.find(([q])=>ne.name.startsWith(q))?.[1]??"#c23a2c",2.7);else if(ne.type==="center"){j(B,"altar",me.clone().add(new C(0,Hi,-.75)),.72);let q=new Ks("#ff9a3c",14,9);q.position.set(ie.x,2.4,ie.z-.4),t.add(q),this.offs.push(pi((te,se)=>{q.intensity=14+Math.sin(se*13)*2.5+Math.sin(se*7.3)*2}))}else if(ne.type==="warp")j($,"portal",me.clone().add(new C(0,Hi-.05,-.5)),.86);else if(ne.type==="start_goal"){for(let q of[-1,1])this.stand(pw(q>0),.92,2.75,me.clone().add(new C(q*1.28,0,-.75)));Ae(re("출","#a83226"),ie,.72)}else if(ne.type==="treasure")j(Z,"chest",me.clone().add(new C(0,Hi,-.12)),.95);else if(ne.type==="card")Ae(z,ie,.52);else if(ne.type==="event")if(Wf.has(ne.name)&&W){let q=Ae(W,ie,1.75,.022);this.offs.push(pi(te=>{q.rotation.y+=te*.9}))}else this.flag(me.clone().add(new C(-.75,0,-.75)),"#b3332a",2.3),this.flag(me.clone().add(new C(.6,0,-.95)),"#28518f",2),this.spears(me.clone().add(new C(.05,0,-1)));ne.name&&this.label(ne.name,ie,ne.type==="center"?1.6:ne.type==="start_goal"?1.25:.95)}let xe=[];for(let ne of x)for(let ie=0;ie<=4;ie++)xe.push(ne.a.clone().lerp(ne.b,ie/4));let Ee=(ne,ie,me)=>xe.every(he=>Math.hypot(he.x-ne,(he.z-ie)*(he.z<ie?.42:1))>me),fe=[],ke=(ne,ie,me,he,q)=>{for(let te=0,se=0;te<ne&&se<500;se++){let pe=(o()-.5)*r*2.75,ge=(o()-.5)*r*2.75;!Ee(pe,ge,he)||fe.some(([Je,Fe])=>Math.hypot(Je-pe,Fe-ge)<he*.8)||(fe.push([pe,ge]),j(ie,me,new C(pe,0,ge),q[0]+o()*(q[1]-q[0]),o()<.5),te++)}};for(let ne=-2;ne<=2;ne++)j(H,"mountain",new C(ne*r*.52+o()*1.5,-.1,-r*1.24-Math.abs(ne)*.3),1+o()*.35,ne%2===0);ke(5,I,"house",2.2,[.8,1]),this.beacon(fe,Ee,o),ke(26,N,"pine",1.75,[.7,1.15])}flag(e,t,n){let s=new We(new kn(.035,.045,n,8),new ln({color:"#5a3a20"}));s.position.copy(e).setY(n/2),s.castShadow=!0;let r=new We(new qs(.07,.24,8),new Tn({color:"#e2bd62",metalness:.5,roughness:.35}));r.position.copy(e).setY(n+.1);let o=new an(.95,.62,10,3).translate(.475,0,0),a=new We(o,new ln({side:zt,map:_t(96,64,u=>{u.fillStyle=t,u.fillRect(0,0,96,64),u.strokeStyle="#e8c56a",u.lineWidth=6,u.strokeRect(3,3,90,58),u.beginPath(),u.arc(48,32,12,0,7),u.stroke()})}));a.position.copy(e).setY(n-.36),a.castShadow=!0;let l=o.attributes.position,c=Float32Array.from(l.array);this.offs.push(pi((u,d)=>{for(let h=0;h<l.count;h++)l.setZ(h,Math.sin(d*4+c[h*3]*5+e.x)*.1*c[h*3]);l.needsUpdate=!0})),this.group.add(s,r,a)}spears(e){for(let t=0;t<4;t++){let n=new It,s=new We(new kn(.025,.03,1.5,6),new ln({color:"#6b4526"})),r=new We(new qs(.055,.26,6),new Tn({color:"#cfd6de",metalness:.7,roughness:.3}));s.position.y=.7,r.position.y=1.56,s.castShadow=!0,n.add(s,r),n.position.copy(e).add(new C((t-1.5)*.2,0,t%2*.16)),n.rotation.set((t%2-.5)*.25,0,(t-1.5)*-.17),this.group.add(n)}}beacon(e,t,n){for(let s=0,r=0;s<2&&r<300;r++){let o=(n()-.5)*this.R*2.4,a=(n()-.7)*this.R*1.8;if(!t(o,a,1.9)||e.some(([h,f])=>Math.hypot(h-o,f-a)<2))continue;e.push([o,a]),s++;let l=new ln({map:_t(256,128,h=>{h.fillStyle="#6e675c",h.fillRect(0,0,256,128);for(let f=0;f<5;f++)for(let p=0;p<9;p++){let x=125+(p*37+f*53)%46;h.fillStyle=`rgb(${x},${x-6},${x-18})`,h.beginPath(),h.roundRect(p*30-f%2*15+1,f*26+1,28,24,6),h.fill()}})}),c=new We(new kn(.62,.86,1.15,20),l),u=new We(new kn(.34,.5,.62,16),l);c.position.set(o,.57,a),u.position.set(o,1.45,a),c.castShadow=u.castShadow=c.receiveShadow=!0;let d=new We(new qs(.24,.62,10),new Ht({color:"#ff9b38",transparent:!0,opacity:.92}));d.position.set(o,2.02,a),this.offs.push(pi((h,f)=>{d.scale.set(1+Math.sin(f*11)*.12,1+Math.sin(f*9+1)*.2,1)})),this.group.add(c,u,d)}}glow(e){if(this.offLamp(),this.lamps.splice(0).forEach(n=>{n.removeFromParent(),n.traverse(s=>{let r=s;r.isMesh&&(r.geometry.dispose(),r.material.map?.dispose(),r.material.dispose())})}),!e.length)return;let t=[];for(let n of e){let s=this.pos(n),r=this.board.center===n?1.75:1,o=new It,a=new Ht({transparent:!0,depthWrite:!1,blending:ci,map:_t(128,128,d=>{let h=d.createRadialGradient(64,64,20,64,64,63);h.addColorStop(0,"rgba(255,214,110,.35)"),h.addColorStop(.62,"rgba(255,205,90,.95)"),h.addColorStop(1,"rgba(255,190,60,0)"),d.fillStyle=h,d.fillRect(0,0,128,128)})}),l=new We(new an(2.5*r,2.5*r).rotateX(-Math.PI/2),a);l.position.copy(s).setY(Hi+.03),l.renderOrder=2,t.push(a);let c=_t(330,64,d=>{d.fillStyle="rgba(88,42,6,.9)",d.beginPath(),d.roundRect(3,5,324,54,26),d.fill(),d.strokeStyle="#ffd76a",d.lineWidth=4,d.stroke(),d.fillStyle="#fff1c4",d.font='700 35px "Demo Body", "Gowun Batang", serif',d.textAlign="center",d.textBaseline="middle",d.fillText("딱 멈추면 지름길",165,34)}),u=new We(new an(3.1,.6),new Ht({map:c,transparent:!0,depthTest:!1}));u.rotation.x=-.75,u.position.copy(s).add(new C(0,1,-1.15*r)),u.renderOrder=6,o.add(l,u),this.group.add(o),this.lamps.push(o)}this.offLamp=pi((n,s)=>t.forEach(r=>{r.opacity=.36+.2*Math.sin(s*2.8)}))}trail(e){if(this.dots.splice(0).forEach(({m:o},a)=>{o.removeFromParent(),a<2&&(o.geometry.dispose(),o.material.dispose())}),this.leg=0,e.length<2)return;let t=new ts(.15,18).rotateX(-Math.PI/2),n=new Ht({color:"#fff6d2",transparent:!0,opacity:.95,depthWrite:!1}),s=new ts(.21,18).rotateX(-Math.PI/2),r=new Ht({color:"#4a2208",transparent:!0,opacity:.8,depthWrite:!1});for(let o=1;o<e.length;o++){let a=this.pos(e[o-1]),l=this.pos(e[o]),c=Math.max(3,Math.round(a.distanceTo(l)/.62));for(let u=1;u<=c;u++){let d=a.clone().lerp(l,u/c),h=o===e.length-1&&u===c;for(let[f,p,x]of[[s,r,.05],[t,n,.06]]){let m=new We(f,p);m.position.copy(d).setY(Hi+x),m.scale.setScalar(h?2.4:1),m.renderOrder=4,this.group.add(m),this.dots.push({m,leg:o})}}}}passed(){this.leg++,this.dots.forEach(e=>{e.leg<=this.leg&&(e.m.visible=!1)})}label(e,t,n){let s=40+e.length*34,r=_t(s,60,a=>{a.fillStyle="rgba(30,18,12,.86)",a.beginPath(),a.roundRect(2,4,s-4,52,12),a.fill(),a.strokeStyle="#d9b35c",a.lineWidth=3,a.stroke(),a.fillStyle="#fbeecb",a.font='700 32px "Demo Body", "Gowun Batang", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,s/2,32)}),o=new We(new an(s/96,60/96),new Ht({map:r,transparent:!0,depthWrite:!1}));o.rotation.x=-.75,o.position.copy(t).add(new C(0,.3,n)),o.renderOrder=3,this.group.add(o)}};var ry=i=>[1,3,6].includes(i)?"이":"가";function oy(i,e,t,n){let s=Ru(e,i,n);return s.length?`${i.endsWith("!")?"딱! ":""}${t>1?"주사위마다 ":""}${s.join("·")}${ry(s[s.length-1])} ${i.endsWith("!")?"더":"조금 더"} 잘 나와요`:"보통으로 굴려요"}function qf(i,e,t){let n=Ru(e,i,t);return`${i.endsWith("!")?"딱! ":""}${n.join("·")}${ry(n[n.length-1])==="이"?"을":"를"} 노려요`}var Xf=i=>`${(i*100).toFixed(2)}%`;function Yf(i){let e=.5-i.mid/2,t=(n,s,r,o="")=>`<i class="${n}" style="left:${Xf(s)};width:${Xf(r-s)}">${o}</i>`;return`<div class="g-bar">${t("lo",0,e,"낮게")}${t("mi",e,1-e,"보통")}${t("hi",1-e,1,"높게")}${t("ed",0,i.edge)}${t("ed",1-i.edge,1)}<u class="g-pin"></u></div>`}function ay(i,e,t,n){return i.classList.add("ready"),new Promise(s=>{let r=-1,o=0,a=null,l="mid",c=0,u=()=>{if(cancelAnimationFrame(c),r=-1,!a)return;let p=a;a=null,e.classList.remove("aiming"),p.classList.add("out"),setTimeout(()=>p.remove(),180),n.close()},d=p=>{i.onpointerdown=i.onpointerup=i.onpointercancel=i.onclick=i.oncontextmenu=null,i.classList.remove("ready","held"),s(p)},h=()=>{if(!i.isConnected){u();return}let p=W0(performance.now()-o,t);if(c=requestAnimationFrame(h),!a){if(performance.now()-o<=t.tap)return;a=document.createElement("div"),a.className="gauge",a.innerHTML=`<b></b>${Yf(t)}`,e.append(a),e.classList.add("aiming"),l="mid",f(),n.open()}a.querySelector(".g-pin").style.left=Xf(p.at),p.zone!==l&&(l=p.zone,f(),n.zone(l),l.endsWith("!")&&ut("tap",{vol:.35}))},f=()=>{a.dataset.z=l,a.querySelector("b").textContent=n.say(l)};i.oncontextmenu=p=>p.preventDefault(),i.onpointerdown=p=>{if(!(!t||r>=0||p.button)){r=p.pointerId,o=performance.now(),l="mid",i.classList.add("held");try{i.setPointerCapture(r)}catch{}c=requestAnimationFrame(h)}},i.onpointercancel=p=>{p.pointerId===r&&(i.classList.remove("held"),u())},i.onpointerup=p=>{if(p.pointerId!==r)return;let x=a,m=x?l:"mid";if(!x){u(),d("mid");return}cancelAnimationFrame(c),i.onpointerdown=null,x.classList.add(m.endsWith("!")?"hit":"set"),m.endsWith("!")&&ut("lock",{vol:.9}),setTimeout(()=>{u(),i.isConnected&&d(m)},m.endsWith("!")?520:240)},i.onclick=()=>{r<0&&d("mid")}})}var ly={C01:{back:!0,face:[.33287,.62144,.23042,.18394],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1002,y:-.0162}},C03:{back:!0,face:[.3865,.53254,.22399,.17881],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0979,y:-.0219}},C05:{back:!0,face:[.42377,.509,.22064,.17614],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0647,y:.0052}},C07:{back:!0,sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1045,y:-.0222},face:[.38396,.53298,.2233,.17826]},C08:{back:!0,face:[.36585,.61831,.22891,.18353],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0885,y:-.0226}},C09:{back:!0,face:[.3916,.63022,.20286,.16195],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.093,y:-.0057}},C10:{back:!0,face:[.39236,.59316,.23018,.18375],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0845,y:-.0115}},C11:{back:!0,face:[.39404,.61994,.23074,.18519],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0839,y:-.0089}},C13:{back:!0,face:[.39263,.59296,.20594,.16439],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0813,y:-.0257}},C14:{back:!0,sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0843,y:-.0045},face:[.38615,.55375,.20644,.16568]},C15:{back:!0,face:[.42804,.59914,.21514,.17174],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0966,y:-.0084}},C17:{back:!0,face:[.38168,.60334,.22784,.18266],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0989,y:-.0127}},C18:{back:!0,face:[.39176,.52472,.2222,.17738],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0599,y:-6e-4}},C19:{back:!0,face:[.44251,.52639,.22325,.17917],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0797,y:-.001}},C20:{back:!0,face:[.38504,.55392,.22899,.1828],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0785,y:-.0229}},C21:{sheet:{cols:9,rows:3,walk:8,shoot:7,k:1.0907,y:.007},face:[.4131,.48665,.17194,.13799]},C22:{back:!0,face:[.40665,.60997,.2314,.18472],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.08,y:-.0012}},C23:{back:!0,face:[.3568,.61572,.23091,.18433],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1193,y:-.0089}},C25:{back:!0,face:[.42932,.55419,.18821,.15025],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0779,y:-.0027}},C26:{back:!0,face:[.37605,.59327,.23012,.1837],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0849,y:-.0081}},C29:{back:!0,face:[.38264,.59621,.22498,.1796],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0854,y:-.0259}},C30:{back:!0,face:[.38473,.51988,.22178,.17704],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0766,y:-.0245}},C31:{back:!0,face:[.42553,.61711,.2377,.18976],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0909,y:-.0056}}};var Vt=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},Ja=i=>new Promise(e=>setTimeout(e,i)),go={일반:1,매직:2,레어:3,유니크:4,전설:5},Ka=i=>`assets/demo/full/${i}.webp`,ja=i=>`assets/demo/sd/${i}.webp`,Ku=(i,e="0 0 48 48")=>`<svg viewBox="${e}" aria-hidden="true">${i}</svg>`,gw=Ku('<circle cx="24" cy="24" r="20" fill="#c9973a" stroke="#6b4413" stroke-width="2.5"/><circle cx="24" cy="24" r="15.5" fill="none" stroke="#f3d587" stroke-width="2"/><path d="M17 17h14v14H17z" fill="#3a2210" stroke="#f3d587" stroke-width="2"/><path d="M24 7.5v5M24 35.500v5M7.5 24h5M35.5 24h5" stroke="#6b4413" stroke-width="3" stroke-linecap="round"/>'),pR=Ku('<path d="M8 14 26 6l14 10-4 12 4 8-14 6-6-8-10 2z" fill="#3f8a86" stroke="#173b3a" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 17 26 12l8 7-3 8-8-3-8 2z" fill="none" stroke="#a9e0d6" stroke-width="2" stroke-linejoin="round"/>'),yw={home:'<path d="M4 21C13 19 19 13 24 7c5 6 11 12 20 14l-3 5H7z" fill="#39424e" stroke="#f0d797" stroke-width="2" stroke-linejoin="round"/><path d="M10 26h28v14H10z" fill="#efe3c8" stroke="#6b2a1c" stroke-width="2.5"/><path d="M19 29h10v11H19zM24 29v11" fill="#b98a4e" stroke="#6b2a1c" stroke-width="2"/>',draw:'<path d="M7 21h34v19H7z" fill="#231512" stroke="#e2b85e" stroke-width="2.5"/><path d="M5 12h38v9H5z" fill="#7c211b" stroke="#e2b85e" stroke-width="2.5"/><circle cx="24" cy="22" r="5" fill="#e2b85e" stroke="#4a2c0c" stroke-width="1.5"/><path d="M12 33q4-6 8 0M28 33q4-6 8 0" fill="none" stroke="#8fd8cf" stroke-width="2.2" stroke-linecap="round"/>',card:'<path d="M11 10h26v28H11z" fill="#efe3c8" stroke="#7a5a2c" stroke-width="2"/><path d="M7 7h34v6H7zM7 35h34v6H7z" fill="#8d2b24" stroke="#e2b85e" stroke-width="2"/><circle cx="24" cy="21" r="4" fill="#2c1d14"/><path d="M16 32q8-9 16 0" fill="#2c1d14"/>',shop:'<path d="M6 19h36v5H6z" fill="#6b4413" stroke="#e2b85e" stroke-width="2"/><path d="M8 8h32l3 11H5z" fill="#2f7a6b" stroke="#e2b85e" stroke-width="2"/><path d="M16 8l-2 11M24 8v11M32 8l2 11" stroke="#efe3c8" stroke-width="3"/><circle cx="24" cy="33" r="9" fill="#c9973a" stroke="#5a3a10" stroke-width="2"/><path d="M21 30h6v6h-6z" fill="#3a2210"/>',game:'<path d="M16 4h16l3 8v29H13V12z" fill="#8a5a2f" stroke="#e2b85e" stroke-width="2.2"/><path d="M13 12h22" stroke="#3a2210" stroke-width="2.5"/><circle cx="19.5" cy="19" r="4" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><circle cx="28.5" cy="19" r="4" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><circle cx="20" cy="19.5" r="1.5"/><circle cx="28" cy="19.5" r="1.5"/><path d="M24 21l-3 6h6z" fill="#c8402f"/><path d="M18 31h12v5H18z" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><path d="M22 31v5M26 31v5" stroke="#3a2210" stroke-width="1.5"/>'},Zf=i=>Ku(yw[i]),uy=Ku('<circle cx="24" cy="24" r="13" fill="none" stroke="#f0d797" stroke-width="6" stroke-dasharray="7 3.2"/><circle cx="24" cy="24" r="10" fill="#4a2a1c" stroke="#f0d797" stroke-width="3"/><circle cx="24" cy="24" r="3.5" fill="#f0d797"/>'),el=i=>`<i class="s-coins" aria-label="${i}">${gw.repeat(go[i])}</i>`;function Qf(i,e={}){return`<button class="s-card t${go[i.tier]}${e.on?" on":""}${e.off?" off":""}" data-id="${i.id}" style="--tc:${Lu[i.tier]}"><span class="s-art"><i style="background-image:url(${e.off?ja(i.id):Ka(i.id)})"></i></span><b class="s-tier">${i.tier}</b>${e.dol?`<b class="s-dol">${"◆".repeat(e.dol)}</b>`:""}${e.tag?`<b class="s-tag">${e.tag}</b>`:""}<span class="s-cap">${el(i.tier)}<b class="s-name">${e.off?"아직 못 만남":i.name}</b><small><em class="r-${i.role}">${i.role}</em>${i.nation}</small></span></button>`}var xw=["shout","hurt","smile","sad"];function Jf(i,e,t=""){let n=Vt(`doll ${t}`,`<div class="d-in" style="--k:${hf(i)}"><img src="${ja(i)}" alt=""><i class="d-face"></i></div>`,e),s=n.querySelector(".d-face"),r=ly[i]?.face;if(r){let[o,a,l,c]=r;s.style.cssText=`left:${o*100}%;top:${(1-a-c)*100}%;width:${l*100}%;height:${c*100}%`}return{el:n,face:o=>{r&&(o&&(s.style.backgroundImage=`url(assets/demo/sd/${i}_f.webp)`,s.style.backgroundPositionX=`${xw.indexOf(o)/3*100}%`),s.classList.toggle("on",!!o))}}}var cy=0;function yo(i){document.querySelector(".s-note")?.remove();let e=Vt("s-note",i,document.body),t=++cy;Ja(1900).then(()=>{t===cy&&e.remove()})}function tl(i,e,t=""){document.querySelector(".s-sheet")?.remove();let n=Vt(`s-sheet ${t}`,`<div class="sh-box" role="dialog" aria-label="${i}"><div class="sh-h"><h2>${i}</h2><button class="sh-x" aria-label="닫기">✕</button></div><div class="sh-b">${e}</div></div>`,document.body),s=()=>n.remove();return n.onclick=r=>{(r.target===n||r.target.closest(".sh-x"))&&s()},{el:n,close:s}}var hy=(i,e,t)=>{let n=i.charCodeAt(i.length-1)-44032;return n>=0&&n<11172&&n%28?e:t},ju=i=>i.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);var _w=i=>`<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="6" fill="#fffaf0" stroke="#5b3a1c" stroke-width="2"/>${{1:[[15,15]],3:[[8,8],[15,15],[22,22]],4:[[9,9],[21,9],[9,21],[21,21]],5:[[8,8],[22,8],[15,15],[8,22],[22,22]]}[i].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="2.7" fill="${i===1?"#c42a26":"#24202a"}"/>`).join("")}</svg>`,dy=(i,e,t,n,s,r)=>`<div class="hp-s ${e}"><b>${i}</b>${yi(t)}<span class="hp-d">${n.map(_w).join("")}</span><span class="hp-w">${s.map(([o,a])=>`<i>${yi(o)}+${a}</i>`).join("")}</span><strong>${r}</strong></div>`,eh=(i,e,t=7,n="#efe3c8")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="#5b3a1c" stroke-width="2"/>`,vw=`<svg class="hp-x" viewBox="0 0 300 190" aria-hidden="true"><defs><marker id="hg" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#c8402f"/></marker><marker id="hb" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#6d7f93"/></marker></defs>
<path d="M26 84H274M150 84V166" stroke="#cdb78a" stroke-width="13" stroke-linecap="round"/><path d="M168 84H262" stroke="#6d7f93" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#hb)"/><path d="M150 100V146" stroke="#c8402f" stroke-width="6" stroke-linecap="round" marker-end="url(#hg)"/>
${[26,67,108,192,233,274].map(i=>eh(i,84)).join("")}${eh(150,125)}${eh(150,84,17,"#ffc93f")}${eh(150,168,13,"#c8402f")}<g font-family="'Demo Body','Gowun Batang',serif" font-size="15" text-anchor="middle" fill="#2c1d14"><text x="150" y="56">가운데</text><text x="236" y="62" fill="#4d5f73">지나가면 곧장</text><text x="70" y="128" fill="#a3261d">딱 멈추면</text><text x="70" y="147" fill="#a3261d">꺾어서 지름길</text><text x="186" y="174">도착</text></g></svg>`,th=[["길게 눌러 굴리기",()=>`<div class="hp-g">${Yf(Au)}</div>`,"'굴리기'를 <b>길게 누르면</b> 게이지가 오갑니다. 낮게 놓으면 1·2, 높게 놓으면 5·6처럼 끝의 두 눈이 조금 더 잘 나와요. 양 끝 반짝이는 자리는 조금 더! <b>짧게</b> 누르면 보통 주사위입니다."],["전투하는 법",()=>`<div class="hp-b">${dy("공격","a","C21",[5,4,3],[["C30",2],["C11",3]],17)}<em>:</em>${dy("방어","d","C19",[4,5,1],[["C14",3],["C13",1]],14)}</div>`,"길에서 만나면 싸웁니다. 나선 사람의 <b>주사위 합</b>에 함께 있는 두 사람의 <b>지능</b>을 더해 높은 쪽이 이겨요. 진 쪽은 <b>차이만큼 뒤로</b>, 많이 지면 출발점까지 밀립니다. 불리하면 <b>삼십육계</b> 한 장으로 비켜설 수 있고, 이기면 <b>전리품</b>을 얻기도 해요."],["가운데 칸을 노려요",()=>vw,"가운데에 <b>딱 멈추면</b> 다음 차례에 도착 쪽으로 꺾어 빨리 갑니다. 지나치면 곧장 건너편으로 가요. 굴리기를 누르고 있으면 <b>몇 칸이 필요한지</b> 보입니다."]];function nh(){return document.querySelector(".help")?.remove(),Ge.help=!0,un(),new Promise(i=>{let e=Vt("help",'<div class="hp-box" role="dialog" aria-label="도움말"><div class="hp-pg"></div><div class="hp-f"><button class="hp-skip">건너뛰기</button><span class="hp-n"></span><button class="btn sm hp-next">다음</button></div></div>',document.body),t=0,n=()=>{e.remove(),i()},s=()=>{let[r,o,a]=th[t],l=t===th.length-1;e.querySelector(".hp-pg").innerHTML=`<h2>${r}</h2>${o()}<p>${a}</p>`,e.querySelector(".hp-n").innerHTML=th.map((c,u)=>`<i class="${u===t?"on":""}"></i>`).join(""),e.querySelector(".hp-next").textContent=l?"알겠어요":"다음",e.querySelector(".hp-skip").style.visibility=l?"hidden":""};e.querySelector(".hp-next").onclick=()=>{++t<th.length?s():n()},e.querySelector(".hp-skip").onclick=n,s()})}var fy={C21:["1545~1598 · 조선","임진왜란 때 조선 수군을 이끈 장수. 한산도와 명량에서 크게 이겼고, 노량에서 마지막까지 싸웠다. 싸움터에서 쓴 『난중일기』가 남아 있다."],C14:["1397~1450 · 조선 제4대 왕","백성이 쉽게 쓸 글자인 훈민정음을 만들었다. 집현전 학자들과 함께 과학, 농사, 음악을 두루 가꾸었다."],C07:["?~665년쯤 · 고구려","고구려 끝 무렵 나라의 군사와 정치를 이끈 대막리지. 당나라의 거듭된 침입에 맞섰다. 칼을 여러 자루 차고 다녔다고 전한다."],C05:["595~673 · 신라","가야 왕족의 후손으로 화랑을 거쳐 신라의 대장군이 되었다. 김춘추와 뜻을 모아 삼국 통일의 길을 열었다."],C10:["?~647 · 신라 제27대 왕","우리 역사에 처음으로 기록된 여왕. 첨성대와 황룡사 9층 목탑이 이때 세워졌다고 전한다."],C13:["1363~1452 · 조선","세종을 도와 오랫동안 영의정을 지낸 재상. 너그럽고 여러 사람의 말을 고루 들었다는 이야기가 많이 전한다."],C20:["948~1031 · 고려","문과에 급제한 문신이면서 일흔이 넘은 나이에 군사를 이끌었다. 1019년 귀주에서 거란군을 크게 물리쳤다."],C19:["1537~1599 · 조선","임진왜란 때 육지에서 싸운 장수. 1593년 행주산성에서 훨씬 많은 적을 막아 냈다."],C03:["?~660 · 백제","백제의 마지막을 지킨 장군. 황산벌에서 결사대 5천 명으로 신라군과 맞서 네 번을 이겼다고 전한다."],C26:["6~7세기 · 고구려","612년 수나라 대군을 깊숙이 끌어들인 뒤 살수에서 크게 이겼다. 적장에게 지어 보낸 시가 전한다."],C25:["?~846년쯤 · 통일신라","완도에 청해진을 세워 해적을 몰아내고, 당나라와 일본을 잇는 바닷길 무역을 이끌었다."],C18:["7세기 · 고구려","645년 안시성 싸움에서 당 태종의 군대를 막아 낸 성주로 전한다. 이름은 훨씬 뒤의 책에 처음 나온다."],C17:["942~998 · 고려","993년 거란의 장수 소손녕과 만나 말로써 군사를 물리고 강동 6주를 얻는 길을 열었다."],C11:["1325~1395 · 고려 말","화약 만드는 법을 알아내고 화통도감을 세우게 했다. 진포 싸움에서 화포로 왜구의 배를 물리쳤다."],C09:["1563~1589 · 조선","뛰어난 시를 남긴 시인. 세상을 떠난 뒤 동생 허균이 시를 모았고, 중국과 일본에서도 널리 읽혔다."],C29:["645~660 · 신라","열여섯 살의 화랑. 황산벌에서 홀로 적진에 거듭 뛰어들어 신라군의 마음을 일으켰다고 전한다."],C30:["1561~1597 · 조선","임진왜란 때 전라우수사로서 이순신과 함께 한산도를 비롯한 여러 바다 싸움에서 싸웠다."],C31:["2세기 · 고구려","고구려의 첫 국상으로 전한다. 들판을 비워 적을 지치게 하는 청야 전술로 좌원에서 한나라 군대를 이겼다."],C23:["1739~1812 · 조선 제주","객주를 열어 큰 상인이 되었다. 제주에 심한 흉년이 들자 재산을 내어 곡식을 사서 굶주린 이웃을 살렸다."],C01:["신라의 젊은이들","산과 들을 다니며 몸과 마음을 닦던 화랑의 무리. 이름은 남지 않았지만 나라의 큰일마다 함께했다."],C15:["가야의 병사","쇠를 잘 다루던 가야의 무사. 무덤에서 나온 판갑옷과 투구가 그 솜씨를 보여 준다."],C08:["고구려의 학생","372년에 세워진 고구려의 학교 태학에서 배우는 젊은이. 책과 붓으로 앞날을 준비한다."],C22:["고려의 병사","국경의 산길을 오가며 적의 움직임을 먼저 알아내던 병사. 활과 빠른 발이 자랑이다."]};var py=(i,e)=>t=>{t.innerHTML=`<div class="soon"><div class="soon-box"><h1>${i}</h1><b>준비 중</b><p>${e}</p></div></div>`},Ft={init:()=>{},dol:()=>0,has:()=>!0,top:()=>"",firstRun:null,reward:()=>"",dolInfo:()=>"",draw:py("위인 만나기","새로운 위인을 만나는 곳을 짓고 있습니다"),shop:py("저잣거리","가게 문을 열 준비를 하고 있습니다")};var Yn,Wt,xo=["공격","방어","지능"],my=[["home","홈"],["draw","뽑기"],["card","내 카드"],["shop","상점"],["game","게임"]],nl=()=>Yn.men.filter(i=>Ft.has(i.id)),Gi=i=>Yn.byId.get(i),Ds=()=>Ge.parties[Ge.cur],gy=()=>Ge.hero&&Ft.has(Ge.hero)&&Gi(Ge.hero)?Ge.hero:nl()[0]?.id??Yn.men[0].id;function yy(i){Yn=i,Wt=document.getElementById("app"),Ft.init(Yn,Fn),Ge.map>=Yn.maps.length&&(Ge.map=0),ep()}function ep(){Ge.parties=Ge.parties.map(i=>[...new Set(i)].filter(e=>Gi(e)&&Ft.has(e))),!Ge.parties[0].length&&nl().length>=3&&(Ge.parties[0]=tp())}function tp(){let i=[],e=nl();for(let t of xo){let n=e.filter(r=>!i.includes(r)),s=n.find(r=>r.role===t)??n.find(r=>r.role==="솔로")??n[0];s&&i.push(s)}return i.map(t=>t.id)}var sh=0;function np(){_i("home");let i=++sh;rh(),Wt.className="st",Wt.innerHTML="";let e=Yn.men.filter(s=>s.tier==="전설"),t=Vt("st-bg","",Wt);Vt("st-sh","",Wt);let n=Vt("st-who","",Wt);Vt("st-logo","<span>역사속의</span><b>주사위</b>",Wt),Vt("st-tap","눌러서 시작",Wt),Vt("st-ft","시제품",Wt),(async()=>{for(let s=0;i===sh;s++){let r=e[s%e.length],o=Vt("st-pic","",t);o.style.backgroundImage=`url(${Ka(r.id)})`,n.innerHTML=`${el(r.tier)}<b>${r.name}</b>`,await Ja(700),t.children.length>1&&t.firstElementChild.remove(),await Ja(3600)}})(),Wt.onclick=()=>{Wt.onclick=null,sh++,Ft.firstRun&&!Ge.started?xy():(Ge.started=!0,un(),Fn("home"))}}function xy(){_i("draw"),rh(),Wt.className="sg",Wt.innerHTML="",Ft.firstRun(Wt,()=>{Ge.parties[0]=tp(),Ge.hero=nl()[0].id,un(),Fn("card"),Ba||yo("이 기기에 저장이 안 되지만 놀이는 됩니다")})}function rh(){document.body.classList.remove("playing"),document.querySelectorAll(".s-sheet,.s-note").forEach(i=>i.remove()),Wt.onclick=null,Wt.style.cssText=""}function Fn(i){if(sh++,rh(),Ft.firstRun&&!Ge.started)return xy();ep(),_i(i==="draw"||i==="shop"?i:i==="card"||i==="party"?"cards":"home"),Wt.className=`sg pg-${i}`,Wt.innerHTML="";let e=Vt("s-top","",Wt),t=Vt("s-body","",Wt),n=Vt("s-nav",my.map(([r,o])=>`<button data-go="${r}" class="${r===i||i==="party"&&r==="card"?"on":""}">${Zf(r)}<span>${o}</span></button>`).join(""),Wt,"nav"),s=()=>{e.innerHTML=`<button class="tp-me"><i style="background-image:url(${ja(gy())})"></i><b>${ju(Ge.name)}</b></button>${Ft.top()}<button class="tp-set" aria-label="설정">${uy}</button>`,e.querySelector(".tp-me").onclick=e.querySelector(".tp-set").onclick=bw};s(),e.addEventListener("refresh",s);for(let r of[e,n])r.addEventListener("click",o=>{let a=o.target.closest("[data-go]")?.dataset.go;a&&Fn(a)});({home:Mw,draw:Ft.draw,card:Sw,shop:Ft.shop,game:Aw,party:Tw})[i](t)}function bw(){let i=tl("설정",`<label class="set-n">이름<input maxlength="8" value="${ju(Ge.name)}"></label><button class="btn ok">이름 저장</button><hr><div class="set-v"><label>배경음악<input type="range" min="0" max="100" data-v="bgm" value="${Math.round(Ge.snd.bgm*100)}"></label><label>효과음<input type="range" min="0" max="100" data-v="sfx" value="${Math.round(Ge.snd.sfx*100)}"></label><label class="set-o"><input type="checkbox"${Ge.snd.off?" checked":""}>소리 모두 끄기</label></div><hr><div class="set-t"><span>전투 보기</span><button data-t="full">원작 박자</button><button data-t="fast">빠르게</button></div><hr><button class="btn sm how">놀이 도움말 보기</button><hr><h3>만든 사람들</h3><p class="set-c">기획·음악: shingum08<br>개발: Claude와 Claude Code<br><b>국악기 음원: 국립국악원, 공공누리 제1유형(출처표시)</b><br>상점·내 카드 곡의 악기 소리: GeneralUser GS (S. Christian Collins)<br>효과음: Kenney (CC0)<br>전투 숫자 글꼴: Black Han Sans (SIL OFL 1.1)</p><hr><p>모든 기록은 이 기기 안에만 있습니다.</p><button class="btn sm wipe">처음부터 다시</button>`),e=i.el.querySelector("input"),t=i.el.querySelector(".wipe"),n=!1;i.el.querySelectorAll("[data-v]").forEach(a=>{a.oninput=()=>{Ge.snd[a.dataset.v]=+a.value/100,ho()},a.onchange=()=>{un(),a.dataset.v==="sfx"&&ut("stop")}});let s=i.el.querySelector(".set-o input");s.onchange=()=>{Ge.snd.off=s.checked,un(),ho()};let r=i.el.querySelectorAll("[data-t]"),o=()=>r.forEach(a=>{let l=a.dataset.t===Ge.tempo;a.classList.toggle("on",l),a.setAttribute("aria-pressed",String(l))});o(),r.forEach(a=>{a.onclick=()=>{Ge.tempo=a.dataset.t,un(),o()}}),i.el.querySelector(".how").onclick=()=>{i.close(),nh()},i.el.querySelector(".ok").onclick=()=>{Ge.name=e.value.trim().slice(0,8)||"길손",un(),i.close(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh"))},t.onclick=()=>{if(!n){n=!0,t.textContent="정말 다 지울까요? 한 번 더 누르면 지웁니다";return}mg(),Ft.init(Yn,Fn),ep(),i.close(),np()}}var ih={na:"b",da:"c"}[Dt.get("home")??""]??"a";function Mw(i){let e=gy(),t=Gi(e);Wt.classList.add(`hm-${ih}`),ih==="a"?Vt("hm-pic",`<i style="background-image:url(${Ka(e)})"></i>`,i):Vt("hm-bg","",i),ih==="c"&&Ds().slice(1).forEach((d,h)=>Jf(d,i,`side s${h}`));let n=Jf(e,i,"hero"),s=Vt("hm-say","",i),r=Vt("hm-pl",`${el(t.tier)}<b>${t.name}</b><small>${t.nation} · ${t.role}</small>`,i);if(ih!=="a")for(let[d,h]of my.slice(1))Vt(`hm-pin p-${d}`,`${Zf(d)}<b>${h}</b>`,i,"button").onclick=()=>Fn(d);let o=Vt("btn big hm-go","게임 시작",i,"button");o.onclick=()=>Fn("game");let a=0,l=0,c=()=>{let d=++l;n.face(a++%2?"shout":"smile"),s.innerHTML=`<b>${t.name}</b>${qu(e)}`,s.classList.add("on"),n.el.classList.remove("hop"),n.el.offsetWidth,n.el.classList.add("hop"),Ja(3200).then(()=>{d===l&&(n.face(null),s.classList.remove("on"))})};n.el.onclick=c;let u=i.querySelector(".hm-pic");u&&(u.onclick=c)}var zi={tier:"",role:"",nation:"",sort:"tier"},_y={tier:["등급",(i,e)=>or.indexOf(e.tier)-or.indexOf(i.tier)],sum:["능력치",(i,e)=>e.statSum-i.statSum],name:["이름",(i,e)=>i.name.localeCompare(e.name,"ko")]},Kf=(i,e,t)=>`<label class="fl">${t}<select data-f="${i}"><option value="">모두</option>${e.map(n=>`<option${zi[i]===n?" selected":""}>${n}</option>`).join("")}</select></label>`,vy=()=>`<div class="fls">${Kf("tier",[...or].reverse(),"등급")}${Kf("role",[...xo,"솔로"],"역할")}${Kf("nation",[...new Set(Yn.men.map(i=>i.nation))],"나라")}<label class="fl">정렬<select data-f="sort">${Object.entries(_y).map(([i,[e]])=>`<option value="${i}"${zi.sort===i?" selected":""}>${e}</option>`).join("")}</select></label></div>`,by=()=>Yn.men.filter(i=>(!zi.tier||i.tier===zi.tier)&&(!zi.role||i.role===zi.role)&&(!zi.nation||i.nation===zi.nation)).sort((i,e)=>+Ft.has(e.id)-+Ft.has(i.id)||_y[zi.sort][1](i,e)||e.statSum-i.statSum);function My(i,e){i.addEventListener("change",t=>{let n=t.target,s=n.dataset.f;s&&(zi[s]=n.value,e())})}var Sy=i=>`<div class="ptab"><button data-p="card" class="${i==="card"?"on":""}">카드 모음</button><button data-p="party" class="${i==="party"?"on":""}">파티 짜기</button></div>`,wy=i=>i.querySelector(".ptab").addEventListener("click",e=>{let t=e.target.dataset.p;t&&Fn(t)});function Sw(i){i.innerHTML=`${Sy("card")}${vy()}<div class="cg-n"></div><div class="cg"></div>`,wy(i);let e=i.querySelector(".cg"),t=()=>{let n=by();i.querySelector(".cg-n").textContent=`함께하는 위인 ${nl().length} / ${Yn.men.length}`,e.innerHTML=n.length?n.map(s=>Qf(s,{off:!Ft.has(s.id),dol:Ft.dol(s.id),tag:Ds().includes(s.id)?"파티":""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>'};t(),My(i,t),e.onclick=n=>{let s=n.target.closest("[data-id]")?.dataset.id;s&&ww(s,t)}}var jf=(i,e)=>`<i class="dots ${e}">${Array.from({length:5},(t,n)=>`<u class="${n<i?"f":""}"></u>`).join("")}</i>`;function Ey(i,e){let t=Gi(i),n=!!e||Ft.has(i),[s,r]=fy[i]??["",""],o=Ra.filter(a=>a.ids.includes(i));return tl(n?t.name:"아직 못 만난 위인",`<div class="dt-art t${go[t.tier]}${n?"":" off"}"><i style="background-image:url(${n?Ka(i):ja(i)})"></i><div class="dt-cap">${el(t.tier)}<b>${t.tier}</b><span class="r-${t.role}">${t.role}</span><span>${t.nation}</span></div></div>
  <section class="dt-st"><div><b>공격</b>${jf(t.atk,"a")}<em>${t.atk}</em></div><div><b>방어</b>${jf(t.def,"d")}<em>${t.def}</em></div><div><b>지능</b>${jf(t.intMax,"i")}<em>${t.intMin===t.intMax?t.intMin:`${t.intMin}~${t.intMax}`}</em></div><div><b>이동</b><span>주사위 ${t.move}개</span></div></section>
  ${t.ability&&t.ability!=="없음"?`<section><h3>능력</h3><p>${ju(t.ability)} <small>이 시제품의 판에는 아직 적용되지 않습니다.</small></p></section>`:""}${n&&!e?Ft.dolInfo(t):""}
  ${o.length?`<section><h3>짝</h3>${o.map(a=>{let l=Gi(a.ids.find(c=>c!==i));return l?`<p class="pr">${yi(l.id)}<b>${a.name}</b> ${l.name}${hy(l.name,"과","와")} 함께</p>`:""}).join("")}</section>`:""}
  ${n?`<section><h3>인물</h3><p class="when">${s}</p><p>${r}</p></section>${e?`<button class="btn sm ok back">${e} 정보로 돌아가기</button>`:`<div class="g-two"><button class="btn sm hero">대표 위인으로</button><button class="btn sm put">${Ds().includes(i)?"파티에서 빼기":"파티에 넣기"}</button></div>`}`:'<p class="none">만나면 이야기가 열립니다</p>'}`,e?"dt fig":"dt")}function Ty(i,e,t){Ey(i,e).el.querySelector(".back").onclick=t}function ww(i,e){let t=Gi(i),n=Ey(i);Ft.has(i)&&(n.el.querySelector(".hero").onclick=()=>{Ge.hero=i,un(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh")),yo(`${t.name} — 홈에서 기다립니다`)},n.el.querySelector(".put").onclick=()=>{let s=Ds();if(s.includes(i))s.splice(s.indexOf(i),1);else if(s.length<3)s.push(i);else return n.close(),Fn("party"),yo("자리가 찼습니다. 한 명을 먼저 빼 주세요");un(),n.close(),e(),yo(`파티 ${Ge.cur+1}: ${s.map(r=>Gi(r).name).join(", ")||"비었음"}`)})}function Ew(i){let e=i.map(n=>Gi(n));return xo.map(n=>{let s=e.findIndex(r=>r.role===n);return s<0?null:e.splice(s,1)[0]}).map(n=>n??e.shift()??null)}var Ay=i=>{let e=i.map(s=>Gi(s)),t=Ca(e);if(t.length)return`<p class="bo on">${t.map(s=>`<b>${s.name}</b>`).join("")}<small>${t.some(s=>s.dice)?"전투 주사위":""}${t.some(s=>s.dice)&&t.some(s=>s.intLo||s.intTop)?"와 ":""}${t.some(s=>s.intLo||s.intTop)?"지능 굴림":""}${t.some(s=>s.intLo||s.intTop)?"이":"가"} 좋아집니다</small></p>`;let n=Ra.filter(s=>s.ids.some(r=>i.includes(r))&&s.ids.every(r=>i.includes(r)||Ft.has(r))).slice(0,2);return`<p class="bo">${n.length?n.map(s=>`<span>${Gi(s.ids.find(r=>!i.includes(r))).name} → 짝 <b>${s.name}</b></span>`).join(""):"함께 고르면 힘이 나는 짝이 있습니다"}</p>`},Ry=i=>`<div class="seats">${Ew(i).map((e,t)=>`<button class="seat${e?"":" empty"}${e&&e.role===xo[t]?" fit":""}" data-id="${e?.id??""}"><span class="r-${xo[t]}">${xo[t]}</span>${e?`${yi(e.id)}<b>${e.name}</b>`:"<em>＋</em><b>빈자리</b>"}</button>`).join("")}</div>`,Cy=()=>`<div class="pk">${Ge.parties.map((i,e)=>`<button data-n="${e}" class="${e===Ge.cur?"on":""}">파티 ${e+1}<small>${i.length}명</small></button>`).join("")}</div>`;function Tw(i){i.innerHTML=`${Sy("party")}<div class="pt"></div>${vy()}<div class="cg"></div>`,wy(i);let e=i.querySelector(".pt"),t=i.querySelector(".cg"),n=()=>{let r=Ds();e.innerHTML=`${Cy()}${Ry(r)}${Ay(r)}<div class="g-two"><button class="btn sm auto">알아서 짜기</button><button class="btn sm play" ${r.length===3?"":"disabled"}>이 파티로 게임</button></div>`;let o=l=>Ra.find(c=>c.ids.includes(l.id)&&c.ids.some(u=>u!==l.id&&r.includes(u)))?.name,a=by().filter(l=>Ft.has(l.id));t.innerHTML=a.length?a.map(l=>Qf(l,{on:r.includes(l.id),dol:Ft.dol(l.id),tag:o(l)?`짝 ${o(l)}`:""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>',e.querySelector(".auto").onclick=()=>{Ge.parties[Ge.cur]=tp(),un(),n()},e.querySelector(".play").onclick=()=>Fn("game")},s=r=>{let o=Ds();if(o.includes(r))o.splice(o.indexOf(r),1);else if(o.length<3)o.push(r);else return yo("세 명이 다 찼습니다. 한 명을 먼저 빼 주세요");un();let a=i.scrollTop;n(),i.scrollTop=a};e.addEventListener("click",r=>{let o=r.target.closest("[data-n],[data-id]");o&&(o.dataset.n?(Ge.cur=+o.dataset.n,un(),n()):o.dataset.id&&s(o.dataset.id))}),t.onclick=r=>{let o=r.target.closest("[data-id]")?.dataset.id;o&&s(o)},My(i,n),n()}function Aw(i){let e=()=>{let t=Ds();i.innerHTML=`<div class="gm"><h1>어느 판에서 겨룰까요</h1>${Cy()}${Ry(t)}${Ay(t)}<div class="mg">${Yn.maps.map((n,s)=>`<button class="mp${s===Ge.map?" on":""}" data-m="${s}"><span class="m-art" style="background-image:url(${n.art})">${n.svg}</span><b>${n.name}</b><small>${n.cells}칸 · ${n.note}</small></button>`).join("")}</div></div><div class="gm-go"><button class="btn big" ${t.length===3?"":"disabled"}>${t.length===3?"출발":"세 명을 골라 주세요"}</button></div>`,i.querySelector(".gm-go .btn").onclick=()=>{rh(),Yn.start(Ge.map,[...Ds()])}};i.addEventListener("click",t=>{let n=t.target.closest("[data-n],[data-m],.seat");if(!n)return;if(n.dataset.n)Ge.cur=+n.dataset.n;else if(n.dataset.m)Ge.map=+n.dataset.m;else return Fn("party");un();let s=i.scrollTop;e(),i.scrollTop=s}),e()}var Py=i=>Ft.reward(i);var _o=null,Ly=(i,e)=>{let t=i.players.map(s=>i.remaining(s));return`지금 <b>${t.filter(s=>s<t[e]).length+1}등</b>${t.filter(s=>s===t[e]).length>1?"(함께)":""} · 도착까지 <b>${t[e]}칸</b>`};function oh(i,e){let t=i.players[e].men,n=xn(t),s=_n(t),r=Ca(t),o=i.moveDice(i.players[e]),a=tl(cn[e],`<p class="if-now">${Ly(i,e)}</p><div class="if-men">${t.map(l=>`<button class="if-m t${go[l.tier]}" data-id="${l.id}" style="--tc:${Lu[l.tier]}"><span class="if-face">${yi(l.id)}</span><b>${l.name}</b><small>${l.tier} · ${l.role}</small>
    <span class="if-st"><i><u>공격</u>주사위 ${l.atk}</i><i><u>방어</u>주사위 ${l.def}</i><i><u>지능</u>${l.intMin===l.intMax?l.intMin:`${l.intMin}~${l.intMax}`}</i></span>${l===n?'<em class="a">공격할 때 나섬</em>':""}${l===s?'<em class="d">막을 때 나섬</em>':""}</button>`).join("")}</div>
  <p class="if-tip">싸울 때 한 사람이 나서고, 나머지 두 사람은 지능을 보탭니다. 위인을 누르면 크게 볼 수 있습니다.</p>
  <dl class="if-dl"><dt>이동</dt><dd>주사위 ${o}개 (${o===1?`1~${i.rules.moveFaces}`:`2~${2*i.rules.move2Faces}`}칸)</dd><dt>짝</dt><dd>${r.length?r.map(l=>`<b>${l.name}</b> ${l.dice?"전투 주사위":""}${l.dice&&(l.intLo||l.intTop)?"와 ":""}${l.intLo||l.intTop?"지능이":"가"} 조금 더 잘 나옵니다`).join("<br>"):"걸린 짝이 없습니다"}</dd><dt>삼십육계</dt><dd>${i.players[e].evade}장 (전투를 한 번 피합니다)</dd><dt>필살기</dt><dd>준비 중</dd></dl>`,"info");a.el.style.setProperty("--pc",gi[e]),_o={el:a.el,g:i,i:e},a.el.querySelector(".if-men").onclick=l=>{let c=l.target.closest("[data-id]")?.dataset.id;c&&Ty(c,cn[e],()=>oh(i,e))}}function Iy(){if(_o?.el.isConnected){let i=_o.el.querySelector(".if-now");i&&(i.innerHTML=Ly(_o.g,_o.i))}else _o=null}var ah=()=>document.querySelectorAll(".s-sheet.info,.s-sheet.fig").forEach(i=>i.remove());var gr=[C0,R0,P0,L0],Uy=i=>i.name.replace(/ v\d+$/,""),Rw=["처음이라면 여기부터","길이 짧고 자주 부딪힘","워프 문 열 개","가장 넓은 판"],ol=D0(I0).sort((i,e)=>or.indexOf(e.tier)-or.indexOf(i.tier)||e.statSum-i.statSum),bo=new Map(ol.map(i=>[i.id,i])),il=$f[Dt.get("board")??""]??$f.na,sl=document.getElementById("app"),hs=document.getElementById("gl"),dh=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},Us=(Dt.get("party")??"").split(",").filter(i=>bo.has(i)).slice(0,3),Mo=Math.max(0,gr.findIndex(i=>i.id===Dt.get("map")));function Cw(i){return sl.innerHTML="",sl.className=i,document.body.classList.remove("playing"),sl}function Pw(i){let e=new Map(i.cells.map(t=>[t.id,t]));return`<svg viewBox="-1.15 -1.15 2.3 2.3">${i.cells.flatMap(t=>[...t.next,...t.shortcut!=null?[t.shortcut]:[]].map(n=>`<path d="M${t.x} ${t.y}L${e.get(n).x} ${e.get(n).y}"/>`)).join("")}${i.cells.map(t=>`<circle cx="${t.x}" cy="${t.y}" r="${t.type==="normal"?.035:.055}" class="${t.type}"/>`).join("")}</svg>`}var Vi=new bu({canvas:hs,antialias:!0,powerPreference:"high-performance"});Vi.setPixelRatio(Math.min(devicePixelRatio,2));Vi.shadowMap.enabled=!0;Vi.shadowMap.type=er;Vi.autoClear=!1;var Os=new ys;Os.background=_t(8,256,i=>{let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,il.sky[0]),e.addColorStop(.5,il.bg),e.addColorStop(1,il.sky[1]),i.fillStyle=e,i.fillRect(0,0,8,256)});var Bn=new sn(34,1,.5,400),Qn=new Qu,bn=new C,Tt={x:0,z:0,d:16,whole:!1},Fs=0,cs=0,Et=null,mr=0;function Fy(){Fs=innerWidth,cs=innerHeight,Vi.setSize(Fs,cs,!1),Bn.aspect=Fs/cs,Bn.updateProjectionMatrix(),Qn.resize(Fs/cs)}addEventListener("resize",Fy);Fy();var $i=()=>Et?Et.R*2.5/(2*Math.tan(Bn.fov*Math.PI/360)*Math.min(Bn.aspect,.8)):40;function Lw(){let i=Xt(.9,1.16,Math.min(1,Math.max(0,(Tt.d-bi)/Math.max(1,$i()-bi))));Bn.position.set(bn.x,Math.sin(i)*Tt.d,bn.z+Math.cos(i)*Tt.d),Bn.lookAt(bn.x,0,bn.z)}async function vi(i,e,t,n=420){let s={x:bn.x,z:bn.z,d:Tt.d};await Ie(n,r=>{let o=Qe.io(r);bn.x=Xt(s.x,i,o),bn.z=Xt(s.z,e,o),Tt.d=Xt(s.d,t,o)})}var bi=21,al=(i,e=420)=>{let t=vt[i].root.position;return Tt.whole?vi(0,Et.R*.06,$i(),e):vi(t.x,t.z-.4,bi,e)},Ns=new Map,rl=0,pr=null,uh=-1;hs.addEventListener("pointerdown",i=>{uh=-1,pr=Ns.size?null:{id:i.pointerId,x:i.clientX,y:i.clientY,t:i.timeStamp}});hs.addEventListener("pointermove",i=>{pr&&Math.hypot(i.clientX-pr.x,i.clientY-pr.y)>=10&&(pr=null)});hs.addEventListener("pointerup",i=>{let e=pr;pr=null,!(!e||e.id!==i.pointerId||i.timeStamp-e.t>300||!wo||Qn.active)&&(uh=Iw(i.clientX,i.clientY))});hs.addEventListener("click",()=>{let i=uh;uh=-1,i>=0&&wo&&!Qn.active&&oh(je,i)});function Iw(i,e){let t=-1,n=1e9;return vt.forEach((s,r)=>{let o=s.root.scale.x,a=x=>{let m=s.root.position.clone();return m.y+=x,m.project(Bn),[(m.x+1)/2*Fs,(1-m.y)/2*cs]},[l,c]=a(0),[,u]=a(2.5*o),d=Math.max(44,c-u),h=Math.max(44,d*.95),f=Math.abs(i-l),p=Math.abs(e-(c-d*.45));f<h/2&&p<d*.62&&Math.hypot(f,p)<n&&(n=Math.hypot(f,p),t=r)}),t}hs.addEventListener("pointerdown",i=>{Ns.set(i.pointerId,[i.clientX,i.clientY]),rl=0});hs.addEventListener("pointermove",i=>{let e=Ns.get(i.pointerId);if(!e||!Et)return;let t=Tt.d*.62/cs;if(Ns.size===1){bn.x-=(i.clientX-e[0])*t,bn.z-=(i.clientY-e[1])*t*1.25;let n=Et.R*1.15;bn.x=Math.max(-n,Math.min(n,bn.x)),bn.z=Math.max(-n,Math.min(n,bn.z))}if(Ns.set(i.pointerId,[i.clientX,i.clientY]),Ns.size===2){let[n,s]=[...Ns.values()],r=Math.hypot(n[0]-s[0],n[1]-s[1]);rl&&(Tt.d=Math.max(9,Math.min($i()*1.1,Tt.d*rl/r))),rl=r}});for(let i of["pointerup","pointercancel","pointerleave"])hs.addEventListener(i,e=>{Ns.delete(e.pointerId),rl=0});hs.addEventListener("wheel",i=>{Tt.d=Math.max(9,Math.min($i()*1.1,Tt.d*(1+i.deltaY*.001)))},{passive:!0});var lh={frames:0,slow:0,t:0},ky=performance.now(),So=Dt.get("turbo")==="1",wo=!1;function kw(i){if(Qn.active){Qn.update(i/1e3),Qn.render(),mr=Math.max(mr,2);return}Lw(),Vi.shadowMap.autoUpdate=mr-- >0,Vi.clear(),Vi.render(Os,Bn)}function Oy(i){let e=Math.min(100,i-ky);ky=i,So||(lf(e),wo&&(kw(e),lh.frames++,lh.t+=e,e>34&&lh.slow++)),requestAnimationFrame(Oy)}requestAnimationFrame(Oy);if(So){let i=new MessageChannel;i.port1.onmessage=()=>{lf(33),i.port2.postMessage(0)},i.port2.postMessage(0)}var hh=!1,Dy=Rn(1),je,vt=[],Jt=[],By=Pu(),Mn,vn=0,On={battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:0},ch=[],ll=new Map;function Dw(i){let e=i.result.rolls[i.result.rolls.length-1],t=i.result.attackerWins,[n,s]=t?[e.a,e.d]:[e.d,e.a];for(let[r,o]of[[e.a,i.attacker],[e.d,i.defender]])Yu(r,je.players[o].men).forEach((a,l)=>{let c=ll.get(a.man.id)??{name:a.man.name,player:o,turned:0,points:0};c.points+=a.value,!l&&r===n&&Zu(n,s)&&c.turned++,ll.set(a.man.id,c)})}async function Eo(i){Qn.init(Vi,!So);let e=++vn;ah(),vt.forEach(h=>h.dispose()),vt=[],Et?.dispose(),Us.length<3&&(Us=Ua(ol,new Set,Rn(Date.now()>>>0)).map(h=>h.id));let t=gr[Mo],n=N0(t),s=i??(Dt.get("seed")?Number(Dt.get("seed")):k0(String(Date.now()))),r=Rn(s^2654435769),o=new Set(Us);je=new Cu(n,cn.map((h,f)=>({name:h,human:f===0&&!Fi,men:f?Ua(ol,o,r):Us.map(p=>bo.get(p))})),s,Na.p047.rules),Dy=Rn(s^1370162299),Et=new Ju(t,n,il,s),Os.add(Et.group),mr=240,Object.assign(On,{battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:Be.now}),ll.clear(),By=Pu(),Jt=je.players.map(()=>t.start),vt=je.players.map(h=>new fo(h.men,1.85,gi[h.index],.38)),vt.forEach((h,f)=>{Os.add(h.root),h.root.position.copy(cl(f,t.start)),h.root.scale.setScalar(fh(f))}),_i("board",t.id.replace(/_v\d+$/,""));let a=Cw("play");document.body.classList.add("playing"),wo=!0,Tt.whole=!1,bn.set(0,0,0),Tt.d=$i(),Mn=dh("hud",`<div class="chips"></div><div class="toast"></div><div class="panel"><div class="now"></div><button class="roll" aria-label="주사위 굴리기">${Nw}<span>굴리기</span></button><button class="btn sm zoom">전체 보기</button></div><button class="btn sm quit">나가기</button><button class="btn sm mute" aria-label="소리 켜기·끄기">${Af()}</button>`,a);let l=Mn.querySelector(".mute");l.onclick=()=>{Dg(),l.innerHTML=Af()};let c=Mn.querySelector(".quit"),u=0;if(c.onclick=()=>{if(performance.now()-u<3e3){zy();return}u=performance.now(),c.textContent="정말 나갈까요?",setTimeout(()=>{c.textContent="나가기"},3e3)},Mn.querySelector(".zoom").onclick=h=>{Tt.whole=!Tt.whole,h.target.textContent=Tt.whole?"확대":"전체 보기",al(je.over?0:je.current,380)},Mn.querySelector(".chips").onclick=h=>{let f=h.target.closest(".chip");f&&oh(je,Number(f.dataset.i))},us(),Zn(Uy(t),1200),await He(750),e!==vn||(await vi(vt[0].root.position.x,vt[0].root.position.z,bi,800),hh&&!Ge.help&&!Fi&&(await nh(),e!==vn)))return;let d=!0;for(;!je.over&&e===vn;){let h=je.current;us(h),al(h),await He(300),Wi(h,h===0&&!Fi?"내 차례입니다":"주사위를 굴립니다"),Et.glow(je.shortcutsAhead(je.players[h]));let f=Gt;if(h===0&&!Fi?(d&&je.gaugeOpen(je.players[0])&&Zn("길게 누르면 노릴 수 있어요",1800),d=!1,f=await op()):f=q0(je,je.players[h],Dy),e!==vn||(f!==Gt&&Wi(h,qf(f,rp(h),je.rules.gauge)),await sp(f,e),e!==vn))return;us(h),await He(180)}e===vn&&await Hw()}async function sp(i,e=vn,t){let n=[],s=je.turnSteps(i,n),r=0,o=s.next();for(;;){let a=o.done?void 0:o.value;for(;r<n.length;r++)if(await Uw(n[r],n[r+1]??a),e!==vn)return n;if(!a)return n;let l=t?t(a):a.player===0&&!Fi?await Hy(a):ar(je,a);if(e!==vn)return n;o=s.next(l)}}async function Hy(i){let e=xn(je.players[i.attacker].men),t=_n(je.players[i.defender].men),n=(o,a,l,c)=>`<div style="--pc:${gi[a]}"><i>${cn[a]} · ${o}</i>${yi(l.id)}<b>${l.name}</b><u>주사위 ${c}개</u></div>`,s=dh("ev-ask",`<h2>${i.tie?"비겼어요! 다시 싸울까요?":"싸울까요?"}</h2><div class="ev-two">${n("공격",i.attacker,e,e.atk)}<em>대</em>${n("방어",i.defender,t,t.def)}</div><div class="ev-b"><button class="btn ev-go"><span>싸운다</span></button><button class="btn ev-no">${Ya}<span>삼십육계<small>남은 ${je.players[0].evade}장</small></span></button></div>`,document.body);ut("t1",{vol:.5});let r=await new Promise(o=>{s.querySelector(".ev-go").onclick=()=>o(!1),s.querySelector(".ev-no").onclick=()=>o(!0),Ie(3e3,a=>s.style.setProperty("--k",String(1-a))).then(()=>o(!1))});return s.remove(),r}var Nw='<svg viewBox="0 0 100 100"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9ba"/></linearGradient></defs><path d="M50 8 90 28 50 50 10 28Z" fill="url(#dg)"/><path d="M10 28 50 50V94L12 72Z" fill="#e2cfab"/><path d="M90 28 50 50V94L88 72Z" fill="#c5ab80"/><path d="M50 8 90 28V72L50 94 10 72V28Z M10 28 50 50 90 28M50 50V94" fill="none" stroke="#7a5a2c" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="50" cy="29" rx="9" ry="5.4" fill="#c42a26"/><g fill="#24202a"><ellipse cx="22" cy="46" rx="4" ry="5.6"/><ellipse cx="38" cy="75" rx="4" ry="5.6"/><ellipse cx="62" cy="62" rx="4" ry="5.6"/><ellipse cx="70" cy="66" rx="0" ry="0"/><ellipse cx="78" cy="46" rx="4" ry="5.6"/><ellipse cx="62" cy="80" rx="4" ry="5.6"/><ellipse cx="78" cy="68" rx="4" ry="5.6"/></g></svg>',rp=i=>je.moveDice(je.players[i])===1?je.rules.moveFaces:je.rules.move2Faces;function op(i=!1){let e=je.players[0],t=je.rules,n=je.moveDice(e),s=null;return ay(Mn.querySelector(".roll"),Mn,!i&&je.gaugeOpen(e)?t.gauge:null,{say:r=>oy(r,rp(0),n,t.gauge),open:()=>{let r=lr(je,e),a=[vt[0].root.position,...r.map(g=>Et.pos(g.node))],l=a.map(g=>g.x),c=a.map(g=>g.z),u=Math.min(...l),d=Math.max(...l),h=Math.min(...c),f=Math.max(...c),p=2*Math.tan(Bn.fov*Math.PI/360),x=Math.min($i()*1.1,Math.max(bi,(d-u+5.4)/(p*Bn.aspect),(f-h+4)/(p*.55))),m=Tt.whole?$i():x;s=new Vu(Et,r,n===1?t.moveFaces:t.move2Faces,n,t.gauge,Math.min(1.5,Math.max(1,m/27))),Tt.whole||vi((u+d)/2,(h+f)/2+x*p*.1,x,260)},zone:r=>s?.zone(r),close:()=>{s?.dispose(),s=null}})}function Wi(i,e){Mn.querySelector(".now").innerHTML=`<b style="--pc:${gi[i]}">${cn[i]}</b><span>${e}</span><small>라운드 ${je.round}/${je.roundCap}</small>`}var Ny=0;function Zn(i,e=900){let t=Mn.querySelector(".toast"),n=++Ny;t.textContent=i,t.classList.add("on"),He(e).then(()=>{n===Ny&&t.classList.remove("on")})}function us(i=-1){let e=je.players.map(n=>je.remaining(n)),t=Math.min(...e);Tf(t),Iy(),Mn.querySelector(".chips").innerHTML=je.players.map((n,s)=>`<button class="chip${s===i?" cur":""}" data-i="${s}" aria-label="${cn[s]} 정보" style="--pc:${gi[s]}"><span class="trio">${n.men.map(r=>yi(r.id)).join("")}</span>${e[s]===t&&e.some(r=>r>t)?'<em class="top">1등</em>':""}<div><b>${cn[s]}</b><span>${e[s]}칸</span></div><s class="tks" aria-label="삼십육계 ${n.evade}장">${Ya}${n.evade}</s></button>`).join("")}function cl(i,e){let t=Et.pos(e),n=Jt.map((o,a)=>[o,a]).filter(([o])=>o===e).map(([,o])=>o),s=n.indexOf(i),r=n.length;if(r>1&&s>=0){let o=r>2?.85:.8;t.x+=r>2?s%2?o:-o:s?o:-o,t.z+=r>2?s>1?.75:-.45:s?.2:-.1}return t}function fh(i){let e=Jt.filter(t=>t===Jt[i]).length;return e>2?.66:e>1?.74:1}var vo=()=>Promise.all(vt.map((i,e)=>{let t=cl(e,Jt[e]),n=i.root.position.clone(),s=i.root.scale.x,r=fh(e);return i.front(),n.distanceTo(t)>.02||Math.abs(r-s)>.01?Ie(140,o=>{i.root.position.lerpVectors(n,t,Qe.io(o)),i.root.scale.setScalar(Xt(s,r,Qe.io(o)))}):null}));async function Uw(i,e){let t=e&&"attacker"in e?e:null;switch(i.t){case"move":{let n=vt[i.player],s=n.root.position.clone(),r=i.dice.length>1?5:6,o=[Jt[i.player],...i.path];t?.attacker===i.player&&t.node!==o[o.length-1]&&o.push(t.node),mr=120;let a=i.dice.map(l=>Vg(l,r,r===5?1.5:1.3));if(a.forEach(l=>Os.add(l.mesh)),await Promise.all(a.map((l,c)=>Wg(l,new C(s.x-3.6,3.2,s.z+3.2),new C(s.x+.5+c*1.9-(a.length-1)*.95,1.05,s.z+2.35+c*.2),900+c*90,{height:2.6,turns:4,onBounce:()=>ut("bounce",{rate:.9}),onStop:()=>ut("stop",{vol:.9})}))),Wi(i.player,`<em>${i.steps}</em>칸${i.dice.length>1?` (${i.dice.join(" + ")})`:""}`),Et.trail(o),!Tt.whole){let l=Et.pos(o[o.length-1]),c=Math.hypot(l.x-s.x,l.z-s.z);vi((s.x+l.x)/2,(s.z+l.z)/2,Math.min($i(),Math.max(bi,(c+5)/(2*Math.tan(Bn.fov*Math.PI/360)*Math.min(Bn.aspect,1)))),300)}await He(560),Ie(220,l=>a.forEach(c=>c.mesh.scale.setScalar(c.size*(1-l)))).then(()=>a.forEach(l=>l.mesh.removeFromParent()));for(let l of i.path){Jt[i.player]=l;let c=Et.pos(l);Tt.whole||vi(c.x,c.z-.4,bi,250),await n.step(c,250),Et.passed()}Et.trail([]),Et.glow([]),n.land(),await vo();break}case"shortcut":{let n=vt[i.player];Zn("지름길로!"),await n.cheer(1);break}case"advance":{ut("t1",{vol:.6}),Zn("지켰다! 한 칸 앞으로"),Wi(i.player,"방어에 성공해 한 칸 전진"),Jt[i.player]=i.to;let n=Et.pos(i.to);Tt.whole||vi(n.x,n.z-.4,bi,300),await vt[i.player].step(n,340),await vo(),await He(220);break}case"warp":{ut("t3",{vol:.6});let n=vt[i.player],s=Et.pos(i.to);Zn("워프!"),await Ie(380,r=>{let o=1-Qe.in(r);n.root.scale.setScalar(Math.max(.01,o)),n.hop(0,0,r*12)}),Jt[i.player]=i.to,n.root.position.copy(s),n.front(),Tt.whole||await vi(s.x,s.z,bi,380),await Ie(340,r=>{n.root.scale.setScalar(Math.max(.01,Qe.back(r))),n.hop(0,0,(1-r)*8)}),n.root.scale.setScalar(1),n.rest(),await vo();break}case"battle":await Bw(i,e&&"t"in e&&e.t==="loot"?e.kind:void 0);break;case"loot":i.kind&&us();break;case"tie":Zn(`${i.score} 대 ${i.score}, 비겼어요!`),await He(500);break;case"evade":await Ow(i);break;case"extraRoll":Zn("이겼다! 한 번 더"),Wi(i.player,"한 번 더 굴립니다"),await al(i.player,300),i.player===0&&!Fi&&await op(!0);break;case"bounty":i.player===0&&On.bounty++,Zn("1등을 잡았다! 현상금"),await He(600);break;case"showdownWin":Zn("결전 승리! 앞으로"),Jt[i.player]=i.to,await vt[i.player].step(Et.pos(i.to),380),await vo();break;case"push":{let n=vt[i.player],s=n.root.position.clone();Jt[i.player]=i.to;let r=cl(i.player,i.to);n.feel("hit");let o=await Fw(i.steps,n),a=Math.min(1e3,480+i.steps*45);vi(r.x,r.z,Tt.whole?$i():bi,a),await Ie(a,l=>{n.root.position.lerpVectors(s,r,Qe.out(l)),o(l),n.hop(Math.sin(l*Math.PI)*1.9,l*Math.PI*2*(r.x<s.x?1:-1))}),n.rest(),await n.land(),n.feel("lose"),He(900).then(()=>n.feel("base")),await vo();break}case"finish":ut("bigdrum",{flat:!0}),ut("bigdrum",{delay:.32,flat:!0}),ut("t5",{vol:.7,delay:.5}),Zn(`${cn[i.player]} 도착!`,1500),vt[i.player].feel("win"),await vt[i.player].cheer(3);break;case"roundCap":Zn("시간이 다 되었습니다",1200),await He(900);break}}async function Fw(i,e){let t=dh("gap",String(i),Mn),n=()=>{let r=e.root.position.clone();return r.y+=3*e.root.scale.x,r.project(Bn),[(r.x+1)/2*Fs,(1-r.y)/2*cs]},s=(r,o,a)=>{t.style.transform=`translate(${r}px,${o}px) translate(-50%,-50%) scale(${a})`};return ut("whoosh",{vol:.4}),await Ie(300,r=>{let[o,a]=n(),l=Qe.io(r);s(Xt(Fs/2,o,l),Xt(cs*.62,a,l)-Math.sin(r*Math.PI)*60,1.7-l*.7)}),r=>{let[o,a]=n(),l=Math.max(0,Math.ceil(i*(1-Qe.out(r))-.05));s(o,a,1),t.textContent!==String(l)&&(t.textContent=String(l)),r>=1&&t.remove()}}async function Ow(i){let e=je.players[i.player],t=vt[i.player],n=i.side==="a"?xn(e.men):_n(e.men),s=t.root.position.clone(),r=o=>{for(let a of[-.7,0,.7])Qt.smoke(Os,new C(o.x+a,.35,o.z+.5),1.7)};if(us(),Zn(`${n.name}, 때를 기다립니다`,1300),Wi(i.player,`삼십육계! 남은 ${e.evade}장`),ut("whoosh",{vol:.7}),mr=Math.max(mr,150),r(s),await Ie(240,o=>{t.root.position.set(s.x+1.15*Qe.out(o),s.y,s.z-.75*Qe.out(o)),t.hop(Math.sin(o*Math.PI)*.4)}),i.side==="d"){let o=vt[i.attacker];Jt[i.attacker]=i.node,await o.step(Et.pos(i.node),260),r(o.root.position);for(let a of i.path){Jt[i.attacker]=a;let l=Et.pos(a);Tt.whole||vi(l.x,l.z-.4,bi,260),await o.step(l,260)}}else{let o=Et.pos(i.node);await He(260),r(o),Jt[i.player]=i.to,await He(260)}t.rest(),await vo(),await He(260)}async function Bw(i,e){On.battles++,Dw(i);let t=i.result.rolls[i.result.rolls.length-1],n=i.result.attackerWins,s=n?i.attacker:i.defender,[r,o]=n?[t.a,t.d]:[t.d,t.a];(i.attacker===0||i.defender===0)&&(On.myBattles++,s===0&&(On.myWins++,r.roll.sum<o.roll.sum&&On.comeback++)),i.cause==="advance"&&(Zn("앞에 적이! 연전!"),Wi(i.attacker,"방어에 성공해 전진하다 다시 전투"),await He(320)),Jt[i.attacker]!==i.node&&(Jt[i.attacker]=i.node,await vt[i.attacker].step(Et.pos(i.node),380));let a=Et.pos(i.node);await vi(a.x,a.z-.3,Tt.whole?$i()*.75:17,240);let l=sf(i,je.players.map(d=>d.men),By),c=je.rules,u=i.result.diff;Mn.classList.add("hide"),await Qn.play(i,je.players.map(d=>d.men),{cut:l,close:i.left<=5,loot:e,quick:Ge.tempo==="fast",hand:Fi?null:i.attacker===0?"a":i.defender===0?"d":null,push:`${cn[n?i.defender:i.attacker]} ${!c.pushCap&&u>=c.resetAt?"출발점으로!":`${c.pushCap?Math.min(u,c.pushCap):u}칸 밀려나요`}`}),Mn.classList.remove("hide")}function zy(){ah(),$a(!1),vn++,wo=!1,Fn("home")}async function Hw(){let i=je.winner,e=(Be.now-On.start)/60;if(ch.push({map:gr[Mo].id,winner:i,by:je.endedBy,rounds:je.round,battles:On.battles,min:e}),So)return;await He(700),ah(),i===0||Fi?_i("victory"):(_i("home"),ut("gong",{vol:.8,flat:!0})),hh&&ut("coin",{delay:.6}),Mn.remove();let t=dh("end",`${je.players[i].men.map((n,s)=>`<div class="e-art e${s}" style="background-image:url(assets/demo/full/${n.id}.webp)"></div>`).join("")}<div class="e-box"><i>${i===0?"승리":"이번 판의 승자"}</i><h1>${cn[i]}</h1><p>${je.players[i].men.map(n=>n.name).join(" · ")}</p><dl><div><dt>전투</dt><dd>${On.battles}번</dd></div><div><dt>내 전적</dt><dd>${On.myBattles}전 ${On.myWins}승</dd></div><div><dt>역전승</dt><dd>${On.comeback}번</dd></div><div><dt>현상금</dt><dd>${On.bounty}번</dd></div></dl>${ll.size?`<p class="e-wit">${Zg(Yg(ll.values()))}</p>`:""}${hh?Py(i===0):""}<button class="btn big home">홈으로</button><button class="btn sm again">한 판 더</button></div>`,sl);t.querySelector(".again").onclick=()=>{Eo()},t.querySelector(".home").onclick=zy}async function zw(i,e,t=1,n,s=!1,r={}){let o=[i,e].map(f=>f.map(p=>bo.get(p))),a=Na.p047.rules.combat,l=f=>H0(o[0],o[1],r.terrain??0,r.token??0,r.token??0,a,Rn(f),jn(o[0],"a",{fort:!1,sea:!1},Na.p047.rules.partner),jn(o[1],"d",{fort:!1,sea:!1},Na.p047.rules.partner)),c=l(t),u=()=>{let f=c.rolls[c.rolls.length-1];return c.attackerWins?Zu(f.a,f.d):Zu(f.d,f.a)};if(n!==void 0)for(;c.rolls.length>1||u()!==n||n&&!c.attackerWins||r.win&&c.attackerWins!==(r.win==="a");)c=l(++t);let d={t:"battle",attacker:0,defender:1,node:0,terrain:r.terrain??0,result:c,chain:r.chain??1,left:r.left??20},h=s?sf({...d,cause:"showdown"},o,Pu()):null;return Mn?.classList.add("hide"),wo=!0,Qn.init(Vi,!So),await Qn.play(d,o,{cut:h,push:`${c.diff}칸 밀려나요`,close:!1,loot:r.loot,hand:r.hand??null,quick:r.quick??!1,full:r.full}),Mn?.classList.remove("hide"),{seed:t,times:Qn.times.at(-1)}}async function Gw(i,e,t,n,s=1,r){let o=++vn;await He(50),Mo=gr.findIndex(d=>d.id===i),Us=n?.[0]??["C21","C30","C11"],Eo(s),await He(30);let a=je;vn=o+2,n&&n.forEach((d,h)=>{a.players[h].men=d.map(f=>bo.get(f))}),vt.forEach(d=>d.dispose()),vt=a.players.map(d=>new fo(d.men,1.85,gi[d.index],.38)),vt.forEach(d=>Os.add(d.root)),e.forEach((d,h)=>{d&&a.place(h,d[0],d[1])}),Jt=a.players.map(d=>a.nodeOf(d)),vt.forEach((d,h)=>{d.root.position.copy(cl(h,Jt[h])),d.root.scale.setScalar(fh(h))});let l=Rn(s),c=[...t];a.setRng({next:()=>l.next(),state:()=>0,die:d=>c.shift()??l.die(d),int:d=>c.shift()??l.int(d)}),a.order.splice(0,4,0,1,2,3),us(0),Tt.whole=!1,await al(0,400),Et.glow(a.shortcutsAhead(a.players[0])),Wi(0,"내 차례입니다"),await He(900);let u=await sp(Gt,vn,r);return us(0),Et.glow(a.shortcutsAhead(a.players[0])),await He(700),u.map(d=>d.t)}async function Vw(i,e,t,n=1){sl.onclick=null;let s=++vn;await He(50),Mo=gr.findIndex(a=>a.id===i),Us=t?.[0]??["C21","C30","C11"],Eo(n),await He(30);let r=je;vn=s+2,t&&t.forEach((a,l)=>{r.players[l].men=a.map(c=>bo.get(c))}),vt.forEach(a=>a.dispose()),vt=r.players.map(a=>new fo(a.men,1.85,gi[a.index],.38)),vt.forEach(a=>Os.add(a.root)),e.forEach((a,l)=>{a&&r.place(l,a[0],a[1])}),Jt=r.players.map(a=>r.nodeOf(a)),vt.forEach((a,l)=>{a.root.position.copy(cl(l,Jt[l])),a.root.scale.setScalar(fh(l))}),r.order.splice(0,4,0,1,2,3),us(0),Tt.whole=!1,await al(0,400),Et.glow(r.shortcutsAhead(r.players[0])),Wi(0,"내 차례입니다");let o=await op();return Object.assign(window,{__zone:o}),o!==Gt&&Wi(0,qf(o,rp(0),r.rules.gauge)),await sp(o),us(0),o}window.__demo={game:()=>je,aim47b:Vw,where:i=>{let e=vt[i].root.position.clone();return e.y+=1.1*vt[i].root.scale.x,e.project(Bn),[(e.x+1)/2*Fs,(1-e.y)/2*cs]},scene47:Gw,stat:lh,results:ch,clock:Be,times:Qn.times,stage:Qn,askEvade:Hy,bout:zw,run:async(i,e)=>(Mo=gr.findIndex(t=>t.id===i),Us=Ua(ol,new Set,Rn(e)).map(t=>t.id),await Eo(e),ch[ch.length-1]),view:Tt,tally:On,look:bn};for(let i of['40px "Demo Brush"','20px "Demo Body"','40px "East Sea Dokdo"','700 20px "Gowun Batang"'])document.fonts?.load(i,"가").catch(()=>{});yy({men:ol,byId:bo,maps:gr.map((i,e)=>({name:Uy(i),note:Rw[e],cells:i.cells.length,art:`assets/board/${il.id}/g_${i.id.replace(/_v2$/,"")}.webp`,svg:Pw(i)})),start:(i,e)=>{Mo=i,Us=e,hh=!0,Eo()},random:i=>Ua(i,new Set,Rn(Date.now()>>>0)).map(e=>e.id)});var ip=Dt.get("screen");Fi&&!So?Eo():ip&&["home","draw","card","shop","game","party"].includes(ip)?Fn(ip):np();})();
