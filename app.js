"use strict";(()=>{var Tx=Object.defineProperty;var Ax=(i,e,t)=>e in i?Tx(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ue=(i,e,t)=>Ax(i,typeof e!="symbol"?e+"":e,t);var Wp=0,Yh=1,Xp=2;var Ks=1,$p=2,$r=3,ws=0,En=1,Ht=2,js=0,Ts=1,ri=2,Zh=3,Qh=4,qp=5;var er=100,Yp=101,Zp=102,Qp=103,Jp=104,Kp=200,jp=201,em=202,tm=203,Jh=204,Kh=205,nm=206,im=207,sm=208,rm=209,om=210,am=211,lm=212,cm=213,um=214,Fl=0,Ol=1,Bl=2,Dr=3,Hl=4,zl=5,Gl=6,Vl=7,bc=0,hm=1,dm=2,Ci=0,jh=1,ed=2,td=3,ca=4,nd=5,id=6,sd=7;var rd=300,ts=301,As=302,ua=303,ha=304,Nr=1e3,bi=1001,Wl=1002,kt=1003,Mc=1004;var od=1005;var Mn=1006,fm=1007;var tr=1008;var Pn=1009,ad=1010,ld=1011,qr=1012,Sc=1013,oi=1014,zn=1015,ai=1016,Ec=1017,wc=1018,nr=1020,cd=35902,ud=35899,hd=1021,dd=1022,li=1023,Ei=1026,Li=1027,Tc=1028,Ac=1029,Rs=1030,Rc=1031;var Cc=1033,da=33776,fa=33777,pa=33778,ma=33779,Lc=35840,Pc=35841,Ic=35842,Dc=35843,Nc=36196,kc=37492,Uc=37496,Fc=37488,Oc=37489,ga=37490,Bc=37491,Hc=37808,zc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,$c=37814,qc=37815,Yc=37816,Zc=37817,Qc=37818,Jc=37819,Kc=37820,jc=37821,eu=36492,tu=36494,nu=36495,iu=36283,su=36284,xa=36285,ru=36286;var Do=2300,Xl=2301,Nl=2302,Uh=2303,Fh=2400,Oh=2401,Bh=2402;var pm=3200;var ya=0,mm=1,ci="",pn="srgb",No="srgb-linear",ko="linear",bt="srgb";var kl=7680;var gm=519,xm=512,ym=513,_m=514,fd=515,vm=516,bm=517,pd=518,md=519,gd=35044;var xd="300 es",Yn=2e3,kr=2001;function Rx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Cx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cx.Float16Array=Float16Array);function Lx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mm(){let i=Ur("canvas");return i.style.display="block",i}var rp={},Fr=null;function Uo(...i){let e="THREE."+i.shift();Fr?Fr("log",e,...i):console.log(e,...i)}function Sm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Sm(i);let e="THREE."+i.shift();if(Fr)Fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Sm(i);let e="THREE."+i.shift();if(Fr)Fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mi(...i){let e=i.join(" ");e in rp||(rp[e]=!0,Ye(...i))}function Em(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wm={[Fl]:Fl,[Bl]:Gl,[Hl]:Hl,[Dr]:zl,[Ol]:Ol,[Gl]:Bl,[Vl]:Vl,[zl]:Dr},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lh=Math.PI/180,$l=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Px(i,e){return(i%e+e)%e}function ch(i,e,t){return(1-t)*i+t*e}function ou(i){return Math.pow(2,Math.floor(Math.log2(i)))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Am(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Sd=class Sd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sd.prototype.isVector2=!0;var de=Sd,Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*y;m<0&&(h=-h,f=-f,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+y*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ed=class Ed{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(op.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(op.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ed.prototype.isVector3=!0;var C=Ed,uh=new C,op=new Vt,wd=class wd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],M=s[1],A=s[4],E=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*y+a*M+l*T,r[3]=o*m+a*A+l*S,r[6]=o*g+a*E+l*x,r[1]=c*y+u*M+d*T,r[4]=c*m+u*A+d*S,r[7]=c*g+u*E+d*x,r[2]=h*y+f*M+p*T,r[5]=h*m+f*A+p*S,r[8]=h*g+f*E+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wd.prototype.isMatrix3=!0;var tt=wd,hh=new tt,ap=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ix(){let i={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[No]:{primaries:e,whitePoint:n,transfer:ko,toXYZ:ap,fromXYZ:lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:ap,fromXYZ:lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var ft=Ix();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Ur("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dx=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Nx=0,fh=new C,mn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=Mn,o=tr,a=li,l=Pn,c=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Cs(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=rd;mn.DEFAULT_ANISOTROPY=1;var Td=class Td{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,E=(f+1)/2,T=(g+1)/2,S=(u+h)/4,x=(d+y)/4,b=(p+m)/4;return A>E&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=x/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Td.prototype.isVector4=!0;var Mt=Td,Yl=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vc=class vc{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,y,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,y=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kx,e,Ux)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ds.crossVectors(n,Un),ds.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ds.crossVectors(n,Un)),ds.normalize(),il.crossVectors(Un,ds),s[0]=ds.x,s[4]=il.x,s[8]=Un.x,s[1]=ds.y,s[5]=il.y,s[9]=Un.y,s[2]=ds.z,s[6]=il.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],M=n[3],A=n[7],E=n[11],T=n[15],S=s[0],x=s[4],b=s[8],P=s[12],R=s[1],k=s[5],O=s[9],N=s[13],B=s[2],$=s[6],Z=s[10],W=s[14],U=s[3],F=s[7],V=s[11],j=s[15];return r[0]=o*S+a*R+l*B+c*U,r[4]=o*x+a*k+l*$+c*F,r[8]=o*b+a*O+l*Z+c*V,r[12]=o*P+a*N+l*W+c*j,r[1]=u*S+d*R+h*B+f*U,r[5]=u*x+d*k+h*$+f*F,r[9]=u*b+d*O+h*Z+f*V,r[13]=u*P+d*N+h*W+f*j,r[2]=p*S+y*R+m*B+g*U,r[6]=p*x+y*k+m*$+g*F,r[10]=p*b+y*O+m*Z+g*V,r[14]=p*P+y*N+m*W+g*j,r[3]=M*S+A*R+E*B+T*U,r[7]=M*x+A*k+E*$+T*F,r[11]=M*b+A*O+E*Z+T*V,r[15]=M*P+A*N+E*W+T*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],M=l*f-c*h,A=a*f-c*d,E=a*h-l*d,T=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(y*M-m*A+g*E)-n*(p*M-m*T+g*S)+s*(p*A-y*T+g*x)-r*(p*E-y*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],M=t*a-n*o,A=t*l-s*o,E=t*c-r*o,T=n*l-s*a,S=n*c-r*a,x=s*c-r*l,b=u*y-d*p,P=u*m-h*p,R=u*g-f*p,k=d*m-h*y,O=d*g-f*y,N=h*g-f*m,B=M*N-A*O+E*k+T*R-S*P+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/B;return e[0]=(a*N-l*O+c*k)*$,e[1]=(s*O-n*N-r*k)*$,e[2]=(y*x-m*S+g*T)*$,e[3]=(h*S-d*x-f*T)*$,e[4]=(l*R-o*N-c*P)*$,e[5]=(t*N-s*R+r*P)*$,e[6]=(m*E-p*x-g*A)*$,e[7]=(u*x-h*E+f*A)*$,e[8]=(o*O-a*R+c*b)*$,e[9]=(n*R-t*O-r*b)*$,e[10]=(p*S-y*E+g*M)*$,e[11]=(d*E-u*S-f*M)*$,e[12]=(a*P-o*k-l*b)*$,e[13]=(t*k-n*P+s*b)*$,e[14]=(y*A-p*T-m*M)*$,e[15]=(u*T-d*A+h*M)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,y=o*u,m=o*d,g=a*d,M=l*c,A=l*u,E=l*d,T=n.x,S=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(f+E)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(f-E)*S,s[5]=(1-(h+g))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+A)*x,s[9]=(m-M)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let c=1/o,u=1/a,d=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Yn)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===kr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Yn)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===kr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vc.prototype.isMatrix4=!0;var pt=vc,pr=new C,ei=new pt,kx=new C(0,0,0),Ux=new C(1,1,1),ds=new C,il=new C,Un=new C,cp=new pt,up=new Vt,Ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return up.setFromEuler(this),this.setFromQuaternion(up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fx=0,hp=new C,mr=new Vt,Wi=new pt,sl=new C,bo=new C,Ox=new C,Bx=new Vt,dp=new C(1,0,0),fp=new C(0,1,0),pp=new C(0,0,1),mp={type:"added"},Hx={type:"removed"},gr={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,nn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Ti,n=new Vt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new tt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(dp,e)}rotateY(e){return this.rotateOnAxis(fp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return hp.copy(e).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dp,e)}translateY(e){return this.translateOnAxis(fp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(bo,sl,this.up):Wi.lookAt(sl,bo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Wi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),gr.child=e,this.dispatchEvent(gr),gr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,Ox),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=e}};nn.DEFAULT_UP=new C(0,1,0);var Pt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Px(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xh(o,r,e+1/3),this.g=xh(o,r,e),this.b=xh(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Rm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return ft.workingToColorSpace(fn.copy(this),e),Math.round(ct(fn.r*255,0,255))*65536+Math.round(ct(fn.g*255,0,255))*256+Math.round(ct(fn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=pn){ft.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Hs),ti.s===0&&(ti.h=Hs.h),Hs.s===0&&(Hs.h=ti.h);let n=ch(ti.h,Hs.h,t),s=ch(ti.s,Hs.s,t),r=ch(ti.l,Hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new qe;qe.NAMES=Rm;var Bo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gs=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new C,Xi=new C,yh=new C,$i=new C,xr=new C,yr=new C,gp=new C,_h=new C,vh=new C,bh=new C,Mh=new Mt,Sh=new Mt,Eh=new Mt,Hr=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Xi.subVectors(n,t),yh.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Xi),l=ni.dot(yh),c=Xi.dot(Xi),u=Xi.dot(yh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),Mh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,n),Eh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Xi.subVectors(e,t),ni.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ni.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),yr.subVectors(r,n),_h.subVectors(e,n);let l=xr.dot(_h),c=yr.dot(_h);if(l<=0&&c<=0)return t.copy(n);vh.subVectors(e,s);let u=xr.dot(vh),d=yr.dot(vh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(xr,o);bh.subVectors(e,r);let f=xr.dot(bh),p=yr.dot(bh);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(yr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return gp.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(gp,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mo),ol.subVectors(this.max,Mo),_r.subVectors(e.a,Mo),vr.subVectors(e.b,Mo),br.subVectors(e.c,Mo),!wh(Gx,_r,vr,br,ol)))return!1;fs.subVectors(vr,_r),ps.subVectors(br,vr),zs.subVectors(_r,br);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-zs.z,zs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,zs.z,0,-zs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-zs.y,zs.x,0];return wh(t,_r,vr,br,ol)?(al.crossVectors(fs,ps),t=[al.x,al.y,al.z],wh(t,_r,vr,br,ol)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new C,new C,new C,new C,new C,new C,new C,new C],ii=new C,rl=new Ai,_r=new C,vr=new C,br=new C,fs=new C,ps=new C,zs=new C,Mo=new C,ol=new C,al=new C,Gs=new C,Gx=[1,0,0,0,1,0,0,0,1];function wh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var qt=new C,ll=new de,Vx=0,An=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.array)}};var Ho=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zo=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wx=new Ai,So=new C,Th=new C,xs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Th)),this.expandByPoint(So.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xx=0,qn=new pt,Ah=new nn,Mr=new C,Fn=new Ai,Eo=new Ai,_i=new C,cl=new C,ul=new C,sn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?zo:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(cl.addVectors(this.boundingBox.min,Fn.min),ul.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cl),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(cl.addVectors(Fn.min,Eo.min),ul.addVectors(Fn.max,Eo.max),Fn.expandByPoint(cl),Fn.expandByPoint(ul)):(Fn.expandByPoint(Eo.min),Fn.expandByPoint(Eo.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_i.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(e,c),_i.add(Mr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let u=new C,d=new C,h=new C,f=new de,p=new de,y=new de,m=new C,g=new C;function M(P,R,k){c[P]=c[R]=c[k]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,k),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),y.fromBufferAttribute(r,k),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let O=1/(p.x*y.y-y.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(O),a[P].add(m),a[R].add(m),a[k].add(m),l[P].add(g),l[R].add(g),l[k].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,R=A.length;P<R;++P){let k=A[P],O=k.start,N=k.count;for(let B=O,$=Math.min(e.count,O+N);B<$;B+=3)M(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new C,T=new C,S=new C,x=new C;function b(P){S.fromBufferAttribute(s,P),x.copy(S);let R=a[P];E.copy(R),E.sub(S.multiplyScalar(S.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),T.crossVectors(x,R);let O=T.dot(l[P])<0?-1:1;o.setXYZW(P,E.x,E.y,E.z,O)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new An(h,u,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gd,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new C,Go=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?au(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.data.array)}},Rh=new C,$x=new C,qx=new tt,si=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rh.subVectors(n,t).cross($x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qx.getNormalMatrix(e),s=this.coplanarPoint(Rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yx=0,Ri=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Ts,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Kh,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=class extends Ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sr,wo=new C,Er=new C,wr=new C,Tr=new de,To=new de,Cm=new pt,hl=new C,Ao=new C,dl=new C,yp=new de,Ch=new de,_p=new de,ys=class extends nn{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ql(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Go(n,3,0,!1)),Sr.setAttribute("uv",new Go(n,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Cm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fl(hl.set(-.5,-.5,0),wr,o,Er,s,r),fl(Ao.set(.5,-.5,0),wr,o,Er,s,r),fl(dl.set(.5,.5,0),wr,o,Er,s,r),yp.set(0,0),Ch.set(1,0),_p.set(1,1);let a=e.ray.intersectTriangle(hl,Ao,dl,!1,wo);if(a===null&&(fl(Ao.set(-.5,.5,0),wr,o,Er,s,r),Ch.set(0,1),a=e.ray.intersectTriangle(hl,dl,Ao,!1,wo),a===null))return;let l=e.ray.origin.distanceTo(wo);l<e.near||l>e.far||t.push({distance:l,point:wo.clone(),uv:Hr.getInterpolation(wo,hl,Ao,dl,yp,Ch,_p,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function fl(i,e,t,n,s,r){Tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Tr.x-s*Tr.y,To.y=s*Tr.x+r*Tr.y):To.copy(Tr),i.copy(e),i.x+=To.x,i.y+=To.y,i.applyMatrix4(Cm)}var Yi=new C,Lh=new C,pl=new C,ml=new C,Jl=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(Lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lh).addScaledVector(pl,h),f}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,A=n.z-o.z,E=Math.abs(l),T=Math.abs(c),S=Math.abs(u),x,b,P,R,k,O,N,B,$,Z,W,U;if(E>=T&&E>=S?(P=l,O=d,$=p,U=g,l>=0?(x=c,b=u,R=h,k=f,N=y,B=m,Z=M,W=A):(x=u,b=c,R=f,k=h,N=m,B=y,Z=A,W=M)):T>=S?(P=c,O=h,$=y,U=M,c>=0?(x=u,b=l,R=f,k=d,N=m,B=p,Z=A,W=g):(x=l,b=u,R=d,k=f,N=p,B=m,Z=g,W=A)):(P=u,O=f,$=m,U=A,u>=0?(x=l,b=c,R=d,k=h,N=p,B=y,Z=g,W=M):(x=c,b=l,R=h,k=d,N=y,B=p,Z=M,W=g)),P===0)return null;let F=x/P,V=b/P,j=1/P,oe=R-F*O,Le=k-V*O,H=N-F*$,re=B-V*$,ye=Z-F*U,we=W-V*U,fe=ye*re-we*H,De=oe*we-Le*ye,ne=H*Le-re*oe;if(s){if(fe<0||De<0||ne<0)return null}else if((fe<0||De<0||ne<0)&&(fe>0||De>0||ne>0))return null;let ie=fe+De+ne;if(ie===0)return null;let me=j*(fe*O+De*$+ne*U);return(ie>0?me<0:me>0)?null:this.at(me/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vp=new pt,Vs=new Jl,gl=new xs,bp=new C,xl=new C,yl=new C,_l=new C,Mp=new C,Sp=new C,Ep=new C,vl=new de,bl=new de,Ml=new de,Ph=new Mt,Sl=new Mt,wp=new C,El=new C,We=class extends nn{constructor(e=new sn,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Sl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Ph.fromBufferAttribute(o[c],t),a?Sl.addScaledVector(Ph,d):Sl.addScaledVector(Ph.sub(n),d))}n.add(Sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(gl.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(gl,bp)===null||Vs.origin.distanceToSquared(bp)>(e.far-e.near)**2))&&(vp.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(vp),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,T=A;E<T;E+=3){let S=a.getX(E),x=a.getX(E+1),b=a.getX(E+2);s=wl(this,g,e,n,c,u,d,S,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let M=a.getX(m),A=a.getX(m+1),E=a.getX(m+2);s=wl(this,o,e,n,c,u,d,M,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,T=A;E<T;E+=3){let S=E,x=E+1,b=E+2;s=wl(this,g,e,n,c,u,d,S,x,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let M=m,A=m+1,E=m+2;s=wl(this,o,e,n,c,u,d,M,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zx(i,e,t,n,s,r,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ws,a),l===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:i}}function wl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,xl),i.getVertexAttribute("position",l,yl),i.getVertexAttribute("position",c,_l);let u=Zx(i,e,t,n,xl,yl,_l,wp);if(u){let d=new C;Hr.getBarycoord(wp,xl,yl,_l,d),s&&(i.getVertexAttribute("uv",a,vl),i.getVertexAttribute("uv",l,bl),i.getVertexAttribute("uv",c,Ml),u.uv=new de().addScaledVector(vl,d.x).addScaledVector(bl,d.y).addScaledVector(Ml,d.z)),r&&(i.getVertexAttribute("uv1",a,vl),i.getVertexAttribute("uv1",l,bl),i.getVertexAttribute("uv1",c,Ml),u.uv1=new de().addScaledVector(vl,d.x).addScaledVector(bl,d.y).addScaledVector(Ml,d.z)),o&&(i.getVertexAttribute("normal",a,Mp),i.getVertexAttribute("normal",l,Sp),i.getVertexAttribute("normal",c,Ep),u.normal=new C().addScaledVector(Mp,d.x).addScaledVector(Sp,d.y).addScaledVector(Ep,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};Hr.getNormal(xl,yl,_l,h.normal),u.face=h,u.barycoord=d}return u}var _s=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=kt,u=kt,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vo=class extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new pt,Tp=new pt,Tl=[],Ap=new Ai,Qx=new pt,Ro=new We,Co=new xs,Ji=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ap.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Co.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Tp.multiplyMatrices(n,Ar),Ro.matrixWorld=Tp,Ro.raycast(e,Tl);for(let o=0,a=Tl.length;o<a;o++){let l=Tl[o];l.instanceId=r,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,Tc,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new xs,Jx=new de(.5,.5),Al=new C,vs=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],M=r[12],A=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,g-p,T-M).normalize(),s[1].setComponents(c+o,f+u,g+p,T+M).normalize(),s[2].setComponents(c+a,f+d,g+y,T+A).normalize(),s[3].setComponents(c-a,f-d,g-y,T-A).normalize(),n)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,f-h,g-m,T-E).normalize();else if(s[4].setComponents(c-l,f-h,g-m,T-E).normalize(),t===Yn)s[5].setComponents(c+l,f+h,g+m,T+E).normalize();else if(t===kr)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Jx.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Al.x=s.normal.x>0?e.max.x:e.min.x,Al.y=s.normal.y>0?e.max.y:e.min.y,Al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rp=new pt,Kl=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(Rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wo=class extends mn{constructor(e=[],t=ts,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends mn{constructor(e,t,n=oi,s,r,o,a=kt,l=kt,c,u=Ei,d=1){if(u!==Ei&&u!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends Ki{constructor(e,t=oi,n=ts,s,r,o=kt,a=kt,l,c=Ei){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qo=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function p(y,m,g,M,A,E,T,S,x,b,P){let R=E/x,k=T/b,O=E/2,N=T/2,B=S/2,$=x+1,Z=b+1,W=0,U=0,F=new C;for(let V=0;V<Z;V++){let j=V*k-N;for(let oe=0;oe<$;oe++){let Le=oe*R-O;F[y]=Le*M,F[m]=j*A,F[g]=B,c.push(F.x,F.y,F.z),F[y]=0,F[m]=0,F[g]=S>0?1:-1,u.push(F.x,F.y,F.z),d.push(oe/x),d.push(1-V/b),W+=1}}for(let V=0;V<b;V++)for(let j=0;j<x;j++){let oe=h+j+$*V,Le=h+j+$*(V+1),H=h+(j+1)+$*(V+1),re=h+(j+1)+$*V;l.push(oe,Le,re),l.push(Le,H,re),U+=6}a.addGroup(f,U,P),f+=U,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ji=class i extends sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class i extends sn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],m=n/2,g=0;M(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function M(){let E=new C,T=new C,S=0,x=(t-e)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,k=R*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,B=N*l+a,$=Math.sin(B),Z=Math.cos(B);T.x=k*$,T.y=-R*n+m,T.z=k*Z,d.push(T.x,T.y,T.z),E.set($,x,Z).normalize(),h.push(E.x,E.y,E.z),f.push(N,1-R),P.push(p++)}y.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=y[P][b],k=y[P+1][b],O=y[P+1][b+1],N=y[P][b+1];(e>0||P!==0)&&(u.push(R,k,N),S+=3),(t>0||P!==r-1)&&(u.push(k,O,N),S+=3)}c.addGroup(g,S,0),g+=S}function A(E){let T=p,S=new de,x=new C,b=0,P=E===!0?e:t,R=E===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let k=p;for(let O=0;O<=s;O++){let B=O/s*l+a,$=Math.cos(B),Z=Math.sin(B);x.x=P*Z,x.y=m*R,x.z=P*$,d.push(x.x,x.y,x.z),h.push(0,R,0),S.x=$*.5+.5,S.y=Z*.5*R+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let N=T+O,B=k+O;E===!0?u.push(B,B+1,N):u.push(B+1,B,N),b+=3}c.addGroup(g,b,E===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xs=class i extends Cn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new pt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jl=class extends zr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Cp=new C,Lp=new C,Ih=new yd,Dh=new yd,Nh=new yd,ec=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Lp.subVectors(s[0],s[1]).add(s[0]),c=Lp);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Cp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Ih.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,y,m),Dh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,y,m),Nh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Dh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Nh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Ih.calc(l),Dh.calc(l),Nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Kx(i,e){let t=1-i;return t*t*e}function jx(i,e){return 2*(1-i)*i*e}function ey(i,e){return i*i*e}function Po(i,e,t,n){return Kx(i,e)+jx(i,t)+ey(i,n)}function ty(i,e){let t=1-i;return t*t*t*e}function ny(i,e){let t=1-i;return 3*t*t*i*e}function iy(i,e){return 3*(1-i)*i*i*e}function sy(i,e){return i*i*i*e}function Io(i,e,t,n,s){return ty(i,e)+ny(i,t)+iy(i,n)+sy(i,s)}var Yo=class extends Bn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends Bn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y),Io(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Bn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends Bn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Bn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Bn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y),Po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Pp(a,l.x,c.x,u.x,d.x),Pp(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Hh=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:ec,CubicBezierCurve:Yo,CubicBezierCurve3:tc,EllipseCurve:zr,LineCurve:Zo,LineCurve3:nc,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:ic,SplineCurve:Jo}),sc=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},es=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qo(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Yo(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new zr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$s=class extends es{constructor(e){super(e),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new es().fromJSON(s))}return this}};function ry(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=uy(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ko(r,o,t,a,l,c,0),o}function Lm(i,e,t,n,s){let r;if(s===by(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ip(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ip(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(ea(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(i,e,t,n,s,r,o){if(!i)return;!o&&r&&my(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ay(i,n,s,r):oy(i)){e.push(l.i,i.i,c.i),ea(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ly(qs(i),e),Ko(i,e,t,n,s,r,2)):o===2&&cy(i,e,t,n,s,r):Ko(qs(i),e,t,n,s,r,1);break}}}function oy(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Lo(s,a,r,l,o,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ay(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),y=Math.max(a,l,c),m=Math.max(u,d,h),g=zh(f,p,e,t,n),M=zh(y,m,e,t,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=g&&E&&E.z<=M;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Lo(a,u,l,d,c,h,A.x,A.y)&&Nt(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=f&&E.x<=y&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Lo(a,u,l,d,c,h,E.x,E.y)&&Nt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Lo(a,u,l,d,c,h,A.x,A.y)&&Nt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=M;){if(E.x>=f&&E.x<=y&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Lo(a,u,l,d,c,h,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function ly(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&Im(n,t,t.next,s)&&jo(n,s)&&jo(s,n)&&(e.push(n.i,t.i,s.i),ea(t),ea(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function cy(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yy(o,a)){let l=Dm(o,a);o=qs(o,o.next),l=qs(l,l.next),Ko(o,e,t,n,s,r,0),Ko(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function uy(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Lm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xy(c))}s.sort(hy);for(let r=0;r<s.length;r++)t=dy(s[r],t);return t}function hy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dy(i,e){let t=fy(i,e);if(!t)return e;let n=Dm(t,i);return qs(n,n.next),qs(t,t.next)}function fy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);jo(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&py(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function py(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function my(i,e,t,n){let s=i;do s.z===0&&(s.z=zh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gy(s)}function gy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function zh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pm(i,e,t,n,s,r,o,a)}function yy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_y(i,e)&&(jo(i,e)&&jo(e,i)&&vy(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Gr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function Im(i,e,t,n){let s=Cl(Nt(i,e,t)),r=Cl(Nt(i,e,n)),o=Cl(Nt(t,n,i)),a=Cl(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Rl(i,t,e)||r===0&&Rl(i,n,e)||o===0&&Rl(t,i,n)||a===0&&Rl(t,e,n))}function Rl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cl(i){return i>0?1:i<0?-1:0}function _y(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Im(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jo(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function vy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dm(i,e){let t=Gh(i.i,i.x,i.y),n=Gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ip(i,e,t,n){let s=Gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function by(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vh=class{static triangulate(e,t,n=2){return ry(e,t,n)}},Si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dp(e),Np(n,e);let o=e.length;t.forEach(Dp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Np(n,t[l]);let a=Vh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Np(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ta=class i extends sn{constructor(e=new $s([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:My,A,E=!1,T,S,x,b;if(g){A=g.getSpacedPoints(u),E=!0,h=!1;let q=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,q),S=new C,x=new C,b=new C}h||(m=0,f=0,p=0,y=0);let P=a.extractPoints(c),R=P.shape,k=P.holes;!Si.isClockWise(R)&&(R=R.reverse());for(let q=0,te=k.length;q<te;q++){let se=k[q];Si.isClockWise(se)&&(k[q]=se.reverse())}function N(q){let se=10000000000000001e-36,pe=q[0];for(let ge=1;ge<=q.length;ge++){let Je=ge%q.length,Fe=q[Je],ot=Fe.x-pe.x,ht=Fe.y-pe.y,xt=ot*ot+ht*ht,D=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(pe.x),Math.abs(pe.y)),Xt=se*D*D;if(xt<=Xt){q.splice(Je,1),ge--;continue}pe=Fe}}N(R),k.forEach(N);let B=k.length,$=R;for(let q=0;q<B;q++){let te=k[q];R=R.concat(te)}function Z(q,te,se){return te||$e("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(te,se)}let W=R.length;function U(q,te,se){let pe,ge,Je,Fe=q.x-te.x,ot=q.y-te.y,ht=se.x-q.x,xt=se.y-q.y,D=Fe*Fe+ot*ot,Xt=Fe*xt-ot*ht;if(Math.abs(Xt)>Number.EPSILON){let at=Math.sqrt(D),Tt=Math.sqrt(ht*ht+xt*xt),_e=te.x-ot/at,Ft=te.y+Fe/at,Xe=se.x-xt/Tt,et=se.y+ht/Tt,w=((Xe-_e)*xt-(et-Ft)*ht)/(Fe*xt-ot*ht);pe=_e+Fe*w-q.x,ge=Ft+ot*w-q.y;let _=pe*pe+ge*ge;if(_<=2)return new de(pe,ge);Je=Math.sqrt(_/2)}else{let at=!1;Fe>Number.EPSILON?ht>Number.EPSILON&&(at=!0):Fe<-Number.EPSILON?ht<-Number.EPSILON&&(at=!0):Math.sign(ot)===Math.sign(xt)&&(at=!0),at?(pe=-ot,ge=Fe,Je=Math.sqrt(D)):(pe=Fe,ge=ot,Je=Math.sqrt(D/2))}return new de(pe/Je,ge/Je)}let F=[];for(let q=0,te=$.length,se=te-1,pe=q+1;q<te;q++,se++,pe++)se===te&&(se=0),pe===te&&(pe=0),F[q]=U($[q],$[se],$[pe]);let V=[],j,oe=F.concat();for(let q=0,te=B;q<te;q++){let se=k[q];j=[];for(let pe=0,ge=se.length,Je=ge-1,Fe=pe+1;pe<ge;pe++,Je++,Fe++)Je===ge&&(Je=0),Fe===ge&&(Fe=0),j[pe]=U(se[pe],se[Je],se[Fe]);V.push(j),oe=oe.concat(j)}let Le;if(m===0)Le=Si.triangulateShape($,k);else{let q=[],te=[];for(let se=0;se<m;se++){let pe=se/m,ge=f*Math.cos(pe*Math.PI/2),Je=p*Math.sin(pe*Math.PI/2)+y;for(let Fe=0,ot=$.length;Fe<ot;Fe++){let ht=Z($[Fe],F[Fe],Je);De(ht.x,ht.y,-ge),pe===0&&q.push(ht)}for(let Fe=0,ot=B;Fe<ot;Fe++){let ht=k[Fe];j=V[Fe];let xt=[];for(let D=0,Xt=ht.length;D<Xt;D++){let at=Z(ht[D],j[D],Je);De(at.x,at.y,-ge),pe===0&&xt.push(at)}pe===0&&te.push(xt)}}Le=Si.triangulateShape(q,te)}let H=Le.length,re=p+y;for(let q=0;q<W;q++){let te=h?Z(R[q],oe[q],re):R[q];E?(x.copy(T.normals[0]).multiplyScalar(te.x),S.copy(T.binormals[0]).multiplyScalar(te.y),b.copy(A[0]).add(x).add(S),De(b.x,b.y,b.z)):De(te.x,te.y,0)}for(let q=1;q<=u;q++)for(let te=0;te<W;te++){let se=h?Z(R[te],oe[te],re):R[te];E?(x.copy(T.normals[q]).multiplyScalar(se.x),S.copy(T.binormals[q]).multiplyScalar(se.y),b.copy(A[q]).add(x).add(S),De(b.x,b.y,b.z)):De(se.x,se.y,d/u*q)}for(let q=m-1;q>=0;q--){let te=q/m,se=f*Math.cos(te*Math.PI/2),pe=p*Math.sin(te*Math.PI/2)+y;for(let ge=0,Je=$.length;ge<Je;ge++){let Fe=Z($[ge],F[ge],pe);De(Fe.x,Fe.y,d+se)}for(let ge=0,Je=k.length;ge<Je;ge++){let Fe=k[ge];j=V[ge];for(let ot=0,ht=Fe.length;ot<ht;ot++){let xt=Z(Fe[ot],j[ot],pe);E?De(xt.x,xt.y+A[u-1].y,A[u-1].x+se):De(xt.x,xt.y,d+se)}}}ye(),we();function ye(){let q=s.length/3;if(h){let te=0,se=W*te;for(let pe=0;pe<H;pe++){let ge=Le[pe];ne(ge[2]+se,ge[1]+se,ge[0]+se)}te=u+m*2,se=W*te;for(let pe=0;pe<H;pe++){let ge=Le[pe];ne(ge[0]+se,ge[1]+se,ge[2]+se)}}else{for(let te=0;te<H;te++){let se=Le[te];ne(se[2],se[1],se[0])}for(let te=0;te<H;te++){let se=Le[te];ne(se[0]+W*u,se[1]+W*u,se[2]+W*u)}}n.addGroup(q,s.length/3-q,0)}function we(){let q=s.length/3,te=0;fe($,te),te+=$.length;for(let se=0,pe=k.length;se<pe;se++){let ge=k[se];fe(ge,te),te+=ge.length}n.addGroup(q,s.length/3-q,1)}function fe(q,te){let se=q.length;for(;--se>=0;){let pe=se,ge=se-1;ge<0&&(ge=q.length-1);for(let Je=0,Fe=u+m*2;Je<Fe;Je++){let ot=W*Je,ht=W*(Je+1),xt=te+pe+ot,D=te+ge+ot,Xt=te+ge+ht,at=te+pe+ht;ie(xt,D,Xt,at)}}}function De(q,te,se){l.push(q),l.push(te),l.push(se)}function ne(q,te,se){me(q),me(te),me(se);let pe=s.length/3,ge=M.generateTopUV(n,s,pe-3,pe-2,pe-1);he(ge[0]),he(ge[1]),he(ge[2])}function ie(q,te,se,pe){me(q),me(te),me(pe),me(te),me(se),me(pe);let ge=s.length/3,Je=M.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);he(Je[0]),he(Je[1]),he(Je[3]),he(Je[1]),he(Je[2]),he(Je[3])}function me(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function he(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hh[s.type]().fromJSON(s)),new i(n,e.options)}},My={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-d),new de(h,1-p),new de(y,1-g)]:[new de(a,1-l),new de(u,1-d),new de(f,1-p),new de(m,1-g)]}};function Sy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rn=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let A=0;A<c;A++){let E=A*d-r;p.push(E,-M,0),y.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let A=M+c*g,E=M+c*(g+1),T=M+1+c*(g+1),S=M+1+c*g;f.push(A,E,S),f.push(E,T,S)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},na=class i extends sn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new C,p=new de;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let M=g+m,A=M,E=M+n+1,T=M+n+2,S=M+1;a.push(A,E,S),a.push(E,T,S)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ys=class i extends sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let M=[],A=g/n,E=o+A*a,T=e*Math.cos(E),S=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let P=b/t,R=s+P*r;d.x=-S*Math.cos(R),d.y=T,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(P+x,1-A),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let A=u[g][M+1],E=u[g][M],T=u[g+1][M],S=u[g+1][M+1];(g!==0||o>0)&&f.push(A,E,S),(g!==n-1||l<Math.PI)&&f.push(E,T,S)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(y,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new C,f=new C,p=new C;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,E=(s+1)*y+m;l.push(g,M,E),l.push(M,A,E)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kp(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ey(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Nm={clone:ir,merge:gn},wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wy,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rc=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var on=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oc=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=e,a=2*t-n;break;case Bh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=e,l=2*n-t;break;case Bh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,M=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,A=(-1-f)*m+(1.5+f)*y+.5*p,E=f*m-f*y;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+M*o[c+T]+A*o[l+T]+E*o[d+T];return r}},cc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},uc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hc=class extends Ms{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=f*h+p*2,M=d[g],A=d[g+1],E=e*h+p*2,T=u[E],S=u[E+1],x=Ry(n,t,M,T,s);r[p]=km(x,y,A,S,m)}return r}};function km(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ay(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ry(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=km(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ay(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ll(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case Xl:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case Uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return Uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ll(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ll(this.settings)&&(Fp(this.settings.inTangents,e),Fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Lx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Up(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Xl;var Ss=class extends Hn{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Do;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="color";var fc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};fc.prototype.ValueTypeName="number";var pc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Hn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Do;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};mc.prototype.ValueTypeName="vector";var Ul={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Op(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Op(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Op(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Um=new gc,Vr=class{constructor(e){this.manager=e!==void 0?e:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,xc=class extends Vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ul.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Cr.get(o);d===void 0&&(d=[],Cr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Ur("img");function l(){u(),t&&t(this);let d=Cr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ul.remove(`image:${e}`);let h=Cr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ul.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var sa=class extends Vr{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new xc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Wr=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zs=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kh=new pt,Bp=new C,Hp=new C,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bp),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new C,Il=new Vt,vi=new C,oa=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Il,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pl,Il,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new C,zp=new de,Gp=new de,tn=class extends oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Gp),t.subVectors(Gp,zp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wh=class extends ra{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Qs=class extends Wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},aa=class extends oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends ra{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lr=-90,Pr=1,Xr=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Lr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new tn(Lr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new tn(Lr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new tn(Lr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new tn(Lr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new tn(Lr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vd="\\[\\]\\.:\\/",Cy=new RegExp("["+vd+"]","g"),bd="[^"+vd+"]",Ly="[^"+vd.replace("\\.","")+"]",Py=/((?:WC+[\/:])*)/.source.replace("WC",bd),Iy=/(WCOD+)?/.source.replace("WCOD",Ly),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),ky=new RegExp("^"+Py+Iy+Dy+Ny+"$"),Uy=["material","materials","bones","map"],Dl=["__proto__","constructor","prototype"],$h=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dl.includes(n)||Dl.includes(t.objectIndex)||Dl.includes(s)||Dl.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=$h;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yE=new Float32Array(1);var Ad=class Ad{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ad.prototype.isMatrix2=!0;var qh=Ad,Vp=new de,_c=class{constructor(e=new de(1/0,1/0),t=new de(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var la=class{constructor(){this.type="ShapePath",this.color=new qe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new es,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,d=c.length;for(let h=0,f=d-1;h<d;f=h++){let p=c[h],y=c[f];p.y>l.y!=y.y>l.y&&l.x<(y.x-p.x)*(l.y-p.y)/(y.y-p.y)+p.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new de);if(e(u,l))return u;let d=u.y,h=[],f=l.length;for(let p=0;p<f;p++){let y=l[p],m=l[(p+1)%f];if(y.y>d!=m.y>d){let g=y.x+(d-y.y)*(m.x-y.x)/(m.y-y.y);h.push(g)}}return h.length>1&&(h.sort((p,y)=>p-y),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ye('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=Si.area(c);if(u===0)continue;let d=new _c;for(let h=0;h<c.length;h++)d.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let d=l-1;d>=0;d--){let h=r[d];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new $s;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let u=new es;u.curves=l.subPath.curves,c.holes.push(u)}return o}};function Md(i,e,t,n){let s=Fy(n);switch(t){case hd:return i*e;case Tc:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case Rs:return i*e*2/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case dd:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Nc:case kc:case Fc:case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uc:case ga:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case iu:case su:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xa:case ru:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fy(i){switch(i){case Pn:case ad:return{byteLength:1,components:1};case qr:case ld:case ai:return{byteLength:2,components:1};case Ec:case wc:return{byteLength:2,components:4};case oi:case Sc:case zn:return{byteLength:4,components:1};case cd:case ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function s0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function By(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zy=`#ifdef USE_ALPHAHASH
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
#endif`,Gy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$y=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
#endif`,Zy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jy=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c_=`#define PI 3.141592653589793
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
} // validated`,u_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P_=`#ifdef USE_ANISOTROPY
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
#endif`,I_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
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
#endif`,F_=`uniform sampler2D dfgLUT;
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
}`,O_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z_=`#if defined( USE_POINTS_UV )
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
#endif`,Q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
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
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform float backgroundBlurriness;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,o1=`#define NORMAL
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
}`,a1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,d1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Hy,alphahash_pars_fragment:zy,alphamap_fragment:Gy,alphamap_pars_fragment:Vy,alphatest_fragment:Wy,alphatest_pars_fragment:Xy,aomap_fragment:$y,aomap_pars_fragment:qy,batching_pars_vertex:Yy,batching_vertex:Zy,begin_vertex:Qy,beginnormal_vertex:Jy,bsdfs:Ky,iridescence_fragment:jy,bumpmap_pars_fragment:e_,clipping_planes_fragment:t_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:o_,color_pars_vertex:a_,color_vertex:l_,common:c_,defaultnormal_vertex:u_,displacementmap_pars_vertex:h_,displacementmap_vertex:d_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:x_,envmap_common_pars_fragment:y_,envmap_pars_fragment:__,envmap_pars_vertex:v_,envmap_physical_pars_fragment:P_,envmap_vertex:b_,fog_vertex:M_,fog_pars_vertex:S_,fog_fragment:E_,fog_pars_fragment:w_,gradientmap_pars_fragment:T_,lightmap_pars_fragment:A_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:L_,lights_toon_fragment:I_,lights_toon_pars_fragment:D_,lights_phong_fragment:N_,lights_phong_pars_fragment:k_,lights_physical_fragment:U_,lights_physical_pars_fragment:F_,lights_fragment_begin:O_,lights_fragment_maps:B_,lights_fragment_end:H_,lightprobes_pars_fragment:z_,logdepthbuf_fragment:G_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:X_,map_fragment:$_,map_pars_fragment:q_,map_particle_fragment:Y_,map_particle_pars_fragment:Z_,metalnessmap_fragment:Q_,metalnessmap_pars_fragment:J_,morphinstance_vertex:K_,morphcolor_vertex:j_,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:ov,normal_vertex:av,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:xv,dithering_pars_fragment:yv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Mv,shadowmap_vertex:Sv,shadowmask_pars_fragment:Ev,skinbase_vertex:wv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:Lv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Iv,transmission_fragment:Dv,transmission_pars_fragment:Nv,uv_pars_fragment:kv,uv_pars_vertex:Uv,uv_vertex:Fv,worldpos_vertex:Ov,background_vert:Bv,background_frag:Hv,backgroundCube_vert:zv,backgroundCube_frag:Gv,cube_vert:Vv,cube_frag:Wv,depth_vert:Xv,depth_frag:$v,distance_vert:qv,distance_frag:Yv,equirect_vert:Zv,equirect_frag:Qv,linedashed_vert:Jv,linedashed_frag:Kv,meshbasic_vert:jv,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:o1,meshphong_vert:a1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:u1,meshtoon_vert:h1,meshtoon_frag:d1,points_vert:f1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:y1},ba=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:js});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===tr&&(t.minFilter=Mn),new Xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},uu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new We(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hu(i,e,t){return new ba(i,{minFilter:tr,generateMipmaps:e,type:ai,colorSpace:No,depthBuffer:t})}function Qr(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:En,blending:js,depthTest:!1,depthWrite:!1})}function Fm(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Om(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _1=256,Bm=256,v1=512,Ld=class{constructor(e){this._cubeMapGenerator=new uu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ou(6/r),16),_1),a=Math.min(2*o,Bm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hu(o,!1,!1),n.texture.minFilter=Mn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=b1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===As?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ou(s),Bm),v1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function b1(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ii={basic:{uniforms:gn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new qe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:gn([Ce.common,Ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:gn([Ce.lights,Ce.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ii.physical={uniforms:gn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var lu={r:0,b:0,g:0},M1=new pt,r0=new tt;r0.set(-1,0,0,0,1,0,0,0,1);function S1(i,e,t,n,s,r){let o=new qe(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ts||x===As||x===ua||x===ha)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Ld(i)),x.renderTarget=p.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let S=!1,x=y(T);x===null?A(o,a):x&&x.isColor&&(A(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new We(new Rn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:ir(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(r0),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new rn(2,2),new Ln({name:"BackgroundMaterial",uniforms:ir(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,S){T.getRGB(lu,_d(i)),t.buffers.color.setClear(lu.r,lu.g,lu.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:g,addToRenderList:M,dispose:E}}function E1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(k,O,N,B,$){let Z=!1,W=d(k,B,N,O);r!==W&&(r=W,c(r.object)),Z=f(k,B,N,$),Z&&p(k,B,N,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,E(k,O,N,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function d(k,O,N,B){let $=B.wireframe===!0,Z=n[O.id];Z===void 0&&(Z={},n[O.id]=Z);let W=k.isInstancedMesh===!0?k.id:0,U=Z[W];U===void 0&&(U={},Z[W]=U);let F=U[N.id];F===void 0&&(F={},U[N.id]=F);let V=F[$];return V===void 0&&(V=h(l()),F[$]=V),V}function h(k){let O=[],N=[],B=[];for(let $=0;$<t;$++)O[$]=0,N[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:B,object:k,attributes:{},index:null}}function f(k,O,N,B){let $=r.attributes,Z=O.attributes,W=0,U=N.getAttributes();for(let F in U)if(U[F].location>=0){let j=$[F],oe=Z[F];if(oe===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(oe=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(oe=k.instanceColor)),j===void 0||j.attribute!==oe||oe&&j.data!==oe.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function p(k,O,N,B){let $={},Z=O.attributes,W=0,U=N.getAttributes();for(let F in U)if(U[F].location>=0){let j=Z[F];j===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(j=k.instanceColor));let oe={};oe.attribute=j,j&&j.data&&(oe.data=j.data),$[F]=oe,W++}r.attributes=$,r.attributesNum=W,r.index=B}function y(){let k=r.newAttributes;for(let O=0,N=k.length;O<N;O++)k[O]=0}function m(k){g(k,0)}function g(k,O){let N=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;N[k]=1,B[k]===0&&(i.enableVertexAttribArray(k),B[k]=1),$[k]!==O&&(i.vertexAttribDivisor(k,O),$[k]=O)}function M(){let k=r.newAttributes,O=r.enabledAttributes;for(let N=0,B=O.length;N<B;N++)O[N]!==k[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function A(k,O,N,B,$,Z,W){W===!0?i.vertexAttribIPointer(k,O,N,$,Z):i.vertexAttribPointer(k,O,N,B,$,Z)}function E(k,O,N,B){y();let $=B.attributes,Z=N.getAttributes(),W=O.defaultAttributeValues;for(let U in Z){let F=Z[U];if(F.location>=0){let V=$[U];if(V===void 0&&(U==="instanceMatrix"&&k.instanceMatrix&&(V=k.instanceMatrix),U==="instanceColor"&&k.instanceColor&&(V=k.instanceColor)),V!==void 0){let j=V.normalized,oe=V.itemSize,Le=e.get(V);if(Le===void 0)continue;let H=Le.buffer,re=Le.type,ye=Le.bytesPerElement,we=re===i.INT||re===i.UNSIGNED_INT||V.gpuType===Sc;if(V.isInterleavedBufferAttribute){let fe=V.data,De=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ne=V.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)g(F.location+ie,fe.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ie=0;ie<F.locationSize;ie++)m(F.location+ie);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ie=0;ie<F.locationSize;ie++)A(F.location+ie,oe/F.locationSize,re,j,De*ye,(ne+oe/F.locationSize*ie)*ye,we)}else{if(V.isInstancedBufferAttribute){for(let fe=0;fe<F.locationSize;fe++)g(F.location+fe,V.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let fe=0;fe<F.locationSize;fe++)m(F.location+fe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let fe=0;fe<F.locationSize;fe++)A(F.location+fe,oe/F.locationSize,re,j,oe*ye,oe/F.locationSize*fe*ye,we)}}else if(W!==void 0){let j=W[U];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}M()}function T(){P();for(let k in n){let O=n[k];for(let N in O){let B=O[N];for(let $ in B){let Z=B[$];for(let W in Z)u(Z[W].object),delete Z[W];delete B[$]}}delete n[k]}}function S(k){if(n[k.id]===void 0)return;let O=n[k.id];for(let N in O){let B=O[N];for(let $ in B){let Z=B[$];for(let W in Z)u(Z[W].object),delete Z[W];delete B[$]}}delete n[k.id]}function x(k){for(let O in n){let N=n[O];for(let B in N){let $=N[B];if($[k.id]===void 0)continue;let Z=$[k.id];for(let W in Z)u(Z[W].object),delete Z[W];delete $[k.id]}}}function b(k){for(let O in n){let N=n[O],B=k.isInstancedMesh===!0?k.id:0,$=N[B];if($!==void 0){for(let Z in $){let W=$[Z];for(let U in W)u(W[U].object),delete W[U];delete $[Z]}delete N[B],Object.keys(N).length===0&&delete n[O]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function w1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function T1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==zn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,maxSamples:T,samples:S}}function A1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new si,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,A=M*4,E=g.clippingState||null;l.value=E,E=u(p,h,A,f);for(let T=0;T!==A;++T)E[T]=t[T];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,E=f;A!==y;++A,E+=4)o.copy(d[A]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Hm=256,R1=3,C1=20,o0=256,a0=16,L1=3,P1=new C,I1=new qe,Zr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=P1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(I1));let m=new Xr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hm,ou(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===As?this._setSize(e.image.length===0?Hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hu(e,!1,!1),n=Math.log2(e)-R1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=N1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/a0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-L1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(o0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function D1(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function N1(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function k1(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C1}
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
	`)}function U1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ua||f===ha)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new ba(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ua||f===ha,y=f===ts||f===As;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Zr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Zr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ua?h.mapping=ts:f===ha&&(h.mapping=As),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function F1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function O1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,A=m.count>=65535?zo:Ho,E=new A(Math.ceil(M/3)*6,1),T=E.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,P=0;b<M;b+=3){let R=x[b+0],k=x[b+1],O=x[b+2];T[P++]=R,T[P++]=k,T[P++]=k,T[P++]=O,T[P++]=O,T[P++]=R}}else{g=m.version;for(let x=0,b=0;x<M;x+=3){let P=x+0,R=x+1,k=x+2;T[b++]=P,T[b++]=R,T[b++]=R,T[b++]=k,T[b++]=k,T[b++]=P}}E.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,E)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function B1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function H1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z1(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let E=a.attributes.position.count*A,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let S=new Float32Array(E*T*4*d),x=new Fo(S,E,T,d);x.type=zn,x.needsUpdate=!0;let b=A*4;for(let R=0;R<d;R++){let k=m[R],O=g[R],N=M[R],B=E*T*4*R;for(let $=0;$<k.count;$++){let Z=$*b;f===!0&&(s.fromBufferAttribute(k,$),S[B+Z+0]=s.x,S[B+Z+1]=s.y,S[B+Z+2]=s.z,S[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(O,$),S[B+Z+4]=s.x,S[B+Z+5]=s.y,S[B+Z+6]=s.z,S[B+Z+7]=0),y===!0&&(s.fromBufferAttribute(N,$),S[B+Z+8]=s.x,S[B+Z+9]=s.y,S[B+Z+10]=s.z,S[B+Z+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new de(E,T)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function G1(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var V1={[jh]:"LINEAR_TONE_MAPPING",[ed]:"REINHARD_TONE_MAPPING",[td]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function W1(i,e,t,n,s,r){let o=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new sn;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(u,d),f=new aa(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,M=null,A=[],E=!1,T=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){A=S,E=A.length>0&&A[0].isRenderPass===!0;let x=o.width,b=o.height;A.length>0&&a===null&&(a=new On(x,b,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new On(x,b,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ki(x,b),r===!0&&(c.format=Li,c.type=nr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let k=A[R];k.setSize&&k.setSize(x,b),P&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ci&&A.length===0)return!1;if(M=x,x!==null){let b=x.width,P=x.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return E===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ci,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let P=o,R=a;for(let k=0;k<A.length;k++){let O=A[k];O.enabled!==!1&&(O.render(S,R,P,b),O.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,d.defines={},ft.getTransfer(p)===bt&&(d.defines.SRGB_TRANSFER="");let k=V1[y];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(M),S.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var l0=new mn,c0=new Ki(1,1),u0=new $o(1),h0=new Fo,d0=new Zl,f0=new Wo,zm=[],Gm=[],Vm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zm[s];if(r===void 0&&(r=new Float32Array(s),zm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fu(i,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Xm.set(n),i.uniformMatrix2fv(this.addr,!1,Xm),Kt(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Wm.set(n),i.uniformMatrix3fv(this.addr,!1,Wm),Kt(t,n)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Vm.set(n),i.uniformMatrix4fv(this.addr,!1,Vm),Kt(t,n)}}function K1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function nb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function pu(i){return i.version===0&&(i.compareFunction=md,i.needsUpdate=!0),i}function ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pu(c0):r=l0,t.setTexture2D(e||r,s)}function ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||d0,s)}function lb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pu(u0):r=f0,t.setTextureCube(e||r,s)}function cb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||h0,s)}function ub(i){switch(i){case 5126:return X1;case 35664:return $1;case 35665:return q1;case 35666:return Y1;case 35674:return Z1;case 35675:return Q1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return j1;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function hb(i,e){i.uniform1fv(this.addr,e)}function db(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function fb(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function pb(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function mb(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gb(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xb(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yb(i,e){i.uniform1iv(this.addr,e)}function _b(i,e){i.uniform2iv(this.addr,e)}function vb(i,e){i.uniform3iv(this.addr,e)}function bb(i,e){i.uniform4iv(this.addr,e)}function Mb(i,e){i.uniform1uiv(this.addr,e)}function Sb(i,e){i.uniform2uiv(this.addr,e)}function Eb(i,e){i.uniform3uiv(this.addr,e)}function wb(i,e){i.uniform4uiv(this.addr,e)}function Tb(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=pu(c0):o=l0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ab(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||d0,r[o])}function Rb(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=pu(u0):o=f0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Cb(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||h0,r[o])}function Lb(i){switch(i){case 5126:return hb;case 35664:return db;case 35665:return fb;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return yb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return bb;case 5125:return Mb;case 36294:return Sb;case 36295:return Eb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}var Pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ub(t.type)}},Id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lb(t.type)}},Dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function $m(i,e){i.seq.push(e),i.map[e.id]=e}function Pb(i,e,t){let n=i.name,s=n.length;for(Rd.lastIndex=0;;){let r=Rd.exec(n),o=Rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$m(t,c===void 0?new Pd(a,i,e):new Id(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Dd(a),$m(t,d)),t=d}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Pb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ib=37297,Db=0;function Nb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ym=new tt;function kb(i){ft._getMatrix(Ym,ft.workingColorSpace,i);let e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ko:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nb(i.getShaderSource(e),a)}else return r}function Ub(i,e){let t=kb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fb={[jh]:"Linear",[ed]:"Reinhard",[td]:"Cineon",[ca]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function Ob(i,e){let t=Fb[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cu=new C;function Bb(){ft.getLuminanceCoefficients(cu);let i=cu.x.toFixed(4),e=cu.y.toFixed(4),t=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function zb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function va(i){return i!==""}function Qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(i){return i.replace(Vb,Wb)}function Wb(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nd(t)}var Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(Xb,$b)}function $b(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qb={[Ks]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function Yb(i){return qb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zb={[As]:"ENVMAP_MODE_REFRACTION"};function Qb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jb={[bc]:"ENVMAP_BLENDING_MULTIPLY",[hm]:"ENVMAP_BLENDING_MIX",[dm]:"ENVMAP_BLENDING_ADD"};function Kb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jb[i.combine]||"ENVMAP_BLENDING_NONE"}function jb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Qb(t),d=Kb(t),h=Hb(t),f=zb(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(va).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(va).join(`
`),m.length>0&&(m+=`
`)):(y=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Ub("linearToOutputTexel",t.outputColorSpace),Bb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),o=Nd(o),o=Qm(o,t),o=Jm(o,t),a=Nd(a),a=Qm(a,t),a=Jm(a,t),o=Km(o),a=Km(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+y+o,A=g+m+a,E=qm(s,s.VERTEX_SHADER,M),T=qm(s,s.FRAGMENT_SHADER,A);s.attachShader(p,E),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(T)||"",B=k.trim(),$=O.trim(),Z=N.trim(),W=!0,U=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,T);else{let F=Zm(s,E,"vertex"),V=Zm(s,T,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+F+`
`+V)}else B!==""?Ye("WebGLProgram: Program Info Log:",B):($===""||Z==="")&&(U=!1);U&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:$,prefix:y},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(E),s.deleteShader(T),x=new Yr(s,p),b=Gb(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Ib)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Db++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=T,this}var eM=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ud(e),t.set(e,n)),n}},Ud=class{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}};function tM(i){return i===Rs||i===ga||i===xa}function nM(i,e,t,n,s,r){let o=new Oo,a=new kd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,R,k,O){let N=R.fog,B=k.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||$,Z),U=h[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,j=V!==void 0?V.length:0,oe=0;B.morphAttributes.position!==void 0&&(oe=1),B.morphAttributes.normal!==void 0&&(oe=2),B.morphAttributes.color!==void 0&&(oe=3);let Le,H,re,ye;if(U){let Re=Ii[U];Le=Re.vertexShader,H=Re.fragmentShader}else{Le=x.vertexShader,H=x.fragmentShader;let Re=a.getVertexShaderStage(x),st=a.getFragmentShaderStage(x);a.update(x,Re,st),re=Re.id,ye=st.id}let we=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,ne=k.isBatchedMesh===!0,ie=!!x.map,me=!!x.matcap,he=!!W,q=he&&W.isPMREMTexture===!0,te=!!x.aoMap,se=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Je=!!x.displacementMap,Fe=!!x.emissiveMap,ot=!!x.metalnessMap,ht=!!x.roughnessMap,xt=x.anisotropy>0,D=x.clearcoat>0,Xt=x.diffuseRoughness>0,at=x.dispersion>0,Tt=x.retroreflectivity>0,_e=x.iridescence>0,Ft=x.sheen>0,Xe=x.transmission>0,et=xt&&!!x.anisotropyMap,w=D&&!!x.clearcoatMap,_=D&&!!x.clearcoatNormalMap,z=D&&!!x.clearcoatRoughnessMap,ae=Xt&&!!x.diffuseRoughnessMap,ee=_e&&!!x.iridescenceMap,ve=_e&&!!x.iridescenceThicknessMap,Me=Ft&&!!x.sheenColorMap,J=Ft&&!!x.sheenRoughnessMap,K=!!x.specularMap,be=!!x.specularColorMap,Ne=!!x.specularIntensityMap,L=Xe&&!!x.transmissionMap,Q=Xe&&!!x.thicknessMap,le=!!x.gradientMap,xe=!!x.alphaMap,Te=x.alphaTest>0,Ae=!!x.alphaHash,Ze=!!x.extensions,ce=Ci;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ce=i.toneMapping);let nt=q?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ze={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:H,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:ne,batchingColor:ne&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ie,matcap:me,envMap:he,envMapMode:he&&W.mapping,envMapPMREM:q,envMapMaxLod:q?nt.length-1:null,envMapSize:q?nt[0].width:null,aoMap:te,lightMap:se,bumpMap:pe,normalMap:ge,displacementMap:Je,emissiveMap:Fe,normalMapObjectSpace:ge&&x.normalMapType===mm,normalMapTangentSpace:ge&&x.normalMapType===ya,packedNormalMap:ge&&x.normalMapType===ya&&tM(x.normalMap.format),metalnessMap:ot,roughnessMap:ht,anisotropy:xt,anisotropyMap:et,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:Xt,diffuseRoughnessMap:ae,dispersion:at,retroreflection:Tt,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:ve,sheen:Ft,sheenColorMap:Me,sheenRoughnessMap:J,specularMap:K,specularColorMap:be,specularIntensityMap:Ne,transmission:Xe,transmissionMap:L,thicknessMap:Q,gradientMap:le,opaque:x.transparent===!1&&x.blending===Ts&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:Te,alphaHash:Ae,combine:x.combine,mapUv:ie&&f(x.map.channel),aoMapUv:te&&f(x.aoMap.channel),lightMapUv:se&&f(x.lightMap.channel),bumpMapUv:pe&&f(x.bumpMap.channel),normalMapUv:ge&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:ot&&f(x.metalnessMap.channel),roughnessMapUv:ht&&f(x.roughnessMap.channel),anisotropyMapUv:et&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:be&&f(x.specularColorMap.channel),specularIntensityMapUv:Ne&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:xe&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ge||xt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(ie||xe),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:ie&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ht,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let b=h[x.type],P;if(b){let R=Ii[b];P=Nm.clone(R.uniforms)}else P=x.uniforms;return P}function A(x,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new jb(i,b,x,s),c.push(P),u.set(b,P)),P}function E(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:S}}function iM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function e0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function t0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,y,m,g){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=o(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,f,p,y,m,g,M){M.reversedDepth===!0&&(m=-m);let A=a(h,f,p,y,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(h,f,p,y,m,g){let M=a(h,f,p,y,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||sM),n.length>1&&n.sort(f||e0),s.length>1&&s.sort(f||e0)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function rM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new t0,i.set(n,[o])):s>=r.length?(o=new t0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function oM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new qe};break;case"SpotLight":t={position:new C,direction:new C,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function aM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lM=0;function cM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uM(i){let e=new oM,t=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new pt,o=new pt;function a(c){let u=0,d=0,h=0,f=0,p=0,y=0,m=0,g=0,M=0,A=0,E=0,T=0,S=0,x=0,b=0,P=0;c.sort(cM);for(let k=0,O=c.length;k<O;k++){let N=c[k],B=N.color,$=N.intensity,Z=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Rs?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*$,d+=B.g*$,h+=B.b*$;else if(N.isSunLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,V=t.get(N);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=W;let j=F.getViewportCount();for(let oe=0;oe<j;oe++)n.sunShadowMatrix[y+oe]=F.getMatrix(oe),n.sunShadowCascade[y+oe]=F._cascadeData[oe];y+=j,p++}n.sun[f]=U,f++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,V=t.get(N);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=U,m++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(B).multiplyScalar($),U.distance=Z,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[M]=U;let F=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,F.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[M]=F.matrix,N.castShadow){let V=t.get(N);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=W,x++}M++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(B).multiplyScalar($),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=U,A++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let F=N.shadow,V=t.get(N);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=U,g++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar($),U.groundColor.copy(N.groundColor).multiplyScalar($),n.hemi[E]=U,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==A||R.hemiLength!==E||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=A,R.hemiLength=E,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,n.version=lM++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let E=c[M];if(E.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(g),d++}else if(E.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(E.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(E.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function n0(i){let e=new uM(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function hM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new n0(i),e.set(s,[a])):r>=o.length?(a=new n0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,pM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],mM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],i0=new pt,_a=new C,Cd=new C;function gM(i,e,t){let n=new vs,s=new de,r=new de,o=new Mt,a=new oc,l=new ac,c={},u=t.maxTextureSize,d={[ws]:En,[En]:ws,[Ht]:Ht},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:dM,fragmentShader:fM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$p&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),O=i.state;O.setBlending(js),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=S.length;B<$;B++){let Z=S[B],W=Z.shadow;if(W===void 0){Ye("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let U=W.getFrameExtents();s.multiply(U),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,W.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=F,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===$r){if(Z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new On(s.x,s.y,{format:Rs,type:ai,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new Ki(s.x,s.y,zn),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=Ei,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=kt,W.map.depthTexture.magFilter=kt}else Z.isPointLight?(W.map=new ba(s.x),W.map.depthTexture=new $o(s.x,oi)):(W.map=new On(s.x,s.y),W.map.depthTexture=new Ki(s.x,s.y,oi)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=Ei,this.type===Ks?(W.map.depthTexture.compareFunction=F?pd:fd,W.map.depthTexture.minFilter=Mn,W.map.depthTexture.magFilter=Mn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=kt,W.map.depthTexture.magFilter=kt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let V=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,b);let j=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let oe=0;oe<V;oe++){let Le=W.getCamera(oe);if(Z.isPointLight){let H=W.camera,re=W.matrix,ye=Z.distance||H.far;ye!==H.far&&(H.far=ye,H.updateProjectionMatrix()),_a.setFromMatrixPosition(Z.matrixWorld),H.position.copy(_a),Cd.copy(H.position),Cd.add(pM[oe]),H.up.copy(mM[oe]),H.lookAt(Cd),H.updateMatrixWorld(),re.makeTranslation(-_a.x,-_a.y,-_a.z),i0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W._frustum.setFromProjectionMatrix(i0,H.coordinateSystem,H.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(W.map),i.clear());let H=W.getViewport(oe);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),O.viewport(o)}n=W.getFrustum(oe),E(x,b,Le,Z,j,this.type)}W.isPointLightShadow!==!0&&this.type===$r&&M(W,b),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,k)};function M(S,x){let b=e.update(y);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new On(s.x,s.y,{format:Rs,type:ai}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,f,y,null)}function A(S,x,b,P){let R=null,k=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)R=k;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,N=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let $=B[N];$===void 0&&($=R.clone(),B[N]=$,x.addEventListener("dispose",T)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,P===$r?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function E(S,x,b,P,R,k){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===$r)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=e.update(S),$=S.material;if(Array.isArray($)){let Z=B.groups;for(let W=0,U=Z.length;W<U;W++){let F=Z[W],V=$[F.materialIndex];if(V&&V.visible){let j=A(S,V,P,k);S.onBeforeShadow(i,S,x,b,B,j,F),i.renderBufferDirect(b,null,B,j,S,F),S.onAfterShadow(i,S,x,b,B,j,F)}}}else if($.visible){let Z=A(S,$,P,k);S.onBeforeShadow(i,S,x,b,B,Z,null),i.renderBufferDirect(b,null,B,Z,S,null),S.onAfterShadow(i,S,x,b,B,Z,null)}}let N=S.children;for(let B=0,$=N.length;B<$;B++)E(N[B],x,b,P,R,k)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function xM(i,e){function t(){let L=!1,Q=new Mt,le=null,xe=new Mt(0,0,0,0);return{setMask:function(Te){le!==Te&&!L&&(i.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){L=Te},setClear:function(Te,Ae,Ze,ce,nt){nt===!0&&(Te*=ce,Ae*=ce,Ze*=ce),Q.set(Te,Ae,Ze,ce),xe.equals(Q)===!1&&(i.clearColor(Te,Ae,Ze,ce),xe.copy(Q))},reset:function(){L=!1,le=null,xe.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,le=null,xe=null,Te=null;return{setReversed:function(Ae){if(Q!==Ae){let Ze=e.get("EXT_clip_control");Ae?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Q=Ae;let ce=Te;Te=null,this.setClear(ce)}},getReversed:function(){return Q},setTest:function(Ae){Ae?fe(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(Ae){le!==Ae&&!L&&(i.depthMask(Ae),le=Ae)},setFunc:function(Ae){if(Q&&(Ae=wm[Ae]),xe!==Ae){switch(Ae){case Fl:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){Te!==Ae&&(Te=Ae,Q&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){L=!1,le=null,xe=null,Te=null,Q=!1}}}function s(){let L=!1,Q=null,le=null,xe=null,Te=null,Ae=null,Ze=null,ce=null,nt=null;return{setTest:function(ze){L||(ze?fe(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(ze){Q!==ze&&!L&&(i.stencilMask(ze),Q=ze)},setFunc:function(ze,Re,st){(le!==ze||xe!==Re||Te!==st)&&(i.stencilFunc(ze,Re,st),le=ze,xe=Re,Te=st)},setOp:function(ze,Re,st){(Ae!==ze||Ze!==Re||ce!==st)&&(i.stencilOp(ze,Re,st),Ae=ze,Ze=Re,ce=st)},setLocked:function(ze){L=ze},setClear:function(ze){nt!==ze&&(i.clearStencil(ze),nt=ze)},reset:function(){L=!1,Q=null,le=null,xe=null,Te=null,Ae=null,Ze=null,ce=null,nt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,m=!1,g=null,M=null,A=null,E=null,T=null,S=null,x=null,b=new qe(0,0,0),P=0,R=!1,k=null,O=null,N=null,B=null,$=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,U=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=U>=2);let V=null,j={},oe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),H=new Mt().fromArray(oe),re=new Mt().fromArray(Le);function ye(L,Q,le,xe){let Te=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(L,Ae),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<le;Ze++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Q+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ae}let we={};we[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Dr),ge(!1),Je(Yh),fe(i.CULL_FACE),se(js);function fe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function De(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ne(L,Q){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Q&&h[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),h[i.DRAW_FRAMEBUFFER]=Q,h[i.READ_FRAMEBUFFER]=Q,!0):h[L]===Q?!1:(i.bindFramebuffer(L,Q),h[L]=Q,!0)}function ie(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function me(L,Q){let le=p,xe=!1;if(L){le=f.get(Q),le===void 0&&(le=[],f.set(Q,le));let Te=L.textures;if(le.length!==Te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ze=Te.length;Ae<Ze;Ae++)le[Ae]=i.COLOR_ATTACHMENT0+Ae;le.length=Te.length,xe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,xe=!0);xe&&i.drawBuffers(le)}function he(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let q={[er]:i.FUNC_ADD,[Yp]:i.FUNC_SUBTRACT,[Zp]:i.FUNC_REVERSE_SUBTRACT};q[Qp]=i.MIN,q[Jp]=i.MAX;let te={[Kp]:i.ZERO,[jp]:i.ONE,[em]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[om]:i.SRC_ALPHA_SATURATE,[sm]:i.DST_COLOR,[nm]:i.DST_ALPHA,[tm]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[rm]:i.ONE_MINUS_DST_COLOR,[im]:i.ONE_MINUS_DST_ALPHA,[am]:i.CONSTANT_COLOR,[lm]:i.ONE_MINUS_CONSTANT_COLOR,[cm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function se(L,Q,le,xe,Te,Ae,Ze,ce,nt,ze){if(L===js){m===!0&&(De(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),L!==qp){if(L!==g||ze!==R){if((M!==er||T!==er)&&(i.blendEquation(i.FUNC_ADD),M=er,T=er),ze)switch(L){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",L);break}else switch(L){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",L);break}A=null,E=null,S=null,x=null,b.set(0,0,0),P=0,g=L,R=ze}return}Te=Te||Q,Ae=Ae||le,Ze=Ze||xe,(Q!==M||Te!==T)&&(i.blendEquationSeparate(q[Q],q[Te]),M=Q,T=Te),(le!==A||xe!==E||Ae!==S||Ze!==x)&&(i.blendFuncSeparate(te[le],te[xe],te[Ae],te[Ze]),A=le,E=xe,S=Ae,x=Ze),(ce.equals(b)===!1||nt!==P)&&(i.blendColor(ce.r,ce.g,ce.b,nt),b.copy(ce),P=nt),g=L,R=!1}function pe(L,Q){L.side===Ht?De(i.CULL_FACE):fe(i.CULL_FACE);let le=L.side===En;Q&&(le=!le),ge(le),L.blending===Ts&&L.transparent===!1?se(js):se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;a.setTest(xe),xe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ot(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function Je(L){L!==Wp?(fe(i.CULL_FACE),L!==O&&(L===Yh?i.cullFace(i.BACK):L===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),O=L}function Fe(L){L!==N&&(W&&i.lineWidth(L),N=L)}function ot(L,Q,le){L?(fe(i.POLYGON_OFFSET_FILL),(B!==Q||$!==le)&&(B=Q,$=le,o.getReversed()&&(Q=-Q,le=-le),i.polygonOffset(Q,le))):De(i.POLYGON_OFFSET_FILL)}function ht(L){L?fe(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function xt(L){L===void 0&&(L=i.TEXTURE0+Z-1),V!==L&&(i.activeTexture(L),V=L)}function D(L,Q,le){le===void 0&&(V===null?le=i.TEXTURE0+Z-1:le=V);let xe=j[le];xe===void 0&&(xe={type:void 0,texture:void 0},j[le]=xe),(xe.type!==L||xe.texture!==Q)&&(V!==le&&(i.activeTexture(le),V=le),i.bindTexture(L,Q||we[L]),xe.type=L,xe.texture=Q)}function Xt(){let L=j[V];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function _e(){try{i.texSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function w(){try{i.texStorage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function _(){try{i.texStorage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function z(){try{i.texImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function ae(){try{i.texImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function ee(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function ve(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function Me(L){H.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function J(L){re.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),re.copy(L))}function K(L,Q){let le=c.get(Q);le===void 0&&(le=new WeakMap,c.set(Q,le));let xe=le.get(L);xe===void 0&&(xe=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,xe,xe),le.set(L,xe))}function be(L,Q,le){let Te=c.get(Q).get(L);l[Te]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,le),l[Te]=le)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},V=null,j={},h={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,M=null,A=null,E=null,T=null,S=null,x=null,b=new qe(0,0,0),P=0,R=!1,k=null,O=null,N=null,B=null,$=null,H.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:De,bindFramebuffer:ne,getBoundFramebuffer:ie,drawBuffers:me,useProgram:he,setBlending:se,setMaterial:pe,setFlipSided:ge,setCullFace:Je,setLineWidth:Fe,setPolygonOffset:ot,setScissorTest:ht,activeTexture:xt,bindTexture:D,unbindTexture:Xt,compressedTexImage2D:at,compressedTexImage3D:Tt,texImage2D:z,texImage3D:ae,pixelStorei:ve,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:be,texStorage2D:w,texStorage3D:_,texSubImage2D:_e,texSubImage3D:Ft,compressedTexSubImage2D:Xe,compressedTexSubImage3D:et,scissor:Me,viewport:J,reset:Ne}}function yM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(w=>p.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return m?new OffscreenCanvas(w,_):Ur("canvas")}function M(w,_,z){let ae=1,ee=et(w);if((ee.width>z||ee.height>z)&&(ae=z/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ve=Math.floor(ae*ee.width),Me=Math.floor(ae*ee.height);h===void 0&&(h=g(ve,Me));let J=_?g(ve,Me):h;return J.width=ve,J.height=Me,J.getContext("2d").drawImage(w,0,0,ve,Me),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ve+"x"+Me+")."),J}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function A(w){return w.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,_,z,ae,ee,ve=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Me;ae&&(Me=e.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&Me&&(J=Me.R16_EXT),z===i.SHORT&&Me&&(J=Me.R16_SNORM_EXT)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),_===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&Me&&(J=Me.RG16_EXT),z===i.SHORT&&Me&&(J=Me.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_SHORT&&Me&&(J=Me.RGB16_EXT),z===i.SHORT&&Me&&(J=Me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){let K=ve?ko:ft.getTransfer(ee);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=K===bt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Me&&(J=Me.RGBA16_EXT),z===i.SHORT&&Me&&(J=Me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(w,_){let z;return w?_===null||_===oi||_===nr?z=i.DEPTH24_STENCIL8:_===zn?z=i.DEPTH32F_STENCIL8:_===qr&&(z=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===oi||_===nr?z=i.DEPTH_COMPONENT24:_===zn?z=i.DEPTH_COMPONENT32F:_===qr&&(z=i.DEPTH_COMPONENT16),z}function b(w,_){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==kt&&w.minFilter!==Mn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function P(w){let _=new WeakRef(w);n.get(w).__ref=_,p.add(_),y.register(w,_,_)}function R(w){let _=n.get(w).__ref;_!==void 0&&(p.delete(_),y.unregister(_))}function k(w){N(w.target)}function O(w){B(w.target)}function N(w){w.removeEventListener("dispose",k),R(w),Z(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function B(w){w.removeEventListener("dispose",O),R(w),U(w)}function $(){for(let w of p){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?B(_):N(_))}p.clear(),d.clear()}function Z(w){let _=n.get(w);if(_.__webglInit===void 0)return;let z=w.source,ae=f.get(z);if(ae){let ee=ae[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(w),Object.keys(ae).length===0&&f.delete(z)}n.remove(w)}function W(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let z=w.source,ae=f.get(z);delete ae[_.__cacheKey],o.memory.textures--}function U(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&N(z),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let ve=0;ve<_.__webglFramebuffer[ee].length;ve++)i.deleteFramebuffer(_.__webglFramebuffer[ee][ve]);else i.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[ee]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ae=w.textures;for(let ee=0,ve=ae.length;ee<ve;ee++){let Me=n.get(ae[ee]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(ae[ee])}n.remove(w)}let F=0;function V(){F=0}function j(){return F}function oe(w){F=w}function Le(){let w=F;return w>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,w}function H(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function re(w,_){let z=n.get(w);if(w.isVideoTexture&&Ft(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let ae=w.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{se(z,w,_);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function ye(w,_){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){se(z,w,_);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function we(w,_){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){se(z,w,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function fe(w,_){let z=n.get(w);if(w.version>0&&z.__version!==w.version){pe(z,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let De={[Nr]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Wl]:i.MIRRORED_REPEAT},ne={[kt]:i.NEAREST,[Mc]:i.NEAREST_MIPMAP_NEAREST,[od]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[fm]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},ie={[xm]:i.NEVER,[md]:i.ALWAYS,[ym]:i.LESS,[fd]:i.LEQUAL,[_m]:i.EQUAL,[pd]:i.GEQUAL,[vm]:i.GREATER,[bm]:i.NOTEQUAL};function me(w,_){let z=_.magFilter,ae=_.minFilter;if(_.type===zn&&_.format!==Ei&&_.format!==Li&&e.has("OES_texture_float_linear")===!1&&((z!==kt||ae!==kt&&ae!==Mc)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=kt,ae=ae!==kt&&ae!==Mn&&_.mipmaps.length>0?Mc:kt),i.texParameteri(w,i.TEXTURE_WRAP_S,De[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,De[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,De[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ne[z]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ne[ae]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ie[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===kt||_.minFilter!==od&&_.minFilter!==tr||_.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function he(w,_){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",k),P(_));let ae=_.source,ee=f.get(ae);ee===void 0&&(ee={},f.set(ae,ee));let ve=H(_);if(ve!==w.__cacheKey){ee[ve]===void 0&&(ee[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ee[ve].usedTimes++;let Me=ee[w.__cacheKey];Me!==void 0&&(ee[w.__cacheKey].usedTimes--,Me.usedTimes===0&&W(_)),w.__cacheKey=ve,w.__webglTexture=ee[ve].texture}return z}function q(w,_,z){return Math.floor(Math.floor(w/z)/_)}function te(w,_,z,ae){let ve=w.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,ae,_.data);else{ve.sort((Ne,L)=>Ne.start-L.start);let Me=0;for(let Ne=1;Ne<ve.length;Ne++){let L=ve[Me],Q=ve[Ne],le=L.start+L.count,xe=q(Q.start,_.width,4),Te=q(L.start,_.width,4);Q.start<=le+1&&xe===Te&&q(Q.start+Q.count-1,_.width,4)===xe?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++Me,ve[Me]=Q)}ve.length=Me+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ne=0,L=ve.length;Ne<L;Ne++){let Q=ve[Ne],le=Math.floor(Q.start/4),xe=Math.ceil(Q.count/4),Te=le%_.width,Ae=Math.floor(le/_.width),Ze=xe,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,Te,Ae,Ze,ce,z,ae,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function se(w,_,z){let ae=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ae=i.TEXTURE_3D);let ee=he(w,_),ve=_.source;t.bindTexture(ae,w.__webglTexture,i.TEXTURE0+z);let Me=n.get(ve);if(ve.version!==Me.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ce=ft.getPrimaries(ft.workingColorSpace),nt=_.colorSpace===ci?null:ft.getPrimaries(_.colorSpace),ze=_.colorSpace===ci||ce===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let K=M(_.image,!1,s.maxTextureSize);K=Xe(_,K);let be=r.convert(_.format,_.colorSpace),Ne=r.convert(_.type),L=S(_.internalFormat,be,Ne,_.normalized,_.colorSpace,_.isVideoTexture);me(ae,_);let Q,le=_.mipmaps,xe=_.isVideoTexture!==!0,Te=Me.__version===void 0||ee===!0,Ae=ve.dataReady,Ze=b(_,K);if(_.isDepthTexture)L=x(_.format===Li,_.type),Te&&(xe?t.texStorage2D(i.TEXTURE_2D,1,L,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,be,Ne,null));else if(_.isDataTexture)if(le.length>0){xe&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,L,le[0].width,le[0].height);for(let ce=0,nt=le.length;ce<nt;ce++)Q=le[ce],xe?Ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,be,Ne,Q.data):t.texImage2D(i.TEXTURE_2D,ce,L,Q.width,Q.height,0,be,Ne,Q.data);_.generateMipmaps=!1}else xe?(Te&&t.texStorage2D(i.TEXTURE_2D,Ze,L,K.width,K.height),Ae&&te(_,K,be,Ne)):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,be,Ne,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){xe&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,L,le[0].width,le[0].height,K.depth);for(let ce=0,nt=le.length;ce<nt;ce++)if(Q=le[ce],_.format!==li)if(be!==null)if(xe){if(Ae)if(_.layerUpdates.size>0){let ze=Md(Q.width,Q.height,_.format,_.type);for(let Re of _.layerUpdates){let st=Q.data.subarray(Re*ze/Q.data.BYTES_PER_ELEMENT,(Re+1)*ze/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Re,Q.width,Q.height,1,be,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,K.depth,be,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,L,Q.width,Q.height,K.depth,0,Q.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,K.depth,be,Ne,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,L,Q.width,Q.height,K.depth,0,be,Ne,Q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{xe&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,L,le[0].width,le[0].height);for(let ce=0,nt=le.length;ce<nt;ce++)Q=le[ce],_.format!==li?be!==null?xe?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,be,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,L,Q.width,Q.height,0,Q.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,be,Ne,Q.data):t.texImage2D(i.TEXTURE_2D,ce,L,Q.width,Q.height,0,be,Ne,Q.data)}else if(_.isDataArrayTexture)if(xe){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,L,K.width,K.height,K.depth),Ae)if(_.layerUpdates.size>0){let ce=Md(K.width,K.height,_.format,_.type);for(let nt of _.layerUpdates){let ze=K.data.subarray(nt*ce/K.data.BYTES_PER_ELEMENT,(nt+1)*ce/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,K.width,K.height,1,be,Ne,ze)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,be,Ne,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,be,Ne,K.data);else if(_.isData3DTexture)xe?(Te&&t.texStorage3D(i.TEXTURE_3D,Ze,L,K.width,K.height,K.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,be,Ne,K.data)):t.texImage3D(i.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,be,Ne,K.data);else if(_.isFramebufferTexture){if(Te)if(xe)t.texStorage2D(i.TEXTURE_2D,Ze,L,K.width,K.height);else{let ce=K.width,nt=K.height;for(let ze=0;ze<Ze;ze++)t.texImage2D(i.TEXTURE_2D,ze,L,ce,nt,0,be,Ne,null),ce>>=1,nt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ce){ce.appendChild(K),d.add(_),ce.onpaint=st=>{let $t=st.changedElements;for(let Kn of d)$t.includes(Kn.image)&&(Kn.needsUpdate=!0)},ce.requestPaint();return}let nt;try{nt=ce.getElementImageDefaultSize(K)}catch(st){if(st.name!=="InvalidStateError")throw st;ce.requestPaint();return}let ze=Math.ceil(nt.width),Re=Math.ceil(nt.height);if(ze===0||Re===0)return;(Te||w.__width!==ze||w.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=ze,w.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:ze,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(xe&&Te){let ce=et(le[0]);t.texStorage2D(i.TEXTURE_2D,Ze,L,ce.width,ce.height)}for(let ce=0,nt=le.length;ce<nt;ce++)Q=le[ce],xe?Ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,be,Ne,Q):t.texImage2D(i.TEXTURE_2D,ce,L,be,Ne,Q);_.generateMipmaps=!1}else if(xe){if(Te){let ce=et(K);t.texStorage2D(i.TEXTURE_2D,Ze,L,ce.width,ce.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ne,K)}else t.texImage2D(i.TEXTURE_2D,0,L,be,Ne,K);A(_)&&_.mipmapsAutoUpdate===!0&&E(ae),Me.__version=ve.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function pe(w,_,z){if(_.image.length!==6)return;let ae=he(w,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let ve=n.get(ee);if(ee.version!==ve.__version||ae===!0){t.activeTexture(i.TEXTURE0+z);let Me=ft.getPrimaries(ft.workingColorSpace),J=_.colorSpace===ci?null:ft.getPrimaries(_.colorSpace),K=_.colorSpace===ci||Me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,Ne=_.image[0]&&_.image[0].isDataTexture,L=[];for(let Re=0;Re<6;Re++)!be&&!Ne?L[Re]=M(_.image[Re],!0,s.maxCubemapSize):L[Re]=Ne?_.image[Re].image:_.image[Re],L[Re]=Xe(_,L[Re]);let Q=L[0],le=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),Te=S(_.internalFormat,le,xe,_.normalized,_.colorSpace),Ae=_.isVideoTexture!==!0,Ze=ve.__version===void 0||ae===!0,ce=ee.dataReady,nt=b(_,Q);me(i.TEXTURE_CUBE_MAP,_);let ze;if(_.isDepthTexture){if(Te=x(_.format===Li,_.type),Ze)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,Q.width,Q.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,Q.width,Q.height,0,le,xe,null)}else if(be){Ae&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,Q.width,Q.height);for(let Re=0;Re<6;Re++){ze=L[Re].mipmaps;for(let st=0;st<ze.length;st++){let $t=ze[st];_.format!==li?le!==null?Ae?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,0,0,$t.width,$t.height,le,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,Te,$t.width,$t.height,0,$t.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,0,0,$t.width,$t.height,le,xe,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st,Te,$t.width,$t.height,0,le,xe,$t.data)}}}else{if(ze=_.mipmaps,Ae&&Ze){ze.length>0&&nt++;let Re=et(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ne){Ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,L[Re].width,L[Re].height,le,xe,L[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,L[Re].width,L[Re].height,0,le,xe,L[Re].data);for(let st=0;st<ze.length;st++){let Kn=ze[st].image[Re].image;Ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,0,0,Kn.width,Kn.height,le,xe,Kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,Te,Kn.width,Kn.height,0,le,xe,Kn.data)}}else{Ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,le,xe,L[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,le,xe,L[Re]);for(let st=0;st<ze.length;st++){let $t=ze[st];Ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,0,0,le,xe,$t.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,st+1,Te,le,xe,$t.image[Re])}}}A(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ve.__version=ee.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ge(w,_,z,ae,ee,ve){let Me=r.convert(z.format,z.colorSpace),J=r.convert(z.type),K=S(z.internalFormat,Me,J,z.normalized,z.colorSpace),be=n.get(_),Ne=n.get(z);if(Ne.__renderTarget=_,!be.__hasExternalTextures){let L=Math.max(1,_.width>>ve),Q=Math.max(1,_.height>>ve);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ve,K,L,Q,_.depth,0,Me,J,null):t.texImage2D(ee,ve,K,L,Q,0,Me,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,Ne.__webglTexture,0,Tt(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,Ne.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(w,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let ae=_.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,ve=x(_.stencilBuffer,ee),Me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(_),ve,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(_),ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,w)}else{let ae=_.textures;for(let ee=0;ee<ae.length;ee++){let ve=ae[ee],Me=r.convert(ve.format,ve.colorSpace),J=r.convert(ve.type),K=S(ve.internalFormat,Me,J,ve.normalized,ve.colorSpace);_e(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(_),K,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(_),K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(w,_,z){let ae=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(_.depthTexture);ee.__renderTarget=_;let ve=ae?_.depthTexture.image[0]:_.depthTexture.image;(!ee.__webglTexture||ve.width!==_.width||ve.height!==_.height)&&(ve.width=_.width,ve.height=_.height,_.depthTexture.needsUpdate=!0),ae?fe(_.depthTexture,0):re(_.depthTexture,0);let Me=ee.__webglTexture,J=Tt(_),K=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,be=_.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ei)_e(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,K,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,be,K,Me,0);else if(_.depthTexture.format===Li)_e(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,K,Me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,be,K,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(w){let _=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ae){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=ae}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)Fe(_.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?Fe(_.__webglFramebuffer[0],w,0):Fe(_.__webglFramebuffer,w,0);else if(z){_.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ae]),_.__webglDepthbuffer[ae]===void 0)_.__webglDepthbuffer[ae]=i.createRenderbuffer(),Je(_.__webglDepthbuffer[ae],w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=_.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Je(_.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(w,_,z){let ae=n.get(w);_!==void 0&&ge(ae.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ot(w)}function xt(w){let _=w.texture,z=n.get(w),ae=n.get(_);w.addEventListener("dispose",O),P(w);let ee=w.textures,ve=w.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=_.version,o.memory.textures++),ve){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let K=0;K<_.mipmaps.length;K++)z.__webglFramebuffer[J][K]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Me)for(let J=0,K=ee.length;J<K;J++){let be=n.get(ee[J]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&_e(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let be=r.convert(K.format,K.colorSpace),Ne=r.convert(K.type),L=S(K.internalFormat,be,Ne,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),Q=Tt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)ge(z.__webglFramebuffer[J][K],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ge(z.__webglFramebuffer[J],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let J=0,K=ee.length;J<K;J++){let be=ee[J],Ne=n.get(be),L=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ne.__webglTexture),me(L,be),ge(z.__webglFramebuffer,w,be,i.COLOR_ATTACHMENT0+J,L,0),A(be)&&E(L)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ae.__webglTexture),me(J,_),_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)ge(z.__webglFramebuffer[K],w,_,i.COLOR_ATTACHMENT0,J,K);else ge(z.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,J,0);A(_)?E(J):_.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ot(w)}function D(w){let _=w.textures;for(let z=0,ae=_.length;z<ae;z++){let ee=_[z];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let ve=T(w),Me=n.get(ee).__webglTexture;t.bindTexture(ve,Me),E(ve),t.unbindTexture()}}}let Xt=[];function at(w){if(w.samples>0){if(_e(w)===!1){let _=w.textures,z=w.width,ae=w.height,ee=i.COLOR_BUFFER_BIT,ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(w),J=_.length>1;if(J)for(let be=0;be<_.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<_.length;be++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let Ne=n.get(_[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,z,ae,0,0,z,ae,ee,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+be),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Xt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<_.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);let Ne=n.get(_[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Tt(w){return Math.min(s.maxSamples,w.samples)}function _e(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ft(w){let _=o.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function Xe(w,_){let z=w.colorSpace,ae=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==No&&z!==ci&&(ft.getTransfer(z)===bt?(ae!==li||ee!==Pn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",z)),_}function et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=V,this.getTextureUnits=j,this.setTextureUnits=oe,this.setTexture2D=re,this.setTexture2DArray=ye,this.setTexture3D=we,this.setTextureCube=fe,this.rebindTextures=ht,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=$}function _M(i,e){function t(n,s=ci){let r,o=ft.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return i.BYTE;if(n===ld)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===dd)return i.RGB;if(n===li)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Pc||n===Ic||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===kc||n===Uc||n===Fc||n===Oc||n===ga||n===Bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===kc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hc||n===zc||n===Gc||n===Vc||n===Wc||n===Xc||n===$c||n===qc||n===Yc||n===Zc||n===Qc||n===Jc||n===Kc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eu||n===tu||n===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eu)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===su||n===xa||n===ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:vM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Fd,g={},M=t.getContextAttributes(),A=null,E=null,T=[],S=[],x=new de,b=null,P=null,R=new tn;R.viewport=new Mt;let k=new tn;k.viewport=new Mt;let O=[R,k],N=new yc,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let re=T[H];return re===void 0&&(re=new Br,T[H]=re),re.getTargetRaySpace()},this.getControllerGrip=function(H){let re=T[H];return re===void 0&&(re=new Br,T[H]=re),re.getGripSpace()},this.getHand=function(H){let re=T[H];return re===void 0&&(re=new Br,T[H]=re),re.getHandSpace()};function Z(H){let re=S.indexOf(H.inputSource);if(re===-1)return;let ye=T[re];ye!==void 0&&(ye.update(H.inputSource,H.frame,c||o),ye.dispatchEvent({type:H.type,data:H.inputSource}))}function W(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",U);for(let H=0;H<T.length;H++){let re=S[H];re!==null&&(S[H]=null,T[H].disconnect(re))}B=null,$=null,m.reset();for(let H in g)delete g[H];if(e.setRenderTarget(A),f=null,h=null,d=null,s=null,E=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),P!==null){let H=P.camera;H.fov=P.fov,H.zoom=P.zoom,H.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,we=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=M.stencil?Li:Ei,we=M.stencil?nr:oi);let De={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(De),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new On(h.textureWidth,h.textureHeight,{format:li,type:Pn,depthTexture:new Ki(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new On(f.framebufferWidth,f.framebufferHeight,{format:li,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(H){for(let re=0;re<H.removed.length;re++){let ye=H.removed[re],we=S.indexOf(ye);we>=0&&(S[we]=null,T[we].disconnect(ye))}for(let re=0;re<H.added.length;re++){let ye=H.added[re],we=S.indexOf(ye);if(we===-1){for(let De=0;De<T.length;De++)if(De>=S.length){S.push(ye),we=De;break}else if(S[De]===null){S[De]=ye,we=De;break}if(we===-1)break}let fe=T[we];fe&&fe.connect(ye)}}function F(H,re){re===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(re.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let re=H.near,ye=H.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),N.near=k.near=R.near=re,N.far=k.far=R.far=ye,(B!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,$=N.far),N.layers.mask=H.layers.mask|6,R.layers.mask=N.layers.mask&-5,k.layers.mask=N.layers.mask&-3;let we=H.parent,fe=N.cameras;F(N,we);for(let De=0;De<fe.length;De++)F(fe[De],we);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&H.isPerspectiveCamera&&(P={camera:H,fov:H.fov,zoom:H.zoom}),V(H,N,we)};function V(H,re,ye){ye===null?H.matrix.copy(re.matrixWorld):(H.matrix.copy(ye.matrixWorld),H.matrix.invert(),H.matrix.multiply(re.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(re.projectionMatrix),H.projectionMatrixInverse.copy(re.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=$l*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(H){return g[H]};let j=null;function oe(H,re){if(u=re.getViewerPose(c||o),p=re,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let we=!1;ye.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let ie=0;ie<ye.length;ie++){let me=ye[ie],he=null;if(f!==null)he=f.getViewport(me);else{let te=d.getViewSubImage(h,me);he=te.viewport,ie===0&&(e.setRenderTargetTextures(E,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(E))}let q=O[ie];q===void 0&&(q=new tn,q.layers.enable(ie),q.viewport=new Mt,O[ie]=q),q.matrix.fromArray(me.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(me.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(he.x,he.y,he.width,he.height),ie===0&&(N.matrix.copy(q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(q)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ie=d.getDepthInformation(ye[0]);ie&&ie.isValid&&ie.texture&&m.init(ie,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ie=0;ie<ye.length;ie++){let me=ye[ie].camera;if(me){let he=g[me];he||(he=new qo,g[me]=he);let q=d.getCameraImage(me);he.sourceTexture=q}}}}for(let ye=0;ye<T.length;ye++){let we=S[ye],fe=T[ye];we!==null&&fe!==void 0&&fe.update(we,re,c||o)}j&&j(H,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let Le=new s0;Le.setAnimationLoop(oe),this.setAnimationLoop=function(H){j=H},this.dispose=function(){}}},MM=new pt,p0=new tt;p0.set(-1,0,0,0,1,0,0,0,1);function SM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_d(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,A,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),A=M.envMap,E=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(p0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function EM(i,e,t,n){let s={},r={};function o(M,A){let E=A.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,A){let E=s[M.id];E===void 0&&(p(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let A=i.createBuffer(),E=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],E=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,x=E.length;S<x;S++){let b=E[S];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)u(b[P],S,P,T);else u(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,E,T){if(h(M,A,E,T)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let R=x[P],k=y(R,!0);d(R,M.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,A,E){typeof M=="number"||typeof M=="boolean"?A[E]=M:M.isMatrix3?(A[E]=M.elements[0],A[E+1]=M.elements[1],A[E+2]=M.elements[2],A[E+3]=0,A[E+4]=M.elements[3],A[E+5]=M.elements[4],A[E+6]=M.elements[5],A[E+7]=0,A[E+8]=M.elements[6],A[E+9]=M.elements[7],A[E+10]=M.elements[8],A[E+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-E),E):M.toArray(A,E)}function h(M,A,E,T){let S=M.value,x=A+"_"+E;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let b=T[x],P=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(P=!0);return P}return f(S,T,x)}function f(M,A,E){if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{let T=A[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let A=M.uniforms,E=0,T=16;for(let x=0,b=A.length;x<b;x++){let P=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,k=P.length;R<k;R++){let O=P[R],N=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(A[x])||Array.isArray(O.value),$=E;for(let W=0,U=N.length;W<U;W++){let F=N[W],V=y(F,B),j=E%T,oe=j%V.boundary,Le=j+oe;E+=oe,Le!==0&&T-Le<V.storage&&(E+=T-Le),W===0&&($=E),E+=V.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((E-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}let S=E%T;return S>0&&(E+=T-S),M.__size=E,M.__cache={},this}function y(M,A){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function TM(){return Pi===null&&(Pi=new _s(wM,16,16,Rs,ai),Pi.name="DFG_LUT",Pi.minFilter=Mn,Pi.magFilter=Mn,Pi.wrapS=bi,Pi.wrapT=bi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var du=class{constructor(e={}){let{canvas:t=Mm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=f,m=new Set([Cc,Rc,Ac]),g=new Set([Pn,oi,qr,nr,Ec,wc]),M=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,O=null,N=null,B=null,$=null;this._outputColorSpace=pn;let Z=0,W=0,U=null,F=-1,V=null,j=new Mt,oe=new Mt,Le=null,H=new qe(0),re=0,ye=t.width,we=t.height,fe=1,De=null,ne=null,ie=new Mt(0,0,ye,we),me=new Mt(0,0,ye,we),he=!1,q=new vs,te=new Kl,se=!1,pe=!1,ge=new pt,Je=new C,Fe=new Mt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function xt(){return U===null?fe:1}let D=n;function Xt(v,I){return t.getContext(v,I)}let at,Tt,_e,Ft,Xe,et,w,_,z,ae,ee,ve,Me,J,K,be,Ne,L,Q,le,xe,Te,Ae;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Re,!1),D===null){let I="webgl2";if(D=Xt(I,v),D===null)throw Xt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(v){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),$e("WebGLRenderer: "+v.message),v}function Ze(){at=new F1(D),at.init(),xe=new _M(D,at),Tt=new T1(D,at,e,xe),_e=new xM(D,at),Tt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),N=D.createFramebuffer(),B=D.createFramebuffer(),$=D.createFramebuffer(),Ft=new H1(D),Xe=new iM,et=new yM(D,at,_e,Xe,Tt,xe,Ft),w=new U1(R),_=new By(D),Te=new E1(D,_),z=new O1(D,_,Ft,Te),ae=new G1(D,z,_,Te,Ft),L=new z1(D,Tt,et),K=new A1(Xe),ee=new nM(R,w,at,Tt,Te,K),ve=new SM(R,Xe),Me=new rM,J=new hM(at),Ne=new S1(R,w,_e,ae,p,l),be=new gM(R,ae,Tt),Ae=new EM(D,Ft,Tt,_e),Q=new w1(D,at,Ft),le=new B1(D,at,Ft),Ft.programs=ee.programs,R.capabilities=Tt,R.extensions=at,R.properties=Xe,R.renderLists=Me,R.shadowMap=be,R.state=_e,R.info=Ft}y!==Pn&&(P=new W1(y,t.width,t.height,a,s,r));let ce=new Od(R,D);this.xr=ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=at.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=at.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(v){v===void 0||v===fe||(fe=v,this.setSize(ye,we,!1))},this.getSize=function(v){return v.set(ye,we)},this.setSize=function(v,I,Y=!0){if(ce.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=v,we=I,t.width=Math.floor(v*fe),t.height=Math.floor(I*fe),Y===!0&&(t.style.width=v+"px",t.style.height=I+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(ye*fe,we*fe).floor()},this.setDrawingBufferSize=function(v,I,Y){ye=v,we=I,fe=Y,t.width=Math.floor(v*Y),t.height=Math.floor(I*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===Pn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,I,Y,G){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,I,Y,G),_e.viewport(j.copy(ie).multiplyScalar(xt()).round())},this.getScissor=function(v){return v.copy(me)},this.setScissor=function(v,I,Y,G){v.isVector4?me.set(v.x,v.y,v.z,v.w):me.set(v,I,Y,G),_e.scissor(oe.copy(me).multiplyScalar(xt()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(v){_e.setScissorTest(he=v)},this.setOpaqueSort=function(v){De=v},this.setTransparentSort=function(v){ne=v},this.getClearColor=function(v){return v.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,Y=!0){let G=0;if(v){let X=!1;if(U!==null){let Se=U.texture.format;X=m.has(Se)}if(X){let Se=U.texture.type,ke=g.has(Se),Ee=Ne.getClearColor(),Pe=Ne.getClearAlpha(),Ve=Ee.r,Ke=Ee.g,dt=Ee.b;ke?(M[0]=Ve,M[1]=Ke,M[2]=dt,M[3]=Pe,D.clearBufferuiv(D.COLOR,0,M)):(A[0]=Ve,A[1]=Ke,A[2]=dt,A[3]=Pe,D.clearBufferiv(D.COLOR,0,A))}else G|=D.COLOR_BUFFER_BIT}I&&(G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),P!==null&&P.dispose(),Ne.dispose(),Me.dispose(),J.dispose(),et.dispose(),Xe.dispose(),w.dispose(),ae.dispose(),z.dispose(),Te.dispose(),Ae.dispose(),ee.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Zf),ce.removeEventListener("sessionend",Qf),Fs.stop()};function nt(v){v.preventDefault(),Uo("WebGLRenderer: Context Lost."),k=!0}function ze(){Uo("WebGLRenderer: Context Restored."),k=!1;let v=Ft.autoReset,I=be.enabled,Y=be.autoUpdate,G=be.needsUpdate,X=be.type;Ze(),Ft.autoReset=v,be.enabled=I,be.autoUpdate=Y,be.needsUpdate=G,be.type=X}function Re(v){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function st(v){let I=v.target;I.removeEventListener("dispose",st),$t(I)}function $t(v){Kn(v),Xe.remove(v)}function Kn(v){let I=Xe.get(v).programs;I!==void 0&&(I.forEach(function(Y){ee.releaseProgram(Y)}),(v.isShaderMaterial||v.isNodeMaterial)&&ee.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,Y,G,X,Se){I===null&&(I=ot);let ke=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ee=Sx(v,I,Y,G,X);_e.setMaterial(G,ke);let Pe=Y.index,Ve=1;if(G.wireframe===!0){if(Pe=z.getWireframeAttribute(Y),Pe===void 0)return;Ve=2}let Ke=Y.drawRange,dt=Y.attributes.position,Oe=Ke.start*Ve,lt=(Ke.start+Ke.count)*Ve;Se!==null&&(Oe=Math.max(Oe,Se.start*Ve),lt=Math.min(lt,(Se.start+Se.count)*Ve)),Pe!==null?(Oe=Math.max(Oe,0),lt=Math.min(lt,Pe.count)):dt!=null&&(Oe=Math.max(Oe,0),lt=Math.min(lt,dt.count));let Ot=lt-Oe;if(Ot<0||Ot===1/0)return;Te.setup(X,G,Ee,Y,Pe);let Rt,At=Q;if(Pe!==null&&(Rt=_.get(Pe),At=le,At.setIndex(Rt)),X.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*xt()),At.setMode(D.LINES)):At.setMode(D.TRIANGLES);else if(X.isLine){let un=G.linewidth;un===void 0&&(un=1),_e.setLineWidth(un*xt()),X.isLineSegments?At.setMode(D.LINES):X.isLineLoop?At.setMode(D.LINE_LOOP):At.setMode(D.LINE_STRIP)}else X.isPoints?At.setMode(D.POINTS):X.isSprite&&At.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(at.get("WEBGL_multi_draw"))At.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let un=X._multiDrawStarts,Ue=X._multiDrawCounts,vn=X._multiDrawCount,yt=Pe?_.get(Pe).bytesPerElement:1,Os=Xe.get(G).currentProgram.getUniforms();for(let hn=0;hn<vn;hn++)Os.setValue(D,"_gl_DrawID",hn),At.render(un[hn]/yt,Ue[hn])}else if(X.isInstancedMesh)At.renderInstances(Oe,Ot,X.count);else if(Y.isInstancedBufferGeometry){let un=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,un);At.renderInstances(Oe,Ot,Ue)}else At.render(Oe,Ot)};function Yf(v,I,Y,G){O!==null&&v.isNodeMaterial&&O.setObject(G,v),se===!0&&K.setState(v,Y,!1),v.transparent===!0&&v.side===Ht&&v.forceSinglePass===!1?(v.side=En,v.needsUpdate=!0,vo(v,I,G),v.side=ws,v.needsUpdate=!0,vo(v,I,G),v.side=Ht):vo(v,I,G)}this.compile=function(v,I,Y=null){Y===null&&(Y=v),O!==null&&O.renderStart(v,I,Y),S=J.get(Y),S.init(I),b.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),v!==Y&&v.traverseVisible(function(X){X.isLight&&X.layers.test(I.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,se=K.init(this.clippingPlanes,pe),se===!0&&K.setGlobalState(this.clippingPlanes,I),O!==null&&be.render(S.state.shadowsArray,Y,I);let G=new Set;return v.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let ke=0;ke<Se.length;ke++){let Ee=Se[ke];Yf(Ee,Y,I,X),G.add(Ee)}else Yf(Se,Y,I,X),G.add(Se)}),S=b.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(v,I,Y=null){let G=this.compile(v,I,Y);return new Promise(X=>{function Se(){if(G.forEach(function(ke){let Pe=Xe.get(ke).currentProgram;(Pe===void 0||Pe.isReady())&&G.delete(ke)}),G.size===0){X(v);return}setTimeout(Se,10)}at.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let oh=null;function bx(v){oh&&oh(v)}function Zf(){Fs.stop()}function Qf(){Fs.start()}let Fs=new s0;Fs.setAnimationLoop(bx),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(v){oh=v,ce.setAnimationLoop(v),v===null?Fs.stop():Fs.start()},ce.addEventListener("sessionstart",Zf),ce.addEventListener("sessionend",Qf),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(v,I);let Y=ce.enabled===!0&&ce.isPresenting===!0,G=P!==null&&(U===null||Y)&&P.begin(R,U);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(I),I=ce.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,U),S=J.get(v,b.length),S.init(I),S.state.textureUnits=et.getTextureUnits(),b.push(S),ge.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?te.setFromArrayCamera(I):q.setFromProjectionMatrix(ge,Yn,I.reversedDepth),pe=this.localClippingEnabled,se=K.init(this.clippingPlanes,pe),T=Me.get(v,x.length),T.init(),x.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let ke=R.xr.getDepthSensingMesh();ke!==null&&ah(ke,I,-1/0,R.sortObjects)}ah(v,I,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(De,ne),ht=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ht&&Ne.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),se===!0&&K.beginShadows();let X=S.state.shadowsArray;if(be.render(X,v,I),se===!0&&K.endShadows(),(G&&P.hasRenderPass())===!1){let ke=T.opaque,Ee=T.transmissive;if(S.setupLights(),I.isArrayCamera){let Pe=I.cameras;if(Ee.length>0)for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++){let dt=Pe[Ve];Kf(ke,Ee,v,dt)}ht&&Ne.render(v);for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++){let dt=Pe[Ve];Jf(T,v,dt,dt.viewport)}}else Ee.length>0&&Kf(ke,Ee,v,I),ht&&Ne.render(v),Jf(T,v,I)}U!==null&&W===0&&(et.updateMultisampleRenderTarget(U),et.updateRenderTargetMipmap(U)),G&&P.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),Te.resetDefaultState(),F=-1,V=null,b.pop(),b.length>0?(S=b[b.length-1],et.setTextureUnits(S.state.textureUnits),se===!0&&K.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function ah(v,I,Y,G){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)Y=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let ke=I.isArrayCamera?te:q;if(!v.frustumCulled||v.intersectsFrustum(ke)){G&&Fe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ge);let Ee=ae.update(v),Pe=v.material;Pe.visible&&T.push(v,Ee,Pe,Y,Fe.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let ke=I.isArrayCamera?te:q;if(!v.frustumCulled||v.intersectsFrustum(ke)){let Ee=ae.update(v),Pe=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Fe.copy(v.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Fe.copy(Ee.boundingSphere.center)),Fe.applyMatrix4(v.matrixWorld).applyMatrix4(ge)),Array.isArray(Pe)){let Ve=Ee.groups;for(let Ke=0,dt=Ve.length;Ke<dt;Ke++){let Oe=Ve[Ke],lt=Pe[Oe.materialIndex];lt&&lt.visible&&T.push(v,Ee,lt,Y,Fe.z,Oe,I)}}else Pe.visible&&T.push(v,Ee,Pe,Y,Fe.z,null,I)}}}let Se=v.children;for(let ke=0,Ee=Se.length;ke<Ee;ke++)ah(Se[ke],I,Y,G)}function Jf(v,I,Y,G){let{opaque:X,transmissive:Se,transparent:ke}=v;S.setupLightsView(Y),se===!0&&K.setGlobalState(R.clippingPlanes,Y),G&&_e.viewport(j.copy(G)),X.length>0&&tl(X,I,Y),Se.length>0&&tl(Se,I,Y),ke.length>0&&tl(ke,I,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Kf(v,I,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Oe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new On(1,1,{generateMipmaps:!0,type:Oe?ai:Pn,minFilter:tr,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=S.state.transmissionRenderTarget[G.id],ke=G.viewport||j;Se.setSize(ke.z*R.transmissionResolutionScale,ke.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Pe=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(H),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),ht&&Ne.render(Y);let Ke=R.toneMapping;R.toneMapping=Ci;let dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),se===!0&&K.setGlobalState(R.clippingPlanes,G),tl(v,Y,G),et.updateMultisampleRenderTarget(Se),et.updateRenderTargetMipmap(Se),at.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let lt=0,Ot=I.length;lt<Ot;lt++){let Rt=I[lt],{object:At,geometry:un,material:Ue,group:vn}=Rt;if(Ue.side===Ht&&At.layers.test(G.layers)){let yt=Ue.side;Ue.side=En,Ue.needsUpdate=!0,jf(At,Y,G,un,Ue,vn),Ue.side=yt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(et.updateMultisampleRenderTarget(Se),et.updateRenderTargetMipmap(Se))}R.setRenderTarget(Ee,Pe,Ve),R.setClearColor(H,re),dt!==void 0&&(G.viewport=dt),R.toneMapping=Ke}function tl(v,I,Y){let G=I.isScene===!0?I.overrideMaterial:null;for(let X=0,Se=v.length;X<Se;X++){let ke=v[X],{object:Ee,geometry:Pe,group:Ve}=ke,Ke=ke.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),Ee.layers.test(Y.layers)&&jf(Ee,I,Y,Pe,Ke,Ve)}}function jf(v,I,Y,G,X,Se){O!==null&&X.isNodeMaterial&&O.setObject(v,X),v.onBeforeRender(R,I,Y,G,X,Se),v.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),X.onBeforeRender(R,I,Y,G,v,Se),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,R.renderBufferDirect(Y,I,G,X,v,Se),X.side=ws,X.needsUpdate=!0,R.renderBufferDirect(Y,I,G,X,v,Se),X.side=Ht):R.renderBufferDirect(Y,I,G,X,v,Se),v.onAfterRender(R,I,Y,G,X,Se)}function ep(v){let I=0;for(let Y of v)Y.texture!==null&&I++;return I}function vo(v,I,Y){I.isScene!==!0&&(I=ot);let G=Xe.get(v),X=S.state.lights,Se=S.state.shadowsArray,ke=X.state.version,Ee=ee.getParameters(v,X.state,Se,I,Y,S.state.lightProbeGridArray),Pe=ee.getProgramCacheKey(Ee),Ve=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let Ke=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=w.get(v.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ve===void 0&&(v.addEventListener("dispose",st),Ve=new Map,G.programs=Ve,G.programVariants=new Map);let dt=Ve.get(Pe);if(dt!==void 0){if(G.currentProgram===dt&&G.lightsStateVersion===ke)return np(v,Ee),dt}else Ee.uniforms=ee.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,Y,Ee),v.onBeforeCompile(Ee,R),dt=ee.acquireProgram(Ee,Pe),Ve.set(Pe,dt),G.uniforms=Ee.uniforms;let Oe=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Oe.clippingPlanes=K.uniform),np(v,Ee),G.needsLights=wx(v),G.lightsStateVersion=ke,G.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.sunLights.value=X.state.sun,Oe.sunLightShadows.value=X.state.sunShadow,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.sunShadowMatrix.value=X.state.sunShadowMatrix,Oe.sunShadowCascade.value=X.state.sunShadowCascade,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=ep(S.state.lightProbeGridArray),G.currentProgram=dt,G.uniformsList=null,dt}function Mx(v,I,Y,G,X){let Se=Xe.get(v),ke=Se.currentProgram.id+","+G+","+X,Ee=Se.programVariants.get(ke);return Ee===void 0?(Ee=vo(v,I,Y),Se.programVariants.set(ke,Ee)):(Se.currentProgram=Ee,Se.uniformsList=null,Se.outputColorSpace=G,Se.toneMapping=X),Ee}function tp(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Yr.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function np(v,I){let Y=Xe.get(v);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function Sx(v,I,Y,G,X){I.isScene!==!0&&(I=ot),et.resetTextureUnits();let Se=I.fog,ke=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,Ee=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ft.workingColorSpace,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ve=w.get(G.envMap||ke,Pe),Ke=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Oe=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Ot=!!Y.morphAttributes.color,Rt=Ci;G.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=R.toneMapping);let At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,un=At!==void 0?At.length:0,Ue=Xe.get(G),vn=S.state.lights;if(se===!0&&(pe===!0||v!==V)){let Ct=v===V&&G.id===F;K.setState(G,v,Ct)}let yt=!1,Os=!1;G.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Ve||G.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==K.numPlanes||Ue.numIntersection!==K.numIntersection)||Ue.vertexAlphas!==Ke||Ue.vertexTangents!==dt||Ue.morphTargets!==Oe||Ue.morphNormals!==lt||Ue.morphColors!==Ot||Ue.morphTargetsCount!==un||Ue.numLightProbeGrids!==ep(S.state.lightProbeGridArray)?yt=!0:(Ue.outputColorSpace!==Ee||Ue.toneMapping!==Rt)&&(Os=!0):(yt=!0,Ue.__version=G.version);let hn=Ue.currentProgram;(yt===!0||Os===!0)&&(hn=Os===!0?Mx(G,I,X,Ee,Rt):vo(G,I,X),O&&G.isNodeMaterial&&O.onUpdateProgram(G,hn,Ue));let nl=!1,hs=!1,Bs=!1,mt=hn.getUniforms(),en=Ue.uniforms;if(_e.useProgram(hn.program)&&(nl=!0,hs=!0,Bs=!0),G.id!==F&&(F=G.id,hs=!0),nl||V!==v){_e.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),mt.setValue(D,"projectionMatrix",v.projectionMatrix),mt.setValue(D,"viewMatrix",v.matrixWorldInverse);let Qt=mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(D,Je.setFromMatrixPosition(v.matrixWorld)),Tt.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),V!==v&&(V=v,hs=!0,Bs=!0)}if(Ue.needsLights&&(vn.state.sunShadowMap.length>0&&mt.setValue(D,"sunShadowMap",vn.state.sunShadowMap,et),vn.state.directionalShadowMap.length>0&&mt.setValue(D,"directionalShadowMap",vn.state.directionalShadowMap,et),vn.state.spotShadowMap.length>0&&mt.setValue(D,"spotShadowMap",vn.state.spotShadowMap,et),vn.state.pointShadowMap.length>0&&mt.setValue(D,"pointShadowMap",vn.state.pointShadowMap,et)),X.isSkinnedMesh){mt.setOptional(D,X,"bindMatrix"),mt.setOptional(D,X,"bindMatrixInverse");let Ct=X.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),mt.setValue(D,"boneTexture",Ct.boneTexture,et))}X.isBatchedMesh&&(mt.setOptional(D,X,"batchingTexture"),mt.setValue(D,"batchingTexture",X._matricesTexture,et),mt.setOptional(D,X,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",X._indirectTexture,et),mt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",X._colorsTexture,et));let jn=Y.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&L.update(X,Y,hn),(hs||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,mt.setValue(D,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(en.envMapIntensity.value=I.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=TM()),hs){if(mt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&Ex(en,Bs),Se&&G.fog===!0&&ve.refreshFogUniforms(en,Se),ve.refreshMaterialUniforms(en,G,fe,we,S.state.transmissionRenderTarget[v.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ct=E,Qt=0;for(let yi of S.state.lightProbeGridArray)yi.texture!==null&&(Ct.textures[Qt]=yi.texture,Ct.min[Qt]=yi.boundingBox.min,Ct.max[Qt]=yi.boundingBox.max,Ct.resolution[Qt]=yi.resolution,Ct.intensity[Qt]=yi.intensity,Qt++);for(let yi in Ct)Ct[yi].length=Qt;en.probesSH.value=Ct.textures,en.probesMin.value=Ct.min,en.probesMax.value=Ct.max,en.probesResolution.value=Ct.resolution,en.probesIntensity.value=Ct.intensity}Yr.upload(D,tp(Ue),en,et)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yr.upload(D,tp(Ue),en,et),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(D,"center",X.center),mt.setValue(D,"modelViewMatrix",X.modelViewMatrix),mt.setValue(D,"normalMatrix",X.normalMatrix),mt.setValue(D,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Ct=G.uniformsGroups;for(let Qt=0,yi=Ct.length;Qt<yi;Qt++){let sp=Ct[Qt];Ae.update(sp,hn),Ae.bind(sp,hn)}}return hn}function Ex(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function wx(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,I,Y){let G=Xe.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xe.get(v.texture).__webglTexture=I,Xe.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let Y=Xe.get(v);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,Y=0){U=v,Z=I,W=Y;let G=null,X=!1,Se=!1;if(v){let Ee=Xe.get(v);if(Ee.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(D.FRAMEBUFFER,Ee.__webglFramebuffer),j.copy(v.viewport),oe.copy(v.scissor),Le=v.scissorTest,_e.viewport(j),_e.scissor(oe),_e.setScissorTest(Le),F=-1;return}else if(Ee.__webglFramebuffer===void 0)et.setupRenderTarget(v);else if(Ee.__hasExternalTextures)et.rebindTextures(v,Xe.get(v.texture).__webglTexture,Xe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ke=v.depthTexture;if(Ee.__boundDepthTexture!==Ke){if(Ke!==null&&Xe.has(Ke)&&(v.width!==Ke.image.width||v.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(v)}}let Pe=v.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=!0);let Ve=Xe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ve[I])?G=Ve[I][Y]:G=Ve[I],X=!0):v.samples>0&&et.useMultisampledRTT(v)===!1?G=Xe.get(v).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[Y]:G=Ve,j.copy(v.viewport),oe.copy(v.scissor),Le=v.scissorTest}else j.copy(ie).multiplyScalar(fe).round(),oe.copy(me).multiplyScalar(fe).round(),Le=he;if(Y!==0&&(G=N),_e.bindFramebuffer(D.FRAMEBUFFER,G)&&_e.drawBuffers(v,G),_e.viewport(j),_e.scissor(oe),_e.setScissorTest(Le),X){let Ee=Xe.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ee.__webglTexture,Y)}else if(Se){let Ee=I;for(let Pe=0;Pe<v.textures.length;Pe++){let Ve=Xe.get(v.textures[Pe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,Y,Ee)}}else if(v!==null&&Y!==0){let Ee=Xe.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,Y)}F=-1};function ip(v){let I=Xe.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Tt.textureFormatReadable(v.format),I.__typeReadable=Tt.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,Y,G,X,Se,ke,Ee=0){if(!(v&&v.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Xe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ke!==void 0&&(Pe=Pe[ke]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ve=_e.getBoundFramebuffer(D.READ_FRAMEBUFFER);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Pe);try{let Ke=v.textures[Ee],dt=Ke.format,Oe=Ke.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee);let lt=ip(Ke);if(lt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-G&&Y>=0&&Y<=v.height-X&&D.readPixels(I,Y,G,X,xe.convert(dt),xe.convert(Oe),Se)}finally{_e.bindFramebuffer(D.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(v,I,Y,G,X,Se,ke,Ee=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Xe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ke!==void 0&&(Pe=Pe[ke]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(I>=0&&I<=v.width-G&&Y>=0&&Y<=v.height-X){let Ve=_e.getBoundFramebuffer(D.READ_FRAMEBUFFER);_e.bindFramebuffer(D.READ_FRAMEBUFFER,Pe);let Ke=v.textures[Ee],dt=Ke.format,Oe=Ke.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee);let lt=ip(Ke);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ot),D.bufferData(D.PIXEL_PACK_BUFFER,Se.byteLength,D.STREAM_READ),D.readPixels(I,Y,G,X,xe.convert(dt),xe.convert(Oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(D.READ_FRAMEBUFFER,Ve);let Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Em(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Se),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ot),D.deleteSync(Rt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(v.image.width*G),Se=Math.floor(v.image.height*G),ke=I!==null?I.x:0,Ee=I!==null?I.y:0;et.setTexture2D(v,0),_e.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,ke,Ee,X,Se),_e.unbindTexture()},this.copyTextureToTexture=function(v,I,Y=null,G=null,X=0,Se=0){let ke,Ee,Pe,Ve,Ke,dt,Oe,lt,Ot,Rt=v.isCompressedTexture?v.mipmaps[Se]:v.image;if(Y!==null)ke=Y.max.x-Y.min.x,Ee=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ke=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let mt=Math.pow(2,-X);ke=Math.floor(v.width*mt),Ee=Math.floor(v.height*mt),v.isDataArrayTexture?Pe=Rt.depth:v.isData3DTexture?Pe=Math.floor(Rt.depth*mt):Pe=1,Ve=0,Ke=0,dt=0}G!==null?(Oe=G.x,lt=G.y,Ot=G.z):(Oe=0,lt=0,Ot=0);let At=xe.convert(I.format),un=xe.convert(I.type),Ue;I.isData3DTexture?(et.setTexture3D(I,0),Ue=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(et.setTexture2DArray(I,0),Ue=D.TEXTURE_2D_ARRAY):(et.setTexture2D(I,0),Ue=D.TEXTURE_2D),_e.activeTexture(D.TEXTURE0),_e.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),_e.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),_e.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let vn=_e.getParameter(D.UNPACK_ROW_LENGTH),yt=_e.getParameter(D.UNPACK_IMAGE_HEIGHT),Os=_e.getParameter(D.UNPACK_SKIP_PIXELS),hn=_e.getParameter(D.UNPACK_SKIP_ROWS),nl=_e.getParameter(D.UNPACK_SKIP_IMAGES);_e.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),_e.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,dt);let hs=v.isDataArrayTexture||v.isData3DTexture,Bs=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let mt=Xe.get(v),en=Xe.get(I),jn=Xe.get(mt.__renderTarget),Ct=Xe.get(en.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,jn.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Qt=0;Qt<Pe;Qt++)hs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.get(v).__webglTexture,X,dt+Qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.get(I).__webglTexture,Se,Ot+Qt)),D.blitFramebuffer(Ve,Ke,Ve+ke,Ke+Ee,Oe,lt,Oe+ke,lt+Ee,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||v.isRenderTargetTexture||Xe.has(v)){let mt=Xe.get(v),en=Xe.get(I);_e.bindFramebuffer(D.READ_FRAMEBUFFER,B),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,$);for(let jn=0;jn<Pe;jn++)hs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.__webglTexture,X,dt+jn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,X),Bs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,Se,Ot+jn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,Se),X!==0?D.blitFramebuffer(Ve,Ke,Ve+ke,Ke+Ee,Oe,lt,Oe+ke,lt+Ee,D.COLOR_BUFFER_BIT,D.NEAREST):Bs?D.copyTexSubImage3D(Ue,Se,Oe,lt,Ot+jn,Ve,Ke,ke,Ee):D.copyTexSubImage2D(Ue,Se,Oe,lt,Ve,Ke,ke,Ee);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Bs?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Ue,Se,Oe,lt,Ot,ke,Ee,Pe,At,un,Rt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,Se,Oe,lt,Ot,Rt.width,Rt.height,Pe,At,Rt.data):D.texSubImage3D(Ue,Se,Oe,lt,Ot,ke,Ee,Pe,At,un,Rt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Se,Oe,lt,ke,Ee,At,un,Rt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Se,Oe,lt,Rt.width,Rt.height,At,Rt.data):D.texSubImage2D(D.TEXTURE_2D,Se,Oe,lt,ke,Ee,At,un,Rt);_e.pixelStorei(D.UNPACK_ROW_LENGTH,vn),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,Os),_e.pixelStorei(D.UNPACK_SKIP_ROWS,hn),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,nl),Se===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(Ue),_e.unbindTexture()},this.initRenderTarget=function(v){Xe.get(v).__webglFramebuffer===void 0&&et.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?et.setTextureCube(v,0):v.isData3DTexture?et.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?et.setTexture2DArray(v,0):et.setTexture2D(v,0),_e.unbindTexture()},this.resetState=function(){Z=0,W=0,U=null,_e.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var m0={format:"dice_of_history.map.v1",id:"palbang_v2",name:"팔방 윷판",shape:"octagon",sides:8,side_len:4,spoke_len:3,start:0,goal:0,center:48,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:0,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:.3535,y:.8536,type:"event",name:"살수",ring:"outer",next:[3],shortcut:null,type_ko:"역사 이벤트",event_id:"1-1"},{id:3,x:.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:.7071,y:.7071,type:"fortress",name:"주작 동남성",ring:"outer",next:[5],shortcut:34,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:5,x:.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:.8536,y:.3535,type:"treasure",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"보물상자"},{id:7,x:.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:0,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:36,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"카드"},{id:11,x:.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:.7071,y:-.7071,type:"fortress",name:"청룡 동북성",ring:"outer",next:[13],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.3535,y:-.8536,type:"event",name:"귀주",ring:"outer",next:[15],shortcut:null,type_ko:"역사 이벤트",event_id:"1-4"},{id:15,x:.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:0,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:40,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-.3535,y:-.8536,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-.7071,y:-.7071,type:"fortress",name:"현무 서북성",ring:"outer",next:[21],shortcut:42,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:21,x:-.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:0,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:44,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.8536,y:.3535,type:"event",name:"처인성",ring:"outer",next:[27],shortcut:null,type_ko:"역사 이벤트",event_id:"1-5",defense_bonus:1},{id:27,x:-.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-.7071,y:.7071,type:"fortress",name:"백호 서남성",ring:"outer",next:[29],shortcut:46,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-.3535,y:.8536,type:"treasure",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"보물상자"},{id:31,x:-.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:0,y:.6667,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:0,y:.3333,type:"normal",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"일반"},{id:34,x:.4714,y:.4714,type:"normal",name:"",ring:"spoke1",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:.2357,y:.2357,type:"normal",name:"",ring:"spoke1",next:[48],shortcut:null,type_ko:"일반"},{id:36,x:.6667,y:0,type:"normal",name:"",ring:"spoke2",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.3333,y:0,type:"normal",name:"",ring:"spoke2",next:[48],shortcut:null,type_ko:"일반"},{id:38,x:.4714,y:-.4714,type:"normal",name:"",ring:"spoke3",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:.2357,y:-.2357,type:"normal",name:"",ring:"spoke3",next:[48],shortcut:null,type_ko:"일반"},{id:40,x:0,y:-.6667,type:"normal",name:"",ring:"spoke4",next:[41],shortcut:null,type_ko:"일반"},{id:41,x:0,y:-.3333,type:"normal",name:"",ring:"spoke4",next:[48],shortcut:null,type_ko:"일반"},{id:42,x:-.4714,y:-.4714,type:"normal",name:"",ring:"spoke5",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.2357,y:-.2357,type:"normal",name:"",ring:"spoke5",next:[48],shortcut:null,type_ko:"일반"},{id:44,x:-.6667,y:0,type:"normal",name:"",ring:"spoke6",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.3333,y:0,type:"normal",name:"",ring:"spoke6",next:[48],shortcut:null,type_ko:"일반"},{id:46,x:-.4714,y:.4714,type:"normal",name:"",ring:"spoke7",next:[47],shortcut:null,type_ko:"일반"},{id:47,x:-.2357,y:.2357,type:"normal",name:"",ring:"spoke7",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[33],shortcut:null,type_ko:"중앙 결전"}],map_version:2};var g0={format:"dice_of_history.map.v1",id:"basic_v2",name:"기본 윷판",shape:"square",sides:4,side_len:8,spoke_len:4,start:0,goal:0,center:44,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.75,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.25,type:"treasure",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"보물상자"},{id:4,x:1,y:0,type:"normal",name:"",ring:"outer",next:[5],shortcut:45,type_ko:"일반"},{id:5,x:1,y:-.25,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:-.5,type:"card",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"카드"},{id:7,x:1,y:-.75,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:35,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.75,y:-1,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:.25,y:-1,type:"event",name:"황산벌",ring:"outer",next:[12],shortcut:null,type_ko:"역사 이벤트",event_id:"1-3"},{id:12,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[13],shortcut:47,type_ko:"일반"},{id:13,x:-.25,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:-.5,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:-.75,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-1,y:-.75,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-1,y:-.5,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-1,y:-.25,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[21],shortcut:49,type_ko:"일반"},{id:21,x:-1,y:.25,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-1,y:.5,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-1,y:.75,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:41,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.75,y:1,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.5,y:1,type:"treasure",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"보물상자"},{id:27,x:-.25,y:1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:0,y:1,type:"normal",name:"",ring:"outer",next:[29],shortcut:51,type_ko:"일반"},{id:29,x:.25,y:1,type:"event",name:"명량",ring:"outer",next:[30],shortcut:null,type_ko:"역사 이벤트",event_id:"1-9"},{id:30,x:.5,y:1,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:.75,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:.75,y:.75,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:.5,y:.5,type:"treasure",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"보물상자"},{id:34,x:.25,y:.25,type:"normal",name:"",ring:"spoke0",next:[33],shortcut:null,type_ko:"일반"},{id:35,x:.75,y:-.75,type:"normal",name:"",ring:"spoke1",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:.5,y:-.5,type:"normal",name:"",ring:"spoke1",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.25,y:-.25,type:"normal",name:"",ring:"spoke1",next:[44],shortcut:null,type_ko:"일반"},{id:38,x:-.75,y:-.75,type:"normal",name:"",ring:"spoke2",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:-.5,type:"card",name:"",ring:"spoke2",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-.25,y:-.25,type:"normal",name:"",ring:"spoke2",next:[44],shortcut:null,type_ko:"일반"},{id:41,x:-.75,y:.75,type:"normal",name:"",ring:"spoke3",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-.5,y:.5,type:"normal",name:"",ring:"spoke3",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.25,y:.25,type:"normal",name:"",ring:"spoke3",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[34],shortcut:null,type_ko:"중앙 결전"},{id:45,x:.6667,y:0,type:"normal",name:"",ring:"spoke0.5",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:.3333,y:0,type:"normal",name:"",ring:"spoke0.5",next:[44],shortcut:null,type_ko:"일반"},{id:47,x:0,y:-.6667,type:"normal",name:"",ring:"spoke1.5",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:-.3333,type:"normal",name:"",ring:"spoke1.5",next:[44],shortcut:null,type_ko:"일반"},{id:49,x:-.6667,y:0,type:"normal",name:"",ring:"spoke2.5",next:[50],shortcut:null,type_ko:"일반"},{id:50,x:-.3333,y:0,type:"normal",name:"",ring:"spoke2.5",next:[44],shortcut:null,type_ko:"일반"},{id:51,x:0,y:.6667,type:"normal",name:"",ring:"spoke3.5",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:0,y:.3333,type:"normal",name:"",ring:"spoke3.5",next:[44],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:3};var x0={format:"dice_of_history.map.v1",id:"warpgate_v2",name:"워프게이트 윷판",shape:"square",sides:4,side_len:12,spoke_len:6,start:0,goal:0,center:68,round_cap:9,warp:{gates:[4,8,16,21,28,32,40,46,55,65],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8333,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.6667,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.3333,type:"warp",name:"봉수대 1",ring:"outer",next:[5],shortcut:null,type_ko:"워프 문"},{id:5,x:1,y:.1667,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:0,type:"normal",name:"",ring:"outer",next:[7],shortcut:69,type_ko:"일반"},{id:7,x:1,y:-.1667,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-.3333,type:"warp",name:"봉수대 7",ring:"outer",next:[9],shortcut:null,type_ko:"워프 문"},{id:9,x:1,y:-.5,type:"treasure",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"보물상자"},{id:10,x:1,y:-.6667,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:1,y:-.8333,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[13],shortcut:53,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.8333,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.6667,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.3333,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[17],shortcut:null,type_ko:"워프 문"},{id:17,x:.1667,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[19],shortcut:72,type_ko:"일반"},{id:19,x:-.1667,y:-1,type:"event",name:"청해진",ring:"outer",next:[20],shortcut:null,type_ko:"역사 이벤트",event_id:"1-10"},{id:20,x:-.3333,y:-1,type:"card",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"카드"},{id:21,x:-.5,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[22],shortcut:null,type_ko:"워프 문"},{id:22,x:-.6667,y:-1,type:"normal",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"일반"},{id:23,x:-.8333,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[25],shortcut:58,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-1,y:-.8333,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-1,y:-.6667,type:"normal",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"일반"},{id:27,x:-1,y:-.5,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-.3333,type:"warp",name:"봉수대 3",ring:"outer",next:[29],shortcut:null,type_ko:"워프 문"},{id:29,x:-1,y:-.1667,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[31],shortcut:75,type_ko:"일반"},{id:31,x:-1,y:.1667,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:.3333,type:"warp",name:"봉수대 9",ring:"outer",next:[33],shortcut:null,type_ko:"워프 문"},{id:33,x:-1,y:.5,type:"treasure",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"보물상자"},{id:34,x:-1,y:.6667,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:.8333,type:"normal",name:"",ring:"outer",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[37],shortcut:63,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:37,x:-.8333,y:1,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-.6667,y:1,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:1,type:"normal",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"일반"},{id:40,x:-.3333,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-.1667,y:1,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:0,y:1,type:"normal",name:"",ring:"outer",next:[43],shortcut:78,type_ko:"일반"},{id:43,x:.1667,y:1,type:"event",name:"한산도",ring:"outer",next:[44],shortcut:null,type_ko:"역사 이벤트",event_id:"1-8"},{id:44,x:.3333,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:.5,y:1,type:"card",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"카드"},{id:46,x:.6667,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[47],shortcut:null,type_ko:"워프 문"},{id:47,x:.8333,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:48,x:.8333,y:.8333,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:49,x:.6667,y:.6667,type:"normal",name:"",ring:"spoke0",next:[48],shortcut:null,type_ko:"일반"},{id:50,x:.5,y:.5,type:"normal",name:"",ring:"spoke0",next:[49],shortcut:null,type_ko:"일반"},{id:51,x:.3333,y:.3333,type:"normal",name:"",ring:"spoke0",next:[50],shortcut:null,type_ko:"일반"},{id:52,x:.1667,y:.1667,type:"normal",name:"",ring:"spoke0",next:[51],shortcut:null,type_ko:"일반"},{id:53,x:.8333,y:-.8333,type:"normal",name:"",ring:"spoke1",next:[54],shortcut:null,type_ko:"일반"},{id:54,x:.6667,y:-.6667,type:"normal",name:"",ring:"spoke1",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.5,y:-.5,type:"warp",name:"봉수대 5",ring:"spoke1",next:[56],shortcut:null,type_ko:"워프 문"},{id:56,x:.3333,y:-.3333,type:"normal",name:"",ring:"spoke1",next:[57],shortcut:null,type_ko:"일반"},{id:57,x:.1667,y:-.1667,type:"normal",name:"",ring:"spoke1",next:[68],shortcut:null,type_ko:"일반"},{id:58,x:-.8333,y:-.8333,type:"normal",name:"",ring:"spoke2",next:[59],shortcut:null,type_ko:"일반"},{id:59,x:-.6667,y:-.6667,type:"normal",name:"",ring:"spoke2",next:[60],shortcut:null,type_ko:"일반"},{id:60,x:-.5,y:-.5,type:"treasure",name:"",ring:"spoke2",next:[61],shortcut:null,type_ko:"보물상자"},{id:61,x:-.3333,y:-.3333,type:"normal",name:"",ring:"spoke2",next:[62],shortcut:null,type_ko:"일반"},{id:62,x:-.1667,y:-.1667,type:"normal",name:"",ring:"spoke2",next:[68],shortcut:null,type_ko:"일반"},{id:63,x:-.8333,y:.8333,type:"normal",name:"",ring:"spoke3",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:-.6667,y:.6667,type:"normal",name:"",ring:"spoke3",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:-.5,y:.5,type:"warp",name:"봉수대 6",ring:"spoke3",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:-.3333,y:.3333,type:"normal",name:"",ring:"spoke3",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:-.1667,y:.1667,type:"normal",name:"",ring:"spoke3",next:[68],shortcut:null,type_ko:"일반"},{id:68,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[52],shortcut:null,type_ko:"중앙 결전"},{id:69,x:.75,y:0,type:"normal",name:"",ring:"spoke0.5",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:.5,y:0,type:"normal",name:"",ring:"spoke0.5",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:.25,y:0,type:"normal",name:"",ring:"spoke0.5",next:[68],shortcut:null,type_ko:"일반"},{id:72,x:0,y:-.75,type:"normal",name:"",ring:"spoke1.5",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:0,y:-.5,type:"normal",name:"",ring:"spoke1.5",next:[74],shortcut:null,type_ko:"일반"},{id:74,x:0,y:-.25,type:"normal",name:"",ring:"spoke1.5",next:[68],shortcut:null,type_ko:"일반"},{id:75,x:-.75,y:0,type:"normal",name:"",ring:"spoke2.5",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5,y:0,type:"normal",name:"",ring:"spoke2.5",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.25,y:0,type:"normal",name:"",ring:"spoke2.5",next:[68],shortcut:null,type_ko:"일반"},{id:78,x:0,y:.75,type:"normal",name:"",ring:"spoke3.5",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:0,y:.5,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:.25,type:"normal",name:"",ring:"spoke3.5",next:[68],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:4};var y0={format:"dice_of_history.map.v1",id:"daejangjeong_v2",name:"대장정 윷판",shape:"square",sides:4,side_len:14,spoke_len:7,start:0,goal:0,center:80,round_cap:9,warp:{gates:[6,11,22,26,36,40,48,53,65,77],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8571,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.7143,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5714,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.4286,type:"treasure",name:"",ring:"outer",next:[5],shortcut:null,type_ko:"보물상자"},{id:5,x:1,y:.2857,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:.1429,type:"warp",name:"봉수대 1",ring:"outer",next:[7],shortcut:null,type_ko:"워프 문"},{id:7,x:1,y:0,type:"normal",name:"",ring:"outer",next:[8],shortcut:81,type_ko:"일반"},{id:8,x:1,y:-.1429,type:"normal",name:"",ring:"outer",next:[9],shortcut:null,type_ko:"일반"},{id:9,x:1,y:-.2857,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:1,y:-.4286,type:"event",name:"안시성",ring:"outer",next:[11],shortcut:null,type_ko:"역사 이벤트",event_id:"1-2",defense_bonus:2},{id:11,x:1,y:-.5714,type:"warp",name:"봉수대 7",ring:"outer",next:[12],shortcut:null,type_ko:"워프 문"},{id:12,x:1,y:-.7143,type:"normal",name:"",ring:"outer",next:[13],shortcut:null,type_ko:"일반"},{id:13,x:1,y:-.8571,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[15],shortcut:62,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:15,x:.8571,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.7143,y:-1,type:"normal",name:"",ring:"outer",next:[17],shortcut:null,type_ko:"일반"},{id:17,x:.5714,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:.4286,y:-1,type:"card",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"카드"},{id:19,x:.2857,y:-1,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:.1429,y:-1,type:"normal",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"일반"},{id:21,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[22],shortcut:85,type_ko:"일반"},{id:22,x:-.1429,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[23],shortcut:null,type_ko:"워프 문"},{id:23,x:-.2857,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-.4286,y:-1,type:"normal",name:"",ring:"outer",next:[25],shortcut:null,type_ko:"일반"},{id:25,x:-.5714,y:-1,type:"treasure",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"보물상자"},{id:26,x:-.7143,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[27],shortcut:null,type_ko:"워프 문"},{id:27,x:-.8571,y:-1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[29],shortcut:68,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-1,y:-.8571,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:-.7143,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:-1,y:-.5714,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:-.4286,type:"event",name:"진주성",ring:"outer",next:[33],shortcut:null,type_ko:"역사 이벤트",event_id:"1-7",defense_bonus:2},{id:33,x:-1,y:-.2857,type:"normal",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"일반"},{id:34,x:-1,y:-.1429,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[36],shortcut:89,type_ko:"일반"},{id:36,x:-1,y:.1429,type:"warp",name:"봉수대 3",ring:"outer",next:[37],shortcut:null,type_ko:"워프 문"},{id:37,x:-1,y:.2857,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-1,y:.4286,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-1,y:.5714,type:"card",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-1,y:.7143,type:"warp",name:"봉수대 9",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-1,y:.8571,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[43],shortcut:74,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:43,x:-.8571,y:1,type:"normal",name:"",ring:"outer",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:-.7143,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.5714,y:1,type:"normal",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:-.4286,y:1,type:"treasure",name:"",ring:"outer",next:[47],shortcut:null,type_ko:"보물상자"},{id:47,x:-.2857,y:1,type:"normal",name:"",ring:"outer",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:-.1429,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[49],shortcut:null,type_ko:"워프 문"},{id:49,x:0,y:1,type:"normal",name:"",ring:"outer",next:[50],shortcut:93,type_ko:"일반"},{id:50,x:.1429,y:1,type:"normal",name:"",ring:"outer",next:[51],shortcut:null,type_ko:"일반"},{id:51,x:.2857,y:1,type:"normal",name:"",ring:"outer",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:.4286,y:1,type:"event",name:"행주산성",ring:"outer",next:[53],shortcut:null,type_ko:"역사 이벤트",event_id:"1-6",defense_bonus:2},{id:53,x:.5714,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[54],shortcut:null,type_ko:"워프 문"},{id:54,x:.7143,y:1,type:"normal",name:"",ring:"outer",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.8571,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:56,x:.8571,y:.8571,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:57,x:.7143,y:.7143,type:"normal",name:"",ring:"spoke0",next:[56],shortcut:null,type_ko:"일반"},{id:58,x:.5714,y:.5714,type:"normal",name:"",ring:"spoke0",next:[57],shortcut:null,type_ko:"일반"},{id:59,x:.4286,y:.4286,type:"treasure",name:"",ring:"spoke0",next:[58],shortcut:null,type_ko:"보물상자"},{id:60,x:.2857,y:.2857,type:"normal",name:"",ring:"spoke0",next:[59],shortcut:null,type_ko:"일반"},{id:61,x:.1429,y:.1429,type:"normal",name:"",ring:"spoke0",next:[60],shortcut:null,type_ko:"일반"},{id:62,x:.8571,y:-.8571,type:"normal",name:"",ring:"spoke1",next:[63],shortcut:null,type_ko:"일반"},{id:63,x:.7143,y:-.7143,type:"normal",name:"",ring:"spoke1",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:.5714,y:-.5714,type:"normal",name:"",ring:"spoke1",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:.4286,y:-.4286,type:"warp",name:"봉수대 5",ring:"spoke1",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:.2857,y:-.2857,type:"normal",name:"",ring:"spoke1",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:.1429,y:-.1429,type:"normal",name:"",ring:"spoke1",next:[80],shortcut:null,type_ko:"일반"},{id:68,x:-.8571,y:-.8571,type:"normal",name:"",ring:"spoke2",next:[69],shortcut:null,type_ko:"일반"},{id:69,x:-.7143,y:-.7143,type:"normal",name:"",ring:"spoke2",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:-.5714,y:-.5714,type:"normal",name:"",ring:"spoke2",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:-.4286,y:-.4286,type:"card",name:"",ring:"spoke2",next:[72],shortcut:null,type_ko:"카드"},{id:72,x:-.2857,y:-.2857,type:"normal",name:"",ring:"spoke2",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:-.1429,y:-.1429,type:"normal",name:"",ring:"spoke2",next:[80],shortcut:null,type_ko:"일반"},{id:74,x:-.8571,y:.8571,type:"normal",name:"",ring:"spoke3",next:[75],shortcut:null,type_ko:"일반"},{id:75,x:-.7143,y:.7143,type:"normal",name:"",ring:"spoke3",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5714,y:.5714,type:"normal",name:"",ring:"spoke3",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.4286,y:.4286,type:"warp",name:"봉수대 6",ring:"spoke3",next:[78],shortcut:null,type_ko:"워프 문"},{id:78,x:-.2857,y:.2857,type:"normal",name:"",ring:"spoke3",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:-.1429,y:.1429,type:"normal",name:"",ring:"spoke3",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[61],shortcut:null,type_ko:"중앙 결전"},{id:81,x:.8,y:0,type:"normal",name:"",ring:"spoke0.5",next:[82],shortcut:null,type_ko:"일반"},{id:82,x:.6,y:0,type:"normal",name:"",ring:"spoke0.5",next:[83],shortcut:null,type_ko:"일반"},{id:83,x:.4,y:0,type:"normal",name:"",ring:"spoke0.5",next:[84],shortcut:null,type_ko:"일반"},{id:84,x:.2,y:0,type:"normal",name:"",ring:"spoke0.5",next:[80],shortcut:null,type_ko:"일반"},{id:85,x:0,y:-.8,type:"normal",name:"",ring:"spoke1.5",next:[86],shortcut:null,type_ko:"일반"},{id:86,x:0,y:-.6,type:"normal",name:"",ring:"spoke1.5",next:[87],shortcut:null,type_ko:"일반"},{id:87,x:0,y:-.4,type:"normal",name:"",ring:"spoke1.5",next:[88],shortcut:null,type_ko:"일반"},{id:88,x:0,y:-.2,type:"normal",name:"",ring:"spoke1.5",next:[80],shortcut:null,type_ko:"일반"},{id:89,x:-.8,y:0,type:"normal",name:"",ring:"spoke2.5",next:[90],shortcut:null,type_ko:"일반"},{id:90,x:-.6,y:0,type:"normal",name:"",ring:"spoke2.5",next:[91],shortcut:null,type_ko:"일반"},{id:91,x:-.4,y:0,type:"normal",name:"",ring:"spoke2.5",next:[92],shortcut:null,type_ko:"일반"},{id:92,x:-.2,y:0,type:"normal",name:"",ring:"spoke2.5",next:[80],shortcut:null,type_ko:"일반"},{id:93,x:0,y:.8,type:"normal",name:"",ring:"spoke3.5",next:[94],shortcut:null,type_ko:"일반"},{id:94,x:0,y:.6,type:"normal",name:"",ring:"spoke3.5",next:[95],shortcut:null,type_ko:"일반"},{id:95,x:0,y:.4,type:"normal",name:"",ring:"spoke3.5",next:[96],shortcut:null,type_ko:"일반"},{id:96,x:0,y:.2,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:5};var _0=`id,name,tier,role,move_dice,atk,def,int_min,int_max,stat_sum,nation,faction,release,motion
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
C14,세종대왕,전설,지능,2,2,2,4,5,8.5,조선,청룡,출시,붓`;function Zn(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,die:n=>Math.floor(t()*n)+1,int:n=>Math.floor(t()*n),state:()=>e}}function v0(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var sr=["일반","매직","레어","유니크","전설"];function IM(i){let e=i.replace(/^\uFEFF/,""),t=[],n=[],s="",r=!1;for(let l=0;l<e.length;l++){let c=e[l];r?c==='"'?e[l+1]==='"'?(s+='"',l++):r=!1:s+=c:c==='"'?r=!0:c===","?(n.push(s),s=""):c===`
`||c==="\r"?(c==="\r"&&e[l+1]===`
`&&l++,n.push(s),s="",n.some(u=>u!=="")&&t.push(n),n=[]):s+=c}n.push(s),n.some(l=>l!=="")&&t.push(n);let[o,...a]=t;return a.map(l=>Object.fromEntries(o.map((c,u)=>[c,l[u]??""])))}function b0(i,e=!0){return IM(i).filter(t=>!e||t.release==="출시").map(t=>({id:t.id,name:t.name,tier:t.tier,role:t.role,move:Number(t.move_dice),atk:Number(t.atk),def:Number(t.def),intMin:Number(t.int_min),intMax:Number(t.int_max),statSum:Number(t.stat_sum),ability:t.ability,nation:t.nation,release:t.release,faction:t.faction||void 0,motion:t.motion||void 0}))}var mu=i=>`t${i}`,M0=i=>i==="outer"?null:typeof i=="number"?i:Number(i.slice(1));function S0(i,e="stop"){if(i.format!=="dice_of_history.map.v1")throw new Error(`map format: ${i.format}`);let t=new Map(i.cells.map(h=>[h.id,h])),n=i.start,s=[n],r=t.get(n).next[0];for(;r!==n;)s.push(r),r=t.get(r).next[0];s.push(n);let o=s.length-1;if(o!==i.sides*i.side_len)throw new Error(`outer length ${o} != ${i.sides}*${i.side_len}`);let a=new Map([["outer",s]]),l=new Set,c=new Map;s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;let y=[p];for(;y[y.length-1]!==i.center;)y.push(t.get(y[y.length-1]).next[0]);c.set(f,y.slice(0,-1))}),s.slice(0,-1).forEach((h,f)=>{let p=t.get(h).shortcut;if(p==null)return;if(2*f%i.side_len!==0||f===0)throw new Error(`shortcut must start at a corner or side middle (index ${f})`);let y=f/i.side_len,m=[p];for(;m[m.length-1]!==n;)m.push(t.get(m[m.length-1]).next[0]);let g=[...s.slice(0,f+1),...m],M=e==="stop"&&2*f<o?c.get(f+o/2):void 0;if(e==="always"||!M){a.set(y,g),g.length<s.length&&(e==="always"||2*f<=o)&&l.add(y);return}let A=[...s.slice(0,f+1),...c.get(f),i.center,...[...M].reverse(),...s.slice(f+o/2)];a.set(y,A),A.length<s.length&&l.add(y),g.length<A.length&&a.set(mu(y),g)});let u=new Set(i.cells.filter(h=>(h.defense_bonus??0)>=2).map(h=>h.id)),d=new Map;for(let h of i.warp?.gates??[]){let f=s.slice(0,-1).indexOf(h);if(f>=0)d.set(h,{route:"outer",idx:f});else{let p=M=>a.get(M).length-a.get(M).indexOf(h),y=[...a.keys()].filter(M=>typeof M=="number"&&a.get(M).includes(h));if(!y.length)throw new Error(`warp gate ${h} not on any route`);let m=e==="always"?y.slice(0,1):y.filter(M=>l.has(M)),g=(m.length?m:y).reduce((M,A)=>p(A)<p(M)?A:M);d.set(h,{route:g,idx:a.get(g).indexOf(h)})}}return{id:i.id,name:i.name,S:i.side_len,center:i.center,roundCap:i.round_cap,cells:t,routes:a,turn:l,fort:u,gatePos:d,gates:[...d.keys()]}}var Ma=[{name:"삼도 수군",ids:["C21","C30"],kind:"martial",cond:"sea",dice:.2,intLo:1,intTop:0},{name:"안시성",ids:["C07","C18"],kind:"martial",cond:"fort",dice:.2,intLo:1,intTop:0},{name:"화랑의 맹세",ids:["C05","C29"],kind:"martial",cond:null,dice:.2,intLo:1,intTop:0},{name:"임진년의 바다와 땅",ids:["C21","C19"],kind:"martial",cond:"def",dice:.1,intLo:0,intTop:0},{name:"선덕의 장군",ids:["C10","C05"],kind:"intel",cond:null,dice:.1,intLo:1,intTop:0},{name:"세종의 정승",ids:["C14","C13"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"화포의 계보",ids:["C21","C11"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"거란을 막은 두 사람",ids:["C17","C20"],kind:"martial",cond:null,dice:.1,intLo:0,intTop:0},{name:"청야의 계보",ids:["C31","C26"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"바닷길",ids:["C25","C30"],kind:"martial",cond:"sea",dice:.1,intLo:0,intTop:0},{name:"나눔의 곳간",ids:["C23","C09"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1}],gu=["명량","한산도","살수","청해진"],Bd={enabled:!1,condStep:.05,cap:.2},Kr={dice3up:0,intLo:0,intTop:0,partners:[]};function Sa(i){let e=new Set(i.map(t=>t.id));return Ma.filter(t=>e.has(t.ids[0])&&e.has(t.ids[1]))}function is(i,e,t,n,s=0){if(!n.enabled)return s?{...Kr,dice3up:Math.min(n.cap,s)}:Kr;let r=n.overrides??{},o=0,a="",l=0,c=0,u="";for(let h of Sa(i)){let f={dice:h.dice,intLo:h.intLo,intTop:h.intTop,...r[h.name]??{}};if(f.dice>0){let p=h.cond==="sea"&&t.sea||h.cond==="fort"&&t.fort&&e==="d"||h.cond==="def"&&e==="d",y=f.dice+(p?n.condStep:0);y>o&&(o=y,a=h.name)}f.intLo>l&&(l=Math.floor(f.intLo),u=h.name),f.intTop>c&&(c=f.intTop,u=u||h.name)}let d=[...new Set([a,u].filter(h=>h))];return{dice3up:Math.min(n.cap,s+o),intLo:l,intTop:c,partners:d}}function Hd(i){let e=Math.min(i,.3333333323333333),t=[1/6-e/2,1/6-e/2,1/6+e/4,1/6+e/4,1/6+e/4,1/6+e/4],n=[];return t.reduce((s,r)=>(n.push(s+r),s+r),0),n}function E0(i,e){let t=Hd(e),n=i*t[5],s=1;for(;s<6&&n>t[s-1];)s++;return s}function DM(i,e,t,n=0){let s=[];for(let o=0;o<i;o++)s.push(n>0?E0(t.next(),n):t.die(6));let r=s;return e.mode==="keep"&&i>e.keep&&(r=[...s].sort((o,a)=>a-o).slice(0,e.keep)),{dice:s,kept:r,sum:r.reduce((o,a)=>o+a,0)}}function NM(i,e,t=0,n=0){if(!t&&!n)return i.intMin+e.int(i.intMax-i.intMin+1);let s=Math.min(i.intMin+t,i.intMax),r=i.intMax-s+1;if(!n||r<=1)return s+e.int(r);let o=Math.min(1,1/r+n),a=e.next();return a<o?i.intMax:Math.min(i.intMax-1,s+Math.floor((a-o)/(1-o)*(r-1)))}function Di(i){return i.reduce((e,t)=>t.atk>e.atk?t:e)}function Ni(i){return i.reduce((e,t)=>t.def>e.def?t:e)}function Ea(i,e,t,n,s,r,o=Kr){let a=e==="a"?Di(i):Ni(i),l=e==="a"?a.atk:a.def,c=DM(l,s,r,o.dice3up),u=i.filter(h=>h!==a).map(h=>({id:h.id,value:NM(h,r,o.intLo,o.intTop)})),d=c.sum+u.reduce((h,f)=>h+f.value,0)+t+n;return{lead:a.id,stat:e==="a"?"atk":"def",statValue:l,roll:c,intRolls:u,terrain:t,comeback:n,bias:o,total:d}}function zd(i){let{a:e,d:t}=i[i.length-1];return e.total===t.total?null:{rolls:i,attackerWins:e.total>t.total,diff:Math.ceil(Math.abs(e.total-t.total))}}function w0(i,e,t,n,s,r,o,a=Kr,l=Kr){let c=[];for(let u=0;u<1e3;u++){let d=c.length===0,h=Ea(i,"a",0,d?n:0,r,o,a),f=Ea(e,"d",t,d?s:0,r,o,l);c.push({a:h,d:f});let p=zd(c);if(p)return p}throw new Error("battle did not resolve")}var R0={start:0,max:0,earn:{evade:0,card:0},cards:!1,cardMax:5},C0={start:1,max:3,earn:{evade:.5,card:.3},cards:!1,cardMax:5},T0=(i,e)=>{let t=new Array(i.length+e.length-1).fill(0);return i.forEach((n,s)=>e.forEach((r,o)=>{t[s+o]+=n*r})),t};function A0(i,e,t){let n=e==="a"?Di(i):Ni(i),s=Hd(t.dice3up),r=[0,...s.map((a,l)=>(a-(s[l-1]??0))/s[5])],o=[1];for(let a=0;a<(e==="a"?n.atk:n.def);a++)o=T0(o,r);for(let a of i)if(a!==n){let l=Math.min(a.intMin+t.intLo,a.intMax),c=a.intMax-l+1,u=c>1?Math.min(1,1/c+t.intTop):1;o=T0(o,Array.from({length:a.intMax+1},(d,h)=>h<l?0:h===a.intMax?u:(1-u)/(c-1)))}return o}function kM(i,e,t){let n=new Map,s=new Map,r=0,o=0;i.forEach((l,c)=>e.forEach((u,d)=>{let h=c-d-t,f=l*u;if(!f||!h)return;let p=Math.ceil(Math.abs(h)),y=h>0?s:n;y.set(p,(y.get(p)??0)+f),h>0?r+=f:o+=f}));let a=r+o||1;for(let l of[n,s])for(let[c,u]of l)l.set(c,u/a);return{win:r/a,lossA:n,lossD:s}}function xu(i,e,t=1.5){let n=i.players[e.attacker].men,s=i.players[e.defender].men,r=i.rules,o=i.board.fort.has(e.node),a=gu.includes(i.board.cells.get(e.node)?.name??""),l=kM(A0(n,"a",is(n,"a",{fort:!1,sea:a},r.partner)),A0(s,"d",is(s,"d",{fort:o,sea:a},r.partner)),e.terrain);if((e.side==="a"?l.win:1-l.win)>=.5)return!1;let u=e.side==="a"?e.hit-1:i.players[e.defender].idx,d=0;for(let[h,f]of e.side==="a"?l.lossA:l.lossD)d+=f*(r.pushCap?Math.min(u,h,r.pushCap):h>=r.resetAt?u:Math.min(u,h));return d>=t}var yu={aim:2,push:.37-1/3,perfect:.4-1/3,edge:.06,mid:.3,period:1400,tap:220,aiPerfect:.12,aiLeast:.07},an="mid";function L0(i,e){if(!(i>e.tap))return{at:.5,zone:an};let t=((i-e.tap)/e.period+.25)%1,n=t<.5?t*2:2-t*2;return{at:n,zone:n<=e.edge?"low!":n>=1-e.edge?"high!":Math.abs(n-.5)<=e.mid/2?an:n<.5?"low":"high"}}function _u(i,e,t){return e===an?[]:Array.from({length:t.aim},(n,s)=>(e.startsWith("high")?i-t.aim:0)+s+1)}function P0(i,e,t){let n=e===an?0:e.endsWith("!")?t.perfect:t.push,s=_u(i,e,t);return Array.from({length:i},(r,o)=>1/i+(s.includes(o+1)?n/t.aim:-n/(i-t.aim)))}function I0(i,e,t,n){if(e===an)return n.die(i);let s=n.next(),r=P0(i,e,t);for(let o=0;o<i-1;o++)if(s-=r[o],s<0)return o+1;return i}function vu(i,e,t,n){let s=[0,...P0(i,t,n)],r=[1];for(let o=0;o<e;o++){let a=Array.from({length:r.length+i},()=>0);r.forEach((l,c)=>s.forEach((u,d)=>{a[c+d]+=l*u})),r=a}return r}function Vd(i,e){let t=i.route(e),n=i.moveDice(e),s=n===1?i.rules.moveFaces:n*i.rules.move2Faces,r=[];for(let o=1;o<=s&&e.idx+o<t.length;o++){let a=e.idx+o,l=t[a],c=a===t.length-1,u=c?null:i.occupant(e.index,l),d=i.board.cells.get(l).type,h=c?"goal":u!==null?"foe":i.turnsAt(e,a)!==null?l===i.board.center?"center":"shortcut":i.rules.warps&&i.board.gatePos.has(l)?"warp":d==="treasure"?"treasure":"plain",f=c||u!==null;if((f||o>=n)&&r.push({node:l,idx:a,steps:o,atLeast:f,kind:h,foe:u}),f)break}return r}var UM=i=>i.reduce((e,t)=>e+t,0)/i.length;function FM(i,e,t){let n=i.remaining(e);if(t.kind==="goal")return n+12;let s=t.idx-e.idx;if(t.foe!==null){let o=i.players[t.foe],a=Di(e.men),l=Ni(o.men),c=(f,p)=>f.filter(y=>y!==p).reduce((y,m)=>y+(m.intMin+m.intMax)/2,0),u=a.atk*3.5+c(e.men,a)-l.def*3.5-c(o.men,l)-(i.board.fort.has(t.node)?i.rules.combat.fortBonus:i.rules.combat.plainBonus),d=1/(1+Math.exp(-u/2.6)),h=4;return d*(s+h)+(1-d)*(s-1-h)}let r=i.turnsAt(e,t.idx);return r!==null?n-(i.board.routes.get(r).length-1-t.idx):t.kind==="warp"?n-UM([...i.board.gatePos].filter(([o])=>o!==t.node).map(([,o])=>i.board.routes.get(o.route).length-1-o.idx)):s}function Gd(i,e,t){let n=Vd(i,e),s=i.moveDice(e),r=vu(s===1?i.rules.moveFaces:i.rules.move2Faces,s,t,i.rules.gauge),o=n[n.length-1],a=0;return r.forEach((l,c)=>{l>0&&c>0&&(a+=l*FM(i,e,n.find(u=>u.steps===c)??o))}),a}function D0(i,e,t,n=i.rules.gauge.aiPerfect,s=i.rules.gauge.aiLeast){if(!i.gaugeOpen(e))return an;let r=Gd(i,e,an),o=Gd(i,e,"low")-r,a=Gd(i,e,"high")-r;if(Math.max(o,a)<s)return an;let l=a>=o?"high":"low";return t.next()<n?`${l}!`:l}var wa={combat:{mode:"count",keep:3,fortBonus:2,plainBonus:0},moveFaces:6,move2Faces:5,resetAt:7,pushCap:0,comeback:0,winContinue:!1,warps:!0,extraRoll:!1,bountyGp:0,bountyGauge:0,showdown:!1,showdownAdv:2,warpBattle:!1,defendAdvance:0,chainMax:4,rollGauge:!1,gauge:yu,evade:R0,partner:Bd},N0={...wa,showdown:!0,warpBattle:!0,bountyGp:10,bountyGauge:20},OM={...wa,combat:{mode:"keep",keep:3,fortBonus:2,plainBonus:1},pushCap:4,comeback:1},k0={...N0,partner:{...Bd,enabled:!0}},BM={...k0,defendAdvance:1,chainMax:4,rollGauge:!0,evade:C0},Ta={b016:{label:"",rules:N0},current:{label:"",rules:wa},v2:{label:"",rules:OM},p021:{label:"",rules:k0},p047:{label:"",rules:BM}};var bu=class{constructor(e,t,n,s=wa){ue(this,"board");ue(this,"rules");ue(this,"seed");ue(this,"players");ue(this,"order");ue(this,"roundCap");ue(this,"round",1);ue(this,"turnPos",0);ue(this,"winner",null);ue(this,"endedBy",null);ue(this,"battles",0);ue(this,"rng");ue(this,"spoils");ue(this,"chain",0);if(t.length<2)throw new Error("need 2+ players");for(let o of t)if(o.men.length<1||o.men.length>3)throw new Error("party must be 1~3 men");this.board=e,this.rules=s,this.seed=n>>>0,this.rng=Zn(this.seed),this.spoils=Zn(this.seed^918553724),this.players=t.map((o,a)=>({...o,men:[...o.men],index:a,route:"outer",idx:0,token:0,gp:0,gauge:0,fate:null,evade:s.evade.start,cards:0}));let r=t.map((o,a)=>a);for(let o=r.length-1;o>0;o--){let a=this.rng.int(o+1);[r[o],r[a]]=[r[a],r[o]]}this.order=r,this.roundCap=s.roundCap??e.roundCap??15}get over(){return this.winner!==null}get current(){return this.order[this.turnPos]}route(e){return this.board.routes.get(e.route)}nodeOf(e){return this.route(e)[e.idx]}remaining(e){return this.route(e).length-1-e.idx}moveDice(e){return Math.min(...e.men.map(t=>t.move))}playTurn(e=an,t=(n,s)=>xu(n,s)){let n=this.turnSteps(e,[]),s=n.next();for(;!s.done;)s=n.next(t(this,s.value));return s.value}*turnSteps(e,t){if(this.over)throw new Error("game over");let n=this.current,s=this.round;return yield*this.turn(n,t,e),this.over||(this.turnPos++,this.turnPos>=this.order.length&&(this.turnPos=0,this.round++,this.round>this.roundCap&&this.capEnd(t))),{player:n,round:s,events:t}}playToEnd(){let e=[];for(;!this.over;)e.push(...this.playTurn().events);return e}gaugeOpen(e){return this.rules.rollGauge&&e.fate===null}rollMove(e,t){let n=this.moveDice(e)===1?1:2,s=n===1?this.rules.moveFaces:this.rules.move2Faces,r=e.fate,o=Math.floor(s/2);return e.fate=null,Array.from({length:n},()=>r?this.rng.die(o)+(r==="high"?s-o:0):I0(s,t,this.rules.gauge,this.rng))}*turn(e,t,n){this.chain=0,(yield*this.moveOnce(e,t,n))&&this.rules.extraRoll&&!this.over&&(t.push({t:"extraRoll",player:e}),yield*this.moveOnce(e,t))}occupant(e,t){for(let n of this.players)if(n.index!==e&&n.idx>0&&this.nodeOf(n)===t)return n.index;return null}*moveOnce(e,t,n=an){let s=this.players[e],r=this.gaugeOpen(s)?n:an,o=this.rollMove(s,r),a=o.reduce((p,y)=>p+y,0),l=this.route(s),c=l.length-1,u=s.idx,d=l[u],h=Math.min(u+a,c),f=new Map;this.players.forEach((p,y)=>{if(y!==e&&p.idx>0){let m=this.nodeOf(p);f.has(m)||f.set(m,y)}});for(let p=u+1;p<=Math.min(h,c-1);p++){let y=f.get(l[p]);if(y!==void 0)return t.push({t:"move",player:e,dice:o,steps:a,from:d,path:l.slice(u+1,p+1),zone:r}),yield*this.battle(e,y,p,h,"path",t)}return s.idx=h,t.push({t:"move",player:e,dice:o,steps:a,from:d,path:l.slice(u+1,h+1),zone:r}),yield*this.arrive(e,t)}*arrive(e,t){let n=this.players[e],s=this.nodeOf(n),r=!this.rules.defendAdvance||this.chain<this.rules.chainMax;if(this.remaining(n)<=0)return this.finish(e,t),!1;let o=this.board.gatePos;if(this.rules.warps&&o.has(s)){let a=this.board.gates.filter(u=>u!==s),l=a[this.rng.int(a.length)],c=o.get(l);if(n.route=c.route,n.idx=c.idx,t.push({t:"warp",player:e,from:s,to:l}),this.rules.warpBattle&&r){let u=this.occupant(e,l);if(u!==null)return yield*this.battle(e,u,n.idx,null,"warp",t)}}if(this.corner(n,t),this.rules.showdown&&r&&n.route!=="outer"){let l=this.route(n).indexOf(this.board.center);if(l>n.idx){let c=this.occupant(e,this.board.center);if(c!==null)return yield*this.battle(e,c,l,null,"showdown",t)}}return!1}*battle(e,t,n,s,r,o){let a=this.players[e],l=this.players[t],c=this.route(a),u=c.length-1,d=c[n],h=this.rules,f=h.combat,p=this.board.fort.has(d)?f.fortBonus:f.plainBonus,y={attacker:e,defender:t,node:d,hit:n,terrain:p,cause:r},m=yield*this.offer(y,!1);if(m)return yield*this.slip(m,e,t,n,s,r,o);let g=!1;if(h.bountyGp||h.bountyGauge){let P=this.players.map(R=>this.remaining(R));g=P.every((R,k)=>k===t||P[t]<R)}let M=this.board.fort.has(d),A=gu.includes(this.board.cells.get(d)?.name??""),E=is(a.men,"a",{fort:!1,sea:A},h.partner),T=is(l.men,"d",{fort:M,sea:A},h.partner),S=[],x=null;for(;!x;){if(S.length>=1e3)throw new Error("battle did not resolve");let P=Ea(a.men,"a",0,a.token,f,this.rng,E),R=Ea(l.men,"d",p,l.token,f,this.rng,T);if(a.token=0,l.token=0,S.push({a:P,d:R}),x=zd(S),x||r==="showdown"||!(a.evade||l.evade))continue;o.push({t:"tie",attacker:e,defender:t,node:d,score:P.total});let k=yield*this.offer(y,!0);if(k)return yield*this.slip(k,e,t,n,s,r,o)}this.battles++,this.chain++,o.push({t:"battle",attacker:e,defender:t,node:d,terrain:p,result:x,cause:r,chain:this.chain,left:Math.min(this.route(a).length-1-n,this.remaining(l))}),this.loot(x.attackerWins?a:l,o);let b=h.comeback;if(x.attackerWins){if(g&&(a.gp+=h.bountyGp,a.gauge+=h.bountyGauge,o.push({t:"bounty",player:e,target:t,gp:h.bountyGp,gauge:h.bountyGauge})),h.winContinue&&s!==null){if(a.idx=s,this.push(l,x.diff,o),s>=u)return this.finish(e,o),!0}else a.idx=n,this.push(l,x.diff,o);if(b&&(l.token=b),this.corner(a,o),h.showdown&&d===this.board.center&&h.showdownAdv){let P=this.nodeOf(a);if(a.idx=Math.min(a.idx+h.showdownAdv,this.route(a).length-1),o.push({t:"showdownWin",player:e,from:P,to:this.nodeOf(a)}),this.remaining(a)<=0)return this.finish(e,o),!0;this.corner(a,o)}return!0}return a.idx=n-1,this.push(a,x.diff,o),b&&(a.token=b),h.defendAdvance&&(yield*this.advance(t,h.defendAdvance,o)),!1}*offer(e,t){if(e.cause==="showdown")return null;for(let n of["d","a"]){let s=n==="d"?e.defender:e.attacker;if(this.players[s].evade>0&&(yield{...e,player:s,side:n,tie:t}))return this.players[s].evade--,n}return null}*slip(e,t,n,s,r,o,a){let l=this.players[t],c=this.route(l),u=c.length-1,d={t:"evade",player:e==="a"?t:n,side:e,attacker:t,defender:n,node:c[s]};if(e==="a"){let f=o==="path"&&l.idx!==s-1;return l.idx=s-1,a.push({...d,path:[c[s-1]],to:c[s-1]}),f?yield*this.arrive(t,a):(o==="warp"&&this.corner(l,a),!1)}let h=Math.min(u,Math.max(r??0,s+1));for(let f=s+1;f<=Math.min(h,u-1);f++){let p=this.occupant(t,c[f]);if(p!==null)return a.push({...d,path:c.slice(s+1,f+1),to:c[f]}),yield*this.battle(t,p,f,h,"path",a)}return l.idx=h,a.push({...d,path:c.slice(s+1,h+1),to:c[h]}),yield*this.arrive(t,a)}loot(e,t){let n=this.rules.evade;if(!n.max)return;let s=this.spoils.next(),r=e.evade<n.max,o=n.cards&&e.cards<n.cardMax,a=s<n.earn.evade?"evade":s<n.earn.evade+n.earn.card&&n.cards?"card":null;a==="evade"&&!r?a=o?"card":null:a==="card"&&!o&&(a=r?"evade":null),a==="evade"?e.evade++:a==="card"&&e.cards++,t.push({t:"loot",player:e.index,kind:a})}*advance(e,t,n){let s=this.players[e],r=this.nodeOf(s);for(let o=0;o<t&&this.remaining(s)>0;o++){let a=this.route(s)[s.idx+1],l=this.remaining(s)>1?this.occupant(e,a):null;if(l===null){s.idx++;continue}if(this.chain<this.rules.chainMax){o&&n.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.battle(e,l,s.idx+1,null,"advance",n);return}break}this.nodeOf(s)===r&&this.remaining(s)>0||(n.push({t:"advance",player:e,from:r,to:this.nodeOf(s)}),yield*this.arrive(e,n))}shortcutsAhead(e,t=this.moveDice(e)===1?this.rules.moveFaces:2*this.rules.move2Faces){let n=this.route(e),s=[];for(let r=e.idx+1;r<=Math.min(e.idx+t,n.length-2);r++)this.turnAt(e.route,r)&&s.push(n[r]);return s}turnsAt(e,t){return this.turnAt(e.route,t)}turnAt(e,t){let n=this.board;return e==="outer"?t>0&&2*t%n.S===0&&n.turn.has(t/n.S)?t/n.S:null:typeof e=="number"&&n.routes.has(mu(e))&&n.routes.get(e)[t]===n.center?mu(e):null}push(e,t,n){let s=this.nodeOf(e),r=this.rules,o=!1;if(r.pushCap?e.idx=Math.max(0,e.idx-Math.min(t,r.pushCap)):t>=r.resetAt?(e.idx=0,o=!0):e.idx=Math.max(0,e.idx-t),e.idx===0)e.route="outer";else if(e.route!=="outer"){let a=M0(e.route);e.idx<a*this.board.S?e.route="outer":e.route!==a&&e.idx<this.board.routes.get(a).indexOf(this.board.center)&&(e.route=a)}n.push({t:"push",player:e.index,from:s,to:this.nodeOf(e),steps:t,reset:o})}corner(e,t){let n=this.turnAt(e.route,e.idx);n!==null&&(e.route=n,t.push({t:"shortcut",player:e.index,node:this.nodeOf(e)}))}finish(e,t){this.winner=e,this.endedBy="goal",t.push({t:"finish",player:e,round:this.round})}capEnd(e){let t=this.players.map(r=>this.remaining(r)),n=Math.min(...t),s=t.map((r,o)=>[r,o]).filter(([r])=>r===n).map(([,r])=>r);this.winner=s.length===1?s[0]:s[this.rng.int(s.length)],this.endedBy="cap",this.round=this.roundCap,e.push({t:"roundCap",winner:this.winner,remaining:t})}place(e,t,n){let s=this.players[e];s.route=t,s.idx=n}setRng(e){this.rng=e}rngState(){return this.rng.state()}};function Aa(i,e,t){let n=[],s=()=>i.filter(r=>!e.has(r.id)&&!n.includes(r));for(let r of["공격","방어","지능"]){let o=s().filter(a=>a.role===r);if(o.length||(o=s().filter(a=>a.role==="솔로")),o.length||(o=s()),!o.length)break;n.push(o[t.int(o.length)])}return n.forEach(r=>e.add(r.id)),n}var U0={freeze:100,slide:280,hold:1050,flash:220,perPlayer:2};var F0={idle:{length:2,loop:!0,tracks:{torso:{sy:[[0,1],[1,1.018],[2,1]],sx:[[0,1],[1,.995],[2,1]]},head:{r:[[0,0],[1,-1.2],[2,0]],y:[[0,0],[1,-3],[2,0]]},plume:{r:[[0,-3],[.55,7],[1.5,-8],[2,-3]]},armL_up:{r:[[0,0],[1,2.5],[2,0]]},armL_lo:{r:[[0,0],[1,-1.5],[2,0]]},armR_up:{r:[[0,0],[1,-2.5],[2,0]]},armR_lo:{r:[[0,0],[1,1.5],[2,0]]},hand_sword:{r:[[0,0],[1,1],[2,0]]}}},move:{length:1,loop:!0,tracks:{root:{y:[[0,0,"o"],[.25,-46,"i"],[.5,0,"o"],[.75,-46,"i"],[1,0]],sy:[[0,.93,"o"],[.08,1],[.25,1.03,"i"],[.45,1],[.5,.93,"o"],[.58,1],[.75,1.03,"i"],[.95,1],[1,.93]],sx:[[0,1.05,"o"],[.08,1],[.25,.98,"i"],[.45,1],[.5,1.05,"o"],[.58,1],[.75,.98,"i"],[.95,1],[1,1.05]],r:[[0,0],[.25,-3],[.5,0],[.75,3],[1,0]]},legL:{y:[[0,0],[.25,-22],[.5,0],[1,0]],r:[[0,0],[.25,6],[.5,0],[1,0]]},legR:{y:[[0,0],[.5,0],[.75,-22],[1,0]],r:[[0,0],[.5,0],[.75,-6],[1,0]]},head:{y:[[0,4],[.12,0],[.5,4],[.62,0],[1,4]],r:[[0,0],[.25,2],[.5,0],[.75,-2],[1,0]]},plume:{r:[[0,10],[.25,-8],[.5,10],[.75,-8],[1,10]]},armL_up:{r:[[0,0],[.25,12],[.5,0],[.75,-6],[1,0]]},armL_lo:{r:[[0,0],[.25,-8],[.5,0],[.75,4],[1,0]]},armR_up:{r:[[0,0],[.25,6],[.5,0],[.75,-12],[1,0]]},armR_lo:{r:[[0,0],[.25,-4],[.5,0],[.75,8],[1,0]]}}},attack:{length:.6,loop:!1,tracks:{root:{y:[[0,0],[.18,-8,"i"],[.3,4],[.45,2],[.6,0]],sx:[[0,1],[.18,.98,"i"],[.3,1.04],[.45,1.02],[.6,1]],sy:[[0,1],[.18,1.02,"i"],[.3,.96],[.45,.98],[.6,1]]},torso:{r:[[0,0],[.18,-5,"i"],[.3,6],[.45,5],[.6,0]]},head:{r:[[0,0],[.18,-4,"i"],[.3,3],[.45,2],[.6,0]]},plume:{r:[[0,0],[.18,12,"i"],[.3,-18],[.42,10],[.6,0]]},armR_up:{r:[[0,0],[.18,-150,"i"],[.24,-70,"l"],[.3,22],[.45,18],[.6,0]],sy:[[0,1],[.18,1,"i"],[.24,.75,"l"],[.3,1],[.6,1]]},armR_lo:{r:[[0,0],[.18,-25,"i"],[.3,12],[.45,10],[.6,0]]},hand_sword:{r:[[0,0],[.18,-20,"i"],[.3,38],[.45,32],[.6,0]]},armL_up:{r:[[0,0],[.18,10,"i"],[.3,-6],[.45,-4],[.6,0]]},legL:{r:[[0,0],[.18,3],[.3,-4],[.6,0]]},legR:{r:[[0,0],[.18,-3],[.3,5],[.6,0]]}},fx:{flash:[[0,0],[.26,0,"o"],[.3,.85,"i"],[.42,0],[.6,0]],slash:[[0,0],[.24,0,"o"],[.29,1],[.36,.8,"i"],[.46,0],[.6,0]]},slash_arc:{center:[400,520],radius:380,from_deg:-65,to_deg:115,width:46}}};var O0={slash:{label:"칼 내려치기",length:.8,loop:!1,tracks:{root:{y:[[0,0],[.22,-10,"i"],[.32,10,"o"],[.5,8],[.8,0]],sx:[[0,1],[.22,.97,"i"],[.32,1.05],[.5,1.03],[.8,1]],sy:[[0,1],[.22,1.03,"i"],[.32,.95],[.5,.97],[.8,1]]},torso:{r:[[0,0],[.22,-7,"i"],[.32,9,"o"],[.5,8],[.8,0]]},head:{r:[[0,0],[.22,-5,"i"],[.32,5],[.5,4],[.8,0]]},plume:{r:[[0,0],[.22,14,"i"],[.34,-22],[.48,12],[.8,0]]},armR_up:{r:[[0,0],[.22,-172,"i"],[.32,-25,"l"],[.5,-20],[.8,0]]},armR_lo:{r:[[0,0],[.22,-20,"i"],[.32,10],[.5,8],[.8,0]]},hand_sword:{r:[[0,0],[.22,-35,"i"],[.32,30],[.5,25],[.8,0]]},armL_up:{r:[[0,0],[.22,14,"i"],[.32,-8],[.8,0]]},legL:{r:[[0,0],[.22,3],[.32,-6],[.8,0]]},legR:{r:[[0,0],[.22,-3],[.32,6],[.8,0]]}},fx:{flash:[[0,0],[.3,0],[.33,.6],[.46,0]],slash:[[0,0],[.23,0],[.28,1],[.42,.6],[.58,0]]},slash_arc:{center:[360,470],radius:430,from_deg:-110,to_deg:55,width:62}},thrust:{label:"창 찌르기",length:.75,loop:!1,tracks:{root:{x:[[0,0],[.2,-30,"i"],[.3,50,"o"],[.48,44],[.75,0]],y:[[0,0],[.2,4],[.3,6],[.75,0]]},torso:{r:[[0,0],[.2,-8,"i"],[.3,10,"o"],[.48,9],[.75,0]]},head:{r:[[0,0],[.2,-4],[.3,4],[.75,0]]},plume:{r:[[0,0],[.2,16,"i"],[.32,-20],[.5,8],[.75,0]]},armR_up:{r:[[0,0],[.2,-35,"i"],[.3,-88,"o"],[.48,-85],[.75,0]],sy:[[0,1],[.2,.92],[.3,1.12],[.48,1.1],[.75,1]]},armR_lo:{r:[[0,0],[.2,55,"i"],[.3,-4,"o"],[.48,-2],[.75,0]]},hand_sword:{r:[[0,0],[.2,15,"i"],[.3,2,"o"],[.48,2],[.75,0]]},armL_up:{r:[[0,0],[.2,20],[.3,-10],[.75,0]]},legL:{r:[[0,0],[.2,-4],[.3,8],[.75,0]]},legR:{r:[[0,0],[.2,4],[.3,-10],[.75,0]]}},fx:{flash:[[0,0],[.28,0],[.31,.5],[.44,0]],slash:[[0,0],[.27,0],[.3,1],[.44,.5],[.56,0]]},slash_arc:{center:[760,3530],radius:3e3,from_deg:-96,to_deg:-84,width:34,color:"210,235,255"}},bow:{label:"활 쏘기",length:1,loop:!1,tracks:{root:{x:[[0,0],[.3,6],[.56,16,"o"],[.75,10],[1,0]]},torso:{r:[[0,0],[.3,-6],[.5,-7],[.56,-2,"o"],[1,0]]},head:{r:[[0,0],[.3,-8],[.5,-8],[1,0]]},plume:{r:[[0,0],[.3,8],[.58,-14],[.75,6],[1,0]]},armL_up:{r:[[0,0],[.3,86,"o"],[.5,88],[.56,92],[.8,86],[1,0]]},armL_lo:{r:[[0,0],[.3,4],[.8,4],[1,0]]},armR_up:{r:[[0,0],[.3,105,"o"],[.5,70,"i"],[.56,50,"o"],[.8,50],[1,0]]},armR_lo:{r:[[0,0],[.3,10],[.5,95,"i"],[.56,60,"o"],[.8,60],[1,0]]},hand_sword:{r:[[0,0],[.3,-100,"o"],[.5,-150,"i"],[.56,-110,"o"],[.8,-110],[1,0]]}},fx:{flash:[[0,0],[.54,0],[.57,.4],[.68,0]],arrow:[[0,0],[.55,0],[.56,.02,"l"],[.8,1]]}},fan:{label:"부채·붓 휘두르기",length:.9,loop:!1,tracks:{root:{y:[[0,0],[.18,4],[.42,-8,"o"],[.6,-4],[.9,0]]},torso:{r:[[0,0],[.18,5,"i"],[.42,-6,"o"],[.6,-4],[.9,0]]},head:{r:[[0,0],[.18,6],[.42,-6],[.9,0]]},plume:{r:[[0,0],[.18,-8],[.44,16],[.6,-6],[.9,0]]},armR_up:{r:[[0,0],[.18,25,"i"],[.42,-160,"o"],[.6,-150],[.9,0]]},armR_lo:{r:[[0,0],[.18,30,"i"],[.42,-15,"o"],[.9,0]]},hand_sword:{r:[[0,0],[.18,15],[.42,-30],[.9,0]]},armL_up:{r:[[0,0],[.18,-10],[.42,30,"o"],[.6,26],[.9,0]]},armL_lo:{r:[[0,0],[.42,40],[.9,0]]}},fx:{flash:[[0,0],[.4,0],[.44,.35],[.58,0]],slash:[[0,0],[.2,0],[.32,.9],[.46,1],[.66,0]]},slash_arc:{center:[276,470],radius:400,from_deg:60,to_deg:-205,width:54,color:"255,215,120"}}};var B0=i=>Object.fromEntries(Object.entries(i).filter(([e])=>!e.startsWith("_"))),GM={...B0(F0),...B0(O0)};var VM={C21:"assets/cutin/C21.webp"},Ra={현무:{band:"#26344d",edge:"#7fb3c8",ink:"#e8f2f7"},주작:{band:"#a9302a",edge:"#ffb36b",ink:"#fff4ea"},백호:{band:"#dfe3e8",edge:"#8a94a3",ink:"#1d232b"},청룡:{band:"#17685f",edge:"#7fe0c3",ink:"#effffa"}},WM=[["C03","C05","황산벌의 맞수"],["C07","C05","고구려와 신라의 맞수"]],XM={C21:{any:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",comeback:"신에게는 아직 열두 척의 배가 남아 있사옵니다"}},$M={rival:"맞수 대결",showdown:"결전 칸",sixes:"주사위가 모두 6!",comeback:"지략으로 뒤집다",ability:"어빌리티"},Mu=()=>({perPlayer:new Map,lastMan:"",rivalsSeen:new Set});function qM(i){let e=i.filter(t=>t===6).length;return i.length>=2&&e===i.length||e>=3}function Wd(i,e,t){let n=i.result.rolls[i.result.rolls.length-1],s=u=>({player:u==="a"?i.attacker:i.defender,roll:u==="a"?n.a:n.d}),r=[],o=new Set(e[i.attacker].map(u=>u.id)),a=new Set(e[i.defender].map(u=>u.id));for(let[u,d,h]of WM){let f=o.has(u)&&a.has(d)?u:o.has(d)&&a.has(u)?d:null;if(!f)continue;let p=`${[u,d].sort().join("-")}:${[i.attacker,i.defender].sort().join("-")}`;t.rivalsSeen.has(p)||(t.rivalsSeen.add(p),r.push({kind:"rival",stage:"start",side:"a",prefer:f,sub:h}))}i.cause==="showdown"&&r.push({kind:"showdown",stage:"start",side:"a"});for(let u of["a","d"]){let d=s(u).roll.roll.dice;qM(d)&&r.push({kind:"sixes",stage:"dice",side:u,sub:d.every(h=>h===6)?"주사위가 모두 6!":`6이 ${d.filter(h=>h===6).length}개!`})}let l=i.result.attackerWins?"a":"d",c=l==="a"?"d":"a";s(l).roll.roll.sum<s(c).roll.roll.sum&&r.push({kind:"comeback",stage:"result",side:l});for(let u of r){let{player:d}=s(u.side);if((t.perPlayer.get(d)??0)>=U0.perPlayer)continue;let h=e[d],f=h.find(m=>m.id===s(u.side).roll.lead),p=h.find(m=>m.id===u.prefer)??h.find(m=>VM[m.id])??f;if(p.id===t.lastMan)continue;t.perPlayer.set(d,(t.perPlayer.get(d)??0)+1),t.lastMan=p.id;let y=XM[p.id];return{kind:u.kind,stage:u.stage,side:u.side,man:p,line:y?.[u.kind]??y?.any??`${p.name}!`,sub:u.sub??$M[u.kind]}}return null}var Dt=new URLSearchParams(location.search),ki=Dt.get("auto")==="1",Be={scale:Dt.get("fast")==="1"?.25:1,now:0,skip:!1,slow:1,fast:1},$d=new Set;function Ie(i,e){return new Promise(t=>{e(0),$d.add({t:0,ms:Math.max(1,i*Be.slow),fn:e,done:t})})}var He=i=>Ie(i,()=>{}),qd=new Set,ui=i=>(qd.add(i),()=>qd.delete(i));function Yd(i){let e=i/Be.scale*Be.fast;Be.now+=i/1e3;for(let t of[...$d]){t.t+=Be.skip?1e9:e;let n=Math.min(1,t.t/t.ms);t.fn(n),n>=1&&($d.delete(t),t.done())}for(let t of qd)t(i/1e3,Be.now)}var Qe={io:i=>i*i*(3-2*i),out:i=>1-(1-i)**3,in:i=>i*i*i,back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2},Wt=(i,e,t)=>i+(e-i)*t,YM=new sa,Xd=new Map;function hi(i,e=!0,t=!1){return Xd.has(i)||Xd.set(i,YM.loadAsync(i).then(n=>(n.colorSpace=e?pn:ci,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Nr),n)).catch(()=>null)),Xd.get(i)}function _t(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new Xo(n);return s.colorSpace=pn,s.anisotropy=4,s}var di=["#3f8fe0","#d8483c","#4aa453","#e0a52c"],ln=["나","컴퓨터 1","컴퓨터 2","컴퓨터 3"],Su={일반:"#e4e1d8",매직:"#56b063",레어:"#4a97ea",유니크:"#a465e0",전설:"#f0b93a"};var Zd={},Ls=(i,e)=>Zd[i]??(Zd[i]=e()),H0=()=>Ls("slash",()=>_t(256,256,i=>{let e=i.createRadialGradient(100,150,60,100,150,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.35)"),e.addColorStop(.9,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.beginPath(),i.arc(100,150,128,-1.75,.75),i.arc(128,128,78,.6,-1.6,!0),i.fill()})),ZM=()=>Ls("burst",()=>_t(256,256,i=>{i.translate(128,128);let e=i.createRadialGradient(0,0,4,0,0,124);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,214,120,.95)"),e.addColorStop(.65,"rgba(238,92,60,.6)"),e.addColorStop(1,"rgba(180,30,40,0)"),i.fillStyle=e,i.beginPath();for(let t=0;t<28;t++){let n=t%2?40+t*7%16:96+t*37%30,s=t/28*Math.PI*2;i.lineTo(Math.cos(s)*n,Math.sin(s)*n)}i.fill()})),QM=()=>Ls("puff",()=>_t(128,128,i=>{for(let[e,t,n]of[[64,64,46],[40,74,30],[88,72,32],[62,40,30]]){let s=i.createRadialGradient(e,t,2,e,t,n);s.addColorStop(0,"rgba(236,230,220,.9)"),s.addColorStop(1,"rgba(180,172,166,0)"),i.fillStyle=s,i.fillRect(0,0,128,128)}})),Eu=()=>Ls("line",()=>_t(256,32,i=>{let e=i.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.85,"rgba(255,250,225,1)"),e.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,16),i.lineTo(230,5),i.lineTo(256,16),i.lineTo(230,27),i.fill()})),JM=()=>Ls("arrow",()=>_t(256,48,i=>{i.fillStyle="#5b3a20",i.fillRect(24,21,196,6),i.fillStyle="#dfe5ec",i.beginPath(),i.moveTo(256,24),i.lineTo(212,10),i.lineTo(220,24),i.lineTo(212,38),i.fill(),i.fillStyle="#d8392f",i.beginPath(),i.moveTo(4,6),i.lineTo(58,22),i.lineTo(58,26),i.lineTo(4,42),i.lineTo(20,24),i.fill()})),z0=()=>Ls("ink",()=>_t(256,96,i=>{i.strokeStyle="rgba(16,14,22,.95)",i.lineCap="round";for(let e=0;e<26;e++)i.lineWidth=2+e%5*2,i.globalAlpha=.5+e%3*.2,i.beginPath(),i.moveTo(8+e*13%40,30+e*1.5),i.quadraticCurveTo(120,6+e*2.3,210+e*17%40,40+e*.9),i.stroke()})),KM=()=>Ls("wind",()=>_t(128,256,i=>{i.strokeStyle="rgba(214,255,238,.9)",i.lineCap="round";for(let e=0;e<4;e++)i.lineWidth=12-e*2.4,i.globalAlpha=1-e*.2,i.beginPath(),i.arc(8-e*14,128,92,-1.05+e*.1,1.05-e*.1),i.stroke()}));function In(i,e,t,n,s,r=!0,o="#fff"){let a=new We(new rn(t,n),new Bt({map:e,color:o,transparent:!0,depthTest:!1,depthWrite:!1,side:Ht,blending:r?ri:Ts}));return a.position.copy(s),a.position.z+=.3,a.renderOrder=50,i.add(a),a}var wn=i=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()};function V0(i,e,t,n=.95){let r=new We(new rn(e,e,9,1),new Bt({transparent:!0,opacity:0,depthWrite:!1,vertexColors:!0,blending:ri})),o=r.geometry.attributes.position.count,a=new An(new Float32Array(o*3),3);r.geometry.setAttribute("color",a),r.position.set(0,t,-.12),i.add(r);let l=0,c=!1,u=ui(d=>{l+=d,r.position.y=t+.012*e*Math.sin(l*1.3);for(let h=0;h<o;h++){let f=h%10,p=h>9?.18:0,y=Math.min(1,Math.max(0,l*2.6-(9-f)*.16-p))*(.86+.14*Math.sin(l*2.2+f*.9));a.setXYZ(h,y,y,y)}a.needsUpdate=!0,r.material.map&&(r.material.opacity=n)});return hi("assets/demo/hunmin_text.webp").then(d=>{d&&!c&&(r.material.map=d,r.material.needsUpdate=!0,l=0)}),()=>{c||(c=!0,u(),wn(r))}}function jM(i,e,t=!1){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,(e%5+(t?1-n.getX(s):n.getX(s)))/5,(1-Math.floor(e/5)+n.getY(s))/2)}var G0=i=>Ls(i?"bird1":"bird0",()=>_t(128,128,e=>{e.lineJoin="round",e.lineWidth=5,e.strokeStyle="#2b2730";let t=(n,...s)=>{e.fillStyle=n,e.beginPath(),e.moveTo(s[0],s[1]);for(let r=2;r<s.length;r+=4)e.quadraticCurveTo(s[r],s[r+1],s[r+2],s[r+3]);e.closePath(),e.stroke(),e.fill()};i?t("#dfe5ee",62,66,60,20,34,8,30,40,48,70):t("#dfe5ee",60,70,50,110,26,116,34,86,46,66),t("#ffffff",8,78,30,62,58,60,84,44,100,52,112,58,100,66,84,88,52,86,30,88,8,78),i?t("#ffffff",74,64,84,22,62,4,48,34,54,68):t("#ffffff",74,68,74,112,48,124,50,92,54,66),t("#e0a33a",105,55,114,56,118,60,110,62,105,61),e.fillStyle="#2b2730",e.beginPath(),e.arc(98,56,2.6,0,7),e.fill(),e.fillStyle="#f6efdc",e.lineWidth=3,e.strokeRect(84,74,20,11),e.fillRect(84,74,20,11),e.fillStyle="#b5342a",e.fillRect(92,74,4,11)})),Yt={async letters(i,e,t,n){let s=await hi("assets/demo/hunmin_line.webp"),r=Math.sign(t.x-e.x)||1,o=In(i,H0(),n*1.35,n*1.35,e.clone().add(new C(r*n*.3,0,0)),!0,"#ffc94a");if(o.scale.x=r,Ie(300,p=>{o.rotation.z=r*Ca(1.1,-.9,Qe.out(p)),o.material.opacity=1-p*p}).then(()=>wn(o)),!s)return;let a=10,l=Math.abs(t.x-e.x)*1.42,c=(e.x+t.x)/2-l/2,u=l/a*1.2,d=In(i,z0(),l*1.12,u*2.1,new C((e.x+t.x)/2,(e.y+t.y)/2-n*.1,e.z),!1),h=Array.from({length:a},(p,y)=>{let m=In(i,s,u,u,e);return jM(m.geometry,y),m.renderOrder=52,m.material.opacity=0,m});d.renderOrder=51,d.material.opacity=0;let f=p=>[c+l*(p+.5)/a,Ca(e.y,t.y,(p+.5)/a)+n*(.05*Math.sin((p+.5)/a*Math.PI)-.1)];Ie(260,p=>{d.material.opacity=.85*p,d.scale.x=r*(.4+.6*Qe.out(p))}),await Ie(420,p=>h.forEach((y,m)=>{let g=Qe.out(Math.min(1,Math.max(0,p*1.9-m*.09))),[M,A]=f(m);y.position.set(M,A+(1-g)*.12*n,e.z+.35),y.scale.setScalar(.6+.4*g),y.material.opacity=g})),Ie(300,p=>{d.material.opacity=.85*(1-p)}).then(()=>wn(d)),await Ie(330,p=>h.forEach((y,m)=>{let g=r>0?a-1-m:m,M=Qe.in(Math.min(1,Math.max(0,(p-.12)*1.9-g*.07))),[A,E]=f(m);y.position.set(Ca(A,t.x,M),Ca(E,t.y,M),e.z+.35),y.scale.setScalar(1-.35*M),y.material.opacity=M>=1?0:1})),h.forEach(wn)},async dove(i,e,t,n,s=900,r=!1){let o=In(i,G0(!0),n*.5,n*.5,e,!1);o.scale.x=t,await Ie(s,a=>{o.material.map=G0(Math.floor(a*14)%2===0),o.position.set(e.x+t*n*(r?.14+.24*a:Qe.in(a)*1.5),e.y+n*(.1+1.15*a)+Math.sin(a*14)*.02*n,e.z+.4),o.rotation.z=t*.35*a,o.material.opacity=a>.8?(1-a)*5:1}),wn(o)},slash(i,e,t,n,s="#fff"){let r=In(i,H0(),n*1.5,n*1.5,e,!0,s);r.scale.x=t,Ie(260,o=>{r.rotation.z=t*Ca(.9,-.9,Qe.out(o)),r.material.opacity=1-o*o}).then(()=>wn(r))},thrust(i,e,t,n){for(let s=0;s<3;s++){let r=e.clone();r.y+=(s-1)*.16*n;let o=In(i,Eu(),n*1.5,n*(s===1?.24:.12),r);o.scale.x=t,Ie(240+s*40,a=>{o.position.x=e.x+t*(a-.6)*n*.7,o.material.opacity=1-a}).then(()=>wn(o))}},burst(i,e,t){let n=In(i,ZM(),t,t,e);n.rotation.z=Math.random()*3,Ie(420,s=>{n.scale.setScalar(.4+Qe.out(s)*1.1),n.material.opacity=1-s*s}).then(()=>wn(n));for(let s=0;s<9;s++){let r=s/9*6.28+Math.random(),o=In(i,Eu(),t*.4,t*.05,e);o.rotation.z=r,Ie(380,a=>{let l=Qe.out(a)*t*.85;o.position.x=e.x+Math.cos(r)*l,o.position.y=e.y+Math.sin(r)*l,o.material.opacity=1-a}).then(()=>wn(o))}},smoke(i,e,t){for(let n=0;n<5;n++){let s=In(i,QM(),t*.6,t*.6,e,!1),r=n*1.3;Ie(620+n*60,o=>{s.position.x=e.x+Math.cos(r)*o*t*.4,s.position.y=e.y+o*t*(.2+n*.05),s.scale.setScalar(.5+o),s.material.opacity=.85*(1-o)}).then(()=>wn(s))}},async arrow(i,e,t){let n=In(i,JM(),.95,.18,e,!1),s=In(i,Eu(),1.2,.1,e),r=t.clone().sub(e),o=r.length();await Ie(110+o*38,a=>{let l=Math.sin(a*Math.PI)*o*.06;n.position.set(e.x+r.x*a,e.y+r.y*a+l,e.z+.3),n.rotation.z=Math.atan2(r.y+Math.cos(a*Math.PI)*o*.19,r.x),s.position.copy(n.position),s.position.x-=Math.sign(r.x)*.6,s.rotation.z=n.rotation.z}),wn(n),wn(s)},async ball(i,e,t){let n=new We(new Ys(.13,14,10),new Sn({color:"#2a2628",roughness:.4,metalness:.6,emissive:"#7a2408"}));i.add(n),await Ie(260,s=>{n.position.lerpVectors(e,t,s),n.position.y+=Math.sin(s*Math.PI)*.35,n.position.z+=.3}),n.removeFromParent()},async wind(i,e,t,n){let s=[0,1,2].map(()=>In(i,KM(),n*.5,n,e)),r=Math.sign(t.x-e.x)||1;await Ie(330,o=>s.forEach((a,l)=>{let c=Math.max(0,Math.min(1,o*1.3-l*.15));a.position.lerpVectors(e,t,c),a.position.z+=.3,a.scale.set(r*(.6+c*.7),.6+c*.7,1),a.material.opacity=Math.sin(c*Math.PI)**.5})),s.forEach(wn)},async ink(i,e,t,n){let s=In(i,z0(),1,1,e,!1),r=In(i,Eu(),1,1,e,!0,"#ffd98a"),o=t.clone().sub(e);await Ie(300,a=>{let l=Qe.out(a);for(let[c,u]of[[s,.62],[r,.1]])c.scale.set(o.x*l||.01,n*u,1),c.position.set(e.x+o.x*l*.5,e.y+o.y*l*.5,e.z+.3)}),Ie(300,a=>{s.material.opacity=1-a,r.material.opacity=1-a}).then(()=>{wn(s),wn(r)})}},Ca=(i,e,t)=>i+(e-i)*t;var W0={C01:{foot:377,chin:140,eye:107,head:24,top:7,scale:.9481,walk:{foot:310,eye:105.5}},C03:{foot:376.6,chin:165,eye:137.5,head:54,top:6.5,scale:1.0706,walk:{foot:308,eye:126.5}},C05:{foot:376.9,chin:171,eye:145,head:61,top:7.1,scale:1.104,walk:{foot:316,eye:134.5}},C07:{foot:376.6,chin:170,eye:135,head:63,top:7.4,scale:1.0595,walk:{foot:308,eye:125.7}},C08:{foot:377,chin:138,eye:104,head:23,top:7,scale:.9377,walk:{foot:308,eye:99}},C09:{foot:377,chin:138,eye:105.5,head:9,top:7,scale:.9429,walk:{foot:313,eye:106}},C10:{foot:378,chin:145,eye:112,head:54,top:6,scale:.9624,walk:{foot:312,eye:107.6}},C11:{foot:377,chin:135,eye:101,head:9,top:7,scale:.9275,walk:{foot:312,eye:99.8}},C13:{foot:377,chin:148,eye:117.5,head:9,top:7,scale:.9865,walk:{foot:307,eye:107}},C14:{foot:376.6,chin:162,eye:132,head:29,top:5.5,scale:1.0465,walk:{foot:313,eye:125}},C15:{foot:378,chin:145,eye:113.5,head:17,top:6,scale:.9679,walk:{foot:313,eye:112}},C17:{foot:377,chin:140,eye:108,head:9,top:7,scale:.9517,walk:{foot:311,eye:107}},C18:{foot:376.6,chin:166,eye:138,head:60,top:6.5,scale:1.0729,walk:{foot:314,eye:126.4}},C19:{foot:376.6,chin:168,eye:139,head:58,top:6.5,scale:1.0774,walk:{foot:314,eye:130.6}},C20:{foot:377.3,chin:155,eye:127.5,head:61,top:6.7,scale:1.0249,walk:{foot:308,eye:115}},C21:{foot:377.4,chin:200,eye:166,head:92,top:21.5,scale:1.2111,walk:{foot:317,eye:155.5}},C22:{foot:378,chin:140,eye:106.5,head:23,top:6,scale:.9429,walk:{foot:315,eye:105.5}},C23:{foot:378,chin:139,eye:104,head:12,top:6,scale:.9343,walk:{foot:313,eye:109}},C25:{foot:377.3,chin:165,eye:131,head:34,top:6.7,scale:1.0395,walk:{foot:314,eye:123.6}},C26:{foot:378,chin:145,eye:111.5,head:41,top:6,scale:.9606,walk:{foot:313,eye:108.3}},C29:{foot:377,chin:145,eye:110,head:34,top:7,scale:.9109,walk:{foot:307,eye:102}},C30:{foot:376.6,chin:168,eye:138,head:57,top:7.4,scale:1.0729,walk:{foot:307,eye:122.3}},C31:{foot:377,chin:132,eye:100,head:35,top:7,scale:.9242,walk:{foot:313,eye:101.4}}};var X0=W0,Qd=i=>X0[i]?.scale??1,tS=Math.max(...Object.values(X0).map(i=>i.scale)),Jd=i=>+(Qd(i)/tS).toFixed(3),fi=i=>`<img class="sdi" src="assets/demo/sd/${i}.webp" alt="" style="--k:${Jd(i)}">`;var Kd="doh.save.v1",q0=()=>({v:1,started:!1,name:"길손",hero:"",parties:[[],[],[]],cur:0,map:0,snd:{bgm:.7,sfx:.9,off:!1},tempo:"full",help:!1}),$0=(i,e)=>typeof i=="number"&&i>=0&&i<=1?i:e;function nS(){let i=q0();try{let e=JSON.parse(localStorage.getItem(Kd)??"null");if(!e||e.v!==1)return i;let t=Array.isArray(e.parties)?e.parties:[];return{v:1,started:e.started===!0,name:typeof e.name=="string"&&e.name.trim()?e.name.slice(0,8):i.name,hero:typeof e.hero=="string"?e.hero:"",parties:[0,1,2].map(n=>Array.isArray(t[n])?t[n].filter(s=>typeof s=="string").slice(0,3):[]),cur:[0,1,2].includes(e.cur)?e.cur:0,map:Number.isInteger(e.map)&&e.map>=0?e.map:0,snd:{bgm:$0(e.snd?.bgm,i.snd.bgm),sfx:$0(e.snd?.sfx,i.snd.sfx),off:e.snd?.off===!0},tempo:e.tempo==="fast"?"fast":"full",help:e.help===!0,m:e.m}}catch{return i}}var Ge=nS(),La=!0;function cn(){try{localStorage.setItem(Kd,JSON.stringify(Ge)),La=!0}catch{La=!1}}function Y0(){for(let i of Object.keys(Ge))delete Ge[i];Object.assign(Ge,q0());try{localStorage.removeItem(Kd)}catch{La=!1}}var Z0=[{file:"village1",theme:"shop",sec:162.1},{file:"village2",theme:"shop",sec:203.8},{file:"cards1",theme:"cards",sec:175.9},{file:"cards2",theme:"cards",sec:160.2},{file:"victory1",theme:"victory",sec:14.9,loop:11.4276,once:!0},{file:"victory2",theme:"victory",sec:13.8,loop:10.2848,once:!0},{file:"battle1_hwimori",theme:"battle",sec:46.5,loop:43.0336,strong:"battle1_hwimori_strong"},{file:"battle2_jajinmori",theme:"battle",sec:61.4,loop:57.8715,strong:"battle2_jajinmori_strong"},{file:"samul_byeoldalgeori",theme:"board",sec:101.2,loop:97.28},{file:"solemn1_daepiri",theme:"board",sec:101.8,loop:98.3118,strong:"solemn1_daepiri_strong"},{file:"lyric_gayageum_gutgeori",theme:"home",sec:87.8,loop:84.3227},{file:"lyric_gayageum_gutgeori_strong",theme:"home",sec:86.7,loop:84.3227,hot:!0},{file:"victory1_strong",theme:"victory",sec:15.1,loop:11.4276,once:!0,hot:!0},{file:"victory2_strong",theme:"victory",sec:14.2,loop:10.2848,once:!0,hot:!0},{file:"victory_samul_feast",theme:"result",sec:48.5,loop:45.0395,once:!0},{file:"victory_samul_short",theme:"victory",sec:17.4,loop:13.8912,once:!0,w:.3}];var Q0={bounce:4,stop:3,grab:2,step:5,slash:2,metal:3,heavy:3,punch:3,thud:3,paper:3,cloth:3,card:3,tap:3};var tf={dice:Dt.get("dice")??"A",call:Dt.get("call")??"a",battleMusic:Dt.get("bm")??"all"},Iu=Z0,rS=Q0,oS=Dt.get("turbo")==="1",aS={home:["home"],shop:["shop","home"],cards:["cards","home"],draw:["draw","home"],board:["board","home"],battle:["battle"],victory:["victory","home"],result:["result","home"]},ng={victory:"result",result:"home"},it=null,ss,Da,Ru,jr,pi=()=>it.currentTime,cf=()=>Ge.snd.off||document.hidden,to=(i,e,t)=>{let n=i.gain,s=pi(),r=n.value;n.cancelScheduledValues(s),n.setValueAtTime(r,s),n.linearRampToValueAtTime(e,s+t)},Na=Math.PI*2,Ia=44100;function lS(i,e){let t=it.createBuffer(1,Math.ceil(i*Ia),Ia),n=t.getChannelData(0),s=n.length;for(let r=0;r<s;r++)n[r]=e(r/Ia,r)*Math.min(1,(s-r)/400);return t}var io=()=>Math.random()*2-1;function ig(i,e=.5){let t=0,n=0;return s=>{let r=2*Math.sin(Math.PI*Math.min(9e3,i(s))/Ia);return t+=r*n,n+=r*(io()-t-e*n),n}}var or=i=>e=>i.reduce((t,[n,s,r])=>t+s*Math.sin(Na*n*e)*Math.exp(-e*r),0),rs=(i,e,t)=>n=>t*(Math.sin(Na*(i*n+i*.9*(1-Math.exp(-n*28))/28))*Math.exp(-n*e)+.35*io()*Math.exp(-n*90)),cS=(i,e,t=1)=>Math.sin(Math.PI*Math.min(1,i/e))**t,Ui=(i,e,t,n)=>{let s=ig(r=>e+(t-e)*(r/i),.7);return[i,r=>n*s(r,0)*cS(r,i,1.6)]},uS=(i,e,t)=>{let n=Math.round(Ia/i),s=Float32Array.from({length:n},io);return[e,(r,o)=>{let a=o%n,l=s[a];return s[a]=t*.5*(s[a]+s[(a+1)%n]),l*.8}]},rr=(i,e)=>[.08,t=>e*(Math.sin(Na*i*t)*Math.exp(-t*70)+.5*io()*Math.exp(-t*160))],wu=(...i)=>(e,t)=>i.reduce((n,s)=>n+s(e,t),0),Pa=i=>{let e=[392,440,523,659,784].slice(0,i),t=e.map((r,o)=>({at:o*.075,g:or([[r,.2,4.5],[r*2,.07,7],[r*3.01,.03,11]])})),n=rs(62,5,.8),s=or([[523,.22,1.5],[1052,.12,2.2],[1571,.07,3.2],[2210,.04,5]]);return[i>4?2.6:.8+i*.1,(r,o)=>t.reduce((a,l)=>a+(r>=l.at?l.g(r-l.at,o):0),0)+(i>4?n(r,o)+(r>.42?n(r-.42,o)+s(r-.42,o):0):0)]},J0={drum:()=>[.7,rs(74,7,.75)],bigdrum:()=>[1.1,rs(56,4.2,.95)],gong:()=>[2.6,wu(or([[147,.3,1.3],[222,.2,1.7],[311,.15,2.3],[438,.1,3],[597,.06,4.2]]),i=>.06*io()*Math.exp(-i*9))],bell:()=>[.8,or([[tf.dice==="C"?784:tf.dice==="B"?1047:988,.35,6],[1986,.15,9],[3850,.07,16]])],reel:()=>[.035,i=>.4*(Math.sin(Na*1450*i)*Math.exp(-i*190)+.5*io()*Math.exp(-i*330))],lock:()=>[.16,wu(rr(880,.6)[1],rs(170,34,.35))],clack:()=>rr(620,.5),whoosh:()=>Ui(.22,700,2600,.9),sweep:()=>Ui(.34,300,1300,1.2),wind:()=>Ui(.6,500,1700,1),brush:()=>Ui(.36,2400,900,.6),twang:()=>uS(196,.45,.985),arrow:()=>Ui(.2,3200,1500,.5),boom:()=>{let i=ig(()=>240,.6),e=rs(44,4.5,.9);return[1,(t,n)=>e(t,n)+.9*i(t,n)*Math.exp(-t*6)]},t1:()=>Pa(1),t2:()=>Pa(2),t3:()=>Pa(3),t4:()=>Pa(4),t5:()=>Pa(5),bounce:()=>rr(430,.5),stop:()=>rr(620,.45),grab:()=>rr(500,.3),step:()=>[.12,rs(95,45,.22)],slash:()=>Ui(.24,1200,4200,.9),metal:()=>[.4,or([[1240,.2,13],[2090,.14,17],[3310,.1,24]])],heavy:()=>[.6,wu(or([[520,.25,9],[911,.16,12],[1630,.08,18]]),rs(70,12,.5))],punch:()=>[.3,rs(88,16,.8)],thud:()=>[.25,rs(150,24,.6)],paper:()=>Ui(.2,2600,4200,.45),cloth:()=>Ui(.26,500,1100,.6),card:()=>Ui(.13,2400,3800,.35),coin:()=>[.5,wu(or([[2100,.16,12],[3170,.1,15]]),i=>i>.09?.16*Math.sin(Na*2640*i)*Math.exp(-(i-.09)*11):0)],tap:()=>rr(900,.16),latch:()=>rr(340,.6),lid:()=>Ui(.4,260,620,.7)},jd=new Map,nf=new Map,K0=new Map,j0=new Map,Du=[];function ut(i,e={}){if(!it||cf()||Be.skip)return;let t=pi()+(e.delay??0);if(t-(j0.get(i)??-1)<.028)return;j0.set(i,t);let n=nf.get(i),s,r=0;if(n?.length){let o=Math.floor(Math.random()*n.length);n.length>1&&o===K0.get(i)&&(o=(o+1)%n.length),K0.set(i,o),{b:s,at:r}=n[o]}else{if(!J0[i])return;if(!jd.has(i)){let o=lS(...J0[i]()),a=o.getChannelData(0),l=0;for(let c of a)l=Math.max(l,Math.abs(c));if(l>.6)for(let c=0;c<a.length;c++)a[c]*=.6/l;jd.set(i,o)}s=jd.get(i)}hS(s,t,(e.rate??1)*(e.flat?1:.94+Math.random()*.12),e.vol??1,r),Dt.has("sndlog")&&Du.push({n:i,at:t,p:performance.now()})}function hS(i,e,t,n,s=0){let r=it.createBufferSource(),o=it.createGain();return r.buffer=i,r.playbackRate.value=t,o.gain.value=n,r.connect(o).connect(Da),r.start(e,s),r}async function dS(){await Promise.all(Object.entries(rS).flatMap(([i,e])=>Array.from({length:e},async(t,n)=>{try{let s=await it.decodeAudioData(await(await fetch(`assets/audio/sfx/${i}${n}.mp3`)).arrayBuffer()),r=s.getChannelData(0),o=0;for(;o<r.length&&Math.abs(r[o])<.012;)o++;nf.set(i,[...nf.get(i)??[],{b:s,at:o<r.length?o/s.sampleRate:0}])}catch{}})))}function sg(i=150){if(!it||cf()||Be.skip)return{up(){},end(){}};let e=it,t=e.createOscillator(),n=e.createOscillator(),s=e.createGain(),r=e.createGain(),o=e.createBiquadFilter();t.type="sawtooth",t.frequency.value=i,o.type="bandpass",o.frequency.value=620,o.Q.value=1.4,n.frequency.value=13,s.gain.value=.1,r.gain.value=.12,n.connect(s).connect(r.gain),t.connect(o).connect(r).connect(Da),t.start(),n.start();let a=!0,l=()=>{a&&(a=!1,s.gain.value=0,r.gain.setTargetAtTime(0,e.currentTime,.05),t.stop(e.currentTime+.3),n.stop(e.currentTime+.3))};return Dt.has("sndlog")&&Du.push({n:"whir",at:pi(),p:performance.now()}),{up(){a&&(i*=1.09,t.frequency.linearRampToValueAtTime(i,e.currentTime+.15),o.frequency.linearRampToValueAtTime(Math.min(1500,620*(i/150)),e.currentTime+.15))},end:l}}var Nu=()=>it?Math.min(120,Math.max(0,(it.baseLatency+(it.outputLatency||0))*1e3-45)):0,eg={칼:[["slash",.8,1]],대도:[["sweep",1,.8]],창:[["whoosh",.6,1.15]],활:[["twang",.5,1],["arrow",.4,1]],화포:[["boom",.8,1.1]],부채:[["wind",.9,1]],붓:[["brush",1.4,1]]},tg={칼:[["metal",.7,1],["punch",.7,1]],대도:[["heavy",1,.85],["bigdrum",.6,1]],창:[["metal",.6,1.25],["thud",.9,.9]],활:[["thud",1,1.2],["punch",.45,1.2]],화포:[["boom",1,.8],["heavy",.5,.8]],부채:[["cloth",1,.9],["punch",.5,.9]],붓:[["paper",1,1],["punch",.45,1]]},as=i=>(eg[i]??eg.칼).forEach(([e,t,n])=>ut(e,{vol:t,rate:n})),rg=i=>(tg[i]??tg.칼).forEach(([e,t,n])=>ut(e,{vol:t,rate:n}));var ef=new Map,eo=new Map,so=new Map;function uf(i){let e=eo.get(i);if(e)return e;let t=ef.get(i);return t||(t=fetch(`assets/audio/bgm/${i}.mp3`).then(n=>{if(!n.ok)throw new Error(i);return n.arrayBuffer()}),ef.set(i,t),t.catch(()=>ef.delete(i))),e=t.then(n=>it.decodeAudioData(n.slice(0))).then(n=>(eo.get(i)===e&&so.set(i,n),n)),eo.set(i,e),e.catch(()=>eo.delete(i)),e}function sf(){let i=new Set([It,jt].flatMap(e=>e?[e.song.file,e.song.strong]:[]).concat(Vn?.file,Vn?.strong,no?.file,Ps?.file));for(let e of[...eo.keys()])i.has(e)||(eo.delete(e),so.delete(e))}var Cu=class{constructor(e,t,n){ue(this,"song",e);ue(this,"a",t);ue(this,"end",n);ue(this,"out",it.createGain());ue(this,"p",it.createGain());ue(this,"s",it.createGain());ue(this,"b",null);ue(this,"src",new Set);ue(this,"t0",0);ue(this,"n",0);ue(this,"timer",0);ue(this,"at",0);ue(this,"hot",!1);ue(this,"on",!1);ue(this,"want",!1);ue(this,"L");this.L=e.loop,this.out.gain.value=0,this.s.gain.value=0,this.p.connect(this.out),this.s.connect(this.out),this.out.connect(jr);let s=e.strong&&so.get(e.strong);s&&(this.b=s)}get pos(){if(!this.on)return this.at;let e=pi()-this.t0;return e<0?this.n?e+this.L:0:e}spawn(e,t,n,s){if(s>=e.duration)return;let r=it.createBufferSource();r.buffer=e,r.connect(t),r.start(n,s),this.src.add(r),r.onended=()=>{this.src.delete(r),r.disconnect()}}pass(e,t){this.spawn(this.a,this.p,e,t),this.b&&this.spawn(this.b,this.s,e,t)}play(e=.02,t=1){if(this.on)return this;this.on=!0,this.n=0;let n=pi()+.03;return this.t0=n-this.at,this.pass(n,this.at),this.out.gain.cancelScheduledValues(0),this.out.gain.setValueAtTime(0,n),this.out.gain.linearRampToValueAtTime(t,n+e),this.timer=window.setInterval(()=>this.tick(),400),this}tick(){if(this.song.once){if(this.end&&pi()>=this.t0+this.L-.2){let e=this.end;this.end=void 0,e()}return}for(;this.t0+this.L<pi()+3;)this.t0+=this.L,this.n++,this.pass(this.t0,0)}pause(e){if(this.on){this.at=this.pos,this.on=!1,clearInterval(this.timer),to(this.out,0,e);for(let t of this.src)try{t.stop(pi()+e+.05)}catch{}}}kill(e){this.pause(e),this.end=void 0,window.setTimeout(()=>this.out.disconnect(),e*1e3+300)}heat(e){if(this.want=e,!!this.song.strong){if(e&&!this.b){this.warm();return}e!==this.hot&&(this.hot=e,to(this.p,e?0:1,.5),to(this.s,e?1:0,.5))}}async warm(){let e=this.song.strong;if(!e||this.b)return;let t=await uf(e).catch(()=>null);if(!(!t||this.b||It!==this&&jt!==this)){if(this.b=t,this.on)for(let n of this.n?[this.t0-this.L,this.t0]:[this.t0]){let s=Math.max(n,pi()+.05);this.spawn(t,this.s,s,s-n)}this.want&&this.heat(!0)}}},Gn=[],os=-1,hf="home",rf="",ar=null,It=null,jt=null,Vn=null,no=null,Ps=null,Au=0,ka=!1,Lu=0,of=new Map,fS="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",Pu=i=>aS[i].flatMap(e=>rf&&(e==="board"||e==="battle")?[`${e}:${rf}`,e]:[e]).find(e=>Iu.some(t=>t.theme===e))??null;function df(i){let e=Iu.filter(a=>a.theme===i),t=of.get(i),n=e.find(a=>a.file===Dt.get("bgm"));if(n)return n;let s=e.filter(a=>a.file!==t?.file);if(s.length||(s=e),t){let a=s.filter(l=>!!l.hot!=!!t.hot);a.length&&e.some(l=>l.hot)&&(s=a)}let r=Math.random()*s.reduce((a,l)=>a+(l.w??1),0),o=s.find(a=>(r-=a.w??1)<0)??s[s.length-1];return of.set(i,o),o}var lr=()=>cf()||Ge.snd.bgm<=0,pS=()=>!!It||!!Ps||!!Gn[os]?.song;function af(i){if(!it||!ar||lr())return;let e=++Au,t=ar,n=df(t);if(Ps=null,n.loop){Ps=n,uf(n.file).then(r=>{e===Au&&(Ps=null,!lr()&&(lf(i),It=new Cu(n,r,n.once?()=>mi(ng[t]??"home"):void 0).play(),t.startsWith("board")&&(ag(ka),lg()),sf()))}).catch(()=>{e===Au&&(Ps=null)});return}lf(i),os=os===0?1:0;let s=Gn[os];clearTimeout(s.stop),s.song=n,s.el.src=`assets/audio/bgm/${n.file}.mp3`,s.g.gain.cancelScheduledValues(0),s.g.gain.value=0,to(s.g,1,i),s.el.play().catch(()=>{s.song=null}),sf()}function lf(i){It?.kill(i),It=null;let e=Gn[os];e&&mS(e,i)}function mS(i,e){i.song&&(to(i.g,0,e),i.song=null,clearTimeout(i.stop),i.stop=window.setTimeout(()=>i.el.pause(),e*1e3+60))}function mi(i,e){if(hf=i,e!==void 0&&(rf=e),i!=="board"&&i!=="battle"&&(ka=!1,Vn=null),!it)return;Ua(!1),jt?.kill(.25),jt=null,clearTimeout(Lu);let t=Pu(i);if(t===ar&&pS()&&!ng[i]){It?.heat(t?.startsWith("board")?ka:!1),It&&!It.on&&!lr()&&It.play(.4);return}ar=t,t?af(.8):(Au++,Ps=null,lf(.8))}function Ua(i){it&&to(jr,i?.32:1,i?.25:.8)}function og(i){(jt??It)?.heat(i)}function ff(i){ka=i<=5,!(!it||!ar?.startsWith("board")||!It)&&(i<=12&&It.warm(),ag(ka))}var ag=i=>It?.heat(i);async function lg(){let i=Pu("battle"),e=Pu("victory");i&&!Vn&&(Vn=df(i)),no??(no=Iu.find(t=>t.theme===e&&t.once&&!t.hot)??null),sf();for(let t of[Vn?.file,Vn?.strong,no?.file])t&&await uf(t).catch(()=>null)}function cg(i){if(!it)return;clearTimeout(Lu);let e=Be.scale,t=Vn&&so.get(Vn.file),n=!1;t&&Vn&&(i||tf.battleMusic==="all")&&!lr()?(n=!0,It?.pause(.25),jt=new Cu(Vn,t).play(),jt.warm()):Ua(!0),(n?[0]:i?[0,.22,.44,.55,.66]:[0,.3,.45]).forEach((r,o)=>window.setTimeout(()=>ut(o?"drum":"bigdrum",{vol:o?.55:.75,flat:!0}),r*1e3*e))}var Tu=2.4;function ug(i){if(!it||!jt)return;jt.kill(.25),jt=null;let e=no&&so.get(no.file);if(!i||!e||lr()||Be.skip)return;let t=it.createBufferSource(),n=it.createGain(),s=pi()+.42;t.buffer=e,n.gain.setValueAtTime(.9,s),n.gain.setValueAtTime(.9,s+Tu-.9),n.gain.linearRampToValueAtTime(0,s+Tu),t.connect(n).connect(Ru),t.start(s),t.stop(s+Tu),hg=s+Tu,Dt.has("sndlog")&&Du.push({n:"sting",at:s,p:performance.now()})}var hg=0;function dg(){if(!it)return;jt?.kill(.25),jt=null,Ua(!1);let i=It;clearTimeout(Lu),Lu=window.setTimeout(()=>{It===i&&i&&!jt&&!lr()&&i.play(.5)},Math.max(0,hg-pi()-.5)*1e3),ar?.startsWith("board")&&(Vn&&(Vn=null),lg())}function gS(){if(!oS){if(it){it.state!=="running"&&!document.hidden&&it.resume();return}try{it=new AudioContext,it.resume(),ss=it.createDynamicsCompressor(),ss.threshold.value=-8,ss.ratio.value=8,ss.attack.value=.002,ss.release.value=.12,ss.connect(it.destination),[Da,Ru,jr]=[0,0,0].map(()=>it.createGain()),Da.connect(ss),jr.connect(Ru).connect(ss),ro(),Gn=[0,1].map(()=>{let i=new Audio,e=it.createGain(),t={el:i,g:e,song:null};return i.preload="auto",i.src=fS,e.gain.value=0,it.createMediaElementSource(i).connect(e).connect(jr),i.play().catch(()=>{}),i.addEventListener("timeupdate",()=>{t.song&&t===Gn[os]&&i.duration>10&&i.duration-i.currentTime<1.6&&af(1.5)}),i.addEventListener("ended",()=>{t.song&&t===Gn[os]&&af(.3)}),t}),dS(),window.setTimeout(()=>mi(hf),250),Dt.has("sndlog")&&Object.assign(window,{__snd:{ac:it,out:ss,log:Du,decks:Gn,songs:Iu,pick:df,last:of,near:ff,now:()=>{let i=jt??It;return{key:jt?Pu("battle"):ar,song:i?.song.file??Gn[os]?.song?.file??null,hot:i?.hot??!1,on:i?.on??!1,pos:i?.pos??0,held:jt&&It?[It.song.file,It.pos]:null,duck:jr.gain.value,mem:[...so.values()].reduce((e,t)=>e+t.length*t.numberOfChannels*4,0)/1e6}}}})}catch{it=null}}}function ro(){if(!it)return;Da.gain.value=Ge.snd.off?0:Ge.snd.sfx**1.6*.85,Ru.gain.value=Ge.snd.off?0:Ge.snd.bgm**1.6*.85;let i=Gn[os];lr()?(Gn.forEach(e=>e.el.pause()),document.hidden||(jt?.kill(.05),jt=null,It?.pause(.05))):It?!It.on&&!jt&&It.play(.3):i?.song?i.el.play().catch(()=>{}):Gn.length&&!Ps&&mi(hf)}function fg(){return Ge.snd.off=!Ge.snd.off,cn(),ro(),Ge.snd.off}var pf=()=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="${Ge.snd.off?"M16 9l6 6M22 9l-6 6":"M16 8.5q3 3.5 0 7M18.5 5.5q6 6.5 0 13"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;for(let i of["pointerdown","pointerup","click","keydown"])addEventListener(i,gS,{capture:!0,passive:!0});var xS=()=>{it&&(document.hidden?(Gn.forEach(i=>i.el.pause()),it.suspend()):it.resume().then(ro))};document.addEventListener("visibilitychange",xS);addEventListener("pagehide",()=>{Gn.forEach(i=>i.el.pause())});addEventListener("click",i=>{let e=i.target.closest?.("button,.s-card,.seat,.st");e&&ut(e.matches(".roll")?"grab":e.matches(".give")?"coin":e.matches(".s-card,.seat,.ptab button,.s-nav button,.sh-x")?"card":"tap",{vol:.8})},{capture:!0});var mf=`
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
}`,yS=`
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
}`,_S="uniform sampler2D map; uniform vec4 cell; uniform float op; varying vec2 vUv; void main(){ float a = texture2D(map, cell.xy + vUv * cell.zw).a; if (a < 0.3) discard; gl_FragColor = vec4(0.04, 0.03, 0.06, op * (1.0 - vUv.y * 0.65)); }",vS=`#include <packing>
uniform sampler2D map; uniform vec4 cell; varying vec2 vUv; void main(){ if (texture2D(map, cell.xy + vUv * cell.zw).a < 0.4) discard; gl_FragColor = packDepthToRGBA(gl_FragCoord.z); }`,pg=new rn(1,1,10,18).translate(0,.5,0),gg=new na(.36,.47,40).rotateX(-Math.PI/2),bS=["atk","hit","win","lose"],mg=null,MS=()=>mg??(mg=fetch("assets/demo/sd/views.json").then(i=>i.json()).catch(()=>({}))),SS=new ji(.34,28).rotateX(-Math.PI/2),Fa=class{constructor(e,t,n={}){ue(this,"man",e);ue(this,"opt",n);ue(this,"root",new Pt);ue(this,"body",new Pt);ue(this,"mesh");ue(this,"shadow");ue(this,"blob");ue(this,"ring");ue(this,"u");ue(this,"dir",1);ue(this,"v",{});ue(this,"maps",{});ue(this,"nrm",null);ue(this,"blank");ue(this,"away",!1);ue(this,"mood","base");ue(this,"shot",-1);ue(this,"off");ue(this,"size");let s=this.size=t*Qd(e.id),r=new _s(new Uint8Array([128,128,255,255]),1,1);r.needsUpdate=!0;let o=new _s(new Uint8Array([0,0,0,0]),1,1);o.needsUpdate=!0,this.blank=r,this.u={rig:{value:1},cell:{value:new Mt(0,0,1,1)},face:{value:o},fr:{value:new Mt(0,0,1,1)},fk:{value:0},fi:{value:0},map:{value:o},nrm:{value:r},L:{value:new C(-.55,.62,.62)},rimC:{value:new qe("#bfe0ff")},walk:{value:0},legs:{value:0},bend:{value:0},breath:{value:0},squash:{value:1},cloth:{value:1},flash:{value:0},gray:{value:0},flip:{value:1},dim:{value:1},op:{value:.34}},this.mesh=new We(pg,new Ln({uniforms:this.u,vertexShader:mf,fragmentShader:yS,side:Ht})),this.mesh.scale.setScalar(s),this.mesh.rotation.x=-(n.tilt??0),this.body.add(this.mesh),n.cast&&(this.mesh.castShadow=!0,this.mesh.customDepthMaterial=new Ln({uniforms:this.u,vertexShader:mf,fragmentShader:vS,side:Ht})),this.shadow=new We(pg,new Ln({uniforms:this.u,vertexShader:mf,fragmentShader:_S,transparent:!0,depthWrite:!1,side:Ht,polygonOffset:!0,polygonOffsetFactor:-2})),this.shadow.matrixAutoUpdate=!1,this.shadow.matrix.set(s,.42*s,0,0,0,0,0,.02,0,-.3*s,s,0,0,0,0,1),this.blob=new We(SS,new Bt({color:"#000",transparent:!0,opacity:.36,depthWrite:!1})),this.blob.scale.set(s*.75,1,s*.42),this.blob.position.y=.015,n.ground!==!1&&this.root.add(this.shadow),this.root.add(this.blob,this.body),n.ring&&(this.ring=new We(gg,new Bt({color:n.ring,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(s*.62),this.ring.position.y=.012,this.root.add(this.ring)),hi(`assets/demo/sd/${e.id}.webp`,!1).then(l=>{l&&(this.maps.front=l,this.show())}),hi(`assets/demo/sd/${e.id}_n.webp`,!1).then(l=>{l&&(this.nrm=l,this.show())}),MS().then(l=>{let c=this.v=l[e.id]??{};c.face&&(this.u.fr.value.set(...c.face),hi(`assets/demo/sd/${e.id}_f.webp`,!1).then(u=>{u&&(this.u.face.value=u)})),c.back&&hi(`assets/demo/sd/${e.id}_b.webp`,!1).then(u=>{u&&(this.maps.back=u,this.show())}),c.sheet&&hi(`assets/demo/sd/${e.id}_s.webp`,!1).then(u=>{u&&(this.maps.sheet=u,this.show())}),this.show()});let a=Math.random()*6;this.off=ui((l,c)=>{this.u.breath.value=Math.sin(c*2.6+a),this.u.legs.value<.01&&(this.u.walk.value+=l*1.6),this.maps.sheet&&this.show();let u=this.body.position.y;this.blob.material.opacity=.36/(1+u*.9),this.u.op.value=.34/(1+u*.6)})}dispose(){this.off(),this.root.removeFromParent()}face(e){this.dir=e<0?-1:1,this.show()}heading(e,t){this.away=t<-.3*Math.hypot(e,t),Math.abs(e)>.15&&(this.dir=e<0?-1:1),this.show()}front(){this.away=!1,this.show()}feel(e){this.mood=e,this.show()}show(){let e=this.u,t=this.maps,n=this.v.sheet,s=e.legs.value>.01;if(!!t.sheet&&!!n&&(this.shot>=0||s||this.away||!t.front||this.opt.side||this.mood==="base")&&n&&t.sheet){let l=this.shot>=0?2:this.away?1:0,c=this.shot>=0?this.shot:s&&n.walk>1?1+Math.floor(e.walk.value/(Math.PI*2)*n.walk)%n.walk:0;e.map.value=t.sheet,e.cell.value.set(c/n.cols,1-(l+1)/n.rows,1/n.cols,1/n.rows),e.rig.value=n.walk>1?0:1,e.nrm.value=this.blank,e.fk.value=0;let u=this.size*(n.k??1);this.mesh.scale.set(-u*this.dir,u,u),this.mesh.position.y=this.size*(n.y??0),e.flip.value=-this.dir;return}let o=this.away&&!!t.back;e.map.value=(o?t.back:t.front)??e.map.value,e.cell.value.set(0,0,1,1),e.rig.value=1,e.nrm.value=o?this.blank:this.nrm??this.blank;let a=bS.indexOf(this.mood);e.fk.value=!o&&a>=0&&this.v.face?1:0,e.fi.value=Math.max(0,a),this.mesh.scale.set(this.size*this.dir,this.size,this.size),this.mesh.position.y=0,e.flip.value=this.dir}stride(e,t=0){this.u.legs.value=1,this.u.walk.value=(e+t)*Math.PI*2;let n=Math.abs(Math.sin((e+t)*Math.PI*2)),s=!!this.maps.sheet&&(this.v.sheet?.walk??0)>1;this.body.position.y=n*(s?.03:.1)*this.size,this.u.squash.value=s?1:.95+n*.09,this.u.bend.value=s?0:.05,this.show()}rest(){this.u.legs.value=0,this.u.squash.value=1,this.u.bend.value=0,this.body.position.set(0,0,0),this.body.rotation.set(0,0,0)}async land(){await Ie(200,e=>{this.u.squash.value=1-.2*Math.sin(e*Math.PI)*(1-e*.5)}),this.u.squash.value=1}async hurt(e=1){await Ie(380,t=>{this.u.flash.value=Math.max(0,1-t*2.4)*.95,this.body.position.x=Math.sin(t*46)*.09*(1-t)*e,this.u.bend.value=-.22*this.dir*this.dir*Math.sin(t*Math.PI)*e}),this.u.flash.value=0,this.rest()}async cheer(e=2){for(let t=0;t<e;t++)await Ie(300,n=>{let s=Math.sin(n*Math.PI);this.body.position.y=s*.22*this.size,this.u.squash.value=1+.12*s-.14*Math.max(0,n-.82)*5});this.rest()}async attack(e,t,n,s=!0){let r=this.man.motion??"칼",o=()=>{l||rg(r),l=!0},a=()=>{o(),n()},l=!1,c=this.man.motion??"칼",u=Math.sign(t.x-this.root.position.x)||1;this.face(u);let d=t.clone();d.y+=this.size*.5;let h=this.root.position.clone();h.y+=this.size*.5;let f=this.size,p=c==="칼"||c==="대도"||c==="창",y=Math.max(0,Math.abs(t.x-this.root.position.x)-f*.62);if(await Ie(c==="대도"?240:180,m=>{let g=Qe.out(m);this.u.bend.value=-.2*g,this.u.squash.value=1-.1*g,this.body.position.x=-u*.12*f*g}),p)as(r),await Ie(110,m=>{let g=Qe.in(m);this.body.position.x=Wt(-u*.12*f,u*y,g),this.u.bend.value=Wt(-.2,.28,g),this.u.squash.value=Wt(.9,1.06,g),this.body.rotation.z=-u*.12*g,m+Nu()/Be.scale/(110*Be.slow)>=1&&o()}),c==="창"?Yt.thrust(e,d,u,f):Yt.slash(e,d,u,f*(c==="대도"?1.45:1.1),c==="대도"?"#ffd68a":"#ffffff"),a(),await He(s?110:60),await Ie(230,m=>{let g=Qe.io(m);this.body.position.x=u*y*(1-g),this.body.position.y=Math.sin(m*Math.PI)*.12*f,this.u.bend.value=.28*(1-g),this.body.rotation.z=-u*.12*(1-g),this.u.squash.value=1});else{if(c==="활"){if(this.v.sheet?.shoot){let m=this.v.sheet.shoot;this.u.squash.value=1,this.u.bend.value=0,await Ie(420,g=>{this.shot=Math.min(m-4,Math.floor(g*(m-3))),this.show()}),Ie(420,g=>{this.shot=Math.min(m-1,m-3+Math.floor(g*3)),this.show()}).then(()=>{this.shot=-1,this.show()})}else await He(90);as(r),this.recoil(u),await Yt.arrow(e,h,d)}else c==="화포"?(as(r),Yt.smoke(e,h.clone().add(new C(u*f*.4,0,.1)),f),this.recoil(u,1.8),await Yt.ball(e,h,d),Yt.smoke(e,d,f*1.1)):c==="부채"?(as(r),this.swing(u),await Yt.wind(e,h,d,f)):this.man.id==="C14"?(as(r),this.swing(u),await Yt.letters(e,h,d,f)):(as(r),this.swing(u),this.man.id==="C13"&&Yt.dove(e,h,u,f),await Yt.ink(e,h,d,f));a(),await He(s?160:60)}this.rest()}async recoil(e,t=1){await Ie(240,n=>{let s=Math.sin(n*Math.PI);this.body.position.x=-e*.1*t*s*this.size,this.u.bend.value=Wt(-.2,.05,n)*t})}async swing(e){await Ie(260,t=>{this.u.bend.value=Wt(-.2,.2,Qe.back(t)),this.body.position.x=e*.12*this.size*Math.sin(t*Math.PI)})}static clockNow(){return Be.now}},ES=[[0,.42],[-.62,-.26],[.62,-.26]],oo=class{constructor(e,t,n,s){ue(this,"size",t);ue(this,"root",new Pt);ue(this,"men");ue(this,"ring");ue(this,"turn",0);ue(this,"goal",0);ue(this,"off");this.men=e.map((r,o)=>new Fa(r,t*(o?1:1.12),{tilt:s})),this.men.forEach(r=>this.root.add(r.root)),this.ring=new We(gg,new Bt({color:n,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(2.35),this.ring.position.y=.012,this.root.add(this.ring),this.place(),this.off=ui(r=>{let o=Math.atan2(Math.sin(this.goal-this.turn),Math.cos(this.goal-this.turn));Math.abs(o)>.002&&(this.turn+=o*Math.min(1,r*11),this.place())})}place(){let e=Math.cos(this.turn),t=Math.sin(this.turn);this.men.forEach((n,s)=>{let[r,o]=ES[s];n.root.position.set(r*e+o*t,0,(o*e-r*t)*.9)})}dispose(){this.off(),this.men.forEach(e=>e.dispose()),this.root.removeFromParent()}async step(e,t){let n=this.root.position.clone(),s=e.x-n.x,r=e.z-n.z;Math.hypot(s,r)>.05&&(this.goal=Math.atan2(s,r),this.men.forEach(o=>o.heading(s,r))),await Ie(t,o=>{this.root.position.lerpVectors(n,e,o),this.men.forEach((a,l)=>a.stride(o,l*.17))}),ut("step",{vol:.8}),this.rest()}rest(){this.men.forEach(e=>e.rest())}front(){this.goal=0,this.men.forEach(e=>e.front())}feel(e){this.men.forEach(t=>t.feel(e))}hop(e,t=0,n=0){this.men.forEach(s=>{s.body.position.y=e,s.body.rotation.z=t,s.body.rotation.y=n})}async land(){await Promise.all(this.men.map(e=>e.land()))}async cheer(e=2){await Promise.all(this.men.map((t,n)=>He(n*70).then(()=>t.cheer(e))))}};var wS={plain:["","#fff6df","#3a2413"],center:["가운데","#ffc93f","#4a2105"],shortcut:["지름길","#ffc93f","#4a2105"],treasure:["보물","#43b36b","#fff"],warp:["워프","#2aa9c4","#fff"],foe:["상대","#d43c30","#fff"],goal:["도착","#7c2fb0","#fff"]},ku=class{constructor(e,t,n,s,r,o=1){ue(this,"faces",n);ue(this,"dice",s);ue(this,"cfg",r);ue(this,"big",o);ue(this,"group",new Pt);ue(this,"marks",[]);for(let a of t){let[l,c,u]=wS[a.kind],d=`${a.steps}${l?` ${l}`:""}`,h=l?92+l.length*50:96,f=_t(h,96,m=>{m.fillStyle=c,m.strokeStyle="#2a120a",m.lineWidth=7,m.beginPath(),m.roundRect(5,5,h-10,86,43),m.fill(),m.stroke(),m.fillStyle=u,m.font='700 60px "Demo Body", "Gowun Batang", serif',m.textAlign="center",m.textBaseline="middle",m.fillText(d,h/2,51)}),p=new ys(new Qi({map:f,transparent:!0,depthTest:!1,depthWrite:!1})),y=l?.98:.86;p.position.copy(e.pos(a.node)),p.position.y+=a.foe!==null?2.9:.35,p.renderOrder=8,this.group.add(p),this.marks.push({s:p,spot:a,w:y*h/96,h:y})}e.group.add(this.group),this.zone("mid")}zone(e){let t=vu(this.faces,this.dice,e,this.cfg),n=vu(this.faces,this.dice,"mid",this.cfg),s=(r,o)=>o.atLeast?r.slice(o.steps).reduce((a,l)=>a+l,0):r[o.steps]??0;for(let{s:r,spot:o,w:a,h:l}of this.marks){let c=s(t,o)-s(n,o),u=e==="mid"?1:c>1e-6?1.22:.86;r.material.opacity=e==="mid"||c>1e-6?1:.72,r.scale.set(a*u*this.big,l*u*this.big,1)}}dispose(){this.group.removeFromParent();for(let{s:e}of this.marks)e.material.map?.dispose(),e.material.dispose()}};var Oa=new C;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(e),Oa[n]=0,Oa.normalize();let c=.5*o/(o+a),u=1-Oa.angleTo(i)/l;return Math.sign(Oa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Uu=class i extends Rn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,y=new C,m=.5/o;for(let g=0,M=0;g<d.length;g+=3,M+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),f[M+0]=Qn(y,c,"z","y",r,n),f[M+1]=1-Qn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[M+0]=1-Qn(y,c,"z","y",r,n),f[M+1]=1-Qn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[M+0]=1-Qn(y,c,"x","z",r,e),f[M+1]=Qn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[M+0]=1-Qn(y,c,"x","z",r,e),f[M+1]=1-Qn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[M+0]=1-Qn(y,c,"x","y",r,e),f[M+1]=1-Qn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[M+0]=Qn(y,c,"x","y",r,e),f[M+1]=1-Qn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var xg={"0":"M33 313Q33 390 42 450Q52 511 81 553Q110 595 162 618Q215 640 301 640Q388 640 440 618Q493 595 522 553Q550 511 559 450Q568 389 568 312Q568 236 558 175Q549 114 520 72Q492 30 440 8Q387 -15 301 -15Q215 -15 162 8Q110 30 81 72Q52 115 42 176Q33 237 33 313M239 426L239 146L281 146Q326 146 344 156Q362 165 362 199L362 479L315 479Q271 479 255 470Q239 461 239 426","1":"M566 160L454 160L454 625L296 625L66 573L66 413L244 425L244 160L66 160L66 0L566 0","2":"M75 453L49 602Q177 640 300 640Q358 640 406 634Q453 627 487 606Q521 586 540 547Q558 508 558 442Q558 393 546 358Q534 324 502 296Q470 268 413 243Q356 218 266 188L266 160L548 160L548 0L35 0L35 125Q35 153 38 176Q42 200 52 221Q61 242 78 262Q94 281 119 302Q133 314 152 325Q170 336 192 346Q213 357 236 367Q258 377 278 386Q298 395 314 402Q330 410 343 416L343 470Q320 472 300 474Q279 475 260 475Q166 475 75 453","3":"M177 385L349 405L349 470Q334 472 310 474Q286 475 252 475Q186 475 85 454L59 602Q182 640 295 640Q341 640 386 637Q432 634 468 618Q504 603 526 571Q548 539 548 481Q548 381 465 337L465 332Q564 292 564 183Q564 113 538 74Q513 34 471 14Q429 -6 376 -10Q323 -15 269 -15Q160 -15 47 11L75 176Q172 153 236 153Q303 153 349 159L349 223L177 240","4":"M524 0L524 100L589 100L589 272L524 272L524 625L170 625L16 225L16 100L324 100L324 0M324 475L324 272L225 272L314 475","5":"M42 11L70 176Q167 153 237 153Q308 153 354 159L354 209L279 217Q217 223 176 233Q135 243 110 260Q86 276 76 302Q66 327 66 365Q66 370 68 435Q71 500 76 625L531 625L516 453L279 467L279 416L338 409Q404 401 448 385Q492 369 519 344Q546 320 558 286Q569 253 569 209Q569 146 552 103Q535 60 512 37Q492 19 464 8Q436 -2 404 -8Q373 -13 341 -14Q309 -15 283 -15Q155 -15 42 11","6":"M565 200Q565 133 546 92Q526 50 491 26Q456 2 407 -6Q358 -15 300 -15Q225 -15 174 4Q123 23 92 63Q61 103 48 165Q35 227 35 312Q35 399 50 461Q65 523 101 563Q137 603 198 622Q258 640 349 640Q368 640 395 638Q422 635 450 632Q477 628 502 624Q527 619 542 614L512 461Q471 468 433 472Q395 475 358 475Q285 475 250 466L250 415L300 415Q358 415 407 406Q456 398 491 374Q526 350 546 308Q565 267 565 200M350 178L350 257L309 257Q276 257 263 250Q250 242 250 215L250 136L291 136Q324 136 337 144Q350 151 350 178","7":"M554 625L59 625L74 448L314 451L135 0L361 0L554 500","8":"M180 625Q233 640 300 640Q346 640 390 632Q433 623 468 602Q502 581 523 546Q544 512 544 459Q544 364 477 315L477 308Q515 290 540 252Q565 214 565 171Q565 -15 300 -15Q35 -15 35 171Q35 214 60 252Q85 290 123 308L123 315Q56 361 56 459Q56 525 92 567Q128 609 180 625M350 178L350 201L281 234Q268 240 261 240Q250 240 250 223L250 136L291 136Q324 136 337 144Q350 151 350 178M250 442L250 423L315 389Q322 385 330 385Q350 385 350 403L350 484L309 484Q276 484 263 476Q250 469 250 442","9":"M349 159L349 217L299 218Q219 220 168 233Q116 246 86 272Q57 298 46 336Q34 374 34 425Q34 492 54 534Q73 576 108 600Q143 623 192 632Q241 640 299 640Q374 640 425 621Q476 602 507 562Q538 522 551 460Q564 399 564 313Q564 227 550 165Q537 103 507 63Q477 23 428 4Q379 -15 307 -15Q166 -15 53 11L81 176Q178 153 239 153Q303 153 349 159M249 447L249 376L290 376Q323 376 336 384Q349 391 349 418L349 489L308 489Q275 489 262 482Q249 474 249 447",전:"M567 265L567 452L501 452L501 602L567 602L567 760L754 760L754 265M269 413Q229 373 178 352Q126 330 70 330L40 480Q91 480 126 508Q160 537 171 602L55 602L55 752L481 752L481 602L366 602Q377 537 412 508Q446 480 497 480L467 330Q411 330 360 352Q308 373 269 413M263 150L755 150L755 0L75 0L75 285L263 285",투:"M760 414L760 282L80 282L80 750L760 750L760 618L268 618L268 582L750 582L750 450L268 450L268 414M780 246L780 104L514 104L514 0L326 0L326 104L60 104L60 246",대:"M622 760L800 760L800 0L622 0L622 310L591 310L591 10L413 10L413 760L591 760L591 460L622 460M247 600L247 190L377 190L377 40L60 40L60 750L358 750L358 600",승:"M420 575Q365 529 282 504Q200 479 100 479L70 599Q142 599 198 619Q255 639 288 676Q322 712 326 759L514 759Q518 712 552 676Q585 639 642 619Q698 599 770 599L740 479Q640 479 558 504Q475 529 420 575M60 449L779 449L779 319L60 319M603 288Q672 288 716 249Q760 210 760 144Q760 78 716 39Q672 0 603 0L237 0Q168 0 124 39Q80 78 80 144Q80 210 124 249Q168 288 237 288M553 125Q561 125 566 130Q572 136 572 144Q572 152 566 158Q561 163 553 163L287 163Q279 163 274 158Q268 152 268 144Q268 136 274 130Q279 125 287 125",리:"M760 760L572 760L572 0L760 0M485 750L60 750L60 600L298 600L298 470L60 470L60 30L505 30L505 180L248 180L248 320L485 320",패:"M632 760L800 760L800 0L632 0L632 311L602 311L602 10L435 10L435 760L602 760L602 461L632 461M60 603L60 754L405 754L405 603M390 573L379 181L405 181L405 30L60 30L60 181L86 181L75 573L216 573L220 181L245 181L249 573",배:"M800 770L632 770L632 460L602 460L602 760L434 760L434 10L602 10L602 310L632 310L632 0L800 0M394 30L394 750L247 750L247 525L207 525L207 750L60 750L60 30M247 385L247 170L207 170L207 385",연:"M762 760L762 236L574 236L574 342L489 342L489 390Q441 280 285 280Q174 280 117 337Q60 394 60 505L60 535Q60 646 117 703Q174 760 285 760Q441 760 489 650L489 685L574 685L574 760M320 575Q320 610 285 610Q250 610 250 575L250 465Q250 430 285 430Q320 430 320 465M574 485L574 542L510 542L510 535L510 505L510 485M268 256L268 151L762 151L762 1L80 0L80 256","!":"M65 400L60 750L248 750L243 400L233 228L75 228M154 178Q194 178 220 152Q247 126 247 84Q247 42 220 16Q194 -10 154 -10Q114 -10 87 17Q60 44 60 84Q60 126 87 152Q114 178 154 178"};var gf=xg,yg=new Map,xf=i=>[...i.matchAll(/([MLQC])([^MLQC]+)/g)].map(e=>[e[1],e[2].trim().split(" ").map(Number)]);function _g(i,e,t,n,s){i.save(),i.translate(t,n),i.scale(s/1e3,-s/1e3);let r=AS(e);i.translate(-(r[0]+r[2])/2,-(r[1]+r[3])/2),i.beginPath();for(let[o,a]of xf(gf[e]))o==="M"?i.moveTo(a[0],a[1]):o==="L"?i.lineTo(a[0],a[1]):o==="Q"?i.quadraticCurveTo(a[0],a[1],a[2],a[3]):i.bezierCurveTo(a[0],a[1],a[2],a[3],a[4],a[5]);i.fill("evenodd"),i.restore()}function AS(i){let e=[1e9,1e9,-1e9,-1e9];for(let[,t]of xf(gf[i]))for(let n=0;n<t.length;n+=2)e[0]=Math.min(e[0],t[n]),e[2]=Math.max(e[2],t[n]),e[1]=Math.min(e[1],t[n+1]),e[3]=Math.max(e[3],t[n+1]);return e}function RS(i){let e=Si,t=i.subPaths.map(r=>{let o=[];for(let a of r.getPoints(6))(!o.length||o[o.length-1].distanceTo(a)>.002)&&o.push(a);return o.length>1&&o[0].distanceTo(o[o.length-1])<.002&&o.pop(),o}).filter(r=>r.length>2).sort((r,o)=>Math.abs(e.area(o))-Math.abs(e.area(r))),n=(r,o)=>{let a=!1;for(let l=0,c=o.length-1;l<o.length;c=l++)o[l].y>r.y!=o[c].y>r.y&&r.x<(o[c].x-o[l].x)*(r.y-o[l].y)/(o[c].y-o[l].y)+o[l].x&&(a=!a);return a},s=[];for(let r of t){let o=s.find(a=>n(r[0],a.pts));o?(e.area(r)>0&&r.reverse(),o.s.holes.push(new es(r))):(e.area(r)<0&&r.reverse(),s.push({pts:[...r],s:new $s(r)}))}return s.map(r=>r.s)}function ao(i){let e=yg.get(i);if(e)return e;let t=new la,n=1/1e3;for(let[a,l]of xf(gf[i])){let c=l.map(u=>u*n);a==="M"?t.moveTo(c[0],c[1]):a==="L"?t.lineTo(c[0],c[1]):a==="Q"?t.quadraticCurveTo(c[0],c[1],c[2],c[3]):t.bezierCurveTo(c[0],c[1],c[2],c[3],c[4],c[5])}let s=new ta(RS(t),{depth:.16,curveSegments:6,bevelEnabled:!0,bevelThickness:.045,bevelSize:.018,bevelSegments:3});s.computeBoundingBox();let r=s.boundingBox;s.translate(-(r.min.x+r.max.x)/2,-(r.min.y+r.max.y)/2,-.1);let o={g:s,w:r.max.x-r.min.x};return yg.set(i,o),o}function Fu(i,e,t,n=.06){let s=new Pt,r=[...i].map(l=>ao(l).w),o=r.reduce((l,c)=>l+c,0)+n*(r.length-1),a=0;return[...i].forEach((l,c)=>{let u=new We(ao(l).g,t);u.position.x=a+r[c]/2-o/2,a+=r[c]+n,u.castShadow=!0,s.add(u)}),s.scale.setScalar(e),s}var bg=new C(0,1,0),vg={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},yf=new Map,vf=[[3,new C(1,0,0)],[4,new C(-1,0,0)],[1,new C(0,1,0)],[6,new C(0,-1,0)],[2,new C(0,0,1)],[5,new C(0,0,-1)]];function CS(i){return yf.has(i)||yf.set(i,vf.map(([e])=>new Sn({roughness:.24,metalness:.02,bumpScale:2.2,bumpMap:_t(128,128,t=>{t.fillStyle="#fff",t.fillRect(0,0,128,128);for(let[n,s]of vg[e]){let r=e===1?21:14.5,o=64+n*30,a=64+s*30,l=t.createRadialGradient(o,a,r*.2,o,a,r);l.addColorStop(0,"#000"),l.addColorStop(.7,"#333"),l.addColorStop(1,"#fff"),t.fillStyle=l,t.beginPath(),t.arc(o,a,r,0,7),t.fill()}}),map:_t(128,128,t=>{t.fillStyle=i,t.fillRect(0,0,128,128);let n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fffaf0"),n.addColorStop(1,"#ecdcc0"),t.fillStyle=n,t.beginPath(),t.roundRect(7,7,114,114,20),t.fill();for(let[s,r]of vg[e]){let o=e===1?19:12.5,a=64+s*30,l=64+r*30,c=e===1||e===4,u=t.createRadialGradient(a-o*.3,l-o*.4,1,a,l,o);u.addColorStop(0,c?"#7e0f12":"#0a0a0c"),u.addColorStop(1,c?"#d0302a":"#33303a"),t.fillStyle=u,t.beginPath(),t.arc(a,l,o,0,7),t.fill()}})}))),yf.get(i)}var LS=new Uu(1,1,1,4,.15),Ou=(()=>{let t=[0,1,2].map(d=>{let h=Math.PI/2+d*Math.PI*2/3;return[Math.cos(h)*.62,Math.sin(h)*.62]}),n=[],s=[],r=[],o=new sn,a={},l=0,c=(d,h,f,p)=>{for(let m of d.length===4?[0,1,2,0,2,3]:[0,1,2])n.push(...d[m]),s.push(...h[m]),r.push(f.x,f.y,f.z);let y=d.length===4?6:3;o.addGroup(l,y,p),l+=y},u=new C(0,0,-1);for(let[d,h]of[[1,1],[-1,2]])c((d>0?t:[t[0],t[2],t[1]]).map(f=>[f[0],f[1],d*.5]),(d>0?t:[t[0],t[2],t[1]]).map(f=>[.5+d*f[0]/1.5,.44+f[1]/1.5]),new C(0,0,d),h-1),a[h]=new Vt().setFromAxisAngle(new C(0,1,0),d>0?0:Math.PI);for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3],p=new C(h[0]+f[0],h[1]+f[1],0).normalize();c([[h[0],h[1],.5],[h[0],h[1],-.5],[f[0],f[1],-.5],[f[0],f[1],.5]],[[0,0],[1,0],[1,1],[0,1]],p,2+d),a[3+d]=new Vt().setFromRotationMatrix(new pt().makeBasis(u,p.clone().cross(u),p)).invert()}return o.setAttribute("position",new gt(n,3)),o.setAttribute("uv",new gt(s,2)),o.setAttribute("normal",new gt(r,3)),{geo:o,face:a}})(),_f=new Map;function PS(i,e){let t=`${i}${e}`;if(_f.has(t))return _f.get(t);let n=r=>_t(160,160,o=>{o.fillStyle=r?"#000":e?"#0f3f3a":"#26262c",o.fillRect(0,0,160,160),!r&&i>2&&(o.strokeStyle=e?"#e8b64a":"#55555c",o.lineWidth=8,o.strokeRect(5,5,150,150)),o.fillStyle=e?r?"#a87220":"#ffe08a":r?"#000":"#5a5a64",_g(o,String(i),80,i>2?80:90,i>2?150:92)}),s=new Sn({roughness:.75,metalness:0,envMapIntensity:.3,map:n(!1),emissiveMap:n(!0),emissive:e?"#ffffff":"#000000",side:Ht});return _f.set(t,s),s}function bf(i=1,e=5){let t=new We(Ou.geo,[1,2,3,4,5].map(n=>PS(n,n>=i&&n<=e)));return t.castShadow=t.receiveShadow=!0,t}function Mf(i="#b98a3e"){let e=new We(LS,CS(i));return e.castShadow=e.receiveShadow=!0,e}var Sf=i=>new Vt().setFromUnitVectors(vf.find(([e])=>e===i)[1],new C(0,0,1));function Mg(i,e,t,n="#b98a3e"){let s=e===5?bf():Mf(n);s.scale.setScalar(t);let r=e===5?Ou.face[i].clone().premultiply(new Vt().setFromAxisAngle(new C(1,0,0),i>2?-Math.PI/6:-Math.PI/2)):new Vt().setFromUnitVectors(vf.find(([o])=>o===i)[1],bg);return{mesh:s,final:r,size:t}}async function Sg(i,e,t,n,s={}){let r=new C(Math.random()-.3,.25,Math.random()-.5).normalize(),o=(s.turns??4)*Math.PI*2,a=s.height??2.4,l=new Vt().setFromAxisAngle(bg,s.yaw??(Math.random()-.5)*.9).multiply(i.final);s.tilt&&l.premultiply(s.tilt);let c=new Vt,u=[0,.42,.68,.86,1],d=1,h=Nu()/Be.scale/n;await Ie(n,f=>{let p=1-(1-f)**1.7;i.mesh.position.lerpVectors(e,t,p);let y=0;for(;y<3&&f>u[y+1];)y++;let m=Math.min(1,(f-u[y])/(u[y+1]-u[y])),g=a*[1,.38,.14,.04][y];for(i.mesh.position.y=t.y+(y===0?(e.y-t.y)*(1-m)+4*g*m*(1-m)*.6:4*g*m*(1-m));d<5&&f+h>=u[d];)(d++<4?s.onBounce:s.onStop)?.();c.setFromAxisAngle(r,o*(1-Qe.out(f))),i.mesh.quaternion.copy(c).multiply(l)})}var Ef={C21:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",C14:"사람마다 쉽게 익혀 날마다 쓰기에 편하게 하고자 할 따름이다",C10:"망설이지 마라, 이 길이 옳다",C07:"이 땅은 한 치도 내주지 않는다",C05:"물러설 곳은 없다, 나아가라!",C03:"저마다 힘써 싸워 이겨 나라의 은혜에 보답하라",C18:"성은 무너지지 않는다",C26:"만족할 줄 알거든 그만두기를 바라노라",C20:"서두르지 마라, 때가 왔다",C19:"한 사람도 물러서지 마라!",C25:"이 바닷길은 내가 지킨다",C17:"우리나라는 곧 고구려의 옛 터전을 이은 나라다",C11:"불을 당겨라!",C13:"양쪽 말을 다 들어 보았소",C09:"붓 끝에도 힘이 있습니다",C23:"쌓아 둔 것은 나누어야 빛납니다",C31:"저들은 한 달을 넘기지 못하고 굶주리고 지쳐 돌아갈 것이다",C30:"배를 앞으로! 뒤를 맡기겠소",C29:"다시 들어가면 반드시 이룰 것이다",C01:"벗과 함께라면 두렵지 않다",C08:"배운 것을 보여 드리겠습니다",C22:"적의 움직임이 보입니다",C15:"가야의 쇠는 단단하다"},wf={C21:"『난중일기』 1597년 9월 15일",C14:"『훈민정음』 어제 서문",C03:"『삼국사기』 권47 계백",C29:"『삼국사기』 권47 관창",C26:"『삼국사기』 권44 을지문덕, 우중문에게 준 시",C31:"『삼국사기』 권45 명림답부",C17:"『고려사』 서희 열전"},Bu=(i,e=Ef[i]??"함께 갑시다",t=wf[i])=>t?`“${e}”<small>${t}</small>`:`${e}<small>게임 속 대사</small>`;var cr="#241512",Eg="#d23a2c";function IS(i){let e=(s,r=8,o=cr,a=!1)=>{if(i.strokeStyle=o,i.lineWidth=r,i.lineCap=i.lineJoin="round",i.beginPath(),i.moveTo(s[0][0],s[0][1]),a&&s.length===3)i.quadraticCurveTo(s[1][0],s[1][1],s[2][0],s[2][1]);else for(let l of s.slice(1))i.lineTo(l[0],l[1]);i.stroke()},t=(s,r,o,a="#fff",l=7)=>{i.beginPath(),i.arc(s,r,o,0,7),i.fillStyle=a,i.fill(),l&&(i.strokeStyle=cr,i.lineWidth=l,i.stroke())},n=(s,r,o)=>{for(let[a,l,c]of[[0,0,1],[-.9,.25,.7],[.85,.3,.65],[-.1,-.55,.6]])t(s+a*o,r+l*o,o*c,"#fff",5);t(s,r+o*.15,o*.85,"#fff",0)};e([[8,52],[40,52]],6),e([[2,78],[30,78]],6),e([[14,104],[36,104]],6),n(40,142,17),n(74,152,10),e([[124,66],[112,88],[98,106]],8,cr,!0),e([[118,80],[142,92],[160,76]]),e([[118,80],[92,78],[76,94]]),e([[98,106],[130,116],[126,146],[142,148]]),e([[98,106],[84,130],[56,122],[50,132]]),t(134,42,26);for(let s of[-8,8])t(143+s,38,3.4,cr,0);e([[134,54],[142,57],[150,53]],4,cr,!0),e([[126,14],[132,7],[137,15]],5,cr,!0),i.save(),i.translate(80,0),i.rotate(-.42),e([[-19,2],[-38,12],[-50,5]],3.5,Eg,!0),e([[19,2],[10,19],[-7,26]],3.5,Eg,!0),i.beginPath(),i.ellipse(0,0,43,7,0,0,7),i.fillStyle="#2b2220",i.fill(),i.strokeStyle=cr,i.lineWidth=5,i.stroke(),i.beginPath(),i.moveTo(-13,-1),i.lineTo(-11,-27),i.lineTo(11,-27),i.lineTo(13,-1),i.closePath(),i.fill(),i.stroke(),i.restore()}var Tf=new Map;function wg(i){return Tf.has(i)||Tf.set(i,_t(400,560,e=>{e.scale(1.6,1.6),e.fillStyle=i==="evade"?"#2f5d50":"#7c211b",e.fillRect(0,0,250,350),e.strokeStyle="#ffcf5c",e.lineWidth=7,e.strokeRect(9,9,232,332),e.fillStyle="#fbf1da",e.beginPath(),e.moveTo(22,24),e.lineTo(228,21),e.lineTo(229,222),e.lineTo(23,224),e.closePath(),e.fill(),e.save(),e.translate(40,60),e.scale(.85,.86),i==="evade"&&IS(e),e.restore(),e.textAlign="center",e.fillStyle="#fff3d2",e.font='56px "Demo Brush", "East Sea Dokdo", serif',e.fillText(i==="evade"?"삼십육계":"카드",125,280),i==="evade"&&(e.font='700 18px "Demo Body", "Gowun Batang", serif',e.fillText("전투를 한 번 피해요",125,316))})),Tf.get(i)}var Ba='<svg class="tk" viewBox="0 0 24 30" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="27" rx="3" fill="#2f5d50" stroke="#ffcf5c" stroke-width="2"/><path d="M5 12h7M4 17h6M6 22h5" stroke="#fbf1da" stroke-width="2" stroke-linecap="round"/><path d="M12 12l7 5-7 5z" fill="#fbf1da"/></svg>';function DS(i,e){return[Math.min(i.intMin+e.bias.intLo,i.intMax),i.intMax]}function Hu(i,e){let t=n=>(n.intMin+n.intMax)*10+(n.role==="지능"?1:0);return i.intRolls.map(n=>{let s=e.find(a=>a.id===n.id),[r,o]=DS(s,i);return{man:s,value:n.value,lo:r,hi:o,top:n.value>=o}}).sort((n,s)=>t(s.man)-t(n.man))}var Tg=i=>i.total-i.intRolls.reduce((e,t)=>e+t.value,0),zu=(i,e)=>Tg(i)<Tg(e);function Ag(i){return[...i].sort((e,t)=>t.turned-e.turned||t.points-e.points||e.player-t.player)[0]??null}var Rg=i=>`오늘의 지략: ${i.name} (${i.turned?`지능으로 뒤집은 전투 ${i.turned}번`:`지능으로 더한 점수 ${i.points}`})`;var lo=i=>i==="a"?"d":"a",Ha=i=>i.terrain+i.comeback;var NS=i=>{let e=i.charCodeAt(i.length-1);return e>=44032&&e<=55203&&(e-44032)%28>0},Cg=(i,e,t)=>i+(NS(i)?e:t);function Af(i){return i<0?{text:"이미 앞섰어요! 더 벌려라",slow:!1}:i===0?{text:"지금은 동점! 이 주사위로 앞질러요",slow:!1}:i===5?{text:"마지막 하나! 6이면 앞질러요",slow:!0}:i<5?{text:`마지막 하나! ${i+1} 이상이면 앞질러요`,slow:!0}:{text:i===6?"6이 나오면 동점! 나머지는 지혜로":`${i}점 차! 남은 건 지혜뿐`,slow:!1}}function Lg(i,e){let t=Math.min(i,e),n=Math.abs(i-e);return[...Array(n).fill(i>e?"a":"d"),...Array.from({length:t*2},(s,r)=>r%2?"d":"a")]}var kS=(i,e)=>i>=e?["a","d"]:["d","a"];function Rf(i,e,t,n){let s={a:i.roll.sum+Ha(i),d:e.roll.sum+Ha(e)},r=[];for(let o of kS(s.a,s.d))for(let a of Hu(o==="a"?i:e,o==="a"?t:n)){let l=Math.sign(s.a-s.d);s[o]+=a.value;let c=Math.sign(s.a-s.d);r.push({...a,side:o,turn:l!==0&&c!==0&&l!==c,...s})}return r}var Pg=(i,e)=>!i&&e>5;var Ig=Dt.get("battle")==="C"?"C":"A",Jn=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},Tn=(i,e,t)=>new C(i,e,t),Dg=1.6,Cf=matchMedia("(prefers-reduced-motion: reduce)").matches,St={a:-1,d:1},Lf=i=>[Tn(St[i]*.9,.22,.5),Tn(St[i]*1.98,.22,.1),Tn(St[i]*1.98,1.45,-.95)],Ng=[1,.84,.84],US=2.34,za={x:0,y:4.5,z:13.6,tx:0,ty:1.95,tz:0},Fi=(i,e=.5,t=0,n={})=>new Sn({color:i,roughness:e,metalness:t,envMapIntensity:t>.5?1.25:.55,...n}),Gu=class{constructor(){ue(this,"scene",new gs);ue(this,"cam",new tn(32,1,.1,60));ue(this,"active",!1);ue(this,"times",[]);ue(this,"eye",{...za});ue(this,"look0",0);ue(this,"shake",0);ue(this,"clk",0);ue(this,"rush",!1);ue(this,"strikes",0);ue(this,"key");ue(this,"glow");ue(this,"R",null);ue(this,"set",null);ue(this,"M");ue(this,"junk",[]);ue(this,"spinning",new Set);ue(this,"offs",[]);ue(this,"T",null);ue(this,"slow",{t:0,n:0});ue(this,"bad",null)}resize(e){this.cam.aspect=e,this.cam.fov=e<.8?32*Math.min(1.5,.8/e):42,this.cam.updateProjectionMatrix()}init(e,t=!0){if(this.set)return;this.R=e;let n=this.scene;if(n.background=new qe("#1a0c10"),n.fog=new Bo("#1a0c10",13,24),t){let a=new gs,l=(u,d,h,f,p,y)=>{let m=new We(new Ys(y,16,12),new Bt({color:new qe(u).multiplyScalar(d)}));m.position.set(h,f,p),a.add(m)};a.background=new qe("#2a1512"),l("#fff1d0",9,3,7,5,2.2),l("#ff9a55",5,-8,3,2,2),l("#7fb0ff",4,8,2,-1,1.8),l("#ffffff",3,0,-1,9,1.5);let c=new Zr(e);n.environment=c.fromScene(a,.03).texture,c.dispose()}let s=this.key=new Js("#ffe9c8",4.4);s.position.set(-3.5,9,7),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-6,right:6,top:7,bottom:-5,near:1,far:24}),s.shadow.bias=-8e-4,s.shadow.normalBias=.02,s.shadow.radius=4,this.glow=new Qs("#ff6a3a",26,16),this.glow.position.set(0,2.5,-3.5),n.add(s,new Zs("#ffdcb4","#3a1518",1.3),this.glow),this.M={gold:Fi("#ffb52e",.26,.9),goldS:Fi("#8a4a10",.4,.9),ivo:Fi("#fff2dd",.35,.1),ivoS:Fi("#8c5a4a",.5,.3),red:Fi("#e8382e",.35,.25),redS:Fi("#5c0f0c",.5,.3)};{let a=new Ji(new Cn(.98,1.02,.5,6),Fi("#4b1d19",.92,0,{envMapIntensity:.2}),240),l=new nn,c=0;for(let u=-7;u<5;u++)for(let d=-10;d<10;d++)l.position.set(d*1.74+(u&1)*.87,-.3-(Math.abs(d)>2||u<-2?Math.random()*.16:0),u*1.5-.5),l.updateMatrix(),a.setMatrixAt(c,l.matrix),a.setColorAt(c++,new qe("#fff").multiplyScalar(.7+Math.random()*.3));a.receiveShadow=!0,n.add(a)}let r=a=>{let l=new Pt;l.position.x=St[a]*1.3;let c=Fi("#b32a22",.4,.15),u=Fi("#8a1f1a",.45,.15),d=new We(new Cn(1.2,1.3,.26,48),c),h=new We(new bs(1.2,.045,12,64),this.M.gold),f=new We(new Cn(.6,.7,1.36,32),u),p=new We(new bs(.6,.03,10,48),this.M.gold);d.position.y=.1,h.rotation.x=p.rotation.x=Math.PI/2,h.position.y=.23,f.position.set(St[a]*.72,.75,-.98),p.position.set(St[a]*.72,1.43,-.98);for(let g of[d,h,f])g.receiveShadow=g.castShadow=!0;l.add(d,h,f,p),n.add(l);let y=new Pt;y.position.set(St[a]*1.13,.22,2.75),y.scale.setScalar(.88),y.rotation.x=-.72;let m=new We(new Rn(2.14,1.36,.12),new on({color:"#3b1512",envMapIntensity:0}));m.position.z=-.1,m.receiveShadow=m.castShadow=!0,y.add(m);for(let[g,M,A,E]of[[2.24,.07,0,.7],[2.24,.07,0,-.7],[.07,1.46,-1.09,0],[.07,1.46,1.09,0]]){let T=new We(new Rn(g,M,.2),this.M.gold);T.position.set(A,E,-.04),T.castShadow=!0,y.add(T)}return n.add(y),{tray:y,disc:c,step:u}};this.set={a:r("a"),d:r("d")};let o=Fu("대",.46,[this.M.red,this.M.redS]);o.position.set(0,4.42,-.4),n.add(o),t&&(this.update(),this.render())}render(){let e=this.R;if(!e)return;let t=e.toneMapping,n=e.toneMappingExposure,s=e.shadowMap.autoUpdate;e.toneMapping=ca,e.toneMappingExposure=1.05,e.shadowMap.autoUpdate=!0,e.clear(),e.render(this.scene,this.cam),e.toneMapping=t,e.toneMappingExposure=n,e.shadowMap.autoUpdate=s}update(e=.016){e<.09&&(this.slow.t+=e,++this.slow.n>=45&&(this.slow.t/this.slow.n>1/32&&this.key.shadow.mapSize.x>256&&(this.key.shadow.mapSize.multiplyScalar(.5),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.slow={t:0,n:0})),this.clk+=e;for(let s of this.spinning)s.rotateX(e*17*Be.fast*s.vx),s.rotateY(e*12*Be.fast*s.vy);this.shake=Math.max(0,this.shake-e/.38);let t=Cf?0:this.shake**2*.28,n=Cf?za:this.eye;if(this.cam.position.set(n.x+(Cf?0:Math.sin(this.clk*.5)*.12)+(Math.random()-.5)*t,n.y+(Math.random()-.5)*t,n.z),this.cam.lookAt(n.tx,n.ty,n.tz),this.cam.updateMatrixWorld(),this.glow.intensity=24+Math.sin(this.clk*9)*2.2+Math.sin(this.clk*5.3)*2.2,this.T)for(let s of[this.T.a,this.T.d]){let[r,o]=this.px(Tn(St[s.s]*1.27,5.12,-.5));s.who.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%)`}}px(e){let t=e.clone().project(this.cam);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}look(e,t){let n={...this.eye},s=++this.look0;Ie(t,r=>{if(s===this.look0)for(let o in e){let a=o;this.eye[a]=n[a]+(e[a]-n[a])*Qe.io(r)}})}add(e,t=this.scene){return t.add(e),this.junk.push(e),e}flash(e,t,n,s="#fff",r=1.8){let o=this.add(new ys(new Qi({map:kg(),color:s,blending:ri,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})));o.position.copy(e),Ie(n,a=>{o.scale.setScalar(t+Qe.out(a)*r),o.material.opacity=1-a*a,a>=1&&o.removeFromParent()})}paint(e,t=!1){let n=String(Math.min(99,Math.max(0,Math.round(e.score)))).padStart(2,"0");if(e.dig.forEach((s,r)=>{let o=n[r];if(s.v===o)return;if(s.v=o,t){s.m.geometry=ao(o).g;return}let a=!1;Ie(260,l=>{s.m.rotation.x=-Math.PI*2*Qe.out(l),l>.35&&!a&&(a=!0,s.m.geometry=ao(s.v).g)})}),this.T)for(let s of[this.T.a,this.T.d]){let r=s.score>this.T[lo(s.s)].score;s.dig.forEach(o=>{o.m.material=r?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS]}),s.who.classList.toggle("lead",r)}e.num.userData.label=n}plus(e,t,n=!1){e.score+=t,this.paint(e),Be.skip||ut(n?"lock":"reel",{vol:n?.9:.6}),Ie(n?460:260,s=>{let r=Math.sin(s*Math.PI);e.num.scale.setScalar(1+r*(n?.42:.2)),e.num.position.z=-.5+r*(n?1:.4)})}bone(e,t,n,s,r){let o=Object.assign(e,{home:t,s:n,face:s,spin:0,vx:1,vy:1});return o.position.copy(t),o.scale.setScalar(n),this.add(o,r)}spin(e){e.vx=.8+Math.random()*.5,e.vy=.7+Math.random()*.5,this.spinning.add(e),Ie(200,t=>{e.position.z=e.home.z+.42*Qe.out(t)})}land(e,t,n,s){this.spinning.delete(e);let r=e.quaternion.clone(),o=e.face(t),a=e.position.z,l=e.home.z;if(Be.skip||ut("stop",{rate:1+s*.06,flat:!0}),Ie(300,c=>{e.quaternion.copy(r).slerp(o,Qe.out(Math.min(1,c*1.7)));let u=c<.45?1-(c/.45)**2:c<.8?.28*Math.sin((c-.45)/.35*Math.PI):0;e.position.z=l+(a-l)*u}),n){let c=Tn(0,0,0);e.getWorldPosition(c),this.flash(c,.4,420,"#ffcf5c",1)}}at(e,t){return e.acts[e.slot.indexOf(t)]}brandish(e){let t=this.at(e,0),n=t.root.position.clone(),s=-St[e.s],r=t.man.motion??"칼",o=t.size,a=!1;t.face(s),Ie(700,l=>{let c=l<.32?-.22*Qe.out(l/.32):l<.5?-.22+.9*Qe.out((l-.32)/.18):.68*(1-Qe.io((l-.5)/.5));if(t.stride(l*2),t.root.position.x=n.x+s*c,t.body.rotation.z=-s*c*.2,l>=1&&t.rest(),l>.4&&!a){if(a=!0,Be.skip)return;let u=Tn(n.x+s*.5,n.y+o*.5,1),d=Tn(n.x+s*1.5,n.y+o*.5,1);as(r==="활"?"칼":r),r==="창"?Yt.thrust(this.scene,d,s,o*.8):r==="부채"?Yt.wind(this.scene,u,d,o*.7):r==="붓"?Yt.ink(this.scene,u,d,o*.7):r==="화포"?Yt.smoke(this.scene,u,o*.7):Yt.slash(this.scene,u,s,o*.9,r==="대도"?"#ffd68a":"#ffeebb")}})}turn(e,t,n){let s=Lf(e.s);Be.skip||ut("metal",{vol:.35,rate:.8}),e.acts.forEach((r,o)=>{let a=(o-t+e.acts.length)%e.acts.length,l=r.root.position.clone(),c=s[a],u=r.root.scale.x,d=Ng[a],h=l.clone().add(c).multiplyScalar(.5);e.slot[o]=a,a===0?(h.x-=St[e.s]*.25,h.z+=.55):h.x+=St[e.s]*.35,Ie(n,f=>{let p=Qe.io(f),y=1-p;r.root.position.set(y*y*l.x+2*y*p*h.x+p*p*c.x,y*y*l.y+2*y*p*h.y+p*p*c.y+Math.sin(f*Math.PI)*.18,y*y*l.z+2*y*p*h.z+p*p*c.z),r.root.scale.setScalar(Wt(u,d,p)),f<1?r.stride(f):r.rest()})})}async play(e,t,n){let s=e.result.rolls,r=s[s.length-1],o=n.full??!Pg(e.attacker===0||e.defender===0,e.left),a=Be.now,l=e.result.attackerWins?"a":"d",c=lo(l),u=0,d=0;this.active=!0,this.rush=!1,Be.fast=1,Be.slow=(e.chain>1?1/Dg:1)*(n.quick?1/Dg:1),Object.assign(this.eye,za),this.look0++,this.slow={t:0,n:0},cg(!!n.cut||n.close);let h=Jn("battle solid","",document.body),f=Jn(`b-title${e.chain>1?" chain":""}`,e.chain>1?"연전!":"전투",h),p=e.chain>1?`${e.chain}번째 전투`:e.cause==="showdown"?"중앙 결전":e.cause==="warp"?"워프 도착 전투":"";p&&Jn("b-cause",p,h);let y=Jn("b-say","",h),m=(U,F="")=>{y.className=`b-say ${F}`,y.innerHTML=U,y.offsetWidth,y.classList.add("in")};y.setAttribute("aria-live","polite");let g=0,M=()=>{Be.fast=Math.min(4,Be.fast*2),A.textContent=`▶▶ ${Be.fast}배`,A.classList.add("on")},A=Jn("b-ff","",h);h.addEventListener("pointerdown",()=>{clearTimeout(g),g=window.setTimeout(()=>{g=0,this.rush=Be.skip=!0,E?.end(),A.textContent="▶▶ 끝까지"},450)}),h.addEventListener("pointerup",()=>{g&&(clearTimeout(g),g=0,M())}),h.addEventListener("pointercancel",()=>clearTimeout(g)),h.addEventListener("contextmenu",U=>U.preventDefault());let E=null,T=U=>(E?.end(),E=sg(U)),S=U=>{let F=U==="a"?e.attacker:e.defender,V=r[U],j=t[F].find(te=>te.id===V.lead)??t[F][0],oe=Rf(r.a,r.d,t[e.attacker],t[e.defender]).filter(te=>te.side===U).map(te=>te.man),Le=[j,...oe,...t[F].filter(te=>te!==j&&!oe.includes(te))],H=Lf(U),re=Ra[j.faction??""]??Ra.청룡,ye=Le.map((te,se)=>{let pe=new Fa(te,US,{ground:!1,side:!0,cast:!0});return pe.face(-St[U]),pe.root.position.copy(H[se]),pe.root.position.x+=St[U]*2.6,pe.root.scale.setScalar(Ng[se]),this.scene.add(pe.root),pe}),we=this.set?.[U];we?.disc.color.set(re.band),we?.step.color.set(re.band).multiplyScalar(.7),j.id==="C14"&&this.offs.push(V0(ye[0].root,2.9,1.3,.4));let fe=this.add(new Pt);fe.position.set(St[U]*1.27,4.35,-.5),fe.rotation.set(-.1,-St[U]*.2,0);let De=[-1,1].map(te=>{let se=new We(ao("0").g,[this.M.ivo,this.M.ivoS]);return se.scale.setScalar(1.36),se.position.x=te*.42,se.castShadow=!0,fe.add(se),{m:se,v:"0"}}),ne=Jn("b-name",`<i>${ln[F]} · ${U==="a"?"공격":"방어"}</i><b style="--pc:${di[F]}">${j.name}</b>`,h),ie=Jn("b-plates");ne.prepend(ie);let me=we?.tray??new Pt,he=V.roll.dice.length,q=V.roll.dice.map((te,se)=>{let pe=he>4?3:he>3?2:3,ge=Math.floor(se/pe),Je=Math.min(pe,he-ge*pe),Fe=Math.ceil(he/pe);return this.bone(Mf(re.band==="#dfe3e8"?"#8a94a3":re.band),Tn((se-ge*pe-(Je-1)/2)*.62,(Fe>1?.32:0)-ge*.62,.22),.5,Sf,me)});return q.forEach(te=>te.quaternion.copy(Sf(1))),{s:U,pl:F,r:V,men:Le,acts:ye,slot:Le.map((te,se)=>se),dice:q,tray:me,num:fe,dig:De,who:ne,adds:ie,score:0}},x=S("a"),b=S("d"),P=this.T={a:x,d:b},R=[x,b];R.forEach(U=>this.paint(U,!0));let k=async U=>{if(n.cut?.stage!==U||this.rush)return;let F=Be.now;await OS(n.cut),Be.skip=this.rush,u+=Be.now-F},O=(U,F,V)=>Jn(`b-plate stuck${V?" luck":""}`,F,U.adds,"span"),N=U=>{for(let F of U.r.bias.partners)O(U,`짝 ${F}`,!0);U.r.terrain&&O(U,`${U.s==="a"?"지형":U.r.terrain>1?"성문 수비":"지키는 자리"} +${U.r.terrain}`,!1),U.r.comeback&&O(U,`설욕 +${U.r.comeback}`,!1),Ha(U.r)&&this.plus(U,Ha(U.r))},B=async U=>{if(n.hand!==U||this.rush)return;let F=Jn("b-roll","굴리기!",h,"button"),V=!1,j=Be.now;await new Promise(oe=>{let Le=()=>{V||(V=!0,F.remove(),oe())};for(let re of["pointerdown","pointerup"])F.addEventListener(re,ye=>ye.stopPropagation());F.addEventListener("pointerdown",()=>{ut("grab"),Le()}),F.addEventListener("click",Le);let H=1500*Be.fast/Be.slow;Ie(H,re=>F.style.setProperty("--k",String(1-re))).then(Le)}),u+=Be.now-j},$=async U=>{let F=lo(U.s),V=St[U.s];this.look({x:V*.35,tx:V*.12,ty:1.9,z:12.7,y:4.7},650),await B(U.s),this.brandish(U),await He(380),U.dice.forEach(oe=>this.spin(oe));let j=T();await He(430);for(let[oe,Le]of U.dice.entries()){let H=U.r.roll.dice[oe],re=oe===U.dice.length-1,ye=re;if(re){if(U.s==="d"){let we=Af(P[F].score-U.score);ye=we.slow,m(we.text,we.slow?"hot":"")}else m("마지막 하나!");j.up(),ye&&this.look({z:12.1,x:V*.4,tx:V*.26,ty:1.8,y:4.7},420),await He(ye?600:220)}this.land(Le,H,H===6,oe),j.up(),await He(100),this.plus(U,H,re),re&&(j.end(),this.shake=.6,ut("metal",{vol:.6}),this.look({x:V*.3,tx:V*.12,ty:1.95,z:13.1,y:4.6},380)),await He(re?340:230)}},Z=async()=>{this.look({z:13},400),await B(n.hand??"a"),this.brandish(x),this.brandish(b),await He(380),R.forEach(j=>j.dice.forEach(oe=>this.spin(oe)));let U=T(),F=Lg(x.dice.length,b.dice.length),V={a:0,d:0};await He(420);for(let[j,oe]of F.entries()){let Le=P[oe],H=V[oe]++,re=Le.r.roll.dice[H],ye=j===F.length-1;if(ye){let we=Af(x.score-b.score);m(we.text,we.slow?"hot":""),U.up(),we.slow&&this.look({z:12.2,x:St[oe]*.35,tx:St[oe]*.24},380),await He(we.slow?480:160)}this.land(Le.dice[H],re,re===6,H),U.up(),await He(80),this.plus(Le,re,ye),await He(ye?300:130)}U.end(),this.shake=.6},W=async(U,F)=>{let V=P[U.side],j=St[V.s],oe=V.men.indexOf(U.man),Le=V.acts[oe];m(`<b>${U.man.name}</b>, 지혜 ${U.lo===U.hi?U.lo:`${U.lo}~${U.hi}`}`),this.turn(V,oe,270),await He(250),Ie(420,he=>{Le.body.position.x=-j*(he<.35?-.16*Qe.out(he/.35):-.16+.42*Qe.out(Math.min(1,(he-.35)/.25)))*(he>.75?(1-he)*4:1),Le.body.rotation.z=j*Math.sin(he*Math.PI)*.12,Le.body.position.y=Math.sin(he*Math.PI)*.22});let H=this.bone(bf(U.lo,U.hi),Tn(0,-.22,.34),.84,he=>Ou.face[he],V.tray);V.dice.push(H),V.tray.updateWorldMatrix(!0,!1);let re=V.tray.worldToLocal(Tn(Le.root.position.x-j*.35,Le.root.position.y+1.25,Le.root.position.z+.4)),ye=Tn(0,-.22,.8);H.position.copy(re),H.scale.setScalar(.01),await He(70),Be.skip||ut("whoosh",{vol:.4}),H.vx=1,H.vy=.7,this.spinning.add(H);let we=T(190);await Ie(310,he=>{H.scale.setScalar(Math.max(.01,.84*Math.min(1,he*2.2))),H.position.lerpVectors(re,ye,Qe.out(he)),H.position.z+=Math.sin(he*Math.PI)*.5}),we.up(),await He(100),this.land(H,U.value,U.top,F),we.end(),await He(150),m(`<b>${U.man.name}</b>의 지혜 +${U.value}`),this.flash(Le.root.position.clone().setY(1.6),1,520,"#7fffe0",2.4);let fe=this.add(Fu(String(U.value),.85,[this.M.gold,this.M.goldS])),De=Tn(0,0,0);H.getWorldPosition(De),Be.skip||ut("coin",{vol:.6,rate:1+F*.15,flat:!0}),await Ie(240,he=>{fe.position.lerpVectors(De,V.num.position,Qe.io(he)),fe.position.z+=Math.sin(he*Math.PI)*1.2,fe.rotation.y=he*Math.PI*2}),fe.visible=!1,this.plus(V,U.value,!0),U.turn&&(m(`<b>${U.man.name}</b>의 지략으로 역전!`,"turn"),this.shake=1,ut("bigdrum",{vol:.8,flat:!0}),await He(520));let ne=H.position.clone(),ie=H.scale.x,me=Tn(j*(F?-.62:.62),-.38,.2);Ie(260,he=>{H.position.lerpVectors(ne,me,Qe.io(he)),H.scale.setScalar(Wt(ie,.4,Qe.io(he)))}),await He(70)};try{if(e.chain===1&&o&&m(p?`<b>${p}</b>`:""),await Ie(o?400:300,F=>R.forEach(V=>V.acts.forEach((j,oe)=>{j.root.position.x=Lf(V.s)[oe].x+St[V.s]*2.6*(1-Qe.out(F)),F<1?j.stride(F*1.5,oe*.2):j.rest()}))),await k("start"),o){this.shake=.4;let F=we=>we.dice.length,V=x.men[0].name,j=b.men[0].name,oe=s.length>1?"비겨서 다시! ":"";Ig==="A"?(m(`${oe}<b>${V}</b>의 공격! 주사위 ${F(x)}개`),N(x),await He(280),await $(x),this.look(za,420),m(`${FS(x.score)} 막아라! <b>${j}</b>, 주사위 ${F(b)}개`),N(b),await He(320),await $(b),await He(160)):(m(`${oe}<b>${V}</b> 대 <b>${j}</b>!`),N(x),N(b),await He(420),await Z(),await He(160)),await k("dice"),og(!0);let Le=Rf(r.a,r.d,x.men,b.men),H=null,re=0,ye=Be.slow;Ig==="C"&&(Be.slow*=.66);for(let we of Le){let fe=P[we.side];if(we.side!==H){H&&this.turn(P[H],0,340),H=we.side,re=0,this.look({x:St[H]*.28,tx:St[H]*.1,ty:1.85,z:12.6,y:4.7},420);let De=[...fe.dice];Ie(300,ne=>De.forEach((ie,me)=>{let he=Qe.io(ne);ie.position.set(Wt(ie.home.x,(me-(De.length-1)/2)*.4,he),Wt(ie.home.y,.44,he),ie.home.z),ie.scale.setScalar(ie.s*(1-.36*he))}))}await W(we,re++)}H&&(this.turn(P[H],0,340),await He(240)),Be.slow=ye}else{R.forEach(V=>{N(V),V.dice.forEach(j=>this.spin(j))}),m(`${ln[x.pl]} : ${ln[b.pl]}`);let F=T();await He(420),R.forEach(V=>{V.dice.forEach((j,oe)=>this.land(j,V.r.roll.dice[oe],!1,oe)),V.score=0,this.plus(V,V.r.total,!0)}),F.end(),this.shake=.5,await He(520)}R.forEach(F=>{Math.round(F.r.total)!==F.score&&(F.score=Math.round(F.r.total),this.paint(F))}),await k("result"),await this.finish(P,l,e,n,h,m,o),d=Be.now,n.loot!==void 0?await this.prize(P,l,n.loot,o,h,m):await He(o?500:250),await Ie(170,F=>{h.style.opacity=String(1-F)})}finally{clearTimeout(g),E?.end(),dg(),this.offs.splice(0).forEach(U=>U()),Be.skip=!1,Be.slow=1,Be.fast=1,h.remove(),this.active=!1,this.T=null,this.spinning.clear(),R.forEach(U=>U.acts.forEach(F=>F.dispose())),this.junk.splice(0).forEach(U=>U.removeFromParent()),this.shake=0,this.times.push({sec:Be.now-a-u,win:d-a-u,kind:o?e.chain>1?"chain":"full":"brief",cut:!!n.cut})}}async finish(e,t,n,s,r,o,a){let l=e[t],c=e[lo(t)],u=this.at(l,0),d=u.root.position.clone(),h=-St[t],f=this.at(c,0).root.position.clone(),p=n.result.diff,y=a?this.strikes=(this.strikes+1+Math.floor(Math.random()*2))%3:0;o(""),this.look({...za,z:13,ty:2},420),await He(a?300:60);let m=l.acts.filter(T=>T!==u),g=m.map(T=>T.root.position.clone());y===1&&Ie(760,T=>{u.root.position.y=d.y+Math.sin(Math.min(1,T*1.15)*Math.PI)*1.3}),y===2&&Ie(620,T=>m.forEach((S,x)=>{let b=Math.sin(Math.min(1,T*1.1)*Math.PI);S.root.position.set(g[x].x+h*1.5*b,Wt(g[x].y,.22,b),g[x].z+(x?.9:.5)*b),T<1?S.stride(T*2,x*.3):S.rest()}));let M=()=>{},A=new Promise(T=>{M=T}),E=u.attack(this.scene,f,()=>{let T=Tn(St[c.s]*1.05,1.5,1);this.shake=1.25,this.flash(T,1.5,520,"#fff",5.5),Yt.burst(this.scene,T,p>=7?3.4:2.6),Be.skip||ut("heavy",{vol:1}),ug(l.pl===0),ut(l.pl===0||c.pl!==0?"bigdrum":"gong",{vol:.9,delay:.16,flat:!0});for(let S=0;S<14;S++){let x=this.add(new ys(new Qi({map:kg(),color:"#ffb347",blending:ri,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}))),b=Math.random()*6.3,P=1+Math.random()*2.4;Ie(560,R=>{x.position.set(T.x+Math.cos(b)*P*R*1.4,T.y+Math.sin(b)*P*R*1.2-R*R*1.4,1),x.scale.setScalar(.34*(1-R)+.01)})}for(let[S,x]of[["승리",l],["패배",c]]){let b=x===l,P=this.add(Fu(S,1,b?[this.M.gold,this.M.goldS]:[this.M.ivo,this.M.ivoS])),R=b?.85:.7;P.position.set(St[x.s]*1.2,b?3.3:1.7,b?.7:1.2),P.rotation.y=-St[x.s]*.25,Ie(300,k=>P.scale.setScalar(R*(.1+.9*Qe.back(k)))),b||(this.bad=P)}M()},!1);await A,c.acts.forEach(T=>{let S=T.root.position.clone();T.u.flash.value=.9,Ie(720,x=>{T.u.flash.value=Math.max(0,.9-x*3),T.root.position.set(S.x+St[c.s]*x*3.6,S.y+Math.sin(x*Math.PI*.8)*1.5,S.z),T.body.rotation.z=-St[c.s]*x*2.2,T.u.gray.value=x*.6,x>=1&&(T.root.visible=!1)})}),E.then(()=>Ie(200,T=>{u.root.position.y=Wt(u.root.position.y,d.y,T)})),await He(a?420:260),Jn("b-push",t==="d"?`막아 냈다! <b>한 칸 전진</b><small>${p}점 차이 = ${s.push}</small>`:`${p}점 차이 = <b>${s.push}</b>`,r),Promise.all(l.acts.map((T,S)=>He(S*70).then(()=>T.cheer(2)))),await He(a?600:620)}async prize(e,t,n,s,r,o){let a=St[lo(t)];if(!n){s&&(o("이번에는 전리품이 없어요","low"),await He(500));return}let l=n==="evade"?"삼십육계":"카드";if(!s){Jn("b-get",`${Ba}<b>${ln[e[t].pl]}</b> ${l} +1`,r),await He(350);return}let c=this.M.gold,u=this.add(new We(new Rn(1.42,1.99,.07),[c,c,c,c,new Sn({map:wg(n),roughness:.6,envMapIntensity:.35}),Fi("#3a1512",.5,.2)]));u.castShadow=!0,Be.skip||ut("coin",{rate:.8,flat:!0}),o(`전리품! <b>${Cg(l,"을","를")}</b> 얻었어요`,"low"),this.flash(Tn(a*1.2,2.25,1.7),1,700,"#ffe9a8",5),await Ie(620,d=>{let h=Qe.out(d);u.position.set(a*1.2,1.2+1.05*h,1+.9*h),u.rotation.y=(1-h)*Math.PI*5,u.scale.setScalar(.2+.8*h),this.bad&&(this.bad.visible=h<.35)}),await Ie(850,d=>{u.rotation.y=Math.sin(d*5)*.22})}},FS=i=>`${i}점을`,kg=(()=>{let i=null;return()=>i??(i=_t(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffe9a8"),t.addColorStop(.55,"#ff7a3a55"),t.addColorStop(1,"#0000"),e.fillStyle=t,e.fillRect(0,0,128,128)}))})();async function OS(i){if(Be.skip)return;ut("gong",{vol:.8,flat:!0});let e=Be.slow;Be.slow=1;let t=Ra[i.man.faction??""]??Ra.청룡,n=i.man.id==="C21"&&i.kind==="comeback"?"1597년 장계 『이충무공전서』":wf[i.man.id],s=i.man.id==="C21"?i.line:Ef[i.man.id]??i.line,r=Jn("cut",`<div class="cut-band"></div><div class="cut-art" style="background-image:url(assets/demo/full/${i.man.id}.webp)"></div><div class="cut-txt"><i>${i.sub}</i><b>${i.man.name}</b><p>${Bu(i.man.id,s,n)}</p></div>`,document.body);r.style.setProperty("--band",t.band),r.style.setProperty("--edge",t.edge),r.style.setProperty("--ink",t.ink),r.addEventListener("pointerdown",()=>{Be.skip=!0}),await Ie(260,o=>r.style.setProperty("--k",String(Qe.out(o)))),await He(1250),await Ie(180,o=>{r.style.opacity=String(1-o)}),r.remove(),Be.skip=!1,Be.slow=e}var If={ga:{id:"ga",name:"수묵 담채",bg:"#e6dcc4",sun:"#fff3dc",sunI:1.9,amb:"#e8e4da",ambI:1.7,side:"#8d8371",road:"#d8cdb4",sky:["#cfc3a6","#bfae8a"]},na:{id:"na",name:"동화풍 채색",bg:"#a9d3e4",sun:"#fff0cf",sunI:2.3,amb:"#dcecff",ambI:1.5,side:"#8a7a64",road:"#e2cfa6",sky:["#6fb1d6","#5e8f63"]},da:{id:"da",name:"어두운 판타지",bg:"#121324",sun:"#ffd9a0",sunI:2,amb:"#7d88c0",ambI:1.5,side:"#3e3a46",road:"#8d8494",sky:["#06070f","#1c1a2c"]}},Ug=[["현무","#2f4a78"],["주작","#c23a2c"],["백호","#e9e6dc"],["청룡","#1f7a68"]],BS={card:"#4fae62",treasure:"#e2b13a",event:"#a45bd0",warp:"#39c2dc",center:"#e88b2e",start_goal:"#c8402f"},Pf=new Set(["명량","한산도","살수","청해진"]),Oi=.36,Fg={gate:[2.9,2.9],altar:[3.3,3.3],portal:[2.3,2.3],pine:[2.3,2.3],house:[2.6,2.6],mountain:[6,6],chest:[1.05,1.05]};function HS(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var zS=i=>_t(128,384,e=>{let t=e.createLinearGradient(20,0,110,0);t.addColorStop(0,"#b9854e"),t.addColorStop(.45,"#a06a3a"),t.addColorStop(1,"#5a3519"),e.fillStyle=t,e.beginPath(),e.roundRect(24,40,80,344,12),e.fill(),e.strokeStyle="rgba(60,32,14,.5)",e.lineWidth=2;for(let n=0;n<7;n++)e.beginPath(),e.moveTo(32+n*11,210),e.bezierCurveTo(28+n*12,270,36+n*10,320,32+n*11,384),e.stroke();e.fillStyle=i?"#2b1c14":"#241711",e.beginPath(),i?e.ellipse(64,40,48,26,0,0,7):(e.moveTo(14,58),e.lineTo(24,14),e.lineTo(104,14),e.lineTo(114,58),e.closePath()),e.fill(),i||e.fillRect(6,48,116,12);for(let n of[44,84])e.fillStyle="#f6ecd6",e.beginPath(),e.ellipse(n,96,17,15,0,0,7),e.fill(),e.strokeStyle="#2a1509",e.lineWidth=4,e.stroke(),e.fillStyle="#17100c",e.beginPath(),e.arc(n,97,7,0,7),e.fill(),e.beginPath(),e.lineWidth=8,e.moveTo(n-18,n<64?70:78),e.lineTo(n+18,n<64?78:70),e.stroke();e.fillStyle="#8a5228",e.beginPath(),e.moveTo(64,96),e.lineTo(84,138),e.quadraticCurveTo(64,152,44,138),e.fill(),e.strokeStyle="#3b1f0d",e.lineWidth=3,e.stroke(),e.fillStyle="#7c1712",e.beginPath(),e.roundRect(34,156,60,26,12),e.fill(),e.fillStyle="#f6ecd6";for(let n=0;n<5;n++)e.fillRect(39+n*10.5,158,8,9);if(!i){e.strokeStyle="#1c130e",e.lineWidth=3;for(let n=0;n<6;n++)e.beginPath(),e.moveTo(48+n*6,184),e.lineTo(50+n*5.5,206),e.stroke()}e.fillStyle="#f0e2c0",e.fillRect(46,214,36,150),e.fillStyle="#1a120d",e.font="bold 27px serif",e.textAlign="center",[...i?"지하여장군":"천하대장군"].forEach((n,s)=>e.fillText(n,64,241+s*28))}),Vu=class{constructor(e,t,n,s=7){ue(this,"map",e);ue(this,"board",t);ue(this,"th",n);ue(this,"group",new Pt);ue(this,"R");ue(this,"offs",[]);ue(this,"art",(e,t=!0,n=!1)=>hi(`assets/board/${this.th.id}/${e}.webp`,t,n));ue(this,"lamps",[]);ue(this,"dots",[]);ue(this,"leg",0);ue(this,"offLamp",()=>{});let r=9;for(let o of e.cells)for(let a of[...o.next,...o.shortcut!=null?[o.shortcut]:[]]){let l=t.cells.get(a);r=Math.min(r,Math.hypot(l.x-o.x,l.y-o.y))}this.R=2.02/r,this.build(s)}pos(e){let t=this.board.cells.get(e);return new C(t.x*this.R,Oi,t.y*this.R)}dispose(){this.glow([]),this.trail([]),this.offs.forEach(e=>e()),this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}stand(e,t,n,s,r=!1){let o=new Pt,a=new rn(t,n).translate(0,n/2,0),l=new We(a,new Bt({map:e,alphaTest:.45,side:Ht,color:this.th.id==="da"?"#c9c6d8":"#ffffff"}));l.rotation.x=-.42,r&&(l.scale.x=-1);let c=new We(a,new Bt({map:e,alphaTest:.3,transparent:!0,opacity:.3,color:"#000",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:Ht}));return c.matrixAutoUpdate=!1,c.matrix.set(r?-1:1,.45,0,0,0,0,0,.03,0,-.34,1,0,0,0,0,1),o.add(c,l),o.position.copy(s),this.group.add(o),o}async build(e){let{group:t,map:n,th:s,R:r}=this,o=HS(e+n.cells.length),a=r*3.5,l=new Js(s.sun,s.sunI);l.position.set(-r*.9,r*1.7,r*.35),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-r*1.4,right:r*1.4,top:r*1.4,bottom:-r*1.4,near:1,far:r*5}),l.shadow.bias=-8e-4,l.shadow.normalBias=.04,t.add(l,new Zs(s.amb,"#6b5a48",s.ambI));let c=new on({color:"#888",transparent:!0,alphaMap:_t(256,256,ne=>{let ie=ne.createImageData(256,256);for(let me=0;me<256;me++)for(let he=0;he<256;he++){let q=Math.abs(he/127.5-1),te=Math.abs(me/127.5-1),se=(q**5+te**5)**.2+Math.sin(he*.11)*.018+Math.sin(me*.13+1)*.018,pe=255*Math.min(1,Math.max(0,(.97-se)/.24));ie.data.set([pe,pe,pe,255],(me*256+he)*4)}ne.putImageData(ie,0,0)})}),u=new We(new rn(a,a).rotateX(-Math.PI/2),c);u.receiveShadow=!0,u.position.y=-.02,u.renderOrder=-5,t.add(u),this.art(`g_${n.id.replace(/_v2$/,"")}`).then(async ne=>{c.map=ne??await this.art("g_basic"),c.color.set("#fff"),c.needsUpdate=!0});let[d,h,f]=await Promise.all([this.art("stone"),this.art("road",!0,!0),this.art("dirt",!0,!0)]),p=new Set,y=[];for(let ne of n.cells)for(let ie of[...ne.next,...ne.shortcut!=null?[ne.shortcut]:[]]){let me=[ne.id,ie].sort((q,te)=>q-te).join();if(p.has(me))continue;p.add(me);let he=this.board.cells.get(ie);y.push({a:this.pos(ne.id),b:this.pos(ie),outer:ne.ring==="outer"&&he.ring==="outer",sea:Pf.has(ne.name)||Pf.has(he.name)})}let m=new Rn(1,.2,1),g=new on({color:s.side}),M=(ne,ie,me)=>{if(!ne.length)return;let he=new Ji(m,[g,g,me,g,g,g],ne.length),q=new pt;ne.forEach((te,se)=>{let pe=te.b.clone().sub(te.a),ge=pe.length();q.compose(te.a.clone().add(te.b).multiplyScalar(.5).setY(.08),new Vt().setFromAxisAngle(new C(0,1,0),Math.atan2(pe.x,pe.z)),new C(ie,1,ge)),he.setMatrixAt(se,q)}),he.receiveShadow=!0,he.castShadow=!0,t.add(he)},A=_t(128,256,ne=>{for(let ie=0;ie<8;ie++)ne.fillStyle=["#a9763f","#95642f","#b2814b"][ie%3],ne.fillRect(0,ie*32,128,30),ne.fillStyle="rgba(40,20,8,.7)",ne.fillRect(0,ie*32+30,128,2),ne.fillStyle="#3a2413",ne.fillRect(10,ie*32+13,5,5),ne.fillRect(112,ie*32+13,5,5)}),E=new on({map:h,color:h?"#fff":s.road}),T=new on({map:f,color:f?"#fff":s.road});M(y.filter(ne=>ne.sea),.95,new on({map:A})),M(y.filter(ne=>ne.outer&&!ne.sea),.95,E),M(y.filter(ne=>!ne.outer&&!ne.sea),.72,T);let S=ne=>ne.type==="center"?1.75:ne.type==="start_goal"?1.35:ne.type==="fortress"?1.2:1,x=new Cn(.78,.84,Oi,36),b=new on({map:d,color:d?"#fff":"#bbb"}),P=new Ji(x,[g,b,g],n.cells.length),R=new pt,k=new bs(.79,.055,8,40).rotateX(-Math.PI/2),O=new Ji(k,new Sn({roughness:.4,metalness:.35}),n.cells.length);n.cells.forEach((ne,ie)=>{let me=this.pos(ne.id),he=S(ne),q=new Vt().setFromAxisAngle(new C(0,1,0),o()*6);R.compose(me.clone().setY(Oi/2),q,new C(he,1,he)),P.setMatrixAt(ie,R),R.compose(me.clone().setY(Oi-.01),q,new C(he,1,he)),O.setMatrixAt(ie,R);let te=Ug.find(([se])=>ne.name.startsWith(se));O.setColorAt(ie,new qe(te?te[1]:BS[ne.type]??"#8c8069"))}),P.castShadow=P.receiveShadow=!0,O.castShadow=!0,t.add(P,O);let[N,B,$,Z,W,U,F,V]=await Promise.all(["gate","altar","portal","chest","whirl","pine","house","mountain"].map(ne=>this.art(ne))),j=(ne,ie,me,he=1,q=!1)=>{ne&&this.stand(ne,Fg[ie][0]*he,Fg[ie][1]*he,me,q)},oe=(ne,ie)=>_t(128,128,me=>{me.fillStyle=ie,me.beginPath(),me.arc(64,64,50,0,7),me.fill(),me.strokeStyle="rgba(255,240,200,.9)",me.lineWidth=5,me.stroke(),me.fillStyle="#fff6df",me.font="bold 62px serif",me.textAlign="center",me.textBaseline="middle",me.fillText(ne,64,68)}),Le=(ne,ie,me,he=Oi+.012)=>{let q=new We(new ji(me,40).rotateX(-Math.PI/2),new on({map:ne,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));return q.position.copy(ie).setY(he),q.receiveShadow=!0,t.add(q),q},H=oe("패","#2f7d45"),re=(ne,ie)=>ne.clone().setY(0).normalize().multiplyScalar(ie);for(let ne of n.cells){let ie=this.pos(ne.id),me=ie.clone().setY(0),he=re(ie,1.75);if(ne.type==="fortress")j(N,"gate",me.clone().add(new C(-Math.sign(Math.round(ie.x))*.15,0,-1))),this.flag(me.clone().add(new C(Math.sign(ie.x||1)*1.15,0,-.35)),Ug.find(([q])=>ne.name.startsWith(q))?.[1]??"#c23a2c",2.7);else if(ne.type==="center"){j(B,"altar",me.clone().add(new C(0,Oi,-.75)),.72);let q=new Qs("#ff9a3c",14,9);q.position.set(ie.x,2.4,ie.z-.4),t.add(q),this.offs.push(ui((te,se)=>{q.intensity=14+Math.sin(se*13)*2.5+Math.sin(se*7.3)*2}))}else if(ne.type==="warp")j($,"portal",me.clone().add(new C(0,Oi-.05,-.5)),.86);else if(ne.type==="start_goal"){for(let q of[-1,1])this.stand(zS(q>0),.92,2.75,me.clone().add(new C(q*1.28,0,-.75)));Le(oe("출","#a83226"),ie,.72)}else if(ne.type==="treasure")j(Z,"chest",me.clone().add(new C(0,Oi,-.12)),.95);else if(ne.type==="card")Le(H,ie,.52);else if(ne.type==="event")if(Pf.has(ne.name)&&W){let q=Le(W,ie,1.75,.022);this.offs.push(ui(te=>{q.rotation.y+=te*.9}))}else this.flag(me.clone().add(new C(-.75,0,-.75)),"#b3332a",2.3),this.flag(me.clone().add(new C(.6,0,-.95)),"#28518f",2),this.spears(me.clone().add(new C(.05,0,-1)));ne.name&&this.label(ne.name,ie,ne.type==="center"?1.6:ne.type==="start_goal"?1.25:.95)}let ye=[];for(let ne of y)for(let ie=0;ie<=4;ie++)ye.push(ne.a.clone().lerp(ne.b,ie/4));let we=(ne,ie,me)=>ye.every(he=>Math.hypot(he.x-ne,(he.z-ie)*(he.z<ie?.42:1))>me),fe=[],De=(ne,ie,me,he,q)=>{for(let te=0,se=0;te<ne&&se<500;se++){let pe=(o()-.5)*r*2.75,ge=(o()-.5)*r*2.75;!we(pe,ge,he)||fe.some(([Je,Fe])=>Math.hypot(Je-pe,Fe-ge)<he*.8)||(fe.push([pe,ge]),j(ie,me,new C(pe,0,ge),q[0]+o()*(q[1]-q[0]),o()<.5),te++)}};for(let ne=-2;ne<=2;ne++)j(V,"mountain",new C(ne*r*.52+o()*1.5,-.1,-r*1.24-Math.abs(ne)*.3),1+o()*.35,ne%2===0);De(5,F,"house",2.2,[.8,1]),this.beacon(fe,we,o),De(26,U,"pine",1.75,[.7,1.15])}flag(e,t,n){let s=new We(new Cn(.035,.045,n,8),new on({color:"#5a3a20"}));s.position.copy(e).setY(n/2),s.castShadow=!0;let r=new We(new Xs(.07,.24,8),new Sn({color:"#e2bd62",metalness:.5,roughness:.35}));r.position.copy(e).setY(n+.1);let o=new rn(.95,.62,10,3).translate(.475,0,0),a=new We(o,new on({side:Ht,map:_t(96,64,u=>{u.fillStyle=t,u.fillRect(0,0,96,64),u.strokeStyle="#e8c56a",u.lineWidth=6,u.strokeRect(3,3,90,58),u.beginPath(),u.arc(48,32,12,0,7),u.stroke()})}));a.position.copy(e).setY(n-.36),a.castShadow=!0;let l=o.attributes.position,c=Float32Array.from(l.array);this.offs.push(ui((u,d)=>{for(let h=0;h<l.count;h++)l.setZ(h,Math.sin(d*4+c[h*3]*5+e.x)*.1*c[h*3]);l.needsUpdate=!0})),this.group.add(s,r,a)}spears(e){for(let t=0;t<4;t++){let n=new Pt,s=new We(new Cn(.025,.03,1.5,6),new on({color:"#6b4526"})),r=new We(new Xs(.055,.26,6),new Sn({color:"#cfd6de",metalness:.7,roughness:.3}));s.position.y=.7,r.position.y=1.56,s.castShadow=!0,n.add(s,r),n.position.copy(e).add(new C((t-1.5)*.2,0,t%2*.16)),n.rotation.set((t%2-.5)*.25,0,(t-1.5)*-.17),this.group.add(n)}}beacon(e,t,n){for(let s=0,r=0;s<2&&r<300;r++){let o=(n()-.5)*this.R*2.4,a=(n()-.7)*this.R*1.8;if(!t(o,a,1.9)||e.some(([h,f])=>Math.hypot(h-o,f-a)<2))continue;e.push([o,a]),s++;let l=new on({map:_t(256,128,h=>{h.fillStyle="#6e675c",h.fillRect(0,0,256,128);for(let f=0;f<5;f++)for(let p=0;p<9;p++){let y=125+(p*37+f*53)%46;h.fillStyle=`rgb(${y},${y-6},${y-18})`,h.beginPath(),h.roundRect(p*30-f%2*15+1,f*26+1,28,24,6),h.fill()}})}),c=new We(new Cn(.62,.86,1.15,20),l),u=new We(new Cn(.34,.5,.62,16),l);c.position.set(o,.57,a),u.position.set(o,1.45,a),c.castShadow=u.castShadow=c.receiveShadow=!0;let d=new We(new Xs(.24,.62,10),new Bt({color:"#ff9b38",transparent:!0,opacity:.92}));d.position.set(o,2.02,a),this.offs.push(ui((h,f)=>{d.scale.set(1+Math.sin(f*11)*.12,1+Math.sin(f*9+1)*.2,1)})),this.group.add(c,u,d)}}glow(e){if(this.offLamp(),this.lamps.splice(0).forEach(n=>{n.removeFromParent(),n.traverse(s=>{let r=s;r.isMesh&&(r.geometry.dispose(),r.material.map?.dispose(),r.material.dispose())})}),!e.length)return;let t=[];for(let n of e){let s=this.pos(n),r=this.board.center===n?1.75:1,o=new Pt,a=new Bt({transparent:!0,depthWrite:!1,blending:ri,map:_t(128,128,d=>{let h=d.createRadialGradient(64,64,20,64,64,63);h.addColorStop(0,"rgba(255,214,110,.35)"),h.addColorStop(.62,"rgba(255,205,90,.95)"),h.addColorStop(1,"rgba(255,190,60,0)"),d.fillStyle=h,d.fillRect(0,0,128,128)})}),l=new We(new rn(2.5*r,2.5*r).rotateX(-Math.PI/2),a);l.position.copy(s).setY(Oi+.03),l.renderOrder=2,t.push(a);let c=_t(330,64,d=>{d.fillStyle="rgba(88,42,6,.9)",d.beginPath(),d.roundRect(3,5,324,54,26),d.fill(),d.strokeStyle="#ffd76a",d.lineWidth=4,d.stroke(),d.fillStyle="#fff1c4",d.font='700 35px "Demo Body", "Gowun Batang", serif',d.textAlign="center",d.textBaseline="middle",d.fillText("딱 멈추면 지름길",165,34)}),u=new We(new rn(3.1,.6),new Bt({map:c,transparent:!0,depthTest:!1}));u.rotation.x=-.75,u.position.copy(s).add(new C(0,1,-1.15*r)),u.renderOrder=6,o.add(l,u),this.group.add(o),this.lamps.push(o)}this.offLamp=ui((n,s)=>t.forEach(r=>{r.opacity=.36+.2*Math.sin(s*2.8)}))}trail(e){if(this.dots.splice(0).forEach(({m:o},a)=>{o.removeFromParent(),a<2&&(o.geometry.dispose(),o.material.dispose())}),this.leg=0,e.length<2)return;let t=new ji(.15,18).rotateX(-Math.PI/2),n=new Bt({color:"#fff6d2",transparent:!0,opacity:.95,depthWrite:!1}),s=new ji(.21,18).rotateX(-Math.PI/2),r=new Bt({color:"#4a2208",transparent:!0,opacity:.8,depthWrite:!1});for(let o=1;o<e.length;o++){let a=this.pos(e[o-1]),l=this.pos(e[o]),c=Math.max(3,Math.round(a.distanceTo(l)/.62));for(let u=1;u<=c;u++){let d=a.clone().lerp(l,u/c),h=o===e.length-1&&u===c;for(let[f,p,y]of[[s,r,.05],[t,n,.06]]){let m=new We(f,p);m.position.copy(d).setY(Oi+y),m.scale.setScalar(h?2.4:1),m.renderOrder=4,this.group.add(m),this.dots.push({m,leg:o})}}}}passed(){this.leg++,this.dots.forEach(e=>{e.leg<=this.leg&&(e.m.visible=!1)})}label(e,t,n){let s=40+e.length*34,r=_t(s,60,a=>{a.fillStyle="rgba(30,18,12,.86)",a.beginPath(),a.roundRect(2,4,s-4,52,12),a.fill(),a.strokeStyle="#d9b35c",a.lineWidth=3,a.stroke(),a.fillStyle="#fbeecb",a.font='700 32px "Demo Body", "Gowun Batang", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,s/2,32)}),o=new We(new rn(s/96,60/96),new Bt({map:r,transparent:!0,depthWrite:!1}));o.rotation.x=-.75,o.position.copy(t).add(new C(0,.3,n)),o.renderOrder=3,this.group.add(o)}};var Og=i=>[1,3,6].includes(i)?"이":"가";function Bg(i,e,t,n){let s=_u(e,i,n);return s.length?`${i.endsWith("!")?"딱! ":""}${t>1?"주사위마다 ":""}${s.join("·")}${Og(s[s.length-1])} ${i.endsWith("!")?"더":"조금 더"} 잘 나와요`:"보통으로 굴려요"}function Nf(i,e,t){let n=_u(e,i,t);return`${i.endsWith("!")?"딱! ":""}${n.join("·")}${Og(n[n.length-1])==="이"?"을":"를"} 노려요`}var Df=i=>`${(i*100).toFixed(2)}%`;function kf(i){let e=.5-i.mid/2,t=(n,s,r,o="")=>`<i class="${n}" style="left:${Df(s)};width:${Df(r-s)}">${o}</i>`;return`<div class="g-bar">${t("lo",0,e,"낮게")}${t("mi",e,1-e,"보통")}${t("hi",1-e,1,"높게")}${t("ed",0,i.edge)}${t("ed",1-i.edge,1)}<u class="g-pin"></u></div>`}function Hg(i,e,t,n){return i.classList.add("ready"),new Promise(s=>{let r=-1,o=0,a=null,l="mid",c=0,u=()=>{if(cancelAnimationFrame(c),r=-1,!a)return;let p=a;a=null,e.classList.remove("aiming"),p.classList.add("out"),setTimeout(()=>p.remove(),180),n.close()},d=p=>{i.onpointerdown=i.onpointerup=i.onpointercancel=i.onclick=i.oncontextmenu=null,i.classList.remove("ready","held"),s(p)},h=()=>{if(!i.isConnected){u();return}let p=L0(performance.now()-o,t);if(c=requestAnimationFrame(h),!a){if(performance.now()-o<=t.tap)return;a=document.createElement("div"),a.className="gauge",a.innerHTML=`<b></b>${kf(t)}`,e.append(a),e.classList.add("aiming"),l="mid",f(),n.open()}a.querySelector(".g-pin").style.left=Df(p.at),p.zone!==l&&(l=p.zone,f(),n.zone(l),l.endsWith("!")&&ut("tap",{vol:.35}))},f=()=>{a.dataset.z=l,a.querySelector("b").textContent=n.say(l)};i.oncontextmenu=p=>p.preventDefault(),i.onpointerdown=p=>{if(!(!t||r>=0||p.button)){r=p.pointerId,o=performance.now(),l="mid",i.classList.add("held");try{i.setPointerCapture(r)}catch{}c=requestAnimationFrame(h)}},i.onpointercancel=p=>{p.pointerId===r&&(i.classList.remove("held"),u())},i.onpointerup=p=>{if(p.pointerId!==r)return;let y=a,m=y?l:"mid";if(!y){u(),d("mid");return}cancelAnimationFrame(c),i.onpointerdown=null,y.classList.add(m.endsWith("!")?"hit":"set"),m.endsWith("!")&&ut("lock",{vol:.9}),setTimeout(()=>{u(),i.isConnected&&d(m)},m.endsWith("!")?520:240)},i.onclick=()=>{r<0&&d("mid")}})}var zg={C01:{back:!0,face:[.33287,.62144,.23042,.18394],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1002,y:-.0162}},C03:{back:!0,face:[.3865,.53254,.22399,.17881],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0979,y:-.0219}},C05:{back:!0,face:[.42377,.509,.22064,.17614],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0647,y:.0052}},C07:{back:!0,sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1045,y:-.0222},face:[.38396,.53298,.2233,.17826]},C08:{back:!0,face:[.36585,.61831,.22891,.18353],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0885,y:-.0226}},C09:{back:!0,face:[.3916,.63022,.20286,.16195],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.093,y:-.0057}},C10:{back:!0,face:[.39236,.59316,.23018,.18375],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0845,y:-.0115}},C11:{back:!0,face:[.39404,.61994,.23074,.18519],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0839,y:-.0089}},C13:{back:!0,face:[.39263,.59296,.20594,.16439],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0813,y:-.0257}},C14:{back:!0,sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0843,y:-.0045},face:[.38615,.55375,.20644,.16568]},C15:{back:!0,face:[.42804,.59914,.21514,.17174],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0966,y:-.0084}},C17:{back:!0,face:[.38168,.60334,.22784,.18266],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0989,y:-.0127}},C18:{back:!0,face:[.39176,.52472,.2222,.17738],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0599,y:-6e-4}},C19:{back:!0,face:[.44251,.52639,.22325,.17917],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0797,y:-.001}},C20:{back:!0,face:[.38504,.55392,.22899,.1828],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0785,y:-.0229}},C21:{sheet:{cols:9,rows:3,walk:8,shoot:7,k:1.0907,y:.007},face:[.4131,.48665,.17194,.13799]},C22:{back:!0,face:[.40665,.60997,.2314,.18472],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.08,y:-.0012}},C23:{back:!0,face:[.3568,.61572,.23091,.18433],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.1193,y:-.0089}},C25:{back:!0,face:[.42932,.55419,.18821,.15025],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0779,y:-.0027}},C26:{back:!0,face:[.37605,.59327,.23012,.1837],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0849,y:-.0081}},C29:{back:!0,face:[.38264,.59621,.22498,.1796],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0854,y:-.0259}},C30:{back:!0,face:[.38473,.51988,.22178,.17704],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0766,y:-.0245}},C31:{back:!0,face:[.42553,.61711,.2377,.18976],sheet:{cols:9,rows:2,walk:8,shoot:0,k:1.0909,y:-.0056}}};var zt=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},Ga=i=>new Promise(e=>setTimeout(e,i)),co={일반:1,매직:2,레어:3,유니크:4,전설:5},Va=i=>`assets/demo/full/${i}.webp`,Wa=i=>`assets/demo/sd/${i}.webp`,Wu=(i,e="0 0 48 48")=>`<svg viewBox="${e}" aria-hidden="true">${i}</svg>`,VS=Wu('<circle cx="24" cy="24" r="20" fill="#c9973a" stroke="#6b4413" stroke-width="2.5"/><circle cx="24" cy="24" r="15.5" fill="none" stroke="#f3d587" stroke-width="2"/><path d="M17 17h14v14H17z" fill="#3a2210" stroke="#f3d587" stroke-width="2"/><path d="M24 7.5v5M24 35.500v5M7.5 24h5M35.5 24h5" stroke="#6b4413" stroke-width="3" stroke-linecap="round"/>'),AA=Wu('<path d="M8 14 26 6l14 10-4 12 4 8-14 6-6-8-10 2z" fill="#3f8a86" stroke="#173b3a" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 17 26 12l8 7-3 8-8-3-8 2z" fill="none" stroke="#a9e0d6" stroke-width="2" stroke-linejoin="round"/>'),WS={home:'<path d="M4 21C13 19 19 13 24 7c5 6 11 12 20 14l-3 5H7z" fill="#39424e" stroke="#f0d797" stroke-width="2" stroke-linejoin="round"/><path d="M10 26h28v14H10z" fill="#efe3c8" stroke="#6b2a1c" stroke-width="2.5"/><path d="M19 29h10v11H19zM24 29v11" fill="#b98a4e" stroke="#6b2a1c" stroke-width="2"/>',draw:'<path d="M7 21h34v19H7z" fill="#231512" stroke="#e2b85e" stroke-width="2.5"/><path d="M5 12h38v9H5z" fill="#7c211b" stroke="#e2b85e" stroke-width="2.5"/><circle cx="24" cy="22" r="5" fill="#e2b85e" stroke="#4a2c0c" stroke-width="1.5"/><path d="M12 33q4-6 8 0M28 33q4-6 8 0" fill="none" stroke="#8fd8cf" stroke-width="2.2" stroke-linecap="round"/>',card:'<path d="M11 10h26v28H11z" fill="#efe3c8" stroke="#7a5a2c" stroke-width="2"/><path d="M7 7h34v6H7zM7 35h34v6H7z" fill="#8d2b24" stroke="#e2b85e" stroke-width="2"/><circle cx="24" cy="21" r="4" fill="#2c1d14"/><path d="M16 32q8-9 16 0" fill="#2c1d14"/>',shop:'<path d="M6 19h36v5H6z" fill="#6b4413" stroke="#e2b85e" stroke-width="2"/><path d="M8 8h32l3 11H5z" fill="#2f7a6b" stroke="#e2b85e" stroke-width="2"/><path d="M16 8l-2 11M24 8v11M32 8l2 11" stroke="#efe3c8" stroke-width="3"/><circle cx="24" cy="33" r="9" fill="#c9973a" stroke="#5a3a10" stroke-width="2"/><path d="M21 30h6v6h-6z" fill="#3a2210"/>',game:'<path d="M16 4h16l3 8v29H13V12z" fill="#8a5a2f" stroke="#e2b85e" stroke-width="2.2"/><path d="M13 12h22" stroke="#3a2210" stroke-width="2.5"/><circle cx="19.5" cy="19" r="4" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><circle cx="28.5" cy="19" r="4" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><circle cx="20" cy="19.5" r="1.5"/><circle cx="28" cy="19.5" r="1.5"/><path d="M24 21l-3 6h6z" fill="#c8402f"/><path d="M18 31h12v5H18z" fill="#fff6df" stroke="#3a2210" stroke-width="1.8"/><path d="M22 31v5M26 31v5" stroke="#3a2210" stroke-width="1.5"/>'},Uf=i=>Wu(WS[i]),Vg=Wu('<circle cx="24" cy="24" r="13" fill="none" stroke="#f0d797" stroke-width="6" stroke-dasharray="7 3.2"/><circle cx="24" cy="24" r="10" fill="#4a2a1c" stroke="#f0d797" stroke-width="3"/><circle cx="24" cy="24" r="3.5" fill="#f0d797"/>'),Xa=i=>`<i class="s-coins" aria-label="${i}">${VS.repeat(co[i])}</i>`;function Ff(i,e={}){return`<button class="s-card t${co[i.tier]}${e.on?" on":""}${e.off?" off":""}" data-id="${i.id}" style="--tc:${Su[i.tier]}"><span class="s-art"><i style="background-image:url(${e.off?Wa(i.id):Va(i.id)})"></i></span><b class="s-tier">${i.tier}</b>${e.dol?`<b class="s-dol">${"◆".repeat(e.dol)}</b>`:""}${e.tag?`<b class="s-tag">${e.tag}</b>`:""}<span class="s-cap">${Xa(i.tier)}<b class="s-name">${e.off?"아직 못 만남":i.name}</b><small><em class="r-${i.role}">${i.role}</em>${i.nation}</small></span></button>`}var XS=["shout","hurt","smile","sad"];function Of(i,e,t=""){let n=zt(`doll ${t}`,`<div class="d-in" style="--k:${Jd(i)}"><img src="${Wa(i)}" alt=""><i class="d-face"></i></div>`,e),s=n.querySelector(".d-face"),r=zg[i]?.face;if(r){let[o,a,l,c]=r;s.style.cssText=`left:${o*100}%;top:${(1-a-c)*100}%;width:${l*100}%;height:${c*100}%`}return{el:n,face:o=>{r&&(o&&(s.style.backgroundImage=`url(assets/demo/sd/${i}_f.webp)`,s.style.backgroundPositionX=`${XS.indexOf(o)/3*100}%`),s.classList.toggle("on",!!o))}}}var Gg=0;function uo(i){document.querySelector(".s-note")?.remove();let e=zt("s-note",i,document.body),t=++Gg;Ga(1900).then(()=>{t===Gg&&e.remove()})}function $a(i,e,t=""){document.querySelector(".s-sheet")?.remove();let n=zt(`s-sheet ${t}`,`<div class="sh-box" role="dialog" aria-label="${i}"><div class="sh-h"><h2>${i}</h2><button class="sh-x" aria-label="닫기">✕</button></div><div class="sh-b">${e}</div></div>`,document.body),s=()=>n.remove();return n.onclick=r=>{(r.target===n||r.target.closest(".sh-x"))&&s()},{el:n,close:s}}var Wg=(i,e,t)=>{let n=i.charCodeAt(i.length-1)-44032;return n>=0&&n<11172&&n%28?e:t},Xu=i=>i.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);var $S=i=>`<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="6" fill="#fffaf0" stroke="#5b3a1c" stroke-width="2"/>${{1:[[15,15]],3:[[8,8],[15,15],[22,22]],4:[[9,9],[21,9],[9,21],[21,21]],5:[[8,8],[22,8],[15,15],[8,22],[22,22]]}[i].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="2.7" fill="${i===1?"#c42a26":"#24202a"}"/>`).join("")}</svg>`,Xg=(i,e,t,n,s,r)=>`<div class="hp-s ${e}"><b>${i}</b>${fi(t)}<span class="hp-d">${n.map($S).join("")}</span><span class="hp-w">${s.map(([o,a])=>`<i>${fi(o)}+${a}</i>`).join("")}</span><strong>${r}</strong></div>`,$u=(i,e,t=7,n="#efe3c8")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="#5b3a1c" stroke-width="2"/>`,qS=`<svg class="hp-x" viewBox="0 0 300 190" aria-hidden="true"><defs><marker id="hg" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#c8402f"/></marker><marker id="hb" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 10 5 0 10z" fill="#6d7f93"/></marker></defs>
<path d="M26 84H274M150 84V166" stroke="#cdb78a" stroke-width="13" stroke-linecap="round"/><path d="M168 84H262" stroke="#6d7f93" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#hb)"/><path d="M150 100V146" stroke="#c8402f" stroke-width="6" stroke-linecap="round" marker-end="url(#hg)"/>
${[26,67,108,192,233,274].map(i=>$u(i,84)).join("")}${$u(150,125)}${$u(150,84,17,"#ffc93f")}${$u(150,168,13,"#c8402f")}<g font-family="'Demo Body','Gowun Batang',serif" font-size="15" text-anchor="middle" fill="#2c1d14"><text x="150" y="56">가운데</text><text x="236" y="62" fill="#4d5f73">지나가면 곧장</text><text x="70" y="128" fill="#a3261d">딱 멈추면</text><text x="70" y="147" fill="#a3261d">꺾어서 지름길</text><text x="186" y="174">도착</text></g></svg>`,qu=[["길게 눌러 굴리기",()=>`<div class="hp-g">${kf(yu)}</div>`,"'굴리기'를 <b>길게 누르면</b> 게이지가 오갑니다. 낮게 놓으면 1·2, 높게 놓으면 5·6처럼 끝의 두 눈이 조금 더 잘 나와요. 양 끝 반짝이는 자리는 조금 더! <b>짧게</b> 누르면 보통 주사위입니다."],["전투하는 법",()=>`<div class="hp-b">${Xg("공격","a","C21",[5,4,3],[["C30",2],["C11",3]],17)}<em>:</em>${Xg("방어","d","C19",[4,5,1],[["C14",3],["C13",1]],14)}</div>`,"길에서 만나면 싸웁니다. 나선 사람의 <b>주사위 합</b>에 함께 있는 두 사람의 <b>지능</b>을 더해 높은 쪽이 이겨요. 진 쪽은 <b>차이만큼 뒤로</b>, 많이 지면 출발점까지 밀립니다. 불리하면 <b>삼십육계</b> 한 장으로 비켜설 수 있고, 이기면 <b>전리품</b>을 얻기도 해요."],["가운데 칸을 노려요",()=>qS,"가운데에 <b>딱 멈추면</b> 다음 차례에 도착 쪽으로 꺾어 빨리 갑니다. 지나치면 곧장 건너편으로 가요. 굴리기를 누르고 있으면 <b>몇 칸이 필요한지</b> 보입니다."]];function Yu(){return document.querySelector(".help")?.remove(),Ge.help=!0,cn(),new Promise(i=>{let e=zt("help",'<div class="hp-box" role="dialog" aria-label="도움말"><div class="hp-pg"></div><div class="hp-f"><button class="hp-skip">건너뛰기</button><span class="hp-n"></span><button class="btn sm hp-next">다음</button></div></div>',document.body),t=0,n=()=>{e.remove(),i()},s=()=>{let[r,o,a]=qu[t],l=t===qu.length-1;e.querySelector(".hp-pg").innerHTML=`<h2>${r}</h2>${o()}<p>${a}</p>`,e.querySelector(".hp-n").innerHTML=qu.map((c,u)=>`<i class="${u===t?"on":""}"></i>`).join(""),e.querySelector(".hp-next").textContent=l?"알겠어요":"다음",e.querySelector(".hp-skip").style.visibility=l?"hidden":""};e.querySelector(".hp-next").onclick=()=>{++t<qu.length?s():n()},e.querySelector(".hp-skip").onclick=n,s()})}var $g={C21:["1545~1598 · 조선","임진왜란 때 조선 수군을 이끈 장수. 한산도와 명량에서 크게 이겼고, 노량에서 마지막까지 싸웠다. 싸움터에서 쓴 『난중일기』가 남아 있다."],C14:["1397~1450 · 조선 제4대 왕","백성이 쉽게 쓸 글자인 훈민정음을 만들었다. 집현전 학자들과 함께 과학, 농사, 음악을 두루 가꾸었다."],C07:["?~665년쯤 · 고구려","고구려 끝 무렵 나라의 군사와 정치를 이끈 대막리지. 당나라의 거듭된 침입에 맞섰다. 칼을 여러 자루 차고 다녔다고 전한다."],C05:["595~673 · 신라","가야 왕족의 후손으로 화랑을 거쳐 신라의 대장군이 되었다. 김춘추와 뜻을 모아 삼국 통일의 길을 열었다."],C10:["?~647 · 신라 제27대 왕","우리 역사에 처음으로 기록된 여왕. 첨성대와 황룡사 9층 목탑이 이때 세워졌다고 전한다."],C13:["1363~1452 · 조선","세종을 도와 오랫동안 영의정을 지낸 재상. 너그럽고 여러 사람의 말을 고루 들었다는 이야기가 많이 전한다."],C20:["948~1031 · 고려","문과에 급제한 문신이면서 일흔이 넘은 나이에 군사를 이끌었다. 1019년 귀주에서 거란군을 크게 물리쳤다."],C19:["1537~1599 · 조선","임진왜란 때 육지에서 싸운 장수. 1593년 행주산성에서 훨씬 많은 적을 막아 냈다."],C03:["?~660 · 백제","백제의 마지막을 지킨 장군. 황산벌에서 결사대 5천 명으로 신라군과 맞서 네 번을 이겼다고 전한다."],C26:["6~7세기 · 고구려","612년 수나라 대군을 깊숙이 끌어들인 뒤 살수에서 크게 이겼다. 적장에게 지어 보낸 시가 전한다."],C25:["?~846년쯤 · 통일신라","완도에 청해진을 세워 해적을 몰아내고, 당나라와 일본을 잇는 바닷길 무역을 이끌었다."],C18:["7세기 · 고구려","645년 안시성 싸움에서 당 태종의 군대를 막아 낸 성주로 전한다. 이름은 훨씬 뒤의 책에 처음 나온다."],C17:["942~998 · 고려","993년 거란의 장수 소손녕과 만나 말로써 군사를 물리고 강동 6주를 얻는 길을 열었다."],C11:["1325~1395 · 고려 말","화약 만드는 법을 알아내고 화통도감을 세우게 했다. 진포 싸움에서 화포로 왜구의 배를 물리쳤다."],C09:["1563~1589 · 조선","뛰어난 시를 남긴 시인. 세상을 떠난 뒤 동생 허균이 시를 모았고, 중국과 일본에서도 널리 읽혔다."],C29:["645~660 · 신라","열여섯 살의 화랑. 황산벌에서 홀로 적진에 거듭 뛰어들어 신라군의 마음을 일으켰다고 전한다."],C30:["1561~1597 · 조선","임진왜란 때 전라우수사로서 이순신과 함께 한산도를 비롯한 여러 바다 싸움에서 싸웠다."],C31:["2세기 · 고구려","고구려의 첫 국상으로 전한다. 들판을 비워 적을 지치게 하는 청야 전술로 좌원에서 한나라 군대를 이겼다."],C23:["1739~1812 · 조선 제주","객주를 열어 큰 상인이 되었다. 제주에 심한 흉년이 들자 재산을 내어 곡식을 사서 굶주린 이웃을 살렸다."],C01:["신라의 젊은이들","산과 들을 다니며 몸과 마음을 닦던 화랑의 무리. 이름은 남지 않았지만 나라의 큰일마다 함께했다."],C15:["가야의 병사","쇠를 잘 다루던 가야의 무사. 무덤에서 나온 판갑옷과 투구가 그 솜씨를 보여 준다."],C08:["고구려의 학생","372년에 세워진 고구려의 학교 태학에서 배우는 젊은이. 책과 붓으로 앞날을 준비한다."],C22:["고려의 병사","국경의 산길을 오가며 적의 움직임을 먼저 알아내던 병사. 활과 빠른 발이 자랑이다."]};var qg=(i,e)=>t=>{t.innerHTML=`<div class="soon"><div class="soon-box"><h1>${i}</h1><b>준비 중</b><p>${e}</p></div></div>`},Ut={init:()=>{},dol:()=>0,has:()=>!0,top:()=>"",firstRun:null,reward:()=>"",dolInfo:()=>"",draw:qg("위인 만나기","새로운 위인을 만나는 곳을 짓고 있습니다"),shop:qg("저잣거리","가게 문을 열 준비를 하고 있습니다")};var Wn,Gt,ho=["공격","방어","지능"],Yg=[["home","홈"],["draw","뽑기"],["card","내 카드"],["shop","상점"],["game","게임"]],qa=()=>Wn.men.filter(i=>Ut.has(i.id)),Hi=i=>Wn.byId.get(i),Is=()=>Ge.parties[Ge.cur],Zg=()=>Ge.hero&&Ut.has(Ge.hero)&&Hi(Ge.hero)?Ge.hero:qa()[0]?.id??Wn.men[0].id;function Qg(i){Wn=i,Gt=document.getElementById("app"),Ut.init(Wn,Dn),Ge.map>=Wn.maps.length&&(Ge.map=0),zf()}function zf(){Ge.parties=Ge.parties.map(i=>[...new Set(i)].filter(e=>Hi(e)&&Ut.has(e))),!Ge.parties[0].length&&qa().length>=3&&(Ge.parties[0]=Gf())}function Gf(){let i=[],e=qa();for(let t of ho){let n=e.filter(r=>!i.includes(r)),s=n.find(r=>r.role===t)??n.find(r=>r.role==="솔로")??n[0];s&&i.push(s)}return i.map(t=>t.id)}var Qu=0;function Vf(){mi("home");let i=++Qu;Ju(),Gt.className="st",Gt.innerHTML="";let e=Wn.men.filter(s=>s.tier==="전설"),t=zt("st-bg","",Gt);zt("st-sh","",Gt);let n=zt("st-who","",Gt);zt("st-logo","<span>역사속의</span><b>주사위</b>",Gt),zt("st-tap","눌러서 시작",Gt),zt("st-ft","시제품",Gt),(async()=>{for(let s=0;i===Qu;s++){let r=e[s%e.length],o=zt("st-pic","",t);o.style.backgroundImage=`url(${Va(r.id)})`,n.innerHTML=`${Xa(r.tier)}<b>${r.name}</b>`,await Ga(700),t.children.length>1&&t.firstElementChild.remove(),await Ga(3600)}})(),Gt.onclick=()=>{Gt.onclick=null,Qu++,Ut.firstRun&&!Ge.started?Jg():(Ge.started=!0,cn(),Dn("home"))}}function Jg(){mi("draw"),Ju(),Gt.className="sg",Gt.innerHTML="",Ut.firstRun(Gt,()=>{Ge.parties[0]=Gf(),Ge.hero=qa()[0].id,cn(),Dn("card"),La||uo("이 기기에 저장이 안 되지만 놀이는 됩니다")})}function Ju(){document.body.classList.remove("playing"),document.querySelectorAll(".s-sheet,.s-note").forEach(i=>i.remove()),Gt.onclick=null,Gt.style.cssText=""}function Dn(i){if(Qu++,Ju(),Ut.firstRun&&!Ge.started)return Jg();zf(),mi(i==="draw"||i==="shop"?i:i==="card"||i==="party"?"cards":"home"),Gt.className=`sg pg-${i}`,Gt.innerHTML="";let e=zt("s-top","",Gt),t=zt("s-body","",Gt),n=zt("s-nav",Yg.map(([r,o])=>`<button data-go="${r}" class="${r===i||i==="party"&&r==="card"?"on":""}">${Uf(r)}<span>${o}</span></button>`).join(""),Gt,"nav"),s=()=>{e.innerHTML=`<button class="tp-me"><i style="background-image:url(${Wa(Zg())})"></i><b>${Xu(Ge.name)}</b></button>${Ut.top()}<button class="tp-set" aria-label="설정">${Vg}</button>`,e.querySelector(".tp-me").onclick=e.querySelector(".tp-set").onclick=YS};s(),e.addEventListener("refresh",s);for(let r of[e,n])r.addEventListener("click",o=>{let a=o.target.closest("[data-go]")?.dataset.go;a&&Dn(a)});({home:ZS,draw:Ut.draw,card:QS,shop:Ut.shop,game:eE,party:jS})[i](t)}function YS(){let i=$a("설정",`<label class="set-n">이름<input maxlength="8" value="${Xu(Ge.name)}"></label><button class="btn ok">이름 저장</button><hr><div class="set-v"><label>배경음악<input type="range" min="0" max="100" data-v="bgm" value="${Math.round(Ge.snd.bgm*100)}"></label><label>효과음<input type="range" min="0" max="100" data-v="sfx" value="${Math.round(Ge.snd.sfx*100)}"></label><label class="set-o"><input type="checkbox"${Ge.snd.off?" checked":""}>소리 모두 끄기</label></div><hr><div class="set-t"><span>전투 보기</span><button data-t="full">원작 박자</button><button data-t="fast">빠르게</button></div><hr><button class="btn sm how">놀이 도움말 보기</button><hr><h3>만든 사람들</h3><p class="set-c">기획·음악: shingum08<br>개발: Claude와 Claude Code<br><b>국악기 음원: 국립국악원, 공공누리 제1유형(출처표시)</b><br>상점·내 카드 곡의 악기 소리: GeneralUser GS (S. Christian Collins)<br>효과음: Kenney (CC0)<br>전투 숫자 글꼴: Black Han Sans (SIL OFL 1.1)</p><hr><p>모든 기록은 이 기기 안에만 있습니다.</p><button class="btn sm wipe">처음부터 다시</button>`),e=i.el.querySelector("input"),t=i.el.querySelector(".wipe"),n=!1;i.el.querySelectorAll("[data-v]").forEach(a=>{a.oninput=()=>{Ge.snd[a.dataset.v]=+a.value/100,ro()},a.onchange=()=>{cn(),a.dataset.v==="sfx"&&ut("stop")}});let s=i.el.querySelector(".set-o input");s.onchange=()=>{Ge.snd.off=s.checked,cn(),ro()};let r=i.el.querySelectorAll("[data-t]"),o=()=>r.forEach(a=>{let l=a.dataset.t===Ge.tempo;a.classList.toggle("on",l),a.setAttribute("aria-pressed",String(l))});o(),r.forEach(a=>{a.onclick=()=>{Ge.tempo=a.dataset.t,cn(),o()}}),i.el.querySelector(".how").onclick=()=>{i.close(),Yu()},i.el.querySelector(".ok").onclick=()=>{Ge.name=e.value.trim().slice(0,8)||"길손",cn(),i.close(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh"))},t.onclick=()=>{if(!n){n=!0,t.textContent="정말 다 지울까요? 한 번 더 누르면 지웁니다";return}Y0(),Ut.init(Wn,Dn),zf(),i.close(),Vf()}}var Zu={na:"b",da:"c"}[Dt.get("home")??""]??"a";function ZS(i){let e=Zg(),t=Hi(e);Gt.classList.add(`hm-${Zu}`),Zu==="a"?zt("hm-pic",`<i style="background-image:url(${Va(e)})"></i>`,i):zt("hm-bg","",i),Zu==="c"&&Is().slice(1).forEach((d,h)=>Of(d,i,`side s${h}`));let n=Of(e,i,"hero"),s=zt("hm-say","",i),r=zt("hm-pl",`${Xa(t.tier)}<b>${t.name}</b><small>${t.nation} · ${t.role}</small>`,i);if(Zu!=="a")for(let[d,h]of Yg.slice(1))zt(`hm-pin p-${d}`,`${Uf(d)}<b>${h}</b>`,i,"button").onclick=()=>Dn(d);let o=zt("btn big hm-go","게임 시작",i,"button");o.onclick=()=>Dn("game");let a=0,l=0,c=()=>{let d=++l;n.face(a++%2?"shout":"smile"),s.innerHTML=`<b>${t.name}</b>${Bu(e)}`,s.classList.add("on"),n.el.classList.remove("hop"),n.el.offsetWidth,n.el.classList.add("hop"),Ga(3200).then(()=>{d===l&&(n.face(null),s.classList.remove("on"))})};n.el.onclick=c;let u=i.querySelector(".hm-pic");u&&(u.onclick=c)}var Bi={tier:"",role:"",nation:"",sort:"tier"},Kg={tier:["등급",(i,e)=>sr.indexOf(e.tier)-sr.indexOf(i.tier)],sum:["능력치",(i,e)=>e.statSum-i.statSum],name:["이름",(i,e)=>i.name.localeCompare(e.name,"ko")]},Bf=(i,e,t)=>`<label class="fl">${t}<select data-f="${i}"><option value="">모두</option>${e.map(n=>`<option${Bi[i]===n?" selected":""}>${n}</option>`).join("")}</select></label>`,jg=()=>`<div class="fls">${Bf("tier",[...sr].reverse(),"등급")}${Bf("role",[...ho,"솔로"],"역할")}${Bf("nation",[...new Set(Wn.men.map(i=>i.nation))],"나라")}<label class="fl">정렬<select data-f="sort">${Object.entries(Kg).map(([i,[e]])=>`<option value="${i}"${Bi.sort===i?" selected":""}>${e}</option>`).join("")}</select></label></div>`,ex=()=>Wn.men.filter(i=>(!Bi.tier||i.tier===Bi.tier)&&(!Bi.role||i.role===Bi.role)&&(!Bi.nation||i.nation===Bi.nation)).sort((i,e)=>+Ut.has(e.id)-+Ut.has(i.id)||Kg[Bi.sort][1](i,e)||e.statSum-i.statSum);function tx(i,e){i.addEventListener("change",t=>{let n=t.target,s=n.dataset.f;s&&(Bi[s]=n.value,e())})}var nx=i=>`<div class="ptab"><button data-p="card" class="${i==="card"?"on":""}">카드 모음</button><button data-p="party" class="${i==="party"?"on":""}">파티 짜기</button></div>`,ix=i=>i.querySelector(".ptab").addEventListener("click",e=>{let t=e.target.dataset.p;t&&Dn(t)});function QS(i){i.innerHTML=`${nx("card")}${jg()}<div class="cg-n"></div><div class="cg"></div>`,ix(i);let e=i.querySelector(".cg"),t=()=>{let n=ex();i.querySelector(".cg-n").textContent=`함께하는 위인 ${qa().length} / ${Wn.men.length}`,e.innerHTML=n.length?n.map(s=>Ff(s,{off:!Ut.has(s.id),dol:Ut.dol(s.id),tag:Is().includes(s.id)?"파티":""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>'};t(),tx(i,t),e.onclick=n=>{let s=n.target.closest("[data-id]")?.dataset.id;s&&JS(s,t)}}var Hf=(i,e)=>`<i class="dots ${e}">${Array.from({length:5},(t,n)=>`<u class="${n<i?"f":""}"></u>`).join("")}</i>`;function sx(i,e){let t=Hi(i),n=!!e||Ut.has(i),[s,r]=$g[i]??["",""],o=Ma.filter(a=>a.ids.includes(i));return $a(n?t.name:"아직 못 만난 위인",`<div class="dt-art t${co[t.tier]}${n?"":" off"}"><i style="background-image:url(${n?Va(i):Wa(i)})"></i><div class="dt-cap">${Xa(t.tier)}<b>${t.tier}</b><span class="r-${t.role}">${t.role}</span><span>${t.nation}</span></div></div>
  <section class="dt-st"><div><b>공격</b>${Hf(t.atk,"a")}<em>${t.atk}</em></div><div><b>방어</b>${Hf(t.def,"d")}<em>${t.def}</em></div><div><b>지능</b>${Hf(t.intMax,"i")}<em>${t.intMin===t.intMax?t.intMin:`${t.intMin}~${t.intMax}`}</em></div><div><b>이동</b><span>주사위 ${t.move}개</span></div></section>
  ${t.ability&&t.ability!=="없음"?`<section><h3>능력</h3><p>${Xu(t.ability)} <small>이 시제품의 판에는 아직 적용되지 않습니다.</small></p></section>`:""}${n&&!e?Ut.dolInfo(t):""}
  ${o.length?`<section><h3>짝</h3>${o.map(a=>{let l=Hi(a.ids.find(c=>c!==i));return l?`<p class="pr">${fi(l.id)}<b>${a.name}</b> ${l.name}${Wg(l.name,"과","와")} 함께</p>`:""}).join("")}</section>`:""}
  ${n?`<section><h3>인물</h3><p class="when">${s}</p><p>${r}</p></section>${e?`<button class="btn sm ok back">${e} 정보로 돌아가기</button>`:`<div class="g-two"><button class="btn sm hero">대표 위인으로</button><button class="btn sm put">${Is().includes(i)?"파티에서 빼기":"파티에 넣기"}</button></div>`}`:'<p class="none">만나면 이야기가 열립니다</p>'}`,e?"dt fig":"dt")}function rx(i,e,t){sx(i,e).el.querySelector(".back").onclick=t}function JS(i,e){let t=Hi(i),n=sx(i);Ut.has(i)&&(n.el.querySelector(".hero").onclick=()=>{Ge.hero=i,cn(),document.querySelector(".s-top")?.dispatchEvent(new Event("refresh")),uo(`${t.name} — 홈에서 기다립니다`)},n.el.querySelector(".put").onclick=()=>{let s=Is();if(s.includes(i))s.splice(s.indexOf(i),1);else if(s.length<3)s.push(i);else return n.close(),Dn("party"),uo("자리가 찼습니다. 한 명을 먼저 빼 주세요");cn(),n.close(),e(),uo(`파티 ${Ge.cur+1}: ${s.map(r=>Hi(r).name).join(", ")||"비었음"}`)})}function KS(i){let e=i.map(n=>Hi(n));return ho.map(n=>{let s=e.findIndex(r=>r.role===n);return s<0?null:e.splice(s,1)[0]}).map(n=>n??e.shift()??null)}var ox=i=>{let e=i.map(s=>Hi(s)),t=Sa(e);if(t.length)return`<p class="bo on">${t.map(s=>`<b>${s.name}</b>`).join("")}<small>${t.some(s=>s.dice)?"전투 주사위":""}${t.some(s=>s.dice)&&t.some(s=>s.intLo||s.intTop)?"와 ":""}${t.some(s=>s.intLo||s.intTop)?"지능 굴림":""}${t.some(s=>s.intLo||s.intTop)?"이":"가"} 좋아집니다</small></p>`;let n=Ma.filter(s=>s.ids.some(r=>i.includes(r))&&s.ids.every(r=>i.includes(r)||Ut.has(r))).slice(0,2);return`<p class="bo">${n.length?n.map(s=>`<span>${Hi(s.ids.find(r=>!i.includes(r))).name} → 짝 <b>${s.name}</b></span>`).join(""):"함께 고르면 힘이 나는 짝이 있습니다"}</p>`},ax=i=>`<div class="seats">${KS(i).map((e,t)=>`<button class="seat${e?"":" empty"}${e&&e.role===ho[t]?" fit":""}" data-id="${e?.id??""}"><span class="r-${ho[t]}">${ho[t]}</span>${e?`${fi(e.id)}<b>${e.name}</b>`:"<em>＋</em><b>빈자리</b>"}</button>`).join("")}</div>`,lx=()=>`<div class="pk">${Ge.parties.map((i,e)=>`<button data-n="${e}" class="${e===Ge.cur?"on":""}">파티 ${e+1}<small>${i.length}명</small></button>`).join("")}</div>`;function jS(i){i.innerHTML=`${nx("party")}<div class="pt"></div>${jg()}<div class="cg"></div>`,ix(i);let e=i.querySelector(".pt"),t=i.querySelector(".cg"),n=()=>{let r=Is();e.innerHTML=`${lx()}${ax(r)}${ox(r)}<div class="g-two"><button class="btn sm auto">알아서 짜기</button><button class="btn sm play" ${r.length===3?"":"disabled"}>이 파티로 게임</button></div>`;let o=l=>Ma.find(c=>c.ids.includes(l.id)&&c.ids.some(u=>u!==l.id&&r.includes(u)))?.name,a=ex().filter(l=>Ut.has(l.id));t.innerHTML=a.length?a.map(l=>Ff(l,{on:r.includes(l.id),dol:Ut.dol(l.id),tag:o(l)?`짝 ${o(l)}`:""})).join(""):'<p class="none">조건에 맞는 위인이 없습니다</p>',e.querySelector(".auto").onclick=()=>{Ge.parties[Ge.cur]=Gf(),cn(),n()},e.querySelector(".play").onclick=()=>Dn("game")},s=r=>{let o=Is();if(o.includes(r))o.splice(o.indexOf(r),1);else if(o.length<3)o.push(r);else return uo("세 명이 다 찼습니다. 한 명을 먼저 빼 주세요");cn();let a=i.scrollTop;n(),i.scrollTop=a};e.addEventListener("click",r=>{let o=r.target.closest("[data-n],[data-id]");o&&(o.dataset.n?(Ge.cur=+o.dataset.n,cn(),n()):o.dataset.id&&s(o.dataset.id))}),t.onclick=r=>{let o=r.target.closest("[data-id]")?.dataset.id;o&&s(o)},tx(i,n),n()}function eE(i){let e=()=>{let t=Is();i.innerHTML=`<div class="gm"><h1>어느 판에서 겨룰까요</h1>${lx()}${ax(t)}${ox(t)}<div class="mg">${Wn.maps.map((n,s)=>`<button class="mp${s===Ge.map?" on":""}" data-m="${s}"><span class="m-art" style="background-image:url(${n.art})">${n.svg}</span><b>${n.name}</b><small>${n.cells}칸 · ${n.note}</small></button>`).join("")}</div></div><div class="gm-go"><button class="btn big" ${t.length===3?"":"disabled"}>${t.length===3?"출발":"세 명을 골라 주세요"}</button></div>`,i.querySelector(".gm-go .btn").onclick=()=>{Ju(),Wn.start(Ge.map,[...Is()])}};i.addEventListener("click",t=>{let n=t.target.closest("[data-n],[data-m],.seat");if(!n)return;if(n.dataset.n)Ge.cur=+n.dataset.n;else if(n.dataset.m)Ge.map=+n.dataset.m;else return Dn("party");cn();let s=i.scrollTop;e(),i.scrollTop=s}),e()}var cx=i=>Ut.reward(i);var fo=null,ux=(i,e)=>{let t=i.players.map(s=>i.remaining(s));return`지금 <b>${t.filter(s=>s<t[e]).length+1}등</b>${t.filter(s=>s===t[e]).length>1?"(함께)":""} · 도착까지 <b>${t[e]}칸</b>`};function Ku(i,e){let t=i.players[e].men,n=Di(t),s=Ni(t),r=Sa(t),o=i.moveDice(i.players[e]),a=$a(ln[e],`<p class="if-now">${ux(i,e)}</p><div class="if-men">${t.map(l=>`<button class="if-m t${co[l.tier]}" data-id="${l.id}" style="--tc:${Su[l.tier]}"><span class="if-face">${fi(l.id)}</span><b>${l.name}</b><small>${l.tier} · ${l.role}</small>
    <span class="if-st"><i><u>공격</u>주사위 ${l.atk}</i><i><u>방어</u>주사위 ${l.def}</i><i><u>지능</u>${l.intMin===l.intMax?l.intMin:`${l.intMin}~${l.intMax}`}</i></span>${l===n?'<em class="a">공격할 때 나섬</em>':""}${l===s?'<em class="d">막을 때 나섬</em>':""}</button>`).join("")}</div>
  <p class="if-tip">싸울 때 한 사람이 나서고, 나머지 두 사람은 지능을 보탭니다. 위인을 누르면 크게 볼 수 있습니다.</p>
  <dl class="if-dl"><dt>이동</dt><dd>주사위 ${o}개 (${o===1?`1~${i.rules.moveFaces}`:`2~${2*i.rules.move2Faces}`}칸)</dd><dt>짝</dt><dd>${r.length?r.map(l=>`<b>${l.name}</b> ${l.dice?"전투 주사위":""}${l.dice&&(l.intLo||l.intTop)?"와 ":""}${l.intLo||l.intTop?"지능이":"가"} 조금 더 잘 나옵니다`).join("<br>"):"걸린 짝이 없습니다"}</dd><dt>삼십육계</dt><dd>${i.players[e].evade}장 (전투를 한 번 피합니다)</dd><dt>필살기</dt><dd>준비 중</dd></dl>`,"info");a.el.style.setProperty("--pc",di[e]),fo={el:a.el,g:i,i:e},a.el.querySelector(".if-men").onclick=l=>{let c=l.target.closest("[data-id]")?.dataset.id;c&&rx(c,ln[e],()=>Ku(i,e))}}function hx(){if(fo?.el.isConnected){let i=fo.el.querySelector(".if-now");i&&(i.innerHTML=ux(fo.g,fo.i))}else fo=null}var ju=()=>document.querySelectorAll(".s-sheet.info,.s-sheet.fig").forEach(i=>i.remove());var dr=[g0,m0,x0,y0],mx=i=>i.name.replace(/ v\d+$/,""),tE=["처음이라면 여기부터","길이 짧고 자주 부딪힘","워프 문 열 개","가장 넓은 판"],Ja=b0(_0).sort((i,e)=>sr.indexOf(e.tier)-sr.indexOf(i.tier)||e.statSum-i.statSum),mo=new Map(Ja.map(i=>[i.id,i])),Ya=If[Dt.get("board")??""]??If.na,Za=document.getElementById("app"),us=document.getElementById("gl"),sh=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},Ns=(Dt.get("party")??"").split(",").filter(i=>mo.has(i)).slice(0,3),go=Math.max(0,dr.findIndex(i=>i.id===Dt.get("map")));function nE(i){return Za.innerHTML="",Za.className=i,document.body.classList.remove("playing"),Za}function iE(i){let e=new Map(i.cells.map(t=>[t.id,t]));return`<svg viewBox="-1.15 -1.15 2.3 2.3">${i.cells.flatMap(t=>[...t.next,...t.shortcut!=null?[t.shortcut]:[]].map(n=>`<path d="M${t.x} ${t.y}L${e.get(n).x} ${e.get(n).y}"/>`)).join("")}${i.cells.map(t=>`<circle cx="${t.x}" cy="${t.y}" r="${t.type==="normal"?.035:.055}" class="${t.type}"/>`).join("")}</svg>`}var zi=new du({canvas:us,antialias:!0,powerPreference:"high-performance"});zi.setPixelRatio(Math.min(devicePixelRatio,2));zi.shadowMap.enabled=!0;zi.shadowMap.type=Ks;zi.autoClear=!1;var Us=new gs;Us.background=_t(8,256,i=>{let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,Ya.sky[0]),e.addColorStop(.5,Ya.bg),e.addColorStop(1,Ya.sky[1]),i.fillStyle=e,i.fillRect(0,0,8,256)});var kn=new tn(34,1,.5,400),$n=new Gu,yn=new C,wt={x:0,z:0,d:16,whole:!1},ks=0,ls=0,Et=null,hr=0;function gx(){ks=innerWidth,ls=innerHeight,zi.setSize(ks,ls,!1),kn.aspect=ks/ls,kn.updateProjectionMatrix(),$n.resize(ks/ls)}addEventListener("resize",gx);gx();var Vi=()=>Et?Et.R*2.5/(2*Math.tan(kn.fov*Math.PI/360)*Math.min(kn.aspect,.8)):40;function sE(){let i=Wt(.9,1.16,Math.min(1,Math.max(0,(wt.d-xi)/Math.max(1,Vi()-xi))));kn.position.set(yn.x,Math.sin(i)*wt.d,yn.z+Math.cos(i)*wt.d),kn.lookAt(yn.x,0,yn.z)}async function gi(i,e,t,n=420){let s={x:yn.x,z:yn.z,d:wt.d};await Ie(n,r=>{let o=Qe.io(r);yn.x=Wt(s.x,i,o),yn.z=Wt(s.z,e,o),wt.d=Wt(s.d,t,o)})}var xi=21,Ka=(i,e=420)=>{let t=vt[i].root.position;return wt.whole?gi(0,Et.R*.06,Vi(),e):gi(t.x,t.z-.4,xi,e)},Ds=new Map,Qa=0,ur=null,nh=-1;us.addEventListener("pointerdown",i=>{nh=-1,ur=Ds.size?null:{id:i.pointerId,x:i.clientX,y:i.clientY,t:i.timeStamp}});us.addEventListener("pointermove",i=>{ur&&Math.hypot(i.clientX-ur.x,i.clientY-ur.y)>=10&&(ur=null)});us.addEventListener("pointerup",i=>{let e=ur;ur=null,!(!e||e.id!==i.pointerId||i.timeStamp-e.t>300||!yo||$n.active)&&(nh=rE(i.clientX,i.clientY))});us.addEventListener("click",()=>{let i=nh;nh=-1,i>=0&&yo&&!$n.active&&Ku(je,i)});function rE(i,e){let t=-1,n=1e9;return vt.forEach((s,r)=>{let o=s.root.scale.x,a=y=>{let m=s.root.position.clone();return m.y+=y,m.project(kn),[(m.x+1)/2*ks,(1-m.y)/2*ls]},[l,c]=a(0),[,u]=a(2.5*o),d=Math.max(44,c-u),h=Math.max(44,d*.95),f=Math.abs(i-l),p=Math.abs(e-(c-d*.45));f<h/2&&p<d*.62&&Math.hypot(f,p)<n&&(n=Math.hypot(f,p),t=r)}),t}us.addEventListener("pointerdown",i=>{Ds.set(i.pointerId,[i.clientX,i.clientY]),Qa=0});us.addEventListener("pointermove",i=>{let e=Ds.get(i.pointerId);if(!e||!Et)return;let t=wt.d*.62/ls;if(Ds.size===1){yn.x-=(i.clientX-e[0])*t,yn.z-=(i.clientY-e[1])*t*1.25;let n=Et.R*1.15;yn.x=Math.max(-n,Math.min(n,yn.x)),yn.z=Math.max(-n,Math.min(n,yn.z))}if(Ds.set(i.pointerId,[i.clientX,i.clientY]),Ds.size===2){let[n,s]=[...Ds.values()],r=Math.hypot(n[0]-s[0],n[1]-s[1]);Qa&&(wt.d=Math.max(9,Math.min(Vi()*1.1,wt.d*Qa/r))),Qa=r}});for(let i of["pointerup","pointercancel","pointerleave"])us.addEventListener(i,e=>{Ds.delete(e.pointerId),Qa=0});us.addEventListener("wheel",i=>{wt.d=Math.max(9,Math.min(Vi()*1.1,wt.d*(1+i.deltaY*.001)))},{passive:!0});var eh={frames:0,slow:0,t:0},dx=performance.now(),xo=Dt.get("turbo")==="1",yo=!1;function oE(i){if($n.active){$n.update(i/1e3),$n.render(),hr=Math.max(hr,2);return}sE(),zi.shadowMap.autoUpdate=hr-- >0,zi.clear(),zi.render(Us,kn)}function xx(i){let e=Math.min(100,i-dx);dx=i,xo||(Yd(e),yo&&(oE(e),eh.frames++,eh.t+=e,e>34&&eh.slow++)),requestAnimationFrame(xx)}requestAnimationFrame(xx);if(xo){let i=new MessageChannel;i.port1.onmessage=()=>{Yd(33),i.port2.postMessage(0)},i.port2.postMessage(0)}var ih=!1,fx=Zn(1),je,vt=[],Zt=[],yx=Mu(),_n,xn=0,Nn={battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:0},th=[],ja=new Map;function aE(i){let e=i.result.rolls[i.result.rolls.length-1],t=i.result.attackerWins,[n,s]=t?[e.a,e.d]:[e.d,e.a];for(let[r,o]of[[e.a,i.attacker],[e.d,i.defender]])Hu(r,je.players[o].men).forEach((a,l)=>{let c=ja.get(a.man.id)??{name:a.man.name,player:o,turned:0,points:0};c.points+=a.value,!l&&r===n&&zu(n,s)&&c.turned++,ja.set(a.man.id,c)})}async function _o(i){$n.init(zi,!xo);let e=++xn;ju(),vt.forEach(h=>h.dispose()),vt=[],Et?.dispose(),Ns.length<3&&(Ns=Aa(Ja,new Set,Zn(Date.now()>>>0)).map(h=>h.id));let t=dr[go],n=S0(t),s=i??(Dt.get("seed")?Number(Dt.get("seed")):v0(String(Date.now()))),r=Zn(s^2654435769),o=new Set(Ns);je=new bu(n,ln.map((h,f)=>({name:h,human:f===0&&!ki,men:f?Aa(Ja,o,r):Ns.map(p=>mo.get(p))})),s,Ta.p047.rules),fx=Zn(s^1370162299),Et=new Vu(t,n,Ya,s),Us.add(Et.group),hr=240,Object.assign(Nn,{battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:Be.now}),ja.clear(),yx=Mu(),Zt=je.players.map(()=>t.start),vt=je.players.map(h=>new oo(h.men,1.85,di[h.index],.38)),vt.forEach((h,f)=>{Us.add(h.root),h.root.position.copy(el(f,t.start)),h.root.scale.setScalar(rh(f))}),mi("board",t.id.replace(/_v\d+$/,""));let a=nE("play");document.body.classList.add("playing"),yo=!0,wt.whole=!1,yn.set(0,0,0),wt.d=Vi(),_n=sh("hud",`<div class="chips"></div><div class="toast"></div><div class="panel"><div class="now"></div><button class="roll" aria-label="주사위 굴리기">${lE}<span>굴리기</span></button><button class="btn sm zoom">전체 보기</button></div><button class="btn sm quit">나가기</button><button class="btn sm mute" aria-label="소리 켜기·끄기">${pf()}</button>`,a);let l=_n.querySelector(".mute");l.onclick=()=>{fg(),l.innerHTML=pf()};let c=_n.querySelector(".quit"),u=0;if(c.onclick=()=>{if(performance.now()-u<3e3){vx();return}u=performance.now(),c.textContent="정말 나갈까요?",setTimeout(()=>{c.textContent="나가기"},3e3)},_n.querySelector(".zoom").onclick=h=>{wt.whole=!wt.whole,h.target.textContent=wt.whole?"확대":"전체 보기",Ka(je.over?0:je.current,380)},_n.querySelector(".chips").onclick=h=>{let f=h.target.closest(".chip");f&&Ku(je,Number(f.dataset.i))},cs(),Xn(mx(t),1200),await He(750),e!==xn||(await gi(vt[0].root.position.x,vt[0].root.position.z,xi,800),ih&&!Ge.help&&!ki&&(await Yu(),e!==xn)))return;let d=!0;for(;!je.over&&e===xn;){let h=je.current;cs(h),Ka(h),await He(300),Gi(h,h===0&&!ki?"내 차례입니다":"주사위를 굴립니다"),Et.glow(je.shortcutsAhead(je.players[h]));let f=an;if(h===0&&!ki?(d&&je.gaugeOpen(je.players[0])&&Xn("길게 누르면 노릴 수 있어요",1800),d=!1,f=await qf()):f=D0(je,je.players[h],fx),e!==xn||(f!==an&&Gi(h,Nf(f,$f(h),je.rules.gauge)),await Xf(f,e),e!==xn))return;cs(h),await He(180)}e===xn&&await fE()}async function Xf(i,e=xn,t){let n=[],s=je.turnSteps(i,n),r=0,o=s.next();for(;;){let a=o.done?void 0:o.value;for(;r<n.length;r++)if(await cE(n[r],n[r+1]??a),e!==xn)return n;if(!a)return n;let l=t?t(a):a.player===0&&!ki?await _x(a):xu(je,a);if(e!==xn)return n;o=s.next(l)}}async function _x(i){let e=Di(je.players[i.attacker].men),t=Ni(je.players[i.defender].men),n=(o,a,l,c)=>`<div style="--pc:${di[a]}"><i>${ln[a]} · ${o}</i>${fi(l.id)}<b>${l.name}</b><u>주사위 ${c}개</u></div>`,s=sh("ev-ask",`<h2>${i.tie?"비겼어요! 다시 싸울까요?":"싸울까요?"}</h2><div class="ev-two">${n("공격",i.attacker,e,e.atk)}<em>대</em>${n("방어",i.defender,t,t.def)}</div><div class="ev-b"><button class="btn ev-go"><span>싸운다</span></button><button class="btn ev-no">${Ba}<span>삼십육계<small>남은 ${je.players[0].evade}장</small></span></button></div>`,document.body);ut("t1",{vol:.5});let r=await new Promise(o=>{s.querySelector(".ev-go").onclick=()=>o(!1),s.querySelector(".ev-no").onclick=()=>o(!0),Ie(3e3,a=>s.style.setProperty("--k",String(1-a))).then(()=>o(!1))});return s.remove(),r}var lE='<svg viewBox="0 0 100 100"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9ba"/></linearGradient></defs><path d="M50 8 90 28 50 50 10 28Z" fill="url(#dg)"/><path d="M10 28 50 50V94L12 72Z" fill="#e2cfab"/><path d="M90 28 50 50V94L88 72Z" fill="#c5ab80"/><path d="M50 8 90 28V72L50 94 10 72V28Z M10 28 50 50 90 28M50 50V94" fill="none" stroke="#7a5a2c" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="50" cy="29" rx="9" ry="5.4" fill="#c42a26"/><g fill="#24202a"><ellipse cx="22" cy="46" rx="4" ry="5.6"/><ellipse cx="38" cy="75" rx="4" ry="5.6"/><ellipse cx="62" cy="62" rx="4" ry="5.6"/><ellipse cx="70" cy="66" rx="0" ry="0"/><ellipse cx="78" cy="46" rx="4" ry="5.6"/><ellipse cx="62" cy="80" rx="4" ry="5.6"/><ellipse cx="78" cy="68" rx="4" ry="5.6"/></g></svg>',$f=i=>je.moveDice(je.players[i])===1?je.rules.moveFaces:je.rules.move2Faces;function qf(i=!1){let e=je.players[0],t=je.rules,n=je.moveDice(e),s=null;return Hg(_n.querySelector(".roll"),_n,!i&&je.gaugeOpen(e)?t.gauge:null,{say:r=>Bg(r,$f(0),n,t.gauge),open:()=>{let r=Vd(je,e),a=[vt[0].root.position,...r.map(g=>Et.pos(g.node))],l=a.map(g=>g.x),c=a.map(g=>g.z),u=Math.min(...l),d=Math.max(...l),h=Math.min(...c),f=Math.max(...c),p=2*Math.tan(kn.fov*Math.PI/360),y=Math.min(Vi()*1.1,Math.max(xi,(d-u+5.4)/(p*kn.aspect),(f-h+4)/(p*.55))),m=wt.whole?Vi():y;s=new ku(Et,r,n===1?t.moveFaces:t.move2Faces,n,t.gauge,Math.min(1.5,Math.max(1,m/27))),wt.whole||gi((u+d)/2,(h+f)/2+y*p*.1,y,260)},zone:r=>s?.zone(r),close:()=>{s?.dispose(),s=null}})}function Gi(i,e){_n.querySelector(".now").innerHTML=`<b style="--pc:${di[i]}">${ln[i]}</b><span>${e}</span><small>라운드 ${je.round}/${je.roundCap}</small>`}var px=0;function Xn(i,e=900){let t=_n.querySelector(".toast"),n=++px;t.textContent=i,t.classList.add("on"),He(e).then(()=>{n===px&&t.classList.remove("on")})}function cs(i=-1){let e=je.players.map(n=>je.remaining(n)),t=Math.min(...e);ff(t),hx(),_n.querySelector(".chips").innerHTML=je.players.map((n,s)=>`<button class="chip${s===i?" cur":""}" data-i="${s}" aria-label="${ln[s]} 정보" style="--pc:${di[s]}"><span class="trio">${n.men.map(r=>fi(r.id)).join("")}</span>${e[s]===t&&e.some(r=>r>t)?'<em class="top">1등</em>':""}<div><b>${ln[s]}</b><span>${e[s]}칸</span></div><s class="tks" aria-label="삼십육계 ${n.evade}장">${Ba}${n.evade}</s></button>`).join("")}function el(i,e){let t=Et.pos(e),n=Zt.map((o,a)=>[o,a]).filter(([o])=>o===e).map(([,o])=>o),s=n.indexOf(i),r=n.length;if(r>1&&s>=0){let o=r>2?.85:.8;t.x+=r>2?s%2?o:-o:s?o:-o,t.z+=r>2?s>1?.75:-.45:s?.2:-.1}return t}function rh(i){let e=Zt.filter(t=>t===Zt[i]).length;return e>2?.66:e>1?.74:1}var po=()=>Promise.all(vt.map((i,e)=>{let t=el(e,Zt[e]),n=i.root.position.clone(),s=i.root.scale.x,r=rh(e);return i.front(),n.distanceTo(t)>.02||Math.abs(r-s)>.01?Ie(140,o=>{i.root.position.lerpVectors(n,t,Qe.io(o)),i.root.scale.setScalar(Wt(s,r,Qe.io(o)))}):null}));async function cE(i,e){let t=e&&"attacker"in e?e:null;switch(i.t){case"move":{let n=vt[i.player],s=n.root.position.clone(),r=i.dice.length>1?5:6,o=[Zt[i.player],...i.path];t?.attacker===i.player&&t.node!==o[o.length-1]&&o.push(t.node),hr=120;let a=i.dice.map(l=>Mg(l,r,r===5?1.5:1.3));if(a.forEach(l=>Us.add(l.mesh)),await Promise.all(a.map((l,c)=>Sg(l,new C(s.x-3.6,3.2,s.z+3.2),new C(s.x+.5+c*1.9-(a.length-1)*.95,1.05,s.z+2.35+c*.2),900+c*90,{height:2.6,turns:4,onBounce:()=>ut("bounce",{rate:.9}),onStop:()=>ut("stop",{vol:.9})}))),Gi(i.player,`<em>${i.steps}</em>칸${i.dice.length>1?` (${i.dice.join(" + ")})`:""}`),Et.trail(o),!wt.whole){let l=Et.pos(o[o.length-1]),c=Math.hypot(l.x-s.x,l.z-s.z);gi((s.x+l.x)/2,(s.z+l.z)/2,Math.min(Vi(),Math.max(xi,(c+5)/(2*Math.tan(kn.fov*Math.PI/360)*Math.min(kn.aspect,1)))),300)}await He(560),Ie(220,l=>a.forEach(c=>c.mesh.scale.setScalar(c.size*(1-l)))).then(()=>a.forEach(l=>l.mesh.removeFromParent()));for(let l of i.path){Zt[i.player]=l;let c=Et.pos(l);wt.whole||gi(c.x,c.z-.4,xi,250),await n.step(c,250),Et.passed()}Et.trail([]),Et.glow([]),n.land(),await po();break}case"shortcut":{let n=vt[i.player];Xn("지름길로!"),await n.cheer(1);break}case"advance":{ut("t1",{vol:.6}),Xn("지켰다! 한 칸 앞으로"),Gi(i.player,"방어에 성공해 한 칸 전진"),Zt[i.player]=i.to;let n=Et.pos(i.to);wt.whole||gi(n.x,n.z-.4,xi,300),await vt[i.player].step(n,340),await po(),await He(220);break}case"warp":{ut("t3",{vol:.6});let n=vt[i.player],s=Et.pos(i.to);Xn("워프!"),await Ie(380,r=>{let o=1-Qe.in(r);n.root.scale.setScalar(Math.max(.01,o)),n.hop(0,0,r*12)}),Zt[i.player]=i.to,n.root.position.copy(s),n.front(),wt.whole||await gi(s.x,s.z,xi,380),await Ie(340,r=>{n.root.scale.setScalar(Math.max(.01,Qe.back(r))),n.hop(0,0,(1-r)*8)}),n.root.scale.setScalar(1),n.rest(),await po();break}case"battle":await dE(i,e&&"t"in e&&e.t==="loot"?e.kind:void 0);break;case"loot":i.kind&&cs();break;case"tie":Xn(`${i.score} 대 ${i.score}, 비겼어요!`),await He(500);break;case"evade":await hE(i);break;case"extraRoll":Xn("이겼다! 한 번 더"),Gi(i.player,"한 번 더 굴립니다"),await Ka(i.player,300),i.player===0&&!ki&&await qf(!0);break;case"bounty":i.player===0&&Nn.bounty++,Xn("1등을 잡았다! 현상금"),await He(600);break;case"showdownWin":Xn("결전 승리! 앞으로"),Zt[i.player]=i.to,await vt[i.player].step(Et.pos(i.to),380),await po();break;case"push":{let n=vt[i.player],s=n.root.position.clone();Zt[i.player]=i.to;let r=el(i.player,i.to);n.feel("hit");let o=await uE(i.steps,n),a=Math.min(1e3,480+i.steps*45);gi(r.x,r.z,wt.whole?Vi():xi,a),await Ie(a,l=>{n.root.position.lerpVectors(s,r,Qe.out(l)),o(l),n.hop(Math.sin(l*Math.PI)*1.9,l*Math.PI*2*(r.x<s.x?1:-1))}),n.rest(),await n.land(),n.feel("lose"),He(900).then(()=>n.feel("base")),await po();break}case"finish":ut("bigdrum",{flat:!0}),ut("bigdrum",{delay:.32,flat:!0}),ut("t5",{vol:.7,delay:.5}),Xn(`${ln[i.player]} 도착!`,1500),vt[i.player].feel("win"),await vt[i.player].cheer(3);break;case"roundCap":Xn("시간이 다 되었습니다",1200),await He(900);break}}async function uE(i,e){let t=sh("gap",String(i),_n),n=()=>{let r=e.root.position.clone();return r.y+=3*e.root.scale.x,r.project(kn),[(r.x+1)/2*ks,(1-r.y)/2*ls]},s=(r,o,a)=>{t.style.transform=`translate(${r}px,${o}px) translate(-50%,-50%) scale(${a})`};return ut("whoosh",{vol:.4}),await Ie(300,r=>{let[o,a]=n(),l=Qe.io(r);s(Wt(ks/2,o,l),Wt(ls*.62,a,l)-Math.sin(r*Math.PI)*60,1.7-l*.7)}),r=>{let[o,a]=n(),l=Math.max(0,Math.ceil(i*(1-Qe.out(r))-.05));s(o,a,1),t.textContent!==String(l)&&(t.textContent=String(l)),r>=1&&t.remove()}}async function hE(i){let e=je.players[i.player],t=vt[i.player],n=i.side==="a"?Di(e.men):Ni(e.men),s=t.root.position.clone(),r=o=>{for(let a of[-.7,0,.7])Yt.smoke(Us,new C(o.x+a,.35,o.z+.5),1.7)};if(cs(),Xn(`${n.name}, 때를 기다립니다`,1300),Gi(i.player,`삼십육계! 남은 ${e.evade}장`),ut("whoosh",{vol:.7}),hr=Math.max(hr,150),r(s),await Ie(240,o=>{t.root.position.set(s.x+1.15*Qe.out(o),s.y,s.z-.75*Qe.out(o)),t.hop(Math.sin(o*Math.PI)*.4)}),i.side==="d"){let o=vt[i.attacker];Zt[i.attacker]=i.node,await o.step(Et.pos(i.node),260),r(o.root.position);for(let a of i.path){Zt[i.attacker]=a;let l=Et.pos(a);wt.whole||gi(l.x,l.z-.4,xi,260),await o.step(l,260)}}else{let o=Et.pos(i.node);await He(260),r(o),Zt[i.player]=i.to,await He(260)}t.rest(),await po(),await He(260)}async function dE(i,e){Nn.battles++,aE(i);let t=i.result.rolls[i.result.rolls.length-1],n=i.result.attackerWins,s=n?i.attacker:i.defender,[r,o]=n?[t.a,t.d]:[t.d,t.a];(i.attacker===0||i.defender===0)&&(Nn.myBattles++,s===0&&(Nn.myWins++,r.roll.sum<o.roll.sum&&Nn.comeback++)),i.cause==="advance"&&(Xn("앞에 적이! 연전!"),Gi(i.attacker,"방어에 성공해 전진하다 다시 전투"),await He(320)),Zt[i.attacker]!==i.node&&(Zt[i.attacker]=i.node,await vt[i.attacker].step(Et.pos(i.node),380));let a=Et.pos(i.node);await gi(a.x,a.z-.3,wt.whole?Vi()*.75:17,240);let l=Wd(i,je.players.map(d=>d.men),yx),c=je.rules,u=i.result.diff;_n.classList.add("hide"),await $n.play(i,je.players.map(d=>d.men),{cut:l,close:i.left<=5,loot:e,quick:Ge.tempo==="fast",hand:ki?null:i.attacker===0?"a":i.defender===0?"d":null,push:`${ln[n?i.defender:i.attacker]} ${!c.pushCap&&u>=c.resetAt?"출발점으로!":`${c.pushCap?Math.min(u,c.pushCap):u}칸 밀려나요`}`}),_n.classList.remove("hide")}function vx(){ju(),Ua(!1),xn++,yo=!1,Dn("home")}async function fE(){let i=je.winner,e=(Be.now-Nn.start)/60;if(th.push({map:dr[go].id,winner:i,by:je.endedBy,rounds:je.round,battles:Nn.battles,min:e}),xo)return;await He(700),ju(),i===0||ki?mi("victory"):(mi("home"),ut("gong",{vol:.8,flat:!0})),ih&&ut("coin",{delay:.6}),_n.remove();let t=sh("end",`${je.players[i].men.map((n,s)=>`<div class="e-art e${s}" style="background-image:url(assets/demo/full/${n.id}.webp)"></div>`).join("")}<div class="e-box"><i>${i===0?"승리":"이번 판의 승자"}</i><h1>${ln[i]}</h1><p>${je.players[i].men.map(n=>n.name).join(" · ")}</p><dl><div><dt>전투</dt><dd>${Nn.battles}번</dd></div><div><dt>내 전적</dt><dd>${Nn.myBattles}전 ${Nn.myWins}승</dd></div><div><dt>역전승</dt><dd>${Nn.comeback}번</dd></div><div><dt>현상금</dt><dd>${Nn.bounty}번</dd></div></dl>${ja.size?`<p class="e-wit">${Rg(Ag(ja.values()))}</p>`:""}${ih?cx(i===0):""}<button class="btn big home">홈으로</button><button class="btn sm again">한 판 더</button></div>`,Za);t.querySelector(".again").onclick=()=>{_o()},t.querySelector(".home").onclick=vx}async function pE(i,e,t=1,n,s=!1,r={}){let o=[i,e].map(f=>f.map(p=>mo.get(p))),a=Ta.p047.rules.combat,l=f=>w0(o[0],o[1],r.terrain??0,r.token??0,r.token??0,a,Zn(f),is(o[0],"a",{fort:!1,sea:!1},Ta.p047.rules.partner),is(o[1],"d",{fort:!1,sea:!1},Ta.p047.rules.partner)),c=l(t),u=()=>{let f=c.rolls[c.rolls.length-1];return c.attackerWins?zu(f.a,f.d):zu(f.d,f.a)};if(n!==void 0)for(;c.rolls.length>1||u()!==n||n&&!c.attackerWins||r.win&&c.attackerWins!==(r.win==="a");)c=l(++t);let d={t:"battle",attacker:0,defender:1,node:0,terrain:r.terrain??0,result:c,chain:r.chain??1,left:r.left??20},h=s?Wd({...d,cause:"showdown"},o,Mu()):null;return _n?.classList.add("hide"),yo=!0,$n.init(zi,!xo),await $n.play(d,o,{cut:h,push:`${c.diff}칸 밀려나요`,close:!1,loot:r.loot,hand:r.hand??null,quick:r.quick??!1,full:r.full}),_n?.classList.remove("hide"),{seed:t,times:$n.times.at(-1)}}async function mE(i,e,t,n,s=1,r){let o=++xn;await He(50),go=dr.findIndex(d=>d.id===i),Ns=n?.[0]??["C21","C30","C11"],_o(s),await He(30);let a=je;xn=o+2,n&&n.forEach((d,h)=>{a.players[h].men=d.map(f=>mo.get(f))}),vt.forEach(d=>d.dispose()),vt=a.players.map(d=>new oo(d.men,1.85,di[d.index],.38)),vt.forEach(d=>Us.add(d.root)),e.forEach((d,h)=>{d&&a.place(h,d[0],d[1])}),Zt=a.players.map(d=>a.nodeOf(d)),vt.forEach((d,h)=>{d.root.position.copy(el(h,Zt[h])),d.root.scale.setScalar(rh(h))});let l=Zn(s),c=[...t];a.setRng({next:()=>l.next(),state:()=>0,die:d=>c.shift()??l.die(d),int:d=>c.shift()??l.int(d)}),a.order.splice(0,4,0,1,2,3),cs(0),wt.whole=!1,await Ka(0,400),Et.glow(a.shortcutsAhead(a.players[0])),Gi(0,"내 차례입니다"),await He(900);let u=await Xf(an,xn,r);return cs(0),Et.glow(a.shortcutsAhead(a.players[0])),await He(700),u.map(d=>d.t)}async function gE(i,e,t,n=1){Za.onclick=null;let s=++xn;await He(50),go=dr.findIndex(a=>a.id===i),Ns=t?.[0]??["C21","C30","C11"],_o(n),await He(30);let r=je;xn=s+2,t&&t.forEach((a,l)=>{r.players[l].men=a.map(c=>mo.get(c))}),vt.forEach(a=>a.dispose()),vt=r.players.map(a=>new oo(a.men,1.85,di[a.index],.38)),vt.forEach(a=>Us.add(a.root)),e.forEach((a,l)=>{a&&r.place(l,a[0],a[1])}),Zt=r.players.map(a=>r.nodeOf(a)),vt.forEach((a,l)=>{a.root.position.copy(el(l,Zt[l])),a.root.scale.setScalar(rh(l))}),r.order.splice(0,4,0,1,2,3),cs(0),wt.whole=!1,await Ka(0,400),Et.glow(r.shortcutsAhead(r.players[0])),Gi(0,"내 차례입니다");let o=await qf();return Object.assign(window,{__zone:o}),o!==an&&Gi(0,Nf(o,$f(0),r.rules.gauge)),await Xf(o),cs(0),o}window.__demo={game:()=>je,aim47b:gE,where:i=>{let e=vt[i].root.position.clone();return e.y+=1.1*vt[i].root.scale.x,e.project(kn),[(e.x+1)/2*ks,(1-e.y)/2*ls]},scene47:mE,stat:eh,results:th,clock:Be,times:$n.times,stage:$n,askEvade:_x,bout:pE,run:async(i,e)=>(go=dr.findIndex(t=>t.id===i),Ns=Aa(Ja,new Set,Zn(e)).map(t=>t.id),await _o(e),th[th.length-1]),view:wt,tally:Nn,look:yn};for(let i of['40px "Demo Brush"','20px "Demo Body"','40px "East Sea Dokdo"','700 20px "Gowun Batang"'])document.fonts?.load(i,"가").catch(()=>{});Qg({men:Ja,byId:mo,maps:dr.map((i,e)=>({name:mx(i),note:tE[e],cells:i.cells.length,art:`assets/board/${Ya.id}/g_${i.id.replace(/_v2$/,"")}.webp`,svg:iE(i)})),start:(i,e)=>{go=i,Ns=e,ih=!0,_o()},random:i=>Aa(i,new Set,Zn(Date.now()>>>0)).map(e=>e.id)});var Wf=Dt.get("screen");ki&&!xo?_o():Wf&&["home","draw","card","shop","game","party"].includes(Wf)?Dn(Wf):Vf();})();
