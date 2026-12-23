"use strict";(()=>{var Cf=Object.defineProperty;var Pf=(i,e,t)=>e in i?Cf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ce=(i,e,t)=>Pf(i,typeof e!="symbol"?e+"":e,t);var ch=0,nc=1,uh=2;var ji=1,hh=2,Fs=3,Ri=0,jt=1,xt=2,Qi=0,jn=1,fi=2,ic=3,sc=4,dh=5;var es=100,fh=101,ph=102,mh=103,gh=104,xh=200,_h=201,yh=202,vh=203,rc=204,oc=205,Mh=206,bh=207,Sh=208,Eh=209,wh=210,Th=211,Ah=212,Rh=213,Ch=214,Po=0,Io=1,Lo=2,Ts=3,Do=4,No=5,Uo=6,Fo=7,aa=0,Ph=1,Ih=2,Qn=0,ac=1,lc=2,cc=3,uc=4,hc=5,dc=6,fc=7;var pc=300,pi=301,Ci=302,Er=303,wr=304,As=1e3,Xn=1001,Oo=1002,yt=1003,la=1004;var mc=1005;var Jt=1006,Lh=1007;var ts=1008;var sn=1009,gc=1010,xc=1011,Os=1012,ca=1013,Nn=1014,_n=1015,Un=1016,ua=1017,ha=1018,ns=1020,_c=35902,yc=35899,vc=1021,Mc=1022,Fn=1023,Yn=1026,ei=1027,da=1028,fa=1029,Pi=1030,pa=1031;var ma=1033,Tr=33776,Ar=33777,Rr=33778,Cr=33779,ga=35840,xa=35841,_a=35842,ya=35843,va=36196,Ma=37492,ba=37496,Sa=37488,Ea=37489,Pr=37490,wa=37491,Ta=37808,Aa=37809,Ra=37810,Ca=37811,Pa=37812,Ia=37813,La=37814,Da=37815,Na=37816,Ua=37817,Fa=37818,Oa=37819,Ba=37820,ka=37821,za=36492,Ha=36494,Va=36495,Ga=36283,Wa=36284,Ir=36285,Xa=36286;var nr=2300,Bo=2301,Ao=2302,$l=2303,Zl=2400,Jl=2401,Kl=2402;var Dh=3200;var Lr=0,Nh=1,On="",Wt="srgb",ir="srgb-linear",sr="linear",ot="srgb";var Ro=7680;var Uh=519,Fh=512,Oh=513,Bh=514,bc=515,kh=516,zh=517,Sc=518,Ec=519,Hh=35044;var wc="300 es",En=2e3,Rs=2001;function If(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Lf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lf.Float16Array=Float16Array);function Df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=Cs("canvas");return i.style.display="block",i}var Du={},Ps=null;function Tc(...i){let e="THREE."+i.shift();Ps?Ps("log",e,...i):console.log(e,...i)}function Gh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Gh(i);let e="THREE."+i.shift();if(Ps)Ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Gh(i);let e="THREE."+i.shift();if(Ps)Ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qn(...i){let e=i.join(" ");e in Du||(Du[e]=!0,Fe(...i))}function Wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xh={[Po]:Po,[Lo]:Uo,[Do]:Do,[Ts]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:Ts},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,ko=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Nf(i,e){return(i%e+e)%e}function wl(i,e,t){return(1-t)*i+t*e}function qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ff(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lc=class Lc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lc.prototype.isVector2=!0;var Be=Lc,Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*y;m<0&&(h=-h,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),T=Math.sin(S);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+y*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+y*a;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dc=class Dc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dc.prototype.isVector3=!0;var I=Dc,Tl=new I,Nu=new Lt,Nc=class Nc{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],S=s[1],T=s[4],E=s[7],w=s[2],b=s[5],x=s[8];return r[0]=o*y+a*S+l*w,r[3]=o*m+a*T+l*b,r[6]=o*g+a*E+l*x,r[1]=c*y+u*S+f*w,r[4]=c*m+u*T+f*b,r[7]=c*g+u*E+f*x,r[2]=h*y+d*S+p*w,r[5]=h*m+d*T+p*b,r[8]=h*g+d*E+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nc.prototype.isMatrix3=!0;var He=Nc,Al=new He,Uu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var je=Of();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Cs("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bf=0,Is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var kf=0,Cl=new I,Xt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xn,s=Xn,r=Jt,o=ts,a=Fn,l=sn,c=i.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Dr(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=pc;Xt.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(d+1)/2,w=(g+1)/2,b=(u+h)/4,x=(f+y)/4,_=(p+m)/4;return T>E&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):E>w?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=_/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-y)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var at=Uc,Ho=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oa=class oa{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),o=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,y=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zf,e,Hf)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),_i.crossVectors(n,hn),_i.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),_i.crossVectors(n,hn)),_i.normalize(),eo.crossVectors(hn,_i),s[0]=_i.x,s[4]=eo.x,s[8]=hn.x,s[1]=_i.y,s[5]=eo.y,s[9]=hn.y,s[2]=_i.z,s[6]=eo.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],S=n[3],T=n[7],E=n[11],w=n[15],b=s[0],x=s[4],_=s[8],C=s[12],A=s[1],L=s[5],F=s[9],D=s[13],O=s[2],H=s[6],$=s[10],V=s[14],K=s[3],W=s[7],j=s[11],he=s[15];return r[0]=o*b+a*A+l*O+c*K,r[4]=o*x+a*L+l*H+c*W,r[8]=o*_+a*F+l*$+c*j,r[12]=o*C+a*D+l*V+c*he,r[1]=u*b+f*A+h*O+d*K,r[5]=u*x+f*L+h*H+d*W,r[9]=u*_+f*F+h*$+d*j,r[13]=u*C+f*D+h*V+d*he,r[2]=p*b+y*A+m*O+g*K,r[6]=p*x+y*L+m*H+g*W,r[10]=p*_+y*F+m*$+g*j,r[14]=p*C+y*D+m*V+g*he,r[3]=S*b+T*A+E*O+w*K,r[7]=S*x+T*L+E*H+w*W,r[11]=S*_+T*F+E*$+w*j,r[15]=S*C+T*D+E*V+w*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],S=l*d-c*h,T=a*d-c*f,E=a*h-l*f,w=o*d-c*u,b=o*h-l*u,x=o*f-a*u;return t*(y*S-m*T+g*E)-n*(p*S-m*w+g*b)+s*(p*T-y*w+g*x)-r*(p*E-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],S=t*a-n*o,T=t*l-s*o,E=t*c-r*o,w=n*l-s*a,b=n*c-r*a,x=s*c-r*l,_=u*y-f*p,C=u*m-h*p,A=u*g-d*p,L=f*m-h*y,F=f*g-d*y,D=h*g-d*m,O=S*D-T*F+E*L+w*A-b*C+x*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(a*D-l*F+c*L)*H,e[1]=(s*F-n*D-r*L)*H,e[2]=(y*x-m*b+g*w)*H,e[3]=(h*b-f*x-d*w)*H,e[4]=(l*A-o*D-c*C)*H,e[5]=(t*D-s*A+r*C)*H,e[6]=(m*E-p*x-g*T)*H,e[7]=(u*x-h*E+d*T)*H,e[8]=(o*F-a*A+c*_)*H,e[9]=(n*A-t*F-r*_)*H,e[10]=(p*b-y*E+g*S)*H,e[11]=(f*E-u*b-d*S)*H,e[12]=(a*C-o*L-l*_)*H,e[13]=(t*L-n*C+s*_)*H,e[14]=(y*T-p*w-m*S)*H,e[15]=(u*w-f*T+h*S)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,y=o*u,m=o*f,g=a*f,S=l*c,T=l*u,E=l*f,w=n.x,b=n.y,x=n.z;return s[0]=(1-(y+g))*w,s[1]=(d+E)*w,s[2]=(p-T)*w,s[3]=0,s[4]=(d-E)*b,s[5]=(1-(h+g))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(m-S)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);let c=1/o,u=1/a,f=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=En,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===En)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Rs)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=En,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===En)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Rs)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};oa.prototype.isMatrix4=!0;var rt=oa,hs=new I,Cn=new rt,zf=new I(0,0,0),Hf=new I(1,1,1),_i=new I,eo=new I,hn=new I,Ou=new rt,Bu=new Lt,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vf=0,ku=new I,ds=new Lt,ri=new rt,to=new I,Js=new I,Gf=new I,Wf=new Lt,zu=new I(1,0,0),Hu=new I(0,1,0),Vu=new I(0,0,1),Gu={type:"added"},Xf={type:"removed"},fs={type:"childadded",child:null},Pl={type:"childremoved",child:null},Il=!0,Ll=!0,nn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Zn,n=new Lt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new He}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Il,this.matrixWorldAutoUpdate=Ll,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Js,to,this.up):ri.lookAt(to,Js,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ri),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),fs.child=e,this.dispatchEvent(fs),fs.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf),Pl.child=e,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ll=e}};nn.DEFAULT_UP=new I(0,1,0);var It=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Nf(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return je.workingToColorSpace(Gt.copy(this),e),Math.round(Je(Gt.r*255,0,255))*65536+Math.round(Je(Gt.g*255,0,255))*256+Math.round(Je(Gt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Wt){je.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(zi),Pn.s===0&&(Pn.h=zi.h),zi.s===0&&(zi.h=Pn.h);let n=wl(Pn.h,zi.h,t),s=wl(Pn.s,zi.s,t),r=wl(Pn.l,zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new Ge;Ge.NAMES=qh;var Xi=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new I,oi=new I,Nl=new I,ai=new I,ps=new I,ms=new I,Wu=new I,Ul=new I,Fl=new I,Ol=new I,Bl=new at,kl=new at,zl=new at,ar=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),oi.subVectors(n,t),Nl.subVectors(e,t);let o=In.dot(In),a=In.dot(oi),l=In.dot(Nl),c=oi.dot(oi),u=oi.dot(Nl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bl.setScalar(0),kl.setScalar(0),zl.setScalar(0),Bl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(kl,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),oi.subVectors(e,t),In.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),In.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,n),ms.subVectors(r,n),Ul.subVectors(e,n);let l=ps.dot(Ul),c=ms.dot(Ul);if(l<=0&&c<=0)return t.copy(n);Fl.subVectors(e,s);let u=ps.dot(Fl),f=ms.dot(Fl);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ps,o);Ol.subVectors(e,r);let d=ps.dot(Ol),p=ms.dot(Ol);if(p>=0&&d<=p)return t.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ms,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Wu.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Wu,a);let g=1/(m+y+h);return o=y*g,a=h*g,t.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),io.subVectors(this.max,Ks),gs.subVectors(e.a,Ks),xs.subVectors(e.b,Ks),_s.subVectors(e.c,Ks),!Hl(Yf,gs,xs,_s,io)))return!1;yi.subVectors(xs,gs),vi.subVectors(_s,xs),Hi.subVectors(gs,_s);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Hi.z,Hi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Hi.z,0,-Hi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Hi.y,Hi.x,0];return Hl(t,gs,xs,_s,io)?(so.crossVectors(yi,vi),t=[so.x,so.y,so.z],Hl(t,gs,xs,_s,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new I,new I,new I,new I,new I,new I,new I,new I],Ln=new I,no=new Jn,gs=new I,xs=new I,_s=new I,yi=new I,vi=new I,Hi=new I,Ks=new I,io=new I,so=new I,Vi=new I,Yf=[1,0,0,0,1,0,0,0,1];function Hl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var At=new I,ro=new Be,$f=0,fn=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?Ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.array)}};var lr=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zf=new Jn,js=new I,Vl=new I,bi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Vl)),this.expandByPoint(js.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jf=0,Sn=new rt,Gl=new nn,ys=new I,dn=new Jn,Qs=new Jn,Gn=new I,oo=new I,ao=new I,Ot=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,dn.min),ao.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(oo.addVectors(dn.min,Qs.min),ao.addVectors(dn.max,Qs.max),dn.expandByPoint(oo),dn.expandByPoint(ao)):(dn.expandByPoint(Qs.min),dn.expandByPoint(Qs.max))}dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Gn.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(e,c),Gn.add(ys)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new I,l[C]=new I;let u=new I,f=new I,h=new I,d=new Be,p=new Be,y=new Be,m=new I,g=new I;function S(C,A,L){c[C]=c[A]=c[L]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),f.sub(u),h.sub(u),p.sub(d),y.sub(d);let F=1/(p.x*y.y-y.x*p.y);isFinite(F)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(F),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(F),a[C].add(m),a[A].add(m),a[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,A=T.length;C<A;++C){let L=T[C],F=L.start,D=L.count;for(let O=F,H=Math.min(e.count,F+D);O<H;O+=3)S(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let E=new I,w=new I,b=new I,x=new I;function _(C){b.fromBufferAttribute(s,C),x.copy(b);let A=a[C];E.copy(A),E.sub(b.multiplyScalar(b.dot(A))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),w.crossVectors(x,A);let F=w.dot(l[C])<0?-1:1;o.setXYZW(C,E.x,E.y,E.z,F)}for(let C=0,A=n.count;C<A;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,f=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new fn(h,u,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wl=new I,Kf=new I,jf=new He,Dn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(Kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jf.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qf=0,hi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=jn,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new I,Xl=new I,lo=new I,co=new I,Go=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xl.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Xl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lo),a=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xl).addScaledVector(lo,h),d}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,S=n.y-o.y,T=n.z-o.z,E=Math.abs(l),w=Math.abs(c),b=Math.abs(u),x,_,C,A,L,F,D,O,H,$,V,K;if(E>=w&&E>=b?(C=l,F=f,H=p,K=g,l>=0?(x=c,_=u,A=h,L=d,D=y,O=m,$=S,V=T):(x=u,_=c,A=d,L=h,D=m,O=y,$=T,V=S)):w>=b?(C=c,F=h,H=y,K=S,c>=0?(x=u,_=l,A=d,L=f,D=m,O=p,$=T,V=g):(x=l,_=u,A=f,L=d,D=p,O=m,$=g,V=T)):(C=u,F=d,H=m,K=T,u>=0?(x=l,_=c,A=f,L=h,D=p,O=y,$=g,V=S):(x=c,_=l,A=h,L=f,D=y,O=p,$=S,V=g)),C===0)return null;let W=x/C,j=_/C,he=1/C,Me=A-W*F,Xe=L-j*F,Z=D-W*H,pe=O-j*H,be=$-W*K,Ie=V-j*K,fe=be*pe-Ie*Z,ze=Me*Ie-Xe*be,ne=Z*Xe-pe*Me;if(s){if(fe<0||ze<0||ne<0)return null}else if((fe<0||ze<0||ne<0)&&(fe>0||ze>0||ne>0))return null;let ie=fe+ze+ne;if(ie===0)return null;let _e=he*(fe*F+ze*H+ne*K);return(ie>0?_e<0:_e>0)?null:this.at(_e/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xu=new rt,Gi=new Go,uo=new bi,qu=new I,ho=new I,fo=new I,po=new I,Yu=new I,$u=new I,Zu=new I,mo=new Be,go=new Be,xo=new Be,ql=new at,_o=new at,Ju=new I,yo=new I,ke=class extends nn{constructor(e=new Ot,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){_o.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(ql.fromBufferAttribute(o[c],t),a?_o.addScaledVector(ql,f):_o.addScaledVector(ql.sub(n),f))}n.add(_o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(uo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(uo,qu)===null||Gi.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],S=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,w=T;E<w;E+=3){let b=a.getX(E),x=a.getX(E+1),_=a.getX(E+2);s=vo(this,g,e,n,c,u,f,b,x,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let S=a.getX(m),T=a.getX(m+1),E=a.getX(m+2);s=vo(this,o,e,n,c,u,f,S,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=h.length;p<y;p++){let m=h[p],g=o[m.materialIndex],S=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let E=S,w=T;E<w;E+=3){let b=E,x=E+1,_=E+2;s=vo(this,g,e,n,c,u,f,b,x,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let S=m,T=m+1,E=m+2;s=vo(this,o,e,n,c,u,f,S,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ep(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function vo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ho),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,po);let u=ep(i,e,t,n,ho,fo,po,Ju);if(u){let f=new I;ar.getBarycoord(Ju,ho,fo,po,f),s&&(i.getVertexAttribute("uv",a,mo),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,xo),u.uv=new Be().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),r&&(i.getVertexAttribute("uv1",a,mo),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,xo),u.uv1=new Be().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),o&&(i.getVertexAttribute("normal",a,Yu),i.getVertexAttribute("normal",l,$u),i.getVertexAttribute("normal",c,Zu),u.normal=new I().addScaledVector(Yu,f.x).addScaledVector($u,f.y).addScaledVector(Zu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new I,materialIndex:0};ar.getNormal(ho,fo,po,h.normal),u.face=h,u.barycoord=f}return u}var Si=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=yt,u=yt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new rt,Ku=new rt,Mo=[],ju=new Jn,tp=new rt,er=new ke,tr=new bi,qi=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),ju.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),tr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Ku.multiplyMatrices(n,vs),er.matrixWorld=Ku,er.raycast(e,Mo);for(let o=0,a=Mo.length;o<a;o++){let l=Mo[o];l.instanceId=r,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,da,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new bi,np=new Be(.5,.5),bo=new I,Ei=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],S=r[12],T=r[13],E=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-p,w-S).normalize(),s[1].setComponents(c+o,d+u,g+p,w+S).normalize(),s[2].setComponents(c+a,d+f,g+y,w+T).normalize(),s[3].setComponents(c-a,d-f,g-y,w-T).normalize(),n)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,d-h,g-m,w-E).normalize();else if(s[4].setComponents(c-l,d-h,g-m,w-E).normalize(),t===En)s[5].setComponents(c+l,d+h,g+m,w+E).normalize();else if(t===Rs)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=np.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new rt,Wo=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hr=class extends Xt{constructor(e=[],t=pi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dr=class extends Xt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Xt{constructor(e,t,n=Nn,s,r,o,a=yt,l=yt,c,u=Yn,f=1){if(u!==Yn&&u!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fr=class extends di{constructor(e,t=Nn,n=pi,s,r,o=yt,a=yt,l,c=Yn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function p(y,m,g,S,T,E,w,b,x,_,C){let A=E/x,L=w/_,F=E/2,D=w/2,O=b/2,H=x+1,$=_+1,V=0,K=0,W=new I;for(let j=0;j<$;j++){let he=j*L-D;for(let Me=0;Me<H;Me++){let Xe=Me*A-F;W[y]=Xe*S,W[m]=he*T,W[g]=O,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=b>0?1:-1,u.push(W.x,W.y,W.z),f.push(Me/x),f.push(1-j/_),V+=1}}for(let j=0;j<_;j++)for(let he=0;he<x;he++){let Me=h+he+H*j,Xe=h+he+H*(j+1),Z=h+(he+1)+H*(j+1),pe=h+(he+1)+H*j;l.push(Me,Xe,pe),l.push(Xe,Z,pe),K+=6}a.addGroup(d,K,C),d+=K,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yi=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,u=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,y=[],m=n/2,g=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function S(){let E=new I,w=new I,b=0,x=(t-e)/n;for(let _=0;_<=r;_++){let C=[],A=_/r,L=A*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,O=D*l+a,H=Math.sin(O),$=Math.cos(O);w.x=L*H,w.y=-A*n+m,w.z=L*$,f.push(w.x,w.y,w.z),E.set(H,x,$).normalize(),h.push(E.x,E.y,E.z),d.push(D,1-A),C.push(p++)}y.push(C)}for(let _=0;_<s;_++)for(let C=0;C<r;C++){let A=y[C][_],L=y[C+1][_],F=y[C+1][_+1],D=y[C][_+1];(e>0||C!==0)&&(u.push(A,L,D),b+=3),(t>0||C!==r-1)&&(u.push(L,F,D),b+=3)}c.addGroup(g,b,0),g+=b}function T(E){let w=p,b=new Be,x=new I,_=0,C=E===!0?e:t,A=E===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*A,0),h.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let O=F/s*l+a,H=Math.cos(O),$=Math.sin(O);x.x=C*$,x.y=m*A,x.z=C*H,f.push(x.x,x.y,x.z),h.push(0,A,0),b.x=H*.5+.5,b.y=$*.5*A+.5,d.push(b.x,b.y),p++}for(let F=0;F<s;F++){let D=w+F,O=L+F;E===!0?u.push(O,O+1,D):u.push(O+1,O,D),_+=3}c.addGroup(g,_,E===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$i=class i extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Be:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function eh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}var mr=class extends Xo{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(eh(a,l.x,c.x,u.x,f.x),eh(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}};var Et=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let S=g*h-o;for(let T=0;T<c;T++){let E=T*f-r;p.push(E,-S,0),y.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let T=S+c*g,E=S+c*(g+1),w=S+1+c*(g+1),b=S+1+c*g;d.push(T,E,b),d.push(E,w,b)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gr=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new I,p=new Be;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let S=g+m,T=S,E=S+n+1,w=S+n+2,b=S+1;a.push(T,E,b),a.push(E,w,b)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xr=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new I,h=new I,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let S=[],T=g/n,E=o+T*a,w=e*Math.cos(E),b=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let _=0;_<=t;_++){let C=_/t,A=s+C*r;f.x=-b*Math.cos(A),f.y=w,f.z=b*Math.sin(A),p.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(C+x,1-T),S.push(c++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){let T=u[g][S+1],E=u[g][S],w=u[g+1][S],b=u[g+1][S+1];(g!==0||o>0)&&d.push(T,E,b),(g!==n-1||l<Math.PI)&&d.push(E,w,b)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zi=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new I,d=new I,p=new I;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let S=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(S),d.y=(e+t*Math.cos(m))*Math.sin(S),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,T=(s+1)*(y-1)+m,E=(s+1)*y+m;l.push(g,S,E),l.push(S,T,E)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(th(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(th(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Yh={clone:is,merge:qt},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qo=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Kt=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yo=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,a=2*t-n;break;case Kl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:o=e,l=2*n-t;break;case Kl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-h*m+2*h*y-h*p,S=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*p+1,T=(-1-d)*m+(1.5+d)*y+.5*p,E=d*m-d*y;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+S*o[c+w]+T*o[l+w]+E*o[f+w];return r}},Jo=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Ko=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[c+p],m=o[l+p],g=d*h+p*2,S=f[g],T=f[g+1],E=e*h+p*2,w=u[E],b=u[E+1],x=ap(n,t,S,w,s);r[p]=$h(x,y,T,b,m)}return r}};function $h(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function op(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ap(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$h(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=op(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),So(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break;case $l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;So(this.settings)&&(nh(this.settings.inTangents,e),nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;So(this.settings)&&(ih(this.settings.inTangents,e),ih(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ue("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Df(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[h+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ih(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Bo;var Ti=class extends xn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=nr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="color";var ea=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ea.prototype.ValueTypeName="number";var ta=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Lt.slerpFlat(r,0,o,c-a,o,c,l);return r}},_r=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends xn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=nr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(sh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!sh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ia=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zh=new ia,Ds=class{constructor(e){this.manager=e!==void 0?e:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=new WeakMap,sa=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Co.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=bs.get(o);f===void 0&&(f=[],bs.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Cs("img");function l(){u(),t&&t(this);let f=bs.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}bs.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Co.remove(`image:${e}`);let h=bs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Co.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var yr=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,o=new sa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ns=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ji=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yl=new rt,rh=new I,oh=new I,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Rs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new I,wo=new Lt,Wn=new I,Mr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,wo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eo,wo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new I,ah=new Be,lh=new Be,Ft=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,ah,lh),t.subVectors(lh,ah)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(El*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jl=class extends vr{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},br=class extends Ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sr=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ql=class extends vr{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=-90,Es=1,Us=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ss,Es,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Ss,Es,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Ss,Es,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Ss,Es,e,t);a.layers=this.layers,this.add(a);let l=new Ft(Ss,Es,e,t);l.layers=this.layers,this.add(l);let c=new Ft(Ss,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ra=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",lp=new RegExp("["+Cc+"]","g"),Pc="[^"+Cc+"]",cp="[^"+Cc.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",Pc),hp=/(WCOD+)?/.source.replace("WCOD",cp),dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),pp=new RegExp("^"+up+hp+dp+fp+"$"),mp=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],ec=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(t.objectIndex)||To.includes(s)||To.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=ec;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);var Fc=class Fc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fc.prototype.isMatrix2=!0;var tc=Fc;function Ic(i,e,t,n){let s=gp(n);switch(t){case vc:return i*e;case da:return i*e/s.components*s.byteLength;case fa:return i*e/s.components*s.byteLength;case Pi:return i*e*2/s.components*s.byteLength;case pa:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case ma:return i*e*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xa:case ya:return Math.max(i,16)*Math.max(e,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(e,8)/2;case va:case Ma:case Sa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ba:case Pr:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case za:case Ha:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ir:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gp(i){switch(i){case sn:case gc:return{byteLength:1,components:1};case Os:case xc:case Un:return{byteLength:2,components:1};case ua:case ha:return{byteLength:2,components:4};case Nn:case ca:case _n:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _p(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let y=h[d],m=h[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,y=h.length;p<y;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform float backgroundBlurriness;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:yp,alphahash_pars_fragment:vp,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:Sp,alphatest_pars_fragment:Ep,aomap_fragment:wp,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:kp,color_pars_vertex:zp,color_vertex:Hp,common:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:$p,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:hm,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:_m,lights_fragment_end:ym,lightprobes_pars_fragment:vm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Em,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Nm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:km,normal_vertex:zm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:$m,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:o0,skinnormal_vertex:a0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:u0,tonemapping_pars_fragment:h0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:_0,background_frag:y0,backgroundCube_vert:v0,backgroundCube_frag:M0,cube_vert:b0,cube_frag:S0,depth_vert:E0,depth_frag:w0,distance_vert:T0,distance_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:k0,meshphong_vert:z0,meshphong_frag:H0,meshphysical_vert:V0,meshphysical_frag:G0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:$0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:K0},Fr=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Qi});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=Jt),new Us(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Za=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Us(1,10,null),this._boxMesh=new ke(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pi||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ja(i,e,t){return new Fr(i,{minFilter:ts,generateMipmaps:e,type:Un,colorSpace:ir,depthBuffer:t})}function ks(i,e,t){return new gn({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:jt,blending:Qi,depthTest:!1,depthWrite:!1})}function Jh(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kh(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j0=256,jh=256,Q0=512,kc=class{constructor(e){this._cubeMapGenerator=new Za(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(qa(6/r),16),j0),a=Math.min(2*o,jh),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ja(o,!1,!1),n.texture.minFilter=Jt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pi||e.mapping===Ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qa(s),jh),Q0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ja(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eg(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ni={basic:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:qt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:qt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:qt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:qt([xe.points,xe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:qt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:qt([xe.common,xe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:qt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:qt([xe.sprite,xe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:qt([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:qt([xe.lights,xe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ni.physical={uniforms:qt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Ya={r:0,b:0,g:0},tg=new rt,_d=new He;_d.set(-1,0,0,0,1,0,0,0,1);function ng(i,e,t,n,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===pi||x===Ci||x===Er||x===wr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=e.get(b)}return b}function m(w){let b=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let _=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==_){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new kc(i)),x.renderTarget=p.fromTexture(b,_,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function g(w){let b=!1,x=y(w);x===null?T(o,a):x&&x.isColor&&(T(x,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(w,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new ke(new Kn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:is(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=je.getTransfer(x.colorSpace)!==ot,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ke(new Et(2,2),new gn({name:"BackgroundMaterial",uniforms:is(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=je.getTransfer(x.colorSpace)!==ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,b){w.getRGB(Ya,Rc(i)),t.buffers.color.setClear(Ya.r,Ya.g,Ya.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:g,addToRenderList:S,dispose:E}}function ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,F,D,O,H){let $=!1,V=f(L,O,D,F);r!==V&&(r=V,c(r.object)),$=d(L,O,D,H),$&&p(L,O,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,E(L,F,D,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,F,D,O){let H=O.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let V=L.isInstancedMesh===!0?L.id:0,K=$[V];K===void 0&&(K={},$[V]=K);let W=K[D.id];W===void 0&&(W={},K[D.id]=W);let j=W[H];return j===void 0&&(j=h(l()),W[H]=j),j}function h(L){let F=[],D=[],O=[];for(let H=0;H<t;H++)F[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,F,D,O){let H=r.attributes,$=F.attributes,V=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let he=H[W],Me=$[W];if(Me===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),he===void 0||he.attribute!==Me||Me&&he.data!==Me.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function p(L,F,D,O){let H={},$=F.attributes,V=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let he=$[W];he===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(he=L.instanceColor));let Me={};Me.attribute=he,he&&he.data&&(Me.data=he.data),H[W]=Me,V++}r.attributes=H,r.attributesNum=V,r.index=O}function y(){let L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[L]=1,O[L]===0&&(i.enableVertexAttribArray(L),O[L]=1),H[L]!==F&&(i.vertexAttribDivisor(L,F),H[L]=F)}function S(){let L=r.newAttributes,F=r.enabledAttributes;for(let D=0,O=F.length;D<O;D++)F[D]!==L[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(L,F,D,O,H,$,V){V===!0?i.vertexAttribIPointer(L,F,D,H,$):i.vertexAttribPointer(L,F,D,O,H,$)}function E(L,F,D,O){y();let H=O.attributes,$=D.getAttributes(),V=F.defaultAttributeValues;for(let K in $){let W=$[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let he=j.normalized,Me=j.itemSize,Xe=e.get(j);if(Xe===void 0)continue;let Z=Xe.buffer,pe=Xe.type,be=Xe.bytesPerElement,Ie=pe===i.INT||pe===i.UNSIGNED_INT||j.gpuType===ca;if(j.isInterleavedBufferAttribute){let fe=j.data,ze=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ne=j.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ie=0;ie<W.locationSize;ie++)g(W.location+ie,fe.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ie=0;ie<W.locationSize;ie++)m(W.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ie=0;ie<W.locationSize;ie++)T(W.location+ie,Me/W.locationSize,pe,he,ze*be,(ne+Me/W.locationSize*ie)*be,Ie)}else{if(j.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)g(W.location+fe,j.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let fe=0;fe<W.locationSize;fe++)T(W.location+fe,Me/W.locationSize,pe,he,Me*be,Me/W.locationSize*fe*be,Ie)}}else if(V!==void 0){let he=V[K];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(W.location,he);break;case 3:i.vertexAttrib3fv(W.location,he);break;case 4:i.vertexAttrib4fv(W.location,he);break;default:i.vertexAttrib1fv(W.location,he)}}}}S()}function w(){C();for(let L in n){let F=n[L];for(let D in F){let O=F[D];for(let H in O){let $=O[H];for(let V in $)u($[V].object),delete $[V];delete O[H]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let D in F){let O=F[D];for(let H in O){let $=O[H];for(let V in $)u($[V].object),delete $[V];delete O[H]}}delete n[L.id]}function x(L){for(let F in n){let D=n[F];for(let O in D){let H=D[O];if(H[L.id]===void 0)continue;let $=H[L.id];for(let V in $)u($[V].object),delete $[V];delete H[L.id]}}}function _(L){for(let F in n){let D=n[F],O=L.isInstancedMesh===!0?L.id:0,H=D[O];if(H!==void 0){for(let $ in H){let V=H[$];for(let K in V)u(V[K].object),delete V[K];delete H[$]}delete D[O],Object.keys(D).length===0&&delete n[F]}}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function sg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==sn&&x!==_n&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:w,samples:b}}function og(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Dn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,T=S*4,E=g.clippingState||null;l.value=E,E=u(p,h,T,d);for(let w=0;w!==T;++w)E[w]=t[w];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=d+y*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,E=d;T!==y;++T,E+=4)o.copy(f[T]).applyMatrix4(S,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Qh=256,ag=3,lg=20,yd=256,vd=16,cg=3,ug=new I,hg=new Ge,Ka=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Za(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ug}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(hg));let m=new Us(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qh,qa(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Ci?this._setSize(e.image.length===0?Qh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ja(e,!1,!1),n=Math.log2(e)-ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ja(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-cg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dg(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function fg(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function pg(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function mg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Er||d===wr)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new Fr(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Er||d===wr,y=d===pi||d===Ci;if(p||y){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ka(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return p&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new Ka(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Er?h.mapping=pi:d===wr&&(h.mapping=Ci),h}function l(h){let d=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function gg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=y!==null?y.count:m.count-1,T=m.count>=65535?cr:lr,E=new T(Math.ceil(S/3)*6,1),w=E.array;if(y!==null){let x=y.array;g=y.version;for(let _=0,C=0;_<S;_+=3){let A=x[_+0],L=x[_+1],F=x[_+2];w[C++]=A,w[C++]=L,w[C++]=L,w[C++]=F,w[C++]=F,w[C++]=A}}else{g=m.version;for(let x=0,_=0;x<S;x+=3){let C=x+0,A=x+1,L=x+2;w[_++]=C,w[_++]=A,w[_++]=A,w[_++]=L,w[_++]=L,w[_++]=C}}E.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,E)}function h(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function _g(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,e,t){let n=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let E=a.attributes.position.count*T,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*w*4*f),x=new rr(b,E,w,f);x.type=_n,x.needsUpdate=!0;let _=T*4;for(let A=0;A<f;A++){let L=m[A],F=g[A],D=S[A],O=E*w*4*A;for(let H=0;H<L.count;H++){let $=H*_;d===!0&&(s.fromBufferAttribute(L,H),b[O+$+0]=s.x,b[O+$+1]=s.y,b[O+$+2]=s.z,b[O+$+3]=0),p===!0&&(s.fromBufferAttribute(F,H),b[O+$+4]=s.x,b[O+$+5]=s.y,b[O+$+6]=s.z,b[O+$+7]=0),y===!0&&(s.fromBufferAttribute(D,H),b[O+$+8]=s.x,b[O+$+9]=s.y,b[O+$+10]=s.z,b[O+$+11]=D.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Be(E,w)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Mg(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var bg={[ac]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function Sg(i,e,t,n,s,r){let o=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ot;u.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nt([0,2,0,0,2,0],2));let f=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ke(u,f),d=new Sr(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,S=null,T=[],E=!1,w=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let _=0;_<T.length;_++){let C=T[_];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let x=o.width,_=o.height;T.length>0&&a===null&&(a=new pn(x,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new pn(x,_,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new di(x,_),r===!0&&(c.format=ei,c.type=ns)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(x,_),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Qn&&T.length===0)return!1;if(S=x,x!==null){let _=x.width,C=x.height;(o.width!==_||o.height!==C)&&this.setSize(_,C)}return E===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),_=(x-w)/1e3;w=x;let C=o,A=a;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(b,A,C,_),F.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,f.defines={},je.getTransfer(p)===ot&&(f.defines.SRGB_TRANSFER="");let L=bg[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(S),b.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Md=new Xt,bd=new di(1,1),Sd=new fr(1),Ed=new rr,wd=new Vo,Td=new hr,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qa(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),Nt(t,n)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),Nt(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),Nt(t,n)}}function Ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function el(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(bd):r=Md,t.setTexture2D(e||r,s)}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wd,s)}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(Sd):r=Td,t.setTextureCube(e||r,s)}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ed,s)}function Gg(i){switch(i){case 5126:return Eg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Wg(i,e){i.uniform1fv(this.addr,e)}function Xg(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function qg(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zg(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jg(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kg(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function Qg(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function sx(i,e){i.uniform4uiv(this.addr,e)}function rx(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=el(bd):o=Md;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ox(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wd,r[o])}function ax(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=el(Sd):o=Td;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function lx(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ed,r[o])}function cx(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return $g;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function rd(i,e){i.seq.push(e),i.map[e.id]=e}function ux(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),o=Oc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(t,c===void 0?new zc(a,i,e):new Hc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Vc(a),rd(t,f)),t=f}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ux(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hx=37297,dx=0;function fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ad=new He;function px(i){je._getMatrix(ad,je.workingColorSpace,i);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fx(i.getShaderSource(e),a)}else return r}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[ac]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[hc]:"Custom"};function xx(i,e){let t=gx[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $a=new I;function _x(){je.getLuminanceCoefficients($a);let i=$a.x.toFixed(4),e=$a.y.toFixed(4),t=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ur(i){return i!==""}function cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(bx,Sx)}function Sx(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gc(t)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Ex,wx)}function wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Tx={[ji]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Ax(i){return Tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[Ci]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[aa]:"ENVMAP_BLENDING_MULTIPLY",[Ph]:"ENVMAP_BLENDING_MIX",[Ih]:"ENVMAP_BLENDING_ADD"};function Ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Px[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ax(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Cx(t),f=Ix(t),h=yx(t),d=vx(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ur).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(y=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Qn?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),o=Gc(o),o=cd(o,t),o=ud(o,t),a=Gc(a),a=cd(a,t),a=ud(a,t),o=hd(o),a=hd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+y+o,T=g+m+a,E=od(s,s.VERTEX_SHADER,S),w=od(s,s.FRAGMENT_SHADER,T);s.attachShader(p,E),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(w)||"",O=L.trim(),H=F.trim(),$=D.trim(),V=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,w);else{let W=ld(s,E,"vertex"),j=ld(s,w,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Fe("WebGLProgram: Program Info Log:",O):(H===""||$==="")&&(K=!1);K&&(A.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:m}})}s.deleteShader(E),s.deleteShader(w),x=new Bs(s,p),_=Mx(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,hx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}var Dx=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}};function Nx(i){return i===Pi||i===Pr||i===Ir}function Ux(i,e,t,n,s,r){let o=new or,a=new Wc,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,_,C,A,L,F){let D=A.fog,O=L.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,$),K=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=j!==void 0?j.length:0,Me=0;O.morphAttributes.position!==void 0&&(Me=1),O.morphAttributes.normal!==void 0&&(Me=2),O.morphAttributes.color!==void 0&&(Me=3);let Xe,Z,pe,be;if(K){let ge=ni[K];Xe=ge.vertexShader,Z=ge.fragmentShader}else{Xe=x.vertexShader,Z=x.fragmentShader;let ge=a.getVertexShaderStage(x),Ye=a.getFragmentShaderStage(x);a.update(x,ge,Ye),pe=ge.id,be=Ye.id}let Ie=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ze=L.isInstancedMesh===!0,ne=L.isBatchedMesh===!0,ie=!!x.map,_e=!!x.matcap,Re=!!V,ve=Re&&V.isPMREMTexture===!0,Qe=!!x.aoMap,et=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,it=!!x.normalMap,cn=!!x.displacementMap,Rt=!!x.emissiveMap,un=!!x.metalnessMap,vn=!!x.roughnessMap,Mn=x.anisotropy>0,U=x.clearcoat>0,bn=x.diffuseRoughness>0,mt=x.dispersion>0,gt=x.retroreflectivity>0,ae=x.iridescence>0,Ct=x.sheen>0,De=x.transmission>0,Ve=Mn&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,Q=bn&&!!x.diffuseRoughnessMap,J=ae&&!!x.iridescenceMap,re=ae&&!!x.iridescenceThicknessMap,le=Ct&&!!x.sheenColorMap,q=Ct&&!!x.sheenRoughnessMap,Y=!!x.specularMap,oe=!!x.specularColorMap,Se=!!x.specularIntensityMap,P=De&&!!x.transmissionMap,X=De&&!!x.thicknessMap,ee=!!x.gradientMap,se=!!x.alphaMap,de=x.alphaTest>0,me=!!x.alphaHash,Ne=!!x.extensions,te=Qn;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(te=i.toneMapping);let qe=ve?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ae={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:Z,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ne,batchingColor:ne&&L._colorsTexture!==null,instancing:ze,instancingColor:ze&&L.instanceColor!==null,instancingMorph:ze&&L.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ie,matcap:_e,envMap:Re,envMapMode:Re&&V.mapping,envMapPMREM:ve,envMapMaxLod:ve?qe.length-1:null,envMapSize:ve?qe[0].width:null,aoMap:Qe,lightMap:et,bumpMap:ht,normalMap:it,displacementMap:cn,emissiveMap:Rt,normalMapObjectSpace:it&&x.normalMapType===Nh,normalMapTangentSpace:it&&x.normalMapType===Lr,packedNormalMap:it&&x.normalMapType===Lr&&Nx(x.normalMap.format),metalnessMap:un,roughnessMap:vn,anisotropy:Mn,anisotropyMap:Ve,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:bn,diffuseRoughnessMap:Q,dispersion:mt,retroreflection:gt,iridescence:ae,iridescenceMap:J,iridescenceThicknessMap:re,sheen:Ct,sheenColorMap:le,sheenRoughnessMap:q,specularMap:Y,specularColorMap:oe,specularIntensityMap:Se,transmission:De,transmissionMap:P,thicknessMap:X,gradientMap:ee,opaque:x.transparent===!1&&x.blending===jn&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:de,alphaHash:me,combine:x.combine,mapUv:ie&&d(x.map.channel),aoMapUv:Qe&&d(x.aoMap.channel),lightMapUv:et&&d(x.lightMap.channel),bumpMapUv:ht&&d(x.bumpMap.channel),normalMapUv:it&&d(x.normalMap.channel),displacementMapUv:cn&&d(x.displacementMap.channel),emissiveMapUv:Rt&&d(x.emissiveMap.channel),metalnessMapUv:un&&d(x.metalnessMap.channel),roughnessMapUv:vn&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:oe&&d(x.specularColorMap.channel),specularIntensityMapUv:Se&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:se&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(it||Mn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(ie||se),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&it===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Me,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ie&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:Rt&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function y(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)_.push(C),_.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let _=h[x.type],C;if(_){let A=ni[_];C=Yh.clone(A.uniforms)}else C=x.uniforms;return C}function T(x,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new Lx(i,_,x,s),c.push(C),u.set(_,C)),C}function E(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:b}}function Fx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,y,m,g){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=p,S.materialVariant=o(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=m,S.group=g),e++,S}function l(h,d,p,y,m,g,S){S.reversedDepth===!0&&(m=-m);let T=a(h,d,p,y,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,d,p,y,m,g){let S=a(h,d,p,y,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||Ox),n.length>1&&n.sort(d||fd),s.length>1&&s.sort(d||fd)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Bx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hx=0;function Vx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gx(i){let e=new kx,t=zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new rt,o=new rt;function a(c){let u=0,f=0,h=0,d=0,p=0,y=0,m=0,g=0,S=0,T=0,E=0,w=0,b=0,x=0,_=0,C=0;c.sort(Vx);for(let L=0,F=c.length;L<F;L++){let D=c[L],O=D.color,H=D.intensity,$=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Pi?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*H,f+=O.g*H,h+=O.b*H;else if(D.isSunLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=V;let he=W.getViewportCount();for(let Me=0;Me<he;Me++)n.sunShadowMatrix[y+Me]=W.getMatrix(Me),n.sunShadowCascade[y+Me]=W._cascadeData[Me];y+=he,p++}n.sun[d]=K,d++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=D.shadow.matrix,w++}n.directional[m]=K,m++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(O).multiplyScalar(H),K.distance=$,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[S]=K;let W=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,W.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[S]=W.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=V,x++}S++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(O).multiplyScalar(H),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=K,T++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let W=D.shadow,j=t.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=K,g++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(H),K.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[E]=K,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==S||A.rectAreaLength!==T||A.hemiLength!==E||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=T,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=S,A.rectAreaLength=T,A.hemiLength=E,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=_,n.version=Hx++)}function l(c,u){let f=0,h=0,d=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let E=c[S];if(E.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(E.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(E.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function md(i){let e=new Gx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new md(i),e.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],$x=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],gd=new rt,Nr=new I,Bc=new I;function Zx(i,e,t){let n=new Ei,s=new Be,r=new Be,o=new at,a=new Yo,l=new $o,c={},u=t.maxTextureSize,f={[Ri]:jt,[jt]:Ri,[xt]:xt},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let g=this.type;this.render=function(b,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===hh&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Qi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=b.length;O<H;O++){let $=b[O],V=$.shadow;if(V===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fs){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(s.x,s.y,{format:Pi,type:Un,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new di(s.x,s.y,_n),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Yn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=yt,V.map.depthTexture.magFilter=yt}else $.isPointLight?(V.map=new Fr(s.x),V.map.depthTexture=new fr(s.x,Nn)):(V.map=new pn(s.x,s.y),V.map.depthTexture=new di(s.x,s.y,Nn)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Yn,this.type===ji?(V.map.depthTexture.compareFunction=W?Sc:bc,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=yt,V.map.depthTexture.magFilter=yt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,_);let he=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:_.layers;for(let Me=0;Me<j;Me++){let Xe=V.getCamera(Me);if($.isPointLight){let Z=V.camera,pe=V.matrix,be=$.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),Nr.setFromMatrixPosition($.matrixWorld),Z.position.copy(Nr),Bc.copy(Z.position),Bc.add(Yx[Me]),Z.up.copy($x[Me]),Z.lookAt(Bc),Z.updateMatrixWorld(),pe.makeTranslation(-Nr.x,-Nr.y,-Nr.z),gd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(gd,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(Me);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(o)}n=V.getFrustum(Me),E(x,_,Xe,$,he,this.type)}V.isPointLightShadow!==!0&&this.type===Fs&&S(V,_),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,L)};function S(b,x){let _=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:Pi,type:Un}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,_,h,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,_,d,y,null)}function T(b,x,_,C){let A=null,L=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=A.uuid,D=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let H=O[D];H===void 0&&(H=A.clone(),O[D]=H,x.addEventListener("dispose",w)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Fs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=_}return A}function E(b,x,_,C,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Fs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let O=e.update(b),H=b.material;if(Array.isArray(H)){let $=O.groups;for(let V=0,K=$.length;V<K;V++){let W=$[V],j=H[W.materialIndex];if(j&&j.visible){let he=T(b,j,C,L);b.onBeforeShadow(i,b,x,_,O,he,W),i.renderBufferDirect(_,null,O,he,b,W),b.onAfterShadow(i,b,x,_,O,he,W)}}}else if(H.visible){let $=T(b,H,C,L);b.onBeforeShadow(i,b,x,_,O,$,null),i.renderBufferDirect(_,null,O,$,b,null),b.onAfterShadow(i,b,x,_,O,$,null)}}let D=b.children;for(let O=0,H=D.length;O<H;O++)E(D[O],x,_,C,A,L)}function w(b){b.target.removeEventListener("dispose",w);for(let _ in c){let C=c[_],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Jx(i,e){function t(){let P=!1,X=new at,ee=null,se=new at(0,0,0,0);return{setMask:function(de){ee!==de&&!P&&(i.colorMask(de,de,de,de),ee=de)},setLocked:function(de){P=de},setClear:function(de,me,Ne,te,qe){qe===!0&&(de*=te,me*=te,Ne*=te),X.set(de,me,Ne,te),se.equals(X)===!1&&(i.clearColor(de,me,Ne,te),se.copy(X))},reset:function(){P=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let P=!1,X=!1,ee=null,se=null,de=null;return{setReversed:function(me){if(X!==me){let Ne=e.get("EXT_clip_control");me?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),X=me;let te=de;de=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(me){me?fe(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!P&&(i.depthMask(me),ee=me)},setFunc:function(me){if(X&&(me=Xh[me]),se!==me){switch(me){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=me}},setLocked:function(me){P=me},setClear:function(me){de!==me&&(de=me,X&&(me=1-me),i.clearDepth(me))},reset:function(){P=!1,ee=null,se=null,de=null,X=!1}}}function s(){let P=!1,X=null,ee=null,se=null,de=null,me=null,Ne=null,te=null,qe=null;return{setTest:function(Ae){P||(Ae?fe(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Ae){X!==Ae&&!P&&(i.stencilMask(Ae),X=Ae)},setFunc:function(Ae,ge,Ye){(ee!==Ae||se!==ge||de!==Ye)&&(i.stencilFunc(Ae,ge,Ye),ee=Ae,se=ge,de=Ye)},setOp:function(Ae,ge,Ye){(me!==Ae||Ne!==ge||te!==Ye)&&(i.stencilOp(Ae,ge,Ye),me=Ae,Ne=ge,te=Ye)},setLocked:function(Ae){P=Ae},setClear:function(Ae){qe!==Ae&&(i.clearStencil(Ae),qe=Ae)},reset:function(){P=!1,X=null,ee=null,se=null,de=null,me=null,Ne=null,te=null,qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],y=null,m=!1,g=null,S=null,T=null,E=null,w=null,b=null,x=null,_=new Ge(0,0,0),C=0,A=!1,L=null,F=null,D=null,O=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let j=null,he={},Me=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),Z=new at().fromArray(Me),pe=new at().fromArray(Xe);function be(P,X,ee,se){let de=new Uint8Array(4),me=i.createTexture();i.bindTexture(P,me),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ee;Ne++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(X+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return me}let Ie={};Ie[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Ts),it(!1),cn(nc),fe(i.CULL_FACE),et(Qi);function fe(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function ze(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function ne(P,X){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===X&&h[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),h[i.DRAW_FRAMEBUFFER]=X,h[i.READ_FRAMEBUFFER]=X,!0):h[P]===X?!1:(i.bindFramebuffer(P,X),h[P]=X,!0)}function ie(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function _e(P,X){let ee=p,se=!1;if(P){ee=d.get(X),ee===void 0&&(ee=[],d.set(X,ee));let de=P.textures;if(ee.length!==de.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ne=de.length;me<Ne;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=de.length,se=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,se=!0);se&&i.drawBuffers(ee)}function Re(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let ve={[es]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};ve[mh]=i.MIN,ve[gh]=i.MAX;let Qe={[xh]:i.ZERO,[_h]:i.ONE,[yh]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[wh]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[Mh]:i.DST_ALPHA,[vh]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[Eh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function et(P,X,ee,se,de,me,Ne,te,qe,Ae){if(P===Qi){m===!0&&(ze(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),P!==dh){if(P!==g||Ae!==A){if((S!==es||w!==es)&&(i.blendEquation(i.FUNC_ADD),S=es,w=es),Ae)switch(P){case jn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}T=null,E=null,b=null,x=null,_.set(0,0,0),C=0,g=P,A=Ae}return}de=de||X,me=me||ee,Ne=Ne||se,(X!==S||de!==w)&&(i.blendEquationSeparate(ve[X],ve[de]),S=X,w=de),(ee!==T||se!==E||me!==b||Ne!==x)&&(i.blendFuncSeparate(Qe[ee],Qe[se],Qe[me],Qe[Ne]),T=ee,E=se,b=me,x=Ne),(te.equals(_)===!1||qe!==C)&&(i.blendColor(te.r,te.g,te.b,qe),_.copy(te),C=qe),g=P,A=!1}function ht(P,X){P.side===xt?ze(i.CULL_FACE):fe(i.CULL_FACE);let ee=P.side===jt;X&&(ee=!ee),it(ee),P.blending===jn&&P.transparent===!1?et(Qi):et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let se=P.stencilWrite;a.setTest(se),se&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),un(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function cn(P){P!==ch?(fe(i.CULL_FACE),P!==F&&(P===nc?i.cullFace(i.BACK):P===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),F=P}function Rt(P){P!==D&&(V&&i.lineWidth(P),D=P)}function un(P,X,ee){P?(fe(i.POLYGON_OFFSET_FILL),(O!==X||H!==ee)&&(O=X,H=ee,o.getReversed()&&(X=-X,ee=-ee),i.polygonOffset(X,ee))):ze(i.POLYGON_OFFSET_FILL)}function vn(P){P?fe(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Mn(P){P===void 0&&(P=i.TEXTURE0+$-1),j!==P&&(i.activeTexture(P),j=P)}function U(P,X,ee){ee===void 0&&(j===null?ee=i.TEXTURE0+$-1:ee=j);let se=he[ee];se===void 0&&(se={type:void 0,texture:void 0},he[ee]=se),(se.type!==P||se.texture!==X)&&(j!==ee&&(i.activeTexture(ee),j=ee),i.bindTexture(P,X||Ie[P]),se.type=P,se.texture=X)}function bn(){let P=he[j];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ae(){try{i.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Q(){try{i.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function J(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function re(P,X){f[P]!==X&&(i.pixelStorei(P,X),f[P]=X)}function le(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function q(P){pe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function Y(P,X){let ee=c.get(X);ee===void 0&&(ee=new WeakMap,c.set(X,ee));let se=ee.get(P);se===void 0&&(se=i.getUniformBlockIndex(X,P.name),i.uniformBlockBinding(X,se,se),ee.set(P,se))}function oe(P,X,ee){let de=c.get(X).get(P);l[de]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ee),l[de]=ee)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,he={},h={},l={},d=new WeakMap,p=[],y=null,m=!1,g=null,S=null,T=null,E=null,w=null,b=null,x=null,_=new Ge(0,0,0),C=0,A=!1,L=null,F=null,D=null,O=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:ze,bindFramebuffer:ne,getBoundFramebuffer:ie,drawBuffers:_e,useProgram:Re,setBlending:et,setMaterial:ht,setFlipSided:it,setCullFace:cn,setLineWidth:Rt,setPolygonOffset:un,setScissorTest:vn,activeTexture:Mn,bindTexture:U,unbindTexture:bn,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:B,texImage3D:Q,pixelStorei:re,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:oe,texStorage2D:R,texStorage3D:v,texSubImage2D:ae,texSubImage3D:Ct,compressedTexSubImage2D:De,compressedTexSubImage3D:Ve,scissor:le,viewport:q,reset:Se}}function Kx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return m?new OffscreenCanvas(R,v):Cs("canvas")}function S(R,v,B){let Q=1,J=Ve(R);if((J.width>B||J.height>B)&&(Q=B/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let re=Math.floor(Q*J.width),le=Math.floor(Q*J.height);h===void 0&&(h=g(re,le));let q=v?g(re,le):h;return q.width=re,q.height=le,q.getContext("2d").drawImage(R,0,0,re,le),Fe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+re+"x"+le+")."),q}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function T(R){return R.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function E(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,v,B,Q,J,re=!1){if(R!==null){if(i[R]!==void 0)return i[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le;Q&&(le=e.get("EXT_texture_norm16"),le||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=v;if(v===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8),B===i.UNSIGNED_SHORT&&le&&(q=le.R16_EXT),B===i.SHORT&&le&&(q=le.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),v===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8),B===i.UNSIGNED_SHORT&&le&&(q=le.RG16_EXT),B===i.SHORT&&le&&(q=le.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&le&&(q=le.RGB16_EXT),B===i.SHORT&&le&&(q=le.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),v===i.RGBA){let Y=re?sr:je.getTransfer(J);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=Y===ot?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&le&&(q=le.RGBA16_EXT),B===i.SHORT&&le&&(q=le.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,v){let B;return R?v===null||v===Nn||v===ns?B=i.DEPTH24_STENCIL8:v===_n?B=i.DEPTH32F_STENCIL8:v===Os&&(B=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Nn||v===ns?B=i.DEPTH_COMPONENT24:v===_n?B=i.DEPTH_COMPONENT32F:v===Os&&(B=i.DEPTH_COMPONENT16),B}function _(R,v){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==yt&&R.minFilter!==Jt?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function C(R){let v=new WeakRef(R);n.get(R).__ref=v,p.add(v),y.register(R,v,v)}function A(R){let v=n.get(R).__ref;v!==void 0&&(p.delete(v),y.unregister(v))}function L(R){D(R.target)}function F(R){O(R.target)}function D(R){R.removeEventListener("dispose",L),A(R),$(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function O(R){R.removeEventListener("dispose",F),A(R),K(R)}function H(){for(let R of p){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):D(v))}p.clear(),f.clear()}function $(R){let v=n.get(R);if(v.__webglInit===void 0)return;let B=R.source,Q=d.get(B);if(Q){let J=Q[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(R),Object.keys(Q).length===0&&d.delete(B)}n.remove(R)}function V(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let B=R.source,Q=d.get(B);delete Q[v.__cacheKey],o.memory.textures--}function K(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&D(B),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let re=0;re<v.__webglFramebuffer[J].length;re++)i.deleteFramebuffer(v.__webglFramebuffer[J][re]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=R.textures;for(let J=0,re=Q.length;J<re;J++){let le=n.get(Q[J]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(Q[J])}n.remove(R)}let W=0;function j(){W=0}function he(){return W}function Me(R){W=R}function Xe(){let R=W;return R>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function Z(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function pe(R,v){let B=n.get(R);if(R.isVideoTexture&&Ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let Q=R.image;if(Q===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{et(B,R,v);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function be(R,v){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){et(B,R,v);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Ie(R,v){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){et(B,R,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function fe(R,v){let B=n.get(R);if(R.version>0&&B.__version!==R.version){ht(B,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let ze={[As]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},ne={[yt]:i.NEAREST,[la]:i.NEAREST_MIPMAP_NEAREST,[mc]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Lh]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},ie={[Fh]:i.NEVER,[Ec]:i.ALWAYS,[Oh]:i.LESS,[bc]:i.LEQUAL,[Bh]:i.EQUAL,[Sc]:i.GEQUAL,[kh]:i.GREATER,[zh]:i.NOTEQUAL};function _e(R,v){let B=v.magFilter,Q=v.minFilter;if(v.type===_n&&v.format!==Yn&&v.format!==ei&&e.has("OES_texture_float_linear")===!1&&((B!==yt||Q!==yt&&Q!==la)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=yt,Q=Q!==yt&&Q!==Jt&&v.mipmaps.length>0?la:yt),i.texParameteri(R,i.TEXTURE_WRAP_S,ze[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ze[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ze[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ne[B]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ne[Q]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===yt||v.minFilter!==mc&&v.minFilter!==ts||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Re(R,v){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",L),C(v));let Q=v.source,J=d.get(Q);J===void 0&&(J={},d.set(Q,J));let re=Z(v);if(re!==R.__cacheKey){J[re]===void 0&&(J[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[re].usedTimes++;let le=J[R.__cacheKey];le!==void 0&&(J[R.__cacheKey].usedTimes--,le.usedTimes===0&&V(v)),R.__cacheKey=re,R.__webglTexture=J[re].texture}return B}function ve(R,v,B){return Math.floor(Math.floor(R/B)/v)}function Qe(R,v,B,Q){let re=R.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,Q,v.data);else{re.sort((Se,P)=>Se.start-P.start);let le=0;for(let Se=1;Se<re.length;Se++){let P=re[le],X=re[Se],ee=P.start+P.count,se=ve(X.start,v.width,4),de=ve(P.start,v.width,4);X.start<=ee+1&&se===de&&ve(X.start+X.count-1,v.width,4)===se?P.count=Math.max(P.count,X.start+X.count-P.start):(++le,re[le]=X)}re.length=le+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Se=0,P=re.length;Se<P;Se++){let X=re[Se],ee=Math.floor(X.start/4),se=Math.ceil(X.count/4),de=ee%v.width,me=Math.floor(ee/v.width),Ne=se,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,de,me,Ne,te,B,Q,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function et(R,v,B){let Q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=i.TEXTURE_3D);let J=Re(R,v),re=v.source;t.bindTexture(Q,R.__webglTexture,i.TEXTURE0+B);let le=n.get(re);if(re.version!==le.__version||J===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=je.getPrimaries(je.workingColorSpace),qe=v.colorSpace===On?null:je.getPrimaries(v.colorSpace),Ae=v.colorSpace===On||te===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=S(v.image,!1,s.maxTextureSize);Y=De(v,Y);let oe=r.convert(v.format,v.colorSpace),Se=r.convert(v.type),P=b(v.internalFormat,oe,Se,v.normalized,v.colorSpace,v.isVideoTexture);_e(Q,v);let X,ee=v.mipmaps,se=v.isVideoTexture!==!0,de=le.__version===void 0||J===!0,me=re.dataReady,Ne=_(v,Y);if(v.isDepthTexture)P=x(v.format===ei,v.type),de&&(se?t.texStorage2D(i.TEXTURE_2D,1,P,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,P,Y.width,Y.height,0,oe,Se,null));else if(v.isDataTexture)if(ee.length>0){se&&de&&t.texStorage2D(i.TEXTURE_2D,Ne,P,ee[0].width,ee[0].height);for(let te=0,qe=ee.length;te<qe;te++)X=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,oe,Se,X.data):t.texImage2D(i.TEXTURE_2D,te,P,X.width,X.height,0,oe,Se,X.data);v.generateMipmaps=!1}else se?(de&&t.texStorage2D(i.TEXTURE_2D,Ne,P,Y.width,Y.height),me&&Qe(v,Y,oe,Se)):t.texImage2D(i.TEXTURE_2D,0,P,Y.width,Y.height,0,oe,Se,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){se&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,P,ee[0].width,ee[0].height,Y.depth);for(let te=0,qe=ee.length;te<qe;te++)if(X=ee[te],v.format!==Fn)if(oe!==null)if(se){if(me)if(v.layerUpdates.size>0){let Ae=Ic(X.width,X.height,v.format,v.type);for(let ge of v.layerUpdates){let Ye=X.data.subarray(ge*Ae/X.data.BYTES_PER_ELEMENT,(ge+1)*Ae/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,X.width,X.height,1,oe,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,oe,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,P,X.width,X.height,Y.depth,0,X.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,oe,Se,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,P,X.width,X.height,Y.depth,0,oe,Se,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{se&&de&&t.texStorage2D(i.TEXTURE_2D,Ne,P,ee[0].width,ee[0].height);for(let te=0,qe=ee.length;te<qe;te++)X=ee[te],v.format!==Fn?oe!==null?se?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(i.TEXTURE_2D,te,P,X.width,X.height,0,X.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,X.width,X.height,oe,Se,X.data):t.texImage2D(i.TEXTURE_2D,te,P,X.width,X.height,0,oe,Se,X.data)}else if(v.isDataArrayTexture)if(se){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,P,Y.width,Y.height,Y.depth),me)if(v.layerUpdates.size>0){let te=Ic(Y.width,Y.height,v.format,v.type);for(let qe of v.layerUpdates){let Ae=Y.data.subarray(qe*te/Y.data.BYTES_PER_ELEMENT,(qe+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,Y.width,Y.height,1,oe,Se,Ae)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,oe,Se,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Y.width,Y.height,Y.depth,0,oe,Se,Y.data);else if(v.isData3DTexture)se?(de&&t.texStorage3D(i.TEXTURE_3D,Ne,P,Y.width,Y.height,Y.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,oe,Se,Y.data)):t.texImage3D(i.TEXTURE_3D,0,P,Y.width,Y.height,Y.depth,0,oe,Se,Y.data);else if(v.isFramebufferTexture){if(de)if(se)t.texStorage2D(i.TEXTURE_2D,Ne,P,Y.width,Y.height);else{let te=Y.width,qe=Y.height;for(let Ae=0;Ae<Ne;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,P,te,qe,0,oe,Se,null),te>>=1,qe>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),f.add(v),te.onpaint=Ye=>{let Tt=Ye.changedElements;for(let An of f)Tt.includes(An.image)&&(An.needsUpdate=!0)},te.requestPaint();return}let qe;try{qe=te.getElementImageDefaultSize(Y)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;te.requestPaint();return}let Ae=Math.ceil(qe.width),ge=Math.ceil(qe.height);if(Ae===0||ge===0)return;(de||R.__width!==Ae||R.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ae,R.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Ae,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&de){let te=Ve(ee[0]);t.texStorage2D(i.TEXTURE_2D,Ne,P,te.width,te.height)}for(let te=0,qe=ee.length;te<qe;te++)X=ee[te],se?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,oe,Se,X):t.texImage2D(i.TEXTURE_2D,te,P,oe,Se,X);v.generateMipmaps=!1}else if(se){if(de){let te=Ve(Y);t.texStorage2D(i.TEXTURE_2D,Ne,P,te.width,te.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Se,Y)}else t.texImage2D(i.TEXTURE_2D,0,P,oe,Se,Y);T(v)&&v.mipmapsAutoUpdate===!0&&E(Q),le.__version=re.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ht(R,v,B){if(v.image.length!==6)return;let Q=Re(R,v),J=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let re=n.get(J);if(J.version!==re.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let le=je.getPrimaries(je.workingColorSpace),q=v.colorSpace===On?null:je.getPrimaries(v.colorSpace),Y=v.colorSpace===On||le===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let oe=v.isCompressedTexture||v.image[0].isCompressedTexture,Se=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ge=0;ge<6;ge++)!oe&&!Se?P[ge]=S(v.image[ge],!0,s.maxCubemapSize):P[ge]=Se?v.image[ge].image:v.image[ge],P[ge]=De(v,P[ge]);let X=P[0],ee=r.convert(v.format,v.colorSpace),se=r.convert(v.type),de=b(v.internalFormat,ee,se,v.normalized,v.colorSpace),me=v.isVideoTexture!==!0,Ne=re.__version===void 0||Q===!0,te=J.dataReady,qe=_(v,X);_e(i.TEXTURE_CUBE_MAP,v);let Ae;if(v.isDepthTexture){if(de=x(v.format===ei,v.type),Ne)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,X.width,X.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,X.width,X.height,0,ee,se,null)}else if(oe){me&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,de,X.width,X.height);for(let ge=0;ge<6;ge++){Ae=P[ge].mipmaps;for(let Ye=0;Ye<Ae.length;Ye++){let Tt=Ae[Ye];v.format!==Fn?ee!==null?me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,Tt.width,Tt.height,ee,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,de,Tt.width,Tt.height,0,Tt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,Tt.width,Tt.height,ee,se,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,de,Tt.width,Tt.height,0,ee,se,Tt.data)}}}else{if(Ae=v.mipmaps,me&&Ne){Ae.length>0&&qe++;let ge=Ve(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,P[ge].width,P[ge].height,ee,se,P[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,P[ge].width,P[ge].height,0,ee,se,P[ge].data);for(let Ye=0;Ye<Ae.length;Ye++){let An=Ae[Ye].image[ge].image;me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,An.width,An.height,ee,se,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,de,An.width,An.height,0,ee,se,An.data)}}else{me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee,se,P[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,ee,se,P[ge]);for(let Ye=0;Ye<Ae.length;Ye++){let Tt=Ae[Ye];me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,ee,se,Tt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,de,ee,se,Tt.image[ge])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),re.__version=J.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function it(R,v,B,Q,J,re){let le=r.convert(B.format,B.colorSpace),q=r.convert(B.type),Y=b(B.internalFormat,le,q,B.normalized,B.colorSpace),oe=n.get(v),Se=n.get(B);if(Se.__renderTarget=v,!oe.__hasExternalTextures){let P=Math.max(1,v.width>>re),X=Math.max(1,v.height>>re);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,re,Y,P,X,v.depth,0,le,q,null):t.texImage2D(J,re,Y,P,X,0,le,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,J,Se.__webglTexture,0,gt(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,J,Se.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(R,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let Q=v.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,re=x(v.stencilBuffer,J),le=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(v),re,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(v),re,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,re,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,R)}else{let Q=v.textures;for(let J=0;J<Q.length;J++){let re=Q[J],le=r.convert(re.format,re.colorSpace),q=r.convert(re.type),Y=b(re.internalFormat,le,q,re.normalized,re.colorSpace);ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(v),Y,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(R,v,B){let Q=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(v.depthTexture);J.__renderTarget=v;let re=Q?v.depthTexture.image[0]:v.depthTexture.image;(!J.__webglTexture||re.width!==v.width||re.height!==v.height)&&(re.width=v.width,re.height=v.height,v.depthTexture.needsUpdate=!0),Q?fe(v.depthTexture,0):pe(v.depthTexture,0);let le=J.__webglTexture,q=gt(v),Y=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,oe=v.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yn)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Y,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Y,le,0);else if(v.depthTexture.format===ei)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Y,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Y,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(R){let v=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=Q}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let Q=0;Q<6;Q++)Rt(v.__webglFramebuffer[Q],R,Q);else R.texture.mipmaps.length>0?Rt(v.__webglFramebuffer[0],R,0):Rt(v.__webglFramebuffer,R,0);else if(B){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=i.createRenderbuffer(),cn(v.__webglDepthbuffer[Q],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,re)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),cn(v.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(R,v,B){let Q=n.get(R);v!==void 0&&it(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&un(R)}function Mn(R){let v=R.texture,B=n.get(R),Q=n.get(v);R.addEventListener("dispose",F),C(R);let J=R.textures,re=R.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=v.version,o.memory.textures++),re){B.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){B.__webglFramebuffer[q]=[];for(let Y=0;Y<v.mipmaps.length;Y++)B.__webglFramebuffer[q][Y]=i.createFramebuffer()}else B.__webglFramebuffer[q]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)B.__webglFramebuffer[q]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(le)for(let q=0,Y=J.length;q<Y;q++){let oe=n.get(J[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];B.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[q]);let oe=r.convert(Y.format,Y.colorSpace),Se=r.convert(Y.type),P=b(Y.internalFormat,oe,Se,Y.normalized,Y.colorSpace,R.isXRRenderTarget===!0),X=gt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,B.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),cn(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),_e(i.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)it(B.__webglFramebuffer[q][Y],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else it(B.__webglFramebuffer[q],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(le){for(let q=0,Y=J.length;q<Y;q++){let oe=J[q],Se=n.get(oe),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Se.__webglTexture),_e(P,oe),it(B.__webglFramebuffer,R,oe,i.COLOR_ATTACHMENT0+q,P,0),T(oe)&&E(P)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,Q.__webglTexture),_e(q,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)it(B.__webglFramebuffer[Y],R,v,i.COLOR_ATTACHMENT0,q,Y);else it(B.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,q,0);T(v)?E(q):v.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&un(R)}function U(R){let v=R.textures;for(let B=0,Q=v.length;B<Q;B++){let J=v[B];if(T(J)&&J.mipmapsAutoUpdate===!0){let re=w(R),le=n.get(J).__webglTexture;t.bindTexture(re,le),E(re),t.unbindTexture()}}}let bn=[];function mt(R){if(R.samples>0){if(ae(R)===!1){let v=R.textures,B=R.width,Q=R.height,J=i.COLOR_BUFFER_BIT,re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(R),q=v.length>1;if(q)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let Se=n.get(v[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,J,i.NEAREST),l===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&bn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let Se=n.get(v[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function ae(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ct(R){let v=o.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function De(R,v){let B=R.colorSpace,Q=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==ir&&B!==On&&(je.getTransfer(B)===ot?(Q!==Fn||J!==sn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",B)),v}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=j,this.getTextureUnits=he,this.setTextureUnits=Me,this.setTexture2D=pe,this.setTexture2DArray=be,this.setTexture3D=Ie,this.setTextureCube=fe,this.rebindTextures=vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ae,this.dispose=H}function jx(i,e){function t(n,s=On){let r,o=je.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===xc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===Fn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===da)return i.RED;if(n===fa)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===Tr||n===Ar||n===Rr||n===Cr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===Ma||n===ba||n===Sa||n===Ea||n===Pr||n===wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===Ma)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sa)return r.COMPRESSED_R11_EAC;if(n===Ea)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pr)return r.COMPRESSED_RG11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===La)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===Ha||n===Va)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Wa||n===Ir||n===Xa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Qx,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new qc,g={},S=t.getContextAttributes(),T=null,E=null,w=[],b=[],x=new Be,_=null,C=null,A=new Ft;A.viewport=new at;let L=new Ft;L.viewport=new at;let F=[A,L],D=new ra,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pe=w[Z];return pe===void 0&&(pe=new Ls,w[Z]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Z){let pe=w[Z];return pe===void 0&&(pe=new Ls,w[Z]=pe),pe.getGripSpace()},this.getHand=function(Z){let pe=w[Z];return pe===void 0&&(pe=new Ls,w[Z]=pe),pe.getHandSpace()};function $(Z){let pe=b.indexOf(Z.inputSource);if(pe===-1)return;let be=w[pe];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||o),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<w.length;Z++){let pe=b[Z];pe!==null&&(b[Z]=null,w[Z].disconnect(pe))}O=null,H=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(T),d=null,h=null,f=null,s=null,E=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ie=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?ei:Yn,Ie=S.stencil?ns:Nn);let ze={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new pn(h.textureWidth,h.textureHeight,{format:Fn,type:sn,depthTexture:new di(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new pn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let pe=0;pe<Z.removed.length;pe++){let be=Z.removed[pe],Ie=b.indexOf(be);Ie>=0&&(b[Ie]=null,w[Ie].disconnect(be))}for(let pe=0;pe<Z.added.length;pe++){let be=Z.added[pe],Ie=b.indexOf(be);if(Ie===-1){for(let ze=0;ze<w.length;ze++)if(ze>=b.length){b.push(be),Ie=ze;break}else if(b[ze]===null){b[ze]=be,Ie=ze;break}if(Ie===-1)break}let fe=w[Ie];fe&&fe.connect(be)}}function W(Z,pe){pe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pe=Z.near,be=Z.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(be=m.depthFar)),D.near=L.near=A.near=pe,D.far=L.far=A.far=be,(O!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=Z.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Ie=Z.parent,fe=D.cameras;W(D,Ie);for(let ze=0;ze<fe.length;ze++)W(fe[ze],Ie);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,D,Ie)};function j(Z,pe,be){be===null?Z.matrix.copy(pe.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pe.projectionMatrix),Z.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ko*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let he=null;function Me(Z,pe){if(u=pe.getViewerPose(c||o),p=pe,u!==null){let be=u.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Ie=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let ie=0;ie<be.length;ie++){let _e=be[ie],Re=null;if(d!==null)Re=d.getViewport(_e);else{let Qe=f.getViewSubImage(h,_e);Re=Qe.viewport,ie===0&&(e.setRenderTargetTextures(E,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(E))}let ve=F[ie];ve===void 0&&(ve=new Ft,ve.layers.enable(ie),ve.viewport=new at,F[ie]=ve),ve.matrix.fromArray(_e.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(_e.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Re.x,Re.y,Re.width,Re.height),ie===0&&(D.matrix.copy(ve.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(ve)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let ie=f.getDepthInformation(be[0]);ie&&ie.isValid&&ie.texture&&m.init(ie,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let ie=0;ie<be.length;ie++){let _e=be[ie].camera;if(_e){let Re=g[_e];Re||(Re=new pr,g[_e]=Re);let ve=f.getCameraImage(_e);Re.sourceTexture=ve}}}}for(let be=0;be<w.length;be++){let Ie=b[be],fe=w[be];Ie!==null&&fe!==void 0&&fe.update(Ie,pe,c||o)}he&&he(Z,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Xe=new xd;Xe.setAnimationLoop(Me),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},t_=new rt,Ad=new He;Ad.set(-1,0,0,0,1,0,0,0,1);function n_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Rc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,T,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),T=S.envMap,E=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ad),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={};function o(S,T){let E=T.program;n.uniformBlockBinding(S,E,s[S.id])}function a(S,T){let E=s[S.id];E===void 0&&(p(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(S,w);let b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let T=i.createBuffer(),E=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],E=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=E.length;b<x;b++){let _=E[b];if(Array.isArray(_))for(let C=0,A=_.length;C<A;C++)u(_[C],b,C,w);else u(_,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,E,w){if(h(S,T,E,w)===!0){let b=S.__offset,x=S.value;if(Array.isArray(x)){let _=0;for(let C=0;C<x.length;C++){let A=x[C],L=y(A,!0);f(A,S.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function f(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function h(S,T,E,w){let b=S.value,x=T+"_"+E;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let _=w[x],C=!1;for(let A=0;A<b.length;A++)d(b[A],_,A)===!0&&(C=!0);return C}return d(b,w,x)}function d(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{let w=T[E];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function p(S){let T=S.uniforms,E=0,w=16;for(let x=0,_=T.length;x<_;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,L=C.length;A<L;A++){let F=C[A],D=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(T[x])||Array.isArray(F.value),H=E;for(let V=0,K=D.length;V<K;V++){let W=D[V],j=y(W,O),he=E%w,Me=he%j.boundary,Xe=he+Me;E+=Me,Xe!==0&&w-Xe<j.storage&&(E+=w-Xe),V===0&&(H=E),E+=j.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((E-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let b=E%w;return b>0&&(E+=w-b),S.__size=E,S.__cache={},this}function y(S,T){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(S){let T=S.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function r_(){return ti===null&&(ti=new Si(s_,16,16,Pi,Un),ti.name="DFG_LUT",ti.minFilter=Jt,ti.magFilter=Jt,ti.wrapS=Xn,ti.wrapT=Xn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var ja=class{constructor(e={}){let{canvas:t=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([ma,pa,fa]),g=new Set([sn,Nn,Os,ns,ua,ha]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,F=null,D=null,O=null,H=null;this._outputColorSpace=Wt;let $=0,V=0,K=null,W=-1,j=null,he=new at,Me=new at,Xe=null,Z=new Ge(0),pe=0,be=t.width,Ie=t.height,fe=1,ze=null,ne=null,ie=new at(0,0,be,Ie),_e=new at(0,0,be,Ie),Re=!1,ve=new Ei,Qe=new Wo,et=!1,ht=!1,it=new rt,cn=new I,Rt=new at,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function Mn(){return K===null?fe:1}let U=n;function bn(M,N){return t.getContext(M,N)}let mt,gt,ae,Ct,De,Ve,R,v,B,Q,J,re,le,q,Y,oe,Se,P,X,ee,se,de,me;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){let N="webgl2";if(U=bn(N,M),U===null)throw bn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(M){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue("WebGLRenderer: "+M.message),M}function Ne(){mt=new gg(U),mt.init(),se=new jx(U,mt),gt=new rg(U,mt,e,se),ae=new Jx(U,mt),gt.reversedDepthBuffer&&h&&ae.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),Ct=new yg(U),De=new Fx,Ve=new Kx(U,mt,ae,De,gt,se,Ct),R=new mg(A),v=new _p(U),de=new ig(U,v),B=new xg(U,v,Ct,de),Q=new Mg(U,B,v,de,Ct),P=new vg(U,gt,Ve),Y=new og(De),J=new Ux(A,R,mt,gt,de,Y),re=new n_(A,De),le=new Bx,q=new Wx(mt),Se=new ng(A,R,ae,Q,p,l),oe=new Zx(A,Q,gt),me=new i_(U,Ct,gt,ae),X=new sg(U,mt,Ct),ee=new _g(U,mt,Ct),Ct.programs=J.programs,A.capabilities=gt,A.extensions=mt,A.properties=De,A.renderLists=le,A.shadowMap=oe,A.state=ae,A.info=Ct}y!==sn&&(C=new Sg(y,t.width,t.height,a,s,r));let te=new Yc(A,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M===void 0||M===fe||(fe=M,this.setSize(be,Ie,!1))},this.getSize=function(M){return M.set(be,Ie)},this.setSize=function(M,N,G=!0){if(te.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=M,Ie=N,t.width=Math.floor(M*fe),t.height=Math.floor(N*fe),G===!0&&(t.style.width=M+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(be*fe,Ie*fe).floor()},this.setDrawingBufferSize=function(M,N,G){be=M,Ie=N,fe=G,t.width=Math.floor(M*G),t.height=Math.floor(N*G),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(y===sn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(he)},this.getViewport=function(M){return M.copy(ie)},this.setViewport=function(M,N,G,k){M.isVector4?ie.set(M.x,M.y,M.z,M.w):ie.set(M,N,G,k),ae.viewport(he.copy(ie).multiplyScalar(Mn()).round())},this.getScissor=function(M){return M.copy(_e)},this.setScissor=function(M,N,G,k){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,N,G,k),ae.scissor(Me.copy(_e).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(M){ae.setScissorTest(Re=M)},this.setOpaqueSort=function(M){ze=M},this.setTransparentSort=function(M){ne=M},this.getClearColor=function(M){return M.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,G=!0){let k=0;if(M){let z=!1;if(K!==null){let ce=K.texture.format;z=m.has(ce)}if(z){let ce=K.texture.type,Ee=g.has(ce),ue=Se.getClearColor(),ye=Se.getClearAlpha(),Le=ue.r,Oe=ue.g,Ke=ue.b;Ee?(S[0]=Le,S[1]=Oe,S[2]=Ke,S[3]=ye,U.clearBufferuiv(U.COLOR,0,S)):(T[0]=Le,T[1]=Oe,T[2]=Ke,T[3]=ye,U.clearBufferiv(U.COLOR,0,T))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),Se.dispose(),le.dispose(),q.dispose(),Ve.dispose(),De.dispose(),R.dispose(),Q.dispose(),B.dispose(),de.dispose(),me.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",Su),te.removeEventListener("sessionend",Eu),Oi.stop()};function qe(M){M.preventDefault(),Tc("WebGLRenderer: Context Lost."),L=!0}function Ae(){Tc("WebGLRenderer: Context Restored."),L=!1;let M=Ct.autoReset,N=oe.enabled,G=oe.autoUpdate,k=oe.needsUpdate,z=oe.type;Ne(),Ct.autoReset=M,oe.enabled=N,oe.autoUpdate=G,oe.needsUpdate=k,oe.type=z}function ge(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ye(M){let N=M.target;N.removeEventListener("dispose",Ye),Tt(N)}function Tt(M){An(M),De.remove(M)}function An(M){let N=De.get(M).programs;N!==void 0&&(N.forEach(function(G){J.releaseProgram(G)}),(M.isShaderMaterial||M.isNodeMaterial)&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,G,k,z,ce){N===null&&(N=un);let Ee=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=Tf(M,N,G,k,z);ae.setMaterial(k,Ee);let ye=G.index,Le=1;if(k.wireframe===!0){if(ye=B.getWireframeAttribute(G),ye===void 0)return;Le=2}let Oe=G.drawRange,Ke=G.attributes.position,Te=Oe.start*Le,Ze=(Oe.start+Oe.count)*Le;ce!==null&&(Te=Math.max(Te,ce.start*Le),Ze=Math.min(Ze,(ce.start+ce.count)*Le)),ye!==null?(Te=Math.max(Te,0),Ze=Math.min(Ze,ye.count)):Ke!=null&&(Te=Math.max(Te,0),Ze=Math.min(Ze,Ke.count));let Mt=Ze-Te;if(Mt<0||Mt===1/0)return;de.setup(z,k,ue,G,ye);let ut,ct=X;if(ye!==null&&(ut=v.get(ye),ct=ee,ct.setIndex(ut)),z.isMesh)k.wireframe===!0?(ae.setLineWidth(k.wireframeLinewidth*Mn()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(z.isLine){let zt=k.linewidth;zt===void 0&&(zt=1),ae.setLineWidth(zt*Mn()),z.isLineSegments?ct.setMode(U.LINES):z.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else z.isPoints?ct.setMode(U.POINTS):z.isSprite&&ct.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ct.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let zt=z._multiDrawStarts,we=z._multiDrawCounts,Zt=z._multiDrawCount,st=ye?v.get(ye).bytesPerElement:1,Bi=De.get(k).currentProgram.getUniforms();for(let Ht=0;Ht<Zt;Ht++)Bi.setValue(U,"_gl_DrawID",Ht),ct.render(zt[Ht]/st,we[Ht])}else if(z.isInstancedMesh)ct.renderInstances(Te,Mt,z.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,zt);ct.renderInstances(Te,Mt,we)}else ct.render(Te,Mt)};function bu(M,N,G,k){F!==null&&M.isNodeMaterial&&F.setObject(k,M),et===!0&&Y.setState(M,G,!1),M.transparent===!0&&M.side===xt&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,Zs(M,N,k),M.side=Ri,M.needsUpdate=!0,Zs(M,N,k),M.side=xt):Zs(M,N,k)}this.compile=function(M,N,G=null){G===null&&(G=M),F!==null&&F.renderStart(M,N,G),b=q.get(G),b.init(N),_.push(b),G.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),M!==G&&M.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,et=Y.init(this.clippingPlanes,ht),et===!0&&Y.setGlobalState(this.clippingPlanes,N),F!==null&&oe.render(b.state.shadowsArray,G,N);let k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ce=z.material;if(ce)if(Array.isArray(ce))for(let Ee=0;Ee<ce.length;Ee++){let ue=ce[Ee];bu(ue,G,N,z),k.add(ue)}else bu(ce,G,N,z),k.add(ce)}),b=_.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(M,N,G=null){let k=this.compile(M,N,G);return new Promise(z=>{function ce(){if(k.forEach(function(Ee){let ye=De.get(Ee).currentProgram;(ye===void 0||ye.isReady())&&k.delete(Ee)}),k.size===0){z(M);return}setTimeout(ce,10)}mt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let bl=null;function Ef(M){bl&&bl(M)}function Su(){Oi.stop()}function Eu(){Oi.start()}let Oi=new xd;Oi.setAnimationLoop(Ef),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(M){bl=M,te.setAnimationLoop(M),M===null?Oi.stop():Oi.start()},te.addEventListener("sessionstart",Su),te.addEventListener("sessionend",Eu),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(M,N);let G=te.enabled===!0&&te.isPresenting===!0,k=C!==null&&(K===null||G)&&C.begin(A,K);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(N),N=te.getCamera()),M.isScene===!0&&M.onBeforeRender(A,M,N,K),b=q.get(M,_.length),b.init(N),b.state.textureUnits=Ve.getTextureUnits(),_.push(b),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Qe.setFromArrayCamera(N):ve.setFromProjectionMatrix(it,En,N.reversedDepth),ht=this.localClippingEnabled,et=Y.init(this.clippingPlanes,ht),w=le.get(M,x.length),w.init(),x.push(w),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ee=A.xr.getDepthSensingMesh();Ee!==null&&Sl(Ee,N,-1/0,A.sortObjects)}Sl(M,N,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(ze,ne),vn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,vn&&Se.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),et===!0&&Y.beginShadows();let z=b.state.shadowsArray;if(oe.render(z,M,N),et===!0&&Y.endShadows(),(k&&C.hasRenderPass())===!1){let Ee=w.opaque,ue=w.transmissive;if(b.setupLights(),N.isArrayCamera){let ye=N.cameras;if(ue.length>0)for(let Le=0,Oe=ye.length;Le<Oe;Le++){let Ke=ye[Le];Tu(Ee,ue,M,Ke)}vn&&Se.render(M);for(let Le=0,Oe=ye.length;Le<Oe;Le++){let Ke=ye[Le];wu(w,M,Ke,Ke.viewport)}}else ue.length>0&&Tu(Ee,ue,M,N),vn&&Se.render(M),wu(w,M,N)}K!==null&&V===0&&(Ve.updateMultisampleRenderTarget(K),Ve.updateRenderTargetMipmap(K)),k&&C.end(A),M.isScene===!0&&M.onAfterRender(A,M,N),de.resetDefaultState(),W=-1,j=null,_.pop(),_.length>0?(b=_[_.length-1],Ve.setTextureUnits(b.state.textureUnits),et===!0&&Y.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function Sl(M,N,G,k){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ee=N.isArrayCamera?Qe:ve;if(!M.frustumCulled||M.intersectsFrustum(Ee)){k&&Rt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(it);let ue=Q.update(M),ye=M.material;ye.visible&&w.push(M,ue,ye,G,Rt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Ee=N.isArrayCamera?Qe:ve;if(!M.frustumCulled||M.intersectsFrustum(Ee)){let ue=Q.update(M),ye=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Rt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Rt.copy(ue.boundingSphere.center)),Rt.applyMatrix4(M.matrixWorld).applyMatrix4(it)),Array.isArray(ye)){let Le=ue.groups;for(let Oe=0,Ke=Le.length;Oe<Ke;Oe++){let Te=Le[Oe],Ze=ye[Te.materialIndex];Ze&&Ze.visible&&w.push(M,ue,Ze,G,Rt.z,Te,N)}}else ye.visible&&w.push(M,ue,ye,G,Rt.z,null,N)}}}let ce=M.children;for(let Ee=0,ue=ce.length;Ee<ue;Ee++)Sl(ce[Ee],N,G,k)}function wu(M,N,G,k){let{opaque:z,transmissive:ce,transparent:Ee}=M;b.setupLightsView(G),et===!0&&Y.setGlobalState(A.clippingPlanes,G),k&&ae.viewport(he.copy(k)),z.length>0&&jr(z,N,G),ce.length>0&&jr(ce,N,G),Ee.length>0&&jr(Ee,N,G),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Tu(M,N,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Te=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new pn(1,1,{generateMipmaps:!0,type:Te?Un:sn,minFilter:ts,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let ce=b.state.transmissionRenderTarget[k.id],Ee=k.viewport||he;ce.setSize(Ee.z*A.transmissionResolutionScale,Ee.w*A.transmissionResolutionScale);let ue=A.getRenderTarget(),ye=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(ce),A.getClearColor(Z),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),vn&&Se.render(G);let Oe=A.toneMapping;A.toneMapping=Qn;let Ke=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),et===!0&&Y.setGlobalState(A.clippingPlanes,k),jr(M,G,k),Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ze=0,Mt=N.length;Ze<Mt;Ze++){let ut=N[Ze],{object:ct,geometry:zt,material:we,group:Zt}=ut;if(we.side===xt&&ct.layers.test(k.layers)){let st=we.side;we.side=jt,we.needsUpdate=!0,Au(ct,G,k,zt,we,Zt),we.side=st,we.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(ce),Ve.updateRenderTargetMipmap(ce))}A.setRenderTarget(ue,ye,Le),A.setClearColor(Z,pe),Ke!==void 0&&(k.viewport=Ke),A.toneMapping=Oe}function jr(M,N,G){let k=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ce=M.length;z<ce;z++){let Ee=M[z],{object:ue,geometry:ye,group:Le}=Ee,Oe=Ee.material;Oe.allowOverride===!0&&k!==null&&(Oe=k),ue.layers.test(G.layers)&&Au(ue,N,G,ye,Oe,Le)}}function Au(M,N,G,k,z,ce){F!==null&&z.isNodeMaterial&&F.setObject(M,z),M.onBeforeRender(A,N,G,k,z,ce),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(A,N,G,k,M,ce),z.transparent===!0&&z.side===xt&&z.forceSinglePass===!1?(z.side=jt,z.needsUpdate=!0,A.renderBufferDirect(G,N,k,z,M,ce),z.side=Ri,z.needsUpdate=!0,A.renderBufferDirect(G,N,k,z,M,ce),z.side=xt):A.renderBufferDirect(G,N,k,z,M,ce),M.onAfterRender(A,N,G,k,z,ce)}function Ru(M){let N=0;for(let G of M)G.texture!==null&&N++;return N}function Zs(M,N,G){N.isScene!==!0&&(N=un);let k=De.get(M),z=b.state.lights,ce=b.state.shadowsArray,Ee=z.state.version,ue=J.getParameters(M,z.state,ce,N,G,b.state.lightProbeGridArray),ye=J.getProgramCacheKey(ue),Le=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=R.get(M.envMap||k.environment,Oe),k.envMapRotation=k.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Le===void 0&&(M.addEventListener("dispose",Ye),Le=new Map,k.programs=Le,k.programVariants=new Map);let Ke=Le.get(ye);if(Ke!==void 0){if(k.currentProgram===Ke&&k.lightsStateVersion===Ee)return Pu(M,ue),Ke}else ue.uniforms=J.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,G,ue),M.onBeforeCompile(ue,A),Ke=J.acquireProgram(ue,ye),Le.set(ye,Ke),k.uniforms=ue.uniforms;let Te=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=Y.uniform),Pu(M,ue),k.needsLights=Rf(M),k.lightsStateVersion=Ee,k.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.sunLights.value=z.state.sun,Te.sunLightShadows.value=z.state.sunShadow,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.sunShadowMatrix.value=z.state.sunShadowMatrix,Te.sunShadowCascade.value=z.state.sunShadowCascade,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=Ru(b.state.lightProbeGridArray),k.currentProgram=Ke,k.uniformsList=null,Ke}function wf(M,N,G,k,z){let ce=De.get(M),Ee=ce.currentProgram.id+","+k+","+z,ue=ce.programVariants.get(Ee);return ue===void 0?(ue=Zs(M,N,G),ce.programVariants.set(Ee,ue)):(ce.currentProgram=ue,ce.uniformsList=null,ce.outputColorSpace=k,ce.toneMapping=z),ue}function Cu(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Bs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Pu(M,N){let G=De.get(M);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Tf(M,N,G,k,z){N.isScene!==!0&&(N=un),Ve.resetTextureUnits();let ce=N.fog,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,ue=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:je.workingColorSpace,ye=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Le=R.get(k.envMap||Ee,ye),Oe=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ke=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Te=!!G.morphAttributes.position,Ze=!!G.morphAttributes.normal,Mt=!!G.morphAttributes.color,ut=Qn;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ut=A.toneMapping);let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,zt=ct!==void 0?ct.length:0,we=De.get(k),Zt=b.state.lights;if(et===!0&&(ht===!0||M!==j)){let dt=M===j&&k.id===W;Y.setState(k,M,dt)}let st=!1,Bi=!1;k.version===we.__version?we.needsLights&&we.lightsStateVersion!==Zt.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==Le||k.fog===!0&&we.fog!==ce||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Y.numPlanes||we.numIntersection!==Y.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==Ke||we.morphTargets!==Te||we.morphNormals!==Ze||we.morphColors!==Mt||we.morphTargetsCount!==zt||we.numLightProbeGrids!==Ru(b.state.lightProbeGridArray)?st=!0:(we.outputColorSpace!==ue||we.toneMapping!==ut)&&(Bi=!0):(st=!0,we.__version=k.version);let Ht=we.currentProgram;(st===!0||Bi===!0)&&(Ht=Bi===!0?wf(k,N,z,ue,ut):Zs(k,N,z),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Ht,we));let Qr=!1,xi=!1,ki=!1,tt=Ht.getUniforms(),Ut=we.uniforms;if(ae.useProgram(Ht.program)&&(Qr=!0,xi=!0,ki=!0),k.id!==W&&(W=k.id,xi=!0),Qr||j!==M){ae.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),tt.setValue(U,"projectionMatrix",M.projectionMatrix),tt.setValue(U,"viewMatrix",M.matrixWorldInverse);let Pt=tt.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,cn.setFromMatrixPosition(M.matrixWorld)),gt.logarithmicDepthBuffer&&tt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&tt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,xi=!0,ki=!0)}if(we.needsLights&&(Zt.state.sunShadowMap.length>0&&tt.setValue(U,"sunShadowMap",Zt.state.sunShadowMap,Ve),Zt.state.directionalShadowMap.length>0&&tt.setValue(U,"directionalShadowMap",Zt.state.directionalShadowMap,Ve),Zt.state.spotShadowMap.length>0&&tt.setValue(U,"spotShadowMap",Zt.state.spotShadowMap,Ve),Zt.state.pointShadowMap.length>0&&tt.setValue(U,"pointShadowMap",Zt.state.pointShadowMap,Ve)),z.isSkinnedMesh){tt.setOptional(U,z,"bindMatrix"),tt.setOptional(U,z,"bindMatrixInverse");let dt=z.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),tt.setValue(U,"boneTexture",dt.boneTexture,Ve))}z.isBatchedMesh&&(tt.setOptional(U,z,"batchingTexture"),tt.setValue(U,"batchingTexture",z._matricesTexture,Ve),tt.setOptional(U,z,"batchingIdTexture"),tt.setValue(U,"batchingIdTexture",z._indirectTexture,Ve),tt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&tt.setValue(U,"batchingColorTexture",z._colorsTexture,Ve));let Rn=G.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&P.update(z,G,Ht),(xi||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,tt.setValue(U,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Ut.envMapIntensity.value=N.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=r_()),xi){if(tt.setValue(U,"toneMappingExposure",A.toneMappingExposure),we.needsLights&&Af(Ut,ki),ce&&k.fog===!0&&re.refreshFogUniforms(Ut,ce),re.refreshMaterialUniforms(Ut,k,fe,Ie,b.state.transmissionRenderTarget[M.id]),we.needsLights&&we.numLightProbeGrids>0){let dt=E,Pt=0;for(let Vn of b.state.lightProbeGridArray)Vn.texture!==null&&(dt.textures[Pt]=Vn.texture,dt.min[Pt]=Vn.boundingBox.min,dt.max[Pt]=Vn.boundingBox.max,dt.resolution[Pt]=Vn.resolution,dt.intensity[Pt]=Vn.intensity,Pt++);for(let Vn in dt)dt[Vn].length=Pt;Ut.probesSH.value=dt.textures,Ut.probesMin.value=dt.min,Ut.probesMax.value=dt.max,Ut.probesResolution.value=dt.resolution,Ut.probesIntensity.value=dt.intensity}Bs.upload(U,Cu(we),Ut,Ve)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Bs.upload(U,Cu(we),Ut,Ve),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&tt.setValue(U,"center",z.center),tt.setValue(U,"modelViewMatrix",z.modelViewMatrix),tt.setValue(U,"normalMatrix",z.normalMatrix),tt.setValue(U,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let dt=k.uniformsGroups;for(let Pt=0,Vn=dt.length;Pt<Vn;Pt++){let Lu=dt[Pt];me.update(Lu,Ht),me.bind(Lu,Ht)}}return Ht}function Af(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Rf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(M,N,G){let k=De.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),De.get(M.texture).__webglTexture=N,De.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let G=De.get(M);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,G=0){K=M,$=N,V=G;let k=null,z=!1,ce=!1;if(M){let ue=De.get(M);if(ue.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),he.copy(M.viewport),Me.copy(M.scissor),Xe=M.scissorTest,ae.viewport(he),ae.scissor(Me),ae.setScissorTest(Xe),W=-1;return}else if(ue.__webglFramebuffer===void 0)Ve.setupRenderTarget(M);else if(ue.__hasExternalTextures)Ve.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Oe=M.depthTexture;if(ue.__boundDepthTexture!==Oe){if(Oe!==null&&De.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ce=!0);let Le=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?k=Le[N][G]:k=Le[N],z=!0):M.samples>0&&Ve.useMultisampledRTT(M)===!1?k=De.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?k=Le[G]:k=Le,he.copy(M.viewport),Me.copy(M.scissor),Xe=M.scissorTest}else he.copy(ie).multiplyScalar(fe).round(),Me.copy(_e).multiplyScalar(fe).round(),Xe=Re;if(G!==0&&(k=D),ae.bindFramebuffer(U.FRAMEBUFFER,k)&&ae.drawBuffers(M,k),ae.viewport(he),ae.scissor(Me),ae.setScissorTest(Xe),z){let ue=De.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,G)}else if(ce){let ue=N;for(let ye=0;ye<M.textures.length;ye++){let Le=De.get(M.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,Le.__webglTexture,G,ue)}}else if(M!==null&&G!==0){let ue=De.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,G)}W=-1};function Iu(M){let N=De.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=gt.textureFormatReadable(M.format),N.__typeReadable=gt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,G,k,z,ce,Ee,ue=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye){let Le=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,ye);try{let Oe=M.textures[ue],Ke=Oe.format,Te=Oe.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let Ze=Iu(Oe);if(Ze.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-k&&G>=0&&G<=M.height-z&&U.readPixels(N,G,k,z,se.convert(Ke),se.convert(Te),ce)}finally{ae.bindFramebuffer(U.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(M,N,G,k,z,ce,Ee,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye)if(N>=0&&N<=M.width-k&&G>=0&&G<=M.height-z){let Le=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,ye);let Oe=M.textures[ue],Ke=Oe.format,Te=Oe.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);let Ze=Iu(Oe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(N,G,k,z,se.convert(Ke),se.convert(Te),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(U.READ_FRAMEBUFFER,Le);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wh(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Mt),U.deleteSync(ut),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,G=0){let k=Math.pow(2,-G),z=Math.floor(M.image.width*k),ce=Math.floor(M.image.height*k),Ee=N!==null?N.x:0,ue=N!==null?N.y:0;Ve.setTexture2D(M,0),ae.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,Ee,ue,z,ce),ae.unbindTexture()},this.copyTextureToTexture=function(M,N,G=null,k=null,z=0,ce=0){let Ee,ue,ye,Le,Oe,Ke,Te,Ze,Mt,ut=M.isCompressedTexture?M.mipmaps[ce]:M.image;if(G!==null)Ee=G.max.x-G.min.x,ue=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,Le=G.min.x,Oe=G.min.y,Ke=G.isBox3?G.min.z:0;else{let tt=Math.pow(2,-z);Ee=Math.floor(M.width*tt),ue=Math.floor(M.height*tt),M.isDataArrayTexture?ye=ut.depth:M.isData3DTexture?ye=Math.floor(ut.depth*tt):ye=1,Le=0,Oe=0,Ke=0}k!==null?(Te=k.x,Ze=k.y,Mt=k.z):(Te=0,Ze=0,Mt=0);let ct=se.convert(N.format),zt=se.convert(N.type),we;N.isData3DTexture?(Ve.setTexture3D(N,0),we=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),we=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),we=U.TEXTURE_2D),ae.activeTexture(U.TEXTURE0),ae.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ae.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ae.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Zt=ae.getParameter(U.UNPACK_ROW_LENGTH),st=ae.getParameter(U.UNPACK_IMAGE_HEIGHT),Bi=ae.getParameter(U.UNPACK_SKIP_PIXELS),Ht=ae.getParameter(U.UNPACK_SKIP_ROWS),Qr=ae.getParameter(U.UNPACK_SKIP_IMAGES);ae.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),ae.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let xi=M.isDataArrayTexture||M.isData3DTexture,ki=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let tt=De.get(M),Ut=De.get(N),Rn=De.get(tt.__renderTarget),dt=De.get(Ut.__renderTarget);ae.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Pt=0;Pt<ye;Pt++)xi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(M).__webglTexture,z,Ke+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(N).__webglTexture,ce,Mt+Pt)),U.blitFramebuffer(Le,Oe,Le+Ee,Oe+ue,Te,Ze,Te+Ee,Ze+ue,U.DEPTH_BUFFER_BIT,U.NEAREST);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||De.has(M)){let tt=De.get(M),Ut=De.get(N);ae.bindFramebuffer(U.READ_FRAMEBUFFER,O),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Rn=0;Rn<ye;Rn++)xi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.__webglTexture,z,Ke+Rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tt.__webglTexture,z),ki?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,ce,Mt+Rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,ce),z!==0?U.blitFramebuffer(Le,Oe,Le+Ee,Oe+ue,Te,Ze,Te+Ee,Ze+ue,U.COLOR_BUFFER_BIT,U.NEAREST):ki?U.copyTexSubImage3D(we,ce,Te,Ze,Mt+Rn,Le,Oe,Ee,ue):U.copyTexSubImage2D(we,ce,Te,Ze,Le,Oe,Ee,ue);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ki?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(we,ce,Te,Ze,Mt,Ee,ue,ye,ct,zt,ut.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(we,ce,Te,Ze,Mt,ut.width,ut.height,ye,ct,ut.data):U.texSubImage3D(we,ce,Te,Ze,Mt,Ee,ue,ye,ct,zt,ut):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ce,Te,Ze,Ee,ue,ct,zt,ut.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ce,Te,Ze,ut.width,ut.height,ct,ut.data):U.texSubImage2D(U.TEXTURE_2D,ce,Te,Ze,Ee,ue,ct,zt,ut);ae.pixelStorei(U.UNPACK_ROW_LENGTH,Zt),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,Bi),ae.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,Qr),ce===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(we),ae.unbindTexture()},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&Ve.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ve.setTextureCube(M,0):M.isData3DTexture?Ve.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ve.setTexture2DArray(M,0):Ve.setTexture2D(M,0),ae.unbindTexture()},this.resetState=function(){$=0,V=0,K=null,ae.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Rd={format:"dice_of_history.map.v1",id:"palbang_v2",name:"팔방 윷판",shape:"octagon",sides:8,side_len:4,spoke_len:3,start:0,goal:0,center:48,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:0,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:.3535,y:.8536,type:"event",name:"살수",ring:"outer",next:[3],shortcut:null,type_ko:"역사 이벤트",event_id:"1-1"},{id:3,x:.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:.7071,y:.7071,type:"fortress",name:"주작 동남성",ring:"outer",next:[5],shortcut:34,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:5,x:.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:.8536,y:.3535,type:"treasure",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"보물상자"},{id:7,x:.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:0,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:36,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"카드"},{id:11,x:.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:.7071,y:-.7071,type:"fortress",name:"청룡 동북성",ring:"outer",next:[13],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.3535,y:-.8536,type:"event",name:"귀주",ring:"outer",next:[15],shortcut:null,type_ko:"역사 이벤트",event_id:"1-4"},{id:15,x:.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:0,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:40,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-.1768,y:-.9268,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-.3535,y:-.8536,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-.5303,y:-.7803,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-.7071,y:-.7071,type:"fortress",name:"현무 서북성",ring:"outer",next:[21],shortcut:42,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:21,x:-.7803,y:-.5303,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-.8536,y:-.3535,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-.9268,y:-.1768,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:0,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:44,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.9268,y:.1768,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.8536,y:.3535,type:"event",name:"처인성",ring:"outer",next:[27],shortcut:null,type_ko:"역사 이벤트",event_id:"1-5",defense_bonus:1},{id:27,x:-.7803,y:.5303,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-.7071,y:.7071,type:"fortress",name:"백호 서남성",ring:"outer",next:[29],shortcut:46,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-.5303,y:.7803,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-.3535,y:.8536,type:"treasure",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"보물상자"},{id:31,x:-.1768,y:.9268,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:0,y:.6667,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:0,y:.3333,type:"normal",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"일반"},{id:34,x:.4714,y:.4714,type:"normal",name:"",ring:"spoke1",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:.2357,y:.2357,type:"normal",name:"",ring:"spoke1",next:[48],shortcut:null,type_ko:"일반"},{id:36,x:.6667,y:0,type:"normal",name:"",ring:"spoke2",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.3333,y:0,type:"normal",name:"",ring:"spoke2",next:[48],shortcut:null,type_ko:"일반"},{id:38,x:.4714,y:-.4714,type:"normal",name:"",ring:"spoke3",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:.2357,y:-.2357,type:"normal",name:"",ring:"spoke3",next:[48],shortcut:null,type_ko:"일반"},{id:40,x:0,y:-.6667,type:"normal",name:"",ring:"spoke4",next:[41],shortcut:null,type_ko:"일반"},{id:41,x:0,y:-.3333,type:"normal",name:"",ring:"spoke4",next:[48],shortcut:null,type_ko:"일반"},{id:42,x:-.4714,y:-.4714,type:"normal",name:"",ring:"spoke5",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.2357,y:-.2357,type:"normal",name:"",ring:"spoke5",next:[48],shortcut:null,type_ko:"일반"},{id:44,x:-.6667,y:0,type:"normal",name:"",ring:"spoke6",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.3333,y:0,type:"normal",name:"",ring:"spoke6",next:[48],shortcut:null,type_ko:"일반"},{id:46,x:-.4714,y:.4714,type:"normal",name:"",ring:"spoke7",next:[47],shortcut:null,type_ko:"일반"},{id:47,x:-.2357,y:.2357,type:"normal",name:"",ring:"spoke7",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[33],shortcut:null,type_ko:"중앙 결전"}],map_version:2};var Cd={format:"dice_of_history.map.v1",id:"basic_v2",name:"기본 윷판",shape:"square",sides:4,side_len:8,spoke_len:4,start:0,goal:0,center:44,round_cap:8,warp:null,types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.75,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.25,type:"treasure",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"보물상자"},{id:4,x:1,y:0,type:"normal",name:"",ring:"outer",next:[5],shortcut:45,type_ko:"일반"},{id:5,x:1,y:-.25,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:-.5,type:"card",name:"",ring:"outer",next:[7],shortcut:null,type_ko:"카드"},{id:7,x:1,y:-.75,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[9],shortcut:35,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:9,x:.75,y:-1,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:.25,y:-1,type:"event",name:"황산벌",ring:"outer",next:[12],shortcut:null,type_ko:"역사 이벤트",event_id:"1-3"},{id:12,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[13],shortcut:47,type_ko:"일반"},{id:13,x:-.25,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:-.5,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:-.75,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[17],shortcut:38,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:17,x:-1,y:-.75,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:-1,y:-.5,type:"treasure",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"보물상자"},{id:19,x:-1,y:-.25,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[21],shortcut:49,type_ko:"일반"},{id:21,x:-1,y:.25,type:"normal",name:"",ring:"outer",next:[22],shortcut:null,type_ko:"일반"},{id:22,x:-1,y:.5,type:"card",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"카드"},{id:23,x:-1,y:.75,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[25],shortcut:41,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-.75,y:1,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-.5,y:1,type:"treasure",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"보물상자"},{id:27,x:-.25,y:1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:0,y:1,type:"normal",name:"",ring:"outer",next:[29],shortcut:51,type_ko:"일반"},{id:29,x:.25,y:1,type:"event",name:"명량",ring:"outer",next:[30],shortcut:null,type_ko:"역사 이벤트",event_id:"1-9"},{id:30,x:.5,y:1,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:.75,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:32,x:.75,y:.75,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:33,x:.5,y:.5,type:"treasure",name:"",ring:"spoke0",next:[32],shortcut:null,type_ko:"보물상자"},{id:34,x:.25,y:.25,type:"normal",name:"",ring:"spoke0",next:[33],shortcut:null,type_ko:"일반"},{id:35,x:.75,y:-.75,type:"normal",name:"",ring:"spoke1",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:.5,y:-.5,type:"normal",name:"",ring:"spoke1",next:[37],shortcut:null,type_ko:"일반"},{id:37,x:.25,y:-.25,type:"normal",name:"",ring:"spoke1",next:[44],shortcut:null,type_ko:"일반"},{id:38,x:-.75,y:-.75,type:"normal",name:"",ring:"spoke2",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:-.5,type:"card",name:"",ring:"spoke2",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-.25,y:-.25,type:"normal",name:"",ring:"spoke2",next:[44],shortcut:null,type_ko:"일반"},{id:41,x:-.75,y:.75,type:"normal",name:"",ring:"spoke3",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-.5,y:.5,type:"normal",name:"",ring:"spoke3",next:[43],shortcut:null,type_ko:"일반"},{id:43,x:-.25,y:.25,type:"normal",name:"",ring:"spoke3",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[34],shortcut:null,type_ko:"중앙 결전"},{id:45,x:.6667,y:0,type:"normal",name:"",ring:"spoke0.5",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:.3333,y:0,type:"normal",name:"",ring:"spoke0.5",next:[44],shortcut:null,type_ko:"일반"},{id:47,x:0,y:-.6667,type:"normal",name:"",ring:"spoke1.5",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:0,y:-.3333,type:"normal",name:"",ring:"spoke1.5",next:[44],shortcut:null,type_ko:"일반"},{id:49,x:-.6667,y:0,type:"normal",name:"",ring:"spoke2.5",next:[50],shortcut:null,type_ko:"일반"},{id:50,x:-.3333,y:0,type:"normal",name:"",ring:"spoke2.5",next:[44],shortcut:null,type_ko:"일반"},{id:51,x:0,y:.6667,type:"normal",name:"",ring:"spoke3.5",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:0,y:.3333,type:"normal",name:"",ring:"spoke3.5",next:[44],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:3};var Pd={format:"dice_of_history.map.v1",id:"warpgate_v2",name:"워프게이트 윷판",shape:"square",sides:4,side_len:12,spoke_len:6,start:0,goal:0,center:68,round_cap:9,warp:{gates:[4,8,16,21,28,32,40,46,55,65],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8333,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.6667,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.3333,type:"warp",name:"봉수대 1",ring:"outer",next:[5],shortcut:null,type_ko:"워프 문"},{id:5,x:1,y:.1667,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:0,type:"normal",name:"",ring:"outer",next:[7],shortcut:69,type_ko:"일반"},{id:7,x:1,y:-.1667,type:"normal",name:"",ring:"outer",next:[8],shortcut:null,type_ko:"일반"},{id:8,x:1,y:-.3333,type:"warp",name:"봉수대 7",ring:"outer",next:[9],shortcut:null,type_ko:"워프 문"},{id:9,x:1,y:-.5,type:"treasure",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"보물상자"},{id:10,x:1,y:-.6667,type:"normal",name:"",ring:"outer",next:[11],shortcut:null,type_ko:"일반"},{id:11,x:1,y:-.8333,type:"normal",name:"",ring:"outer",next:[12],shortcut:null,type_ko:"일반"},{id:12,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[13],shortcut:53,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:13,x:.8333,y:-1,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:.6667,y:-1,type:"normal",name:"",ring:"outer",next:[15],shortcut:null,type_ko:"일반"},{id:15,x:.5,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.3333,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[17],shortcut:null,type_ko:"워프 문"},{id:17,x:.1667,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[19],shortcut:72,type_ko:"일반"},{id:19,x:-.1667,y:-1,type:"event",name:"청해진",ring:"outer",next:[20],shortcut:null,type_ko:"역사 이벤트",event_id:"1-10"},{id:20,x:-.3333,y:-1,type:"card",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"카드"},{id:21,x:-.5,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[22],shortcut:null,type_ko:"워프 문"},{id:22,x:-.6667,y:-1,type:"normal",name:"",ring:"outer",next:[23],shortcut:null,type_ko:"일반"},{id:23,x:-.8333,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[25],shortcut:58,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:25,x:-1,y:-.8333,type:"normal",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"일반"},{id:26,x:-1,y:-.6667,type:"normal",name:"",ring:"outer",next:[27],shortcut:null,type_ko:"일반"},{id:27,x:-1,y:-.5,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-.3333,type:"warp",name:"봉수대 3",ring:"outer",next:[29],shortcut:null,type_ko:"워프 문"},{id:29,x:-1,y:-.1667,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[31],shortcut:75,type_ko:"일반"},{id:31,x:-1,y:.1667,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:.3333,type:"warp",name:"봉수대 9",ring:"outer",next:[33],shortcut:null,type_ko:"워프 문"},{id:33,x:-1,y:.5,type:"treasure",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"보물상자"},{id:34,x:-1,y:.6667,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:.8333,type:"normal",name:"",ring:"outer",next:[36],shortcut:null,type_ko:"일반"},{id:36,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[37],shortcut:63,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:37,x:-.8333,y:1,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-.6667,y:1,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-.5,y:1,type:"normal",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"일반"},{id:40,x:-.3333,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-.1667,y:1,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:0,y:1,type:"normal",name:"",ring:"outer",next:[43],shortcut:78,type_ko:"일반"},{id:43,x:.1667,y:1,type:"event",name:"한산도",ring:"outer",next:[44],shortcut:null,type_ko:"역사 이벤트",event_id:"1-8"},{id:44,x:.3333,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:.5,y:1,type:"card",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"카드"},{id:46,x:.6667,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[47],shortcut:null,type_ko:"워프 문"},{id:47,x:.8333,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:48,x:.8333,y:.8333,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:49,x:.6667,y:.6667,type:"normal",name:"",ring:"spoke0",next:[48],shortcut:null,type_ko:"일반"},{id:50,x:.5,y:.5,type:"normal",name:"",ring:"spoke0",next:[49],shortcut:null,type_ko:"일반"},{id:51,x:.3333,y:.3333,type:"normal",name:"",ring:"spoke0",next:[50],shortcut:null,type_ko:"일반"},{id:52,x:.1667,y:.1667,type:"normal",name:"",ring:"spoke0",next:[51],shortcut:null,type_ko:"일반"},{id:53,x:.8333,y:-.8333,type:"normal",name:"",ring:"spoke1",next:[54],shortcut:null,type_ko:"일반"},{id:54,x:.6667,y:-.6667,type:"normal",name:"",ring:"spoke1",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.5,y:-.5,type:"warp",name:"봉수대 5",ring:"spoke1",next:[56],shortcut:null,type_ko:"워프 문"},{id:56,x:.3333,y:-.3333,type:"normal",name:"",ring:"spoke1",next:[57],shortcut:null,type_ko:"일반"},{id:57,x:.1667,y:-.1667,type:"normal",name:"",ring:"spoke1",next:[68],shortcut:null,type_ko:"일반"},{id:58,x:-.8333,y:-.8333,type:"normal",name:"",ring:"spoke2",next:[59],shortcut:null,type_ko:"일반"},{id:59,x:-.6667,y:-.6667,type:"normal",name:"",ring:"spoke2",next:[60],shortcut:null,type_ko:"일반"},{id:60,x:-.5,y:-.5,type:"treasure",name:"",ring:"spoke2",next:[61],shortcut:null,type_ko:"보물상자"},{id:61,x:-.3333,y:-.3333,type:"normal",name:"",ring:"spoke2",next:[62],shortcut:null,type_ko:"일반"},{id:62,x:-.1667,y:-.1667,type:"normal",name:"",ring:"spoke2",next:[68],shortcut:null,type_ko:"일반"},{id:63,x:-.8333,y:.8333,type:"normal",name:"",ring:"spoke3",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:-.6667,y:.6667,type:"normal",name:"",ring:"spoke3",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:-.5,y:.5,type:"warp",name:"봉수대 6",ring:"spoke3",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:-.3333,y:.3333,type:"normal",name:"",ring:"spoke3",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:-.1667,y:.1667,type:"normal",name:"",ring:"spoke3",next:[68],shortcut:null,type_ko:"일반"},{id:68,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[52],shortcut:null,type_ko:"중앙 결전"},{id:69,x:.75,y:0,type:"normal",name:"",ring:"spoke0.5",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:.5,y:0,type:"normal",name:"",ring:"spoke0.5",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:.25,y:0,type:"normal",name:"",ring:"spoke0.5",next:[68],shortcut:null,type_ko:"일반"},{id:72,x:0,y:-.75,type:"normal",name:"",ring:"spoke1.5",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:0,y:-.5,type:"normal",name:"",ring:"spoke1.5",next:[74],shortcut:null,type_ko:"일반"},{id:74,x:0,y:-.25,type:"normal",name:"",ring:"spoke1.5",next:[68],shortcut:null,type_ko:"일반"},{id:75,x:-.75,y:0,type:"normal",name:"",ring:"spoke2.5",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5,y:0,type:"normal",name:"",ring:"spoke2.5",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.25,y:0,type:"normal",name:"",ring:"spoke2.5",next:[68],shortcut:null,type_ko:"일반"},{id:78,x:0,y:.75,type:"normal",name:"",ring:"spoke3.5",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:0,y:.5,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:.25,type:"normal",name:"",ring:"spoke3.5",next:[68],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:4};var Id={format:"dice_of_history.map.v1",id:"daejangjeong_v2",name:"대장정 윷판",shape:"square",sides:4,side_len:14,spoke_len:7,start:0,goal:0,center:80,round_cap:9,warp:{gates:[6,11,22,26,36,40,48,53,65,77],mode:"random_other",rule:"이동으로 딱 멈추면 자기 문을 뺀 나머지 문 중 하나로 무작위 순간이동. 도착 칸에 상대가 있으면 전투(v2)"},types:{start_goal:{ko:"시작·결승",remake_name:"장승",color:"#f0f0f0",effect:""},normal:{ko:"일반",remake_name:"",color:"#5f5f69",effect:""},fortress:{ko:"성(요새) 수비+2",remake_name:"사신 진영의 성",color:"#c8463c",effect:""},center:{ko:"중앙 결전",remake_name:"결전 칸",color:"#fac828",effect:""},warp:{ko:"워프 문",remake_name:"봉수대",color:"#46c8e6",effect:""},event:{ko:"역사 이벤트",remake_name:"",color:"#be6ee6",effect:""},treasure:{ko:"보물상자",remake_name:"엽전",color:"#e69628",effect:""},card:{ko:"카드",remake_name:"",color:"#5ac86e",effect:""}},cells:[{id:0,x:1,y:1,type:"start_goal",name:"장승",ring:"outer",next:[1],shortcut:null,type_ko:"시작·결승"},{id:1,x:1,y:.8571,type:"normal",name:"",ring:"outer",next:[2],shortcut:null,type_ko:"일반"},{id:2,x:1,y:.7143,type:"normal",name:"",ring:"outer",next:[3],shortcut:null,type_ko:"일반"},{id:3,x:1,y:.5714,type:"normal",name:"",ring:"outer",next:[4],shortcut:null,type_ko:"일반"},{id:4,x:1,y:.4286,type:"treasure",name:"",ring:"outer",next:[5],shortcut:null,type_ko:"보물상자"},{id:5,x:1,y:.2857,type:"normal",name:"",ring:"outer",next:[6],shortcut:null,type_ko:"일반"},{id:6,x:1,y:.1429,type:"warp",name:"봉수대 1",ring:"outer",next:[7],shortcut:null,type_ko:"워프 문"},{id:7,x:1,y:0,type:"normal",name:"",ring:"outer",next:[8],shortcut:81,type_ko:"일반"},{id:8,x:1,y:-.1429,type:"normal",name:"",ring:"outer",next:[9],shortcut:null,type_ko:"일반"},{id:9,x:1,y:-.2857,type:"normal",name:"",ring:"outer",next:[10],shortcut:null,type_ko:"일반"},{id:10,x:1,y:-.4286,type:"event",name:"안시성",ring:"outer",next:[11],shortcut:null,type_ko:"역사 이벤트",event_id:"1-2",defense_bonus:2},{id:11,x:1,y:-.5714,type:"warp",name:"봉수대 7",ring:"outer",next:[12],shortcut:null,type_ko:"워프 문"},{id:12,x:1,y:-.7143,type:"normal",name:"",ring:"outer",next:[13],shortcut:null,type_ko:"일반"},{id:13,x:1,y:-.8571,type:"normal",name:"",ring:"outer",next:[14],shortcut:null,type_ko:"일반"},{id:14,x:1,y:-1,type:"fortress",name:"청룡 동성",ring:"outer",next:[15],shortcut:62,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:15,x:.8571,y:-1,type:"normal",name:"",ring:"outer",next:[16],shortcut:null,type_ko:"일반"},{id:16,x:.7143,y:-1,type:"normal",name:"",ring:"outer",next:[17],shortcut:null,type_ko:"일반"},{id:17,x:.5714,y:-1,type:"normal",name:"",ring:"outer",next:[18],shortcut:null,type_ko:"일반"},{id:18,x:.4286,y:-1,type:"card",name:"",ring:"outer",next:[19],shortcut:null,type_ko:"카드"},{id:19,x:.2857,y:-1,type:"normal",name:"",ring:"outer",next:[20],shortcut:null,type_ko:"일반"},{id:20,x:.1429,y:-1,type:"normal",name:"",ring:"outer",next:[21],shortcut:null,type_ko:"일반"},{id:21,x:0,y:-1,type:"normal",name:"",ring:"outer",next:[22],shortcut:85,type_ko:"일반"},{id:22,x:-.1429,y:-1,type:"warp",name:"봉수대 2",ring:"outer",next:[23],shortcut:null,type_ko:"워프 문"},{id:23,x:-.2857,y:-1,type:"normal",name:"",ring:"outer",next:[24],shortcut:null,type_ko:"일반"},{id:24,x:-.4286,y:-1,type:"normal",name:"",ring:"outer",next:[25],shortcut:null,type_ko:"일반"},{id:25,x:-.5714,y:-1,type:"treasure",name:"",ring:"outer",next:[26],shortcut:null,type_ko:"보물상자"},{id:26,x:-.7143,y:-1,type:"warp",name:"봉수대 8",ring:"outer",next:[27],shortcut:null,type_ko:"워프 문"},{id:27,x:-.8571,y:-1,type:"normal",name:"",ring:"outer",next:[28],shortcut:null,type_ko:"일반"},{id:28,x:-1,y:-1,type:"fortress",name:"현무 북성",ring:"outer",next:[29],shortcut:68,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:29,x:-1,y:-.8571,type:"normal",name:"",ring:"outer",next:[30],shortcut:null,type_ko:"일반"},{id:30,x:-1,y:-.7143,type:"normal",name:"",ring:"outer",next:[31],shortcut:null,type_ko:"일반"},{id:31,x:-1,y:-.5714,type:"normal",name:"",ring:"outer",next:[32],shortcut:null,type_ko:"일반"},{id:32,x:-1,y:-.4286,type:"event",name:"진주성",ring:"outer",next:[33],shortcut:null,type_ko:"역사 이벤트",event_id:"1-7",defense_bonus:2},{id:33,x:-1,y:-.2857,type:"normal",name:"",ring:"outer",next:[34],shortcut:null,type_ko:"일반"},{id:34,x:-1,y:-.1429,type:"normal",name:"",ring:"outer",next:[35],shortcut:null,type_ko:"일반"},{id:35,x:-1,y:0,type:"normal",name:"",ring:"outer",next:[36],shortcut:89,type_ko:"일반"},{id:36,x:-1,y:.1429,type:"warp",name:"봉수대 3",ring:"outer",next:[37],shortcut:null,type_ko:"워프 문"},{id:37,x:-1,y:.2857,type:"normal",name:"",ring:"outer",next:[38],shortcut:null,type_ko:"일반"},{id:38,x:-1,y:.4286,type:"normal",name:"",ring:"outer",next:[39],shortcut:null,type_ko:"일반"},{id:39,x:-1,y:.5714,type:"card",name:"",ring:"outer",next:[40],shortcut:null,type_ko:"카드"},{id:40,x:-1,y:.7143,type:"warp",name:"봉수대 9",ring:"outer",next:[41],shortcut:null,type_ko:"워프 문"},{id:41,x:-1,y:.8571,type:"normal",name:"",ring:"outer",next:[42],shortcut:null,type_ko:"일반"},{id:42,x:-1,y:1,type:"fortress",name:"백호 서성",ring:"outer",next:[43],shortcut:74,type_ko:"성(요새) 수비+2",defense_bonus:2},{id:43,x:-.8571,y:1,type:"normal",name:"",ring:"outer",next:[44],shortcut:null,type_ko:"일반"},{id:44,x:-.7143,y:1,type:"normal",name:"",ring:"outer",next:[45],shortcut:null,type_ko:"일반"},{id:45,x:-.5714,y:1,type:"normal",name:"",ring:"outer",next:[46],shortcut:null,type_ko:"일반"},{id:46,x:-.4286,y:1,type:"treasure",name:"",ring:"outer",next:[47],shortcut:null,type_ko:"보물상자"},{id:47,x:-.2857,y:1,type:"normal",name:"",ring:"outer",next:[48],shortcut:null,type_ko:"일반"},{id:48,x:-.1429,y:1,type:"warp",name:"봉수대 4",ring:"outer",next:[49],shortcut:null,type_ko:"워프 문"},{id:49,x:0,y:1,type:"normal",name:"",ring:"outer",next:[50],shortcut:93,type_ko:"일반"},{id:50,x:.1429,y:1,type:"normal",name:"",ring:"outer",next:[51],shortcut:null,type_ko:"일반"},{id:51,x:.2857,y:1,type:"normal",name:"",ring:"outer",next:[52],shortcut:null,type_ko:"일반"},{id:52,x:.4286,y:1,type:"event",name:"행주산성",ring:"outer",next:[53],shortcut:null,type_ko:"역사 이벤트",event_id:"1-6",defense_bonus:2},{id:53,x:.5714,y:1,type:"warp",name:"봉수대 10",ring:"outer",next:[54],shortcut:null,type_ko:"워프 문"},{id:54,x:.7143,y:1,type:"normal",name:"",ring:"outer",next:[55],shortcut:null,type_ko:"일반"},{id:55,x:.8571,y:1,type:"normal",name:"",ring:"outer",next:[0],shortcut:null,type_ko:"일반"},{id:56,x:.8571,y:.8571,type:"normal",name:"",ring:"spoke0",next:[0],shortcut:null,type_ko:"일반"},{id:57,x:.7143,y:.7143,type:"normal",name:"",ring:"spoke0",next:[56],shortcut:null,type_ko:"일반"},{id:58,x:.5714,y:.5714,type:"normal",name:"",ring:"spoke0",next:[57],shortcut:null,type_ko:"일반"},{id:59,x:.4286,y:.4286,type:"treasure",name:"",ring:"spoke0",next:[58],shortcut:null,type_ko:"보물상자"},{id:60,x:.2857,y:.2857,type:"normal",name:"",ring:"spoke0",next:[59],shortcut:null,type_ko:"일반"},{id:61,x:.1429,y:.1429,type:"normal",name:"",ring:"spoke0",next:[60],shortcut:null,type_ko:"일반"},{id:62,x:.8571,y:-.8571,type:"normal",name:"",ring:"spoke1",next:[63],shortcut:null,type_ko:"일반"},{id:63,x:.7143,y:-.7143,type:"normal",name:"",ring:"spoke1",next:[64],shortcut:null,type_ko:"일반"},{id:64,x:.5714,y:-.5714,type:"normal",name:"",ring:"spoke1",next:[65],shortcut:null,type_ko:"일반"},{id:65,x:.4286,y:-.4286,type:"warp",name:"봉수대 5",ring:"spoke1",next:[66],shortcut:null,type_ko:"워프 문"},{id:66,x:.2857,y:-.2857,type:"normal",name:"",ring:"spoke1",next:[67],shortcut:null,type_ko:"일반"},{id:67,x:.1429,y:-.1429,type:"normal",name:"",ring:"spoke1",next:[80],shortcut:null,type_ko:"일반"},{id:68,x:-.8571,y:-.8571,type:"normal",name:"",ring:"spoke2",next:[69],shortcut:null,type_ko:"일반"},{id:69,x:-.7143,y:-.7143,type:"normal",name:"",ring:"spoke2",next:[70],shortcut:null,type_ko:"일반"},{id:70,x:-.5714,y:-.5714,type:"normal",name:"",ring:"spoke2",next:[71],shortcut:null,type_ko:"일반"},{id:71,x:-.4286,y:-.4286,type:"card",name:"",ring:"spoke2",next:[72],shortcut:null,type_ko:"카드"},{id:72,x:-.2857,y:-.2857,type:"normal",name:"",ring:"spoke2",next:[73],shortcut:null,type_ko:"일반"},{id:73,x:-.1429,y:-.1429,type:"normal",name:"",ring:"spoke2",next:[80],shortcut:null,type_ko:"일반"},{id:74,x:-.8571,y:.8571,type:"normal",name:"",ring:"spoke3",next:[75],shortcut:null,type_ko:"일반"},{id:75,x:-.7143,y:.7143,type:"normal",name:"",ring:"spoke3",next:[76],shortcut:null,type_ko:"일반"},{id:76,x:-.5714,y:.5714,type:"normal",name:"",ring:"spoke3",next:[77],shortcut:null,type_ko:"일반"},{id:77,x:-.4286,y:.4286,type:"warp",name:"봉수대 6",ring:"spoke3",next:[78],shortcut:null,type_ko:"워프 문"},{id:78,x:-.2857,y:.2857,type:"normal",name:"",ring:"spoke3",next:[79],shortcut:null,type_ko:"일반"},{id:79,x:-.1429,y:.1429,type:"normal",name:"",ring:"spoke3",next:[80],shortcut:null,type_ko:"일반"},{id:80,x:0,y:0,type:"center",name:"결전 칸",ring:"center",next:[61],shortcut:null,type_ko:"중앙 결전"},{id:81,x:.8,y:0,type:"normal",name:"",ring:"spoke0.5",next:[82],shortcut:null,type_ko:"일반"},{id:82,x:.6,y:0,type:"normal",name:"",ring:"spoke0.5",next:[83],shortcut:null,type_ko:"일반"},{id:83,x:.4,y:0,type:"normal",name:"",ring:"spoke0.5",next:[84],shortcut:null,type_ko:"일반"},{id:84,x:.2,y:0,type:"normal",name:"",ring:"spoke0.5",next:[80],shortcut:null,type_ko:"일반"},{id:85,x:0,y:-.8,type:"normal",name:"",ring:"spoke1.5",next:[86],shortcut:null,type_ko:"일반"},{id:86,x:0,y:-.6,type:"normal",name:"",ring:"spoke1.5",next:[87],shortcut:null,type_ko:"일반"},{id:87,x:0,y:-.4,type:"normal",name:"",ring:"spoke1.5",next:[88],shortcut:null,type_ko:"일반"},{id:88,x:0,y:-.2,type:"normal",name:"",ring:"spoke1.5",next:[80],shortcut:null,type_ko:"일반"},{id:89,x:-.8,y:0,type:"normal",name:"",ring:"spoke2.5",next:[90],shortcut:null,type_ko:"일반"},{id:90,x:-.6,y:0,type:"normal",name:"",ring:"spoke2.5",next:[91],shortcut:null,type_ko:"일반"},{id:91,x:-.4,y:0,type:"normal",name:"",ring:"spoke2.5",next:[92],shortcut:null,type_ko:"일반"},{id:92,x:-.2,y:0,type:"normal",name:"",ring:"spoke2.5",next:[80],shortcut:null,type_ko:"일반"},{id:93,x:0,y:.8,type:"normal",name:"",ring:"spoke3.5",next:[94],shortcut:null,type_ko:"일반"},{id:94,x:0,y:.6,type:"normal",name:"",ring:"spoke3.5",next:[95],shortcut:null,type_ko:"일반"},{id:95,x:0,y:.4,type:"normal",name:"",ring:"spoke3.5",next:[96],shortcut:null,type_ko:"일반"},{id:96,x:0,y:.2,type:"normal",name:"",ring:"spoke3.5",next:[80],shortcut:null,type_ko:"일반"}],map_version:2,mid_spoke_len:5};var Ld=`id,name,tier,role,move_dice,atk,def,int_min,int_max,stat_sum,nation,faction,release,motion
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
C14,세종대왕,전설,지능,2,2,2,4,5,8.5,조선,청룡,출시,붓`;function mi(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,die:n=>Math.floor(t()*n)+1,int:n=>Math.floor(t()*n),state:()=>e}}function Dd(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}var $c=["일반","매직","레어","유니크","전설"];function h_(i){let e=i.replace(/^\uFEFF/,""),t=[],n=[],s="",r=!1;for(let l=0;l<e.length;l++){let c=e[l];r?c==='"'?e[l+1]==='"'?(s+='"',l++):r=!1:s+=c:c==='"'?r=!0:c===","?(n.push(s),s=""):c===`
`||c==="\r"?(c==="\r"&&e[l+1]===`
`&&l++,n.push(s),s="",n.some(u=>u!=="")&&t.push(n),n=[]):s+=c}n.push(s),n.some(l=>l!=="")&&t.push(n);let[o,...a]=t;return a.map(l=>Object.fromEntries(o.map((c,u)=>[c,l[u]??""])))}function Nd(i,e=!0){return h_(i).filter(t=>!e||t.release==="출시").map(t=>({id:t.id,name:t.name,tier:t.tier,role:t.role,move:Number(t.move_dice),atk:Number(t.atk),def:Number(t.def),intMin:Number(t.int_min),intMax:Number(t.int_max),statSum:Number(t.stat_sum),ability:t.ability,nation:t.nation,release:t.release,faction:t.faction||void 0,motion:t.motion||void 0}))}function Ud(i){if(i.format!=="dice_of_history.map.v1")throw new Error(`map format: ${i.format}`);let e=new Map(i.cells.map(u=>[u.id,u])),t=i.start,n=[t],s=e.get(t).next[0];for(;s!==t;)n.push(s),s=e.get(s).next[0];n.push(t);let r=n.length-1;if(r!==i.sides*i.side_len)throw new Error(`outer length ${r} != ${i.sides}*${i.side_len}`);let o=new Map([["outer",n]]),a=new Set;n.slice(0,-1).forEach((u,f)=>{let h=e.get(u).shortcut;if(h==null)return;if(2*f%i.side_len!==0||f===0)throw new Error(`shortcut must start at a corner or side middle (index ${f})`);let d=f/i.side_len,p=[h];for(;p[p.length-1]!==t;)p.push(e.get(p[p.length-1]).next[0]);let y=[...n.slice(0,f+1),...p];o.set(d,y),y.length<n.length&&a.add(d)});let l=new Set(i.cells.filter(u=>(u.defense_bonus??0)>=2).map(u=>u.id)),c=new Map;for(let u of i.warp?.gates??[]){let f=n.slice(0,-1).indexOf(u);if(f>=0)c.set(u,{route:"outer",idx:f});else{let h=[...o.keys()].find(d=>d!=="outer"&&o.get(d).includes(u));if(h===void 0)throw new Error(`warp gate ${u} not on any route`);c.set(u,{route:h,idx:o.get(h).indexOf(u)})}}return{id:i.id,name:i.name,S:i.side_len,center:i.center,roundCap:i.round_cap,cells:e,routes:o,turn:a,fort:l,gatePos:c,gates:[...c.keys()]}}var Zc=[{name:"삼도 수군",ids:["C21","C30"],kind:"martial",cond:"sea",dice:.2,intLo:1,intTop:0},{name:"안시성",ids:["C07","C18"],kind:"martial",cond:"fort",dice:.2,intLo:1,intTop:0},{name:"화랑의 맹세",ids:["C05","C29"],kind:"martial",cond:null,dice:.2,intLo:1,intTop:0},{name:"임진년의 바다와 땅",ids:["C21","C19"],kind:"martial",cond:"def",dice:.1,intLo:0,intTop:0},{name:"선덕의 장군",ids:["C10","C05"],kind:"intel",cond:null,dice:.1,intLo:1,intTop:0},{name:"세종의 정승",ids:["C14","C13"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"화포의 계보",ids:["C21","C11"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"거란을 막은 두 사람",ids:["C17","C20"],kind:"martial",cond:null,dice:.1,intLo:0,intTop:0},{name:"청야의 계보",ids:["C31","C26"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1},{name:"바닷길",ids:["C25","C30"],kind:"martial",cond:"sea",dice:.1,intLo:0,intTop:0},{name:"나눔의 곳간",ids:["C23","C09"],kind:"intel",cond:null,dice:0,intLo:0,intTop:.1}],Fd=["명량","한산도","살수","청해진"],Jc={enabled:!1,condStep:.05,cap:.2},Hs={dice3up:0,intLo:0,intTop:0,partners:[]};function Kc(i){let e=new Set(i.map(t=>t.id));return Zc.filter(t=>e.has(t.ids[0])&&e.has(t.ids[1]))}function jc(i,e,t,n,s=0){if(!n.enabled)return s?{...Hs,dice3up:Math.min(n.cap,s)}:Hs;let r=n.overrides??{},o=0,a="",l=0,c=0,u="";for(let h of Kc(i)){let d={dice:h.dice,intLo:h.intLo,intTop:h.intTop,...r[h.name]??{}};if(d.dice>0){let p=h.cond==="sea"&&t.sea||h.cond==="fort"&&t.fort&&e==="d"||h.cond==="def"&&e==="d",y=d.dice+(p?n.condStep:0);y>o&&(o=y,a=h.name)}d.intLo>l&&(l=Math.floor(d.intLo),u=h.name),d.intTop>c&&(c=d.intTop,u=u||h.name)}let f=[...new Set([a,u].filter(h=>h))];return{dice3up:Math.min(n.cap,s+o),intLo:l,intTop:c,partners:f}}function d_(i){let e=Math.min(i,.3333333323333333),t=[1/6-e/2,1/6-e/2,1/6+e/4,1/6+e/4,1/6+e/4,1/6+e/4],n=[];return t.reduce((s,r)=>(n.push(s+r),s+r),0),n}function Od(i,e){let t=d_(e),n=i*t[5],s=1;for(;s<6&&n>t[s-1];)s++;return s}var Or={combat:{mode:"count",keep:3,fortBonus:2,plainBonus:0},moveFaces:6,move2Faces:5,resetAt:7,pushCap:0,comeback:0,winContinue:!1,warps:!0,extraRoll:!1,bountyGp:0,bountyGauge:0,showdown:!1,showdownAdv:2,warpBattle:!1,partner:Jc},Bd={...Or,showdown:!0,warpBattle:!0,bountyGp:10,bountyGauge:20},f_={...Or,combat:{mode:"keep",keep:3,fortBonus:2,plainBonus:1},pushCap:4,comeback:1},p_={...Bd,partner:{...Jc,enabled:!0}},Qc={b016:{label:"",rules:Bd},current:{label:"",rules:Or},v2:{label:"",rules:f_},p021:{label:"",rules:p_}};function m_(i,e,t,n=0){let s=[];for(let o=0;o<i;o++)s.push(n>0?Od(t.next(),n):t.die(6));let r=s;return e.mode==="keep"&&i>e.keep&&(r=[...s].sort((o,a)=>a-o).slice(0,e.keep)),{dice:s,kept:r,sum:r.reduce((o,a)=>o+a,0)}}function g_(i,e,t=0,n=0){if(!t&&!n)return i.intMin+e.int(i.intMax-i.intMin+1);let s=Math.min(i.intMin+t,i.intMax),r=i.intMax-s+1;if(!n||r<=1)return s+e.int(r);let o=Math.min(1,1/r+n),a=e.next();return a<o?i.intMax:Math.min(i.intMax-1,s+Math.floor((a-o)/(1-o)*(r-1)))}function x_(i){return i.reduce((e,t)=>t.atk>e.atk?t:e)}function __(i){return i.reduce((e,t)=>t.def>e.def?t:e)}function kd(i,e,t,n,s,r,o=Hs){let a=e==="a"?x_(i):__(i),l=e==="a"?a.atk:a.def,c=m_(l,s,r,o.dice3up),u=i.filter(h=>h!==a).map(h=>({id:h.id,value:g_(h,r,o.intLo,o.intTop)})),f=c.sum+u.reduce((h,d)=>h+d.value,0)+t+n;return{lead:a.id,stat:e==="a"?"atk":"def",statValue:l,roll:c,intRolls:u,terrain:t,comeback:n,bias:o,total:f}}function Br(i,e,t,n,s,r,o,a=Hs,l=Hs){let c=[];for(let u=0;u<1e3;u++){let f=c.length===0,h=kd(i,"a",0,f?n:0,r,o,a),d=kd(e,"d",t,f?s:0,r,o,l);if(c.push({a:h,d}),h.total!==d.total)return{rolls:c,attackerWins:h.total>d.total,diff:Math.ceil(Math.abs(h.total-d.total))}}throw new Error("battle did not resolve")}var tl=class{constructor(e,t,n,s=Or){Ce(this,"board");Ce(this,"rules");Ce(this,"seed");Ce(this,"players");Ce(this,"order");Ce(this,"roundCap");Ce(this,"round",1);Ce(this,"turnPos",0);Ce(this,"winner",null);Ce(this,"endedBy",null);Ce(this,"battles",0);Ce(this,"rng");if(t.length<2)throw new Error("need 2+ players");for(let o of t)if(o.men.length<1||o.men.length>3)throw new Error("party must be 1~3 men");this.board=e,this.rules=s,this.seed=n>>>0,this.rng=mi(this.seed),this.players=t.map((o,a)=>({...o,men:[...o.men],index:a,route:"outer",idx:0,token:0,gp:0,gauge:0}));let r=t.map((o,a)=>a);for(let o=r.length-1;o>0;o--){let a=this.rng.int(o+1);[r[o],r[a]]=[r[a],r[o]]}this.order=r,this.roundCap=s.roundCap??e.roundCap??15}get over(){return this.winner!==null}get current(){return this.order[this.turnPos]}route(e){return this.board.routes.get(e.route)}nodeOf(e){return this.route(e)[e.idx]}remaining(e){return this.route(e).length-1-e.idx}moveDice(e){return Math.min(...e.men.map(t=>t.move))}playTurn(){if(this.over)throw new Error("game over");let e=this.current,t=this.round,n=[];return this.turn(e,n),this.over||(this.turnPos++,this.turnPos>=this.order.length&&(this.turnPos=0,this.round++,this.round>this.roundCap&&this.capEnd(n))),{player:e,round:t,events:n}}playToEnd(){let e=[];for(;!this.over;)e.push(...this.playTurn().events);return e}rollMove(e){return this.moveDice(e)===1?[this.rng.die(this.rules.moveFaces)]:[this.rng.die(this.rules.move2Faces),this.rng.die(this.rules.move2Faces)]}turn(e,t){let n=this.moveOnce(e,t);n==="won"&&this.rules.extraRoll&&(t.push({t:"extraRoll",player:e}),n=this.moveOnce(e,t)),n==="finish"&&this.finish(e,t)}occupant(e,t){for(let n of this.players)if(n.index!==e&&n.idx>0&&this.nodeOf(n)===t)return n.index;return null}moveOnce(e,t){let n=this.players[e],s=this.rollMove(n),r=s.reduce((p,y)=>p+y,0),o=this.route(n),a=o.length-1,l=n.idx,c=o[l],u=Math.min(l+r,a),f=new Map;this.players.forEach((p,y)=>{if(y!==e&&p.idx>0){let m=this.nodeOf(p);f.has(m)||f.set(m,y)}});for(let p=l+1;p<=Math.min(u,a-1);p++){let y=f.get(o[p]);if(y!==void 0)return t.push({t:"move",player:e,dice:s,steps:r,from:c,path:o.slice(l+1,p+1)}),this.battle(e,y,p,u,"path",t)}if(n.idx=u,t.push({t:"move",player:e,dice:s,steps:r,from:c,path:o.slice(l+1,u+1)}),u>=a)return"finish";let h=o[u],d=this.board.gatePos;if(this.rules.warps&&d.has(h)){let p=this.board.gates.filter(g=>g!==h),y=p[this.rng.int(p.length)],m=d.get(y);if(n.route=m.route,n.idx=m.idx,t.push({t:"warp",player:e,from:h,to:y}),this.rules.warpBattle){let g=this.occupant(e,y);if(g!==null)return this.battle(e,g,n.idx,null,"warp",t)}}if(this.corner(n,t),this.rules.showdown&&n.route!=="outer"){let y=this.route(n).indexOf(this.board.center);if(y>n.idx){let m=this.occupant(e,this.board.center);if(m!==null)return this.battle(e,m,y,null,"showdown",t)}}return"moved"}battle(e,t,n,s,r,o){let a=this.players[e],l=this.players[t],c=this.route(a),u=c.length-1,f=c[n];this.battles++;let h=this.rules,d=h.combat,p=this.board.fort.has(f)?d.fortBonus:d.plainBonus,y=!1;if(h.bountyGp||h.bountyGauge){let b=this.players.map(x=>this.remaining(x));y=b.every((x,_)=>_===t||b[t]<x)}let m=this.board.fort.has(f),g=Fd.includes(this.board.cells.get(f)?.name??""),S=jc(a.men,"a",{fort:!1,sea:g},h.partner),T=jc(l.men,"d",{fort:m,sea:g},h.partner),E=Br(a.men,l.men,p,a.token,l.token,d,this.rng,S,T);a.token=0,l.token=0,o.push({t:"battle",attacker:e,defender:t,node:f,terrain:p,result:E,cause:r});let w=h.comeback;if(E.attackerWins){if(y&&(a.gp+=h.bountyGp,a.gauge+=h.bountyGauge,o.push({t:"bounty",player:e,target:t,gp:h.bountyGp,gauge:h.bountyGauge})),h.winContinue&&s!==null){if(a.idx=s,this.push(l,E.diff,o),s>=u)return"finish"}else a.idx=n,this.push(l,E.diff,o);if(w&&(l.token=w),h.showdown&&f===this.board.center&&h.showdownAdv){let b=this.nodeOf(a);if(a.idx=Math.min(a.idx+h.showdownAdv,u),o.push({t:"showdownWin",player:e,from:b,to:this.nodeOf(a)}),a.idx>=u)return"finish"}return this.corner(a,o),"won"}return a.idx=n-1,this.push(a,E.diff,o),w&&(a.token=w),"lost"}push(e,t,n){let s=this.nodeOf(e),r=this.rules,o=!1;r.pushCap?e.idx=Math.max(0,e.idx-Math.min(t,r.pushCap)):t>=r.resetAt?(e.idx=0,o=!0):e.idx=Math.max(0,e.idx-t),(e.idx===0||e.route!=="outer"&&e.idx<e.route*this.board.S)&&(e.route="outer"),n.push({t:"push",player:e.index,from:s,to:this.nodeOf(e),steps:t,reset:o})}corner(e,t){let n=this.board.S;if(e.route==="outer"&&e.idx>0&&2*e.idx%n===0){let s=e.idx/n;this.board.turn.has(s)&&(e.route=s,t.push({t:"shortcut",player:e.index,node:this.nodeOf(e)}))}}finish(e,t){this.winner=e,this.endedBy="goal",t.push({t:"finish",player:e,round:this.round})}capEnd(e){let t=this.players.map(r=>this.remaining(r)),n=Math.min(...t),s=t.map((r,o)=>[r,o]).filter(([r])=>r===n).map(([,r])=>r);this.winner=s.length===1?s[0]:s[this.rng.int(s.length)],this.endedBy="cap",this.round=this.roundCap,e.push({t:"roundCap",winner:this.winner,remaining:t})}place(e,t,n){let s=this.players[e];s.route=t,s.idx=n}setRng(e){this.rng=e}rngState(){return this.rng.state()}};function kr(i,e,t){let n=[],s=()=>i.filter(r=>!e.has(r.id)&&!n.includes(r));for(let r of["공격","방어","지능"]){let o=s().filter(a=>a.role===r);if(o.length||(o=s().filter(a=>a.role==="솔로")),o.length||(o=s()),!o.length)break;n.push(o[t.int(o.length)])}return n.forEach(r=>e.add(r.id)),n}var zd={freeze:100,slide:280,hold:1050,flash:220,perPlayer:2};var Hd={idle:{length:2,loop:!0,tracks:{torso:{sy:[[0,1],[1,1.018],[2,1]],sx:[[0,1],[1,.995],[2,1]]},head:{r:[[0,0],[1,-1.2],[2,0]],y:[[0,0],[1,-3],[2,0]]},plume:{r:[[0,-3],[.55,7],[1.5,-8],[2,-3]]},armL_up:{r:[[0,0],[1,2.5],[2,0]]},armL_lo:{r:[[0,0],[1,-1.5],[2,0]]},armR_up:{r:[[0,0],[1,-2.5],[2,0]]},armR_lo:{r:[[0,0],[1,1.5],[2,0]]},hand_sword:{r:[[0,0],[1,1],[2,0]]}}},move:{length:1,loop:!0,tracks:{root:{y:[[0,0,"o"],[.25,-46,"i"],[.5,0,"o"],[.75,-46,"i"],[1,0]],sy:[[0,.93,"o"],[.08,1],[.25,1.03,"i"],[.45,1],[.5,.93,"o"],[.58,1],[.75,1.03,"i"],[.95,1],[1,.93]],sx:[[0,1.05,"o"],[.08,1],[.25,.98,"i"],[.45,1],[.5,1.05,"o"],[.58,1],[.75,.98,"i"],[.95,1],[1,1.05]],r:[[0,0],[.25,-3],[.5,0],[.75,3],[1,0]]},legL:{y:[[0,0],[.25,-22],[.5,0],[1,0]],r:[[0,0],[.25,6],[.5,0],[1,0]]},legR:{y:[[0,0],[.5,0],[.75,-22],[1,0]],r:[[0,0],[.5,0],[.75,-6],[1,0]]},head:{y:[[0,4],[.12,0],[.5,4],[.62,0],[1,4]],r:[[0,0],[.25,2],[.5,0],[.75,-2],[1,0]]},plume:{r:[[0,10],[.25,-8],[.5,10],[.75,-8],[1,10]]},armL_up:{r:[[0,0],[.25,12],[.5,0],[.75,-6],[1,0]]},armL_lo:{r:[[0,0],[.25,-8],[.5,0],[.75,4],[1,0]]},armR_up:{r:[[0,0],[.25,6],[.5,0],[.75,-12],[1,0]]},armR_lo:{r:[[0,0],[.25,-4],[.5,0],[.75,8],[1,0]]}}},attack:{length:.6,loop:!1,tracks:{root:{y:[[0,0],[.18,-8,"i"],[.3,4],[.45,2],[.6,0]],sx:[[0,1],[.18,.98,"i"],[.3,1.04],[.45,1.02],[.6,1]],sy:[[0,1],[.18,1.02,"i"],[.3,.96],[.45,.98],[.6,1]]},torso:{r:[[0,0],[.18,-5,"i"],[.3,6],[.45,5],[.6,0]]},head:{r:[[0,0],[.18,-4,"i"],[.3,3],[.45,2],[.6,0]]},plume:{r:[[0,0],[.18,12,"i"],[.3,-18],[.42,10],[.6,0]]},armR_up:{r:[[0,0],[.18,-150,"i"],[.24,-70,"l"],[.3,22],[.45,18],[.6,0]],sy:[[0,1],[.18,1,"i"],[.24,.75,"l"],[.3,1],[.6,1]]},armR_lo:{r:[[0,0],[.18,-25,"i"],[.3,12],[.45,10],[.6,0]]},hand_sword:{r:[[0,0],[.18,-20,"i"],[.3,38],[.45,32],[.6,0]]},armL_up:{r:[[0,0],[.18,10,"i"],[.3,-6],[.45,-4],[.6,0]]},legL:{r:[[0,0],[.18,3],[.3,-4],[.6,0]]},legR:{r:[[0,0],[.18,-3],[.3,5],[.6,0]]}},fx:{flash:[[0,0],[.26,0,"o"],[.3,.85,"i"],[.42,0],[.6,0]],slash:[[0,0],[.24,0,"o"],[.29,1],[.36,.8,"i"],[.46,0],[.6,0]]},slash_arc:{center:[400,520],radius:380,from_deg:-65,to_deg:115,width:46}}};var Vd={slash:{label:"칼 내려치기",length:.8,loop:!1,tracks:{root:{y:[[0,0],[.22,-10,"i"],[.32,10,"o"],[.5,8],[.8,0]],sx:[[0,1],[.22,.97,"i"],[.32,1.05],[.5,1.03],[.8,1]],sy:[[0,1],[.22,1.03,"i"],[.32,.95],[.5,.97],[.8,1]]},torso:{r:[[0,0],[.22,-7,"i"],[.32,9,"o"],[.5,8],[.8,0]]},head:{r:[[0,0],[.22,-5,"i"],[.32,5],[.5,4],[.8,0]]},plume:{r:[[0,0],[.22,14,"i"],[.34,-22],[.48,12],[.8,0]]},armR_up:{r:[[0,0],[.22,-172,"i"],[.32,-25,"l"],[.5,-20],[.8,0]]},armR_lo:{r:[[0,0],[.22,-20,"i"],[.32,10],[.5,8],[.8,0]]},hand_sword:{r:[[0,0],[.22,-35,"i"],[.32,30],[.5,25],[.8,0]]},armL_up:{r:[[0,0],[.22,14,"i"],[.32,-8],[.8,0]]},legL:{r:[[0,0],[.22,3],[.32,-6],[.8,0]]},legR:{r:[[0,0],[.22,-3],[.32,6],[.8,0]]}},fx:{flash:[[0,0],[.3,0],[.33,.6],[.46,0]],slash:[[0,0],[.23,0],[.28,1],[.42,.6],[.58,0]]},slash_arc:{center:[360,470],radius:430,from_deg:-110,to_deg:55,width:62}},thrust:{label:"창 찌르기",length:.75,loop:!1,tracks:{root:{x:[[0,0],[.2,-30,"i"],[.3,50,"o"],[.48,44],[.75,0]],y:[[0,0],[.2,4],[.3,6],[.75,0]]},torso:{r:[[0,0],[.2,-8,"i"],[.3,10,"o"],[.48,9],[.75,0]]},head:{r:[[0,0],[.2,-4],[.3,4],[.75,0]]},plume:{r:[[0,0],[.2,16,"i"],[.32,-20],[.5,8],[.75,0]]},armR_up:{r:[[0,0],[.2,-35,"i"],[.3,-88,"o"],[.48,-85],[.75,0]],sy:[[0,1],[.2,.92],[.3,1.12],[.48,1.1],[.75,1]]},armR_lo:{r:[[0,0],[.2,55,"i"],[.3,-4,"o"],[.48,-2],[.75,0]]},hand_sword:{r:[[0,0],[.2,15,"i"],[.3,2,"o"],[.48,2],[.75,0]]},armL_up:{r:[[0,0],[.2,20],[.3,-10],[.75,0]]},legL:{r:[[0,0],[.2,-4],[.3,8],[.75,0]]},legR:{r:[[0,0],[.2,4],[.3,-10],[.75,0]]}},fx:{flash:[[0,0],[.28,0],[.31,.5],[.44,0]],slash:[[0,0],[.27,0],[.3,1],[.44,.5],[.56,0]]},slash_arc:{center:[760,3530],radius:3e3,from_deg:-96,to_deg:-84,width:34,color:"210,235,255"}},bow:{label:"활 쏘기",length:1,loop:!1,tracks:{root:{x:[[0,0],[.3,6],[.56,16,"o"],[.75,10],[1,0]]},torso:{r:[[0,0],[.3,-6],[.5,-7],[.56,-2,"o"],[1,0]]},head:{r:[[0,0],[.3,-8],[.5,-8],[1,0]]},plume:{r:[[0,0],[.3,8],[.58,-14],[.75,6],[1,0]]},armL_up:{r:[[0,0],[.3,86,"o"],[.5,88],[.56,92],[.8,86],[1,0]]},armL_lo:{r:[[0,0],[.3,4],[.8,4],[1,0]]},armR_up:{r:[[0,0],[.3,105,"o"],[.5,70,"i"],[.56,50,"o"],[.8,50],[1,0]]},armR_lo:{r:[[0,0],[.3,10],[.5,95,"i"],[.56,60,"o"],[.8,60],[1,0]]},hand_sword:{r:[[0,0],[.3,-100,"o"],[.5,-150,"i"],[.56,-110,"o"],[.8,-110],[1,0]]}},fx:{flash:[[0,0],[.54,0],[.57,.4],[.68,0]],arrow:[[0,0],[.55,0],[.56,.02,"l"],[.8,1]]}},fan:{label:"부채·붓 휘두르기",length:.9,loop:!1,tracks:{root:{y:[[0,0],[.18,4],[.42,-8,"o"],[.6,-4],[.9,0]]},torso:{r:[[0,0],[.18,5,"i"],[.42,-6,"o"],[.6,-4],[.9,0]]},head:{r:[[0,0],[.18,6],[.42,-6],[.9,0]]},plume:{r:[[0,0],[.18,-8],[.44,16],[.6,-6],[.9,0]]},armR_up:{r:[[0,0],[.18,25,"i"],[.42,-160,"o"],[.6,-150],[.9,0]]},armR_lo:{r:[[0,0],[.18,30,"i"],[.42,-15,"o"],[.9,0]]},hand_sword:{r:[[0,0],[.18,15],[.42,-30],[.9,0]]},armL_up:{r:[[0,0],[.18,-10],[.42,30,"o"],[.6,26],[.9,0]]},armL_lo:{r:[[0,0],[.42,40],[.9,0]]}},fx:{flash:[[0,0],[.4,0],[.44,.35],[.58,0]],slash:[[0,0],[.2,0],[.32,.9],[.46,1],[.66,0]]},slash_arc:{center:[276,470],radius:400,from_deg:60,to_deg:-205,width:54,color:"255,215,120"}}};var Gd=i=>Object.fromEntries(Object.entries(i).filter(([e])=>!e.startsWith("_"))),M_={...Gd(Hd),...Gd(Vd)};var b_={C21:"assets/cutin/C21.webp"},zr={현무:{band:"#26344d",edge:"#7fb3c8",ink:"#e8f2f7"},주작:{band:"#a9302a",edge:"#ffb36b",ink:"#fff4ea"},백호:{band:"#dfe3e8",edge:"#8a94a3",ink:"#1d232b"},청룡:{band:"#17685f",edge:"#7fe0c3",ink:"#effffa"}},S_=[["C03","C05","황산벌의 맞수"],["C07","C05","고구려와 신라의 맞수"]],E_={C21:{any:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",comeback:"신에게는 아직 열두 척의 배가 남아 있사옵니다"}},w_={rival:"맞수 대결",showdown:"결전 칸",sixes:"주사위가 모두 6!",comeback:"지략으로 뒤집다",ability:"어빌리티"},nl=()=>({perPlayer:new Map,lastMan:"",rivalsSeen:new Set});function T_(i){let e=i.filter(t=>t===6).length;return i.length>=2&&e===i.length||e>=3}function eu(i,e,t){let n=i.result.rolls[i.result.rolls.length-1],s=u=>({player:u==="a"?i.attacker:i.defender,roll:u==="a"?n.a:n.d}),r=[],o=new Set(e[i.attacker].map(u=>u.id)),a=new Set(e[i.defender].map(u=>u.id));for(let[u,f,h]of S_){let d=o.has(u)&&a.has(f)?u:o.has(f)&&a.has(u)?f:null;if(!d)continue;let p=`${[u,f].sort().join("-")}:${[i.attacker,i.defender].sort().join("-")}`;t.rivalsSeen.has(p)||(t.rivalsSeen.add(p),r.push({kind:"rival",stage:"start",side:"a",prefer:d,sub:h}))}i.cause==="showdown"&&r.push({kind:"showdown",stage:"start",side:"a"});for(let u of["a","d"]){let f=s(u).roll.roll.dice;T_(f)&&r.push({kind:"sixes",stage:"dice",side:u,sub:f.every(h=>h===6)?"주사위가 모두 6!":`6이 ${f.filter(h=>h===6).length}개!`})}let l=i.result.attackerWins?"a":"d",c=l==="a"?"d":"a";s(l).roll.roll.sum<s(c).roll.roll.sum&&r.push({kind:"comeback",stage:"result",side:l});for(let u of r){let{player:f}=s(u.side);if((t.perPlayer.get(f)??0)>=zd.perPlayer)continue;let h=e[f],d=h.find(m=>m.id===s(u.side).roll.lead),p=h.find(m=>m.id===u.prefer)??h.find(m=>b_[m.id])??d;if(p.id===t.lastMan)continue;t.perPlayer.set(f,(t.perPlayer.get(f)??0)+1),t.lastMan=p.id;let y=E_[p.id];return{kind:u.kind,stage:u.stage,side:u.side,man:p,line:y?.[u.kind]??y?.any??`${p.name}!`,sub:u.sub??w_[u.kind]}}return null}var Bn=new URLSearchParams(location.search),Vs=Bn.get("auto")==="1",lt={scale:Bn.get("fast")==="1"?.25:1,now:0,skip:!1,slow:1},nu=new Set;function Pe(i,e){return new Promise(t=>{e(0),nu.add({t:0,ms:Math.max(1,i*lt.slow),fn:e,done:t})})}var pt=i=>Pe(i,()=>{}),iu=new Set,ii=i=>(iu.add(i),()=>iu.delete(i));function su(i){let e=i/lt.scale;lt.now+=i/1e3;for(let t of[...nu]){t.t+=lt.skip?1e9:e;let n=Math.min(1,t.t/t.ms);t.fn(n),n>=1&&(nu.delete(t),t.done())}for(let t of iu)t(i/1e3,lt.now)}var We={io:i=>i*i*(3-2*i),out:i=>1-(1-i)**3,in:i=>i*i*i,back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2},vt=(i,e,t)=>i+(e-i)*t,A_=new yr,tu=new Map;function yn(i,e=!0,t=!1){return tu.has(i)||tu.set(i,A_.loadAsync(i).then(n=>(n.colorSpace=e?Wt:On,n.anisotropy=4,t&&(n.wrapS=n.wrapT=As),n)).catch(()=>null)),tu.get(i)}function _t(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new dr(n);return s.colorSpace=Wt,s.anisotropy=4,s}var Gs=["#3f8fe0","#d8483c","#4aa453","#e0a52c"],gi=["나","컴퓨터 1","컴퓨터 2","컴퓨터 3"],Wd={일반:"#9a9a94",매직:"#4d8fd1",레어:"#d8ab2e",유니크:"#9a5fd0",전설:"#f0b93a"};var ru={},Li=(i,e)=>ru[i]??(ru[i]=e()),Xd=()=>Li("slash",()=>_t(256,256,i=>{let e=i.createRadialGradient(100,150,60,100,150,128);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.62,"rgba(255,255,255,.35)"),e.addColorStop(.9,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.beginPath(),i.arc(100,150,128,-1.75,.75),i.arc(128,128,78,.6,-1.6,!0),i.fill()})),R_=()=>Li("burst",()=>_t(256,256,i=>{i.translate(128,128);let e=i.createRadialGradient(0,0,4,0,0,124);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,214,120,.95)"),e.addColorStop(.65,"rgba(238,92,60,.6)"),e.addColorStop(1,"rgba(180,30,40,0)"),i.fillStyle=e,i.beginPath();for(let t=0;t<28;t++){let n=t%2?40+t*7%16:96+t*37%30,s=t/28*Math.PI*2;i.lineTo(Math.cos(s)*n,Math.sin(s)*n)}i.fill()})),C_=()=>Li("puff",()=>_t(128,128,i=>{for(let[e,t,n]of[[64,64,46],[40,74,30],[88,72,32],[62,40,30]]){let s=i.createRadialGradient(e,t,2,e,t,n);s.addColorStop(0,"rgba(236,230,220,.9)"),s.addColorStop(1,"rgba(180,172,166,0)"),i.fillStyle=s,i.fillRect(0,0,128,128)}})),il=()=>Li("line",()=>_t(256,32,i=>{let e=i.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.85,"rgba(255,250,225,1)"),e.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,16),i.lineTo(230,5),i.lineTo(256,16),i.lineTo(230,27),i.fill()})),P_=()=>Li("arrow",()=>_t(256,48,i=>{i.fillStyle="#5b3a20",i.fillRect(24,21,196,6),i.fillStyle="#dfe5ec",i.beginPath(),i.moveTo(256,24),i.lineTo(212,10),i.lineTo(220,24),i.lineTo(212,38),i.fill(),i.fillStyle="#d8392f",i.beginPath(),i.moveTo(4,6),i.lineTo(58,22),i.lineTo(58,26),i.lineTo(4,42),i.lineTo(20,24),i.fill()})),qd=()=>Li("ink",()=>_t(256,96,i=>{i.strokeStyle="rgba(16,14,22,.95)",i.lineCap="round";for(let e=0;e<26;e++)i.lineWidth=2+e%5*2,i.globalAlpha=.5+e%3*.2,i.beginPath(),i.moveTo(8+e*13%40,30+e*1.5),i.quadraticCurveTo(120,6+e*2.3,210+e*17%40,40+e*.9),i.stroke()})),I_=()=>Li("wind",()=>_t(128,256,i=>{i.strokeStyle="rgba(214,255,238,.9)",i.lineCap="round";for(let e=0;e<4;e++)i.lineWidth=12-e*2.4,i.globalAlpha=1-e*.2,i.beginPath(),i.arc(8-e*14,128,92,-1.05+e*.1,1.05-e*.1),i.stroke()}));function rn(i,e,t,n,s,r=!0,o="#fff"){let a=new ke(new Et(t,n),new St({map:e,color:o,transparent:!0,depthTest:!1,depthWrite:!1,side:xt,blending:r?fi:jn}));return a.position.copy(s),a.position.z+=.3,a.renderOrder=50,i.add(a),a}var Qt=i=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()};function sl(i,e,t,n=.95){let r=new ke(new Et(e,e,9,1),new St({transparent:!0,opacity:0,depthWrite:!1,vertexColors:!0,blending:fi})),o=r.geometry.attributes.position.count,a=new fn(new Float32Array(o*3),3);r.geometry.setAttribute("color",a),r.position.set(0,t,-.12),i.add(r);let l=0,c=!1,u=ii(f=>{l+=f,r.position.y=t+.012*e*Math.sin(l*1.3);for(let h=0;h<o;h++){let d=h%10,p=h>9?.18:0,y=Math.min(1,Math.max(0,l*2.6-(9-d)*.16-p))*(.86+.14*Math.sin(l*2.2+d*.9));a.setXYZ(h,y,y,y)}a.needsUpdate=!0,r.material.map&&(r.material.opacity=n)});return yn("assets/demo/hunmin_text.webp").then(f=>{f&&!c&&(r.material.map=f,r.material.needsUpdate=!0,l=0)}),()=>{c||(c=!0,u(),Qt(r))}}function ou(i,e,t=!1){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,(e%5+(t?1-n.getX(s):n.getX(s)))/5,(1-Math.floor(e/5)+n.getY(s))/2)}var Yd=i=>Li(i?"bird1":"bird0",()=>_t(128,128,e=>{e.lineJoin="round",e.lineWidth=5,e.strokeStyle="#2b2730";let t=(n,...s)=>{e.fillStyle=n,e.beginPath(),e.moveTo(s[0],s[1]);for(let r=2;r<s.length;r+=4)e.quadraticCurveTo(s[r],s[r+1],s[r+2],s[r+3]);e.closePath(),e.stroke(),e.fill()};i?t("#dfe5ee",62,66,60,20,34,8,30,40,48,70):t("#dfe5ee",60,70,50,110,26,116,34,86,46,66),t("#ffffff",8,78,30,62,58,60,84,44,100,52,112,58,100,66,84,88,52,86,30,88,8,78),i?t("#ffffff",74,64,84,22,62,4,48,34,54,68):t("#ffffff",74,68,74,112,48,124,50,92,54,66),t("#e0a33a",105,55,114,56,118,60,110,62,105,61),e.fillStyle="#2b2730",e.beginPath(),e.arc(98,56,2.6,0,7),e.fill(),e.fillStyle="#f6efdc",e.lineWidth=3,e.strokeRect(84,74,20,11),e.fillRect(84,74,20,11),e.fillStyle="#b5342a",e.fillRect(92,74,4,11)})),en={async letters(i,e,t,n){let s=await yn("assets/demo/hunmin_line.webp"),r=Math.sign(t.x-e.x)||1,o=rn(i,Xd(),n*1.35,n*1.35,e.clone().add(new I(r*n*.3,0,0)),!0,"#ffc94a");if(o.scale.x=r,Pe(300,p=>{o.rotation.z=r*Hr(1.1,-.9,We.out(p)),o.material.opacity=1-p*p}).then(()=>Qt(o)),!s)return;let a=10,l=Math.abs(t.x-e.x)*1.42,c=(e.x+t.x)/2-l/2,u=l/a*1.2,f=rn(i,qd(),l*1.12,u*2.1,new I((e.x+t.x)/2,(e.y+t.y)/2-n*.1,e.z),!1),h=Array.from({length:a},(p,y)=>{let m=rn(i,s,u,u,e);return ou(m.geometry,y),m.renderOrder=52,m.material.opacity=0,m});f.renderOrder=51,f.material.opacity=0;let d=p=>[c+l*(p+.5)/a,Hr(e.y,t.y,(p+.5)/a)+n*(.05*Math.sin((p+.5)/a*Math.PI)-.1)];Pe(260,p=>{f.material.opacity=.85*p,f.scale.x=r*(.4+.6*We.out(p))}),await Pe(420,p=>h.forEach((y,m)=>{let g=We.out(Math.min(1,Math.max(0,p*1.9-m*.09))),[S,T]=d(m);y.position.set(S,T+(1-g)*.12*n,e.z+.35),y.scale.setScalar(.6+.4*g),y.material.opacity=g})),Pe(300,p=>{f.material.opacity=.85*(1-p)}).then(()=>Qt(f)),await Pe(330,p=>h.forEach((y,m)=>{let g=r>0?a-1-m:m,S=We.in(Math.min(1,Math.max(0,(p-.12)*1.9-g*.07))),[T,E]=d(m);y.position.set(Hr(T,t.x,S),Hr(E,t.y,S),e.z+.35),y.scale.setScalar(1-.35*S),y.material.opacity=S>=1?0:1})),h.forEach(Qt)},async dove(i,e,t,n,s=900,r=!1){let o=rn(i,Yd(!0),n*.5,n*.5,e,!1);o.scale.x=t,await Pe(s,a=>{o.material.map=Yd(Math.floor(a*14)%2===0),o.position.set(e.x+t*n*(r?.14+.24*a:We.in(a)*1.5),e.y+n*(.1+1.15*a)+Math.sin(a*14)*.02*n,e.z+.4),o.rotation.z=t*.35*a,o.material.opacity=a>.8?(1-a)*5:1}),Qt(o)},slash(i,e,t,n,s="#fff"){let r=rn(i,Xd(),n*1.5,n*1.5,e,!0,s);r.scale.x=t,Pe(260,o=>{r.rotation.z=t*Hr(.9,-.9,We.out(o)),r.material.opacity=1-o*o}).then(()=>Qt(r))},thrust(i,e,t,n){for(let s=0;s<3;s++){let r=e.clone();r.y+=(s-1)*.16*n;let o=rn(i,il(),n*1.5,n*(s===1?.24:.12),r);o.scale.x=t,Pe(240+s*40,a=>{o.position.x=e.x+t*(a-.6)*n*.7,o.material.opacity=1-a}).then(()=>Qt(o))}},burst(i,e,t){let n=rn(i,R_(),t,t,e);n.rotation.z=Math.random()*3,Pe(420,s=>{n.scale.setScalar(.4+We.out(s)*1.1),n.material.opacity=1-s*s}).then(()=>Qt(n));for(let s=0;s<9;s++){let r=s/9*6.28+Math.random(),o=rn(i,il(),t*.4,t*.05,e);o.rotation.z=r,Pe(380,a=>{let l=We.out(a)*t*.85;o.position.x=e.x+Math.cos(r)*l,o.position.y=e.y+Math.sin(r)*l,o.material.opacity=1-a}).then(()=>Qt(o))}},smoke(i,e,t){for(let n=0;n<5;n++){let s=rn(i,C_(),t*.6,t*.6,e,!1),r=n*1.3;Pe(620+n*60,o=>{s.position.x=e.x+Math.cos(r)*o*t*.4,s.position.y=e.y+o*t*(.2+n*.05),s.scale.setScalar(.5+o),s.material.opacity=.85*(1-o)}).then(()=>Qt(s))}},async arrow(i,e,t){let n=rn(i,P_(),.95,.18,e,!1),s=rn(i,il(),1.2,.1,e),r=t.clone().sub(e),o=r.length();await Pe(110+o*38,a=>{let l=Math.sin(a*Math.PI)*o*.06;n.position.set(e.x+r.x*a,e.y+r.y*a+l,e.z+.3),n.rotation.z=Math.atan2(r.y+Math.cos(a*Math.PI)*o*.19,r.x),s.position.copy(n.position),s.position.x-=Math.sign(r.x)*.6,s.rotation.z=n.rotation.z}),Qt(n),Qt(s)},async ball(i,e,t){let n=new ke(new xr(.13,14,10),new Bt({color:"#2a2628",roughness:.4,metalness:.6,emissive:"#7a2408"}));i.add(n),await Pe(260,s=>{n.position.lerpVectors(e,t,s),n.position.y+=Math.sin(s*Math.PI)*.35,n.position.z+=.3}),n.removeFromParent()},async wind(i,e,t,n){let s=[0,1,2].map(()=>rn(i,I_(),n*.5,n,e)),r=Math.sign(t.x-e.x)||1;await Pe(330,o=>s.forEach((a,l)=>{let c=Math.max(0,Math.min(1,o*1.3-l*.15));a.position.lerpVectors(e,t,c),a.position.z+=.3,a.scale.set(r*(.6+c*.7),.6+c*.7,1),a.material.opacity=Math.sin(c*Math.PI)**.5})),s.forEach(Qt)},async ink(i,e,t,n){let s=rn(i,qd(),1,1,e,!1),r=rn(i,il(),1,1,e,!0,"#ffd98a"),o=t.clone().sub(e);await Pe(300,a=>{let l=We.out(a);for(let[c,u]of[[s,.62],[r,.1]])c.scale.set(o.x*l||.01,n*u,1),c.position.set(e.x+o.x*l*.5,e.y+o.y*l*.5,e.z+.3)}),Pe(300,a=>{s.material.opacity=1-a,r.material.opacity=1-a}).then(()=>{Qt(s),Qt(r)})}},Hr=(i,e,t)=>i+(e-i)*t;var $d=`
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
}`,L_=`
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
}`,D_="uniform sampler2D map; uniform vec4 cell; uniform float op; varying vec2 vUv; void main(){ float a = texture2D(map, cell.xy + vUv * cell.zw).a; if (a < 0.3) discard; gl_FragColor = vec4(0.04, 0.03, 0.06, op * (1.0 - vUv.y * 0.65)); }",Zd=new Et(1,1,10,18).translate(0,.5,0),Kd=new gr(.36,.47,40).rotateX(-Math.PI/2),N_=["atk","hit","win","lose"],Jd=null,U_=()=>Jd??(Jd=fetch("assets/demo/sd/views.json").then(i=>i.json()).catch(()=>({}))),F_=new Yi(.34,28).rotateX(-Math.PI/2),Ws=class{constructor(e,t,n={}){Ce(this,"man",e);Ce(this,"size",t);Ce(this,"root",new It);Ce(this,"body",new It);Ce(this,"mesh");Ce(this,"shadow");Ce(this,"blob");Ce(this,"ring");Ce(this,"u");Ce(this,"dir",1);Ce(this,"v",{});Ce(this,"maps",{});Ce(this,"nrm",null);Ce(this,"blank");Ce(this,"away",!1);Ce(this,"mood","base");Ce(this,"shot",-1);Ce(this,"off");let s=new Si(new Uint8Array([128,128,255,255]),1,1);s.needsUpdate=!0;let r=new Si(new Uint8Array([0,0,0,0]),1,1);r.needsUpdate=!0,this.blank=s,this.u={rig:{value:1},cell:{value:new at(0,0,1,1)},face:{value:r},fr:{value:new at(0,0,1,1)},fk:{value:0},fi:{value:0},map:{value:r},nrm:{value:s},L:{value:new I(-.55,.62,.62)},rimC:{value:new Ge("#bfe0ff")},walk:{value:0},legs:{value:0},bend:{value:0},breath:{value:0},squash:{value:1},cloth:{value:1},flash:{value:0},gray:{value:0},flip:{value:1},dim:{value:1},op:{value:.34}},this.mesh=new ke(Zd,new gn({uniforms:this.u,vertexShader:$d,fragmentShader:L_,side:xt})),this.mesh.scale.setScalar(t),this.mesh.rotation.x=-(n.tilt??0),this.body.add(this.mesh),this.shadow=new ke(Zd,new gn({uniforms:this.u,vertexShader:$d,fragmentShader:D_,transparent:!0,depthWrite:!1,side:xt,polygonOffset:!0,polygonOffsetFactor:-2})),this.shadow.matrixAutoUpdate=!1,this.shadow.matrix.set(t,.42*t,0,0,0,0,0,.02,0,-.3*t,t,0,0,0,0,1),this.blob=new ke(F_,new St({color:"#000",transparent:!0,opacity:.36,depthWrite:!1})),this.blob.scale.set(t*.75,1,t*.42),this.blob.position.y=.015,n.ground!==!1&&this.root.add(this.shadow),this.root.add(this.blob,this.body),n.ring&&(this.ring=new ke(Kd,new St({color:n.ring,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(t*.62),this.ring.position.y=.012,this.root.add(this.ring)),yn(`assets/demo/sd/${e.id}.webp`,!1).then(a=>{a&&(this.maps.front=a,this.show())}),yn(`assets/demo/sd/${e.id}_n.webp`,!1).then(a=>{a&&(this.nrm=a,this.show())}),U_().then(a=>{let l=this.v=a[e.id]??{};l.face&&(this.u.fr.value.set(...l.face),yn(`assets/demo/sd/${e.id}_f.webp`,!1).then(c=>{c&&(this.u.face.value=c)})),l.back&&yn(`assets/demo/sd/${e.id}_b.webp`,!1).then(c=>{c&&(this.maps.back=c,this.show())}),l.sheet&&yn(`assets/demo/sd/${e.id}_s.webp`,!1).then(c=>{c&&(this.maps.sheet=c,this.show())}),this.show()});let o=Math.random()*6;this.off=ii((a,l)=>{this.u.breath.value=Math.sin(l*2.6+o),this.u.legs.value<.01&&(this.u.walk.value+=a*1.6),this.maps.sheet&&this.show();let c=this.body.position.y;this.blob.material.opacity=.36/(1+c*.9),this.u.op.value=.34/(1+c*.6)})}dispose(){this.off(),this.root.removeFromParent()}face(e){this.dir=e<0?-1:1,this.show()}heading(e,t){this.away=t<-.3*Math.hypot(e,t),Math.abs(e)>.15&&(this.dir=e<0?-1:1),this.show()}front(){this.away=!1,this.show()}feel(e){this.mood=e,this.show()}show(){let e=this.u,t=this.maps,n=this.v.sheet,s=e.legs.value>.01;if(!!t.sheet&&!!n&&(this.shot>=0||s||this.away||!t.front||this.mood==="base")&&n&&t.sheet){let l=this.shot>=0?2:this.away?1:0,c=this.shot>=0?this.shot:s&&n.walk>1?1+Math.floor(e.walk.value/(Math.PI*2)*n.walk)%n.walk:0;e.map.value=t.sheet,e.cell.value.set(c/n.cols,1-(l+1)/n.rows,1/n.cols,1/n.rows),e.rig.value=n.walk>1?0:1,e.nrm.value=this.blank,e.fk.value=0;let u=this.size*(n.k??1);this.mesh.scale.set(-u*this.dir,u,u),this.mesh.position.y=this.size*(n.y??0),e.flip.value=-this.dir;return}let o=this.away&&!!t.back;e.map.value=(o?t.back:t.front)??e.map.value,e.cell.value.set(0,0,1,1),e.rig.value=1,e.nrm.value=o?this.blank:this.nrm??this.blank;let a=N_.indexOf(this.mood);e.fk.value=!o&&a>=0&&this.v.face?1:0,e.fi.value=Math.max(0,a),this.mesh.scale.set(this.size*this.dir,this.size,this.size),this.mesh.position.y=0,e.flip.value=this.dir}stride(e,t=0){this.u.legs.value=1,this.u.walk.value=(e+t)*Math.PI*2;let n=Math.abs(Math.sin((e+t)*Math.PI*2)),s=!!this.maps.sheet&&(this.v.sheet?.walk??0)>1;this.body.position.y=n*(s?.03:.1)*this.size,this.u.squash.value=s?1:.95+n*.09,this.u.bend.value=s?0:.05,this.show()}rest(){this.u.legs.value=0,this.u.squash.value=1,this.u.bend.value=0,this.body.position.set(0,0,0),this.body.rotation.set(0,0,0)}async land(){await Pe(200,e=>{this.u.squash.value=1-.2*Math.sin(e*Math.PI)*(1-e*.5)}),this.u.squash.value=1}async hurt(e=1){await Pe(380,t=>{this.u.flash.value=Math.max(0,1-t*2.4)*.95,this.body.position.x=Math.sin(t*46)*.09*(1-t)*e,this.u.bend.value=-.22*this.dir*this.dir*Math.sin(t*Math.PI)*e}),this.u.flash.value=0,this.rest()}async cheer(e=2){for(let t=0;t<e;t++)await Pe(300,n=>{let s=Math.sin(n*Math.PI);this.body.position.y=s*.22*this.size,this.u.squash.value=1+.12*s-.14*Math.max(0,n-.82)*5});this.rest()}async attack(e,t,n,s=!0){let r=this.man.motion??"칼",o=Math.sign(t.x-this.root.position.x)||1;this.face(o);let a=t.clone();a.y+=this.size*.5;let l=this.root.position.clone();l.y+=this.size*.5;let c=this.size,u=r==="칼"||r==="대도"||r==="창",f=Math.max(0,Math.abs(t.x-this.root.position.x)-c*.62);if(await Pe(r==="대도"?240:180,h=>{let d=We.out(h);this.u.bend.value=-.2*d,this.u.squash.value=1-.1*d,this.body.position.x=-o*.12*c*d}),u)await Pe(110,h=>{let d=We.in(h);this.body.position.x=vt(-o*.12*c,o*f,d),this.u.bend.value=vt(-.2,.28,d),this.u.squash.value=vt(.9,1.06,d),this.body.rotation.z=-o*.12*d}),r==="창"?en.thrust(e,a,o,c):en.slash(e,a,o,c*(r==="대도"?1.45:1.1),r==="대도"?"#ffd68a":"#ffffff"),n(),await pt(s?110:60),await Pe(230,h=>{let d=We.io(h);this.body.position.x=o*f*(1-d),this.body.position.y=Math.sin(h*Math.PI)*.12*c,this.u.bend.value=.28*(1-d),this.body.rotation.z=-o*.12*(1-d),this.u.squash.value=1});else{if(r==="활"){if(this.v.sheet?.shoot){let h=this.v.sheet.shoot;this.u.squash.value=1,this.u.bend.value=0,await Pe(420,d=>{this.shot=Math.min(h-4,Math.floor(d*(h-3))),this.show()}),Pe(420,d=>{this.shot=Math.min(h-1,h-3+Math.floor(d*3)),this.show()}).then(()=>{this.shot=-1,this.show()})}else await pt(90);this.recoil(o),await en.arrow(e,l,a)}else r==="화포"?(en.smoke(e,l.clone().add(new I(o*c*.4,0,.1)),c),this.recoil(o,1.8),await en.ball(e,l,a),en.smoke(e,a,c*1.1)):r==="부채"?(this.swing(o),await en.wind(e,l,a,c)):this.man.id==="C14"?(this.swing(o),await en.letters(e,l,a,c)):(this.swing(o),this.man.id==="C13"&&en.dove(e,l,o,c),await en.ink(e,l,a,c));n(),await pt(s?160:60)}this.rest()}async recoil(e,t=1){await Pe(240,n=>{let s=Math.sin(n*Math.PI);this.body.position.x=-e*.1*t*s*this.size,this.u.bend.value=vt(-.2,.05,n)*t})}async swing(e){await Pe(260,t=>{this.u.bend.value=vt(-.2,.2,We.back(t)),this.body.position.x=e*.12*this.size*Math.sin(t*Math.PI)})}static clockNow(){return lt.now}},O_=[[0,.42],[-.62,-.26],[.62,-.26]],rl=class{constructor(e,t,n,s){Ce(this,"size",t);Ce(this,"root",new It);Ce(this,"men");Ce(this,"ring");Ce(this,"turn",0);Ce(this,"goal",0);Ce(this,"off");this.men=e.map((r,o)=>new Ws(r,t*(o?1:1.12),{tilt:s})),this.men.forEach(r=>this.root.add(r.root)),this.ring=new ke(Kd,new St({color:n,transparent:!0,opacity:.95,depthWrite:!1})),this.ring.scale.setScalar(2.35),this.ring.position.y=.012,this.root.add(this.ring),this.place(),this.off=ii(r=>{let o=Math.atan2(Math.sin(this.goal-this.turn),Math.cos(this.goal-this.turn));Math.abs(o)>.002&&(this.turn+=o*Math.min(1,r*11),this.place())})}place(){let e=Math.cos(this.turn),t=Math.sin(this.turn);this.men.forEach((n,s)=>{let[r,o]=O_[s];n.root.position.set(r*e+o*t,0,(o*e-r*t)*.9)})}dispose(){this.off(),this.men.forEach(e=>e.dispose()),this.root.removeFromParent()}async step(e,t){let n=this.root.position.clone(),s=e.x-n.x,r=e.z-n.z;Math.hypot(s,r)>.05&&(this.goal=Math.atan2(s,r),this.men.forEach(o=>o.heading(s,r))),await Pe(t,o=>{this.root.position.lerpVectors(n,e,o),this.men.forEach((a,l)=>a.stride(o,l*.17))}),this.rest()}rest(){this.men.forEach(e=>e.rest())}front(){this.goal=0,this.men.forEach(e=>e.front())}feel(e){this.men.forEach(t=>t.feel(e))}hop(e,t=0,n=0){this.men.forEach(s=>{s.body.position.y=e,s.body.rotation.z=t,s.body.rotation.y=n})}async land(){await Promise.all(this.men.map(e=>e.land()))}async cheer(e=2){await Promise.all(this.men.map((t,n)=>pt(n*70).then(()=>t.cheer(e))))}};var Vr=new I;function wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Vr.copy(e),Vr[n]=0,Vr.normalize();let c=.5*o/(o+a),u=1-Vr.angleTo(i)/l;return Math.sign(Vr[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ol=class i extends Kn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,y=new I,m=.5/o;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:y.set(1,0,0),d[S+0]=wn(y,c,"z","y",r,n),d[S+1]=1-wn(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[S+0]=1-wn(y,c,"z","y",r,n),d[S+1]=1-wn(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[S+0]=1-wn(y,c,"x","z",r,e),d[S+1]=wn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[S+0]=1-wn(y,c,"x","z",r,e),d[S+1]=1-wn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[S+0]=1-wn(y,c,"x","y",r,e),d[S+1]=1-wn(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[S+0]=wn(y,c,"x","y",r,e),d[S+1]=1-wn(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var jd=new I(0,1,0),B_={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},au=new Map,Qd=[[3,new I(1,0,0)],[4,new I(-1,0,0)],[1,new I(0,1,0)],[6,new I(0,-1,0)],[2,new I(0,0,1)],[5,new I(0,0,-1)]];function k_(i){return au.has(i)||au.set(i,Qd.map(([e])=>new Bt({roughness:.32,metalness:.02,map:_t(128,128,t=>{t.fillStyle=i,t.fillRect(0,0,128,128);let n=t.createLinearGradient(0,0,128,128);n.addColorStop(0,"#fffaf0"),n.addColorStop(1,"#ecdcc0"),t.fillStyle=n,t.beginPath(),t.roundRect(7,7,114,114,20),t.fill();for(let[s,r]of B_[e]){let o=e===1?19:12.5,a=64+s*30,l=64+r*30,c=e===1||e===4,u=t.createRadialGradient(a-o*.3,l-o*.4,1,a,l,o);u.addColorStop(0,c?"#7e0f12":"#0a0a0c"),u.addColorStop(1,c?"#d0302a":"#33303a"),t.fillStyle=u,t.beginPath(),t.arc(a,l,o,0,7),t.fill()}})}))),au.get(i)}var z_=new ol(1,1,1,4,.15),lu=null;function H_(){if(lu)return lu;let i=[];for(let l=0;l<10;l++)i.push(new I(Math.cos(l*Math.PI/5),l%2?.105:-.105,Math.sin(l*Math.PI/5)));let e=new I(0,1,0),t=new I(0,-1,0),n=[],s=[],r=[];for(let l=0;l<10;l++){let c=l%2?e:t,u=i[l],f=i[(l+1)%10],h=i[(l+2)%10],d=l%2?[c,h,f,u]:[c,u,f,h],p=d[1].clone().sub(d[0]).cross(d[2].clone().sub(d[0])).normalize();r.push(p);let y=l%5,m=(l%2?[[.5,1],[1,.3],[.5,0],[0,.3]]:[[.5,1],[1,.3],[.5,0],[0,.3]]).map(([g,S])=>[(y+.04+g*.92)/5,S]);for(let g of[0,1,2,0,2,3])n.push(d[g].x,d[g].y,d[g].z),s.push(m[g][0],m[g][1])}let o=new Ot;o.setAttribute("position",new nt(n,3)),o.setAttribute("uv",new nt(s,2)),o.computeVertexNormals(),o.scale(.72,.72,.72);let a=new Bt({roughness:.32,side:xt,map:_t(640,128,l=>{for(let c=0;c<5;c++)l.fillStyle="#c9a663",l.fillRect(c*128,0,128,128),l.fillStyle="#fbf2de",l.beginPath(),l.moveTo(c*128+64,5),l.lineTo(c*128+121,88),l.lineTo(c*128+64,124),l.lineTo(c*128+7,88),l.fill(),l.fillStyle=c===0?"#c42a26":"#1c1a20",l.font="bold 58px serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(c+1),c*128+64,78)})});return lu={geo:o,n:r,mat:a}}function al(i,e,t,n="#b98a3e"){let s,r;if(e===5){let a=H_();s=new ke(a.geo,a.mat),r=a.n[i-1+(Math.random()<.5?0:5)]}else s=new ke(z_,k_(n)),r=Qd.find(([a])=>a===i)[1];s.scale.setScalar(t),s.castShadow=!0;let o=new Lt().setFromUnitVectors(r,jd);return{mesh:s,final:o,size:t}}async function ll(i,e,t,n,s={}){let r=new I(Math.random()-.3,.25,Math.random()-.5).normalize(),o=(s.turns??4)*Math.PI*2,a=s.height??2.4,l=new Lt().setFromAxisAngle(jd,s.yaw??(Math.random()-.5)*.9).multiply(i.final);s.tilt&&l.premultiply(s.tilt);let c=new Lt,u=[0,.42,.68,.86,1],f=0;await Pe(n,h=>{let d=1-(1-h)**1.7;i.mesh.position.lerpVectors(e,t,d);let p=0;for(;p<3&&h>u[p+1];)p++;let y=Math.min(1,(h-u[p])/(u[p+1]-u[p])),m=a*[1,.38,.14,.04][p];i.mesh.position.y=t.y+(p===0?(e.y-t.y)*(1-y)+4*m*y*(1-y)*.6:4*m*y*(1-y)),p!==f&&(f=p,s.onBounce?.()),c.setFromAxisAngle(r,o*(1-We.out(h))),i.mesh.quaternion.copy(c).multiply(l)})}var V_={C14:"letters",C10:"stars",C13:"dove",C08:"brush",C09:"brush",C11:"spark",C17:"book",C31:"feather",C23:"fan",C20:"plant"},G_=i=>V_[i.id]??(i.motion==="붓"?"brush":i.motion==="부채"?"fan":i.motion==="화포"?"spark":"plant"),W_={C14:[.23,.9],C10:[.5,.4],C13:[.67,.255],C08:[.768,.26],C09:[.24,.41],C11:[.285,.346],C17:[.693,.197],C31:[.32,.36],C23:[.636,.268],C20:[.667,.254],C05:[.636,.254],C03:[.724,.254],C07:[.667,.254],C19:[.658,.263],C25:[.67,.268],C26:[.623,.254],C15:[.693,.254],C29:[.658,.254],C30:[.658,.254],C18:[.655,.254],C22:[.693,.254]},cu=new Set(["C01","C21","C05","C03","C19","C20","C31","C07","C18","C25","C30","C29","C09","C08"]),Di="#2a1c16",uu={},Tn=(i,e,t,n)=>uu[i]??(uu[i]=_t(e,t,n)),Gr=()=>Tn("glow",128,128,i=>{let e=i.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)}),hu=()=>Tn("star",64,64,i=>{i.fillStyle="#fff",i.beginPath();for(let e=0;e<8;e++){let t=e%2?5:30,n=e/8*Math.PI*2;i.lineTo(32+Math.cos(n)*t,32+Math.sin(n)*t)}i.fill()}),X_=()=>Tn("ring",256,96,i=>{i.strokeStyle="rgba(255,255,255,.95)",i.lineWidth=9,i.beginPath(),i.ellipse(128,48,112,36,0,0,7),i.stroke()}),q_=()=>Tn("ray",128,256,i=>{let e=i.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,.95)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e;for(let[t,n]of[[-62,-34],[-24,22],[32,60]])i.beginPath(),i.moveTo(60,256),i.lineTo(68,256),i.lineTo(64+n,0),i.lineTo(64+t,0),i.fill()}),Y_=()=>Tn("brush",64,256,i=>{i.strokeStyle=Di,i.lineWidth=5,i.fillStyle="#9b6a35",i.beginPath(),i.roundRect(25,72,14,180,5),i.stroke(),i.fill(),i.fillStyle="#e0b553",i.beginPath(),i.rect(22,60,20,16),i.stroke(),i.fill(),i.fillStyle="#2b2630",i.beginPath(),i.moveTo(20,60),i.quadraticCurveTo(18,26,32,4),i.quadraticCurveTo(46,26,44,60),i.closePath(),i.stroke(),i.fill()}),du=6,ef=(i,e)=>Tn(`fan${e?"f":""}${i}`,256,256,t=>{let n=.1+i/(du-1)*(e?.92:1.1),s=128,r=226,o=-Math.PI/2;if(t.lineJoin=t.lineCap="round",t.strokeStyle=Di,e)for(let a of[0,6,1,5,2,4,3]){let l=o+(a-3)/3*n;t.save(),t.translate(s,r),t.rotate(l),t.fillStyle="#f7f5ee",t.lineWidth=5,t.beginPath(),t.moveTo(34,0),t.bezierCurveTo(70,-30,160,-30,200,0),t.bezierCurveTo(160,30,70,30,34,0),t.stroke(),t.fill(),t.fillStyle="#9fb0c4",t.beginPath(),t.moveTo(168,-16),t.quadraticCurveTo(190,-9,200,0),t.quadraticCurveTo(190,9,168,16),t.fill(),t.lineWidth=2,t.beginPath(),t.moveTo(36,0),t.lineTo(186,0),t.stroke(),t.restore()}else{t.lineWidth=6,t.fillStyle="#f4e9cf",t.beginPath(),t.arc(s,r,200,o-n,o+n),t.arc(s,r,84,o+n,o-n,!0),t.closePath(),t.stroke(),t.fill(),t.strokeStyle="#c9463a",t.lineWidth=9,t.beginPath(),t.arc(s,r,186,o-n+.03,o+n-.03),t.stroke(),t.strokeStyle="#7a5230",t.lineWidth=3;for(let a=0;a<=8;a++){let l=o+(a/4-1)*n;t.beginPath(),t.moveTo(s,r),t.lineTo(s+Math.cos(l)*176,r+Math.sin(l)*176),t.stroke()}}t.strokeStyle=Di,t.lineWidth=4,t.fillStyle=e?"#8a5a2e":"#e0b553",t.beginPath(),t.roundRect(s-8,r-34,16,60,7),t.stroke(),t.fill()}),tf=i=>Tn(`book${i}`,192,128,e=>{let t=[14,46,82][i];e.lineJoin="round",e.strokeStyle=Di,e.lineWidth=6,e.fillStyle="#35507a",e.beginPath(),e.roundRect(96-t-5,28,t*2+10,88,5),e.stroke(),e.fill();for(let n of[-1,1]){e.fillStyle="#fbf3df",e.lineWidth=3,e.beginPath(),e.moveTo(96,34),e.quadraticCurveTo(96+n*t/2,14,96+n*t,26),e.lineTo(96+n*t,102),e.quadraticCurveTo(96+n*t/2,92,96,110),e.closePath(),e.fill(),e.stroke(),e.lineWidth=1.5;for(let s=1;s<5;s++){let r=96+n*t*s/5;e.beginPath(),e.moveTo(r,34),e.lineTo(r,94),e.stroke()}}}),$_=()=>Tn("orb",128,128,i=>{let e=i.createRadialGradient(48,42,3,64,64,56);e.addColorStop(0,"#ffffff"),e.addColorStop(.3,"#a9c8ff"),e.addColorStop(.75,"#3b3f9c"),e.addColorStop(1,"#1c1a52"),i.fillStyle=e,i.strokeStyle="#e8cf86",i.lineWidth=6,i.beginPath(),i.arc(64,64,55,0,7),i.fill(),i.stroke()});function Z_(i,e){return e==="C20"?[Tn("baton",48,192,t=>{t.strokeStyle=Di,t.lineWidth=5,t.fillStyle="#7d2c22",t.beginPath(),t.roundRect(17,8,14,178,6),t.stroke(),t.fill(),t.fillStyle="#e0b553";for(let n of[8,64,172])t.fillRect(17,n,14,12)}),.44,.11]:i==="창"?[Tn("spear",64,512,t=>{t.strokeStyle=Di,t.lineWidth=5,t.fillStyle="#7b4a26",t.beginPath(),t.roundRect(27,92,10,414,4),t.stroke(),t.fill(),t.fillStyle="#c23a2e",t.beginPath(),t.moveTo(20,92),t.lineTo(44,92),t.lineTo(48,124),t.lineTo(32,114),t.lineTo(16,124),t.closePath(),t.stroke(),t.fill(),t.fillStyle="#dfe5ec",t.beginPath(),t.moveTo(32,5),t.quadraticCurveTo(52,52,40,92),t.lineTo(24,92),t.quadraticCurveTo(12,52,32,5),t.stroke(),t.fill()}),1.02,.1275]:i==="활"?[Tn("bow",96,384,t=>{t.lineCap="round";let n=()=>{t.beginPath(),t.moveTo(22,12),t.quadraticCurveTo(36,30,40,44),t.bezierCurveTo(92,110,70,160,60,192),t.bezierCurveTo(70,224,92,274,40,340),t.quadraticCurveTo(36,354,22,372),t.stroke()};t.strokeStyle="#efe6d0",t.lineWidth=2.5,t.beginPath(),t.moveTo(38,44),t.lineTo(38,340),t.stroke(),t.strokeStyle=Di,t.lineWidth=15,n(),t.strokeStyle="#a8682f",t.lineWidth=8,n()}),.5,.125]:[Tn("sword",64,256,t=>{t.strokeStyle=Di,t.lineWidth=5,t.fillStyle="#dfe5ec",t.beginPath(),t.moveTo(23,78),t.lineTo(41,78),t.lineTo(41,226),t.lineTo(32,252),t.lineTo(23,226),t.closePath(),t.stroke(),t.fill(),t.fillStyle="#aab6c4",t.fillRect(32,80,7,148),t.fillStyle="#e0b553",t.beginPath(),t.roundRect(10,66,44,13,5),t.stroke(),t.fill(),t.fillStyle="#6b2620",t.beginPath(),t.roundRect(24,10,16,56,6),t.stroke(),t.fill(),t.fillStyle="#e0b553",t.beginPath(),t.arc(32,9,7,0,7),t.fill()}),.42,.105]}function nf(i,e){let t=[],n=[],s=i.length;i.forEach((o,a)=>{let l=i[Math.max(0,a-1)],c=i[Math.min(s-1,a+1)],u=c.clone().sub(l).normalize(),f=a/(s-1),h=e*(.25+.75*Math.sin(Math.PI*Math.min(1,f*1.15+.08))**.7)*(f>.97?.3:1);if(t.push(o.x-u.y*h,o.y+u.x*h,0,o.x+u.y*h,o.y-u.x*h,0),a){let d=a*2;n.push(d-2,d-1,d,d-1,d+1,d)}});let r=new Ot;return r.setAttribute("position",new nt(t,3)),r.setIndex(n),r}var Xs=(...i)=>new mr(i.map(([e,t])=>new Be(e,t))).getPoints(48);async function sf(i,e,t){let n=G_(i.man),s=new It,[r,o]=W_[i.man.id]??[.67,.255],a=r-.5;i.mesh.add(s);let l=[],c=[],u=[],f=[],h=(T,E)=>{let w=new ke(T,E);return l.push(E),c.push(T),s.add(w),w},d=(T,E,w)=>new St({map:T,color:w,transparent:!0,depthWrite:!1,side:xt,blending:E?fi:jn}),p={quad(T,E,w,b,x,_,C={}){let A=h(new Et(E,w).translate(0,w*(.5-(C.py??.5)),0),d(T,C.add??!0,C.color??"#fff"));return A.position.set(b,x,_),A},line(T,E,w,b){let x=h(nf(T,E*2.6),d(null,!0,w)),_=h(nf(T,E),d(null,!1,"#fff8e2"));return x.material.opacity=.32,x.position.z=b,_.position.z=b+.004,C=>{for(let A of[x,_])A.geometry.setDrawRange(0,Math.floor(Math.min(1,Math.max(0,C))*(T.length-1))*6)}}},y=(T=.04)=>{let E=new Et(T*2,T*2).translate(a,o,.05),w=E.attributes.position,b=E.attributes.uv;for(let x=0;x<w.count;x++)b.setXY(x,w.getX(x)+.5,w.getY(x));c.push(E),s.add(new ke(E,i.mesh.material))},m=(T,E,w,b,x=.3)=>{let _=Array.from({length:T},(C,A)=>p.quad(hu(),.05+A%3*.018,.05+A%3*.018,w,b,.06,{color:E}));return C=>_.forEach((A,L)=>{let F=Math.min(1,Math.max(0,C*1.5-L/T*.5));A.position.set(w+(L*37%11/5-1)*x*(.3+.7*F),b+F*(.3+L%4*.09),.06),A.rotation.z=C*3+L,A.material.opacity=Math.sin(F*Math.PI)})},g=p.quad(Gr(),1.5,1.35,0,.5,-.05,{color:n==="letters"||n==="plant"||n==="spark"?"#d99a3c":n==="stars"?"#6a6cf0":"#4f9fd8"}),S=[T=>{g.material.opacity=.75*Math.sin(Math.min(1,T*1.25)*Math.PI*.5)}];if(n==="letters"){f.push(sl(i.root,i.size*1.22,i.size*.52,.38));let T=Xs([a,o],[-.02,.93],[.3,.92],[.5,.72],[.53,.4],[.5,.02]),E=p.line(T,.022,"#ffb52e",-.03),w=await yn("assets/demo/hunmin_line.webp"),b=w?Array.from({length:10},(x,_)=>{let C=p.quad(w,.125,.125,0,0,.08);return ou(C.geometry,_,i.dir<0),C}):[];S.push(x=>{E(x*2.1),b.forEach((_,C)=>{let A=Math.min(1,Math.max(0,x*2.1-.2-C*.09));_.position.set(.47+.09*We.out(A),.97-C*.104,.08),_.scale.setScalar(.4+.6*We.out(A)),_.material.opacity=Math.min(1,A*3)})})}else if(n==="stars"){let T=p.quad($_(),.17,.17,a,o,.07,{add:!1}),E=p.quad(Gr(),.5,.5,a,o,.065,{color:"#9db4ff"}),w=[[-.54,.6],[-.44,.8],[-.3,.95],[.32,.92],[.36,.7],[.55,.7],[.58,.93]],b=w.map(([L,F])=>new Be(L,F)),x=[];b.forEach((L,F)=>{let D=b[F+1];if(D)for(let O=0;O<8;O++)x.push(L.clone().lerp(D,O/8));else x.push(L)});let _=p.line(x,.005,"#8fa8ff",-.03),C=w.map(()=>p.quad(hu(),.17,.17,a,o,-.02,{color:"#fff3c4"})),A=m(8,"#cfd8ff",a,o,.42);S.push(L=>{let F=o+.05*We.out(Math.min(1,L*2));T.position.y=E.position.y=F,E.scale.setScalar(.8+.5*Math.sin(L*9)**2),A(L),C.forEach((D,O)=>{let H=We.out(Math.min(1,Math.max(0,L*2.6-O*.12)));D.position.x=vt(a,w[O][0],H),D.position.y=vt(F,w[O][1],H),D.rotation.z=L*1.2+O,D.scale.setScalar(.3+.7*H+.15*Math.sin(L*14+O)),D.material.opacity=H}),_((L-.42)*2.6)})}else if(n==="dove"){let T=i.root.position.clone(),E=i.size*i.root.scale.x;T.x+=i.dir*a*E,T.y+=o*E,en.dove(e,T,i.dir,E*.95,t*1.25,!0);let w=p.line(Xs([a,o],[.4,.42],[.36,.66],[.56,.86]),.007,"#cfe6ff",.04),b=p.quad(Gr(),.34,.34,a,o,.045),x=m(8,"#ffffff",a,o,.22);S.push(_=>{w(_*1.7),b.material.opacity=Math.sin(Math.min(1,_*1.6)*Math.PI),x(_)})}else if(n==="brush"){let T=!cu.has(i.man.id),E=T?p.quad(Y_(),.115,.46,a,o,.03,{add:!1,py:.2}):null;T&&y();let w=T?[a+.17,o+.33]:[a,o],b=p.line(T?Xs(w,[.54,.7],[.34,.9],[-.05,.9],[-.44,.74]):Xs(w,[.46,.44],[.52,.7],[.28,.9],[-.3,.86]),.018,"#69c8ff",-.03),x=m(8,"#d8f0ff",.2,.55,.4);S.push(_=>{b(_*1.9),x(_),E&&(E.rotation.z=-.48+.55*Math.sin(Math.min(1,_*1.9)*Math.PI))})}else if(n==="fan"||n==="feather"){let T=n==="feather",E=cu.has(i.man.id),w=E?null:p.quad(ef(0,T),.5,.5,a,o,.03,{add:!1,py:.12});E||y(.032);let b=[0,1,2].map(_=>p.line(E?Xs([a-.02,o+.1+_*.1],[-.42,o+.3+_*.14],[-.1,.86+_*.09],[.3,.8+_*.1],[.62,.5+_*.16]):Xs([a+.02,o+.16+_*.13],[.5,o+.3+_*.15],[.3,.72+_*.12],[-.15,.7+_*.13],[-.5,.5+_*.16]),.009-_*.0015,"#9affd8",-.02+_*.03)),x=m(7,"#d6fff0",.15,.4,.5);S.push(_=>{w?(w.material.map=ef(Math.min(du-1,Math.floor(_*3.2*du)),T),w.rotation.z=-.5+.42*Math.sin(Math.max(0,_-.3)*9)*(1-_*.5)):i.u.bend.value=.13*Math.sin(_*11)*(1-_*.6),b.forEach((C,A)=>C((_-.28-A*.07)*2.4)),x(_)})}else if(n==="book"){let T=p.quad(tf(0),.36,.24,a+.02,o+.02,.03,{add:!1,py:.12}),E=p.quad(q_(),.44,.72,a+.02,o+.2,.025,{color:"#ffe19a",py:0});y(.034);let w=m(9,"#fff0b8",a+.02,o+.2,.2);S.push(b=>{T.material.map=tf(b<.12?0:b<.24?1:2);let x=We.out(Math.min(1,Math.max(0,(b-.2)*2.4)));E.scale.set(.5+.5*x,x||.01,1),E.material.opacity=.9*x,w(b)})}else if(n==="spark"){let T=p.quad(Gr(),.6,.6,a,o,.045,{color:"#ffb347"}),E=Array.from({length:14},(b,x)=>p.quad(hu(),.07,.07,a,o,.06,{color:x%2?"#ffd76a":"#ff8a4a"})),w=m(8,"#ffe2a0",a,o,.3);S.push(b=>{T.scale.setScalar(.4+.9*We.out(b)),T.material.opacity=.9*(1-b*.6),w(b),E.forEach((x,_)=>{let C=(b*2.2+_%2*.5)%1,A=We.out(C)*(.22+_%3*.07),L=_/14*6.28;x.position.set(a+Math.cos(L)*A,o+Math.sin(L)*A-C*C*.06,.06),x.material.opacity=1-C})})}else{let T=0;if(!cu.has(i.man.id)){let[b,x,_]=Z_(i.man.motion??"칼",i.man.id);p.quad(b,_,x,a,0,.03,{add:!1,py:0}),y(),T=a}let E=p.quad(X_(),.62,.22,T,.02,.055,{color:"#ffce6b"}),w=m(9,"#ffdf9a",0,.1,.45);S.push(b=>{let x=b<.3?Math.sin(b/.3*Math.PI*.5):b<.42?1-((b-.3)/.12)**2:0;i.body.position.y=.14*i.size*x;let _=Math.min(1,Math.max(0,(b-.42)/.45));E.scale.setScalar(.3+We.out(_)*1.1),E.material.opacity=b<.42?0:1-_;let C=Math.sin(Math.min(1,Math.max(0,(b-.46)/.4))*Math.PI);i.u.squash.value=1-.07*C,i.u.bend.value=.09*C,w(Math.max(0,(b-.4)/.6))})}await Pe(t,T=>S.forEach(E=>E(T))),l.forEach(T=>u.push(T.opacity)),await Pe(t*.25,T=>l.forEach((E,w)=>{E.opacity=u[w]*(1-T)})),i.body.position.y=0,i.u.squash.value=1,i.u.bend.value=0,f.forEach(T=>T()),s.removeFromParent(),c.forEach(T=>T.dispose()),l.forEach(T=>T.dispose())}async function Wr(i,e,t,n){let s=new Et(1.7,1.6),r=new ke(s,new St({map:Gr(),color:e,transparent:!0,opacity:0,depthWrite:!1,blending:fi,side:xt}));r.position.set(0,.5,-.05),i.mesh.add(r);let o=i.u.dim.value;await Pe(t,a=>{let l=Math.sin(a*Math.PI);r.material.opacity=l,i.u.dim.value=vt(o,n,a)+.35*l}),i.u.dim.value=n,r.removeFromParent(),s.dispose(),r.material.dispose()}var rf={C21:"죽고자 하면 살 것이요, 살고자 하면 죽을 것이다",C14:"백성이 쉽게 익혀 날마다 쓰게 하라",C10:"망설이지 마라, 이 길이 옳다",C07:"이 땅은 한 치도 내주지 않는다",C05:"물러설 곳은 없다, 나아가라!",C03:"이 자리에서 모든 것을 걸겠다",C18:"성은 무너지지 않는다",C26:"깊이 들어온 것을 후회하게 해 주마",C20:"서두르지 마라, 때가 왔다",C19:"한 사람도 물러서지 마라!",C25:"이 바닷길은 내가 지킨다",C17:"싸우지 않고도 이길 길이 있소",C11:"불을 당겨라!",C13:"양쪽 말을 다 들어 보았소",C09:"붓 끝에도 힘이 있습니다",C23:"쌓아 둔 것은 나누어야 빛납니다",C31:"굶주린 적은 스스로 무너진다",C30:"배를 앞으로! 뒤를 맡기겠소",C29:"다시 한번 나가겠습니다!",C01:"벗과 함께라면 두렵지 않다",C08:"배운 것을 보여 드리겠습니다",C22:"적의 움직임이 보입니다",C15:"가야의 쇠는 단단하다"},of={C21:"『난중일기』 1597년 9월 15일",C14:"『훈민정음』 서문을 바탕으로"};var Ni=null;function af(i,e,t,n){let s=Ni.createOscillator(),r=Ni.createGain(),o=Ni.currentTime+e;s.type="triangle",s.frequency.value=i,r.gain.setValueAtTime(0,o),r.gain.linearRampToValueAtTime(n,o+.008),r.gain.exponentialRampToValueAtTime(1e-4,o+t),s.connect(r).connect(Ni.destination),s.start(o),s.stop(o+t+.02)}function lf(i){if(navigator.userActivation?.hasBeenActive)try{Ni??(Ni=new AudioContext),Ni.state==="suspended"&&Ni.resume(),i?[784,988,1568].forEach((e,t)=>af(e,t*.06,.4,.13)):af(784,0,.18,.07)}catch{}}function J_(i,e){return[Math.min(i.intMin+e.bias.intLo,i.intMax),i.intMax]}function Xr(i,e){let t=n=>(n.intMin+n.intMax)*10+(n.role==="지능"?1:0);return i.intRolls.map(n=>{let s=e.find(a=>a.id===n.id),[r,o]=J_(s,i);return{man:s,value:n.value,lo:r,hi:o,top:n.value>=o}}).sort((n,s)=>t(s.man)-t(n.man))}var cf=i=>i.total-i.intRolls.reduce((e,t)=>e+t.value,0),qs=(i,e)=>cf(i)<cf(e);function uf(i){return[...i].sort((e,t)=>t.turned-e.turned||t.points-e.points||e.player-t.player)[0]??null}var hf=i=>`오늘의 지략: ${i.name} (${i.turned?`지능으로 뒤집은 전투 ${i.turned}번`:`지능으로 더한 점수 ${i.points}`})`;var kt=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},df=1.4,K_=[[.5,.2,-.55],[-.3,.3,-.75]],j_=new Lt().setFromAxisAngle(new I(1,0,0),1.05),cl=class{constructor(){Ce(this,"scene",new Xi);Ce(this,"cam",new Ft(34,1,.1,60));Ce(this,"active",!1);Ce(this,"times",[]);Ce(this,"turns",[]);Ce(this,"veil");Ce(this,"shake",0);Ce(this,"offs",[]);this.veil=new ke(new Et(60,60),new St({color:"#07060d",transparent:!0,opacity:0,depthWrite:!1})),this.veil.position.z=-6;let e=new Ki("#fff0d2",2.6);e.position.set(-3,5,5),this.scene.add(this.veil,e,new Ji("#c8d4ff","#5a4032",1.5))}resize(e){this.cam.aspect=e,this.cam.position.z=e<.75?6.3/e:11.5,this.cam.updateProjectionMatrix()}update(){this.shake*=.86,this.cam.position.x=(Math.random()-.5)*this.shake,this.cam.position.y=.42+(Math.random()-.5)*this.shake}podium(e,t){let n=new It,s=new Bt({color:e,roughness:.55}),r=new Bt({color:"#d9cfba",roughness:.8}),o=new Bt({color:"#e0b553",metalness:.6,roughness:.32}),a=new ke(new mn(.8,.86,.26,44),[s,r,s]),l=new ke(new Zi(.8,.035,8,48),o),c=new ke(new mn(.98,1.04,.14,44),new Bt({color:"#2a1a16",roughness:.6}));return l.rotation.x=Math.PI/2,l.position.y=.13,c.position.y=-.2,n.add(a,l,c),n.position.set(t,-.22,0),n.rotation.x=.2,n}px(e,t,n){this.cam.updateMatrixWorld();let s=new I(e,t,n).project(this.cam);return[(s.x+1)/2*innerWidth,(1-s.y)/2*innerHeight]}async fly(e,t,n,s,r){let o=t.getBoundingClientRect(),a=n.getBoundingClientRect(),l=o.left+o.width/2,c=o.top+o.height/2,u=a.left+a.width/2-l,f=a.top+a.height*.55-c,h=Math.hypot(u,f),d=kt("i-ray","",e);d.style.left=`${l}px`,d.style.top=`${c}px`,d.style.width=`${h}px`;let p=`rotate(${Math.atan2(f,u)}rad)`;await Pe(s,y=>{let m=We.in(y);t.style.translate=`${u*m}px ${f*m}px`,t.style.scale=String(1-.45*m),t.style.opacity=String(1-y**6),d.style.transform=`${p} scaleX(${Math.min(1,y*1.3)})`,d.style.opacity=String(Math.sin(Math.min(1,y*1.1)*Math.PI))}),t.remove(),d.remove(),n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump"),r()}async intTurn(e,t,n,s){let r=n?.52:1,o=lt.now,a=e.querySelector(".b-vs");a?.classList.add("off");let l=t.map(c=>{let u=Xr(c.r,[c.man,...c.mates.map(S=>S.m)]),f=S=>c.mates.find(T=>T.m===S.man).a,h=f(u[0]),d=u.slice(1).map(S=>({q:S,a:f(S)})),p=[c.act,...c.mates.map(S=>S.a)],y=p.map(S=>({a:S,p:S.root.position.clone(),d:S.u.dim.value})),m=S=>S===h?[c.x*.98,-.5,.9,1.25,1.12]:S===c.act?[c.x*1.3,-.02,-.4,1,.42]:[c.x*.5,.1,-.2,.92,.72];return{o:c,adds:u,main:h,rest:d,move:async(S,T)=>{await Pe(S,E=>{let w=T?1-We.io(E):We.io(E);for(let b of y){let[x,_,C,A,L]=m(b.a);b.a.root.position.set(vt(b.p.x,x,w),vt(b.p.y,_,w),vt(b.p.z,C,w)),b.a.root.scale.setScalar(vt(1,A,w)),b.a.u.dim.value=vt(T?.82+(b.a===c.act?.18:0):b.d,L,w),b.a===h&&b.a.stride(E)}}),h.rest()}}});return await Promise.all(l.map(async({o:c,adds:u,main:f,rest:h,move:d})=>{let p=u[0],y=kt(`i-tag ${c.x<0?"a":"d"}`,`<b>${p.man.name}</b> 지능 ${p.lo===p.hi?p.lo:`${p.lo}~${p.hi}`}`,e);await d(260*r,!1),f.feel("atk");for(let _ of h)_.a.feel("atk");let[m,g]=this.px(c.x*.98,-.5,.9);y.style.left=`${m}px`,y.style.top=`${g+5}px`,y.classList.add("on"),sf(f,this.scene,600*r),Wr(c.act,"#5d7dd8",1,.42);let[S,T]=this.px(c.x*.98,-.5+f.size*1.25*.97,.9),E=c.score.getBoundingClientRect().bottom,w=kt("i-num","",e);w.style.left=`${S}px`,w.style.top=`${Math.max(T-20,E+13)}px`;let b=Pe(520*r,_=>{let C=p.hi-p.lo+1;w.textContent=`+${_>=1?p.value:p.lo+Math.floor(We.out(_)*13)%C}`}).then(()=>{w.classList.add("set"),p.top&&w.classList.add("top"),lt.skip||lf(p.top)}),x=pt(400*r).then(()=>Promise.all(h.map(async _=>{let[C,A]=this.px(c.x*.5,.1+_.a.size*.9,-.2),L=kt(`i-num sm set${_.q.top?" top":""}`,`+${_.q.value}`,e);return L.style.left=`${C-c.x*16}px`,L.style.top=`${Math.max(A-6,E+13)}px`,Wr(_.a,"#6fb6e8",250*r,.72),await pt(250*r),{s:_,m:L}})));await b,await pt(110*r),await this.fly(e,w,c.score,200*r,()=>s(c,p)),Wr(c.act,p.top?"#ffc94a":"#69c8ff",300*r,.7);for(let{s:_,m:C}of await x)await this.fly(e,C,c.score,150*r,()=>s(c,_.q));y.classList.remove("on"),await pt(90*r),y.remove()})),this.turns.push({sec:lt.now-o,short:n}),async c=>{a?.classList.remove("off"),await Promise.all(l.map(u=>u.move(c,!0)))}}async play(e,t,n,s){let r=e.result.rolls[e.result.rolls.length-1],o=e.result.attackerWins;this.active=!0;let a=kt("battle","",document.body),l=()=>{lt.skip=!0};a.addEventListener("pointerdown",l);let c=kt("b-title","BATTLE",a);e.cause==="showdown"?kt("b-cause","중앙 결전",a):e.cause==="warp"&&kt("b-cause","워프 도착 전투",a);let u=m=>{let g=m==="a"?e.attacker:e.defender,S=r[m],T=t[g].find(A=>A.id===S.lead)??t[g][0],E=m==="a"?-1:1,w=zr[T.faction??""]??zr.청룡,b=new Ws(T,1.7,{tilt:0,ground:!1});b.root.position.set(E*3.4,-.08,.1),b.face(-E),T.id==="C14"&&this.offs.push(sl(b.root,2.15,.92,.5));let x=t[g].filter(A=>A!==T).map((A,L)=>{let F=new Ws(A,1.42,{ground:!1}),[D,O,H]=K_[L];return F.root.position.set(E*(3.4+D),O,H),F.u.dim.value=.82,F.face(-E),this.scene.add(F.root),{m:A,a:F,ox:D}}),_=this.podium(w.band,E);_.position.x=E*3.4,this.scene.add(_,b.root);let C=kt(`b-side ${m}`,`<div class="b-who" style="--pc:${Gs[g]}">${gi[g]}<b>${T.name}</b><i>${m==="a"?"공격":"방어"} ${S.statValue}</i></div><div class="b-score">00</div><div class="b-adds"></div>`,a);return{pl:g,r:S,man:T,x:E,act:b,mates:x,pod:_,f:w,box:C,score:C.querySelector(".b-score"),adds:C.querySelector(".b-adds"),dice:[]}},f=u("a"),h=u("d"),d=[f,h],p=(m,g)=>{m.act.feel(g),m.mates.forEach(S=>S.a.feel(g))};kt("b-vs","VS",a);let y=(m,g)=>{m.score.textContent=String(g).padStart(2,"0")};try{await Pe(300,_=>{this.veil.material.opacity=.84*_;for(let C of d){let A=We.back(_);C.pod.position.x=C.act.root.position.x=C.x*(3.4-2.42*A),C.mates.forEach(L=>{L.a.root.position.x=C.x*(3.4-2.42*A+L.ox)})}}),n?.stage==="start"&&await fu(n),await pt(160),e.result.rolls.length>1&&kt("b-tie",`비겨서 다시 굴림 ${e.result.rolls.length-1}번`,a),d.forEach(_=>p(_,"atk")),Pe(260,_=>d.forEach(C=>{C.act.root.position.z=.1+.25*We.io(_)}));let m=[];for(let _ of d){let C=_.r.roll.dice.length,A=C>3?Math.ceil(C/2):C,L=.44;_.r.roll.dice.forEach((F,D)=>{let O=al(F,6,L,_.f.band==="#dfe3e8"?"#8a94a3":_.f.band);this.scene.add(O.mesh),_.dice.push(O);let H=Math.floor(D/A),$=Math.min(A,C-H*A),V=new I(_.x*.98+(D%A-($-1)/2)*.5,-1.04-H*.52,.7);m.push(ll(O,new I(_.x*2.3,.7+Math.random()*.5,1.6),V,820+D*45,{height:1,turns:3.5,tilt:j_,yaw:(Math.random()-.5)*.35}))})}await Promise.all(m),lt.slow=df;let g=lt.now;await Pe(230,_=>d.forEach(C=>y(C,Math.round(C.r.roll.sum*_)))),n?.stage==="dice"&&await fu(n);let S=d.map(_=>_.r.total-_.r.intRolls.reduce((C,A)=>C+A.value,0)),T=!1;d.forEach((_,C)=>{let A=Q_(_.r,C===1);_.adds.innerHTML=A.map(L=>`<span>${L}</span>`).join(""),S[C]!==_.r.roll.sum&&(T=!0)}),T&&await Pe(130,_=>d.forEach((C,A)=>y(C,Math.round(vt(C.r.roll.sum,S[A],_)))));let E=o?f:h,w=o?h:f;lt.slow=1;let b=await this.intTurn(a,d,!!n,(_,C)=>{let A=d.indexOf(_);S[A]+=C.value,y(d[A],Math.round(S[A])),kt("",`${C.man.name} 지능 +${C.value}`,d[A].adds,"span").className=C.top?"int top":"int"});if(d.forEach(_=>{y(_,Math.round(_.r.total)),_.score.classList.add("done")}),qs(E.r,w.r)){let _=Xr(E.r,t[E.pl])[0],C=E.mates.find(L=>L.m===_.man).a,A=kt("i-turn",`${_.man.name}의 지략!`,a);C.feel("win"),Wr(C,"#ffc94a",n?270:360,1.12),Pe(n?270:360,L=>{C.body.position.y=Math.sin(L*Math.PI)*.07}),await pt(n?220:260),A.classList.add("off"),pt(200).then(()=>A.remove())}lt.slow=df,p(E,"win"),p(w,"lose"),await b(140),n?.stage==="result"&&await fu(n);let x=e.result.diff>=7;c.classList.add("off"),E.act.feel("atk"),await E.act.attack(this.scene,w.act.root.position,()=>{let _=w.act.root.position.clone();_.y+=.75,en.burst(this.scene,_,x?2.6:1.9),this.shake=x?.3:.16,a.classList.add("hit"),p(w,"hit"),w.act.hurt(x?1.6:1),w.mates.forEach(C=>{C.a.hurt(.6)}),E.box.classList.add("win"),w.box.classList.add("lose"),kt("b-tag","WIN",E.box),kt("b-tag","LOSE",w.box),kt("b-push",s,a)}),p(E,"win"),E.act.cheer(2),E.mates.forEach(_=>{_.a.cheer(2)}),await Pe(420,_=>{w.act.root.position.x=w.x*(.98+We.in(_)*2.6),w.act.root.position.y=-.08+Math.sin(_*Math.PI)*.7,w.act.root.rotation.z=-w.x*_*1.5,w.act.u.gray.value=_*.6,w.mates.forEach(C=>{C.a.root.position.x=w.x*(.98+C.ox+We.in(_)*2.6),C.a.root.position.y=.25+Math.sin(_*Math.PI)*.5,C.a.root.rotation.z=-w.x*_*1.2,C.a.u.gray.value=_*.6})}),await pt(330),await Pe(200,_=>{this.veil.material.opacity=.84*(1-_),a.style.opacity=String(1-_)}),n||this.times.push(lt.now-g)}finally{this.offs.splice(0).forEach(m=>m()),lt.skip=!1,lt.slow=1,this.veil.material.opacity=0,a.remove(),this.active=!1;for(let m of d)m.act.dispose(),m.mates.forEach(g=>g.a.dispose()),m.pod.removeFromParent(),m.dice.forEach(g=>g.mesh.removeFromParent())}}};function Q_(i,e){return[...i.bias.partners.map(t=>`짝 ${t}`),...i.terrain?[`${e?"지형 수비":"지형"} +${i.terrain}`]:[],...i.comeback?[`설욕 +${i.comeback}`]:[]]}async function fu(i){if(lt.skip)return;let e=lt.slow;lt.slow=1;let t=zr[i.man.faction??""]??zr.청룡,n=i.man.id==="C21"&&i.kind==="comeback"?"1597년 장계 『이충무공전서』":of[i.man.id],s=i.man.id==="C21"?i.line:rf[i.man.id]??i.line,r=kt("cut",`<div class="cut-band"></div><div class="cut-art" style="background-image:url(assets/demo/full/${i.man.id}.webp)"></div><div class="cut-txt"><i>${i.sub}</i><b>${i.man.name}</b><p>“${s}”</p>${n?`<small>${n}</small>`:""}</div>`,document.body);r.style.setProperty("--band",t.band),r.style.setProperty("--edge",t.edge),r.style.setProperty("--ink",t.ink),r.addEventListener("pointerdown",()=>{lt.skip=!0}),await Pe(260,o=>r.style.setProperty("--k",String(We.out(o)))),await pt(1250),await Pe(180,o=>{r.style.opacity=String(1-o)}),r.remove(),lt.skip=!1,lt.slow=e}var mu={ga:{id:"ga",name:"수묵 담채",bg:"#e6dcc4",sun:"#fff3dc",sunI:1.9,amb:"#e8e4da",ambI:1.7,side:"#8d8371",road:"#d8cdb4",sky:["#cfc3a6","#bfae8a"]},na:{id:"na",name:"동화풍 채색",bg:"#a9d3e4",sun:"#fff0cf",sunI:2.3,amb:"#dcecff",ambI:1.5,side:"#8a7a64",road:"#e2cfa6",sky:["#6fb1d6","#5e8f63"]},da:{id:"da",name:"어두운 판타지",bg:"#121324",sun:"#ffd9a0",sunI:2,amb:"#7d88c0",ambI:1.5,side:"#3e3a46",road:"#8d8494",sky:["#06070f","#1c1a2c"]}},ff=[["현무","#2f4a78"],["주작","#c23a2c"],["백호","#e9e6dc"],["청룡","#1f7a68"]],ey={card:"#4fae62",treasure:"#e2b13a",event:"#a45bd0",warp:"#39c2dc",center:"#e88b2e",start_goal:"#c8402f"},pu=new Set(["명량","한산도","살수","청해진"]),Ui=.36,pf={gate:[2.9,2.9],altar:[3.3,3.3],portal:[2.3,2.3],pine:[2.3,2.3],house:[2.6,2.6],mountain:[6,6],chest:[1.05,1.05]};function ty(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ny=i=>_t(128,384,e=>{let t=e.createLinearGradient(20,0,110,0);t.addColorStop(0,"#b9854e"),t.addColorStop(.45,"#a06a3a"),t.addColorStop(1,"#5a3519"),e.fillStyle=t,e.beginPath(),e.roundRect(24,40,80,344,12),e.fill(),e.strokeStyle="rgba(60,32,14,.5)",e.lineWidth=2;for(let n=0;n<7;n++)e.beginPath(),e.moveTo(32+n*11,210),e.bezierCurveTo(28+n*12,270,36+n*10,320,32+n*11,384),e.stroke();e.fillStyle=i?"#2b1c14":"#241711",e.beginPath(),i?e.ellipse(64,40,48,26,0,0,7):(e.moveTo(14,58),e.lineTo(24,14),e.lineTo(104,14),e.lineTo(114,58),e.closePath()),e.fill(),i||e.fillRect(6,48,116,12);for(let n of[44,84])e.fillStyle="#f6ecd6",e.beginPath(),e.ellipse(n,96,17,15,0,0,7),e.fill(),e.strokeStyle="#2a1509",e.lineWidth=4,e.stroke(),e.fillStyle="#17100c",e.beginPath(),e.arc(n,97,7,0,7),e.fill(),e.beginPath(),e.lineWidth=8,e.moveTo(n-18,n<64?70:78),e.lineTo(n+18,n<64?78:70),e.stroke();e.fillStyle="#8a5228",e.beginPath(),e.moveTo(64,96),e.lineTo(84,138),e.quadraticCurveTo(64,152,44,138),e.fill(),e.strokeStyle="#3b1f0d",e.lineWidth=3,e.stroke(),e.fillStyle="#7c1712",e.beginPath(),e.roundRect(34,156,60,26,12),e.fill(),e.fillStyle="#f6ecd6";for(let n=0;n<5;n++)e.fillRect(39+n*10.5,158,8,9);if(!i){e.strokeStyle="#1c130e",e.lineWidth=3;for(let n=0;n<6;n++)e.beginPath(),e.moveTo(48+n*6,184),e.lineTo(50+n*5.5,206),e.stroke()}e.fillStyle="#f0e2c0",e.fillRect(46,214,36,150),e.fillStyle="#1a120d",e.font="bold 27px serif",e.textAlign="center",[...i?"지하여장군":"천하대장군"].forEach((n,s)=>e.fillText(n,64,241+s*28))}),ul=class{constructor(e,t,n,s=7){Ce(this,"map",e);Ce(this,"board",t);Ce(this,"th",n);Ce(this,"group",new It);Ce(this,"R");Ce(this,"offs",[]);Ce(this,"art",(e,t=!0,n=!1)=>yn(`assets/board/${this.th.id}/${e}.webp`,t,n));let r=9;for(let o of e.cells)for(let a of[...o.next,...o.shortcut!=null?[o.shortcut]:[]]){let l=t.cells.get(a);r=Math.min(r,Math.hypot(l.x-o.x,l.y-o.y))}this.R=2.02/r,this.build(s)}pos(e){let t=this.board.cells.get(e);return new I(t.x*this.R,Ui,t.y*this.R)}dispose(){this.offs.forEach(e=>e()),this.group.removeFromParent(),this.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}stand(e,t,n,s,r=!1){let o=new It,a=new Et(t,n).translate(0,n/2,0),l=new ke(a,new St({map:e,alphaTest:.45,side:xt,color:this.th.id==="da"?"#c9c6d8":"#ffffff"}));l.rotation.x=-.42,r&&(l.scale.x=-1);let c=new ke(a,new St({map:e,alphaTest:.3,transparent:!0,opacity:.3,color:"#000",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:xt}));return c.matrixAutoUpdate=!1,c.matrix.set(r?-1:1,.45,0,0,0,0,0,.03,0,-.34,1,0,0,0,0,1),o.add(c,l),o.position.copy(s),this.group.add(o),o}async build(e){let{group:t,map:n,th:s,R:r}=this,o=ty(e+n.cells.length),a=r*3.5,l=new Ki(s.sun,s.sunI);l.position.set(-r*.9,r*1.7,r*.35),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-r*1.4,right:r*1.4,top:r*1.4,bottom:-r*1.4,near:1,far:r*5}),l.shadow.bias=-8e-4,l.shadow.normalBias=.04,t.add(l,new Ji(s.amb,"#6b5a48",s.ambI));let c=new Kt({color:"#888",transparent:!0,alphaMap:_t(256,256,ne=>{let ie=ne.createImageData(256,256);for(let _e=0;_e<256;_e++)for(let Re=0;Re<256;Re++){let ve=Math.abs(Re/127.5-1),Qe=Math.abs(_e/127.5-1),et=(ve**5+Qe**5)**.2+Math.sin(Re*.11)*.018+Math.sin(_e*.13+1)*.018,ht=255*Math.min(1,Math.max(0,(.97-et)/.24));ie.data.set([ht,ht,ht,255],(_e*256+Re)*4)}ne.putImageData(ie,0,0)})}),u=new ke(new Et(a,a).rotateX(-Math.PI/2),c);u.receiveShadow=!0,u.position.y=-.02,u.renderOrder=-5,t.add(u),this.art(`g_${n.id.replace(/_v2$/,"")}`).then(async ne=>{c.map=ne??await this.art("g_basic"),c.color.set("#fff"),c.needsUpdate=!0});let[f,h,d]=await Promise.all([this.art("stone"),this.art("road",!0,!0),this.art("dirt",!0,!0)]),p=new Set,y=[];for(let ne of n.cells)for(let ie of[...ne.next,...ne.shortcut!=null?[ne.shortcut]:[]]){let _e=[ne.id,ie].sort((ve,Qe)=>ve-Qe).join();if(p.has(_e))continue;p.add(_e);let Re=this.board.cells.get(ie);y.push({a:this.pos(ne.id),b:this.pos(ie),outer:ne.ring==="outer"&&Re.ring==="outer",sea:pu.has(ne.name)||pu.has(Re.name)})}let m=new Kn(1,.2,1),g=new Kt({color:s.side}),S=(ne,ie,_e)=>{if(!ne.length)return;let Re=new qi(m,[g,g,_e,g,g,g],ne.length),ve=new rt;ne.forEach((Qe,et)=>{let ht=Qe.b.clone().sub(Qe.a),it=ht.length();ve.compose(Qe.a.clone().add(Qe.b).multiplyScalar(.5).setY(.08),new Lt().setFromAxisAngle(new I(0,1,0),Math.atan2(ht.x,ht.z)),new I(ie,1,it)),Re.setMatrixAt(et,ve)}),Re.receiveShadow=!0,Re.castShadow=!0,t.add(Re)},T=_t(128,256,ne=>{for(let ie=0;ie<8;ie++)ne.fillStyle=["#a9763f","#95642f","#b2814b"][ie%3],ne.fillRect(0,ie*32,128,30),ne.fillStyle="rgba(40,20,8,.7)",ne.fillRect(0,ie*32+30,128,2),ne.fillStyle="#3a2413",ne.fillRect(10,ie*32+13,5,5),ne.fillRect(112,ie*32+13,5,5)}),E=new Kt({map:h,color:h?"#fff":s.road}),w=new Kt({map:d,color:d?"#fff":s.road});S(y.filter(ne=>ne.sea),.95,new Kt({map:T})),S(y.filter(ne=>ne.outer&&!ne.sea),.95,E),S(y.filter(ne=>!ne.outer&&!ne.sea),.72,w);let b=ne=>ne.type==="center"?1.75:ne.type==="start_goal"?1.35:ne.type==="fortress"?1.2:1,x=new mn(.78,.84,Ui,36),_=new Kt({map:f,color:f?"#fff":"#bbb"}),C=new qi(x,[g,_,g],n.cells.length),A=new rt,L=new Zi(.79,.055,8,40).rotateX(-Math.PI/2),F=new qi(L,new Bt({roughness:.4,metalness:.35}),n.cells.length);n.cells.forEach((ne,ie)=>{let _e=this.pos(ne.id),Re=b(ne),ve=new Lt().setFromAxisAngle(new I(0,1,0),o()*6);A.compose(_e.clone().setY(Ui/2),ve,new I(Re,1,Re)),C.setMatrixAt(ie,A),A.compose(_e.clone().setY(Ui-.01),ve,new I(Re,1,Re)),F.setMatrixAt(ie,A);let Qe=ff.find(([et])=>ne.name.startsWith(et));F.setColorAt(ie,new Ge(Qe?Qe[1]:ey[ne.type]??"#8c8069"))}),C.castShadow=C.receiveShadow=!0,F.castShadow=!0,t.add(C,F);let[D,O,H,$,V,K,W,j]=await Promise.all(["gate","altar","portal","chest","whirl","pine","house","mountain"].map(ne=>this.art(ne))),he=(ne,ie,_e,Re=1,ve=!1)=>{ne&&this.stand(ne,pf[ie][0]*Re,pf[ie][1]*Re,_e,ve)},Me=(ne,ie)=>_t(128,128,_e=>{_e.fillStyle=ie,_e.beginPath(),_e.arc(64,64,50,0,7),_e.fill(),_e.strokeStyle="rgba(255,240,200,.9)",_e.lineWidth=5,_e.stroke(),_e.fillStyle="#fff6df",_e.font="bold 62px serif",_e.textAlign="center",_e.textBaseline="middle",_e.fillText(ne,64,68)}),Xe=(ne,ie,_e,Re=Ui+.012)=>{let ve=new ke(new Yi(_e,40).rotateX(-Math.PI/2),new Kt({map:ne,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));return ve.position.copy(ie).setY(Re),ve.receiveShadow=!0,t.add(ve),ve},Z=Me("패","#2f7d45"),pe=(ne,ie)=>ne.clone().setY(0).normalize().multiplyScalar(ie);for(let ne of n.cells){let ie=this.pos(ne.id),_e=ie.clone().setY(0),Re=pe(ie,1.75);if(ne.type==="fortress")he(D,"gate",_e.clone().add(new I(-Math.sign(Math.round(ie.x))*.15,0,-1))),this.flag(_e.clone().add(new I(Math.sign(ie.x||1)*1.15,0,-.35)),ff.find(([ve])=>ne.name.startsWith(ve))?.[1]??"#c23a2c",2.7);else if(ne.type==="center"){he(O,"altar",_e.clone().add(new I(0,Ui,-.75)),.72);let ve=new br("#ff9a3c",14,9);ve.position.set(ie.x,2.4,ie.z-.4),t.add(ve),this.offs.push(ii((Qe,et)=>{ve.intensity=14+Math.sin(et*13)*2.5+Math.sin(et*7.3)*2}))}else if(ne.type==="warp")he(H,"portal",_e.clone().add(new I(0,Ui-.05,-.5)),.86);else if(ne.type==="start_goal"){for(let ve of[-1,1])this.stand(ny(ve>0),.92,2.75,_e.clone().add(new I(ve*1.28,0,-.75)));Xe(Me("출","#a83226"),ie,.72)}else if(ne.type==="treasure")he($,"chest",_e.clone().add(new I(0,Ui,-.12)),.95);else if(ne.type==="card")Xe(Z,ie,.52);else if(ne.type==="event")if(pu.has(ne.name)&&V){let ve=Xe(V,ie,1.75,.022);this.offs.push(ii(Qe=>{ve.rotation.y+=Qe*.9}))}else this.flag(_e.clone().add(new I(-.75,0,-.75)),"#b3332a",2.3),this.flag(_e.clone().add(new I(.6,0,-.95)),"#28518f",2),this.spears(_e.clone().add(new I(.05,0,-1)));ne.name&&this.label(ne.name,ie,ne.type==="center"?1.6:ne.type==="start_goal"?1.25:.95)}let be=[];for(let ne of y)for(let ie=0;ie<=4;ie++)be.push(ne.a.clone().lerp(ne.b,ie/4));let Ie=(ne,ie,_e)=>be.every(Re=>Math.hypot(Re.x-ne,(Re.z-ie)*(Re.z<ie?.42:1))>_e),fe=[],ze=(ne,ie,_e,Re,ve)=>{for(let Qe=0,et=0;Qe<ne&&et<500;et++){let ht=(o()-.5)*r*2.75,it=(o()-.5)*r*2.75;!Ie(ht,it,Re)||fe.some(([cn,Rt])=>Math.hypot(cn-ht,Rt-it)<Re*.8)||(fe.push([ht,it]),he(ie,_e,new I(ht,0,it),ve[0]+o()*(ve[1]-ve[0]),o()<.5),Qe++)}};for(let ne=-2;ne<=2;ne++)he(j,"mountain",new I(ne*r*.52+o()*1.5,-.1,-r*1.24-Math.abs(ne)*.3),1+o()*.35,ne%2===0);ze(5,W,"house",2.2,[.8,1]),this.beacon(fe,Ie,o),ze(26,K,"pine",1.75,[.7,1.15])}flag(e,t,n){let s=new ke(new mn(.035,.045,n,8),new Kt({color:"#5a3a20"}));s.position.copy(e).setY(n/2),s.castShadow=!0;let r=new ke(new $i(.07,.24,8),new Bt({color:"#e2bd62",metalness:.5,roughness:.35}));r.position.copy(e).setY(n+.1);let o=new Et(.95,.62,10,3).translate(.475,0,0),a=new ke(o,new Kt({side:xt,map:_t(96,64,u=>{u.fillStyle=t,u.fillRect(0,0,96,64),u.strokeStyle="#e8c56a",u.lineWidth=6,u.strokeRect(3,3,90,58),u.beginPath(),u.arc(48,32,12,0,7),u.stroke()})}));a.position.copy(e).setY(n-.36),a.castShadow=!0;let l=o.attributes.position,c=Float32Array.from(l.array);this.offs.push(ii((u,f)=>{for(let h=0;h<l.count;h++)l.setZ(h,Math.sin(f*4+c[h*3]*5+e.x)*.1*c[h*3]);l.needsUpdate=!0})),this.group.add(s,r,a)}spears(e){for(let t=0;t<4;t++){let n=new It,s=new ke(new mn(.025,.03,1.5,6),new Kt({color:"#6b4526"})),r=new ke(new $i(.055,.26,6),new Bt({color:"#cfd6de",metalness:.7,roughness:.3}));s.position.y=.7,r.position.y=1.56,s.castShadow=!0,n.add(s,r),n.position.copy(e).add(new I((t-1.5)*.2,0,t%2*.16)),n.rotation.set((t%2-.5)*.25,0,(t-1.5)*-.17),this.group.add(n)}}beacon(e,t,n){for(let s=0,r=0;s<2&&r<300;r++){let o=(n()-.5)*this.R*2.4,a=(n()-.7)*this.R*1.8;if(!t(o,a,1.9)||e.some(([h,d])=>Math.hypot(h-o,d-a)<2))continue;e.push([o,a]),s++;let l=new Kt({map:_t(256,128,h=>{h.fillStyle="#6e675c",h.fillRect(0,0,256,128);for(let d=0;d<5;d++)for(let p=0;p<9;p++){let y=125+(p*37+d*53)%46;h.fillStyle=`rgb(${y},${y-6},${y-18})`,h.beginPath(),h.roundRect(p*30-d%2*15+1,d*26+1,28,24,6),h.fill()}})}),c=new ke(new mn(.62,.86,1.15,20),l),u=new ke(new mn(.34,.5,.62,16),l);c.position.set(o,.57,a),u.position.set(o,1.45,a),c.castShadow=u.castShadow=c.receiveShadow=!0;let f=new ke(new $i(.24,.62,10),new St({color:"#ff9b38",transparent:!0,opacity:.92}));f.position.set(o,2.02,a),this.offs.push(ii((h,d)=>{f.scale.set(1+Math.sin(d*11)*.12,1+Math.sin(d*9+1)*.2,1)})),this.group.add(c,u,f)}}label(e,t,n){let s=40+e.length*34,r=_t(s,60,a=>{a.fillStyle="rgba(30,18,12,.86)",a.beginPath(),a.roundRect(2,4,s-4,52,12),a.fill(),a.strokeStyle="#d9b35c",a.lineWidth=3,a.stroke(),a.fillStyle="#fbeecb",a.font='700 32px "Demo Body", "Gowun Batang", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,s/2,32)}),o=new ke(new Et(s/96,60/96),new St({map:r,transparent:!0,depthWrite:!1}));o.rotation.x=-.75,o.position.copy(t).add(new I(0,.3,n)),o.renderOrder=3,this.group.add(o)}};var Jr=[Cd,Rd,Pd,Id],xf=i=>i.name.replace(/ v\d+$/,""),iy=["처음이라면 여기부터","길이 짧고 자주 부딪힘","워프 문 열 개","가장 넓은 판"],$s=Nd(Ld).sort((i,e)=>$c.indexOf(e.tier)-$c.indexOf(i.tier)||e.statSum-i.statSum),gl=new Map($s.map(i=>[i.id,i])),Ys=mu[Bn.get("board")??""]??mu.na,fl=document.getElementById("app"),Kr=document.getElementById("gl"),tn=(i,e="",t,n="div")=>{let s=document.createElement(n);return s.className=i,s.innerHTML=e,t?.append(s),s},on=(Bn.get("party")??"").split(",").filter(i=>gl.has(i)).slice(0,3),xl=Math.max(0,Jr.findIndex(i=>i.id===Bn.get("map")));function _l(i){return fl.innerHTML="",fl.className=i,document.body.classList.remove("playing"),fl}function sy(){let i=_l("title");tn("t-bg","",i).style.backgroundImage=`url(assets/board/${Ys.id}/g_basic.webp)`;for(let[e,t]of["C14","C10","C21"].entries())tn(`t-man m${e}`,"",i).style.backgroundImage=`url(assets/demo/full/${t}.webp)`;tn("t-logo","<span>역사속의</span><b>주사위</b>",i),tn("t-sub","우리 역사 위인들과 달리는 주사위 놀이",i),tn("btn big","한 판 하기",i,"button").onclick=yl,tn("t-foot","시연판 · 나 1명과 컴퓨터 3명",i)}var ry={칼:"검",대도:"도",창:"창",활:"궁",화포:"포",부채:"선",붓:"필"};function oy(i,e,t){return`<div class="card${e?" on":""}" data-id="${i.id}" style="--tc:${Wd[i.tier]}"><div class="c-art" style="background-image:url(assets/demo/full/${i.id}.webp)"></div><i class="c-tier">${i.tier}</i>${i.move>1?'<i class="c-mv">이동 2</i>':""}${t?`<i class="c-pair">짝 ${t}</i>`:""}<div class="c-name">${i.name}</div><div class="c-ic"><b class="r-${i.role}">${i.role}</b><b>${i.nation}</b><b title="무기">${ry[i.motion??""]??"검"}</b></div><div class="c-st">공 ${i.atk} · 방 ${i.def} · 지 ${i.intMin===i.intMax?i.intMin:`${i.intMin}~${i.intMax}`}</div></div>`}function yl(){let i=_l("pick");tn("p-head","<h1>위인 세 명을 고르세요</h1><p>함께 고르면 힘이 나는 짝이 있습니다</p>",i);let e=tn("grid","",i),t=tn("p-foot","",i),n=()=>{let r=on.map(a=>gl.get(a)),o=Kc(r);e.innerHTML=$s.map(a=>{let l=Zc.find(c=>c.ids.includes(a.id)&&on.some(u=>u!==a.id&&c.ids.includes(u)));return oy(a,on.includes(a.id),l?.name??"")}).join(""),t.innerHTML=`<div class="slots">${[0,1,2].map(a=>r[a]?`<div class="slot" data-id="${r[a].id}"><img src="assets/demo/sd/${r[a].id}.webp" alt=""><span>${r[a].name}</span></div>`:'<div class="slot empty">＋</div>').join("")}</div><div class="pairs">${o.length?o.map(a=>`<b>짝 ${a.name}</b>`).join(""):"아직 짝이 없습니다"}</div><button class="btn sm rnd">알아서 골라 줘</button><button class="btn go" ${r.length===3?"":"disabled"}>판 고르기</button>`,t.querySelector(".go").onclick=_f,t.querySelector(".rnd").onclick=()=>{on=kr($s,new Set,mi(Date.now()>>>0)).map(a=>a.id),n()}},s=r=>{let o=r.target.closest("[data-id]")?.dataset.id;if(!o)return;on.includes(o)?on=on.filter(l=>l!==o):on.length<3&&on.push(o);let a=e.scrollTop;n(),e.scrollTop=a};e.onclick=s,t.addEventListener("click",r=>{r.target.closest(".slot")&&s(r)}),n()}function _f(){let i=_l("maps");tn("p-head","<h1>어느 판에서 겨룰까요</h1><p>장승에서 떠나 한 바퀴 돌아 먼저 돌아오면 이깁니다</p>",i);let e=tn("mgrid","",i);Jr.forEach((t,n)=>{let s=tn("mcard",`<div class="m-art" style="background-image:url(assets/board/${Ys.id}/g_${t.id.replace(/_v2$/,"")}.webp)">${ay(t)}</div><b>${xf(t)}</b><span>${t.cells.length}칸 · ${iy[n]}</span>`,e,"button");s.onclick=()=>{xl=n,Ml()}}),tn("btn sm back","위인 다시 고르기",i,"button").onclick=yl}function ay(i){let e=new Map(i.cells.map(t=>[t.id,t]));return`<svg viewBox="-1.15 -1.15 2.3 2.3">${i.cells.flatMap(t=>[...t.next,...t.shortcut!=null?[t.shortcut]:[]].map(n=>`<path d="M${t.x} ${t.y}L${e.get(n).x} ${e.get(n).y}"/>`)).join("")}${i.cells.map(t=>`<circle cx="${t.x}" cy="${t.y}" r="${t.type==="normal"?.035:.055}" class="${t.type}"/>`).join("")}</svg>`}var si=new ja({canvas:Kr,antialias:!0,powerPreference:"high-performance"});si.setPixelRatio(Math.min(devicePixelRatio,2));si.shadowMap.enabled=!0;si.shadowMap.type=ji;si.autoClear=!1;var $r=new Xi;$r.background=_t(8,256,i=>{let e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,Ys.sky[0]),e.addColorStop(.5,Ys.bg),e.addColorStop(1,Ys.sky[1]),i.fillStyle=e,i.fillRect(0,0,8,256)});var ls=new Ft(34,1,.5,400),kn=new cl,$t=new I,wt={x:0,z:0,d:16,whole:!1},hl=0,qr=0,ln=null,yu=0;function yf(){hl=innerWidth,qr=innerHeight,si.setSize(hl,qr,!1),ls.aspect=hl/qr,ls.updateProjectionMatrix(),kn.resize(hl/qr)}addEventListener("resize",yf);yf();var cs=()=>ln?ln.R*2.5/(2*Math.tan(ls.fov*Math.PI/360)*Math.min(ls.aspect,.8)):40;function ly(){let i=vt(.9,1.16,Math.min(1,Math.max(0,(wt.d-as)/Math.max(1,cs()-as))));ls.position.set($t.x,Math.sin(i)*wt.d,$t.z+Math.cos(i)*wt.d),ls.lookAt($t.x,0,$t.z)}async function os(i,e,t,n=420){let s={x:$t.x,z:$t.z,d:wt.d};await Pe(n,r=>{let o=We.io(r);$t.x=vt(s.x,i,o),$t.z=vt(s.z,e,o),wt.d=vt(s.d,t,o)})}var as=21,xu=(i,e=420)=>{let t=Yt[i].root.position;return wt.whole?os(0,ln.R*.06,cs(),e):os(t.x,t.z-.4,as,e)},rs=new Map,Yr=0;Kr.addEventListener("pointerdown",i=>{rs.set(i.pointerId,[i.clientX,i.clientY]),Yr=0});Kr.addEventListener("pointermove",i=>{let e=rs.get(i.pointerId);if(!e||!ln)return;let t=wt.d*.62/qr;if(rs.size===1){$t.x-=(i.clientX-e[0])*t,$t.z-=(i.clientY-e[1])*t*1.25;let n=ln.R*1.15;$t.x=Math.max(-n,Math.min(n,$t.x)),$t.z=Math.max(-n,Math.min(n,$t.z))}if(rs.set(i.pointerId,[i.clientX,i.clientY]),rs.size===2){let[n,s]=[...rs.values()],r=Math.hypot(n[0]-s[0],n[1]-s[1]);Yr&&(wt.d=Math.max(9,Math.min(cs()*1.1,wt.d*Yr/r))),Yr=r}});for(let i of["pointerup","pointercancel","pointerleave"])Kr.addEventListener(i,e=>{rs.delete(e.pointerId),Yr=0});Kr.addEventListener("wheel",i=>{wt.d=Math.max(9,Math.min(cs()*1.1,wt.d*(1+i.deltaY*.001)))},{passive:!0});var pl={frames:0,slow:0,t:0},mf=performance.now(),vl=Bn.get("turbo")==="1",vu=!1;function cy(){ly(),si.shadowMap.autoUpdate=yu-- >0,si.clear(),si.render($r,ls),kn.active&&(kn.update(),si.clearDepth(),si.render(kn.scene,kn.cam))}function vf(i){let e=Math.min(100,i-mf);mf=i,vl||(su(e),vu&&(cy(),pl.frames++,pl.t+=e,e>34&&pl.slow++)),requestAnimationFrame(vf)}requestAnimationFrame(vf);if(vl){let i=new MessageChannel;i.port1.onmessage=()=>{su(33),i.port2.postMessage(0)},i.port2.postMessage(0)}var bt,Yt=[],zn=[],Mf=nl(),Hn,ss=0,an={battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:0},ml=[],Zr=new Map;function uy(i){let e=i.result.rolls[i.result.rolls.length-1],t=i.result.attackerWins,[n,s]=t?[e.a,e.d]:[e.d,e.a];for(let[r,o]of[[e.a,i.attacker],[e.d,i.defender]])Xr(r,bt.players[o].men).forEach((a,l)=>{let c=Zr.get(a.man.id)??{name:a.man.name,player:o,turned:0,points:0};c.points+=a.value,!l&&r===n&&qs(n,s)&&c.turned++,Zr.set(a.man.id,c)})}async function Ml(i){let e=++ss;Yt.forEach(l=>l.dispose()),Yt=[],ln?.dispose(),on.length<3&&(on=kr($s,new Set,mi(Date.now()>>>0)).map(l=>l.id));let t=Jr[xl],n=Ud(t),s=i??(Bn.get("seed")?Number(Bn.get("seed")):Dd(String(Date.now()))),r=mi(s^2654435769),o=new Set(on);bt=new tl(n,gi.map((l,c)=>({name:l,human:c===0&&!Vs,men:c?kr($s,o,r):on.map(u=>gl.get(u))})),s,Qc.p021.rules),ln=new ul(t,n,Ys,s),$r.add(ln.group),yu=240,Object.assign(an,{battles:0,myWins:0,myBattles:0,comeback:0,bounty:0,start:lt.now}),Zr.clear(),Mf=nl(),zn=bt.players.map(()=>t.start),Yt=bt.players.map(l=>new rl(l.men,1.85,Gs[l.index],.38)),Yt.forEach((l,c)=>{$r.add(l.root),l.root.position.copy(Mu(c,t.start)),l.root.scale.setScalar(Sf(c))});let a=_l("play");if(document.body.classList.add("playing"),vu=!0,wt.whole=!1,$t.set(0,0,0),wt.d=cs(),Hn=tn("hud",`<div class="chips"></div><div class="toast"></div><div class="panel"><div class="now"></div><button class="roll" aria-label="주사위 굴리기">${hy}<span>굴리기</span></button><button class="btn sm zoom">전체 보기</button></div>`,a),Hn.querySelector(".zoom").onclick=l=>{wt.whole=!wt.whole,l.target.textContent=wt.whole?"확대":"전체 보기",xu(bt.over?0:bt.current,380)},gu(),Fi(xf(t),1200),await pt(750),e===ss){for(await os(Yt[0].root.position.x,Yt[0].root.position.z,as,800);!bt.over&&e===ss;){let l=bt.current;if(gu(l),xu(l),await pt(300),_u(l,l===0&&!Vs?"내 차례입니다":"주사위를 굴립니다"),l===0&&!Vs&&await bf(),e!==ss)return;for(let c of bt.playTurn().events)if(await dy(c),e!==ss)return;gu(l),await pt(180)}e===ss&&await py()}}var hy='<svg viewBox="0 0 100 100"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ead9ba"/></linearGradient></defs><path d="M50 8 90 28 50 50 10 28Z" fill="url(#dg)"/><path d="M10 28 50 50V94L12 72Z" fill="#e2cfab"/><path d="M90 28 50 50V94L88 72Z" fill="#c5ab80"/><path d="M50 8 90 28V72L50 94 10 72V28Z M10 28 50 50 90 28M50 50V94" fill="none" stroke="#7a5a2c" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="50" cy="29" rx="9" ry="5.4" fill="#c42a26"/><g fill="#24202a"><ellipse cx="22" cy="46" rx="4" ry="5.6"/><ellipse cx="38" cy="75" rx="4" ry="5.6"/><ellipse cx="62" cy="62" rx="4" ry="5.6"/><ellipse cx="70" cy="66" rx="0" ry="0"/><ellipse cx="78" cy="46" rx="4" ry="5.6"/><ellipse cx="62" cy="80" rx="4" ry="5.6"/><ellipse cx="78" cy="68" rx="4" ry="5.6"/></g></svg>';function bf(){let i=Hn.querySelector(".roll");return i.classList.add("ready"),new Promise(e=>{i.onclick=()=>{i.onclick=null,i.classList.remove("ready"),e()}})}function _u(i,e){Hn.querySelector(".now").innerHTML=`<b style="--pc:${Gs[i]}">${gi[i]}</b><span>${e}</span><small>라운드 ${bt.round}/${bt.roundCap}</small>`}var gf=0;function Fi(i,e=900){let t=Hn.querySelector(".toast"),n=++gf;t.textContent=i,t.classList.add("on"),pt(e).then(()=>{n===gf&&t.classList.remove("on")})}function gu(i=-1){let e=bt.players.map(n=>bt.remaining(n)),t=Math.min(...e);Hn.querySelector(".chips").innerHTML=bt.players.map((n,s)=>`<div class="chip${s===i?" cur":""}" style="--pc:${Gs[s]}"><span class="trio">${n.men.map(r=>`<img src="assets/demo/sd/${r.id}.webp" alt="">`).join("")}</span><div><b>${gi[s]}</b><span>${e[s]===t&&e.some(r=>r>t)?"1등 ":""}${e[s]}칸</span></div></div>`).join("")}function Mu(i,e){let t=ln.pos(e),n=zn.map((o,a)=>[o,a]).filter(([o])=>o===e).map(([,o])=>o),s=n.indexOf(i),r=n.length;if(r>1&&s>=0){let o=r>2?.85:.8;t.x+=r>2?s%2?o:-o:s?o:-o,t.z+=r>2?s>1?.75:-.45:s?.2:-.1}return t}function Sf(i){let e=zn.filter(t=>t===zn[i]).length;return e>2?.66:e>1?.74:1}var dl=()=>Promise.all(Yt.map((i,e)=>{let t=Mu(e,zn[e]),n=i.root.position.clone(),s=i.root.scale.x,r=Sf(e);return i.front(),n.distanceTo(t)>.02||Math.abs(r-s)>.01?Pe(140,o=>{i.root.position.lerpVectors(n,t,We.io(o)),i.root.scale.setScalar(vt(s,r,We.io(o)))}):null}));async function dy(i){switch(i.t){case"move":{let e=Yt[i.player],t=e.root.position.clone(),n=i.dice.length>1?5:6;yu=120;let s=i.dice.map(r=>al(r,n,n===5?1.5:1.3));s.forEach(r=>$r.add(r.mesh)),await Promise.all(s.map((r,o)=>ll(r,new I(t.x-3.6,3.2,t.z+3.2),new I(t.x+.5+o*1.9-(s.length-1)*.95,1.05,t.z+2.35+o*.2),900+o*90,{height:2.6,turns:4}))),_u(i.player,`<em>${i.steps}</em>칸${i.dice.length>1?` (${i.dice.join(" + ")})`:""}`),await pt(320),Pe(220,r=>s.forEach(o=>o.mesh.scale.setScalar(o.size*(1-r)))).then(()=>s.forEach(r=>r.mesh.removeFromParent()));for(let r of i.path){zn[i.player]=r;let o=ln.pos(r);wt.whole||os(o.x,o.z-.4,as,250),await e.step(o,250)}e.land(),await dl();break}case"shortcut":{let e=Yt[i.player];Fi("지름길로!"),await e.cheer(1);break}case"warp":{let e=Yt[i.player],t=ln.pos(i.to);Fi("워프!"),await Pe(380,n=>{let s=1-We.in(n);e.root.scale.setScalar(Math.max(.01,s)),e.hop(0,0,n*12)}),zn[i.player]=i.to,e.root.position.copy(t),e.front(),wt.whole||await os(t.x,t.z,as,380),await Pe(340,n=>{e.root.scale.setScalar(Math.max(.01,We.back(n))),e.hop(0,0,(1-n)*8)}),e.root.scale.setScalar(1),e.rest(),await dl();break}case"battle":await fy(i);break;case"extraRoll":Fi("이겼다! 한 번 더"),_u(i.player,"한 번 더 굴립니다"),await xu(i.player,300),i.player===0&&!Vs&&await bf();break;case"bounty":i.player===0&&an.bounty++,Fi("1등을 잡았다! 현상금"),await pt(600);break;case"showdownWin":Fi("결전 승리! 앞으로"),zn[i.player]=i.to,await Yt[i.player].step(ln.pos(i.to),380),await dl();break;case"push":{let e=Yt[i.player],t=e.root.position.clone();zn[i.player]=i.to;let n=Mu(i.player,i.to);os(n.x,n.z,wt.whole?cs():as,520),e.feel("hit"),await Pe(520,s=>{e.root.position.lerpVectors(t,n,We.out(s)),e.hop(Math.sin(s*Math.PI)*1.9,s*Math.PI*2*(n.x<t.x?1:-1))}),e.rest(),await e.land(),e.feel("lose"),pt(900).then(()=>e.feel("base")),await dl();break}case"finish":Fi(`${gi[i.player]} 도착!`,1500),Yt[i.player].feel("win"),await Yt[i.player].cheer(3);break;case"roundCap":Fi("시간이 다 되었습니다",1200),await pt(900);break}}async function fy(i){an.battles++,uy(i);let e=i.result.rolls[i.result.rolls.length-1],t=i.result.attackerWins,n=t?i.attacker:i.defender,[s,r]=t?[e.a,e.d]:[e.d,e.a];(i.attacker===0||i.defender===0)&&(an.myBattles++,n===0&&(an.myWins++,s.roll.sum<r.roll.sum&&an.comeback++)),zn[i.attacker]!==i.node&&(zn[i.attacker]=i.node,await Yt[i.attacker].step(ln.pos(i.node),380));let o=ln.pos(i.node);await os(o.x,o.z-.3,wt.whole?cs()*.75:17,240);let a=eu(i,bt.players.map(u=>u.men),Mf),l=bt.rules,c=i.result.diff;Hn.classList.add("hide"),await kn.play(i,bt.players.map(u=>u.men),a,`${gi[t?i.defender:i.attacker]} ${!l.pushCap&&c>=l.resetAt?"출발점으로!":`${l.pushCap?Math.min(c,l.pushCap):c}칸 뒤로`}`),Hn.classList.remove("hide")}async function py(){let i=bt.winner,e=(lt.now-an.start)/60;if(ml.push({map:Jr[xl].id,winner:i,by:bt.endedBy,rounds:bt.round,battles:an.battles,min:e}),vl)return;await pt(700),Hn.remove();let t=tn("end",`${bt.players[i].men.map((n,s)=>`<div class="e-art e${s}" style="background-image:url(assets/demo/full/${n.id}.webp)"></div>`).join("")}<div class="e-box"><i>${i===0?"승리":"이번 판의 승자"}</i><h1>${gi[i]}</h1><p>${bt.players[i].men.map(n=>n.name).join(" · ")}</p><dl><div><dt>전투</dt><dd>${an.battles}번</dd></div><div><dt>내 전적</dt><dd>${an.myBattles}전 ${an.myWins}승</dd></div><div><dt>역전승</dt><dd>${an.comeback}번</dd></div><div><dt>현상금</dt><dd>${an.bounty}번</dd></div></dl>${Zr.size?`<p class="e-wit">${hf(uf(Zr.values()))}</p>`:""}<button class="btn big again">다시 하기</button><button class="btn sm party">위인 바꾸기</button></div>`,fl);t.querySelector(".again").onclick=()=>{Ml()},t.querySelector(".party").onclick=()=>{ss++,vu=!1,yl()}}async function my(i,e,t=1,n,s=!1){let r=[i,e].map(f=>f.map(h=>gl.get(h))),o=Qc.p021.rules.combat,a=Br(r[0],r[1],0,0,0,o,mi(t)),l=()=>{let f=a.rolls[a.rolls.length-1];return a.attackerWins?qs(f.a,f.d):qs(f.d,f.a)};if(n!==void 0)for(;a.rolls.length>1||l()!==n||n&&!a.attackerWins;)a=Br(r[0],r[1],0,0,0,o,mi(++t));let c={t:"battle",attacker:0,defender:1,node:0,terrain:0,result:a},u=s?eu({...c,cause:"showdown"},r,nl()):null;return Hn?.classList.add("hide"),await kn.play(c,r,u,`${a.diff}칸 뒤로`),Hn?.classList.remove("hide"),{seed:t,times:kn.times.at(-1),turn:kn.turns.at(-1)}}window.__demo={stat:pl,results:ml,clock:lt,times:kn.times,turns:kn.turns,bout:my,run:async(i,e)=>(xl=Jr.findIndex(t=>t.id===i),on=kr($s,new Set,mi(e)).map(t=>t.id),await Ml(e),ml[ml.length-1]),view:wt,tally:an,look:$t};for(let i of['40px "Demo Brush"','20px "Demo Body"','40px "East Sea Dokdo"','700 20px "Gowun Batang"'])document.fonts?.load(i,"가").catch(()=>{});Bn.get("screen")==="party"?yl():Bn.get("screen")==="maps"?_f():Vs&&!vl?Ml():sy();})();
